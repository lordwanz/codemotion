import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer';
import ffmpegPath from 'ffmpeg-static';
import { buildSceneDocument, transitionAt } from '../src/lib/sceneDocument.js';

const MIME = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' };

// Minimal static server for /vendor so the CLI can render without the app running.
export function startVendorServer(rootDir) {
  const server = http.createServer((req, res) => {
    const file = path.join(rootDir, decodeURIComponent((req.url || '/').split('?')[0]));
    if (!file.startsWith(rootDir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end('not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({
        url: `http://127.0.0.1:${port}`,
        close: () => new Promise((done) => server.close(done))
      });
    });
  });
}

function sanitize(name) {
  return String(name || 'output').replace(/[^\w.-]+/g, '_').slice(0, 80);
}

function createAbortError(message = 'Render dibatalkan.') {
  const err = new Error(message);
  err.name = 'AbortError';
  return err;
}

function throwIfAborted(signal) {
  if (signal?.aborted) throw createAbortError();
}

function spawnFfmpeg(outFile, fps, crf) {
  const proc = spawn(
    ffmpegPath,
    [
      '-y',
      '-f', 'image2pipe',
      '-framerate', String(fps),
      '-i', '-',
      '-c:v', 'libx264',
      '-preset', 'veryfast',
      '-crf', String(crf),
      '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart',
      outFile
    ],
    { stdio: ['pipe', 'ignore', 'pipe'] }
  );
  let stderr = '';
  proc.stdin.on('error', () => {});
  proc.stderr.on('data', (d) => {
    stderr += d.toString();
    if (stderr.length > 20000) stderr = stderr.slice(-20000);
  });
  const exited = new Promise((resolve, reject) => {
    proc.on('error', reject);
    proc.on('close', (code) =>
      code === 0 ? resolve() : reject(new Error(`FFmpeg keluar dengan kode ${code}\n${stderr}`))
    );
  });
  // Prevent UnhandledPromiseRejection if FFmpeg exits/is killed before `await ffmpeg.exited`
  exited.catch(() => {});
  const write = (buf) =>
    new Promise((resolve, reject) => {
      if (proc.stdin.destroyed) return reject(new Error('FFmpeg pipe tertutup'));
      if (proc.stdin.write(buf)) return resolve();
      const onDrain = () => {
        proc.stdin.off('error', onError);
        resolve();
      };
      const onError = (err) => {
        proc.stdin.off('drain', onDrain);
        reject(err);
      };
      proc.stdin.once('drain', onDrain);
      proc.stdin.once('error', onError);
    });
  return { proc, write, exited };
}

export async function renderProject(project, { baseUrl, outDir, onProgress, onLog, signal }) {
  const { projectName = 'output', scenes = [], assets = [] } = project;
  const fps = Number(project.fps) || 30;
  const width = Number(project.resolution?.width) || 1920;
  const height = Number(project.resolution?.height) || 1080;

  throwIfAborted(signal);
  if (!scenes.length) throw new Error('Proyek tidak punya scene untuk dirender.');

  fs.mkdirSync(outDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
  const fileName = `${sanitize(projectName)}_${stamp}.mp4`;
  const outFile = path.join(outDir, fileName);
  const tempOutFile = path.join(outDir, `.tmp_${fileName}`);

  const frameCounts = scenes.map((s) => Math.max(1, Math.round((s.duration || 1) * fps)));
  const totalFrames = frameCounts.reduce((a, b) => a + b, 0);

  const crf = width >= 3000 ? 20 : 18;
  let ffmpeg = null;
  let browser = null;
  let activePage = null;

  const onAbort = () => {
    try {
      ffmpeg?.proc?.kill('SIGKILL');
    } catch {}
    try {
      browser?.close().catch(() => {});
    } catch {}
  };
  signal?.addEventListener('abort', onAbort, { once: true });

  let rendered = 0;
  try {
    throwIfAborted(signal);
    onLog?.({ level: 'info', message: `Menyiapkan FFmpeg (H.264, CRF ${crf}, ${width}x${height} @ ${fps}fps)` });
    ffmpeg = spawnFfmpeg(tempOutFile, fps, crf);

    throwIfAborted(signal);
    onLog?.({ level: 'info', message: 'Membuka headless Chromium (Puppeteer)...' });
    browser = await puppeteer.launch({
      headless: true,
      args: ['--hide-scrollbars', '--font-render-hinting=none', '--disable-lcd-text']
    });
    throwIfAborted(signal);

    for (let si = 0; si < scenes.length; si++) {
      throwIfAborted(signal);
      const scene = scenes[si];
      onLog?.({ level: 'info', message: `Memuat scene ${si + 1}/${scenes.length}: ${scene.name} (${frameCounts[si]} frames)` });
      const page = await browser.newPage();
      activePage = page;
      page.on('pageerror', (err) => {
        if (!signal?.aborted) {
          onLog?.({ level: 'error', message: `[${scene.name}] Page Error: ${err?.message || err}` });
        }
      });
      page.on('console', (msg) => {
        if (msg.type() === 'error' && !signal?.aborted) {
          onLog?.({ level: 'error', message: `[${scene.name}] Console Error: ${msg.text()}` });
        }
      });
      await page.setViewport({ width, height, deviceScaleFactor: 1 });
      const doc = buildSceneDocument(scene, {
        width,
        height,
        fps,
        assets,
        mode: 'render',
        baseUrl
      });
      await page.setContent(doc, { waitUntil: 'load', timeout: 60000 });
      throwIfAborted(signal);
      await page.waitForFunction('window.__FC_READY === true', { timeout: 30000 });
      throwIfAborted(signal);
      await page.evaluate(() => (document.fonts ? document.fonts.ready : Promise.resolve()));

      for (let f = 0; f < frameCounts[si]; f++) {
        throwIfAborted(signal);
        const localTime = f / fps;
        const progress = f / frameCounts[si];
        const transitionStyle = transitionAt(scene, localTime);

        await page.evaluate(
          (time, prog, frame, transition) => {
            window.__FC_setFrame(time, prog, frame, transition);
            return new Promise((resolve) =>
              requestAnimationFrame(() => requestAnimationFrame(resolve))
            );
          },
          localTime,
          progress,
          f,
          transitionStyle
        );

        throwIfAborted(signal);
        const shot = await page.screenshot({ type: 'png' });
        throwIfAborted(signal);
        await ffmpeg.write(shot);
        rendered++;
        onProgress?.({
          frame: rendered,
          total: totalFrames,
          scene: scene.name,
          sceneIndex: si + 1,
          sceneCount: scenes.length
        });
      }
      await page.close().catch(() => {});
      activePage = null;
    }

    throwIfAborted(signal);
    onLog?.({ level: 'info', message: `Menyelesaikan encoding MP4 (${totalFrames} frames)...` });
    ffmpeg.proc.stdin.end();
    await ffmpeg.exited;
    throwIfAborted(signal);
    fs.renameSync(tempOutFile, outFile);
  } catch (err) {
    try {
      ffmpeg?.proc?.kill('SIGKILL');
    } catch {}
    if (ffmpeg) {
      await ffmpeg.exited.catch(() => {});
    }
    try {
      fs.rmSync(tempOutFile, { force: true });
    } catch {}
    if (signal?.aborted && err?.name !== 'AbortError') {
      throw createAbortError();
    }
    throw err;
  } finally {
    signal?.removeEventListener('abort', onAbort);
    await activePage?.close().catch(() => {});
    await browser?.close().catch(() => {});
  }

  return { file: fileName, path: outFile, totalFrames, width, height, fps };
}

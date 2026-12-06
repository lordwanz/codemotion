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

  if (!scenes.length) throw new Error('Proyek tidak punya scene untuk dirender.');

  fs.mkdirSync(outDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
  const fileName = `${sanitize(projectName)}_${stamp}.mp4`;
  const outFile = path.join(outDir, fileName);

  const frameCounts = scenes.map((s) => Math.max(1, Math.round((s.duration || 1) * fps)));
  const totalFrames = frameCounts.reduce((a, b) => a + b, 0);

  const crf = width >= 3000 ? 20 : 18;
  onLog?.({ level: 'info', message: `Menyiapkan FFmpeg (H.264, CRF ${crf}, ${width}x${height} @ ${fps}fps)` });
  const ffmpeg = spawnFfmpeg(outFile, fps, crf);

  onLog?.({ level: 'info', message: 'Membuka headless Chromium (Puppeteer)...' });
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--hide-scrollbars', '--font-render-hinting=none', '--disable-lcd-text']
  });

  let rendered = 0;
  try {
    for (let si = 0; si < scenes.length; si++) {
      const scene = scenes[si];
      onLog?.({ level: 'info', message: `Memuat scene ${si + 1}/${scenes.length}: ${scene.name} (${frameCounts[si]} frames)` });
      const page = await browser.newPage();
      page.on('pageerror', (err) => {
        onLog?.({ level: 'error', message: `[${scene.name}] Page Error: ${err?.message || err}` });
      });
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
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
      await page.waitForFunction('window.__FC_READY === true', { timeout: 30000 });
      await page.evaluate(() => (document.fonts ? document.fonts.ready : Promise.resolve()));

      for (let f = 0; f < frameCounts[si]; f++) {
        if (signal?.aborted) throw new Error('Render dibatalkan.');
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

        const shot = await page.screenshot({ type: 'png' });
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
      await page.close();
    }

    onLog?.({ level: 'info', message: `Menyelesaikan encoding MP4 (${totalFrames} frames)...` });
    ffmpeg.proc.stdin.end();
    await ffmpeg.exited;
  } catch (err) {
    ffmpeg.proc.kill('SIGKILL');
    throw err;
  } finally {
    await browser.close().catch(() => {});
  }

  return { file: fileName, path: outFile, totalFrames, width, height, fps };
}

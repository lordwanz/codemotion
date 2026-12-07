#!/usr/bin/env node
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { renderProject } from './renderer.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rendersDir = path.join(rootDir, 'renders');
const hasVite = fs.existsSync(path.join(rootDir, 'node_modules', 'vite'));
const prod = process.argv.includes('--prod') || (!hasVite && fs.existsSync(path.join(rootDir, 'dist', 'index.html')));
const port = Number(process.env.PORT) || 3333;

const c = {
  reset: '\x1b[0m',
  dim: '\x1b[2m',
  bold: '\x1b[1m',
  cyan: '\x1b[36m',
  sky: '\x1b[96m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  magenta: '\x1b[35m'
};

function timestamp() {
  return new Date().toTimeString().slice(0, 8);
}

function log(level, color, tag, message) {
  console.log(
    `${c.dim}[${timestamp()}]${c.reset} ${color}${c.bold}[${tag}]${c.reset} ${message}`
  );
}

function printBanner() {
  const banner = `
${c.sky}${c.bold}   ______          __     __  ___      __  _
  / ____/___  ____/ /__  /  |/  /___  / /_(_)___  ____
 / /   / __ \\/ __  / _ \\/ /|_/ / __ \\/ __/ / __ \\/ __ \\
/ /___/ /_/ / /_/ /  __/ /  / / /_/ / /_/ / /_/ / / / /
\\____/\\____/\\__,_/\\___/_/  /_/\\____/\\__/_/\\____/_/ /_/${c.reset}
${c.dim}  Programmatic HTML/CSS/JS Video Studio • React UI • Puppeteer + FFmpeg${c.reset}
`;
  console.log(banner);
  console.log(`  ${c.bold}Local:${c.reset}   ${c.sky}http://localhost:${port}${c.reset}`);
  console.log(`  ${c.bold}Mode:${c.reset}    ${prod ? `${c.green}production${c.reset}` : `${c.yellow}development (HMR)${c.reset}`}`);
  console.log(`  ${c.bold}Renders:${c.reset} ${c.dim}${rendersDir}${c.reset}\n`);
}

const app = express();
app.use(express.json({ limit: '250mb' }));

// Request logger for API, health, renders, and main document
app.use((req, res, next) => {
  const isAsset =
    req.path === '/health' ||
    req.path === '/favicon.ico' ||
    req.path.startsWith('/src/') ||
    req.path.startsWith('/node_modules/') ||
    req.path.startsWith('/@') ||
    req.path.startsWith('/vendor/');
  if (isAsset) return next();

  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    const statusColor =
      res.statusCode >= 500 ? c.red : res.statusCode >= 400 ? c.yellow : c.green;
    log(
      'http',
      c.cyan,
      'HTTP',
      `${req.method} ${req.originalUrl} ${statusColor}${res.statusCode}${c.reset} ${c.dim}(${ms}ms)${c.reset}`
    );
  });
  next();
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', engine: 'CodeMotion local renderer (Puppeteer + FFmpeg)' });
});

app.use('/renders', express.static(rendersDir));

app.post('/api/ai', async (req, res) => {
  const {
    provider = 'openai',
    baseUrl = 'https://api.openai.com/v1/chat/completions',
    apiKey = '',
    model = 'gpt-4o-mini',
    messages = []
  } = req.body || {};

  if (!apiKey && !String(baseUrl).includes('localhost') && !String(baseUrl).includes('127.0.0.1')) {
    return res.status(400).json({ error: 'API Key belum diisi.' });
  }

  log('info', c.cyan, 'AI', `Request -> ${provider} (${model})`);

  try {
    if (provider === 'gemini') {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const systemMsg = messages.find((m) => m.role === 'system')?.content || '';
      const contents = messages
        .filter((m) => m.role !== 'system')
        .map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        }));

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(systemMsg ? { systemInstruction: { parts: [{ text: systemMsg }] } } : {}),
          contents,
          generationConfig: { temperature: 0.7 }
        })
      });
      const data = await response.json();
      if (!response.ok) {
        const msg = data?.error?.message || `Gemini HTTP ${response.status}`;
        log('error', c.red, 'AI', msg);
        return res.status(response.status).json({ error: msg });
      }
      const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
      log('info', c.green, 'AI', `Response received (${reply.length} chars)`);
      return res.json({ reply });
    }

    // OpenAI-compatible (OpenAI, Groq, OpenRouter, DeepSeek, Ollama, etc.)
    const headers = { 'Content-Type': 'application/json' };
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

    const response = await fetch(baseUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ model, messages, temperature: 0.7 })
    });
    const data = await response.json();
    if (!response.ok) {
      const msg = data?.error?.message || `AI HTTP ${response.status}`;
      log('error', c.red, 'AI', msg);
      return res.status(response.status).json({ error: msg });
    }
    const reply = data?.choices?.[0]?.message?.content || '';
    log('info', c.green, 'AI', `Response received (${reply.length} chars)`);
    return res.json({ reply });
  } catch (err) {
    const msg = err?.message || String(err);
    log('error', c.red, 'AI', `Connection failed: ${msg}`);
    return res.status(500).json({ error: msg });
  }
});

app.post('/api/render', async (req, res) => {
  res.setHeader('Content-Type', 'application/x-ndjson');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('X-Accel-Buffering', 'no');

  const send = (msg) => {
    if (!res.writableEnded && !res.destroyed) {
      try {
        res.write(`${JSON.stringify(msg)}\n`);
      } catch {}
    }
  };
  const controller = new AbortController();
  const handleDisconnect = () => {
    if (!res.writableEnded && !controller.signal.aborted) {
      log('warn', c.yellow, 'RENDER', 'Client disconnected — aborting render');
      controller.abort();
    }
  };
  req.on('aborted', handleDisconnect);
  res.on('close', handleDisconnect);

  const started = Date.now();
  const project = req.body || {};
  const sceneCount = Array.isArray(project.scenes) ? project.scenes.length : 0;
  const resLabel = project.resolution
    ? `${project.resolution.width}x${project.resolution.height}`
    : '1920x1080';
  const fpsVal = project.fps || 30;

  log(
    'info',
    c.magenta,
    'RENDER',
    `Starting "${project.projectName || project.name || 'video'}" (${sceneCount} scenes, ${resLabel} @ ${fpsVal}fps)`
  );

  let lastLoggedPct = -1;
  try {
    const result = await renderProject(project, {
      baseUrl: `http://127.0.0.1:${port}`,
      outDir: rendersDir,
      signal: controller.signal,
      onLog: ({ level = 'info', message }) => {
        const color = level === 'error' ? c.red : level === 'warn' ? c.yellow : c.magenta;
        const tag = level === 'error' ? 'ERROR' : 'RENDER';
        log(level, color, tag, message);
        send({ type: 'log', level, message });
      },
      onProgress: (p) => {
        send({ type: 'progress', ...p });
        if (typeof p.frame === 'number' && typeof p.total === 'number' && p.total > 0) {
          const pct = Math.round((p.frame / p.total) * 100);
          const bucket = Math.floor(pct / 25) * 25;
          if (bucket > lastLoggedPct && bucket > 0) {
            lastLoggedPct = bucket;
            log(
              'info',
              c.magenta,
              'RENDER',
              `Progress ${pct}% — frame ${p.frame}/${p.total} (${p.scene})`
            );
          }
        }
      }
    });
    const elapsedMs = Date.now() - started;
    log(
      'info',
      c.green,
      'RENDER',
      `Done: ${result.file} (${result.totalFrames} frames in ${(elapsedMs / 1000).toFixed(1)}s)`
    );
    send({
      type: 'done',
      url: `/renders/${encodeURIComponent(result.file)}`,
      fileName: result.file,
      filePath: result.path,
      totalFrames: result.totalFrames,
      elapsedMs
    });
  } catch (err) {
    const aborted = err?.name === 'AbortError' || controller.signal.aborted;
    const message = err?.message || String(err);
    if (aborted) {
      log('warn', c.yellow, 'RENDER', 'Render dibatalkan dan file sementara dibersihkan.');
    } else {
      log('error', c.red, 'RENDER', `Failed: ${message}`);
    }
    send({ type: 'error', message: aborted ? 'Render dibatalkan.' : message });
  } finally {
    req.off('aborted', handleDisconnect);
    res.off('close', handleDisconnect);
    if (!res.writableEnded && !res.destroyed) res.end();
  }
});

if (prod) {
  const dist = path.join(rootDir, 'dist');
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    log('error', c.red, 'BOOT', 'dist/ belum ada. Jalankan "npm run build" dulu.');
    process.exit(1);
  }
  app.use(express.static(dist));
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
} else {
  log('info', c.cyan, 'VITE', 'Starting Vite dev middleware...');
  const { createServer } = await import('vite');
  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'spa'
  });
  app.use(vite.middlewares);
  log('info', c.green, 'VITE', 'Vite HMR middleware ready');
}

app.listen(port, '127.0.0.1', () => {
  printBanner();
  log('info', c.green, 'SERVER', `Listening on http://127.0.0.1:${port}`);
  log('info', c.cyan, 'READY', 'Waiting for connections and render jobs...');
});

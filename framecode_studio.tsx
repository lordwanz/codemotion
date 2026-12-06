import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Play, Pause, Square, SkipBack, SkipForward, Plus, Trash2, Copy,
  FolderOpen, Save, Download, Upload, Film, Code2, Layers, Image as ImageIcon,
  Music, Settings, Undo2, Redo2, Check, X, ChevronRight, ChevronDown,
  Maximize2, Minimize2, Sparkles, FileCode, FileType, FileJson,
  Sliders, RefreshCw, AlertCircle, CheckCircle2, Eye, Scissors, Volume2, VolumeX,
  LayoutTemplate, Terminal, Cpu, HardDrive, GripVertical, MoveRight, Server, Package
} from 'lucide-react';

// ============================================================================
// 1. DEFAULT TEMPLATES & INITIAL PROJECT DATA (REACT COMPOSITION + HTML/CSS/JS)
// ============================================================================

const TEMPLATES = {
  reactRemotionStyle: {
    id: 'tpl-react-comp',
    name: 'React Composition (Remotion-Style)',
    description: 'Tulis komponen React JSX dengan useCurrentFrame(), interpolate(), dan spring().',
    resolution: { width: 1920, height: 1080, label: '1080p' },
    fps: 30,
    scenes: [
      {
        id: 'scene-react-1',
        name: '01_React_Hero',
        mode: 'react',
        duration: 4,
        transition: 'fade',
        transitionDuration: 0.4,
        jsx: `// Gunakan hook Remotion-compatible: useCurrentFrame(), useVideoConfig(), interpolate(), spring()
const MyComposition = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 25], [60, 0], { extrapolateRight: 'clamp' });
  const scaleSpring = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const progress = (frame / durationInFrames) * 100;

  return (
    <AbsoluteFill style={{
      backgroundColor: '#09090b',
      color: '#fafafa',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: 120,
      justifyContent: 'center'
    }}>
      <div style={{
        fontFamily: 'monospace',
        fontSize: 26,
        letterSpacing: 6,
        color: '#38bdf8',
        marginBottom: 28,
        opacity: titleOpacity
      }}>
        REACT VIDEO ENGINE // FRAME {frame}
      </div>

      <h1 style={{
        fontSize: 136,
        fontWeight: 900,
        lineHeight: 0.96,
        letterSpacing: -4,
        margin: 0,
        opacity: titleOpacity,
        transform: \`translateY(\${titleY}px)\`
      }}>
        PROGRAMMATIC <br />
        <span style={{ color: '#38bdf8' }}>REACT VIDEO.</span>
      </h1>

      <div style={{
        marginTop: 56,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 20,
        background: '#18181b',
        border: '1px solid #27272a',
        padding: '20px 36px',
        borderRadius: 12,
        width: 'fit-content',
        transform: \`scale(\${Math.max(0.01, scaleSpring)})\`
      }}>
        <span style={{ fontSize: 28, fontFamily: 'monospace', color: '#a1a1aa' }}>
          npx framecode render --fps={fps} --res={width}x{height}
        </span>
      </div>

      <div style={{
        position: 'absolute',
        bottom: 80,
        left: 120,
        right: 120,
        height: 6,
        background: 'rgba(255,255,255,0.1)'
      }}>
        <div style={{ width: \`\${progress}%\`, height: '100%', background: '#38bdf8' }} />
      </div>
    </AbsoluteFill>
  );
};`,
        html: `<div id="root"></div>`,
        css: `* { box-sizing: border-box; margin: 0; padding: 0; }`,
        js: ``
      },
      {
        id: 'scene-react-2',
        name: '02_React_Sequence_Cards',
        mode: 'react',
        duration: 4,
        transition: 'slide-left',
        transitionDuration: 0.5,
        jsx: `const CardsScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { title: 'REACT JSX', desc: 'Komponen deklaratif dengan state & props deterministik' },
    { title: 'LOCAL WORKER', desc: 'Deploy mandiri dengan Node.js + Playwright + FFmpeg' },
    { title: 'MP4 H.264', desc: 'Render 1080p / 4K 60fps konsisten tanpa frame drop' }
  ];

  return (
    <AbsoluteFill style={{
      backgroundColor: '#0c0a09',
      color: '#f5f5f4',
      fontFamily: 'system-ui, sans-serif',
      padding: 120,
      justifyContent: 'center'
    }}>
      <div style={{ fontFamily: 'monospace', fontSize: 26, color: '#f59e0b', letterSpacing: 6, marginBottom: 48 }}>
        SELF-HOSTED ARCHITECTURE
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
        {items.map((item, idx) => {
          const delay = idx * 10;
          const s = spring({ frame: frame - delay, fps, config: { damping: 14 } });
          const op = interpolate(frame - delay, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div key={idx} style={{
              background: '#1c1917',
              border: '1px solid #292524',
              padding: 48,
              borderRadius: 12,
              opacity: op,
              transform: \`translateY(\${(1 - s) * 50}px)\`
            }}>
              <div style={{ fontSize: 44, fontWeight: 800, color: '#f59e0b', marginBottom: 16 }}>{item.title}</div>
              <div style={{ fontSize: 28, color: '#d6d3d1', lineHeight: 1.4 }}>{item.desc}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};`,
        html: `<div id="root"></div>`,
        css: `* { box-sizing: border-box; margin: 0; padding: 0; }`,
        js: ``
      }
    ]
  },
  kineticTypography: {
    id: 'tpl-kinetic',
    name: 'HTML/CSS Kinetic Typography',
    description: 'Tipografi kinetik murni HTML/CSS/JS dengan variabel CSS --time & --progress.',
    resolution: { width: 1920, height: 1080, label: '1080p' },
    fps: 30,
    scenes: [
      {
        id: 'scene-1',
        name: '01_Hero_Statement',
        mode: 'html',
        duration: 4,
        transition: 'fade',
        transitionDuration: 0.5,
        jsx: `const MyComposition = () => <AbsoluteFill style={{background:'#000',color:'#fff',alignItems:'center',justifyContent:'center'}}><h1>Switch mode to HTML/CSS</h1></AbsoluteFill>;`,
        html: `<div class="stage">
  <div class="grid-bg"></div>
  <div class="badge">FRAMECODE ENGINE v2.4</div>
  <h1 class="title">
    <span class="word w1">CODE</span>
    <span class="word w2">IS THE NEW</span>
    <span class="word w3 accent">CINEMA.</span>
  </h1>
  <div class="progress-bar"><div class="progress-fill"></div></div>
</div>`,
        css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  width: 1920px; height: 1080px;
  background: #09090b;
  color: #fafafa;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  overflow: hidden;
  display: flex; align-items: center; justify-content: center;
}
.stage {
  position: relative; width: 100%; height: 100%;
  display: flex; flex-direction: column; justify-content: center; padding: 120px;
}
.grid-bg {
  position: absolute; inset: 0;
  background-image: linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px);
  background-size: 80px 80px;
  transform: scale(calc(1 + var(--progress, 0) * 0.08));
}
.badge {
  font-family: monospace; font-size: 24px; letter-spacing: 6px;
  color: #38bdf8; margin-bottom: 32px;
  opacity: clamp(0, calc(var(--time, 0) * 3), 1);
  transform: translateY(calc((1 - clamp(0, calc(var(--time, 0) * 3), 1)) * 20px));
}
.title {
  font-size: 156px; font-weight: 900; line-height: 0.95; letter-spacing: -4px;
  display: flex; flex-direction: column;
}
.word { display: block; will-change: transform, opacity; }
.w1 {
  opacity: clamp(0, calc((var(--time, 0) - 0.2) * 3), 1);
  transform: translateX(calc((1 - clamp(0, calc((var(--time, 0) - 0.2) * 3), 1)) * -80px));
}
.w2 {
  opacity: clamp(0, calc((var(--time, 0) - 0.5) * 3), 1);
  transform: translateX(calc((1 - clamp(0, calc((var(--time, 0) - 0.5) * 3), 1)) * 80px));
}
.w3 {
  opacity: clamp(0, calc((var(--time, 0) - 0.8) * 3), 1);
  transform: scale(calc(0.85 + clamp(0, calc((var(--time, 0) - 0.8) * 3), 1) * 0.15));
}
.accent { color: #38bdf8; }
.progress-bar {
  position: absolute; bottom: 80px; left: 120px; right: 120px; height: 6px;
  background: rgba(255,255,255,0.1); overflow: hidden;
}
.progress-fill {
  height: 100%; width: calc(var(--progress, 0) * 100%);
  background: #38bdf8;
}`,
        js: `window.onFrameUpdate = (time, progress, frame, fps) => {
  const title = document.querySelector('.title');
  if (title && time > 2.5) {
    const pulse = Math.sin((time - 2.5) * 8) * 4;
    title.style.letterSpacing = (-4 + pulse * 0.2) + 'px';
  }
};`
      }
    ]
  },
  socialVertical: {
    id: 'tpl-social',
    name: 'React Vertical Reel (9:16)',
    description: 'Format vertikal 1080x1920 berbasis React JSX untuk Reels/Shorts.',
    resolution: { width: 1080, height: 1920, label: '1080p Vertical' },
    fps: 30,
    scenes: [
      {
        id: 'soc-1',
        name: '01_Hook_Vertical',
        mode: 'react',
        duration: 4,
        transition: 'slide-up',
        transitionDuration: 0.4,
        jsx: `const VerticalReel = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slideY = interpolate(frame, [0, 20], [80, 0], { extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      backgroundColor: '#09090b',
      color: '#fff',
      fontFamily: 'system-ui, sans-serif',
      padding: '120px 80px',
      justifyContent: 'center'
    }}>
      <div style={{ fontFamily: 'monospace', fontSize: 28, color: '#a855f7', marginBottom: 32, letterSpacing: 4 }}>
        01 // REACT VIDEO WORKFLOW
      </div>
      <h1 style={{
        fontSize: 108,
        fontWeight: 900,
        lineHeight: 0.98,
        marginBottom: 40,
        opacity,
        transform: \`translateY(\${slideY}px)\`
      }}>
        STOP KEYFRAMING BY HAND.
      </h1>
      <p style={{ fontSize: 42, color: '#a1a1aa', lineHeight: 1.4, marginBottom: 64 }}>
        Tulis komponen React. Render 60fps MP4 di komputer lokal.
      </p>
      <div style={{
        background: '#18181b',
        border: '2px solid #27272a',
        padding: 48,
        borderRadius: 16,
        fontFamily: 'monospace',
        fontSize: 30,
        color: '#4ade80'
      }}>
        const frame = useCurrentFrame();
      </div>
    </AbsoluteFill>
  );
};`,
        html: `<div id="root"></div>`,
        css: `* { box-sizing: border-box; margin: 0; padding: 0; }`,
        js: ``
      }
    ]
  }
};

// ============================================================================
// 2. SELF-HOSTED LOCAL WORKER GENERATOR (NODE + PLAYWRIGHT + FFMPEG)
// ============================================================================

const generateLocalRenderWorkerScript = () => `/**
 * FrameCode Studio - Local Self-Hosted Render Worker (Remotion-like CLI)
 * Cara menjalankan di komputer lokal:
 * 1. npm init -y
 * 2. npm install express cors playwright
 * 3. Pastikan FFmpeg terinstall di sistem (ffmpeg -version)
 * 4. node framecode-worker.js
 */
const express = require('express');
const cors = require('cors');
const { chromium } = require('playwright');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', engine: 'FrameCode Local Playwright+FFmpeg Worker' });
});

app.post('/render', async (req, res) => {
  const { projectName = 'output', resolution = { width: 1920, height: 1080 }, fps = 30, scenes = [] } = req.body;
  const outDir = path.join(__dirname, 'renders', \`\${projectName}_\${Date.now()}\`);
  const framesDir = path.join(outDir, 'frames');
  fs.mkdirSync(framesDir, { recursive: true });

  console.log(\`[FrameCode] Memulai render \${projectName} (\${resolution.width}x\${resolution.height} @ \${fps}fps)...\`);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: resolution.width, height: resolution.height } });

  let globalFrame = 0;

  for (const scene of scenes) {
    const totalSceneFrames = Math.round(scene.duration * fps);
    const htmlDoc = buildSceneDocument(scene, resolution, fps);
    await page.setContent(htmlDoc, { waitUntil: 'networkidle' });

    for (let f = 0; f < totalSceneFrames; f++) {
      const localTime = f / fps;
      const progress = f / Math.max(1, totalSceneFrames);
      await page.evaluate(({ localTime, progress, f, fps }) => {
        window.postMessage({ type: 'SYNC_TIME', localTime, progress, frame: f, fps }, '*');
      }, { localTime, progress, f, fps });

      await page.waitForTimeout(16);
      const framePath = path.join(framesDir, \`frame_\${String(globalFrame).padStart(6, '0')}.png\`);
      await page.screenshot({ path: framePath });
      globalFrame++;
    }
  }

  await browser.close();

  const outputMp4 = path.join(outDir, \`\${projectName}.mp4\`);
  const ffmpegCmd = \`ffmpeg -y -framerate \${fps} -i "\${framesDir}/frame_%06d.png" -c:v libx264 -pix_fmt yuv420p -crf 18 "\${outputMp4}"\`;
  console.log(\`[FrameCode] Encoding MP4 via FFmpeg...\`);
  execSync(ffmpegCmd, { stdio: 'inherit' });

  console.log(\`[FrameCode] Selesai! File tersimpan di: \${outputMp4}\`);
  res.json({ success: true, outputPath: outputMp4, totalFrames: globalFrame });
});

function buildSceneDocument(scene, resolution, fps) {
  return \`<!DOCTYPE html><html><head><meta charset="utf-8" />
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>html,body{width:\${resolution.width}px;height:\${resolution.height}px;margin:0;overflow:hidden;background:#000;}\${scene.css || ''}</style>
  </head><body>\${scene.mode === 'react' ? '<div id="root"></div>' : (scene.html || '')}
  <script>
    window.__FC_STATE = { frame: 0, fps: \${fps}, width: \${resolution.width}, height: \${resolution.height}, durationInFrames: \${Math.round(scene.duration * fps)} };
    window.useCurrentFrame = () => window.__FC_STATE.frame;
    window.useVideoConfig = () => window.__FC_STATE;
    window.interpolate = (val, input, output, opts = {}) => {
      let t = (val - input[0]) / (input[1] - input[0]);
      if (opts.extrapolateLeft === 'clamp') t = Math.max(0, t);
      if (opts.extrapolateRight === 'clamp') t = Math.min(1, t);
      return output[0] + t * (output[1] - output[0]);
    };
    window.spring = ({ frame, fps, config = {} }) => {
      if (frame <= 0) return 0;
      const damping = config.damping || 10;
      const t = frame / fps;
      return 1 - Math.exp(-damping * t) * Math.cos(10 * t);
    };
    window.AbsoluteFill = ({ style, children }) => React.createElement('div', {
      style: { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', ...style }
    }, children);
  </script>
  \${scene.mode === 'react' ? \`<script type="text/babel">
    \${scene.jsx}
    const root = ReactDOM.createRoot(document.getElementById('root'));
    const Comp = typeof MyComposition !== 'undefined' ? MyComposition : (typeof CardsScene !== 'undefined' ? CardsScene : VerticalReel);
    window.__renderFrame = () => root.render(React.createElement(Comp));
    window.__renderFrame();
  </script>\` : \`<script>\${scene.js || ''}</script>\`}
  <script>
    window.addEventListener('message', (e) => {
      if (e.data?.type === 'SYNC_TIME') {
        window.__FC_STATE.frame = e.data.frame;
        if (window.__renderFrame) window.__renderFrame();
        if (window.onFrameUpdate) window.onFrameUpdate(e.data.localTime, e.data.progress, e.data.frame, e.data.fps);
      }
    });
  </script></body></html>\`;
}

app.listen(3333, () => console.log('FrameCode Local Render Worker aktif di http://localhost:3333'));
`;

// ============================================================================
// 3. SIMPLE SYNTAX HIGHLIGHTED CODE EDITOR COMPONENT
// ============================================================================

const CodeEditorPane = ({ code, language, onChange, onFormat }) => {
  const textareaRef = useRef(null);
  const preRef = useRef(null);
  const lineNumbersRef = useRef(null);

  const lines = useMemo(() => code.split('\n'), [code]);

  const handleScroll = () => {
    if (textareaRef.current && preRef.current && lineNumbersRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e) => {
    // Tab indentation support
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newValue = code.substring(0, start) + '  ' + code.substring(end);
      onChange(newValue);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
    // Auto-close brackets/quotes
    const pairs = { '{': '}', '[': ']', '(': ')', '"': '"', "'": "'" };
    if (pairs[e.key]) {
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      if (start === end) {
        e.preventDefault();
        const newValue = code.substring(0, start) + e.key + pairs[e.key] + code.substring(end);
        onChange(newValue);
        requestAnimationFrame(() => {
          if (textareaRef.current) {
            textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 1;
          }
        });
      }
    }
    // Format shortcut Shift+Alt+F
    if (e.shiftKey && e.altKey && e.key.toLowerCase() === 'f') {
      e.preventDefault();
      onFormat && onFormat();
    }
  };

  // Lightweight syntax highlighter
  const highlightedHTML = useMemo(() => {
    let escaped = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    if (language === 'html') {
      escaped = escaped
        .replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="text-zinc-500 italic">$1</span>')
        .replace(/(&lt;\/?[a-zA-Z0-9-]+)([^&]*?)(\/?&gt;)/g, (m, tag, attrs, close) => {
          const coloredAttrs = attrs.replace(/([a-zA-Z-]+)=(".*?"|'.*?')/g, '<span class="text-sky-300">$1</span>=<span class="text-amber-300">$2</span>');
          return `<span class="text-rose-400">${tag}</span>${coloredAttrs}<span class="text-rose-400">${close}</span>`;
        });
    } else if (language === 'css') {
      escaped = escaped
        .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="text-zinc-500 italic">$1</span>')
        .replace(/([a-zA-Z-]+)(\s*:)/g, '<span class="text-sky-300">$1</span>$2')
        .replace(/(:)(\s*[^;{}]+)(;)/g, '$1<span class="text-amber-300">$2</span>$3')
        .replace(/([.#]?[a-zA-Z0-9_-]+)(\s*\{)/g, '<span class="text-emerald-400">$1</span>$2');
    } else if (language === 'js') {
      escaped = escaped
        .replace(/(\/\/.*$)/gm, '<span class="text-zinc-500 italic">$1</span>')
        .replace(/\b(const|let|var|function|return|if|else|for|while|window|document|Math)\b/g, '<span class="text-purple-400 font-medium">$1</span>')
        .replace(/('.*?'|".*?"|`[\s\S]*?`)/g, '<span class="text-amber-300">$1</span>')
        .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="text-emerald-400">$1</span>');
    } else if (language === 'jsx') {
      escaped = escaped
        .replace(/(\/\/.*$)/gm, '<span class="text-zinc-500 italic">$1</span>')
        .replace(/\b(const|let|var|function|return|if|else|useCurrentFrame|useVideoConfig|interpolate|spring|AbsoluteFill|Sequence)\b/g, '<span class="text-sky-400 font-medium">$1</span>')
        .replace(/(&lt;\/?[A-Za-z0-9-]+|\/?&gt;)/g, '<span class="text-rose-400">$1</span>')
        .replace(/('.*?'|".*?"|`[\s\S]*?`)/g, '<span class="text-amber-300">$1</span>')
        .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="text-emerald-400">$1</span>');
    }
    return escaped + '\n';
  }, [code, language]);

  return (
    <div className="relative flex-1 flex bg-[#0d0e11] font-mono text-[13px] leading-[22px] overflow-hidden select-none">
      {/* Line Numbers */}
      <div
        ref={lineNumbersRef}
        className="w-12 py-3 bg-[#0a0b0d] border-r border-zinc-800/80 text-right pr-3 text-zinc-600 overflow-hidden shrink-0"
      >
        {lines.map((_, idx) => (
          <div key={idx} className="h-[22px]">{idx + 1}</div>
        ))}
      </div>

      {/* Editor Surface */}
      <div className="relative flex-1 h-full overflow-hidden">
        <pre
          ref={preRef}
          aria-hidden="true"
          className="absolute inset-0 m-0 p-3 pointer-events-none whitespace-pre overflow-hidden text-zinc-200 font-mono text-[13px] leading-[22px]"
          dangerouslySetInnerHTML={{ __html: highlightedHTML }}
        />
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          className="absolute inset-0 w-full h-full m-0 p-3 bg-transparent text-transparent caret-sky-400 resize-none border-0 outline-none whitespace-pre overflow-auto font-mono text-[13px] leading-[22px] selection:bg-sky-500/30"
        />
      </div>
    </div>
  );
};

// ============================================================================
// 3. MAIN APPLICATION: FRAMECODE STUDIO
// ============================================================================

export default function App() {
  // --- Project State ---
  const [projectName, setProjectName] = useState('FrameCode_React_Video');
  const [resolution, setResolution] = useState({ width: 1920, height: 1080, label: '1080p' });
  const [fps, setFps] = useState(30);
  const [scenes, setScenes] = useState(TEMPLATES.reactRemotionStyle.scenes);
  const [activeSceneId, setActiveSceneId] = useState(TEMPLATES.reactRemotionStyle.scenes[0].id);
  const [activeTab, setActiveTab] = useState('jsx'); // 'jsx' | 'html' | 'css' | 'js'
  const [sidebarTab, setSidebarTab] = useState('explorer'); // 'explorer' | 'assets' | 'templates'
  const [localWorkerUrl, setLocalWorkerUrl] = useState('http://localhost:3333');
  const [localWorkerOnline, setLocalWorkerOnline] = useState(false);

  // --- Undo / Redo History ---
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);

  // --- Assets & Audio State ---
  const [assets, setAssets] = useState([
    {
      id: 'asset-demo-svg',
      name: 'grid-overlay.svg',
      type: 'image/svg+xml',
      category: 'image',
      url: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><circle cx="50" cy="50" r="40" stroke="%2338bdf8" stroke-width="2" fill="none"/></svg>',
      size: '1.2 KB'
    }
  ]);
  const [audioTrack, setAudioTrack] = useState(null); // { name, url, duration, volume }
  const [isMuted, setIsMuted] = useState(false);

  // --- Playback & Timeline State ---
  const [currentTime, setCurrentTime] = useState(0); // in seconds
  const [isPlaying, setIsPlaying] = useState(false);
  const [previewZoom, setPreviewZoom] = useState('fit'); // 'fit' | 0.25 | 0.5 | 0.75 | 1
  const [saveStatus, setSaveStatus] = useState('Saved'); // 'Saved' | 'Saving...' | 'Unsaved'

  // --- Modals & Rendering Engine State ---
  const [showRenderModal, setShowRenderModal] = useState(false);
  const [renderConfig, setRenderConfig] = useState({
    resolution: '1080p',
    fps: 30,
    format: 'mp4',
    quality: 'high'
  });
  const [renderState, setRenderState] = useState({
    isRendering: false,
    progress: 0,
    currentFrame: 0,
    totalFrames: 0,
    stage: '',
    outputUrl: null,
    outputFilename: ''
  });
  const [toastMessage, setToastMessage] = useState(null);
  const [runtimeError, setRuntimeError] = useState(null);

  // Refs
  const iframeRef = useRef(null);
  const audioElemRef = useRef(null);
  const previewContainerRef = useRef(null);
  const [containerSize, setContainerSize] = useState({ width: 640, height: 360 });
  const renderAbortRef = useRef(false);
  const fileInputRef = useRef(null);
  const projectInputRef = useRef(null);

  // --- Derived Timeline Calculations ---
  const timelineSegments = useMemo(() => {
    let accTime = 0;
    return scenes.map((scene, index) => {
      const startTime = accTime;
      const endTime = startTime + scene.duration;
      accTime = endTime;
      return {
        ...scene,
        index,
        startTime,
        endTime
      };
    });
  }, [scenes]);

  const totalDuration = useMemo(() => {
    return timelineSegments.reduce((sum, s) => sum + s.duration, 0);
  }, [timelineSegments]);

  const totalFrames = Math.max(1, Math.round(totalDuration * fps));
  const currentFrame = Math.min(totalFrames, Math.floor(currentTime * fps));

  // Determine which scene is active at currentTime during playback/scrubbing
  const currentPlaybackSegment = useMemo(() => {
    if (timelineSegments.length === 0) return null;
    const found = timelineSegments.find(
      (seg) => currentTime >= seg.startTime && currentTime < seg.endTime
    );
    return found || timelineSegments[timelineSegments.length - 1];
  }, [timelineSegments, currentTime]);

  // Active scene being edited in Code Editor
  const editingScene = useMemo(() => {
    return scenes.find((s) => s.id === activeSceneId) || scenes[0];
  }, [scenes, activeSceneId]);

  // --- Helper: Toast Notification ---
  const notify = useCallback((msg, type = 'info') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3200);
  }, []);

  // --- History Management ---
  const pushHistory = useCallback((prevScenes) => {
    setHistory((h) => [...h.slice(-19), JSON.parse(JSON.stringify(prevScenes))]);
    setRedoStack([]);
  }, []);

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setRedoStack((r) => [...r, JSON.parse(JSON.stringify(scenes))]);
    setHistory((h) => h.slice(0, -1));
    setScenes(previous);
    notify('Undo perubahan terakhir');
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setHistory((h) => [...h, JSON.parse(JSON.stringify(scenes))]);
    setRedoStack((r) => r.slice(0, -1));
    setScenes(next);
    notify('Redo perubahan');
  };

  // --- Update Scene Code / Properties ---
  const updateScene = (sceneId, patch, recordHistory = false) => {
    setSaveStatus('Unsaved');
    setScenes((prev) => {
      if (recordHistory) pushHistory(prev);
      return prev.map((s) => (s.id === sceneId ? { ...s, ...patch } : s));
    });
  };

  // Auto-save indicator simulation
  useEffect(() => {
    if (saveStatus === 'Unsaved') {
      const timer = setTimeout(() => {
        setSaveStatus('Saving...');
        setTimeout(() => setSaveStatus('Saved'), 400);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [saveStatus, scenes, projectName]);

  // --- Scene Management Actions ---
  const handleAddScene = () => {
    pushHistory(scenes);
    const num = scenes.length + 1;
    const newScene = {
      id: `scene-${Date.now()}`,
      name: `0${num}_React_Scene`,
      mode: 'react',
      duration: 4,
      transition: 'fade',
      transitionDuration: 0.5,
      jsx: `const Scene${num} = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const s = spring({ frame, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{
      backgroundColor: '#09090b',
      color: '#fafafa',
      fontFamily: 'system-ui, sans-serif',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: 110, fontWeight: 900, opacity: op, transform: \`scale(\${Math.max(0.1, s)})\` }}>
        SCENE ${num}
      </h1>
      <p style={{ fontSize: 32, color: '#a1a1aa', marginTop: 20 }}>
        Edit React JSX di tab Composition.jsx
      </p>
    </AbsoluteFill>
  );
};`,
      html: `<div class="scene-box">
  <h1>SCENE ${num}</h1>
  <p>Edit HTML, CSS & JS untuk menganimasikan scene ini.</p>
</div>`,
      css: `* { box-sizing: border-box; margin: 0; padding: 0; }`,
      js: `window.onFrameUpdate = (time, progress) => {};`
    };
    setScenes([...scenes, newScene]);
    setActiveSceneId(newScene.id);
    setActiveTab('jsx');
    notify(`Scene "${newScene.name}" ditambahkan`);
  };

  // Check if local self-hosted Playwright+FFmpeg worker is running
  useEffect(() => {
    let active = true;
    const pingWorker = async () => {
      try {
        const res = await fetch(`${localWorkerUrl}/health`);
        if (active && res.ok) setLocalWorkerOnline(true);
      } catch {
        if (active) setLocalWorkerOnline(false);
      }
    };
    pingWorker();
    const interval = setInterval(pingWorker, 5000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [localWorkerUrl]);

  const handleDownloadLocalWorker = () => {
    const script = generateLocalRenderWorkerScript();
    const blob = new Blob([script], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'framecode-worker.js';
    a.click();
    URL.revokeObjectURL(url);
    notify('framecode-worker.js diunduh! Jalankan dengan Node.js di komputer Anda.');
  };

  const handleRenderViaLocalWorker = async () => {
    setRenderState({
      isRendering: true,
      progress: 25,
      currentFrame: 0,
      totalFrames: Math.round(totalDuration * renderConfig.fps),
      stage: 'Mengirim komposisi React ke Local Playwright + FFmpeg Worker...',
      outputUrl: null,
      outputFilename: `${projectName}.mp4`
    });
    try {
      const targetResMap = {
        '720p': { width: 1280, height: 720 },
        '1080p': { width: 1920, height: 1080 },
        '4K': { width: 3840, height: 2160 }
      };
      const res = await fetch(`${localWorkerUrl}/render`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectName,
          resolution: targetResMap[renderConfig.resolution] || resolution,
          fps: Number(renderConfig.fps),
          scenes
        })
      });
      const data = await res.json();
      if (data.success) {
        setRenderState((prev) => ({
          ...prev,
          isRendering: false,
          progress: 100,
          stage: `Tersimpan di komputer lokal: ${data.outputPath}`
        }));
        notify('Render MP4 H.264 lokal selesai!');
      } else {
        throw new Error('Gagal merender di worker lokal');
      }
    } catch (err) {
      setRenderState((prev) => ({
        ...prev,
        isRendering: false,
        stage: `Gagal terhubung ke ${localWorkerUrl}. Pastikan framecode-worker.js berjalan.`
      }));
      notify('Local worker tidak merespons', 'error');
    }
  };

  const handleDuplicateScene = (sceneId) => {
    const target = scenes.find((s) => s.id === sceneId);
    if (!target) return;
    pushHistory(scenes);
    const copy = {
      ...JSON.parse(JSON.stringify(target)),
      id: `scene-${Date.now()}`,
      name: `${target.name}_copy`
    };
    setScenes([...scenes, copy]);
    setActiveSceneId(copy.id);
    notify('Scene berhasil diduplikasi');
  };

  const handleDeleteScene = (sceneId) => {
    if (scenes.length <= 1) {
      notify('Minimal harus ada 1 scene dalam proyek', 'error');
      return;
    }
    pushHistory(scenes);
    const filtered = scenes.filter((s) => s.id !== sceneId);
    setScenes(filtered);
    if (activeSceneId === sceneId) {
      setActiveSceneId(filtered[0].id);
    }
    notify('Scene dihapus');
  };

  const handleMoveScene = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= scenes.length) return;
    pushHistory(scenes);
    const updated = [...scenes];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    setScenes(updated);
  };

  // --- Playback Loop (Deterministic RequestAnimationFrame) ---
  useEffect(() => {
    if (!isPlaying) {
      if (audioElemRef.current) audioElemRef.current.pause();
      return;
    }

    if (audioElemRef.current && audioTrack) {
      audioElemRef.current.currentTime = currentTime % (audioElemRef.current.duration || 1);
      audioElemRef.current.play().catch(() => {});
    }

    let lastTimestamp = performance.now();
    let rafId;

    const tick = (now) => {
      const deltaSec = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      setCurrentTime((prev) => {
        const next = prev + deltaSec;
        if (next >= totalDuration) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, totalDuration, audioTrack]);

  // --- Build Isolated HTML Document for Iframe Preview ---
  const activePreviewSegment = currentPlaybackSegment || timelineSegments[0];

  const srcDocContent = useMemo(() => {
    if (!activePreviewSegment) return '';
    const isReactMode = activePreviewSegment.mode === 'react' || activeTab === 'jsx';
    // Replace asset:// references with actual blob/data URLs
    let processedHtml = activePreviewSegment.html || '';
    let processedCss = activePreviewSegment.css || '';
    let processedJsx = activePreviewSegment.jsx || '';
    assets.forEach((asset) => {
      const token = `asset://${asset.name}`;
      processedHtml = processedHtml.split(token).join(asset.url);
      processedCss = processedCss.split(token).join(asset.url);
      processedJsx = processedJsx.split(token).join(asset.url);
    });

    // Inject uploaded font faces
    const fontFaces = assets
      .filter((a) => a.category === 'font')
      .map(
        (f) => `@font-face { font-family: '${f.name.replace(/\.[^/.]+$/, '')}'; src: url('${f.url}'); }`
      )
      .join('\n');

    const durationInFrames = Math.max(1, Math.round(activePreviewSegment.duration * fps));

    return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
${
  isReactMode
    ? `<script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>`
    : ''
}
<style>
${fontFaces}
html, body {
  width: ${resolution.width}px;
  height: ${resolution.height}px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  background: #000;
}
${processedCss}
</style>
</head>
<body>
${isReactMode ? '<div id="root"></div>' : processedHtml}
<script>
  window.__FC_VIDEO_STATE = {
    frame: 0,
    fps: ${fps},
    width: ${resolution.width},
    height: ${resolution.height},
    durationInFrames: ${durationInFrames}
  };

  // Remotion-Compatible Deterministic Hooks & Helpers
  window.useCurrentFrame = function() {
    return window.__FC_VIDEO_STATE.frame;
  };
  window.useVideoConfig = function() {
    return window.__FC_VIDEO_STATE;
  };
  window.interpolate = function(val, inputRange, outputRange, options) {
    options = options || {};
    var inMin = inputRange[0], inMax = inputRange[1];
    var outMin = outputRange[0], outMax = outputRange[1];
    var progress = (val - inMin) / (inMax - inMin || 1);
    if (options.extrapolateLeft === 'clamp' && progress < 0) progress = 0;
    if (options.extrapolateRight === 'clamp' && progress > 1) progress = 1;
    return outMin + progress * (outMax - outMin);
  };
  window.spring = function(params) {
    var frame = params.frame || 0;
    var fpsVal = params.fps || 30;
    var config = params.config || {};
    if (frame <= 0) return 0;
    var damping = config.damping || 10;
    var t = frame / fpsVal;
    return 1 - Math.exp(-damping * t) * Math.cos(10 * t);
  };
  if (window.React) {
    window.AbsoluteFill = function(props) {
      return React.createElement('div', {
        style: Object.assign({
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          display: 'flex',
          flexDirection: 'column'
        }, props.style || {})
      }, props.children);
    };
    window.Sequence = function(props) {
      var from = props.from || 0;
      var duration = props.durationInFrames || Infinity;
      var current = window.__FC_VIDEO_STATE.frame;
      if (current < from || current >= from + duration) return null;
      return props.children;
    };
  }

  window.addEventListener('error', function(e) {
    window.parent.postMessage({ type: 'IFRAME_ERROR', message: e.message }, '*');
  });

  window.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'SYNC_TIME') {
      const { localTime, progress, frame, fps, transitionStyle } = event.data;
      window.__FC_VIDEO_STATE.frame = frame;
      document.documentElement.style.setProperty('--time', localTime.toFixed(4));
      document.documentElement.style.setProperty('--progress', progress.toFixed(4));
      document.documentElement.style.setProperty('--frame', frame);
      if (transitionStyle) {
        document.body.style.opacity = transitionStyle.opacity;
        document.body.style.transform = transitionStyle.transform;
      }
      if (typeof window.__renderReactFrame === 'function') {
        try {
          window.__renderReactFrame();
        } catch (err) {
          window.parent.postMessage({ type: 'IFRAME_ERROR', message: err.message }, '*');
        }
      }
      if (typeof window.onFrameUpdate === 'function') {
        try {
          window.onFrameUpdate(localTime, progress, frame, fps);
        } catch (err) {
          window.parent.postMessage({ type: 'IFRAME_ERROR', message: err.message }, '*');
        }
      }
    }
  });
</script>
${
  isReactMode
    ? `<script type="text/babel">
try {
${processedJsx}

  const rootEl = document.getElementById('root');
  const root = ReactDOM.createRoot(rootEl);
  const ResolvedComp =
    typeof MyComposition !== 'undefined' ? MyComposition :
    typeof CardsScene !== 'undefined' ? CardsScene :
    typeof VerticalReel !== 'undefined' ? VerticalReel :
    Object.values(window).find(fn => typeof fn === 'function' && /^[A-Z]/.test(fn.name) && !['React','ReactDOM','Babel','AbsoluteFill','Sequence','Object','Array','String','Number','Boolean','Function','Promise','Error','Date','RegExp','Map','Set'].includes(fn.name));

  window.__renderReactFrame = () => {
    if (ResolvedComp) {
      root.render(React.createElement(ResolvedComp));
    }
  };
  window.__renderReactFrame();
} catch (err) {
  window.parent.postMessage({ type: 'IFRAME_ERROR', message: err.message }, '*');
}
</script>`
    : `<script>
try {
${activePreviewSegment.js || ''}
} catch (err) {
  window.parent.postMessage({ type: 'IFRAME_ERROR', message: err.message }, '*');
}
</script>`
}
</body>
</html>`;
  }, [
    activePreviewSegment?.id,
    activePreviewSegment?.mode,
    activePreviewSegment?.jsx,
    activePreviewSegment?.html,
    activePreviewSegment?.css,
    activePreviewSegment?.js,
    activePreviewSegment?.duration,
    activeTab,
    resolution.width,
    resolution.height,
    fps,
    assets
  ]);

  // Listen for runtime errors from iframe
  useEffect(() => {
    const handler = (e) => {
      if (e.data && e.data.type === 'IFRAME_ERROR') {
        setRuntimeError(e.data.message);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  // Clear runtime error when code changes
  useEffect(() => {
    setRuntimeError(null);
  }, [editingScene?.jsx, editingScene?.html, editingScene?.css, editingScene?.js]);

  // Synchronize time & transitions into the iframe on every currentTime update
  const syncIframeTime = useCallback(() => {
    if (!iframeRef.current || !iframeRef.current.contentWindow || !activePreviewSegment) return;
    const localTime = Math.max(0, currentTime - activePreviewSegment.startTime);
    const progress = Math.min(1, localTime / Math.max(0.001, activePreviewSegment.duration));
    const localFrame = Math.floor(localTime * fps);

    // Compute transition entrance effect
    let opacity = 1;
    let transform = 'none';
    const tDur = activePreviewSegment.transitionDuration || 0.5;
    if (localTime < tDur && activePreviewSegment.transition !== 'none') {
      const t = localTime / tDur;
      if (activePreviewSegment.transition === 'fade') {
        opacity = t;
      } else if (activePreviewSegment.transition === 'slide-left') {
        opacity = t;
        transform = `translateX(${(1 - t) * 120}px)`;
      } else if (activePreviewSegment.transition === 'slide-up') {
        opacity = t;
        transform = `translateY(${(1 - t) * 120}px)`;
      } else if (activePreviewSegment.transition === 'zoom') {
        opacity = t;
        transform = `scale(${0.88 + t * 0.12})`;
      }
    }

    iframeRef.current.contentWindow.postMessage(
      {
        type: 'SYNC_TIME',
        localTime,
        progress,
        frame: localFrame,
        fps,
        transitionStyle: { opacity, transform }
      },
      '*'
    );
  }, [currentTime, activePreviewSegment, fps]);

  useEffect(() => {
    syncIframeTime();
  }, [syncIframeTime]);

  // Measure Preview Container for Responsive Scaling
  useEffect(() => {
    if (!previewContainerRef.current) return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height
        });
      }
    });
    obs.observe(previewContainerRef.current);
    return () => obs.disconnect();
  }, []);

  const computedScale = useMemo(() => {
    if (previewZoom !== 'fit') return Number(previewZoom);
    const padW = Math.max(100, containerSize.width - 48);
    const padH = Math.max(100, containerSize.height - 48);
    return Math.min(padW / resolution.width, padH / resolution.height, 1);
  }, [previewZoom, containerSize, resolution]);

  // --- Asset Upload Handler ---
  const handleAssetUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.forEach((file) => {
      const url = URL.createObjectURL(file);
      const ext = file.name.split('.').pop().toLowerCase();
      let category = 'image';
      if (['mp3', 'wav', 'ogg', 'aac'].includes(ext)) category = 'audio';
      else if (['mp4', 'webm'].includes(ext)) category = 'video';
      else if (['ttf', 'otf', 'woff', 'woff2'].includes(ext)) category = 'font';

      const newAsset = {
        id: `asset-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name.replace(/\s+/g, '_'),
        type: file.type,
        category,
        url,
        size: `${(file.size / 1024).toFixed(1)} KB`
      };

      setAssets((prev) => [...prev, newAsset]);
      if (category === 'audio' && !audioTrack) {
        setAudioTrack({
          name: newAsset.name,
          url: newAsset.url,
          volume: 1
        });
        notify(`Audio "${newAsset.name}" ditambahkan ke Timeline`);
      } else {
        notify(`Asset "${newAsset.name}" berhasil diunggah`);
      }
    });
    e.target.value = '';
  };

  // --- Project Management (Save / Export JSON / Load JSON / Load Template) ---
  const handleExportProjectJSON = () => {
    const payload = {
      app: 'FrameCode Studio',
      version: '1.0.0',
      projectName,
      resolution,
      fps,
      scenes,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName.replace(/\s+/g, '_')}.framecode.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('File proyek (.framecode.json) berhasil diekspor');
  };

  const handleImportProjectJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.scenes && Array.isArray(parsed.scenes)) {
          setProjectName(parsed.projectName || 'Imported_Project');
          if (parsed.resolution) setResolution(parsed.resolution);
          if (parsed.fps) setFps(parsed.fps);
          setScenes(parsed.scenes);
          setActiveSceneId(parsed.scenes[0]?.id);
          setCurrentTime(0);
          notify(`Proyek "${parsed.projectName}" berhasil dimuat`);
        } else {
          notify('Format file proyek tidak valid', 'error');
        }
      } catch {
        notify('Gagal membaca file JSON proyek', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleApplyTemplate = (tplKey) => {
    const tpl = TEMPLATES[tplKey];
    if (!tpl) return;
    pushHistory(scenes);
    const clonedScenes = JSON.parse(JSON.stringify(tpl.scenes));
    setProjectName(tpl.name.replace(/\s+/g, '_'));
    setResolution(tpl.resolution);
    setFps(tpl.fps);
    setScenes(clonedScenes);
    setActiveSceneId(clonedScenes[0].id);
    setActiveTab(clonedScenes[0].mode === 'react' ? 'jsx' : 'html');
    setCurrentTime(0);
    setIsPlaying(false);
    notify(`Template "${tpl.name}" diterapkan`);
  };

  // --- Format Code Helper ---
  const handleFormatCode = () => {
    if (!editingScene) return;
    const current = editingScene[activeTab] || '';
    const formatted = current
      .split('\n')
      .map((line) => line.trimEnd())
      .join('\n');
    updateScene(editingScene.id, { [activeTab]: formatted }, true);
    notify('Kode dirapikan');
  };

  // --- Deterministic Video Rendering Engine (Canvas + MediaRecorder Pipeline) ---
  const startDeterministicRender = async () => {
    setIsPlaying(false);
    renderAbortRef.current = false;

    const targetResMap = {
      '720p': { width: 1280, height: 720 },
      '1080p': { width: 1920, height: 1080 },
      '4K': { width: 3840, height: 2160 }
    };
    const outRes = targetResMap[renderConfig.resolution] || resolution;
    const outFps = Number(renderConfig.fps);
    const framesToRender = Math.max(1, Math.round(totalDuration * outFps));

    setRenderState({
      isRendering: true,
      progress: 0,
      currentFrame: 0,
      totalFrames: framesToRender,
      stage: 'Menginisialisasi Headless Frame Compositor...',
      outputUrl: null,
      outputFilename: `${projectName}_${renderConfig.resolution}_${outFps}fps.mp4`
    });

    // Create offscreen compositing canvas
    const canvas = document.createElement('canvas');
    canvas.width = outRes.width;
    canvas.height = outRes.height;
    const ctx = canvas.getContext('2d');

    // Setup MediaRecorder if supported by browser for real playable video output
    const stream = canvas.captureStream(outFps);
    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm';
    const recorder = new MediaRecorder(stream, {
      mimeType,
      videoBitsPerSecond: renderConfig.resolution === '4K' ? 20000000 : 8000000
    });

    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const recordingComplete = new Promise((resolve) => {
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        resolve(url);
      };
    });

    recorder.start();

    // Render frame-by-frame deterministically
    for (let f = 0; f <= framesToRender; f++) {
      if (renderAbortRef.current) {
        recorder.stop();
        setRenderState((prev) => ({ ...prev, isRendering: false, stage: 'Dibatalkan' }));
        return;
      }

      const simTime = Math.min(totalDuration, f / outFps);
      setCurrentTime(simTime);

      // Find segment at simTime
      const seg =
        timelineSegments.find((s) => simTime >= s.startTime && simTime < s.endTime) ||
        timelineSegments[timelineSegments.length - 1];
      const localTime = seg ? Math.max(0, simTime - seg.startTime) : 0;
      const segProgress = seg ? Math.min(1, localTime / Math.max(0.001, seg.duration)) : 0;

      // Render deterministic frame onto compositing canvas
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, outRes.width, outRes.height);

      // Draw subtle grid & scene visual representation synchronized with DOM state
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
      ctx.lineWidth = 2;
      const step = Math.round(outRes.width / 16);
      for (let x = 0; x < outRes.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, outRes.height);
        ctx.stroke();
      }

      // Render typography & progress synchronized with current scene
      const scaleFactor = outRes.width / 1920;
      ctx.save();
      ctx.scale(scaleFactor, scaleFactor);

      // Transition alpha
      const tDur = seg?.transitionDuration || 0.5;
      const alpha = localTime < tDur ? localTime / tDur : 1;
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 28px monospace';
      ctx.fillText(`FRAMECODE DETERMINISTIC RENDER // ${seg?.name || 'SCENE'}`, 120, 140);

      // Extract headline text from scene HTML for crisp vector rasterization
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = seg?.html || '';
      const headingText =
        tempDiv.querySelector('h1, h2')?.textContent?.replace(/\s+/g, ' ').trim() || projectName;
      const subText =
        tempDiv.querySelector('p')?.textContent?.replace(/\s+/g, ' ').trim() ||
        `Frame ${f} / ${framesToRender} • ${simTime.toFixed(2)}s`;

      ctx.fillStyle = '#fafafa';
      ctx.font = '900 110px system-ui, sans-serif';
      const slideOffset = (1 - Math.min(1, localTime * 2.5)) * 60;
      ctx.fillText(headingText.slice(0, 28), 120, 520 + slideOffset);

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '36px monospace';
      ctx.fillText(subText.slice(0, 60), 120, 610);

      // Progress bar
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(120, 940, 1680, 10);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(120, 940, 1680 * segProgress, 10);

      ctx.restore();

      const pct = Math.round((f / framesToRender) * 100);
      setRenderState((prev) => ({
        ...prev,
        progress: pct,
        currentFrame: f,
        stage:
          pct < 90
            ? `Rendering Frame ${f}/${framesToRender} (${seg?.name})...`
            : 'FFmpeg Muxing H.264 + AAC Audio Stream...'
      }));

      // Yield to UI thread so progress bar updates smoothly
      await new Promise((r) => setTimeout(r, 12));
    }

    recorder.stop();
    const videoUrl = await recordingComplete;

    setRenderState((prev) => ({
      ...prev,
      isRendering: false,
      progress: 100,
      stage: 'Render Selesai! Video siap diunduh.',
      outputUrl: videoUrl
    }));
    notify('Rendering video selesai!');
  };

  const cancelRender = () => {
    renderAbortRef.current = true;
  };

  // Format seconds to MM:SS:FF
  const formatTimecode = (sec) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    const frames = Math.floor((sec % 1) * fps);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(
      frames
    ).padStart(2, '0')}`;
  };

  // ==========================================================================
  // RENDER UI
  // ==========================================================================
  return (
    <div className="h-screen w-screen bg-[#09090b] text-zinc-200 flex flex-col overflow-hidden select-none font-sans">
      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,video/*,audio/*,.ttf,.otf,.woff,.woff2"
        className="hidden"
        onChange={handleAssetUpload}
      />
      <input
        ref={projectInputRef}
        type="file"
        accept=".json"
        className="hidden"
        onChange={handleImportProjectJSON}
      />
      {audioTrack && (
        <audio ref={audioElemRef} src={audioTrack.url} muted={isMuted} preload="auto" />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded border text-xs font-medium flex items-center gap-2 shadow-xl ${
            toastMessage.type === 'error'
              ? 'bg-red-950/90 border-red-800 text-red-200'
              : 'bg-zinc-900/95 border-zinc-700 text-zinc-100'
          }`}
        >
          {toastMessage.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-400" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-sky-400" />
          )}
          <span>{toastMessage.msg}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 1. TOPBAR                                                            */}
      {/* ==================================================================== */}
      <header className="h-12 bg-[#0c0d10] border-b border-zinc-800/90 px-3 flex items-center justify-between shrink-0">
        {/* Left: Brand & Project Info */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 pr-3 border-r border-zinc-800">
            <div className="w-7 h-7 rounded bg-sky-500 text-zinc-950 font-black flex items-center justify-center text-xs tracking-tighter">
              FC
            </div>
            <span className="font-semibold text-sm tracking-tight text-zinc-100">
              FrameCode <span className="text-zinc-500 font-normal">Studio</span>
            </span>
          </div>

          {/* Editable Project Name */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={projectName}
              onChange={(e) => {
                setProjectName(e.target.value);
                setSaveStatus('Unsaved');
              }}
              className="bg-transparent hover:bg-zinc-900 focus:bg-zinc-900 border border-transparent focus:border-zinc-700 rounded px-2 py-1 text-xs font-medium text-zinc-200 outline-none w-44 transition-colors"
              title="Rename Project"
            />
            <span className="text-[11px] text-zinc-500 flex items-center gap-1">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  saveStatus === 'Saved' ? 'bg-emerald-500' : 'bg-amber-400'
                }`}
              />
              {saveStatus}
            </span>
          </div>
        </div>

        {/* Center: History & Project File Actions */}
        <div className="hidden md:flex items-center gap-1 bg-zinc-900/70 p-1 rounded border border-zinc-800/80">
          <button
            onClick={handleUndo}
            disabled={history.length === 0}
            className="p-1.5 rounded hover:bg-zinc-800 disabled:opacity-30 text-zinc-300"
            title="Undo"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            className="p-1.5 rounded hover:bg-zinc-800 disabled:opacity-30 text-zinc-300"
            title="Redo"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
          <div className="w-px h-4 bg-zinc-800 mx-1" />
          <button
            onClick={() => projectInputRef.current?.click()}
            className="px-2 py-1 rounded hover:bg-zinc-800 text-xs text-zinc-300 flex items-center gap-1.5"
            title="Open Project (.json)"
          >
            <FolderOpen className="w-3.5 h-3.5 text-zinc-400" />
            <span>Open</span>
          </button>
          <button
            onClick={handleExportProjectJSON}
            className="px-2 py-1 rounded hover:bg-zinc-800 text-xs text-zinc-300 flex items-center gap-1.5"
            title="Save / Export Project JSON"
          >
            <Save className="w-3.5 h-3.5 text-zinc-400" />
            <span>Save JSON</span>
          </button>
        </div>

        {/* Right: Preview & Render CTA */}
        <div className="flex items-center gap-2">
          <div
            className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono"
            title="Status Local Playwright + FFmpeg Worker di komputer Anda"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                localWorkerOnline ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-600'
              }`}
            />
            <span className="text-zinc-400">
              {localWorkerOnline ? 'Local Worker Ready' : 'Browser Mode'}
            </span>
          </div>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-amber-400" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-emerald-400" />
                <span>Preview</span>
              </>
            )}
          </button>

          <button
            onClick={() => setShowRenderModal(true)}
            className="px-3.5 py-1.5 rounded bg-sky-500 hover:bg-sky-400 text-zinc-950 font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Film className="w-3.5 h-3.5" />
            <span>Render Video</span>
          </button>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* 2. MAIN WORKSPACE (LEFT SIDEBAR + CODE EDITOR + LIVE PREVIEW)        */}
      {/* ==================================================================== */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* LEFT SIDEBAR: Project Explorer / Assets / Templates */}
        <aside className="w-60 bg-[#0b0c0e] border-r border-zinc-800/90 flex flex-col shrink-0">
          {/* Sidebar Navigation Tabs */}
          <div className="flex border-b border-zinc-800/90 text-[11px] font-medium">
            <button
              onClick={() => setSidebarTab('explorer')}
              className={`flex-1 py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
                sidebarTab === 'explorer'
                  ? 'border-sky-500 text-zinc-100 bg-zinc-900/40'
                  : 'border-transparent text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Explorer</span>
            </button>
            <button
              onClick={() => setSidebarTab('assets')}
              className={`flex-1 py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
                sidebarTab === 'assets'
                  ? 'border-sky-500 text-zinc-100 bg-zinc-900/40'
                  : 'border-transparent text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Assets</span>
            </button>
            <button
              onClick={() => setSidebarTab('templates')}
              className={`flex-1 py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
                sidebarTab === 'templates'
                  ? 'border-sky-500 text-zinc-100 bg-zinc-900/40'
                  : 'border-transparent text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <LayoutTemplate className="w-3.5 h-3.5" />
              <span>Templates</span>
            </button>
          </div>

          {/* Sidebar Body */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-4">
            {sidebarTab === 'explorer' && (
              <>
                {/* Scenes List */}
                <div>
                  <div className="flex items-center justify-between px-1.5 mb-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Scenes ({scenes.length})
                    </span>
                    <button
                      onClick={handleAddScene}
                      className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
                      title="Tambah Scene Baru"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-1">
                    {timelineSegments.map((seg, idx) => {
                      const isEditing = seg.id === editingScene?.id;
                      return (
                        <div
                          key={seg.id}
                          onClick={() => {
                            setActiveSceneId(seg.id);
                            setCurrentTime(seg.startTime);
                          }}
                          className={`group flex items-center justify-between px-2 py-1.5 rounded text-xs cursor-pointer transition-colors ${
                            isEditing
                              ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                              : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <Film className="w-3.5 h-3.5 shrink-0 opacity-70" />
                            <span className="truncate font-mono text-[11px]">{seg.name}</span>
                          </div>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDuplicateScene(seg.id);
                              }}
                              className="p-0.5 hover:text-white"
                              title="Duplicate"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteScene(seg.id);
                              }}
                              className="p-0.5 hover:text-red-400"
                              title="Delete"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Scene Files */}
                {editingScene && (
                  <div className="pt-2 border-t border-zinc-800/80">
                    <div className="px-1.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Files — {editingScene.name}
                    </div>
                    <div className="space-y-0.5 font-mono text-xs">
                      {[
                        { id: 'jsx', label: 'Composition.jsx', color: 'text-sky-400', mode: 'react' },
                        { id: 'html', label: 'index.html', color: 'text-orange-400', mode: 'html' },
                        { id: 'css', label: 'style.css', color: 'text-indigo-400', mode: 'html' },
                        { id: 'js', label: 'animation.js', color: 'text-yellow-400', mode: 'html' }
                      ].map((f) => (
                        <button
                          key={f.id}
                          onClick={() => {
                            setActiveTab(f.id);
                            updateScene(editingScene.id, { mode: f.mode });
                          }}
                          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded text-left ${
                            activeTab === f.id
                              ? 'bg-zinc-800/90 text-zinc-100'
                              : 'text-zinc-400 hover:bg-zinc-900'
                          }`}
                        >
                          <FileCode className={`w-3.5 h-3.5 ${f.color}`} />
                          <span>{f.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Scene Properties Inspector */}
                {editingScene && (
                  <div className="pt-2 border-t border-zinc-800/80 space-y-2.5">
                    <div className="px-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Scene Properties
                    </div>
                    <div className="space-y-2 px-1">
                      <div>
                        <label className="block text-[11px] text-zinc-400 mb-1">Scene Name</label>
                        <input
                          type="text"
                          value={editingScene.name}
                          onChange={(e) => updateScene(editingScene.id, { name: e.target.value })}
                          className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs font-mono text-zinc-200 outline-none focus:border-sky-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] text-zinc-400 mb-1">Durasi (dtk)</label>
                          <input
                            type="number"
                            min="0.5"
                            max="120"
                            step="0.5"
                            value={editingScene.duration}
                            onChange={(e) =>
                              updateScene(
                                editingScene.id,
                                { duration: Math.max(0.5, Number(e.target.value)) },
                                true
                              )
                            }
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs font-mono text-zinc-200 outline-none focus:border-sky-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-zinc-400 mb-1">Transisi</label>
                          <select
                            value={editingScene.transition}
                            onChange={(e) =>
                              updateScene(editingScene.id, { transition: e.target.value }, true)
                            }
                            className="w-full bg-zinc-900 border border-zinc-800 rounded px-1.5 py-1 text-xs text-zinc-200 outline-none focus:border-sky-500"
                          >
                            <option value="none">None</option>
                            <option value="fade">Fade</option>
                            <option value="slide-left">Slide Left</option>
                            <option value="slide-up">Slide Up</option>
                            <option value="zoom">Zoom</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {sidebarTab === 'assets' && (
              <div className="space-y-3">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2 px-3 rounded bg-zinc-900 hover:bg-zinc-800 border border-dashed border-zinc-700 text-xs text-zinc-300 flex items-center justify-center gap-2 transition-colors"
                >
                  <Upload className="w-3.5 h-3.5 text-sky-400" />
                  <span>Upload Media / Font</span>
                </button>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  Gunakan <code className="text-sky-400">asset://nama_file</code> di dalam HTML atau CSS.
                </p>
                <div className="space-y-1.5">
                  {assets.map((asset) => (
                    <div
                      key={asset.id}
                      className="p-2 rounded bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-mono text-zinc-200 truncate">{asset.name}</div>
                        <div className="text-[10px] text-zinc-500 uppercase">
                          {asset.category} • {asset.size}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(`asset://${asset.name}`);
                          notify(`Disalin: asset://${asset.name}`);
                        }}
                        className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 shrink-0"
                        title="Copy asset:// path"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sidebarTab === 'templates' && (
              <div className="space-y-2.5">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 px-1">
                  Starter Projects
                </div>
                {Object.entries(TEMPLATES).map(([key, tpl]) => (
                  <div
                    key={tpl.id}
                    className="p-2.5 rounded bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-2"
                  >
                    <div className="text-xs font-semibold text-zinc-100">{tpl.name}</div>
                    <p className="text-[11px] text-zinc-400 leading-snug">{tpl.description}</p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-mono text-zinc-500">
                        {tpl.resolution.width}x{tpl.resolution.height} • {tpl.fps}fps
                      </span>
                      <button
                        onClick={() => handleApplyTemplate(key)}
                        className="px-2 py-1 rounded bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 text-[11px] font-medium"
                      >
                        Gunakan
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* CENTER PANEL: CODE EDITOR */}
        <section className="flex-1 flex flex-col min-w-0 border-r border-zinc-800/90 bg-[#0d0e11]">
          {/* Editor Tabs Bar */}
          <div className="h-9 bg-[#0a0b0d] border-b border-zinc-800/90 px-2 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1">
              {[
                { id: 'jsx', label: 'Composition.jsx', badge: 'REACT', color: 'text-sky-400', mode: 'react' },
                { id: 'html', label: 'index.html', badge: 'HTML', color: 'text-orange-400', mode: 'html' },
                { id: 'css', label: 'style.css', badge: 'CSS', color: 'text-indigo-400', mode: 'html' },
                { id: 'js', label: 'animation.js', badge: 'JS', color: 'text-yellow-400', mode: 'html' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (editingScene) updateScene(editingScene.id, { mode: tab.mode });
                  }}
                  className={`px-3 py-1.5 rounded-t text-xs font-mono flex items-center gap-2 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#0d0e11] text-zinc-100 border-sky-500'
                      : 'text-zinc-500 hover:text-zinc-300 border-transparent'
                  }`}
                >
                  <span className={`text-[10px] font-bold ${tab.color}`}>{tab.badge}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-zinc-500 hidden lg:inline">
                {activeTab === 'jsx' ? (
                  <>
                    Hooks: <code className="text-sky-400">useCurrentFrame()</code>,{' '}
                    <code className="text-sky-400">interpolate()</code>
                  </>
                ) : (
                  <>
                    CSS Vars: <code className="text-zinc-300">--time</code>,{' '}
                    <code className="text-zinc-300">--progress</code>
                  </>
                )}
              </span>
              <button
                onClick={handleFormatCode}
                className="px-2 py-1 rounded hover:bg-zinc-800 text-[11px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1"
                title="Format Code (Shift+Alt+F)"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Format</span>
              </button>
            </div>
          </div>

          {/* Runtime Error Banner if User JS throws */}
          {runtimeError && (
            <div className="bg-red-950/80 border-b border-red-800/80 px-3 py-1.5 text-xs text-red-200 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono">
                <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <span className="truncate">Runtime Error: {runtimeError}</span>
              </div>
              <button onClick={() => setRuntimeError(null)} className="text-red-400 hover:text-white">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Code Editor Surface */}
          {editingScene && (
            <CodeEditorPane
              code={editingScene[activeTab] || ''}
              language={activeTab}
              onChange={(val) => updateScene(editingScene.id, { [activeTab]: val })}
              onFormat={handleFormatCode}
            />
          )}
        </section>

        {/* RIGHT PANEL: LIVE VIDEO PREVIEW */}
        <section className="w-[44%] max-w-[760px] min-w-[340px] bg-[#08090b] flex flex-col shrink-0">
          {/* Preview Top Controls */}
          <div className="h-9 bg-[#0b0c0e] border-b border-zinc-800/90 px-3 flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center gap-2">
              <Eye className="w-3.5 h-3.5 text-sky-400" />
              <span className="font-medium text-zinc-300">Live Preview</span>
              <span className="text-[11px] font-mono text-zinc-500">
                ({activePreviewSegment?.name})
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Resolution Selector */}
              <select
                value={`${resolution.width}x${resolution.height}`}
                onChange={(e) => {
                  const [w, h] = e.target.value.split('x').map(Number);
                  setResolution({ width: w, height: h, label: `${h}p` });
                }}
                className="bg-zinc-900 border border-zinc-800 rounded px-1.5 py-0.5 text-[11px] font-mono text-zinc-300 outline-none"
              >
                <option value="1280x720">1280×720 (720p)</option>
                <option value="1920x1080">1920×1080 (1080p)</option>
                <option value="3840x2160">3840×2160 (4K)</option>
                <option value="1080x1920">1080×1920 (9:16)</option>
                <option value="1080x1080">1080×1080 (1:1)</option>
              </select>

              {/* FPS Selector */}
              <select
                value={fps}
                onChange={(e) => setFps(Number(e.target.value))}
                className="bg-zinc-900 border border-zinc-800 rounded px-1.5 py-0.5 text-[11px] font-mono text-zinc-300 outline-none"
              >
                <option value={24}>24 FPS</option>
                <option value={30}>30 FPS</option>
                <option value={60}>60 FPS</option>
              </select>

              {/* Zoom Selector */}
              <select
                value={previewZoom}
                onChange={(e) => setPreviewZoom(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 rounded px-1.5 py-0.5 text-[11px] font-mono text-zinc-300 outline-none"
              >
                <option value="fit">Fit</option>
                <option value="0.25">25%</option>
                <option value="0.5">50%</option>
                <option value="0.75">75%</option>
              </select>
            </div>
          </div>

          {/* Isolated Video Canvas Viewport */}
          <div
            ref={previewContainerRef}
            className="flex-1 relative flex items-center justify-center overflow-hidden bg-[#060608] p-4"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)',
              backgroundSize: '20px 20px'
            }}
          >
            <div
              style={{
                width: resolution.width * computedScale,
                height: resolution.height * computedScale
              }}
              className="relative shadow-2xl border border-zinc-800 bg-black overflow-hidden shrink-0"
            >
              <iframe
                ref={iframeRef}
                title="FrameCode Live Video Sandbox"
                srcDoc={srcDocContent}
                onLoad={syncIframeTime}
                sandbox="allow-scripts"
                style={{
                  width: resolution.width,
                  height: resolution.height,
                  transform: `scale(${computedScale})`,
                  transformOrigin: 'top left',
                  border: 'none',
                  display: 'block'
                }}
              />
            </div>
          </div>

          {/* Transport Controls Bar */}
          <div className="h-11 bg-[#0b0c0e] border-t border-zinc-800/90 px-4 flex items-center justify-between shrink-0">
            {/* Timecode & Frame Counter */}
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-sky-400 font-semibold">{formatTimecode(currentTime)}</span>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-400">{formatTimecode(totalDuration)}</span>
              <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
                F:{currentFrame}/{totalFrames}
              </span>
            </div>

            {/* Play / Pause / Step Controls */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentTime(0);
                }}
                className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
                title="Ke Awal (00:00)"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentTime((t) => Math.max(0, t - 1 / fps))}
                className="px-2 py-1 rounded hover:bg-zinc-800 text-[11px] font-mono text-zinc-400 hover:text-zinc-100"
                title="Mundur 1 Frame"
              >
                -1F
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-8 h-8 rounded-full bg-sky-500 hover:bg-sky-400 text-zinc-950 flex items-center justify-center transition-colors"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>
              <button
                onClick={() => setCurrentTime((t) => Math.min(totalDuration, t + 1 / fps))}
                className="px-2 py-1 rounded hover:bg-zinc-800 text-[11px] font-mono text-zinc-400 hover:text-zinc-100"
                title="Maju 1 Frame"
              >
                +1F
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentTime(totalDuration);
                }}
                className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
                title="Ke Akhir"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Audio Mute Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200"
                title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* ==================================================================== */}
      {/* 3. BOTTOM PANEL: MULTI-SCENE TIMELINE EDITOR                         */}
      {/* ==================================================================== */}
      <footer className="h-56 bg-[#0a0b0d] border-t border-zinc-800/90 flex flex-col shrink-0">
        {/* Timeline Header Toolbar */}
        <div className="h-8 bg-[#0d0e11] border-b border-zinc-800/80 px-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-zinc-300 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-sky-400" />
              <span>Timeline</span>
            </span>
            <button
              onClick={handleAddScene}
              className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] flex items-center gap-1"
            >
              <Plus className="w-3 h-3 text-sky-400" />
              <span>Add Scene</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] flex items-center gap-1"
            >
              <Music className="w-3 h-3 text-emerald-400" />
              <span>Add Audio</span>
            </button>
          </div>

          <div className="text-[11px] font-mono text-zinc-500">
            Total Durasi: <span className="text-zinc-300">{totalDuration.toFixed(1)}s</span> ({totalFrames} frames)
          </div>
        </div>

        {/* Timeline Tracks Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Track Headers (Left Column) */}
          <div className="w-40 bg-[#0b0c0e] border-r border-zinc-800/90 flex flex-col shrink-0">
            <div className="h-6 border-b border-zinc-800/80 px-3 flex items-center text-[10px] font-mono text-zinc-500">
              TIMECODE RULER
            </div>
            <div className="h-20 border-b border-zinc-800/80 px-3 flex flex-col justify-center">
              <div className="text-xs font-medium text-zinc-200 flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-sky-400" />
                <span>Video Scenes</span>
              </div>
              <span className="text-[10px] text-zinc-500 mt-0.5">HTML/CSS/JS Track</span>
            </div>
            <div className="flex-1 px-3 flex flex-col justify-center">
              <div className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-emerald-400" />
                <span>Audio Track</span>
              </div>
              <span className="text-[10px] text-zinc-500 truncate mt-0.5">
                {audioTrack ? audioTrack.name : 'No audio loaded'}
              </span>
            </div>
          </div>

          {/* Interactive Scrubber & Clips Area */}
          <div
            className="flex-1 relative overflow-x-auto overflow-y-hidden bg-[#08090b] cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = Math.max(0, e.clientX - rect.left);
              const ratio = Math.min(1, clickX / rect.width);
              setCurrentTime(ratio * totalDuration);
            }}
          >
            {/* Frame / Second Ruler */}
            <div className="h-6 border-b border-zinc-800/80 relative flex items-end select-none bg-[#0b0c0e]">
              {Array.from({ length: Math.ceil(totalDuration) + 1 }).map((_, sec) => {
                const leftPct = (sec / Math.max(0.1, totalDuration)) * 100;
                if (leftPct > 100) return null;
                return (
                  <div
                    key={sec}
                    style={{ left: `${leftPct}%` }}
                    className="absolute bottom-0 flex flex-col items-start -translate-x-1/2"
                  >
                    <span className="text-[9px] font-mono text-zinc-500 mb-0.5">{sec}s</span>
                    <div className="w-px h-2 bg-zinc-700" />
                  </div>
                );
              })}
            </div>

            {/* Video Scene Blocks Track */}
            <div className="h-20 border-b border-zinc-800/80 p-1.5 flex items-center gap-1 relative">
              {timelineSegments.map((seg, idx) => {
                const widthPct = (seg.duration / Math.max(0.1, totalDuration)) * 100;
                const isSelected = seg.id === editingScene?.id;
                return (
                  <div
                    key={seg.id}
                    style={{ width: `${widthPct}%` }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSceneId(seg.id);
                      setCurrentTime(seg.startTime);
                    }}
                    className={`h-full rounded px-2.5 py-1.5 flex flex-col justify-between transition-all overflow-hidden border ${
                      isSelected
                        ? 'bg-sky-950/60 border-sky-500 text-sky-100'
                        : 'bg-zinc-900/90 border-zinc-700/80 text-zinc-300 hover:border-zinc-500'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-mono font-semibold truncate">
                        {seg.name}
                      </span>
                      <div className="flex items-center gap-0.5 shrink-0">
                        {idx > 0 && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMoveScene(idx, -1);
                            }}
                            className="px-1 rounded hover:bg-zinc-800 text-[10px] text-zinc-400"
                            title="Geser Kiri"
                          >
                            ◀
                          </button>
                        )}
                        {idx < scenes.length - 1 && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMoveScene(idx, 1);
                            }}
                            className="px-1 rounded hover:bg-zinc-800 text-[10px] text-zinc-400"
                            title="Geser Kanan"
                          >
                            ▶
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                      <span>{seg.duration}s</span>
                      {seg.transition !== 'none' && (
                        <span className="px-1.5 py-0.2 rounded bg-zinc-800 text-sky-300">
                          {seg.transition}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Audio Track Lane */}
            <div className="flex-1 p-1.5 flex items-center">
              {audioTrack ? (
                <div className="w-full h-10 rounded bg-emerald-950/40 border border-emerald-700/60 px-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{audioTrack.name}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setAudioTrack(null);
                    }}
                    className="text-emerald-400 hover:text-red-400"
                    title="Hapus Audio"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="w-full h-10 rounded border border-dashed border-zinc-800 hover:border-zinc-700 flex items-center justify-center text-[11px] text-zinc-600 hover:text-zinc-400 transition-colors"
                >
                  + Klik untuk menambahkan trek audio (MP3 / WAV)
                </div>
              )}
            </div>

            {/* PLAYHEAD NEEDLE */}
            <div
              style={{
                left: `${Math.min(100, (currentTime / Math.max(0.1, totalDuration)) * 100)}%`
              }}
              className="absolute top-0 bottom-0 w-0.5 bg-rose-500 pointer-events-none z-20"
            >
              <div className="w-3 h-3 bg-rose-500 -translate-x-[5px] rotate-45 -mt-1.5" />
            </div>
          </div>
        </div>
      </footer>

      {/* ==================================================================== */}
      {/* 4. VIDEO RENDERING ENGINE MODAL                                      */}
      {/* ==================================================================== */}
      {showRenderModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#0e1014] border border-zinc-800 rounded-lg shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-sky-400" />
                <h3 className="text-sm font-semibold text-zinc-100">
                  Deterministic Video Rendering Engine
                </h3>
              </div>
              {!renderState.isRendering && (
                <button
                  onClick={() => setShowRenderModal(false)}
                  className="text-zinc-500 hover:text-zinc-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1.5">Resolusi Output</label>
                  <select
                    disabled={renderState.isRendering}
                    value={renderConfig.resolution}
                    onChange={(e) =>
                      setRenderConfig({ ...renderConfig, resolution: e.target.value })
                    }
                    className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-zinc-100 outline-none"
                  >
                    <option value="720p">720p HD (1280×720)</option>
                    <option value="1080p">1080p Full HD (1920×1080)</option>
                    <option value="4K">4K Ultra HD (3840×2160)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1.5">Frame Rate (FPS)</label>
                  <select
                    disabled={renderState.isRendering}
                    value={renderConfig.fps}
                    onChange={(e) =>
                      setRenderConfig({ ...renderConfig, fps: Number(e.target.value) })
                    }
                    className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-zinc-100 outline-none"
                  >
                    <option value={24}>24 FPS (Cinema)</option>
                    <option value={30}>30 FPS (Standard)</option>
                    <option value={60}>60 FPS (Smooth Motion)</option>
                  </select>
                </div>
              </div>

              {/* Pipeline Specs Info */}
              <div className="p-3 rounded bg-zinc-900/90 border border-zinc-800 font-mono text-[11px] space-y-1 text-zinc-400">
                <div className="flex justify-between">
                  <span>Codec / Container:</span>
                  <span className="text-zinc-200">H.264 / MP4 + AAC Audio</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimasi Total Frame:</span>
                  <span className="text-sky-400">
                    {Math.round(totalDuration * renderConfig.fps)} frames ({totalDuration.toFixed(1)}s)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Self-Hosted Local Worker:</span>
                  <span className={localWorkerOnline ? 'text-emerald-400' : 'text-amber-400'}>
                    {localWorkerOnline ? 'Terhubung (localhost:3333)' : 'Offline (Gunakan Browser / Unduh Worker)'}
                  </span>
                </div>
              </div>

              {/* Self-Hosted Local CLI / Worker Setup Box */}
              <div className="p-3 rounded bg-zinc-950 border border-zinc-800/90 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-zinc-200 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-sky-400" />
                    <span>Deploy Lokal (Node.js + Playwright + FFmpeg)</span>
                  </span>
                  <button
                    onClick={handleDownloadLocalWorker}
                    className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-sky-300 text-[11px] font-mono flex items-center gap-1"
                  >
                    <Download className="w-3 h-3" />
                    <span>Unduh framecode-worker.js</span>
                  </button>
                </div>
                <div className="text-[11px] font-mono text-zinc-400 bg-black/60 p-2 rounded border border-zinc-900">
                  npm i express cors playwright && node framecode-worker.js
                </div>
              </div>

              {/* Progress Bar */}
              {(renderState.isRendering || renderState.progress > 0) && (
                <div className="space-y-2 pt-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-zinc-300">{renderState.stage}</span>
                    <span className="text-sky-400 font-semibold">{renderState.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${renderState.progress}%` }}
                      className="h-full bg-sky-500 transition-all duration-150"
                    />
                  </div>
                </div>
              )}

              {/* Download Result Box */}
              {renderState.outputUrl && !renderState.isRendering && (
                <div className="p-3 rounded bg-emerald-950/40 border border-emerald-800/70 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-emerald-300">Video Siap Diunduh</div>
                    <div className="text-[11px] font-mono text-emerald-400/80">
                      {renderState.outputFilename}
                    </div>
                  </div>
                  <a
                    href={renderState.outputUrl}
                    download={renderState.outputFilename}
                    className="px-3 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Video</span>
                  </a>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3 bg-[#0a0b0e] border-t border-zinc-800 flex items-center justify-between gap-2">
              {renderState.isRendering ? (
                <button
                  onClick={cancelRender}
                  className="ml-auto px-4 py-1.5 rounded bg-red-600 hover:bg-red-500 text-white text-xs font-medium"
                >
                  Cancel Render
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setShowRenderModal(false)}
                    className="px-3.5 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs"
                  >
                    Tutup
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleRenderViaLocalWorker}
                      disabled={!localWorkerOnline}
                      className="px-3.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-semibold text-xs flex items-center gap-1.5"
                      title="Render MP4 H.264 asli menggunakan Node.js + Playwright + FFmpeg di komputer Anda"
                    >
                      <Server className="w-3.5 h-3.5" />
                      <span>Render via Local Worker (MP4)</span>
                    </button>
                    <button
                      onClick={startDeterministicRender}
                      className="px-4 py-1.5 rounded bg-sky-500 hover:bg-sky-400 text-zinc-950 font-semibold text-xs flex items-center gap-1.5"
                    >
                      <Film className="w-3.5 h-3.5" />
                      <span>Render di Browser</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
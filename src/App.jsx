import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { DEFAULT_PROJECT, TEMPLATES } from './data/templates.js';
import { RENDER_RESOLUTIONS } from './lib/constants.js';
import { buildSceneDocument, transitionAt } from './lib/sceneDocument.js';
import { pingRenderer, renderProject } from './lib/renderClient.js';
import Topbar from './components/Topbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import EditorPanel from './components/EditorPanel.jsx';
import PreviewPanel from './components/PreviewPanel.jsx';
import Timeline from './components/Timeline.jsx';
import RenderModal from './components/RenderModal.jsx';
import LogPanel from './components/LogPanel.jsx';
import AiChatPanel from './components/AiChatPanel.jsx';
import SettingsModal, { DEFAULT_AI_CONFIG } from './components/SettingsModal.jsx';

const DEMO_ASSET = {
  id: 'asset-demo-svg',
  name: 'grid-overlay.svg',
  type: 'image/svg+xml',
  category: 'image',
  url: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><circle cx="50" cy="50" r="40" stroke="%2338bdf8" stroke-width="2" fill="none"/></svg>',
  size: '1.2 KB'
};

const EMPTY_RENDER_STATE = {
  isRendering: false,
  progress: 0,
  currentFrame: 0,
  totalFrames: 0,
  stage: '',
  outputUrl: null,
  outputFilename: '',
  outputPath: null
};

const readAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export default function App() {
  const [projectName, setProjectName] = useState('CodeMotion_Video');
  const [resolution, setResolution] = useState(DEFAULT_PROJECT.resolution);
  const [fps, setFps] = useState(DEFAULT_PROJECT.fps);
  const [scenes, setScenes] = useState(DEFAULT_PROJECT.scenes);
  const [activeSceneId, setActiveSceneId] = useState(DEFAULT_PROJECT.scenes[0].id);
  const [activeTab, setActiveTab] = useState('html');
  const [sidebarTab, setSidebarTab] = useState('explorer');
  const [showEditor, setShowEditor] = useState(true);
  const [showAiChat, setShowAiChat] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [aiConfig, setAiConfig] = useState(() => {
    try {
      return {
        ...DEFAULT_AI_CONFIG,
        ...JSON.parse(localStorage.getItem('codemotion_ai_config_v1') || '{}')
      };
    } catch {
      return DEFAULT_AI_CONFIG;
    }
  });
  const [showLogs, setShowLogs] = useState(false);
  const [logs, setLogs] = useState(() => [
    {
      id: 'boot-1',
      time: new Date().toTimeString().slice(0, 8),
      level: 'info',
      message: 'CodeMotion Studio siap (mode HTML / CSS / JS)'
    }
  ]);

  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);

  const [assets, setAssets] = useState([DEMO_ASSET]);
  const [audioTrack, setAudioTrack] = useState(null);
  const [isMuted, setIsMuted] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [previewZoom, setPreviewZoom] = useState('fit');
  const [saveStatus, setSaveStatus] = useState('Saved');

  const [showRenderModal, setShowRenderModal] = useState(false);
  const [renderConfig, setRenderConfig] = useState({ resolution: '1080p', fps: 30 });
  const [renderState, setRenderState] = useState(EMPTY_RENDER_STATE);
  const [rendererOnline, setRendererOnline] = useState(false);

  const [toastMessage, setToastMessage] = useState(null);
  const [runtimeError, setRuntimeError] = useState(null);

  const iframeRef = useRef(null);
  const audioElemRef = useRef(null);
  const previewContainerRef = useRef(null);
  const [containerSize, setContainerSize] = useState({ width: 640, height: 360 });
  const fileInputRef = useRef(null);
  const projectInputRef = useRef(null);
  const renderControllerRef = useRef(null);
  const syncRef = useRef(() => {});

  // --- Derived timeline ---
  const timelineSegments = useMemo(() => {
    let acc = 0;
    return scenes.map((scene, index) => {
      const startTime = acc;
      acc += scene.duration;
      return { ...scene, index, startTime, endTime: acc };
    });
  }, [scenes]);

  const totalDuration = useMemo(
    () => timelineSegments.reduce((sum, s) => sum + s.duration, 0),
    [timelineSegments]
  );
  const totalFrames = Math.max(1, Math.round(totalDuration * fps));
  const currentFrame = Math.min(totalFrames, Math.floor(currentTime * fps));

  const currentPlaybackSegment = useMemo(() => {
    if (!timelineSegments.length) return null;
    return (
      timelineSegments.find((seg) => currentTime >= seg.startTime && currentTime < seg.endTime) ||
      timelineSegments[timelineSegments.length - 1]
    );
  }, [timelineSegments, currentTime]);

  const editingScene = useMemo(
    () => scenes.find((s) => s.id === activeSceneId) || scenes[0],
    [scenes, activeSceneId]
  );

  // While paused the preview follows the scene being edited; during playback it follows the playhead.
  const previewSegment = useMemo(() => {
    if (isPlaying) return currentPlaybackSegment;
    return timelineSegments.find((s) => s.id === editingScene?.id) || timelineSegments[0];
  }, [isPlaying, currentPlaybackSegment, timelineSegments, editingScene]);

  const addLog = useCallback((level, message) => {
    setLogs((prev) => [
      ...prev.slice(-199),
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        time: new Date().toTimeString().slice(0, 8),
        level,
        message
      }
    ]);
  }, []);

  const notify = useCallback((msg, type = 'info') => {
    setToastMessage({ msg, type });
    addLog(type === 'error' ? 'error' : 'info', msg);
    setTimeout(() => setToastMessage(null), 3200);
  }, [addLog]);

  useEffect(() => {
    try {
      localStorage.setItem('codemotion_ai_config_v1', JSON.stringify(aiConfig));
    } catch {}
  }, [aiConfig]);

  // --- History ---
  const pushHistory = useCallback((prevScenes) => {
    setHistory((h) => [...h.slice(-19), JSON.parse(JSON.stringify(prevScenes))]);
    setRedoStack([]);
  }, []);

  const handleUndo = () => {
    if (!history.length) return;
    setRedoStack((r) => [...r, JSON.parse(JSON.stringify(scenes))]);
    setScenes(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
    notify('Undo perubahan terakhir');
  };

  const handleRedo = () => {
    if (!redoStack.length) return;
    setHistory((h) => [...h, JSON.parse(JSON.stringify(scenes))]);
    setScenes(redoStack[redoStack.length - 1]);
    setRedoStack((r) => r.slice(0, -1));
    notify('Redo perubahan');
  };

  const updateScene = useCallback(
    (sceneId, patch, recordHistory = false) => {
      setSaveStatus('Unsaved');
      setScenes((prev) => {
        if (recordHistory) pushHistory(prev);
        return prev.map((s) => (s.id === sceneId ? { ...s, ...patch } : s));
      });
    },
    [pushHistory]
  );

  useEffect(() => {
    if (saveStatus !== 'Unsaved') return;
    const timer = setTimeout(() => {
      setSaveStatus('Saving...');
      setTimeout(() => setSaveStatus('Saved'), 400);
    }, 1200);
    return () => clearTimeout(timer);
  }, [saveStatus, scenes, projectName]);

  // --- Scenes ---
  const handleAddScene = () => {
    pushHistory(scenes);
    const num = scenes.length + 1;
    const prefix = num < 10 ? `0${num}` : `${num}`;
    const newScene = {
      id: `scene-${Date.now()}`,
      name: `${prefix}_HTML_Scene`,
      mode: 'html',
      duration: 4,
      transition: 'fade',
      transitionDuration: 0.4,
      html: `<div class="scene-box">
  <div class="kicker">SCENE ${prefix}</div>
  <h1>Judul Scene ${num}</h1>
  <p>Edit HTML, CSS, dan JS untuk mengatur animasi.</p>
</div>`,
      css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  width: 100%;
  height: 100%;
  background: #09090b;
  color: #fafafa;
  font-family: system-ui, -apple-system, sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.scene-box {
  text-align: center;
  opacity: clamp(0, calc(var(--time, 0) * 2.5), 1);
  transform: translateY(calc((1 - clamp(0, calc(var(--time, 0) * 2.5), 1)) * 40px));
}
.kicker {
  font-family: monospace;
  font-size: 26px;
  letter-spacing: 6px;
  color: #38bdf8;
  margin-bottom: 20px;
}
h1 { font-size: 112px; font-weight: 900; margin-bottom: 18px; }
p { font-size: 34px; color: #a1a1aa; }`,
      js: `window.onFrameUpdate = (time, progress, frame, fps) => {
  // Kontrol animasi per frame di sini
};`
    };
    setScenes([...scenes, newScene]);
    setActiveSceneId(newScene.id);
    setActiveTab('html');
    notify(`Scene "${newScene.name}" ditambahkan`);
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
    if (activeSceneId === sceneId) setActiveSceneId(filtered[0].id);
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

  const handleReorderScene = (fromIndex, toIndex) => {
    if (
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= scenes.length ||
      toIndex >= scenes.length
    ) {
      return;
    }
    pushHistory(scenes);
    const updated = [...scenes];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    setScenes(updated);
  };

  const handleTidyScenes = () => {
    pushHistory(scenes);
    const tidyText = (str) =>
      String(str || '')
        .split('\n')
        .map((line) => line.trimEnd())
        .join('\n')
        .trim();

    const cleaned = scenes.map((s, idx) => {
      const prefix = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
      const baseName = String(s.name || 'Scene').replace(/^\d+[_-\s]*/, '') || 'Scene';
      return {
        ...s,
        name: `${prefix}_${baseName}`,
        duration: Math.max(0.5, Math.round((Number(s.duration) || 4) * 2) / 2),
        html: tidyText(s.html),
        css: tidyText(s.css),
        js: tidyText(s.js)
      };
    });
    setScenes(cleaned);
    notify(`${cleaned.length} scene dirapikan`);
  };

  const handleApplyAiAction = (actionData) => {
    if (!actionData) return;
    pushHistory(scenes);

    if (actionData.action === 'add_scene') {
      const num = scenes.length + 1;
      const prefix = num < 10 ? `0${num}` : `${num}`;
      const baseName = String(actionData.name || 'AI_Scene').replace(/^\d+[_-\s]*/, '');
      const newScene = {
        id: `scene-${Date.now()}`,
        name: `${prefix}_${baseName}`,
        mode: 'html',
        duration: Math.max(0.5, Number(actionData.duration) || 4),
        transition: actionData.transition || 'fade',
        transitionDuration: 0.4,
        html: actionData.html || '<div class="stage"></div>',
        css: actionData.css || '',
        js: actionData.js || ''
      };
      setScenes((prev) => [...prev, newScene]);
      setActiveSceneId(newScene.id);
      setActiveTab('html');
      notify(`AI menambahkan scene "${newScene.name}"`);
      return;
    }

    if (editingScene) {
      updateScene(editingScene.id, {
        mode: 'html',
        ...(actionData.name ? { name: actionData.name } : {}),
        ...(actionData.duration ? { duration: Math.max(0.5, Number(actionData.duration)) } : {}),
        ...(actionData.transition ? { transition: actionData.transition } : {}),
        ...(typeof actionData.html === 'string' ? { html: actionData.html } : {}),
        ...(typeof actionData.css === 'string' ? { css: actionData.css } : {}),
        ...(typeof actionData.js === 'string' ? { js: actionData.js } : {})
      });
      setActiveTab('html');
      notify(`AI memperbarui scene "${editingScene.name}"`);
    }
  };

  const handleSelectScene = (seg) => {
    setActiveSceneId(seg.id);
    setCurrentTime(seg.startTime);
  };

  const handleTab = (tab) => {
    setActiveTab(tab.id);
    if (editingScene) updateScene(editingScene.id, { mode: tab.mode });
  };

  const handleFormatCode = () => {
    if (!editingScene) return;
    const formatted = (editingScene[activeTab] || '')
      .split('\n')
      .map((line) => line.trimEnd())
      .join('\n');
    updateScene(editingScene.id, { [activeTab]: formatted }, true);
    notify('Kode dirapikan');
  };

  const handleApplyTemplate = (key) => {
    const tpl = TEMPLATES[key];
    if (!tpl) return;
    pushHistory(scenes);
    const cloned = JSON.parse(JSON.stringify(tpl.scenes));
    setProjectName(tpl.name.replace(/\s+/g, '_'));
    setResolution(tpl.resolution);
    setFps(tpl.fps);
    setScenes(cloned);
    setActiveSceneId(cloned[0].id);
    setActiveTab(cloned[0].mode === 'react' ? 'jsx' : 'html');
    setCurrentTime(0);
    setIsPlaying(false);
    notify(`Template "${tpl.name}" diterapkan`);
  };

  // --- Renderer health ---
  useEffect(() => {
    let alive = true;
    const check = async () => {
      const ok = await pingRenderer();
      if (alive) setRendererOnline(ok);
    };
    check();
    const interval = setInterval(check, 5000);
    return () => {
      alive = false;
      clearInterval(interval);
    };
  }, []);

  // --- Playback ---
  useEffect(() => {
    if (!isPlaying) {
      if (audioElemRef.current) audioElemRef.current.pause();
      return;
    }
    if (audioElemRef.current && audioTrack) {
      audioElemRef.current.currentTime = currentTime % (audioElemRef.current.duration || 1);
      audioElemRef.current.play().catch(() => {});
    }

    let last = performance.now();
    let rafId;
    const tick = (now) => {
      const delta = (now - last) / 1000;
      last = now;
      setCurrentTime((prev) => {
        const next = prev + delta;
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, totalDuration, audioTrack]);

  // --- Preview document + time sync ---
  const srcDocContent = useMemo(() => {
    if (!previewSegment) return '';
    return buildSceneDocument(previewSegment, {
      width: resolution.width,
      height: resolution.height,
      fps,
      assets,
      mode: 'preview'
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    previewSegment?.id,
    previewSegment?.mode,
    previewSegment?.duration,
    previewSegment?.jsx,
    previewSegment?.html,
    previewSegment?.css,
    previewSegment?.js,
    resolution.width,
    resolution.height,
    fps,
    assets
  ]);

  const syncIframeTime = useCallback(() => {
    const iframe = iframeRef.current;
    if (!iframe || !iframe.contentWindow || !previewSegment) return;
    const localTime = Math.min(
      Math.max(0, currentTime - previewSegment.startTime),
      previewSegment.duration
    );
    const progress = Math.min(1, localTime / Math.max(0.001, previewSegment.duration));
    iframe.contentWindow.postMessage(
      {
        type: 'SYNC_TIME',
        localTime,
        progress,
        frame: Math.floor(localTime * fps),
        fps,
        transitionStyle: transitionAt(previewSegment, localTime)
      },
      '*'
    );
  }, [currentTime, previewSegment, fps]);

  syncRef.current = syncIframeTime;

  useEffect(() => {
    syncIframeTime();
  }, [syncIframeTime]);

  useEffect(() => {
    const handler = (e) => {
      if (!e.data) return;
      if (e.data.type === 'IFRAME_ERROR') {
        setRuntimeError(e.data.message);
        addLog('error', `Preview error: ${e.data.message}`);
      }
      if (e.data.type === 'IFRAME_READY') syncRef.current();
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  useEffect(() => {
    setRuntimeError(null);
  }, [editingScene?.jsx, editingScene?.html, editingScene?.css, editingScene?.js]);

  useEffect(() => {
    if (!previewContainerRef.current) return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({ width: entry.contentRect.width, height: entry.contentRect.height });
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

  // --- Assets ---
  const handleAssetUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    for (const file of files) {
      const dataUrl = await readAsDataUrl(file);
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
        url: dataUrl,
        size: `${(file.size / 1024).toFixed(1)} KB`
      };

      setAssets((prev) => [...prev, newAsset]);
      if (category === 'audio') {
        setAudioTrack({ name: newAsset.name, url: newAsset.url, volume: 1 });
        notify(`Audio "${newAsset.name}" ditambahkan ke Timeline`);
      } else {
        notify(`Asset "${newAsset.name}" berhasil diunggah`);
      }
    }
    e.target.value = '';
  };

  const handleCopyAssetPath = (asset) => {
    navigator.clipboard?.writeText(`asset://${asset.name}`);
    notify(`Disalin: asset://${asset.name}`);
  };

  // --- Project files ---
  const handleExportProjectJSON = () => {
    const payload = {
      app: 'CodeMotion Studio',
      version: '2.0.0',
      projectName,
      resolution,
      fps,
      scenes,
      assets,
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
        if (!Array.isArray(parsed.scenes) || !parsed.scenes.length) {
          notify('Format file proyek tidak valid', 'error');
          return;
        }
        setProjectName(parsed.projectName || 'Imported_Project');
        if (parsed.resolution) setResolution(parsed.resolution);
        if (parsed.fps) setFps(parsed.fps);
        if (Array.isArray(parsed.assets)) setAssets(parsed.assets);
        setScenes(parsed.scenes);
        setActiveSceneId(parsed.scenes[0].id);
        setActiveTab(parsed.scenes[0].mode === 'react' ? 'jsx' : 'html');
        setCurrentTime(0);
        notify(`Proyek "${parsed.projectName}" berhasil dimuat`);
      } catch {
        notify('Gagal membaca file JSON proyek', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // --- Render ---
  const handleRender = async () => {
    if (renderControllerRef.current) return;
    setIsPlaying(false);
    const controller = new AbortController();
    renderControllerRef.current = controller;

    const target = RENDER_RESOLUTIONS[renderConfig.resolution] || resolution;
    const outFps = Number(renderConfig.fps);
    const frames = Math.max(1, Math.round(totalDuration * outFps));

    setRenderState({
      ...EMPTY_RENDER_STATE,
      isRendering: true,
      totalFrames: frames,
      stage: 'Menjalankan browser headless...'
    });
    addLog('info', `Render dimulai: ${projectName} (${target.width}x${target.height} @ ${outFps}fps, ${frames} frames)`);

    let lastPct = -1;
    try {
      const result = await renderProject(
        { projectName, resolution: target, fps: outFps, scenes, assets },
        {
          signal: controller.signal,
          onLog: ({ level, message }) => {
            addLog(level || 'info', message);
            if (level === 'error') setShowLogs(true);
          },
          onProgress: ({ frame, total, scene, sceneIndex, sceneCount }) => {
            const pct = Math.min(99, Math.round((frame / total) * 100));
            const bucket = Math.floor(pct / 25) * 25;
            if (bucket > lastPct && bucket > 0) {
              lastPct = bucket;
              addLog('info', `Render ${pct}% — frame ${frame}/${total} (${scene})`);
            }
            setRenderState((prev) => ({
              ...prev,
              progress: pct,
              currentFrame: frame,
              stage: `Frame ${frame}/${total} • ${scene} (${sceneIndex}/${sceneCount})`
            }));
          }
        }
      );
      setRenderState((prev) => ({
        ...prev,
        isRendering: false,
        progress: 100,
        currentFrame: prev.totalFrames,
        stage: `Selesai dalam ${(result.elapsedMs / 1000).toFixed(1)}s`,
        outputUrl: result.url,
        outputFilename: result.fileName,
        outputPath: result.filePath
      }));
      notify('Render MP4 selesai!');
      addLog('success', `Render selesai: ${result.fileName} (${(result.elapsedMs / 1000).toFixed(1)}s)`);
    } catch (err) {
      const aborted =
        controller.signal.aborted || err.name === 'AbortError' || /dibatalkan/i.test(err.message);
      setRenderState((prev) => ({
        ...prev,
        isRendering: false,
        progress: aborted ? 0 : prev.progress,
        currentFrame: aborted ? 0 : prev.currentFrame,
        stage: aborted ? 'Render dibatalkan.' : `Gagal: ${err.message}`
      }));
      if (aborted) {
        addLog('warn', 'Render dibatalkan oleh pengguna.');
        notify('Render dibatalkan', 'info');
      } else {
        addLog('error', `Render gagal: ${err.message}`);
        setShowLogs(true);
        notify(`Render gagal: ${err.message}`, 'error');
      }
    } finally {
      if (renderControllerRef.current === controller) {
        renderControllerRef.current = null;
      }
    }
  };

  const handleCancelRender = () => {
    if (!renderControllerRef.current) return;
    setRenderState((prev) => ({ ...prev, stage: 'Membatalkan render...' }));
    renderControllerRef.current.abort();
  };

  return (
    <div className="h-screen w-screen bg-[#090a0d] text-zinc-200 flex flex-col overflow-hidden select-none font-sans">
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

      {toastMessage && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl border text-xs font-medium flex items-center gap-2 shadow-2xl backdrop-blur-md ${
            toastMessage.type === 'error'
              ? 'bg-red-950/90 border-red-500/30 text-red-200'
              : 'bg-[#151821]/95 border-white/[0.1] text-zinc-100'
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

      <Topbar
        projectName={projectName}
        onProjectNameChange={(name) => {
          setProjectName(name);
          setSaveStatus('Unsaved');
        }}
        saveStatus={saveStatus}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={history.length > 0}
        canRedo={redoStack.length > 0}
        onOpenProject={() => projectInputRef.current?.click()}
        onSaveProject={handleExportProjectJSON}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onRender={() => setShowRenderModal(true)}
        rendererOnline={rendererOnline}
        showLogs={showLogs}
        onToggleLogs={() => setShowLogs((v) => !v)}
        logCount={logs.length}
        showEditor={showEditor}
        onToggleEditor={() => setShowEditor((v) => !v)}
        showAiChat={showAiChat}
        onToggleAiChat={() => setShowAiChat((v) => !v)}
        onOpenSettings={() => setShowSettings(true)}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        <Sidebar
          sidebarTab={sidebarTab}
          onSidebarTab={setSidebarTab}
          scenes={scenes}
          timelineSegments={timelineSegments}
          editingScene={editingScene}
          activeTab={activeTab}
          onSelectScene={handleSelectScene}
          onAddScene={handleAddScene}
          onDuplicateScene={handleDuplicateScene}
          onDeleteScene={handleDeleteScene}
          onFileTab={handleTab}
          onUpdateScene={updateScene}
          assets={assets}
          onUploadClick={() => fileInputRef.current?.click()}
          onCopyAssetPath={handleCopyAssetPath}
          templates={TEMPLATES}
          onApplyTemplate={handleApplyTemplate}
        />

        {showEditor && (
          <EditorPanel
            editingScene={editingScene}
            activeTab={activeTab}
            onTab={handleTab}
            onFormatCode={handleFormatCode}
            onCodeChange={(val) => editingScene && updateScene(editingScene.id, { [activeTab]: val })}
            runtimeError={runtimeError}
            onDismissError={() => setRuntimeError(null)}
            onClose={() => setShowEditor(false)}
          />
        )}

        <PreviewPanel
          expanded={!showEditor}
          iframeRef={iframeRef}
          srcDoc={srcDocContent}
          onIframeLoad={() => {
            syncRef.current();
            setTimeout(() => syncRef.current(), 400);
          }}
          previewContainerRef={previewContainerRef}
          resolution={resolution}
          onResolutionChange={setResolution}
          fps={fps}
          onFpsChange={setFps}
          previewZoom={previewZoom}
          onZoomChange={setPreviewZoom}
          computedScale={computedScale}
          currentTime={currentTime}
          totalDuration={totalDuration}
          totalFrames={totalFrames}
          currentFrame={currentFrame}
          isPlaying={isPlaying}
          onTogglePlay={setIsPlaying}
          onSetTime={setCurrentTime}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted((m) => !m)}
          activeSegmentName={previewSegment?.name}
        />

        <AiChatPanel
          open={showAiChat}
          onClose={() => setShowAiChat(false)}
          aiConfig={aiConfig}
          onOpenSettings={() => setShowSettings(true)}
          resolution={resolution}
          fps={fps}
          editingScene={editingScene}
          onApplyAiAction={handleApplyAiAction}
          onLog={addLog}
        />
      </div>

      <Timeline
        scenes={scenes}
        timelineSegments={timelineSegments}
        editingScene={editingScene}
        totalDuration={totalDuration}
        totalFrames={totalFrames}
        currentTime={currentTime}
        audioTrack={audioTrack}
        onSetTime={setCurrentTime}
        onAddScene={handleAddScene}
        onAddAudio={() => fileInputRef.current?.click()}
        onSelectScene={handleSelectScene}
        onMoveScene={handleMoveScene}
        onReorderScene={handleReorderScene}
        onUpdateScene={updateScene}
        onTidyScenes={handleTidyScenes}
        onRemoveAudio={() => setAudioTrack(null)}
      />

      <LogPanel
        open={showLogs}
        logs={logs}
        onClear={() => setLogs([])}
        onClose={() => setShowLogs(false)}
      />

      <SettingsModal
        open={showSettings}
        onClose={() => setShowSettings(false)}
        aiConfig={aiConfig}
        onChangeAiConfig={setAiConfig}
      />

      <RenderModal
        open={showRenderModal}
        onClose={() => setShowRenderModal(false)}
        renderConfig={renderConfig}
        onRenderConfig={setRenderConfig}
        renderState={renderState}
        rendererOnline={rendererOnline}
        onRender={handleRender}
        onCancel={handleCancelRender}
        totalDuration={totalDuration}
      />
    </div>
  );
}

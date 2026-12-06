import React from 'react';
import { Eye, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { formatTimecode, RESOLUTIONS } from '../lib/constants.js';

export default function PreviewPanel({
  iframeRef,
  srcDoc,
  onIframeLoad,
  previewContainerRef,
  resolution,
  onResolutionChange,
  fps,
  onFpsChange,
  previewZoom,
  onZoomChange,
  computedScale,
  currentTime,
  totalDuration,
  totalFrames,
  currentFrame,
  isPlaying,
  onTogglePlay,
  onSetTime,
  isMuted,
  onToggleMute,
  activeSegmentName,
  expanded = false
}) {
  return (
    <section
      className={`${
        expanded ? 'flex-1' : 'w-[44%] max-w-[760px] min-w-[340px]'
      } bg-[#08090b] flex flex-col shrink-0`}
    >
      <div className="h-9 bg-[#0b0c0e] border-b border-zinc-800/90 px-3 flex items-center justify-between text-xs shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Eye className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span className="font-medium text-zinc-300">Live Preview</span>
          <span className="text-[11px] font-mono text-zinc-500 truncate">
            ({activeSegmentName})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={`${resolution.width}x${resolution.height}`}
            onChange={(e) => onResolutionChange(RESOLUTIONS[e.target.value])}
            className="bg-zinc-900 border border-zinc-800 rounded px-1.5 py-0.5 text-[11px] font-mono text-zinc-300 outline-none"
          >
            <option value="1280x720">1280×720 (720p)</option>
            <option value="1920x1080">1920×1080 (1080p)</option>
            <option value="3840x2160">3840×2160 (4K)</option>
            <option value="1080x1920">1080×1920 (9:16)</option>
            <option value="1080x1080">1080×1080 (1:1)</option>
          </select>

          <select
            value={fps}
            onChange={(e) => onFpsChange(Number(e.target.value))}
            className="bg-zinc-900 border border-zinc-800 rounded px-1.5 py-0.5 text-[11px] font-mono text-zinc-300 outline-none"
          >
            <option value={24}>24 FPS</option>
            <option value={30}>30 FPS</option>
            <option value={60}>60 FPS</option>
          </select>

          <select
            value={previewZoom}
            onChange={(e) => onZoomChange(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 rounded px-1.5 py-0.5 text-[11px] font-mono text-zinc-300 outline-none"
          >
            <option value="fit">Fit</option>
            <option value="0.25">25%</option>
            <option value="0.5">50%</option>
            <option value="0.75">75%</option>
          </select>
        </div>
      </div>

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
            title="CodeMotion Live Video Sandbox"
            srcDoc={srcDoc}
            onLoad={onIframeLoad}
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

      <div className="h-11 bg-[#0b0c0e] border-t border-zinc-800/90 px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-sky-400 font-semibold">{formatTimecode(currentTime, fps)}</span>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-400">{formatTimecode(totalDuration, fps)}</span>
          <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400">
            F:{currentFrame}/{totalFrames}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              onTogglePlay(false);
              onSetTime(0);
            }}
            className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
            title="Ke Awal (00:00)"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            onClick={() => onSetTime(Math.max(0, currentTime - 1 / fps))}
            className="px-2 py-1 rounded hover:bg-zinc-800 text-[11px] font-mono text-zinc-400 hover:text-zinc-100"
            title="Mundur 1 Frame"
          >
            -1F
          </button>
          <button
            onClick={() => onTogglePlay(!isPlaying)}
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
            onClick={() => onSetTime(Math.min(totalDuration, currentTime + 1 / fps))}
            className="px-2 py-1 rounded hover:bg-zinc-800 text-[11px] font-mono text-zinc-400 hover:text-zinc-100"
            title="Maju 1 Frame"
          >
            +1F
          </button>
          <button
            onClick={() => {
              onTogglePlay(false);
              onSetTime(totalDuration);
            }}
            className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
            title="Ke Akhir"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleMute}
            className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}

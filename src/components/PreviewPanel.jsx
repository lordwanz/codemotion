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
      } bg-[#07080b] flex flex-col shrink-0`}
    >
      <div className="h-10 bg-[#0e1015] border-b border-white/[0.07] px-3.5 flex items-center justify-between text-xs shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Eye className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span className="font-medium text-zinc-200">Live Preview</span>
          {activeSegmentName && (
            <span className="text-[11px] font-mono text-zinc-500 truncate px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/[0.05]">
              {activeSegmentName}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <select
            value={`${resolution.width}x${resolution.height}`}
            onChange={(e) => onResolutionChange(RESOLUTIONS[e.target.value])}
            className="bg-[#090a0d] border border-white/[0.08] hover:border-white/[0.16] rounded-md px-2 py-1 text-[11px] font-mono text-zinc-300 outline-none transition-colors"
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
            className="bg-[#090a0d] border border-white/[0.08] hover:border-white/[0.16] rounded-md px-2 py-1 text-[11px] font-mono text-zinc-300 outline-none transition-colors"
          >
            <option value={24}>24 FPS</option>
            <option value={30}>30 FPS</option>
            <option value={60}>60 FPS</option>
          </select>

          <select
            value={previewZoom}
            onChange={(e) => onZoomChange(e.target.value)}
            className="bg-[#090a0d] border border-white/[0.08] hover:border-white/[0.16] rounded-md px-2 py-1 text-[11px] font-mono text-zinc-300 outline-none transition-colors"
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
        className="flex-1 relative flex items-center justify-center overflow-hidden bg-[#07080b] p-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.04) 0%, transparent 65%), radial-gradient(circle at 1px 1px, rgba(255,255,255,0.035) 1px, transparent 0)',
          backgroundSize: '100% 100%, 22px 22px'
        }}
      >
        <div
          style={{
            width: resolution.width * computedScale,
            height: resolution.height * computedScale
          }}
          className="relative shadow-[0_20px_50px_rgba(0,0,0,0.75)] ring-1 ring-white/[0.1] rounded-[2px] bg-black overflow-hidden shrink-0"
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

      <div className="h-12 bg-[#0e1015] border-t border-white/[0.07] px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5 font-mono text-xs tabular-nums">
          <span className="text-sky-400 font-semibold">{formatTimecode(currentTime, fps)}</span>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-400">{formatTimecode(totalDuration, fps)}</span>
          <span className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[10px] text-zinc-400">
            F:{currentFrame}/{totalFrames}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              onTogglePlay(false);
              onSetTime(0);
            }}
            className="p-1.5 rounded-md hover:bg-white/[0.07] text-zinc-400 hover:text-zinc-100 transition-colors"
            title="Ke Awal (00:00)"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            onClick={() => onSetTime(Math.max(0, currentTime - 1 / fps))}
            className="px-2 py-1 rounded-md hover:bg-white/[0.07] text-[11px] font-mono tabular-nums text-zinc-400 hover:text-zinc-100 transition-colors"
            title="Mundur 1 Frame"
          >
            -1F
          </button>
          <button
            onClick={() => onTogglePlay(!isPlaying)}
            className="w-8 h-8 mx-1 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 flex items-center justify-center transition-all shadow-sm"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            )}
          </button>
          <button
            onClick={() => onSetTime(Math.min(totalDuration, currentTime + 1 / fps))}
            className="px-2 py-1 rounded-md hover:bg-white/[0.07] text-[11px] font-mono tabular-nums text-zinc-400 hover:text-zinc-100 transition-colors"
            title="Maju 1 Frame"
          >
            +1F
          </button>
          <button
            onClick={() => {
              onTogglePlay(false);
              onSetTime(totalDuration);
            }}
            className="p-1.5 rounded-md hover:bg-white/[0.07] text-zinc-400 hover:text-zinc-100 transition-colors"
            title="Ke Akhir"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleMute}
            className="p-1.5 rounded-md hover:bg-white/[0.07] text-zinc-400 hover:text-zinc-200 transition-colors"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}

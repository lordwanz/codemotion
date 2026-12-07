import React from 'react';
import { Cpu, Download, Film, Server, X } from 'lucide-react';

export default function RenderModal({
  open,
  onClose,
  renderConfig,
  onRenderConfig,
  renderState,
  rendererOnline,
  onRender,
  onCancel,
  totalDuration
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[#0e1015] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Cpu className="w-4 h-4 text-sky-400" />
            <h3 className="text-sm font-semibold text-zinc-100">Render Video (HTML → MP4)</h3>
          </div>
          {!renderState.isRendering && (
            <button
              onClick={onClose}
              className="p-1 rounded-md hover:bg-white/[0.07] text-zinc-500 hover:text-zinc-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="p-5 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-400 mb-1.5">Resolusi Output</label>
              <select
                disabled={renderState.isRendering}
                value={renderConfig.resolution}
                onChange={(e) => onRenderConfig({ ...renderConfig, resolution: e.target.value })}
                className="w-full bg-[#090a0d] border border-white/[0.1] rounded-lg px-3 py-2 text-zinc-100 outline-none focus:border-sky-400/60"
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
                onChange={(e) => onRenderConfig({ ...renderConfig, fps: Number(e.target.value) })}
                className="w-full bg-[#090a0d] border border-white/[0.1] rounded-lg px-3 py-2 text-zinc-100 outline-none focus:border-sky-400/60"
              >
                <option value={24}>24 FPS (Cinema)</option>
                <option value={30}>30 FPS (Standard)</option>
                <option value={60}>60 FPS (Smooth Motion)</option>
              </select>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#090a0d] border border-white/[0.07] font-mono text-[11px] space-y-1.5 text-zinc-400">
            <div className="flex justify-between">
              <span>Pipeline:</span>
              <span className="text-zinc-200">Puppeteer frames → FFmpeg H.264</span>
            </div>
            <div className="flex justify-between">
              <span>Total Frame:</span>
              <span className="text-sky-400 tabular-nums">
                {Math.round(totalDuration * renderConfig.fps)} frames ({totalDuration.toFixed(1)}s)
              </span>
            </div>
            <div className="flex justify-between">
              <span>Renderer Lokal:</span>
              <span className={rendererOnline ? 'text-emerald-400' : 'text-amber-400'}>
                {rendererOnline ? 'Siap (npm run dev)' : 'Offline'}
              </span>
            </div>
          </div>

          {(renderState.isRendering || renderState.progress > 0) && (
            <div className="space-y-2 pt-1">
              <div className="flex justify-between text-[11px] font-mono gap-3">
                <span className="text-zinc-300 truncate">{renderState.stage}</span>
                <span className="text-sky-400 font-semibold tabular-nums shrink-0">
                  {renderState.progress}%
                </span>
              </div>
              <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  style={{ width: `${renderState.progress}%` }}
                  className="h-full bg-sky-400 transition-all duration-150 rounded-full"
                />
              </div>
            </div>
          )}

          {renderState.outputUrl && !renderState.isRendering && (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-semibold text-emerald-300">Video Siap</div>
                <div className="text-[11px] font-mono text-emerald-400/80 truncate">
                  {renderState.outputPath || renderState.outputFilename}
                </div>
              </div>
              <a
                href={renderState.outputUrl}
                download={renderState.outputFilename}
                className="px-3 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-semibold flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 bg-[#090a0d] border-t border-white/[0.07] flex items-center justify-between gap-2">
          {renderState.isRendering ? (
            <button
              onClick={onCancel}
              className="ml-auto px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-medium transition-colors"
            >
              Cancel Render
            </button>
          ) : (
            <>
              <button
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-zinc-300 text-xs transition-colors"
              >
                Tutup
              </button>
              <div className="flex items-center gap-2.5">
                <span className="hidden sm:flex items-center gap-1 text-[11px] font-mono text-zinc-500">
                  <Server className="w-3 h-3" />
                  npm run render
                </span>
                <button
                  onClick={onRender}
                  disabled={!rendererOnline}
                  className="px-4 py-1.5 rounded-lg bg-sky-400 hover:bg-sky-300 disabled:opacity-40 text-zinc-950 font-semibold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>Render MP4</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

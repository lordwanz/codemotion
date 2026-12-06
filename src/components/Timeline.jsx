import React, { useRef, useState } from 'react';
import { Film, GripVertical, Music, Plus, Sliders, Sparkles, Trash2, Volume2, ZoomIn, ZoomOut } from 'lucide-react';

export default function Timeline({
  scenes,
  timelineSegments,
  editingScene,
  totalDuration,
  totalFrames,
  currentTime,
  audioTrack,
  onSetTime,
  onAddScene,
  onAddAudio,
  onSelectScene,
  onMoveScene,
  onReorderScene,
  onUpdateScene,
  onTidyScenes,
  onRemoveAudio
}) {
  const [pxPerSec, setPxPerSec] = useState(56);
  const [dragIdx, setDragIdx] = useState(null);
  const [overIdx, setOverIdx] = useState(null);
  const scrollRef = useRef(null);

  const trackWidth = Math.max(totalDuration * pxPerSec + 120, 400);

  const handleTrackClick = (e) => {
    if (!scrollRef.current) return;
    const rect = scrollRef.current.getBoundingClientRect();
    const x = Math.max(0, e.clientX - rect.left + scrollRef.current.scrollLeft);
    const time = Math.min(totalDuration, x / pxPerSec);
    onSetTime(time);
  };

  const startResize = (e, seg) => {
    e.stopPropagation();
    e.preventDefault();
    const startX = e.clientX;
    const startDuration = seg.duration;

    const onMouseMove = (moveEv) => {
      const dx = moveEv.clientX - startX;
      const raw = startDuration + dx / pxPerSec;
      const snapped = Math.max(0.5, Math.min(120, Math.round(raw * 2) / 2));
      onUpdateScene?.(seg.id, { duration: snapped });
    };

    const onMouseUp = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  return (
    <footer className="h-56 bg-[#0a0b0d] border-t border-zinc-800/90 flex flex-col shrink-0">
      <div className="h-8 bg-[#0d0e11] border-b border-zinc-800/80 px-3 flex items-center justify-between text-xs shrink-0">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-zinc-300 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-sky-400" />
            <span>Timeline</span>
          </span>
          <button
            onClick={onAddScene}
            className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] flex items-center gap-1"
          >
            <Plus className="w-3 h-3 text-sky-400" />
            <span>Add Scene</span>
          </button>
          <button
            onClick={onAddAudio}
            className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] flex items-center gap-1"
          >
            <Music className="w-3 h-3 text-emerald-400" />
            <span>Add Audio</span>
          </button>
          <button
            onClick={onTidyScenes}
            className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] flex items-center gap-1"
            title="Rapikan nomor urut & kode semua scene"
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>Rapikan Scene</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded px-1.5 py-0.5">
            <button
              onClick={() => setPxPerSec((v) => Math.max(24, v - 12))}
              className="p-0.5 text-zinc-400 hover:text-zinc-100"
              title="Zoom Out Timeline"
            >
              <ZoomOut className="w-3 h-3" />
            </button>
            <span className="text-[10px] font-mono text-zinc-400 w-11 text-center">
              {pxPerSec}px/s
            </span>
            <button
              onClick={() => setPxPerSec((v) => Math.min(140, v + 12))}
              className="p-0.5 text-zinc-400 hover:text-zinc-100"
              title="Zoom In Timeline"
            >
              <ZoomIn className="w-3 h-3" />
            </button>
          </div>

          <div className="text-[11px] font-mono text-zinc-500">
            Total Durasi: <span className="text-zinc-300">{totalDuration.toFixed(1)}s</span> ({totalFrames} frames)
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-40 bg-[#0b0c0e] border-r border-zinc-800/90 flex flex-col shrink-0">
          <div className="h-6 border-b border-zinc-800/80 px-3 flex items-center text-[10px] font-mono text-zinc-500">
            TIMECODE RULER
          </div>
          <div className="h-20 border-b border-zinc-800/80 px-3 flex flex-col justify-center">
            <div className="text-xs font-medium text-zinc-200 flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-sky-400" />
              <span>Video Scenes</span>
            </div>
            <span className="text-[10px] text-zinc-500 mt-0.5">Drag geser / resize</span>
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

        <div
          ref={scrollRef}
          className="flex-1 relative overflow-x-auto overflow-y-hidden bg-[#08090b] cursor-pointer"
          onClick={handleTrackClick}
        >
          <div style={{ width: trackWidth, minWidth: '100%' }} className="h-full relative flex flex-col">
            <div className="h-6 border-b border-zinc-800/80 relative flex items-end select-none bg-[#0b0c0e] shrink-0">
              {Array.from({ length: Math.ceil(totalDuration) + 2 }).map((_, sec) => (
                <div
                  key={sec}
                  style={{ left: sec * pxPerSec }}
                  className="absolute bottom-0 flex flex-col items-start"
                >
                  <span className="text-[9px] font-mono text-zinc-500 mb-0.5 pl-1">{sec}s</span>
                  <div className="w-px h-2 bg-zinc-700" />
                </div>
              ))}
            </div>

            <div className="h-20 border-b border-zinc-800/80 p-1.5 flex items-center gap-1 relative shrink-0">
              {timelineSegments.map((seg, idx) => {
                const widthPx = Math.max(76, seg.duration * pxPerSec - 4);
                const isSelected = seg.id === editingScene?.id;
                const isDropTarget = overIdx === idx && dragIdx !== null && dragIdx !== idx;
                return (
                  <div
                    key={seg.id}
                    draggable
                    onDragStart={(e) => {
                      setDragIdx(idx);
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      if (overIdx !== idx) setOverIdx(idx);
                    }}
                    onDragLeave={() => {
                      if (overIdx === idx) setOverIdx(null);
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (dragIdx !== null && dragIdx !== idx) {
                        onReorderScene?.(dragIdx, idx);
                      }
                      setDragIdx(null);
                      setOverIdx(null);
                    }}
                    onDragEnd={() => {
                      setDragIdx(null);
                      setOverIdx(null);
                    }}
                    style={{ width: widthPx }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectScene(seg);
                    }}
                    className={`relative h-full rounded px-2.5 py-1.5 flex flex-col justify-between transition-colors overflow-hidden border shrink-0 cursor-grab active:cursor-grabbing ${
                      isSelected
                        ? 'bg-sky-950/60 border-sky-500 text-sky-100'
                        : 'bg-zinc-900/90 border-zinc-700/80 text-zinc-300 hover:border-zinc-500'
                    } ${isDropTarget ? 'ring-2 ring-sky-400' : ''}`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1 min-w-0">
                        <GripVertical className="w-3 h-3 text-zinc-500 shrink-0" />
                        <span className="text-[11px] font-mono font-semibold truncate">{seg.name}</span>
                      </div>
                      <div className="flex items-center gap-0.5 shrink-0">
                        {idx > 0 && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onMoveScene(idx, -1);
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
                              onMoveScene(idx, 1);
                            }}
                            className="px-1 rounded hover:bg-zinc-800 text-[10px] text-zinc-400"
                            title="Geser Kanan"
                          >
                            ▶
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 pr-1">
                      <span>{seg.duration}s</span>
                      {seg.transition !== 'none' && (
                        <span className="px-1.5 py-0.2 rounded bg-zinc-800 text-sky-300 truncate max-w-[70px]">
                          {seg.transition}
                        </span>
                      )}
                    </div>

                    <div
                      onMouseDown={(e) => startResize(e, seg)}
                      onClick={(e) => e.stopPropagation()}
                      title="Tarik untuk ubah durasi scene"
                      className="absolute top-0 right-0 bottom-0 w-2 cursor-ew-resize hover:bg-sky-400/50 transition-colors"
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex-1 p-1.5 flex items-center">
              {audioTrack ? (
                <div
                  style={{ width: Math.max(240, totalDuration * pxPerSec) }}
                  className="h-10 rounded bg-emerald-950/40 border border-emerald-700/60 px-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 truncate">
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{audioTrack.name}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveAudio();
                    }}
                    className="text-emerald-400 hover:text-red-400 ml-2"
                    title="Hapus Audio"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddAudio();
                  }}
                  style={{ width: Math.max(280, totalDuration * pxPerSec) }}
                  className="h-10 rounded border border-dashed border-zinc-800 hover:border-zinc-700 flex items-center justify-center text-[11px] text-zinc-600 hover:text-zinc-400 transition-colors"
                >
                  + Klik untuk menambahkan trek audio (MP3 / WAV)
                </div>
              )}
            </div>

            <div
              style={{ left: currentTime * pxPerSec }}
              className="absolute top-0 bottom-0 w-0.5 bg-rose-500 pointer-events-none z-20"
            >
              <div className="w-3 h-3 bg-rose-500 -translate-x-[5px] rotate-45 -mt-1.5" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

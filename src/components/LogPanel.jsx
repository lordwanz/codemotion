import React, { useEffect, useRef } from 'react';
import { Terminal, Trash2, X } from 'lucide-react';

const LEVEL_STYLES = {
  info: 'text-sky-400',
  success: 'text-emerald-400',
  warn: 'text-amber-400',
  error: 'text-red-400'
};

export default function LogPanel({ open, logs, onClear, onClose }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [open, logs]);

  if (!open) return null;

  return (
    <section className="h-40 bg-[#090a0d] border-t border-white/[0.07] flex flex-col shrink-0">
      <div className="h-8 bg-[#0e1015] border-b border-white/[0.07] px-3.5 flex items-center justify-between text-xs shrink-0">
        <div className="flex items-center gap-2 text-zinc-300 font-medium">
          <Terminal className="w-3.5 h-3.5 text-sky-400" />
          <span>Studio Logs</span>
          <span className="text-[10px] font-mono tabular-nums text-zinc-500">({logs.length})</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onClear}
            className="px-2 py-0.5 rounded-md hover:bg-white/[0.07] text-[11px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1 transition-colors"
            title="Bersihkan Log"
          >
            <Trash2 className="w-3 h-3" />
            <span>Clear</span>
          </button>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-white/[0.07] text-zinc-400 hover:text-zinc-200 transition-colors"
            title="Tutup Logs"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 font-mono text-[11px] space-y-1">
        {logs.length === 0 ? (
          <div className="text-zinc-600 italic">Belum ada log aktivitas.</div>
        ) : (
          logs.map((entry) => (
            <div key={entry.id} className="flex items-start gap-2 leading-relaxed">
              <span className="text-zinc-600 tabular-nums shrink-0">[{entry.time}]</span>
              <span
                className={`uppercase font-semibold w-14 shrink-0 ${
                  LEVEL_STYLES[entry.level] || 'text-zinc-400'
                }`}
              >
                {entry.level}
              </span>
              <span className="text-zinc-300 break-all">{entry.message}</span>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>
    </section>
  );
}

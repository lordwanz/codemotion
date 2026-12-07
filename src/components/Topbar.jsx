import React from 'react';
import {
  Bot,
  Code2,
  Film,
  FolderOpen,
  Pause,
  Play,
  Redo2,
  Save,
  Settings,
  Terminal,
  Undo2
} from 'lucide-react';

export default function Topbar({
  projectName,
  onProjectNameChange,
  saveStatus,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onOpenProject,
  onSaveProject,
  isPlaying,
  onTogglePlay,
  onRender,
  rendererOnline,
  showLogs,
  onToggleLogs,
  logCount,
  showEditor,
  onToggleEditor,
  showAiChat,
  onToggleAiChat,
  onOpenSettings
}) {
  return (
    <header className="h-12 bg-[#0e1015] border-b border-white/[0.07] px-3.5 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5 pr-3.5 border-r border-white/[0.07]">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-cyan-500 text-zinc-950 font-bold flex items-center justify-center text-[11px] tracking-tight shadow-sm shadow-sky-500/20">
            CM
          </div>
          <span className="font-semibold text-[13px] tracking-tight text-zinc-100">
            CodeMotion <span className="text-zinc-500 font-normal">Studio</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={projectName}
            onChange={(e) => onProjectNameChange(e.target.value)}
            className="bg-transparent hover:bg-white/[0.04] focus:bg-white/[0.06] border border-transparent focus:border-white/[0.12] rounded-md px-2 py-1 text-xs font-medium text-zinc-200 outline-none w-44 transition-colors"
            title="Rename Project"
          />
          <span className="text-[11px] text-zinc-400 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.03] border border-white/[0.06]">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                saveStatus === 'Saved' ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
            {saveStatus}
          </span>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-0.5 bg-white/[0.03] p-1 rounded-lg border border-white/[0.06]">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className="p-1.5 rounded-md hover:bg-white/[0.07] disabled:opacity-30 text-zinc-300 transition-colors"
          title="Undo"
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className="p-1.5 rounded-md hover:bg-white/[0.07] disabled:opacity-30 text-zinc-300 transition-colors"
          title="Redo"
        >
          <Redo2 className="w-3.5 h-3.5" />
        </button>
        <div className="w-px h-4 bg-white/[0.08] mx-1" />
        <button
          onClick={onOpenProject}
          className="px-2.5 py-1 rounded-md hover:bg-white/[0.07] text-xs text-zinc-300 flex items-center gap-1.5 transition-colors"
          title="Open Project (.json)"
        >
          <FolderOpen className="w-3.5 h-3.5 text-zinc-400" />
          <span>Open</span>
        </button>
        <button
          onClick={onSaveProject}
          className="px-2.5 py-1 rounded-md hover:bg-white/[0.07] text-xs text-zinc-300 flex items-center gap-1.5 transition-colors"
          title="Save / Export Project JSON"
        >
          <Save className="w-3.5 h-3.5 text-zinc-400" />
          <span>Save JSON</span>
        </button>
      </div>

      <div className="flex items-center gap-1.5">
        <div
          className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono mr-1"
          title="Status renderer lokal (Puppeteer + FFmpeg) di komputer Anda"
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              rendererOnline ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]' : 'bg-zinc-600'
            }`}
          />
          <span className="text-zinc-400">
            {rendererOnline ? 'Renderer Ready' : 'Renderer Offline'}
          </span>
        </div>

        <button
          onClick={onToggleAiChat}
          className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
            showAiChat
              ? 'bg-sky-500/15 border-sky-500/35 text-sky-300'
              : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.07] text-zinc-400 hover:text-zinc-200'
          }`}
          title="Buka / Tutup AI Agent Chat"
        >
          <Bot className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">AI Agent</span>
        </button>

        <button
          onClick={onToggleEditor}
          className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
            showEditor
              ? 'bg-sky-500/15 border-sky-500/35 text-sky-300'
              : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.07] text-zinc-400 hover:text-zinc-200'
          }`}
          title="Tampilkan / Tutup Code Editor"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Editor</span>
        </button>

        <button
          onClick={onToggleLogs}
          className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-colors ${
            showLogs
              ? 'bg-sky-500/15 border-sky-500/35 text-sky-300'
              : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.07] text-zinc-400 hover:text-zinc-200'
          }`}
          title="Tampilkan / Sembunyikan Studio Logs"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Logs</span>
          {logCount > 0 && (
            <span className="text-[10px] font-mono tabular-nums px-1.5 py-0.2 rounded-full bg-white/[0.08] text-zinc-300">
              {logCount}
            </span>
          )}
        </button>

        <button
          onClick={onOpenSettings}
          className="p-1.5 rounded-lg border bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.07] text-zinc-400 hover:text-zinc-200 transition-colors"
          title="Settings (API AI)"
        >
          <Settings className="w-3.5 h-3.5" />
        </button>

        <div className="w-px h-5 bg-white/[0.07] mx-0.5" />

        <button
          onClick={onTogglePlay}
          className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.09] text-xs font-medium text-zinc-100 flex items-center gap-1.5 transition-colors"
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
          onClick={onRender}
          className="px-3.5 py-1.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-zinc-950 font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-sm shadow-sky-500/20"
        >
          <Film className="w-3.5 h-3.5" />
          <span>Render Video</span>
        </button>
      </div>
    </header>
  );
}

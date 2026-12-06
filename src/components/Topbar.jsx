import React from 'react';
import { Bot, Code2, Film, FolderOpen, Pause, Play, Redo2, Save, Settings, Terminal, Undo2 } from 'lucide-react';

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
    <header className="h-12 bg-[#0c0d10] border-b border-zinc-800/90 px-3 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 pr-3 border-r border-zinc-800">
          <div className="w-7 h-7 rounded bg-sky-500 text-zinc-950 font-black flex items-center justify-center text-xs tracking-tighter">
            CM
          </div>
          <span className="font-semibold text-sm tracking-tight text-zinc-100">
            CodeMotion <span className="text-zinc-500 font-normal">Studio</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={projectName}
            onChange={(e) => onProjectNameChange(e.target.value)}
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

      <div className="hidden md:flex items-center gap-1 bg-zinc-900/70 p-1 rounded border border-zinc-800/80">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className="p-1.5 rounded hover:bg-zinc-800 disabled:opacity-30 text-zinc-300"
          title="Undo"
        >
          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className="p-1.5 rounded hover:bg-zinc-800 disabled:opacity-30 text-zinc-300"
          title="Redo"
        >
          <Redo2 className="w-3.5 h-3.5" />
        </button>
        <div className="w-px h-4 bg-zinc-800 mx-1" />
        <button
          onClick={onOpenProject}
          className="px-2 py-1 rounded hover:bg-zinc-800 text-xs text-zinc-300 flex items-center gap-1.5"
          title="Open Project (.json)"
        >
          <FolderOpen className="w-3.5 h-3.5 text-zinc-400" />
          <span>Open</span>
        </button>
        <button
          onClick={onSaveProject}
          className="px-2 py-1 rounded hover:bg-zinc-800 text-xs text-zinc-300 flex items-center gap-1.5"
          title="Save / Export Project JSON"
        >
          <Save className="w-3.5 h-3.5 text-zinc-400" />
          <span>Save JSON</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <div
          className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono"
          title="Status renderer lokal (Puppeteer + FFmpeg) di komputer Anda"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              rendererOnline ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-600'
            }`}
          />
          <span className="text-zinc-400">
            {rendererOnline ? 'Renderer Ready' : 'Renderer Offline'}
          </span>
        </div>

        <button
          onClick={onToggleAiChat}
          className={`px-2.5 py-1.5 rounded border text-xs font-medium flex items-center gap-1.5 transition-colors ${
            showAiChat
              ? 'bg-sky-500/15 border-sky-500/40 text-sky-300'
              : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-400 hover:text-zinc-200'
          }`}
          title="Buka / Tutup AI Agent Chat"
        >
          <Bot className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">AI Agent</span>
        </button>

        <button
          onClick={onToggleEditor}
          className={`px-2.5 py-1.5 rounded border text-xs font-medium flex items-center gap-1.5 transition-colors ${
            showEditor
              ? 'bg-sky-500/15 border-sky-500/40 text-sky-300'
              : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-400 hover:text-zinc-200'
          }`}
          title="Tampilkan / Tutup Code Editor"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Editor</span>
        </button>

        <button
          onClick={onToggleLogs}
          className={`px-2.5 py-1.5 rounded border text-xs font-medium flex items-center gap-1.5 transition-colors ${
            showLogs
              ? 'bg-sky-500/15 border-sky-500/40 text-sky-300'
              : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-400 hover:text-zinc-200'
          }`}
          title="Tampilkan / Sembunyikan Studio Logs"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Logs</span>
          {logCount > 0 && (
            <span className="text-[10px] font-mono px-1 rounded bg-zinc-800 text-zinc-300">
              {logCount}
            </span>
          )}
        </button>

        <button
          onClick={onOpenSettings}
          className="p-1.5 rounded border bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
          title="Settings (API AI)"
        >
          <Settings className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onTogglePlay}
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
          onClick={onRender}
          className="px-3.5 py-1.5 rounded bg-sky-500 hover:bg-sky-400 text-zinc-950 font-semibold text-xs flex items-center gap-1.5 transition-colors"
        >
          <Film className="w-3.5 h-3.5" />
          <span>Render Video</span>
        </button>
      </div>
    </header>
  );
}

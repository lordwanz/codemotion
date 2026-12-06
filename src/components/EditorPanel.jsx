import React from 'react';
import { AlertCircle, Code2, PanelLeftClose, X } from 'lucide-react';
import CodeEditorPane from './CodeEditorPane.jsx';

const HTML_TABS = [
  { id: 'html', label: 'index.html', badge: 'HTML', color: 'text-orange-400', mode: 'html' },
  { id: 'css', label: 'style.css', badge: 'CSS', color: 'text-sky-400', mode: 'html' },
  { id: 'js', label: 'animation.js', badge: 'JS', color: 'text-amber-400', mode: 'html' }
];

const REACT_TAB = {
  id: 'jsx',
  label: 'Composition.jsx',
  badge: 'REACT',
  color: 'text-cyan-400',
  mode: 'react'
};

export default function EditorPanel({
  editingScene,
  activeTab,
  onTab,
  onFormatCode,
  onCodeChange,
  runtimeError,
  onDismissError,
  onClose
}) {
  const tabs = editingScene?.mode === 'react' ? [REACT_TAB, ...HTML_TABS] : HTML_TABS;

  return (
    <section className="flex-1 flex flex-col min-w-0 border-r border-zinc-800/80 bg-[#0d0e11]">
      <div className="h-10 bg-[#0a0b0d] border-b border-zinc-800/80 px-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTab(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono flex items-center gap-2 transition-colors ${
                activeTab === tab.id
                  ? 'bg-zinc-800/90 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/60'
              }`}
            >
              <span className={`text-[10px] font-bold ${tab.color}`}>{tab.badge}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={onFormatCode}
            className="px-2.5 py-1 rounded-md hover:bg-zinc-800 text-[11px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1.5 transition-colors"
            title="Rapikan Kode (Shift+Alt+F)"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Format</span>
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
            title="Tutup Code Editor"
          >
            <PanelLeftClose className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {runtimeError && (
        <div className="bg-red-950/80 border-b border-red-800/80 px-3 py-1.5 text-xs text-red-200 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono min-w-0">
            <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
            <span className="truncate">Runtime Error: {runtimeError}</span>
          </div>
          <button onClick={onDismissError} className="text-red-400 hover:text-white ml-2">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {editingScene && (
        <CodeEditorPane
          code={editingScene[activeTab] || ''}
          language={activeTab}
          onChange={onCodeChange}
          onFormat={onFormatCode}
        />
      )}
    </section>
  );
}

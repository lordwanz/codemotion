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
    <section className="flex-1 flex flex-col min-w-0 border-r border-white/[0.07] bg-[#0b0c10]">
      <div className="h-10 bg-[#0e1015] border-b border-white/[0.07] px-2.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-1 h-full">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTab(tab)}
                className={`relative h-full px-3 text-xs font-mono flex items-center gap-2 transition-colors ${
                  isActive
                    ? 'text-zinc-100 bg-white/[0.04]'
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.02]'
                }`}
              >
                <span className={`text-[10px] font-semibold ${tab.color}`}>{tab.badge}</span>
                <span>{tab.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-sky-400 rounded-t-full" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={onFormatCode}
            className="px-2.5 py-1 rounded-md hover:bg-white/[0.06] text-[11px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1.5 transition-colors"
            title="Rapikan Kode (Shift+Alt+F)"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Format</span>
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-white/[0.06] text-zinc-400 hover:text-zinc-200 transition-colors"
            title="Tutup Code Editor"
          >
            <PanelLeftClose className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {runtimeError && (
        <div className="bg-red-950/70 border-b border-red-500/30 px-3 py-1.5 text-xs text-red-200 flex items-center justify-between">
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

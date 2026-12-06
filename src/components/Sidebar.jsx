import React from 'react';
import {
  Copy,
  FileCode,
  Film,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  Plus,
  Trash2,
  Upload
} from 'lucide-react';

const HTML_FILES = [
  { id: 'html', label: 'index.html', color: 'text-orange-400', mode: 'html' },
  { id: 'css', label: 'style.css', color: 'text-sky-400', mode: 'html' },
  { id: 'js', label: 'animation.js', color: 'text-amber-400', mode: 'html' }
];

const REACT_FILE = {
  id: 'jsx',
  label: 'Composition.jsx',
  color: 'text-cyan-400',
  mode: 'react'
};

export default function Sidebar({
  sidebarTab,
  onSidebarTab,
  scenes,
  timelineSegments,
  editingScene,
  activeTab,
  onSelectScene,
  onAddScene,
  onDuplicateScene,
  onDeleteScene,
  onFileTab,
  onUpdateScene,
  assets,
  onUploadClick,
  onCopyAssetPath,
  templates,
  onApplyTemplate
}) {
  return (
    <aside className="w-60 bg-[#0b0c0e] border-r border-zinc-800/90 flex flex-col shrink-0">
      <div className="flex border-b border-zinc-800/90 text-[11px] font-medium">
        {[
          { id: 'explorer', label: 'Explorer', Icon: Layers },
          { id: 'assets', label: 'Assets', Icon: ImageIcon },
          { id: 'templates', label: 'Templates', Icon: LayoutTemplate }
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => onSidebarTab(id)}
            className={`flex-1 py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
              sidebarTab === id
                ? 'border-sky-500 text-zinc-100 bg-zinc-900/40'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-2.5 space-y-4">
        {sidebarTab === 'explorer' && (
          <>
            <div>
              <div className="flex items-center justify-between px-1.5 mb-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Scenes ({scenes.length})
                </span>
                <button
                  onClick={onAddScene}
                  className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100"
                  title="Tambah Scene Baru"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="space-y-1">
                {timelineSegments.map((seg) => {
                  const isEditing = seg.id === editingScene?.id;
                  return (
                    <div
                      key={seg.id}
                      onClick={() => onSelectScene(seg)}
                      className={`group flex items-center justify-between px-2 py-1.5 rounded text-xs cursor-pointer transition-colors ${
                        isEditing
                          ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                          : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Film className="w-3.5 h-3.5 shrink-0 opacity-70" />
                        <span className="truncate font-mono text-[11px]">{seg.name}</span>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDuplicateScene(seg.id);
                          }}
                          className="p-0.5 hover:text-white"
                          title="Duplicate"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteScene(seg.id);
                          }}
                          className="p-0.5 hover:text-red-400"
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {editingScene && (
              <div className="pt-2 border-t border-zinc-800/80">
                <div className="px-1.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Files — {editingScene.name}
                </div>
                <div className="space-y-0.5 font-mono text-xs">
                  {(editingScene.mode === 'react' ? [REACT_FILE, ...HTML_FILES] : HTML_FILES).map((f) => (
                    <button
                      key={f.id}
                      onClick={() => onFileTab(f)}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded text-left ${
                        activeTab === f.id
                          ? 'bg-zinc-800/90 text-zinc-100'
                          : 'text-zinc-400 hover:bg-zinc-900'
                      }`}
                    >
                      <FileCode className={`w-3.5 h-3.5 ${f.color}`} />
                      <span>{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {editingScene && (
              <div className="pt-2 border-t border-zinc-800/80 space-y-2.5">
                <div className="px-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Scene Properties
                </div>
                <div className="space-y-2 px-1">
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">Scene Name</label>
                    <input
                      type="text"
                      value={editingScene.name}
                      onChange={(e) => onUpdateScene(editingScene.id, { name: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs font-mono text-zinc-200 outline-none focus:border-sky-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1">Durasi (dtk)</label>
                      <input
                        type="number"
                        min="0.5"
                        max="120"
                        step="0.5"
                        value={editingScene.duration}
                        onChange={(e) =>
                          onUpdateScene(
                            editingScene.id,
                            { duration: Math.max(0.5, Number(e.target.value)) },
                            true
                          )
                        }
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs font-mono text-zinc-200 outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1">Transisi</label>
                      <select
                        value={editingScene.transition}
                        onChange={(e) => onUpdateScene(editingScene.id, { transition: e.target.value }, true)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded px-1.5 py-1 text-xs text-zinc-200 outline-none focus:border-sky-500"
                      >
                        <option value="none">None</option>
                        <option value="fade">Fade</option>
                        <option value="slide-left">Slide Left</option>
                        <option value="slide-up">Slide Up</option>
                        <option value="zoom">Zoom</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {sidebarTab === 'assets' && (
          <div className="space-y-3">
            <button
              onClick={onUploadClick}
              className="w-full py-2 px-3 rounded bg-zinc-900 hover:bg-zinc-800 border border-dashed border-zinc-700 text-xs text-zinc-300 flex items-center justify-center gap-2 transition-colors"
            >
              <Upload className="w-3.5 h-3.5 text-sky-400" />
              <span>Upload Media / Font</span>
            </button>
            <p className="text-[11px] text-zinc-500 leading-relaxed">
              Gunakan <code className="text-sky-400">asset://nama_file</code> di dalam HTML, CSS, atau JSX.
            </p>
            <div className="space-y-1.5">
              {assets.map((asset) => (
                <div
                  key={asset.id}
                  className="p-2 rounded bg-zinc-900/70 border border-zinc-800/80 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-zinc-200 truncate">{asset.name}</div>
                    <div className="text-[10px] text-zinc-500 uppercase">
                      {asset.category} • {asset.size}
                    </div>
                  </div>
                  <button
                    onClick={() => onCopyAssetPath(asset)}
                    className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 shrink-0"
                    title="Copy asset:// path"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {sidebarTab === 'templates' && (
          <div className="space-y-2.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 px-1">
              Starter Projects
            </div>
            {Object.entries(templates).map(([key, tpl]) => (
              <div
                key={tpl.id}
                className="p-2.5 rounded bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-2"
              >
                <div className="text-xs font-semibold text-zinc-100">{tpl.name}</div>
                <p className="text-[11px] text-zinc-400 leading-snug">{tpl.description}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-mono text-zinc-500">
                    {tpl.resolution.width}x{tpl.resolution.height} • {tpl.fps}fps
                  </span>
                  <button
                    onClick={() => onApplyTemplate(key)}
                    className="px-2 py-1 rounded bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 text-[11px] font-medium"
                  >
                    Gunakan
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

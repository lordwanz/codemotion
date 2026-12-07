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
    <aside className="w-64 bg-[#0e1015] border-r border-white/[0.07] flex flex-col shrink-0">
      <div className="p-2 border-b border-white/[0.07]">
        <div className="grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-[#090a0d] border border-white/[0.06] text-[11px] font-medium">
          {[
            { id: 'explorer', label: 'Explorer', Icon: Layers },
            { id: 'assets', label: 'Assets', Icon: ImageIcon },
            { id: 'templates', label: 'Templates', Icon: LayoutTemplate }
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => onSidebarTab(id)}
              className={`py-1.5 rounded-md flex items-center justify-center gap-1.5 transition-all ${
                sidebarTab === id
                  ? 'bg-white/[0.08] text-zinc-100 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {sidebarTab === 'explorer' && (
          <>
            <div>
              <div className="flex items-center justify-between px-1 mb-2">
                <span className="text-[11px] font-medium text-zinc-400">
                  Scenes <span className="text-zinc-600 font-mono tabular-nums">({scenes.length})</span>
                </span>
                <button
                  onClick={onAddScene}
                  className="p-1 rounded-md hover:bg-white/[0.07] text-zinc-400 hover:text-zinc-100 transition-colors"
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
                      className={`group flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition-colors ${
                        isEditing
                          ? 'bg-sky-500/12 text-sky-200 ring-1 ring-sky-500/25'
                          : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Film className={`w-3.5 h-3.5 shrink-0 ${isEditing ? 'text-sky-400' : 'opacity-60'}`} />
                        <span className="truncate font-mono text-[11px]">{seg.name}</span>
                      </div>
                      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDuplicateScene(seg.id);
                          }}
                          className="p-1 rounded hover:bg-white/[0.08] hover:text-white"
                          title="Duplicate"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteScene(seg.id);
                          }}
                          className="p-1 rounded hover:bg-white/[0.08] hover:text-red-400"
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
              <div className="pt-3 border-t border-white/[0.07]">
                <div className="px-1 mb-2 text-[11px] font-medium text-zinc-400 truncate">
                  Files — <span className="text-zinc-300 font-mono">{editingScene.name}</span>
                </div>
                <div className="space-y-0.5 font-mono text-xs">
                  {(editingScene.mode === 'react' ? [REACT_FILE, ...HTML_FILES] : HTML_FILES).map((f) => (
                    <button
                      key={f.id}
                      onClick={() => onFileTab(f)}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors ${
                        activeTab === f.id
                          ? 'bg-white/[0.07] text-zinc-100'
                          : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                      }`}
                    >
                      <FileCode className={`w-3.5 h-3.5 ${f.color}`} />
                      <span className="text-[11px]">{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {editingScene && (
              <div className="pt-3 border-t border-white/[0.07] space-y-2.5">
                <div className="px-1 text-[11px] font-medium text-zinc-400">
                  Scene Properties
                </div>
                <div className="space-y-2.5 p-2.5 rounded-xl bg-[#090a0d] border border-white/[0.06]">
                  <div>
                    <label className="block text-[11px] text-zinc-400 mb-1">Scene Name</label>
                    <input
                      type="text"
                      value={editingScene.name}
                      onChange={(e) => onUpdateScene(editingScene.id, { name: e.target.value })}
                      className="w-full bg-[#12151c] border border-white/[0.08] rounded-md px-2.5 py-1.5 text-xs font-mono text-zinc-200 outline-none focus:border-sky-400/60 transition-colors"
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
                        className="w-full bg-[#12151c] border border-white/[0.08] rounded-md px-2.5 py-1.5 text-xs font-mono tabular-nums text-zinc-200 outline-none focus:border-sky-400/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1">Transisi</label>
                      <select
                        value={editingScene.transition}
                        onChange={(e) => onUpdateScene(editingScene.id, { transition: e.target.value }, true)}
                        className="w-full bg-[#12151c] border border-white/[0.08] rounded-md px-2 py-1.5 text-xs text-zinc-200 outline-none focus:border-sky-400/60 transition-colors"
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
              className="w-full py-2.5 px-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-dashed border-white/[0.14] hover:border-sky-400/40 text-xs text-zinc-300 flex items-center justify-center gap-2 transition-colors"
            >
              <Upload className="w-3.5 h-3.5 text-sky-400" />
              <span>Upload Media / Font</span>
            </button>
            <p className="text-[11px] text-zinc-500 leading-relaxed px-0.5">
              Gunakan <code className="text-sky-400 bg-sky-500/10 px-1 py-0.5 rounded">asset://nama_file</code> di dalam HTML, CSS, atau JSX.
            </p>
            <div className="space-y-1.5">
              {assets.map((asset) => (
                <div
                  key={asset.id}
                  className="p-2.5 rounded-xl bg-[#090a0d] border border-white/[0.06] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-zinc-200 truncate">{asset.name}</div>
                    <div className="text-[10px] text-zinc-500 uppercase mt-0.5">
                      {asset.category} • {asset.size}
                    </div>
                  </div>
                  <button
                    onClick={() => onCopyAssetPath(asset)}
                    className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 shrink-0 transition-colors"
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
            <div className="text-[11px] font-medium text-zinc-400 px-1">
              Starter Projects
            </div>
            {Object.entries(templates).map(([key, tpl]) => (
              <div
                key={tpl.id}
                className="p-3 rounded-xl bg-[#090a0d] border border-white/[0.06] hover:border-white/[0.14] transition-colors space-y-2"
              >
                <div className="text-xs font-semibold text-zinc-100">{tpl.name}</div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">{tpl.description}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-mono tabular-nums text-zinc-500">
                    {tpl.resolution.width}×{tpl.resolution.height} • {tpl.fps}fps
                  </span>
                  <button
                    onClick={() => onApplyTemplate(key)}
                    className="px-2.5 py-1 rounded-md bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-[11px] font-medium transition-colors"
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

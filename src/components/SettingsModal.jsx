import React from 'react';
import { KeyRound, Settings, X } from 'lucide-react';

export const DEFAULT_AI_CONFIG = {
  provider: 'openai',
  baseUrl: 'https://api.openai.com/v1/chat/completions',
  model: 'gpt-4o-mini',
  apiKey: ''
};

const PRESETS = [
  { label: 'OpenAI', provider: 'openai', baseUrl: 'https://api.openai.com/v1/chat/completions', model: 'gpt-4o-mini' },
  { label: 'Gemini', provider: 'gemini', baseUrl: '', model: 'gemini-2.5-flash' },
  { label: 'Groq', provider: 'openai', baseUrl: 'https://api.groq.com/openai/v1/chat/completions', model: 'llama-3.3-70b-versatile' },
  { label: 'OpenRouter', provider: 'openai', baseUrl: 'https://openrouter.ai/api/v1/chat/completions', model: 'openai/gpt-4o-mini' },
  { label: 'Ollama (Local)', provider: 'openai', baseUrl: 'http://localhost:11434/v1/chat/completions', model: 'llama3.2' }
];

export default function SettingsModal({ open, onClose, aiConfig, onChangeAiConfig }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0e1015] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Settings className="w-4 h-4 text-sky-400" />
            <h2 className="font-semibold text-sm text-zinc-100">Settings — API AI</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-white/[0.07] text-zinc-500 hover:text-zinc-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs">
          <div>
            <label className="block text-[11px] font-medium text-zinc-400 mb-2">
              Preset Provider
            </label>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  onClick={() =>
                    onChangeAiConfig((prev) => ({
                      ...prev,
                      provider: p.provider,
                      baseUrl: p.baseUrl,
                      model: p.model
                    }))
                  }
                  className="px-2.5 py-1 rounded-lg bg-[#151821] hover:bg-white/[0.08] border border-white/[0.08] text-[11px] text-zinc-200 transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">Provider</label>
              <select
                value={aiConfig.provider}
                onChange={(e) =>
                  onChangeAiConfig((prev) => ({ ...prev, provider: e.target.value }))
                }
                className="w-full bg-[#090a0d] border border-white/[0.1] rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-sky-400/60"
              >
                <option value="openai">OpenAI Compatible</option>
                <option value="gemini">Google Gemini</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">Model</label>
              <input
                type="text"
                value={aiConfig.model}
                onChange={(e) =>
                  onChangeAiConfig((prev) => ({ ...prev, model: e.target.value }))
                }
                className="w-full bg-[#090a0d] border border-white/[0.1] rounded-lg px-2.5 py-1.5 text-xs font-mono text-zinc-200 outline-none focus:border-sky-400/60"
              />
            </div>
          </div>

          {aiConfig.provider === 'openai' && (
            <div>
              <label className="block text-[11px] font-medium text-zinc-400 mb-1.5">
                API Endpoint URL
              </label>
              <input
                type="text"
                value={aiConfig.baseUrl}
                onChange={(e) =>
                  onChangeAiConfig((prev) => ({ ...prev, baseUrl: e.target.value }))
                }
                className="w-full bg-[#090a0d] border border-white/[0.1] rounded-lg px-2.5 py-1.5 text-xs font-mono text-zinc-200 outline-none focus:border-sky-400/60"
              />
            </div>
          )}

          <div>
            <label className="block text-[11px] font-medium text-zinc-400 mb-1.5 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-sky-400" />
              <span>API Key</span>
            </label>
            <input
              type="password"
              placeholder="sk-... / AIza..."
              value={aiConfig.apiKey}
              onChange={(e) =>
                onChangeAiConfig((prev) => ({ ...prev, apiKey: e.target.value }))
              }
              className="w-full bg-[#090a0d] border border-white/[0.1] rounded-lg px-2.5 py-1.5 text-xs font-mono text-zinc-200 outline-none focus:border-sky-400/60"
            />
            <p className="text-[11px] text-zinc-500 mt-1.5">
              Disimpan lokal di browser (`localStorage`) dan dikirim lewat `/api/ai`.
            </p>
          </div>
        </div>

        <div className="px-5 py-3.5 bg-[#090a0d] border-t border-white/[0.07] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-zinc-950 font-semibold text-xs transition-colors"
          >
            Simpan & Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

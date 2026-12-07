import React, { useEffect, useRef, useState } from 'react';
import { Bot, Check, Loader2, Send, Settings2, Sparkles, X } from 'lucide-react';

function extractJsonAction(text) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1].trim() : text.trim();
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    const parsed = JSON.parse(raw.slice(start, end + 1));
    if (parsed && (parsed.html || parsed.css || parsed.js || Array.isArray(parsed.scenes))) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

export default function AiChatPanel({
  open,
  onClose,
  aiConfig,
  onOpenSettings,
  resolution,
  fps,
  editingScene,
  onApplyAiAction,
  onLog
}) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Halo! Saya AI Agent CodeMotion. Deskripsikan animasi video HTML/CSS/JS yang ingin dibuat, lalu saya akan langsung menerapkannya ke scene.'
    }
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!open) return null;

  const needsKey =
    !aiConfig.apiKey &&
    !String(aiConfig.baseUrl || '').includes('localhost') &&
    !String(aiConfig.baseUrl || '').includes('127.0.0.1');

  const buildSystemPrompt = () => `You are CodeMotion AI Agent, an expert HTML/CSS/JS motion designer.
Canvas resolution: ${resolution.width}x${resolution.height}px at ${fps} FPS.
Current active scene: "${editingScene?.name || 'Scene'}" (duration: ${editingScene?.duration || 4}s).

HOW CODEMOTION VIDEO RUNTIME WORKS:
- CSS variables updated every frame: --time (seconds, 0..duration), --progress (0..1), --frame (integer).
- JS hook called every frame: window.onFrameUpdate = (time, progress, frame, fps) => { ... };
- Do NOT use wall-clock CSS @keyframes or setTimeout/requestAnimationFrame for motion; drive all motion deterministically from --time, --progress, or window.onFrameUpdate().
- Body size must fit ${resolution.width}x${resolution.height}px with overflow: hidden.

RESPONSE FORMAT:
Reply briefly in Indonesian explaining what you made, followed by ONE \`\`\`json code block with this exact schema:
{
  "action": "update_scene" | "add_scene",
  "name": "Scene_Name",
  "duration": 4,
  "transition": "fade" | "slide-left" | "slide-up" | "zoom" | "none",
  "html": "<div class=\\"stage\\">...</div>",
  "css": "* { box-sizing: border-box; margin: 0; padding: 0; } ...",
  "js": "window.onFrameUpdate = (time, progress, frame, fps) => { ... };"
}`;

  const sendMessage = async (promptText) => {
    const text = (promptText ?? input).trim();
    if (!text || loading) return;

    if (needsKey) {
      onOpenSettings?.();
      return;
    }

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    if (!promptText) setInput('');
    setLoading(true);

    onLog?.('info', `AI Agent: "${text.slice(0, 60)}"`);

    try {
      const historyForApi = [
        { role: 'system', content: buildSystemPrompt() },
        ...messages.slice(-6).map((m) => ({ role: m.role, content: m.text })),
        { role: 'user', content: text }
      ];

      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: aiConfig.provider,
          baseUrl: aiConfig.baseUrl,
          apiKey: aiConfig.apiKey,
          model: aiConfig.model,
          messages: historyForApi
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);

      const reply = data.reply || '';
      const actionData = extractJsonAction(reply);
      const cleanText =
        reply.replace(/```(?:json)?[\s\S]*?```/i, '').trim() || 'Animasi selesai dibuat.';

      let applied = false;
      if (actionData) {
        onApplyAiAction?.(actionData);
        applied = true;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: cleanText,
          actionData,
          applied
        }
      ]);
      onLog?.('success', applied ? 'AI Agent menerapkan animasi ke scene' : 'AI Agent membalas');
    } catch (err) {
      const msg = err?.message || String(err);
      setMessages((prev) => [
        ...prev,
        { id: `e-${Date.now()}`, role: 'assistant', text: `Error: ${msg}`, isError: true }
      ]);
      onLog?.('error', `AI Agent error: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="w-80 bg-[#0e1015] border-l border-white/[0.07] flex flex-col shrink-0">
      <div className="h-10 bg-[#0e1015] border-b border-white/[0.07] px-3.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200 min-w-0">
          <Bot className="w-4 h-4 text-sky-400 shrink-0" />
          <span>AI Agent</span>
          <span className="text-[10px] font-mono text-zinc-500 truncate">{aiConfig.model}</span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onOpenSettings}
            className="p-1.5 rounded-md hover:bg-white/[0.07] text-zinc-400 hover:text-sky-400 transition-colors"
            title="Atur API AI di Settings"
          >
            <Settings2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-white/[0.07] text-zinc-400 hover:text-zinc-200 transition-colors"
            title="Tutup AI Chat"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {needsKey && (
        <div className="px-3.5 py-2 bg-amber-500/10 border-b border-amber-500/20 flex items-center justify-between gap-2 text-[11px] text-amber-200 shrink-0">
          <span>API Key belum diatur.</span>
          <button
            onClick={onOpenSettings}
            className="px-2 py-0.5 rounded-md bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-medium shrink-0 transition-colors"
          >
            Buka Settings
          </button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-3 space-y-3 text-xs select-text">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`p-3 rounded-xl leading-relaxed ${
              m.role === 'user'
                ? 'bg-sky-500/12 border border-sky-400/25 text-sky-100 ml-6'
                : m.isError
                ? 'bg-red-950/50 border border-red-500/30 text-red-200 mr-4'
                : 'bg-[#151821] border border-white/[0.07] text-zinc-300 mr-4'
            }`}
          >
            <p className="whitespace-pre-wrap">{m.text}</p>
            {m.actionData && (
              <div className="mt-2.5 pt-2 border-t border-white/[0.07] flex items-center justify-between">
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  {m.applied ? 'Diterapkan ke scene' : 'Siap diterapkan'}
                </span>
                <button
                  onClick={() => onApplyAiAction?.(m.actionData)}
                  className="px-2 py-0.5 rounded-md bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-[10px] font-medium transition-colors"
                >
                  Terapkan Lagi
                </button>
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-zinc-400 text-xs px-1">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-400" />
            <span>AI sedang membuat animasi...</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="px-3 pb-2.5 flex flex-wrap gap-1.5 shrink-0">
        {['Intro teks neon', 'Kartu statistik 3 kolom', 'Scene penutup'].map((q) => (
          <button
            key={q}
            onClick={() => sendMessage(q)}
            disabled={loading}
            className="px-2.5 py-1 rounded-full bg-[#151821] hover:bg-white/[0.08] border border-white/[0.07] text-[10px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1 transition-colors"
          >
            <Sparkles className="w-2.5 h-2.5 text-sky-400" />
            <span>{q}</span>
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="p-2.5 border-t border-white/[0.07] bg-[#090a0d] flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Minta AI buat animasi..."
          className="flex-1 bg-[#151821] border border-white/[0.08] focus:border-sky-400/60 rounded-lg px-3 py-1.5 text-xs text-zinc-100 outline-none transition-colors"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="p-2 rounded-lg bg-sky-400 hover:bg-sky-300 disabled:opacity-40 text-zinc-950 transition-colors"
          title="Kirim ke AI Agent"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </aside>
  );
}

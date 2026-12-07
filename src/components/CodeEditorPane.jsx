import React, { useMemo, useRef } from 'react';

export default function CodeEditorPane({ code, language, onChange, onFormat }) {
  const textareaRef = useRef(null);
  const preRef = useRef(null);
  const lineNumbersRef = useRef(null);

  const lines = useMemo(() => code.split('\n'), [code]);

  const handleScroll = () => {
    if (textareaRef.current && preRef.current && lineNumbersRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newValue = code.substring(0, start) + '  ' + code.substring(end);
      onChange(newValue);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
    const pairs = { '{': '}', '[': ']', '(': ')', '"': '"', "'": "'" };
    if (pairs[e.key]) {
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      if (start === end) {
        e.preventDefault();
        const newValue = code.substring(0, start) + e.key + pairs[e.key] + code.substring(end);
        onChange(newValue);
        requestAnimationFrame(() => {
          if (textareaRef.current) {
            textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 1;
          }
        });
      }
    }
    if (e.shiftKey && e.altKey && e.key.toLowerCase() === 'f') {
      e.preventDefault();
      onFormat && onFormat();
    }
  };

  // Lightweight syntax highlighter (no dependency). One pass per language so
  // the spans we insert are never re-matched by later rules.
  const highlightedHTML = useMemo(() => {
    const escaped = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const span = (cls, text) => `<span class="${cls}">${text}</span>`;

    if (language === 'html') {
      return (
        escaped
          .replace(/(&lt;!--[\s\S]*?--&gt;)/g, (m) => span('text-zinc-500 italic', m))
          .replace(
            /(&lt;\/?[a-zA-Z0-9-]+)([^&]*?)(\/?&gt;)/g,
            (m, tag, attrs, close) => {
              const coloredAttrs = attrs.replace(
                /([a-zA-Z-]+)=(".*?"|'.*?')/g,
                (am, name, value) =>
                  `${span('text-sky-300', name)}=${span('text-amber-300', value)}`
              );
              return span('text-rose-400', tag) + coloredAttrs + span('text-rose-400', close);
            }
          ) + '\n'
      );
    }

    if (language === 'css') {
      return (
        escaped.replace(
          /(\/\*[\s\S]*?\*\/)|([.#]?[a-zA-Z0-9_-]+)(\s*\{)|([a-zA-Z-]+)(\s*:)([^;{}]*)(;)/g,
          (m, comment, selector, brace, prop, colon, value, semi) => {
            if (comment) return span('text-zinc-500 italic', m);
            if (selector) return span('text-emerald-400', selector) + brace;
            if (prop) {
              return span('text-sky-300', prop) + colon + span('text-amber-300', value) + semi;
            }
            return m;
          }
        ) + '\n'
      );
    }

    const keywords =
      language === 'jsx'
        ? 'const|let|var|function|return|if|else|for|while|useCurrentFrame|useVideoConfig|interpolate|spring|AbsoluteFill|Sequence'
        : 'const|let|var|function|return|if|else|for|while|window|document|Math';
    const keywordSet = new Set(keywords.split('|'));

    const jsBody = escaped.replace(
      /(\/\/[^\n]*)|(\/\*[\s\S]*?\*\/)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)|\b([A-Za-z_$][\w$]*)\b|\b(\d+(?:\.\d+)?)\b|(&lt;\/?[A-Za-z0-9.-]+|\/?&gt;)/g,
      (m, lineComment, blockComment, str, word, num, tag) => {
        if (lineComment || blockComment) return span('text-zinc-500 italic', m);
        if (str) return span('text-amber-300', m);
        if (tag) return span('text-rose-400', m);
        if (num) return span('text-emerald-400', m);
        if (word && keywordSet.has(word)) {
          return span(language === 'jsx' ? 'text-sky-400 font-medium' : 'text-purple-400 font-medium', word);
        }
        return m;
      }
    );

    return jsBody + '\n';
  }, [code, language]);

  return (
    <div className="relative flex-1 flex bg-[#0b0c10] font-mono text-[13px] leading-[22px] overflow-hidden select-none">
      <div
        ref={lineNumbersRef}
        className="w-12 py-3 bg-[#090a0d] border-r border-white/[0.06] text-right pr-3 text-zinc-600 tabular-nums overflow-hidden shrink-0"
      >
        {lines.map((_, idx) => (
          <div key={idx} className="h-[22px]">
            {idx + 1}
          </div>
        ))}
      </div>

      <div className="relative flex-1 h-full overflow-hidden">
        <pre
          ref={preRef}
          aria-hidden="true"
          className="absolute inset-0 m-0 p-3 pointer-events-none whitespace-pre overflow-hidden text-zinc-200 font-mono text-[13px] leading-[22px]"
          dangerouslySetInnerHTML={{ __html: highlightedHTML }}
        />
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          className="absolute inset-0 w-full h-full m-0 p-3 bg-transparent text-transparent caret-sky-400 resize-none border-0 outline-none whitespace-pre overflow-auto font-mono text-[13px] leading-[22px] selection:bg-sky-500/30"
        />
      </div>
    </div>
  );
}

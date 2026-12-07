# 🎬 CodeMotion Studio

### Turn Code Into Motion.

**CodeMotion Studio** adalah editor video programatik berbasis web (**React UI**) untuk membuat animasi dan video profesional menggunakan **HTML, CSS, JavaScript, dan React/JSX**. Tulis kode, lihat hasilnya secara real-time, susun scene melalui timeline, dan render menjadi video **MP4 (H.264)** langsung di komputer melalui **Puppeteer + FFmpeg**.

<p align="center">
  <a href="https://www.npmjs.com/package/codemotion-studio"><img src="https://img.shields.io/npm/v/codemotion-studio?style=for-the-badge&color=0ea5e9&label=npm" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/codemotion-studio"><img src="https://img.shields.io/npm/dm/codemotion-studio?style=for-the-badge&color=10b981&label=downloads" alt="npm downloads" /></a>
  <img src="https://img.shields.io/node/v/codemotion-studio?style=for-the-badge&color=339933&label=node.js" alt="node version" />
  <a href="https://github.com/lordwanz/codemotion/blob/main/LICENSE"><img src="https://img.shields.io/github/license/lordwanz/codemotion?style=for-the-badge&color=3b82f6" alt="license" /></a>
  <a href="https://github.com/lordwanz/codemotion"><img src="https://img.shields.io/github/stars/lordwanz/codemotion?style=for-the-badge&color=f59e0b" alt="github stars" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18_UI-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/HTML5-Animation-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-ESM-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Puppeteer-Rendering-40B5A4?style=flat-square&logo=puppeteer&logoColor=white" alt="Puppeteer" />
  <img src="https://img.shields.io/badge/FFmpeg-MP4_H.264-007808?style=flat-square&logo=ffmpeg&logoColor=white" alt="FFmpeg" />
  <img src="https://img.shields.io/badge/Vite-Build-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/AI_Agent-Skill_Ready-8B5CF6?style=flat-square" alt="AI Agent Skill" />
  <img src="https://img.shields.io/badge/Local_Rendering-Private-10B981?style=flat-square" alt="Local Rendering" />
  <img src="https://img.shields.io/badge/Open_Source-MIT-blue?style=flat-square" alt="Open Source" />
</p>

---

## Cara Pakai

### 1. Lewat npm (Langsung Pakai)

```bash
# Jalankan langsung tanpa install global:
npx codemotion-studio

# Atau install global agar bisa dipanggil dari mana saja:
npm install -g codemotion-studio
codemotion-studio
```

Buka `http://127.0.0.1:3333` di browser.

### 2. Render Proyek dari CLI

Jika sudah punya file proyek `.framecode.json` (bisa diekspor dari tombol **Save JSON** di Studio atau dibuat oleh AI Agent):

```bash
codemotion proyek.framecode.json --res=1080p --fps=30
```

Opsi `--res` yang tersedia: `720p`, `1080p`, `4K`. Hasil `.mp4` akan tersimpan di folder `renders/`.

### 3. Dari Source (Development)

```bash
git clone https://github.com/lordwanz/codemotion.git
cd codemotion
npm install
npm run dev
```

> **Catatan `allowScripts`:** Jika `npm` memblokir script install (sehingga Chromium Puppeteer atau binary FFmpeg belum terpasang), jalankan:
> ```bash
> npm install-scripts approve esbuild ffmpeg-static puppeteer
> npm rebuild esbuild ffmpeg-static puppeteer
> ```

---

## Skill AI Agent (Kompatibel Semua AI Agents)

CodeMotion Studio menyediakan skill standar terbuka (`SKILL.md`) di `skills/codemotion-studio/SKILL.md` yang kompatibel dengan **Antigravity, Claude Code, Codex, Cursor, Windsurf, OpenCode, GitHub Copilot**, dan agen lain yang mendukung format Agent Skills.

### Opsi 1 — Install via `skills` CLI (Semua AI Agents)

```bash
npx skills add lordwanz/codemotion
```

### Opsi 2 — Install Langsung via CLI Bawaan `codemotion`

```bash
# Pasang otomatis ke folder skill universal (~/.agents/skills) & semua agent yang terdeteksi:
npx codemotion install-skill

# Atau paksa pasang ke semua direktori agent sekaligus (Claude, Codex, Cursor, Windsurf, OpenCode):
npx codemotion install-skill --all
```

### Opsi 3 — Salin Manual

| AI Agent | Lokasi Folder Skill |
|---|---|
| Universal / Antigravity | `~/.agents/skills/codemotion-studio/SKILL.md` |
| Claude Code | `~/.claude/skills/codemotion-studio/SKILL.md` |
| OpenAI Codex | `~/.codex/skills/codemotion-studio/SKILL.md` |
| Cursor | `~/.cursor/skills/codemotion-studio/SKILL.md` |
| Windsurf | `~/.codeium/windsurf/skills/codemotion-studio/SKILL.md` |
| OpenCode | `~/.config/opencode/skills/codemotion-studio/SKILL.md` |

Dengan skill ini, AI Agent dapat otomatis membuat file proyek `.framecode.json` yang deterministik per frame dan merendernya ke MP4 melalui CLI (`codemotion`) atau HTTP API (`POST /api/render`).

---

## Alur Kerja di Studio

1. **Pilih / Buat Scene** di panel **Explorer** (kiri) atau pilih starter project di tab **Templates**.
2. **Tulis Kode Animasi** di **Editor** (`index.html`, `style.css`, `animation.js`, atau `Composition.jsx` untuk mode React):
   - **HTML/CSS/JS**: Gunakan CSS variable `--time`, `--progress` (`0..1`), `--frame`, atau hook `window.onFrameUpdate = (time, progress, frame, fps) => { ... }`.
   - **React/JSX**: Tersedia global `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `AbsoluteFill`, `Sequence`, dan `Composition`.
   - Hindari CSS `@keyframes` atau `setTimeout`/`requestAnimationFrame` agar animasi 100% deterministik per frame saat dirender.
3. **Preview & Atur Timeline**:
   - Atur resolusi (`720p`, `1080p`, `4K`, `9:16`, `1:1`), `FPS`, dan zoom di **Live Preview**.
   - Drag & drop urutan scene, tarik tepi kanan klip untuk mengubah durasi, atau klik **Add Audio** untuk trek audio.
4. **AI Agent Chat (Opsional)**:
   - Klik tombol **AI Agent** di Topbar, atur API Key di **Settings** (OpenAI, Gemini, Groq, OpenRouter, atau Ollama lokal), lalu minta AI membuat atau mengedit animasi scene secara langsung.
5. **Render MP4 & Safe Cancel**:
   - Klik **Render Video**, pilih resolusi & FPS, lalu klik **Render MP4**.
   - Jika render dibatalkan (**Cancel Render**), FFmpeg & Puppeteer dihentikan dengan aman dan file sementara otomatis dibersihkan tanpa meninggalkan `.mp4` rusak.

---

## Script npm

```bash
npm run dev      # Mode development + HMR → http://127.0.0.1:3333
npm run build    # Build frontend React ke dist/
npm start        # Mode production dari dist/ → http://127.0.0.1:3333
npm run render -- proyek.framecode.json --res=4K --fps=60
```

---

## Struktur Proyek

```text
CodeMotion/
├── index.html
├── vite.config.js
├── package.json
├── README.md
├── skills/
│   └── codemotion-studio/
│       └── SKILL.md             # Skill standar universal untuk semua AI Agents
├── server/
│   ├── index.js                 # Express server, banner & logs, /api/render, /api/ai
│   ├── renderer.js              # Puppeteer frame capture → FFmpeg MP4 (safe cancel)
│   └── cli.js                   # CLI renderer & `install-skill`
├── scripts/
│   └── copy-vendor.mjs          # Salin vendor runtime ke public/vendor
└── src/
    ├── App.jsx                  # State utama studio, playback, history, AI & render
    ├── data/templates.js        # Starter project HTML/CSS/JS (16:9 & 9:16)
    ├── lib/                     # Constants, renderClient (NDJSON), sceneDocument
    └── components/              # Topbar, Sidebar, EditorPanel, PreviewPanel, Timeline,
                                 # AiChatPanel, SettingsModal, LogPanel, RenderModal
```

---

## Cara Kerja Render

1. Setiap scene diubah menjadi dokumen HTML mandiri oleh `buildSceneDocument()` — dokumen yang sama dipakai oleh **Live Preview** dan **Renderer**.
2. Puppeteer membuka dokumen scene, menunggu `window.__FC_READY`, lalu mengirim waktu & nomor frame lewat `__FC_setFrame(time, progress, frame, transition)` untuk setiap frame.
3. Screenshot PNG dialirkan langsung ke stdin **FFmpeg** (`libx264`, `yuv420p`) ke file sementara, lalu di-rename ke `renders/*.mp4` hanya setelah encoding selesai sempurna.

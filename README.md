# CodeMotion Studio

[![npm version](https://img.shields.io/npm/v/codemotion-studio?color=0ea5e9&label=npm)](https://www.npmjs.com/package/codemotion-studio)
[![npm downloads](https://img.shields.io/npm/dm/codemotion-studio?color=10b981)](https://www.npmjs.com/package/codemotion-studio)
[![node](https://img.shields.io/badge/node-%3E%3D20-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./package.json)

Editor video programatik berbasis web (**React UI**) untuk membuat animasi video menggunakan **HTML, CSS, JS, atau React/JSX**, melihat live preview secara real-time, lalu merender menjadi **MP4 (H.264)** secara lokal melalui **Puppeteer + FFmpeg**.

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
5. **Render MP4**:
   - Klik **Render Video**, pilih resolusi & FPS, lalu klik **Render MP4**.
   - Jika render dibatalkan (**Cancel Render**), FFmpeg & Puppeteer dihentikan dengan aman dan file sementara otomatis dibersihkan tanpa meninggalkan `.mp4` rusak.

---

## Skill AI Agent (`SKILL.md`)

Repo ini menyertakan skill siap pakai untuk AI Agent (Antigravity, Claude Code, Codex, Cursor, dll.) di:

```text
skills/codemotion-studio/SKILL.md
```

### Cara Memasang Skill ke AI Agent

Salin folder `skills/codemotion-studio` ke direktori skills agen Anda, misalnya:

```bash
# Untuk Antigravity / .agents skills global:
cp -r skills/codemotion-studio ~/.agents/skills/codemotion-studio

# Atau untuk Claude Code:
cp -r skills/codemotion-studio ~/.claude/skills/codemotion-studio
```

Dengan skill ini, AI Agent dapat langsung:
- Membuat file proyek `.framecode.json` dengan animasi HTML/CSS/JS atau React/JSX yang deterministik per frame.
- Merender video ke MP4 lewat CLI (`codemotion <file> --res=1080p --fps=30`) atau HTTP API (`POST /api/render`).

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
│       └── SKILL.md             # Skill AI Agent untuk membuat & merender video
├── server/
│   ├── index.js                 # Express server, banner & logs, /api/render, /api/ai
│   ├── renderer.js              # Puppeteer frame capture → FFmpeg MP4 (safe cancel)
│   └── cli.js                   # CLI renderer (`codemotion` / `npm run render`)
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

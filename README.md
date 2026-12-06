# CodeMotion Studio

[![npm version](https://img.shields.io/npm/v/codemotion-studio?color=0ea5e9&label=npm)](https://www.npmjs.com/package/codemotion-studio)
[![npm downloads](https://img.shields.io/npm/dm/codemotion-studio?color=10b981)](https://www.npmjs.com/package/codemotion-studio)
[![node](https://img.shields.io/badge/node-%3E%3D20-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./package.json)

Editor video programatik berbasis web (**React UI**) untuk membuat animasi video menggunakan **HTML, CSS, dan JavaScript**, melihat live preview secara real-time, lalu merender menjadi **MP4 (H.264)** secara lokal melalui **Puppeteer + FFmpeg**.

---

## Instalasi lewat npm

### 1. Install Global (jalankan langsung dari mana saja)

```bash
npm install -g codemotion-studio
```

Jalankan web studio:

```bash
codemotion-studio
```

Atau render file proyek `.framecode.json` lewat CLI:

```bash
codemotion proyek.framecode.json --res=1080p --fps=30
```

### 2. Install dari Source (Development)

```bash
git clone <repo-url>
cd CodeMotion
npm install
npm run dev
```

Buka `http://localhost:3333` di browser.

> **Catatan `allowScripts`:** Jika `npm` memblokir script install (sehingga Chromium Puppeteer atau binary FFmpeg belum terpasang), jalankan:
> ```bash
> npm install-scripts approve esbuild ffmpeg-static puppeteer
> npm rebuild esbuild ffmpeg-static puppeteer
> ```

---

## Fitur Utama

- **Video Berbasis HTML, CSS, & JS**: Animasi deterministik per frame menggunakan variabel CSS (`--time`, `--progress`, `--frame`) dan hook `window.onFrameUpdate(time, progress, frame, fps)`.
- **Antarmuka Studio Simpel & Rapi**:
  - **Code Editor** (`index.html`, `style.css`, `animation.js`) bisa ditutup lewat tombol **Editor** agar **Live Preview** tampil lebih luas.
  - **Timeline Interaktif**: Lebar scene proporsional (`px/s` zoom + scroll horizontal), drag & drop urutan scene, resize durasi di tepi kanan scene, serta tombol **Rapikan Scene**.
  - **AI Agent Chat**: Chat penuh untuk membuat/mengedit animasi HTML/CSS/JS lewat AI.
  - **Settings API AI**: Konfigurasi **OpenAI**, **Google Gemini**, **Groq**, **OpenRouter**, atau **Ollama** di modal **Settings** (tersimpan lokal di browser).
  - **Studio Logs & Terminal Logs**: Banner **CodeMotion** saat `npm run dev`, log tahapan render (`Puppeteer` & `FFmpeg`), request AI, dan detail error scene.

---

## Script npm

```bash
npm run dev      # Mode development + HMR → http://localhost:3333
npm run build    # Build frontend React ke dist/
npm start        # Mode production dari dist/ → http://localhost:3333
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
├── server/
│   ├── index.js                 # Express server, banner & logs, /api/render, /api/ai
│   ├── renderer.js              # Puppeteer frame capture → FFmpeg MP4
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
3. Screenshot PNG dialirkan langsung ke stdin **FFmpeg** (`libx264`, `yuv420p`) menjadi file `.mp4` di `renders/` tanpa menyimpan file gambar sementara.

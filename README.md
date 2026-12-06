# 🎬 CodeMotion Studio

### Turn Code Into Motion.

**CodeMotion Studio** adalah editor video programatik berbasis web untuk membuat animasi dan video profesional menggunakan HTML, CSS, dan JavaScript. Tulis kode, lihat hasilnya secara real-time, susun scene melalui timeline, dan render menjadi video MP4 langsung di komputer.

<p align="center">
  <img src="https://img.shields.io/npm/v/codemotion-studio?style=for-the-badge&color=0ea5e9&label=npm" />
  <img src="https://img.shields.io/npm/dm/codemotion-studio?style=for-the-badge&color=10b981&label=downloads" />
  <img src="https://img.shields.io/node/v/codemotion-studio?style=for-the-badge&color=339933&label=node.js" />
  <img src="https://img.shields.io/github/license/USERNAME/CodeMotion?style=for-the-badge&color=blue" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-UI-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/HTML5-Animation-E34F26?style=flat-square&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=flat-square&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-ESM-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Puppeteer-Rendering-40B5A4?style=flat-square&logo=puppeteer&logoColor=white" />
  <img src="https://img.shields.io/badge/FFmpeg-MP4%20Encoder-007808?style=flat-square&logo=ffmpeg&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-Build-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/AI%20Powered-Optional-8B5CF6?style=flat-square" />
  <img src="https://img.shields.io/badge/Local%20Rendering-Private-10B981?style=flat-square" />
  <img src="https://img.shields.io/badge/Open%20Source-MIT-blue?style=flat-square" />
</p>

---

## ✨ Overview

CodeMotion mengubah browser menjadi studio produksi video berbasis kode.

Alih-alih mengedit video menggunakan timeline konvensional, kamu dapat membangun setiap scene menggunakan HTML, CSS, dan JavaScript. Semua animasi dikendalikan berdasarkan waktu dan frame sehingga hasil preview dan rendering tetap konsisten.

**Write code. Design scenes. Control motion. Render video.**

## 🚀 Features

| Feature | Description |
|---|---|
| 💻 Code Editor | Editor HTML, CSS, dan JavaScript |
| ⚡ Live Preview | Melihat hasil animasi secara langsung |
| 🎞️ Frame-Based Animation | Animasi deterministik berdasarkan frame |
| 🎬 Scene Timeline | Mengatur, memindahkan, dan mengubah durasi scene |
| 🤖 AI Agent | Membuat dan mengedit animasi melalui percakapan AI |
| 🔌 AI Providers | OpenAI, Gemini, Groq, OpenRouter, dan Ollama |
| 🎨 Templates | Template video 16:9 dan 9:16 |
| 📹 MP4 Rendering | Rendering menggunakan Puppeteer dan FFmpeg |
| 📊 Render Progress | Memantau proses rendering |
| 📝 Studio Logs | Melihat aktivitas, request, dan error |
| 🖥️ Local Processing | Proses rendering berjalan secara lokal |

### 🎨 Code-Based Animation

Gunakan variabel khusus untuk mengendalikan animasi:

```javascript
window.onFrameUpdate = (time, progress, frame, fps) => {
  const element = document.querySelector(".title");

  element.style.opacity = progress;
  element.style.transform =
    `translateY(${40 - progress * 40}px)`;
};
```

Variabel CSS yang tersedia:

```css
.element {
  opacity: var(--progress);
  transform: translateX(calc(var(--time) * 10px));
}
```

### 🎬 Interactive Timeline

- Drag & drop scene.
- Resize durasi scene.
- Horizontal scrolling.
- Zoom timeline berdasarkan pixel per detik.
- Mengatur urutan scene.
- Merapikan susunan scene.

### 🤖 AI-Assisted Creation

Hubungkan provider AI pilihanmu untuk membuat atau mengedit animasi melalui AI Agent.

Provider yang didukung:
- OpenAI
- Google Gemini
- Groq
- OpenRouter
- Ollama

Konfigurasi API disimpan secara lokal di browser.

---

## 📦 Installation

### Option 1 — Install via npm

Instal secara global:

```bash
npm install -g codemotion-studio
```

Jalankan studio:

```bash
codemotion-studio
```

Studio akan tersedia di:

```text
http://localhost:3333
```

### Option 2 — Render via CLI

Render project langsung dari terminal:

```bash
codemotion proyek.framecode.json --res=1080p --fps=30
```

Atau gunakan script npm:

```bash
npm run render -- proyek.framecode.json --res=4K --fps=60
```

### Option 3 — Build from Source

Clone repository:

```bash
git clone https://github.com/USERNAME/CodeMotion.git

cd CodeMotion

npm install

npm run dev
```

Buka:

```text
http://localhost:3333
```

Build production:

```bash
npm run build
npm start
```

---

## ⚙️ Requirements

| Dependency | Requirement |
|---|---|
| Node.js | >= 20 |
| npm | Compatible with Node.js |
| Chromium | Managed through Puppeteer |
| FFmpeg | Via ffmpeg-static |

Jika script instalasi npm diblokir, gunakan:

```bash
npm install-scripts approve esbuild ffmpeg-static puppeteer
npm rebuild esbuild ffmpeg-static puppeteer
```

---

## 🎥 Rendering Engine

CodeMotion menggunakan pipeline rendering berbasis frame:

```text
HTML + CSS + JavaScript
          │
          ▼
   Scene Document
          │
          ▼
   Puppeteer / Chromium
          │
          ▼
    Frame-by-Frame
          │
          ▼
      FFmpeg
          │
          ▼
       MP4 Video
```

### Rendering Process

1. `buildSceneDocument()` menghasilkan dokumen HTML mandiri untuk setiap scene.
2. Puppeteer membuka dokumen dan menunggu `window.__FC_READY`.
3. Renderer mengirim waktu, progress, dan nomor frame melalui `__FC_setFrame()`.
4. Setiap frame ditangkap sebagai PNG.
5. Frame dialirkan melalui stdin FFmpeg.
6. FFmpeg menggabungkan frame menjadi MP4 menggunakan H.264 dan `yuv420p`.

Tidak perlu menyimpan seluruh frame PNG sebagai file sementara.

---

## 📁 Project Structure

```text
CodeMotion/
├── index.html
├── vite.config.js
├── package.json
├── README.md
│
├── server/
│   ├── index.js
│   ├── renderer.js
│   └── cli.js
│
├── scripts/
│   └── copy-vendor.mjs
│
└── src/
    ├── App.jsx
    │
    ├── data/
    │   └── templates.js
    │
    ├── lib/
    │   ├── constants.js
    │   ├── renderClient.js
    │   └── sceneDocument.js
    │
    └── components/
        ├── Topbar.jsx
        ├── Sidebar.jsx
        ├── EditorPanel.jsx
        ├── PreviewPanel.jsx
        ├── Timeline.jsx
        ├── AiChatPanel.jsx
        ├── SettingsModal.jsx
        ├── LogPanel.jsx
        └── RenderModal.jsx
```

---

## 🛠️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server dengan HMR |
| `npm run build` | Build frontend production |
| `npm start` | Jalankan production server |
| `npm run render` | Render project menjadi MP4 |

---

## 🎯 Use Cases

CodeMotion dapat digunakan untuk membuat:

- Cinematic advertisements.
- Product showcases.
- Motion graphics.
- Kinetic typography.
- Animated presentations.
- Social media videos.
- Logo animations.
- Animated infographics.
- Technology explainers.

---

## 🔐 Privacy & Local Processing

CodeMotion dirancang agar proses pembuatan dan rendering video berjalan di komputer pengguna.

- Rendering menggunakan Chromium dan FFmpeg lokal.
- File project dapat disimpan secara lokal.
- API key AI disimpan dalam browser.
- Koneksi ke provider AI hanya digunakan ketika fitur AI dipakai.

**Catatan:** Penggunaan AI tetap bergantung pada provider yang dikonfigurasi. Jangan memasukkan API key ke dalam source code yang dibagikan secara publik.

---

## 🗺️ Roadmap

- [x] HTML, CSS, dan JavaScript editor
- [x] Live preview
- [x] Scene timeline
- [x] AI Agent integration
- [x] Local MP4 rendering
- [x] CLI rendering
- [ ] Advanced keyframe editor
- [ ] Audio waveform editor
- [ ] Advanced transition system
- [ ] More video templates
- [ ] Plugin ecosystem

---

## 🤝 Contributing

Contributions, bug reports, feature requests, and suggestions are welcome!

1. Fork repository.
2. Create a feature branch.
3. Commit your changes.
4. Open a Pull Request.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](./LICENSE) for more information.

---

<p align="center">
  <b>CodeMotion Studio</b>
  <br />
  Turn Code Into Motion.
  <br /><br />
  Made for developers who love creating.
</p>

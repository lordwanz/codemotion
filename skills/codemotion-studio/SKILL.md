---
name: codemotion-studio
description: Create, edit, preview, and render programmatic HTML/CSS/JS or React/JSX videos to MP4 using CodeMotion Studio (`codemotion` / `codemotion-studio`). Use when an AI agent needs to generate motion graphics, product demos, kinetic typography, or data-driven videos as JSON projects and render them locally to MP4 via CLI or HTTP API.
license: MIT
compatibility: Compatible with Antigravity, Claude Code, Codex, Cursor, Windsurf, OpenCode, and any Agent Skills (SKILL.md) compatible AI agent. Requires Node.js >= 20.
metadata:
  author: lordwanz
  repository: https://github.com/lordwanz/codemotion
  package: codemotion-studio
---

# CodeMotion Studio Skill

Use **CodeMotion Studio** to author deterministic programmatic videos in HTML/CSS/JS or React/JSX and render them to local MP4 (H.264) via Puppeteer + FFmpeg.

## Quick Commands

```bash
# Start the Web Studio UI + local render server (http://localhost:3333)
npx codemotion-studio

# Render a project JSON directly to MP4 via CLI
npx codemotion project.framecode.json --res=1080p --fps=30

# From a cloned repository
npm run dev
npm run render -- project.framecode.json --res=1080p --fps=30
```

Supported `--res` presets in CLI: `720p` (`1280x720`), `1080p` (`1920x1080`), `4K` (`3840x2160`).

## Project JSON Schema (`.framecode.json`)

Write a JSON file with this structure to render via CLI (`codemotion <file>`) or import into the Web Studio (**Open** button):

```json
{
  "projectName": "Demo_Video",
  "resolution": { "width": 1920, "height": 1080 },
  "fps": 30,
  "assets": [],
  "scenes": [
    {
      "id": "scene-1",
      "name": "01_Intro",
      "duration": 4,
      "transition": "fade",
      "mode": "html",
      "html": "<div class=\"stage\"><h1 id=\"title\">Hello CodeMotion</h1></div>",
      "css": "* { box-sizing: border-box; margin: 0; padding: 0; } body { width: 1920px; height: 1080px; overflow: hidden; background: #090a0d; color: #f4f4f5; display: grid; place-items: center; font-family: system-ui, sans-serif; }",
      "js": "window.onFrameUpdate = (time, progress, frame, fps) => {\n  const el = document.getElementById('title');\n  const opacity = Math.min(1, progress * 3);\n  const y = (1 - opacity) * 40;\n  el.style.opacity = opacity;\n  el.style.transform = `translateY(${y}px)`;\n};"
    }
  ]
}
```

### Scene Fields
- `id`: unique string identifier
- `name`: display name shown in Explorer and Timeline
- `duration`: duration in seconds (number, minimum `0.5`)
- `transition`: `"none"` | `"fade"` | `"slide-left"` | `"slide-up"` | `"zoom"`
- `mode`: `"html"` (uses `html`, `css`, `js`) or `"react"` (uses `jsx` with optional `css`)

## Deterministic Animation Rules (CRITICAL)

Every frame is captured headlessly by advancing virtual time frame-by-frame. Wall-clock timers do **not** match render speed.

1. **Do NOT use** CSS `@keyframes`, `transition`, `setTimeout`, `setInterval`, or `requestAnimationFrame` to drive animation state.
2. **In HTML/CSS/JS mode (`mode: "html"`)**:
   - Drive CSS from `--time` (seconds from `0`), `--progress` (`0..1`), and `--frame` (integer) updated on `:root` every frame.
   - Drive JS from `window.onFrameUpdate = (time, progress, frame, fps) => { ... };`.
3. **In React/JSX mode (`mode: "react"`)**:
   - Available globals: `useCurrentFrame()`, `useVideoConfig()`, `interpolate(val, inputRange, outputRange, options)`, `spring({ frame, fps, config })`, `AbsoluteFill`, `Sequence`, and `Composition` (or export/define `Composition`).
4. **Canvas fit**: Set `body` or root container to the exact `resolution.width` × `resolution.height` with `overflow: hidden`.
5. **Assets**: Reference uploaded/project assets via `asset://filename.ext` in HTML, CSS, or JSX.

## HTTP Render API (When Studio Server Is Running)

When `codemotion-studio` or `npm run dev` is running on `http://127.0.0.1:3333`:

- `GET /health` → `{ "status": "ok", ... }`
- `POST /api/render` → Accepts the project JSON body and streams NDJSON events (`log`, `progress`, `done`, `error`).
  - On `done`: `{ "type": "done", "url": "/renders/...", "fileName": "...", "filePath": "...", "totalFrames": 120, "elapsedMs": 4200 }`
  - Cancelling the HTTP request aborts Puppeteer/FFmpeg cleanly and removes temporary files.
- `GET /renders/<fileName>` → Downloads the rendered `.mp4`.

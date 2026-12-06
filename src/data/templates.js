// Default projects. Primary workflow uses HTML, CSS, and JS driven by
// --time, --progress, --frame CSS variables and window.onFrameUpdate().

export const TEMPLATES = {
  htmlCssJs: {
    id: 'tpl-html-showcase',
    name: 'HTML / CSS / JS Motion (16:9)',
    description: 'Animasi video berbasis HTML, CSS (--time, --progress), dan JavaScript.',
    resolution: { width: 1920, height: 1080, label: '1080p' },
    fps: 30,
    scenes: [
      {
        id: 'scene-1',
        name: '01_Hero_Intro',
        mode: 'html',
        duration: 4,
        transition: 'fade',
        transitionDuration: 0.4,
        html: `<div class="stage">
  <div class="glow"></div>
  <div class="grid-bg"></div>
  <div class="badge">CODEMOTION // HTML + CSS + JS</div>
  <h1 class="title">
    <span class="line l1">BUILD VIDEO</span>
    <span class="line l2">WITH <span class="accent">PURE WEB CODE.</span></span>
  </h1>
  <p class="subtitle" id="subtitle">Deterministic frame-by-frame rendering via Puppeteer &amp; FFmpeg</p>
  <div class="progress-track">
    <div class="progress-fill"></div>
  </div>
</div>`,
        css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  width: 1920px;
  height: 1080px;
  background: #09090b;
  color: #fafafa;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  overflow: hidden;
}
.stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 120px;
}
.glow {
  position: absolute;
  width: 900px;
  height: 900px;
  border-radius: 9999px;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.18), transparent 70%);
  top: -220px;
  right: -180px;
  transform: scale(calc(0.9 + var(--progress, 0) * 0.25));
}
.grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 80px 80px;
  transform: scale(calc(1 + var(--progress, 0) * 0.06));
}
.badge {
  position: relative;
  font-family: monospace;
  font-size: 24px;
  letter-spacing: 6px;
  color: #38bdf8;
  margin-bottom: 28px;
  opacity: clamp(0, calc(var(--time, 0) * 3), 1);
  transform: translateY(calc((1 - clamp(0, calc(var(--time, 0) * 3), 1)) * 20px));
}
.title {
  position: relative;
  font-size: 140px;
  font-weight: 900;
  line-height: 0.96;
  letter-spacing: -4px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.line { display: block; }
.l1 {
  opacity: clamp(0, calc((var(--time, 0) - 0.15) * 3), 1);
  transform: translateY(calc((1 - clamp(0, calc((var(--time, 0) - 0.15) * 3), 1)) * 40px));
}
.l2 {
  opacity: clamp(0, calc((var(--time, 0) - 0.45) * 3), 1);
  transform: translateY(calc((1 - clamp(0, calc((var(--time, 0) - 0.45) * 3), 1)) * 40px));
}
.accent { color: #38bdf8; }
.subtitle {
  position: relative;
  margin-top: 36px;
  font-size: 34px;
  color: #a1a1aa;
  opacity: clamp(0, calc((var(--time, 0) - 0.85) * 2.5), 1);
}
.progress-track {
  position: absolute;
  bottom: 80px;
  left: 120px;
  right: 120px;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  width: calc(var(--progress, 0) * 100%);
  background: linear-gradient(90deg, #38bdf8, #818cf8);
}`,
        js: `window.onFrameUpdate = (time, progress, frame, fps) => {
  const sub = document.getElementById('subtitle');
  if (sub) {
    const y = Math.max(0, 1 - Math.max(0, time - 0.85) * 2.5) * 16;
    sub.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
  }
};`
      },
      {
        id: 'scene-2',
        name: '02_Feature_Cards',
        mode: 'html',
        duration: 4,
        transition: 'slide-left',
        transitionDuration: 0.45,
        html: `<div class="stage">
  <div class="kicker">02 // WORKFLOW</div>
  <h2 class="heading">Simple Stack. Real MP4.</h2>
  <div class="cards" id="cards">
    <div class="card" data-delay="0.2">
      <div class="tag">HTML</div>
      <h3>Struktur Scene</h3>
      <p>Susun layout teks, gambar, dan elemen visual dengan markup standar.</p>
    </div>
    <div class="card" data-delay="0.45">
      <div class="tag">CSS</div>
      <h3>Motion Variables</h3>
      <p>Gunakan <code>--time</code> dan <code>--progress</code> untuk animasi mulus.</p>
    </div>
    <div class="card" data-delay="0.7">
      <div class="tag">JS</div>
      <h3>Frame Control</h3>
      <p>Kontrol penuh tiap frame lewat <code>window.onFrameUpdate()</code>.</p>
    </div>
  </div>
</div>`,
        css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  width: 1920px;
  height: 1080px;
  background: #0c0a09;
  color: #f5f5f4;
  font-family: system-ui, -apple-system, sans-serif;
  overflow: hidden;
}
.stage {
  width: 100%;
  height: 100%;
  padding: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.kicker {
  font-family: monospace;
  font-size: 24px;
  letter-spacing: 6px;
  color: #f59e0b;
  margin-bottom: 16px;
}
.heading {
  font-size: 76px;
  font-weight: 800;
  letter-spacing: -2px;
  margin-bottom: 56px;
}
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}
.card {
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 20px;
  padding: 44px;
  opacity: 0;
  transform: translateY(48px);
}
.tag {
  display: inline-block;
  font-family: monospace;
  font-size: 18px;
  font-weight: 700;
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
  padding: 6px 14px;
  border-radius: 8px;
  margin-bottom: 24px;
}
.card h3 {
  font-size: 38px;
  margin-bottom: 16px;
}
.card p {
  font-size: 26px;
  line-height: 1.45;
  color: #a1a1aa;
}
.card code {
  color: #e4e4e7;
  font-family: monospace;
}`,
        js: `window.onFrameUpdate = (time) => {
  const cards = document.querySelectorAll('.card');
  cards.forEach((card) => {
    const delay = parseFloat(card.dataset.delay || '0');
    const t = Math.min(1, Math.max(0, (time - delay) * 2.4));
    const eased = 1 - Math.pow(1 - t, 3);
    card.style.opacity = String(eased);
    card.style.transform = 'translateY(' + ((1 - eased) * 48).toFixed(2) + 'px)';
  });
};`
      }
    ]
  },

  htmlVertical: {
    id: 'tpl-html-vertical',
    name: 'HTML Vertical Reel (9:16)',
    description: 'Format vertikal 1080x1920 berbasis HTML/CSS/JS untuk Reels & Shorts.',
    resolution: { width: 1080, height: 1920, label: '1080p Vertical' },
    fps: 30,
    scenes: [
      {
        id: 'vert-1',
        name: '01_Vertical_Hook',
        mode: 'html',
        duration: 4,
        transition: 'slide-up',
        transitionDuration: 0.4,
        html: `<div class="reel">
  <div class="pill">01 // SHORT FORM</div>
  <h1 class="headline">CODE YOUR<br /><span>REELS.</span></h1>
  <p class="desc">HTML, CSS, dan JS langsung jadi video MP4 1080×1920.</p>
  <div class="bar"><div class="bar-fill"></div></div>
</div>`,
        css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  width: 1080px;
  height: 1920px;
  background: #09090b;
  color: #fff;
  font-family: system-ui, sans-serif;
  overflow: hidden;
}
.reel {
  width: 100%;
  height: 100%;
  padding: 140px 88px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.pill {
  font-family: monospace;
  font-size: 28px;
  letter-spacing: 5px;
  color: #a855f7;
  margin-bottom: 36px;
}
.headline {
  font-size: 132px;
  font-weight: 900;
  line-height: 0.96;
  letter-spacing: -4px;
  margin-bottom: 40px;
  opacity: clamp(0, calc(var(--time, 0) * 3), 1);
  transform: translateY(calc((1 - clamp(0, calc(var(--time, 0) * 3), 1)) * 50px));
}
.headline span { color: #a855f7; }
.desc {
  font-size: 42px;
  line-height: 1.4;
  color: #a1a1aa;
  margin-bottom: 64px;
}
.bar {
  height: 10px;
  background: #27272a;
  border-radius: 999px;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  width: calc(var(--progress, 0) * 100%);
  background: #a855f7;
}`,
        js: `window.onFrameUpdate = (time, progress) => {
  // Custom JS per-frame hook
};`
      }
    ]
  }
};

export const DEFAULT_PROJECT = TEMPLATES.htmlCssJs;

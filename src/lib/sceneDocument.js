// Builds a fully standalone HTML document for one scene.
// Used by the studio iframe (srcDoc) AND by the server renderer, so the
// rendered video matches the preview pixel for pixel.

const VENDOR = {
  reactDev: '/vendor/react.development.js',
  reactProd: '/vendor/react.production.min.js',
  reactDomDev: '/vendor/react-dom.development.js',
  reactDomProd: '/vendor/react-dom.production.min.js',
  babel: '/vendor/babel.min.js'
};

export function buildSceneDocument(scene, options = {}) {
  const {
    width = 1920,
    height = 1080,
    fps = 30,
    assets = [],
    mode = 'preview',
    baseUrl = ''
  } = options;

  const isReact = scene.mode === 'react';
  const prod = mode === 'render';

  const applyAssets = (text = '') =>
    assets.reduce((acc, asset) => acc.split(`asset://${asset.name}`).join(asset.url), text);

  const css = applyAssets(scene.css || '');
  const js = applyAssets(scene.js || '');
  const jsx = applyAssets(scene.jsx || '');
  const html = applyAssets(scene.html || '');

  const fontFaces = assets
    .filter((a) => a.category === 'font')
    .map((f) => `@font-face { font-family: '${f.name.replace(/\.[^/.]+$/, '')}'; src: url('${f.url}'); }`)
    .join('\n');

  const durationInFrames = Math.max(1, Math.round((scene.duration || 1) * fps));
  const react = (path) => `${baseUrl}${path}`;

  const vendorTags = isReact
    ? `<script src="${react(prod ? VENDOR.reactProd : VENDOR.reactDev)}"></script>
<script src="${react(prod ? VENDOR.reactDomProd : VENDOR.reactDomDev)}"></script>
<script src="${react(VENDOR.babel)}"></script>`
    : '';

  const runtime = `
(function () {
  var state = {
    frame: 0,
    fps: ${fps},
    width: ${width},
    height: ${height},
    durationInFrames: ${durationInFrames}
  };
  window.__FC_STATE = state;
  window.__FC_READY = false;

  window.useCurrentFrame = function () { return state.frame; };
  window.useVideoConfig = function () { return state; };

  window.interpolate = function (val, inputRange, outputRange, options) {
    options = options || {};
    var n = inputRange.length - 1;
    var out;
    if (val <= inputRange[0]) {
      out = outputRange[0];
      if (options.extrapolateLeft !== 'clamp' && n > 0) {
        out = outputRange[0] + ((val - inputRange[0]) / (inputRange[1] - inputRange[0] || 1)) * (outputRange[1] - outputRange[0]);
      }
      return out;
    }
    if (val >= inputRange[n]) {
      out = outputRange[n];
      if (options.extrapolateRight !== 'clamp' && n > 0) {
        out = outputRange[n] + ((val - inputRange[n]) / (inputRange[n] - inputRange[n - 1] || 1)) * (outputRange[n] - outputRange[n - 1]);
      }
      return out;
    }
    for (var i = 0; i < n; i++) {
      if (val >= inputRange[i] && val <= inputRange[i + 1]) {
        var p = (val - inputRange[i]) / (inputRange[i + 1] - inputRange[i] || 1);
        return outputRange[i] + p * (outputRange[i + 1] - outputRange[i]);
      }
    }
    return outputRange[0];
  };

  window.spring = function (params) {
    params = params || {};
    var frame = params.frame || 0;
    var fpsVal = params.fps || state.fps;
    var config = params.config || {};
    if (frame <= 0) return 0;
    var damping = config.damping || 10;
    var t = frame / fpsVal;
    var value = 1 - Math.exp(-damping * t) * Math.cos(10 * t);
    return value < 0 ? 0 : value;
  };

  if (window.React) {
    window.AbsoluteFill = function (props) {
      return React.createElement('div', {
        style: Object.assign({
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          display: 'flex', flexDirection: 'column'
        }, props.style || {})
      }, props.children);
    };
    window.Sequence = function (props) {
      var from = props.from || 0;
      var duration = props.durationInFrames || Infinity;
      var current = state.frame;
      if (current < from || current >= from + duration) return null;
      return props.children;
    };
  }

  window.__FC_report = function (message) {
    try { window.parent.postMessage({ type: 'IFRAME_ERROR', message: String(message) }, '*'); } catch (e) {}
  };
  window.addEventListener('error', function (e) {
    window.__FC_report(e.message || 'Script error');
  });
  window.addEventListener('unhandledrejection', function (e) {
    window.__FC_report((e.reason && e.reason.message) || e.reason || 'Unhandled rejection');
  });

  window.__FC_markReady = function () {
    if (window.__FC_READY) return;
    window.__FC_READY = true;
    try { window.parent.postMessage({ type: 'IFRAME_READY' }, '*'); } catch (e) {}
  };

  window.__FC_setFrame = function (localTime, progress, frame, transitionStyle) {
    state.frame = frame;
    document.documentElement.style.setProperty('--time', String(localTime));
    document.documentElement.style.setProperty('--progress', String(progress));
    document.documentElement.style.setProperty('--frame', String(frame));
    if (transitionStyle) {
      document.body.style.opacity = String(transitionStyle.opacity);
      document.body.style.transform = transitionStyle.transform;
    }
    if (typeof window.__FC_renderReact === 'function') {
      try { window.__FC_renderReact(); } catch (err) { window.__FC_report(err.message); }
    }
    if (typeof window.onFrameUpdate === 'function') {
      try { window.onFrameUpdate(localTime, progress, frame, state.fps); } catch (err) { window.__FC_report(err.message); }
    }
  };

  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'SYNC_TIME') return;
    window.__FC_setFrame(event.data.localTime, event.data.progress, event.data.frame, event.data.transitionStyle);
  });
})();
`;

  const reactBoot = `
try {
${jsx}

  var __fcRootEl = document.getElementById('root');
  var __fcRoot = ReactDOM.createRoot(__fcRootEl);
  var __fcComp =
    (typeof MyComposition !== 'undefined') ? MyComposition :
    (typeof CardsScene !== 'undefined') ? CardsScene :
    (typeof VerticalReel !== 'undefined') ? VerticalReel :
    null;

  window.__FC_renderReact = function () {
    if (!__fcComp) return;
    var tree = React.createElement(__fcComp);
    if (ReactDOM.flushSync) {
      ReactDOM.flushSync(function () { __fcRoot.render(tree); });
    } else {
      __fcRoot.render(tree);
    }
  };

  if (!__fcComp) {
    document.body.innerHTML = '<div style="color:#f87171;font:600 28px monospace;padding:60px">No React component found. Export a component named MyComposition.</div>';
    throw new Error('No React component found in this scene. Name it MyComposition.');
  }
  window.__FC_renderReact();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(window.__FC_markReady);
} catch (err) {
  window.__FC_report(err && err.message ? err.message : err);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(window.__FC_markReady);
}
`;

  const htmlBoot = `
try {
${js}
} catch (err) {
  window.__FC_report(err && err.message ? err.message : err);
}
(document.fonts ? document.fonts.ready : Promise.resolve()).then(window.__FC_markReady);
`;

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
${vendorTags}
<style>
${fontFaces}
html, body {
  width: ${width}px;
  height: ${height}px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  background: #000;
}
${css}
</style>
</head>
<body>
${isReact ? '<div id="root"></div>' : html}
<script>${runtime}</script>
<script${isReact ? ' type="text/babel"' : ''}>${isReact ? reactBoot : htmlBoot}</script>
</body>
</html>`;
}

// Transition entrance state for a scene, shared by preview and renderer.
export function transitionAt(scene, localTime) {
  const duration = scene.transitionDuration || 0.5;
  let opacity = 1;
  let transform = 'none';
  if (localTime < duration && scene.transition && scene.transition !== 'none') {
    const t = Math.max(0, localTime / duration);
    if (scene.transition === 'fade') {
      opacity = t;
    } else if (scene.transition === 'slide-left') {
      opacity = t;
      transform = `translateX(${(1 - t) * 120}px)`;
    } else if (scene.transition === 'slide-up') {
      opacity = t;
      transform = `translateY(${(1 - t) * 120}px)`;
    } else if (scene.transition === 'zoom') {
      opacity = t;
      transform = `scale(${0.88 + t * 0.12})`;
    }
  }
  return { opacity, transform };
}

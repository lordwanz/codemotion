export const RESOLUTIONS = {
  '1280x720': { width: 1280, height: 720, label: '720p' },
  '1920x1080': { width: 1920, height: 1080, label: '1080p' },
  '3840x2160': { width: 3840, height: 2160, label: '4K' },
  '1080x1920': { width: 1080, height: 1920, label: '1080p Vertical' },
  '1080x1080': { width: 1080, height: 1080, label: '1:1' }
};

export const RENDER_RESOLUTIONS = {
  '720p': { width: 1280, height: 720 },
  '1080p': { width: 1920, height: 1080 },
  '4K': { width: 3840, height: 2160 }
};

export const formatTimecode = (sec, fps) => {
  const safe = Number.isFinite(sec) ? Math.max(0, sec) : 0;
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const frames = Math.floor((safe % 1) * fps);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(
    frames
  ).padStart(2, '0')}`;
};

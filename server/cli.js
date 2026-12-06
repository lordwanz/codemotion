#!/usr/bin/env node
// Headless render, Remotion-style:
//   npm run render -- project.framecode.json --res=1080p
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderProject, startVendorServer } from './renderer.js';
import { RENDER_RESOLUTIONS } from '../src/lib/constants.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const flag = (name, fallback) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split('=')[1] : fallback;
};

if (!file) {
  console.error('Pakai: npm run render -- <project.framecode.json> [--res=1080p] [--fps=30]');
  process.exit(1);
}

const project = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'));
const resKey = flag('res', '');
if (RENDER_RESOLUTIONS[resKey]) project.resolution = RENDER_RESOLUTIONS[resKey];
project.fps = Number(flag('fps', project.fps || 30));

const vendor = await startVendorServer(path.join(rootDir, 'public'));
try {
  const result = await renderProject(project, {
    baseUrl: vendor.url,
    outDir: path.join(rootDir, 'renders'),
    onProgress: ({ frame, total, scene }) => {
      process.stdout.write(`\r  render ${frame}/${total}  ${scene}   `);
    }
  });
  process.stdout.write('\n');
  console.log(`Selesai: ${result.path}`);
} finally {
  await vendor.close();
}

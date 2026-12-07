#!/usr/bin/env node
// Headless render & skill installer CLI:
//   codemotion <project.framecode.json> [--res=1080p] [--fps=30]
//   codemotion install-skill [--all]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderProject, startVendorServer } from './renderer.js';
import { RENDER_RESOLUTIONS } from '../src/lib/constants.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const command = args.find((a) => !a.startsWith('--'));
const flag = (name, fallback) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split('=')[1] : fallback;
};

function installSkill(installAll) {
  const srcSkill = path.join(rootDir, 'skills', 'codemotion-studio', 'SKILL.md');
  if (!fs.existsSync(srcSkill)) {
    console.error('File skill tidak ditemukan:', srcSkill);
    process.exit(1);
  }

  const home = os.homedir();
  const targets = [
    { name: 'Universal (.agents)', dir: path.join(home, '.agents', 'skills', 'codemotion-studio'), always: true },
    { name: 'Claude Code', dir: path.join(home, '.claude', 'skills', 'codemotion-studio'), parent: path.join(home, '.claude') },
    { name: 'Codex', dir: path.join(home, '.codex', 'skills', 'codemotion-studio'), parent: path.join(home, '.codex') },
    { name: 'Cursor', dir: path.join(home, '.cursor', 'skills', 'codemotion-studio'), parent: path.join(home, '.cursor') },
    { name: 'Windsurf', dir: path.join(home, '.codeium', 'windsurf', 'skills', 'codemotion-studio'), parent: path.join(home, '.codeium') },
    { name: 'OpenCode', dir: path.join(home, '.config', 'opencode', 'skills', 'codemotion-studio'), parent: path.join(home, '.config', 'opencode') }
  ];

  const installed = [];
  for (const t of targets) {
    if (!t.always && !installAll && !fs.existsSync(t.parent)) continue;
    fs.mkdirSync(t.dir, { recursive: true });
    fs.copyFileSync(srcSkill, path.join(t.dir, 'SKILL.md'));
    installed.push(`${t.name}: ${t.dir}`);
  }

  console.log('Skill codemotion-studio berhasil dipasang untuk AI Agents:');
  for (const line of installed) console.log(`  - ${line}`);
}

if (command === 'install-skill') {
  installSkill(args.includes('--all'));
  process.exit(0);
}

if (!command) {
  console.error('Pakai:');
  console.error('  codemotion <project.framecode.json> [--res=1080p] [--fps=30]');
  console.error('  codemotion install-skill [--all]');
  process.exit(1);
}

const project = JSON.parse(fs.readFileSync(path.resolve(command), 'utf8'));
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

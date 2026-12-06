import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'vendor');
fs.mkdirSync(outDir, { recursive: true });

const files = [
  ['react/umd/react.development.js', 'react.development.js'],
  ['react/umd/react.production.min.js', 'react.production.min.js'],
  ['react-dom/umd/react-dom.development.js', 'react-dom.development.js'],
  ['react-dom/umd/react-dom.production.min.js', 'react-dom.production.min.js'],
  ['@babel/standalone/babel.min.js', 'babel.min.js']
];

for (const [from, to] of files) {
  const src = path.join(root, 'node_modules', from);
  if (!fs.existsSync(src)) {
    console.warn(`[vendor] lewat: ${from} tidak ditemukan (jalankan npm install)`);
    continue;
  }
  fs.copyFileSync(src, path.join(outDir, to));
}
console.log(`[vendor] runtime browser disalin ke public/vendor (${files.length} file)`);

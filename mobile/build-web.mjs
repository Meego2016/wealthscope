// 生成移动端 Web 产物：复用根目录 index.html，注入 Capacitor 原生存储桥接
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const www = path.join(root, 'www');
fs.mkdirSync(www, { recursive: true });

await build({
  entryPoints: [path.join(root, 'mobile', 'native-storage.js')],
  outfile: path.join(www, 'native-storage.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2019'],
  minify: true,
});

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const injected = html.replace(
  '</head>',
  '  <script src="native-storage.js"></script>\n</head>'
);
fs.writeFileSync(path.join(www, 'index.html'), injected, 'utf8');
for (const name of ['icon.png', 'manifest.json']) {
  fs.copyFileSync(path.join(root, name), path.join(www, name));
}
console.log('Mobile web assets built -> www/');

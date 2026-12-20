import { cpSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const pages = ['index.html', 'about.html', 'projects.html', 'contact.html'];
const code = ['styles.css', 'xp-theme.css', 'script.js'];
const assets = [
  'bliss-photo.jpg', 'crt-monitor-clean.png', 'sky-clouds-v2.jpg',
  'vintage-grain.svg', 'linkedin-profile.png', 'pradeep-portrait.png',
  'deloitte-wordmark.svg', 'forage-wordmark.svg', 'iit-kgp-wordmark.svg',
  'nptel-wordmark.svg', 'fin-edge-logo-trim.png', 'seat-logo.png',
  'street-visuals-logo-trim.png', 'github.svg', 'gmail-color.svg', 'linkedin.svg'
];

const publicFiles = [...pages, ...code, ...assets.map(name => `assets/${name}`)];
const publicSet = new Set(publicFiles);
for (const file of [...pages, ...code]) {
  const content = readFileSync(file, 'utf8');
  const refs = [...content.matchAll(/(?:src|href)=["']([^"']+)["']|url\(["']?([^"')]+)["']?\)/g)];
  for (const match of refs) {
    const ref = (match[1] || match[2]).split('?')[0].split('#')[0];
    if (!ref || /^(?:https?:|mailto:|data:)/i.test(ref)) continue;
    if (!publicSet.has(ref)) throw new Error(`${file} references an unlisted local file: ${ref}`);
    if (!existsSync(ref)) throw new Error(`${file} references a missing file: ${ref}`);
  }
}

rmSync('dist', { recursive: true, force: true });
mkdirSync(join('dist', 'assets'), { recursive: true });
for (const file of publicFiles) cpSync(file, join('dist', file));
console.log(`Built dist/ with ${publicFiles.length} site files.`);

// Модель суреттерін жасайды: assets/runway/look-N-640.webp және look-N-1080.webp (мөлдір фон).
// Сызба kru.js ішіндегі «примерка» моделінен алынады. Нағыз фото болса, осы файлдарды ауыстырыңыз.
// Іске қосу: node tools/runway/figures.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { LOOKS } from './data.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = readFileSync(join(root, 'kru.js'), 'utf8');
const a = src.indexOf('const P = ['), b = src.indexOf('/* ---------- корзина');
const drawing = src.slice(a, b);
const out = join(root, 'assets', 'runway');
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
page.on('pageerror', e => console.error('pageerror', e.message));
await page.setContent('<!doctype html><body></body>');
await page.addScriptTag({ content: '{' + drawing + '\nwindow.__model = model;}' });

for (const [i, look] of LOOKS.entries()) {
  let svg = await page.evaluate(o => window.__model(o), look.figure);
  svg = svg
    .replace(/<ellipse cx="100" cy="431"[^>]*\/>/, '')              // сахнаның өз көлеңкесі бар
    .replaceAll('#c8926c', look.skin).replaceAll('#241a13', look.hair)
    .replace(/viewBox="[^"]*" preserveAspectRatio="[^"]*"/, 'viewBox="-22 2 244 434" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920"')
    .replace(/ aria-hidden="true"| data-l="[^"]*"/g, '')
    .replace(/class="[^"]*"/g, '').replace(/style="transform-origin:100px 150px;transform:scaleX\(1\)"/g, '');
  for (const [w, h] of [[640, 1138], [1080, 1920]]) {
    const data = await page.evaluate(async ({ svg, w, h }) => {
      const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
      const img = new Image(); img.src = url; await img.decode();
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      return c.toDataURL('image/webp', 0.92);
    }, { svg, w, h });
    const file = join(out, `look-${i + 1}-${w}.webp`);
    writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'));
    console.log(file);
  }
}
await browser.close();

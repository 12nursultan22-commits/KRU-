// Модель суреттерін жасайды: assets/runway/look-N-640.webp және look-N-1080.webp (мөлдір фон).
// Сызба kru.js ішіндегі «примерка» моделінен алынады; түрі мен түсі data.mjs → PRODUCTS[].draw.
// Нағыз фото болса, осы файлдарды ауыстырыңыз. Іске қосу: node tools/runway/figures.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { LOOKS, PRODUCTS } from './data.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = readFileSync(join(root, 'kru.js'), 'utf8');
const drawing = src.slice(src.indexOf('const P = ['), src.indexOf('/* ---------- корзина'));
const out = join(root, 'assets', 'runway');
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
page.on('pageerror', e => console.error('pageerror', e.message));
await page.setContent('<!doctype html><body></body>');
await page.addScriptTag({ content: '{' + drawing + '\nwindow.__k = { top, outer, bottom, shoesF, BODY, sh, SK };}' });

for (const [i, look] of LOOKS.entries()) {
  const parts = {};
  for (const id of look.items) { const p = PRODUCTS.find(x => x.id === id); parts[p.cat] = p.draw; }
  let svg = await page.evaluate(({ parts }) => {
    const k = window.__k, d = c => k.sh(c, -0.2);
    let g = k.BODY;
    if (parts.shoes) g += k.shoesF(parts.shoes);
    if (parts.pants) g += k.bottom(parts.pants);
    if (parts.top) {
      const t = parts.top;
      g += k.top(t, k.SK);
      if (t.neck === 'turtle') g += `<path d="M86 74 Q100 96 114 74Z" fill="${t.c}"/><path d="M87 77 L88 58 Q100 53 112 58 L113 77 Q100 82 87 77Z" fill="${t.c}" stroke="${d(t.c)}" stroke-width="1"/><path d="M90 62 Q100 58 110 62 M90 68 Q100 64 110 68 M89 73 Q100 69 111 73" stroke="${d(t.c)}" stroke-width=".8" fill="none"/>`;
      if (t.neck === 'zip') g += `<path d="M85 77 L88 64 Q100 59 112 64 L115 77 Q100 83 85 77Z" fill="${t.c}" stroke="${d(t.c)}" stroke-width="1"/><path d="M100 62 L100 116" stroke="#d6d6d6" stroke-width="1.6"/><circle cx="100" cy="116" r="2" fill="#d6d6d6"/>`;
    }
    if (parts.outer) g += k.outer(parts.outer);
    return `<svg viewBox="-22 2 244 434" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">${g}</svg>`;
  }, { parts });
  svg = svg.replace(/<ellipse cx="100" cy="431"[^>]*\/>/, '').replaceAll('#c8926c', look.skin).replaceAll('#241a13', look.hair);
  for (const [w, h] of [[640, 1138], [1080, 1920]]) {
    const data = await page.evaluate(async ({ svg, w, h }) => {
      const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
      const img = new Image(); img.src = url; await img.decode();
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      return c.toDataURL('image/webp', 0.92);
    }, { svg, w, h });
    writeFileSync(join(out, `look-${i + 1}-${w}.webp`), Buffer.from(data.split(',')[1], 'base64'));
  }
  console.log('look', i + 1, look.kk);
}
await browser.close();

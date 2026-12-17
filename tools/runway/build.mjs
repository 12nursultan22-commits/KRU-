// runway.html жинағышы: node tools/runway/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WA, PHONE_TEXT, PHONE_TEL, INSTAGRAM, PRODUCTS, CATS, LOOKS, T } from './data.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const L0 = 'kk'; // бет алдымен қазақша жиналады
const SID = 'kru-runway';
// --artifact: бір беттік нұсқа (басқа беттерсіз), --out <папка>
const ART = process.argv.includes('--artifact');
const OUT = process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : root;

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fill = (s, o) => s.replace(/\[(\w+)\]/g, (m, k) => (k in o ? o[k] : m));
const fmt = n => new Intl.NumberFormat('ru-RU').format(n).replace(/[\u00a0\u202f ]/g, '\u00a0') + '\u00a0₸';
const byId = id => PRODUCTS.find(p => p.id === id);
const pad = n => String(n).padStart(2, '0');
const wa = text => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
const model = i => ({ s: `assets/runway/look-${i + 1}-640.webp`, l: `assets/runway/look-${i + 1}-1080.webp` });
const photo = p => `assets/runway/products/${p.key}.webp`;
const variants = p => p.sizes.map((s, i) => ({ id: p.id * 100 + i + 1, a: true, o: [s] }));

// ---------- flat string table per language ----------
const STR = {};
for (const lang of Object.keys(T)) {
  const t = T[lang], S = { ...t };
  for (const p of PRODUCTS) {
    const name = p[lang];
    Object.assign(S, {
      [`p.${p.id}.name`]: name,
      [`p.${p.id}.type`]: `KRU · ${CATS[p.cat][lang]}`,
      [`p.${p.id}.addTo`]: fill(t.addTo, { name }),
      [`p.${p.id}.addedTo`]: fill(t.addedTo, { name }),
      [`p.${p.id}.legend`]: p.cat === 'shoes' ? t.sizeShoes : t.sizeCloth,
      [`p.${p.id}.sr`]: ` — ${name}`,
      [`p.${p.id}.ask`]: wa(fill(t.waAsk, { name })),
    });
  }
  LOOKS.forEach((look, i) => {
    const name = look[lang];
    S[`look.${i}.name`] = name;
    S[`look.${i}.label`] = `${t.lookWord} ${i + 1}: ${name}`;
    S[`look.${i}.tick`] = `\u00a0\u00a0${name}`;
    S[`look.${i}.zoom`] = fill(t.zoom, { name });
    const b = bundle(look), n = look.items.length;
    S[`look.${i}.ctaM`] = b.priced ? fill(t.ctaM, { price: fmt(b.now) }) : t.ctaAdd;
    S[`look.${i}.note`] = b.priced ? fill(t.bundleNote, { n }) : t.bundleAsk;
    S[`look.${i}.pieces`] = fill(t.pieces, { n });
    look.items.forEach((id, n) => { S[`pin.${i}.${n + 1}`] = `${n + 1}: ${byId(id)[lang]}`; });
  });
  S.waHref = wa(t.waHello);
  STR[lang] = S;
}
function bundle(look) {
  const ps = look.items.map(byId), priced = ps.every(p => p.price != null);
  return { priced, now: ps.reduce((a, p) => a + (p.price || 0), 0), was: ps.reduce((a, p) => a + (p.was || p.price || 0), 0) };
}
// нүктелер: суреттің % бойынша, киімнің түріне қарай
function pinPos(look) {
  const hasOuter = look.items.some(id => byId(id).cat === 'outer');
  return look.items.map(id => {
    const c = byId(id).cat;
    if (c === 'outer') return [42, 31];
    if (c === 'top') return hasOuter ? [50, 16] : [50, 27];
    if (c === 'pants') return [44, 62];
    return [45, 96];
  });
}
const priceHtml = p => p.price == null
  ? `<span ${tx('askPrice')}>${s('askPrice')}</span>`
  : (p.was ? `<s>${fmt(p.was)}</s>` : '') + `<span>${fmt(p.price)}</span>`;
const s = k => { const v = STR[L0][k]; if (v == null) throw new Error('missing string ' + k); return esc(v); };
const tx = k => `data-t="${k}"`;                     // textContent
const ta = (pairs) => `data-ta="${pairs.map(([a, k]) => `${a}=${k}`).join(';')}"`; // attributes

// ---------- markup ----------
const svg = {
  prev: '<svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M25 7H1M7 1L1 7l6 6"/></svg>',
  next: '<svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>',
  play: '<svg class="rw__i-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
  pause: '<svg class="rw__i-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z"/></svg>',
  plus: '<svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>',
  check: '<svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7"/></svg>',
  spin: '<svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>',
  x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  ctaArrow: '<svg class="rw__cta-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>',
  ctaSpin: '<svg class="rw__cta-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>',
  bag: '<svg width="22" height="24" viewBox="0 0 24 26" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M4 8h16l1 16H3L4 8zM8 8V6a4 4 0 0 1 8 0v2"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.1-.1z"/></svg>',
};

function body(look, i) {
  const m = model(i);
  return `<div class="rw__model" data-rw-model data-index="${i}" aria-hidden="true"><span class="rw__shadow"></span><div class="rw__figure" style="--rw-ar: 0.5625"><div class="rw__art"><img src="${m.s}" srcset="${m.s} 640w, ${m.l} 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" width="1100" height="1956" draggable="false" data-model-image alt="${s(`look.${i}.name`)}" ${ta([['alt', `look.${i}.name`]])}><button class="rw__hit" data-rw-go="${i}" aria-label="${s(`look.${i}.label`)}" ${ta([['aria-label', `look.${i}.label`]])} tabindex="-1"></button></div></div></div>`;
}
function hero(look, i) {
  const m = model(i);
  const pins = look.items.map((id, n) => {
    const [x, y] = pinPos(look)[n];
    return `<button class="rw__pin" data-rw-pin="${n + 1}" data-tip="${s(`p.${id}.name`)}" style="left:${x}%; top:${y}%; --pi:${n + 1}" aria-label="${s(`pin.${i}.${n + 1}`)}" ${ta([['data-tip', `p.${id}.name`], ['aria-label', `pin.${i}.${n + 1}`]])} tabindex="-1"><span class="rw__pin-dot">${n + 1}</span></button>`;
  }).join('');
  return `<div class="rw__hero${i === 0 ? ' is-on' : ''}" data-rw-hero data-index="${i}" data-name="${s(`look.${i}.name`)}" data-label="${s(`look.${i}.label`)}" ${ta([['data-name', `look.${i}.name`], ['data-label', `look.${i}.label`]])} data-probe="${m.s}"${i ? ' aria-hidden="true"' : ''}><div class="rw__morph"><span class="rw__shadow"></span><div class="rw__figure" style="--rw-ar: 0.5625"><div class="rw__art"><img src="${m.s}" srcset="${m.s} 640w, ${m.l} 1080w" sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px" loading="eager" decoding="async" width="1100" height="1956" draggable="false" data-model-image alt="${s(`look.${i}.name`)}" ${ta([['alt', `look.${i}.name`]])}><button class="rw__zoom" data-rw-zoom aria-label="${s(`look.${i}.zoom`)}" ${ta([['aria-label', `look.${i}.zoom`]])} tabindex="${i === 0 ? 0 : -1}"></button><div class="rw__pins">${pins}</div></div></div></div></div>`;
}
function tick(look, i) {
  return `<button class="rw__tick" data-rw-tick="${i}" aria-current="${i === 0}" aria-label="${s(`look.${i}.label`)}" ${ta([['aria-label', `look.${i}.label`]])}><span class="rw__tick-bar"></span><span class="rw__tick-label">${pad(i + 1)}<span class="rw__tick-name" ${tx(`look.${i}.tick`)}>${s(`look.${i}.tick`)}</span></span></button>`;
}
function item(look, i, id, n) {
  const p = byId(id), h400 = 500, h160 = 200;
  const pid = `Picker-${SID}-${look.key}-${n}`, oname = `Opt-${SID}-${look.key}-${n}-1`;
  const tag = look.tag === n ? `<span class="rw__tag"><span class="rw__tag-text" ${tx('tagNew')}>${s('tagNew')}</span></span>` : '';
  const pills = p.sizes.map((v, k) => `<label class="rw__pill"><input type="radio" name="${oname}" value="${v}" data-rw-option="0"${k === 0 ? ' checked' : ''}><span class="rw__pill-label">${v}</span></label>`).join('');
  return `<li class="rw__item" data-rw-card="${n}" style="--i:${n}" data-title="${s(`p.${id}.name`)}" ${ta([['data-title', `p.${id}.name`]])} data-product="${id}">${tag}<a class="rw__media" href="${s(`p.${id}.ask`)}" ${ta([['href', `p.${id}.ask`]])} target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="${photo(p)}" width="400" height="${h400}" loading="lazy" decoding="async" alt=""><span class="rw__num">${n}</span></a><div class="rw__info"><span class="rw__type" ${tx(`p.${id}.type`)}>${s(`p.${id}.type`)}</span><a class="rw__name" href="${s(`p.${id}.ask`)}" ${ta([['href', `p.${id}.ask`]])} target="_blank" rel="noopener noreferrer" ${tx(`p.${id}.name`)}>${s(`p.${id}.name`)}</a><span class="rw__price">${priceHtml(p)}</span></div><button class="rw__add" data-rw-add aria-expanded="false" aria-controls="${pid}" aria-label="${s(`p.${id}.addTo`)}" data-added-label="${s(`p.${id}.addedTo`)}" ${ta([['aria-label', `p.${id}.addTo`], ['data-added-label', `p.${id}.addedTo`]])}>${svg.plus}${svg.check}${svg.spin}</button><div class="rw__picker" id="${pid}" data-rw-picker hidden><div class="rw__picker-head"><img class="rw__picker-thumb" src="${photo(p)}" width="160" height="${h160}" loading="lazy" decoding="async" alt=""><span class="rw__picker-title"><span class="rw__picker-name" ${tx(`p.${id}.name`)}>${s(`p.${id}.name`)}</span><span class="rw__picker-price">${p.price == null ? `<span ${tx('askPrice')}>${s('askPrice')}</span>` : fmt(p.price)}</span></span><button class="rw__pick-close" data-rw-pick-close aria-label="${s('close')}" ${ta([['aria-label', 'close']])}>${svg.x}</button></div><fieldset class="rw__opt"><legend class="rw__opt-name" ${tx(`p.${id}.legend`)}>${s(`p.${id}.legend`)}</legend><div class="rw__opt-values">${pills}</div></fieldset><button class="rw__confirm" data-rw-confirm><span data-rw-confirm-label ${tx('confirm')}>${s('confirm')}</span><span class="rw__sr" ${tx(`p.${id}.sr`)}>${s(`p.${id}.sr`)}</span></button><script type="application/json" data-rw-variants>${JSON.stringify(variants(p))}</script></div></li>`;
}
function panel(look, i) {
  const b = bundle(look);
  return `<div class="rw__look-panel${i === 0 ? ' is-in' : ''}" data-rw-panel="${i}"${i ? ' hidden' : ''}><div class="rw__mhead"><span class="rw__mhead-title" ${tx(`look.${i}.name`)}>${s(`look.${i}.name`)}</span><span class="rw__label" ${tx(`look.${i}.pieces`)}>${s(`look.${i}.pieces`)}</span></div><ul class="rw__items" role="list">${look.items.map((id, n) => item(look, i, id, n + 1)).join('')}</ul><div class="rw__bundle has-rule"><p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p><div class="rw__bundle-row"><span class="rw__bundle-copy"><span class="rw__bundle-title" ${tx('bundleTitle')}>${s('bundleTitle')}</span><span class="rw__bundle-note" ${tx(`look.${i}.note`)}>${s(`look.${i}.note`)}</span></span>${b.priced ? `<span class="rw__bundle-price">${b.was > b.now ? `<s>${fmt(b.was)}</s>` : ''}<strong>${fmt(b.now)}</strong></span>` : ''}</div><button class="rw__cta" data-rw-all><span class="rw__cta-add" ${tx('ctaAdd')}>${s('ctaAdd')}</span><span class="rw__cta-m" ${tx(`look.${i}.ctaM`)}>${s(`look.${i}.ctaM`)}</span><span class="rw__cta-done" ${tx('ctaDone')}>${s('ctaDone')}</span>${svg.ctaArrow}${svg.ctaSpin}</button></div><template data-rw-pieces-text ${tx(`look.${i}.pieces`)}>${s(`look.${i}.pieces`)}</template></div>`;
}

const tokens = `--rw-c-stage:#ffffff;--rw-c-panel:#ffffff;--rw-c-text:#151413;--rw-c-muted:#66625c;--rw-c-accent:#0e0e0e;--rw-c-on-accent:#ffffff;--rw-c-line:#c8c8c8;--rw-card:#DFDFDF;--rw-hf:var(--font-heading--family, inherit);--rw-hw:400;--rw-h-d:46px;--rw-h-m:24px;--rw-sub-d:12px;--rw-sub-m:12px;--rw-eyebrow-d:11px;--rw-eyebrow-m:10px;--rw-label-d:10px;--rw-label-m:9px;--rw-chip-d:17px;--rw-chip-m:18px;--rw-ph-d:18px;--rw-ph-m:16px;--rw-pt-size-d:13px;--rw-pt-size-m:12px;--rw-price-d:12px;--rw-price-m:12px;--rw-opt-d:11px;--rw-opt-m:11px;--rw-total-d:16px;--rw-total-m:16px;--rw-thumb-d:92px;--rw-thumb-m:62px;--rw-tag-top:18px;--rw-tag-left:0px;--rw-thumb-radius:0px;--rw-morph:900ms;--rw-bar-r:20px;--rw-panel-w:380px;--rw-panel-pad-d:32px;--rw-radius:0px;--rw-max:none;--rw-speed:5s;--rw-ax:40%;--rw-btn-radius:0px;--rw-pill-radius:30px;--rw-add-radius:20px`;

const catalog = {
  wa: WA,
  items: PRODUCTS.map(p => ({ id: p.id, price: p.price, image: photo(p), sizes: p.sizes, variants: variants(p) })),
};

const css = readFileSync(join(here, 'runway.css'), 'utf8');
const js = readFileSync(join(here, 'runway.js'), 'utf8');
const t0 = STR[L0];

const html = `<!DOCTYPE html>
<html lang="${t0.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#ffffff">
<title>${esc(t0.pageTitle)}</title>
<meta name="claude:search" content="KRU ерлер киімі дүкенінің образдар беті: айналып тұратын сахнада алты образ, әр образдағы күрте, водолазка, шалбар мен аяқ киім бағасымен. Нүктені басып затты көруге, өлшем таңдап себетке қосуға және тапсырысты WhatsApp-қа жіберуге болады. Қазақша және орысша; лукбук, онлайн витрина.">
<meta name="description" content="${esc(t0.metaDesc)}">
${ART ? '' : '<link rel="icon" href="assets/runway/kru-logo-128.png" type="image/png">'}
<link rel="apple-touch-icon" href="assets/runway/kru-logo-256.png">
<link rel="preload" as="image" href="${model(0).s}" fetchpriority="high">
<!-- Жасалған: tools/runway/build.mjs — мәтін мен тауарды tools/runway/data.mjs ішінде өзгертіңіз -->
<style>
${css}</style>
</head>
<body>
<header class="site-header kru-header-group">
  <a href="${ART ? 'index.html' : 'index.html'}" class="brand" aria-label="${s('brandAria')}" ${ta([['aria-label', 'brandAria']])}><img src="assets/runway/kru-logo-128.webp" srcset="assets/runway/kru-logo-128.webp 128w, assets/runway/kru-logo-256.webp 256w" sizes="56px" width="56" height="56" alt="KRU — est. 2024"></a>
  <nav${ART ? ' class="nav--short"' : ''} aria-label="${s('navAria')}" ${ta([['aria-label', 'navAria']])}>
${ART ? `    <a href="index.html" aria-current="page" ${tx('navLooks')}>${s('navLooks')}</a>
    <a href="#contact" data-open-contact ${tx('navContact')}>${s('navContact')}</a>` : `    <a href="index.html" ${tx('navHome')}>${s('navHome')}</a>
    <a href="index.html#catalog" ${tx('navCatalog')}>${s('navCatalog')}</a>
    <a href="index.html#contact" ${tx('navContact')}>${s('navContact')}</a>
    <a href="runway.html" aria-current="page" ${tx('navLooks')}>${s('navLooks')}</a>`}
  </nav>
  <div class="lang" role="group" aria-label="${s('langAria')}" ${ta([['aria-label', 'langAria']])}><button type="button" data-lang="kk" lang="kk" aria-pressed="true">ҚАЗ</button><button type="button" data-lang="ru" lang="ru" aria-pressed="false">РУС</button></div>
  <a class="wa-btn" href="${s('waHref')}" ${ta([['href', 'waHref']])} target="_blank" rel="noopener noreferrer">${svg.wa}<span ${tx('waMain')}>${s('waMain')}</span></a>
  <button id="open-bag" aria-label="${s('bagOpen')}" ${ta([['aria-label', 'bagOpen']])}>${svg.bag}<span data-cart-count>0</span></button>
</header>
<main>
<runway-section id="${SID}" class="rw rw--add-icon rw--popup rw--list has-dividers has-border" data-feel="balanced" data-blur="true" data-mblur="true" data-style="ring" data-mstyle="classic" data-fit="true" data-height-mode="original" data-height-vh="100" data-mheight-mode="custom" data-mheight-vh="109" data-reflect="false" data-autoplay="true" data-speed="5000" data-after-add="stay" data-bundle-code="" data-msg-choose="${s('msgChoose')}" data-msg-error="${s('msgError')}" data-msg-soldout="${s('soldOut')}" ${ta([['data-msg-choose', 'msgChoose'], ['data-msg-error', 'msgError'], ['data-msg-soldout', 'soldOut']])} style="${tokens}">
<div class="rw__sticky"><div class="rw__grid">
<div class="rw__left">
  <div class="rw__head"><div class="rw__intro"><h2 class="rw__title" ${tx('title')}>${s('title')}</h2><p class="rw__sub" ${tx('sub')}>${s('sub')}</p></div><span class="rw__sr" aria-live="polite" aria-atomic="true" data-rw-live></span></div>
  <div class="rw__stage" data-rw-stage tabindex="0" role="region" aria-roledescription="carousel" aria-label="${s('stageAria')}" ${ta([['aria-label', 'stageAria']])}>
    <div class="rw__actors" data-rw-actors>${LOOKS.map(body).join('')}</div>
    <div class="rw__heroes" data-rw-heroes>${LOOKS.map(hero).join('')}</div>
    <span class="rw__sweep"></span>
    <span class="rw__cursor" data-rw-cursor><span class="rw__cursor-in"><span class="rw__cursor-label rw__cursor-drag" ${tx('drag')}>${s('drag')}</span><span class="rw__cursor-label rw__cursor-view" ${tx('view')}>${s('view')}</span></span></span>
    <span class="rw__walk"><span class="rw__walk-line"></span></span>
  </div>
  <div class="rw__controls">
    <button class="rw__icon" data-rw-prev aria-label="${s('prev')}" ${ta([['aria-label', 'prev']])}>${svg.prev}</button>
    <div class="rw__ticks">${LOOKS.map(tick).join('')}</div>
    <button class="rw__icon rw__auto" data-rw-auto aria-pressed="false" aria-label="${s('auto')}" ${ta([['aria-label', 'auto']])}>${svg.play}${svg.pause}</button>
    <button class="rw__icon" data-rw-next aria-label="${s('next')}" ${ta([['aria-label', 'next']])}>${svg.next}</button>
  </div>
  <div class="rw__lb" data-rw-lb data-word="${s('lookWord')}" ${ta([['data-word', 'lookWord'], ['aria-label', 'lbAria']])} role="region" aria-label="${s('lbAria')}" aria-hidden="true">
    <div class="rw__lb-stage" data-rw-lb-stage></div>
    <div class="rw__lb-top"><p class="rw__lb-cap"><span class="rw__lb-kicker" data-rw-lb-kicker></span><span class="rw__lb-name" data-rw-lb-name></span></p><button class="rw__lb-close" data-rw-zoom-close aria-label="${s('close')}" ${ta([['aria-label', 'close']])}>${svg.x}</button></div>
    <p class="rw__lb-hint" ${tx('lbHint')}>${s('lbHint')}</p>
  </div>
</div>
<div class="rw__panel has-rule"><div class="rw__panel-inner">
  <div class="rw__panel-head"><h3 class="rw__panel-title" ${tx('panelTitle')}>${s('panelTitle')}</h3><span class="rw__label" data-rw-pieces>${s('look.0.pieces')}</span></div>
  ${LOOKS.map(panel).join('\n  ')}
</div></div>
</div></div>
</runway-section>
</main>
<dialog id="bag-dialog" aria-labelledby="bag-title">
  <div class="bag-heading"><h2 id="bag-title" ${tx('bagTitle')}>${s('bagTitle')}</h2><button id="close-bag" aria-label="${s('bagClose')}" ${ta([['aria-label', 'bagClose']])}>×</button></div>
  <p class="bag-note" ${tx('bagNote')}>${s('bagNote')}</p>
  <p class="bag-contact"><span ${tx('address')}>${s('address')}</span><br><span ${tx('hours')}>${s('hours')}</span><br><span ${tx('delivery')}>${s('delivery')}</span><br><span ${tx('phoneLabel')}>${s('phoneLabel')}</span> <a href="tel:${PHONE_TEL}">${PHONE_TEXT}</a><br>Instagram: <a href="https://www.instagram.com/${INSTAGRAM}/" target="_blank" rel="noopener noreferrer">@${INSTAGRAM}</a></p>
  <div id="bag-items"></div>
  <p id="bag-total"></p>
  <a id="bag-wa" href="${s('waHref')}" target="_blank" rel="noopener noreferrer">${svg.wa}<span ${tx('waMain')}>${s('waMain')}</span></a>
</dialog>
<div id="bag-status" role="status" aria-live="polite"></div>
<script>
window.KRU_RUNWAY = ${JSON.stringify({ lang0: L0, str: STR, catalog })};
</script>
<script>
${js}</script>
</body>
</html>
`;
writeFileSync(join(OUT, ART ? 'index.html' : 'runway.html'), html);
console.log('runway.html', (html.length / 1024).toFixed(1) + ' KB');

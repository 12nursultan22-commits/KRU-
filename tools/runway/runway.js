(() => {
'use strict';
const DATA = window.KRU_RUNWAY;
const STR = DATA.str;
const LANG_KEY = 'kru-lang';
let LANG = DATA.lang0;
try { const l = localStorage.getItem(LANG_KEY); if (l && STR[l]) LANG = l; } catch (e) {}

const tr = (k, o) => { let v = STR[LANG][k]; if (v == null) v = STR[DATA.lang0][k] || ''; return o ? v.replace(/\[(\w+)\]/g, (m, x) => (x in o ? o[x] : m)) : v; };
const fmt = n => new Intl.NumberFormat('ru-RU').format(n).replace(/[\u00a0\u202f ]/g, '\u00a0') + '\u00a0₸';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mq = q => window.matchMedia(q).matches;
const reducedMotion = () => mq('(prefers-reduced-motion: reduce)');
const isMobile = () => window.innerWidth <= 749;
const waUrl = text => `https://wa.me/${DATA.catalog.wa}?text=${encodeURIComponent(text)}`;

/* ================= language ================= */
function applyLang(lang) {
  if (!STR[lang]) return;
  LANG = lang;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  document.documentElement.lang = tr('htmlLang');
  document.title = tr('pageTitle');
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = tr('metaDesc');
  const nodes = (sel) => [document, bag.host].filter(Boolean).flatMap(r => [...r.querySelectorAll(sel)]);
  for (const el of nodes('[data-t]')) {
    const v = tr(el.dataset.t);
    if (el.tagName === 'TEMPLATE') el.innerHTML = v; else el.textContent = v;
  }
  for (const el of nodes('[data-ta]')) {
    for (const pair of el.dataset.ta.split(';')) { const i = pair.indexOf('='); el.setAttribute(pair.slice(0, i), tr(pair.slice(i + 1))); }
  }
  document.querySelectorAll('.lang [data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  document.querySelectorAll('runway-section').forEach(r => r.relabel && r.relabel());
  bag.render();
}

/* ================= styling bag ================= */
const bag = {
  KEY: 'kru-runway-bag-v1',
  entries: [],
  vmap: new Map(),
  host: null,
  init() {
    for (const item of DATA.catalog.items) {
      if (typeof item.id !== 'number' || !Number.isFinite(item.price) || item.price < 0 || !Array.isArray(item.variants)) throw new Error('catalog');
      for (const v of item.variants) {
        if (!Number.isSafeInteger(v.id) || typeof v.a !== 'boolean' || !Array.isArray(v.o) || !v.o.every(x => typeof x === 'string')) throw new Error('catalog');
        this.vmap.set(v.id, { item, v });
      }
    }
    this.entries = this.load();
    this.dialog = document.getElementById('bag-dialog');
    this.list = document.getElementById('bag-items');
    this.total = document.getElementById('bag-total');
    this.dealsEl = document.getElementById('bag-deals');
    this.wa = document.getElementById('bag-wa');
    this.status = document.getElementById('bag-status');
    document.getElementById('open-bag')?.addEventListener('click', () => { this.render(); this.dialog.showModal(); });
    document.getElementById('close-bag')?.addEventListener('click', () => this.dialog.close());
    this.dialog.addEventListener('click', e => {
      const r = this.dialog.getBoundingClientRect();
      if (e.target === this.dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) this.dialog.close();
    });
    this.list.addEventListener('click', e => {
      const b = e.target.closest('[data-remove]'); if (!b) return;
      this.entries = this.entries.filter(x => x.id !== +b.dataset.remove); this.save(); this.render();
    });
    this.render();
  },
  load() {
    try {
      const raw = JSON.parse(localStorage.getItem(this.KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw.filter(x => x && Number.isSafeInteger(x.id) && Number.isSafeInteger(x.quantity) && x.quantity >= 1 && x.quantity <= 20 && this.vmap.has(x.id)).slice(0, 50);
    } catch (e) { return []; }
  },
  save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.entries)); } catch (e) {} },
  add(items) {
    for (const it of items) { const m = this.vmap.get(it.id); if (!m || !m.v.a) throw new Error(tr('needSize')); }
    for (const it of items) {
      const ex = this.entries.find(x => x.id === it.id);
      if (ex) ex.quantity = Math.min(20, ex.quantity + 1); else this.entries.push({ id: it.id, quantity: 1 });
    }
    this.entries = this.entries.slice(0, 50);
    this.save(); this.render();
    this.toast(items.length > 1 ? tr('toastMany') : tr('toastOne'));
  },
  full() { return this.entries.reduce((a, x) => a + this.vmap.get(x.id).item.price * x.quantity, 0); },
  // a whole look in the bag gets the bundle price shown on the page (each look once)
  deals() {
    const have = new Set(this.entries.map(x => this.vmap.get(x.id).item.id));
    const byId = id => DATA.catalog.items.find(i => i.id === id);
    return DATA.catalog.looks.map((ids, look) => ({ look, ids })).filter(l => l.ids.every(id => have.has(id)))
      .map(l => ({ look: l.look, cut: Math.round(l.ids.reduce((a, id) => a + byId(id).price, 0) * DATA.catalog.off) / 100 }));
  },
  sum() { return this.full() - this.deals().reduce((a, d) => a + d.cut, 0); },
  dealLines() { return this.deals().map(d => tr('deal', { name: tr(`look.${d.look}.name`), off: DATA.catalog.off, sum: fmt(d.cut) })); },
  waText() {
    if (!this.entries.length) return tr('waHello');
    const lines = this.entries.map((x, i) => { const { item, v } = this.vmap.get(x.id); return tr('waLine', { i: i + 1, name: tr(`p.${item.id}.name`), size: v.o[0], q: x.quantity, price: fmt(item.price * x.quantity) }); });
    return [tr('waOrder'), '', ...lines, '', ...this.dealLines(), tr('waTotal', { sum: fmt(this.sum()) })].join('\n');
  },
  render() {
    if (!this.list) return;
    const n = this.entries.reduce((a, x) => a + x.quantity, 0);
    document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = String(n); });
    this.list.replaceChildren();
    if (!this.entries.length) {
      const p = document.createElement('p'); p.className = 'bag-note'; p.textContent = tr('bagEmpty'); this.list.append(p);
      this.total.textContent = '';
    } else {
      for (const x of this.entries) {
        const { item, v } = this.vmap.get(x.id);
        const name = tr(`p.${item.id}.name`);
        const url = new URL(tr(`p.${item.id}.ask`));
        if (url.hostname !== 'wa.me') throw new Error('Unexpected link');
        const row = document.createElement('div'); row.className = 'bag-row';
        const img = document.createElement('img'); img.src = item.image; img.alt = name; img.width = 60; img.height = 80; img.loading = 'lazy';
        const info = document.createElement('div');
        const h = document.createElement('h3'); h.textContent = name;
        const meta = document.createElement('p'); meta.textContent = tr('row', { size: v.o[0], q: x.quantity, price: fmt(item.price * x.quantity) });
        const a = document.createElement('a'); a.href = url.href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = tr('rowAsk');
        info.append(h, meta, a);
        const rm = document.createElement('button'); rm.type = 'button'; rm.textContent = '×'; rm.dataset.remove = String(x.id); rm.setAttribute('aria-label', tr('remove', { name }));
        row.append(img, info, rm); this.list.append(row);
      }
      this.total.textContent = tr('total', { sum: fmt(this.sum()) });
    }
    if (this.dealsEl) this.dealsEl.replaceChildren(...this.dealLines().map(t => { const p = document.createElement('p'); p.className = 'bag-deal'; p.textContent = t; return p; }));
    if (this.wa) this.wa.href = waUrl(this.waText());
  },
  toast(text) {
    if (!this.status) return;
    this.status.textContent = text; this.status.classList.add('is-on');
    clearTimeout(this.tt); this.tt = setTimeout(() => this.status.classList.remove('is-on'), 2500);
  },
};

/* ================= runway section ================= */
const FEEL = { balanced: { K: 95, lag: 0.04 } };
const CLASSIC = { m: { ax: 0.3, ay: 22, sx: 0.32, sy: 22, sr: 0.76, ex: 0.55, d: 4 }, d: { ax: 0.4, ay: 36, sx: 0.125, sy: 58, sr: 0.76, ex: 0.38, d: 5 } };
const HEADER_SEL = '.kru-header-group';
const SHEET_VARS = ['--rw-panel', '--rw-text', '--rw-muted', '--rw-line', '--rw-accent', '--rw-on-accent', '--rw-btn-bg', '--rw-btn-fg', '--rw-btn-radius', '--rw-pill-radius', '--rw-bar-r', '--rw-thumb-radius', '--rw-pt-size', '--rw-price', '--rw-opt', '--rw-ease', '--rw-ease-sheet', '--rw-ease-spring'];

class RunwaySection extends HTMLElement {
  connectedCallback() { if (this._ready) return; this._ready = true; this.setup(); }
  disconnectedCallback() { this.teardown(); }

  $(s, r = this) { return r.querySelector(s); }
  $$(s, r = this) { return [...r.querySelectorAll(s)]; }

  setup() {
    const d = this.dataset;
    this.reduced = reducedMotion();
    const feel = FEEL[d.feel] || FEEL.balanced;
    this.K = feel.K; this.C = 2 * Math.sqrt(this.K); this.lag = feel.lag;
    this.blurOn = d.blur === 'true';
    this.dStyle = d.style || 'ring'; this.mStyle = d.mstyle || 'classic';
    this.fit = d.fit === 'true';
    this.mheight = Number(d.mheightVh) || 100;
    this.speed = Number(d.speed) || 5000;

    this.stage = this.$('[data-rw-stage]');
    this.actors = this.$('[data-rw-actors]');
    this.heroes = this.$$('[data-rw-hero]');
    this.ticks = this.$$('[data-rw-tick]');
    this.panels = this.$$('[data-rw-panel]');
    this.pieces = this.$('[data-rw-pieces]');
    this.live = this.$('[data-rw-live]');
    this.lb = this.$('[data-rw-lb]');
    this.lbStage = this.$('[data-rw-lb-stage]');
    this.cursor = this.$('[data-rw-cursor]');
    this.autoBtn = this.$('[data-rw-auto]');
    this.panelEl = this.$('.rw__panel');
    this.n = this.heroes.length;

    // clones: N = n * ceil(8 / n)
    const originals = this.$$('[data-rw-model]', this.actors);
    this.N = this.n * Math.ceil(8 / this.n);
    for (let a = this.n; a < this.N; a++) {
      const c = originals[a % this.n].cloneNode(true);
      c.setAttribute('data-rw-clone', '');
      c.querySelectorAll('img').forEach(img => { img.loading = 'lazy'; img.classList.remove('is-decoded'); });
      this.actors.append(c);
    }
    this.bodies = this.$$('[data-rw-model]', this.actors).map((el, a) => ({ el, a, look: a % this.n, hit: this.$('.rw__hit', el), w: 0, x: 0, v: 0, g: 0, goal: 0, trip: false, from: 0, st: {} }));
    this.$$('img[data-model-image]').forEach(img => this.decode(img));

    // cards
    for (const card of this.$$('.rw__item')) {
      card._picker = this.$('[data-rw-picker]', card);
      card._picker._card = card;
      card._add = this.$('[data-rw-add]', card);
      card._panel = card.closest('[data-rw-panel]');
      try { card._variants = JSON.parse(this.$('[data-rw-variants]', card).textContent); } catch (e) { card._variants = []; }
      this.updateOptions(card, true);
    }

    // state
    this.start = this.reduced ? 0 : 1.15;
    this.index = 0; this.target = 0; this.cur = -this.start; this.vel = 0;
    this.still = false; this.visible = false; this.dragging = false; this.drag = null;
    this.playing = false; this.engaged = false; this.panelHover = false; this.zoomed = false;
    this.suppress = 0; this.raf = 0; this.lastT = 0; this.wheelAcc = 0; this.wheelLock = 0;
    this.first = true;

    this.classList.add('rw--js');

    this.frame = this.frame.bind(this);
    this.measure(true);
    for (const s of this.bodies) { s.goal = this.wrapN(s.a - this.target); s.x = s.g = s.goal + this.start; }
    this.setIndex(0, true);
    this.renderAll();

    this.bind();
    this.setupCursor();
    this.detectFeet();

    if (d.autoplay === 'true' && !this.reduced) this.play(true);
  }

  /* ---------- utils ---------- */
  wrapN(v) { const N = this.N; return ((v % N) + N) % N; }
  decode(img) {
    const done = () => img.classList.add('is-decoded');
    const go = () => { if (img.decode) img.decode().then(done, () => { if (img.naturalWidth) done(); else img.addEventListener('load', done, { once: true }); }); else if (img.complete) done(); else img.addEventListener('load', done, { once: true }); };
    if (img.loading === 'lazy' && !img.complete) img.addEventListener('load', go, { once: true }); else go();
  }
  headerHeight() {
    let h = 0;
    for (const el of document.querySelectorAll(HEADER_SEL)) {
      if (el.contains(this) || el.closest(HEADER_SEL) !== el) continue;
      const r = el.getBoundingClientRect(); if (r.height && getComputedStyle(el).display !== 'none') h += r.height;
    }
    return h;
  }

  /* ---------- measure ---------- */
  measure(initial) {
    const mobile = isMobile();
    const mode = mobile ? this.mStyle : this.dStyle;
    if (mode !== this.mode) {
      this.mode = mode;
      if (!initial) for (const s of this.bodies) { s.goal = this.wrapN(s.a - this.target); s.x = s.g = s.goal; s.v = 0; s.trip = false; }
    }
    if (!mobile) this.dockAll();
    this.mobile = mobile;
    let frameH;
    if (mobile) {
      if (!this.vh || this.vw !== window.innerWidth || Math.abs(window.innerHeight - this.vh) >= 160) { this.vh = window.innerHeight; this.vw = window.innerWidth; }
      frameH = this.vh * clamp(this.mheight, 50, 120) / 100;
    } else {
      this.vh = 0;
      frameH = this.fit ? Math.max(380, window.innerHeight - this.headerHeight()) : window.innerHeight;
    }
    this.style.setProperty('--rw-frame-h', Math.round(frameH) + 'px');
    const r = this.stage.getBoundingClientRect();
    const W = this.W = r.width, H = this.H = r.height;
    const ring = mode === 'ring';
    this.fs = ring ? 1.08 : 1;
    let modelH, hx, hy;
    if (ring) { modelH = Math.max(200, Math.round((H - 34 - 18) / 1.08)); hx = 0.5 * W; hy = 34; }
    else { const c = mobile ? CLASSIC.m : CLASSIC.d; this.cl = c; modelH = Math.max(200, Math.round(H - (mobile ? 24 : 36) - 18)); hx = c.ax * W; hy = c.ay; }
    this.cl = mobile ? CLASSIC.m : CLASSIC.d;
    this.stage.style.setProperty('--rw-fs', this.fs);
    this.stage.style.setProperty('--rw-model-h', modelH + 'px');
    this.stage.style.setProperty('--rw-hx', hx + 'px');
    this.stage.style.setProperty('--rw-hy', hy + 'px');
    this.style.setProperty('--rw-ax', (W ? hx / W * 100 : 40).toFixed(2) + '%');
    for (const s of this.bodies) s.w = s.el.offsetWidth;
    this.unit = ring ? Math.max(mobile ? 90 : 120, 0.3 * W) : Math.max(90, W * this.cl.sx * 1.6);
    this.renderAll();
    if (this.zoomed) this.sizeZoom();
  }

  /* ---------- placement ---------- */
  put(s, x, bottom, scale, op, blur, z) {
    const half = s.w * scale / 2;
    if (x + half < -4 || x - half > this.W + 4) op = 0;
    const st = s.st, el = s.el.style;
    const tf = `translate3d(${x.toFixed(2)}px,${(-bottom).toFixed(2)}px,0) translateX(-50%) scale(${scale.toFixed(4)})`;
    if (st.tf !== tf) { el.transform = tf; st.tf = tf; }
    const o = op.toFixed(3);
    if (st.o !== o) { el.opacity = o; st.o = o; }
    if (st.z !== z) { el.zIndex = z; st.z = z; }
    const vis = op < 0.01 ? 'hidden' : '';
    if (st.vis !== vis) { el.visibility = vis; st.vis = vis; }
    const pe = op < 0.5 ? 'none' : '';
    if (st.pe !== pe) { el.pointerEvents = pe; st.pe = pe; }
    const b = this.blurOn ? Math.round(blur * 10) / 10 : 0;
    if (st.b !== b) { el.filter = b > 0.05 ? `blur(${b}px)` : ''; st.b = b; }
  }
  renderAll() { if (!this.W) return; if (this.mode === 'ring') this.renderRing(); else this.renderClassic(); }
  renderRing() {
    const W = this.W, H = this.H, m = this.mobile, N = this.N;
    const cx = 0.5 * W, R = (m ? 0.72 : 0.62) * W, P = (m ? 1.9 : 1.65) * W, floor = H - 34, horizon = 0.36 * H, step = 2 * Math.PI / N, TAU = 2 * Math.PI;
    for (const s of this.bodies) {
      let phi = ((s.a - this.cur) * step) % TAU;
      if (phi > Math.PI) phi -= TAU; else if (phi <= -Math.PI) phi += TAU;
      const z = R * (1 - Math.cos(phi)), persp = P / (P + z), sl = Math.abs(phi) / step;
      const scale = persp * (1 + (this.fs - 1) * clamp(1 - sl, 0, 1));
      const x = cx + R * Math.sin(phi) * persp;
      const feet = horizon + (floor - horizon) * persp;
      const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
      let op = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
      if (this.still && sl < 0.02) op = 0;
      this.put(s, x, H - feet, scale, op, blur, Math.round(scale * 1000));
    }
  }
  renderClassic() {
    const W = this.W, c = this.cl;
    for (const s of this.bodies) {
      let k = s.x, e = -1;
      if (s.trip) {
        const span = Math.abs(s.goal - s.from) || 1, u = clamp(Math.abs(s.x - s.from) / span, 0, 1);
        if (s.goal > s.from) { if (u < 0.5) e = 2 * u * 1.4; else k = s.goal + 2 * (1 - u); }
        else { if (u < 0.5) k = s.from + 2 * u; else e = 2 * (1 - u) * 1.4; }
      } else if (k < 0) e = Math.min(-k, 1.4);
      if (e >= 0) {
        this.put(s, W * (c.ax - c.ex * e), c.ay - 22 * e, 1 + 0.14 * e, Math.max(0, 1 - 1.05 * e), 4 * Math.min(e, 1), 1100);
      } else {
        let op = k <= c.d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (c.d - k));
        if (this.still && Math.abs(k) < 0.02) op = 0;
        this.put(s, W * (c.ax + c.sx * k), c.ay + c.sy * k, Math.pow(c.sr, k), op, Math.min(0.9 * k, 3.2), 1000 - Math.round(10 * k));
      }
    }
  }

  /* ---------- loop ---------- */
  stepRing(dt) {
    if (this.reduced && !this.dragging) { this.cur = this.target; this.vel = 0; return false; }
    if (this.dragging && this.reduced) { this.cur = this.target; return false; }
    const h = dt / 3;
    for (let i = 0; i < 3; i++) { const acc = -this.K * (this.cur - this.target) - this.C * this.vel; this.vel += acc * h; this.cur += this.vel * h; }
    if (Math.abs(this.cur - this.target) <= 0.0005 && Math.abs(this.vel) <= 0.0005) { this.cur = this.target; this.vel = 0; return false; }
    return true;
  }
  stepClassic(dt) {
    let moving = false; const N = this.N, h = dt / 3;
    for (const s of this.bodies) {
      const goal = this.wrapN(s.a - this.target);
      if (Math.abs(goal - s.goal) > N / 2) { s.trip = true; s.from = s.x; s.g = s.x; }
      s.goal = goal;
      if (this.reduced) { s.x = s.g = goal; s.v = 0; s.trip = false; continue; }
      const tau = this.dragging ? 0.016 : s.trip ? 0.1 : 0.03 + this.lag * Math.min(goal, 4);
      s.g += (goal - s.g) * (1 - Math.exp(-dt / tau));
      for (let i = 0; i < 3; i++) { const acc = -this.K * (s.x - s.g) - this.C * s.v; s.v += acc * h; s.x += s.v * h; }
      if (s.trip && Math.abs(s.x - goal) < 0.02) s.trip = false;
      if (Math.abs(s.x - goal) <= 0.0006 && Math.abs(s.v) <= 0.0006 && Math.abs(s.g - goal) <= 0.0006) { s.x = s.g = goal; s.v = 0; s.trip = false; }
      else moving = true;
    }
    return moving;
  }
  frame(t) {
    this.raf = 0;
    const dt = this.lastT ? Math.min(0.034, (t - this.lastT) / 1000) : 1 / 60;
    this.lastT = t;
    const moving = this.mode === 'ring' ? this.stepRing(dt) : this.stepClassic(dt);
    const busy = moving || this.dragging;
    if (busy) { if (this.still) this.setStill(false); } else if (!this.still) this.setStill(true);
    this.renderAll();
    if (busy && this.visible && !document.hidden) this.raf = requestAnimationFrame(this.frame);
    else this.lastT = 0;
  }
  kick() { if (!this.raf && this.visible && !document.hidden) { this.lastT = 0; this.raf = requestAnimationFrame(this.frame); } }
  setStill(v) { this.still = v; this.classList.toggle('rw--still', v); }

  /* ---------- index ---------- */
  rank(s) {
    const T = Math.round(this.target);
    if (this.mode === 'ring') { let k = this.wrapN(s.a - T); if (k > this.N / 2) k -= this.N; return k; }
    return this.wrapN(s.a - T);
  }
  setIndex(i, silent) {
    const prev = this.index, changed = i !== prev || this.first;
    this.index = i;
    this.kick();
    const lim = this.mode === 'ring' ? 2 : 3;
    for (const s of this.bodies) {
      const k = this.rank(s), on = k !== 0 && Math.abs(k) <= lim;
      s.hit.tabIndex = on ? 0 : -1;
      if (on) s.el.removeAttribute('aria-hidden'); else s.el.setAttribute('aria-hidden', 'true');
    }
    if (!changed) return;
    const first = this.first; this.first = false;
    if (!first) { this.closeZoom(); if (this.mobile) this.closeSheet(); }
    this.style.setProperty('--rw-progress', ((i + 1) / this.n).toFixed(3));
    this.heroes.forEach((h, j) => {
      h.classList.toggle('is-on', j === i);
      h.classList.toggle('was', j === prev && j !== i);
      if (j === i) h.removeAttribute('aria-hidden'); else h.setAttribute('aria-hidden', 'true');
      const z = this.$('.rw__zoom', h); if (z) z.tabIndex = j === i ? 0 : -1;
    });
    if (!silent && !this.reduced) { this.stage.classList.remove('is-sweep'); void this.stage.offsetWidth; this.stage.classList.add('is-sweep'); }
    if (!silent && this.live) this.live.textContent = this.heroes[i].dataset.label;
    this.ticks.forEach((t, j) => { t.setAttribute('aria-current', String(j === i)); t.classList.toggle('is-past', j < i); });
    this.panels.forEach(p => { p.classList.remove('is-in'); });
    this.panels.forEach((p, j) => { p.hidden = j !== i; });
    if (!silent) { void this.panels[i].offsetWidth; }
    this.panels[i].classList.add('is-in');
    this.setPieces(!silent);
    this.clearHot();
    this.restartBar();
  }
  setPieces(swap) {
    if (!this.pieces) return;
    const tpl = this.$('template[data-rw-pieces-text]', this.panels[this.index]);
    this.pieces.textContent = tpl ? tpl.innerHTML.trim() : '';
    if (swap && !this.reduced) { this.pieces.classList.remove('is-swap'); void this.pieces.offsetWidth; this.pieces.classList.add('is-swap'); }
  }
  moveTo(T) { this.target = T; this.setStill(false); this.setIndex(((T % this.n) + this.n) % this.n); this.kick(); }
  next() { this.moveTo(Math.round(this.target) + 1); }
  prev() { this.moveTo(Math.round(this.target) - 1); }
  go(i) { let d = ((i - this.index) % this.n + this.n) % this.n; if (d > this.n / 2) d -= this.n; this.moveTo(Math.round(this.target) + d); }

  /* ---------- autoplay ---------- */
  play(on) {
    this.playing = on;
    this.classList.toggle('is-playing', on);
    if (this.autoBtn) { this.autoBtn.classList.toggle('is-playing', on); this.autoBtn.setAttribute('aria-pressed', String(on)); }
    this.restartBar();
  }
  restartBar() {
    clearTimeout(this.timer);
    this.ticks.forEach(t => t.classList.remove('is-run'));
    if (!this.playing) return;
    const t = this.ticks[this.index];
    if (t) { void t.offsetWidth; t.classList.add('is-run'); }
    this.timer = setTimeout(() => this.onTimer(), this.speed);
  }
  onTimer() {
    if (this.playing && this.visible && !this.dragging && !document.hidden && !this.panelHover && !this.zoomed && !this.engaged) this.next();
    else this.restartBar();
  }
  engage() { this.engaged = true; if (this.playing) this.play(false); }

  /* ---------- events ---------- */
  bind() {
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); (this._off ||= []).push(() => t.removeEventListener(ev, fn, o)); };
    this._onClick = e => this.onClick(e);
    on(this, 'click', e => { if (performance.now() < this.suppress) { e.preventDefault(); e.stopPropagation(); } }, true);
    on(this, 'click', this._onClick);
    on(this, 'keydown', e => this.onKey(e));
    on(this, 'change', e => this.onChange(e));
    on(this.stage, 'keydown', e => {
      if (e.target !== this.stage) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); this.next(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); this.prev(); }
    });
    on(this.stage, 'pointerdown', e => this.onDown(e));
    on(this.stage, 'pointermove', e => this.onMove(e));
    on(this.stage, 'pointerup', e => this.onUp(e));
    on(this.stage, 'pointercancel', e => this.onUp(e));
    on(this.stage, 'wheel', e => this.onWheel(e), { passive: false });
    on(this.stage, 'dragstart', e => e.preventDefault());
    if (this.panelEl) {
      on(this.panelEl, 'click', e => { if (e.target.closest('button, a, input, select, label')) this.engage(); });
      on(this.panelEl, 'pointerenter', e => { if (e.pointerType === 'mouse') this.panelHover = true; });
      on(this.panelEl, 'pointerleave', e => { if (e.pointerType === 'mouse') { this.panelHover = false; this.restartBar(); } });
      on(this.panelEl, 'pointerover', e => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('.rw__item'); if (card && !card.classList.contains('is-hot')) this.hot(+card.dataset.rwCard, false);
      });
      on(this.panelEl, 'pointerout', e => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('.rw__item'); if (card && !card.contains(e.relatedTarget)) this.clearHot();
      });
    }
    let rt;
    on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(() => this.measure(), 120); });
    on(document, 'visibilitychange', () => { if (!document.hidden) this.kick(); });
    if ('ResizeObserver' in window) { this.ro = new ResizeObserver(() => { clearTimeout(this.rot); this.rot = setTimeout(() => this.measure(), 30); }); this.ro.observe(this.stage); }
    this.io = new IntersectionObserver(es => { for (const en of es) { this.visible = en.isIntersecting; if (this.visible) this.kick(); } }, { threshold: 0 });
    this.io.observe(this);
    if (this.reduced) this.classList.add('is-revealed');
    else {
      this.revealIO = new IntersectionObserver(es => {
        if (!es.some(en => en.isIntersecting)) return;
        this.revealIO.disconnect();
        requestAnimationFrame(() => requestAnimationFrame(() => this.classList.add('is-revealed')));
      }, { threshold: 0, rootMargin: '0px 0px -22% 0px' });
      this.revealIO.observe(this);
    }
  }
  onKey(e) {
    if (e.key !== 'Escape') return;
    if (this.sheetCard) { const c = this.sheetCard; this.closePicker(c); c._add.focus({ preventScroll: true }); }
    else if (this.zoomed) this.closeZoom();
  }
  onChange(e) {
    const card = e.target.closest('.rw__item') || (e.target.closest('[data-rw-picker]') || {})._card;
    if (card && e.target.matches('[data-rw-option]')) { this.engage(); this.updateOptions(card, false); }
  }
  onClick(e) {
    const t = e.target, c = s => t.closest(s);
    let el;
    if ((el = c('[data-rw-pick-close]'))) { const card = (el.closest('[data-rw-picker]') || {})._card || this.sheetCard; if (card) this.closePicker(card); return; }
    if (c('[data-rw-zoom-close]')) { this.closeZoom(); return; }
    if (this.zoomed && (t === this.lb || t === this.lbStage)) { this.closeZoom(); return; }
    if (c('[data-rw-zoom]')) { this.openZoom(); return; }
    if (c('[data-rw-next]')) { this.next(); return; }
    if (c('[data-rw-prev]')) { this.prev(); return; }
    if ((el = c('[data-rw-tick]'))) { this.go(+el.dataset.rwTick); return; }
    if (c('[data-rw-auto]')) { if (!this.playing) this.engaged = false; this.play(!this.playing); return; }
    if ((el = c('[data-rw-pin]'))) { this.engage(); this.hot(+el.dataset.rwPin, true); return; }
    if ((el = c('[data-rw-go]'))) {
      const s = this.bodies.find(b => b.el.contains(el)); if (!s) return;
      const k = this.rank(s);
      if (k !== 0 && Math.abs(k) < 6) this.moveTo(Math.round(this.target) + k); else if (k === 0) this.openZoom();
      return;
    }
    if ((el = c('[data-rw-confirm]'))) { const card = (el.closest('[data-rw-picker]') || {})._card; if (card) this.confirm(card); return; }
    if ((el = c('[data-rw-add]'))) { this.togglePicker(el.closest('.rw__item')); return; }
    if ((el = c('[data-rw-all]'))) { this.addAll(el.closest('[data-rw-panel]')); return; }
  }

  /* ---------- drag ---------- */
  onDown(e) {
    if (this.zoomed) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    this.drag = { x: e.clientX, y: e.clientY, t: this.target, id: e.pointerId, samples: [{ x: e.clientX, time: e.timeStamp }], active: false };
  }
  onMove(e) {
    const d = this.drag; if (!d || e.pointerId !== d.id) return;
    if (e.pointerType === 'mouse' && !(e.buttons & 1)) { this.onUp(e); return; }
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    d.samples.push({ x: e.clientX, time: e.timeStamp }); if (d.samples.length > 6) d.samples.shift();
    if (!d.active) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
        d.active = true; this.dragging = true; this.classList.add('is-dragging');
        try { this.stage.setPointerCapture(d.id); } catch (err) {}
        this.setStill(false); this.cursorState(e);
      } else { if (Math.abs(dy) > 10) this.drag = null; return; }
    }
    this.target = d.t - dx / this.unit;
    this.kick();
  }
  onUp(e) {
    const d = this.drag; if (!d || e.pointerId !== d.id) return;
    this.drag = null;
    if (!d.active) return;
    this.dragging = false; this.classList.remove('is-dragging');
    try { this.stage.releasePointerCapture(d.id); } catch (err) {}
    this.suppress = performance.now() + 60;
    const f = d.samples[0], l = d.samples[d.samples.length - 1];
    const vx = l.time > f.time ? (l.x - f.x) / (l.time - f.time) : 0;
    const dx = (e.clientX || l.x) - d.x, sign = -1, from = Math.round(d.t);
    if (this.mobile) {
      if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) this.moveTo(from + sign * (dx > 0 ? 1 : -1)); else this.moveTo(from);
    } else {
      let i = Math.round(this.target + sign * vx * 160 / this.unit);
      if (i === from && Math.abs(vx) > 0.3) i = from + sign * (vx > 0 ? 1 : -1);
      this.moveTo(clamp(i, from - 2, from + 2));
    }
    this.cursorState(e);
  }
  onWheel(e) {
    if (this.zoomed || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    const now = performance.now(); if (now < this.wheelLock) return;
    this.wheelAcc += e.deltaX;
    if (Math.abs(this.wheelAcc) > 45) { if (this.wheelAcc > 0) this.next(); else this.prev(); this.wheelAcc = 0; this.wheelLock = now + 520; }
  }

  /* ---------- cursor ---------- */
  setupCursor() {
    if (!this.cursor) return;
    if (!mq('(hover: hover) and (pointer: fine)')) { this.cursor.remove(); this.cursor = null; return; }
    this.classList.add('rw--cursor');
    this.cx = this.cy = this.tx = this.ty = 0; this.cOn = false;
    this.cloop = () => {
      this.craf = 0;
      const k = this.reduced ? 1 : 0.18;
      this.cx += (this.tx - this.cx) * k; this.cy += (this.ty - this.cy) * k;
      if (Math.hypot(this.tx - this.cx, this.ty - this.cy) < 0.2) { this.cx = this.tx; this.cy = this.ty; }
      else this.craf = requestAnimationFrame(this.cloop);
      this.cursor.style.transform = `translate3d(${this.cx.toFixed(1)}px,${this.cy.toFixed(1)}px,0)`;
    };
    this.stage.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = this.stage.getBoundingClientRect();
      this.tx = e.clientX - r.left; this.ty = e.clientY - r.top;
      if (!this.cOn) { this.cOn = true; this.cx = this.tx; this.cy = this.ty; this.cursor.classList.add('is-on'); }
      this.cursorState(e);
      if (!this.craf) this.craf = requestAnimationFrame(this.cloop);
    });
    this.stage.addEventListener('pointerleave', () => { this.cOn = false; this.cursor.classList.remove('is-on', 'is-link', 'is-view'); });
  }
  cursorState(e) {
    if (!this.cursor) return;
    const t = e.target instanceof Element ? e.target : null;
    const view = !this.dragging && !!(t && t.closest('.rw__hero.is-on .rw__zoom'));
    const link = !this.dragging && !!(t && t.closest('.rw__pin, .rw__hit'));
    this.cursor.classList.toggle('is-view', view && !link);
    this.cursor.classList.toggle('is-link', link);
  }

  /* ---------- hot linking ---------- */
  clearHot() { this.$$('.is-hot').forEach(el => el.classList.remove('is-hot')); }
  hot(n, scroll) {
    this.clearHot();
    const root = this.zoomed ? this.lbStage : this.heroes[this.index];
    const pin = root && this.$(`[data-rw-pin="${n}"]`, root); if (pin) pin.classList.add('is-hot');
    const card = this.$(`[data-rw-card="${n}"]`, this.panels[this.index]);
    if (card) { card.classList.add('is-hot'); if (scroll) this.reveal(card); }
  }
  reveal(card) {
    const list = card.parentElement, behavior = this.reduced ? 'auto' : 'smooth';
    if (list.scrollWidth > list.clientWidth + 1) {
      list.scrollTo({ left: list.scrollLeft + card.getBoundingClientRect().left - list.getBoundingClientRect().left - 20, behavior });
    } else if (list.scrollHeight > list.clientHeight + 1) {
      list.scrollTo({ top: card.offsetTop - list.offsetTop - 12, behavior });
    } else {
      const r = card.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight - 140) window.scrollBy({ top: r.top - 0.3 * window.innerHeight, behavior });
    }
  }

  /* ---------- popup ---------- */
  openZoom() {
    if (this.zoomed) return;
    this.engage(); this.clearHot();
    const hero = this.heroes[this.index];
    const fig = this.$('.rw__figure', hero);
    const a = fig.getBoundingClientRect();
    const wrap = document.createElement('div'); wrap.className = 'rw__lb-model';
    wrap.append(this.$('.rw__shadow', hero).cloneNode(true), fig.cloneNode(true));
    wrap.querySelectorAll('.rw__zoom').forEach(z => z.remove());
    wrap.querySelectorAll('.rw__pin').forEach(p => { p.tabIndex = 0; p.classList.remove('is-hot'); });
    wrap.querySelectorAll('img').forEach(img => { img.loading = 'eager'; this.decode(img); });
    const foot = hero.style.getPropertyValue('--rw-foot'); if (foot) wrap.style.setProperty('--rw-foot', foot);
    this.lbStage.replaceChildren(wrap);
    this.zoomWrap = wrap;
    this.sizeZoom();
    this.$('[data-rw-lb-kicker]').textContent = `${this.lb.dataset.word} ${String(this.index + 1).padStart(2, '0')}`;
    this.$('[data-rw-lb-name]').textContent = hero.dataset.name;
    this.zoomed = true;
    this.classList.add('rw--zoom');
    this.lb.setAttribute('aria-hidden', 'false');
    this.zoomAt = '';
    if (!this.reduced) {
      const b = this.$('.rw__figure', wrap).getBoundingClientRect();
      if (b.height) {
        this.zoomAt = `translate3d(${(a.left - b.left).toFixed(1)}px,${(a.bottom - b.bottom).toFixed(1)}px,0) scale(${(a.height / b.height).toFixed(4)})`;
        wrap.style.transition = 'none'; wrap.style.transformOrigin = '0 100%'; wrap.style.transform = this.zoomAt;
        void wrap.offsetWidth;
        wrap.style.transition = ''; wrap.style.transform = '';
      }
    }
    this.$('[data-rw-zoom-close]').focus({ preventScroll: true });
  }
  sizeZoom() {
    const wrap = this.zoomWrap; if (!wrap) return;
    const r = this.lbStage.getBoundingClientRect();
    const h = Math.max(160, Math.min(r.height, r.width / 0.5625));
    wrap.style.setProperty('--rw-model-h', h + 'px');
    wrap.querySelectorAll('img').forEach(img => { img.sizes = Math.round(h * 0.5625) + 'px'; });
  }
  closeZoom() {
    if (!this.zoomed) return;
    this.zoomed = false;
    const wrap = this.zoomWrap;
    if (wrap && this.zoomAt && !this.reduced) { wrap.style.transformOrigin = '0 100%'; wrap.style.transform = this.zoomAt; }
    this.classList.remove('rw--zoom');
    this.lb.setAttribute('aria-hidden', 'true');
    this.clearHot();
    const hadFocus = this.lb.contains(document.activeElement);
    clearTimeout(this.zt);
    this.zt = setTimeout(() => { if (!this.zoomed) { this.lbStage.replaceChildren(); this.zoomWrap = null; } }, 950);
    if (hadFocus) this.stage.focus({ preventScroll: true });
  }

  /* ---------- pickers ---------- */
  updateOptions(card, initial) {
    const pk = card._picker, sets = this.$$('.rw__opt', pk);
    const sel = sets.map(f => (f.querySelector('input:checked') || {}).value);
    const vs = card._variants || [];
    const match = vs.find(v => v.a && v.o.every((o, i) => o === sel[i]));
    sets.forEach((f, oi) => f.querySelectorAll('.rw__pill').forEach(p => {
      const val = p.querySelector('input').value;
      const ok = vs.some(v => v.a && v.o[oi] === val && v.o.every((o, j) => j === oi || o === sel[j]));
      p.classList.toggle('is-unavailable', !ok);
    }));
    const btn = this.$('[data-rw-confirm]', pk), lab = this.$('[data-rw-confirm-label]', pk);
    btn.disabled = !match;
    lab.textContent = match ? tr('confirm') : (this.dataset.msgSoldout || tr('soldOut'));
    card.dataset.selected = match ? String(match.id) : '';
    if (!initial) card.dataset.touched = '1';
  }
  togglePicker(card) {
    if (!card || card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
    if (card._picker.hidden) this.openPicker(card); else this.closePicker(card);
  }
  openPicker(card) {
    const pk = card._picker;
    if (this.mobile) { if (this.sheetCard && this.sheetCard !== card) this.closePicker(this.sheetCard); this.toSheet(card); }
    pk.hidden = false;
    card.classList.add('is-picking');
    card._add.setAttribute('aria-expanded', 'true');
    const r = pk.querySelector('input:checked') || pk.querySelector('input'); if (r) r.focus({ preventScroll: true });
    if (!this.mobile) this.reveal(card);
  }
  closePicker(card) {
    const pk = card._picker;
    pk.hidden = true;
    card.classList.remove('is-picking');
    if (!card.classList.contains('is-added')) card._add.setAttribute('aria-expanded', 'false');
    if (pk.parentElement !== card) this.dock(card);
  }
  closeSheet() { if (this.sheetCard) this.closePicker(this.sheetCard); }
  ensureHost() {
    if (bag.host) { this.host = bag.host; return; }
    const host = document.createElement('div'); host.className = 'rw-sheet-host';
    const scrim = document.createElement('button'); scrim.className = 'rw__pick-scrim'; scrim.setAttribute('data-rw-pick-close', ''); scrim.tabIndex = -1; scrim.setAttribute('aria-hidden', 'true');
    host.append(scrim); document.body.append(host);
    host.addEventListener('click', e => { if (e.target === scrim) { this.closeSheet(); return; } this.onClick(e); });
    host.addEventListener('change', e => this.onChange(e));
    host.addEventListener('keydown', e => this.onKey(e));
    this.host = bag.host = host;
  }
  toSheet(card) {
    this.ensureHost();
    const cs = getComputedStyle(this);
    for (const v of SHEET_VARS) this.host.style.setProperty(v, cs.getPropertyValue(v));
    this.host.style.fontFamily = cs.fontFamily; this.host.style.color = cs.color;
    this.host.append(card._picker);
    this.host.classList.add('is-open');
    this.classList.add('rw--picking');
    this.sheetCard = card;
  }
  dock(card) {
    card.append(card._picker);
    if (this.sheetCard === card) { this.sheetCard = null; if (this.host) this.host.classList.remove('is-open'); this.classList.remove('rw--picking'); }
  }
  dockAll() {
    if (!this.sheetCard) return;
    const c = this.sheetCard; this.dock(c); c._picker.hidden = false;
  }

  /* ---------- adding ---------- */
  wait() { return new Promise(r => setTimeout(r, this.reduced ? 0 : 380)); }
  setMsg(panel, text) {
    const m = this.$('[data-rw-msg]', panel); if (!m) return;
    m.textContent = text; m.classList.remove('is-on');
    if (text) { void m.offsetWidth; m.classList.add('is-on'); }
  }
  markAdded(card) {
    card.classList.remove('is-loading', 'is-picking');
    card.classList.add('is-added');
    card._add.setAttribute('aria-label', card._add.dataset.addedLabel);
    card._add.removeAttribute('aria-expanded');
    if (!card._picker.hidden || card._picker.parentElement !== card) this.closePicker(card);
    if (this.mobile && !this.reduced && navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
  }
  async confirm(card) {
    card.dataset.touched = '1';
    const id = +card.dataset.selected; if (!id || card.classList.contains('is-added')) return;
    const panel = card._panel;
    this.setMsg(panel, '');
    card.classList.add('is-loading');
    try { await this.wait(); bag.add([{ id, quantity: 1 }]); this.markAdded(card); this.checkComplete(panel); }
    catch (err) { card.classList.remove('is-loading'); this.setMsg(panel, this.dataset.msgError || tr('msgError')); }
  }
  async addAll(panel) {
    if (!panel) return;
    const cta = this.$('[data-rw-all]', panel);
    if (panel.classList.contains('is-complete') || cta.classList.contains('is-loading')) return;
    this.setMsg(panel, '');
    const cards = this.$$('.rw__item', panel).filter(c => !c.classList.contains('is-added') && !c.classList.contains('is-soldout'));
    const ready = cards.filter(c => c.dataset.variantId || (c.dataset.touched && c.dataset.selected));
    const pending = cards.filter(c => !ready.includes(c));
    if (ready.length) {
      cta.classList.add('is-loading'); ready.forEach(c => c.classList.add('is-loading'));
      try { await this.wait(); bag.add(ready.map(c => ({ id: +(c.dataset.variantId || c.dataset.selected), quantity: 1 }))); ready.forEach(c => this.markAdded(c)); }
      catch (err) { ready.forEach(c => c.classList.remove('is-loading')); this.setMsg(panel, this.dataset.msgError || tr('msgError')); }
      finally { cta.classList.remove('is-loading'); }
    }
    if (pending.length) {
      const open = this.mobile ? pending.slice(0, 1) : pending;
      open.forEach(c => { if (c._picker.hidden) this.openPicker(c); });
      if (!this.mobile) this.reveal(pending[0]);
      const tpl = this.dataset.msgChoose || tr('msgChoose');
      this.setMsg(panel, tpl.replace('[items]', pending.map(c => c.dataset.title).join(', ')));
    }
    this.checkComplete(panel);
  }
  checkComplete(panel) {
    const cards = this.$$('.rw__item', panel);
    if (cards.length >= 2 && cards.every(c => c.classList.contains('is-added'))) { panel.classList.add('is-complete'); this.setMsg(panel, ''); }
  }

  /* ---------- feet ---------- */
  detectFeet() {
    this.heroes.forEach((hero, look) => {
      const src = hero.dataset.probe; if (!src) return;
      const img = new Image(); img.crossOrigin = 'anonymous'; img.decoding = 'async';
      img.onload = () => {
        try {
          const w = 48, h = Math.max(1, Math.round(48 * img.naturalHeight / img.naturalWidth));
          const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.drawImage(img, 0, 0, w, h);
          const px = ctx.getImageData(0, 0, w, h).data;
          let last = -1;
          for (let y = h - 1; y >= 0 && last < 0; y--) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > 40) { last = y; break; }
          if (last < 0) return;
          const foot = clamp((h - 1 - last) / h, 0, 0.4).toFixed(4);
          hero.style.setProperty('--rw-foot', foot);
          this.bodies.filter(s => s.look === look).forEach(s => s.el.style.setProperty('--rw-foot', foot));
        } catch (e) { /* tainted canvas: keep 0 */ }
      };
      img.src = src;
    });
  }

  /* ---------- language ---------- */
  relabel() {
    this.setPieces(false);
    if (this.zoomed) { this.$('[data-rw-lb-kicker]').textContent = `${this.lb.dataset.word} ${String(this.index + 1).padStart(2, '0')}`; this.$('[data-rw-lb-name]').textContent = this.heroes[this.index].dataset.name; }
    for (const card of this.$$('.rw__item')) {
      this.updateOptions(card, true);
      if (card.classList.contains('is-added')) card._add.setAttribute('aria-label', card._add.dataset.addedLabel);
    }
    this.panels.forEach(p => this.setMsg(p, ''));
    if (this.mode && this.W) this.measure();
  }

  teardown() {
    cancelAnimationFrame(this.raf); cancelAnimationFrame(this.craf); this.raf = this.craf = 0;
    clearTimeout(this.timer); clearTimeout(this.zt); clearTimeout(this.rot);
    this.io && this.io.disconnect(); this.revealIO && this.revealIO.disconnect(); this.ro && this.ro.disconnect();
    (this._off || []).forEach(f => f()); this._off = [];
    if (this.sheetCard) this.dock(this.sheetCard);
    if (this.host) { this.host.remove(); bag.host = this.host = null; }
    this._ready = false;
  }
}

/* ================= boot ================= */
bag.init();
document.querySelectorAll('.lang [data-lang]').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
if (LANG !== DATA.lang0) applyLang(LANG);
customElements.define('runway-section', RunwaySection);
})();

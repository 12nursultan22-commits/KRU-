/* KRU — векторные изображения товаров в формате «невидимый манекен» (ghost mannequin).
   Каждая вещь рисуется в любом цвете и с любой стороны: спереди, сзади, сбоку, на модели и детали.
   Когда появятся свои фотографии, укажите их в поле photos у товара в app.js — они заменят рисунки. */
'use strict';
const KRUArt = (() => {
  let uid = 0;
  const cache = new Map();

  /* ---------- цвет ---------- */
  const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const hex = a => '#' + a.map(v => clamp(v).toString(16).padStart(2, '0')).join('');
  const sh = (h, a) => hex(rgb(h).map(v => a < 0 ? v * (1 + a) : v + (255 - v) * a));
  const lum = h => { const [r, g, b] = rgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
  function pal(c) {
    const L = lum(c), light = L > 0.72;
    return {
      c, L, light,
      d: sh(c, light ? -0.2 : -0.38),        // контур
      dd: sh(c, light ? -0.32 : -0.55),      // изнанка
      rib: sh(c, light ? -0.05 : -0.12),     // рибана
      hi: sh(c, light ? 0.5 : 0.16),         // светлый оттенок
      st: L > 0.5 ? sh(c, -0.3) : sh(c, 0.32), // строчка
      ink: L > 0.55 ? '#1a1a1a' : '#f4f3ef'    // печать, вышивка
    };
  }

  /* ---------- примитивы ---------- */
  const MIR = 'matrix(-1 0 0 1 400 0)';
  const mir = s => `<g transform="${MIR}">${s}</g>`;
  const both = s => s + mir(s);
  const P = (d, fill, p, w = 1.4) => `<path d="${d}" fill="${fill}" stroke="${p.d}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const L = (d, p, w = 1.2, col) => `<path d="${d}" fill="none" stroke="${col || p.d}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ST = (d, p, col) => `<path d="${d}" fill="none" stroke="${col || p.st}" stroke-width="1.1" stroke-dasharray="3.2 2.6" stroke-linecap="round" opacity=".75"/>`;
  const C = (x, y, r, fill, stroke, w = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${w}"` : ''}/>`;
  const btn = (x, y, r, p, col) => C(x, y, r, col || p.hi, p.d, 1) + C(x - r * .35, y - r * .35, r * .18, p.d) + C(x + r * .35, y + r * .35, r * .18, p.d);
  const pt = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;

  /* ---------- верх: футболки, худи, рубашки, куртки ---------- */
  const G = {
    reg: { nw: 30, sw: 88, bw: 82, ay: 160, hem: 400, dep: 44 },
    relax: { nw: 31, sw: 95, bw: 89, ay: 168, hem: 404, dep: 48 },
    over: { nw: 33, sw: 104, bw: 98, ay: 178, hem: 410, dep: 52 },
    short: { nw: 31, sw: 94, bw: 90, ay: 166, hem: 372, dep: 48 }
  };
  const bodyD = (g, ctl, hemDip = 5) =>
    `M${200 - g.nw} 64 Q200 ${ctl} ${200 + g.nw} 64 L${200 + g.sw} 82 L${200 + g.bw + 2} ${g.ay} L${200 + g.bw} ${g.hem} Q200 ${g.hem + hemDip} ${200 - g.bw} ${g.hem} L${200 - g.bw - 2} ${g.ay} L${200 - g.sw} 82Z`;

  function sleeve(g, kind, p, o = {}) {
    const S = [200 + g.sw, 82], A = [200 + g.bw + 2, g.ay], k = g.sw - 88;
    let s = '', sil;
    if (kind === 'short') {
      const O = [S[0] + 63, S[1] + 70 + k * 1.6], I = [S[0] + 30 - k * .25, S[1] + 114 + k * 1.6];
      sil = `M${pt(...S)} Q${pt(S[0] + 36, S[1] + 16)} ${pt(...O)} L${pt(...I)} Q${pt(A[0] + 12, A[1] + 6)} ${pt(...A)}Z`;
      s += P(sil, p.c, p);
      const mx = (O[0] + I[0]) / 2 - (S[0] + A[0]) / 2, my = (O[1] + I[1]) / 2 - (S[1] + A[1]) / 2, ln = Math.hypot(mx, my), vx = -mx / ln, vy = -my / ln;
      if (o.ribEnd) s += P(`M${pt(...O)} L${pt(...I)} L${pt(I[0] + vx * 14, I[1] + vy * 14)} L${pt(O[0] + vx * 14, O[1] + vy * 14)}Z`, p.rib, p, 1);
      else s += ST(`M${pt(O[0] + vx * 11, O[1] + vy * 11)} L${pt(I[0] + vx * 11, I[1] + vy * 11)}`, p);
      s += L(`M${pt(S[0] + 2, S[1] + 4)} Q${pt(A[0] + 4, (S[1] + A[1]) / 2)} ${pt(A[0], A[1] - 2)}`, p, 1);
    } else {
      const Eo = [S[0] + 40 + k * .2, S[1] + 150], Co = [S[0] + 52, S[1] + 300], Ci = [Co[0] - 42, Co[1] + 4], Ei = [A[0] + 16, A[1] + 100];
      sil = `M${pt(...S)} Q${pt(S[0] + 30, S[1] + 30)} ${pt(...Eo)} L${pt(...Co)} L${pt(...Ci)} L${pt(...Ei)} Q${pt(A[0] + 4, A[1] + 30)} ${pt(...A)}Z`;
      s += P(sil, p.c, p);
      const cuffH = o.cuff || 26, cf = o.cuffFill || p.rib;
      s += P(`M${pt(Co[0] - 3, Co[1] - cuffH)} L${pt(...Co)} L${pt(...Ci)} L${pt(Ci[0] + 1, Ci[1] - cuffH)}Z`, cf, p, 1.1);
      if (o.ribLines) for (let i = 1; i < 6; i++) { const t = i / 6; s += L(`M${pt(Co[0] - 3 + (Ci[0] - Co[0] + 4) * t, Co[1] - cuffH + 2)} L${pt(Co[0] + (Ci[0] - Co[0]) * t, Co[1] + 4 * t - 2)}`, p, .6, p.d); }
      if (o.cuffBtn) s += btn(Co[0] - 12, Co[1] - cuffH / 2, 3.2, p, o.btnCol);
      s += L(`M${pt(Eo[0] - 14, Eo[1] - 20)} Q${pt(Eo[0] - 8, Eo[1] + 10)} ${pt(Eo[0] - 16, Eo[1] + 40)}`, p, .8, sh(p.c, p.light ? -.12 : -.22));
    }
    return { s, sil };
  }

  function topFront(type, fit, p) {
    const g = G[type === 'denim' ? 'short' : (type === 'bomber' ? 'relax' : fit)] || G.reg;
    const longS = ['longsleeve', 'hoodie', 'sweat', 'shirt', 'overshirt', 'bomber', 'denim'].includes(type);
    const sil = [];
    let out = '', apex = 90, hemDip = 5;
    if (type === 'shirt' || type === 'overshirt') { apex = 102; hemDip = 16; }
    if (type === 'polo') apex = 96;
    if (type === 'bomber' || type === 'denim') apex = 94;
    const ctl = 2 * apex - 64;
    // капюшон за горловиной
    if (type === 'hoodie') {
      const hd = `M${200 - 60} 80 Q${200 - 68} 8 200 4 Q${200 + 68} 8 ${200 + 60} 80Z`;
      out += P(hd, p.c, p); sil.push({ d: hd });
    }
    // рукава
    const sOpt = { ribEnd: type === 'polo', cuff: type === 'shirt' || type === 'overshirt' ? 30 : type === 'denim' ? 28 : 26, cuffFill: ['shirt', 'overshirt', 'denim'].includes(type) ? p.c : p.rib, ribLines: ['hoodie', 'sweat', 'bomber', 'longsleeve'].includes(type), cuffBtn: ['shirt', 'overshirt', 'denim'].includes(type), btnCol: type === 'denim' ? '#b98d4f' : null };
    const sl = sleeve(g, longS ? 'long' : 'short', p, sOpt);
    out += both(sl.s); sil.push({ d: sl.sil }, { d: sl.sil, m: 1 });
    // корпус
    const bd = bodyD(g, ctl, hemDip);
    out += P(bd, p.c, p); sil.push({ d: bd });
    // складки ткани
    out += L(`M${200 - g.bw + 18} ${g.ay + 40} Q${200 - g.bw + 26} ${g.hem - 100} ${200 - g.bw + 14} ${g.hem - 30}`, p, .8, sh(p.c, p.light ? -.08 : -.18));
    out += L(`M${200 + g.bw - 24} ${g.ay + 70} Q${200 + g.bw - 30} ${g.hem - 80} ${200 + g.bw - 18} ${g.hem - 26}`, p, .8, sh(p.c, p.light ? -.08 : -.18));
    // низ
    const ribHem = ['hoodie', 'sweat', 'bomber'].includes(type);
    if (ribHem) {
      const h = type === 'bomber' ? 28 : 24;
      out += P(`M${200 - g.bw - .5} ${g.hem - h} L${200 + g.bw + .5} ${g.hem - h} L${200 + g.bw} ${g.hem} Q200 ${g.hem + hemDip} ${200 - g.bw} ${g.hem}Z`, p.rib, p, 1.1);
      for (let x = 200 - g.bw + 8; x < 200 + g.bw - 4; x += 8) out += L(`M${x} ${g.hem - h + 3} L${x} ${g.hem - 2}`, p, .5, sh(p.rib, -.12));
    } else if (type !== 'denim') out += ST(`M${200 - g.bw + 2} ${g.hem - 12} Q200 ${g.hem - 12 + hemDip} ${200 + g.bw - 2} ${g.hem - 12}`, p);

    // горловина и изнанка (эффект невидимого манекена)
    const inner = `M${200 - g.nw} 64 Q200 46 ${200 + g.nw} 64 Q200 ${ctl} ${200 - g.nw} 64Z`;
    if (type === 'tee' || type === 'longsleeve' || type === 'sweat') {
      out += `<path d="${inner}" fill="${p.dd}"/>` + `<rect x="189" y="59" width="22" height="9" rx="1.5" fill="${p.light ? '#1b1b1b' : '#f1efe9'}"/><text x="200" y="66" font-size="5.4" font-weight="800" text-anchor="middle" fill="${p.light ? '#fff' : '#111'}" font-family="Onest,Arial,sans-serif">KRU</text>`;
      out += `<path d="M${200 - g.nw} 64 Q200 ${ctl} ${200 + g.nw} 64" fill="none" stroke="${p.rib}" stroke-width="${type === 'sweat' ? 11 : 8}"/>` + L(`M${200 - g.nw - 4} 64 Q200 ${ctl + 12} ${200 + g.nw + 4} 64`, p, 1) + L(`M${200 - g.nw + 3} 63 Q200 ${ctl - 12} ${200 + g.nw - 3} 63`, p, .8);
      if (type === 'sweat') out += P(`M193 ${apex + 3} L200 ${apex + 17} L207 ${apex + 3}Z`, p.rib, p, 1);
    }
    if (type === 'hoodie') {
      out += `<path d="M${200 - 38} 86 Q${200 - 44} 30 200 26 Q${200 + 44} 30 ${200 + 38} 86 Q200 112 ${200 - 38} 86Z" fill="${p.dd}" stroke="${p.d}" stroke-width="1.2"/>`;
      out += L(`M${200 - 44} 90 Q200 122 ${200 + 44} 90`, p, 1.2) + `<path d="M${200 - 41} 88 Q200 118 ${200 + 41} 88" fill="none" stroke="${p.rib}" stroke-width="6"/>`;
      out += L('M188 104 Q186 140 184 176', p, 2.6, p.hi) + L('M212 104 Q214 140 216 176', p, 2.6, p.hi) + `<rect x="181.5" y="174" width="5" height="12" rx="1.5" fill="${p.d}"/><rect x="213.5" y="174" width="5" height="12" rx="1.5" fill="${p.d}"/>` + C(188, 102, 3, p.dd, p.d) + C(212, 102, 3, p.dd, p.d);
      const pk = `M${200 - 64} 262 L${200 + 64} 262 Q${200 + 70} 300 ${200 + 80} 352 L${200 - 80} 352 Q${200 - 70} 300 ${200 - 64} 262Z`;
      out += P(pk, p.c, p, 1.1) + L(`M${200 - 64} 262 Q${200 - 86} 290 ${200 - 80} 352`, p, 1) + L(`M${200 + 64} 262 Q${200 + 86} 290 ${200 + 80} 352`, p, 1) + ST(`M${200 - 60} 268 L${200 + 60} 268`, p);
    }
    if (type === 'shirt' || type === 'overshirt') {
      out += `<path d="M${200 - 30} 64 Q200 52 ${200 + 30} 64 Q200 100 ${200 - 30} 64Z" fill="${p.dd}"/>`;
      out += P(`M${200 - 32} 63 Q200 50 ${200 + 32} 63 L${200 + 31} 72 Q200 60 ${200 - 31} 72Z`, p.c, p, 1);
      const cl = `M202 100 L${200 + 31} 62 Q${200 + 44} 64 ${200 + 50} 74 L${200 + 24} 116Z`;
      out += both(P(cl, sh(p.c, p.light ? .3 : .08), p, 1.1) + ST(`M${200 + 31} 67 Q${200 + 42} 68 ${200 + 45} 75 L${200 + 23} 109`, p));
      out += P(`M193 100 L207 100 L207 ${g.hem + hemDip * .9} L193 ${g.hem + hemDip * .9}Z`, p.c, p, 1);
      [124, 164, 204, 244, 284, 324, 364].forEach(y => { out += btn(200, y, 3.3, p, type === 'overshirt' ? sh(p.c, -.45) : (p.light ? '#f7f6f2' : p.hi)); });
      if (type === 'shirt') { const pk = `M${200 + 32} 142 h40 v42 l-20 6 l-20 -6Z`; out += P(pk, p.c, p, 1) + ST(`M${200 + 32} 148 h40`, p); }
      else out += both(P(`M${200 + 28} 140 h46 v54 h-46Z`, p.c, p, 1) + P(`M${200 + 26} 136 h50 v20 l-25 6 l-25 -6Z`, sh(p.c, p.light ? -.04 : .06), p, 1) + btn(200 + 51, 152, 3, p, sh(p.c, -.45)));
    }
    if (type === 'polo') {
      out += `<path d="M${200 - 31} 64 Q200 52 ${200 + 31} 64 Q200 ${ctl} ${200 - 31} 64Z" fill="${p.dd}"/>`;
      out += P(`M194 94 L206 94 L206 162 L194 162Z`, p.c, p, 1) + btn(200, 112, 3, p) + btn(200, 138, 3, p);
      const cl = `M201 96 L${200 + 30} 62 Q${200 + 46} 66 ${200 + 56} 80 L${200 + 30} 110Z`;
      out += both(P(cl, p.rib, p, 1.1) + L(`M${200 + 32} 70 Q${200 + 44} 72 ${200 + 50} 82`, p, .7));
    }
    if (type === 'bomber') {
      out += `<path d="M${200 - 36} 64 Q200 48 ${200 + 36} 64 Q200 ${ctl} ${200 - 36} 64Z" fill="${p.dd}"/>`;
      out += `<path d="M${200 - 38} 64 Q200 ${ctl + 4} ${200 + 38} 64" fill="none" stroke="${p.rib}" stroke-width="14"/>` + L(`M${200 - 44} 66 Q200 ${ctl + 18} ${200 + 44} 66`, p, 1) + L(`M${200 - 33} 62 Q200 ${ctl - 10} ${200 + 33} 62`, p, .8);
      for (let i = 0; i < 9; i++) { const t = (i + .5) / 9, x = (1 - t) * (1 - t) * (162) + 2 * (1 - t) * t * 200 + t * t * 238, y = (1 - t) * (1 - t) * 64 + 2 * (1 - t) * t * (ctl + 4) + t * t * 64; out += L(`M${pt(x, y - 6)} L${pt(x, y + 6)}`, p, .5, sh(p.rib, -.15)); }
      out += L(`M200 ${apex + 2} L200 ${g.hem}`, p, 3.6, '#9b9b98') + `<path d="M200 ${apex + 2} L200 ${g.hem}" stroke="#d6d5d1" stroke-width="1.4" stroke-dasharray="1.4 1.4"/>` + `<rect x="196" y="${apex + 4}" width="8" height="16" rx="2" fill="#c9c8c4" stroke="#8d8c88"/>`;
      out += both(L(`M${200 + 34} 248 L${200 + 62} 316`, p, 2.4, p.dd) + L(`M${200 + 34} 248 L${200 + 62} 316`, p, 1, p.d));
      out += mir(P(`M${200 + g.sw + 10} 120 l26 6 l-4 30 l-26 -6Z`, p.c, p, 1) + L(`M${200 + g.sw + 12} 124 l24 6`, p, 2, '#a7a6a2'));
    }
    if (type === 'denim') {
      const ts = '#c98f43';
      out += `<path d="M${200 - 30} 64 Q200 52 ${200 + 30} 64 Q200 ${ctl} ${200 - 30} 64Z" fill="${p.dd}"/>`;
      out += L(`M${200 - g.sw + 6} 112 L${200 - 40} 120 L200 112 L${200 + 40} 120 L${200 + g.sw - 6} 112`, p, 1) + ST(`M${200 - g.sw + 6} 116 L${200 - 40} 124 L200 116 L${200 + 40} 124 L${200 + g.sw - 6} 116`, p, ts);
      out += both(P(`M${200 + 26} 132 h48 v52 h-48Z`, p.c, p, 1) + P(`M${200 + 24} 128 h52 v20 l-26 10 l-26 -10Z`, p.c, p, 1) + ST(`M${200 + 27} 132 h46 M${200 + 27} 136 l23 9 l23 -9`, p, ts) + C(200 + 50, 146, 3.4, '#b98d4f', '#7c5a2c') + ST(`M${200 + 50} 186 L${200 + 54} ${g.hem - 34}`, p, ts));
      out += P(`M${200 - g.bw - .5} ${g.hem - 30} L${200 + g.bw + .5} ${g.hem - 30} L${200 + g.bw} ${g.hem} Q200 ${g.hem + 5} ${200 - g.bw} ${g.hem}Z`, p.c, p, 1.1) + ST(`M${200 - g.bw + 3} ${g.hem - 25} L${200 + g.bw - 3} ${g.hem - 25} M${200 - g.bw + 3} ${g.hem - 6} L${200 + g.bw - 3} ${g.hem - 6}`, p, ts);
      out += P(`M194 ${apex} L206 ${apex} L206 ${g.hem + 4} L194 ${g.hem + 4}Z`, p.c, p, 1) + ST(`M197 ${apex + 4} L197 ${g.hem}`, p, ts);
      [apex + 22, 170, 222, 274, g.hem - 15].forEach(y => { out += C(200, y, 4.2, '#b98d4f', '#7c5a2c') + C(200, y, 1.6, '#e2c18a'); });
      out += both(P(`M202 ${apex + 2} L${200 + 33} 62 Q${200 + 52} 66 ${200 + 60} 80 L${200 + 30} 128Z`, p.c, p, 1.1) + ST(`M${200 + 33} 67 Q${200 + 48} 70 ${200 + 54} 80 L${200 + 29} 120`, p, ts));
    }
    return { body: out, sil };
  }

  function topBack(type, fit, p) {
    const g = G[type === 'denim' ? 'short' : (type === 'bomber' ? 'relax' : fit)] || G.reg;
    const longS = ['longsleeve', 'hoodie', 'sweat', 'shirt', 'overshirt', 'bomber', 'denim'].includes(type);
    const sil = []; let out = '';
    const hemDip = type === 'shirt' || type === 'overshirt' ? 16 : 5, ctl = 78;
    const sl = sleeve(g, longS ? 'long' : 'short', p, { ribEnd: type === 'polo', cuffFill: ['shirt', 'overshirt', 'denim'].includes(type) ? p.c : p.rib, ribLines: ['hoodie', 'sweat', 'bomber', 'longsleeve'].includes(type), cuff: 28 });
    out += both(sl.s); sil.push({ d: sl.sil }, { d: sl.sil, m: 1 });
    const bd = bodyD(g, ctl, hemDip); out += P(bd, p.c, p); sil.push({ d: bd });
    out += L(`M${200 - 40} 150 Q${200 - 30} 260 ${200 - 46} ${g.hem - 40}`, p, .8, sh(p.c, p.light ? -.08 : -.18)) + L(`M${200 + 52} 190 Q${200 + 40} 280 ${200 + 56} ${g.hem - 30}`, p, .8, sh(p.c, p.light ? -.08 : -.18));
    if (['hoodie', 'sweat', 'bomber'].includes(type)) { const h = type === 'bomber' ? 28 : 24; out += P(`M${200 - g.bw - .5} ${g.hem - h} L${200 + g.bw + .5} ${g.hem - h} L${200 + g.bw} ${g.hem} Q200 ${g.hem + 5} ${200 - g.bw} ${g.hem}Z`, p.rib, p, 1.1); }
    else if (type !== 'denim') out += ST(`M${200 - g.bw + 2} ${g.hem - 12} Q200 ${g.hem - 12 + hemDip} ${200 + g.bw - 2} ${g.hem - 12}`, p);
    if (type === 'hoodie') {
      const hd = `M${200 - 62} 78 Q${200 - 72} 16 200 10 Q${200 + 72} 16 ${200 + 62} 78 Q${200 + 44} 182 200 192 Q${200 - 44} 182 ${200 - 62} 78Z`;
      out += P(hd, p.c, p) + L('M200 12 L200 190', p, 1) + ST('M194 14 L194 186 M206 14 L206 186', p) + L(`M${200 - 50} 120 Q200 150 ${200 + 50} 120`, p, .8, sh(p.c, p.light ? -.08 : -.2));
    } else if (type === 'shirt' || type === 'overshirt') {
      out += P(`M${200 - 31} 64 Q200 56 ${200 + 31} 64 L${200 + 33} 78 Q200 70 ${200 - 33} 78Z`, sh(p.c, p.light ? .3 : .08), p, 1);
      out += L(`M${200 - g.sw + 4} 106 Q200 120 ${200 + g.sw - 4} 106`, p, 1) + ST(`M${200 - g.sw + 6} 111 Q200 125 ${200 + g.sw - 6} 111`, p);
      out += L('M194 116 L196 150 M206 116 L204 150', p, .9);
    } else if (type === 'polo') {
      out += P(`M${200 - 31} 64 Q200 58 ${200 + 31} 64 L${200 + 34} 82 Q200 76 ${200 - 34} 82Z`, p.rib, p, 1);
    } else if (type === 'bomber') {
      out += `<path d="M${200 - 38} 64 Q200 ${ctl + 2} ${200 + 38} 64" fill="none" stroke="${p.rib}" stroke-width="14"/>` + L(`M${200 - 44} 66 Q200 ${ctl + 14} ${200 + 44} 66`, p, 1);
    } else if (type === 'denim') {
      const ts = '#c98f43';
      out += P(`M${200 - 30} 64 Q200 56 ${200 + 30} 64 L${200 + 32} 80 Q200 72 ${200 - 32} 80Z`, p.c, p, 1);
      out += L(`M${200 - g.sw + 6} 120 L200 150 L${200 + g.sw - 6} 120`, p, 1) + ST(`M${200 - g.sw + 6} 125 L200 155 L${200 + g.sw - 6} 125`, p, ts);
      out += both(ST(`M${200 + 36} 160 L${200 + 40} ${g.hem - 34} M${200 + 40} 160 L${200 + 44} ${g.hem - 34}`, p, ts));
      out += P(`M${200 - g.bw - .5} ${g.hem - 30} L${200 + g.bw + .5} ${g.hem - 30} L${200 + g.bw} ${g.hem} Q200 ${g.hem + 5} ${200 - g.bw} ${g.hem}Z`, p.c, p, 1.1) + both(L(`M${200 + 60} ${g.hem - 30} L${200 + 60} ${g.hem}`, p, 1)) + C(200 + 70, g.hem - 15, 3.4, '#b98d4f', '#7c5a2c') + C(130, g.hem - 15, 3.4, '#b98d4f', '#7c5a2c');
    } else {
      out += `<path d="M${200 - g.nw} 64 Q200 ${ctl} ${200 + g.nw} 64" fill="none" stroke="${p.rib}" stroke-width="${type === 'sweat' ? 11 : 8}"/>` + L(`M${200 - g.nw - 4} 64 Q200 ${ctl + 12} ${200 + g.nw + 4} 64`, p, 1);
      out += ST(`M${200 - g.nw - 6} 74 Q200 ${ctl + 22} ${200 + g.nw + 6} 74`, p);
    }
    return { body: out, sil };
  }

  function topSide(type, fit, p) {
    const g = G[type === 'denim' ? 'short' : (type === 'bomber' ? 'relax' : fit)] || G.reg, d = g.dep;
    const longS = ['longsleeve', 'hoodie', 'sweat', 'shirt', 'overshirt', 'bomber', 'denim'].includes(type);
    const sil = []; let out = '';
    const dip = type === 'shirt' || type === 'overshirt' ? -16 : 4;
    if (type === 'hoodie') { const hd = `M${200 + 6} 58 Q${200 + 76} 36 ${200 + 68} 128 Q${200 + 46} 104 ${200 + 20} 88Z`; out += P(hd, p.c, p); sil.push({ d: hd }); }
    const bd = `M${200 - 24} 60 Q200 56 ${200 + 26} 60 Q${200 + d} 70 ${200 + d + 4} 112 L${200 + d + 6} ${g.hem} Q200 ${g.hem + dip} ${200 - d - 8} ${g.hem} L${200 - d - 6} 120 Q${200 - d + 2} 76 ${200 - 24} 62Z`;
    out += P(bd, p.c, p); sil.push({ d: bd });
    out += `<ellipse cx="201" cy="60" rx="25" ry="5.5" fill="${p.dd}"/>`;
    if (['tee', 'longsleeve', 'sweat', 'polo'].includes(type)) out += `<ellipse cx="201" cy="60" rx="25" ry="5.5" fill="none" stroke="${p.rib}" stroke-width="4"/>`;
    if (['shirt', 'overshirt', 'denim', 'polo'].includes(type)) out += P(`M${200 - 26} 56 L${200 + 28} 54 L${200 + 30} 70 Q200 66 ${200 - 28} 74Z`, type === 'polo' ? p.rib : sh(p.c, p.light ? .2 : .06), p, 1);
    if (type === 'bomber') out += P(`M${200 - 28} 54 Q200 48 ${200 + 28} 54 L${200 + 30} 70 Q200 64 ${200 - 30} 72Z`, p.rib, p, 1);
    if (['hoodie', 'sweat', 'bomber'].includes(type)) { const h = type === 'bomber' ? 28 : 24; out += P(`M${200 - d - 7.6} ${g.hem - h} L${200 + d + 5.8} ${g.hem - h} L${200 + d + 6} ${g.hem} Q200 ${g.hem + dip} ${200 - d - 8} ${g.hem}Z`, p.rib, p, 1); }
    else out += ST(`M${200 - d - 6} ${g.hem - 12} Q200 ${g.hem - 12 + dip} ${200 + d + 4} ${g.hem - 12}`, p, type === 'denim' ? '#c98f43' : null);
    if (type === 'hoodie') out += P(`M${200 - d - 6} 262 L${200 - d + 30} 262 Q${200 - d + 34} 310 ${200 - d + 28} 352 L${200 - d - 7} 352Z`, p.c, p, 1);
    if (type === 'denim') out += C(200 - d - 2, 270, 3.6, '#b98d4f', '#7c5a2c') + C(200 - d - 2, 150, 3.6, '#b98d4f', '#7c5a2c');
    if (type === 'shirt' || type === 'overshirt') [124, 184, 244, 304].forEach(y => { out += C(200 - d - 4 + (y - 120) * -.01, y, 3, p.light ? '#f7f6f2' : p.hi, p.d); });
    out += L(`M${202} ${g.ay + 4} L${202} ${g.hem + dip / 2}`, p, 1) + ST(`M${206} ${g.ay + 10} L${206} ${g.hem - 6}`, p);
    let sl;
    if (longS) {
      sl = `M182 66 Q201 58 222 68 Q240 120 236 262 L232 ${386} L190 ${388} L188 262 Q168 120 182 66Z`;
      out += P(sl, p.c, p);
      const cf = ['shirt', 'overshirt', 'denim'].includes(type) ? p.c : p.rib;
      out += P(`M189.4 360 L232.6 359 L232 386 L190 388Z`, cf, p, 1);
      out += L('M196 150 Q190 220 198 300', p, .8, sh(p.c, p.light ? -.08 : -.2));
      if (type === 'bomber') out += P('M206 120 l22 2 l-1 30 l-22 -2Z', p.c, p, 1) + L('M207 124 l20 2', p, 2, '#a7a6a2');
    } else {
      const e = g.sw > 100 ? 26 : 0;
      sl = `M182 66 Q201 58 222 68 Q240 110 236 ${176 + e} Q209 ${188 + e} 184 ${180 + e} Q168 110 182 66Z`;
      out += P(sl, p.c, p);
      out += type === 'polo' ? P(`M184.6 ${166 + e} Q209 ${174 + e} 236.4 ${163 + e} L236 ${176 + e} Q209 ${188 + e} 184 ${180 + e}Z`, p.rib, p, 1) : ST(`M186 ${168 + e} Q209 ${176 + e} 235 ${165 + e}`, p);
    }
    sil.push({ d: sl });
    return { body: out, sil };
  }

  /* ---------- низ: брюки, джинсы, карго, шорты ---------- */
  const B = {
    chinos: { wb: 84, hip: 94, cr: 206, hem: 456, ho: 82, hi: 24 },
    jeans: { wb: 84, hip: 95, cr: 208, hem: 456, ho: 90, hi: 18 },
    cargo: { wb: 86, hip: 98, cr: 210, hem: 456, ho: 100, hi: 8 },
    shorts: { wb: 86, hip: 98, cr: 206, hem: 268, ho: 106, hi: 4 }
  };
  const TS = '#c98f43';
  function botFront(type, p) {
    const b = B[type], sil = []; let out = '';
    const st = type === 'jeans' ? TS : null;
    const d = `M${200 - b.wb} 40 L${200 + b.wb} 40 L${200 + b.wb + 3} 64 Q${200 + b.hip + 4} 110 ${200 + b.hip} 150 L${200 + b.ho} ${b.hem} L${200 + b.hi} ${b.hem} L200 ${b.cr} L${200 - b.hi} ${b.hem} L${200 - b.ho} ${b.hem} L${200 - b.hip} 150 Q${200 - b.hip - 4} 110 ${200 - b.wb - 3} 64Z`;
    out += P(d, p.c, p); sil.push({ d });
    out += P(`M${200 - b.wb} 40 L${200 + b.wb} 40 L${200 + b.wb + 3} 64 L${200 - b.wb - 3} 64Z`, type === 'shorts' ? p.rib : p.c, p, 1.1);
    out += `<path d="M${200 - b.wb + 1} 40 Q200 29 ${200 + b.wb - 1} 40 Q200 49 ${200 - b.wb + 1} 40Z" fill="${p.dd}"/><rect x="191" y="33" width="18" height="6" rx="1" fill="${p.light ? '#1b1b1b' : '#f1efe9'}"/>`;
    if (type === 'shorts') {
      for (let x = 200 - b.wb + 8; x < 200 + b.wb; x += 9) out += L(`M${x} 43 L${x + 1} 62`, p, .6, sh(p.rib, -.14));
      out += L('M194 64 Q190 90 186 108', p, 2.4, p.hi) + L('M206 64 Q210 90 214 108', p, 2.4, p.hi) + C(194, 62, 2.4, p.dd) + C(206, 62, 2.4, p.dd);
      out += both(L(`M${200 + b.wb - 14} 64 Q${200 + b.wb - 6} 104 ${200 + b.hip - 2} 122`, p, 1.1));
      out += both(ST(`M${200 + b.hi + 3} ${b.hem - 12} L${200 + b.ho - 3} ${b.hem - 12}`, p));
    } else {
      [[44, 36], [78, 36]].forEach(([dx]) => { out += both(P(`M${200 + dx - 3} 37 h7 v30 h-7Z`, p.c, p, .9)); });
      out += L(`M200 64 L200 ${b.cr - 6}`, p, 1) + ST(`M209 64 L209 146 Q209 160 199 162`, p, st);
      out += type === 'jeans' ? C(200, 52, 5.6, '#b98d4f', '#7c5a2c') + C(200, 52, 2, '#e2c18a') : btn(200, 52, 4.4, p, sh(p.c, p.light ? -.3 : .2));
      if (type === 'jeans') {
        out += both(L(`M${200 + b.wb - 16} 64 Q${200 + b.wb - 12} 104 ${200 + b.hip - 1} 114`, p, 1.1) + ST(`M${200 + b.wb - 22} 64 Q${200 + b.wb - 18} 108 ${200 + b.hip - 1} 120`, p, TS) + C(200 + b.hip - 2, 113, 2.2, '#b98d4f'));
        out += mir(P(`M${200 + b.wb - 44} 66 h24 v20 h-24Z`, p.c, p, .9) + ST(`M${200 + b.wb - 44} 70 h24`, p, TS));
        out += both(`<ellipse cx="${200 + 48}" cy="200" rx="22" ry="46" fill="${sh(p.c, .22)}" opacity=".2"/>` + L(`M${200 + 12} 196 Q${200 + 30} 190 ${200 + 44} 198 M${200 + 14} 206 Q${200 + 28} 202 ${200 + 40} 208`, p, .8, sh(p.c, .3)));
        out += both(ST(`M${200 + b.hi + 3} ${b.hem - 10} L${200 + b.ho - 3} ${b.hem - 10}`, p, TS));
      } else {
        out += both(L(`M${200 + b.wb - 12} 64 L${200 + b.hip - 4} 126`, p, 1.1));
        if (type === 'chinos') out += both(L(`M${200 + 52} 160 L${200 + (b.ho + b.hi) / 2} ${b.hem - 4}`, p, .7, sh(p.c, p.light ? -.1 : .14)));
        if (type === 'cargo') {
          const x1 = 200 + b.ho - 58, x2 = 200 + b.hip - 1;
          out += both(P(`M${x1} 250 L${x2} 246 L${x2 + 2} 332 L${x1 + 2} 336Z`, p.c, p, 1) + P(`M${x1 - 2} 244 L${x2 + 1} 240 L${x2 + 1} 262 L${x1 - 1} 266Z`, sh(p.c, p.light ? -.05 : .06), p, 1) + btn((x1 + x2) / 2, 256, 3, p, sh(p.c, -.4)) + L(`M${(x1 + x2) / 2} 268 L${(x1 + x2) / 2 + 1} 334`, p, .7));
          out += both(L(`M${200 + b.hi + 2} ${b.hem - 18} L${200 + b.ho - 2} ${b.hem - 18}`, p, 1) + L(`M${200 + (b.ho + b.hi) / 2} ${b.hem - 18} l-3 10 M${200 + (b.ho + b.hi) / 2} ${b.hem - 18} l3 10`, p, 1.4, p.hi));
        } else out += both(ST(`M${200 + b.hi + 3} ${b.hem - 10} L${200 + b.ho - 3} ${b.hem - 10}`, p));
      }
    }
    return { body: out, sil };
  }
  function botBack(type, p) {
    const b = B[type], sil = []; let out = '';
    const st = type === 'jeans' ? TS : null;
    const d = `M${200 - b.wb} 40 L${200 + b.wb} 40 L${200 + b.wb + 3} 64 Q${200 + b.hip + 4} 110 ${200 + b.hip} 150 L${200 + b.ho} ${b.hem} L${200 + b.hi} ${b.hem} L200 ${b.cr} L${200 - b.hi} ${b.hem} L${200 - b.ho} ${b.hem} L${200 - b.hip} 150 Q${200 - b.hip - 4} 110 ${200 - b.wb - 3} 64Z`;
    out += P(d, p.c, p); sil.push({ d });
    out += P(`M${200 - b.wb} 40 L${200 + b.wb} 40 L${200 + b.wb + 3} 64 L${200 - b.wb - 3} 64Z`, type === 'shorts' ? p.rib : p.c, p, 1.1);
    out += L(`M200 64 L200 ${b.cr - 4}`, p, 1) + ST(`M204 66 L204 ${b.cr - 10}`, p, st);
    if (type === 'shorts') {
      for (let x = 200 - b.wb + 8; x < 200 + b.wb; x += 9) out += L(`M${x} 43 L${x + 1} 62`, p, .6, sh(p.rib, -.14));
      out += P(`M${200 + 24} 96 h50 v52 h-50Z`, p.c, p, 1) + ST(`M${200 + 24} 102 h50`, p) + both(ST(`M${200 + b.hi + 3} ${b.hem - 12} L${200 + b.ho - 3} ${b.hem - 12}`, p));
    } else {
      [[44], [78], [0]].forEach(([dx]) => { const s = P(`M${200 + dx - 3} 37 h7 v30 h-7Z`, p.c, p, .9); out += dx ? both(s) : s; });
      if (type === 'jeans') {
        out += L(`M${200 - b.wb - 3} 64 L200 100 L${200 + b.wb + 3} 64`, p, 1) + ST(`M${200 - b.wb - 2} 70 L200 106 L${200 + b.wb + 2} 70`, p, TS);
        out += both(P(`M${200 + 18} 112 L${200 + 76} 104 L${200 + 80} 172 L${200 + 50} 188 L${200 + 23} 178Z`, p.c, p, 1) + ST(`M${200 + 23} 118 L${200 + 72} 111 L${200 + 75} 168 L${200 + 50} 182 L${200 + 27} 173Z`, p, TS) + ST(`M${200 + 36} 136 Q${200 + 50} 126 ${200 + 64} 134`, p, TS));
        out += `<rect x="${200 + 38}" y="42" width="34" height="17" rx="2" fill="#a8794a" stroke="#6f4d2c"/><text x="${200 + 55}" y="54" font-size="8" font-weight="800" text-anchor="middle" fill="#f2e3cc" font-family="Onest,Arial,sans-serif">KRU</text>`;
        out += both(ST(`M${200 + b.hi + 3} ${b.hem - 10} L${200 + b.ho - 3} ${b.hem - 10}`, p, TS));
      } else {
        out += L(`M${200 - b.wb - 2} 64 L200 84 L${200 + b.wb + 2} 64`, p, .9);
        if (type === 'cargo') out += both(P(`M${200 + 22} 102 h54 v58 h-54Z`, p.c, p, 1) + P(`M${200 + 20} 98 h58 v20 h-58Z`, sh(p.c, p.light ? -.05 : .06), p, 1) + btn(200 + 49, 108, 3, p, sh(p.c, -.4)));
        else out += both(P(`M${200 + 26} 108 h46 v6 h-46Z`, p.dd, p, 1) + btn(200 + 49, 124, 3.2, p, sh(p.c, p.light ? -.3 : .2)));
        if (type === 'chinos') out += both(L(`M${200 + 50} 190 L${200 + (b.ho + b.hi) / 2} ${b.hem - 4}`, p, .7, sh(p.c, p.light ? -.1 : .14)));
        out += both(ST(`M${200 + b.hi + 3} ${b.hem - 10} L${200 + b.ho - 3} ${b.hem - 10}`, p));
      }
    }
    return { body: out, sil };
  }
  function botSide(type, p) {
    const b = B[type], sil = []; let out = '';
    const half = (b.ho - b.hi) / 2 + 2, st = type === 'jeans' ? TS : null;
    const d = `M${200 - 42} 40 L${200 + 42} 40 L${200 + 46} 64 Q${200 + 62} 130 ${200 + 52} 210 L${200 + half + 4} ${b.hem} L${200 - half} ${b.hem} Q${200 - 50} ${b.hem - 120} ${200 - 50} 210 Q${200 - 54} 110 ${200 - 46} 64Z`;
    out += P(d, p.c, p); sil.push({ d });
    out += P(`M${200 - 42} 40 L${200 + 42} 40 L${200 + 46} 64 L${200 - 46} 64Z`, type === 'shorts' ? p.rib : p.c, p, 1.1);
    out += `<ellipse cx="200" cy="40" rx="41" ry="5" fill="${p.dd}"/>`;
    out += L(`M204 64 Q206 ${b.hem / 2 + 40} 203 ${b.hem}`, p, 1) + ST(`M208 66 Q210 ${b.hem / 2 + 40} 207 ${b.hem - 2}`, p, st);
    out += L(`M${200 - 30} 64 Q${200 - 12} 100 204 118`, p, 1.1);
    if (type !== 'shorts') out += P('M197 37 h8 v30 h-8Z', p.c, p, .9);
    if (type === 'cargo') out += P(`M${200 - 26} 250 L${200 + 30} 248 L${200 + 31} 334 L${200 - 24} 336Z`, p.c, p, 1) + P(`M${200 - 28} 244 L${200 + 32} 242 L${200 + 32} 264 L${200 - 28} 266Z`, sh(p.c, p.light ? -.05 : .06), p, 1) + btn(202, 254, 3, p, sh(p.c, -.4));
    if (type === 'jeans') out += C(200 - 30, 66, 2, '#b98d4f');
    out += ST(`M${200 - half + 2} ${b.hem - 10} L${200 + half + 2} ${b.hem - 10}`, p, st);
    if (type === 'chinos') out += L(`M${200 - 26} 160 L${200 - half + 6} ${b.hem - 4}`, p, .7, sh(p.c, p.light ? -.1 : .14));
    return { body: out, sil };
  }

  /* ---------- аксессуары ---------- */
  function capView(view, p) {
    const sil = []; let out = '';
    if (view === 'side') {
      const cr = 'M116 300 Q114 142 218 132 Q308 140 314 300Z';
      out += P('M124 292 Q64 294 34 318 Q44 334 128 314Z', sh(p.c, p.light ? -.08 : -.12), p) + P(cr, p.c, p); sil.push({ d: cr });
      out += L('M218 134 Q190 200 196 300', p, 1) + L('M218 134 Q260 200 262 300', p, 1) + ST('M42 318 Q80 300 124 298', p) + C(240, 190, 4, p.dd, p.d) + ST('M118 288 Q214 280 312 288', p);
      return { body: out, sil };
    }
    const cr = 'M88 300 Q86 128 200 122 Q314 128 312 300Z';
    if (view === 'front') {
      out += P(cr, p.c, p); sil.push({ d: cr });
      out += L('M200 124 Q148 170 134 298', p, 1) + L('M200 124 Q252 170 266 298', p, 1) + L('M200 124 L200 298', p, .9) + C(200, 124, 8, p.c, p.d, 1.2) + C(150, 180, 4, p.dd, p.d) + C(250, 180, 4, p.dd, p.d);
      out += `<text x="200" y="250" font-size="44" font-weight="800" letter-spacing="-1" text-anchor="middle" fill="${p.ink}" font-family="Onest,Arial,sans-serif">KRU</text>`;
      const br = 'M76 296 Q200 272 324 296 Q334 338 200 352 Q66 338 76 296Z';
      out += P(br, sh(p.c, p.light ? -.05 : .05), p) + ST('M92 304 Q200 284 308 304', p) + ST('M96 316 Q200 298 304 316', p);
      sil.push({ d: br });
    } else {
      out += P(cr, p.c, p); sil.push({ d: cr });
      out += L('M200 124 Q148 170 134 298', p, 1) + L('M200 124 Q252 170 266 298', p, 1) + C(200, 124, 8, p.c, p.d, 1.2) + C(150, 180, 4, p.dd, p.d) + C(250, 180, 4, p.dd, p.d);
      out += P('M166 300 Q166 244 200 242 Q234 244 234 300Z', p.dd, p) + P('M140 268 L260 268 L260 284 L140 284Z', p.rib, p, 1) + `<rect x="226" y="264" width="12" height="24" rx="2" fill="#bdbcb8" stroke="#86857f"/>`;
      out += `<text x="200" y="228" font-size="11" font-weight="700" letter-spacing="1" text-anchor="middle" fill="${p.ink}" font-family="Onest,Arial,sans-serif">EST.2024</text>`;
    }
    return { body: out, sil };
  }
  function toteView(view, p) {
    const sil = []; let out = '';
    const handle = (x1, x2, top) => `<path d="M${x1} 172 Q${x1} ${top} ${(x1 + x2) / 2} ${top} Q${x2} ${top} ${x2} 172" fill="none" stroke="${p.d}" stroke-width="18" stroke-linecap="round"/><path d="M${x1} 172 Q${x1} ${top} ${(x1 + x2) / 2} ${top} Q${x2} ${top} ${x2} 172" fill="none" stroke="${p.c}" stroke-width="15" stroke-linecap="round"/>`;
    if (view === 'side') {
      out += P('M190 172 L210 172 L208 70 L192 70Z', p.c, p, 1);
      const g = 'M174 168 L226 168 L232 426 L168 426Z'; out += P(g, sh(p.c, p.light ? -.06 : .04), p); sil.push({ d: g });
      out += L('M200 172 L200 424', p, .8) + ST('M178 182 L222 182', p);
      return { body: out, sil };
    }
    out += handle(140, 260, view === 'front' ? 56 : 58);
    const bd = 'M96 168 L304 168 L314 424 Q200 432 86 424Z'; out += P(bd, p.c, p); sil.push({ d: bd });
    out += ST('M98 184 L302 184', p) + both(P('M134 168 h12 v28 h-12Z', p.c, p, 1) + L('M136 172 l8 20 M144 172 l-8 20', p, .8, p.st));
    if (view === 'front') out += `<text x="200" y="318" font-size="68" font-weight="800" letter-spacing="-2" text-anchor="middle" fill="${p.ink}" font-family="Onest,Arial,sans-serif">KRU</text><text x="200" y="346" font-size="12" font-weight="600" letter-spacing="1.5" text-anchor="middle" fill="${p.ink}" font-family="Onest,Arial,sans-serif">EST.2024</text>`;
    else out += `<rect x="264" y="390" width="26" height="14" rx="1.5" fill="${p.light ? '#1b1b1b' : '#f1efe9'}"/>` + L('M120 230 Q130 320 116 410', p, .8, sh(p.c, -.12));
    return { body: out, sil };
  }

  /* ---------- детали крупным планом ---------- */
  const FABRIC = { tee: 'jersey', longsleeve: 'jersey', polo: 'pique', hoodie: 'fleece', sweat: 'fleece', shirt: 'oxford', overshirt: 'twill', bomber: 'nylon', denim: 'denim', jeans: 'denim', chinos: 'twill', cargo: 'twill', shorts: 'fleece', cap: 'twill', tote: 'canvas' };
  function texture(kind, p, id) {
    const a = sh(p.c, p.light ? -.1 : .1), b = sh(p.c, p.light ? -.18 : -.22);
    const pat = {
      jersey: `<pattern id="${id}" width="8" height="10" patternUnits="userSpaceOnUse"><path d="M0 0 L4 8 L8 0" fill="none" stroke="${a}" stroke-width="1.1"/></pattern>`,
      pique: `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="none" stroke="${a}" stroke-width="1"/></pattern>`,
      fleece: `<pattern id="${id}" width="7" height="9" patternUnits="userSpaceOnUse"><path d="M0 0 L3.5 7 L7 0" fill="none" stroke="${a}" stroke-width="1.6"/></pattern>`,
      oxford: `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1.5 H6 M0 4.5 H6" stroke="${a}" stroke-width="1"/><path d="M1.5 0 V6" stroke="${b}" stroke-width=".7" opacity=".6"/></pattern>`,
      twill: `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 3 H6" stroke="${a}" stroke-width="1.6"/></pattern>`,
      denim: `<pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)"><path d="M0 2.5 H5" stroke="${sh(p.c, .28)}" stroke-width="1.4"/></pattern>`,
      nylon: `<pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 5 H10" stroke="${a}" stroke-width=".6" opacity=".7"/></pattern>`,
      canvas: `<pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1 H5 M0 3.5 H5" stroke="${a}" stroke-width="1"/><path d="M1 0 V5 M3.5 0 V5" stroke="${b}" stroke-width=".8" opacity=".55"/></pattern>`
    };
    return pat[kind];
  }
  function detailView(type, p, u) {
    const kind = FABRIC[type], tid = `t${u}`, cid = `c${u}`, vg = `v${u}`;
    let defs = texture(kind, p, tid) + `<clipPath id="${cid}"><rect x="24" y="24" width="352" height="432" rx="28"/></clipPath><radialGradient id="${vg}" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>`;
    let s = `<rect x="0" y="0" width="400" height="480" fill="${p.c}"/><rect x="0" y="0" width="400" height="480" fill="url(#${tid})"/>`;
    const seam = (y1, y2, col) => L(`M0 ${y1} Q200 ${y2} 400 ${y1 + 10}`, p, 1.6, sh(p.c, p.light ? -.25 : -.45)) + ST(`M0 ${y1 + 12} Q200 ${y2 + 12} 400 ${y1 + 22}`, p, col) + ST(`M0 ${y1 + 22} Q200 ${y2 + 22} 400 ${y1 + 32}`, p, col);
    const label = (x, y, w, h, txt, sz) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${p.light ? '#141414' : '#f2f0ea'}"/><text x="${x + w / 2}" y="${y + h / 2 + sz * .36}" font-size="${sz}" font-weight="800" text-anchor="middle" fill="${p.light ? '#f2f0ea' : '#141414'}" font-family="Onest,Arial,sans-serif">${txt}</text>` + ST(`M${x + 5} ${y + 4} h${w - 10} M${x + 5} ${y + h - 4} h${w - 10}`, p, p.light ? '#555' : '#bbb');
    if (['tee', 'longsleeve', 'sweat', 'hoodie', 'polo'].includes(type)) {
      s += `<path d="M0 60 Q200 150 400 60 L400 120 Q200 210 0 120Z" fill="${p.rib}"/>`;
      for (let x = 6; x < 400; x += 9) { const y = 60 + 90 * (1 - Math.pow((x - 200) / 200, 2)); s += L(`M${x} ${y + 3} L${x} ${y + 57}`, p, 1.6, sh(p.rib, p.light ? -.1 : -.25)); }
      s += ST('M0 132 Q200 222 400 132', p) + label(150, 180, 100, 44, 'KRU', 26) + `<rect x="174" y="232" width="52" height="30" rx="3" fill="${p.light ? '#f6f5f1' : '#ece9e2'}" stroke="${p.d}" stroke-width=".8"/><text x="200" y="253" font-size="15" font-weight="700" text-anchor="middle" fill="#222" font-family="Onest,Arial,sans-serif">M</text>`;
      s += seam(380, 330);
    } else if (['shirt', 'overshirt', 'polo'].includes(type)) {
      s += P('M150 0 L250 0 L250 480 L150 480Z', p.c, p, 1.4) + `<rect x="150" y="0" width="100" height="480" fill="url(#${tid})"/>` + ST('M160 0 V480 M240 0 V480', p);
      const bc = type === 'overshirt' ? sh(p.c, -.45) : (p.light ? '#f9f8f4' : p.hi);
      [140, 330].forEach(y => { s += C(200, y, 30, bc, p.d, 1.4) + C(200, y, 24, 'none', sh(bc, -.15), 1.4) + [[-8, -8], [8, -8], [-8, 8], [8, 8]].map(([dx, dy]) => C(200 + dx, y + dy, 3.6, sh(bc, -.35))).join('') + L(`M192 ${y - 8} L208 ${y + 8} M208 ${y - 8} L192 ${y + 8}`, p, 1.6, p.st); });
      s += `<rect x="60" y="220" width="60" height="8" rx="4" fill="${p.dd}"/>` + seam(420, 400);
    } else if (type === 'bomber') {
      s += `<rect x="180" y="0" width="40" height="480" fill="#9b9b98"/>`;
      for (let y = 0; y < 480; y += 9) s += `<rect x="186" y="${y}" width="13" height="5" rx="1.5" fill="#cfcecb"/><rect x="201" y="${y + 4.5}" width="13" height="5" rx="1.5" fill="#cfcecb"/>`;
      s += `<rect x="176" y="150" width="48" height="74" rx="8" fill="#d6d5d1" stroke="#7f7e7a" stroke-width="1.5"/><rect x="186" y="214" width="28" height="90" rx="10" fill="#c3c2be" stroke="#7f7e7a" stroke-width="1.5"/><rect x="194" y="270" width="12" height="22" rx="6" fill="#7f7e7a"/>`;
      s += `<rect x="0" y="380" width="400" height="100" fill="${p.rib}"/>` + Array.from({ length: 45 }, (_, i) => L(`M${i * 9 + 4} 384 V476`, p, 1.6, sh(p.rib, -.25))).join('') + ST('M0 200 H170 M230 200 H400', p);
    } else if (type === 'denim' || type === 'jeans') {
      s += seam(110, 170, TS) + seam(330, 300, TS);
      s += `<rect x="236" y="186" width="120" height="66" rx="6" fill="#a8794a" stroke="#6f4d2c" stroke-width="1.5"/><text x="296" y="230" font-size="28" font-weight="800" text-anchor="middle" fill="#f2e3cc" font-family="Onest,Arial,sans-serif">KRU</text>` + ST('M244 194 h104 v50 h-104z', p, '#e8cfa5');
      s += C(110, 230, 30, '#b98d4f', '#7c5a2c', 2) + C(110, 230, 18, '#d9b679', '#9a7440', 1.4) + C(110, 230, 6, '#7c5a2c');
    } else if (type === 'cap') {
      s += `<text x="200" y="300" font-size="150" font-weight="800" letter-spacing="-5" text-anchor="middle" fill="${p.ink}" font-family="Onest,Arial,sans-serif">KRU</text>`;
      for (let x = 70; x < 330; x += 3) s += L(`M${x} 200 l2 110`, p, .5, p.light ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.12)');
      s += C(330, 110, 22, p.dd, p.d, 2) + C(330, 110, 14, sh(p.c, -.6)) + seam(380, 360);
    } else if (type === 'tote') {
      s += `<text x="190" y="300" font-size="160" font-weight="800" letter-spacing="-5" text-anchor="middle" fill="${p.ink}" font-family="Onest,Arial,sans-serif" opacity=".92">KRU</text>`;
      s += `<rect x="0" y="0" width="400" height="80" fill="${sh(p.c, p.light ? -.05 : .05)}"/>` + ST('M0 70 H400', p) + P('M150 -10 h100 v120 h-100Z', p.c, p, 1.4) + L('M158 30 l84 70 M242 30 l-84 70', p, 1.4, p.st) + ST('M158 30 h84 v70 h-84z', p);
    } else {
      s += seam(120, 180) + `<path d="M90 260 L310 250" stroke="${p.dd}" stroke-width="12" stroke-linecap="round"/>` + ST('M84 244 L316 234 M84 278 L316 268', p) + btn(200, 330, 26, p, sh(p.c, p.light ? -.35 : .22)) + L('M150 420 H250', p, 3, p.dd);
    }
    return `<defs>${defs}</defs><g clip-path="url(#${cid})">${s}<rect x="0" y="0" width="400" height="480" fill="url(#${vg})"/></g><rect x="24" y="24" width="352" height="432" rx="28" fill="none" stroke="rgba(0,0,0,.06)"/>`;
  }

  /* ---------- сборка ---------- */
  const TOPS = ['tee', 'longsleeve', 'hoodie', 'sweat', 'shirt', 'overshirt', 'polo', 'bomber', 'denim'];
  const BOTS = ['chinos', 'jeans', 'cargo', 'shorts'];
  function garment(type, fit, colorHex, view) {
    const p = pal(colorHex);
    if (TOPS.includes(type)) return (view === 'back' ? topBack : view === 'side' ? topSide : topFront)(type, fit, p);
    if (BOTS.includes(type)) return (view === 'back' ? botBack : view === 'side' ? botSide : botFront)(type, p);
    if (type === 'cap') return capView(view, p);
    return toteView(view, p);
  }
  function shaded(g, u, shadowY = 462) {
    const gid = `g${u}`, kid = `k${u}`, sid = `s${u}`;
    const clip = g.sil.map(s => `<path d="${s.d}"${s.m ? ` transform="${MIR}"` : ''}/>`).join('');
    return `<defs><linearGradient id="${gid}" x1="0" x2="1" y1="0" y2=".25"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient><clipPath id="${kid}">${clip}</clipPath><radialGradient id="${sid}"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>`
      + `<ellipse cx="200" cy="${shadowY}" rx="150" ry="12" fill="url(#${sid})"/>${g.body}<rect x="0" y="0" width="400" height="480" clip-path="url(#${kid})" fill="url(#${gid})"/>`;
  }

  /* ---------- на модели ---------- */
  const SKIN = '#d9d3cb', SKIN_D = '#c3bcb2';
  function modelView(item, colorHex, u) {
    const isTop = TOPS.includes(item.type), isBot = BOTS.includes(item.type);
    const L1 = lum(colorHex);
    const top = isTop ? { type: item.type, fit: item.fit, c: colorHex } : { type: 'tee', fit: 'reg', c: (isBot && L1 < .5) ? '#f2f1ed' : (L1 > .6 ? '#1d1d1f' : '#f2f1ed') };
    const bot = isBot ? { type: item.type, c: colorHex } : { type: 'chinos', c: (isTop && L1 < .3) ? '#a7a297' : '#232325' };
    const bb = B[bot.type], sb = .82, ty = 360 - 40 * sb;
    const legX = (bb.ho + bb.hi) / 2 * sb;
    const tg = garment(top.type, top.fit, top.c, 'front'), bg = garment(bot.type, 'reg', bot.c, 'front');
    let s = `<defs><radialGradient id="h${u}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ebe6df"/><stop offset="1" stop-color="${SKIN_D}"/></radialGradient><radialGradient id="f${u}"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>`;
    s += `<ellipse cx="200" cy="728" rx="120" ry="12" fill="url(#f${u})"/>`;
    // руки и ноги
    s += `<path d="M${200 + 92} 150 Q${200 + 104} 270 ${200 + 98} 390" stroke="${SKIN}" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M${200 - 92} 150 Q${200 - 104} 270 ${200 - 98} 390" stroke="${SKIN}" stroke-width="24" stroke-linecap="round" fill="none"/>`;
    s += C(200 + 99, 398, 13, SKIN) + C(200 - 99, 398, 13, SKIN);
    s += `<path d="M${200 + legX} 470 L${200 + legX} 708 M${200 - legX} 470 L${200 - legX} 708" stroke="${SKIN}" stroke-width="30" stroke-linecap="round"/>`;
    // обувь
    [1, -1].forEach(k => { const x = 200 + k * legX; s += `<path d="M${x - 24} 724 Q${x - 24} 700 ${x} 700 Q${x + 24} 700 ${x + 26} 724Z" fill="#f2f1ed" stroke="#c9c7c1" stroke-width="1.2"/><rect x="${x - 26}" y="720" width="53" height="9" rx="4" fill="#e4e2dc" stroke="#c9c7c1"/>`; });
    s += `<g transform="matrix(${sb} 0 0 ${sb} ${200 * (1 - sb)} ${ty})">${bg.body}</g>`;
    s += `<rect x="186" y="86" width="28" height="60" rx="10" fill="${SKIN_D}"/>`;
    s += `<g transform="matrix(.8 0 0 .8 40 64.4)">${tg.body}</g>`;
    s += `<ellipse cx="200" cy="64" rx="30" ry="38" fill="url(#h${u})"/>`;
    if (item.type === 'cap') s += `<g transform="matrix(.28 0 0 .28 144 -22)">${capView('front', pal(colorHex)).body}</g>`;
    if (item.type === 'tote') s += `<g transform="matrix(.5 0 0 .5 214 112)">${toteView('front', pal(colorHex)).body}</g>`;
    return s;
  }

  /* ---------- публичное API ---------- */
  function svg(item, colorHex, view, label = '') {
    const key = `${item.type}|${item.fit}|${colorHex}|${view}`;
    let inner = cache.get(key);
    if (!inner) {
      const u = '\u00a7';
      if (view === 'detail') inner = detailView(item.type, pal(colorHex), u);
      else if (view === 'model') inner = modelView(item, colorHex, u);
      else {
        const g = garment(item.type, item.fit, colorHex, view);
        const shadowY = BOTS.includes(item.type) ? (B[item.type].hem + 8) : (item.type === 'cap' ? 362 : item.type === 'tote' ? 436 : 452);
        inner = shaded(g, u, shadowY);
      }
      cache.set(key, inner);
    }
    const vb = view === 'model' ? '0 -6 400 750' : view === 'detail' ? '0 0 400 480' : (item.type === 'cap' ? '20 96 360 280' : item.type === 'shorts' ? '0 14 400 280' : '0 0 400 480');
    const id = 'a' + (uid++).toString(36);
    return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}" focusable="false">${inner.split('\u00a7').join(id)}</svg>`;
  }
  return { svg, lum };
})();

{

/* ---------- товары: цены и остатки — образец, замените на свои ---------- */
const WA = '77473614783';
const P = [
  {id:1, n:'Футболка белая', k:'Футболки', pr:7990, img:'f64814717', t:'tee', c:'#f1efe8'},
  {id:2, n:'Футболка чёрная', k:'Футболки', pr:7990, img:'f130914366', t:'tee', c:'#1c1c1c'},
  {id:3, n:'Бомбер красный', k:'Куртки', pr:29990, img:'f118273584', t:'bomber', c:'#d63a30'},
  {id:4, n:'Джинсовая куртка', k:'Куртки', pr:27990, img:'f194512665', t:'denim', c:'#3e5f8a'},
  {id:5, n:'Чиносы оливковые', k:'Брюки', pr:16990, img:'f107286888', t:'chinos', c:'#b4b39a'},
  {id:6, n:'Джинсы прямые индиго', k:'Брюки', pr:18990, img:'f27105553', t:'straight', c:'#2c3f66'},
  {id:7, n:'Челси на толстой подошве', k:'Обувь', pr:39990, img:'f151895155', t:'chelsea', c:'#161616'},
  {id:8, n:'Челси кожаные', k:'Обувь', pr:36990, img:'f40416246', t:'chelsea', c:'#121212'},
  {id:9, n:'Кеды белые', k:'Обувь', pr:24990, img:'f184936789', t:'sneaker', c:'#f3f3f1'},
  {id:10, n:'Лоферы замшевые синие', k:'Обувь', pr:34990, img:'f109682605', t:'loafer', c:'#1e3f5c'},
  {id:11, n:'Лоферы кожаные оливковые', k:'Обувь', pr:34990, img:'f88207803', t:'loafer', c:'#5d5a2e'},
  {id:12, n:'Пенни-лоферы коричневые', k:'Обувь', pr:32990, img:'f118422551', t:'loafer', c:'#6a3720'}
];
const CL = ['S','M','L','XL','XXL'], SH = ['40','41','42','43','44','45'];
const byId = id => P.find(p => p.id === +id);
const slot = p => ({tee:'top', bomber:'outer', denim:'outer', chelsea:'shoes', sneaker:'shoes', loafer:'shoes'})[p.t] || 'bottom';
const sizes = p => slot(p) === 'shoes' ? SH : CL;
const stock = (p, s) => { const i = sizes(p).indexOf(s), v = (p.id * 7 + i * 5) % 9; return v < 1 ? 0 : v + 1; };
const defSize = p => { const pref = slot(p) === 'shoes' ? '42' : 'M'; return stock(p, pref) ? pref : sizes(p).find(s => stock(p, s)); };
const fmt = n => n.toLocaleString('ru-RU') + ' ₸';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {get(k, d){try{const v = localStorage.getItem('kru-' + k); return v ? JSON.parse(v) : d}catch(e){return d}}, set(k, v){try{localStorage.setItem('kru-' + k, JSON.stringify(v))}catch(e){}}};
const photo = p => `assets/img/photo-${p.img}-500.webp`;

/* ---------- рисунок модели и вещей для примерки ---------- */
const SK='#c8926c',HAIR='#241a13';
function sh(hex,a){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(a<0?v*(1+a):v+(255-v)*a)));return '#'+((1<<24)+(f(n>>16)<<16)+(f(n>>8&255)<<8)+f(n&255)).toString(16).slice(1)}
const mir=s=>`<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`;
const pair=s=>s+mir(s);
const SL={s:'M68 78 L52 84 L45 132 L63 135 L69 104Z',o:'M66 80 L47 86 L40 150 L63 152 L68 110Z',l:'M68 78 L52 84 L40 234 L60 236 L69 112Z',w:'M66 78 L48 84 L37 236 L61 238 L68 112Z'};
const CUFF={l:'M41 224 L60 226 L60 236 L40 234Z',w:'M38 226 L61 228 L61 238 L37 236Z'};
function mk(c,a=-.2){const d=sh(c,a);return{d,l:sh(c,.3),f:(p,col=c)=>`<path d="${p}" fill="${col}" stroke="${d}" stroke-width="1" stroke-linejoin="round"/>`,st:`stroke="${d}" stroke-width="1"`}}
function top(p,inn){const c=p.c,{d,l,f,st}=mk(c);let s='';
 if(p.t==='tee'||p.t==='polo'){const o=p.over;
  s=pair(f(o?SL.o:SL.s))+f(o?'M60 80 Q100 72 140 80 L136 212 L64 212Z':'M64 78 Q100 70 136 78 L131 204 L69 204Z');
  if(p.t==='tee')s+=`<path d="M88 75 Q100 92 112 75 Q100 79 88 75Z" fill="${inn}" stroke="${d}" stroke-width="2"/>`;
  else s+=`<path d="M92 75 L100 88 L108 75Z" fill="${inn}"/>`+pair(f('M89 73 L100 88 L96 97 L84 81Z',sh(c,.1)))+`<path d="M97 88 L103 88 L103 112 L97 112Z" fill="none" ${st}/><circle cx="100" cy="97" r="1.6" fill="${l}"/><circle cx="100" cy="106" r="1.6" fill="${l}"/>`;
 }else if(p.t==='shirt'){
  s=pair(f(SL.l)+f(CUFF.l,sh(c,-.06)))+f('M64 78 Q100 70 136 78 L132 206 Q100 214 68 206Z')+`<path d="M92 74 L100 90 L108 74Z" fill="${inn}"/>`+pair(f('M90 71 L100 89 L93 96 L84 80Z',sh(c,.14)))+`<path d="M100 90 L100 211" fill="none" ${st}/>`+[104,124,144,164,186].map(y=>`<circle cx="102.6" cy="${y}" r="1.6" fill="${d}"/>`).join('')+`<path d="M76 106 h14 v15 h-14z" fill="none" ${st}/>`;
 }else{const rib=sh(c,-.1);
  s=pair(f(SL.l)+f(CUFF.l,rib))+f('M62 78 Q100 70 138 78 L133 200 L67 200Z')+f('M67 198 L133 198 L132 211 L68 211Z',rib);
  if(p.t==='hoodie')s+=f('M80 77 Q82 58 100 60 Q118 58 120 77 Q112 94 100 94 Q88 94 80 77Z',sh(c,-.12))+`<path d="M87 77 Q100 90 113 77 Q100 70 87 77Z" fill="${inn}"/><path d="M95 90 L93 122 M105 90 L107 122" stroke="${l}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M78 160 L122 160 L128 196 L72 196Z" fill="none" ${st}/>`;
  else s+=`<path d="M88 75 Q100 92 112 75 Q100 79 88 75Z" fill="${inn}" stroke="${rib}" stroke-width="4"/>`;
  if(p.logo)s+=`<text x="100" y="140" font-family="Inter Tight,Arial,sans-serif" font-weight="900" font-size="14" text-anchor="middle" fill="${l}" letter-spacing="-.5">KRU</text>`;
 }return s}
function outer(p){const c=p.c,{d,l,f}=mk(c,-.22),rib=sh(c,-.15);
 let s=pair(f(SL.w)+f(CUFF.w,p.t==='bomber'?rib:c)+f('M60 78 Q80 70 97 72 L97 214 L64 214Z'));
 if(p.t==='bomber')s+=`<path d="M84 75 Q100 63 116 75" stroke="${rib}" stroke-width="7" fill="none"/>`+pair(f('M64 204 L97 204 L97 216 L64 216Z',rib))+`<path d="M98 74 L98 214 M102 74 L102 214" stroke="#a9a9a9" stroke-width="1.2"/><path d="M44 118 h11 v9 h-11z" fill="${rib}"/>`;
 else if(p.t==='denim')s+=pair(f('M88 70 L98 88 L90 95 L80 78Z',sh(c,.08))+`<path d="M70 104 h20 v18 h-20z M70 104 l10 6 l10-6 M64 182 L97 182 M95 76 L95 214" fill="none" stroke="${l}" stroke-dasharray="2 2"/>`)+[98,130,160,192].map(y=>`<circle cx="99" cy="${y}" r="2.2" fill="#c9a24a"/>`).join('');
 else s+=pair(f('M88 70 L98 88 L90 95 L80 78Z',sh(c,.06))+f('M70 104 h20 v6 h-20z',sh(c,-.1)))+[100,128,156,184].map(y=>`<circle cx="99" cy="${y}" r="2.1" fill="${d}"/>`).join('');
 return s}
const LEG={jeans:[72,99,410],straight:[76,98,410],cargo:[71,99,410],chinos:[78,97,410],trousers:[76,98,410],shorts:[67,99,284]};
function bottom(p){const c=p.c,{d,l,f,st}=mk(c,-.22),[ob,ib,h]=LEG[p.t],stc='#e3aa4c';
 let s=f(`M70 186 L130 186 L130 196 L${200-ob} ${h} L${200-ib} ${h} L100 230 L${ib} ${h} L${ob} ${h} L70 196Z`)+`<path d="M70 196 L130 196" ${st}/>`+pair(`<path d="M80 186 v10 M93 186 v10" ${st}/>`);
 if(p.t==='jeans'||p.t==='straight')s+=pair(`<path d="M72 200 Q84 203 88 216" stroke="${stc}" fill="none" stroke-dasharray="2 1.5"/><path d="M${ob+1} ${h-6} L${ib-1} ${h-6}" stroke="${l}" stroke-width=".8"/>`)+`<path d="M100 197 L100 226 Q107 222 107 198" stroke="${stc}" fill="none" stroke-dasharray="2 1.5"/><circle cx="100" cy="191" r="2.2" fill="#c9a24a"/>`;
 else if(p.t==='cargo')s+=pair(f('M70 262 L86 262 L86 306 L71 306Z',sh(c,.06))+f('M70 262 L86 262 L86 271 L70 271Z',sh(c,-.1)))+pair(`<path d="M74 198 Q84 202 87 214" fill="none" ${st}/>`);
 else if(p.t==='shorts')s+=pair(f(`M68 246 L82 246 L82 274 L68 274Z`,sh(c,.06))+`<path d="M${ob+1} ${h-8} L${ib-1} ${h-8}" ${st}/>`);
 else s+=pair(`<path d="M74 198 Q84 202 87 214" fill="none" ${st}/><path d="M${(ob+ib)/2-1} 214 L${(ob+ib)/2} ${h}" stroke="${l}" stroke-width="1"/>`);
 return s}
function shoesF(p){const c=p.c,{d,f}=mk(c,-.25),dark=p.t==='chelsea'||p.t==='loafer',sole=dark?'#2a1e15':'#f3f3f1',sb=p.t==='runner'?431:428;let s;
 if(p.t==='chelsea')s=f('M78 368 L98 368 L99 406 L77 406Z')+`<path d="M79 372 L84 372 L84 402 L79 402Z" fill="${sh(c,-.35)}"/>`+f('M76 400 Q88 394 100 400 L102 424 Q88 429 74 424Z');
 else if(p.t==='loafer')s=f('M76 409 Q88 403 100 409 L101 424 Q88 429 75 424Z')+`<path d="M79 414 Q88 410 97 414" stroke="${sh(c,.35)}" fill="none" stroke-width="1.6"/>`;
 else s=f('M77 405 Q88 399 99 405 L101 423 L75 423Z')+`<path d="M82 409 L94 409 M81 413 L95 413 M80 417 L96 417" stroke="${p.t==='runner'?'#fff':sh(c,-.18)}" stroke-width="1.2"/>`+(p.t==='runner'?`<path d="M76 420 Q88 414 101 420" stroke="${sh(c,-.4)}" stroke-width="2" fill="none"/>`:'');
 return pair(s+`<path d="M73 422 Q88 427 103 422 L103 ${sb} Q88 ${sb+5} 73 ${sb}Z" fill="${sole}" stroke="${sh(sole,-.2)}" stroke-width=".8"/>`)}
function shoeS(p){const c=p.c,{d,l,f}=mk(c,-.25),dark=p.t==='chelsea'||p.t==='loafer',sole=dark?'#2a1e15':'#f3f3f1',ss=`stroke="${sh(sole,-.2)}" stroke-width=".8"`;
 if(p.t==='chelsea')return f('M26 64 L26 12 Q40 9 56 12 L58 40 Q92 42 114 52 Q124 57 122 64Z')+`<path d="M47 14 L57 14 L58 40 L45 38Z" fill="${sh(c,-.35)}"/><path d="M26 12 L24 4 L32 4 L32 11" fill="none" stroke="${d}" stroke-width="2"/><path d="M22 63 L124 63 L122 71 L24 71Z" fill="${sole}" ${ss}/><path d="M24 63 L40 63 L40 76 L26 76Z" fill="${sole}"/>`;
 if(p.t==='loafer')return f('M14 62 Q16 44 32 44 L62 42 Q92 40 114 50 Q124 55 124 62Z')+`<path d="M58 46 Q72 40 88 44" stroke="${l}" stroke-width="3" fill="none"/><path d="M10 61 L126 61 L124 69 L12 69Z" fill="${sole}" ${ss}/><path d="M12 61 L32 61 L32 74 L14 74Z" fill="${sole}"/>`;
 const run=p.t==='runner';
 return f('M16 58 L18 40 Q20 32 32 32 L52 30 Q62 22 72 24 Q82 36 96 40 Q118 44 124 54 L124 60 L16 60Z')+`<path d="M58 30 L66 40 M64 28 L72 38 M70 27 L78 37" stroke="${run?'#fff':d}" stroke-width="1.6"/>`+(run?`<path d="M34 50 Q66 38 102 50" stroke="${sh(c,-.45)}" stroke-width="3.5" fill="none"/>`:`<path d="M20 50 L120 52" stroke="${d}" stroke-width=".8" stroke-dasharray="2 2"/>`)+`<path d="M12 58 L128 58 Q131 ${run?70:66} 122 ${run?74:70} L16 ${run?74:70} Q10 ${run?72:68} 12 58Z" fill="${sole}" ${ss}/>`}
function draw(p,inn,card){const s=slot(p);return s==='top'?top(p,inn):s==='outer'?outer(p):s==='bottom'?bottom(p):card?shoeS(p):shoesF(p)}
const VB={top:'32 50 136 172',outer:'28 48 144 180',bottom:'40 178 120 240',shoes:'4 0 132 80'};
const thumb=p=>`<svg viewBox="${VB[slot(p)]}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${draw(p,sh(p.c,-.3),1)}</svg>`;
const BODY=`<ellipse cx="100" cy="431" rx="48" ry="6" fill="#000" opacity=".13"/><path d="M76 196 L99 196 L97 414 L80 414Z M101 196 L124 196 L120 414 L103 414Z" fill="${SK}"/><path d="M66 78 Q100 70 134 78 L128 198 L72 198Z" fill="${SK}"/><path d="M64 84 L50 240 M136 84 L150 240" stroke="${SK}" stroke-width="15" stroke-linecap="round"/><circle cx="49" cy="248" r="8" fill="${SK}"/><circle cx="151" cy="248" r="8" fill="${SK}"/><path d="M72 188 L128 188 L126 214 L104 224 L100 216 L96 224 L74 214Z" fill="#d5d5d5"/><ellipse cx="88" cy="420" rx="11" ry="6" fill="${SK}"/><ellipse cx="112" cy="420" rx="11" ry="6" fill="${SK}"/><rect x="92" y="52" width="16" height="28" rx="5" fill="${sh(SK,-.12)}"/><ellipse cx="82.5" cy="41" rx="3.2" ry="5" fill="${SK}"/><ellipse cx="117.5" cy="41" rx="3.2" ry="5" fill="${SK}"/><ellipse cx="100" cy="38" rx="17" ry="21" fill="${SK}"/><path d="M82.5 37 Q79 13 100 12 Q122 12 117.5 37 Q116 23 104 22 Q92 21 85 30Z" fill="${HAIR}"/>`;
const FITK={S:.95,M:1,L:1.045,XL:1.09,XXL:1.13};

function draw(p, inn){ const s = slot(p); if (s === 'top') return top(p, inn); if (s === 'outer') return outer(p); if (s === 'bottom') return bottom(p); return shoesF(p); }
function model(o, sz = {}, anim){
  let g = BODY;
  for (const s of ['shoes','bottom','top','outer']) {
    const p = o[s] && byId(o[s]); if (!p) continue;
    const k = s === 'shoes' ? 1 : (FITK[sz[p.id]] || 1);
    g += `<g class="${anim === s ? 'kru-drop' : ''}"><g class="kru-fit" style="transform-origin:100px 150px;transform:scaleX(${k})">${draw(p, SK)}</g></g>`;
  }
  return `<svg viewBox="20 4 160 434" preserveAspectRatio="xMidYMid meet" aria-hidden="true" data-l="${esc(Object.values(o).filter(Boolean).map(id => byId(id).n).join(', '))}">${g}</svg>`;
}

/* ---------- корзина ---------- */
let cart = store.get('cart', []).filter(i => byId(i.id));
const count = () => cart.reduce((a, i) => a + i.q, 0);
const total = () => cart.reduce((a, i) => a + byId(i.id).pr * i.q, 0);
function add(id, s, q){
  const p = byId(id), max = stock(p, s), ex = cart.find(i => i.id === p.id && i.s === s);
  if (ex) ex.q = Math.min(max, ex.q + q); else cart.push({id: p.id, s, q: Math.min(q, max)});
  store.set('cart', cart); renderCart();
}
function waText(){
  return 'Здравствуйте! Заказ с сайта KRU:\n\n' + cart.map((i, x) => { const p = byId(i.id); return `${x + 1}. ${p.n}, размер ${i.s}, ${i.q} шт. — ${fmt(p.pr * i.q)}`; }).join('\n') + `\n\nИтого: ${fmt(total())}`;
}
function renderCart(){
  const list = $('#cart-list'), send = $('#cart-send'), n = count();
  $('#cart-count').textContent = n ? `${n} шт. на ${fmt(total())}` : 'Пока пусто';
  list.innerHTML = cart.length ? cart.map((i, x) => { const p = byId(i.id), max = stock(p, i.s); return `<li class="kru-row">
    <img src="${photo(p)}" alt="" width="64" height="64" loading="lazy" data-source="stand-in" data-subject="${esc(p.n)}">
    <span class="kru-row__main"><span class="rows__name">${esc(p.n)}</span><span class="t-small muted">Размер ${i.s} · ${fmt(p.pr)} за шт.</span>
      <span class="kru-qty"><button type="button" data-cq="${x}" data-d="-1" aria-label="Убрать одну: ${esc(p.n)}">−</button><b aria-live="polite">${i.q}</b><button type="button" data-cq="${x}" data-d="1" aria-label="Добавить ещё одну: ${esc(p.n)}" ${i.q >= max ? 'disabled' : ''}>+</button><button type="button" class="link" data-crm="${x}">Удалить</button></span></span>
    <span class="rows__value">${fmt(p.pr * i.q)}</span></li>`; }).join('')
    : `<li class="kru-empty"><span>В корзине ничего нет. Выберите вещь и размер в каталоге.</span><a class="link" href="#catalog">Открыть каталог</a></li>`;
  $('#cart-total').textContent = fmt(total());
  send.href = cart.length ? `https://wa.me/${WA}?text=${encodeURIComponent(waText())}` : '#order';
  send.toggleAttribute('target', !!cart.length);
  $('#cart-note').hidden = !cart.length;
}
document.addEventListener('click', e => {
  const q = e.target.closest('[data-cq]'), r = e.target.closest('[data-crm]');
  if (q) { const i = cart[+q.dataset.cq]; i.q = Math.max(1, Math.min(stock(byId(i.id), i.s), i.q + +q.dataset.d)); store.set('cart', cart); renderCart(); }
  if (r) { cart.splice(+r.dataset.crm, 1); store.set('cart', cart); renderCart(); }
});

/* ---------- карточка товара (диалог) ---------- */
const dlg = $('#pd'); let cur = null;
function renderPd(){
  const p = byId(cur.id), max = stock(p, cur.s);
  $('#pd-img').src = `assets/img/photo-${p.img}-960.webp`; $('#pd-img').alt = p.n;
  $('#pd-k').textContent = p.k; $('#pd-h').textContent = p.n; $('#pd-pr').textContent = fmt(p.pr);
  $('#pd-sizes').innerHTML = sizes(p).map(z => `<button type="button" class="kru-size" data-size="${z}" aria-pressed="${z === cur.s}" ${stock(p, z) ? '' : 'disabled'}>${z}</button>`).join('');
  $('#pd-stock').textContent = max ? `В наличии ${max} шт.` : 'Нет в наличии';
  $('#pd-q').textContent = cur.q; $('#pd-plus').disabled = cur.q >= max; $('#pd-minus').disabled = cur.q <= 1;
  $('#pd-total').textContent = fmt(p.pr * cur.q);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-product]');
  if (t && dlg.showModal) { e.preventDefault(); const p = byId(t.dataset.product); cur = {id: p.id, s: defSize(p), q: 1}; renderPd(); dlg.showModal(); }
});
dlg.addEventListener('click', e => {
  const z = e.target.closest('[data-size]');
  if (z) { cur.s = z.dataset.size; cur.q = Math.min(cur.q, stock(byId(cur.id), cur.s)); renderPd(); }
  if (e.target === dlg) dlg.close();
});
$('#pd-minus').onclick = () => { cur.q = Math.max(1, cur.q - 1); renderPd(); };
$('#pd-plus').onclick = () => { cur.q = Math.min(stock(byId(cur.id), cur.s), cur.q + 1); renderPd(); };
$('#pd-close').onclick = () => dlg.close();
$('#pd-add').onclick = () => { add(cur.id, cur.s, cur.q); $('#pd-done').textContent = `Добавлено в корзину: ${byId(cur.id).n}, размер ${cur.s}, ${cur.q} шт.`; setTimeout(() => { dlg.close(); $('#pd-done').textContent = ''; }, 900); };
$('#pd-try').onclick = () => { const p = byId(cur.id); worn[slot(p)] = p.id; wsz[p.id] = cur.s; active = p.id; dlg.close(); renderTry(slot(p)); document.getElementById('tryon').scrollIntoView(); };

/* ---------- примерка ---------- */
let worn = store.get('worn', {top: 1, bottom: 6, shoes: 9}), wsz = store.get('wsz', {}), active = null;
const FITN = {S:'Плотно', M:'По фигуре', L:'Свободно', XL:'Свободно', XXL:'Оверсайз'};
$('#try-thumbs').innerHTML = P.map(p => `<button type="button" class="kru-th" data-wear="${p.id}" aria-pressed="false" aria-label="${esc(p.n)}"><img src="${photo(p)}" alt="" width="72" height="72" loading="lazy" data-source="stand-in" data-subject="${esc(p.n)}"></button>`).join('');
function renderTry(anim){
  for (const k in worn) if (!worn[k] || !byId(worn[k])) delete worn[k];
  const ids = Object.values(worn).map(byId);
  if (!active || !ids.find(p => p.id === active)) active = ids.length ? ids[ids.length - 1].id : null;
  for (const p of ids) if (!wsz[p.id] || !stock(p, wsz[p.id])) wsz[p.id] = defSize(p);
  store.set('worn', worn); store.set('wsz', wsz);
  $('#try-stage').innerHTML = model(worn, wsz, anim);
  $('#try-stage').setAttribute('aria-label', ids.length ? 'Модель в вещах: ' + ids.map(p => p.n).join(', ') : 'Модель без вещей');
  document.querySelectorAll('[data-wear]').forEach(b => b.setAttribute('aria-pressed', worn[slot(byId(b.dataset.wear))] === +b.dataset.wear));
  const a = active && byId(active);
  $('#try-name').textContent = a ? `${a.n} · ${fmt(a.pr)}` : 'Выберите вещь под моделью';
  $('#try-sizes').innerHTML = a ? sizes(a).map(z => `<button type="button" class="kru-size" data-tsize="${z}" aria-pressed="${z === wsz[a.id]}" ${stock(a, z) ? '' : 'disabled'}>${z}</button>`).join('') : '';
  $('#try-fit').textContent = a ? (slot(a) === 'shoes' ? `Размер обуви ${wsz[a.id]}` : `Посадка на модели с размером M: ${FITN[wsz[a.id]].toLowerCase()}`) : '';
  $('#try-sum').textContent = ids.length ? `${ids.length} ${ids.length === 1 ? 'вещь' : ids.length < 5 ? 'вещи' : 'вещей'} на ${fmt(ids.reduce((x, p) => x + p.pr, 0))}` : 'На модели ничего нет';
  $('#try-all').disabled = !ids.length;
}
document.addEventListener('click', e => {
  const w = e.target.closest('[data-wear]'), z = e.target.closest('[data-tsize]');
  if (w) { const p = byId(w.dataset.wear), s = slot(p); if (worn[s] === p.id && active === p.id) { delete worn[s]; active = null; renderTry(); } else { worn[s] = p.id; active = p.id; renderTry(s); } }
  if (z) { wsz[active] = z.dataset.tsize; renderTry(); }
});
$('#try-all').onclick = () => { Object.values(worn).forEach(id => add(id, wsz[id], 1)); $('#try-done').textContent = 'Образ добавлен в корзину'; setTimeout(() => $('#try-done').textContent = '', 2500); };

/* ---------- интро с логотипом ---------- */
const intro = $('#kru-intro');
if (intro) {
  const end = () => intro.remove();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) end();
  else { intro.addEventListener('animationend', e => { if (e.target === intro) end(); }); intro.addEventListener('click', end); setTimeout(end, 2600); }
}

renderCart(); renderTry();

}

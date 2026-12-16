/* KRU — интернет-магазин мужской одежды. Без сборки и зависимостей.
   Чтобы поменять товары, цены и остатки — правьте блок «Каталог» ниже. */
'use strict';

/* ================= Настройки магазина ================= */
const CONFIG = {
  whatsapp: '77473614783',            // 8 747 361 47 83 → международный формат для wa.me
  whatsappLabel: '+7 747 361 47 83',
  instagram: 'https://www.instagram.com/kru.004',
  instagramHandle: '@kru.004',
  demoReviews: true                   // образцы отзывов; поставьте false, когда появятся настоящие
};

/* ================= Каталог ================= */
const COLORS = {
  black: { n: 'Чёрный', h: '#1d1d1f', s: ['черный', 'черная', 'черное', 'черные', 'black'] },
  white: { n: 'Белый', h: '#f5f4f0', s: ['белый', 'белая', 'белое', 'белые', 'white'] },
  milk: { n: 'Молочный', h: '#ebe4d6', s: ['молочный', 'кремовый', 'бежевый', 'cream'] },
  ecru: { n: 'Экрю', h: '#e6ddc6', s: ['экрю', 'бежевый', 'ecru'] },
  graphite: { n: 'Графит', h: '#4b4c4f', s: ['графит', 'серый', 'темно-серый', 'grey', 'gray'] },
  melange: { n: 'Серый меланж', h: '#b9b8b4', s: ['серый', 'меланж', 'grey', 'gray'] },
  sand: { n: 'Песочный', h: '#d3c2a3', s: ['песочный', 'бежевый', 'sand', 'beige'] },
  stone: { n: 'Камень', h: '#a7a297', s: ['камень', 'бежевый', 'серый', 'stone', 'khaki', 'хаки'] },
  olive: { n: 'Олива', h: '#5f6247', s: ['олива', 'оливковый', 'хаки', 'зеленый', 'olive', 'khaki'] },
  navy: { n: 'Тёмно-синий', h: '#222c40', s: ['синий', 'темно-синий', 'navy', 'blue'] },
  brown: { n: 'Шоколад', h: '#56402f', s: ['коричневый', 'шоколад', 'brown'] },
  sky: { n: 'Голубой', h: '#bccbdc', s: ['голубой', 'синий', 'blue'] },
  indigo: { n: 'Индиго', h: '#2e3f5f', s: ['индиго', 'синий', 'темный', 'blue', 'indigo'] },
  washed: { n: 'Светлый деним', h: '#8aa2bf', s: ['светлый', 'голубой', 'синий', 'blue'] }
};
const CATS = [
  { id: 'all', n: 'Все' }, { id: 'tees', n: 'Футболки' }, { id: 'hoodies', n: 'Худи и свитшоты' },
  { id: 'shirts', n: 'Рубашки и поло' }, { id: 'outer', n: 'Верхняя одежда' },
  { id: 'pants', n: 'Брюки и джинсы' }, { id: 'acc', n: 'Аксессуары' }
];
const FITS = ['Слим', 'Прямая', 'Свободная', 'Оверсайз', 'Широкая'];
const TOP_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const W_SIZES = ['28', '30', '32', '34', '36'];

// m — замеры размера M (или W32) в см: [ширина груди / полуобхват талии, длина / шаговый шов, рукав / ширина низа]
const PRODUCTS = [
  { id: 'hoodie-heavy', name: 'Худи KRU Heavyweight', cat: 'hoodies', type: 'hoodie', fit: 'over', fs: 4, price: 27990, colors: ['black', 'melange', 'sand', 'olive'], sizes: TOP_SIZES, badge: 'Хит', isNew: true, pop: 100,
    desc: 'Плотное худи с капюшоном на двойной подкладке, спущенным плечом и карманом-кенгуру. Сохраняет форму после стирок.', material: '80% хлопок, 20% полиэстер · футер с начёсом 460 г/м²', details: ['Двойной капюшон', 'Плоские шнуры с металлическими наконечниками', 'Рибана 2×2 на манжетах и поясе', 'Вышивка KRU на внутренней этикетке'], care: 'Стирка при 30°, наизнанку. Не отбеливать, сушить в расправленном виде.', m: [64, 72, 60] },
  { id: 'tee-heavy', name: 'Футболка Heavy Oversize', cat: 'tees', type: 'tee', fit: 'over', fs: 4, price: 12990, colors: ['black', 'white', 'milk', 'graphite'], sizes: TOP_SIZES, isNew: true, pop: 98,
    desc: 'Футболка свободного кроя из плотного хлопка с плотной горловиной и спущенным плечом.', material: '100% хлопок · кулирная гладь 240 г/м²', details: ['Горловина из рибаны 2 см', 'Двойная отстрочка низа и рукавов', 'Предварительно усажена'], care: 'Стирка при 30°, наизнанку. Гладить с изнанки.', m: [60, 72, 24] },
  { id: 'tee-essential', name: 'Футболка Essential', cat: 'tees', type: 'tee', fit: 'reg', fs: 2, price: 8990, colors: ['white', 'black', 'melange', 'navy', 'olive'], sizes: TOP_SIZES, pop: 92,
    desc: 'Базовая футболка прямого кроя — под пиджак, рубашку или самостоятельно.', material: '100% хлопок пенье · 180 г/м²', details: ['Классическая посадка по плечу', 'Мягкая горловина', 'Боковые швы'], care: 'Стирка при 40°. Не отбеливать.', m: [53, 71, 21] },
  { id: 'longsleeve-rib', name: 'Лонгслив Rib', cat: 'tees', type: 'longsleeve', fit: 'reg', fs: 2, price: 11990, colors: ['milk', 'black', 'graphite'], sizes: TOP_SIZES, pop: 80,
    desc: 'Лонгслив из эластичной рибаны, плотно садится по фигуре и хорошо работает в многослойных образах.', material: '95% хлопок, 5% эластан · рибана 220 г/м²', details: ['Удлинённые манжеты', 'Плоские швы', 'Не тянется после носки'], care: 'Стирка при 30°. Сушить горизонтально.', m: [51, 70, 66] },
  { id: 'sweat-loop', name: 'Свитшот Loopback', cat: 'hoodies', type: 'sweat', fit: 'relax', fs: 3, price: 21990, colors: ['graphite', 'milk', 'navy'], sizes: TOP_SIZES, pop: 86,
    desc: 'Свитшот из футера с петлёй, свободный крой и V-вставка у горловины.', material: '100% хлопок · футер-петля 400 г/м²', details: ['V-вставка у горловины', 'Широкая рибана на поясе', 'Двойные швы'], care: 'Стирка при 30°, наизнанку.', m: [59, 70, 62] },
  { id: 'shirt-oxford', name: 'Рубашка Oxford', cat: 'shirts', type: 'shirt', fit: 'reg', fs: 2, price: 19990, colors: ['white', 'sky', 'stone'], sizes: TOP_SIZES, pop: 84,
    desc: 'Рубашка из оксфорда прямого кроя с нагрудным карманом и складкой на спинке.', material: '100% хлопок · оксфорд 140 г/м²', details: ['Перламутровые пуговицы', 'Складка на спинке', 'Закруглённый низ'], care: 'Стирка при 40°. Гладить влажной.', m: [56, 76, 65] },
  { id: 'overshirt-twill', name: 'Овершот из твила', cat: 'shirts', type: 'overshirt', fit: 'relax', fs: 3, price: 26990, colors: ['olive', 'brown', 'black'], sizes: TOP_SIZES, pop: 78,
    desc: 'Плотная рубашка-куртка: два кармана с клапанами, носится поверх футболки или худи.', material: '100% хлопок · твил 320 г/м²', details: ['Нагрудные карманы с клапанами', 'Матовые пуговицы', 'Усиленные швы'], care: 'Стирка при 30°. Не сушить в барабане.', m: [60, 75, 64] },
  { id: 'polo-knit', name: 'Поло трикотажное', cat: 'shirts', type: 'polo', fit: 'reg', fs: 2, price: 15990, colors: ['navy', 'ecru', 'black'], sizes: TOP_SIZES, pop: 74,
    desc: 'Поло из хлопкового пике с трикотажным воротником и короткой планкой.', material: '100% хлопок · пике 220 г/м²', details: ['Планка на 2 пуговицы', 'Рибана на рукавах', 'Шлицы по бокам'], care: 'Стирка при 30°. Сушить горизонтально.', m: [54, 71, 22] },
  { id: 'bomber-ma1', name: 'Бомбер MA-1', cat: 'outer', type: 'bomber', fit: 'relax', fs: 3, price: 39990, old: 45990, colors: ['black', 'olive', 'navy'], sizes: TOP_SIZES, pop: 90,
    desc: 'Бомбер из плотного нейлона с утеплителем, рибаной на воротнике и карманом на рукаве.', material: 'Верх 100% нейлон · утеплитель 120 г/м²', details: ['Двусторонняя молния', 'Карман на рукаве', 'Прорезные карманы', 'Рибана на воротнике, манжетах и поясе'], care: 'Деликатная стирка при 30°. Не гладить.', m: [62, 68, 64] },
  { id: 'jacket-denim', name: 'Джинсовая куртка', cat: 'outer', type: 'denim', fit: 'reg', fs: 2, price: 34990, colors: ['indigo', 'washed', 'black'], sizes: TOP_SIZES, pop: 82,
    desc: 'Классическая джинсовая куртка из жёсткого денима с медными пуговицами и контрастной строчкой.', material: '100% хлопок · деним 13,5 oz', details: ['Медная фурнитура', 'Нагрудные карманы с клапанами', 'Регулировка по поясу'], care: 'Стирка при 30°, наизнанку, отдельно.', m: [57, 64, 64] },
  { id: 'chinos-tapered', name: 'Чиносы Tapered', cat: 'pants', type: 'chinos', fit: 'reg', fs: 2, price: 18990, colors: ['stone', 'sand', 'black', 'navy'], sizes: W_SIZES, pop: 88,
    desc: 'Чиносы зауженного к низу кроя с застроченной стрелкой. Подходят и для офиса, и на выходные.', material: '98% хлопок, 2% эластан · твил 280 г/м²', details: ['Скрытая застёжка-молния', 'Прорезные карманы сзади', 'Застроченная стрелка'], care: 'Стирка при 30°. Гладить с изнанки.', m: [41, 81, 17] },
  { id: 'jeans-straight', name: 'Джинсы Straight', cat: 'pants', type: 'jeans', fit: 'reg', fs: 3, price: 22990, colors: ['indigo', 'washed', 'black'], sizes: W_SIZES, isNew: true, pop: 94,
    desc: 'Прямые джинсы с классической пятикарманкой, медными заклёпками и кожаным патчем.', material: '100% хлопок · деним 13 oz', details: ['Застёжка на пуговицы', 'Медные заклёпки', 'Кожаный патч KRU'], care: 'Первую стирку — отдельно, наизнанку при 30°.', m: [41, 82, 20] },
  { id: 'cargo-wide', name: 'Карго Wide', cat: 'pants', type: 'cargo', fit: 'reg', fs: 5, price: 24990, colors: ['olive', 'black', 'sand'], sizes: W_SIZES, isNew: true, pop: 89,
    desc: 'Широкие карго с объёмными боковыми карманами и утяжкой по низу.', material: '100% хлопок · рипстоп 260 г/м²', details: ['Шесть карманов', 'Утяжка по низу', 'Усиленные швы'], care: 'Стирка при 30°.', m: [42, 80, 26] },
  { id: 'shorts-loop', name: 'Шорты Loopback', cat: 'pants', type: 'shorts', fit: 'reg', fs: 3, price: 11990, colors: ['melange', 'black'], sizes: ['S', 'M', 'L', 'XL'], pop: 70,
    desc: 'Шорты из футера на резинке со шнурком и накладным карманом сзади.', material: '100% хлопок · футер-петля 360 г/м²', details: ['Пояс на резинке со шнурком', 'Накладной карман сзади', 'Длина выше колена'], care: 'Стирка при 30°.', m: [38, 48, 33] },
  { id: 'cap-kru', name: 'Кепка KRU', cat: 'acc', type: 'cap', fit: 'one', fs: 2, price: 7990, colors: ['black', 'milk', 'navy'], sizes: ['ONE SIZE'], pop: 76,
    desc: 'Шестипанельная кепка с объёмной вышивкой KRU и металлической застёжкой.', material: '100% хлопок · твил', details: ['Объёмная вышивка', 'Металлическая застёжка', 'Обхват 56–60 см'], care: 'Ручная стирка, не отжимать.', acc: 'Обхват головы 56–60 см, регулируется застёжкой.' },
  { id: 'tote-kru', name: 'Шоппер KRU', cat: 'acc', type: 'tote', fit: 'one', fs: 2, price: 6990, colors: ['ecru', 'black'], sizes: ['ONE SIZE'], pop: 68,
    desc: 'Плотный шоппер из канваса с длинными ручками — помещается ноутбук 14″.', material: '100% хлопок · канвас 340 г/м²', details: ['Внутренний карман', 'Усиленные ручки', 'Печать KRU'], care: 'Ручная стирка при 30°.', acc: 'Размер 38 × 42 см, ручки 62 см.' }
];
// Свои фотографии: добавьте товару поле photos: { front: 'img/hoodie-front.webp', back: '…', side: '…', model: '…', detail: '…' }

const VIEWS = [{ k: 'front', n: 'Спереди' }, { k: 'back', n: 'Сзади' }, { k: 'side', n: 'Сбоку' }, { k: 'model', n: 'На модели' }, { k: 'detail', n: 'Детали' }];
const byId = id => PRODUCTS.find(p => p.id === id);
const catName = id => (CATS.find(c => c.id === id) || {}).n || '';
const isBottom = p => ['chinos', 'jeans', 'cargo', 'shorts'].includes(p.type);
const isAcc = p => p.cat === 'acc';

/* ---------- остатки (образец: замените реальными данными) ---------- */
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function stock(p, color, size) {
  if (p.sizes.length === 1) return 3 + hash(p.id + color) % 9;
  const v = hash(p.id + '|' + color + '|' + size) % 11;
  return v === 0 ? 0 : v < 3 ? v : v + 2;
}
const inStockAny = (p, size) => p.colors.some(c => stock(p, c, size) > 0);

/* ---------- замеры ---------- */
function measures(p) {
  if (isAcc(p)) return null;
  const bottom = isBottom(p), shorts = p.type === 'shorts';
  const head = bottom ? (shorts ? ['Полуобхват талии', 'Длина', 'Ширина низа'] : ['Полуобхват талии', 'Шаговый шов', 'Ширина низа']) : ['Ширина груди', 'Длина', p.type === 'tee' || p.type === 'polo' ? 'Длина рукава' : 'Длина рукава'];
  const mid = bottom && !shorts ? 2 : 2;
  const rows = p.sizes.map((s, i) => {
    const d = i - mid;
    if (bottom && !shorts) return [s, (p.m[0] + d * 2.5).toFixed(1).replace('.0', ''), p.m[1], (p.m[2] + d * 0.5).toFixed(1).replace('.0', '')];
    if (shorts) { const k = i - 1; return [s, p.m[0] + k * 3, p.m[1] + k, p.m[2] + k * 1.5]; }
    return [s, p.m[0] + d * 3, p.m[1] + d * 2, Math.round((p.m[2] + d * (p.m[2] > 40 ? 1 : 0.5)) * 2) / 2];
  });
  return { head, rows };
}

/* ---------- отзывы (образцы) ---------- */
const NAMES = ['Арман', 'Данияр', 'Тимур', 'Ерлан', 'Алихан', 'Руслан', 'Санжар', 'Дмитрий', 'Нурлан', 'Айбек', 'Марат', 'Азамат'];
const REV = {
  tops: ['Плотная ткань, после нескольких стирок форма не ушла. Взял свой обычный размер — сидит как надо.', 'Горловина не растягивается, швы ровные. Цвет совпадает с фото на сайте.', 'Беру уже второй цвет. Удобно, ничего не колется, хорошо держит форму.', 'Посадка ровно как в описании. Рост 182, взял L — запас по длине есть.', 'Хорошее качество за свои деньги. Немного свободнее, чем ожидал, но так даже лучше.'],
  outer: ['Хорошо держит форму, фурнитура крепкая. Носил всю осень — как новая.', 'Взял по таблице размеров, сел идеально. Рукава нужной длины.', 'Плотная, не продувает. Под низ спокойно помещается худи.', 'Стильно и аккуратно сшито, все строчки ровные.'],
  pants: ['Сели по фигуре, длина подошла без подшива при росте 180.', 'Удобные, ткань не мнётся за день. Взял ещё одни в другом цвете.', 'Размер в размер. Карманы глубокие, телефон не выпадает.', 'Хорошая посадка в поясе, не давят. Цвет после стирки не ушёл.'],
  acc: ['Качественная вышивка, застёжка удобная.', 'Плотный материал, всё аккуратно прошито. Беру в подарок.', 'Вместительный, ручки удобно лежат на плече.']
};
const FIT_FB = ['Маломерит', 'В размер', 'Большемерит'];
function seedReviews(p) {
  if (!CONFIG.demoReviews) return [];
  const pool = REV[isAcc(p) ? 'acc' : isBottom(p) ? 'pants' : p.cat === 'outer' ? 'outer' : 'tops'];
  const n = 2 + hash(p.id) % 3, out = [];
  for (let i = 0; i < n; i++) {
    const h = hash(p.id + i);
    out.push({ name: NAMES[h % NAMES.length], rating: h % 7 === 0 ? 4 : 5, text: pool[(h >> 3) % pool.length], size: p.sizes[Math.min(p.sizes.length - 1, 1 + (h >> 5) % 3)], fit: (h >> 7) % 6 === 0 ? 2 : (h >> 7) % 9 === 1 ? 0 : 1, date: (h >> 4) % 2 ? `${String(1 + (h >> 9) % 28).padStart(2, '0')}.11.2026` : `${String(1 + (h >> 9) % 14).padStart(2, '0')}.12.2026`, demo: true });
  }
  return out;
}

/* ================= Утилиты ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const nf = new Intl.NumberFormat('ru-RU');
const fmt = n => nf.format(n) + ' ₸';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('kru:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('kru:' + k, JSON.stringify(v)); } catch (e) { } }
};
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return n + ' ' + (m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c); };
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const deskMQ = matchMedia('(min-width: 1200px)');
const isDesk = () => deskMQ.matches;

const ICON = {
  search: '<path d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm9 16-4-4"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  bag: '<path d="M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  share: '<path d="M12 4v11M7.5 8.5 12 4l4.5 4.5M5 13v6h14v-6"/>',
  filter: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  ruler: '<path d="M3 15 15 3l6 6L9 21l-6-6Zm4-1 2 2m1-5 2 2m1-5 2 2"/>',
  check: '<path d="M5 12.5 10 17l9-10"/>',
  trash: '<path d="M5 7h14M10 7V5h4v2m-7 0 1 13h8l1-13"/>',
  wa: '<path d="M20 11.6A8 8 0 0 1 8.2 18.7L4 20l1.4-4A8 8 0 1 1 20 11.6Z"/><path d="M9 8.6c.2-.5.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.3 0 .5-.2.7l-.5.6c.6 1.2 1.5 2.1 2.8 2.8l.6-.6c.2-.2.5-.3.7-.2l1.7.8c.3.1.4.3.4.6 0 .9-.6 1.8-1.6 1.8-3.6 0-6.8-3.2-6.8-6.8 0-.4.1-.8.3-1.2Z" fill="currentColor" stroke="none"/>',
  ig: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".9" fill="currentColor"/>',
  star: '<path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.6Z"/>',
  sparkle: '<path d="M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6"/>',
  truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICON[n]}</svg>`;
const stars = (r, cls = '') => `<span class="stars ${cls}" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" class="${i <= Math.round(r) ? 'on' : ''}">${ICON.star}</svg>`).join('')}</span>`;

function pic(p, colorKey, view, label = '') {
  const ph = p.photos && p.photos[view];
  if (ph) return `<img src="${esc(ph)}" alt="${esc(label)}" loading="lazy" decoding="async">`;
  return KRUArt.svg(p, COLORS[colorKey].h, view, label);
}

/* ================= Состояние ================= */
const S = {
  cat: 'all', q: '', sizes: new Set(), colors: new Set(), fits: new Set(), pmin: 0, pmax: 0, inStock: false, sort: 'pop',
  cur: null,                       // { p, color, size, view }
  cardColor: {},                   // выбранный цвет на карточке каталога
  cart: store.get('cart', []),     // [{ id, color, size, qty }]
  favs: store.get('favs', []),     // [id]
  recent: store.get('recent', []),
  body: store.get('body', { h: '', w: '' }),
  myReviews: store.get('reviews', {}),
  form: store.get('form', { name: '', phone: '', method: 'courier', city: '', addr: '', note: '' }),
  sent: false
};
const PRICE_MIN = Math.floor(Math.min(...PRODUCTS.map(p => p.price)) / 1000) * 1000;
const PRICE_MAX = Math.ceil(Math.max(...PRODUCTS.map(p => p.price)) / 1000) * 1000;
S.pmin = PRICE_MIN; S.pmax = PRICE_MAX;

function reviewsOf(p) { return [...(S.myReviews[p.id] || []), ...seedReviews(p)]; }
function ratingOf(p) { const r = reviewsOf(p); return r.length ? { avg: r.reduce((a, b) => a + b.rating, 0) / r.length, n: r.length } : { avg: 0, n: 0 }; }

/* ================= Умный поиск ================= */
const norm = s => s.toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim();
const EN = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`", RU = 'йцукенгшщзхъфывапролджэячсмитьбюё';
const fixLayout = s => s.split('').map(ch => { const i = EN.indexOf(ch.toLowerCase()); return i >= 0 ? RU[i] : ch; }).join('');
const TYPE_SYN = {
  tee: 'футболка футболки майка тишка tee t-shirt хлопок базовая', longsleeve: 'лонгслив лонг кофта longsleeve футболка рукав',
  hoodie: 'худи толстовка капюшон hoodie кофта теплое', sweat: 'свитшот толстовка кофта sweatshirt свитер теплое',
  shirt: 'рубашка оксфорд shirt офис классика', overshirt: 'овершот рубашка куртка твил overshirt shacket',
  polo: 'поло рубашка polo пике', bomber: 'бомбер куртка верхняя bomber ветровка теплое', denim: 'джинсовка куртка деним джинсовая denim jacket',
  chinos: 'чиносы брюки штаны chinos офис', jeans: 'джинсы деним штаны брюки jeans', cargo: 'карго брюки штаны cargo широкие',
  shorts: 'шорты shorts лето', cap: 'кепка бейсболка cap головной убор', tote: 'шоппер сумка tote bag'
};
const INDEX = PRODUCTS.map(p => ({
  p, words: norm([p.name, catName(p.cat), TYPE_SYN[p.type], FITS[p.fs - 1], p.fs >= 4 ? 'оверсайз oversize свободная' : '', p.isNew ? 'новинка новое new' : '', p.old ? 'скидка sale распродажа' : '', p.material, ...p.colors.map(c => COLORS[c].n + ' ' + COLORS[c].s.join(' '))].join(' ')).split(' ')
}));
function lev(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
const stem = w => w.length > 4 ? w.replace(/(ая|яя|ое|ее|ые|ие|ый|ий|ой|ую|юю|ов|ев|ам|ах|а|я|ы|и|о|е|у|ю)$/, '') : w;
function tokScore(t, words) {
  let best = 0; const st = stem(t);
  for (const w of words) {
    if (w === t) return 4;
    if (w.startsWith(t)) best = Math.max(best, 3);
    else if (st.length >= 3 && stem(w) === st) best = Math.max(best, 3);
    else if (t.length >= 4 && w.startsWith(t.slice(0, -1))) best = Math.max(best, 2.5);
    else if (t.length >= 4 && w.length >= 4 && lev(t, w.slice(0, t.length)) <= 1) best = Math.max(best, 1.5);
  }
  return best;
}
function parseQuery(raw) {
  let q = norm(raw), price = {};
  q = q.replace(/до\s*(\d[\d\s]*)/, (_, n) => { price.max = +n.replace(/\s/g, ''); return ' '; }).replace(/от\s*(\d[\d\s]*)/, (_, n) => { price.min = +n.replace(/\s/g, ''); return ' '; });
  const toks = q.split(' ').filter(t => t && t.length > 1 && !['и', 'для', 'на', 'в', 'с', 'тг', 'тенге'].includes(t));
  return { toks, price };
}
function searchProducts(raw) {
  const run = r => {
    const { toks, price } = parseQuery(r);
    const res = [];
    for (const it of INDEX) {
      if (price.max && it.p.price > price.max) continue;
      if (price.min && it.p.price < price.min) continue;
      let sc = 0, ok = true, color = null;
      for (const t of toks) {
        const s = tokScore(t, it.words); if (!s) { ok = false; break; } sc += s;
        const c = it.p.colors.find(k => COLORS[k].s.some(w => w.startsWith(t) || (t.length >= 4 && stem(w) === stem(t))));
        if (c && !color) color = c;
      }
      if (ok) res.push({ p: it.p, score: sc + it.p.pop / 100, color });
    }
    return res.sort((a, b) => b.score - a.score);
  };
  let res = run(raw), fixed = null;
  if (!res.length && /[a-z]/i.test(raw)) { const alt = fixLayout(raw); const r2 = run(alt); if (r2.length) { res = r2; fixed = alt; } }
  return { res, fixed };
}

/* ================= Фильтрация ================= */
let searchHits = null; // Map id → цвет из запроса
function filtered() {
  let list = PRODUCTS.slice();
  if (S.q) { const { res } = searchProducts(S.q); searchHits = new Map(res.map(r => [r.p.id, r.color])); list = res.map(r => r.p); } else searchHits = null;
  list = list.filter(p => (S.cat === 'all' || p.cat === S.cat)
    && p.price >= S.pmin && p.price <= S.pmax
    && (!S.colors.size || p.colors.some(c => S.colors.has(c)))
    && (!S.fits.size || S.fits.has(FITS[p.fs - 1]))
    && (!S.sizes.size || p.sizes.some(s => S.sizes.has(s) && inStockAny(p, s)))
    && (!S.inStock || p.colors.some(c => p.sizes.some(s => stock(p, c, s) > 0))));
  const sorts = { pop: (a, b) => b.pop - a.pop, new: (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.pop - a.pop, asc: (a, b) => a.price - b.price, desc: (a, b) => b.price - a.price, rating: (a, b) => ratingOf(b).avg - ratingOf(a).avg || b.pop - a.pop };
  if (!(S.q && S.sort === 'pop')) list.sort(sorts[S.sort]);
  return list;
}
function cardColorOf(p) {
  if (S.cardColor[p.id]) return S.cardColor[p.id];
  if (searchHits && searchHits.get(p.id)) return searchHits.get(p.id);
  const f = p.colors.find(c => S.colors.has(c));
  return f || p.colors[0];
}
const activeFilterCount = () => S.sizes.size + S.colors.size + S.fits.size + (S.inStock ? 1 : 0) + (S.pmin > PRICE_MIN || S.pmax < PRICE_MAX ? 1 : 0);

/* ================= Рендер: категории, фильтры ================= */
function renderCats() {
  $('#cats').innerHTML = CATS.map(c => {
    const n = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c.id).length;
    return `<button class="chip${S.cat === c.id ? ' on' : ''}" data-act="cat" data-id="${c.id}" aria-pressed="${S.cat === c.id}">${c.n}<span class="chip-n">${n}</span></button>`;
  }).join('');
}
function renderFilters() {
  const allSizes = [...TOP_SIZES, ...W_SIZES, 'ONE SIZE'];
  const usedColors = Object.keys(COLORS).filter(k => PRODUCTS.some(p => p.colors.includes(k)));
  $('#f-body').innerHTML = `
    <fieldset class="fset"><legend>Размер</legend><div class="chips wrap">${allSizes.map(s => `<button class="chip sm${S.sizes.has(s) ? ' on' : ''}" data-act="f-size" data-v="${s}" aria-pressed="${S.sizes.has(s)}">${s === 'ONE SIZE' ? 'One size' : (W_SIZES.includes(s) ? 'W' + s : s)}</button>`).join('')}</div></fieldset>
    <fieldset class="fset"><legend>Цвет</legend><div class="swatch-list">${usedColors.map(k => `<button class="sw-f${S.colors.has(k) ? ' on' : ''}" data-act="f-color" data-v="${k}" aria-pressed="${S.colors.has(k)}"><i style="--c:${COLORS[k].h}"></i>${COLORS[k].n}</button>`).join('')}</div></fieldset>
    <fieldset class="fset"><legend>Цена</legend>
      <div class="range" style="--a:${(S.pmin - PRICE_MIN) / (PRICE_MAX - PRICE_MIN) * 100}%;--b:${(S.pmax - PRICE_MIN) / (PRICE_MAX - PRICE_MIN) * 100}%">
        <input type="range" id="pmin" min="${PRICE_MIN}" max="${PRICE_MAX}" step="1000" value="${S.pmin}" aria-label="Цена от">
        <input type="range" id="pmax" min="${PRICE_MIN}" max="${PRICE_MAX}" step="1000" value="${S.pmax}" aria-label="Цена до">
      </div>
      <div class="range-v"><span id="pmin-v">${fmt(S.pmin)}</span><span id="pmax-v">${fmt(S.pmax)}</span></div>
      <div class="chips wrap">${[['до 15 000', PRICE_MIN, 15000], ['15–25 тыс.', 15000, 25000], ['от 25 000', 25000, PRICE_MAX]].map(([n, a, b]) => `<button class="chip sm${S.pmin === a && S.pmax === b ? ' on' : ''}" data-act="f-price" data-a="${a}" data-b="${b}">${n}</button>`).join('')}</div>
    </fieldset>
    <fieldset class="fset"><legend>Посадка</legend><div class="chips wrap">${FITS.map(f => `<button class="chip sm${S.fits.has(f) ? ' on' : ''}" data-act="f-fit" data-v="${f}" aria-pressed="${S.fits.has(f)}">${f}</button>`).join('')}</div></fieldset>
    <label class="switch"><input type="checkbox" id="f-stock" ${S.inStock ? 'checked' : ''}><span class="sw-track"></span>Только в наличии</label>`;
}
function renderActive(n) {
  const pills = [];
  if (S.q) pills.push(['q', '', `«${esc(S.q)}»`]);
  S.sizes.forEach(s => pills.push(['size', s, W_SIZES.includes(s) ? 'W' + s : s]));
  S.colors.forEach(c => pills.push(['color', c, COLORS[c].n]));
  S.fits.forEach(f => pills.push(['fit', f, f]));
  if (S.pmin > PRICE_MIN || S.pmax < PRICE_MAX) pills.push(['price', '', `${nf.format(S.pmin)}–${nf.format(S.pmax)} ₸`]);
  if (S.inStock) pills.push(['stock', '', 'В наличии']);
  $('#active').innerHTML = pills.map(([k, v, t]) => `<button class="pill" data-act="rm-filter" data-k="${k}" data-v="${esc(v)}" aria-label="Убрать фильтр ${t}">${t}${ic('close')}</button>`).join('') + (pills.length > 1 ? `<button class="pill ghost" data-act="reset">Сбросить всё</button>` : '');
  $('#active').hidden = !pills.length;
  $('#count').textContent = plural(n, 'товар', 'товара', 'товаров');
  const fc = activeFilterCount();
  $$('.f-badge').forEach(b => { b.textContent = fc; b.hidden = !fc; });
  $('#f-apply').textContent = n ? `Показать ${plural(n, 'товар', 'товара', 'товаров')}` : 'Ничего не найдено';
}

/* ================= Рендер: каталог ================= */
function cardHTML(p, i) {
  const c = cardColorOf(p), fav = S.favs.includes(p.id), r = ratingOf(p), cur = S.cur && S.cur.p.id === p.id;
  return `<article class="card${cur ? ' is-cur' : ''}" data-id="${p.id}" style="--i:${i}">
    <div class="card-media">
      <button class="card-open" data-act="open" data-id="${p.id}" aria-label="${esc(p.name)}, ${fmt(p.price)}">
        <span class="cm front">${pic(p, c, 'front', p.name + ', вид спереди')}</span>
        <span class="cm back" aria-hidden="true">${pic(p, c, 'back', '')}</span>
      </button>
      ${p.old ? `<span class="tag sale">−${Math.round((1 - p.price / p.old) * 100)}%</span>` : p.isNew ? '<span class="tag">Новинка</span>' : p.badge ? `<span class="tag">${p.badge}</span>` : ''}
      <button class="round fav-btn${fav ? ' on' : ''}" data-act="fav" data-id="${p.id}" aria-pressed="${fav}" aria-label="${fav ? 'Убрать из избранного' : 'В избранное'}: ${esc(p.name)}">${ic('heart')}</button>
      <button class="round quick-btn" data-act="quick" data-id="${p.id}" aria-label="Быстро добавить в корзину: ${esc(p.name)}" aria-expanded="false">${ic('plus')}</button>
      <div class="quick" role="group" aria-label="Выберите размер"></div>
    </div>
    <div class="card-body">
      <div class="card-name">${esc(p.name)}</div>
      <div class="card-row">
        <span class="card-price">${fmt(p.price)}${p.old ? ` <s>${fmt(p.old)}</s>` : ''}</span>
        ${r.n ? `<span class="card-rate">${ic('star')}${r.avg.toFixed(1)}</span>` : ''}
      </div>
      <div class="card-sw" role="group" aria-label="Цвета">${p.colors.map(k => `<button class="dot${k === c ? ' on' : ''}" style="--c:${COLORS[k].h}" data-act="card-color" data-id="${p.id}" data-c="${k}" aria-label="${COLORS[k].n}" aria-pressed="${k === c}"></button>`).join('')}</div>
    </div>
  </article>`;
}
function renderGrid(animate = true) {
  const list = filtered(), grid = $('#grid');
  if (!list.length) {
    const sug = PRODUCTS.slice().sort((a, b) => b.pop - a.pop).slice(0, 4);
    grid.innerHTML = `<div class="empty"><div class="empty-ic">${ic('search')}</div><b>Ничего не нашлось</b><p>Попробуйте другой запрос или ослабьте фильтры.</p><button class="btn" data-act="reset">Сбросить фильтры</button></div>` + sug.map(cardHTML).join('');
  } else grid.innerHTML = list.map(cardHTML).join('');
  grid.classList.toggle('anim', animate && !reduced.matches);
  renderActive(list.length);
}
function updateCard(id) {
  const el = $(`.card[data-id="${id}"]`); if (!el) return;
  const p = byId(id), c = cardColorOf(p);
  $('.cm.front', el).innerHTML = pic(p, c, 'front', p.name + ', вид спереди');
  $('.cm.back', el).innerHTML = pic(p, c, 'back', '');
  $$('.dot', el).forEach(d => { const on = d.dataset.c === c; d.classList.toggle('on', on); d.setAttribute('aria-pressed', on); });
  el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap');
}

/* ================= Bento-обложка ================= */
function renderHero() {
  const h = byId('hoodie-heavy'), j = byId('jeans-straight'), b = byId('bomber-ma1');
  $('#hero').innerHTML = `
    <button class="b tile t-feature" data-act="open" data-id="${h.id}">
      <span class="t-copy"><span class="eyebrow">Новая коллекция · Зима 2026</span><span class="t-title">${esc(h.name)}</span><span class="t-sub">Плотный футер 460 г/м², спущенное плечо</span><span class="t-cta">Смотреть · ${fmt(h.price)} ${ic('next')}</span></span>
      <span class="t-art">${pic(h, 'black', 'front', h.name)}</span>
    </button>
    <button class="b tile t-small" data-act="go-new"><span class="t-art sm">${pic(j, 'indigo', 'front', '')}</span><span class="t-copy"><span class="eyebrow">${ic('sparkle')}Новинки</span><span class="t-title sm">${PRODUCTS.filter(p => p.isNew).length} модели</span></span></button>
    <button class="b tile t-small" data-act="open" data-id="${b.id}"><span class="t-art sm">${pic(b, 'olive', 'front', '')}</span><span class="t-copy"><span class="eyebrow sale-t">−${Math.round((1 - b.price / b.old) * 100)}%</span><span class="t-title sm">Бомбер MA-1</span></span></button>
    <a class="b tile t-wa" href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener"><span class="t-ic">${ic('wa')}</span><span class="t-copy"><span class="eyebrow">Заказ в WhatsApp</span><span class="t-title sm">${CONFIG.whatsappLabel}</span><span class="t-sub">Без регистрации — корзина уходит готовым сообщением</span></span></a>
    <a class="b tile t-ig" href="${CONFIG.instagram}" target="_blank" rel="noopener"><span class="t-ic">${ic('ig')}</span><span class="t-copy"><span class="eyebrow">Instagram</span><span class="t-title sm">${CONFIG.instagramHandle}</span></span></a>`;
}

/* ================= Просмотр товара ================= */
const pv = () => $('#pv');
function openProduct(id, opts = {}) {
  const p = byId(id); if (!p) return;
  const prevId = S.cur && S.cur.p.id;
  const color = opts.color || (S.cur && S.cur.p.id === id ? S.cur.color : cardColorOf(p));
  S.cur = { p, color, size: p.sizes.length === 1 ? p.sizes[0] : null, view: 0 };
  const rec = recommend(p); if (rec && stock(p, color, rec) > 0) S.cur.size = rec;
  renderPV();
  $$('.card.is-cur').forEach(c => c.classList.remove('is-cur'));
  const card = $(`.card[data-id="${id}"]`); if (card) card.classList.add('is-cur');
  if (isDesk()) {
    history.replaceState(history.state, '', '#' + id);
    $('#pv .pv-scroll').scrollTop = 0;
    if (!opts.silent) { const r = pv().getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .5) pv().scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' }); }
  } else if (!opts.silent) {
    if (stack.includes('pv')) { history.replaceState(history.state, '', '#' + id); $('#pv .pv-scroll').scrollTop = 0; }
    else openOv('pv', '#' + id);
  }
  if (prevId !== id) pv().classList.remove('in'), void pv().offsetWidth, pv().classList.add('in');
}
function renderPV() {
  const { p, color } = S.cur, r = ratingOf(p), fav = S.favs.includes(p.id), m = measures(p);
  const sale = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  pv().setAttribute('aria-label', 'Товар: ' + p.name);
  pv().innerHTML = `
  <div class="pv-head">
    <button class="round" data-act="pv-close" aria-label="Закрыть">${ic('back')}</button>
    <span class="pv-head-t">${esc(p.name)}</span>
    <button class="round" data-act="share" aria-label="Поделиться">${ic('share')}</button>
  </div>
  <div class="pv-scroll">
    <div class="pv-grid">
      <section class="b b-stage" aria-label="Галерея">
        <div class="stage">
          <div class="stage-top">
            <span class="tag-row">${p.isNew ? '<span class="tag">Новинка</span>' : ''}${sale ? `<span class="tag sale">−${sale}%</span>` : ''}<span class="tag light" id="view-name" aria-live="polite">${VIEWS[0].n}</span></span>
            <span class="stage-acts"><button class="round only-desk" data-act="share" aria-label="Поделиться">${ic('share')}</button><button class="round fav-btn${fav ? ' on' : ''}" data-act="fav" data-id="${p.id}" aria-pressed="${fav}" aria-label="${fav ? 'Убрать из избранного' : 'В избранное'}">${ic('heart')}</button></span>
          </div>
          <div class="slides" id="slides" tabindex="0" aria-label="Виды товара. Листайте влево и вправо">${VIEWS.map((v, i) => `<div class="slide" data-i="${i}" role="group" aria-roledescription="слайд" aria-label="${v.n}"><div class="zoomable">${pic(p, color, v.k, p.name + ', ' + v.n.toLowerCase())}</div></div>`).join('')}</div>
          <button class="round nav prev" data-act="slide" data-d="-1" aria-label="Предыдущий вид">${ic('back')}</button>
          <button class="round nav next" data-act="slide" data-d="1" aria-label="Следующий вид">${ic('next')}</button>
          <span class="zoom-hint">Нажмите, чтобы приблизить</span>
        </div>
        <div class="thumbs" role="tablist" aria-label="Ракурсы">${VIEWS.map((v, i) => `<button class="th${i === 0 ? ' on' : ''}" role="tab" aria-selected="${i === 0}" data-act="view" data-i="${i}"><span class="th-img">${pic(p, color, v.k, '')}</span><span class="th-n">${v.n}</span></button>`).join('')}</div>
      </section>

      <section class="b b-info">
        <div class="crumbs"><button class="link-plain" data-act="cat" data-id="${p.cat}">${catName(p.cat)}</button><span>·</span><span>${FITS[p.fs - 1]} посадка</span></div>
        <h1 class="pv-title">${esc(p.name)}</h1>
        ${r.n ? `<button class="rating" data-act="to-reviews">${stars(r.avg)}<b>${r.avg.toFixed(1)}</b><span>${plural(r.n, 'отзыв', 'отзыва', 'отзывов')}</span></button>` : ''}
        <div class="price-row"><span class="price">${fmt(p.price)}</span>${p.old ? `<s>${fmt(p.old)}</s><span class="tag sale">−${sale}%</span>` : ''}</div>
        <p class="muted small">${esc(p.desc)}</p>
      </section>

      <section class="b b-opts" id="opts">
        <div class="opt-h"><span>Цвет</span><b id="color-name">${COLORS[color].n}</b></div>
        <div class="swatches" role="radiogroup" aria-label="Цвет">${p.colors.map(k => `<button class="sw${k === color ? ' on' : ''}" role="radio" aria-checked="${k === color}" data-act="color" data-c="${k}" aria-label="${COLORS[k].n}"><span class="sw-img">${pic(p, k, 'front', '')}</span><i style="--c:${COLORS[k].h}"></i></button>`).join('')}</div>
        <div class="opt-h"><span>Размер</span>${m ? `<button class="link-plain" data-act="to-fit">${ic('ruler')}Таблица размеров</button>` : ''}</div>
        <div id="sizes"></div>
        ${isAcc(p) ? '' : `<details class="advisor" id="advisor"${S.body.h ? ' open' : ''}><summary>${ic('sparkle')}Подобрать размер по росту и весу</summary>
          <div class="adv-row"><label>Рост, см<input type="number" inputmode="numeric" id="adv-h" min="150" max="210" value="${esc(S.body.h)}" placeholder="180"></label><label>Вес, кг<input type="number" inputmode="numeric" id="adv-w" min="45" max="150" value="${esc(S.body.w)}" placeholder="75"></label></div>
          <p class="adv-out" id="adv-out" aria-live="polite"></p></details>`}
      </section>

      <section class="b b-fit" id="fit">
        <h2 class="bh">Посадка и размеры</h2>
        <div class="fitbar" role="img" aria-label="Посадка: ${FITS[p.fs - 1]}"><div class="fb-track">${FITS.map((f, i) => `<span class="${i + 1 === p.fs ? 'on' : ''}"></span>`).join('')}</div><div class="fb-lab"><span>Слим</span><b>${FITS[p.fs - 1]}</b><span>Широкая</span></div></div>
        <p class="muted small">${isAcc(p) ? esc(p.acc) : `Рост модели 185 см, на ней ${isBottom(p) ? 'W32' : 'размер M'}. ${p.fs >= 4 ? 'Модель задумана свободной — для более собранной посадки возьмите на размер меньше.' : p.fs === 1 ? 'Плотно садится по фигуре — если между размерами, берите больший.' : 'Соответствует размерной сетке.'}`}</p>
        ${m ? `<div class="table-wrap"><table class="mtable"><caption class="sr">Замеры изделия, см</caption><thead><tr><th scope="col">Размер</th>${m.head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${m.rows.map(rw => `<tr data-s="${rw[0]}"><th scope="row">${W_SIZES.includes(rw[0]) ? 'W' + rw[0] : rw[0]}</th>${rw.slice(1).map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="muted xs">Замеры изделия в см, в разложенном виде. Допуск ±1 см.</p>` : ''}
      </section>

      <section class="b b-about">
        <h2 class="bh">О товаре</h2>
        <ul class="ticks">${p.details.map(d => `<li>${ic('check')}${esc(d)}</li>`).join('')}</ul>
        <dl class="spec"><div><dt>Состав</dt><dd>${esc(p.material)}</dd></div><div><dt>Уход</dt><dd>${esc(p.care)}</dd></div></dl>
      </section>

      <section class="b b-rev" id="reviews"></section>

      <section class="b b-rel"><h2 class="bh">С этим носят</h2><div class="rel" id="rel"></div></section>
    </div>
  </div>
  <div class="pv-buy" id="buy"></div>`;
  renderSizes(); renderAdvisor(); renderReviews(); renderRelated(); renderBuy(); bindSlides();
}
function setColor(k) {
  const { p } = S.cur; if (k === S.cur.color) return;
  S.cur.color = k;
  if (S.cur.size && !stock(p, k, S.cur.size)) S.cur.size = null;
  $$('#slides .zoomable').forEach((z, i) => { z.innerHTML = pic(p, k, VIEWS[i].k, p.name + ', ' + VIEWS[i].n.toLowerCase()); });
  $$('.thumbs .th-img').forEach((z, i) => { z.innerHTML = pic(p, k, VIEWS[i].k, ''); });
  $$('.swatches .sw').forEach(b => { const on = b.dataset.c === k; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
  $('#color-name').textContent = COLORS[k].n;
  const st = $('.stage'); st.classList.remove('swap'); void st.offsetWidth; st.classList.add('swap');
  S.cardColor[p.id] = k; updateCard(p.id);
  renderSizes(); renderBuy();
}
function renderSizes() {
  const { p, color, size } = S.cur, rec = recommend(p);
  $('#sizes').innerHTML = `<div class="sizes" role="radiogroup" aria-label="Размер">${p.sizes.map(s => {
    const n = stock(p, color, s);
    return `<button class="size${s === size ? ' on' : ''}${s === rec ? ' rec' : ''}" role="radio" aria-checked="${s === size}" data-act="size" data-s="${s}" ${n ? '' : 'disabled'} aria-label="${s}${n ? (n <= 2 ? ', осталось ' + n : '') : ', нет в наличии'}${s === rec ? ', рекомендуем' : ''}">${s === 'ONE SIZE' ? 'One size' : s}${n && n <= 2 ? '<i class="low"></i>' : ''}</button>`;
  }).join('')}</div>
  <p class="stock-line" aria-live="polite">${size ? (() => { const n = stock(p, color, size); return n <= 2 ? `<span class="warn">●</span> Осталось ${plural(n, 'штука', 'штуки', 'штук')} — ${COLORS[color].n.toLowerCase()}, ${size}` : `<span class="ok">●</span> В наличии — ${COLORS[color].n.toLowerCase()}, ${size}`; })() : `<span class="muted">Выберите размер${rec ? ` · вам подойдёт <b>${rec}</b>` : ''}</span>`}</p>`;
  $$('.mtable tbody tr').forEach(tr => tr.classList.toggle('on', tr.dataset.s === size));
}
function recommend(p) {
  const h = +S.body.h, w = +S.body.w;
  if (!h || !w || isAcc(p)) return null;
  if (isBottom(p) && p.type !== 'shorts') { const t = [63, 72, 82, 93]; let i = t.findIndex(x => w < x); if (i < 0) i = 4; return W_SIZES[i]; }
  let i = [60, 68, 77, 87, 98].findIndex(x => w < x); if (i < 0) i = 5;
  if (h >= 190) i++; if (h <= 165) i--;
  if (p.fs >= 4 && w < 90) i--;
  if (p.type === 'shorts') return p.sizes[Math.max(0, Math.min(3, i - 1))];
  return TOP_SIZES[Math.max(0, Math.min(5, i))];
}
function renderAdvisor() {
  const out = $('#adv-out'); if (!out) return;
  const rec = recommend(S.cur.p);
  out.innerHTML = rec ? `Рекомендуем <b>${W_SIZES.includes(rec) ? 'W' + rec : rec}</b>${S.cur.p.fs >= 4 ? ' — с учётом свободного кроя' : ''}. ${S.cur.size !== rec ? `<button class="link-plain" data-act="size" data-s="${rec}">Выбрать</button>` : ''}` : 'Укажите рост и вес — подскажем размер для всех вещей.';
}
function renderBuy() {
  const { p, color, size } = S.cur, fav = S.favs.includes(p.id);
  const inCart = S.cart.find(i => i.id === p.id && i.color === color && i.size === size);
  $('#buy').innerHTML = `<button class="round big fav-btn${fav ? ' on' : ''}" data-act="fav" data-id="${p.id}" aria-pressed="${fav}" aria-label="${fav ? 'Убрать из избранного' : 'В избранное'}">${ic('heart')}</button>
    <button class="btn primary grow" data-act="add" ${size ? '' : 'aria-disabled="true"'}>${size ? (inCart ? `${ic('check')}В корзине · добавить ещё` : `${ic('bag')}В корзину · ${fmt(p.price)}`) : 'Выберите размер'}</button>
    <a class="round big wa" href="${waProductLink()}" target="_blank" rel="noopener" aria-label="Спросить про товар в WhatsApp">${ic('wa')}</a>`;
}
function waProductLink() {
  const { p, color, size } = S.cur;
  const t = `Здравствуйте! Интересует ${p.name} (${COLORS[color].n}${size ? ', размер ' + size : ''}) — ${fmt(p.price)}.\n${location.origin && location.origin !== 'null' ? location.href.split('#')[0] + '#' + p.id : ''}`;
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t.trim())}`;
}
function renderReviews(showAll = false) {
  const p = S.cur.p, list = reviewsOf(p), r = ratingOf(p);
  const fitC = [0, 0, 0]; list.forEach(x => fitC[x.fit]++);
  const tot = list.length || 1, shown = showAll ? list : list.slice(0, 2);
  $('#reviews').innerHTML = `
    <div class="rev-h"><h2 class="bh">Отзывы${CONFIG.demoReviews ? ' <span class="demo">образцы</span>' : ''}</h2><button class="btn sm" data-act="rev-form">Написать отзыв</button></div>
    ${list.length ? `<div class="rev-sum">
      <div class="rev-score"><b>${r.avg.toFixed(1)}</b>${stars(r.avg)}<span class="muted xs">${plural(r.n, 'отзыв', 'отзыва', 'отзывов')}</span></div>
      <div class="rev-fit">${FIT_FB.map((f, i) => `<div class="rf"><span>${f}</span><span class="bar"><i style="width:${Math.round(fitC[i] / tot * 100)}%"></i></span><span class="xs muted">${Math.round(fitC[i] / tot * 100)}%</span></div>`).join('')}</div>
    </div>` : '<p class="muted small">Отзывов пока нет — расскажите, как сел размер.</p>'}
    <form class="rev-form" id="rev-form" hidden>
      <div class="rate-in" role="radiogroup" aria-label="Оценка">${[1, 2, 3, 4, 5].map(i => `<label><input type="radio" name="rt" value="${i}" ${i === 5 ? 'checked' : ''}><span aria-hidden="true">${ic('star')}</span><span class="sr">${i}</span></label>`).join('')}</div>
      <div class="adv-row"><label>Имя<input name="name" required maxlength="30" autocomplete="given-name"></label><label>Размер<select name="size">${p.sizes.map(s => `<option>${s}</option>`).join('')}</select></label></div>
      <fieldset class="seg"><legend class="sr">Как сел размер</legend>${FIT_FB.map((f, i) => `<label><input type="radio" name="fit" value="${i}" ${i === 1 ? 'checked' : ''}><span>${f}</span></label>`).join('')}</fieldset>
      <label>Отзыв<textarea name="text" rows="3" required maxlength="600" placeholder="Качество, посадка, как ведёт себя после стирки"></textarea></label>
      <button class="btn primary" type="submit">Опубликовать</button>
    </form>
    <ul class="rev-list">${shown.map(x => `<li class="rev"><div class="rev-top"><b>${esc(x.name)}</b>${stars(x.rating, 'sm')}<span class="muted xs">${esc(x.date)}</span></div><p>${esc(x.text)}</p><div class="rev-meta"><span>Размер ${esc(x.size)}</span><span>${FIT_FB[x.fit]}</span>${x.mine ? '<span>Ваш отзыв</span>' : ''}</div></li>`).join('')}</ul>
    ${list.length > 2 && !showAll ? `<button class="btn sm ghost wide" data-act="rev-all">Показать все ${plural(list.length, 'отзыв', 'отзыва', 'отзывов')}</button>` : ''}`;
}
function renderRelated() {
  const p = S.cur.p;
  const pairs = { tops: ['pants', 'outer', 'acc'], outer: ['tees', 'hoodies', 'pants'], pants: ['tees', 'hoodies', 'shirts'], acc: ['tees', 'hoodies', 'pants'] };
  const want = pairs[isBottom(p) ? 'pants' : isAcc(p) ? 'acc' : p.cat === 'outer' ? 'outer' : 'tops'];
  const rel = PRODUCTS.filter(x => x.id !== p.id && want.includes(x.cat)).sort((a, b) => b.pop - a.pop).slice(0, 6);
  $('#rel').innerHTML = rel.map(x => `<button class="rel-i" data-act="open" data-id="${x.id}"><span class="rel-img">${pic(x, x.colors[0], 'front', '')}</span><span class="rel-n">${esc(x.name)}</span><span class="rel-p">${fmt(x.price)}</span></button>`).join('');
}

/* ---------- галерея: листание, миниатюры, увеличение ---------- */
function bindSlides() {
  const sl = $('#slides'); let t;
  sl.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => setView(Math.round(sl.scrollLeft / sl.clientWidth), false), 60); }, { passive: true });
  sl.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); goView(S.cur.view + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); goView(S.cur.view - 1); } });
  sl.addEventListener('click', e => {
    const z = e.target.closest('.zoomable'); if (!z) return;
    const r = z.getBoundingClientRect();
    z.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
    z.classList.toggle('zoomed');
  });
  sl.addEventListener('pointermove', e => {
    const z = e.target.closest('.zoomable.zoomed'); if (!z || e.pointerType !== 'mouse') return;
    const r = z.getBoundingClientRect();
    z.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
  });
}
function goView(i) {
  i = (i + VIEWS.length) % VIEWS.length;
  const sl = $('#slides'); sl.scrollTo({ left: i * sl.clientWidth, behavior: reduced.matches ? 'auto' : 'smooth' });
  setView(i, true);
}
function setView(i, fromUser) {
  if (!S.cur || i === S.cur.view && !fromUser) return;
  S.cur.view = i;
  $$('.thumbs .th').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); });
  $('#view-name').textContent = VIEWS[i].n;
  $$('#slides .zoomable.zoomed').forEach(z => z.classList.remove('zoomed'));
  const th = $$('.thumbs .th')[i]; if (th) th.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
}

/* ================= Избранное и корзина ================= */
function toggleFav(id) {
  const i = S.favs.indexOf(id), on = i < 0;
  on ? S.favs.unshift(id) : S.favs.splice(i, 1);
  store.set('favs', S.favs);
  $$(`.fav-btn[data-id="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? 'Убрать из избранного' : 'В избранное') + (b.closest('.card') ? ': ' + byId(id).name : '')); if (on) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } });
  renderFavs(); badges('fav');
  toast(on ? 'Добавлено в избранное' : 'Убрано из избранного', on ? { t: 'Открыть', act: 'open-favs' } : null);
}
function addToCart(id, color, size, qty = 1) {
  const p = byId(id), max = stock(p, color, size);
  const it = S.cart.find(i => i.id === id && i.color === color && i.size === size);
  if (it) { if (it.qty >= max) { toast(`Больше нет в наличии: ${size}`); return; } it.qty += qty; }
  else S.cart.unshift({ id, color, size, qty });
  S.sent = false; saveCart(); badges('cart');
  toast(`${p.name} · ${COLORS[color].n}, ${size === 'ONE SIZE' ? 'one size' : size} — в корзине`, { t: 'Корзина', act: 'open-cart' });
}
function saveCart() { store.set('cart', S.cart); renderCart(); if (S.cur) renderBuy(); }
const cartCount = () => S.cart.reduce((a, b) => a + b.qty, 0);
const cartSum = () => S.cart.reduce((a, b) => a + byId(b.id).price * b.qty, 0);
function badges(which) {
  const c = cartCount(), f = S.favs.length;
  $$('[data-badge="cart"]').forEach(b => { b.textContent = c; b.hidden = !c; if (which === 'cart') { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } });
  $$('[data-badge="fav"]').forEach(b => { b.textContent = f; b.hidden = !f; if (which === 'fav') { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } });
}
function renderCart() {
  const body = $('#cart-body'), n = cartCount();
  $('#cart-title-n').textContent = n ? plural(n, 'вещь', 'вещи', 'вещей') : '';
  if (S.sent) {
    body.innerHTML = `<div class="done"><div class="done-ic">${ic('check')}</div><b>Заказ сформирован</b><p class="muted small">Мы открыли WhatsApp с готовым сообщением. Отправьте его — менеджер подтвердит наличие, доставку и оплату.</p>
      <a class="btn primary wide" href="${waOrderLink()}" target="_blank" rel="noopener">${ic('wa')}Открыть WhatsApp ещё раз</a>
      <button class="btn wide" data-act="cart-clear">Очистить корзину</button><button class="btn ghost wide" data-act="close-top">Продолжить покупки</button></div>`;
    return;
  }
  if (!S.cart.length) {
    const sug = PRODUCTS.slice().sort((a, b) => b.pop - a.pop).slice(0, 4);
    body.innerHTML = `<div class="empty in-drawer"><div class="empty-ic">${ic('bag')}</div><b>Корзина пуста</b><p class="muted small">Выберите вещь, цвет и размер — заказ отправится в WhatsApp.</p></div><h3 class="bh">Популярное</h3><div class="mini-grid">${sug.map(miniCard).join('')}</div>`;
    return;
  }
  const f = S.form;
  body.innerHTML = `<ul class="lines">${S.cart.map((it, i) => { const p = byId(it.id), max = stock(p, it.color, it.size); return `<li class="line">
      <button class="line-img" data-act="open" data-id="${p.id}" data-c="${it.color}" aria-label="Открыть ${esc(p.name)}">${pic(p, it.color, 'front', '')}</button>
      <div class="line-main"><b>${esc(p.name)}</b><span class="muted xs">${COLORS[it.color].n} · ${it.size === 'ONE SIZE' ? 'One size' : 'Размер ' + it.size}</span>
        <div class="qty"><button class="round sm" data-act="qty" data-i="${i}" data-d="-1" aria-label="Меньше" ${it.qty <= 1 ? 'disabled' : ''}>${ic('minus')}</button><output aria-live="polite">${it.qty}</output><button class="round sm" data-act="qty" data-i="${i}" data-d="1" aria-label="Больше" ${it.qty >= max ? 'disabled' : ''}>${ic('plus')}</button></div></div>
      <div class="line-end"><b>${fmt(p.price * it.qty)}</b><button class="round sm ghost" data-act="rm" data-i="${i}" aria-label="Удалить ${esc(p.name)}">${ic('trash')}</button></div></li>`; }).join('')}</ul>
    <div class="sum"><div><span>Товары, ${plural(n, 'шт.', 'шт.', 'шт.')}</span><span>${fmt(cartSum())}</span></div><div><span>Доставка</span><span class="muted">уточним в WhatsApp</span></div><div class="total"><span>Итого</span><b>${fmt(cartSum())}</b></div></div>
    <form class="checkout" id="checkout" novalidate>
      <h3 class="bh">Получатель</h3>
      <label>Имя<input name="name" required autocomplete="name" value="${esc(f.name)}" placeholder="Как к вам обращаться"></label>
      <label>Телефон<input name="phone" type="tel" required autocomplete="tel" inputmode="tel" value="${esc(f.phone)}" placeholder="+7 7__ ___ __ __"></label>
      <fieldset class="seg"><legend>Получение</legend>${[['courier', 'Курьер'], ['kz', 'По Казахстану'], ['pickup', 'Самовывоз']].map(([v, t]) => `<label><input type="radio" name="method" value="${v}" ${f.method === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
      <div class="addr" ${f.method === 'pickup' ? 'hidden' : ''}><label>Город<input name="city" autocomplete="address-level2" value="${esc(f.city)}"></label><label>Адрес<input name="addr" autocomplete="street-address" value="${esc(f.addr)}" placeholder="Улица, дом, квартира"></label></div>
      <label>Комментарий<textarea name="note" rows="2" placeholder="Удобное время, вопросы по размеру">${esc(f.note)}</textarea></label>
      <p class="form-err" id="form-err" role="alert"></p>
    </form>`;
}
function miniCard(p) { return `<button class="mini" data-act="open" data-id="${p.id}"><span class="mini-img">${pic(p, p.colors[0], 'front', '')}</span><span class="mini-n">${esc(p.name)}</span><span class="mini-p">${fmt(p.price)}</span></button>`; }
function cartFoot() {
  syncOrderLink();
  $('#cart-foot').hidden = !S.cart.length || S.sent;
  $('#cart-foot-sum').textContent = fmt(cartSum());
}
function waOrderText() {
  const f = S.form, M = { courier: 'Курьер по городу', kz: 'Доставка по Казахстану', pickup: 'Самовывоз' };
  const lines = S.cart.map((it, i) => { const p = byId(it.id); return `${i + 1}. ${p.name} — ${COLORS[it.color].n}, ${it.size === 'ONE SIZE' ? 'one size' : 'размер ' + it.size} × ${it.qty} = ${fmt(p.price * it.qty)}`; });
  return ['Здравствуйте! Новый заказ с сайта KRU:', '', ...lines, '', `Итого: ${fmt(cartSum())}`, '', `Имя: ${f.name}`, `Телефон: ${f.phone}`, `Получение: ${M[f.method]}`, f.method !== 'pickup' && (f.city || f.addr) ? `Адрес: ${[f.city, f.addr].filter(Boolean).join(', ')}` : '', f.note ? `Комментарий: ${f.note}` : ''].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n').replace(/ /g, ' ').trim();
}
const waOrderLink = () => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(waOrderText())}`;
function validate(show) {
  readForm();
  const fm = $('#checkout'), err = [];
  if (!S.form.name.trim()) err.push('name');
  if (S.form.phone.replace(/\D/g, '').length < 10) err.push('phone');
  if (S.form.method !== 'pickup' && !S.form.addr.trim()) err.push('addr');
  if (show && fm) {
    const N = { name: 'имя', phone: 'телефон', addr: 'адрес' };
    $$('input', fm).forEach(i => i.removeAttribute('aria-invalid'));
    err.forEach(n => fm.elements[n].setAttribute('aria-invalid', 'true'));
    $('#form-err').textContent = err.length ? 'Заполните: ' + err.map(n => N[n]).join(', ') + '.' : '';
    if (err.length) fm.elements[err[0]].focus();
  }
  return !err.length;
}
function syncOrderLink() { const a = $('#cart-foot-btn'); if (a) a.href = S.cart.length ? waOrderLink() : `https://wa.me/${CONFIG.whatsapp}`; }
// Кнопка оформления — обычная ссылка на wa.me с готовым текстом: её не блокируют браузеры и встроенные окна.
function checkout(e) {
  if (!$('#checkout') || !validate(true)) { if (e) e.preventDefault(); return; }
  syncOrderLink();
  setTimeout(() => { S.sent = true; renderCart(); cartFoot(); }, 300);
}
function readForm() {
  const fm = $('#checkout'); if (!fm) return;
  const e = fm.elements;
  S.form = { name: e.name.value, phone: e.phone.value, method: (fm.querySelector('[name=method]:checked') || {}).value || 'courier', city: e.city.value, addr: e.addr.value, note: e.note.value };
  store.set('form', S.form); syncOrderLink();
}
function renderFavs() {
  const body = $('#favs-body');
  $('#favs-title-n').textContent = S.favs.length ? plural(S.favs.length, 'вещь', 'вещи', 'вещей') : '';
  body.innerHTML = S.favs.length ? `<div class="mini-grid">${S.favs.map(id => byId(id)).filter(Boolean).map(p => `<div class="mini-wrap">${miniCard(p)}<button class="round sm fav-btn on" data-act="fav" data-id="${p.id}" aria-pressed="true" aria-label="Убрать из избранного: ${esc(p.name)}">${ic('heart')}</button></div>`).join('')}</div>`
    : `<div class="empty in-drawer"><div class="empty-ic">${ic('heart')}</div><b>Здесь пока пусто</b><p class="muted small">Нажмите на сердечко у товара, чтобы сохранить его. Избранное синхронизируется между вкладками.</p></div><h3 class="bh">Вам может понравиться</h3><div class="mini-grid">${PRODUCTS.filter(p => p.isNew).slice(0, 4).map(miniCard).join('')}</div>`;
}

/* ================= Быстрое добавление на карточке ================= */
function openQuick(id) {
  closeQuick();
  const card = $(`.card[data-id="${id}"]`), p = byId(id), c = cardColorOf(p);
  if (p.sizes.length === 1) { addToCart(id, c, p.sizes[0]); return; }
  const q = $('.quick', card), rec = recommend(p);
  q.innerHTML = `<span class="q-h">${COLORS[c].n} · размер</span><div class="q-sizes">${p.sizes.map(s => { const n = stock(p, c, s); return `<button class="size sm${s === rec ? ' rec' : ''}" data-act="quick-size" data-id="${id}" data-s="${s}" ${n ? '' : 'disabled'}>${s}</button>`; }).join('')}</div>`;
  card.classList.add('q-open'); $('.quick-btn', card).setAttribute('aria-expanded', 'true');
  const first = $('.q-sizes button:not([disabled])', q); if (first) first.focus({ preventScroll: true });
}
function closeQuick() { $$('.card.q-open').forEach(c => { c.classList.remove('q-open'); $('.quick-btn', c).setAttribute('aria-expanded', 'false'); }); }

/* ================= Поиск: подсказки ================= */
let sugIdx = -1;
function renderSuggest() {
  const inp = $('#q'), box = $('#suggest'), v = inp.value.trim();
  let html = '';
  if (!v) {
    const pop = ['худи', 'джинсы', 'оверсайз', 'чёрная футболка', 'до 15000', 'бомбер'];
    html += S.recent.length ? `<div class="sg-sec"><div class="sg-h">Недавние<button class="link-plain xs" data-act="clear-recent">Очистить</button></div><div class="chips wrap">${S.recent.map(r => `<button class="chip sm" role="option" data-act="sg-q" data-q="${esc(r)}">${esc(r)}</button>`).join('')}</div></div>` : '';
    html += `<div class="sg-sec"><div class="sg-h">Часто ищут</div><div class="chips wrap">${pop.map(r => `<button class="chip sm" role="option" data-act="sg-q" data-q="${r}">${r}</button>`).join('')}</div></div>`;
  } else {
    const { res, fixed } = searchProducts(v);
    const cats = CATS.filter(c => c.id !== 'all' && norm(c.n).includes(norm(fixed || v).split(' ')[0]));
    if (fixed) html += `<div class="sg-fix">Показаны результаты для «${esc(fixed)}»</div>`;
    if (cats.length) html += `<div class="sg-sec">${cats.map(c => `<button class="sg-row cat" role="option" data-act="cat" data-id="${c.id}">${ic('grid')}<span>${c.n}</span></button>`).join('')}</div>`;
    html += res.length ? `<div class="sg-sec">${res.slice(0, 5).map(r => `<button class="sg-row" role="option" data-act="open" data-id="${r.p.id}"${r.color ? ` data-c="${r.color}"` : ''}><span class="sg-img">${pic(r.p, r.color || r.p.colors[0], 'front', '')}</span><span class="sg-t"><b>${esc(r.p.name)}</b><span class="muted xs">${catName(r.p.cat)}${r.color ? ' · ' + COLORS[r.color].n : ''}</span></span><span class="sg-p">${fmt(r.p.price)}</span></button>`).join('')}</div>
      <button class="sg-all" role="option" data-act="sg-q" data-q="${esc(v)}">Все результаты · ${res.length}${ic('next')}</button>`
      : `<div class="sg-none">По запросу «${esc(v)}» ничего нет. Попробуйте «худи», «чёрные джинсы» или «до 20000».</div>`;
  }
  box.innerHTML = html; sugIdx = -1;
  openSuggest(true);
}
function openSuggest(on) { $('#suggest').hidden = !on; $('#q').setAttribute('aria-expanded', on); $('.search').classList.toggle('open', on); }
function applySearch(q) {
  q = q.trim(); S.q = q; $('#q').value = q; openSuggest(false); $('#q').blur();
  if (q) { S.recent = [q, ...S.recent.filter(r => r !== q)].slice(0, 6); store.set('recent', S.recent); }
  S.cardColor = {}; renderGrid(); toCatalog();
}
function toCatalog() { const el = $('#catalog'); const y = el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head')) || 64) - 8; scrollTo({ top: y, behavior: reduced.matches ? 'auto' : 'smooth' }); }

/* ================= Слои: шторка товара, корзина, избранное, фильтры ================= */
const stack = []; let skipPop = 0, lastFocus = [];
const ovEl = n => ({ pv: $('#pv'), cart: $('#cart'), favs: $('#favs'), filters: $('#filters') }[n]);
function openOv(name, hash) {
  if (stack.includes(name)) return;
  if (name !== 'pv') stack.filter(n => n !== 'pv').forEach(n => closeOv(n));
  stack.push(name); lastFocus.push(document.activeElement);
  const el = ovEl(name); el.classList.add('open'); el.removeAttribute('inert'); el.setAttribute('aria-modal', 'true'); el.setAttribute('role', 'dialog');
  document.documentElement.classList.add('locked'); $('#scrim').classList.add('on');
  history.pushState({ ov: name }, '', hash || location.hash || '#');
  requestAnimationFrame(() => { const f = el.querySelector('[data-autofocus]') || el.querySelector('button, [href], input, [tabindex="0"]'); if (f) f.focus({ preventScroll: true }); });
  if (name === 'cart') { renderCart(); cartFoot(); }
}
function closeOv(name, fromPop) {
  const i = stack.indexOf(name); if (i < 0) return;
  stack.splice(i, 1);
  const el = ovEl(name); el.classList.remove('open'); el.removeAttribute('aria-modal');
  if (!(name === 'pv' && isDesk()) && !(name === 'filters' && isDesk())) el.setAttribute('inert', '');
  if (!stack.length) { document.documentElement.classList.remove('locked'); $('#scrim').classList.remove('on'); }
  if (name === 'pv' && !isDesk()) history.replaceState(history.state, '', location.pathname + location.search);
  if (!fromPop) { skipPop++; history.back(); }
  const f = lastFocus.splice(i, 1)[0]; if (f && f.focus && document.contains(f)) f.focus({ preventScroll: true });
}
const closeTop = () => { if (stack.length) closeOv(stack[stack.length - 1]); };
addEventListener('popstate', () => {
  if (skipPop) { skipPop--; return; }
  if (stack.length) closeOv(stack[stack.length - 1], true);
  else { const id = location.hash.slice(1); if (byId(id)) openProduct(id); }
});
function syncLayout() {
  const d = isDesk();
  ['pv', 'filters'].forEach(n => {
    const el = ovEl(n);
    if (d) { if (stack.includes(n)) { stack.splice(stack.indexOf(n), 1); el.classList.remove('open'); } el.removeAttribute('inert'); el.removeAttribute('aria-modal'); el.removeAttribute('role'); }
    else if (!stack.includes(n)) el.setAttribute('inert', '');
  });
  if (!stack.length) { document.documentElement.classList.remove('locked'); $('#scrim').classList.remove('on'); }
  if (d && !S.cur) openProduct(location.hash.slice(1) && byId(location.hash.slice(1)) ? location.hash.slice(1) : 'hoodie-heavy', { silent: true });
}
deskMQ.addEventListener('change', syncLayout);

/* ---------- уведомления ---------- */
let toastT;
function toast(msg, action) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button class="link-plain" data-act="${action.act}">${action.t}</button>` : ''}`;
  t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200);
}

/* ================= События ================= */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]');
  if (!e.target.closest('.card.q-open .quick, .quick-btn')) closeQuick();
  if (!e.target.closest('.search')) openSuggest(false);
  if (!a) return;
  const act = a.dataset.act, id = a.dataset.id;
  if (a.getAttribute('href') === '#') e.preventDefault();
  switch (act) {
    case 'open': e.preventDefault(); openSuggest(false); if (stack.includes('cart') || stack.includes('favs')) { stack.filter(n => n !== 'pv').forEach(n => closeOv(n)); } openProduct(id, { color: a.dataset.c }); break;
    case 'pv-close': closeOv('pv'); break;
    case 'close-top': closeTop(); break;
    case 'fav': toggleFav(id); break;
    case 'card-color': S.cardColor[id] = a.dataset.c; updateCard(id); if (isDesk() && S.cur && S.cur.p.id === id) setColor(a.dataset.c); break;
    case 'quick': { const card = a.closest('.card'); card.classList.contains('q-open') ? closeQuick() : openQuick(id); break; }
    case 'quick-size': { const p = byId(id); addToCart(id, cardColorOf(p), a.dataset.s); closeQuick(); break; }
    case 'cat': S.cat = id; S.cardColor = {}; renderCats(); renderGrid(); if (stack.includes('pv')) closeOv('pv'); openSuggest(false); toCatalog(); break;
    case 'go-new': S.sort = 'new'; $('#sort').value = 'new'; S.cat = 'all'; renderCats(); renderGrid(); toCatalog(); break;
    case 'color': setColor(a.dataset.c); break;
    case 'size': S.cur.size = a.dataset.s; renderSizes(); renderBuy(); renderAdvisor(); break;
    case 'view': goView(+a.dataset.i); break;
    case 'slide': goView(S.cur.view + +a.dataset.d); break;
    case 'add': {
      const { p, color, size } = S.cur;
      if (!size) { const s = $('#opts'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); s.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('Сначала выберите размер'); break; }
      addToCart(p.id, color, size); break;
    }
    case 'to-reviews': $('#reviews').scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
    case 'to-fit': $('#fit').scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
    case 'share': {
      const url = location.href.split('#')[0] + '#' + S.cur.p.id;
      if (navigator.share) navigator.share({ title: S.cur.p.name + ' — KRU', url }).catch(() => { });
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Ссылка скопирована'), () => toast(url));
      break;
    }
    case 'rev-form': { const f = $('#rev-form'); f.hidden = !f.hidden; if (!f.hidden) f.elements.name.focus(); break; }
    case 'rev-all': renderReviews(true); break;
    case 'open-cart': openOv('cart'); break;
    case 'open-favs': openOv('favs'); break;
    case 'open-filters': if (isDesk()) { $('#filters').scrollIntoView({ behavior: 'smooth' }); } else openOv('filters'); break;
    case 'filters-close': closeOv('filters'); toCatalog(); break;
    case 'qty': { const it = S.cart[+a.dataset.i]; it.qty = Math.max(1, it.qty + +a.dataset.d); saveCart(); badges('cart'); cartFoot(); break; }
    case 'rm': { const it = S.cart.splice(+a.dataset.i, 1)[0]; saveCart(); badges(); cartFoot(); toast(`${byId(it.id).name} удалён`, { t: 'Вернуть', act: 'undo-rm' }); lastRemoved = it; break; }
    case 'undo-rm': if (lastRemoved) { S.cart.unshift(lastRemoved); lastRemoved = null; saveCart(); badges(); cartFoot(); } break;
    case 'cart-clear': S.cart = []; S.sent = false; saveCart(); badges(); cartFoot(); break;
    case 'sg-q': applySearch(a.dataset.q); break;
    case 'clear-recent': S.recent = []; store.set('recent', []); renderSuggest(); $('#q').focus(); break;
    case 'f-size': tog(S.sizes, a.dataset.v); refilter(); break;
    case 'f-color': tog(S.colors, a.dataset.v); S.cardColor = {}; refilter(); break;
    case 'f-fit': tog(S.fits, a.dataset.v); refilter(); break;
    case 'f-price': { const lo = +a.dataset.a, hi = +a.dataset.b; if (S.pmin === lo && S.pmax === hi) { S.pmin = PRICE_MIN; S.pmax = PRICE_MAX; } else { S.pmin = lo; S.pmax = hi; } refilter(); break; }
    case 'rm-filter': {
      const k = a.dataset.k, v = a.dataset.v;
      if (k === 'q') { S.q = ''; $('#q').value = ''; } if (k === 'size') S.sizes.delete(v); if (k === 'color') S.colors.delete(v); if (k === 'fit') S.fits.delete(v);
      if (k === 'price') { S.pmin = PRICE_MIN; S.pmax = PRICE_MAX; } if (k === 'stock') S.inStock = false;
      S.cardColor = {}; refilter(); break;
    }
    case 'reset': S.q = ''; $('#q').value = ''; S.sizes.clear(); S.colors.clear(); S.fits.clear(); S.inStock = false; S.pmin = PRICE_MIN; S.pmax = PRICE_MAX; S.cat = 'all'; S.cardColor = {}; renderCats(); refilter(); break;
    case 'tab-home': closeTop(); scrollTo({ top: 0, behavior: 'smooth' }); break;
    case 'tab-catalog': closeTop(); toCatalog(); break;
    case 'tab-search': closeTop(); scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => $('#q').focus(), 250); break;
  }
});
let lastRemoved = null;
const tog = (set, v) => set.has(v) ? set.delete(v) : set.add(v);
function refilter() { renderFilters(); renderGrid(); }

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') { clearTimeout(t._d); t._d = setTimeout(renderSuggest, 70); }
  if (t.id === 'pmin' || t.id === 'pmax') {
    let a = +$('#pmin').value, b = +$('#pmax').value;
    if (a > b - 1000) { if (t.id === 'pmin') a = b - 1000; else b = a + 1000; $('#pmin').value = a; $('#pmax').value = b; }
    S.pmin = a; S.pmax = b;
    $('#pmin-v').textContent = fmt(a); $('#pmax-v').textContent = fmt(b);
    const r = $('.range'); r.style.setProperty('--a', (a - PRICE_MIN) / (PRICE_MAX - PRICE_MIN) * 100 + '%'); r.style.setProperty('--b', (b - PRICE_MIN) / (PRICE_MAX - PRICE_MIN) * 100 + '%');
    clearTimeout(t._d); t._d = setTimeout(() => renderGrid(false), 60);
  }
  if (t.id === 'adv-h' || t.id === 'adv-w') {
    S.body = { h: $('#adv-h').value, w: $('#adv-w').value }; store.set('body', S.body);
    const rec = recommend(S.cur.p);
    if (rec && !S.cur.size && stock(S.cur.p, S.cur.color, rec)) S.cur.size = rec;
    renderSizes(); renderAdvisor(); renderBuy();
  }
  if (t.closest('#checkout')) { readForm(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'f-stock') { S.inStock = t.checked; refilter(); }
  if (t.id === 'sort') { S.sort = t.value; renderGrid(); }
  if (t.name === 'method' && t.closest('#checkout')) { readForm(); $('#checkout .addr').hidden = t.value === 'pickup'; }
});
document.addEventListener('submit', e => {
  if (e.target.id === 'rev-form') {
    e.preventDefault();
    const f = e.target.elements, p = S.cur.p, d = new Date();
    const rv = { name: f.name.value.trim(), rating: +e.target.querySelector('[name=rt]:checked').value, text: f.text.value.trim(), size: f.size.value, fit: +e.target.querySelector('[name=fit]:checked').value, date: d.toLocaleDateString('ru-RU'), mine: true };
    if (!rv.name || !rv.text) return;
    (S.myReviews[p.id] = S.myReviews[p.id] || []).unshift(rv); store.set('reviews', S.myReviews);
    renderReviews(true); toast('Спасибо! Отзыв опубликован');
    const rt = $('.b-info .rating'); if (rt) { const r = ratingOf(p); rt.innerHTML = `${stars(r.avg)}<b>${r.avg.toFixed(1)}</b><span>${plural(r.n, 'отзыв', 'отзыва', 'отзывов')}</span>`; }
  }
  if (e.target.id === 'checkout') { e.preventDefault(); if (validate(true)) $('#cart-foot-btn').click(); }
});
$('#q').addEventListener('focus', renderSuggest);
$('#q').addEventListener('keydown', e => {
  const opts = $$('#suggest [role=option]');
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!opts.length) return; sugIdx = (sugIdx + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length; opts.forEach((o, i) => o.classList.toggle('kb', i === sugIdx)); opts[sugIdx].scrollIntoView({ block: 'nearest' }); }
  else if (e.key === 'Enter') { e.preventDefault(); if (sugIdx >= 0 && opts[sugIdx]) opts[sugIdx].click(); else applySearch(e.target.value); }
  else if (e.key === 'Escape') { openSuggest(false); e.target.blur(); }
});
$('#search-form').addEventListener('submit', e => { e.preventDefault(); applySearch($('#q').value); });
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); $('#q').focus(); }
  if (e.key === 'Escape' && stack.length) { e.preventDefault(); closeTop(); }
  if (e.key === 'Tab' && stack.length) {
    const el = ovEl(stack[stack.length - 1]); const f = $$('button:not([disabled]), [href], input, select, textarea, [tabindex="0"]', el).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    else if (!el.contains(document.activeElement)) { e.preventDefault(); f[0].focus(); }
  }
});
$('#scrim').addEventListener('click', closeTop);

/* синхронизация между вкладками: корзина и избранное обновляются без перезагрузки */
addEventListener('storage', e => {
  if (!e.key || !e.key.startsWith('kru:')) return;
  S.cart = store.get('cart', []); S.favs = store.get('favs', []); S.myReviews = store.get('reviews', {});
  renderCart(); cartFoot(); renderFavs(); badges();
  $$('.fav-btn[data-id]').forEach(b => { const on = S.favs.includes(b.dataset.id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if (S.cur) renderBuy();
});

/* шапка: тень при прокрутке */
const headObs = new IntersectionObserver(([en]) => document.documentElement.classList.toggle('scrolled', !en.isIntersecting));
headObs.observe($('#top-sentinel'));

/* ================= Старт ================= */
renderHero(); renderCats(); renderFilters(); renderGrid(false); renderCart(); cartFoot(); renderFavs(); badges();
$('#cart-foot-btn').addEventListener('click', checkout);
['cart', 'favs'].forEach(n => ovEl(n).setAttribute('inert', ''));
syncLayout();
{ const id = location.hash.slice(1); if (byId(id) && !isDesk()) openProduct(id); }
document.documentElement.classList.add('ready');

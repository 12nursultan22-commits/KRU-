// KRU «Образдар» бетінің деректері / данные страницы «Образы».
// Өзгерткен соң: node tools/runway/build.mjs  (модель суреттері үшін: node tools/runway/figures.mjs)
// Бағалар мен тауарлар — сайттағы каталогтағы үлгі (kru.js), өз бағаларыңызбен ауыстырыңыз.

export const WA = '77473614783';            // WhatsApp: 8 747 361 47 83
export const PHONE_TEXT = '8 747 361 47 83';
export const PHONE_TEL = '+77473614783';
export const INSTAGRAM = 'kru.004';           // instagram.com/kru.004
export const BUNDLE_OFF = 10;               // «бәрін бірге» жеңілдігі, %

const CLOTH = ['S', 'M', 'L', 'XL', 'XXL'];
const SHOES = ['40', '41', '42', '43', '44', '45'];

// img — assets/img/photo-<img>-500.webp ; w/h — сол файлдың өлшемі
export const PRODUCTS = [
  { id: 1,  key: 'tee-white',     kk: 'Ақ футболка',               ru: 'Футболка белая',            cat: 'tee',   price: 7990,  img: 'f64814717',  h: 328, sizes: CLOTH },
  { id: 2,  key: 'tee-black',     kk: 'Қара футболка',             ru: 'Футболка чёрная',           cat: 'tee',   price: 7990,  img: 'f130914366', h: 750, sizes: CLOTH },
  { id: 3,  key: 'bomber-red',    kk: 'Қызыл бомбер',              ru: 'Бомбер красный',            cat: 'outer', price: 29990, img: 'f118273584', h: 500, sizes: CLOTH },
  { id: 4,  key: 'denim-jacket',  kk: 'Джинсы күрте',              ru: 'Джинсовая куртка',          cat: 'outer', price: 27990, img: 'f194512665', h: 334, sizes: CLOTH },
  { id: 5,  key: 'chinos-olive',  kk: 'Зәйтүн түсті чинос',        ru: 'Чиносы оливковые',          cat: 'pants', price: 16990, img: 'f107286888', h: 375, sizes: CLOTH },
  { id: 6,  key: 'jeans-indigo',  kk: 'Индиго түзу джинсы',        ru: 'Джинсы прямые индиго',      cat: 'pants', price: 18990, img: 'f27105553',  h: 750, sizes: CLOTH },
  { id: 7,  key: 'chelsea-lug',   kk: 'Қалың табанды челси',       ru: 'Челси на толстой подошве',  cat: 'shoes', price: 39990, img: 'f151895155', h: 750, sizes: SHOES },
  { id: 8,  key: 'chelsea-leather', kk: 'Былғары челси',           ru: 'Челси кожаные',             cat: 'shoes', price: 36990, img: 'f40416246',  h: 313, sizes: SHOES },
  { id: 9,  key: 'sneakers-white', kk: 'Ақ кеды',                  ru: 'Кеды белые',                cat: 'shoes', price: 24990, img: 'f184936789', h: 375, sizes: SHOES },
  { id: 10, key: 'loafers-blue',  kk: 'Көк замша лоферлер',        ru: 'Лоферы замшевые синие',     cat: 'shoes', price: 34990, img: 'f109682605', h: 667, sizes: SHOES },
  { id: 12, key: 'loafers-penny', kk: 'Қоңыр пенни-лоферлер',      ru: 'Пенни-лоферы коричневые',   cat: 'shoes', price: 32990, img: 'f118422551', h: 667, sizes: SHOES },
];

export const CATS = {
  tee:   { kk: 'Футболка',  ru: 'Футболка' },
  outer: { kk: 'Күрте',     ru: 'Куртка' },
  pants: { kk: 'Шалбар',    ru: 'Брюки' },
  shoes: { kk: 'Аяқ киім',  ru: 'Обувь' },
};

// figure — модель суретіне не киілгені (kru.js сызбасының id-лері); items — панельдегі тізім (реті = нүкте нөмірі)
// pins — нүктенің орны, суреттің % бойынша; tag — «Жаңа» белгісі тұратын қатар
export const LOOKS = [
  { key: 'qala',    kk: 'Қала күні',     ru: 'Городской день',    items: [1, 6, 9],  figure: { top: 1, bottom: 6, shoes: 9 },             skin: '#c8926c', hair: '#241a13', pins: [[50, 27], [44, 62], [45, 96]] },
  { key: 'kesh',    kk: 'Кешкі серуен',  ru: 'Вечерняя прогулка', items: [3, 6, 7],  figure: { top: 1, outer: 3, bottom: 6, shoes: 7 }, skin: '#b9825c', hair: '#1a120d', pins: [[42, 31], [44, 62], [45, 95]], tag: 1 },
  { key: 'jumys',   kk: 'Жұмыс аптасы',  ru: 'Рабочая неделя',    items: [4, 5, 10], figure: { top: 2, outer: 4, bottom: 5, shoes: 10 }, skin: '#d3a07a', hair: '#3a2718', pins: [[42, 31], [44, 62], [45, 96]], tag: 3 },
  { key: 'demalys', kk: 'Демалыс',       ru: 'Выходной',          items: [2, 5, 9],  figure: { top: 2, bottom: 5, shoes: 9 },             skin: '#c08a63', hair: '#241a13', pins: [[50, 27], [44, 62], [45, 96]] },
  { key: 'klassika', kk: 'Классика',     ru: 'Классика',          items: [1, 5, 12], figure: { top: 1, bottom: 5, shoes: 12 },            skin: '#cf9a72', hair: '#2b1d14', pins: [[50, 27], [44, 62], [45, 96]] },
  { key: 'tungi',   kk: 'Түнгі қала',    ru: 'Ночной город',      items: [2, 6, 8],  figure: { top: 2, bottom: 6, shoes: 8 },             skin: '#b47c57', hair: '#140e0a', pins: [[50, 27], [44, 62], [45, 96]] },
];

// Барлық мәтін / все тексты
export const T = {
  kk: {
    htmlLang: 'kk',
    pageTitle: 'KRU — Образдар · Тек ерлер үшін',
    metaDesc: 'KRU — ерлер киімі. Басынан аяғына дейін жиналған алты образ: образды таңдап, нүктені басып затты көріңіз, тапсырысты WhatsApp-қа жазыңыз.',
    brandAria: 'KRU — басты бет',
    navAria: 'Негізгі мәзір',
    navHome: 'Басты бет', navCatalog: 'Каталог', navContact: 'Байланыс', navLooks: 'Образдар',
    langAria: 'Сайт тілі',
    waMain: 'WhatsApp-қа жазу',
    bagOpen: 'Себетті ашу',
    title: 'Образды көр.',
    sub: 'Тек ерлер үшін. Басынан аяғына дейін жиналған алты образ. Нүктені бас — затты көр.',
    stageAria: 'Образды көр. — образды ауыстыру үшін көрсеткі пернелерін басыңыз немесе сырғытыңыз',
    drag: 'Сүйре', view: 'Қара',
    prev: 'Алдыңғы образ', next: 'Келесі образ', auto: 'Автоауыстыру',
    lookWord: 'Образ',
    panelTitle: 'Бұл образда',
    pieces: '[n] зат',
    tagNew: 'Жаңа',
    addTo: 'Себетке қосу: [name]', addedTo: 'Себетте: [name]',
    confirm: 'Себетке қосу',
    sizeCloth: 'Өлшем', sizeShoes: 'Аяқ киім өлшемі',
    close: 'Жабу',
    msgChoose: 'Өлшемін таңдаңыз: [items]',
    msgError: 'Себетке қосылмады. Қайтадан көріңіз.',
    soldOut: 'Таусылды',
    bundleTitle: 'Образды толық жина',
    bundleNote: 'Үшеуін бірге алсаңыз — [off]% жеңілдік',
    ctaAdd: 'Толық образды себетке', ctaM: 'Толық образ — [price]', ctaDone: 'Толық образ себетте',
    lbAria: 'Образды көру', zoom: 'Образды көру: [name]', lbHint: 'Нүктені бас — затты көр',
    toastOne: 'Зат себетке қосылды', toastMany: 'Образ себетке қосылды',
    bagTitle: 'Себет', bagClose: 'Себетті жабу',
    bagNote: 'Тапсырыс WhatsApp арқылы рәсімделеді: тізімді жіберіңіз, біз өлшем мен бар-жоғын растаймыз. Сайтта төлем алынбайды.',
    address: 'Мекенжай: Қандыағаш қ., Жастық мөлтек ауданы',
    delivery: 'Жеткізу: қала ішінде және бүкіл Қазақстан бойынша',
    hours: 'Жұмыс уақыты: 9:00–19:00',
    phoneLabel: 'Тел. / WhatsApp:',
    bagEmpty: 'Себет бос. Заттың жанындағы «+» батырмасымен өлшемді таңдап, себетке қосыңыз.',
    row: 'Өлшем [size] · Саны [q] · [price]',
    rowAsk: 'WhatsApp-та сұрау ↗',
    remove: 'Өшіру: [name]',
    total: 'Жиыны [sum]',
    deal: 'Толық образ «[name]»: −[off]% (−[sum])',
    credits: 'Фото авторлары',
    waHello: 'Сәлеметсіз бе! KRU сайтынан жазып отырмын.',
    waOrder: 'Сәлеметсіз бе! KRU сайтынан тапсырыс:',
    waLine: '[i]. [name], өлшем [size], [q] дана — [price]',
    waTotal: 'Жиыны: [sum]',
    waAsk: 'Сәлеметсіз бе! «[name]» туралы білгім келеді.',
    needSize: 'Бар өлшемді таңдаңыз.',
  },
  ru: {
    htmlLang: 'ru',
    pageTitle: 'KRU — Образы · Только для мужчин',
    metaDesc: 'KRU — мужская одежда. Шесть образов с головы до ног: выберите образ, нажмите на точку, чтобы увидеть вещь, и напишите заказ в WhatsApp.',
    brandAria: 'KRU — главная',
    navAria: 'Главное меню',
    navHome: 'Главная', navCatalog: 'Каталог', navContact: 'Контакты', navLooks: 'Образы',
    langAria: 'Язык сайта',
    waMain: 'Написать в WhatsApp',
    bagOpen: 'Открыть корзину',
    title: 'Примерь образ.',
    sub: 'Только для мужчин. Шесть образов с головы до ног. Нажмите на точку — увидите вещь.',
    stageAria: 'Примерь образ. — листайте стрелками на клавиатуре или свайпом',
    drag: 'Тяни', view: 'Смотри',
    prev: 'Предыдущий образ', next: 'Следующий образ', auto: 'Автопрокрутка',
    lookWord: 'Образ',
    panelTitle: 'В этом образе',
    pieces: '[n] вещи',
    tagNew: 'Новинка',
    addTo: 'В корзину: [name]', addedTo: 'В корзине: [name]',
    confirm: 'В корзину',
    sizeCloth: 'Размер', sizeShoes: 'Размер обуви',
    close: 'Закрыть',
    msgChoose: 'Выберите размер: [items]',
    msgError: 'Не удалось добавить в корзину. Попробуйте ещё раз.',
    soldOut: 'Нет в наличии',
    bundleTitle: 'Соберите образ целиком',
    bundleNote: 'Все три вместе — скидка [off]%',
    ctaAdd: 'Весь образ в корзину', ctaM: 'Весь образ — [price]', ctaDone: 'Весь образ в корзине',
    lbAria: 'Просмотр образа', zoom: 'Смотреть образ: [name]', lbHint: 'Нажмите на точку — увидите вещь',
    toastOne: 'Вещь добавлена в корзину', toastMany: 'Образ добавлен в корзину',
    bagTitle: 'Корзина', bagClose: 'Закрыть корзину',
    bagNote: 'Заказ оформляется в WhatsApp: отправьте список — мы подтвердим размер и наличие. Оплата на сайте не принимается.',
    address: 'Адрес: г. Кандыагаш, мкр. Жастык',
    delivery: 'Доставка: по городу и по всему Казахстану',
    hours: 'Время работы: 9:00–19:00',
    phoneLabel: 'Тел. / WhatsApp:',
    bagEmpty: 'Корзина пуста. Нажмите «+» рядом с вещью, выберите размер и добавьте её.',
    row: 'Размер [size] · Кол-во [q] · [price]',
    rowAsk: 'Спросить в WhatsApp ↗',
    remove: 'Удалить: [name]',
    total: 'Итого [sum]',
    deal: 'Весь образ «[name]»: −[off]% (−[sum])',
    credits: 'Авторы фото',
    waHello: 'Здравствуйте! Пишу с сайта KRU.',
    waOrder: 'Здравствуйте! Заказ с сайта KRU:',
    waLine: '[i]. [name], размер [size], [q] шт. — [price]',
    waTotal: 'Итого: [sum]',
    waAsk: 'Здравствуйте! Хочу узнать про «[name]».',
    needSize: 'Выберите доступный размер.',
  },
};

require('dotenv').config();

const express               = require('express');
const cors                  = require('cors');
const mongoose              = require('mongoose');
const Product               = require('./src/models/Product');
const Partner               = require('./src/models/Partner');
const Manufacturing         = require('./src/models/Manufacturing');
const About                 = require('./src/models/About');
const productsRouter        = require('./src/routes/products');
const partnersRouter        = require('./src/routes/partners');
const manufacturingRouter   = require('./src/routes/manufacturing');
const aboutRouter           = require('./src/routes/about');

const app  = express();
const PORT = process.env.PORT || 5000;

/* ════════════════════════════════════════
   MIDDLEWARE
════════════════════════════════════════ */
app.use(cors({ origin: '*' }));
app.use(express.json());

/* ════════════════════════════════════════
   ROUTES
════════════════════════════════════════ */
app.use('/api/products',       productsRouter);
app.use('/api/partners',       partnersRouter);
app.use('/api/manufacturing',  manufacturingRouter);
app.use('/api/about',          aboutRouter);

app.get('/', (_req, res) =>
  res.json({ status: 'DAEWOO PACK API', version: '1.0.0', uptime: process.uptime() })
);

/* ════════════════════════════════════════
   SEED DATA
════════════════════════════════════════ */
const SEED_PRODUCTS = [
  {
    name: 'Tamaki Qutisi Standard',
    nameUz: 'Tamaki Qutisi Standard',
    category: 'tamaki',
    description:
      "UzBat uchun maxsus ishlab chiqarilgan standart tamaki qutisi. " +
      "3 qatlamli mikrogofrokartondan yasalgan, yuqori mustahkamlik va namdan himoya.",
    material: 'Mikrogofrokarton 3 qatlamli',
    thickness: '3mm',
    sizes: ['200x100x50mm', '250x120x60mm'],
    minOrder: 1000,
    forPartner: 'UzBat',
    tags: ['tamaki', 'standard'],
  },
  {
    name: 'Tamaki Qutisi Premium',
    nameUz: 'Tamaki Qutisi Premium',
    category: 'tamaki',
    description:
      "5 qatlamli mikrogofrokartondan yasalgan premium sinf tamaki qutisi. " +
      "UzBat export liniyasi uchun maxsus, litografik bosma bilan.",
    material: 'Mikrogofrokarton 5 qatlamli',
    thickness: '5mm',
    sizes: ['200x100x50mm'],
    minOrder: 500,
    forPartner: 'UzBat',
    tags: ['tamaki', 'premium'],
  },
  {
    name: 'Pepsi Transport Qutisi',
    nameUz: 'Pepsi Transport Qutisi',
    category: 'ichimlik',
    description:
      "Pepsi Uzbekistan uchun maxsus B flute gofrokarton transport qadoqlash. " +
      "Yuqori yuk ko'tarish imkoniyati, namga chidamli.",
    material: 'Gofrokarton B flute',
    thickness: '4mm',
    sizes: ['400x300x200mm', '500x400x250mm'],
    minOrder: 2000,
    forPartner: 'Pepsi',
    tags: ['ichimlik', 'transport'],
  },
  {
    name: 'Shisha Qadoqlash',
    nameUz: 'Shisha Qadoqlash',
    category: 'ichimlik',
    description:
      "Shisha va nozik idishlar uchun C flute gofrokarton himoya qadoqlash. " +
      "Ichki bo'linmalar va ko'pirtirilgan qatlam bilan.",
    material: 'Gofrokarton C flute',
    thickness: '4mm',
    sizes: ['300x200x300mm'],
    minOrder: 1000,
    tags: ['ichimlik', 'shisha'],
  },
  {
    name: "Oziq-ovqat Qutisi",
    nameUz: "Oziq-ovqat Qutisi",
    category: 'oziq-ovqat',
    description:
      "Oziq-ovqat sanoati uchun sertifikatlangan pishiq karton qadoqlash. " +
      "Sanitariya talablariga to'liq mos, oziq-ovqat xavfsizligi sertifikati bilan.",
    material: 'Pishiq karton',
    thickness: '2mm',
    sizes: ['150x100x80mm', '200x150x100mm'],
    minOrder: 5000,
    tags: ['oziq-ovqat'],
  },
  {
    name: 'Custom Qadoqlash',
    nameUz: 'Custom Qadoqlash',
    category: 'custom',
    description:
      "Sizning brendingiz va talablaringizga to'liq moslashtirilgan individual qadoqlash. " +
      "Dizayndan ishlab chiqarishgacha har bir bosqich nazorat ostida.",
    material: "Buyurtmaga qarab",
    thickness: "Buyurtmaga qarab",
    sizes: ["Har qanday o'lcham"],
    minOrder: 100,
    tags: ['custom', 'individual'],
  },
];

/* ════════════════════════════════════════
   PARTNER SEED DATA
════════════════════════════════════════ */
const SEED_PARTNERS = [
  {
    name: 'UzBat',
    nameRu: 'УзБАТ',
    industry: 'tamaki',
    description: "O'zbekistonning yetakchi tamaki mahsulotlari ishlab chiqaruvchisi",
    since: 2010,
    isFeatured: true,
    productTypes: ['Tamaki qutisi standard', 'Tamaki qutisi premium', 'Transport qadoqlash'],
    annualVolume: '3,000,000+ quti/yil',
    testimonial: {
      text: "Daewoo Pack bilan hamkorlik bizning ishlab chiqarish sifatimizni sezilarli oshirdi. Yetkazib berish muddatlari va sifat nazorati eng yuqori darajada.",
      author: 'Abdullayev Jasur',
      position: "Xarid bo'limi boshlig'i",
    },
  },
  {
    name: 'Pepsi Uzbekistan',
    nameRu: 'Пепси Узбекистан',
    industry: 'ichimlik',
    description: "O'zbekistondagi Pepsi brendining rasmiy ishlab chiqaruvchisi",
    since: 2015,
    isFeatured: true,
    productTypes: ['Transport qutisi', 'Shisha qadoqlash', 'Can qadoqlash'],
    annualVolume: '5,000,000+ quti/yil',
    testimonial: {
      text: "Yuqori sifat va o'z vaqtida yetkazib berish — Daewoo Pack ning asosiy ustunligi. Biz ular bilan uzoq muddatli hamkorlikni davom ettiramiz.",
      author: 'Karimova Nilufar',
      position: 'Logistika menejeri',
    },
  },
  {
    name: 'Hamkor Kompaniya A',
    industry: 'oziq-ovqat',
    description: 'Oziq-ovqat sanoatidagi yirik hamkor',
    since: 2018,
    isFeatured: false,
    productTypes: ['Oziq-ovqat qutisi'],
    annualVolume: '500,000+ quti/yil',
  },
  {
    name: 'Hamkor Kompaniya B',
    industry: 'sanoat',
    description: 'Sanoat mahsulotlari qadoqlash',
    since: 2019,
    isFeatured: false,
    productTypes: ['Sanoat qadoqlash'],
    annualVolume: '200,000+ quti/yil',
  },
  {
    name: 'Hamkor Kompaniya C',
    industry: 'boshqa',
    description: 'Custom qadoqlash yechimlari',
    since: 2020,
    isFeatured: false,
    productTypes: ['Custom qadoqlash'],
    annualVolume: '100,000+ quti/yil',
  },
];

/* ════════════════════════════════════════
   ABOUT SEED DATA
════════════════════════════════════════ */
const SEED_ABOUT = [
  // ── Timeline ──
  { type:'timeline', order:1, year:2005, title:'Kompaniya Tashkil Topdi',    description:"ИП ООО DAEWOO PACK Toshkentning Bektemir tumanida o'z faoliyatini boshladi. Dastlabki 5 xodim bilan kichik ishlab chiqarish" },
  { type:'timeline', order:2, year:2008, title:'Birinchi Yirik Shartnoma',   description:'Mahalliy oziq-ovqat kompaniyalari bilan birinchi yirik shartnomalar imzolandi. Ishchilar soni 20 ga yetdi' },
  { type:'timeline', order:3, year:2010, title:'UzBat bilan Hamkorlik',      description:"O'zbekistonning yetakchi tamaki kompaniyasi UzBat bilan uzoq muddatli hamkorlik shartnomasi imzolandi. Bu kompaniya tarixidagi burilish nuqtasi bo'ldi" },
  { type:'timeline', order:4, year:2013, title:'Zamonaviy Jihozlar',         description:"Yevropa standartidagi yangi CNC va flexo bosma mashinalari xarid qilindi. Ishlab chiqarish quvvati 3 baravarga oshdi" },
  { type:'timeline', order:5, year:2015, title:'Pepsi bilan Hamkorlik',      description:"Pepsi Uzbekistan bilan strategik hamkorlik boshlandi. Ichimlik qadoqlash bo'yicha maxsus liniya ochildi" },
  { type:'timeline', order:6, year:2018, title:'ISO Sertifikati',            description:"ISO 9001:2015 sifat menejmenti sertifikati olindi. Xalqaro standartlarga to'liq muvofiqlik tasdiqlandi" },
  { type:'timeline', order:7, year:2020, title:'Kengayish',                  description:"Yangi ishlab chiqarish maydoni qo'shildi. Yillik ishlab chiqarish hajmi 10 million donadan oshdi" },
  { type:'timeline', order:8, year:2025, title:'Bugun',                      description:"50+ hamkor, 100+ xodim, 3 ta soha bo'yicha O'zbekistonning yetakchi qadoqlash ishlab chiqaruvchisi" },
  // ── Team ──
  { type:'team', order:1, title:'Rahmatullayev Otabek', role:'Bosh Direktor',              description:'20 yillik tajribaga ega sanoat va ishlab chiqarish mutaxassisi' },
  { type:'team', order:2, title:'Yusupova Malika',      role:'Moliya Direktori',           description:'Xalqaro moliya va buxgalteriya bo\'yicha 15 yillik tajriba' },
  { type:'team', order:3, title:"Toshmatov Sardor",     role:"Ishlab Chiqarish Boshlig'i", description:'Zavod jarayonlari va sifat nazorati bo\'yicha mutaxassis' },
  { type:'team', order:4, title:'Nazarova Dilnoza',     role:'Savdo va Marketing',         description:'B2B savdo va korporativ munosabatlar bo\'yicha 10 yillik tajriba' },
  // ── Values ──
  { type:'value', order:1, title:'Sifat',       description:'Har bir korobka 12 bosqichli sifat nazoratidan o\'tadi. Biz hech qachon sifatda murosaga bormaymiz', icon:'shield' },
  { type:'value', order:2, title:'Ishonchlilik',description:"15 yil davomida o'z vaqtida yetkazib berish va shartnoma shartlarini so'zsiz bajarish", icon:'handshake' },
  { type:'value', order:3, title:'Innovatsiya', description:"Doimiy rivojlanish, zamonaviy texnologiyalarni joriy etish va mukammallikka intilish", icon:'lightbulb' },
  { type:'value', order:4, title:'Hamkorlik',   description:"Mijozlarimiz faqat xaridor emas — ular bizning uzoq muddatli strategik hamkorlarimiz", icon:'people' },
  // ── Achievements ──
  { type:'achievement', order:1, title:'50+ Hamkor',                  description:"O'zbekistonning yirik kompaniyalari" },
  { type:'achievement', order:2, title:'100+ Xodim',                  description:'Malakali mutaxassislar jamoasi' },
  { type:'achievement', order:3, title:'10M+ Yillik Ishlab Chiqarish',description:'Yiliga 10 million dona qadoqlash' },
  { type:'achievement', order:4, title:'20 Yil Tajriba',              description:'Sanoatdagi mustahkam mavqe' },
];

/* ════════════════════════════════════════
   MANUFACTURING SEED DATA
════════════════════════════════════════ */
const SEED_MANUFACTURING = [
  // ── Processes ──
  {
    type: 'process', order: 1,
    title: 'Xom Ashyo Qabul',
    description: "Yuqori sifatli karton va gofrokarton xom ashyolari maxsus yetkazib beruvchilardan qabul qilinadi va sifat nazoratidan o'tkaziladi",
    specs: [{ key: 'Standart', value: 'ISO 9001' }, { key: 'Tekshiruv', value: 'Har partiyada' }],
  },
  {
    type: 'process', order: 2,
    title: 'Dizayn va Kesish',
    description: "Zamonaviy CNC mashinalar yordamida mijoz talabiga ko'ra aniq o'lchamlarda kesish amalga oshiriladi",
    specs: [{ key: 'Aniqlik', value: '±0.5mm' }, { key: "Max o'lcham", value: '2000x3000mm' }],
  },
  {
    type: 'process', order: 3,
    title: 'Bosma (Printing)',
    description: '4 rangdan 6 ranggacha flexo bosma texnologiyasi. Yuqori sifatli rang va aniq chop etish',
    specs: [{ key: 'Texnologiya', value: 'Flexo 6 rang' }, { key: 'Sifat', value: '300 DPI' }],
  },
  {
    type: 'process', order: 4,
    title: "Yig'ish va Shakllantirish",
    description: "Avtomatlashtirilgan yig'ish liniyalari yordamida korobkalar aniq shakllantiriladi",
    specs: [{ key: 'Tezlik', value: '5000 dona/soat' }, { key: 'Avtomatlashtirish', value: '95%' }],
  },
  {
    type: 'process', order: 5,
    title: 'Sifat Nazorati',
    description: "Har bir partiya 12 bosqichli sifat nazoratidan o'tadi. Og'irlik, o'lcham, bosma sifati tekshiriladi",
    specs: [{ key: 'Tekshiruv bosqichlari', value: '12' }, { key: 'Rad etish foizi', value: '<0.1%' }],
  },
  {
    type: 'process', order: 6,
    title: 'Qadoqlash va Yetkazish',
    description: "Tayyor mahsulotlar shtabellanadi, qadoqlanadi va Toshkent bo'ylab yetkazib beriladi",
    specs: [{ key: 'Yetkazib berish', value: '1-3 ish kuni' }, { key: 'Min buyurtma', value: '100 dona' }],
  },
  // ── Equipment ──
  {
    type: 'equipment', order: 1,
    title: 'CNC Kesish Mashinasi',
    description: 'Yuqori aniqlikdagi avtomatik kesish uchun',
    specs: [
      { key: 'Ishlab chiqaruvchi', value: 'Xitoy/Yevropa' },
      { key: 'Aniqlik', value: '±0.5mm' },
      { key: "O'lcham", value: '2000x3000mm max' },
    ],
  },
  {
    type: 'equipment', order: 2,
    title: 'Flexo Bosma Liniyasi',
    description: '6 rangli yuqori sifatli bosma uchun',
    specs: [
      { key: 'Ranglar', value: '6 ta' },
      { key: 'Tezlik', value: '200m/min' },
      { key: 'Sifat', value: '300 DPI' },
    ],
  },
  {
    type: 'equipment', order: 3,
    title: "Avtomatik Yig'ish Liniyasi",
    description: "Yuqori tezlikdagi korobka yig'ish",
    specs: [
      { key: 'Tezlik', value: '5000 dona/soat' },
      { key: 'Avtomatlashtirish', value: '95%' },
    ],
  },
  {
    type: 'equipment', order: 4,
    title: 'Sifat Nazorat Tizimi',
    description: "Avtomatik o'lcham va sifat tekshiruvi",
    specs: [
      { key: 'Tekshiruv', value: 'Real-time' },
      { key: 'Aniqlik', value: '99.9%' },
    ],
  },
  // ── Certificates ──
  { type: 'certificate', order: 1, title: 'ISO 9001:2015', description: 'Sifat menejmenti tizimi sertifikati' },
  { type: 'certificate', order: 2, title: 'GOST R',        description: 'Rossiya standartlariga muvofiqlik' },
  { type: 'certificate', order: 3, title: 'UzStandard',    description: "O'zbekiston milliy standartlari" },
];

/* ════════════════════════════════════════
   CONNECT + SEED + LISTEN
════════════════════════════════════════ */
async function connectAndSeed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✔  MongoDB connected:', process.env.MONGO_URI);

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany(SEED_PRODUCTS);
    console.log(`✔  Seeded ${SEED_PRODUCTS.length} products`);
  } else {
    console.log(`ℹ  Products: ${productCount} documents — skipping seed`);
  }

  const partnerCount = await Partner.countDocuments();
  if (partnerCount === 0) {
    await Partner.insertMany(SEED_PARTNERS);
    console.log(`✔  Seeded ${SEED_PARTNERS.length} partners`);
  } else {
    console.log(`ℹ  Partners: ${partnerCount} documents — skipping seed`);
  }

  const mfgCount = await Manufacturing.countDocuments();
  if (mfgCount === 0) {
    await Manufacturing.insertMany(SEED_MANUFACTURING);
    console.log(`✔  Seeded ${SEED_MANUFACTURING.length} manufacturing items`);
  } else {
    console.log(`ℹ  Manufacturing: ${mfgCount} documents — skipping seed`);
  }

  const aboutCount = await About.countDocuments();
  if (aboutCount === 0) {
    await About.insertMany(SEED_ABOUT);
    console.log(`✔  Seeded ${SEED_ABOUT.length} about items`);
  } else {
    console.log(`ℹ  About: ${aboutCount} documents — skipping seed`);
  }
}

connectAndSeed()
  .then(() =>
    app.listen(PORT, () =>
      console.log(`✔  Server running on http://localhost:${PORT}`)
    )
  )
  .catch(err => {
    console.error('✖  Startup error:', err.message);
    process.exit(1);
  });

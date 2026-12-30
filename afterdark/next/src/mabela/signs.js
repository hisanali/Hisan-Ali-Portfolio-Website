// Shop boards of Al Ma'bela, all painted here. The shops are real in place, size and trade as far as could be found out; their names are ours, until an owner agrees to be named. Bella is herself.
import { canvas } from '../world.js';
const COLS = 3, ROWS = 25, FONT = '"Noto Naskh Arabic","Geeza Pro","Segoe UI",Tahoma,sans-serif', LAT = '"Arial Narrow",Arial,"Helvetica Neue",sans-serif';
/** Arabic, English, trade, look: background, letters, second colour, layout (0 stripe below, 1 two tones, 2 plain, 3 framed, 4 light box) */
export const BOARDS = `بركات الدار للسيراميك|Barakat Al Dar Tiles & Ceramics|tiles|#ffffff|#1c4f9c|#c9302c|0
نجوم الوادي لمواد البناء|Nujoom Al Wadi Building Materials|build|#8c1a16|#ffb22e|#ffffff|2
سهل المعبيلة للأدوات الصحية|Sahl Al Maabilah Sanitary Ware|sanitary|#f8f8f4|#167a3c|#7c1f2a|0
رخام وجرانيت الباطنة|Al Batinah Marble & Granite|tiles|#fbfbfb|#0f3f8f|#0f3f8f|3
الضوء الأول للكهربائيات|First Light Electricals|electric|#143a78|#ffffff|#ffd23a|1
أصباغ قوس الجبل|Jabal Arc Paints|paint|#ffffff|#d0342c|#2f80c2|1
خياط أبو سالم للرجال|Abu Salim Gents Tailoring|tailor|#0d5a3c|#ffffff|#e2c25a|0
خياطة ليالي مسقط|Layali Muscat Ladies Tailoring|tailor|#5a1840|#f6d7a0|#f6d7a0|3
صالون الأناقة للحلاقة|Al Anaqa Gents Saloon|barber|#1a1a1c|#e9c15a|#c9302c|2
صيدلية نبض الحي|Nabdh Al Hai Pharmacy|pharmacy|#ffffff|#0a8a4a|#0a8a4a|1
مطعم ومقهى ركن الشاي|Rukn Al Shai Restaurant & Tea|grill|#c2251d|#fff36a|#ffffff|0
مشاكيك الفلج|Al Falaj Mishkak & Grill|grill|#2a120c|#ff9a34|#ffffff|2
مخبز التنور العماني|Omani Tannour Bakery|bakery|#f4e4c0|#7a2f12|#b8641e|0
حلويات وكيك زهرة|Zahra Sweets & Cakes|bakery|#f7dbe6|#8a1c50|#8a1c50|3
عصائر جزيرة المانجو|Mango Island Juices|juice|#ffb515|#1f6a2c|#ffffff|1
سمارت ووتر للهواتف|Smart Water Mobiles|mobiles|#10131a|#38b6ff|#ffffff|4
تصليح هواتف الركن|Corner Phone Repair|mobiles|#e8262a|#ffffff|#ffffff|2
بقالة السهل الأخضر|Green Plain Foodstuff|food|#0f7a3e|#ffffff|#ffd83c|0
هايبر البيت الواسع|Al Bait Al Wasea Mart|food|#d71f26|#ffffff|#ffffff|4
مغسلة النسيم|Al Naseem Laundry|laundry|#1b6fb8|#ffffff|#9fe0ff|0
إطارات الطريق السريع|Expressway Tyres|tyres|#ffd200|#141414|#141414|1
ورشة الميزان للسيارات|Al Mizan Auto Garage|garage|#12316b|#ffffff|#ff7a1a|0
زينة وتظليل السيارات|Car Shade & Decoration|garage|#0e0e10|#f04a2a|#ffffff|3
كهرباء سيارات الشمال|North Auto Electric & AC|garage|#fdfdfd|#c9201c|#163a80|0
سمكرة وصبغ النجم|Al Najm Denting & Painting|garage|#1d2f5a|#ffd84a|#ffffff|2
قطع غيار الخليج الجديد|New Gulf Spare Parts|parts|#c81e1e|#ffffff|#ffffff|2
زجاج وألمنيوم الأفق|Al Ufuq Glass & Aluminium|alu|#e9eef2|#1d4f77|#2a90c8|1
حدادة ولحام الساحل|Al Sahil Steel & Welding|steel|#41474c|#ffffff|#ff9a1f|0
نجارة بيت الخشب|Bait Al Khashab Carpentry|wood|#6a3a18|#fbe7c4|#fbe7c4|3
مفروشات الراحة الدائمة|Al Raha Furniture|furniture|#f6efe2|#5a3516|#b98a3e|0
ستائر وكنب المجلس|Majlis Curtains & Sofa|textiles|#7a1430|#f4dca8|#f4dca8|2
أقمشة موسم الورد|Rose Season Textiles|textiles|#ffffff|#a21a5b|#e59cc0|0
بهارات ومكسرات الحصن|Al Hisn Spices & Nuts|spices|#a4531a|#fff2d0|#fff2d0|3
لوحات وطباعة الخط|Al Khatt Signs & Printing|print|#ffe01a|#d01818|#111111|4
طباعة رقمية لمسة لون|Lamsat Lawn Digital Print|print|#ffffff|#e5007e|#00a0dc|1
قرطاسية الطالب|Al Talib Stationery|books|#17518c|#ffffff|#ffcf33|0
مكتب عقارات الباب المفتوح|Open Door Real Estate|office|#0d2b3f|#ffffff|#c8a24a|3
مكتب سند للخدمات|Al Hai Typing & Services|office|#ffffff|#8a1b1b|#8a1b1b|0
نظارات الرؤية|Al Ruya Optics|optic|#f7f9fb|#0b3558|#19a3c4|1
عيادة أسنان الابتسامة|Smile Dental Clinic|clinic|#e8f7fa|#0b6d86|#0b6d86|2
مركز لياقة القمة|Al Qimma Fitness|gym|#0b0b0d|#e6ff2a|#ffffff|2
عطور وبخور الدهن|Al Dehn Perfumes & Bakhoor|incense|#1c140c|#d9ab55|#d9ab55|3
هدايا وألعاب الأطفال|Kids Gifts & Toys|toys|#28a9e0|#ffffff|#ffe13c|1
أسماك وروبيان البحر|Sea Fish & Shrimp|fish|#0a5a86|#ffffff|#8ee2ff|0
ملحمة المراعي|Al Maraee Butchery|butcher|#ffffff|#b01217|#b01217|0
مخبز يدوي|Hand-made Bread|bakery|#ffffff|#b03a14|#d98a2a|0
معدات السباكة الحديثة|Modern Plumbing Supplies|sanitary|#0f4c92|#ffffff|#e8362c|0
مضخات وخزانات الماء|Pumps & Water Tanks|sanitary|#1583c4|#ffffff|#ffffff|2
عدد وأدوات البنّاء|Al Banna Tools & Hardware|build|#f7a600|#15181c|#15181c|1
تأجير معدات البناء|Building Equipment Rental|build|#1f1f21|#ffc400|#ffc400|0
مكيفات برد السهل|Bard Al Sahl Air Conditioning|electric|#f4fbff|#0a64ad|#38a8e8|0
كاميرات وأنظمة العين|Al Ain CCTV & Security|electric|#0c2244|#7fd0ff|#ffffff|2
قهوة مختصة ٢٣ درجة|23 Degrees Speciality Coffee|coffee|#efe7da|#2c211a|#2c211a|2
كرك الدوار|Roundabout Karak|coffee|#3a1a10|#f2c98a|#e4572e|1
مطعم مندي الوادي|Al Wadi Mandi Restaurant|grill|#174a2c|#ffe9a8|#d8b04a|3
دجاج مقرمش وبرجر|Crispy Chicken & Burger|grill|#f5c400|#c4161c|#c4161c|2
زهور وتنسيق حدائق|Flowers & Gardens|flowers|#eaf6e4|#2f7d32|#d6457f|0
غسيل سيارات بالبخار|Steam Car Wash|wash|#0b8fd0|#ffffff|#ffffff|1
مدرسة تعليم السياقة|Safe Steering Driving Office|office|#ffffff|#c41b1b|#111111|0
ذهب ومجوهرات اللؤلؤ|Al Lulu Jewellery|silver|#23110c|#e8c677|#e8c677|3
سجاد وموكيت البساط|Al Bisat Carpets|carpets|#5a1d18|#f3ddb1|#f3ddb1|0
حلوى عمانية الأصالة|Al Asala Omani Halwa|halwa|#f4e8cf|#6b3410|#b98a2c|3
فندق سهول المعبيلة|Plains of Maabilah Hotel Apartments|hotel|#f5f2ea|#21364f|#b8925a|2
للإيجار|FOR RENT|rent|#ffffff|#c41b1b|#c41b1b|2
محل للإيجار|SHOP FOR RENT|rent|#ffe44a|#1b1b1b|#1b1b1b|2
مستودع مواد البناء|Building Material Store|store|#e6e4de|#3a3d40|#3a3d40|0
مصنع طابوق وانترلوك|Block & Interlock Factory|store|#23477a|#ffffff|#f2b01e|0
فحص كمبيوتر للسيارات|Computer Car Diagnostics|garage|#c51f1a|#ffffff|#ffdc3a|1
بطاريات وزيوت|Batteries & Oil Change|garage|#0f6e3a|#ffffff|#ffe23a|0
تنجيد مقاعد السيارات|Car Seat Upholstery|garage|#3b2417|#f0cf9a|#f0cf9a|2
مظلات وخيام|Shades & Tents|alu|#ffffff|#1c4a86|#c9302c|1
ميزان عجلات|Wheel Alignment|tyres|#d6181e|#ffffff|#ffffff|2
ركن التجهيزات لمعدات المطابخ|Rukn Al Tajheez Hotel & Kitchen Equipment|kitchen|#8d887f|#fbf7ec|#e2b23c|5
السيارة السريعة|Fast Lane Car|carparts|#33363a|#f6b91a|#c8202a|5
تلميع اللمعة|Al Lamaa Car Polish|polish|#4a4c50|#e6e5e0|#c8202a|2`.split('\n').map(l => { const [ar, en, trade, bg, fg, two, look] = l.split('|'); return { ar, en, trade, bg, fg, two, look: +look }; });
/** which fitted-out room (see trades.js) suits each trade; the rest show a painted room behind the glass */
export const FIT = { tailor: 4, barber: 16, pharmacy: 7, grill: 10, bakery: 3, juice: 11, mobiles: 17, textiles: 9, spices: 13, incense: 6, books: 12, silver: 8, carpets: 19, halwa: 5, fish: 18, coffee: 11 };
export const byTrade = t => BOARDS.flatMap((s, i) => s.trade === t ? [i] : []);
const icon = (g, t, x, y, r, c) => { g.save(); g.translate(x, y); g.strokeStyle = g.fillStyle = c; g.lineWidth = r * .22; g.lineCap = g.lineJoin = 'round'; const P = (...p) => { g.beginPath(); g.moveTo(p[0] * r, p[1] * r); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i] * r, p[i + 1] * r); }, O = (a, b, q) => { g.beginPath(); g.arc(a * r, b * r, q * r, 0, 7); };
  ({ pharmacy() { g.fillRect(-r * .28, -r * .9, r * .56, r * 1.8); g.fillRect(-r * .9, -r * .28, r * 1.8, r * .56); }, sanitary() { P(-.7, .1, -.7, -.5, .3, -.5, .3, .1); g.stroke(); O(.3, .62, .16); g.fill(); P(-.95, -.8, -.4, -.8); g.stroke(); }, tiles() { for (const a of [-1, .08]) for (const b of [-1, .08]) g.fillRect(a * r, b * r, r * .9, r * .9); }, build() { P(-.95, .1, 0, -.85, .95, .1); g.stroke(); g.strokeRect(-r * .62, r * .1, r * 1.24, r * .8); }, electric() { P(.25, -1, -.5, .12, .02, .12, -.2, 1, .55, -.2, .05, -.2); g.closePath(); g.fill(); }, paint() { g.fillRect(-r * .8, -r * .85, r * 1.3, r * .55); P(.5, -.6, .85, -.6, .85, -.05, 0, -.05, 0, .3); g.stroke(); g.fillRect(-r * .16, r * .3, r * .32, r * .65); }, barber() { for (const s of [-1, 1]) { P(-.7 * s, -.9, .4 * s, .5); g.stroke(); O(.5 * s, .7, .26); g.stroke(); } }, tailor() { O(0, 0, .82); g.stroke(); P(-.3, .3, .5, -.7); g.stroke(); O(-.2, -.1, .1); g.fill(); O(.15, .25, .1); g.fill(); }, tyres() { O(0, 0, .8); g.stroke(); O(0, 0, .32); g.stroke(); }, garage() { P(-.95, .35, -.95, -.05, -.55, -.1, -.3, -.55, .4, -.55, .65, -.1, .95, 0, .95, .35); g.closePath(); g.stroke(); O(-.5, .45, .22); g.fill(); O(.5, .45, .22); g.fill(); }, food() { P(-1, -.7, -.65, -.7, -.35, .35, .7, .35, .95, -.4, -.55, -.4); g.stroke(); O(-.2, .72, .15); g.fill(); O(.55, .72, .15); g.fill(); }, coffee() { P(-.65, -.35, -.5, .8, .35, .8, .5, -.35); g.closePath(); g.fill(); O(.6, .15, .3); g.stroke(); }, grill() { P(-1, 0, 1, 0); g.stroke(); for (const a of [-.55, 0, .55]) { O(a, 0, .26); g.fill(); } }, bakery() { g.beginPath(); g.ellipse(0, 0, r * .95, r * .55, -.3, 0, 7); g.fill(); }, juice() { P(-.5, -.4, -.35, .9, .35, .9, .5, -.4); g.closePath(); g.fill(); P(.1, -.4, .4, -1); g.stroke(); }, mobiles() { g.strokeRect(-r * .45, -r * .9, r * .9, r * 1.8); O(0, .65, .08); g.fill(); }, laundry() { O(0, .05, .55); g.stroke(); g.strokeRect(-r * .85, -r * .9, r * 1.7, r * 1.8); } }[t] || (() => { O(0, 0, .75); g.stroke(); P(-.35, 0, -.05, .32, .45, -.32); g.stroke(); }))(); g.restore(); };
/** one sheet of every board, each cell six times as wide as it is high */
const BARE = new Set(['rent', 'hotel', 'kitchen', 'carparts', 'polish']);
export const signSheet = () => canvas(1536, (g, W, H) => { const w = W / COLS, h = H / ROWS; BOARDS.forEach((s, i) => { g.save(); g.translate((i % COLS) * w, Math.floor(i / COLS) * h); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.fillStyle = s.bg; g.fillRect(0, 0, w, h); let l = 0, y0 = 0, y1 = h, fg = s.fg, en = s.fg;
    if (s.look === 0) { g.fillStyle = s.two; g.fillRect(0, h * .66, w, h * .34); en = lum(s.two) > .55 ? '#16181c' : '#ffffff'; } if (s.look === 1) { l = h * 1.25; g.fillStyle = s.two; g.beginPath(); g.moveTo(0, 0); g.lineTo(l + h * .3, 0); g.lineTo(l, h); g.lineTo(0, h); g.fill(); l += h * .1; } if (s.look === 3) { g.strokeStyle = s.two; g.lineWidth = 3; g.strokeRect(6, 6, w - 12, h - 12); y0 = 5; y1 = h - 5; } if (s.look === 4) { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,255,255,.22)'); q.addColorStop(.5, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    const ic = s.look === 1 ? lum(s.two) > .55 ? '#14161a' : '#ffffff' : fg, R = h * .27; if (!BARE.has(s.trade)) icon(g, s.trade, h * .62, s.look === 0 ? h * .34 : h / 2, s.look === 0 ? h * .22 : R, ic); if (s.look !== 1) l = BARE.has(s.trade) ? 0 : h * 1.1;
    const mid = (l + w) / 2 + (s.look === 1 ? 4 : 0), room = w - l - 22, ink = (t, f, px, y, c, sp = 0) => { g.font = `700 ${px}px ${f}`; g.letterSpacing = sp + 'px'; const m = g.measureText(t).width; g.save(); g.translate(mid, y); g.scale(Math.min(1, room / m), 1); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(t, 0, 0); g.restore(); };
    if (s.trade === 'kitchen') en = s.two; g.shadowColor = s.look === 5 ? 'rgba(0,0,0,.55)' : 'transparent'; g.shadowOffsetY = g.shadowOffsetX = 2; g.direction = 'rtl'; ink(s.ar, FONT, h * .46, y0 + (y1 - y0) * .33, fg); g.direction = 'ltr'; ink(s.en.toUpperCase(), LAT, h * .25, y0 + (y1 - y0) * (s.look === 0 ? .83 : .78), en, 1);
    g.globalAlpha = .10; for (let k = 0; k < 14; k++) { g.fillStyle = k % 2 ? '#6b5a42' : '#2c2620'; const x = ((i * 97 + k * 61) % 100) / 100 * w; g.fillRect(x, 0, 1 + k % 3, h * (.2 + (k * 37 % 10) / 14)); } g.restore(); }); }, true, false, 2048);
const lum = c => { const n = parseInt(c.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) / 255; };
export const signUV = i => { const u = (i % COLS) / COLS, v = 1 - Math.floor(i / COLS) / ROWS, e = .0012, U = 1 / COLS, V = 1 / ROWS; return [[u + e, v - V + e], [u + U - e, v - V + e], [u + U - e, v - e], [u + e, v - e]]; };
/** a shop board facing -z, x its middle: a shallow box with the printed face, sometimes leaning a touch */
export function board(b, i, x, y, z, w, h, side = 0x2b2622, tilt = 0) { const [l0, r0, r1, l1] = signUV(i), t = tilt * w / 2, d = .1;
  b.quad('sign', [x + w / 2, y + t, z - d], [x - w / 2, y - t, z - d], [x - w / 2, y + h - t, z - d], [x + w / 2, y + h + t, z - d], 0xffffff, [l0, r0, r1, l1]); b.box('plain', x - w / 2 - .02, x + w / 2 + .02, y - Math.abs(t) - .02, y + h + Math.abs(t) + .02, z - d + .004, z, side, 's'); }

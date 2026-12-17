/* Souq Fresh demo shop. Everything runs in the page: nothing is sent and no payment is taken. */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 760px)');
  const art = (k, label) => `<img class="food" loading="lazy" src="market/${k}.webp" alt="${esc(label || '')}">`;
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const omr = (n) => `OMR ${r3(n).toFixed(3)}`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icon = (id) => `<svg class="ic" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const FREE = 10;

  /* ---------- data ---------- */
  const CATS = [
    { id: 'all', en: 'Everything', ar: 'الكل', art: 'bag' },
    { id: 'fruit', en: 'Fruit', ar: 'فواكه', art: 'mango' },
    { id: 'veg', en: 'Vegetables', ar: 'خضروات', art: 'carrot' },
    { id: 'dates', en: 'Dates', ar: 'تمور', art: 'khalas' },
    { id: 'dairy', en: 'Dairy & eggs', ar: 'ألبان وبيض', art: 'laban' },
    { id: 'bakery', en: 'Bakery', ar: 'مخبوزات', art: 'croissant' },
    { id: 'pantry', en: 'Pantry', ar: 'مؤونة', art: 'honey' },
  ];
  const TINT = { fruit: '#fff2cf', veg: '#e5f4dc', dates: '#f8e8d6', dairy: '#e3f1fb', bakery: '#fbeedb', pantry: '#fff1d6' };
  const W = [['500 g', 1], ['1 kg', 1.9], ['2 kg', 3.6]];
  const KG = [['1 kg', 1], ['2 kg', 1.9], ['3 kg', 2.7]];
  const L = [['1 L', 1], ['2 L', 1.85]];
  const RIPE = [['Ready to eat today', 'Perfect tonight'], ['Ripe in 2 to 3 days', 'For later this week'], ['Mix of both', 'Half and half']];
  const PRODUCTS = [
    { id: 'mango', n: 'Omani mangoes', ar: 'مانجو عماني', c: 'fruit', p: 0.65, was: 0.79, o: W, loc: 1, s: 24, rip: 1, from: 'Batinah, Oman', d: 'Sweet, fragrant and juicy. Our pickers press every one so you get the ripeness you chose.', pop: 1 },
    { id: 'banana', n: 'Bananas', ar: 'موز', c: 'fruit', p: 0.39, o: KG, loc: 1, s: 40, rip: 1, from: 'Dhofar, Oman', d: 'Small, sweet bananas, great in lunch boxes and smoothies.', pop: 2 },
    { id: 'pomegranate', n: 'Pomegranates', ar: 'رمان', c: 'fruit', p: 0.85, o: KG, loc: 1, s: 18, from: 'Al Jabal Al Akhdar, Oman', d: 'Deep red seeds with a sharp-sweet bite. Lovely on fattoush.', pop: 9, t: '#fde3e3' },
    { id: 'strawberry', n: 'Strawberries', ar: 'فراولة', c: 'fruit', p: 1.1, o: [['250 g punnet', 1], ['500 g', 1.9]], org: 1, s: 4, from: 'Imported', d: 'Organic strawberries, picked into punnets and kept cold all the way to your door.', pop: 6, t: '#fde4e6' },
    { id: 'watermelon', n: 'Watermelon', ar: 'بطيخ', c: 'fruit', p: 0.95, o: [['Whole, about 4 kg', 1], ['Half', 0.55]], loc: 1, s: 12, from: 'Batinah, Oman', d: 'Crunchy, cold and very red. We tap every one before it leaves.', pop: 12, t: '#fde4e4' },
    { id: 'limes', n: 'Omani limes', ar: 'ليمون عماني', c: 'fruit', p: 0.45, was: 0.55, o: W, loc: 1, org: 1, s: 30, from: 'Batinah, Oman', d: 'Small, thin-skinned and full of juice. The secret of every good salad.', pop: 7, t: '#ecf7d9' },
    { id: 'orange', n: 'Oranges', ar: 'برتقال', c: 'fruit', p: 0.55, o: KG, s: 35, from: 'Imported', d: 'Easy to peel and sweet. Fresh orange juice in two minutes.', pop: 14 },
    { id: 'grapes', n: 'Red grapes', ar: 'عنب أحمر', c: 'fruit', p: 0.99, o: W, s: 20, from: 'Imported', d: 'Seedless, crisp red grapes.', pop: 17, t: '#efe4f6' },
    { id: 'papaya', n: 'Papaya', ar: 'بابايا', c: 'fruit', p: 0.7, u: '1 piece, about 1 kg', loc: 1, s: 9, rip: 1, from: 'Dhofar, Oman', d: 'Soft orange flesh. Add a squeeze of lime and breakfast is done.', pop: 22 },
    { id: 'apple', n: 'Red apples', ar: 'تفاح أحمر', c: 'fruit', p: 0.69, o: KG, org: 1, s: 26, from: 'Imported', d: 'Crisp organic apples with a sweet finish.', pop: 10, t: '#fde4e4' },
    { id: 'avocado', n: 'Avocados', ar: 'أفوكادو', c: 'fruit', p: 0.38, o: [['1 piece', 1], ['Pack of 4', 3.6]], s: 16, rip: 1, from: 'Imported', d: 'Creamy avocados. Choose ready today, or ripe for the weekend.', pop: 11, t: '#e8f3d6' },
    { id: 'tomato', n: 'Tomatoes', ar: 'طماطم', c: 'veg', p: 0.42, was: 0.52, o: KG, loc: 1, s: 50, from: 'Batinah, Oman', d: 'Vine-ripened Omani tomatoes for salads, sauces and shakshuka.', pop: 3, t: '#fde6df' },
    { id: 'cucumber', n: 'Cucumbers', ar: 'خيار', c: 'veg', p: 0.35, o: KG, loc: 1, org: 1, s: 40, from: 'Barka, Oman', d: 'Short, crunchy organic cucumbers grown in Barka.', pop: 5 },
    { id: 'carrot', n: 'Carrots', ar: 'جزر', c: 'veg', p: 0.38, o: KG, org: 1, s: 30, from: 'Imported', d: 'Sweet organic carrots with the tops still on.', pop: 19, t: '#ffeedd' },
    { id: 'aubergine', n: 'Aubergines', ar: 'باذنجان', c: 'veg', p: 0.45, o: KG, loc: 1, s: 22, from: 'Batinah, Oman', d: 'Glossy aubergines for moutabal and maqluba.', pop: 24, t: '#ece3f3' },
    { id: 'peppers', n: 'Mixed peppers', ar: 'فلفل ملون', c: 'veg', p: 0.89, u: '3 peppers', s: 18, from: 'Imported', d: 'One red, one yellow, one green. Sweet and crunchy.', pop: 15, t: '#fff2cf' },
    { id: 'onion', n: 'Onions', ar: 'بصل', c: 'veg', p: 0.29, o: KG, s: 60, from: 'Imported', d: 'Brown and red onions, mixed, for everyday cooking.', pop: 8 },
    { id: 'potato', n: 'Potatoes', ar: 'بطاطس', c: 'veg', p: 0.32, o: KG, s: 60, from: 'Imported', d: 'All-round potatoes for frying, roasting and mashing.', pop: 16, t: '#f6ead8' },
    { id: 'lettuce', n: 'Lettuce', ar: 'خس', c: 'veg', p: 0.3, u: '1 head', loc: 1, org: 1, s: 25, from: 'Barka, Oman', d: 'Crisp organic lettuce, washed and ready.', pop: 13 },
    { id: 'mint', n: 'Fresh mint', ar: 'نعناع', c: 'veg', p: 0.15, u: '1 bunch', loc: 1, org: 1, s: 40, from: 'Barka, Oman', d: 'A big fragrant bunch for tea, salads and laban.', pop: 18 },
    { id: 'khalas', n: 'Khalas dates', ar: 'تمر خلاص', c: 'dates', p: 1.8, was: 2.2, o: [['500 g', 1], ['1 kg', 1.9]], loc: 1, s: 28, from: 'Nizwa, Oman', d: 'Soft, caramel-sweet khalas, the favourite with kahwa.', pop: 4 },
    { id: 'fard', n: 'Fard dates', ar: 'تمر فرض', c: 'dates', p: 1.2, o: [['500 g', 1], ['1 kg', 1.9]], loc: 1, s: 20, from: 'Interior, Oman', d: 'Dark, chewy and not too sweet. Great for baking.', pop: 20 },
    { id: 'medjool', n: 'Medjool dates', ar: 'تمر مجدول', c: 'dates', p: 3.5, u: '500 g box', s: 0, from: 'Imported', d: 'Large, soft and rich. Back in stock soon.', pop: 23 },
    { id: 'syrup', n: 'Date syrup', ar: 'دبس التمر', c: 'dates', p: 1.45, u: '400 g bottle', loc: 1, s: 15, from: 'Nizwa, Oman', d: 'Pure date syrup. Drizzle it on pancakes, yoghurt or tahini.', pop: 21 },
    { id: 'laban', n: 'Fresh laban', ar: 'لبن', c: 'dairy', p: 0.55, o: L, loc: 1, s: 30, from: 'Local dairy, Oman', d: 'Cold, tangy laban from a local dairy. Best with a pinch of mint.', pop: 2.5 },
    { id: 'milk', n: 'Full-cream milk', ar: 'حليب', c: 'dairy', p: 0.6, o: L, loc: 1, s: 30, from: 'Local dairy, Oman', d: 'Fresh full-cream milk, delivered cold.', pop: 3.5 },
    { id: 'eggs', n: 'Free-range eggs', ar: 'بيض بلدي', c: 'dairy', p: 1.1, o: [['15 eggs', 1], ['30 eggs', 1.9]], loc: 1, org: 1, s: 24, from: 'Oman', d: 'Brown and white eggs from free-range hens.', pop: 5.5, t: '#fff3dc' },
    { id: 'halloumi', n: 'Halloumi', ar: 'جبن حلوم', c: 'dairy', p: 1.65, u: '250 g block', s: 14, from: 'Imported', d: 'Squeaky grilling cheese. Two minutes on each side.', pop: 25, t: '#fff6dc' },
    { id: 'yoghurt', n: 'Greek yoghurt', ar: 'زبادي', c: 'dairy', p: 0.75, was: 0.9, u: '500 g tub', org: 1, s: 18, from: 'Imported', d: 'Thick, creamy organic yoghurt.', pop: 12.5 },
    { id: 'khubz', n: 'Arabic bread', ar: 'خبز عربي', c: 'bakery', p: 0.25, u: '6 pieces', loc: 1, s: 60, from: 'Baked in our store', d: 'Soft, puffy flatbread baked every morning.', pop: 1.5 },
    { id: 'rakhal', n: 'Rakhal bread', ar: 'خبز رخال', c: 'bakery', p: 0.5, u: '4 thin sheets', loc: 1, s: 20, from: 'Baked in our store', d: 'Paper-thin Omani bread, lovely with honey and eggs.', pop: 9.5 },
    { id: 'croissant', n: 'Butter croissants', ar: 'كرواسون', c: 'bakery', p: 1.2, u: 'Pack of 4', s: 5, from: 'Baked in our store', d: 'Flaky butter croissants, out of the oven at 7 am.', pop: 14.5 },
    { id: 'manakish', n: 'Za’atar manakish', ar: 'مناقيش زعتر', c: 'bakery', p: 0.9, was: 1.1, u: '3 pieces', s: 22, from: 'Baked in our store', d: 'Warm flatbread with za’atar and olive oil.', pop: 6.5, t: '#eef3dc' },
    { id: 'rice', n: 'Basmati rice', ar: 'أرز بسمتي', c: 'pantry', p: 2.4, o: [['5 kg', 1], ['2 kg', 0.46]], s: 30, from: 'Imported', d: 'Long-grain aged basmati for kabsa and biryani.', pop: 13.5 },
    { id: 'honey', n: 'Sidr honey', ar: 'عسل سدر', c: 'pantry', p: 6.5, o: [['500 g', 1], ['250 g', 0.55]], loc: 1, s: 3, from: 'Interior, Oman', d: 'Rich, dark honey from sidr trees. A little goes a long way.', pop: 19.5 },
    { id: 'oil', n: 'Olive oil', ar: 'زيت زيتون', c: 'pantry', p: 3.2, u: '1 L bottle', org: 1, s: 20, from: 'Imported', d: 'Organic extra virgin olive oil, cold pressed.', pop: 15.5, t: '#f3f4d6' },
    { id: 'halwa', n: 'Omani halwa', ar: 'حلوى عمانية', c: 'pantry', p: 2.8, u: '500 g bowl', loc: 1, s: 12, from: 'Muscat, Oman', d: 'Glossy halwa with saffron, rosewater and nuts. Serve it with kahwa.', pop: 17.5 },
    { id: 'kahwa', n: 'Kahwa with cardamom', ar: 'قهوة بالهيل', c: 'pantry', p: 1.9, u: '250 g', loc: 1, s: 18, from: 'Muscat, Oman', d: 'Lightly roasted coffee ground with cardamom, ready for the dallah.', pop: 11.5 },
  ];
  const BY = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const opts = (p) => p.o || [[p.u, 1]];
  const tint = (p) => p.t || TINT[p.c];
  const DEALS = [['mango', 62], ['khalas', 48], ['tomato', 71], ['manakish', 35]];
  const AREAS = [
    { id: 'khuwair', n: 'Al Khuwair', eta: 20, fee: 0.5 },
    { id: 'qurum', n: 'Qurum', eta: 25, fee: 0.5 },
    { id: 'msq', n: 'Madinat Sultan Qaboos', eta: 25, fee: 0.5 },
    { id: 'ghubra', n: 'Al Ghubra', eta: 25, fee: 0.6 },
    { id: 'azaiba', n: 'Al Azaiba', eta: 30, fee: 0.7 },
    { id: 'bawshar', n: 'Bawshar', eta: 30, fee: 0.7 },
    { id: 'ruwi', n: 'Ruwi', eta: 30, fee: 0.7 },
    { id: 'hail', n: 'Al Hail', eta: 35, fee: 0.9 },
    { id: 'muttrah', n: 'Muttrah', eta: 35, fee: 0.9 },
    { id: 'seeb', n: 'Al Seeb', eta: 40, fee: 1.0 },
    { id: 'amerat', n: 'Al Amerat', eta: 45, fee: 1.2 },
  ];
  const AREA_BY = Object.fromEntries(AREAS.map((a) => [a.id, a]));
  const RECIPES = [
    { id: 'fattoush', n: 'Fattoush in 15 minutes', ar: 'فتوش', time: '15 min', serves: 4, tint: '#e5f4dc', items: ['tomato', 'cucumber', 'lettuce', 'mint', 'limes', 'khubz', 'oil', 'pomegranate'], show: ['lettuce', 'tomato', 'cucumber', 'pomegranate', 'limes'] },
    { id: 'smoothie', n: 'Mango, date and laban smoothie', ar: 'سموذي المانجو والتمر', time: '5 min', serves: 2, tint: '#fff2cf', items: ['mango', 'khalas', 'laban', 'banana', 'honey:1'], show: ['mango', 'banana', 'laban', 'khalas', 'honey'] },
    { id: 'shakshuka', n: 'Friday shakshuka', ar: 'شكشوكة', time: '25 min', serves: 2, tint: '#fde6df', items: ['eggs', 'tomato', 'peppers', 'onion', 'khubz', 'oil'], show: ['peppers', 'eggs', 'tomato', 'onion', 'khubz'] },
    { id: 'breakfast', n: 'Omani breakfast tray', ar: 'فطور عماني', time: '20 min', serves: 4, tint: '#f8e8d6', items: ['rakhal', 'honey:1', 'eggs', 'kahwa', 'halwa', 'khalas'], show: ['rakhal', 'kahwa', 'halwa', 'honey', 'khalas'] },
  ];
  const STAPLES = ['milk', 'eggs', 'banana', 'tomato', 'cucumber', 'khubz', 'laban', 'apple', 'onion', 'khalas', 'yoghurt', 'lettuce'];
  const PRESET = { milk: 2, eggs: 1, banana: 1, tomato: 1, cucumber: 1, khubz: 2, laban: 2, apple: 1 };
  const FREQ = { weekly: { rate: 0.1, per: 52 / 12, n: 'every week' }, fortnight: { rate: 0.07, per: 26 / 12, n: 'every two weeks' }, monthly: { rate: 0.05, per: 1, n: 'once a month' } };
  const DAYS = [['Sat', 'Saturday'], ['Sun', 'Sunday'], ['Mon', 'Monday'], ['Tue', 'Tuesday'], ['Wed', 'Wednesday'], ['Thu', 'Thursday'], ['Fri', 'Friday']];
  const FARMS = [['tomato', 'Batinah coast', 'Tomatoes, limes, mangoes'], ['pomegranate', 'Al Jabal Al Akhdar', 'Pomegranates'], ['khalas', 'Nizwa and the interior', 'Khalas and fard dates'], ['papaya', 'Dhofar', 'Bananas and papaya']];
  const SUBS = [['best', 'Best match', 'Your picker chooses the closest item at the same price or less.'], ['ask', 'Message me first', 'We ask in a chat before swapping anything.'], ['none', 'No swaps, refund it', 'Missing items are left out and refunded.']];
  const PAY = [['cod', 'Cash on delivery', 'Pay the rider in cash. Exact change helps.'], ['cardod', 'Card on delivery', 'The rider brings a card machine.'], ['card', 'Pay by card (demo, no card details are asked)', 'On a live site you would go to a secure payment page.']];
  const PROMOS = { FRESH20: 'FRESH20', SOUQ1: 'SOUQ1', FREEDEL: 'FREEDEL' };

  /* ---------- state ---------- */
  const KEY = 'souq-fresh-demo-v1';
  const state = { area: 'khuwair', cart: [], wish: [], promo: '', promoDraft: '', sub: 'best', slot: { day: 0, id: 'express' }, cat: 'all', q: '', flags: { organic: false, local: false, offer: false }, sort: 'pop', wk: { items: {}, freq: 'weekly', day: 'Sat', started: false } };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && typeof s === 'object') {
      if (AREA_BY[s.area]) state.area = s.area;
      if (Array.isArray(s.cart)) state.cart = s.cart.filter((l) => l && BY[l.id] && BY[l.id].s > 0 && l.qty > 0).map((l) => ({ id: l.id, o: Math.max(0, Math.min(l.o | 0, opts(BY[l.id]).length - 1)), r: Math.max(0, Math.min(l.r | 0, 2)), qty: Math.min(l.qty | 0, BY[l.id].s) })).filter((l) => l.qty > 0);
      if (Array.isArray(s.wish)) state.wish = s.wish.filter((id) => BY[id]);
      if (PROMOS[s.promo]) state.promo = s.promo;
      if (SUBS.some(([k]) => k === s.sub)) state.sub = s.sub;
      if (s.wk && typeof s.wk.items === 'object') { for (const [id, q] of Object.entries(s.wk.items)) if (STAPLES.includes(id) && q > 0) state.wk.items[id] = Math.min(q | 0, 9); if (FREQ[s.wk.freq]) state.wk.freq = s.wk.freq; if (DAYS.some(([d]) => d === s.wk.day)) state.wk.day = s.wk.day; }
    }
  } catch (_) { /* storage is optional */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ area: state.area, cart: state.cart, wish: state.wish, promo: state.promo, sub: state.sub, wk: { items: state.wk.items, freq: state.wk.freq, day: state.wk.day } })); } catch (_) { /* ignore */ } };
  const area = () => AREA_BY[state.area];

  /* ---------- time in Muscat ---------- */
  const muscat = () => { const d = new Date(); return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 4 * 3600000); };
  const nowMin = () => { const m = muscat(); return m.getHours() * 60 + m.getMinutes(); };
  const tparts = (t) => { t = ((t % 1440) + 1440) % 1440; let h = Math.floor(t / 60); const mm = t % 60; const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return { t: mm ? `${h}:${String(mm).padStart(2, '0')}` : `${h}`, ap }; };
  const range = (a, b) => { const x = tparts(a), y = tparts(b); return x.ap === y.ap ? `${x.t}–${y.t} ${y.ap}` : `${x.t} ${x.ap}–${y.t} ${y.ap}`; };
  const isOpen = () => { const m = nowMin(); return m >= 420 && m < 1380; };
  const expressOK = () => { const m = nowMin(); return m >= 420 && m < 1350; };
  function nextSlot() {
    const now = nowMin(), eta = area().eta;
    let s = Math.ceil((now + eta) / 15) * 15, pre = '';
    if (now < 420) s = Math.ceil((420 + eta) / 15) * 15;
    else if (s > 1350) { s = Math.ceil((420 + eta) / 15) * 15; pre = 'tomorrow '; }
    return pre + range(s, s + 30);
  }
  function slotList(day) {
    const now = nowMin(), out = [];
    for (let h = 8; h < 23; h++) {
      const start = h * 60;
      if (day === 0 && start < now + area().eta + 30) continue;
      out.push({ id: `${day}-${h}`, label: range(start, start + 60), full: (h * 7 + day * 3) % 5 === 0 });
    }
    return out;
  }
  function validSlot() {
    const s = state.slot;
    if (s.id === 'express') { if (expressOK()) return; }
    else { const hit = slotList(s.day).find((x) => x.id === s.id && !x.full); if (hit) return; }
    if (expressOK()) state.slot = { day: 0, id: 'express' };
    else { const t = slotList(0).find((x) => !x.full); state.slot = t ? { day: 0, id: t.id } : { day: 1, id: slotList(1).find((x) => !x.full).id }; }
  }
  function slotLabel() {
    validSlot();
    const s = state.slot;
    if (s.id === 'express') return `Express, in about ${area().eta} min`;
    const hit = slotList(s.day).find((x) => x.id === s.id);
    return `${s.day ? 'Tomorrow' : 'Today'}, ${hit ? hit.label : ''}`;
  }

  /* ---------- cart ---------- */
  const qtyOf = (id) => state.cart.reduce((n, l) => n + (l.id === id ? l.qty : 0), 0);
  const unitPrice = (id, o = 0) => r3(BY[id].p * opts(BY[id])[o][1]);
  const lineKey = (l) => `${l.id}|${l.o}|${l.r}`;
  function totals() {
    const sub = r3(state.cart.reduce((n, l) => n + unitPrice(l.id, l.o) * l.qty, 0));
    const n = state.cart.reduce((x, l) => x + l.qty, 0);
    let disc = 0, msg = '', freeDel = false;
    if (state.promo === 'FRESH20') { if (sub >= 5) disc = Math.min(r3(sub * 0.2), 3); else msg = `FRESH20 starts at OMR 5.000. Add ${omr(5 - sub)} more.`; }
    if (state.promo === 'SOUQ1') { if (sub >= 6) disc = 1; else msg = `SOUQ1 starts at OMR 6.000. Add ${omr(6 - sub)} more.`; }
    if (state.promo === 'FREEDEL') freeDel = true;
    const del = !n ? 0 : (sub >= FREE || freeDel ? 0 : area().fee);
    return { sub, n, disc, msg, del, freeDel, total: r3(sub - disc + del), left: r3(Math.max(0, FREE - sub)) };
  }

  function add(id, o = 0, r = 0, n = 1, from = null, quiet = false) {
    const p = BY[id];
    if (!p || p.s <= 0) return 0;
    const room = p.s - qtyOf(id);
    if (room <= 0) { toast(`Sorry, only ${p.s} ${p.n.toLowerCase()} left in stock`); return 0; }
    n = Math.min(n, room);
    const hit = state.cart.find((l) => l.id === id && l.o === o && l.r === r);
    if (hit) hit.qty += n; else state.cart.push({ id, o, r, qty: n });
    changed(id);
    if (from) fly(from, id);
    if (!quiet) toast(`${p.n} added · ${qtyOf(id)} in basket`);
    return n;
  }
  function dec(id) {
    for (let i = state.cart.length - 1; i >= 0; i--) {
      const l = state.cart[i];
      if (l.id === id) { l.qty -= 1; if (l.qty <= 0) state.cart.splice(i, 1); break; }
    }
    changed(id);
    const q = qtyOf(id);
    toast(q ? `${BY[id].n} · ${q} in basket` : `${BY[id].n} removed`);
  }
  function inc(id, from) {
    const last = [...state.cart].reverse().find((l) => l.id === id);
    return add(id, last ? last.o : 0, last ? last.r : 0, 1, from);
  }
  function changed(id) {
    save();
    if (id) syncCtl(id); else PRODUCTS.forEach((p) => syncCtl(p.id));
    renderBadges();
    if ($('#cart').open) renderCart();
    if ($('#wish').open) renderWish();
  }

  /* ---------- controls on cards ---------- */
  function ctlHTML(p) {
    if (p.s <= 0) return `<button type="button" class="add notify" data-act="notify" data-id="${p.id}" aria-label="Tell me when ${esc(p.n)} are back">Notify me</button>`;
    const q = qtyOf(p.id);
    if (!q) return `<button type="button" class="add" data-act="add" data-id="${p.id}" aria-label="Add ${esc(p.n)} to basket">${icon('plus')}<span>Add</span></button>`;
    return `<div class="step" role="group" aria-label="${esc(p.n)} in basket"><button type="button" data-act="dec" data-id="${p.id}" aria-label="One less ${esc(p.n)}">${icon('minus')}</button><output>${q}</output><button type="button" data-act="inc" data-id="${p.id}" aria-label="One more ${esc(p.n)}"${q >= p.s ? ' aria-disabled="true"' : ''}>${icon('plus')}</button></div>`;
  }
  function syncCtl(id) {
    const p = BY[id];
    $$(`[data-ctl="${id}"]`).forEach((el) => {
      const had = el.contains(document.activeElement) ? document.activeElement.dataset.act : null;
      el.innerHTML = ctlHTML(p);
      if (had) { const next = el.querySelector(`[data-act="${had}"]`) || el.querySelector('[data-act="inc"]') || el.querySelector('button'); if (next) next.focus({ preventScroll: true }); }
    });
  }

  const tagsHTML = (p, cls = 'tags') => {
    const t = [];
    if (p.was) t.push(`<span class="tag tag-offer">−${Math.round((1 - p.p / p.was) * 100)}%</span>`);
    if (p.loc) t.push('<span class="tag tag-local">Omani</span>');
    if (p.org) t.push('<span class="tag tag-org">Organic</span>');
    return t.length ? `<div class="${cls}">${t.join('')}</div>` : '';
  };
  const favBtn = (p) => { const on = state.wish.includes(p.id); return `<button type="button" class="fav" data-fav="${p.id}" aria-pressed="${on}" aria-label="Save ${esc(p.n)} to favourites">${icon('heart')}</button>`; };
  const priceHTML = (p) => `<p class="price"><b><small>OMR</small>${p.p.toFixed(3)}</b>${p.was ? `<s><span class="sr">was </span>${p.was.toFixed(3)}</s>` : ''}</p>`;
  const stockLine = (p) => (p.s <= 0 ? '<p class="stock-low" style="color:var(--soft)">Sold out today</p>' : p.s <= 5 ? `<p class="stock-low">Only ${p.s} left</p>` : '');

  function cardHTML(p, i = 0) {
    return `<article class="card" style="animation-delay:${Math.min(i, 16) * 30}ms">
      <div class="card-art" data-qv="${p.id}" style="background:${tint(p)}">${art(p.id)}${tagsHTML(p)}</div>${favBtn(p)}
      <div class="card-body">
        <h3><button type="button" data-qv="${p.id}">${esc(p.n)}</button></h3>
        <p class="ar" lang="ar" dir="rtl">${p.ar}</p>
        <p class="unit">${esc(opts(p)[0][0])} · ${esc(p.from)}</p>${stockLine(p)}
        <div class="card-foot">${priceHTML(p)}<div data-ctl="${p.id}">${ctlHTML(p)}</div></div>
      </div></article>`;
  }

  /* ---------- shop listing ---------- */
  const grid = $('[data-grid]');
  function filtered() {
    const q = state.q.trim().toLowerCase();
    const words = q.split(/\s+/).filter(Boolean);
    let list = PRODUCTS.filter((p) => {
      if (state.cat !== 'all' && p.c !== state.cat) return false;
      if (state.flags.organic && !p.org) return false;
      if (state.flags.local && !p.loc) return false;
      if (state.flags.offer && !p.was) return false;
      if (!words.length) return true;
      const hay = `${p.n} ${p.ar} ${p.c} ${CATS.find((c) => c.id === p.c).en} ${p.from} ${p.d}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
    const by = { pop: (a, b) => a.pop - b.pop, low: (a, b) => a.p - b.p, high: (a, b) => b.p - a.p, name: (a, b) => a.n.localeCompare(b.n), deal: (a, b) => ((b.was ? 1 - b.p / b.was : 0) - (a.was ? 1 - a.p / a.was : 0)) || a.pop - b.pop };
    list = list.sort(by[state.sort]);
    return list;
  }
  function renderGrid() {
    const list = filtered();
    grid.innerHTML = list.length ? list.map(cardHTML).join('') : `<div class="empty" style="grid-column:1/-1">${art('bag')}<b>Nothing here yet</b><p>No products match${state.q ? ` “${esc(state.q)}”` : ''} with these filters.</p><button type="button" class="btn btn-leaf btn-sm" data-reset>Clear all filters</button></div>`;
    const any = state.q || state.cat !== 'all' || Object.values(state.flags).some(Boolean);
    const cat = CATS.find((c) => c.id === state.cat);
    $('[data-count-line]').innerHTML = `Showing <b>${list.length}</b> of ${PRODUCTS.length} products${state.cat !== 'all' ? ` in ${esc(cat.en)}` : ''}${state.q ? ` for “${esc(state.q)}”` : ''}`;
    $('.result-line [data-reset]').hidden = !any;
    $$('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat)));
    $$('[data-flag]').forEach((b) => b.setAttribute('aria-pressed', String(state.flags[b.dataset.flag])));
  }
  const count = (id) => (id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.c === id).length);
  $('[data-aisles]').innerHTML = CATS.map((c) => `<button type="button" class="aisle" data-cat="${c.id}" data-jump aria-pressed="false"><span class="art">${art(c.art)}</span><b>${esc(c.en)}</b><span lang="ar" dir="rtl">${c.ar}</span><small>${count(c.id)} items</small></button>`).join('');
  $('[data-cats]').innerHTML = CATS.map((c) => `<button type="button" class="cat" data-cat="${c.id}" aria-pressed="false">${esc(c.en)} <span lang="ar" dir="rtl">${c.ar}</span></button>`).join('');

  const q = $('#q');
  q.addEventListener('input', () => { state.q = q.value; $('[data-clear-q]').hidden = !q.value; renderGrid(); });
  $('[data-clear-q]').addEventListener('click', () => { q.value = ''; state.q = ''; $('[data-clear-q]').hidden = true; renderGrid(); q.focus(); });
  $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; renderGrid(); });
  function resetFilters() { state.q = ''; q.value = ''; state.cat = 'all'; state.flags = { organic: false, local: false, offer: false }; $('[data-clear-q]').hidden = true; renderGrid(); }

  /* ---------- deals ---------- */
  $('[data-deals]').innerHTML = DEALS.map(([id, pct]) => {
    const p = BY[id];
    return `<article class="deal"><div class="deal-art" data-qv="${id}" style="background:${tint(p)}">${art(id)}<span class="off">−${Math.round((1 - p.p / p.was) * 100)}%</span></div>
      <h3><button type="button" data-qv="${id}">${esc(p.n)}</button></h3><p class="ar" lang="ar" dir="rtl" style="color:var(--soft)">${p.ar}</p>
      <p class="claimed">${pct}% claimed · ${esc(opts(p)[0][0])}</p><div class="meter" aria-hidden="true"><i style="transform:scaleX(${pct / 100})"></i></div>
      <div class="card-foot">${priceHTML(p)}<div data-ctl="${id}">${ctlHTML(p)}</div></div></article>`;
  }).join('');
  const clock = { h: $('[data-h]'), m: $('[data-m]'), s: $('[data-s]') };
  function tickClock() {
    const m = muscat();
    let left = 86400 - (m.getHours() * 3600 + m.getMinutes() * 60 + m.getSeconds());
    const h = Math.floor(left / 3600); left -= h * 3600;
    const mm = Math.floor(left / 60), ss = left - mm * 60;
    const set = (el, v) => { v = String(v).padStart(2, '0'); if (el.textContent !== v) el.textContent = v; };
    set(clock.h, h); set(clock.m, mm); set(clock.s, ss);
  }

  /* ---------- area + slots ---------- */
  const areaSelects = $$('[data-area]');
  areaSelects.forEach((s) => { s.innerHTML = AREAS.map((a) => `<option value="${a.id}">${esc(a.n)}</option>`).join(''); s.value = state.area; });
  function renderArea(flash) {
    const a = area();
    areaSelects.forEach((s) => { s.value = a.id; });
    const eta = $('[data-eta]'), fee = $('[data-fee]');
    eta.textContent = `about ${a.eta} min`;
    fee.textContent = omr(a.fee);
    $$('[data-eta-short]').forEach((e) => { e.textContent = `${a.eta} min`; });
    if (flash && !reduced.matches) [eta, fee].forEach((el) => { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); });
    renderLive();
  }
  function renderLive() {
    $('[data-next-slot]').textContent = nextSlot();
    const open = isOpen();
    $('[data-open-dot]').classList.toggle('is-closed', !open);
    $('[data-open-text]').textContent = open ? 'Open now · 7 am to 11 pm' : 'Closed now · opens at 7 am, schedule a slot';
  }
  areaSelects.forEach((s) => s.addEventListener('change', () => {
    state.area = s.value; save(); renderArea(true); renderBadges();
    if ($('#cart').open) renderCart();
    toast(`Delivering to ${area().n} · about ${area().eta} min`);
  }));

  /* ---------- header badges + bottom bar ---------- */
  const cartBtn = $('#cartBtn'), mbar = $('[data-mbar]');
  function renderBadges() {
    const t = totals();
    $('[data-count]').textContent = t.n;
    $('[data-cart-total]').textContent = omr(t.total);
    cartBtn.setAttribute('aria-label', `Basket, ${t.n} item${t.n === 1 ? '' : 's'}, ${omr(t.total)}`);
    $('[data-mbar-total]').textContent = omr(t.total);
    $('[data-mbar-n]').textContent = `${t.n} item${t.n === 1 ? '' : 's'} · ${t.left > 0 ? `${omr(t.left)} to free delivery` : 'free delivery'}`;
    $('[data-mbar-free]').style.transform = `scaleX(${Math.min(1, t.sub / FREE)})`;
    const on = t.n > 0;
    mbar.classList.toggle('is-on', on);
    document.body.classList.toggle('has-bar', on && phone.matches);
    const w = state.wish.length;
    $$('[data-wish-badge]').forEach((b) => { b.textContent = w; b.dataset.n = w; });
    $$('[data-wish-n]').forEach((b) => { b.textContent = w; });
    $('#wishBtn').setAttribute('aria-label', `Favourites, ${w} saved`);
  }
  phone.addEventListener('change', renderBadges);
  function bump() {
    const el = phone.matches && mbar.classList.contains('is-on') ? mbar.querySelector('.ic') : $('[data-count]');
    [el, $('[data-count]')].forEach((e) => { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); });
  }

  /* ---------- fly to cart ---------- */
  function fly(from, id) {
    const target = phone.matches && mbar.classList.contains('is-on') ? mbar.querySelector('.ic') : cartBtn;
    const r = from instanceof Element ? from.getBoundingClientRect() : from;
    if (reduced.matches || !r || !r.width || typeof document.body.animate !== 'function') { bump(); return; }
    const t = target.getBoundingClientRect();
    const size = 72;
    const x0 = r.left + r.width / 2 - size / 2, y0 = r.top + r.height / 2 - size / 2;
    const dx = t.left + t.width / 2 - size / 2 - x0, dy = t.top + t.height / 2 - size / 2 - y0;
    const node = document.createElement('div');
    node.className = 'flyer';
    node.style.left = `${x0}px`; node.style.top = `${y0}px`;
    node.innerHTML = `<div>${art(id)}</div>`;
    document.body.append(node);
    const dur = 720;
    node.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${dx}px)` }], { duration: dur, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' });
    const lift = Math.min(140, 60 + Math.abs(dy) * 0.2);
    const inner = node.firstElementChild.animate([
      { transform: 'translateY(0) scale(.9) rotate(0)', opacity: 1 },
      { transform: `translateY(${Math.min(0, dy) - lift}px) scale(1.05) rotate(-20deg)`, opacity: 1, offset: 0.4, easing: 'cubic-bezier(.4,0,1,1)' },
      { transform: `translateY(${dy}px) scale(.25) rotate(20deg)`, opacity: 0.7 },
    ], { duration: dur, easing: 'cubic-bezier(0,.4,.6,1)', fill: 'forwards' });
    inner.onfinish = () => { node.remove(); bump(); };
  }

  /* ---------- toast ---------- */
  const toastEl = $('[data-toast]');
  let toastT;
  function toast(msg) {
    $('[data-toast-text]').textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  }

  /* ---------- dialogs ---------- */
  function openDlg(d, opener) {
    d._opener = opener || document.activeElement;
    if (!d.open) d.showModal();
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-open')));
  }
  function closeDlg(d, then) {
    if (!d.open) { if (then) then(); return; }
    d.classList.remove('is-open');
    const done = () => {
      if (d.open) d.close();
      if (d.id === 'co') stopTracker();
      if (then) then();
      else { const o = d._opener; if (o && document.contains(o) && o.offsetParent !== null) o.focus({ preventScroll: true }); }
    };
    if (reduced.matches) done(); else setTimeout(done, 300);
  }
  $$('dialog').forEach((d) => {
    d.addEventListener('cancel', (e) => { e.preventDefault(); closeDlg(d); });
    d.addEventListener('click', (e) => { if (e.target === d) closeDlg(d); });
  });

  /* ---------- quick view ---------- */
  const qv = $('#qv'), qvIn = $('[data-qv-in]');
  let qvS = null;
  function qvPrice() { return r3(unitPrice(qvS.id, qvS.o) * qvS.q); }
  function renderQV() {
    const p = BY[qvS.id], left = p.s - qtyOf(p.id);
    const stock = p.s <= 0 ? '<p class="stock out"><i></i>Sold out today. Back in stock soon.</p>' : left <= 0 ? `<p class="stock low"><i></i>All ${p.s} in stock are already in your basket</p>` : p.s <= 5 ? `<p class="stock low"><i></i>Only ${p.s} left in stock</p>` : '<p class="stock"><i></i>In stock, picked fresh today</p>';
    const o = opts(p);
    qvIn.innerHTML = `<div class="qv-art" style="background:${tint(p)}">${art(p.id, p.n)}</div>
      <div class="qv-info">
        <button type="button" class="x" data-close aria-label="Close quick view">${icon('x')}</button>
        ${tagsHTML(p, 'qv-tags')}
        <h2 id="qv-title">${esc(p.n)}</h2><p class="ar" lang="ar" dir="rtl">${p.ar}</p>
        <p class="qv-desc">${esc(p.d)}</p>
        <p class="qv-meta"><span>${icon('pin')}${esc(p.from)}</span><span>${icon('clock')}Arrives in about ${area().eta} min</span></p>
        ${o.length > 1 ? `<fieldset class="opt"><legend>Size</legend><div class="pills">${o.map(([l, m], i) => `<label><input type="radio" name="qv-o" value="${i}"${i === qvS.o ? ' checked' : ''}><span>${esc(l)}</span><small>${omr(p.p * m)}</small></label>`).join('')}</div></fieldset>` : `<p class="qv-meta" style="margin-top:14px"><span>${icon('box')}${esc(o[0][0])}</span></p>`}
        ${p.rip ? `<fieldset class="opt"><legend>How ripe?</legend><div class="pills">${RIPE.map(([l, s], i) => `<label><input type="radio" name="qv-r" value="${i}"${i === qvS.r ? ' checked' : ''}><span>${l}</span><small>${s}</small></label>`).join('')}</div></fieldset>` : ''}
        ${stock}
        ${p.s > 0 ? `<div class="qv-buy"><div class="step light" role="group" aria-label="Quantity"><button type="button" data-qvq="-1" aria-label="One less">${icon('minus')}</button><output data-qvn>${qvS.q}</output><button type="button" data-qvq="1" aria-label="One more">${icon('plus')}</button></div><button type="button" class="btn btn-leaf" data-qv-add${left <= 0 ? ' disabled' : ''}>${icon('basket')}<span data-qv-price>Add · ${omr(qvPrice())}</span></button></div>` : `<div class="qv-buy"><button type="button" class="btn btn-ghost" data-act="notify" data-id="${p.id}">Tell me when it is back</button></div>`}
        <button type="button" class="qv-fav" data-fav="${p.id}" aria-pressed="${state.wish.includes(p.id)}">${icon('heart')}<span>${state.wish.includes(p.id) ? 'Saved to favourites' : 'Save to favourites'}</span></button>
      </div>`;
  }
  function openQV(id, opener) {
    const last = [...state.cart].reverse().find((l) => l.id === id);
    qvS = { id, o: last ? last.o : 0, r: last ? last.r : 0, q: 1 };
    renderQV();
    openDlg(qv, opener);
  }
  qv.addEventListener('change', (e) => {
    if (e.target.name === 'qv-o') qvS.o = +e.target.value;
    if (e.target.name === 'qv-r') qvS.r = +e.target.value;
    const pr = $('[data-qv-price]', qv); if (pr) pr.textContent = `Add · ${omr(qvPrice())}`;
  });
  qv.addEventListener('click', (e) => {
    const b = e.target.closest('[data-qvq]');
    if (b) {
      const p = BY[qvS.id], max = Math.max(1, p.s - qtyOf(p.id));
      qvS.q = Math.max(1, Math.min(max, qvS.q + +b.dataset.qvq));
      if (+b.dataset.qvq > 0 && qvS.q >= max && max < 99) toast(`Only ${p.s} in stock`);
      $('[data-qvn]', qv).textContent = qvS.q;
      $('[data-qv-price]', qv).textContent = `Add · ${omr(qvPrice())}`;
      return;
    }
    if (e.target.closest('[data-qv-add]')) {
      const r = $('.qv-art img', qv).getBoundingClientRect();
      const { id, o, r: rp, q: n } = qvS;
      const p = BY[id];
      closeDlg(qv, () => {
        const added = add(id, o, p.rip ? rp : 0, n, r, true);
        if (added) toast(`${p.n}, ${opts(p)[o][0]}${p.rip ? `, ${RIPE[rp][0].toLowerCase()}` : ''} · ${qtyOf(id)} in basket`);
        const back = qv._opener; if (back && document.contains(back)) back.focus({ preventScroll: true });
      });
    }
  });

  /* ---------- favourites ---------- */
  function toggleFav(id, btn) {
    const i = state.wish.indexOf(id);
    if (i >= 0) state.wish.splice(i, 1); else state.wish.push(id);
    const on = i < 0;
    save();
    $$(`[data-fav="${id}"]`).forEach((b) => { b.setAttribute('aria-pressed', String(on)); const s = b.querySelector('span'); if (s) s.textContent = on ? 'Saved to favourites' : 'Save to favourites'; });
    if (btn && !reduced.matches) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
    toast(on ? `${BY[id].n} saved to favourites` : `${BY[id].n} removed from favourites`);
    renderBadges();
    const wd = $('#wish');
    if (wd.open) { renderWish(); if (!wd.contains(document.activeElement)) $('[data-close]', wd).focus(); }
  }
  function renderWish() {
    const body = $('[data-wish-body]');
    if (!state.wish.length) { body.innerHTML = `<div class="empty-cart">${art('strawberry')}<b>Nothing saved yet</b><p>Tap the heart on any product to keep it here for next time.</p><button type="button" class="btn btn-leaf" data-close data-goto="#shop">Browse the shop</button></div>`; return; }
    body.innerHTML = `<ul class="lines">${state.wish.map((id) => { const p = BY[id]; return `<li class="line"><span class="thumb" style="background:${tint(p)}">${art(id)}</span><div><b>${esc(p.n)}</b><small>${esc(opts(p)[0][0])} · ${omr(p.p)}</small></div><span></span><div class="row2"><div data-ctl="${id}">${ctlHTML(p)}</div><button type="button" class="rm" data-fav="${id}" aria-pressed="true" aria-label="Remove ${esc(p.n)} from favourites">${icon('trash')}Remove</button></div></li>`; }).join('')}</ul>`;
  }

  /* ---------- basket drawer ---------- */
  const cart = $('#cart'), cartBody = $('[data-cart-body]'), cartFoot = $('[data-cart-foot]');
  let slotOpen = false, slotDay = 0;
  function lineHTML(l) {
    const p = BY[l.id], o = opts(p)[l.o][0], k = lineKey(l);
    const max = p.s - qtyOf(p.id) <= 0;
    return `<li class="line"><span class="thumb" style="background:${tint(p)}">${art(p.id)}</span>
      <div><b>${esc(p.n)}</b><small>${esc(o)}${p.rip ? ` · ${RIPE[l.r][0]}` : ''}</small></div>
      <span class="lp">${omr(unitPrice(l.id, l.o) * l.qty)}</span>
      <div class="row2"><div class="step light" role="group" aria-label="${esc(p.n)}, ${esc(o)}, quantity"><button type="button" data-line="${k}" data-d="-1" data-fk="${k}|-" aria-label="One less">${icon('minus')}</button><output>${l.qty}</output><button type="button" data-line="${k}" data-d="1" data-fk="${k}|+" aria-label="One more"${max ? ' aria-disabled="true"' : ''}>${icon('plus')}</button></div>
      <button type="button" class="rm" data-rm="${k}" aria-label="Remove ${esc(p.n)}">${icon('trash')}Remove</button></div></li>`;
  }
  function slotsHTML() {
    validSlot();
    const list = slotList(slotDay);
    const exp = slotDay === 0 && expressOK();
    return `<div class="day-tabs" role="group" aria-label="Day"><button type="button" data-day="0" aria-pressed="${slotDay === 0}">Today</button><button type="button" data-day="1" aria-pressed="${slotDay === 1}">Tomorrow</button></div>
      <fieldset><legend class="sr">Delivery time</legend><div class="slots">
      ${exp ? `<label class="express"><input type="radio" name="slot" value="express"${state.slot.id === 'express' ? ' checked' : ''}><span>Express · about ${area().eta} min<small>The next rider to ${esc(area().n)}</small></span></label>` : ''}
      ${list.map((s) => `<label><input type="radio" name="slot" value="${s.id}"${state.slot.id === s.id ? ' checked' : ''}${s.full ? ' disabled' : ''}><span>${s.label}<small>${s.full ? 'Full' : 'Free slot'}</small></span></label>`).join('') || '<p class="msg">No more slots today. Try tomorrow.</p>'}
      </div></fieldset>`;
  }
  function renderCart() {
    const t = totals();
    $('[data-cart-n]').textContent = t.n ? `· ${t.n} item${t.n === 1 ? '' : 's'}` : '';
    if (!t.n) {
      cartBody.innerHTML = `<div class="empty-cart">${art('bag')}<b>Your basket is empty</b><p>Fresh mangoes, laban and bread are a tap away.</p><button type="button" class="btn btn-leaf" data-close data-goto="#shop">Start shopping</button></div>`;
      cartFoot.hidden = true;
      return;
    }
    cartFoot.hidden = false;
    const fk = document.activeElement && cart.contains(document.activeElement) ? (document.activeElement.dataset.fk || document.activeElement.id) : null;
    const promoVal = $('#promo', cart) ? $('#promo', cart).value : state.promoDraft;
    const pct = Math.min(100, (t.sub / FREE) * 100);
    cartBody.innerHTML = `
      <div class="free${t.left <= 0 || t.freeDel ? ' is-free' : ''}" aria-live="polite">${t.left <= 0 ? 'You have unlocked free delivery.' : t.freeDel ? 'Free delivery with FREEDEL.' : `Add <b>${omr(t.left)}</b> more for free delivery.`}<div class="meter"><i style="transform:scaleX(${pct / 100})"></i></div></div>
      <ul class="lines">${state.cart.map(lineHTML).join('')}</ul>
      <div class="box"><fieldset><legend>If something is out of stock</legend><div class="radios">${SUBS.map(([k, n, d]) => `<label class="radio"><input type="radio" name="sub" value="${k}"${state.sub === k ? ' checked' : ''}><span><b>${n}</b><small>${d}</small></span></label>`).join('')}</div></fieldset></div>
      <div class="box"><h3>Delivery time</h3><div class="slot-sel"><b data-slot-label>${esc(slotLabel())}</b><button type="button" class="btn btn-ghost btn-sm" data-slot-toggle aria-expanded="${slotOpen}" aria-controls="slot-picker" data-fk="slot-toggle">${slotOpen ? 'Done' : 'Change'}</button></div><div id="slot-picker" ${slotOpen ? '' : 'hidden'}>${slotsHTML()}</div></div>
      <div class="box"><h3><label for="promo">Promo code</label></h3>
        ${state.promo ? `<div class="slot-sel"><b>${icon('tag')} ${state.promo} applied</b><button type="button" class="btn btn-ghost btn-sm" data-promo-rm data-fk="promo-rm">Remove</button></div>` : `<div class="promo-row"><input id="promo" autocomplete="off" spellcheck="false" placeholder="Try FRESH20" value="${esc(promoVal)}" aria-describedby="promo-msg"><button type="button" class="btn btn-leaf btn-sm" data-promo-apply data-fk="promo-apply">Apply</button></div>`}
        <p class="msg${t.msg ? ' bad' : state.promo ? ' ok' : ''}" id="promo-msg" aria-live="polite">${t.msg ? esc(t.msg) : state.promo === 'FRESH20' ? `20% off, up to OMR 3.000.` : state.promo === 'SOUQ1' ? 'OMR 1.000 off your basket.' : state.promo === 'FREEDEL' ? 'Delivery is on us.' : 'Codes to try: FRESH20, SOUQ1, FREEDEL.'}</p>
      </div>`;
    cartFoot.innerHTML = `<dl class="totals">
        <div><dt>Subtotal</dt><dd>${omr(t.sub)}</dd></div>
        ${t.disc ? `<div class="disc"><dt>Promo ${state.promo}</dt><dd>− ${omr(t.disc)}</dd></div>` : ''}
        <div><dt>Delivery to ${esc(area().n)}</dt><dd>${t.del ? omr(t.del) : 'Free'}</dd></div>
        <div class="grand"><dt>Total</dt><dd>${omr(t.total)}</dd></div></dl>
      <button type="button" class="btn btn-leaf" data-checkout>Checkout · ${omr(t.total)}${icon('arrow')}</button>`;
    if (fk) {
      const el = cart.querySelector(`[data-fk="${CSS.escape(fk)}"]`) || cart.querySelector(`#${CSS.escape(fk)}`);
      if (el) el.focus({ preventScroll: true });
      else { const first = cart.querySelector('[data-line]'); (first || cart.querySelector('[data-close]')).focus({ preventScroll: true }); }
    }
  }
  function openCart(opener) { slotOpen = false; slotDay = state.slot.day; renderCart(); openDlg(cart, opener); }
  function applyPromo() {
    const inp = $('#promo', cart);
    const code = (inp.value || '').trim().toUpperCase();
    state.promoDraft = code;
    if (!code) { $('#promo-msg').className = 'msg bad'; $('#promo-msg').textContent = 'Type a code first, like FRESH20.'; inp.focus(); return; }
    if (!PROMOS[code]) { $('#promo-msg').className = 'msg bad'; $('#promo-msg').textContent = `${code} is not a valid code. Try FRESH20, SOUQ1 or FREEDEL.`; inp.setAttribute('aria-invalid', 'true'); inp.focus(); return; }
    state.promo = code; state.promoDraft = ''; save();
    renderCart(); renderBadges();
    const rm = $('[data-promo-rm]', cart); if (rm) rm.focus();
    toast(`${code} applied`);
  }
  cart.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'promo') { e.preventDefault(); applyPromo(); } });
  cart.addEventListener('change', (e) => {
    if (e.target.name === 'sub') { state.sub = e.target.value; save(); }
    if (e.target.name === 'slot') {
      state.slot = e.target.value === 'express' ? { day: 0, id: 'express' } : { day: slotDay, id: e.target.value };
      $('[data-slot-label]', cart).textContent = slotLabel();
    }
  });
  cart.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.line) {
      const l = state.cart.find((x) => lineKey(x) === b.dataset.line);
      if (!l) return;
      if (+b.dataset.d > 0) { if (qtyOf(l.id) >= BY[l.id].s) { toast(`Only ${BY[l.id].s} in stock`); return; } l.qty += 1; }
      else { l.qty -= 1; if (l.qty <= 0) state.cart.splice(state.cart.indexOf(l), 1); }
      changed(l.id);
      if (+b.dataset.d > 0) bump();
    } else if (b.dataset.rm) {
      const i = state.cart.findIndex((x) => lineKey(x) === b.dataset.rm);
      if (i >= 0) { const id = state.cart[i].id; state.cart.splice(i, 1); changed(id); toast(`${BY[id].n} removed`); }
    } else if ('slotToggle' in b.dataset) {
      slotOpen = !slotOpen; renderCart();
      if (slotOpen) { const c = $('#slot-picker input:checked', cart) || $('#slot-picker input:not(:disabled)', cart); if (c) c.focus(); }
    } else if (b.dataset.day) {
      slotDay = +b.dataset.day; $('#slot-picker', cart).innerHTML = slotsHTML(); $(`[data-day="${slotDay}"]`, cart).focus();
    } else if ('promoApply' in b.dataset) applyPromo();
    else if ('promoRm' in b.dataset) { state.promo = ''; save(); renderCart(); renderBadges(); $('#promo', cart).focus(); toast('Promo code removed'); }
    else if ('checkout' in b.dataset) closeDlg(cart, () => openCheckout());
  });

  /* ---------- checkout ---------- */
  const co = $('#co'), coForm = $('[data-co-form]'), coFoot = $('[data-co-foot]'), progress = $$('[data-progress] li');
  const cs = { step: 0, name: '', mobile: '', email: '', addr: '', notes: '', pay: 'cod' };
  const STEPS = ['Details', 'Delivery', 'Payment', 'Review'];
  let order = null, timers = [];
  function field(id, label, html, err = '') { return `<div class="field${id === 'addr' || id === 'notes' || id === 'slotSel' || id === 'email' ? ' full' : ''}"><label for="co-${id}">${label}</label>${html}<p class="err" id="co-${id}-err">${err}</p></div>`; }
  function slotOptions() {
    validSlot();
    const t = slotList(0).filter((s) => !s.full), m = slotList(1).filter((s) => !s.full);
    return `${expressOK() ? `<option value="express"${state.slot.id === 'express' ? ' selected' : ''}>Express, in about ${area().eta} min</option>` : ''}
      ${t.length ? `<optgroup label="Today">${t.map((s) => `<option value="${s.id}"${state.slot.id === s.id ? ' selected' : ''}>Today, ${s.label}</option>`).join('')}</optgroup>` : ''}
      <optgroup label="Tomorrow">${m.map((s) => `<option value="${s.id}"${state.slot.id === s.id ? ' selected' : ''}>Tomorrow, ${s.label}</option>`).join('')}</optgroup>`;
  }
  function renderStep() {
    const t = totals();
    progress.forEach((li, i) => { li.classList.toggle('done', i < cs.step); if (i === cs.step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    $('[data-progress]').hidden = false;
    $('#co-title').textContent = 'Checkout';
    let h = '';
    if (cs.step === 0) {
      h = `<div class="co-step"><h3>Your details</h3><p>So the rider can find you and we can confirm your order.</p><div class="fields">
        ${field('name', 'Full name', `<input id="co-name" name="name" autocomplete="name" value="${esc(cs.name)}" aria-describedby="co-name-err">`)}
        ${field('mobile', 'Mobile number', `<div class="prefix"><span aria-hidden="true">+968</span><input id="co-mobile" name="mobile" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="8 digits" value="${esc(cs.mobile)}" aria-describedby="co-mobile-err co-mobile-hint"></div><small id="co-mobile-hint" style="color:var(--soft);font-size:13px">Omani mobile, 8 digits starting with 7 or 9.</small>`)}
        ${field('email', 'Email <small>(optional, for the receipt)</small>', `<input id="co-email" name="email" type="email" autocomplete="email" value="${esc(cs.email)}" aria-describedby="co-email-err">`)}
      </div></div>`;
    } else if (cs.step === 1) {
      h = `<div class="co-step"><h3>Delivery</h3><p>Where and when should we bring it?</p><div class="fields">
        ${field('area', 'Area', `<select id="co-area" name="area">${AREAS.map((a) => `<option value="${a.id}"${a.id === state.area ? ' selected' : ''}>${esc(a.n)} · ${a.eta} min</option>`).join('')}</select>`)}
        ${field('slotSel', 'Delivery time', `<select id="co-slotSel" name="slot">${slotOptions()}</select>`)}
        ${field('addr', 'Building, way and flat or villa number', `<input id="co-addr" name="addr" autocomplete="street-address" placeholder="Building 12, Way 3021, Flat 4" value="${esc(cs.addr)}" aria-describedby="co-addr-err">`)}
        ${field('notes', 'Note for the rider <small>(optional)</small>', `<textarea id="co-notes" name="notes" placeholder="Ring the bell, leave with the guard…">${esc(cs.notes)}</textarea>`)}
      </div></div>`;
    } else if (cs.step === 2) {
      h = `<div class="co-step"><h3>Payment</h3><p>Choose how you would like to pay. No card details are asked in this demo.</p>
        <fieldset class="radios" style="border:0;margin-top:14px"><legend class="sr">Payment method</legend>${PAY.map(([k, n, d]) => `<label class="radio"><input type="radio" name="pay" value="${k}"${cs.pay === k ? ' checked' : ''}><span><b>${n}</b><small>${d}</small></span></label>`).join('')}</fieldset>
        <div class="box" style="margin-top:14px"><h3>If something is out of stock</h3><div class="radios">${SUBS.map(([k, n, d]) => `<label class="radio"><input type="radio" name="sub" value="${k}"${state.sub === k ? ' checked' : ''}><span><b>${n}</b><small>${d}</small></span></label>`).join('')}</div></div></div>`;
    } else {
      const payN = PAY.find(([k]) => k === cs.pay)[1];
      h = `<div class="co-step"><h3>Review your order</h3><p>Check everything, then place your order.</p><div class="review">
        <div class="rv"><div class="rv-h"><span>${t.n} item${t.n === 1 ? '' : 's'}</span><button type="button" data-edit-cart>Edit basket</button></div><ul>${state.cart.map((l) => { const p = BY[l.id]; return `<li><span>${l.qty} × ${esc(p.n)} <small style="color:var(--soft)">${esc(opts(p)[l.o][0])}${p.rip ? `, ${RIPE[l.r][0].toLowerCase()}` : ''}</small></span><b>${omr(unitPrice(l.id, l.o) * l.qty)}</b></li>`; }).join('')}</ul></div>
        <div class="rv"><div class="rv-h"><span>Delivery</span><button type="button" data-goto-step="1">Edit</button></div><p>${esc(cs.name)} · +968 ${esc(cs.mobile)}<br>${esc(cs.addr)}, ${esc(area().n)}<br><b style="color:var(--ink)">${esc(slotLabel())}</b>${cs.notes ? `<br>Note: ${esc(cs.notes)}` : ''}</p></div>
        <div class="rv"><div class="rv-h"><span>Payment</span><button type="button" data-goto-step="2">Edit</button></div><p>${esc(payN)} · ${esc(SUBS.find(([k]) => k === state.sub)[1])} for swaps</p></div>
        <div class="rv"><dl class="totals"><div><dt>Subtotal</dt><dd>${omr(t.sub)}</dd></div>${t.disc ? `<div class="disc"><dt>Promo ${state.promo}</dt><dd>− ${omr(t.disc)}</dd></div>` : ''}<div><dt>Delivery</dt><dd>${t.del ? omr(t.del) : 'Free'}</dd></div><div class="grand"><dt>Total</dt><dd>${omr(t.total)}</dd></div></dl></div>
      </div></div>`;
    }
    coForm.innerHTML = h;
    coForm.removeAttribute('tabindex'); coForm.removeAttribute('aria-label');
    coFoot.classList.remove('is-done');
    coFoot.innerHTML = `<p class="tot">Total<b>${omr(t.total)}</b></p><div class="btns">${cs.step ? '<button type="button" class="btn btn-ghost" data-co-back>Back</button>' : ''}<button type="button" class="btn ${cs.step === 3 ? 'btn-mango' : 'btn-leaf'}" data-co-next>${cs.step === 3 ? 'Place order' : `Continue to ${STEPS[cs.step + 1].toLowerCase()}`}</button></div>`;
    coForm.scrollTop = 0;
  }
  function setErr(id, msg) { const inp = $(`#co-${id}`, co), e = $(`#co-${id}-err`, co); if (e) e.textContent = msg; if (inp) inp.setAttribute('aria-invalid', msg ? 'true' : 'false'); return !msg; }
  function readStep() {
    const v = (n) => (coForm.elements[n] ? coForm.elements[n].value.trim() : '');
    if (cs.step === 0) {
      cs.name = v('name'); cs.mobile = v('mobile'); cs.email = v('email');
      const digits = cs.mobile.replace(/\D/g, '').replace(/^968(?=\d{8}$)/, '');
      const ok = [
        setErr('name', cs.name.length >= 2 ? '' : 'Please enter your name.'),
        setErr('mobile', /^[79]\d{7}$/.test(digits) ? '' : 'Enter an 8-digit Omani mobile number starting with 7 or 9.'),
        setErr('email', !cs.email || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cs.email) ? '' : 'Check the email address, like name@example.com.'),
      ];
      if (ok.every(Boolean)) cs.mobile = `${digits.slice(0, 4)} ${digits.slice(4)}`;
      return ok.every(Boolean);
    }
    if (cs.step === 1) { cs.addr = v('addr'); cs.notes = v('notes'); return setErr('addr', cs.addr.length >= 4 ? '' : 'Please add your building, way and flat or villa number.'); }
    if (cs.step === 2) { const c = coForm.querySelector('input[name="pay"]:checked'); if (c) cs.pay = c.value; return true; }
    return true;
  }
  function focusStep() { const first = coForm.querySelector('[aria-invalid="true"]') || coForm.querySelector('input:not([type=radio]),select,textarea') || coForm.querySelector('input:checked') || $('h3', coForm); if (first) { if (first.tagName === 'H3') first.setAttribute('tabindex', '-1'); first.focus(); } }
  function openCheckout() { cs.step = 0; order = null; renderStep(); openDlg(co, cartBtn); setTimeout(focusStep, 60); }
  co.addEventListener('change', (e) => {
    if (e.target.name === 'area') { state.area = e.target.value; save(); renderArea(false); renderBadges(); const s = $('#co-slotSel', co); if (s) s.innerHTML = slotOptions(); renderFootTotal(); }
    if (e.target.name === 'slot') { const v = e.target.value; state.slot = v === 'express' ? { day: 0, id: 'express' } : { day: +v.split('-')[0], id: v }; }
    if (e.target.name === 'sub') { state.sub = e.target.value; save(); }
    if (e.target.name === 'pay') cs.pay = e.target.value;
  });
  function renderFootTotal() { const b = $('.tot b', coFoot); if (b) b.textContent = omr(totals().total); }
  coForm.addEventListener('submit', (e) => e.preventDefault());
  coForm.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') setErr(e.target.id.replace('co-', ''), ''); });
  coForm.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'radio') { e.preventDefault(); next(); } });
  function next() {
    if (order) return;
    if (!readStep()) { focusStep(); return; }
    if (cs.step < 3) { cs.step += 1; renderStep(); focusStep(); return; }
    placeOrder();
  }
  coFoot.addEventListener('click', (e) => {
    if (e.target.closest('[data-co-next]')) next();
    else if (e.target.closest('[data-co-back]')) { readStep(); cs.step = Math.max(0, cs.step - 1); renderStep(); focusStep(); }
    else if (e.target.closest('[data-track-replay]')) runTracker();
    else if (e.target.closest('[data-track-done]')) closeDlg(co, () => { document.getElementById('shop').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth' }); q.focus({ preventScroll: true }); });
  });
  coForm.addEventListener('click', (e) => {
    const g = e.target.closest('[data-goto-step]');
    if (g) { cs.step = +g.dataset.gotoStep; renderStep(); focusStep(); }
    if (e.target.closest('[data-edit-cart]')) closeDlg(co, () => openCart(cartBtn));
  });

  const SCOOTER = `<svg viewBox="0 0 120 84" aria-hidden="true" focusable="false"><g fill="none" stroke="#25402d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <rect x="10" y="26" width="32" height="26" rx="5" fill="#1e7f45"/><path d="M19 40c3-6 9-8 13-6-2 6-8 8-13 6z" fill="#c2e66b" stroke-width="2"/>
    <path d="M14 62c0-8 6-10 12-10h34l8 10z" fill="#ffc23d"/><path d="M68 62l10-30h10"/><path d="M84 32l-2-6"/>
    <path d="M46 52c0-14 6-24 14-26l8 3-4 23z" fill="#1e7f45"/><path d="M62 30l16 2"/><path d="M50 52l14 2 6 8"/>
    <circle cx="66" cy="16" r="9" fill="#ffc23d"/><path d="M68 13h7"/>
    <circle cx="28" cy="68" r="10" fill="#25402d"/><circle cx="28" cy="68" r="3.5" fill="#fff" stroke="none"/><circle cx="90" cy="68" r="10" fill="#25402d"/><circle cx="90" cy="68" r="3.5" fill="#fff" stroke="none"/>
    <path d="M100 52h10M98 44h8" stroke="#9ec9a9" stroke-width="2.5"/></g></svg>`;
  const STORE = '<svg viewBox="0 0 64 56" aria-hidden="true" focusable="false"><g stroke="#25402d" stroke-width="2.5" stroke-linejoin="round"><path d="M6 24h52v30H6z" fill="#fff"/><path d="M4 12h56l-4 12H8z" fill="#1e7f45"/><path d="M14 12v12M26 12v12M38 12v12M50 12v12" stroke="#fff"/><path d="M24 54V36h16v18" fill="#ffc23d"/></g></svg>';
  const HOME = '<svg viewBox="0 0 64 56" aria-hidden="true" focusable="false"><g stroke="#25402d" stroke-width="2.5" stroke-linejoin="round"><path d="M8 26L32 6l24 20v28H8z" fill="#fff7e4"/><path d="M4 28L32 4l28 24" fill="none" stroke-linecap="round"/><path d="M26 54V38h12v16" fill="#e6452e"/><path d="M14 30h8v8h-8z" fill="#e3f1fb"/></g></svg>';


  function placeOrder() {
    const t = totals();
    order = { no: `SF-${String(Math.floor(10000 + Math.random() * 89999))}`, t, slot: slotLabel(), name: cs.name.split(' ')[0] || 'there', pay: cs.pay, area: area().n, mobile: cs.mobile, email: cs.email, items: t.n };
    state.cart = []; state.promo = ''; save(); changed();
    progress.forEach((li) => li.classList.add('done'));
    $('[data-progress]').hidden = true;
    $('#co-title').textContent = 'Order placed';
    const payLive = cs.pay === 'card' ? 'take the payment on a secure payment page from your bank' : cs.pay === 'cardod' ? 'send a rider with a card machine' : 'tell the rider the exact amount to collect';
    coForm.innerHTML = `<div class="done-hero"><svg class="tick" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="40"/><path d="M25 43l11 11 23-24"/></svg>
      <h3 tabindex="-1">Thank you, ${esc(order.name)}! Order ${order.no} is confirmed.</h3><p>${order.items} item${order.items === 1 ? '' : 's'} · ${omr(order.t.total)} · ${esc(order.slot)} to ${esc(order.area)}</p></div>
      <div class="track"><ol class="track-steps" data-track style="--p:0">
        <li class="on"><span class="node">${icon('check')}</span>Confirmed</li><li><span class="node">${icon('box')}</span>Packed</li><li><span class="node">${icon('scooter')}</span>On the way</li><li><span class="node">${icon('home')}</span>Delivered</li></ol>
        <div class="road" data-road><span class="shop-ic">${STORE}</span><span class="home-ic">${HOME}</span><div class="rider">${SCOOTER}</div></div>
        <p class="track-status" aria-live="polite" data-track-status>Order confirmed. Your picker is starting now.</p>
        <p class="track-note">Simulated and sped up for this demo. A live order would update from the rider’s app.</p></div>
      <div class="notice"><b>What a live site would do</b>Send an SMS to +968 ${esc(order.mobile)}${order.email ? ` and an email receipt to ${esc(order.email)}` : ''}, pass the order to the pickers in the store, ${payLive}, and share a live tracking link.<em>Demo: nothing is sent and no payment is taken.</em></div>`;
    coForm.setAttribute('tabindex', '0'); coForm.setAttribute('aria-label', 'Order confirmation');
    coFoot.classList.add('is-done');
    coFoot.innerHTML = '<p class="tot">Paid<b>Nothing, it’s a demo</b></p><div class="btns"><button type="button" class="btn btn-ghost" data-track-replay>Replay tracker</button><button type="button" class="btn btn-leaf" data-track-done>Back to the shop</button></div>';
    coForm.scrollTop = 0;
    $('.done-hero h3', coForm).focus();
    runTracker();
  }
  function stopTracker() { timers.forEach(clearTimeout); timers = []; }
  function runTracker() {
    stopTracker();
    const steps = $$('[data-track] li', co), road = $('[data-road]', co), status = $('[data-track-status]', co), list = $('[data-track]', co);
    if (!road) return;
    const rider = $('.rider', road);
    road.classList.remove('go'); rider.classList.remove('wheelie');
    rider.style.transition = 'none'; void rider.offsetWidth; rider.style.transition = '';
    steps.forEach((li, i) => li.classList.toggle('on', i === 0)); list.style.setProperty('--p', 0);
    status.textContent = 'Order confirmed. Your picker is starting now.';
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const stage = (i, msg) => { steps.forEach((li, j) => li.classList.toggle('on', j <= i)); list.style.setProperty('--p', i / 3); status.textContent = msg; };
    at(2500, () => stage(1, 'Packed in cold bags, with your substitution choice noted.'));
    at(5000, () => {
      stage(2, `On the way to ${order.area}. Your rider is on a green scooter.`);
      road.style.setProperty('--dist', `${Math.max(60, road.clientWidth - 76 - 58 - 76)}px`);
      rider.classList.add('wheelie'); road.classList.add('go');
    });
    at(13300, () => { stage(3, 'Delivered. Enjoy your groceries!'); rider.classList.remove('wheelie'); });
  }

  /* ---------- weekly basket ---------- */
  const wkItems = $('[data-wk-items]');
  const wkCtl = (id) => { const n = state.wk.items[id] || 0; const p = BY[id]; return n ? `<div class="step light" role="group" aria-label="${esc(p.n)} per delivery"><button type="button" data-wk="${id}" data-d="-1" data-act="dec" aria-label="One less ${esc(p.n)}">${icon('minus')}</button><output>${n}</output><button type="button" data-wk="${id}" data-d="1" data-act="inc" aria-label="One more ${esc(p.n)}">${icon('plus')}</button></div>` : `<button type="button" class="add" data-wk="${id}" data-d="1" data-act="add" aria-label="Add ${esc(p.n)} to the weekly basket">${icon('plus')}<span>Add</span></button>`; };
  function renderWkItems() {
    wkItems.innerHTML = STAPLES.map((id) => { const p = BY[id]; return `<div class="wk-item${state.wk.items[id] ? ' is-on' : ''}" data-wk-item="${id}">${art(id)}<b>${esc(p.n)}</b><small>${esc(opts(p)[0][0])}<b>${omr(p.p)}</b></small><div data-wkctl="${id}" style="display:contents">${wkCtl(id)}</div></div>`; }).join('');
  }
  function syncWk(id) {
    const el = $(`[data-wkctl="${id}"]`), had = el.contains(document.activeElement) ? document.activeElement.dataset.act : null;
    el.innerHTML = wkCtl(id);
    $(`[data-wk-item="${id}"]`).classList.toggle('is-on', !!state.wk.items[id]);
    if (had) { const n = el.querySelector(`[data-act="${had}"]`) || el.querySelector('[data-act="inc"]') || el.querySelector('button'); if (n) n.focus({ preventScroll: true }); }
  }
  $('[data-days]').innerHTML = DAYS.map(([d, full]) => `<label><input type="radio" name="wkday" value="${d}"${state.wk.day === d ? ' checked' : ''}><span aria-hidden="true">${d}</span><span class="sr">${full}</span></label>`).join('');
  $$('input[name="freq"]').forEach((i) => { i.checked = i.value === state.wk.freq; });
  function wkCalc() {
    const f = FREQ[state.wk.freq];
    const ids = Object.keys(state.wk.items).filter((id) => state.wk.items[id] > 0);
    const n = ids.reduce((x, id) => x + state.wk.items[id], 0);
    const shop = r3(ids.reduce((x, id) => x + BY[id].p * state.wk.items[id], 0));
    const saving = r3(shop * f.rate);
    const total = r3(shop - saving);
    const delSaved = shop < FREE ? area().fee : 0;
    return { f, n, shop, save: saving, total, month: r3((saving + delSaved) * f.per) };
  }
  function renderWk() {
    const c = wkCalc(), day = DAYS.find(([d]) => d === state.wk.day)[1];
    $('[data-wk-n]').textContent = c.n;
    $('[data-wk-shop]').textContent = omr(c.shop);
    $('[data-wk-save]').textContent = `− ${omr(c.save)}`;
    $('[data-wk-total]').textContent = omr(c.total);
    $('[data-wk-month]').innerHTML = c.n ? `Delivered ${c.f.n} on ${day}s. You save about <b>${omr(c.month)}</b> a month, free delivery included.` : 'Add a few items to see your monthly saving.';
    save();
  }
  wkItems.addEventListener('click', (e) => {
    const b = e.target.closest('[data-wk]');
    if (!b) return;
    const id = b.dataset.wk;
    state.wk.items[id] = Math.max(0, Math.min(9, (state.wk.items[id] || 0) + +b.dataset.d));
    if (!state.wk.items[id]) delete state.wk.items[id];
    syncWk(id); renderWk();
  });
  $('#weekly').addEventListener('change', (e) => {
    if (e.target.name === 'freq') state.wk.freq = e.target.value;
    if (e.target.name === 'wkday') state.wk.day = e.target.value;
    renderWk();
  });
  $('[data-wk-preset]').addEventListener('click', () => { state.wk.items = { ...PRESET }; renderWkItems(); renderWk(); toast('Starter basket filled · 11 items'); });
  $('[data-wk-clear]').addEventListener('click', () => { state.wk.items = {}; renderWkItems(); renderWk(); $('[data-wk-done]').innerHTML = ''; toast('Weekly basket cleared'); });
  $('[data-wk-start]').addEventListener('click', (e) => {
    const c = wkCalc();
    if (!c.n) { toast('Pick at least one item for your basket first'); return; }
    const day = DAYS.find(([d]) => d === state.wk.day)[1];
    $('[data-wk-done]').innerHTML = `<div class="notice"><b>Your weekly basket is set: ${c.n} items, ${omr(c.total)} ${c.f.n}, on ${day}s.</b>On a live site you would get an SMS and email to confirm, a reminder the evening before each delivery with a link to edit, skip or pause, and payment would be taken at the door.<em>Demo: nothing is sent.</em></div>`;
    e.currentTarget.textContent = 'Update my basket plan';
    toast('Weekly basket set');
  });
  $('[data-wk-add]').addEventListener('click', () => {
    const ids = Object.keys(state.wk.items);
    if (!ids.length) { toast('Pick at least one item for your basket first'); return; }
    let n = 0;
    ids.forEach((id, i) => {
      const from = $(`[data-wk-item="${id}"] img`).getBoundingClientRect();
      setTimeout(() => fly(from, id), reduced.matches ? 0 : i * 90);
      n += add(id, 0, 0, state.wk.items[id], null, true);
    });
    toast(`${n} items added to your basket`);
  });

  /* ---------- recipes ---------- */
  const parseItem = (s) => { const [id, o] = s.split(':'); return { id, o: +(o || 0) }; };
  const recPrice = (r) => r3(r.items.map(parseItem).filter(({ id }) => BY[id].s > 0).reduce((x, { id, o }) => x + unitPrice(id, o), 0));
  $('[data-recipes]').innerHTML = RECIPES.map((r) => {
    const items = r.items.map(parseItem);
    return `<article class="recipe"><div class="plate" style="background:${r.tint}"><div class="dish" aria-hidden="true"><img src="market/${r.id}.webp" alt="" loading="lazy"></div><span class="rec-time">${icon('clock')}${r.time}</span></div>
      <div class="rec-body"><h3>${esc(r.n)}</h3><p class="ar" lang="ar" dir="rtl">${r.ar}</p><p class="meta">Serves ${r.serves} · ${items.length} ingredients</p>
      <ul class="ing" aria-label="Ingredients">${items.map(({ id, o }) => { const p = BY[id], ol = opts(p); return `<li>${esc(p.n)}${ol.length > 1 && o ? ` (${esc(ol[o][0])})` : ''}</li>`; }).join('')}</ul>
      <button type="button" class="btn btn-leaf" data-recipe="${r.id}"><span>Add all ${items.length} ingredients</span><b class="rp">${omr(recPrice(r))}</b></button></div></article>`;
  }).join('');
  $('[data-recipes]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-recipe]');
    if (!b) return;
    const r = RECIPES.find((x) => x.id === b.dataset.recipe);
    const dish = b.closest('.recipe').querySelector('.dish');
    const arts = $$('img', dish);
    let n = 0;
    r.items.map(parseItem).forEach(({ id, o }, i) => {
      const from = (arts[i % arts.length] || dish).getBoundingClientRect();
      const got = add(id, o, 0, 1, null, true);
      if (got) { n += got; setTimeout(() => fly(from, id), reduced.matches ? 0 : i * 110); }
    });
    toast(n ? `${r.n}: ${n} ingredients added` : 'Everything for this recipe is already in your basket');
    const span = b.querySelector('span'), old = span.textContent;
    b.classList.add('done'); span.textContent = 'Added to your basket';
    setTimeout(() => { b.classList.remove('done'); span.textContent = old; }, 2200);
  });

  /* ---------- farms, hero art ---------- */
  const stage = $('.market-stage');
  const picks = [['mango',22,81],['milk',38,17],['lettuce',69,21],['tomato',66,84],['grapes',29,28]];
  let featured = 0, paused = reduced.matches, timer;
  const motion = $('.motion'), spot = $('.spot');
  const pins = picks.map(([id,x,y],i)=>{
    const b = document.createElement('button');
    b.type='button';
    b.className='pin';
    b.style.left=x+'%';
    b.style.top=y+'%';
    b.dataset.qv=id;
    b.setAttribute('aria-label','View '+BY[id].n);
    b.textContent='+';
    b.onpointerenter=b.onfocus=()=>feature(i);
    $('.pins').append(b);
    return b;
  });
  const still = $('.still', stage);
  const fruitIds = ['strawberry','limes','orange','avocado'];
  const fruits = fruitIds.map((id,i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'air-fruit';
    button.dataset.qv = id;
    button.setAttribute('aria-label','View '+BY[id].n);
    button.style.setProperty('--i',i);
    button.innerHTML = `<span><img draggable="false" alt="" src="market/float-${id}.webp"></span>`;
    button.onfocus = button.onpointerenter = () => feature(5+i);
    still.append(button);
    return button;
  });
  const bag = document.createElement('button');
  bag.type = 'button';
  bag.className = 'bag-tap';
  bag.setAttribute('aria-label','Show next featured product');
  still.append(bag);
  const lineup = [0,5,1,6,2,7,3,8,4];
  function advance(step=1){
    feature(lineup[(lineup.indexOf(featured)+step+lineup.length)%lineup.length]);
  }
  function bounce(){
    if(paused || reduced.matches) return;
    const photo = still.firstElementChild;
    photo.animate([{transform:'translateY(0)'},{transform:'translateY(1.5%)',offset:.22},
      {transform:'translateY(-2%)',offset:.52},{transform:'translateY(0)'}],{duration:580,easing:'ease-in-out'});
    fruits.forEach((el,i)=>{
      const x=i%2?1:-1;
      el.firstChild.animate([{transform:'none'},{transform:`translate(${x*24}%,-55%) rotate(${x*28}deg)`,offset:.4},
        {transform:'translateY(6%)',offset:.8},{transform:'none'}],{duration:780,delay:40*i,easing:'ease-out'});
    });
  }
  bag.onclick=$('.market-label').onclick=()=>{advance();bounce()};
  still.addEventListener('pointermove',e=>{
    if(paused || reduced.matches || e.pointerType!=='mouse') return;
    const rect=still.getBoundingClientRect();
    still.style.setProperty('--x',((e.clientX-rect.left)/rect.width-.5).toFixed(3));
    still.style.setProperty('--y',((e.clientY-rect.top)/rect.height-.5).toFixed(3));
  });
  still.onpointerleave=()=>{still.style.removeProperty('--x');still.style.removeProperty('--y')};
  let swipe;
  still.addEventListener('touchstart',e=>{
    swipe=e.touches.length===1 ? e.touches[0] : null;
  },{passive:true});
  still.addEventListener('touchend',e=>{
    if(!swipe)return;
    const dx=e.changedTouches[0].clientX-swipe.clientX;
    const dy=e.changedTouches[0].clientY-swipe.clientY;
    swipe=null;
    if(Math.abs(dx)>Math.max(40,Math.abs(dy)*1.4)){
      if(e.cancelable)e.preventDefault();
      advance(dx<0?1:-1);bounce();
    }
  },{passive:false});
  function feature(i){
    featured=i;
    const p=BY[i<5 ? picks[i][0] : fruitIds[i-5]];
    fruits.forEach((b,j)=>b.classList.toggle('highlight',i===j+5));
    pins.forEach((b,j)=>b.classList.toggle('current',i===j));
    spot.dataset.qv=p.id;
    $('.spot-copy').innerHTML=`<strong>${esc(p.n)}</strong><small>${omr(p.p)} · ${esc(opts(p)[0][0])}</small>`;
    if(!paused && !reduced.matches) $('.spot-copy').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:330});
  }
  function play(stop){
    paused=stop;
    clearInterval(timer);
    motion.innerHTML=stop?'<svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="display:inline-block;vertical-align:-.125em;pointer-events:none" fill="currentColor"><path d="M5 3 21 12 5 21Z"/></svg>':'Ⅱ';
    motion.setAttribute('aria-label',(stop?'Play':'Pause')+' featured products');
    stage.classList.toggle('paused',stop);
    if(stop) still.getAnimations({subtree:true}).forEach(a=>{
      if(!a.animationName)a.cancel();
    });
    if(!stop) timer=setInterval(()=>{
      if(!document.hidden && !document.querySelector('dialog[open]') && !stage.querySelector(".spot:focus-visible,.pin:focus-visible,.air-fruit:focus-visible") && !(matchMedia("(hover:hover)").matches && stage.querySelector(".spot:hover,.pin:hover,.air-fruit:hover"))) advance();
    },2700);
  }
  motion.onclick=()=>{play(!paused);motion.blur()};
  reduced.addEventListener('change',()=>play(reduced.matches));
  feature(0);
  play(paused);
  const reveal = new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(!isIntersecting)return;
    if(!reduced.matches) target.animate([{opacity:.35,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:550,easing:'ease-out'});
    reveal.unobserve(target);
  }));
  $$('.sec-head,.recipe,.deal,.steps li,.farms,.wk-sum,.promo-card').forEach(el=>reveal.observe(el));
  $('[data-farms]').innerHTML = FARMS.map(([k, b, s]) => `<li>${art(k)}<span><b>${b}</b><span>${s}</span></span></li>`).join('');
  $$('[data-art]').forEach((el) => { el.innerHTML = art(el.dataset.art); });

  /* ---------- global clicks ---------- */
  const nav = $('#nav'), burger = $('.burger');
  const setMenu = (open) => { burger.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); $('span', burger).textContent = open ? 'Close' : 'Menu'; };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (nav.classList.contains('is-open') && !t.closest('#nav') && !t.closest('.burger')) setMenu(false);
    if (t.closest('#nav a')) setMenu(false);
    const act = t.closest('[data-act]');
    if (act && !act.dataset.wk) {
      const id = act.dataset.id, a = act.dataset.act;
      const src = act.closest('.card, .deal, .line');
      const from = src ? $('.card-art img, .deal-art img, .thumb img', src) : null;
      if (a === 'add') add(id, 0, 0, 1, from);
      else if (a === 'inc') { if (act.getAttribute('aria-disabled') === 'true') toast(`Only ${BY[id].s} in stock`); else inc(id, from); }
      else if (a === 'dec') dec(id);
      else if (a === 'notify') toast(`We’ll tell you when ${BY[id].n} are back. Demo: nothing is sent.`);
      return;
    }
    const qvb = t.closest('[data-qv]');
    if (qvb) { openQV(qvb.dataset.qv, qvb.tagName === 'BUTTON' ? qvb : qvb.closest('.card, .deal').querySelector('h3 button')); return; }
    const fav = t.closest('[data-fav]');
    if (fav) { toggleFav(fav.dataset.fav, fav); return; }
    const cat = t.closest('[data-cat]');
    if (cat) {
      state.cat = cat.dataset.cat; renderGrid();
      if ('jump' in cat.dataset) $('.toolbar').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    if (t.closest('[data-flag]')) { const f = t.closest('[data-flag]').dataset.flag; state.flags[f] = !state.flags[f]; renderGrid(); return; }
    if (t.closest('[data-reset]')) { resetFilters(); q.focus(); return; }
    if (t.closest('[data-open-wish]')) { setMenu(false); renderWish(); openDlg($('#wish'), $('#wishBtn').offsetParent ? $('#wishBtn') : burger); return; }
    if (t.closest('#cartBtn') || t.closest('[data-open-cart]')) { openCart(cartBtn); return; }
    const close = t.closest('[data-close]');
    if (close) {
      const d = close.closest('dialog'), go = close.dataset.goto;
      closeDlg(d, go ? () => { const s = $(go); s.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth' }); q.focus({ preventScroll: true }); } : undefined);
      return;
    }
    const cp = t.closest('[data-copy]');
    if (cp) {
      const code = cp.dataset.copy;
      state.promoDraft = code;
      try { if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {}); } catch (_) { /* fine */ }
      toast(`${code} copied. It is waiting in your basket.`);
    }
  });
  $('#searchBtn').addEventListener('click', () => { $('#shop').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth' }); q.focus({ preventScroll: true }); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  const top = $('.top');
  let stuck = false;
  addEventListener('scroll', () => { const s = scrollY > 60; if (s !== stuck) { stuck = s; top.classList.toggle('is-stuck', s); } }, { passive: true });

  /* ---------- reveal ---------- */
  const rise = $$('.sec-head, .promo-card, .steps li, .promise, .help-in > *');
  rise.forEach((el) => el.setAttribute('data-rise', ''));
  if ('IntersectionObserver' in window && !reduced.matches) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rise.forEach((el) => io.observe(el));
  } else rise.forEach((el) => el.classList.add('is-in'));

  /* ---------- go ---------- */
  renderArea(false); renderGrid(); renderBadges(); renderWkItems(); renderWk(); tickClock();
  let clockT = setInterval(tickClock, 1000), liveT = setInterval(renderLive, 20000);
  document.addEventListener('visibilitychange', () => {
    clearInterval(clockT); clearInterval(liveT);
    if (!document.hidden) { tickClock(); renderLive(); clockT = setInterval(tickClock, 1000); liveT = setInterval(renderLive, 20000); }
  });
})();

// Tannour: one set of data drives the 3D plates, the drawn plates, the menu list and the booking.
(() => {
  // Each plate is a list of pieces in plate space (metres; x to the guest's right, z towards the guest).
  const G = { herb: '#3f7a35', herb2: '#5f9a3e', mint: '#79ad5a', oil: '#5c8a1e', laban: '#f3eee2', saffron: '#e39a1f', molasses: '#4a1d0e', jus: '#4a1a0c', tahini: '#dcc49a', rose: '#e58aa3', pist: '#8fae4a', sun: '#c9a46a', lime: '#c8d65a', chilli: '#3f8a2a' };
  const herbs = (pts, c = G.herb) => pts.map(([x, z, rot, s = 1]) => ({ t: 'leaf', x, z, rot, s, c }));
  const DISH = {
    bread: { plate: 'speckle', parts: [
      { t: 'bread', x: -0.018, z: -0.012, r: 0.064, rot: 0.4 },
      { t: 'quen', x: 0.056, z: 0.036, l: 0.036, w: 0.018, h: 0.014, rot: -0.7, c: '#f6dc8a', gloss: 0.5 },
      { t: 'dot', x: 0.066, z: -0.02, r: 0.0075, c: G.oil }, { t: 'dot', x: 0.075, z: -0.004, r: 0.005, c: G.oil }, { t: 'dot', x: 0.03, z: 0.066, r: 0.006, c: G.oil },
      { t: 'crumb', x: 0.054, z: 0.036, r: 0.016, n: 26, s: 0.0016, c: '#6b7a2c' },
      ...herbs([[0.07, 0.02, 0.4], [0.064, 0.05, 2.2, 0.8], [0.046, 0.054, 4.1, 0.7]], G.mint),
    ] },
    kingfish: { plate: 'bowl', parts: [
      { t: 'pool', x: 0, z: 0.01, rx: 0.06, rz: 0.054, c: G.laban, gloss: 0.4 },
      { t: 'slice', x: -0.03, z: -0.016, rot: 0.5, l: 0.058, w: 0.026 }, { t: 'slice', x: -0.004, z: -0.022, rot: 0.15, l: 0.058, w: 0.026, lift: 1 },
      { t: 'slice', x: 0.024, z: -0.014, rot: -0.25, l: 0.058, w: 0.026, lift: 2 }, { t: 'slice', x: 0.04, z: 0.012, rot: -0.75, l: 0.054, w: 0.024, lift: 3 },
      { t: 'ring', x: -0.018, z: 0.028, r: 0.0065, c: G.chilli }, { t: 'ring', x: 0.012, z: 0.036, r: 0.006, c: G.chilli }, { t: 'ring', x: -0.04, z: 0.01, r: 0.0055, c: G.chilli },
      { t: 'dot', x: 0.044, z: 0.04, r: 0.005, c: G.oil }, { t: 'dot', x: -0.05, z: 0.034, r: 0.004, c: G.oil }, { t: 'dot', x: 0.002, z: 0.052, r: 0.0045, c: G.lime },
      ...herbs([[-0.012, -0.03, 0.8, 0.8], [0.03, -0.024, 2.6, 0.7], [0.046, 0.004, 4.4, 0.6]], G.herb2),
      { t: 'petal', x: -0.03, z: -0.026, rot: 1.2, s: 0.7, c: '#f4c542' },
    ] },
    tomato: { plate: 'bowl', parts: [
      { t: 'pool', x: 0, z: 0.006, rx: 0.058, rz: 0.05, c: '#c94f2a', gloss: 0.6, flat: 0.35 },
      { t: 'tom', x: -0.026, z: -0.012, rot: 0.3, s: 0.034, c: '#d8362a' }, { t: 'tom', x: 0.02, z: -0.02, rot: 2.2, s: 0.03, c: '#f2b22e' },
      { t: 'tom', x: 0.03, z: 0.022, rot: 4.0, s: 0.028, c: '#7a9b2e' }, { t: 'tom', x: -0.022, z: 0.028, rot: 5.1, s: 0.03, c: '#d8362a' },
      { t: 'crumb', x: 0.002, z: 0.004, r: 0.03, n: 34, s: 0.0035, c: G.laban, snow: 1 },
      { t: 'crumb', x: 0, z: 0, r: 0.05, n: 40, s: 0.0012, c: '#8a1f22' },
      ...herbs([[-0.004, -0.034, 0.5, 0.8], [0.044, -0.002, 2.3, 0.7], [-0.044, 0.006, 3.9, 0.7]], G.herb2),
    ] },
    prawn: { plate: 'speckle', parts: [
      { t: 'swirl', cx: 0, cz: 0, r0: 0.02, r1: 0.07, a0: 0.6, a1: 4.6, w: 0.0065, c: G.saffron },
      { t: 'prawn', x: -0.018, z: -0.006, rot: 0.4, s: 1 }, { t: 'prawn', x: 0.024, z: 0.012, rot: 3.3, s: 0.94 },
      { t: 'dot', x: 0.052, z: -0.03, r: 0.0055, c: '#b8401c' }, { t: 'dot', x: -0.05, z: 0.034, r: 0.0045, c: '#b8401c' },
      ...herbs([[-0.012, 0.03, 0.4, 0.8], [0.004, -0.034, 2.4, 0.7], [0.04, -0.012, 1.4, 0.6]], G.herb2),
      { t: 'crumb', x: 0, z: 0, r: 0.045, n: 18, s: 0.0014, c: '#c7451a' },
    ] },
    cauli: { plate: 'speckle', parts: [
      { t: 'swirl', cx: 0, cz: 0, r0: 0.02, r1: 0.07, a0: 0.6, a1: 4.6, w: 0.0065, c: G.saffron },
      { t: 'cauli', x: 0, z: -0.004, s: 1 },
      { t: 'dot', x: 0.05, z: 0.03, r: 0.006, c: '#8a4a14' }, { t: 'dot', x: -0.046, z: -0.034, r: 0.005, c: '#8a4a14' }, { t: 'dot', x: 0.02, z: 0.054, r: 0.005, c: '#8a4a14' },
      ...herbs([[-0.03, 0.03, 0.4, 0.8], [0.036, -0.03, 2.4, 0.7], [0.042, 0.012, 1.4, 0.6]], G.herb2),
      { t: 'crumb', x: 0, z: 0, r: 0.045, n: 18, s: 0.0014, c: '#c7451a' },
    ] },
    carrot: { plate: 'char', parts: [
      { t: 'swirl', cx: 0.004, cz: 0.004, r0: 0.03, r1: 0.068, a0: 2.2, a1: 6.2, w: 0.006, c: G.molasses },
      { t: 'carrot', x: -0.012, z: -0.022, rot: 0.25, l: 0.1, r: 0.0105 }, { t: 'carrot', x: 0.006, z: 0.0, rot: 0.05, l: 0.094, r: 0.011 }, { t: 'carrot', x: -0.004, z: 0.024, rot: -0.2, l: 0.088, r: 0.0095 },
      { t: 'crumb', x: 0.0, z: 0.0, r: 0.034, n: 70, s: 0.0028, c: G.pist, key: 'dukkah' },
      { t: 'dot', x: 0.05, z: -0.026, r: 0.006, c: G.laban }, { t: 'dot', x: -0.05, z: 0.03, r: 0.005, c: G.laban }, { t: 'dot', x: 0.038, z: 0.044, r: 0.0045, c: G.laban },
      ...herbs([[0.03, -0.012, 0.8, 0.8], [-0.03, 0.002, 2.2, 0.7], [0.01, 0.038, 4.0, 0.7]], G.mint),
    ] },
    carrotNf: { plate: 'char', parts: null, from: 'carrot', swap: { dukkah: G.sun } },
    shuwa: { plate: 'char', parts: [
      { t: 'pool', x: 0.004, z: 0.006, rx: 0.05, rz: 0.044, c: G.jus, gloss: 1, flat: 0.32 },
      { t: 'lamb', x: -0.004, z: -0.004, rot: 0.35, w: 0.07, d: 0.044, h: 0.032 },
      { t: 'crisp', x: 0.024, z: -0.03, rot: -0.4, r: 0.026 },
      { t: 'petal', x: -0.046, z: 0.03, rot: 0.6, s: 1, c: '#b53a6a' }, { t: 'petal', x: -0.036, z: 0.04, rot: 2.6, s: 0.9, c: '#c9477c' }, { t: 'petal', x: 0.05, z: 0.026, rot: 1.8, s: 0.9, c: '#b53a6a' },
      { t: 'seed', x: 0.036, z: 0.042, r: 0.012, n: 7, c: '#a8141f' },
      ...herbs([[-0.02, -0.03, 0.9, 0.8], [0.03, 0.006, 2.6, 0.6]], G.herb),
    ] },
    aubergine: { plate: 'char', parts: [
      { t: 'swirl', cx: 0, cz: 0, r0: 0.03, r1: 0.07, a0: -0.4, a1: 3.4, w: 0.0075, c: G.tahini },
      { t: 'aub', x: 0, z: -0.002, rot: 0.5, s: 1 },
      { t: 'seed', x: 0.0, z: 0.0, r: 0.05, n: 22, c: '#b0101f' },
      ...herbs([[0.02, -0.03, 0.9, 0.8], [-0.034, 0.026, 2.6, 0.7], [0.04, 0.03, 4.1, 0.6]], G.mint),
      { t: 'dot', x: -0.054, z: -0.02, r: 0.005, c: G.oil },
    ] },
    halwa: { plate: 'speckle', parts: [
      { t: 'halwa', x: -0.02, z: -0.008, r: 0.026, h: 0.026, c: '#7a2d0c' },
      { t: 'quen', x: 0.034, z: 0.022, l: 0.04, w: 0.022, h: 0.018, rot: -0.6, c: '#f4efe4', gloss: 0.2 },
      { t: 'crumb', x: -0.02, z: -0.008, r: 0.016, n: 20, s: 0.0026, c: G.pist, top: 0.03, key: 'nuts' },
      { t: 'crumb', x: 0.034, z: 0.022, r: 0.012, n: 10, s: 0.0012, c: '#3b2a14', top: 0.016 },
      { t: 'petal', x: 0.03, z: -0.03, rot: 0.4, s: 1, c: G.rose }, { t: 'petal', x: -0.05, z: 0.03, rot: 2.1, s: 0.9, c: G.rose }, { t: 'petal', x: 0.054, z: -0.004, rot: 3.6, s: 0.8, c: '#d06a8a' },
      { t: 'dot', x: -0.046, z: -0.04, r: 0.005, c: '#c5141f' }, { t: 'dot', x: 0.012, z: 0.054, r: 0.004, c: '#c5141f' },
    ] },
    halwaNf: { plate: 'speckle', parts: null, from: 'halwa', drop: ['nuts'], add: [
      { t: 'dot', x: -0.02, z: 0.026, r: 0.006, c: '#f0c04a' }, { t: 'dot', x: 0.0, z: -0.04, r: 0.005, c: '#f0c04a' }, { t: 'dot', x: -0.05, z: -0.012, r: 0.005, c: '#f0c04a' },
    ] },
    dates: { plate: 'char', parts: [
      { t: 'date', x: -0.034, z: -0.018, rot: 0.6, s: 1, fill: '#efe2c4' }, { t: 'date', x: -0.004, z: -0.034, rot: 0.2, s: 0.95, fill: '#efe2c4' }, { t: 'date', x: -0.044, z: 0.016, rot: 1.0, s: 0.92, fill: '#efe2c4' },
      { t: 'cup', x: 0.036, z: 0.02 },
      { t: 'crumb', x: -0.03, z: -0.01, r: 0.03, n: 14, s: 0.0014, c: '#c9a46a' },
    ] },
    datesNf: { plate: 'char', parts: null, from: 'dates', fill: '#f08a24', add: [{ t: 'crumb', x: -0.03, z: -0.01, r: 0.03, n: 26, s: 0.0016, c: '#f08a24' }] },
  };
  // resolve plates built from another plate (a swapped colour, a dropped piece, an added piece)
  Object.keys(DISH).forEach((k) => {
    const d = DISH[k]; if (d.parts) return;
    const src = DISH[d.from].parts;
    d.parts = src.filter((q) => !(d.drop && d.drop.includes(q.key))).map((q) => {
      const n = { ...q };
      if (d.swap && q.key && d.swap[q.key]) n.c = d.swap[q.key];
      if (d.fill && q.t === 'date') n.fill = d.fill;
      return n;
    }).concat(d.add || []);
  });

  const COURSES = [
    { id: 'bread', n: 'Tannour bread', ar: 'خبز التنّور', d: 'Bread slapped on the hot clay wall, cultured butter, za’atar oil.', dar: 'خبز يُلصق على جدار الفخار الساخن، زبدة مخمّرة وزيت بالزعتر.', base: 'bread' },
    { id: 'kingfish', n: 'Kingfish, lime, green chilli', ar: 'كنعد وليمون وفلفل أخضر', d: 'Line-caught kingfish, cold laban, lime oil.', dar: 'كنعد مصطاد بالخيط، لبن بارد وزيت الليمون.', base: 'kingfish',
      alt: { when: ['veg'], dish: 'tomato', n: 'Heirloom tomato, sumac, frozen laban', ar: 'طماطم بلدية وسماق ولبن مثلّج', d: 'Four tomatoes from a Barka farm, sumac, laban snow.', dar: 'أربعة أنواع من الطماطم، سماق وثلج اللبن.' } },
    { id: 'prawn', n: 'Gulf prawn, saffron butter', ar: 'روبيان الخليج وزبدة الزعفران', d: 'Two prawns over the embers, saffron butter, chilli oil.', dar: 'روبيانتان على الجمر، زبدة الزعفران وزيت الفلفل.', base: 'prawn',
      alt: { when: ['veg', 'noshell'], dish: 'cauli', n: 'Cauliflower from the embers, saffron', ar: 'قرنبيط على الجمر وزعفران', d: 'A whole head roasted in the ash, saffron butter, golden raisins.', dar: 'رأس قرنبيط مشوي في الرماد، زبدة الزعفران وزبيب ذهبي.' } },
    { id: 'carrot', n: 'Carrots, date molasses, pistachio', ar: 'جزر ودبس التمر وفستق', d: 'Roasted in the tannour, date molasses, pistachio dukkah, laban.', dar: 'جزر مشوي في التنّور، دبس التمر ودقّة الفستق واللبن.', base: 'carrot',
      alt: { when: ['nonuts'], dish: 'carrotNf', n: 'Carrots, date molasses, sunflower', ar: 'جزر ودبس التمر وبذور دوّار الشمس', d: 'The same carrots with a nut-free sunflower seed dukkah.', dar: 'الجزر نفسه مع دقّة بذور دوّار الشمس الخالية من المكسرات.' } },
    { id: 'shuwa', n: 'Shuwa lamb, twelve hours', ar: 'شواء الضأن، اثنتا عشرة ساعة', d: 'Lamb shoulder wrapped in palm leaf and cooked overnight, saffron rice crisp.', dar: 'كتف ضأن ملفوف بسعف النخيل ومطهو طوال الليل، ورقاقة أرز بالزعفران.', base: 'shuwa',
      alt: { when: ['veg'], dish: 'aubergine', n: 'Smoked aubergine, pomegranate', ar: 'باذنجان مدخّن ورمّان', d: 'Aubergine charred in the embers, tahini, pomegranate, mint.', dar: 'باذنجان مشوي على الجمر، طحينة ورمّان ونعناع.' } },
    { id: 'halwa', n: 'Halwa, rose water, cardamom ice', ar: 'حلوى بماء الورد وآيس الهيل', d: 'Warm Omani halwa, cardamom ice cream, pistachio, rose petals.', dar: 'حلوى عمانية دافئة، آيس كريم الهيل، فستق وبتلات الورد.', base: 'halwa',
      alt: { when: ['nonuts'], dish: 'halwaNf', n: 'Halwa, rose water, saffron cream', ar: 'حلوى بماء الورد وكريمة الزعفران', d: 'Made without nuts, with saffron cream instead of pistachio.', dar: 'محضّرة بلا مكسرات، مع كريمة الزعفران بدل الفستق.' } },
    { id: 'dates', n: 'Dates and kahwa', ar: 'تمر وقهوة', d: 'Khalas dates filled with almond, kahwa with cardamom.', dar: 'تمر خلاص محشو باللوز، وقهوة بالهيل.', base: 'dates',
      alt: { when: ['nonuts'], dish: 'datesNf', n: 'Dates with orange, and kahwa', ar: 'تمر بالبرتقال وقهوة', d: 'Filled with candied orange instead of almond.', dar: 'محشو بقشر البرتقال المسكّر بدل اللوز.' } },
  ];
  const resolve = (i, diet) => {
    const c = COURSES[i];
    if (c.alt && c.alt.when.some((k) => diet[k])) return { dish: c.alt.dish, n: c.alt.n, ar: c.alt.ar, d: c.alt.d, dar: c.alt.dar, alt: true };
    return { dish: c.base, n: c.n, ar: c.ar, d: c.d, dar: c.dar, alt: false };
  };

  const PAIRS = {
    none: { n: 'No pairing', ar: 'بلا مرافقة', price: 0, glass: 'water', drinks: Array(7).fill(['Still water', 'ماء', '#dfe8ea']) },
    tea: { n: 'Tea flight', ar: 'مرافقة الشاي', price: 12, glass: 'tea', drinks: [
      ['White tea, cold brewed', 'شاي أبيض منقوع بارد', '#e7c77a'], ['Green tea, lime leaf', 'شاي أخضر بورق الليمون', '#b9c45a'], ['Saffron and cardamom', 'زعفران وهيل', '#e88b1c'],
      ['Smoked black tea', 'شاي أسود مدخّن', '#7a2a0c'], ['Dried lime tea', 'شاي اللومي', '#b4641c'], ['Rose and mint', 'ورد ونعناع', '#d77a86'], ['Chamomile and date', 'بابونج وتمر', '#e0a83a']] },
    juice: { n: 'Juice flight', ar: 'مرافقة العصائر', price: 13, glass: 'tumbler', drinks: [
      ['Lime and mint', 'ليمون ونعناع', '#c6dc6a'], ['Green apple, cucumber', 'تفاح أخضر وخيار', '#a9d36a'], ['Mango and chilli', 'مانجو وفلفل', '#f3a524'],
      ['Carrot and ginger', 'جزر وزنجبيل', '#f07a1e'], ['Pomegranate', 'رمّان', '#a3122a'], ['Rose lemonade', 'ليموناضة الورد', '#f0a0b0'], ['Tamarind cooler', 'تمر هندي بارد', '#7a3a14']] },
    kombucha: { n: 'Kombucha flight', ar: 'مرافقة الكمبوتشا', price: 15, glass: 'coupe', drinks: [
      ['Hibiscus kombucha', 'كمبوتشا الكركديه', '#b0183a'], ['Lemongrass kombucha', 'كمبوتشا عشبة الليمون', '#d9d27a'], ['Saffron honey', 'زعفران وعسل', '#eba43a'],
      ['Date and cinnamon', 'تمر وقرفة', '#9a4c1e'], ['Sour cherry', 'كرز حامض', '#7c0e24'], ['Rose kombucha', 'كمبوتشا الورد', '#e37a92'], ['Coffee kombucha', 'كمبوتشا القهوة', '#4a2412']] },
  };

  const MENU_PRICE = 48, DEPOSIT = 20, SEATS = 10;
  const SITTINGS = { early: { n: 'Early sitting', ar: 'الجلسة المبكرة', t: '6:00 pm', tar: '٦:٠٠ مساءً' }, late: { n: 'Late sitting', ar: 'الجلسة المتأخرة', t: '8:45 pm', tar: '٨:٤٥ مساءً' } };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  // the counter is closed on Mondays; a few seats are already taken on every sitting (stable per date)
  function taken(date, sitting) {
    let h = 2166136261; const s = date + sitting;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    const r = (() => { let a = h >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
    const n = 3 + Math.floor(r() * 3), out = new Set();
    // taken seats come in small groups, like real bookings
    while (out.size < n) { const a = Math.floor(r() * SEATS), len = 1 + Math.floor(r() * 2); for (let k = 0; k < len && out.size < n; k++) if (a + k < SEATS) out.add(a + k); }
    return [...out].sort((a, b) => a - b);
  }
  const start = new Date(); start.setHours(12, 0, 0, 0); start.setDate(start.getDate() + 1);
  const days = []; for (let i = 0; i < 21; i++) { const d = new Date(start); d.setDate(start.getDate() + i); days.push({ iso: iso(d), d, closed: d.getDay() === 1 }); }
  const firstOpen = days.find((x) => !x.closed).iso;

  const listeners = new Set();
  const TT = {
    DISH, COURSES, PAIRS, SITTINGS, MENU_PRICE, DEPOSIT, SEATS, days, resolve, taken,
    fmt: (n) => 'OMR ' + Number(n).toFixed(n % 1 ? 3 : 0),
    state: { lang: 'en', course: 0, diet: { veg: false, nonuts: false, noshell: false }, pairing: 'none', date: firstOpen, sitting: 'early', guests: 2, seats: [], hoverSeat: -1, occasion: 'none' },
    // chapters of the film: p is where the camera rests on the 0..1 scroll timeline
    chapters: [
      { id: 'street', p: 0, n: 'The street', ar: 'الشارع' },
      { id: 'door', p: 0.13, n: 'The door', ar: 'الباب' },
      { id: 'room', p: 0.285, n: 'The dining room', ar: 'صالة الطعام' },
      { id: 'pass', p: 0.42, n: 'The pass', ar: 'ممرّ الأطباق' },
      { id: 'tannour', p: 0.55, n: 'The tannour', ar: 'التنّور' },
      { id: 'plate', p: 0.7, n: 'First course', ar: 'الطبق الأول' },
      { id: 'menu', p: 0.86, n: 'Your menu', ar: 'قائمتك' },
      { id: 'seat', p: 1, n: 'Your seat', ar: 'مقعدك' },
    ],
    set(patch, from) { Object.assign(TT.state, patch); listeners.forEach((f) => f(TT.state, patch, from)); document.dispatchEvent(new CustomEvent('tt:state', { detail: { patch, from } })); },
    on(f) { listeners.add(f); },
    emit(name, detail) { document.dispatchEvent(new CustomEvent('tt:' + name, { detail })); },
    takenNow: () => TT.taken(TT.state.date, TT.state.sitting),
    // pick a block of `guests` free seats that includes seat i (or as close to it as possible)
    blockAt(i, guests, tk) {
      const free = (a) => a >= 0 && a + guests <= SEATS && [...Array(guests)].every((_, k) => !tk.includes(a + k));
      for (let off = 0; off < guests; off++) { if (free(i - off)) return [...Array(guests)].map((_, k) => i - off + k); }
      return null;
    },
  };
  window.TT = TT;
})();

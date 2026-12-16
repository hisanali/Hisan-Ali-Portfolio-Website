/* Sahra Retreat demo: shared state, English/Arabic switch, the scroll film driver,
   ambient wind (WebAudio), tent picker, experiences, dining tabs, spa and the stay pill.
   sky.js (star map) and book.js (booking panel) plug into window.Sahra. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  // ---------- events + state ----------
  const subs = {};
  const S = window.Sahra = {
    $, $$, clamp, sm, reduce: () => mq.matches,
    state: { tent: 'dome', addons: new Set(), spaLen: 60, lang: 'en' },
    on(e, f) { (subs[e] = subs[e] || []).push(f); },
    emit(e, d) { (subs[e] || []).forEach((f) => f(d)); },
    L(o) { return o == null ? '' : typeof o === 'string' ? o : (o[S.state.lang] ?? o.en); },
  };
  S.money = (n, dec = 0) => {
    const s = Number(n).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return S.state.lang === 'ar' ? `${s} ر.ع.` : `OMR ${s}`;
  };
  S.toast = (msg) => {
    const t = $('[data-toast]'); t.textContent = msg; t.classList.add('show');
    clearTimeout(S._tt); S._tt = setTimeout(() => t.classList.remove('show'), 2600);
  };

  // ---------- content ----------
  const ICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"/></svg>';
  S.TENTS = [
    { id: 'dune', rate: 95, inv: 8, size: 32, sleeps: 2, name: { en: 'Dune Tent', ar: 'خيمة الكثيب' },
      tag: { en: 'A canvas bell tent pitched on the open sand.', ar: 'خيمة جرسية من القماش منصوبة على الرمال المفتوحة.' },
      bed: { en: 'King bed', ar: 'سرير كبير' },
      incl: [{ en: 'Private bathroom with a rain shower', ar: 'حمام خاص مع دش مطري' }, { en: 'Rugs, lanterns and a stove for cold nights', ar: 'سجاد وفوانيس ومدفأة لليالي الباردة' }, { en: 'Breakfast, and dates and coffee at sunset', ar: 'الإفطار، وتمر وقهوة عند الغروب' }, { en: 'A fire pit shared with two neighbours', ar: 'موقد نار مشترك مع جارين' }] },
    { id: 'oasis', rate: 140, inv: 6, size: 46, sleeps: 3, name: { en: 'Oasis Tent', ar: 'خيمة الواحة' },
      tag: { en: 'A safari tent with a shaded deck and an outdoor shower.', ar: 'خيمة سفاري بشرفة مظللة ودش خارجي.' },
      bed: { en: 'King bed and a day bed', ar: 'سرير كبير وأريكة نهارية' },
      incl: [{ en: 'Private deck facing the dunes', ar: 'شرفة خاصة تطل على الكثبان' }, { en: 'Outdoor shower behind a palm-frond screen', ar: 'دش خارجي خلف حاجز من سعف النخيل' }, { en: 'Half board: breakfast and dinner', ar: 'نصف إقامة: الإفطار والعشاء' }, { en: 'Your own fire pit and majlis cushions', ar: 'موقد نار خاص ووسائد مجلس' }] },
    { id: 'dome', rate: 185, inv: 4, size: 38, sleeps: 2, includes: ['stars'], name: { en: 'Sky Dome', ar: 'قبة السماء' },
      tag: { en: 'Stargaze from your pillow under a glass roof.', ar: 'تأمل النجوم من وسادتك تحت سقف زجاجي.' },
      bed: { en: 'King bed under the glass', ar: 'سرير كبير تحت الزجاج' },
      incl: [{ en: 'Glass-roof dome with a blackout shade', ar: 'قبة بسقف زجاجي مع ستارة معتمة' }, { en: 'A telescope and star chart in the room', ar: 'تلسكوب وخريطة نجوم في الغرفة' }, { en: 'Half board and a private sundowner', ar: 'نصف إقامة وجلسة غروب خاصة' }, { en: 'Stargazing session for two included', ar: 'جلسة مراقبة النجوم لشخصين مشمولة' }] },
    { id: 'villa', rate: 340, inv: 2, size: 120, sleeps: 5, includes: ['drive'], name: { en: 'Sand Villa', ar: 'فيلا الرمال' },
      tag: { en: 'Earth-walled villa with a heated plunge pool.', ar: 'فيلا بجدران طينية ومسبح صغير مُدفأ.' },
      bed: { en: 'Two bedrooms', ar: 'غرفتا نوم' },
      incl: [{ en: 'Two bedrooms and a lounge majlis', ar: 'غرفتا نوم ومجلس للجلوس' }, { en: 'Heated plunge pool and roof terrace', ar: 'مسبح صغير مُدفأ وسطح للجلوس' }, { en: 'Full board and a private host', ar: 'إقامة كاملة ومضيف خاص' }, { en: 'Family dune drive included', ar: 'جولة الكثبان للعائلة مشمولة' }] },
  ];
  S.tent = (id) => S.TENTS.find((t) => t.id === (id || S.state.tent));
  S.EXPS = [
    { id: 'drive', price: 45, per: 'vehicle', name: { en: 'Dune drive', ar: 'جولة على الكثبان' }, when: { en: 'Late afternoon · 16:30', ar: 'العصر · 16:30' }, dur: { en: '90 min', ar: '90 دقيقة' },
      desc: { en: 'A 4×4 run over the big red dunes with a guide who grew up here. We stop on the highest crest for the sunset.', ar: 'جولة بسيارة دفع رباعي فوق الكثبان الحمراء مع مرشد نشأ هنا، ونتوقف على أعلى قمة لمشاهدة الغروب.' } },
    { id: 'camel', price: 25, per: 'person', name: { en: 'Camel trek at dawn', ar: 'رحلة الجمال عند الفجر' }, when: { en: 'Dawn · 05:45', ar: 'الفجر · 05:45' }, dur: { en: '2 hours', ar: 'ساعتان' },
      desc: { en: 'Ride out in the blue light before sunrise and drink coffee on the ridge as the sand turns gold.', ar: 'انطلق في الضوء الأزرق قبل الشروق، واشرب القهوة على الحافة بينما تتحول الرمال إلى ذهب.' } },
    { id: 'stars', price: 20, per: 'person', name: { en: 'Stargazing with our astronomer', ar: 'مراقبة النجوم مع الفلكي' }, when: { en: 'Night · 21:30', ar: 'الليل · 21:30' }, dur: { en: '75 min', ar: '75 دقيقة' },
      desc: { en: 'Telescopes on the dune, a laser pointer tour of the sky and the Arabic stories behind the star names.', ar: 'تلسكوبات على الكثيب، وجولة في السماء، والحكايات العربية وراء أسماء النجوم.' } },
    { id: 'board', price: 15, per: 'person', name: { en: 'Sandboarding', ar: 'التزلج على الرمال' }, when: { en: 'Morning · 08:30', ar: 'الصباح · 08:30' }, dur: { en: '1 hour', ar: 'ساعة' },
      desc: { en: 'Waxed boards, a soft slope for first-timers and a steep slip face for the brave.', ar: 'ألواح مشمّعة، ومنحدر لطيف للمبتدئين، وآخر حاد للشجعان.' } },
    { id: 'dinner', price: 38, per: 'person', name: { en: 'Dinner under the stars', ar: 'عشاء تحت النجوم' }, when: { en: 'Night · 20:00', ar: 'الليل · 20:00' }, dur: { en: 'Four courses', ar: 'أربعة أطباق' },
      desc: { en: 'A private table on the sand, lit by lanterns, with shuwa from the fire pit and a sky full of stars.', ar: 'طاولة خاصة على الرمال تضيئها الفوانيس، مع شواء من حفرة النار وسماء مليئة بالنجوم.' } },
  ];
  S.SPA = [
    { id: 'sand', p60: 48, p90: 66, name: { en: 'Warm sand massage', ar: 'تدليك بالرمل الدافئ' }, desc: { en: 'Linen pouches of sun-warmed sand pressed along the back and legs.', ar: 'أكياس كتان من الرمل الدافئ تُضغط على الظهر والساقين.' } },
    { id: 'frank', p60: 55, p90: 75, name: { en: 'Frankincense ritual', ar: 'طقس اللبان' }, desc: { en: 'A slow massage with frankincense oil, then mint tea on the terrace.', ar: 'تدليك بطيء بزيت اللبان، ثم شاي بالنعناع على السطح.' } },
    { id: 'date', p60: 42, p90: 58, name: { en: 'Date and honey body polish', ar: 'تقشير الجسم بالتمر والعسل' }, desc: { en: 'Crushed date stone and desert honey, rinsed off under an outdoor shower.', ar: 'نوى التمر المطحون وعسل الصحراء، يُغسل تحت دش خارجي.' } },
    { id: 'rose', p60: 40, p90: 56, name: { en: 'Rose water facial', ar: 'عناية بالوجه بماء الورد' }, desc: { en: 'Cool rose water, clay and a scalp massage after a day in the sun.', ar: 'ماء ورد بارد وطين وتدليك لفروة الرأس بعد يوم تحت الشمس.' } },
  ];
  // one list of everything that can be added to a stay
  S.addons = () => [
    ...S.EXPS.map((e) => ({ id: e.id, kind: 'exp', name: e.name, price: e.price, per: e.per })),
    ...S.SPA.map((s) => ({ id: s.id, kind: 'spa', name: s.name, price: S.state.spaLen === 90 ? s.p90 : s.p60, per: 'person' })),
  ];
  S.toggleAddon = (id, on) => {
    const set = S.state.addons;
    const want = on ?? !set.has(id);
    if (want) set.add(id); else set.delete(id);
    S.emit('change');
    return want;
  };

  // ---------- strings ----------
  const AR = {
    skip: 'انتقل إلى المحتوى', logoAria: 'منتجع صحراء، العودة إلى البداية', brand: 'صحراء', brandSub: 'منتجع · مخيم صحراوي',
    navStay: 'الإقامة', navExp: 'التجارب', navSky: 'سماء الليلة', navDine: 'المطعم', navSpa: 'السبا', navBook: 'احجز',
    soundAria: 'صوت رياح الصحراء', bookTop: 'احجز ليلة', menuAria: 'القائمة',
    c0k: 'رمال الشرقية · عُمان', c0big: 'صحراء', c0sub: 'منتجع', c0p: 'مخيم في الصحراء ينتهي فيه النهار ببطء، ويكون الليل هو الحدث الأهم.',
    c0b1: 'احجز ليلة', c0b2: 'شاهد الخيام', c0hint: 'مرّر لمشاهدة الغروب',
    c1k: '17:58 · الساعة الذهبية', c1l: 'الكثبان تتحول إلى <em>نحاس</em>', c1s: 'على قمة الكثيب: لبن بارد وتمر طازج وآخر ضوء دافئ.',
    c2k: '18:24 · الساعة الزرقاء', c2l: 'تهدأ الريح. <em>وتبرد الرمال.</em>', c2s: 'اخلع حذاءك. تهدأ الصحراء حتى تسمع وقع خطواتك.',
    c3k: '19:40 · حلول الليل', c3l: 'ثم تمتلئ السماء <em>بالنجوم</em>', c3s: 'بعيدًا عن أضواء المدن، يرتفع درب التبانة فوق الكثبان في الليالي الصافية.',
    c4k: '20:15 · المخيم', c4l: 'اتبع الفوانيس <em>إلى المخيم</em>', c4s: 'ثماني عشرة خيمة وفيلتان ونار واحدة تُشعل كل مساء عند السابعة.',
    c4b1: 'اختر خيمتك', c4b2: 'احجز ليلتك', skipFilm: 'تخطَّ المقدمة',
    s2: 'المشهد 02', s2n: 'الخيام والفلل', stayH: 'أربع طرق للنوم <em>تحت السماء</em>',
    stayL: 'كل خيمة تواجه الغرب لمشاهدة الغروب، وتبعد أربعين مترًا على الأقل عن جارتها. اختر واحدة وسنبقيها مضاءة لوصولك.', pkAria: 'الخيام والفلل',
    s3: 'المشهد 03', s3n: 'التجارب', expH: 'قل نعم <em>للصحراء</em>',
    expL: 'أضف ما تشاء منها إلى إقامتك. نرتب المواعيد حسب الشروق والغروب والقمر، ويظهر السعر في حجزك فورًا.',
    s4: 'المشهد 04', s4n: 'سماء الليلة', rotL: 'أدر السماء يسارًا', rotR: 'أدر السماء يمينًا', skyReset: 'الشمال للأعلى',
    skyH: 'سماء الليلة فوق <em>الشرقية</em>', skyL: 'خريطة نجوم حية لموقع المخيم. اسحب لتدوير السماء، وحرّك الوقت عبر الليل، والمس نجمًا لتتعرف عليه. كثير من أسمائها عربية.',
    skyNote: 'النجوم اللامعة والكوكبات والقمر محسوبة لموقع المخيم وللوقت المعروض. النجوم الخافتة في الخلفية للزينة.',
    s5: 'المشهد 05', s5n: 'المطعم', dineH: 'عشاء على <em>ضوء النار</em>',
    dineL: 'مطبخنا يطهو على الطريقة العُمانية: شواء لحم الضأن ببطء في حفرة الرمل، وخبز من النار، وقهوة تُصب لحظة جلوسك.', dineTabs: 'أطباق العشاء',
    h1: 'الإفطار', h2: 'جلسة الغروب', h2b: 'على الكثيب', h3: 'العشاء', h4: 'العشاء الثابت', h4b: '24 ر.ع.، مشمول في نصف الإقامة',
    s6: 'المشهد 06', s6n: 'السبا', spaH: 'تمهّل على <em>توقيت الصحراء</em>',
    spaL: 'أربع غرف علاج في جانب الكثيب: باردة نهارًا ودافئة ليلًا. نستخدم اللبان والتمر وماء الورد ورملًا دفّأته شمس العصر.',
    spaLen: 'مدة العلاج', m60: '60 دقيقة', m90: '90 دقيقة',
    s7: 'المشهد 07', s7n: 'الحجز', bookH: 'احجز <em>ليلتك</em>', bookL: 'اختر تواريخك وخيمتك، وأضف التجارب، وشاهد السعر يتحدّث مع كل اختيار. لا يُخصم أي مبلغ قبل تأكيدنا.',
    s8: 'المشهد 08', s8n: 'الفجر', dawnH: 'ابقَ حتى <em>الشروق</em>', dawnL: 'تنطلق الجمال في الخامسة وخمس وأربعين دقيقة، والقهوة جاهزة. تعال لليلة واحدة وستريد الثانية.',
    dawnB1: 'احجز ليلتك', dawnB2: 'قارن الخيام',
    v1: 'موقعنا', v1a: 'رمال الشرقية، عُمان', v1b: 'عنوان خيالي لهذا العرض', v2: 'الوصول', v2a: 'نحو 3 ساعات من مسقط', v2b: 'قيادة ذاتية بسيارة دفع رباعي أو التوصيل ذهابًا وإيابًا',
    v3: 'الدخول · المغادرة', v3a: 'من 14:00 · حتى 11:00', v3b: 'الموسم: من سبتمبر إلى مايو',
    footAria: 'تذييل', more: 'قوالب أخرى', footLine: 'منتجع صحراء منتجع صحراوي خيالي، صُمم لعرض أسلوب موقع إلكتروني. © 2026', pillGo: 'مراجعة',
  };
  const D = {
    en: { size: 'Size', sleeps: 'Sleeps', bed: 'Bed', perNight: 'per night', from: 'from', choose: (n) => `Choose the ${n}`, chosen: (n) => `${n} is in your booking`,
      sqm: (n) => `${n} m²`, guestsN: (n) => `${n} guest${n === 1 ? '' : 's'}`, upTo: (n) => `Up to ${n} guests`, add: 'Add to stay', added: 'Added',
      perPerson: 'per person', perVehicle: 'per 4×4', addedT: (n) => `${n} added to your stay`, removedT: (n) => `${n} removed`, includedWith: (n) => `Included with the ${n}`,
      yourStay: 'Your stay', nightsN: (n) => `${n} night${n === 1 ? '' : 's'}`, extrasN: (n) => `${n} extra${n === 1 ? '' : 's'}`, soundOn: 'Desert wind on', soundOff: 'Sound off',
      dine: [
        { tab: 'Sunset', items: [['Dates, laban and kahwa', 'Fresh dates from the oasis, cold laban and cardamom coffee poured on arrival', 'on the dune'], ['Samboosa and chickpea salad', 'Crisp pastries with spiced lamb or cheese, lime and herbs', 'sharing'], ['Grilled halloumi with honey', 'Warm from the fire with desert thyme', 'sharing']] },
        { tab: 'From the fire', items: [['Lamb shuwa', 'Marinated for a day, wrapped in palm leaves and slow-cooked in the sand oven', 'signature'], ['Kingfish mishkak', 'Skewers over coals with tamarind glaze', 'from the coast'], ['Fire-roasted vegetables', 'Aubergine, peppers and onions with za’atar and flatbread', 'vegetarian']] },
        { tab: 'Sweet', items: [['Omani halwa', 'Saffron, rose water and cardamom, served warm with coffee', 'classic'], ['Saffron ice cream', 'Churned in the camp kitchen, with pistachio', 'house made'], ['Date cake with tahini', 'Sticky, dark and best by the fire', 'to share']] },
      ] },
    ar: { size: 'المساحة', sleeps: 'تتسع لـ', bed: 'السرير', perNight: 'لليلة', from: 'من', choose: (n) => `اختر ${n}`, chosen: (n) => `أُضيفت ${n} إلى حجزك`,
      sqm: (n) => `${n} م²`, guestsN: (n) => `${n} ${n === 1 ? 'ضيف' : n === 2 ? 'ضيفين' : 'ضيوف'}`, upTo: (n) => `حتى ${n} ضيوف`, add: 'أضف إلى الإقامة', added: 'أُضيفت',
      perPerson: 'للشخص', perVehicle: 'لكل سيارة', addedT: (n) => `أُضيفت ${n} إلى إقامتك`, removedT: (n) => `أُزيلت ${n}`, includedWith: (n) => `مشمولة مع ${n}`,
      yourStay: 'إقامتك', nightsN: (n) => `${n} ${n === 1 ? 'ليلة' : n === 2 ? 'ليلتان' : 'ليالٍ'}`, extrasN: (n) => `${n} إضافات`, soundOn: 'صوت الرياح يعمل', soundOff: 'الصوت متوقف',
      dine: [
        { tab: 'الغروب', items: [['تمر ولبن وقهوة', 'تمر طازج من الواحة ولبن بارد وقهوة بالهيل تُصب عند الوصول', 'على الكثيب'], ['سمبوسة وسلطة حمص', 'معجنات مقرمشة باللحم المتبّل أو الجبن مع الليمون والأعشاب', 'للمشاركة'], ['حلوم مشوي بالعسل', 'ساخن من النار مع زعتر الصحراء', 'للمشاركة']] },
        { tab: 'من النار', items: [['شواء لحم الضأن', 'متبّل ليوم كامل، ملفوف بسعف النخيل ومطهو ببطء في تنور الرمل', 'طبقنا المميز'], ['مشكاك الكنعد', 'أسياخ على الجمر مع صلصة التمر الهندي', 'من الساحل'], ['خضار مشوية على النار', 'باذنجان وفلفل وبصل مع الزعتر والخبز', 'نباتي']] },
        { tab: 'الحلو', items: [['الحلوى العُمانية', 'بالزعفران وماء الورد والهيل، تُقدم دافئة مع القهوة', 'كلاسيكي'], ['آيس كريم الزعفران', 'يُحضّر في مطبخ المخيم مع الفستق', 'صنع منزلي'], ['كعكة التمر بالطحينة', 'غنية وداكنة، وألذ ما تكون قرب النار', 'للمشاركة']] },
      ] },
  };
  S.T = (k, ...a) => { const v = D[S.state.lang][k] ?? D.en[k]; return typeof v === 'function' ? v(...a) : v; };

  // ---------- language ----------
  const enStore = new Map();
  let arFonts = false;
  function setLang(lang) {
    S.state.lang = lang;
    if (lang === 'ar' && !arFonts) {
      arFonts = true;
      const l = document.createElement('link'); l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400;500;600;700&family=Tajawal:wght@400;500;700&display=swap';
      document.head.append(l);
    }
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const bar = $('.tdb'); if (bar) bar.setAttribute('lang', 'en');
    $$('[data-t],[data-th]').forEach((el) => {
      const k = el.dataset.t || el.dataset.th, html = 'th' in el.dataset;
      if (!enStore.has(el)) enStore.set(el, html ? el.innerHTML : el.textContent);
      const v = lang === 'ar' ? AR[k] : enStore.get(el);
      if (v == null) return;
      if (html) el.innerHTML = v; else el.textContent = v;
    });
    $$('[data-t-aria]').forEach((el) => {
      if (!el.dataset.enAria) el.dataset.enAria = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', lang === 'ar' ? (AR[el.dataset.tAria] || el.dataset.enAria) : el.dataset.enAria);
    });
    const lb = $('[data-lang]');
    lb.querySelector('.lbl-swap').innerHTML = lang === 'ar' ? '<span lang="en">English</span>' : '<span lang="ar">العربية</span>';
    lb.setAttribute('aria-label', lang === 'ar' ? 'View the page in English' : 'عرض الصفحة بالعربية');
    document.title = lang === 'ar' ? 'منتجع صحراء — منتجع ومخيم صحراوي (عرض قالب)' : 'Sahra Retreat — Desert resort and glamping camp (template demo)';
    try { localStorage.setItem('sahra-lang', lang); } catch (_) { /* optional */ }
    S.emit('lang');
  }
  $('[data-lang]').addEventListener('click', () => setLang(S.state.lang === 'ar' ? 'en' : 'ar'));

  // ---------- header + mobile menu ----------
  const hd = $('#hd'), film = $('#film'), menuBtn = $('[data-menu]'), nav = $('#nav');
  const smallNav = matchMedia('(max-width:1100px)');
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open) { hd.classList.add('is-solid'); nav.querySelector('a').focus(); } else onScroll();
  }
  menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a') && root.classList.contains('menu-open')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); }
    if (e.key === 'Tab' && root.classList.contains('menu-open')) {
      const f = [...$$('a', nav), ...$$('button,a', $('.hd-act'))].filter((x) => x.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (!f.includes(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  smallNav.addEventListener('change', () => { if (!smallNav.matches) setMenu(false); });

  // ---------- starfields (decorative) ----------
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const starSvg = (n, w, h, yMax = 1, maxR = 1.6) => {
    let s = '';
    for (let i = 0; i < n; i++) { const r = (0.4 + Math.pow(rnd(), 4) * maxR).toFixed(2); s += `<circle cx="${(rnd() * w).toFixed(0)}" cy="${(rnd() * h * yMax).toFixed(0)}" r="${r}" opacity="${(0.35 + rnd() * 0.65).toFixed(2)}"/>`; }
    return s;
  };
  $$('[data-stars]').forEach((el) => {
    el.innerHTML = `<svg viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice"><g fill="#f7f0e3" opacity=".75">${starSvg(+el.dataset.stars, 1400, 900, 'top' in el.dataset ? 0.35 : 1, 0.7).replace(/r="([\d.]+)"/g, (m, r) => `r="${(r * 0.7).toFixed(2)}"`)}</g></svg>`;
  });
  const fbStars = $('[data-fb-stars]');
  if (fbStars) fbStars.innerHTML = `<g fill="#fff">${starSvg(170, 1600, 900, 0.6, 1.9)}</g>`;

  // ---------- the film ----------
  const stage = $('[data-stage]'), cards = $$('.card', stage);
  const hudScene = $('[data-hud-scene]'), hudName = $('[data-hud-name]'), hudTime = $('[data-hud-time]');
  const SCN = [
    { at: 0, en: 'Arrival', ar: 'الوصول' }, { at: .19, en: 'Golden hour', ar: 'الساعة الذهبية' }, { at: .38, en: 'Blue hour', ar: 'الساعة الزرقاء' },
    { at: .59, en: 'Nightfall', ar: 'حلول الليل' }, { at: .81, en: 'Camp', ar: 'المخيم' },
  ];
  const CENTER = [0, .28, .49, .7, .93];
  let film3d = null, filmP = -1, ticking = false;
  const card4Links = $$('a', cards[4]);
  const chapters = SCN.map((scene, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.onclick = () => scrollTo({
      top: film.getBoundingClientRect().top + scrollY + CENTER[i] * (film.offsetHeight - innerHeight),
      behavior: mq.matches ? 'instant' : 'smooth'
    });
    $('.chapters').append(button);
    return button;
  });
  const dust = $('.dust');
  for (let i = 0; i < 32; i++) {
    const mote = document.createElement('i');
    mote.style.cssText = `left:${Math.random()*100}%;top:${40+Math.random()*66}%;animation-delay:-${Math.random()*12}s;animation-duration:${7+Math.random()*7}s`;
    dust.append(mote);
  }
  stage.addEventListener('pointermove', e => {
    if (mq.matches || e.pointerType !== 'mouse') return;
    stage.style.setProperty('--pan', (0.5 - e.clientX / innerWidth) * 24 + 'px');
  });
  function drawFilm() {
    ticking = false;
    const r = film.getBoundingClientRect();
    const span = Math.max(1, r.height - innerHeight);
    const p = clamp(-r.top / span, 0, 1);
    hd.classList.toggle('is-solid', r.bottom < 80 || root.classList.contains('menu-open'));
    if (Math.abs(p - filmP) < 0.0005 && filmP >= 0) return;
    filmP = p;
    cards.forEach((c, i) => {
      let o, y;
      if (i === 0) { o = 1 - sm(0.05, 0.15, p); y = -sm(0.05, 0.15, p) * 50; }
      else {
        const k = CENTER[i], inn = sm(k - 0.12, k - 0.04, p), out = i === 4 ? 1 : 1 - sm(k + 0.06, k + 0.12, p);
        o = inn * out; y = (1 - inn) * 46 - (1 - out) * 46;
      }
      if (mq.matches) y = 0;
      c.style.setProperty('--o', o.toFixed(3)); c.style.setProperty('--y', y.toFixed(1));
      c.classList.toggle('is-live', o > 0.5);
    });
    card4Links.forEach((a) => a.setAttribute('tabindex', p > 0.85 ? '0' : '-1'));
    let si = 0; SCN.forEach((s, i) => { if (p >= s.at) si = i; });
    chapters.forEach((b,i) => {
      b.title = S.L(SCN[i]);
      b.setAttribute('aria-label', b.title);
      b.setAttribute('aria-pressed', String(i === si));
    });
    stage.style.setProperty('--arrival', 1-sm(0,.115,p));
    stage.style.setProperty('--camp', sm(.77,.93,p));
    hudScene.textContent = (S.state.lang === 'ar' ? 'م ' : 'Sc ') + String(si + 1).padStart(2, '0');
    hudName.textContent = S.L(SCN[si]);
    const times = [1060,1078,1104,1180,1215];
    const segment = Math.max(0,CENTER.filter(at => p >= at).length - 1);
    const mins = segment === 4 ? times[4] : times[segment] + Math.round(
      (times[segment+1]-times[segment])*(p-CENTER[segment])/(CENTER[segment+1]-CENTER[segment])
    );
    hudTime.textContent = `${String((mins / 60) | 0).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
    stage.style.setProperty('--fp', p.toFixed(4));
    if (stage.classList.contains("has-video")) seekJourney();
    else if (film3d) film3d.setProgress(p);
    else {
      stage.style.setProperty('--sun', (sm(0, 0.5, p) * 190).toFixed(1));
      stage.style.setProperty('--blue', sm(0.18, 0.45, p).toFixed(3));
      stage.style.setProperty('--night', sm(0.42, 0.72, p).toFixed(3));
      stage.style.setProperty('--stars', sm(0.42, 0.7, p).toFixed(3));
      stage.style.setProperty('--camp', sm(0.5, 0.85, p).toFixed(3));
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(drawFilm); } }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { filmP = -1; onScroll(); }, { passive: true });
  S.on('lang', () => { filmP = -1; onScroll(); });
  // if someone tabs into the first card while it has faded, bring the film back to the start
  cards[0].addEventListener('focusin', () => { if (filmP > 0.1) scrollTo({ top: film.offsetTop, behavior: 'auto' }); });
  requestAnimationFrame(() => stage.classList.add('is-on'));
  const video = $('.journey',stage);
  const forceFallback = /[?&](nogl|fallback)\b/.test(location.search);
  // Keep just one decode in flight. After a fast wheel or touch gesture
  // seek straight to the newest requested frame, including when reversing.
  function seekJourney() {
    if (mq.matches || video.seeking || !Number.isFinite(video.duration)) return;
    const end = video.duration - 1/24;
    const next = Math.round(clamp(filmP,0,1)*end*24)/24;
    if (Math.abs(next-video.currentTime) > 1/48) video.currentTime = next;
  }
  let requested = false;
  function syncJourney(){
    const active = !mq.matches && !video.error && video.readyState >= 2;
    stage.classList.toggle('has-video',active);
    if (!mq.matches && !forceFallback && !requested) {
      video.preload = 'auto';
      requested = true;
      // A local blob is seekable even on static hosts without HTTP range support.
      fetch('sands/journey.mp4').then(response => {
        if (!response.ok) throw new Error('Film unavailable');
        return response.blob();
      }).then(blob => {
        video.src = URL.createObjectURL(blob);
      }).catch(startFallback);
    }
    filmP = -1;
    drawFilm();
  }
  video.addEventListener('loadeddata',syncJourney);
  video.addEventListener('seeked',seekJourney);
  mq.addEventListener('change',syncJourney);
  video.addEventListener('error',() => {
    stage.classList.remove('has-video');
    filmP = -1;
    drawFilm();
    startFallback();
  },{once:true});
  syncJourney();

  function startFallback() {
    const glOK = !forceFallback && (() => { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (_) { return false; } })();
    if (glOK) {
      import('/templates/sahra-retreat/demo/preview-9d2f594619/dunes.js?v=s3').then((m) => {
        const api = m.startFilm({
          canvas: $('[data-gl]'), reduce: mq.matches,
          onReady: () => stage.classList.add('is-3d'),
          onFail: () => { stage.classList.remove('is-3d'); film3d = null; filmP = -1; onScroll(); },
        });
        if (!api) return;
        film3d = api; filmP = -1; drawFilm();
        new IntersectionObserver((es) => es.forEach((e) => api.setVisible(e.isIntersecting))).observe(film);
        mq.addEventListener('change', () => api.setReduce(mq.matches));
      }).catch(() => stage.classList.remove('is-3d'));
    }

  }

  // ---------- reveal ----------
  const rise = $$('[data-rise]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rise.forEach((el) => io.observe(el));
  } else rise.forEach((el) => el.classList.add('is-in'));

  // ---------- ambient wind (WebAudio, generated) ----------
  const sndBtn = $('[data-sound]');
  let ac = null, master = null;
  function buildWind() {
    const AC = window.AudioContext || window.webkitAudioContext;
    ac = new AC();
    master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
    const len = ac.sampleRate * 4, buf = ac.createBuffer(2, len, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch); let last = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
    }
    const layer = (freq, q, gain, lfoRate, lfoDepth, gustRate) => {
      const src = ac.createBufferSource(); src.buffer = buf; src.loop = true; src.playbackRate.value = 0.9 + Math.random() * 0.2;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = q;
      const g = ac.createGain(); g.gain.value = gain;
      const lfo = ac.createOscillator(); lfo.frequency.value = lfoRate; const lg = ac.createGain(); lg.gain.value = lfoDepth; lfo.connect(lg).connect(bp.frequency);
      const gust = ac.createOscillator(); gust.frequency.value = gustRate; const gg = ac.createGain(); gg.gain.value = gain * 0.6; gust.connect(gg).connect(g.gain);
      src.connect(bp).connect(g).connect(master);
      src.start(); lfo.start(); gust.start();
    };
    layer(380, 0.7, 0.55, 0.07, 180, 0.11);
    layer(900, 2.5, 0.16, 0.13, 420, 0.07);
    layer(1900, 9, 0.05, 0.05, 700, 0.17);  // faint whistle over the crests
  }
  sndBtn.addEventListener('click', () => {
    const on = sndBtn.getAttribute('aria-pressed') !== 'true';
    sndBtn.setAttribute('aria-pressed', String(on));
    try {
      if (!ac) buildWind();
      const t = ac.currentTime;
      master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t);
      if (on) { ac.resume(); master.gain.linearRampToValueAtTime(0.5, t + 1.8); }
      else { master.gain.linearRampToValueAtTime(0, t + 0.8); setTimeout(() => { if (sndBtn.getAttribute('aria-pressed') === 'false') ac.suspend(); }, 900); }
      S.toast(on ? S.T('soundOn') : S.T('soundOff'));
    } catch (_) { sndBtn.setAttribute('aria-pressed', 'false'); }
  });
  document.addEventListener('visibilitychange', () => {
    if (!ac) return;
    if (document.hidden) ac.suspend(); else if (sndBtn.getAttribute('aria-pressed') === 'true') ac.resume();
  });

  // ---------- drawings ----------
  const skyBg = (id, top, bot) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient><radialGradient id="${id}g"><stop offset="0" stop-color="#ffe0a8"/><stop offset=".3" stop-color="#ffb35c" stop-opacity=".6"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient></defs>`;
  const nightStars = (n, w, h) => `<g fill="#fff">${starSvg(n, w, h, 1, 1.4)}</g>`;
  S.tentArt = (id, sfx = "") => {
    const g = `tg-${id}${sfx}`;
    const base = `${skyBg(g, '#120f33', '#3b2b62')}<rect width="640" height="440" fill="url(#${g})"/>${nightStars(70, 640, 250)}
      <circle cx="540" cy="80" r="22" fill="#f7f0e3"/><circle cx="550" cy="73" r="20" fill="#1a1640"/>
      <path d="M0 300C120 250 230 240 340 270S540 300 640 255V440H0Z" fill="#2a2257"/>`;
    const fg = `<path d="M0 360C160 330 300 335 420 352S560 372 640 350V440H0Z" fill="#3b2a58"/><path d="M0 395C180 380 380 384 640 398V440H0Z" fill="#1c1538"/>`;
    const lamp = (x, y) => `<circle cx="${x}" cy="${y}" r="26" fill="url(#${g}g)"/><rect x="${x - 3}" y="${y - 5}" width="6" height="10" rx="2" fill="#ffd28f"/>`;
    const a = {
      dune: `<circle cx="320" cy="300" r="150" fill="url(#${g}g)" opacity=".5"/><path d="M215 345 320 150 425 345Z" fill="#e8d2b0"/><path d="M320 150 425 345H360Z" fill="#c9ad87"/><path d="M290 345 320 250 350 345Z" fill="#ffc77a"/><path d="M320 250 350 345h-12Z" fill="#f4a95a"/><path d="M320 150v-16" stroke="#e8d2b0" stroke-width="3"/><path d="M230 330 160 362M410 330 480 362M260 280 190 360M380 280 450 360" stroke="#c9b08c" stroke-width="1.4"/>${lamp(150, 352)}${lamp(492, 356)}`,
      oasis: `<circle cx="330" cy="300" r="170" fill="url(#${g}g)" opacity=".45"/><path d="M190 230 330 190 470 230 470 330 190 330Z" fill="#e8d2b0"/><path d="M190 230 330 190 470 230 455 244 330 208 205 244Z" fill="#cdb18b"/><rect x="230" y="258" width="50" height="50" rx="3" fill="#ffc77a"/><rect x="380" y="258" width="50" height="50" rx="3" fill="#ffc77a"/><path d="M300 330V262h60v68Z" fill="#ffb86a"/><path d="M160 330h340l20 24H140Z" fill="#7a5238"/><path d="M175 340h330M168 347h345" stroke="#5c3b28" stroke-width="2"/><path d="M110 352c4-60 6-100 2-150" stroke="#2b1f22" stroke-width="7" fill="none"/><path d="M112 204c-30-10-55 0-70 18M112 204c-22-22-50-26-66-18M112 204c26-14 54-10 70 6M112 204c20-24 46-28 64-20M112 204c-6-24 2-40 14-50" stroke="#2b1f22" stroke-width="7" stroke-linecap="round" fill="none"/>${lamp(540, 352)}`,
      dome: `<circle cx="320" cy="320" r="160" fill="url(#${g}g)" opacity=".5"/><path d="M200 340a120 120 0 0 1 240 0Z" fill="#e6d4b8"/><path d="M236 260a120 120 0 0 1 168 0 116 116 0 0 0-168 0Z" fill="#1c1a48"/><path d="M246 252a110 110 0 0 1 148 0c-20 22-128 22-148 0Z" fill="#1b1946"/>${'<g fill="#fff">' + starSvg(14, 120, 30).replace(/cx="(\d+)" cy="(\d+)"/g, (m, x, y) => `cx="${+x + 262}" cy="${+y + 226}"`) + '</g>'}<path d="M200 340a120 120 0 0 1 240 0M220 290h200M255 250 320 340l65-90M210 312l45-62 65 90 65-90 45 62M320 220v120" stroke="#b79f7f" stroke-width="1.6" fill="none"/><path d="M286 340v-42a34 34 0 0 1 68 0v42Z" fill="#ffc77a"/><path d="M470 345l20-56M490 289l-16-6 26-24 8 10ZM490 300l12 45M490 300l-24 45" stroke="#2b1f2e" stroke-width="4" stroke-linecap="round" fill="#2b1f2e"/>${lamp(160, 354)}`,
      villa: `<circle cx="320" cy="300" r="190" fill="url(#${g}g)" opacity=".4"/><path d="M150 330V220h340v110Z" fill="#c98f63"/><path d="M150 220h340v-14H150Z" fill="#b57b52"/><path d="M160 206v-14h28v14M230 206v-14h28v14M382 206v-14h28v14M452 206v-14h28v14" fill="#b57b52"/>${[190, 290, 390].map((x) => `<path d="M${x} 312v-52a30 30 0 0 1 60 0v52Z" fill="#ffc77a"/><path d="M${x + 30} 230a30 30 0 0 1 30 30" stroke="#ffe2b0" stroke-width="2" fill="none"/>`).join('')}<path d="M120 352h400l-24 22H144Z" fill="#2a6f86"/><path d="M144 374h352" stroke="#7fd1e0" stroke-width="2" opacity=".6"/><ellipse cx="340" cy="362" rx="40" ry="4" fill="#ffd28f" opacity=".6"/><ellipse cx="540" cy="363" rx="10" ry="2" fill="#f7f0e3" opacity=".7"/>${lamp(110, 344)}${lamp(540, 340)}`,
    };
    return `<svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${S.L(S.tent(id).name)}">${base}${a[id]}${fg}</svg>`;
  };
  const expArt = {
    drive: `${skyBg('ea1', '#3c3b7e', '#f19a69')}<rect width="320" height="180" fill="url(#ea1)"/><circle cx="250" cy="110" r="22" fill="#ffd9a3"/><path d="M0 130C70 90 140 80 200 104S290 140 320 128V180H0Z" fill="#b65a3a"/><path d="M0 150C90 128 170 130 230 146S300 160 320 152V180H0Z" fill="#7b3529"/><g transform="translate(118 84) rotate(-14)"><rect x="0" y="10" width="56" height="16" rx="4" fill="#20172d"/><path d="M10 10l6-10h26l8 10Z" fill="#20172d"/><path d="M19 3h9v7h-12ZM31 3h9l5 7h-14Z" fill="#ffcc8a"/><circle cx="12" cy="27" r="6" fill="#120d1c"/><circle cx="45" cy="27" r="6" fill="#120d1c"/></g><path d="M100 128c-20-6-36-2-56 6 18 0 30 4 44 0" fill="#e3a576" opacity=".7"/>`,
    camel: `${skyBg('ea2', '#5a4f8f', '#f6b384')}<rect width="320" height="180" fill="url(#ea2)"/><circle cx="80" cy="128" r="30" fill="#ffd8a0"/><path d="M0 122C80 104 170 100 320 118V180H0Z" fill="#a9583f"/><path d="M0 150C100 140 220 142 320 152V180H0Z" fill="#6b2f2a"/>${[146, 196, 246].map((x, i) => `<g transform="translate(${x} ${70 - i * 2}) scale(.82)" fill="#2a1a26" stroke="#2a1a26"><path stroke="none" d="M8 24C9 16 15 11 21 13 24 6 33 6 36 14 39 16 41 17 43 15 45 10 47 5 51 4L55 4.5C57 5 57.5 7 56 8L53 8.5C51 12 49 18 46 22 43 27 38 29 33 29H14C10 29 8 27 8 24Z"/><path fill="none" stroke-width="2.2" stroke-linecap="round" d="M13 28 12 46M17 28 18 46M31 28 30 46M35 28 37 46M8 22C6 25 5.5 28 6.5 31"/></g>`).join('')}`,
    stars: `<rect width="320" height="180" fill="#0d0b29"/>${[30, 48, 66, 84, 102, 120].map((r) => `<circle cx="250" cy="20" r="${r}" fill="none" stroke="#c9c2ff" stroke-width=".8" stroke-dasharray="${r / 2} ${r / 3}" opacity=".55"/>`).join('')}<g fill="#fff">${starSvg(40, 320, 120, 1, 1.2)}</g><path d="M0 140C90 124 200 122 320 136V180H0Z" fill="#241c46"/><path d="M110 140l22-50M132 90l-12-6 22-26 8 8ZM132 100l10 40M132 100l-18 40" stroke="#05040f" stroke-width="3.4" stroke-linecap="round" fill="#05040f"/><path d="M145 64 300 12" stroke="#7ee0a6" stroke-width="1.2" opacity=".85"/>`,
    board: `${skyBg('ea4', '#8fa6d6', '#f7d6b0')}<rect width="320" height="180" fill="url(#ea4)"/><path d="M0 60C80 50 140 56 200 80L320 180H0Z" fill="#d9844f"/><path d="M200 80 320 180H240Z" fill="#b9633e"/><g transform="translate(150 78) rotate(30)"><rect x="-18" y="26" width="36" height="5" rx="2.5" fill="#20172d"/><path d="M-8 26 0 6l8 20M0 6V-8M0-2l-10 8M0-2l12-6" stroke="#20172d" stroke-width="3.4" stroke-linecap="round" fill="none"/><circle cx="0" cy="-12" r="4.5" fill="#20172d"/></g><path d="M120 102c-14 2-26 10-34 18 10-4 22-6 32-12" fill="#f1c39a"/>`,
    dinner: `<defs><radialGradient id="ea5g"><stop offset="0" stop-color="#ffe0a8"/><stop offset=".3" stop-color="#ffb35c" stop-opacity=".6"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient></defs><rect width="320" height="180" fill="#110d2b"/><g fill="#fff">${starSvg(30, 320, 90, 1, 1.1)}</g><circle cx="160" cy="130" r="110" fill="url(#ea5g)" opacity=".55"/><path d="M0 150C100 138 220 138 320 146V180H0Z" fill="#2a1c36"/><path d="M40 56Q160 96 280 56" stroke="#e8c79a" stroke-width="1" fill="none"/>${[70, 110, 160, 210, 250].map((x) => `<circle cx="${x}" cy="${(56 + 20 * (1 - Math.pow((x - 160) / 120, 2))).toFixed(1)}" r="3" fill="#ffd28f"/>`).join('')}<rect x="80" y="126" width="160" height="6" rx="2" fill="#e8d2b0"/><path d="M92 132v16M228 132v16" stroke="#5d4436" stroke-width="3"/>${[110, 160, 210].map((x) => `<rect x="${x - 4}" y="114" width="8" height="12" rx="2" fill="#ffc77a"/><circle cx="${x}" cy="118" r="14" fill="url(#ea5g)"/>`).join('')}`,
  };

  // ---------- tent picker ----------
  const pkTabs = $('[data-pk-tabs]'), pkPanel = $('[data-pk-panel]'), pkArt = $('[data-pk-art]'), pkSpec = $('[data-pk-spec]');
  let pkSel = S.state.tent;
  function renderPicker() {
    pkTabs.innerHTML = S.TENTS.map((t) => `<button class="pk-tab" type="button" role="tab" id="pk-${t.id}" aria-controls="pk-panel" aria-selected="${t.id === pkSel}" tabindex="${t.id === pkSel ? 0 : -1}" data-id="${t.id}"><b>${S.L(t.name)}</b><span>${S.T('sqm', t.size)} · ${S.T('upTo', t.sleeps)}</span><span class="rate">${S.T('from')} ${S.money(t.rate)}</span></button>`).join('');
    if (!pkArt.querySelector('img')) {
      pkArt.insertAdjacentHTML('afterbegin', S.TENTS.map(t =>
        `<img loading="lazy" data-art="${t.id}" alt="" src="sands/${t.id}.webp">`).join(''));
    }
    showTent(pkSel, false);
  }
  function showTent(id, focus) {
    pkSel = id;
    const t = S.tent(id);
    $$('.pk-tab', pkTabs).forEach((b) => { const on = b.dataset.id === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    $$('img[data-art]', pkArt).forEach((s) => s.classList.toggle('on', s.dataset.art === id));
    pkPanel.setAttribute('aria-labelledby', `pk-${id}`);
    pkSpec.innerHTML = `<span>${S.T('size')}: ${S.T('sqm', t.size)}</span><span>${S.T('sleeps')} ${t.sleeps}</span><span>${S.L(t.bed)}</span>`;
    const isSel = S.state.tent === id;
    pkPanel.innerHTML = `<h3>${S.L(t.name)}</h3><p class="tag">${S.L(t.tag)}</p><ul>${t.incl.map((x) => `<li>${ICK}<span>${S.L(x)}</span></li>`).join('')}</ul>
      <div class="pk-foot"><p class="pk-price">${S.money(t.rate)} <small>${S.T('perNight')}</small></p><button class="btn ${isSel ? 'btn-ghost' : 'btn-sun'}" type="button" data-choose="${id}">${isSel ? S.T('chosen', S.L(t.name)) : S.T('choose', S.L(t.name))}<svg class="ar" aria-hidden="true"><use href="#i-arrow"/></svg></button></div>`;
  }
  let touchStart;
  pkArt.addEventListener('touchstart', e => { touchStart = e.touches[0]; }, {passive:true});
  pkArt.addEventListener('touchend', e => {
    if (!touchStart) return;
    const dx = e.changedTouches[0].clientX - touchStart.clientX;
    if (Math.abs(dx) < Math.max(45, Math.abs(e.changedTouches[0].clientY - touchStart.clientY))) return;
    const step = (dx < 0) !== (root.dir === 'rtl') ? 1 : -1;
    showTent(S.TENTS[(S.TENTS.findIndex(t => t.id === pkSel)+step+S.TENTS.length)%S.TENTS.length].id, false);
  });
  pkTabs.addEventListener('click', (e) => { const b = e.target.closest('.pk-tab'); if (b) showTent(b.dataset.id, false); });
  pkTabs.addEventListener('keydown', (e) => {
    const ids = S.TENTS.map((t) => t.id); let i = ids.indexOf(pkSel);
    const rtl = root.dir === 'rtl';
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown') i += (k === 'ArrowRight' && rtl) ? -1 : 1;
    else if (k === 'ArrowLeft' || k === 'ArrowUp') i += (k === 'ArrowLeft' && rtl) ? 1 : -1;
    else if (k === 'Home') i = 0; else if (k === 'End') i = ids.length - 1; else return;
    e.preventDefault(); showTent(ids[(i + ids.length) % ids.length], true);
  });
  pkPanel.addEventListener('click', (e) => {
    const b = e.target.closest('[data-choose]'); if (!b) return;
    S.state.tent = b.dataset.choose; S.emit('change');
    S.toast(S.T('chosen', S.L(S.tent().name)));
    $('#book').scrollIntoView({ behavior: mq.matches ? 'auto' : 'smooth' });
  });

  // ---------- experiences ----------
  const grid = $('[data-exp-grid]');
  function renderExp() {
    const incl = S.tent().includes || [];
    grid.innerHTML = S.EXPS.map((x) => {
      const on = S.state.addons.has(x.id), inc = incl.includes(x.id);
      return `<article class="exp${on ? ' is-added' : ''}" data-id="${x.id}"><div class="art"><img loading="lazy" alt="" src="sands/${x.id}.webp"><span class="when">${S.L(x.when)}</span></div>
        <div class="body"><h3>${S.L(x.name)}</h3><p>${S.L(x.desc)}</p><p class="meta"><span>${S.L(x.dur)}</span>${inc ? `<span style="color:#9fe0bb">${S.T('includedWith', S.L(S.tent().name))}</span>` : ''}</p>
        <div class="row"><span class="price">${S.money(x.price)} <small>${x.per === 'vehicle' ? S.T('perVehicle') : S.T('perPerson')}</small></span>
        <button class="add" type="button" aria-pressed="${on}" data-add="${x.id}"><svg class="pl" aria-hidden="true"><use href="#i-plus"/></svg><svg class="ck" aria-hidden="true"><use href="#i-check"/></svg><span>${on ? S.T('added') : S.T('add')}</span><span class="sr"> · ${S.L(x.name)}</span></button></div></div></article>`;
    }).join('');
    $$('.exp', grid).forEach((a) => a.classList.add('is-in'));
  }
  function toggleFromButton(b) {
    const id = b.dataset.add;
    const item = S.addons().find((a) => a.id === id);
    const on = S.toggleAddon(id);
    S.toast(on ? S.T('addedT', S.L(item.name)) : S.T('removedT', S.L(item.name)));
  }
  grid.addEventListener('click', (e) => { const b = e.target.closest('[data-add]'); if (b) toggleFromButton(b); });
  function syncAddButtons() {
    $$('[data-add]').forEach((b) => {
      const on = S.state.addons.has(b.dataset.add);
      b.setAttribute('aria-pressed', on);
      const lbl = b.querySelector('span'); if (lbl) lbl.textContent = on ? S.T('added') : S.T('add');
      const card = b.closest('.exp,li'); if (card) card.classList.toggle('is-added', on);
    });
  }

  // ---------- dining ----------
  const dTabs = $('[data-dine-tabs]'), dPanel = $('[data-dine-panel]');
  let dSel = 1;
  function renderDine(focus) {
    const menu = S.T('dine');
    dTabs.innerHTML = menu.map((m, i) => `<button class="tab" type="button" role="tab" id="dt-${i}" aria-controls="dine-panel" aria-selected="${i === dSel}" tabindex="${i === dSel ? 0 : -1}" data-i="${i}">${m.tab}</button>`).join('');
    dPanel.setAttribute('aria-labelledby', `dt-${dSel}`);
    dPanel.innerHTML = `<ul class="menu-list">${menu[dSel].items.map(([n, d, t]) => `<li><b>${n}</b><span>${d}</span><i>${t}</i></li>`).join('')}</ul>`;
    if (focus) $(`#dt-${dSel}`).focus();
  }
  dTabs.addEventListener('click', (e) => { const b = e.target.closest('.tab'); if (b) { dSel = +b.dataset.i; renderDine(); } });
  dTabs.addEventListener('keydown', (e) => {
    const rtl = root.dir === 'rtl', n = 3; let i = dSel;
    if (e.key === 'ArrowRight') i += rtl ? -1 : 1; else if (e.key === 'ArrowLeft') i += rtl ? 1 : -1; else if (e.key === 'Home') i = 0; else if (e.key === 'End') i = n - 1; else return;
    e.preventDefault(); dSel = (i + n) % n; renderDine(true);
  });
  $('[data-fire]').innerHTML = `<svg viewBox="0 0 400 400"><defs><radialGradient id="fg1"><stop offset="0" stop-color="#ffcf7a"/><stop offset=".35" stop-color="#ff8a3d" stop-opacity=".55"/><stop offset="1" stop-color="#d9653f" stop-opacity="0"/></radialGradient><linearGradient id="fl1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff7a2e"/><stop offset=".6" stop-color="#ffb347"/><stop offset="1" stop-color="#ffe6a0"/></linearGradient></defs>
    <circle class="glow-p" cx="200" cy="270" r="190" fill="url(#fg1)"/><g fill="#fff">${starSvg(40, 400, 150, 1, 1.2)}</g>
    <path d="M0 300C90 280 160 282 220 292S340 306 400 296V400H0Z" fill="#2b1a2c"/>
    <g class="lant"><path d="M300 0v70" stroke="#6b5040" stroke-width="2"/><path d="M288 70h24l-4 34h-16Z" fill="#ffc77a"/><path d="M286 70h28M290 104h20" stroke="#6b5040" stroke-width="3"/><circle cx="300" cy="88" r="36" fill="url(#fg1)" opacity=".6"/></g>
    <ellipse cx="200" cy="300" rx="78" ry="16" fill="#1a1020"/><ellipse cx="200" cy="296" rx="64" ry="11" fill="#3a2128"/>
    <path class="flame" d="M200 296c-40-6-48-46-22-80 4 18 14 22 18 10 4-24 18-42 34-52-8 26 10 40 12 62 2 26-12 54-42 60Z" fill="url(#fl1)"/>
    <path class="flame f2" d="M200 296c-22-4-28-28-12-48 4 10 10 10 12 2 4-14 12-22 20-28-4 16 6 26 6 40 0 18-10 32-26 34Z" fill="#ffd27a"/>
    <path class="flame f3" d="M200 296c-10-2-14-14-6-24 2 6 6 4 6-2 2-6 6-10 10-12-2 8 4 14 2 22-2 10-6 16-12 16Z" fill="#fff3c8"/>
    <path d="M150 300l100-14M156 288l92 16" stroke="#4a2a22" stroke-width="8" stroke-linecap="round"/>
    <g transform="translate(70 262)" fill="#e2b46a"><path d="M10 40h28l-4-24c6-2 8-10 4-14h-26c-4 4-2 12 4 14Z"/><path d="M38 20c10 0 16-8 22-18l-4-2c-6 8-10 12-18 12Z"/><path d="M14 2h20l-4-8h-12Z"/></g>
    <g transform="translate(300 286)" fill="#d7c2a0"><rect x="0" y="0" width="16" height="12" rx="3"/><rect x="22" y="0" width="16" height="12" rx="3"/></g></svg>`;

  // ---------- spa ----------
  const spaList = $('[data-spa-list]'), spaLen = $('[data-spa-len]');
  function renderSpa() {
    spaList.innerHTML = S.SPA.map((s) => {
      const on = S.state.addons.has(s.id), pr = S.state.spaLen === 90 ? s.p90 : s.p60;
      return `<li class="${on ? 'is-added' : ''}"><h3>${S.L(s.name)}</h3><p>${S.L(s.desc)}</p><div class="r"><b>${S.money(pr)} <small style="color:var(--mute);font-weight:500;font-size:13px">${S.T('perPerson')}</small></b><button class="add" type="button" aria-pressed="${on}" data-add="${s.id}"><svg class="pl" aria-hidden="true"><use href="#i-plus"/></svg><svg class="ck" aria-hidden="true"><use href="#i-check"/></svg><span>${on ? S.T('added') : S.T('add')}</span><span class="sr"> · ${S.L(s.name)}</span></button></div></li>`;
    }).join('');
  }
  spaList.addEventListener('click', (e) => { const b = e.target.closest('[data-add]'); if (b) toggleFromButton(b); });
  spaLen.addEventListener('click', (e) => {
    const b = e.target.closest('[data-len]'); if (!b) return;
    S.state.spaLen = +b.dataset.len;
    $$('[data-len]', spaLen).forEach((x) => x.setAttribute('aria-pressed', x === b));
    renderSpa(); S.emit('change');
  });
  $('[data-moonart]').innerHTML = `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="mg"><stop offset="0" stop-color="#fff8e8"/><stop offset=".25" stop-color="#e8e2ff" stop-opacity=".5"/><stop offset="1" stop-color="#c9c2ff" stop-opacity="0"/></radialGradient><linearGradient id="pool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3a86"/><stop offset="1" stop-color="#18163f"/></linearGradient></defs>
    <g fill="#fff">${starSvg(50, 400, 260, 1, 1.2)}</g><circle cx="200" cy="170" r="150" fill="url(#mg)"/><circle cx="200" cy="170" r="52" fill="#f5efe0"/><circle cx="184" cy="158" r="9" fill="#e4dcc8"/><circle cx="214" cy="186" r="6" fill="#e4dcc8"/><circle cx="222" cy="150" r="4" fill="#e4dcc8"/>
    <circle class="breathe" cx="200" cy="170" r="84" fill="none" stroke="#e8e2ff" stroke-width="1"/><circle class="breathe b2" cx="200" cy="170" r="110" fill="none" stroke="#e8e2ff" stroke-width=".8"/><circle class="breathe b3" cx="200" cy="170" r="138" fill="none" stroke="#e8e2ff" stroke-width=".6"/>
    <path d="M0 340C90 300 170 296 250 318S360 350 400 336V500H0Z" fill="#3a3070"/><path d="M40 400h320l-20 40H60Z" fill="url(#pool)"/><ellipse cx="200" cy="418" rx="26" ry="5" fill="#f5efe0" opacity=".7"/><path d="M0 470C120 452 280 452 400 470V500H0Z" fill="#1d1844"/></svg>`;

  // ---------- stay pill ----------
  const pill = $('[data-pill]'), pa = $('[data-pill-a]'), pb = $('[data-pill-b]');
  let pastFilm = false, inBook = false;
  function updatePill() {
    const q = S.quote ? S.quote() : null;
    pa.textContent = `${S.T('yourStay')} · ${S.L(S.tent().name)}`;
    const extras = S.state.addons.size;
    pb.textContent = q && q.nights ? `${S.T('nightsN', q.nights)}${extras ? ' · ' + S.T('extrasN', extras) : ''} · ${S.money(q.total, 3)}` : (extras ? S.T('extrasN', extras) : '');
    const show = pastFilm && !inBook && !root.classList.contains('menu-open');
    pill.classList.toggle('show', show);
    pill.tabIndex = show ? 0 : -1;
    pill.setAttribute('aria-hidden', String(!show));
  }
  new IntersectionObserver((es) => es.forEach((e) => { pastFilm = !e.isIntersecting && e.boundingClientRect.top < 0; updatePill(); })).observe(film);
  new IntersectionObserver((es) => es.forEach((e) => { inBook = e.isIntersecting; updatePill(); }), { rootMargin: '0px 0px -30% 0px' }).observe($('#book'));

  // ---------- wiring ----------
  S.on('change', () => {
    const ae = document.activeElement, fid = ae && ae.dataset && ae.dataset.add;
    renderExp(); renderSpa(); syncAddButtons(); showTent(pkSel, false); updatePill();
    if (fid && !document.body.contains(ae)) { const b = document.querySelector(`[data-add="${fid}"]`); if (b) b.focus({ preventScroll: true }); }
  });
  S.on('quote', updatePill);
  S.on('lang', () => { renderPicker(); renderExp(); renderDine(); renderSpa(); updatePill(); });
  renderPicker(); renderExp(); renderDine(); renderSpa();

  // restore language after the other scripts have attached
  addEventListener('DOMContentLoaded', () => {
    let saved = null; try { saved = localStorage.getItem('sahra-lang'); } catch (_) { /* optional */ }
    if (/[?&]lang=ar\b/.test(location.search)) saved = 'ar';
    if (saved === 'ar') setLang('ar');
    updatePill();
  });
})();

// Manara Heights: the page around the tour. Captions and controls for the film, the illustrated
// tour used when 3D is not available, and the apartment, floor, payment, map and booking sections.
(() => {
  'use strict';
  const MH = window.MH, html = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const el = (tag, cls, htmlStr) => { const e = document.createElement(tag); if (cls) e.className = cls; if (htmlStr != null) e.innerHTML = htmlStr; return e; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const ord = (n) => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
  const stage = $('#stage'), fb = $('#fb');

  /* ---------- language ---------- */
  const AR = {
    nTour: 'الجولة', nApt: 'الشقق', nFloors: 'الطوابق', nPay: 'خطة الدفع', nAmen: 'المرافق', nLoc: 'الموقع', nProg: 'سير البناء', cBook: 'احجز معاينة',
    hEye: 'شقق جديدة · الخوير، مسقط', hTitle: 'بيوت تتوهّج عند الغروب.', hLead: 'اثنتان وثلاثون شقة في اثني عشر طابقًا، على مسافة قصيرة من البحر. مرّر للأسفل لتصعد واجهة المبنى وتدخل إحدى الشقق.',
    hWalk: 'ادخل الشقة', hSee: 'شاهد الشقق', lgA: 'نافذة مضيئة: متاحة', lgR: 'خافتة: محجوزة', lgS: 'معتمة: مباعة',
    dLights: 'الإضاءة', dLightsH: 'مفاتيح الإضاءة', rLiving: 'غرفة المعيشة', rKitchen: 'المطبخ', rBedroom: 'غرفة النوم', rBath: 'الحمّام', rBalcony: 'الشرفة',
    dDay: 'ضوء النهار', dCurt: 'الستائر مفتوحة', dFin: 'التشطيبات', dFinH: 'اختر التشطيب', dExp: 'استكشف الغرفة', xHint: 'اسحب لتنظر حولك. تعمل الأسهم أيضًا.', skipT: 'تخطَّ الجولة',
    aEye: 'خمس طرق للسكن هنا', aTitle: 'أنواع الشقق', aLead: 'من استوديو قرب الردهة إلى بنتهاوس من طابقين بشرفة سطح خاصة. اختر نوعًا لترى مخططه.', from: 'ابتداءً من', aFloors: 'اعثر عليها في المبنى',
    fEye: 'اختيار الطابق', fTitle: 'اختر طابقك', fLead: 'القائمة نفسها تتحكم في نوافذ الجولة: كل نافذة مضيئة هناك شقة متاحة هنا.', stA: 'متاحة', stR: 'محجوزة', stS: 'مباعة',
    pEye: 'خطة الدفع', pTitle: 'احسب قسطك الشهري', pLead: 'حرّك المؤشرات وستتغير الأرقام مباشرة.', pNote: 'أرقام توضيحية لهذا العرض التجريبي. لا تشمل فوائد أو رسومًا، وليست عرضًا للبيع.',
    pHome: 'الشقة', pDown: 'الدفعة الأولى', pYears: 'مدة الخطة', pHand: 'موعد التسليم', pMonthly: 'القسط الشهري', pNow: 'الدفعة الأولى عند الحجز', pInst: 'الأقساط الشهرية', pKeys: 'عند التسليم (١٠٪)', pTotal: 'سعر الشقة', pTalk: 'ناقش هذه الخطة معنا',
    mEye: 'مشتركة بين ٣٢ بيتًا', mTitle: 'المرافق', mLead: 'كل شيء داخل المبنى، على بُعد مصعد من بابك.',
    m1: 'مسبح على السطح', m2: 'نادٍ رياضي', m3: 'منطقة الأطفال', m4: 'مواقف مغطاة', m5: 'خدمة الاستقبال', m6: 'حديقة السطح',
    lEye: 'الخوير، مسقط', lTitle: 'قريب مما تحتاجه', lLead: 'اختر مكانًا لترى الطريق إليه. الأوقات تقريبية وللتوضيح فقط.', fict: 'عنوان خيالي لهذا العرض التجريبي.',
    gEye: 'سير البناء', gTitle: 'في الموقع وفي الموعد', gLead: 'اكتمل الهيكل ويجري تركيب الزجاج.', gNote: 'التواريخ والنسب توضيحية.', gDone: 'مكتمل إجمالًا',
    vEye: 'تعال وشاهد', vTitle: 'احجز معاينة', vLead: 'زر الشقة النموذجية في الطابق السادس، أو دعنا نأخذك في جولة عبر مكالمة فيديو.', vBro: 'نزّل الكتيّب',
    vHow: 'كيف تودّ المعاينة؟', vPerson: 'حضوريًا', vVideo: 'مكالمة فيديو', vDay: 'اختر يومًا', vTime: 'اختر وقتًا', vName: 'اسمك', vContact: 'الهاتف أو البريد الإلكتروني', vHome: 'أنا مهتم بـ',
    vSend: 'اطلب هذه المعاينة', demoNote: 'عرض تجريبي: لا يُرسَل أي شيء.', vOkT: 'تم تسجيل موعد معاينتك مبدئيًا', vOkX: 'في الموقع الحقيقي يصل هذا الطلب إلى فريق المبيعات وتصلك رسالة تأكيد مع الاتجاهات إلى الشقة النموذجية.', vAgain: 'عدّل التفاصيل',
  };
  let lang = 'en';
  const tr = (key, en) => (lang === 'ar' && AR[key] ? AR[key] : en);
  const langHooks = [];
  function applyLang() {
    html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i]').forEach((e) => { if (e._en == null) e._en = e.textContent; e.textContent = tr(e.dataset.i, e._en); });
    const lt = $('#lang-t'); lt.textContent = lang === 'ar' ? 'English' : 'العربية'; lt.lang = lang === 'ar' ? 'en' : 'ar';
    $('#lang').setAttribute('aria-label', lang === 'ar' ? 'Switch language to English' : 'Switch language to Arabic');
    langHooks.forEach((f) => f());
  }
  $('#lang').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; applyLang(); });

  /* ---------- header ---------- */
  const hd = $('#hd'), burger = $('#burger'), film = $('#film');
  const bar = $('.tdb'); if (bar) html.style.setProperty('--bar', bar.offsetHeight + 'px');
  const setMenu = (open) => { hd.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close the menu' : 'Open the menu'); };
  burger.addEventListener('click', () => setMenu(!hd.classList.contains('is-open')));
  $('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  let cut = -1;
  const onScroll = () => {
    hd.classList.toggle('is-solid', film.getBoundingClientRect().bottom < 70);
    // while the demo strip is still on screen the stage hangs below the fold: lift the controls by that much
    const c = Math.max(0, Math.round(stage.getBoundingClientRect().bottom - innerHeight));
    if (c !== cut) { cut = c; stage.style.setProperty('--cut', c + 'px'); }
  };
  addEventListener('resize', onScroll);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if ('IntersectionObserver' in window) {
    const links = $$('.nav a[href^="#"]');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-here', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach((s) => io.observe(s));
  }

  /* ---------- the tour: captions, stops, controls ---------- */
  const CH = MH.chapters, hero = MH.unit(MH.HERO);
  const CAPS = {
    facade: ['The building', 'Lit means available. Dark means sold.', 'Point at a window, or tap it, to see that apartment.', 'المضيئة متاحة والمعتمة مباعة.', 'أشر إلى نافذة أو المسها لترى تفاصيل شقتها.'],
    home: ['Apartment 602 · 6th floor', 'Two bedrooms, ' + hero.size + ' m²', MH.fmt(hero.price) + '. Keep going: we walk in through the balcony door.', 'غرفتا نوم، ' + hero.size + ' م²', 'واصل التمرير: سندخل من باب الشرفة.'],
    living: ['Living room · 32 m²', 'Three windows of evening light', 'Oak floor, full-height glass and a wall for the screen and the books.', 'ثلاث نوافذ من ضوء المساء', 'أرضية من خشب البلوط وزجاج بكامل الارتفاع.'],
    kitchen: ['Open kitchen · 14 m²', 'An island that seats three', 'Two ovens, an induction hob and cupboards that run to the ceiling.', 'جزيرة تتسع لثلاثة', 'فرنان وموقد حثّي وخزائن حتى السقف.'],
    bedroom: ['Main bedroom · 16 m²', 'Wake up to the sea side', 'A fitted wardrobe, full curtains and a lamp on each side of the bed.', 'استيقظ على جهة البحر', 'خزانة مدمجة وستائر كاملة ومصباح عند كل جانب.'],
    bath: ['Bathroom · 7 m²', 'A walk-in rain shower', 'Large tiles, an oak vanity and a mirror that lights itself.', 'دُش مطري بلا عتبة', 'بلاط كبير ومغسلة من البلوط ومرآة مضيئة.'],
    balcony: ['Balcony · 17 m²', 'Two chairs and the whole skyline', 'This could be your evening. Come and stand here yourself.', 'كرسيان وأفق المدينة كله', 'قد يكون هذا مساءك. تعال وقف هنا بنفسك.'],
  };
  let ch = 0, pinned = false;
  const rail = $('#rail'), capK = $('#cap-k'), capT = $('#cap-t'), capX = $('#cap-x'), capCta = $('#cap-cta');
  CH.forEach((c, i) => {
    const li = el('li'), b = el('button', '', `<span></span><i></i>`); b.type = 'button';
    b.addEventListener('click', () => go(i)); li.append(b); rail.append(li);
  });
  function paintTour() {
    const c = CH[ch], cp = CAPS[c.id];
    stage.dataset.ch = c.id;
    if (cp) {
      capK.textContent = lang === 'ar' ? c.ar + (c.size ? ' · ' + c.size + ' م²' : '') : cp[0];
      capT.textContent = lang === 'ar' ? cp[3] : cp[1]; capX.textContent = lang === 'ar' ? cp[4] : cp[2];
    }
    capCta.hidden = c.id !== 'balcony';
    $$('button', rail).forEach((b, i) => {
      b.firstChild.textContent = lang === 'ar' ? CH[i].ar : CH[i].name;
      b.setAttribute('aria-label', `${i + 1}. ${CH[i].name}`);
      if (i === ch) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    $('#st-l').textContent = `${ch + 1} / ${CH.length}`;
    $('#st-prev').disabled = ch === 0; $('#st-next').disabled = ch === CH.length - 1;
  }
  function setChapter(i) {
    if (i === ch && stage.dataset.done) return;
    ch = i; stage.dataset.done = '1';
    closeHot(); closePops();
    if (ch > 2) unpin();
    if (MH.gl === false) { html.classList.toggle('film-inside', ch >= 3); fbShow(); }
    paintTour();
  }
  function go(i) {
    i = clamp(i, 0, CH.length - 1);
    if (MH.gl && MH.film) MH.film.go(i); else setChapter(i);
  }
  document.addEventListener('mh:chapter', (e) => setChapter(e.detail.index));
  $('#st-prev').addEventListener('click', () => go(ch - 1));
  $('#st-next').addEventListener('click', () => go(ch + 1));
  $('#start-tour').addEventListener('click', () => go(3));
  langHooks.push(paintTour);

  /* window details: hover to peek, click or tap to keep */
  const tip = $('#tip');
  const STN = { available: 'Available', reserved: 'Reserved', sold: 'Sold' };
  function place(card, x, y) {
    const W = stage.clientWidth, H = stage.clientHeight, w = card.offsetWidth, h = card.offsetHeight;
    let L = x + 18, T = y + 18;
    if (L + w > W - 10) L = x - w - 18;
    if (T + h > H - 10) T = y - h - 18;
    card.style.transform = `translate3d(${clamp(L, 10, Math.max(10, W - w - 10))}px,${clamp(T, 74, Math.max(74, H - h - 10))}px,0)`;
  }
  function fillTip(u) {
    const T = MH.TYPES[u.type], s = $('#tip-s');
    s.textContent = STN[u.status]; s.classList.toggle('is-sold', u.status === 'sold');
    $('#tip-t').textContent = `Apartment ${u.id} · ${T.name}`;
    $('#tip-m').textContent = `${u.top > u.floor ? 'Floors 11 and 12' : ord(u.floor) + ' floor'} · ${u.size} m² · ${u.status === 'sold' ? 'no longer for sale' : MH.fmt(u.price)}`;
    tip.dataset.floor = u.floor;
  }
  function unpin() {
    if (!pinned && tip.hidden) return;
    pinned = false; html.classList.remove('unit-pinned'); tip.classList.remove('is-pinned'); tip.hidden = true; MH.emit('unpin');
    $$('.w.is-hi', fb).forEach((w) => w.classList.remove('is-hi'));
  }
  document.addEventListener('mh:hover', (e) => {
    if (pinned) return;
    const d = e.detail; if (!d.unit) { tip.hidden = true; return; }
    fillTip(d.unit); tip.hidden = false; place(tip, d.x, d.y);
  });
  document.addEventListener('mh:hovermove', (e) => { if (!pinned && !tip.hidden) place(tip, e.detail.x, e.detail.y); });
  document.addEventListener('mh:pick', (e) => {
    const d = e.detail; if (!d.unit) { unpin(); return; }
    pinned = true; html.classList.add('unit-pinned'); fillTip(d.unit); tip.hidden = false; tip.classList.add('is-pinned'); place(tip, d.x, d.y);
  });
  $('#tip-x').addEventListener('click', unpin);
  $('#tip-a').addEventListener('click', () => { selectFloor(+tip.dataset.floor); unpin(); });

  /* hotspots */
  const HOT = {
    smart: ['Smart home panel', 'Lights, cooling, curtains and the door camera, from this screen or from your phone.'],
    appliances: ['Fitted appliances', 'An induction hob, two ovens, an extractor, a dishwasher and a fridge-freezer are built in and included.'],
    storage: ['Storage to the ceiling', 'Soft-close cupboards run the full height of the wall, with a pull-out larder beside the ovens.'],
    wardrobe: ['Bedside and wardrobe', 'Each bedside lamp has its own switch, and a fitted three-door wardrobe faces the bed.'],
    shower: ['Walk-in rain shower', 'A level floor, a rain head, a hand shower and a shelf set into the wall.'],
  };
  const hotcard = $('#hotcard'); let hotFrom = null;
  function closeHot(refocus) { if (hotcard.hidden) return; hotcard.hidden = true; if (refocus && hotFrom) hotFrom.focus(); hotFrom = null; }
  $$('.hot').forEach((b) => b.addEventListener('click', () => {
    const h = HOT[b.dataset.hot], r = b.getBoundingClientRect(), s = stage.getBoundingClientRect();
    $('#hot-t').textContent = h[0]; $('#hot-m').textContent = h[1]; hotcard.hidden = false; hotFrom = b;
    place(hotcard, r.left - s.left + 22, r.top - s.top + 22); $('#hot-x').focus({ preventScroll: true });
  }));
  $('#hot-x').addEventListener('click', () => closeHot(true));

  /* the dock */
  const pops = [['#dk-lights', '#pop-lights'], ['#dk-fin', '#pop-fin']].map(([b, p]) => [$(b), $(p)]);
  function closePops(except) { pops.forEach(([b, p]) => { if (p !== except) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); } }); }
  pops.forEach(([b, p]) => b.addEventListener('click', () => { const open = p.hidden; closePops(); p.hidden = !open; b.setAttribute('aria-expanded', open); if (open) { const f = $('button', p); if (f) f.focus({ preventScroll: true }); } }));
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.dk')) closePops(); if (!e.target.closest('#hotcard, .hot')) closeHot(); });
  $$('.sw').forEach((b) => b.addEventListener('click', () => MH.set({ lights: { [b.dataset.light]: !MH.state.lights[b.dataset.light] } })));
  $$('.fin').forEach((b) => b.addEventListener('click', () => MH.set({ finish: b.dataset.fin })));
  $('#dk-day').addEventListener('click', () => MH.set({ day: !MH.state.day }));
  $('#dk-curt').addEventListener('click', () => MH.set({ curtains: !MH.state.curtains }));
  $('#dk-explore').addEventListener('click', () => MH.set({ explore: !MH.state.explore }));
  function syncDock() {
    const s = MH.state;
    $$('.sw').forEach((b) => b.setAttribute('aria-checked', !!s.lights[b.dataset.light]));
    $$('.fin').forEach((b) => b.setAttribute('aria-pressed', b.dataset.fin === s.finish));
    $('#dk-day').setAttribute('aria-checked', !!s.day); $('#dk-curt').setAttribute('aria-checked', !!s.curtains); $('#dk-explore').setAttribute('aria-pressed', !!s.explore);
    if (MH.gl === false) {
      html.classList.toggle('is-exploring', !!s.explore);
      fb.className = 'fb fin-' + s.finish + (s.day ? ' is-day' : '') + (s.curtains ? '' : ' curt-closed') + (s.explore ? ' is-pan' : '') + Object.keys(s.lights).map((k) => (s.lights[k] ? '' : ' off-' + k)).join('');
      if (!s.explore) { panX = 0; fbShow(); }
    }
  }
  document.addEventListener('mh:state', syncDock);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!hotcard.hidden) return closeHot(true);
      if (pops.some(([, p]) => !p.hidden)) { const open = pops.find(([, p]) => !p.hidden); closePops(); return open[0].focus(); }
      if (pinned) return unpin();
      if (MH.state.explore) return MH.set({ explore: false });
      if (hd.classList.contains('is-open')) { setMenu(false); burger.focus(); }
      return;
    }
    if (!MH.state.explore || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    const k = { ArrowLeft: [0.22, 0], ArrowRight: [-0.22, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[e.key];
    if (!k) return;
    e.preventDefault();
    if (MH.gl && MH.film) MH.film.look(k[0], k[1]); else { panX = clamp(panX - k[0] * 400, -170, 170); fbShow(); }
  });

  /* ---------- the illustrated tour (used when 3D cannot run) ---------- */
  let fbBuilt = false, panX = 0;
  const HOTXY = { smart: [0, 631, 252], appliances: [1, 505, 322], storage: [1, 560, 146], wardrobe: [2, 608, 360], shower: [3, 368, 150] };
  function rnd(seed) { let a = seed; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function cityStrip(x0, x1, base, seed, hmin, hmax) {
    const r = rnd(seed); let s = '', x = x0;
    while (x < x1) {
      const w = 34 + r() * 60, h = hmin + r() * (hmax - hmin);
      s += `<rect x="${x.toFixed(0)}" y="${(base - h).toFixed(0)}" width="${w.toFixed(0)}" height="${(h + 4).toFixed(0)}" fill="#101d3a"/>`;
      for (let yy = base - h + 8; yy < base - 8; yy += 13) for (let xx = x + 6; xx < x + w - 8; xx += 11) if (r() > 0.6) s += `<rect class="nt" x="${xx.toFixed(0)}" y="${yy.toFixed(0)}" width="4" height="5" fill="#ffd08a"/>`;
      x += w + 3 + r() * 14;
    }
    return s;
  }
  const palm = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0c2-40-2-80 3-118" fill="none" stroke="#070d1c" stroke-width="7" stroke-linecap="round"/><path d="M3-118c-20-22-48-22-62-6 22-8 42-4 62 6zm0 0c20-22 48-22 62-6-22-8-42-4-62 6zm0 0c-8-30-32-42-52-36 22 6 38 18 52 36zm0 0c8-30 32-42 52-36-22 6-38 18-52 36zm0 0c-2-24 2-44 14-54-2 20-6 38-14 54z" fill="#0b2a2a"/></g>`;
  function extSVG() {
    const bx = 560, bw = 80, top = (f) => 696 - f * 50;
    let s = `<svg class="sc sc-ex" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Manara Heights at dusk: a twelve-storey building with lit and dark windows"><defs><linearGradient id="sk1" x1="0" y1="0" x2="0" y2="1"><stop class="s1" offset="0"/><stop class="s2" offset="1"/></linearGradient><radialGradient id="gw1"><stop offset="0" stop-color="#ffcf96" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf96" stop-opacity="0"/></radialGradient></defs>`;
    s += `<rect x="-900" y="-900" width="3400" height="1680" fill="url(#sk1)"/>`;
    const r = rnd(7); for (let i = 0; i < 90; i++) s += `<circle class="nt" cx="${(-600 + r() * 2800).toFixed(0)}" cy="${(-800 + r() * 1250).toFixed(0)}" r="${(0.8 + r() * 1.3).toFixed(1)}" fill="#fff" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`;
    s += `<path d="M-900 600 L-640 500 L-470 560 L-300 470 L-160 540 L0 560 L120 470 L210 520 L330 420 L420 500 L540 380 L640 470 L760 430 L900 520 L1040 440 L1180 500 L1300 410 L1440 490 L1600 430 L1800 520 L2000 450 L2500 560 V780 H-900z" fill="#0d1730"/>`;
    s += cityStrip(-900, 520, 772, 3, 40, 130) + cityStrip(1080, 2500, 772, 5, 40, 130);
    s += `<rect x="-900" y="770" width="3400" height="900" fill="#0a1226"/><rect x="-900" y="812" width="3400" height="40" fill="#141d33"/><path d="M-900 832H2500" stroke="#e7d9a8" stroke-opacity=".5" stroke-width="2" stroke-dasharray="26 22"/>`;
    s += `<ellipse cx="800" cy="770" rx="420" ry="46" fill="url(#gw1)"/>`;
    s += `<rect x="${bx}" y="196" width="480" height="574" fill="#0f1a30"/><rect x="${bx}" y="96" width="320" height="100" fill="#0f1a30"/>`;
    s += `<rect x="700" y="56" width="42" height="40" fill="#ffc47a"/><path d="M708 56v40M716 56v40M724 56v40M732 56v40" stroke="#8a5a22" stroke-width="3"/><circle cx="721" cy="70" r="70" fill="url(#gw1)"/>`;
    MH.units.forEach((u) => {
      const ph = u.top > u.floor;
      for (let b = u.bay; b < u.bay + u.bays; b++) s += `<rect class="w w-${u.status}" data-u="${u.id}" x="${bx + b * bw + 8}" y="${(ph ? 96 : top(u.floor)) + 11}" width="${bw - 16}" height="${ph ? 78 : 30}" rx="2"/>`;
    });
    for (let f = 1; f <= 11; f++) s += `<rect x="538" y="${top(f - 1) - 5}" width="524" height="9" rx="4.500" fill="#dfe6f2"/>`;
    s += `<rect x="538" y="91" width="364" height="9" rx="4.500" fill="#dfe6f2"/>`;
    s += `<rect x="610" y="704" width="380" height="66" fill="#ffcf96"/><path d="M650 704v66M720 704v66M880 704v66M950 704v66" stroke="#0f1a30" stroke-width="6"/><rect x="760" y="716" width="80" height="54" fill="#fff0d6"/><rect x="670" y="692" width="260" height="9" rx="3" fill="#dfe6f2"/>`;
    s += palm(470, 772, 1.1) + palm(520, 772, 0.8) + palm(1100, 772, 1.0) + palm(1160, 772, 0.75);
    s += `<rect x="300" y="732" width="184" height="40" rx="4" fill="#17120d"/><text x="392" y="757" fill="#ffd9a0" font-family="Outfit, sans-serif" font-size="15" font-weight="600" text-anchor="middle" letter-spacing="3">MANARA HEIGHTS</text>`;
    return s + '</svg>';
  }
  function intSVG() {
    const win = (x) => `<rect x="${x}" y="60" width="270" height="440" fill="url(#sk2)"/>${cityStrip(x, x + 270, 500, x + 11, 30, 110)}<path d="M${x} 60h270v440H${x}zM${x + 135} 60v440" fill="none" stroke="#17181b" stroke-width="8"/><rect class="cur" x="${x - 6}" y="50" width="141" height="456" fill="#ece6da"/><rect class="cur cur-r" x="${x + 135}" y="50" width="141" height="456" fill="#ece6da"/>`;
    const shell = (floorCls, tiles) => `<rect class="v-wall" width="1000" height="500"${tiles ? ' style="fill:#efe9df"' : ''}/><rect width="1000" height="34" fill="#f6f3ed"/><rect ${floorCls} y="500" width="1000" height="120"/><path d="M0 500h1000" stroke="#000" stroke-opacity=".16" stroke-width="3"/><path d="M0 540h1000M0 584h1000" stroke="#000" stroke-opacity=".07" stroke-width="2"/>`;
    const dark = `<rect class="dk0" width="1000" height="620" fill="#070d1c"/>`;
    let s = `<svg class="sc sc-in" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Inside apartment 602, drawn room by room"><defs><linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop class="s1" offset="0"/><stop class="s2" offset="1"/></linearGradient><radialGradient id="gw2"><stop offset="0" stop-color="#ffdfae" stop-opacity=".85"/><stop offset="1" stop-color="#ffdfae" stop-opacity="0"/></radialGradient><linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></linearGradient><linearGradient id="gu" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></linearGradient></defs>`;
    // living room
    s += `<g class="rm rm-living">${shell('class="v-floor"')}${win(30)}
      <rect x="410" y="112" width="180" height="124" rx="3" fill="#12284a" stroke="#17181b" stroke-width="6"/><circle cx="548" cy="152" r="14" fill="#f3d9a6"/><path d="M413 206q50-34 90-8t84-16v51H413z" fill="#b8674a"/><path d="M413 220q60-20 100-4t74-10v27H413z" fill="#d9a35f"/>
      <rect x="622" y="236" width="20" height="32" rx="4" fill="#17181b"/><rect x="626" y="241" width="12" height="9" fill="#7fe3d6"/>
      <rect class="v-wood" x="850" y="150" width="132" height="350"/><rect x="860" y="160" width="112" height="330" fill="#1c3a38"/><path d="M860 240h112M860 322h112M860 404h112" stroke="#b58a5c" stroke-width="6"/><path d="M872 236v-44M884 236v-52M896 236v-40M930 318v-46M942 318v-38M880 400v-42M892 400v-50M950 400v-36" stroke="#ede4d3" stroke-width="8"/>
      <ellipse cx="500" cy="566" rx="330" ry="40" fill="#ece4d6"/>
      <rect class="v-fab" x="330" y="328" width="340" height="100" rx="22"/><rect class="v-fab" x="310" y="388" width="380" height="94" rx="24"/><rect x="310" y="388" width="380" height="94" rx="24" fill="#fff" opacity=".2"/>
      <rect class="v-acc" x="350" y="350" width="72" height="62" rx="14"/><rect x="428" y="356" width="62" height="56" rx="14" fill="#f6f2ea"/><rect class="v-acc" x="580" y="356" width="64" height="56" rx="14"/><path d="M336 482v18M664 482v18" stroke="#17181b" stroke-width="6"/>
      <ellipse cx="500" cy="540" rx="96" ry="15" fill="#f8f6f2"/><path d="M440 548v32M560 548v32" stroke="#17181b" stroke-width="5"/>
      <circle class="gl" cx="760" cy="236" r="170" fill="url(#gw2)"/><path d="M760 500V250" stroke="#b08a4e" stroke-width="5"/><ellipse cx="760" cy="500" rx="30" ry="6" fill="#17181b"/><path d="M724 252l12-68h48l12 68z" fill="#fff3dc"/>
      <ellipse class="gl" cx="500" cy="34" rx="440" ry="70" fill="url(#gw2)" opacity=".7"/>${dark}</g>`;
    // kitchen
    s += `<g class="rm rm-kitchen" transform="translate(1000 0)">${shell('class="v-floor"')}
      <rect x="300" y="210" width="550" height="120" fill="#efe7da"/><rect class="gl" x="300" y="210" width="550" height="110" fill="url(#gv)"/>
      <rect class="v-front" x="150" y="80" width="150" height="420"/><rect x="170" y="196" width="110" height="72" rx="4" fill="#0b0d12"/><rect x="170" y="278" width="110" height="72" rx="4" fill="#0b0d12"/><path d="M182 208h86M182 290h86" stroke="#b08a4e" stroke-width="3"/>
      <rect class="v-front" x="300" y="80" width="550" height="130"/><path d="M410 80v130M520 80v130M630 80v130M740 80v130M410 340v160M520 340v160M630 340v160M740 340v160M300 80v420" stroke="#000" stroke-opacity=".16" stroke-width="2"/>
      <rect class="v-front" x="300" y="340" width="550" height="160"/><rect class="v-counter" x="296" y="328" width="558" height="13"/><rect x="455" y="322" width="100" height="7" rx="2" fill="#111"/><path d="M700 328v-34q0-12 12-12h8" fill="none" stroke="#b08a4e" stroke-width="5" stroke-linecap="round"/>
      <rect x="150" y="494" width="700" height="8" fill="#17181b"/>
      <rect class="v-front" x="282" y="420" width="436" height="82"/><rect x="282" y="420" width="436" height="82" fill="#000" opacity=".07"/><rect class="v-counter" x="268" y="404" width="464" height="17" rx="3"/>
      <ellipse cx="420" cy="402" rx="34" ry="8" fill="#b58a5c"/><circle cx="410" cy="394" r="8" fill="#e08a3c"/><circle cx="426" cy="395" r="8" fill="#d9a35f"/>
      ${[380, 500, 620].map((x) => `<path d="M${x - 26} 462l-9 40M${x + 26} 462l9 40" stroke="#17181b" stroke-width="5" stroke-linecap="round"/><rect class="v-acc" x="${x - 36}" y="446" width="72" height="17" rx="8.500"/>`).join('')}
      ${[400, 500, 600].map((x) => `<circle class="gl" cx="${x}" cy="262" r="96" fill="url(#gw2)"/><path d="M${x} 34V200" stroke="#17181b" stroke-width="2.500"/><path d="M${x - 32} 240a32 40 0 0 1 64 0z" fill="#b08a4e"/><circle class="gl" cx="${x}" cy="243" r="9" fill="#fff6e0"/>`).join('')}
      ${dark}</g>`;
    // bedroom
    s += `<g class="rm rm-bedroom" transform="translate(2000 0)">${shell('class="v-floor"')}${win(700)}
      <rect class="v-front" x="30" y="70" width="200" height="430"/><path d="M97 70v430M163 70v430" stroke="#000" stroke-opacity=".18" stroke-width="2"/><path d="M88 250v60M106 250v60M172 250v60" stroke="#b08a4e" stroke-width="4" stroke-linecap="round"/>
      <rect class="gl" x="296" y="130" width="408" height="124" fill="url(#gu)"/><rect class="v-head" x="296" y="250" width="408" height="150" rx="12"/><path d="M432 250v150M568 250v150" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
      <ellipse cx="500" cy="572" rx="350" ry="38" fill="#ece4d6"/>
      <rect class="v-wood" x="272" y="444" width="456" height="44" rx="6"/><rect x="286" y="372" width="428" height="80" rx="20" fill="#f6f2ea"/><rect x="324" y="336" width="140" height="56" rx="20" fill="#fff"/><rect x="536" y="336" width="140" height="56" rx="20" fill="#fff"/><rect class="v-acc" x="456" y="344" width="88" height="54" rx="14"/><rect class="v-acc" x="286" y="408" width="428" height="30"/>
      ${[246, 754].map((x) => `<circle class="gl" cx="${x}" cy="356" r="92" fill="url(#gw2)"/><rect class="v-wood" x="${x - 30}" y="420" width="60" height="62" rx="4"/><path d="M${x} 420v-34" stroke="#b08a4e" stroke-width="5"/><path d="M${x - 22} 388l8-42h28l8 42z" fill="#fff3dc"/>`).join('')}
      ${dark}</g>`;
    // bathroom
    s += `<g class="rm rm-bath" transform="translate(3000 0)">${shell('fill="#e6dfd2"', 1)}<path d="M125 34v466M250 34v466M375 34v466M500 34v466M625 34v466M750 34v466M875 34v466M0 266h1000M333 500v120M666 500v120" stroke="#000" stroke-opacity=".08" stroke-width="2"/>
      <rect x="150" y="226" width="76" height="56" fill="#d6cdbd"/><rect x="162" y="246" width="12" height="36" rx="3" fill="#fff"/><rect x="180" y="254" width="12" height="28" rx="3" fill="#b8674a"/>
      <path d="M246 34v44M196 80h100" stroke="#b08a4e" stroke-width="7" stroke-linecap="round"/><rect x="92" y="70" width="270" height="430" fill="#bfe6e0" opacity=".26"/><path d="M362 70v430M92 70h270" stroke="#b08a4e" stroke-width="5"/>
      <circle class="gl" cx="560" cy="204" r="150" fill="url(#gw2)"/><circle cx="560" cy="204" r="86" fill="#cfdde3" stroke="#b08a4e" stroke-width="7"/><path d="M506 176q30-52 82-48" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="6" stroke-linecap="round"/>
      <rect class="v-wood" x="412" y="366" width="296" height="92" rx="4"/><path d="M560 380v64" stroke="#000" stroke-opacity=".5" stroke-width="3"/><rect class="v-counter" x="400" y="352" width="320" height="15" rx="3"/><path d="M500 330h120a60 23 0 0 1-120 0z" fill="#fff"/><path d="M640 352v-40q0-12-12-12h-10" fill="none" stroke="#b08a4e" stroke-width="6" stroke-linecap="round"/>
      <path d="M800 236h124" stroke="#b08a4e" stroke-width="6" stroke-linecap="round"/><rect class="v-acc" x="812" y="236" width="50" height="120" rx="5"/><rect x="868" y="236" width="46" height="96" rx="5" fill="#f6f2ea"/>
      ${dark}</g>`;
    // balcony
    const r = rnd(21); let st = ''; for (let i = 0; i < 50; i++) st += `<circle class="nt" cx="${(r() * 1000).toFixed(0)}" cy="${(r() * 280).toFixed(0)}" r="${(0.8 + r() * 1.2).toFixed(1)}" fill="#fff" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`;
    s += `<g class="rm rm-balcony" transform="translate(4000 0)"><rect width="1000" height="520" fill="url(#sk2)"/>${st}
      <g class="nt"><circle cx="596" cy="110" r="27" fill="#fff6e0"/><circle cx="608" cy="103" r="25" style="fill:var(--sky1)"/></g><circle class="dy" cx="596" cy="110" r="30" fill="#fff3c9"/>
      <rect y="336" width="1000" height="26" fill="#0b2038"/>${cityStrip(0, 1000, 420, 9, 36, 96)}${cityStrip(0, 1000, 470, 12, 30, 70)}
      <rect y="462" width="1000" height="60" fill="#0c1730"/><rect y="404" width="1000" height="112" fill="#a9e2da" opacity=".15"/><rect y="396" width="1000" height="9" fill="#3a2f26"/><path d="M250 404v112M500 404v112M750 404v112" stroke="#3a2f26" stroke-width="3"/>
      <rect y="514" width="1000" height="106" fill="#9a8468"/><path d="M0 548h1000M0 584h1000" stroke="#2a1a0c" stroke-opacity=".4" stroke-width="2"/>
      <circle class="gl" cx="120" cy="330" r="190" fill="url(#gw2)" opacity=".7"/>
      ${[[392, 1], [608, -1]].map(([x, d]) => `<g transform="translate(${x} 0) scale(${d} 1)"><path d="M-42 574v-70M38 574v-52M-42 520h84" fill="none" stroke="#8a6a47" stroke-width="7" stroke-linecap="round"/><rect x="-38" y="430" width="22" height="92" rx="9" fill="#ece6da"/><rect x="-36" y="500" width="76" height="24" rx="10" fill="#ece6da"/></g>`).join('')}
      <ellipse cx="500" cy="528" rx="36" ry="7" fill="#8a6a47"/><path d="M500 532v44" stroke="#4a4d52" stroke-width="5"/><rect x="490" y="512" width="12" height="13" rx="2" fill="#fff"/>
      <rect x="840" y="500" width="130" height="76" rx="5" fill="#4a4d52"/><circle cx="870" cy="484" r="34" fill="#3c5f3f"/><circle cx="916" cy="476" r="38" fill="#35553a"/><circle cx="950" cy="490" r="28" fill="#3c5f3f"/>
      ${dark}</g>`;
    return s + '</svg>';
  }
  function fbShow() {
    if (!fbBuilt) return;
    const ex = $('.sc-ex', fb), inn = $('.sc-in', fb), W = stage.clientWidth, H = stage.clientHeight, land = W / H > 1.15;
    const inside = ch >= 3;
    ex.classList.toggle('is-on', !inside); inn.classList.toggle('is-on', inside);
    let vb;
    if (!inside) vb = ch === 0 ? (land ? [-290, 0, 1600, 900] : [370, -590, 860, 1760]) : ch === 1 ? (land ? [290, 150, 1020, 574] : [500, 60, 600, 700]) : (land ? [470, 262, 580, 326] : [600, 250, 320, 340]);
    else vb = [(ch - 3) * 1000 + panX, 0, 1000, 620];
    (inside ? inn : ex).setAttribute('viewBox', vb.join(' '));
    $$('.w', ex).forEach((w) => w.classList.toggle('is-hi', ch === 2 && w.dataset.u === MH.HERO));
    const sc = Math.max(W / vb[2], H / vb[3]);
    $$('.hot').forEach((b) => {
      const h = HOTXY[b.dataset.hot], on = inside && h[0] === ch - 3 && !MH.state.explore;
      if (on) b.style.transform = `translate3d(${((h[1] - 500) * sc + W / 2).toFixed(1)}px,${((h[2] - 310) * sc + H / 2).toFixed(1)}px,0)`;
      b.classList.toggle('is-on', on); b.tabIndex = on ? 0 : -1; b.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
  }
  function buildFallback() {
    if (fbBuilt) return;
    fb.innerHTML = extSVG() + intSVG(); fbBuilt = true;
    const ex = $('.sc-ex', fb), at = (e) => { const s = stage.getBoundingClientRect(); return { x: e.clientX - s.left, y: e.clientY - s.top }; };
    ex.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const w = e.target.closest('.w'); MH.emit(w ? 'hover' : 'hover', { unit: w ? MH.unit(w.dataset.u) : null, ...at(e) }); });
    ex.addEventListener('pointerleave', () => MH.emit('hover', { unit: null }));
    ex.addEventListener('click', (e) => { const w = e.target.closest('.w'); MH.emit('pick', { unit: w ? MH.unit(w.dataset.u) : null, ...at(e) }); $$('.w.is-hi', ex).forEach((q) => { if (q.dataset.u !== MH.HERO || ch !== 2) q.classList.remove('is-hi'); }); if (w) $$(`.w[data-u="${w.dataset.u}"]`, ex).forEach((q) => q.classList.add('is-hi')); });
    let drag = null; const inn = $('.sc-in', fb);
    inn.addEventListener('pointerdown', (e) => { if (MH.state.explore) { drag = { x: e.clientX, p: panX }; inn.setPointerCapture(e.pointerId); } });
    inn.addEventListener('pointermove', (e) => { if (drag) { panX = clamp(drag.p - (e.clientX - drag.x) * 0.7, -170, 170); fbShow(); } });
    ['pointerup', 'pointercancel'].forEach((n) => inn.addEventListener(n, () => { drag = null; }));
    addEventListener('resize', fbShow);
    html.classList.toggle('film-inside', ch >= 3);
    syncDock(); fbShow();
  }
  document.addEventListener('mh:gl', (e) => { if (e.detail === false) buildFallback(); });

  /* ---------- apartment types and plans ---------- */
  const PLANS = {
    studio: { w: 5.4, h: 8.4, d: 'A compact home on the lower floors: a sleeping corner, a full kitchen and a balcony of its own.', park: '1 bay', rooms: [['Living and sleeping', 0, 2.6, 5.4, 4.3, 'a', 23], ['Kitchen', 0, 0, 3, 2.6, 'b', 8], ['Bath', 3, 0, 2.4, 2.6, 'c', 5], ['Balcony', 0, 6.9, 5.4, 1.5, 'd', 6]] },
    b1: { w: 7.2, h: 10.7, d: 'One bedroom, a living room with an open kitchen, and a balcony across the full width.', park: '1 bay', rooms: [['Living', 0, 4.2, 3.9, 5, 'a', 24], ['Bedroom', 3.9, 4.2, 3.3, 5, 'e', 16], ['Kitchen', 0, 0, 3.9, 4.2, 'b', 13], ['Bath', 3.9, 1.6, 3.3, 2.6, 'c', 7], ['Entry', 3.9, 0, 3.3, 1.6, 'f', 5], ['Balcony', 0, 9.2, 7.2, 1.5, 'd', 11]] },
    b2: { w: 10.8, h: 12.2, d: 'The home in the tour. Two bedrooms, two bathrooms and a living room three windows wide.', park: '2 bays', rooms: [['Bedroom 2', 0, 0, 3.6, 3.3, 'e', 12], ['Bath', 0, 3.3, 3.6, 2.8, 'c', 7], ['Main bedroom', 0, 6.1, 3.6, 4.6, 'e', 16], ['Entry and bath 2', 3.6, 0, 7.2, 1.8, 'f', 9], ['Kitchen', 3.6, 1.8, 7.2, 3.3, 'b', 14], ['Living', 3.6, 5.1, 7.2, 5.6, 'a', 32], ['Balcony', 0, 10.7, 10.8, 1.5, 'd', 17]] },
    b3: { w: 14.4, h: 12.2, d: 'A corner home on the upper floors with three bedrooms, a study and views two ways.', park: '2 bays', rooms: [['Bedroom 3', 0, 0, 3.6, 3.3, 'e', 12], ['Bath', 0, 3.3, 3.6, 2.8, 'c', 7], ['Main bedroom', 0, 6.1, 3.6, 4.6, 'e', 17], ['Entry and bath 2', 3.6, 0, 7.2, 1.8, 'f', 10], ['Kitchen', 3.6, 1.8, 7.2, 3.3, 'b', 16], ['Living', 3.6, 5.1, 7.2, 5.6, 'a', 36], ['Study', 10.8, 0, 3.6, 3.3, 'f', 11], ['Bath 3', 10.8, 3.3, 3.6, 2.8, 'c', 7], ['Bedroom 2', 10.8, 6.1, 3.6, 4.6, 'e', 16], ['Balcony', 0, 10.7, 14.4, 1.5, 'd', 23]] },
    ph: { w: 14.4, h: 13.4, d: 'Two levels at the top of the building. The plan shows the lower level; upstairs are two more bedrooms, a family lounge and a private roof terrace.', park: '3 bays', rooms: [['Main suite', 0, 5, 3.9, 5.4, 'e', 26], ['Dressing and bath', 0, 0, 3.9, 5, 'c', 18], ['Kitchen and dining', 3.9, 0, 6.6, 4.4, 'b', 28], ['Living', 3.9, 4.4, 6.6, 6, 'a', 42], ['Stairs', 10.5, 0, 3.9, 3, 'f', 9], ['Bedroom 2', 10.5, 3, 3.9, 7.4, 'e', 22], ['Terrace', 0, 10.4, 14.4, 3, 'd', 44]] },
  };
  const FILL = { a: '#f6eedd', b: '#e4efe9', c: '#dde9f0', d: '#d3ebe5', e: '#f1e4d3', f: '#f5f2ec' };
  function planSVG(key) {
    const P = PLANS[key], k = 50, pad = 14, W = P.w * k + pad * 2, H = P.h * k + pad * 2 + 30;
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Floor plan of the ${MH.TYPES[key].name.toLowerCase()} apartment"><defs><pattern id="hx" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v8" stroke="#1f6d69" stroke-opacity=".28" stroke-width="2"/></pattern></defs>`;
    P.rooms.forEach(([n, x, y, w, h, f]) => { s += `<rect x="${pad + x * k}" y="${pad + y * k}" width="${w * k}" height="${h * k}" fill="${FILL[f]}"/>`; if (f === 'd') s += `<rect x="${pad + x * k}" y="${pad + y * k}" width="${w * k}" height="${h * k}" fill="url(#hx)"/>`; });
    P.rooms.forEach(([n, x, y, w, h, f]) => { s += `<rect x="${pad + x * k}" y="${pad + y * k}" width="${w * k}" height="${h * k}" fill="none" stroke="#0f1a2e" stroke-width="${f === 'd' ? 2 : 4}"${f === 'd' ? ' stroke-dasharray="7 5"' : ''} stroke-linejoin="round"/>`; });
    const bal = P.rooms.find((r) => r[5] === 'd');
    s += `<path d="M${pad + 12} ${pad + bal[2] * k}H${pad + P.w * k - 12}" stroke="#1f6d69" stroke-width="7" stroke-dasharray="${(P.w * k - 24 - 3 * 14) / 4} 14"/>`;
    P.rooms.forEach(([n, x, y, w, h, f, a]) => {
      const cx = pad + (x + w / 2) * k, cy = pad + (y + h / 2) * k, small = w * k < 170 || h * k < 76, words = n.split(' ');
      const fs = Math.round(Math.max(W, H * 1.2) / 31), fa = Math.round(fs * 0.84), lh = fs * 1.15;
      const two = words.length > 1 && w * k - 14 < n.length * fs * 0.56;
      if (two) { const m = Math.ceil(words.length / 2); s += `<text x="${cx}" y="${cy - lh * 0.6}" text-anchor="middle" font-size="${fs}" font-weight="500">${words.slice(0, m).join(' ')}</text><text x="${cx}" y="${cy + lh * 0.4}" text-anchor="middle" font-size="${fs}" font-weight="500">${words.slice(m).join(' ')}</text><text x="${cx}" y="${cy + lh * 1.4}" text-anchor="middle" font-size="${fa}" fill-opacity=".75">${a} m²</text>`; }
      else s += `<text x="${cx}" y="${cy - 1}" text-anchor="middle" font-size="${fs}" font-weight="500">${n}</text><text x="${cx}" y="${cy + lh}" text-anchor="middle" font-size="${fa}" fill-opacity=".75">${a} m²</text>`;
    });
    s += `<text x="${W / 2}" y="${H - 7}" text-anchor="middle" font-size="${Math.round(Math.max(W, H * 1.2) / 40)}" fill-opacity=".75">Sea side · ${P.w.toFixed(1)} m across</text>`;
    return s + '</svg>';
  }
  const tabs = $('#tabs'), typeKeys = Object.keys(MH.TYPES); let typeCur = 'b2';
  typeKeys.forEach((k) => {
    const b = el('button', 'tab'); b.type = 'button'; b.id = 'tab-' + k; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'tp'); b.dataset.k = k;
    b.addEventListener('click', () => showType(k, false)); tabs.append(b);
  });
  tabs.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const dir = html.dir === 'rtl' && /Left|Right/.test(e.key) ? -d : d;
    showType(typeKeys[(typeKeys.indexOf(typeCur) + dir + typeKeys.length) % typeKeys.length], true);
  });
  function showType(k, focus) {
    typeCur = k; const T = MH.TYPES[k], P = PLANS[k];
    $$('.tab', tabs).forEach((b) => { const on = b.dataset.k === k, t = MH.TYPES[b.dataset.k]; b.textContent = lang === 'ar' ? t.ar : t.name[0].toUpperCase() + t.name.slice(1); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    $('#tp').setAttribute('aria-labelledby', 'tab-' + k);
    $('#plan').innerHTML = planSVG(k);
    $('#tp-n').textContent = lang === 'ar' ? T.ar : T.name[0].toUpperCase() + T.name.slice(1) + (k === 'ph' ? '' : ' apartment');
    $('#tp-d').textContent = P.d;
    const facts = [['Size', T.size + ' m²'], ['Balcony', T.balcony + ' m²'], ['Bedrooms', T.beds || 'Sleeping corner'], ['Bathrooms', T.baths], ['Floors', T.floors[0] + ' to ' + T.floors[1]], ['Parking', P.park]];
    $('#tp-f').innerHTML = facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    $('#tp-pr').textContent = MH.fmt(T.base);
    const n = MH.units.filter((u) => u.type === k && u.status === 'available').length;
    $('#tp-av').textContent = n ? `${n} available now` : 'All sold for now. Ask about the waiting list.';
    $('#tp-book').onclick = () => setInterest('t:' + k);
    $('#tp-floors').onclick = () => { const u = MH.units.find((q) => q.type === k && q.status === 'available') || MH.units.find((q) => q.type === k); selectFloor(u.floor); };
  }
  langHooks.push(() => showType(typeCur, false));

  /* ---------- floor picker ---------- */
  const bld = $('#bld'), floors = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]; let floorCur = 6;
  bld.append(el('div', 'bld-roof'));
  floors.forEach((f) => {
    const us = MH.units.filter((u) => u.floor === f), b = el('button', 'fl' + (f === 11 ? ' is-ph' : ''));
    b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.f = f;
    const cnt = (s) => us.filter((u) => u.status === s).length;
    b.setAttribute('aria-label', `${f === 11 ? 'Floors 11 and 12, penthouses' : 'Floor ' + f}: ${cnt('available')} available, ${cnt('reserved')} reserved, ${cnt('sold')} sold`);
    b.innerHTML = `<span class="fl-n">${f === 11 ? '11–12' : f}</span><span class="fl-c">${us.map((u) => `<i class="c c-${u.status}" style="grid-column:span ${u.bays}"></i>`).join('')}</span>`;
    b.addEventListener('click', () => selectFloor(f, true));
    bld.append(b);
  });
  bld.append(el('div', 'bld-lobby', 'LOBBY'), el('div', 'bld-ground'));
  bld.addEventListener('keydown', (e) => {
    const d = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key]; if (!d) return;
    e.preventDefault(); const i = clamp(floors.indexOf(floorCur) + d, 0, floors.length - 1); selectFloor(floors[i], true); $(`.fl[data-f="${floors[i]}"]`, bld).focus();
  });
  function selectFloor(f, stay) {
    floorCur = f;
    $$('.fl', bld).forEach((b) => { const on = +b.dataset.f === f; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
    const us = MH.units.filter((u) => u.floor === f), av = us.filter((u) => u.status === 'available').length;
    $('#fp-t').textContent = f === 11 ? 'Floors 11 and 12 · Penthouses' : `${ord(f)} floor`;
    $('#fp-s').textContent = `${us.length} ${us.length === 1 ? 'home' : 'homes'} on this floor, ${av} available.`;
    const list = $('#units'); list.innerHTML = '';
    us.forEach((u) => {
      const T = MH.TYPES[u.type], li = el('li', 'un' + (u.status === 'sold' ? ' is-sold' : ''));
      li.innerHTML = `<p class="un-t">Apartment ${u.id} · ${T.name}</p><span class="badge badge-${u.status}">${STN[u.status]}</span><p class="un-m">${u.size} m² · ${u.view}</p><p class="un-p">${u.status === 'sold' ? '' : MH.fmt(u.price)}</p>`;
      if (u.status === 'available') {
        const a = el('div', 'un-a'), b1 = el('a', 'btn btn-glow', 'Book a viewing'), b2 = el('a', 'btn btn-lineD', 'Use in the calculator');
        b1.href = '#visit'; b2.href = '#payment';
        b1.setAttribute('aria-label', `Book a viewing of apartment ${u.id}`); b2.setAttribute('aria-label', `Use apartment ${u.id} in the payment calculator`);
        b1.addEventListener('click', () => setInterest('u:' + u.id)); b2.addEventListener('click', () => setCalcHome('u:' + u.id));
        a.append(b1, b2); li.append(a);
      } else if (u.status === 'reserved') li.append(el('p', 'un-m', 'Held for a buyer. Ask to be told if it comes back.'));
      list.append(li);
    });
    if (!stay) { const s = $('#floors'); if (s.getBoundingClientRect().top > innerHeight * 0.6 || s.getBoundingClientRect().bottom < 200) s.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); }
  }

  /* ---------- payment calculator ---------- */
  const cHome = $('#c-home'), cDp = $('#c-dp'), cYr = $('#c-yr'), cHo = $('#c-ho');
  const homeLabel = (v) => { const [t, id] = v.split(':'); if (t === 'u') { const u = MH.unit(id); return `Apartment ${id} (${MH.TYPES[u.type].name})`; } const T = MH.TYPES[id]; return T ? T.name[0].toUpperCase() + T.name.slice(1) : 'Any apartment'; };
  const homePrice = (v) => { const [t, id] = v.split(':'); return t === 'u' ? MH.unit(id).price : MH.TYPES[id].base; };
  typeKeys.forEach((k) => cHome.append(new Option(`${homeLabel('t:' + k)}, from ${MH.fmt(MH.TYPES[k].base)}`, 't:' + k)));
  cHome.value = 't:b2';
  function ensureOpt(sel, v, text) { if (![...sel.options].some((o) => o.value === v)) sel.append(new Option(text, v)); sel.value = v; }
  function setCalcHome(v) { ensureOpt(cHome, v, `${homeLabel(v)}, ${MH.fmt(homePrice(v))}`); calc(); }
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function calc() {
    const price = homePrice(cHome.value), dp = +cDp.value, yrs = +cYr.value, n = yrs * 12;
    const down = price * dp / 100, keys = price * 0.1, rest = price - down - keys, month = rest / n;
    const [hy, hm] = cHo.value.split('-').map(Number), until = (hy - 2027) * 12 + hm - 1, before = Math.min(n, until), after = n - before;
    $('#c-dp-o').textContent = dp + '%'; cDp.setAttribute('aria-valuetext', dp + ' percent');
    $('#c-yr-o').textContent = yrs + (yrs === 1 ? ' year' : ' years'); cYr.setAttribute('aria-valuetext', yrs + (yrs === 1 ? ' year' : ' years'));
    $('#r-month').textContent = MH.fmt(month);
    $('#r-sub').textContent = `${n} monthly payments from January 2027: ${before} before handover${after ? ' and ' + after + ' after' : ''}.`;
    $('#r-down').textContent = MH.fmt(down); $('#r-inst').textContent = MH.fmt(rest);
    $('#r-keys').textContent = `${MH.fmt(keys)} · ${MONTHS[hm - 1].slice(0, 3)} ${hy}`; $('#r-total').textContent = MH.fmt(price);
    const bar = $('#r-bar').children; bar[0].style.width = dp + '%'; bar[1].style.width = (90 - dp) + '%'; bar[2].style.width = '10%';
  }
  [cHome, cDp, cYr, cHo].forEach((e) => e.addEventListener('input', calc));

  /* ---------- map ---------- */
  const PLACES = [
    ['beach', 'Beach promenade', 'A long walk by the water', '6 min drive', 452, 104, 'M400 300V210H452V104', 'start'],
    ['road', 'Highway junction', 'East to Muttrah, west to Seeb', '3 min drive', 286, 342, 'M400 300V338L286 342', 'end'],
    ['mosque', 'Neighbourhood mosque', 'Two streets away', '4 min walk', 506, 256, 'M400 300H506V256', 'start'],
    ['shops', 'Shops and supermarket', 'Groceries, pharmacy, cafes', '5 min drive', 214, 232, 'M400 300H300V232H214', 'end'],
    ['school', 'International school', 'Nursery to year 13', '7 min drive', 610, 420, 'M400 300V334L610 322V420', 'start'],
    ['opera', 'Opera district', 'Concerts, galleries, dinner', '9 min drive', 690, 170, 'M400 300V334L690 318V170', 'start'],
    ['air', 'Airport', 'Departures hall', '14 min drive', 44, 348, 'M400 300V338L44 350', 'start'],
  ];
  (() => {
    let s = `<svg viewBox="0 0 800 520" role="img" aria-label="A drawn map of Al Khuwair with Manara Heights in the middle, the sea to the north and the highway to the south"><rect width="800" height="520" fill="#13233f"/><path d="M0 0h800v96q-70 26-150 8t-160 10-170-6-170 12-150-10z" fill="#0b2a44"/><path d="M0 110q70-14 150 2t170-12 170 6 160-10 150-8" fill="none" stroke="#7fe3d6" stroke-opacity=".5" stroke-width="2"/>
      <path d="M40 46q20-10 40 0t40 0M300 40q20-10 40 0t40 0M560 50q20-10 40 0t40 0" fill="none" stroke="#7fe3d6" stroke-opacity=".3" stroke-width="2"/><text x="24" y="30" fill="#7fe3d6" font-size="13" letter-spacing="3">SEA OF OMAN</text>
      <g stroke="#22365e" stroke-width="7" stroke-linecap="round" fill="none"><path d="M120 150V480M214 140V500M300 150V500M400 140V500M506 150V500M610 140V500M690 150V480M60 232H760M80 170H740M100 300H730M90 420H740M110 470H700M452 104V210H400"/></g>
      <path d="M0 352L800 312" stroke="#33508a" stroke-width="16"/><path d="M0 352L800 312" stroke="#ffc47a" stroke-opacity=".55" stroke-width="2" stroke-dasharray="14 12"/>
      <g fill="#1a2d52"><rect x="130" y="180" width="74" height="42" rx="4"/><rect x="224" y="242" width="66" height="48" rx="4"/><rect x="310" y="180" width="80" height="42" rx="4"/><rect x="516" y="180" width="84" height="42" rx="4"/><rect x="620" y="242" width="60" height="48" rx="4"/><rect x="130" y="370" width="74" height="40" rx="4"/><rect x="410" y="372" width="86" height="38" rx="4"/><rect x="516" y="430" width="84" height="30" rx="4"/><rect x="310" y="430" width="80" height="30" rx="4"/></g>
      <rect x="318" y="372" width="64" height="38" rx="6" fill="#1f6d69" fill-opacity=".55"/><rect x="620" y="182" width="60" height="38" rx="6" fill="#1f6d69" fill-opacity=".55"/>`;
    PLACES.forEach((p) => { s += `<path class="route" data-r="${p[0]}" d="${p[6]}"/>`; });
    PLACES.forEach((p) => { s += `<g class="pin" data-r="${p[0]}"><circle cx="${p[4]}" cy="${p[5]}" r="7" stroke="#0c1730" stroke-width="3"/><text x="${p[4] + (p[7] === 'end' ? -13 : 13)}" y="${p[5] + 4}" text-anchor="${p[7]}">${p[1]}</text></g>`; });
    s += `<circle cx="400" cy="300" r="30" fill="#ffc47a" fill-opacity=".22"/><circle cx="400" cy="300" r="12" fill="#ffc47a" stroke="#0c1730" stroke-width="3"/><g class="me"><rect x="330" y="258" width="140" height="24" rx="12" fill="#ffc47a"/><text x="400" y="275" text-anchor="middle" font-size="13" font-weight="600" fill="#1a1206">Manara Heights</text></g></svg>`;
    $('#map').innerHTML = s;
    const ul = $('#places');
    PLACES.forEach((p) => {
      const li = el('li'), b = el('button', 'pl', `<b>${p[1]}</b><small>${p[2]}</small><em>${p[3]}</em>`); b.type = 'button'; b.dataset.r = p[0]; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => pickPlace(p[0])); li.append(b); ul.append(li);
    });
  })();
  function pickPlace(id) {
    $$('.pl').forEach((b) => b.setAttribute('aria-pressed', b.dataset.r === id));
    $$('#map .route, #map .pin').forEach((e) => e.classList.toggle('is-on', e.dataset.r === id));
  }

  /* ---------- construction timeline ---------- */
  [['done', 'Early 2025', 'Groundworks', 'Piling, two basement levels and the ground slab.', 'Complete'],
    ['done', 'Mid 2026', 'Structure', 'All twelve floors cast. The roof slab was poured in June.', 'Complete'],
    ['now', 'Now', 'Facade and glass', 'Balcony rails and full-height glazing, floor by floor.', 'In progress · floor 9 of 12'],
    ['next', 'Spring 2027', 'Interiors', 'Kitchens, bathrooms, joinery and the show apartment.', 'Next'],
    ['next', 'December 2027', 'Handover', 'Keys, snagging visits and move-in.', 'Planned']].forEach((m) => {
    $('#tl').append(el('li', 'is-' + m[0], `<span class="tl-w">${m[1]}</span><h3>${m[2]}</h3><p>${m[3]}</p><span class="tl-st">${m[4]}</span>`));
  });

  /* ---------- book a viewing ---------- */
  const bHome = $('#b-home'), form = $('#bk'), okBox = $('#bk-ok'), err = $('#bk-err');
  bHome.append(new Option('Any apartment', 't:any'));
  typeKeys.forEach((k) => bHome.append(new Option(homeLabel('t:' + k), 't:' + k)));
  function setInterest(v) { ensureOpt(bHome, v, homeLabel(v)); if (!okBox.hidden) { okBox.hidden = true; form.hidden = false; } }
  (() => {
    const days = $('#days'), d = new Date(); let n = 0;
    const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    while (n < 8) {
      d.setDate(d.getDate() + 1); if (d.getDay() === 5) continue;
      const long = `${wd[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
      days.append(el('label', '', `<input type="radio" name="day" value="${long}"${n === 0 ? ' checked' : ''}><span>${wd[d.getDay()]}<small>${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}</small></span>`)); n++;
    }
    ['10:00 am', '11:30 am', '1:00 pm', '4:30 pm', '6:00 pm', '7:30 pm'].forEach((t) => $('#slots').append(el('label', '', `<input type="radio" name="time" value="${t}"><span>${t}</span>`)));
  })();
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form), name = (f.get('name') || '').trim(), contact = (f.get('contact') || '').trim(), time = f.get('time');
    const bad = !time ? ['Please choose a time.', $('input[name="time"]', form)] : !name ? ['Please add your name.', $('#b-name')] : contact.length < 5 ? ['Please add a phone number or an email address.', $('#b-contact')] : null;
    $$('[aria-invalid]', form).forEach((i) => i.removeAttribute('aria-invalid'));
    if (bad) { err.textContent = bad[0]; bad[1].setAttribute('aria-invalid', 'true'); bad[1].focus(); return; }
    err.textContent = '';
    $('#bk-sum').textContent = `${f.get('mode') === 'video' ? 'Video call' : 'In-person viewing'} · ${f.get('day')} at ${time} · ${homeLabel(f.get('home'))} · for ${name}`;
    form.hidden = true; okBox.hidden = false; okBox.focus();
  });
  $('#bk-again').addEventListener('click', () => { okBox.hidden = true; form.hidden = false; $('#b-name').focus(); });
  $('#bro-b').addEventListener('click', () => { $('#bro-m').textContent = 'On a live site, this would download the brochure as a PDF. Demo: there is no file to download.'; });

  /* ---------- start ---------- */
  showType('b2', false); selectFloor(6, true); calc(); pickPlace('beach'); paintTour(); syncDock();
  if ('IntersectionObserver' in window && !reduce.matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.sh, .types, .fp, .calc, .res, .am, .loc, .meter, .tl li, .bk').forEach((e) => { e.setAttribute('data-rise', ''); io.observe(e); });
  } else $('.meter').classList.add('is-in');
  if (MH.gl === false) buildFallback();
})();

// Lujain Reef: the page. Language, header, the film's captions and table picker, and the booking forms.
(() => {
  const LR = window.LR, html = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const qs = new URLSearchParams(location.search);
  const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');
  let lang = 'en';
  const ar = () => lang === 'ar';
  const L = (en, a) => (ar() ? a : en);
  const fmt = (n) => (ar() ? 'ر.ع. ' : 'OMR ') + (Math.round(n * 1000) / 1000).toLocaleString('en-US', { maximumFractionDigits: 3 });
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const TABLES = LR.TABLES, VIEWS = LR.VIEWS;
  const tName = (t) => L(t.en, t.ar), vName = (v) => L(VIEWS[v].en, VIEWS[v].ar), vNote = (v) => L(VIEWS[v].noteEn, VIEWS[v].noteAr);
  const seatsTxt = (n) => L(n + ' seats', n === 2 ? 'مقعدان' : n + ' مقاعد');
  const langHooks = [];

  /* ---------- language ---------- */
  const I = LR.I18N || { ar: {} };
  const en = {};
  $$('[data-i18n]').forEach((el) => { en[el.dataset.i18n] = el.innerHTML; });
  $$('[data-i18n-aria]').forEach((el) => { en['aria:' + el.dataset.i18nAria] = el.getAttribute('aria-label'); });
  function applyLang() {
    html.lang = lang; html.dir = ar() ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach((el) => { const k = el.dataset.i18n, v = ar() ? I.ar[k] : en[k]; if (v != null) el.innerHTML = v; });
    $$('[data-i18n-aria]').forEach((el) => { const k = el.dataset.i18nAria, v = ar() ? I.ar['aria:' + k] : en['aria:' + k]; if (v) el.setAttribute('aria-label', v); });
    const A = I.aria || {};
    $$('[aria-label]').forEach((el) => { if (el.dataset.i18nAria) return; if (!el.dataset.enAria) el.dataset.enAria = el.getAttribute('aria-label'); const k = el.dataset.enAria; el.setAttribute('aria-label', ar() && A[k] ? A[k] : k); });
    const b = $('#lang'); b.textContent = ar() ? 'English' : 'العربية'; b.lang = ar() ? 'en' : 'ar'; b.setAttribute('aria-label', ar() ? 'التبديل إلى الإنجليزية' : 'Switch to Arabic');
    document.title = ar() ? 'لُجين ريف — منتجع غوص ومطعم تحت الماء (نموذج تجريبي)' : 'Lujain Reef — Dive resort & underwater restaurant (template demo)';
    langHooks.forEach((f) => f());
    LR.state.lang = lang;
  }
  $('#lang').addEventListener('click', () => { lang = ar() ? 'en' : 'ar'; applyLang(); });

  /* ---------- header ---------- */
  const hd = $('#hd'), burger = $('#burger'), film = $('#film'), stage = $('#stage');
  const setMenu = (open) => { hd.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); burger.dataset.enAria = open ? 'Close the menu' : 'Open the menu'; burger.setAttribute('aria-label', ar() ? (open ? 'إغلاق القائمة' : 'فتح القائمة') : burger.dataset.enAria); };
  burger.addEventListener('click', () => setMenu(!hd.classList.contains('is-open')));
  $('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && hd.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  let cut = -1, barH = -1;
  const onScroll = () => {
    hd.classList.toggle('is-solid', film.getBoundingClientRect().bottom < 70);
    const bar = $('.tdb'), bh = bar ? bar.offsetHeight : 0;
    if (bh !== barH) { barH = bh; html.style.setProperty('--bar', bh + 'px'); }
    // while the demo strip is still on screen the stage hangs below the fold: lift the controls by that much
    const c = Math.max(0, Math.round(stage.getBoundingClientRect().bottom - innerHeight));
    if (c !== cut) { cut = c; stage.style.setProperty('--cut', c + 'px'); }
  };
  addEventListener('resize', onScroll);
  addEventListener('scroll', onScroll, { passive: true });
  if ('IntersectionObserver' in window) {
    const links = $$('.nav a[href^="#"]');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-here', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach((s) => io.observe(s));
  }

  /* ---------- the film: chapters, captions, stepped mode, fallback ---------- */
  const CH = LR.chapters, chaps = $$('[data-chap]', stage), navBtns = $$('#fn-list button');
  const DEPTH = [120, 64, 4, -1, -9, -12, -14, -14];
  let cur = 0, seated = false, gl = null, stepped = false;
  const still = LR.still; still.mount($('#still'));
  function show() {
    const id = seated ? 'view' : CH[cur].id;
    stage.dataset.ch = id;
    chaps.forEach((el) => { const on = el.dataset.chap === id; el.classList.toggle('is-on', on); el.inert = !on; });
    navBtns.forEach((b, i) => { if (i === (seated ? 7 : cur)) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    $('#fn-prev').disabled = cur === 0 && !seated; $('#fn-next').disabled = cur === CH.length - 1 || seated;
    if (gl === false) { still.show(seated ? 7 : cur, LR.state.table); const d = DEPTH[seated ? 7 : cur]; depth(d); }
    inset();
  }
  function depth(y) {
    const m = Math.round(Math.abs(y));
    $('#fn-depth').textContent = y >= 0 ? '↑ ' + m + ' m' : '↓ ' + m + ' m';
  }
  document.addEventListener('lr:depth', (e) => depth(e.detail.y));
  function inset() {
    if (!LR.film || !gl) return;
    const pick = $('#pick');
    const ch = stage.dataset.ch, tall = innerWidth <= 760 && stage.clientHeight > stage.clientWidth * 1.2;
    // on tall phones the captions sit low: lift the subject into the free space above them
    if (ch !== 'tables') { LR.film.setInset(0, tall && /hero|island|boat|surface|reef|dome/.test(ch) ? stage.clientHeight * 0.17 : 0); return; }
    if (innerWidth > 760) { const w = pick.offsetWidth + parseFloat(getComputedStyle(pick).insetInlineStart || 0); LR.film.setInset((ar() ? 1 : -1) * w * 0.5, 0); }
    else { const h = stage.clientHeight - pick.getBoundingClientRect().top + stage.getBoundingClientRect().top; LR.film.setInset(0, Math.max(0, h * 0.5 - 24)); }
  }
  addEventListener('resize', () => { if (gl === false) show(); else inset(); });
  langHooks.push(inset);
  function go(i) {
    i = Math.max(0, Math.min(CH.length - 1, i));
    if (seated && i !== 7) stand();
    if (gl && LR.film) { LR.film.go(i); if (stepped) { cur = i; show(); } }
    else { cur = i; if (i === 7) { seated = true; } show(); if (gl === false) film.scrollIntoView({ behavior: reduceQ.matches ? 'auto' : 'smooth', block: 'start' }); }
  }
  function stand() { seated = false; LR.set({ stand: true }); }
  document.addEventListener('lr:chapter', (e) => { if (stepped) return; cur = e.detail.index; show(); });
  document.addEventListener('lr:seated', (e) => { seated = e.detail.on; show(); syncSeat(); });
  document.addEventListener('lr:gl', (e) => { gl = e.detail; if (!gl) { html.classList.add('no-gl'); setStepped(true); } show(); });
  stage.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go); });
  $('#fn-prev').addEventListener('click', () => go(seated ? 6 : cur - 1));
  $('#fn-next').addEventListener('click', () => go(cur + 1));
  function setStepped(on) { stepped = on; html.classList.toggle('film-stepped', on); }
  setStepped(reduceQ.matches || qs.has('nogl'));
  reduceQ.addEventListener('change', () => setStepped(reduceQ.matches || gl === false));
  // arrow keys step through the scenes while the stage has focus inside it
  stage.addEventListener('keydown', (e) => {
    if (e.target.closest('input, select, .plan, .chips')) return;
    if (e.key === 'PageDown' && stepped) { e.preventDefault(); go(cur + 1); }
    if (e.key === 'PageUp' && stepped) { e.preventDefault(); go(cur - 1); }
  });
  // if the 3D never starts (old browser, blocked module), fall back to the drawings
  setTimeout(() => { if (gl === null && !html.classList.contains('gl-on')) { gl = false; html.classList.add('no-gl'); setStepped(true); show(); } }, 20000);

  /* ---------- the table picker ---------- */
  const plan = $('#plan'), tcard = $('#tcard'), tip = $('#tip');
  let filter = 'all', hoverT = -1;
  const planXY = (i) => { const a = 0.35 + 0.55 + i * 0.576; return [50 + Math.cos(a) * 38, 50 + Math.sin(a) * 38]; };
  function buildPlan() {
    plan.dataset.bar = L('Bar', 'البار');
    const lab = [['blue', 0.9 + 0.576 * 0.2], ['reef', 0.9 + 0.576 * 3.5], ['shark', 0.9 + 0.576 * 7]];
    plan.innerHTML = lab.map(([v, a]) => `<span class="plan-v" style="left:${50 + Math.cos(a) * 21}%;top:${50 + Math.sin(a) * 21}%">${esc(vName(v))}</span>`).join('') +
      TABLES.map((t, i) => { const [x, y] = planXY(i); return `<button type="button" class="tb vc-${t.view}" data-t="${i}" style="--x:${x}%;--y:${y}%" aria-pressed="false" aria-label="${esc(t.id + ', ' + tName(t) + ', ' + seatsTxt(t.seats) + ', ' + vName(t.view) + ', ' + fmt(t.price) + L(' per guest', ' للشخص'))}">${t.id}<small>${t.seats}</small></button>`; }).join('');
    syncPlan();
  }
  function syncPlan() {
    $$('.tb', plan).forEach((b) => { const i = +b.dataset.t, t = TABLES[i]; b.setAttribute('aria-pressed', i === LR.state.table); b.classList.toggle('is-dim', filter !== 'all' && t.view !== filter); b.classList.toggle('is-hover', i === hoverT); });
    const t = TABLES[LR.state.table];
    tcard.innerHTML = `<div class="tcard-top"><h3>${t.id} · ${esc(tName(t))}</h3><span class="price">${fmt(t.price)} <small>${L('per guest', 'للشخص')}</small></span></div>
      <div class="tmeta vc-${t.view}"><span><i></i>${esc(vName(t.view))}</span><span>${seatsTxt(t.seats)}</span></div>
      <p>${esc(vNote(t.view))}</p>
      <div class="tcard-cta"><button type="button" class="btn btn-coral" data-sit>${L('Sit here and look', 'اجلس هنا وانظر')}</button><a class="btn btn-ghost" href="#dine" data-reserve>${L('Reserve this table', 'احجز هذه الطاولة')}</a></div>`;
  }
  plan.addEventListener('click', (e) => { const b = e.target.closest('.tb'); if (b) LR.set({ table: +b.dataset.t }); });
  plan.addEventListener('keydown', (e) => {
    const b = e.target.closest('.tb'); if (!b) return;
    const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return;
    e.preventDefault(); const n = (+b.dataset.t + k + TABLES.length) % TABLES.length; $(`.tb[data-t="${n}"]`, plan).focus(); LR.set({ table: n });
  });
  plan.addEventListener('pointerover', (e) => { const b = e.target.closest('.tb'); hoverT = b ? +b.dataset.t : -1; });
  tcard.addEventListener('click', (e) => { if (e.target.closest('[data-sit]')) sit(); });
  stage.addEventListener('click', (e) => { if (e.target.closest('[data-reserve]')) { stand(); } });
  function sit() {
    LR.set({ table: LR.state.table, sit: true });
    if (gl === false || stepped && !gl) { seated = true; show(); syncSeat(); }
    setTimeout(() => { const b = $('#seat-card .btn'); if (b && seated) b.focus({ preventScroll: true }); }, 60);
  }
  $$('#pick .chip').forEach((c) => c.addEventListener('click', () => {
    filter = c.dataset.view; $$('#pick .chip').forEach((x) => x.setAttribute('aria-pressed', x === c));
    syncPlan();
    if (filter !== 'all' && TABLES[LR.state.table].view !== filter) LR.set({ table: TABLES.findIndex((t) => t.view === filter) });
  }));
  function syncSeat() {
    const t = TABLES[LR.state.table];
    $('#seat-card').innerHTML = `<p class="eyebrow"><span class="num">07</span> ${L('Your view', 'إطلالتك')}</p>
      <h2>${L('You are at ', 'أنت على ')}${t.id}, ${esc(vName(t.view).toLowerCase())}.</h2>
      <p>${esc(vNote(t.view))} ${seatsTxt(t.seats)} · ${fmt(t.price)} ${L('per guest', 'للشخص')}.</p>
      <div class="tcard-cta"><a class="btn btn-coral" href="#dine" data-reserve>${L('Reserve this table', 'احجز هذه الطاولة')}</a><button type="button" class="btn btn-ghost" data-go="6">${L('Try another table', 'جرّب طاولة أخرى')}</button></div>`;
  }
  document.addEventListener('lr:hover', (e) => {
    const d = e.detail; hoverT = d.table; syncPlan();
    if (d.table < 0) { tip.classList.remove('is-on'); return; }
    const t = TABLES[d.table];
    tip.innerHTML = `<b>${t.id}</b> · ${esc(vName(t.view))} · ${seatsTxt(t.seats)} · ${fmt(t.price)}`;
    const w = tip.offsetWidth, x = Math.min(Math.max(8, d.x + 16), stage.clientWidth - w - 8);
    tip.style.transform = `translate(${x}px, ${d.y + 18}px)`; tip.classList.add('is-on');
  });
  document.addEventListener('lr:state', (e) => {
    const d = e.detail || {};
    syncPlan(); syncSeat(); syncDine();
    if (d.sit && (gl === false)) { seated = true; show(); }
    if (gl === false) still.show(seated ? 7 : cur, LR.state.table);
  });
  langHooks.push(buildPlan, syncSeat);

  /* ---------- dinner booking ---------- */
  const today = new Date(); today.setHours(12, 0, 0, 0);
  const days = Array.from({ length: 21 }, (_, i) => { const d = new Date(today); d.setDate(d.getDate() + i + 1); return d; });
  const dayKey = (d) => d.toISOString().slice(0, 10);
  const closed = (d) => d.getDay() === 1 && d.getDate() <= 7; // first Monday: reef survey
  const few = (d, i) => d.getDay() === 4 || d.getDay() === 5 || i % 7 === 2;
  const SITS = [
    { id: 'lunch', time: '12:30', en: 'Lunch', ar: 'الغداء', nEn: 'Brightest water, sun through the dome', nAr: 'أصفى مياه وشمس عبر القبة' },
    { id: 'sunset', time: '17:45', en: 'Sunset', ar: 'الغروب', nEn: 'The reef turns gold, then blue', nAr: 'تتحول الشعاب إلى الذهبي ثم الأزرق' },
    { id: 'late', time: '20:30', en: 'Late', ar: 'المساء', nEn: 'Reef lights on, night fish out', nAr: 'أضواء الشعاب وأسماك الليل' },
  ];
  const MENUS = [
    { id: 'reef', add: 0, en: 'Reef menu · 5 courses', ar: 'قائمة الشعاب · ٥ أطباق', nEn: 'Included in the table price', nAr: 'مشمولة في سعر الطاولة' },
    { id: 'deep', add: 24, en: 'Deep menu · 8 courses', ar: 'قائمة الأعماق · ٨ أطباق', nEn: '+ OMR 24 per guest', nAr: '+ ٢٤ ر.ع. للشخص' },
  ];
  const ADDS = [
    { id: 'pair', per: 'guest', price: 14, en: 'Juice & tea pairing', ar: 'مرافقة العصائر والشاي', nEn: 'Five pressed juices and teas', nAr: 'خمسة عصائر وشاي' },
    { id: 'cake', per: 'once', price: 9, en: 'Celebration cake', ar: 'كعكة احتفال', nEn: 'With a candle and a name', nAr: 'مع شمعة واسم' },
    { id: 'boat', per: 'once', price: 45, en: 'Private boat from Muscat', ar: 'قارب خاص من مسقط', nEn: 'Instead of the shared boat', nAr: 'بدلاً من القارب المشترك' },
    { id: 'photo', per: 'once', price: 6, en: 'Photo by the glass', ar: 'صورة بجانب الزجاج', nEn: 'Printed, ready at the jetty', nAr: 'مطبوعة وجاهزة عند الرصيف' },
  ];
  const B = { day: 1, sit: 'sunset', guests: 2, menu: 'reef', adds: new Set() };
  const dineTable = $('#dine-table');
  const weekday = (d, s) => d.toLocaleDateString(ar() ? 'ar-OM' : 'en-GB', { weekday: s || 'short' });
  const month = (d) => d.toLocaleDateString(ar() ? 'ar-OM' : 'en-GB', { month: 'short' });
  const dayNum = (d) => d.toLocaleDateString(ar() ? 'ar-OM' : 'en-GB', { day: 'numeric' });
  function dateChips(host, sel, onPick, opts = {}) {
    host.innerHTML = days.slice(0, opts.n || 21).map((d, i) => {
      const c = !opts.open && closed(d), f = !c && !opts.open && few(d, i);
      return `<button type="button" class="dt" role="radio" data-i="${i}" aria-checked="${i === sel}" tabindex="${i === sel ? 0 : -1}" ${c ? 'disabled aria-disabled="true"' : ''} aria-label="${esc(d.toLocaleDateString(ar() ? 'ar-OM' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + (c ? L(', closed', '، مغلق') : f ? L(', few tables left', '، طاولات قليلة متبقية') : ''))}"><span>${weekday(d)}</span><b>${dayNum(d)}</b><span>${month(d)}</span>${c ? `<small>${L('Closed', 'مغلق')}</small>` : f ? `<small>${L('Few left', 'قليلة')}</small>` : ''}</button>`;
    }).join('');
    host.onclick = (e) => { const b = e.target.closest('.dt'); if (b && !b.disabled) onPick(+b.dataset.i); };
    host.onkeydown = (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return; e.preventDefault();
      const bs = $$('.dt:not(:disabled)', host), at = bs.indexOf(document.activeElement), n = bs[Math.max(0, Math.min(bs.length - 1, at + (ar() ? -k : k)))];
      if (n) { onPick(+n.dataset.i); $(`.dt[data-i="${n.dataset.i}"]`, host).focus(); }
    };
  }
  const radios = (host, name, items, sel, label) => { host.innerHTML = items.map((it) => `<label class="opt"><input type="radio" name="${name}" value="${it.id}" ${it.id === sel ? 'checked' : ''} ${it.off ? 'disabled' : ''}><b>${esc(label(it)[0])}</b><span>${esc(label(it)[1])}</span></label>`).join(''); };
  function sitFull(id) { const d = days[B.day]; return id === 'sunset' && d.getDay() === 5; }
  function renderDine() {
    dineTable.innerHTML = TABLES.map((t, i) => `<option value="${i}">${t.id} · ${esc(tName(t))} · ${seatsTxt(t.seats)} · ${fmt(t.price)}</option>`).join('');
    dineTable.setAttribute('aria-label', L('Change table', 'غيّر الطاولة'));
    dateChips($('#dine-dates'), B.day, (i) => { B.day = i; if (sitFull(B.sit)) B.sit = 'late'; renderDine(); });
    radios($('#dine-sit'), 'sit', SITS.map((s) => ({ ...s, off: sitFull(s.id) })), B.sit, (s) => [L(s.en, s.ar) + ' · ' + s.time, sitFull(s.id) ? L('Full on this day', 'مكتمل في هذا اليوم') : L(s.nEn, s.nAr)]);
    radios($('#dine-menu'), 'menu', MENUS, B.menu, (m) => [L(m.en, m.ar), L(m.nEn, m.nAr)]);
    $('#dine-adds').innerHTML = ADDS.map((a) => `<label class="add"><input type="checkbox" value="${a.id}" ${B.adds.has(a.id) ? 'checked' : ''}><span><b>${esc(L(a.en, a.ar))}</b><span>${esc(L(a.nEn, a.nAr))}</span></span><em>${fmt(a.price)}${a.per === 'guest' ? L(' pp', ' للشخص') : ''}</em></label>`).join('');
    syncDine();
  }
  function dineTotal() {
    const t = TABLES[LR.state.table], m = MENUS.find((x) => x.id === B.menu);
    let sum = B.guests * (t.price + m.add);
    const lines = [[L('Dinner', 'العشاء') + ` × ${B.guests}`, B.guests * t.price]];
    if (m.add) lines.push([L('Deep menu', 'قائمة الأعماق') + ` × ${B.guests}`, B.guests * m.add]);
    ADDS.forEach((a) => { if (B.adds.has(a.id)) { const v = a.per === 'guest' ? a.price * B.guests : a.price; sum += v; lines.push([L(a.en, a.ar), v]); } });
    return { sum, lines };
  }
  function syncDine() {
    const t = TABLES[LR.state.table];
    if (B.guests > t.seats) B.guests = t.seats;
    dineTable.value = LR.state.table;
    $('#tp-now').innerHTML = `<span class="tp-badge">${t.id}</span><span><b>${esc(tName(t))}</b><span>${esc(vName(t.view))} · ${seatsTxt(t.seats)} · ${fmt(t.price)} ${L('per guest', 'للشخص')}</span></span>`;
    $('#dine-gn').textContent = B.guests;
    $('#dine-guests [data-d="-1"]').disabled = B.guests <= 1; $('#dine-guests [data-d="1"]').disabled = B.guests >= t.seats;
    const gn = $('#dine-gnote');
    gn.textContent = B.guests < t.seats ? '' : t.seats < 6 ? L(`${t.id} seats up to ${t.seats}. For more, choose a ${t.seats < 4 ? '4 or 6' : '6'}-seat table.`, `تتسع ${t.id} حتى ${t.seats}. للمزيد اختر طاولة أكبر.`) : L(`${t.id} is our largest table. For bigger groups we can open the whole dome.`, `${t.id} أكبر طاولاتنا. للمجموعات الأكبر يمكننا حجز القبة كاملة.`);
    gn.classList.toggle('warn', B.guests >= t.seats && t.seats < 6);
    const d = days[B.day], s = SITS.find((x) => x.id === B.sit), { sum, lines } = dineTotal();
    $('#dine-sum').innerHTML = [[L('Table', 'الطاولة'), `${t.id} · ${vName(t.view)}`], [L('Date', 'التاريخ'), d.toLocaleDateString(ar() ? 'ar-OM' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' })], [L('Sitting', 'الموعد'), `${L(s.en, s.ar)} · ${s.time}`], [L('Guests', 'الضيوف'), B.guests]]
      .concat(lines.map(([k, v]) => [k, fmt(v)])).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('#dine-total').textContent = fmt(sum);
    const sv = $('#dine-sumview'); if (sv.dataset.v !== t.view) { sv.dataset.v = t.view; sv.innerHTML = LR.still.view(t.view); }
  }
  dineTable.addEventListener('change', () => LR.set({ table: +dineTable.value }));
  $('#dine-guests').addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (!b) return; B.guests = Math.max(1, Math.min(TABLES[LR.state.table].seats, B.guests + +b.dataset.d)); syncDine(); });
  $('#dine-sit').addEventListener('change', (e) => { B.sit = e.target.value; syncDine(); });
  $('#dine-menu').addEventListener('change', (e) => { B.menu = e.target.value; syncDine(); });
  $('#dine-adds').addEventListener('change', (e) => { const v = e.target.value; if (e.target.checked) B.adds.add(v); else B.adds.delete(v); syncDine(); });
  $('#see-dome').addEventListener('click', (e) => { e.preventDefault(); go(6); });
  const ref = () => 'LR-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  function check(ids, err) {
    let bad = null;
    ids.forEach((id) => { const el = $('#' + id), ok = el.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()) : el.value.trim().length > 1; el.setAttribute('aria-invalid', !ok); if (!ok && !bad) bad = el; });
    $('#' + err).textContent = bad ? L('Please add your name and a valid email.', 'يرجى إدخال اسمك وبريد إلكتروني صحيح.') : '';
    if (bad) bad.focus();
    return !bad;
  }
  $('#dine-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!check(['d-name', 'd-email'], 'dine-err')) return;
    const t = TABLES[LR.state.table], d = days[B.day], s = SITS.find((x) => x.id === B.sit), name = $('#d-name').value.trim().split(' ')[0];
    const done = $('#dine-done');
    done.innerHTML = `<p class="eyebrow">${L('Request received', 'تم استلام الطلب')} · <span class="ref">${ref()}</span></p>
      <h3>${L(`Thank you, ${esc(name)}. ${t.id} is held for you.`, `شكراً ${esc(name)}. الطاولة ${t.id} محجوزة لك مؤقتاً.`)}</h3>
      <p>${esc(d.toLocaleDateString(ar() ? 'ar-OM' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }))} · ${L(s.en, s.ar)} ${s.time} · ${B.guests} ${L('guests', 'ضيوف')} · ${fmt(dineTotal().sum)}</p>
      <p>${L('On a live site, the table would be held for 15 minutes while the restaurant confirms, then you would get an email with the boat times and a map of the jetty.', 'في الموقع الحقيقي تُحجز الطاولة ١٥ دقيقة حتى يؤكد المطعم، ثم تصلك رسالة بمواعيد القارب وخريطة الرصيف.')}</p>
      <p class="demo">${L('Demo: nothing is sent.', 'نموذج تجريبي: لا يتم إرسال أي شيء.')}</p>
      <button type="button" class="btn btn-coral" data-again>${L('Make another booking', 'احجز مرة أخرى')}</button>`;
    $('#dine-form').hidden = true; done.hidden = false; done.focus();
  });
  $('#dine-done').addEventListener('click', (e) => { if (e.target.closest('[data-again]')) { $('#dine-done').hidden = true; $('#dine-form').hidden = false; $('#d-name').focus(); } });
  langHooks.push(renderDine);

  /* ---------- dives & courses ---------- */
  const COURSES = [
    { id: 'try', price: 45, cert: 0, days: 1, en: 'Try-dive', ar: 'غطسة تجريبية', dEn: 'Never dived? Two hours with a guide, a pool briefing and your first breaths on the house reef, to 10 m.', dAr: 'لم تغطس من قبل؟ ساعتان مع مرشد وتدريب في المسبح ثم أول أنفاسك على الشعاب حتى ١٠ م.', mEn: 'From age 10 · 2 h', mAr: 'من عمر ١٠ · ساعتان', c: ['#5fd6cf', '#1b8fa8'] },
    { id: 'ow', price: 260, cert: 0, days: 3, en: 'Open Water course', ar: 'دورة المياه المفتوحة', dEn: 'Three days from first breath to certified diver: theory, pool and four reef dives.', dAr: 'ثلاثة أيام من أول نفس حتى غوّاص معتمد: نظري ومسبح وأربع غطسات.', mEn: '3 days · to 18 m', mAr: '٣ أيام · حتى ١٨ م', c: ['#f0a868', '#1b6f96'] },
    { id: 'fun', price: 58, cert: 1, days: 1, en: 'Two-tank fun dive', ar: 'غطستان ترفيهيتان', dEn: 'Morning boat to two sites chosen on the day for the best water. Snacks between dives.', dAr: 'قارب صباحي إلى موقعين يُختاران حسب صفاء الماء، مع وجبة خفيفة بين الغطستين.', mEn: 'Certified · 4 h', mAr: 'للمعتمدين · ٤ ساعات', c: ['#9fd3c8', '#0a4a6e'] },
    { id: 'night', price: 48, cert: 2, days: 1, en: 'Night dive', ar: 'غطسة ليلية', dEn: 'Torches on, the reef wakes up: hunting morays, sleeping parrotfish and glowing plankton.', dAr: 'تُضاء المصابيح فتستيقظ الشعاب: ثعابين صيّادة وأسماك ببغاء نائمة وعوالق مضيئة.', mEn: 'Advanced · 19:00', mAr: 'متقدم · ١٩:٠٠', c: ['#8fa7ff', '#031a2e'] },
  ];
  const LVLS = [{ id: 0, en: 'None yet', ar: 'لا يوجد بعد' }, { id: 1, en: 'Open Water', ar: 'المياه المفتوحة' }, { id: 2, en: 'Advanced', ar: 'متقدم' }];
  const DADDS = [
    { id: 'gear', price: 8, per: 'diver-day', en: 'Full gear rental', ar: 'استئجار العدة كاملة', nEn: 'Wetsuit, BCD, regulator, fins', nAr: 'بدلة وسترة ومنظّم وزعانف' },
    { id: 'comp', price: 4, per: 'diver-day', en: 'Dive computer', ar: 'كمبيوتر غوص', nEn: 'Per diver, per day', nAr: 'لكل غوّاص في اليوم' },
    { id: 'photo', price: 15, per: 'once', en: 'Underwater photos', ar: 'صور تحت الماء', nEn: 'Your guide shoots, you dive', nAr: 'مرشدك يصوّر وأنت تغطس' },
    { id: 'nitrox', price: 6, per: 'diver-day', cert: 1, en: 'Nitrox fills', ar: 'تعبئة نيتروكس', nEn: 'For certified nitrox divers', nAr: 'للغواصين المعتمدين في النيتروكس' },
  ];
  const DV = { c: 'try', day: 0, n: 2, lvl: 0, adds: new Set(['gear']) };
  const courseArt = (c) => `<svg viewBox="0 0 160 100" aria-hidden="true"><defs><linearGradient id="cg-${c.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.c[0]}"/><stop offset="1" stop-color="${c.c[1]}"/></linearGradient></defs><rect width="160" height="100" fill="url(#cg-${c.id})"/>` +
    (c.id === 'try' ? '<path d="M0 30 Q40 22 80 30 T160 30" stroke="#fff" stroke-opacity=".6" fill="none" stroke-width="2"/><g transform="translate(70 58)"><ellipse rx="16" ry="8" fill="#0b2235"/><circle cx="18" cy="-2" r="6" fill="#0b2235"/><path d="M-16 0 l-14 -8 v16z" fill="#0b2235"/></g><g fill="none" stroke="#fff" stroke-opacity=".7"><circle cx="96" cy="40" r="3"/><circle cx="100" cy="32" r="2"/><circle cx="97" cy="24" r="1.5"/></g>'
      : c.id === 'ow' ? '<rect x="0" y="70" width="160" height="30" fill="#e9dcc6" opacity=".5"/><g transform="translate(46 50)"><ellipse rx="14" ry="7" fill="#0b2235"/><circle cx="16" cy="-2" r="5" fill="#0b2235"/></g><g transform="translate(104 40)"><ellipse rx="14" ry="7" fill="#0b2235"/><circle cx="16" cy="-2" r="5" fill="#0b2235"/></g><path d="M20 20 L140 20" stroke="#fff" stroke-dasharray="4 6" stroke-opacity=".6"/>'
        : c.id === 'fun' ? '<path d="M0 74 C40 60 70 80 160 66 V100 H0Z" fill="#0b2235" opacity=".5"/><g fill="#f3e07a">' + [[40, 40], [56, 46], [70, 36], [86, 44], [100, 38], [62, 30]].map(([x, y]) => `<path d="M${x} ${y} c4 -3 10 -3 13 0 c-3 3 -9 3 -13 0z M${x} ${y} l-4 -3 v6z"/>`).join('') + '</g><path d="M120 92 v-26 M120 74 l-8 -8 M120 70 l8 -10" stroke="#f39b76" stroke-width="3" stroke-linecap="round"/>'
          : '<circle cx="128" cy="20" r="9" fill="#f6f0dc"/><path d="M50 50 L 160 30 L 160 70 Z" fill="#fff6c8" opacity=".25"/><g transform="translate(46 52)"><ellipse rx="14" ry="7" fill="#06121f"/><circle cx="14" cy="-2" r="5" fill="#06121f"/></g>' + [[30, 80], [90, 76], [120, 88], [70, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#7fe6df"/>`).join('')) + '</svg>';
  function renderDive() {
    $('#courses').innerHTML = COURSES.map((c) => `<label class="course"><input type="radio" name="course" value="${c.id}" ${c.id === DV.c ? 'checked' : ''}>${courseArt(c)}<h3>${esc(L(c.en, c.ar))}</h3><p>${esc(L(c.dEn, c.dAr))}</p><div class="meta"><span>${esc(L(c.mEn, c.mAr))}</span><b>${fmt(c.price)}</b></div></label>`).join('');
    dateChips($('#dive-dates'), DV.day, (i) => { DV.day = i; renderDive(); }, { n: 14, open: true });
    radios($('#dive-lvl'), 'lvl', LVLS, DV.lvl, (l) => [L(l.en, l.ar), '']);
    $$('#dive-lvl .opt span').forEach((s) => s.remove());
    $('#dive-adds').innerHTML = DADDS.map((a) => `<label class="add"><input type="checkbox" value="${a.id}" ${DV.adds.has(a.id) ? 'checked' : ''}><span><b>${esc(L(a.en, a.ar))}</b><span>${esc(L(a.nEn, a.nAr))}</span></span><em>${fmt(a.price)}</em></label>`).join('');
    syncDive();
  }
  function diveTotal() {
    const c = COURSES.find((x) => x.id === DV.c);
    let sum = c.price * DV.n; const lines = [[L(c.en, c.ar) + ` × ${DV.n}`, c.price * DV.n]];
    DADDS.forEach((a) => { if (!DV.adds.has(a.id)) return; if (a.cert && DV.lvl < a.cert) return; const v = a.per === 'once' ? a.price : a.price * DV.n * c.days; sum += v; lines.push([L(a.en, a.ar), v]); });
    return { c, sum, lines };
  }
  function syncDive() {
    const { c, sum, lines } = diveTotal(), d = days[DV.day], end = new Date(d); end.setDate(d.getDate() + c.days - 1);
    $('#dive-nn').textContent = DV.n;
    $('#dive-n [data-d="-1"]').disabled = DV.n <= 1; $('#dive-n [data-d="1"]').disabled = DV.n >= 8;
    const need = c.cert > DV.lvl;
    $('#dive-err').textContent = need ? L(`${c.en} needs ${c.cert === 2 ? 'an Advanced' : 'an Open Water'} certification. Try the ${c.cert === 2 ? 'fun dive' : 'try-dive or the course'} instead.`, `تتطلب ${c.ar} شهادة ${c.cert === 2 ? 'متقدمة' : 'المياه المفتوحة'}.`) : '';
    $$('#dive-adds input').forEach((i) => { const a = DADDS.find((x) => x.id === i.value); i.disabled = !!(a.cert && DV.lvl < a.cert); });
    const fmtD = (x) => x.toLocaleDateString(ar() ? 'ar-OM' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    $('#dive-sum').innerHTML = [[L('When', 'الموعد'), c.days > 1 ? fmtD(d) + ' – ' + fmtD(end) : fmtD(d)], [L('Divers', 'الغواصون'), DV.n]].concat(lines.map(([k, v]) => [k, fmt(v)])).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('#dive-total').textContent = fmt(sum);
    $('#dive-form [type="submit"]').disabled = need;
  }
  $('#courses').addEventListener('change', (e) => { DV.c = e.target.value; const c = COURSES.find((x) => x.id === DV.c); if (c.cert > DV.lvl) DV.lvl = c.cert; renderDive(); $(`#courses input[value="${DV.c}"]`).focus(); });
  $('#dive-lvl').addEventListener('change', (e) => { DV.lvl = +e.target.value; syncDive(); });
  $('#dive-adds').addEventListener('change', (e) => { const v = e.target.value; if (e.target.checked) DV.adds.add(v); else DV.adds.delete(v); syncDive(); });
  $('#dive-n').addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (!b) return; DV.n = Math.max(1, Math.min(8, DV.n + +b.dataset.d)); syncDive(); });
  $('#dive-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const { c, sum } = diveTotal(); if (c.cert > DV.lvl) return;
    if (!check(['v-name', 'v-email'], 'dive-err')) return;
    const done = $('#dive-done'), name = $('#v-name').value.trim().split(' ')[0];
    done.innerHTML = `<p class="eyebrow">${L('Places requested', 'تم طلب الأماكن')} · <span class="ref">${ref()}</span></p>
      <h3>${L(`See you on the boat, ${esc(name)}.`, `نراك على القارب يا ${esc(name)}.`)}</h3>
      <p>${esc(L(c.en, c.ar))} · ${DV.n} ${L('divers', 'غواصين')} · ${fmt(sum)}</p>
      <p>${L('On a live site, the dive centre would check guide places for that day and reply within the hour with a medical form and what to bring.', 'في الموقع الحقيقي يتحقق مركز الغوص من توفر المرشدين ويرد خلال ساعة مع نموذج طبي وقائمة بما تحضره.')}</p>
      <p class="demo">${L('Demo: nothing is sent.', 'نموذج تجريبي: لا يتم إرسال أي شيء.')}</p>
      <button type="button" class="btn btn-coral" data-again>${L('Plan another dive', 'خطط لغطسة أخرى')}</button>`;
    $('#dive-form').hidden = true; done.hidden = false; done.focus();
  });
  $('#dive-done').addEventListener('click', (e) => { if (e.target.closest('[data-again]')) { $('#dive-done').hidden = true; $('#dive-form').hidden = false; $('#courses input:checked').focus(); } });
  langHooks.push(renderDive);

  /* ---------- villas ---------- */
  const VILLAS = [
    { id: 'beach', price: 140, en: 'Beach villa', ar: 'فيلا الشاطئ', dEn: 'A shaded terrace, an outdoor shower and twelve steps to the water.', dAr: 'شرفة مظللة ودش خارجي واثنتا عشرة خطوة إلى الماء.', f: [['55 m²', '٥٥ م²'], ['Garden', 'حديقة'], ['Sleeps 3', 'لثلاثة']] },
    { id: 'over', price: 260, en: 'Overwater villa', ar: 'فيلا فوق الماء', dEn: 'On stilts over the lagoon, with a ladder from the deck straight onto the reef.', dAr: 'على ركائز فوق البحيرة، وسلّم من السطح مباشرة إلى الشعاب.', f: [['70 m²', '٧٠ م²'], ['Reef ladder', 'سلّم للشعاب'], ['Sleeps 2', 'لاثنين']] },
    { id: 'pool', price: 340, en: 'Lagoon pool villa', ar: 'فيلا المسبح', dEn: 'Two bedrooms around a plunge pool, facing the sunset side of the island.', dAr: 'غرفتا نوم حول مسبح صغير تطلان على جهة الغروب.', f: [['120 m²', '١٢٠ م²'], ['Private pool', 'مسبح خاص'], ['Sleeps 4', 'لأربعة']] },
  ];
  const nights = { beach: 3, over: 3, pool: 3 };
  const villaArt = (v) => `<svg viewBox="0 0 400 300" aria-hidden="true"><defs><linearGradient id="vs-${v.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4c9a0"/><stop offset="1" stop-color="#ffe4c2"/></linearGradient></defs><rect width="400" height="300" fill="url(#vs-${v.id})"/><circle cx="320" cy="90" r="34" fill="#fff1d6"/><rect y="170" width="400" height="130" fill="#2ec4c0"/><rect y="170" width="400" height="12" fill="#7fe6df"/>` +
    (v.id === 'beach' ? '<path d="M0 200 Q200 170 400 210 V300 H0Z" fill="#efdcb8"/><rect x="110" y="140" width="170" height="70" fill="#f6efe2"/><rect x="96" y="128" width="198" height="18" rx="3" fill="#8a6447"/><rect x="170" y="160" width="50" height="50" fill="#3c6f7a"/><path d="M60 210 Q70 140 64 100" stroke="#5b3d24" stroke-width="6" fill="none"/><path d="M64 100 q-40 0 -56 20 M64 100 q40 0 56 20 M64 100 q-20 -26 -50 -26 M64 100 q20 -26 50 -26" stroke="#2f5a36" stroke-width="8" fill="none" stroke-linecap="round"/>'
      : v.id === 'over' ? '<rect x="120" y="120" width="170" height="60" fill="#f4ebda"/><path d="M104 124 L205 80 L306 124Z" fill="#7a5236"/><rect x="100" y="178" width="210" height="8" fill="#6b4a32"/><path d="M120 186 v50 M170 186 v50 M240 186 v50 M290 186 v50" stroke="#4a301f" stroke-width="6"/><rect x="180" y="140" width="50" height="40" fill="#3c6f7a"/><path d="M300 186 v40 M312 186 v40 M300 196 h12 M300 208 h12" stroke="#d9d4c7" stroke-width="3"/><path d="M0 240 Q100 230 200 245 T400 240" stroke="#fff" stroke-opacity=".5" fill="none" stroke-width="3"/>'
        : '<path d="M0 196 Q200 180 400 200 V300 H0Z" fill="#efdcb8"/><rect x="60" y="130" width="120" height="76" fill="#f6efe2"/><rect x="230" y="130" width="120" height="76" fill="#f6efe2"/><rect x="48" y="120" width="314" height="16" rx="3" fill="#8a6447"/><rect x="150" y="216" width="110" height="34" rx="4" fill="#5fd6cf" stroke="#fff" stroke-width="4"/><rect x="90" y="156" width="40" height="50" fill="#3c6f7a"/><rect x="270" y="156" width="40" height="50" fill="#3c6f7a"/>') + '</svg>';
  function renderVillas() {
    $('#villas').innerHTML = VILLAS.map((v) => `<article class="villa" aria-labelledby="vh-${v.id}">${villaArt(v)}<div class="villa-b"><h3 id="vh-${v.id}">${esc(L(v.en, v.ar))}</h3><p>${esc(L(v.dEn, v.dAr))}</p><ul>${v.f.map((f) => `<li>${esc(L(f[0], f[1]))}</li>`).join('')}</ul>
      <div class="villa-f"><div><b>${fmt(v.price)}</b><small>${L('per night, breakfast and boat included', 'لليلة، مع الإفطار والقارب')}</small></div>
      <div class="stepper" role="group" aria-label="${esc(L('Nights in the ' + v.en.toLowerCase(), 'عدد الليالي'))}"><button type="button" class="st-b" data-v="${v.id}" data-d="-1" aria-label="${L('One night fewer', 'ليلة أقل')}">−</button><output>${nights[v.id]}</output><button type="button" class="st-b" data-v="${v.id}" data-d="1" aria-label="${L('One night more', 'ليلة أكثر')}">+</button></div></div>
      <p class="villa-n" aria-live="polite" data-vn="${v.id}">${nightsTxt(v)}</p>
      <button type="button" class="btn btn-line btn-s" data-hold="${v.id}">${L('Hold these nights', 'احجز هذه الليالي')}</button></div></article>`).join('');
  }
  const nightsTxt = (v) => L(`${nights[v.id]} nights · ${fmt(nights[v.id] * v.price)}`, `${nights[v.id]} ليالٍ · ${fmt(nights[v.id] * v.price)}`);
  $('#villas').addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]');
    if (b) { const v = VILLAS.find((x) => x.id === b.dataset.v); nights[v.id] = Math.max(1, Math.min(14, nights[v.id] + +b.dataset.d)); b.parentNode.querySelector('output').textContent = nights[v.id]; $(`[data-vn="${v.id}"]`).textContent = nightsTxt(v); return; }
    const h = e.target.closest('[data-hold]');
    if (h) { const v = VILLAS.find((x) => x.id === h.dataset.hold); $(`[data-vn="${v.id}"]`).textContent = L(`A live site would check the calendar and hold ${nights[v.id]} nights for 24 hours. Demo: nothing is sent.`, `الموقع الحقيقي يتحقق من التقويم ويحجز ${nights[v.id]} ليالٍ لمدة ٢٤ ساعة. نموذج تجريبي: لا يتم إرسال أي شيء.`); }
  });
  langHooks.push(renderVillas);

  /* ---------- dive site map ---------- */
  const SITES = [
    { x: 520, y: 300, lvl: 1, depth: '2–12 m', boat: 3, en: 'Lantern Garden', ar: 'حديقة الفانوس', hEn: 'The house reef around the dome: staghorn, table corals and the fusilier school.', hAr: 'الشعاب حول القبة: مرجان قرن الأيل والمرجان الطاولي وسرب الفوزيلير.' },
    { x: 610, y: 190, lvl: 2, depth: '14–30 m', boat: 6, en: 'Shark Channel', ar: 'قناة القروش', hEn: 'A sandy channel where blacktip reef sharks patrol at dusk. Current on the turn of the tide.', hAr: 'قناة رملية تجوبها قروش الشعاب عند الغروب، مع تيار عند تبدل المد.' },
    { x: 720, y: 360, lvl: 1, depth: '6–16 m', boat: 8, en: 'Ray Sandbar', ar: 'رملة اللاسعات', hEn: 'Eagle rays glide over a wide sand patch full of garden eels.', hAr: 'لاسعات النسر تنزلق فوق رقعة رملية مليئة بثعابين الحدائق.' },
    { x: 300, y: 380, lvl: 2, depth: '10–24 m', boat: 10, en: 'Coral Cathedral', ar: 'كاتدرائية المرجان', hEn: 'Tall pinnacles with swim-throughs and sea fans as wide as a car.', hAr: 'قمم مرجانية عالية بممرات وأسماك مروحية بعرض سيارة.' },
    { x: 220, y: 140, lvl: 3, depth: '18–40 m', boat: 18, en: 'North Wall', ar: 'الجدار الشمالي', hEn: 'A wall that drops into the blue. Big pelagics, strong currents, advanced only.', hAr: 'جدار ينحدر إلى الأزرق، أسماك كبيرة وتيارات قوية، للمتقدمين فقط.' },
    { x: 470, y: 450, lvl: 1, depth: '3–9 m', boat: 5, en: 'Turtle Ledge', ar: 'رف السلاحف', hEn: 'A shallow ledge where green turtles rest. Perfect for try-dives and snorkellers.', hAr: 'رف ضحل تستريح عنده السلاحف الخضراء، مثالي للمبتدئين.' },
    { x: 820, y: 160, lvl: 3, depth: '25–38 m', boat: 20, en: 'The Old Dhow', ar: 'الداو القديم', hEn: 'A wooden cargo boat sunk on purpose in 2009, now covered in soft coral.', hAr: 'مركب خشبي أُغرق عمداً وصار مغطى بالمرجان اللين.' },
    { x: 140, y: 290, lvl: 2, depth: '8–20 m', boat: 14, en: 'Pearl Bommies', ar: 'رؤوس اللؤلؤ', hEn: 'Six coral heads in a row, each with its own resident moray.', hAr: 'ستة رؤوس مرجانية متتالية، لكل منها ثعبان موراي يسكنه.' },
  ];
  let siteSel = 0, siteF = 'all';
  const lvlTxt = (l) => [, L('Beginner', 'مبتدئ'), L('Certified', 'معتمد'), L('Advanced', 'متقدم')][l];
  function renderMap() {
    const isl = (cx, cy, rx, ry, rot) => `<g transform="translate(${cx} ${cy}) rotate(${rot})"><ellipse rx="${rx + 34}" ry="${ry + 28}" fill="#1d8fa3" opacity=".5"/><ellipse rx="${rx + 14}" ry="${ry + 10}" fill="#5fd6cf" opacity=".7"/><ellipse rx="${rx}" ry="${ry}" fill="#efdcb8"/><ellipse rx="${rx * 0.7}" ry="${ry * 0.6}" fill="#9fb27a"/></g>`;
    let g = `<svg viewBox="0 0 960 560" role="group" aria-label="${esc(L('Map of the Lujain Islands dive sites', 'خريطة مواقع الغوص في جزر لُجين'))}"><rect width="960" height="560" fill="#0a4a6e"/>`;
    for (let i = 0; i < 6; i++) g += `<ellipse cx="480" cy="300" rx="${180 + i * 90}" ry="${110 + i * 60}" fill="none" stroke="#7fe6df" stroke-opacity="${0.16 - i * 0.02}" stroke-width="2"/>`;
    g += `<path d="M560 230 C 600 200 640 160 700 110" stroke="#04192b" stroke-opacity=".5" stroke-width="40" fill="none" stroke-linecap="round"/>`;
    g += isl(420, 340, 70, 40, -12) + isl(260, 230, 40, 24, 20) + isl(780, 420, 34, 20, -30);
    g += `<path d="M470 352 L 520 300" stroke="#7a5236" stroke-width="5"/><circle cx="520" cy="300" r="10" fill="#bff7ff" stroke="#fff" stroke-width="2"/>`;
    g += `<text x="420" y="402" text-anchor="middle" fill="#04192b" font-size="15" font-weight="700" font-family="Mulish,Vazirmatn,sans-serif">${esc(L('Lujain', 'لُجين'))}</text>`;
    g += `<g transform="translate(900 60)"><circle r="22" fill="none" stroke="#eaf6f7" stroke-opacity=".5"/><path d="M0 -18 L6 0 L0 -4 L-6 0Z" fill="#eaf6f7"/><text y="40" text-anchor="middle" fill="#eaf6f7" font-size="13" font-family="Mulish,sans-serif">N</text></g>`;
    g += `<text x="24" y="540" fill="#a9c6cf" font-size="13" font-family="Mulish,Vazirmatn,sans-serif">${esc(L('Illustrative map · not for navigation', 'خريطة توضيحية · ليست للملاحة'))}</text>`;
    g += SITES.map((s, i) => { const off = siteF !== 'all' && s.lvl !== +siteF; return `<g class="pin${i === siteSel ? ' is-on' : ''}${off ? ' is-off' : ''}" data-s="${i}" tabindex="${off ? -1 : 0}" role="button" aria-pressed="${i === siteSel}" aria-label="${esc(L(s.en, s.ar) + ', ' + lvlTxt(s.lvl) + ', ' + s.depth)}"><circle class="ring" cx="${s.x}" cy="${s.y}" r="24" fill="transparent" stroke="transparent"/><circle class="pc" cx="${s.x}" cy="${s.y}" r="17"/><text x="${s.x}" y="${s.y + 5}" text-anchor="middle">${i + 1}</text></g>`; }).join('');
    $('#map').innerHTML = g + '</svg>';
    const s = SITES[siteSel];
    $('#site-card').innerHTML = `<span class="lvl">${lvlTxt(s.lvl)}</span><h3>${siteSel + 1}. ${esc(L(s.en, s.ar))}</h3><dl class="site-stats"><div><dt>${L('Depth', 'العمق')}</dt><dd>${s.depth}</dd></div><div><dt>${L('By boat', 'بالقارب')}</dt><dd>${s.boat} ${L('min', 'د')}</dd></div><div><dt>${L('Level', 'المستوى')}</dt><dd>${lvlTxt(s.lvl)}</dd></div></dl><p>${esc(L(s.hEn, s.hAr))}</p>`;
  }
  $('#map').addEventListener('click', (e) => { const p = e.target.closest('.pin'); if (p && !p.classList.contains('is-off')) { siteSel = +p.dataset.s; renderMap(); $(`.pin[data-s="${siteSel}"]`).focus(); } });
  $('#map').addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.pin')) { e.preventDefault(); e.target.closest('.pin').dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
  $$('#site-f .chip').forEach((c) => c.addEventListener('click', () => {
    siteF = c.dataset.lvl; $$('#site-f .chip').forEach((x) => x.setAttribute('aria-pressed', x === c));
    if (siteF !== 'all' && SITES[siteSel].lvl !== +siteF) siteSel = SITES.findIndex((s) => s.lvl === +siteF);
    renderMap();
  }));
  langHooks.push(renderMap);

  /* ---------- conditions ---------- */
  const MONTHS = [
    [24, 18, 25, 'cool', 'Whale sharks pass the north wall; cool, calm mornings.', 'أسماك قرش الحوت تمر قرب الجدار الشمالي، وصباحات باردة هادئة.'],
    [23, 20, 26, 'cool', 'Clearest water of the year after the winter winds.', 'أصفى مياه في السنة بعد رياح الشتاء.'],
    [24, 22, 29, 'best', 'Turtles nesting on the south beach, long visibility.', 'السلاحف تعشش على الشاطئ الجنوبي ورؤية بعيدة.'],
    [26, 24, 33, 'best', 'Warm water, flat seas: our favourite month.', 'مياه دافئة وبحر هادئ: شهرنا المفضل.'],
    [28, 22, 37, 'best', 'Eagle rays gather on the sandbar.', 'تتجمع لاسعات النسر عند الرملة.'],
    [30, 15, 40, 'hot', 'Hot days; dive early, dine late.', 'أيام حارة: اغطس باكراً وتناول العشاء متأخراً.'],
    [29, 10, 40, 'monsoon', 'Monsoon swell brings plankton and green water.', 'أمواج الموسم تجلب العوالق ومياهاً خضراء.'],
    [27, 9, 38, 'monsoon', 'Cooler upwelling; the dome is the best seat on the reef.', 'تيارات صاعدة أبرد، والقبة أفضل مقعد على الشعاب.'],
    [28, 14, 36, 'hot', 'Visibility returns; reef sharks busy at dusk.', 'تعود الرؤية وتنشط قروش الشعاب عند الغروب.'],
    [29, 20, 34, 'best', 'Warm and clear; night dives at their best.', 'دافئ وصافٍ، والغطس الليلي في أفضل حالاته.'],
    [27, 22, 30, 'best', 'Mantas visit the outer bommies some years.', 'تزور أسماك المانتا الرؤوس الخارجية في بعض السنوات.'],
    [25, 20, 27, 'cool', 'Cool evenings; sunset sitting is our busiest.', 'أمسيات باردة، وموعد الغروب هو الأكثر طلباً.'],
  ];
  const SEASON = { best: ['Best season', 'أفضل موسم'], cool: ['Cool season', 'موسم معتدل'], hot: ['Hot season', 'موسم حار'], monsoon: ['Monsoon swell', 'موسم الأمواج'] };
  let mo = today.getMonth();
  const mName = (i, s) => new Date(2026, i, 1).toLocaleDateString(ar() ? 'ar-OM' : 'en-GB', { month: s || 'short' });
  function renderCond() {
    $('#months').innerHTML = MONTHS.map((m, i) => `<button type="button" class="mo" role="radio" aria-checked="${i === mo}" tabindex="${i === mo ? 0 : -1}" data-m="${i}" aria-label="${esc(mName(i, 'long'))}">${esc(mName(i))}</button>`).join('');
    const m = MONTHS[mo];
    $('#cond-stats').innerHTML = `<dl class="cs"><dt>${L('Water', 'الماء')}</dt><dd>${m[0]}°<small>C</small></dd></dl><dl class="cs"><dt>${L('Visibility', 'الرؤية')}</dt><dd>${m[1]}<small> m</small></dd></dl><dl class="cs"><dt>${L('Air, afternoon', 'الهواء عصراً')}</dt><dd>${m[2]}°<small>C</small></dd></dl><dl class="cs"><dt>${L('Wetsuit', 'البدلة')}</dt><dd>${m[0] < 26 ? '5' : m[0] < 28 ? '3' : '1'}<small> mm</small></dd></dl><dl class="cs cs-wide"><dt>${esc(mName(mo, 'long'))}</dt><dd><span class="season">${L(...SEASON[m[3]])}</span><br>${esc(L(m[4], m[5]))}</dd></dl>`;
    const W = 560, H = 230, x = (i) => 30 + i * ((W - 50) / 11), yT = (t) => 190 - (t - 20) * 13, yV = (v) => 190 - v * 6.2;
    let svg = `<h3 id="cc-h">${L('Water temperature and visibility through the year', 'حرارة الماء والرؤية على مدار السنة')}</h3><svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="cc-h" aria-describedby="cc-d"><desc id="cc-d">${esc(MONTHS.map((mm, i) => mName(i) + ' ' + mm[0] + '°C, ' + mm[1] + ' m').join('; '))}</desc>`;
    MONTHS.forEach((mm, i) => { svg += `<rect x="${x(i) - 13}" y="${yV(mm[1])}" width="26" height="${190 - yV(mm[1])}" rx="5" fill="${i === mo ? '#2ec4c0' : '#cfe7e6'}"/>`; });
    svg += `<path d="${MONTHS.map((mm, i) => (i ? 'L' : 'M') + x(i) + ' ' + yT(mm[0])).join(' ')}" fill="none" stroke="#e07b3c" stroke-width="3"/>`;
    MONTHS.forEach((mm, i) => { svg += `<circle cx="${x(i)}" cy="${yT(mm[0])}" r="${i === mo ? 7 : 4}" fill="${i === mo ? '#e07b3c' : '#fff'}" stroke="#e07b3c" stroke-width="2.5"/><text class="x" x="${x(i)}" y="${H - 18}" text-anchor="middle">${esc(mName(i).slice(0, ar() ? 6 : 1))}</text>`; });
    svg += `<text class="x" x="${W - 8}" y="16" text-anchor="end">● ${L('water °C', 'الماء °م')}   ▮ ${L('visibility m', 'الرؤية م')}</text></svg>`;
    $('#cond-chart').innerHTML = svg;
  }
  $('#months').addEventListener('click', (e) => { const b = e.target.closest('.mo'); if (b) { mo = +b.dataset.m; renderCond(); $(`.mo[data-m="${mo}"]`).focus(); } });
  $('#months').addEventListener('keydown', (e) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return; e.preventDefault(); mo = (mo + (ar() ? -k : k) + 12) % 12; renderCond(); $(`.mo[data-m="${mo}"]`).focus(); });
  langHooks.push(renderCond);

  /* ---------- go ---------- */
  if (qs.get('lang') === 'ar') lang = 'ar';
  applyLang(); onScroll(); show(); syncSeat();
  if (LR.gl === false) { gl = false; html.classList.add('no-gl'); setStepped(true); show(); }
  else if (LR.gl === true) gl = true;
})();

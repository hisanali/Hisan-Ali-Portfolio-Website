/* Dawwar: everything the visitor does. Shaping the clay, the collapse when it leans too far, glazing and
   firing, the measurements, the shelf of shapes, the booking form and the English/Arabic switch.
   wheel.js only draws what this file decides. */
(() => {
  const pot = window.DawwarPot;
  const state = window.Dawwar = { stage: 'wet', glaze: 'celadon', flop: 0, fireT: 0, risk: 0, brush: { on: false, t: 0.5 }, gl: null, pick: null };
  const $ = (id) => document.getElementById(id);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = $('stage'), bench = $('bench'), flat = $('flat');

  /* words */
  const EN = {
    kCup: 'A cup', kBowl: 'A bowl', kDish: 'A dish', kVase: 'A vase', kBottle: 'A bottle', kJar: 'A jar', kTall: 'A tall cylinder',
    size: '{h} cm tall · {w} cm wide', holdsMl: 'Holds about {v} ml', holdsL: 'Holds about {v} litres', clay: '{g} g of clay',
    firedSize: 'Out of the kiln: {h} cm tall', glazed: 'Glazed in {glaze}',
    warn: 'Careful. The wall is leaning out further than wet clay can hold.',
    gCeladon: 'Celadon', gCobalt: 'Cobalt dip', gTurquoise: 'Turquoise', gTenmoku: 'Tenmoku', gShino: 'Shino', gSaffron: 'Saffron dip',
    sCylinder: 'Cylinder', sBowl: 'Bowl', sCup: 'Cup', sVase: 'Vase', sJar: 'Jar', sBottle: 'Bottle',
    putOn: 'Put it on the wheel', pieceSize: '{h} cm · {glaze}', cm: '{v} cm', hintTouch: 'Hold the clay, then drag sideways to shape it. Pull the rim up to make it taller.',
    mine: '{kind}, {h} cm tall, glazed in {glaze}. We will have a photo of it at your wheel.',
    errName: 'Please tell us your name.', errDate: 'Please choose a date.', errPast: 'Please choose a date from tomorrow onward.', errMonday: 'We are closed on Mondays. Please choose another day.',
    done: '{name}, we are holding {people} for the {cls} on {date} at {time}. Reference {ref}. Total OMR {total}, paid at the studio.',
    donePot: 'Your pot is noted on the booking.', person: '1 place', people: '{n} places', toAr: 'Switch language to Arabic', toEn: 'Switch language to English', aMenu: 'Open the menu',
  };
  let lang = 'en';
  const fixed = {}; // English text of every marked element, read from the page once
  const t = (key, vars) => {
    const table = lang === 'ar' ? (window.DAWWAR_AR || {}) : EN;
    let text = table[key] ?? EN[key] ?? fixed[key] ?? key;
    if (vars) Object.keys(vars).forEach((k) => { text = text.replace(`{${k}}`, vars[k]); });
    return text;
  };
  document.querySelectorAll('[data-i]').forEach((el) => { if (!(el.dataset.i in fixed)) fixed[el.dataset.i] = el.innerHTML; });
  const cap = (id) => id.charAt(0).toUpperCase() + id.slice(1);
  const num = (v, d = 1) => v.toFixed(d);
  const coarse = matchMedia('(pointer: coarse)').matches;

  /* glaze swatches */
  const glazeRow = $('glazes');
  pot.GLAZES.forEach((g) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.glaze = g.id;
    b.innerHTML = `<i style="background:linear-gradient(${g.top} ${Math.round((1 - g.dip) * 100)}%, ${g.body} ${Math.round((1 - g.dip) * 100)}%)"></i>`;
    b.addEventListener('click', () => { state.glaze = g.id; sync(); });
    glazeRow.append(b);
  });

  /* the shelf of shapes to try */
  const shelf = $('shelf');
  const PIECES = [['cup', 'saffron'], ['bowl', 'celadon'], ['jar', 'tenmoku'], ['vase', 'cobalt'], ['bottle', 'turquoise'], ['cylinder', 'shino']];
  PIECES.forEach(([shape, glaze]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'piece'; b.dataset.shape = shape; b.dataset.glaze = glaze;
    b.innerHTML = '<canvas width="300" height="300" aria-hidden="true"></canvas><b></b><span></span><u></u>';
    pot.paint(b.firstChild.getContext('2d'), 300, 300, { shape, glaze, wheel: false, fit: { h: 19, r: 9 }, base: 0.93 });
    b.addEventListener('click', () => { load(shape); state.glaze = glaze; sync(); $('wheel').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); });
    shelf.append(b);
  });

  /* state changes */
  const load = (shape) => { pot.load(shape); state.stage = 'wet'; state.flop = 0; state.fireT = 0; over = 0; sync(); };
  const fire = () => {
    if (state.stage !== 'wet') return;
    state.stage = 'firing'; state.fireT = 0; state.brush.on = false; drag = null;
    sync();
  };
  const flopNow = () => { state.stage = 'flopped'; state.brush.on = false; drag = null; sync(); };

  const sliders = { height: $('s-height'), belly: $('s-belly'), rim: $('s-rim') };
  sliders.height.addEventListener('input', () => { if (state.stage === 'wet') { pot.setHeight(Number(sliders.height.value)); used(); } });
  sliders.belly.addEventListener('input', () => { if (state.stage === 'wet') { pot.pull(0.45, Number(sliders.belly.value) / 2, 0.95); used(); } });
  sliders.rim.addEventListener('input', () => { if (state.stage === 'wet') { pot.pull(1, Number(sliders.rim.value) / 2, 0.95); used(); } });
  $('shapes-row').addEventListener('click', (event) => { const b = event.target.closest('[data-shape]'); if (b) load(b.dataset.shape); });
  $('fire').addEventListener('click', fire);
  [$('again'), $('again-flop'), $('another')].forEach((b) => b.addEventListener('click', () => { load('cylinder'); $('fire').focus({ preventScroll: true }); }));
  const used = () => stage.classList.add('is-used');

  /* the readout and every control, brought in line with the state */
  let shown = -1, shownKey = '';
  const sync = () => { shown = -1; };
  const refresh = () => {
    const key = `${pot.version}|${state.stage}|${state.glaze}|${lang}`;
    if (key === shownKey) return;
    shownKey = key; shown = pot.version;
    const m = pot.measure(), fired = state.stage === 'fired', glazeName = t(`g${cap(state.glaze)}`);
    $('read-kind').textContent = t(`k${cap(m.kind)}`);
    $('read-size').textContent = fired ? t('firedSize', { h: num(m.fired) }) : t('size', { h: num(m.height), w: num(m.wide) });
    $('read-holds').textContent = m.holds >= 1000 ? t('holdsL', { v: num(m.holds * (fired ? 0.68 : 1) / 1000) }) : t('holdsMl', { v: Math.round(m.holds * (fired ? 0.68 : 1) / 10) * 10 });
    $('read-extra').textContent = fired ? t('glazed', { glaze: glazeName }) : t('clay', { g: Math.round(m.clay / 10) * 10 });
    $('glaze-name').textContent = glazeName;
    glazeRow.querySelectorAll('button').forEach((b) => { const on = b.dataset.glaze === state.glaze; b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', t(`g${cap(b.dataset.glaze)}`)); });
    document.querySelectorAll('#shapes-row [data-shape]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.shape === pot.shape)));
    const set = (name, value) => { const el = sliders[name]; if (document.activeElement !== el) el.value = value; $(`o-${name}`).textContent = t('cm', { v: num(Number(value), value % 1 ? 1 : 0) }); };
    set('height', Math.round(pot.h * 2) / 2);
    set('belly', Math.round(pot.radiusAt(0.45) * 4) / 2);
    set('rim', Math.round(pot.r[pot.RINGS - 1] * 4) / 2);
    stage.classList.toggle('is-firing', state.stage === 'firing');
    stage.classList.toggle('is-fired', fired);
    stage.classList.toggle('is-flopped', state.stage === 'flopped');
    bench.classList.toggle('is-locked', state.stage !== 'wet');
    $('acts-wet').hidden = fired; $('acts-fired').hidden = !fired;
    $('fire').disabled = state.stage !== 'wet';
    $('flop').hidden = state.stage !== 'flopped';
    shelf.querySelectorAll('.piece').forEach((b) => {
      const s = pot.SHAPES[b.dataset.shape];
      b.children[1].textContent = t(`s${cap(b.dataset.shape)}`);
      b.children[2].textContent = t('pieceSize', { h: num(s.h * 0.88, 0), glaze: t(`g${cap(b.dataset.glaze)}`) });
      b.children[3].textContent = t('putOn');
    });
    if (fired) keepPot(m, glazeName);
    if (state.gl === false) drawFlat();
  };

  /* without WebGL: the same pot, drawn flat */
  let flatFit = null;
  const drawFlat = () => {
    const box = stage.getBoundingClientRect(), ratio = Math.min(devicePixelRatio || 1, 2);
    if (!box.width) return;
    if (flat.width !== Math.round(box.width * ratio)) { flat.width = Math.round(box.width * ratio); flat.height = Math.round(box.height * ratio); }
    const lit = state.stage === 'fired' || (state.stage === 'firing' && state.fireT > 0.5);
    flatFit = pot.paint(flat.getContext('2d'), flat.width, flat.height, { glaze: lit ? state.glaze : null, flop: state.flop, fit: { h: 30, r: 15 }, base: 0.8 });
    flatFit.ratio = ratio;
  };
  const pick = (x, y) => {
    if (state.gl && state.pick) return state.pick(x, y);
    if (!flatFit) return null;
    const box = flat.getBoundingClientRect(), px = (x - box.left) * flatFit.ratio, py = (y - box.top) * flatFit.ratio;
    const cm = (flatFit.base - py) / flatFit.scale;
    return { t: cm / pot.h, y: cm, radius: Math.abs(px - flatFit.cx) / flatFit.scale };
  };
  addEventListener('dawwar:gl', () => { shownKey = ''; });
  setTimeout(() => { if (state.gl === null) { state.gl = false; document.documentElement.classList.add('no-gl'); shownKey = ''; } }, 4000);
  new ResizeObserver(() => { if (state.gl === false) drawFlat(); }).observe(stage);

  /* hands on the clay */
  let drag = null, downAt = 0, locked = false, lastHit = null;
  const onClay = (hit) => hit && hit.t > -0.2 && hit.t < 1.3 && hit.radius < 15;
  stage.addEventListener('pointerdown', (event) => {
    if (state.stage !== 'wet' || event.button || event.target.closest('button, a')) return;
    const hit = pick(event.clientX, event.clientY);
    if (!onClay(hit)) return;
    drag = { rim: hit.t > 0.86 }; lastHit = hit; downAt = performance.now();
    state.brush.on = true; state.brush.t = hit.t;
    stage.setPointerCapture(event.pointerId);
    stage.classList.add('is-held');
    if (event.pointerType === 'mouse') event.preventDefault();
  });
  stage.addEventListener('pointermove', (event) => {
    if (state.stage !== 'wet') return;
    const hit = pick(event.clientX, event.clientY);
    if (drag) { if (hit) lastHit = hit; return; }
    if (event.pointerType === 'mouse') { state.brush.on = Boolean(onClay(hit) && Math.abs(hit.radius - pot.radiusAt(hit.t)) < 3.5 && hit.t < 1.12 && hit.t > -0.05); if (hit) state.brush.t = hit.t; }
  });
  const letGo = (event) => {
    if (!drag) return;
    drag = null; locked = false; state.brush.on = false;
    stage.classList.remove('is-held');
    if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
  };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((name) => stage.addEventListener(name, letGo));
  stage.addEventListener('pointerleave', () => { if (!drag) state.brush.on = false; });
  // on a touch screen a quick swipe scrolls the page; holding the clay for a moment takes hold of it
  stage.addEventListener('touchmove', (event) => {
    if (!drag) return;
    if (locked || performance.now() - downAt > 130) { locked = true; if (event.cancelable) event.preventDefault(); }
  }, { passive: false });

  /* the clock: pulling, the lean toward collapse, the firing */
  let last = performance.now(), over = 0, riskFor = -1;
  const tick = (now) => {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (drag && lastHit && state.stage === 'wet') {
      const rate = 1 - Math.exp(-dt * 9);
      if (drag.rim) { pot.setHeight(pot.h + (lastHit.y - pot.h) * rate); pot.pull(1, lastHit.radius, rate); state.brush.t = 1; }
      else { const at = Math.max(0, Math.min(1, lastHit.t)); pot.pull(at, lastHit.radius, rate); state.brush.t = at; }
      used();
    }
    if (riskFor !== pot.version) { state.risk = pot.risk(); riskFor = pot.version; }
    if (state.stage === 'wet') {
      const warn = $('warn'), near = state.risk > 0.7;
      if (warn.hidden === near) { warn.hidden = !near; warn.textContent = near ? t('warn') : ''; }
      over = state.risk >= 1 ? over + dt : 0;
      if (over > 0.45) flopNow();
    } else if (!$('warn').hidden) $('warn').hidden = true;
    if (state.stage === 'flopped' && state.flop < 1) { state.flop = still ? 1 : Math.min(1, state.flop + dt / 0.55); if (state.gl === false) drawFlat(); }
    if (state.stage === 'firing') {
      const before = state.fireT;
      state.fireT = still ? 1 : Math.min(1, state.fireT + dt / 2.8);
      if (state.gl === false && before < 0.5 && state.fireT >= 0.5) drawFlat();
      if (state.fireT >= 1) { state.stage = 'fired'; sync(); }
    }
    if (shown !== pot.version) refresh();
  };

  /* the pot goes onto the booking */
  let mine = null;
  const keepPot = (m, glazeName) => {
    mine = { kind: t(`k${cap(m.kind)}`), h: num(m.fired), glaze: glazeName };
    $('mine').hidden = false;
    $('mine-text').textContent = t('mine', mine);
    pot.paint($('mine-pic').getContext('2d'), 220, 220, { glaze: state.glaze, wheel: false, fit: { h: Math.max(pot.h, 12), r: 13 }, base: 0.9 });
  };
  $('mine-drop').addEventListener('click', () => { mine = null; $('mine').hidden = true; });

  /* booking */
  const CLASSES = { taster: { price: 14, min: 1, max: 6 }, course: { price: 52, min: 1, max: 6 }, kids: { price: 9, min: 1, max: 6 }, pair: { price: 16, min: 2, max: 2 } };
  const form = $('form'), fClass = $('f-class'), fPeople = $('f-people'), fDate = $('f-date'), fName = $('f-name');
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  fDate.min = iso(tomorrow);
  const people = () => { const c = CLASSES[fClass.value]; return Math.max(c.min, Math.min(c.max, Math.round(Number(fPeople.value)) || c.min)); };
  const total = () => {
    const c = CLASSES[fClass.value];
    fPeople.min = c.min; fPeople.max = c.max;
    if (Number(fPeople.value) < c.min || Number(fPeople.value) > c.max) fPeople.value = people();
    $('total').textContent = `OMR ${c.price * people()}`;
  };
  [fClass, fPeople].forEach((el) => el.addEventListener('input', total));
  document.querySelectorAll('[data-pick]').forEach((a) => a.addEventListener('click', () => { fClass.value = a.dataset.pick; total(); }));
  const fail = (key, field) => { const e = $('err'); e.hidden = false; e.textContent = t(key); field.focus(); };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    $('err').hidden = true;
    if (!fName.value.trim()) return fail('errName', fName);
    if (!fDate.value) return fail('errDate', fDate);
    const day = new Date(`${fDate.value}T12:00:00`);
    if (fDate.value < fDate.min) return fail('errPast', fDate);
    if (day.getDay() === 1) return fail('errMonday', fDate);
    const n = people(), ref = `DW-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const date = day.toLocaleDateString(lang === 'ar' ? 'ar-OM-u-nu-latn' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    $('done-text').textContent = `${t('done', { name: fName.value.trim(), people: n === 1 ? t('person') : t('people', { n }), cls: fClass.selectedOptions[0].textContent, date, time: $('f-time').value, ref, total: CLASSES[fClass.value].price * n })}${mine ? ` ${t('donePot')}` : ''}`;
    form.hidden = true; $('done').hidden = false; $('done').focus();
    return undefined;
  });
  $('done-back').addEventListener('click', () => { $('done').hidden = true; form.hidden = false; fName.focus(); });
  total();

  /* menu and language */
  const burger = $('burger'), nav = $('nav');
  burger.addEventListener('click', () => { const open = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); });
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); } });
  const speak = () => {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i]').forEach((el) => { el.innerHTML = t(el.dataset.i); });
    document.querySelectorAll('[data-ia]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.ia)));
    $('lang-t').textContent = lang === 'ar' ? 'English' : 'العربية'; $('lang-t').lang = lang === 'ar' ? 'en' : 'ar';
    $('lang').setAttribute('aria-label', t(lang === 'ar' ? 'toEn' : 'toAr'));
    if (coarse) document.querySelector('#touch span').textContent = t('hintTouch');
    if (!$('warn').hidden) $('warn').textContent = t('warn');
    shownKey = ''; sync();
  };
  $('lang').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; speak(); });
  if (new URLSearchParams(location.search).get('lang') === 'ar') lang = 'ar';
  if (lang === 'ar' || coarse) speak();

  requestAnimationFrame(tick);
})();

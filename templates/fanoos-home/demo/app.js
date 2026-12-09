/* Fanoos Home: the app state and every control.
   window.Fanoos is the one state object. house.js draws it in 3D; this file owns it, runs the
   little simulation (room temperatures, power, solar, automations, the gate bell) and keeps the
   panels in step. Without WebGL this file also draws the flat plan. Nothing is ever sent. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const fmtHour = (h) => { const m = Math.round((h % 24) * 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
  const kw = (w) => `${(w / 1000).toFixed(w < 10000 ? 1 : 0)} kW`;
  const omr = (v) => `OMR ${v.toFixed(3)}`;

  /* ---------- state ---------- */
  const room = (id, name, x, z, w, d, extra = {}) => ({ id, name, x, z, w, d, light: { on: false, dim: 80, warm: 70 }, ac: { on: false, set: 24 }, hasAc: true, hasTv: false, tv: false, temp: 25, ...extra });
  const rooms = [
    room('majlis', 'Majlis', 0, 0, 6, 5),
    room('living', 'Living room', 6, 0, 6, 5, { hasTv: true }),
    room('kitchen', 'Kitchen', 12, 0, 4, 5),
    room('master', 'Main bedroom', 0, 5, 6, 6, { hasTv: true }),
    room('kids', 'Kids room', 6, 5, 5, 6),
    room('bath', 'Bathroom', 11, 5, 5, 3, { hasAc: false }),
    room('study', 'Study', 11, 8, 5, 3),
  ];
  const byId = Object.fromEntries(rooms.map((r) => [r.id, r]));

  const muscatNow = () => { const d = new Date(); return ((d.getUTCHours() + 4) % 24) + d.getUTCMinutes() / 60; };
  const monthNow = new Date(Date.now() + 4 * 3600e3).getUTCMonth();

  const F = window.Fanoos = {
    rooms,
    selected: null,
    hour: Math.round(muscatNow() * 4) / 4,
    live: true,
    season: monthNow >= 3 && monthNow <= 9 ? 'summer' : 'winter',
    pool: { light: false, colour: '#6cc3c8', pump: false },
    garden: { on: false },
    gateOpen: false,
    security: { mode: 'off', locks: [{ id: 'front', name: 'Front door', locked: true }, { id: 'kitchen', name: 'Kitchen door', locked: true }, { id: 'store', name: 'Garden store', locked: false }] },
    autos: { garden: true, precool: true, sunoff: false, pump: true },
    gl: null,
    onSelect: [],
    onView: [],
    select(id) {
      F.selected = id && byId[id] ? id : null;
      F.onSelect.forEach((fn) => fn(F.selected));
      render();
    },
    sun() { return F.season === 'summer' ? { rise: 5.45, set: 18.95, peak: 0.97 } : { rise: 6.75, set: 17.68, peak: 0.7 }; },
    sunAt(h) {
      const { rise, set, peak } = F.sun();
      const p = (h - rise) / (set - rise);
      return { el: p > 0 && p < 1 ? Math.sin(Math.PI * p) * peak : 0, az: Math.PI * clamp(p, 0, 1) };
    },
    darkness(h) {
      const { rise, set } = F.sun();
      const a = clamp((rise + 0.45 - h) / 0.9, 0, 1), b = clamp((h - (set - 0.45)) / 0.9, 0, 1);
      return Math.max(a, b);
    },
    outTemp(h) {
      const [base, amp] = F.season === 'summer' ? [37.5, 6] : [23.5, 4];
      return base + amp * Math.cos((2 * Math.PI * (h - 15)) / 24);
    },
  };

  /* starting picture: an evening at home */
  const setStart = () => {
    const evening = F.darkness(F.hour) > 0.3;
    Object.assign(byId.majlis.light, { on: evening, dim: 70, warm: 80 });
    Object.assign(byId.living.light, { on: true, dim: 65, warm: 72 });
    Object.assign(byId.kitchen.light, { on: evening, dim: 100, warm: 35 });
    Object.assign(byId.kids.light, { on: evening, dim: 55, warm: 60 });
    byId.living.tv = evening;
    byId.living.ac.on = true; byId.living.ac.set = 23;
    byId.master.ac.on = F.season === 'summer'; byId.master.ac.set = 24;
    byId.kids.ac.on = F.season === 'summer';
    F.garden.on = evening;
    F.pool.light = evening;
    F.pool.pump = F.hour > 10 && F.hour < 15;
    const free = freeTemp(F.hour);
    rooms.forEach((r) => { r.temp = r.ac.on ? r.ac.set + 0.6 : free + (Math.random() - 0.5); });
  };
  function freeTemp(h) { return F.outTemp(h) * 0.42 + (F.season === 'summer' ? 17 : 13.5); }

  /* ---------- power ---------- */
  const devices = () => {
    const out = F.outTemp(F.hour);
    const list = [{ name: 'Fridge, router and standby', w: 360 }];
    for (const r of rooms) {
      if (r.light.on) list.push({ name: `${r.name} lights`, w: 8 + 52 * (r.light.dim / 100), room: r.id });
      if (r.hasAc && r.ac.on) list.push({ name: `${r.name} AC`, w: acWatts(r, out), room: r.id, ac: true });
      if (r.tv) list.push({ name: `${r.name} TV`, w: 120, room: r.id });
    }
    if (F.pool.pump) list.push({ name: 'Pool pump', w: 1100 });
    if (F.pool.light) list.push({ name: 'Pool light', w: 60 });
    if (F.garden.on) list.push({ name: 'Garden lights', w: 90 });
    return list;
  };
  const acWatts = (r, out, set = r.ac.set) => 1900 * clamp((out - set + 3) / 14, 0.18, 1.15) * (r.w * r.d > 26 ? 1.15 : 0.85);
  const load = () => devices().reduce((s, d) => s + d.w, 0);
  const solarAt = (h) => 6200 * Math.pow(F.sunAt(h).el, 1.25) * 0.86;

  /* what a normal day looked like before now, for the chart */
  const typical = (h) => {
    const dark = F.darkness(h), out = F.outTemp(h), summer = F.season === 'summer';
    let w = 360;
    if (h >= 5.5 && h < 7.5) w += 3 * 45;
    if (h >= 17.5 && h < 23.5) w += 5 * 45 * Math.max(dark, 0.3) + 120;
    const units = summer ? (h >= 22 || h < 7 ? 2 : h >= 13 ? 3 : 2) : (h >= 22 || h < 6 ? 1 : h >= 13 && h < 17 ? 1 : 0);
    w += units * 1900 * clamp((out - 23.5 + 3) / 14, 0.18, 1.15);
    if (h >= 10 && h < 15) w += 1100;
    if (h >= 6 && h < 6.6) w += 1800; // kettle and water heater
    if (h >= 12.5 && h < 13.5) w += 1400; // lunch on the hob
    return w;
  };

  /* ---------- simulation tick ---------- */
  let lastHour = F.hour;
  const crossed = (at) => {
    const a = lastHour, b = F.hour;
    if (a === b) return false;
    const step = (b - a + 24) % 24;
    if (step > 1.5) return false; // a big jump on the slider is not a day passing
    return a < b ? a < at && b >= at : a < at || b >= at;
  };
  const automations = () => {
    const { rise, set } = F.sun();
    if (F.autos.garden && crossed(set - 0.1)) { F.garden.on = true; F.pool.light = true; toast('Sunset: garden and pool lights on'); }
    if (F.autos.garden && crossed(rise + 0.3)) { F.garden.on = false; F.pool.light = false; toast('Morning: garden lights off'); }
    if (F.autos.precool && crossed(21.5)) { for (const id of ['master', 'kids']) Object.assign(byId[id].ac, { on: true, set: 24 }); toast('21:30 · cooling the bedrooms before bed'); }
    if (F.autos.sunoff && crossed(rise + 0.6)) { rooms.forEach((r) => (r.light.on = false)); toast('Bright outside: lights off'); }
    if (F.autos.pump && crossed(10)) { F.pool.pump = true; toast('10:00 · pool pump on, running on solar'); }
    if (F.autos.pump && crossed(15)) { F.pool.pump = false; toast('15:00 · pool pump off'); }
    lastHour = F.hour;
  };
  const tick = (seconds) => {
    const free = freeTemp(F.hour);
    for (const r of rooms) {
      const target = r.hasAc && r.ac.on ? r.ac.set : free;
      const rate = r.hasAc && r.ac.on ? 0.05 : 0.012;
      r.temp += (target - r.temp) * (1 - Math.pow(1 - rate, seconds));
    }
  };

  /* ---------- the time of day ---------- */
  const hourIn = $('#hour'), hourOut = $('#hour-o'), playBtn = $('#play');
  let playing = false, playRaf = 0, prevT = 0;
  const setHour = (h, live = false) => {
    F.hour = ((h % 24) + 24) % 24;
    F.live = live;
    automations();
    render();
  };
  hourIn.addEventListener('input', () => { stopPlay(); setHour(+hourIn.value); });
  $('#now').addEventListener('click', () => { stopPlay(); setHour(Math.round(muscatNow() * 4) / 4, true); });
  const playStep = (t) => {
    if (!playing) return;
    const dt = prevT ? Math.min(0.1, (t - prevT) / 1000) : 0;
    prevT = t;
    setHour(F.hour + dt * 0.9);
    tick(dt * 40);
    playRaf = requestAnimationFrame(playStep);
  };
  function stopPlay() { playing = false; cancelAnimationFrame(playRaf); playBtn.setAttribute('aria-pressed', 'false'); playBtn.setAttribute('aria-label', 'Play the day'); }
  playBtn.addEventListener('click', () => {
    if (playing) return stopPlay();
    playing = true; prevT = 0;
    playBtn.setAttribute('aria-pressed', 'true'); playBtn.setAttribute('aria-label', 'Pause the day');
    playRaf = requestAnimationFrame(playStep);
  });
  $$('.season button').forEach((b) => b.addEventListener('click', () => {
    F.season = b.dataset.season;
    toast(F.season === 'summer' ? 'July: 44° by three in the afternoon. Watch the ACs earn their keep.' : 'December: cool mornings, soft afternoons, windows open.');
    render();
  }));

  /* ---------- tabs ---------- */
  const tabs = $$('[role="tab"]');
  const showTab = (name, focus = false) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === name;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
      $(`#v-${t.dataset.tab}`).hidden = !on;
    });
    document.body.dataset.tab = name;
    if (name === 'security') F.onView.forEach((fn) => fn('gate'));
    else if (name === 'energy') F.onView.forEach((fn) => fn('energy'));
    else if (F.selected) F.onSelect.forEach((fn) => fn(F.selected));
    else F.onView.forEach((fn) => fn('home'));
    if (name === 'security') $('#sec-dot').hidden = true;
    render();
    if (innerWidth < 900) $('.panel').scrollTo({ top: 0 });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showTab(t.dataset.tab));
    t.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      showTab(tabs[(i + step + tabs.length) % tabs.length].dataset.tab, true);
    });
  });

  /* ---------- home: the selected room ---------- */
  const sw = (el, on) => { el.setAttribute('aria-checked', String(on)); };
  const sel = () => byId[F.selected];
  $('#c-light').addEventListener('click', () => { const r = sel(); if (r) { r.light.on = !r.light.on; render(); } });
  $('#c-dim').addEventListener('input', (e) => { const r = sel(); if (r) { r.light.dim = +e.target.value; r.light.on = true; render(); } });
  $('#c-warm').addEventListener('input', (e) => { const r = sel(); if (r) { r.light.warm = +e.target.value; r.light.on = true; render(); } });
  $('#c-ac').addEventListener('click', () => { const r = sel(); if (r) { r.ac.on = !r.ac.on; render(); } });
  $('#c-down').addEventListener('click', () => { const r = sel(); if (r) { r.ac.set = clamp(r.ac.set - 1, 16, 30); r.ac.on = true; render(); } });
  $('#c-up').addEventListener('click', () => { const r = sel(); if (r) { r.ac.set = clamp(r.ac.set + 1, 16, 30); r.ac.on = true; render(); } });
  $('#c-tv').addEventListener('click', () => { const r = sel(); if (r) { r.tv = !r.tv; render(); } });
  /* the thermostat dial: 16° to 30° over 270 degrees; drag round it or use the arrow keys */
  const dial = $('#c-dial'), knob = $('#knob');
  {
    const NS = 'http://www.w3.org/2000/svg', svg = dial.querySelector('.ticks');
    for (let t = 16; t <= 30; t++) {
      const a = (-135 + ((t - 16) / 14) * 270) * Math.PI / 180, r1 = t % 2 ? 52 : 49, r2 = 57;
      const l = document.createElementNS(NS, 'line');
      Object.entries({ x1: 60 + Math.sin(a) * r1, y1: 60 - Math.cos(a) * r1, x2: 60 + Math.sin(a) * r2, y2: 60 - Math.cos(a) * r2, 'data-t': t }).forEach(([k, v]) => l.setAttribute(k, v));
      svg.append(l);
    }
  }
  function setDial(r) {
    const deg = -135 + ((r.ac.set - 16) / 14) * 270;
    knob.style.transform = `rotate(${deg}deg)`;
    dial.setAttribute('aria-valuenow', r.ac.set);
    dial.setAttribute('aria-valuetext', `${r.ac.set} degrees${r.ac.on ? '' : ', AC off'}`);
    dial.classList.toggle('off', !r.ac.on);
    dial.querySelectorAll('line').forEach((l) => l.classList.toggle('lit', r.ac.on && +l.dataset.t <= r.ac.set));
  }
  const dialTo = (e) => {
    const r = sel(); if (!r) return;
    const box = dial.getBoundingClientRect();
    let a = Math.atan2(e.clientX - (box.left + box.width / 2), -(e.clientY - (box.top + box.height / 2))) * 180 / Math.PI;
    a = clamp(a, -135, 135);
    const t = Math.round(16 + ((a + 135) / 270) * 14);
    if (t !== r.ac.set || !r.ac.on) { r.ac.set = t; r.ac.on = true; render(); }
  };
  dial.addEventListener('pointerdown', (e) => { dial.setPointerCapture(e.pointerId); dialTo(e); });
  dial.addEventListener('pointermove', (e) => { if (dial.hasPointerCapture(e.pointerId)) dialTo(e); });
  dial.addEventListener('keydown', (e) => {
    const r = sel(); if (!r) return;
    const step = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault(); r.ac.set = clamp(r.ac.set + step, 16, 30); r.ac.on = true; render();
  });
  $('#rc-close').addEventListener('click', () => F.select(null));
  $('#whole').addEventListener('click', () => F.select(null));
  $('#all-off').addEventListener('click', () => { stagger(rooms.filter((r) => r.light.on).map((r) => () => { r.light.on = false; })); toast('All lights off'); });
  $('#ac-off').addEventListener('click', () => { stagger(rooms.filter((r) => r.ac.on).map((r) => () => { r.ac.on = false; })); toast('All ACs off'); });

  const roomList = $('#rooms');
  rooms.forEach((r) => {
    const li = document.createElement('li');
    li.dataset.room = r.id;
    li.innerHTML = `<button type="button" class="r-open"><b></b><span></span></button><button type="button" class="r-lamp" role="switch" aria-checked="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/></svg></button>`;
    li.querySelector('b').textContent = r.name;
    li.querySelector('.r-lamp').setAttribute('aria-label', `${r.name} lights`);
    li.querySelector('.r-open').addEventListener('click', () => { F.select(r.id); if (innerWidth < 900) $('#room-card').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); });
    li.querySelector('.r-lamp').addEventListener('click', () => { r.light.on = !r.light.on; render(); });
    roomList.append(li);
  });

  /* outside */
  const poolColours = [['#6cc3c8', 'Lagoon'], ['#9d8fd6', 'Lilac'], ['#e39aa3', 'Rose'], ['#e8b04f', 'Lantern'], ['#9fc48c', 'Sage']];
  const pc = $('#pool-colours');
  poolColours.forEach(([c, n]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'radio'); b.style.setProperty('--c', c); b.setAttribute('aria-label', n); b.dataset.c = c;
    b.addEventListener('click', () => { F.pool.colour = c; F.pool.light = true; render(); });
    pc.append(b);
  });
  $('#c-pool').addEventListener('click', () => { F.pool.light = !F.pool.light; render(); });
  $('#c-pump').addEventListener('change', (e) => { F.pool.pump = e.target.checked; render(); });
  $('#c-garden').addEventListener('click', () => { F.garden.on = !F.garden.on; render(); });
  let gateTimer = 0;
  const setGate = (open, why) => {
    F.gateOpen = open;
    clearTimeout(gateTimer);
    if (open) gateTimer = setTimeout(() => { F.gateOpen = false; log('Gate closed by itself after 40 seconds'); render(); }, 9000);
    log(why || (open ? 'Gate opened from the app' : 'Gate closed from the app'));
    render();
  };
  $('#c-gate').addEventListener('click', () => { setGate(!F.gateOpen); F.onView.forEach((fn) => fn('gate')); });

  /* ---------- scenes ---------- */
  function stagger(steps, gap = 140) {
    if (still) { steps.forEach((s) => s()); render(); return; }
    steps.forEach((s, i) => setTimeout(() => { s(); render(); }, i * gap));
  }
  const L = (id, on, dim, warm) => () => Object.assign(byId[id].light, { on, ...(dim != null && { dim }), ...(warm != null && { warm }) });
  const A = (id, on, set) => () => Object.assign(byId[id].ac, { on, ...(set != null && { set }) });
  const scenes = [
    { id: 'morning', name: 'Getting up', note: 'Kitchen in bright cool light for the coffee, bedrooms up, night ACs off.', run: () => [L('kitchen', true, 100, 20), L('master', true, 60, 40), L('kids', true, 60, 40), A('master', false), A('kids', false), L('living', true, 50, 45), () => { byId.living.tv = false; F.garden.on = false; F.security.mode = 'off'; }] },
    { id: 'guests', name: 'Guests for the majlis', note: 'Majlis warm and cool at 22°, gate open, garden and pool lit gold.', run: () => [L('majlis', true, 100, 85), A('majlis', true, 22), L('living', true, 70, 75), () => { F.garden.on = true; F.pool.light = true; F.pool.colour = '#e8b04f'; F.security.mode = 'off'; }, () => setGate(true, 'Gate opened for guests')] },
    { id: 'movie', name: 'Film on', note: 'Living room down low, TV on, every other room dark.', run: () => [...rooms.filter((r) => r.id !== 'living').map((r) => L(r.id, false)), L('living', true, 14, 95), A('living', true, 23), () => { byId.living.tv = true; }] },
    { id: 'bed', name: 'Lights out', note: 'A glow in the kids room, bedrooms at 24°, doors locked, alarm on Night.', run: () => [...rooms.filter((r) => !['master', 'kids'].includes(r.id)).map((r) => L(r.id, false)), L('master', true, 8, 100), L('kids', true, 5, 100), A('master', true, 24), A('kids', true, 24), A('living', false), A('majlis', false), () => { rooms.forEach((r) => (r.tv = false)); F.security.locks.forEach((l) => (l.locked = true)); F.security.mode = 'home'; F.gateOpen = false; F.pool.light = false; }] },
    { id: 'away', name: 'Off to the airport', note: 'Everything off, everything locked, alarm on Away.', run: () => [...rooms.map((r) => L(r.id, false)), ...rooms.map((r) => A(r.id, false)), () => { rooms.forEach((r) => (r.tv = false)); F.security.locks.forEach((l) => (l.locked = true)); F.security.mode = 'away'; F.gateOpen = false; F.pool.light = false; F.garden.on = false; }] },
  ];
  const scenesEl = $('#scenes');
  scenes.forEach((s) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'scene'; b.dataset.scene = s.id;
    b.innerHTML = `<em aria-hidden="true">${String(scenes.indexOf(s) + 1).padStart(2, '0')}</em><b></b><span></span><i aria-hidden="true">Run</i>`;
    li.append(b);
    b.querySelector('b').textContent = s.name;
    b.querySelector('span').textContent = s.note;
    b.addEventListener('click', () => {
      F.select(null);
      stagger(s.run());
      $$('.scene').forEach((x) => x.classList.toggle('ran', x === b));
      log(`Scene: ${s.name}`);
      toast(`${s.name} is on`);
    });
    scenesEl.append(li);
  });
  const autos = [
    ['garden', 'Garden and pool lights at sunset', 'On at sunset, off after sunrise'],
    ['precool', 'Cool the bedrooms before bed', 'Both bedroom ACs to 24° at 21:30'],
    ['pump', 'Run the pool pump on solar', 'From 10:00 to 15:00, when the panels make the most'],
    ['sunoff', 'Lights off when it is bright', 'Every light off half an hour after sunrise'],
  ];
  const autosEl = $('#autos');
  autos.forEach(([id, name, note]) => {
    const li = document.createElement('li');
    li.innerHTML = `<div><b></b><span></span></div><button type="button" class="sw" role="switch"><i></i></button>`;
    li.querySelector('b').textContent = name;
    li.querySelector('span').textContent = note;
    const b = li.querySelector('.sw');
    b.setAttribute('aria-label', name);
    b.dataset.auto = id;
    b.addEventListener('click', () => { F.autos[id] = !F.autos[id]; render(); });
    autosEl.append(li);
  });
  const autoTry = document.createElement('p');
  autoTry.className = 'small';
  autoTry.textContent = 'Press play under the model and watch them do it.';
  autosEl.after(autoTry);

  /* ---------- security ---------- */
  $$('#arm button').forEach((b) => b.addEventListener('click', () => {
    const mode = b.dataset.mode;
    if (mode === 'away') {
      const open = F.security.locks.filter((l) => !l.locked);
      open.forEach((l) => (l.locked = true));
      if (open.length) toast(`Locked the ${open.map((l) => l.name.toLowerCase()).join(' and ')} for you`);
    }
    F.security.mode = mode;
    log(mode === 'off' ? 'Alarm off' : mode === 'home' ? 'Alarm on: Night' : 'Alarm on: Away');
    render();
  }));
  const locksEl = $('#locks');
  F.security.locks.forEach((l) => {
    const li = document.createElement('li');
    li.innerHTML = `<b></b><button type="button" class="pill"></button>`;
    li.querySelector('b').textContent = l.name;
    li.querySelector('button').addEventListener('click', () => { l.locked = !l.locked; log(`${l.name} ${l.locked ? 'locked' : 'unlocked'} from the app`); render(); });
    li.dataset.lock = l.id;
    locksEl.append(li);
  });
  const logEl = $('#log');
  function log(text) {
    const li = document.createElement('li');
    li.innerHTML = '<time></time><span></span>';
    li.querySelector('time').textContent = fmtHour(F.hour);
    li.querySelector('span').textContent = text;
    logEl.prepend(li);
    while (logEl.children.length > 8) logEl.lastChild.remove();
  }

  /* the gate camera: drawn, not filmed */
  const cam = $('#cam-c'), cx = cam.getContext('2d');
  const visitor = { here: false, x: -0.2, goal: -0.2, parcel: false, leaving: false };
  const ringBox = $('#ring');
  let rang = false;
  const ring = () => {
    if (visitor.here) return;
    rang = true;
    Object.assign(visitor, { here: true, x: -0.15, goal: 0.42, parcel: false, leaving: false });
    ringBox.hidden = false;
    log('Gate bell rang');
    if (document.body.dataset.tab !== 'security') {
      $('#sec-dot').hidden = false;
      toast('Someone is at the gate', 'Answer', () => showTab('security'));
    }
    F.onView.forEach((fn) => fn('gate'));
  };
  $('#bell').addEventListener('click', ring);
  /* a courier comes by once, about a minute in, so the bell shows up wherever you are */
  setTimeout(() => { if (!rang && !document.hidden && !document.documentElement.classList.contains('is-embedded')) ring(); }, 55000);
  const send = (goal, after) => { visitor.leaving = true; visitor.goal = goal; ringBox.hidden = true; setTimeout(() => { visitor.here = false; after && after(); render(); }, 3200); };
  $('#r-open').addEventListener('click', () => { setGate(true, 'Gate opened for the courier'); visitor.goal = 1.25; send(1.25); });
  $('#r-talk').addEventListener('click', () => { log('You said: “Leave it by the door, thank you”'); visitor.parcel = true; send(-0.25, () => log('Parcel left at the gate')); });
  $('#r-no').addEventListener('click', () => { log('Bell ignored'); send(-0.25); });

  let camT = 0;
  const drawCam = (t) => {
    const W = cam.width, H = cam.height;
    const dark = F.darkness(F.hour);
    const night = dark > 0.55;
    const g = cx.createLinearGradient(0, 0, 0, H * 0.55);
    if (night) { g.addColorStop(0, '#0c1a12'); g.addColorStop(1, '#1d3527'); }
    else { g.addColorStop(0, '#8cc6ef'); g.addColorStop(1, '#e8d9bd'); }
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    // the street and the wall beyond the gate
    cx.fillStyle = night ? '#24402f' : '#b9a688'; cx.fillRect(0, H * 0.55, W, H * 0.45);
    cx.fillStyle = night ? '#2e5240' : '#ece0c8'; cx.fillRect(0, H * 0.2, W * 0.18, H * 0.5); cx.fillRect(W * 0.82, H * 0.2, W * 0.18, H * 0.5);
    // a palm on the street
    cx.strokeStyle = night ? '#355d47' : '#7a5d3e'; cx.lineWidth = 10; cx.beginPath(); cx.moveTo(W * 0.9, H * 0.6); cx.quadraticCurveTo(W * 0.88, H * 0.3, W * 0.92, H * 0.08); cx.stroke();
    cx.fillStyle = night ? '#3c6a50' : '#3f7a3a';
    for (let i = 0; i < 6; i++) { cx.save(); cx.translate(W * 0.92, H * 0.08); cx.rotate(i * 1.05 + Math.sin(t / 900) * 0.04); cx.beginPath(); cx.ellipse(40, 0, 44, 9, 0, 0, Math.PI * 2); cx.fill(); cx.restore(); }
    // visitor
    if (visitor.here) {
      visitor.x += (visitor.goal - visitor.x) * 0.03;
      const px = visitor.x * W, py = H * 0.82, bob = Math.abs(visitor.goal - visitor.x) > 0.01 ? Math.sin(t / 90) * 3 : 0;
      cx.fillStyle = night ? '#a6e8bd' : '#2b4f8a';
      cx.fillRect(px - 22, py - 120 + bob, 44, 72);
      cx.beginPath(); cx.arc(px, py - 140 + bob, 18, 0, Math.PI * 2); cx.fillStyle = night ? '#c9f5d6' : '#8a5a3c'; cx.fill();
      cx.fillStyle = night ? '#a6e8bd' : '#f2c14e'; cx.fillRect(px - 20, py - 160 + bob, 40, 8);
      cx.fillStyle = night ? '#8fd6a8' : '#1d2b4a'; cx.fillRect(px - 18, py - 48, 14, 48); cx.fillRect(px + 4, py - 48, 14, 48);
      if (!visitor.parcel || !visitor.leaving) { cx.fillStyle = night ? '#d9fbe4' : '#c79a68'; cx.fillRect(px + 10, py - 96 + bob, 40, 32); }
    }
    if (visitor.parcel && (visitor.leaving || !visitor.here)) { cx.fillStyle = night ? '#d9fbe4' : '#c79a68'; cx.fillRect(W * 0.46, H * 0.86, 44, 32); }
    // the gate bars, in front of everything, sliding when open
    const open = F.gateOpen ? 1 : 0;
    camT += (open - camT) * 0.06;
    cx.fillStyle = night ? 'rgba(10,25,16,.9)' : 'rgba(40,44,52,.92)';
    const gx = W * 0.18 - camT * W * 0.64;
    cx.fillRect(gx, H * 0.22, W * 0.64, 8); cx.fillRect(gx, H * 0.96, W * 0.64, 8);
    for (let i = 0; i <= 18; i++) cx.fillRect(gx + i * (W * 0.64 / 18) - 3, H * 0.22, 6, H * 0.76);
    // camera noise and night vision tint
    if (night) { cx.fillStyle = 'rgba(90,255,150,.06)'; cx.fillRect(0, 0, W, H); }
    cx.fillStyle = 'rgba(255,255,255,.04)';
    for (let i = 0; i < 60; i++) cx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    const v = cx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.7);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)');
    cx.fillStyle = v; cx.fillRect(0, 0, W, H);
  };
  let camRaf = 0;
  const camLoop = (t) => {
    camRaf = requestAnimationFrame(camLoop);
    if (document.body.dataset.tab !== 'security' || document.hidden) return;
    drawCam(t);
  };
  camRaf = requestAnimationFrame(camLoop);

  /* ---------- energy chart ---------- */
  const chart = $('#chart'), ch = chart.getContext('2d');
  /* the solar area is hatched like a drawing */
  let hatch = null;
  { const t = document.createElement('canvas'); t.width = t.height = 8; const c = t.getContext('2d'); c.strokeStyle = 'rgba(123,138,58,.55)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 8); c.lineTo(8, 0); c.stroke(); hatch = ch.createPattern(t, 'repeat'); }
  const dayCurve = () => {
    const now = load(), pts = [];
    for (let h = 0; h <= 24; h += 0.25) {
      const past = h <= F.hour;
      pts.push({ h, use: past ? typical(h) : (h - F.hour < 0.25 ? now : forecast(h)), sol: solarAt(h), past });
    }
    return pts;
  };
  /* "if things stay as they are": today's settings carried on, with each AC working harder or easier with the heat */
  const forecast = (h) => {
    const out = F.outTemp(h);
    let w = 360;
    for (const r of rooms) {
      if (r.light.on) w += 8 + 52 * (r.light.dim / 100);
      if (r.hasAc && r.ac.on) w += acWatts(r, out);
      if (r.tv) w += 120;
    }
    if (F.pool.pump) w += 1100;
    if (F.pool.light) w += 60;
    if (F.garden.on) w += 90;
    return w;
  };
  const drawChart = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = chart.clientWidth, H = chart.clientHeight;
    if (!W) return;
    chart.width = W * dpr; chart.height = H * dpr;
    ch.setTransform(dpr, 0, 0, dpr, 0, 0);
    ch.clearRect(0, 0, W, H);
    const pts = dayCurve();
    const max = Math.max(4000, ...pts.map((p) => Math.max(p.use, p.sol))) * 1.1;
    const X = (h) => 28 + (h / 24) * (W - 36), Y = (w) => H - 22 - (w / max) * (H - 34);
    ch.font = '10.5px "IBM Plex Mono", monospace'; ch.fillStyle = 'rgba(30,27,22,.55)'; ch.strokeStyle = 'rgba(30,27,22,.1)'; ch.lineWidth = 1;
    for (let k = 0; k <= max; k += 2000) { ch.beginPath(); ch.moveTo(28, Y(k)); ch.lineTo(W - 8, Y(k)); ch.stroke(); ch.fillText(`${k / 1000}`, 4, Y(k) + 4); }
    for (const h of [0, 6, 12, 18, 24]) ch.fillText(h === 24 ? '24' : `${h}:00`, X(h) - (h === 24 ? 10 : h ? 14 : 0), H - 5);
    // solar
    ch.beginPath(); ch.moveTo(X(0), Y(0)); pts.forEach((p) => ch.lineTo(X(p.h), Y(p.sol))); ch.lineTo(X(24), Y(0)); ch.closePath();
    ch.fillStyle = hatch || 'rgba(123,138,58,.25)'; ch.fill(); ch.strokeStyle = '#7b8a3a'; ch.lineWidth = 1; ch.stroke();
    // used: solid up to now, dashed after
    const line = (filter, dash, colour) => {
      ch.setLineDash(dash); ch.strokeStyle = colour; ch.lineWidth = 2.2; ch.beginPath();
      let started = false;
      pts.forEach((p, i) => { if (!filter(p, i)) return; if (!started) { ch.moveTo(X(p.h), Y(p.use)); started = true; } else ch.lineTo(X(p.h), Y(p.use)); });
      ch.stroke(); ch.setLineDash([]);
    };
    line((p) => p.past || p.h - F.hour < 0.25, [], '#c4542b');
    line((p) => p.h >= F.hour - 0.25, [4, 4], 'rgba(196,84,43,.65)');
    ch.strokeStyle = '#1e1b16'; ch.lineWidth = 1; ch.beginPath(); ch.moveTo(X(F.hour), 10); ch.lineTo(X(F.hour), H - 22); ch.stroke();
    ch.fillStyle = '#1e1b16'; ch.fillText('now', clamp(X(F.hour) - 10, 28, W - 30), 10);
    return pts;
  };

  /* ---------- the plan: an install quote ---------- */
  const sizes = [['flat', 'Apartment', 4], ['town', 'Townhouse', 6], ['villa', 'Villa', 8], ['big', 'Large villa', 12]];
  const feats = [
    ['hub', 'Fanoos hub and this app', 145, () => 1, true],
    ['lights', 'Smart switches in every room', 38, (n) => n],
    ['ac', 'AC control', 32, (n) => n - 1],
    ['locks', 'Two door locks', 89, () => 2],
    ['gate', 'Gate motor control', 135, () => 1],
    ['cams', 'Three outdoor cameras', 72, () => 3],
    ['solar', 'Solar and energy meter', 64, () => 1],
    ['pool', 'Pool light and pump', 98, () => 1],
  ];
  const plan = { size: 'villa', on: new Set(['hub', 'lights', 'ac', 'gate']) };
  const sizesEl = $('#sizes');
  sizes.forEach(([id, name, n]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.size = id;
    b.innerHTML = `<b></b><span>${n} rooms</span>`;
    b.querySelector('b').textContent = name;
    b.addEventListener('click', () => { plan.size = id; renderPlan(); });
    sizesEl.append(b);
  });
  const featsEl = $('#feats');
  feats.forEach(([id, name, , , fixed]) => {
    const li = document.createElement('li');
    li.innerHTML = `<label><input type="checkbox"><span></span><em></em></label>`;
    const input = li.querySelector('input');
    input.checked = plan.on.has(id); input.disabled = Boolean(fixed); input.dataset.feat = id;
    li.querySelector('span').textContent = name;
    input.addEventListener('change', () => { input.checked ? plan.on.add(id) : plan.on.delete(id); renderPlan(); });
    featsEl.append(li);
  });
  function renderPlan() {
    const n = sizes.find((s) => s[0] === plan.size)[2];
    let total = 0, items = 0;
    $$('#sizes button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.size === plan.size)));
    feats.forEach(([id, , price, count]) => {
      const c = count(n), sum = price * c;
      const em = featsEl.querySelector(`[data-feat="${id}"]`).closest('label').querySelector('em');
      em.textContent = c > 1 ? `${c} × ${price}` : `${price}`;
      if (plan.on.has(id)) { total += sum; items += c; }
    });
    $('#q-total').textContent = `OMR ${total.toLocaleString('en')}`;
    const days = Math.max(1, Math.round(1 + items / 9));
    $('#q-days').textContent = `${days} day${days > 1 ? 's' : ''}`;
    $('#q-save').textContent = plan.on.has('ac') ? 'Example prices for the demo. A free home visit gives you the real quote.' : 'Tip: AC control is where most homes save the most.';
  }
  $('#plan-f').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#f-name').value.trim(), tel = $('#f-tel').value.replace(/\D/g, '');
    const err = $('#f-err');
    if (!name) { err.textContent = 'Please add your name.'; $('#f-name').focus(); return; }
    if (!/^(968)?[79]\d{7}$/.test(tel)) { err.textContent = 'Please add an Omani mobile number, 8 digits starting with 7 or 9.'; $('#f-tel').focus(); return; }
    err.textContent = '';
    $('.who').hidden = true;
    $('#d-name').textContent = name.split(' ')[0];
    const done = $('#done'); done.hidden = false; done.focus();
  });

  /* ---------- the flat plan, when there is no WebGL ---------- */
  const planSvg = $('#plan');
  const drawPlan = () => {
    const NS = 'http://www.w3.org/2000/svg';
    planSvg.innerHTML = '';
    const add = (tag, attrs, parent = planSvg) => { const el = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v)); parent.append(el); return el; };
    // the plan is drawn from above with the street at the bottom: y = 11 - z
    add('rect', { x: -0.6, y: -0.2, width: 17.2, height: 20.4, fill: '#ddd2bf', rx: 0.3 });
    add('rect', { x: -0.4, y: 11.2, width: 11.6, height: 8.8, fill: '#a3ab7c' });
    add('rect', { x: 0.9, y: 14.3, width: 7.4, height: 3.8, fill: F.pool.light ? F.pool.colour : '#3fa7c9', rx: 0.2, opacity: 0.9 });
    add('rect', { x: 11.5, y: 20.05, width: 4.9, height: 0.3, fill: F.gateOpen ? 'none' : '#3a3f4a', stroke: '#3a3f4a', 'stroke-width': 0.08, 'stroke-dasharray': F.gateOpen ? '0.2 0.2' : 'none' });
    for (const r of rooms) {
      const lvl = r.light.on ? r.light.dim / 100 : 0;
      const g = add('g', { 'data-room': r.id, style: 'cursor:pointer' });
      add('rect', { x: r.x, y: 11 - r.z - r.d, width: r.w, height: r.d, fill: lvl ? `hsl(${38 - (100 - r.light.warm) * 0.2} ${40 + r.light.warm * 0.5}% ${55 + lvl * 25}%)` : '#f4efe6', stroke: F.selected === r.id ? '#c4542b' : '#1e1b16', 'stroke-width': F.selected === r.id ? 0.18 : 0.12 }, g);
      const t = add('text', { x: r.x + r.w / 2, y: 11 - r.z - r.d / 2, 'text-anchor': 'middle', 'font-size': 0.62, fill: '#1e1b16', 'font-family': 'IBM Plex Sans, sans-serif' }, g);
      t.textContent = `${r.name} · ${r.temp.toFixed(0)}°`;
      g.addEventListener('click', () => F.select(F.selected === r.id ? null : r.id));
    }
  };

  /* ---------- toasts ---------- */
  const toasts = $('#toasts');
  function toast(text, action, fn) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = '<span></span>';
    t.querySelector('span').textContent = text;
    if (action) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = action;
      b.addEventListener('click', () => { fn(); t.remove(); });
      t.append(b);
    }
    toasts.append(t);
    while (toasts.children.length > 3) toasts.firstChild.remove();
    setTimeout(() => t.classList.add('out'), action ? 6000 : 3200);
    setTimeout(() => t.remove(), action ? 6500 : 3700);
  }

  /* ---------- render ---------- */
  const greet = (h) => (h < 5 ? 'Night' : h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : h < 20 ? 'Evening' : 'Night');
  function render() {
    const h = F.hour, r = sel();
    hourIn.value = h; hourOut.textContent = fmtHour(h);
    $('#now').classList.toggle('is-live', F.live);
    $$('.season button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.season === F.season)));
    const out = F.outTemp(h), { rise, set } = F.sun();
    $('#out-temp').textContent = `${out.toFixed(0)}°`;
    $('#out-sky').textContent = F.darkness(h) > 0.5 ? 'Clear night' : out > 40 ? 'Very hot' : out > 33 ? 'Hot and sunny' : 'Sunny';
    $('#sunrise').textContent = fmtHour(rise); $('#sunset').textContent = fmtHour(set);
    const lightsOn = rooms.filter((x) => x.light.on).length, acs = rooms.filter((x) => x.ac.on).length;
    $('#hello').innerHTML = ''; $('#hello').append(`${greet(h)} at Villa 14, `, Object.assign(document.createElement('em'), { textContent: fmtHour(h) }));
    $('#summary').textContent = `${lightsOn ? `${lightsOn} room${lightsOn === 1 ? '' : 's'} lit` : 'All dark'}, ${acs ? `${acs} AC${acs === 1 ? '' : 's'} on` : 'no AC on'}, alarm ${F.security.mode === 'off' ? 'off' : F.security.mode === 'home' ? 'on Night' : 'on Away'}.`;
    const use = load(), sol = solarAt(h);
    $('#m-use').textContent = kw(use); $('#m-solar').textContent = kw(sol);
    document.documentElement.style.setProperty('--dark', F.darkness(h).toFixed(2));

    // the room card
    $('#rc-room').hidden = !r; $('#rc-all').hidden = !!r; $('#rc-close').hidden = !r;
    $('#rc-kick').textContent = r ? `${String(rooms.indexOf(r) + 1).padStart(2, '0')} · ${r.w * r.d} m² · ${r.temp.toFixed(1)}° now` : '01 · The house';
    $('#rc-name').textContent = r ? r.name : 'Everything, at a glance';
    if (r) {
      sw($('#c-light'), r.light.on);
      $('#c-dim').value = r.light.dim; $('#o-dim').textContent = `${r.light.dim}%`;
      $('#c-warm').value = r.light.warm; $('#o-warm').textContent = r.light.warm > 66 ? 'Warm' : r.light.warm > 33 ? 'Neutral' : 'Cool white';
      $('#c-ac').closest('.ctl').hidden = !r.hasAc;
      sw($('#c-ac'), r.ac.on);
      $('#o-set').textContent = `${r.ac.set}°`; setDial(r); $('#o-now').textContent = `${r.temp.toFixed(1)}°`;
      $('#tv-ctl').hidden = !r.hasTv; sw($('#c-tv'), r.tv);
      $('#room-card').classList.toggle('lit', r.light.on);
    } else $('#room-card').classList.remove('lit');
    $$('#rooms li').forEach((li) => {
      const x = byId[li.dataset.room];
      li.classList.toggle('sel', F.selected === x.id);
      li.classList.toggle('on', x.light.on);
      sw(li.querySelector('.r-lamp'), x.light.on);
      li.querySelector('.r-open span').textContent = [x.light.on ? `Light ${x.light.dim}%` : 'Light off', x.hasAc ? (x.ac.on ? `AC ${x.ac.set}°` : 'AC off') : null, `${x.temp.toFixed(0)}° now`].filter(Boolean).join(' · ');
    });
    sw($('#c-pool'), F.pool.light);
    $$('#pool-colours button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.c === F.pool.colour)));
    $('#c-pump').checked = F.pool.pump;
    sw($('#c-garden'), F.garden.on);
    $('#garden-note').textContent = F.autos.garden ? 'They come on at sunset by themselves.' : 'Turn on the sunset rule under Moods and they will light themselves.';
    $('#c-gate').textContent = F.gateOpen ? 'Shut' : 'Open';
    $('#gate-note').textContent = F.gateOpen ? 'Open. It shuts itself after 40 seconds.' : 'Shut and locked.';

    // scenes and automations
    $$('[data-auto]').forEach((b) => sw(b, F.autos[b.dataset.auto]));

    // security
    $$('#arm button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.mode === F.security.mode)));
    $('#arm').dataset.mode = F.security.mode;
    F.security.locks.forEach((l) => {
      const li = locksEl.querySelector(`[data-lock="${l.id}"]`);
      li.classList.toggle('open', !l.locked);
      const b = li.querySelector('button');
      b.textContent = l.locked ? 'Locked' : 'Unlocked';
      b.setAttribute('aria-label', `${l.name}: ${l.locked ? 'locked, press to unlock' : 'unlocked, press to lock'}`);
    });
    $('#cam-time').textContent = fmtHour(h);

    // energy
    if (document.body.dataset.tab === 'energy') {
      $('#e-use').textContent = kw(use); $('#e-solar').textContent = kw(sol);
      const pts = drawChart() || [];
      let grid = 0;
      pts.forEach((p) => { grid += Math.max(0, p.use - p.sol) * 0.25; });
      $('#e-day').textContent = `${(grid / 1000).toFixed(1)} kWh`;
      $('#e-month').textContent = omr((grid / 1000) * 30 * 0.025);
      const list = devices().sort((a, b) => b.w - a.w).slice(0, 5), top = list[0] ? list[0].w : 1;
      $('#hogs').innerHTML = '';
      list.forEach((d) => {
        const li = document.createElement('li');
        li.innerHTML = '<span></span><b></b><i><em></em></i>';
        li.querySelector('span').textContent = d.name;
        li.querySelector('b').textContent = d.w >= 1000 ? kw(d.w) : `${Math.round(d.w)} W`;
        li.querySelector('em').style.width = `${(d.w / top) * 100}%`;
        if (d.ac) li.classList.add('ac');
        $('#hogs').append(li);
      });
      const cold = rooms.filter((x) => x.ac.on && x.ac.set < 24).sort((a, b) => a.ac.set - b.ac.set)[0];
      const tip = $('#tip');
      if (cold) {
        const saved = (acWatts(cold, out) - acWatts(cold, out, 24)) / 1000 * 8 * 25;
        tip.innerHTML = '';
        tip.append(`The ${cold.name.toLowerCase()} AC is on ${cold.ac.set}°. At 24° it would save about ${Math.max(5, Math.round(saved))} baisa a day. `);
        const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Set it to 24°';
        b.addEventListener('click', () => { cold.ac.set = 24; toast(`${cold.name} AC set to 24°`); render(); });
        tip.append(b);
      } else if (sol > 1500 && use < sol) tip.textContent = 'The panels are making more than the home is using. A good time to run the pool pump or the washing machine.';
      else tip.textContent = 'Nothing to fix. Everything that is on is earning its keep.';
    }

    if (F.gl === false) drawPlan();
  }

  /* ---------- go ---------- */
  setStart();
  renderPlan();
  window.addEventListener('fanoos:gl', (e) => {
    if (!e.detail) { $('#hint').textContent = 'Tap a room on the plan'; render(); }
  });
  let last = performance.now();
  setInterval(() => {
    const now = performance.now();
    if (F.live && !playing) { const m = Math.round(muscatNow() * 4) / 4; if (m !== F.hour) setHour(m, true); }
    tick((now - last) / 1000);
    last = now;
    render();
  }, 1000);
  addEventListener('resize', () => { if (document.body.dataset.tab === 'energy') render(); });
  document.body.dataset.tab = 'home';
  render();
  let seen = false;
  try { seen = !!sessionStorage.getItem('fanoos-hi'); sessionStorage.setItem('fanoos-hi', '1'); } catch (_) { /* private mode */ }
  if (!seen && !document.documentElement.classList.contains('is-embedded')) setTimeout(() => toast('It all works. Tap a room, or press play and watch a day go by.'), 1200);
})();

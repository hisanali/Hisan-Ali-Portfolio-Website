/* Fanoos Home: the app state and every control.
   window.Fanoos is the one state object. house.js draws it in 3D; this file owns it, runs the
   little simulation (room temperatures, power, solar, automations, the gate bell) and draws the
   phone app: device tiles, bottom sheets, scenes, energy, security and the install quote.
   Without WebGL this file also draws a flat plan. Nothing is ever sent. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const fmtHour = (h) => { const m = Math.round((h % 24) * 60) % 1440; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
  const kw = (w) => `${(w / 1000).toFixed(w < 10000 ? 1 : 0)} kW`;
  const omr = (v) => `OMR ${v.toFixed(3)}`;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
  const icon = (id) => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;

  /* ---------- state ---------- */
  const room = (id, name, x, z, w, d, extra = {}) => ({ id, name, x, z, w, d, light: { on: false, dim: 80, warm: 70 }, ac: { on: false, set: 24, fan: 'auto' }, hasAc: true, hasTv: false, tv: false, hasCurtains: true, curtain: 100, temp: 25, ...extra });
  const rooms = [
    room('majlis', 'Majlis', 0, 0, 6, 5),
    room('living', 'Living room', 6, 0, 6, 5, { hasTv: true }),
    room('kitchen', 'Kitchen', 12, 0, 4, 5, { hasCurtains: false }),
    room('master', 'Main bedroom', 0, 5, 6, 6, { hasTv: true }),
    room('kids', 'Kids room', 6, 5, 5, 6),
    room('bath', 'Bathroom', 11, 5, 5, 3, { hasAc: false, hasCurtains: false }),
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
    pool: { light: false, colour: '#5ec8d0', pump: false },
    garden: { on: false },
    gateOpen: false,
    security: { mode: 'off', locks: [{ id: 'front', name: 'Front door', locked: true }, { id: 'kitchen', name: 'Kitchen door', locked: true }, { id: 'store', name: 'Garden store', locked: false }] },
    autos: { garden: true, precool: true, shade: true, pump: true, sunoff: false },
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

  /* starting picture: whatever a normal day looks like at this hour */
  const setStart = () => {
    const evening = F.darkness(F.hour) > 0.3, late = F.hour >= 23 || F.hour < 5.5;
    Object.assign(byId.majlis.light, { on: evening && !late, dim: 70, warm: 85 });
    Object.assign(byId.living.light, { on: !late, dim: 65, warm: 75 });
    Object.assign(byId.kitchen.light, { on: evening && !late, dim: 100, warm: 35 });
    Object.assign(byId.kids.light, { on: evening, dim: late ? 6 : 55, warm: 90 });
    Object.assign(byId.master.light, { on: evening && !late, dim: 45, warm: 85 });
    byId.living.tv = evening && !late;
    byId.living.ac.on = true; byId.living.ac.set = 23;
    byId.master.ac.on = F.season === 'summer' || late; byId.master.ac.set = 24;
    byId.kids.ac.on = F.season === 'summer'; byId.kids.ac.set = 24;
    for (const id of ['master', 'kids']) byId[id].curtain = late ? 0 : 100;
    byId.majlis.curtain = F.season === 'summer' && F.hour > 13 && F.hour < 18 ? 20 : 100;
    byId.living.curtain = evening ? 40 : 100;
    F.garden.on = evening && !late;
    F.pool.light = evening && !late;
    F.pool.pump = F.hour > 10 && F.hour < 15;
    const free = freeTemp(F.hour);
    rooms.forEach((r) => { r.temp = r.ac.on ? r.ac.set + 0.6 : free + (Math.random() - 0.5); });
  };
  function freeTemp(h) { return F.outTemp(h) * 0.42 + (F.season === 'summer' ? 17 : 13.5); }

  /* ---------- power ---------- */
  const acWatts = (r, out, set = r.ac.set) => 1900 * clamp((out - set + 3) / 14, 0.18, 1.15) * (r.w * r.d > 26 ? 1.15 : 0.85) * (r.ac.fan === 'quiet' ? 0.85 : 1);
  const devices = () => {
    const out = F.outTemp(F.hour);
    const list = [{ name: 'Fridge, router, standby', w: 360 }];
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
  const load = () => devices().reduce((s, d) => s + d.w, 0);
  const solarAt = (h) => 6200 * Math.pow(F.sunAt(h).el, 1.25) * 0.86;
  const typical = (h) => {
    const dark = F.darkness(h), out = F.outTemp(h), summer = F.season === 'summer';
    let w = 360;
    if (h >= 5.5 && h < 7.5) w += 3 * 45;
    if (h >= 17.5 && h < 23.5) w += 5 * 45 * Math.max(dark, 0.3) + 120;
    const units = summer ? (h >= 22 || h < 7 ? 2 : h >= 13 ? 3 : 2) : (h >= 22 || h < 6 ? 1 : h >= 13 && h < 17 ? 1 : 0);
    w += units * 1900 * clamp((out - 23.5 + 3) / 14, 0.18, 1.15);
    if (h >= 10 && h < 15) w += 1100;
    if (h >= 6 && h < 6.6) w += 1800;
    if (h >= 12.5 && h < 13.5) w += 1400;
    return w;
  };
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

  /* ---------- simulation ---------- */
  let lastHour = F.hour;
  const crossed = (at) => {
    const a = lastHour, b = F.hour;
    if (a === b) return false;
    if ((b - a + 24) % 24 > 1.5) return false; // a jump on the slider is not a day passing
    return a < b ? a < at && b >= at : a < at || b >= at;
  };
  const automations = () => {
    const { rise, set } = F.sun();
    if (F.autos.garden && crossed(set - 0.1)) { F.garden.on = true; F.pool.light = true; toast('Sunset · garden and pool lights on'); }
    if (F.autos.garden && crossed(rise + 0.3)) { F.garden.on = false; F.pool.light = false; toast('Morning · garden lights off'); }
    if (F.autos.shade && crossed(13.5)) { byId.majlis.curtain = 20; byId.living.curtain = 30; toast('13:30 · west curtains drawn against the sun'); }
    if (F.autos.shade && crossed(set - 0.3)) { byId.majlis.curtain = 100; byId.living.curtain = 100; toast('Sun is down · curtains open'); }
    if (F.autos.precool && crossed(21.5)) { for (const id of ['master', 'kids']) Object.assign(byId[id].ac, { on: true, set: 24 }); toast('21:30 · cooling the bedrooms before bed'); }
    if (F.autos.sunoff && crossed(rise + 0.6)) { rooms.forEach((r) => (r.light.on = false)); toast('Bright outside · lights off'); }
    if (F.autos.pump && crossed(10)) { F.pool.pump = true; toast('10:00 · pool pump on, running on solar'); }
    if (F.autos.pump && crossed(15)) { F.pool.pump = false; toast('15:00 · pool pump off'); }
    lastHour = F.hour;
  };
  const tick = (seconds) => {
    const free = freeTemp(F.hour);
    for (const r of rooms) {
      const target = r.hasAc && r.ac.on ? r.ac.set : free;
      const rate = r.hasAc && r.ac.on ? (r.ac.fan === 'boost' ? 0.09 : 0.05) : 0.012;
      r.temp += (target - r.temp) * (1 - Math.pow(1 - rate, seconds));
    }
  };

  /* ---------- the time of day (a demo control under the villa) ---------- */
  const hourIn = $('#hour'), hourOut = $('#hour-o'), playBtn = $('#play');
  let playing = false, playRaf = 0, prevT = 0;
  const setHour = (h, live = false) => { F.hour = ((h % 24) + 24) % 24; F.live = live; automations(); render(); };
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
    toast(F.season === 'summer' ? 'July · 44° by three in the afternoon' : 'December · cool mornings, soft afternoons');
    render();
  }));

  /* ---------- where the villa sits: beside the phone, or inside the Home tab on a phone ---------- */
  const stage = $('#stage'), world = $('.world'), slot = $('#slot');
  const small = matchMedia('(max-width: 899px)');
  const place = () => { if (small.matches) slot.append(stage); else world.append(stage); };
  small.addEventListener('change', place);
  place();

  /* ---------- tabs ---------- */
  const screen = $('#screen');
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
    closeSheet(false);
    if (name === 'security') { F.onView.forEach((fn) => fn('gate')); $('#sec-dot').hidden = true; }
    else if (name === 'energy') F.onView.forEach((fn) => fn('energy'));
    else if (F.selected) F.onSelect.forEach((fn) => fn(F.selected));
    else F.onView.forEach((fn) => fn('home'));
    screen.scrollTo({ top: 0 });
    if (small.matches) scrollTo({ top: 0 });
    render();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showTab(t.dataset.tab));
    t.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      showTab(tabs[(i + step + tabs.length) % tabs.length].dataset.tab, true);
    });
  });

  /* ---------- gate ---------- */
  let gateTimer = 0;
  const setGate = (open, why) => {
    F.gateOpen = open;
    clearTimeout(gateTimer);
    if (open) gateTimer = setTimeout(() => { F.gateOpen = false; log('Gate closed by itself'); render(); }, 12000);
    log(why || (open ? 'Gate opened from the app' : 'Gate closed from the app'));
    render();
  };
  $('#c-gate2').addEventListener('click', () => { setGate(!F.gateOpen); F.onView.forEach((fn) => fn('gate')); });

  /* ---------- device tiles ---------- */
  const warmName = (w) => (w > 85 ? 'Candle' : w > 60 ? 'Warm' : w > 30 ? 'Neutral' : 'Daylight');
  const curtainText = (c) => (c >= 98 ? 'Open' : c <= 2 ? 'Closed' : `${Math.round(c)}% open`);
  const defs = [];
  for (const r of rooms) {
    defs.push({ key: 'light', room: r, icon: 'bulb', name: 'Lights', tone: 'amber', isOn: () => r.light.on, state: () => (r.light.on ? `${r.light.dim}% · ${warmName(r.light.warm)}` : 'Off'), toggle: () => { r.light.on = !r.light.on; } });
    if (r.hasAc) defs.push({ key: 'ac', room: r, icon: 'snow', name: 'AC', tone: 'blue', isOn: () => r.ac.on, state: () => (r.ac.on ? `Cooling to ${r.ac.set}°` : `Off · ${r.temp.toFixed(0)}° inside`), toggle: () => { r.ac.on = !r.ac.on; } });
    if (r.hasCurtains) defs.push({ key: 'curtain', room: r, icon: 'curtain', name: 'Curtains', tone: 'sand', isOn: () => r.curtain > 2, state: () => curtainText(r.curtain), toggle: () => { r.curtain = r.curtain > 2 ? 0 : 100; } });
    if (r.hasTv) defs.push({ key: 'tv', room: r, icon: 'tv', name: 'TV', tone: 'violet', isOn: () => r.tv, state: () => (r.tv ? 'Playing' : 'Off'), toggle: () => { r.tv = !r.tv; } });
  }
  defs.push(
    { key: 'garden', icon: 'tree', name: 'Garden lights', tone: 'amber', isOn: () => F.garden.on, state: () => (F.garden.on ? 'On' : F.autos.garden ? 'Off · on at sunset' : 'Off'), toggle: () => { F.garden.on = !F.garden.on; } },
    { key: 'pool', icon: 'pool', name: 'Pool light', tone: 'teal', isOn: () => F.pool.light, state: () => (F.pool.light ? poolColours.find((p) => p[0] === F.pool.colour)?.[1] || 'On' : 'Off'), toggle: () => { F.pool.light = !F.pool.light; } },
    { key: 'pump', icon: 'pump', name: 'Pool pump', tone: 'teal', isOn: () => F.pool.pump, state: () => (F.pool.pump ? 'Running' : F.autos.pump ? 'Off · runs 10–15' : 'Off'), toggle: () => { F.pool.pump = !F.pool.pump; } },
    { key: 'gate', icon: 'gate', name: 'Gate', tone: 'green', isOn: () => F.gateOpen, state: () => (F.gateOpen ? 'Open' : 'Shut'), toggle: () => setGate(!F.gateOpen) },
  );
  const poolColours = [['#5ec8d0', 'Lagoon'], ['#8f7fe0', 'Lilac'], ['#ef8fa0', 'Rose'], ['#f2b04a', 'Lantern'], ['#ffffff', 'White']];

  const tilesEl = $('#tiles');
  const groups = [...rooms.map((r) => ({ id: r.id, name: r.name, room: r })), { id: 'outside', name: 'Outside' }];
  for (const g of groups) {
    const sec = el('section', 'room-group');
    sec.dataset.group = g.id;
    const h = el('h2', 'sec', '<span></span><em></em>');
    h.querySelector('span').textContent = g.name;
    sec.append(h);
    const grid = el('div', 'grid');
    for (const d of defs.filter((x) => (x.room ? x.room.id === g.id : g.id === 'outside'))) {
      const t = el('div', `tile t-${d.tone}`);
      t.innerHTML = `<button type="button" class="t-ic" role="switch">${icon(d.icon)}</button><button type="button" class="t-main"><b></b><span></span></button>`;
      const label = d.room ? `${d.room.name} ${d.name.toLowerCase()}` : d.name;
      t.querySelector('.t-ic').setAttribute('aria-label', label);
      t.querySelector('.t-main').setAttribute('aria-label', `${label} settings`);
      t.querySelector('b').textContent = d.name;
      t.querySelector('.t-ic').addEventListener('click', () => { d.toggle(); render(); if (d.room && !F.selected) F.onSelect.forEach((fn) => fn(d.room.id)); });
      t.querySelector('.t-main').addEventListener('click', (e) => openSheet(d, e.currentTarget));
      d.el = t;
      grid.append(t);
    }
    sec.append(grid);
    tilesEl.append(sec);
  }

  /* room filter chips; the same as tapping a room in the villa */
  const roombar = $('#roombar');
  [{ id: null, name: 'All' }, ...rooms, { id: 'outside', name: 'Outside' }].forEach((r) => {
    const b = el('button', 'rchip');
    b.type = 'button'; b.dataset.room = r.id ?? 'all';
    b.textContent = r.name;
    b.addEventListener('click', () => {
      if (r.id === 'outside') { outsideOnly = true; F.select(null); F.onView.forEach((fn) => fn('pool')); return; }
      outsideOnly = false;
      F.select(r.id);
    });
    roombar.append(b);
  });
  let outsideOnly = false;
  F.onSelect.push((id) => { if (id) outsideOnly = false; });

  /* ---------- scenes ---------- */
  function stagger(steps, gap = 140) {
    if (still) { steps.forEach((s) => s()); render(); return; }
    steps.forEach((s, i) => setTimeout(() => { s(); render(); }, i * gap));
  }
  const L = (id, on, dim, warm) => () => Object.assign(byId[id].light, { on, ...(dim != null && { dim }), ...(warm != null && { warm }) });
  const A = (id, on, set) => () => Object.assign(byId[id].ac, { on, ...(set != null && { set }) });
  const C = (id, v) => () => { byId[id].curtain = v; };
  const scenes = [
    { id: 'morning', icon: 'coffee', name: 'Good morning', note: 'Curtains open, kitchen bright, night ACs off', run: () => [C('master', 100), C('kids', 100), C('living', 100), C('majlis', 100), L('kitchen', true, 100, 20), L('master', true, 50, 50), A('master', false), A('kids', false), () => { byId.living.tv = false; F.garden.on = false; F.security.mode = 'off'; }] },
    { id: 'guests', icon: 'people', name: 'Guests', note: 'Majlis warm at 22°, gate open, garden lit gold', run: () => [L('majlis', true, 100, 90), A('majlis', true, 22), C('majlis', 100), L('living', true, 70, 75), () => { F.garden.on = true; F.pool.light = true; F.pool.colour = '#f2b04a'; F.security.mode = 'off'; }, () => setGate(true, 'Gate opened for guests')] },
    { id: 'movie', icon: 'film', name: 'Film', note: 'Living room dim, curtains shut, TV on', run: () => [C('living', 0), ...rooms.filter((r) => r.id !== 'living').map((r) => L(r.id, false)), L('living', true, 12, 95), A('living', true, 23), () => { byId.living.tv = true; }] },
    { id: 'bed', icon: 'moon', name: 'Goodnight', note: 'Bedrooms 24°, curtains shut, doors locked, alarm Night', run: () => [C('master', 0), C('kids', 0), ...rooms.filter((r) => !['master', 'kids'].includes(r.id)).map((r) => L(r.id, false)), L('master', true, 8, 100), L('kids', true, 5, 100), A('master', true, 24), A('kids', true, 24), A('living', false), A('majlis', false), () => { rooms.forEach((r) => (r.tv = false)); F.security.locks.forEach((l) => (l.locked = true)); F.security.mode = 'home'; F.gateOpen = false; F.pool.light = false; }] },
    { id: 'away', icon: 'plane', name: 'Away', note: 'Everything off and locked, alarm Away', run: () => [...rooms.map((r) => L(r.id, false)), ...rooms.map((r) => A(r.id, false)), ...rooms.filter((r) => r.hasCurtains).map((r) => C(r.id, 30)), () => { rooms.forEach((r) => (r.tv = false)); F.security.locks.forEach((l) => (l.locked = true)); F.security.mode = 'away'; F.gateOpen = false; F.pool.light = false; F.garden.on = false; }] },
  ];
  let lastScene = null;
  const runScene = (s) => {
    F.select(null); outsideOnly = false;
    stagger(s.run());
    lastScene = s.id;
    log(`Scene: ${s.name}`);
    toast(`${s.name} · ${s.note.toLowerCase()}`);
  };
  scenes.forEach((s) => {
    const li = el('li');
    const b = el('button', 'scene', `<i>${icon(s.icon)}</i><b></b>`);
    b.type = 'button'; b.dataset.scene = s.id;
    b.querySelector('b').textContent = s.name;
    b.setAttribute('aria-label', `${s.name}: ${s.note}`);
    b.addEventListener('click', () => runScene(s));
    li.append(b);
    $('#scenes').append(li);
    const row = el('li', 'item', `<i class="ib">${icon(s.icon)}</i><div><b></b><span></span></div><button type="button" class="run">Run</button>`);
    row.querySelector('b').textContent = s.name;
    row.querySelector('span').textContent = s.note;
    row.querySelector('.run').setAttribute('aria-label', `Run ${s.name}`);
    row.querySelector('.run').addEventListener('click', () => runScene(s));
    $('#scene-list').append(row);
  });

  /* ---------- automations ---------- */
  const autos = [
    ['garden', 'sun', 'Garden and pool lights', 'On at sunset, off after sunrise'],
    ['shade', 'curtain', 'Shade the west rooms', 'Majlis and living curtains drawn at 13:30, open at sunset'],
    ['precool', 'snow', 'Cool the bedrooms', 'Both bedrooms to 24° at 21:30'],
    ['pump', 'pump', 'Pool pump on solar', '10:00 to 15:00, when the panels make the most'],
    ['sunoff', 'bulb', 'Lights off in daylight', 'Every light off half an hour after sunrise'],
  ];
  autos.forEach(([id, ic, name, note]) => {
    const li = el('li', 'item', `<i class="ib">${icon(ic)}</i><div><b></b><span></span></div><button type="button" class="sw" role="switch"><i></i></button>`);
    li.querySelector('b').textContent = name;
    li.querySelector('span').textContent = note;
    const b = li.querySelector('.sw');
    b.setAttribute('aria-label', name);
    b.dataset.auto = id;
    b.addEventListener('click', () => { F.autos[id] = !F.autos[id]; render(); });
    $('#autos').append(li);
  });

  /* ---------- the bottom sheet ---------- */
  const sheet = $('#sheet'), scrim = $('#scrim'), shBody = $('#sh-body');
  let current = null, opener = null;
  const sw = (b, on) => b.setAttribute('aria-checked', String(on));

  /* a tall pill you drag up and down, like a real light app */
  const vslider = (label, get, set, cls, iconId) => {
    const s = el('div', `vs ${cls}`, `<i class="fill"></i><span class="vs-ic">${icon(iconId)}</span>`);
    Object.entries({ role: 'slider', tabindex: '0', 'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': '100' }).forEach(([k, v]) => s.setAttribute(k, v));
    const to = (e) => { const r = s.getBoundingClientRect(); set(Math.round(clamp(((r.bottom - e.clientY) / r.height) * 100, 0, 100))); render(); };
    s.addEventListener('pointerdown', (e) => { s.setPointerCapture(e.pointerId); to(e); });
    s.addEventListener('pointermove', (e) => { if (s.hasPointerCapture(e.pointerId)) to(e); });
    s.addEventListener('keydown', (e) => {
      const step = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5, PageUp: 20, PageDown: -20 }[e.key];
      const jump = { Home: 0, End: 100 }[e.key];
      if (step == null && jump == null) return;
      e.preventDefault(); set(jump ?? clamp(get() + step, 0, 100)); render();
    });
    s.update = (text) => { const v = get(); s.querySelector('.fill').style.height = `${v}%`; s.setAttribute('aria-valuenow', v); s.setAttribute('aria-valuetext', text); s.classList.toggle('low', v < 14); };
    return s;
  };
  const powerBtn = (label) => el('button', 'power', `${icon('power')}<span>${label}</span>`);
  const chips = (items, onPick, cls = '') => {
    const wrap = el('div', `chips ${cls}`);
    wrap.setAttribute('role', 'radiogroup');
    items.forEach(([v, name, swatch]) => {
      const b = el('button', 'chip-b', swatch ? `<i style="background:${swatch}"></i><span></span>` : '<span></span>');
      b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.v = v;
      b.querySelector('span').textContent = name;
      b.addEventListener('click', () => { onPick(v); render(); });
      wrap.append(b);
    });
    wrap.update = (v) => $$('button', wrap).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.v === String(v))));
    return wrap;
  };
  const switchRow = (label, get, toggle) => {
    const row = el('div', 'srow', '<span></span><button type="button" class="sw" role="switch"><i></i></button>');
    row.querySelector('span').textContent = label;
    const b = row.querySelector('button');
    b.setAttribute('aria-label', label);
    b.addEventListener('click', () => { toggle(); render(); });
    row.update = () => sw(b, get());
    return row;
  };

  const sheets = {
    light(d) {
      const r = d.room;
      const s = vslider(`${r.name} brightness`, () => (r.light.on ? r.light.dim : 0), (v) => { if (v < 3) r.light.on = false; else { r.light.on = true; r.light.dim = v; } }, 'amber', 'bulb');
      const p = powerBtn('Lights');
      p.addEventListener('click', () => { r.light.on = !r.light.on; render(); });
      const warm = chips([[100, 'Candle', '#ffb257'], [75, 'Warm', '#ffd29a'], [45, 'Neutral', '#fff1dc'], [10, 'Daylight', '#e8f0ff']], (v) => { r.light.warm = +v; r.light.on = true; });
      const near = (w) => [100, 75, 45, 10].reduce((a, b) => (Math.abs(b - w) < Math.abs(a - w) ? b : a));
      shBody.append(el('div', 'sh-center'), el('p', 'sh-label', 'Colour'), warm, p);
      shBody.firstChild.append(s);
      return () => { s.update(r.light.on ? `${r.light.dim}%` : 'off'); sw(p, r.light.on); p.setAttribute('aria-pressed', String(r.light.on)); warm.update(near(r.light.warm)); return r.light.on ? `On · ${r.light.dim}%` : 'Off'; };
    },
    ac(d) {
      const r = d.room;
      const NS = 'http://www.w3.org/2000/svg';
      const wrap = el('div', 'thermo', `<button type="button" class="step" aria-label="One degree cooler">−</button><div class="dial" role="slider" tabindex="0" aria-label="${r.name} AC temperature" aria-valuemin="16" aria-valuemax="30"><svg viewBox="0 0 220 220" aria-hidden="true"><path class="track" pathLength="100"/><path class="val" pathLength="100"/><circle class="knob" r="11"/></svg><p><b></b><span></span></p></div><button type="button" class="step" aria-label="One degree warmer">+</button>`);
      const arc = (a0, a1, rad = 92) => { const p = (a) => [110 + Math.sin(a) * rad, 110 - Math.cos(a) * rad]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0} ${y0} A${rad} ${rad} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}`; };
      const A0 = -0.75 * Math.PI, A1 = 0.75 * Math.PI;
      $('.track', wrap).setAttribute('d', arc(A0, A1)); $('.val', wrap).setAttribute('d', arc(A0, A1));
      const dial = $('.dial', wrap);
      const [down, upB] = $$('.step', wrap);
      down.addEventListener('click', () => { r.ac.set = clamp(r.ac.set - 1, 16, 30); r.ac.on = true; render(); });
      upB.addEventListener('click', () => { r.ac.set = clamp(r.ac.set + 1, 16, 30); r.ac.on = true; render(); });
      const to = (e) => { const b = dial.getBoundingClientRect(); let a = Math.atan2(e.clientX - (b.left + b.width / 2), -(e.clientY - (b.top + b.height / 2))); a = clamp(a, A0, A1); const t = Math.round(16 + ((a - A0) / (A1 - A0)) * 14); if (t !== r.ac.set || !r.ac.on) { r.ac.set = t; r.ac.on = true; render(); } };
      dial.addEventListener('pointerdown', (e) => { dial.setPointerCapture(e.pointerId); to(e); });
      dial.addEventListener('pointermove', (e) => { if (dial.hasPointerCapture(e.pointerId)) to(e); });
      dial.addEventListener('keydown', (e) => { const st = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (!st) return; e.preventDefault(); r.ac.set = clamp(r.ac.set + st, 16, 30); r.ac.on = true; render(); });
      const fan = chips([['auto', 'Auto'], ['quiet', 'Quiet'], ['boost', 'Boost']], (v) => { r.ac.fan = v; r.ac.on = true; });
      const p = powerBtn('AC');
      p.addEventListener('click', () => { r.ac.on = !r.ac.on; render(); });
      shBody.append(wrap, el('p', 'sh-label', 'Fan'), fan, p);
      return () => {
        const f = (r.ac.set - 16) / 14, a = A0 + f * (A1 - A0);
        $('.val', wrap).setAttribute('stroke-dasharray', `${f * 100} 100`);
        $('.knob', wrap).setAttribute('cx', 110 + Math.sin(a) * 92); $('.knob', wrap).setAttribute('cy', 110 - Math.cos(a) * 92);
        $('b', dial).textContent = `${r.ac.set}°`;
        $('span', dial).textContent = `Inside ${r.temp.toFixed(1)}°`;
        dial.setAttribute('aria-valuenow', r.ac.set); dial.setAttribute('aria-valuetext', `${r.ac.set} degrees${r.ac.on ? '' : ', AC off'}`);
        wrap.classList.toggle('off', !r.ac.on);
        fan.update(r.ac.fan); sw(p, r.ac.on); p.setAttribute('aria-pressed', String(r.ac.on));
        const diff = r.temp - r.ac.set;
        return r.ac.on ? (diff > 0.4 ? `Cooling · ${Math.max(1, Math.round(diff * 6))} min to ${r.ac.set}°` : `Holding ${r.ac.set}°`) : 'Off';
      };
    },
    curtain(d) {
      const r = d.room;
      const s = vslider(`${r.name} curtains`, () => Math.round(r.curtain), (v) => { r.curtain = v; }, 'sand', 'curtain');
      const pre = chips([[0, 'Closed'], [50, 'Half'], [100, 'Open']], (v) => { r.curtain = +v; });
      shBody.append(el('div', 'sh-center'), pre);
      shBody.firstChild.append(s);
      return () => { s.update(curtainText(r.curtain)); pre.update([0, 50, 100].includes(Math.round(r.curtain)) ? Math.round(r.curtain) : ''); return curtainText(r.curtain); };
    },
    tv(d) {
      const r = d.room;
      const row = switchRow('Power', () => r.tv, () => { r.tv = !r.tv; });
      const src = chips([['tv', 'TV'], ['shahid', 'Streaming'], ['cam', 'Gate camera']], (v) => { r.tv = true; r.src = v; });
      shBody.append(row, el('p', 'sh-label', 'Source'), src);
      return () => { row.update(); src.update(r.src || 'tv'); return r.tv ? 'Playing' : 'Off'; };
    },
    garden() {
      const row = switchRow('Garden lights', () => F.garden.on, () => { F.garden.on = !F.garden.on; });
      const auto = switchRow('On at sunset, by themselves', () => F.autos.garden, () => { F.autos.garden = !F.autos.garden; });
      shBody.append(row, auto);
      return () => { row.update(); auto.update(); return F.garden.on ? 'On' : 'Off'; };
    },
    pool() {
      const row = switchRow('Pool light', () => F.pool.light, () => { F.pool.light = !F.pool.light; });
      const col = chips(poolColours.map(([c, n]) => [c, n, c]), (v) => { F.pool.colour = v; F.pool.light = true; }, 'swatches');
      shBody.append(row, el('p', 'sh-label', 'Colour'), col);
      return () => { row.update(); col.update(F.pool.colour); return F.pool.light ? 'On' : 'Off'; };
    },
    pump() {
      const row = switchRow('Pump', () => F.pool.pump, () => { F.pool.pump = !F.pool.pump; });
      const auto = switchRow('Run on solar, 10:00–15:00', () => F.autos.pump, () => { F.autos.pump = !F.autos.pump; });
      const note = el('p', 'sh-note');
      shBody.append(row, auto, note);
      return () => { row.update(); auto.update(); note.textContent = F.pool.pump ? `Using 1.1 kW. The panels are making ${kw(solarAt(F.hour))}.` : 'Filters the water for five hours a day.'; return F.pool.pump ? 'Running' : 'Off'; };
    },
    gate() {
      const big = el('button', 'btn big');
      big.type = 'button';
      big.addEventListener('click', () => setGate(!F.gateOpen));
      const camB = el('button', 'btn ghost', `${icon('cam')}See the gate camera`);
      camB.type = 'button';
      camB.addEventListener('click', () => showTab('security'));
      const note = el('p', 'sh-note');
      shBody.append(big, note, camB);
      return () => { big.textContent = F.gateOpen ? 'Close the gate' : 'Open the gate'; note.textContent = F.gateOpen ? 'It closes by itself after a short while.' : 'Shut and locked.'; return F.gateOpen ? 'Open' : 'Shut'; };
    },
  };
  function openSheet(d, from) {
    opener = from || null;
    shBody.innerHTML = '';
    $('#sh-room').textContent = d.room ? d.room.name : 'Outside';
    $('#sh-title').textContent = d.name;
    sheet.dataset.kind = d.key;
    current = { d, update: sheets[d.key](d) };
    sheet.hidden = false; scrim.hidden = false;
    requestAnimationFrame(() => { sheet.classList.add('open'); scrim.classList.add('open'); });
    if (d.room) F.select(d.room.id);
    else { F.onView.forEach((fn) => fn(d.key === 'gate' ? 'gate' : 'pool')); render(); }
    $('#sh-close').focus();
  }
  function closeSheet(restore = true) {
    if (!current) return;
    current = null;
    sheet.classList.remove('open'); scrim.classList.remove('open');
    setTimeout(() => { if (!current) { sheet.hidden = true; scrim.hidden = true; } }, still ? 0 : 260);
    if (restore && opener && document.contains(opener)) opener.focus();
  }
  $('#sh-close').addEventListener('click', () => closeSheet());
  scrim.addEventListener('click', () => closeSheet());
  sheet.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
    if (e.key !== 'Tab') return;
    const f = $$('button, [tabindex="0"], input', sheet).filter((x) => x.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  /* drag the sheet down to close it */
  {
    let y0 = null;
    $('.grab', sheet).parentElement.addEventListener('pointerdown', (e) => { if (e.target.closest('.sh-body')) return; y0 = e.clientY; });
    addEventListener('pointermove', (e) => { if (y0 != null) sheet.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
    addEventListener('pointerup', (e) => { if (y0 == null) return; const dy = e.clientY - y0; y0 = null; sheet.style.transform = ''; if (dy > 90) closeSheet(); });
  }
  $('#whole').addEventListener('click', () => { outsideOnly = false; F.select(null); });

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
    const li = el('li', 'item', `<i class="ib">${icon('lock')}</i><div><b></b><span></span></div><button type="button" class="lockb"></button>`);
    li.querySelector('b').textContent = l.name;
    li.querySelector('.lockb').addEventListener('click', () => { l.locked = !l.locked; log(`${l.name} ${l.locked ? 'locked' : 'unlocked'} from the app`); render(); });
    li.dataset.lock = l.id;
    locksEl.append(li);
  });
  const logEl = $('#log');
  function log(text) {
    const li = el('li', 'item', '<time></time><span></span>');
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
  setTimeout(() => { if (!rang && !document.hidden && !document.documentElement.classList.contains('is-embedded')) ring(); }, 55000);
  const send = (goal, after) => { visitor.leaving = true; visitor.goal = goal; ringBox.hidden = true; setTimeout(() => { visitor.here = false; after && after(); render(); }, 3200); };
  $('#r-open').addEventListener('click', () => { setGate(true, 'Gate opened for the courier'); visitor.goal = 1.25; send(1.25); });
  $('#r-talk').addEventListener('click', () => { log('You said: “Leave it by the door, thank you”'); visitor.parcel = true; send(-0.25, () => log('Parcel left at the gate')); });
  $('#r-no').addEventListener('click', () => { log('Bell ignored'); send(-0.25); });

  let camT = 0;
  const drawCam = (t) => {
    const W = cam.width, H = cam.height;
    const night = F.darkness(F.hour) > 0.55;
    const g = cx.createLinearGradient(0, 0, 0, H * 0.55);
    if (night) { g.addColorStop(0, '#0d1511'); g.addColorStop(1, '#1f3027'); } else { g.addColorStop(0, '#9cc9ea'); g.addColorStop(1, '#ead9bb'); }
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    cx.fillStyle = night ? '#26372d' : '#b4a184'; cx.fillRect(0, H * 0.55, W, H * 0.45);
    cx.fillStyle = night ? '#304538' : '#efe4cf'; cx.fillRect(0, H * 0.2, W * 0.18, H * 0.5); cx.fillRect(W * 0.82, H * 0.2, W * 0.18, H * 0.5);
    cx.strokeStyle = night ? '#3a5446' : '#7a5d3e'; cx.lineWidth = 10; cx.beginPath(); cx.moveTo(W * 0.9, H * 0.6); cx.quadraticCurveTo(W * 0.88, H * 0.3, W * 0.92, H * 0.08); cx.stroke();
    cx.fillStyle = night ? '#41604f' : '#4b7a3e';
    for (let i = 0; i < 6; i++) { cx.save(); cx.translate(W * 0.92, H * 0.08); cx.rotate(i * 1.05 + Math.sin(t / 900) * 0.04); cx.beginPath(); cx.ellipse(40, 0, 44, 9, 0, 0, Math.PI * 2); cx.fill(); cx.restore(); }
    if (visitor.here) {
      visitor.x += (visitor.goal - visitor.x) * 0.03;
      const px = visitor.x * W, py = H * 0.82, bob = Math.abs(visitor.goal - visitor.x) > 0.01 ? Math.sin(t / 90) * 3 : 0;
      cx.fillStyle = night ? '#9fd6b2' : '#2b4f8a'; cx.fillRect(px - 22, py - 120 + bob, 44, 72);
      cx.beginPath(); cx.arc(px, py - 140 + bob, 18, 0, Math.PI * 2); cx.fillStyle = night ? '#c4ecd2' : '#8a5a3c'; cx.fill();
      cx.fillStyle = night ? '#9fd6b2' : '#f2c14e'; cx.fillRect(px - 20, py - 160 + bob, 40, 8);
      cx.fillStyle = night ? '#86c69d' : '#1d2b4a'; cx.fillRect(px - 18, py - 48, 14, 48); cx.fillRect(px + 4, py - 48, 14, 48);
      if (!visitor.parcel || !visitor.leaving) { cx.fillStyle = night ? '#d4f5df' : '#c79a68'; cx.fillRect(px + 10, py - 96 + bob, 40, 32); }
    }
    if (visitor.parcel && (visitor.leaving || !visitor.here)) { cx.fillStyle = night ? '#d4f5df' : '#c79a68'; cx.fillRect(W * 0.46, H * 0.86, 44, 32); }
    camT += ((F.gateOpen ? 1 : 0) - camT) * 0.06;
    cx.fillStyle = night ? 'rgba(10,22,15,.92)' : 'rgba(96,70,48,.95)';
    const gx = W * 0.18 - camT * W * 0.64;
    for (let i = 0; i < 12; i++) cx.fillRect(gx, H * 0.24 + i * H * 0.062, W * 0.64, H * 0.04);
    if (night) { cx.fillStyle = 'rgba(90,255,150,.05)'; cx.fillRect(0, 0, W, H); }
    cx.fillStyle = 'rgba(255,255,255,.04)';
    for (let i = 0; i < 60; i++) cx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    const v = cx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.7);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.4)');
    cx.fillStyle = v; cx.fillRect(0, 0, W, H);
  };
  const camLoop = (t) => { requestAnimationFrame(camLoop); if (document.body.dataset.tab === 'security' && !document.hidden) drawCam(t); };
  requestAnimationFrame(camLoop);

  /* ---------- energy chart ---------- */
  const chart = $('#chart'), ch = chart.getContext('2d');
  const dayCurve = () => {
    const now = load(), pts = [];
    for (let h = 0; h <= 24; h += 0.25) pts.push({ h, use: h <= F.hour ? typical(h) : (h - F.hour < 0.25 ? now : forecast(h)), sol: solarAt(h), past: h <= F.hour });
    return pts;
  };
  const drawChart = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2), W = chart.clientWidth, H = chart.clientHeight;
    if (!W) return null;
    chart.width = W * dpr; chart.height = H * dpr;
    ch.setTransform(dpr, 0, 0, dpr, 0, 0);
    ch.clearRect(0, 0, W, H);
    const pts = dayCurve();
    const max = Math.max(4000, ...pts.map((p) => Math.max(p.use, p.sol))) * 1.1;
    const X = (h) => 26 + (h / 24) * (W - 32), Y = (w) => H - 20 - (w / max) * (H - 30);
    ch.font = '500 10px Inter, system-ui, sans-serif'; ch.fillStyle = '#8e8e93'; ch.strokeStyle = 'rgba(60,60,67,.1)'; ch.lineWidth = 1;
    for (let k = 0; k <= max; k += 2000) { ch.beginPath(); ch.moveTo(26, Y(k)); ch.lineTo(W - 6, Y(k)); ch.stroke(); ch.fillText(`${k / 1000}kW`.replace('0kW', '0'), 0, Y(k) + 3); }
    for (const h of [0, 6, 12, 18]) ch.fillText(`${h}:00`, X(h) - (h ? 12 : 0), H - 4);
    const sg = ch.createLinearGradient(0, Y(max), 0, Y(0)); sg.addColorStop(0, 'rgba(52,199,89,.45)'); sg.addColorStop(1, 'rgba(52,199,89,.05)');
    ch.beginPath(); ch.moveTo(X(0), Y(0)); pts.forEach((p) => ch.lineTo(X(p.h), Y(p.sol))); ch.lineTo(X(24), Y(0)); ch.closePath(); ch.fillStyle = sg; ch.fill();
    const line = (filter, dash, colour) => { ch.setLineDash(dash); ch.strokeStyle = colour; ch.lineWidth = 2; ch.lineJoin = 'round'; ch.beginPath(); let s = false; pts.forEach((p) => { if (!filter(p)) return; if (!s) { ch.moveTo(X(p.h), Y(p.use)); s = true; } else ch.lineTo(X(p.h), Y(p.use)); }); ch.stroke(); ch.setLineDash([]); };
    line((p) => p.past || p.h - F.hour < 0.25, [], '#ff9500');
    line((p) => p.h >= F.hour - 0.25, [3, 4], 'rgba(255,149,0,.6)');
    ch.fillStyle = '#ff9500'; ch.beginPath(); ch.arc(X(F.hour), Y(load()), 4, 0, Math.PI * 2); ch.fill();
    return pts;
  };

  /* ---------- install quote ---------- */
  const sizes = [['flat', 'Apartment', 4], ['town', 'Townhouse', 6], ['villa', 'Villa', 8], ['big', 'Large villa', 12]];
  const feats = [
    ['hub', 'Fanoos hub and this app', 145, () => 1, true],
    ['lights', 'Smart switches in every room', 38, (n) => n],
    ['ac', 'AC control', 32, (n) => n - 1],
    ['curtains', 'Motorised curtains, main rooms', 115, (n) => Math.ceil(n / 2)],
    ['locks', 'Two door locks', 89, () => 2],
    ['gate', 'Gate motor and bell camera', 135, () => 1],
    ['cams', 'Three outdoor cameras', 72, () => 3],
    ['solar', 'Solar and energy meter', 64, () => 1],
    ['pool', 'Pool light and pump', 98, () => 1],
  ];
  const plan = { size: 'villa', on: new Set(['hub', 'lights', 'ac', 'gate']) };
  sizes.forEach(([id, name, n]) => {
    const b = el('button', 'size', `<b></b><span>${n} rooms</span>`);
    b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.size = id;
    b.querySelector('b').textContent = name;
    b.addEventListener('click', () => { plan.size = id; renderPlan(); });
    $('#sizes').append(b);
  });
  const featsEl = $('#feats');
  feats.forEach(([id, name, , , fixed]) => {
    const li = el('li', 'item', '<label><input type="checkbox"><span class="cb" aria-hidden="true"></span><b></b><em></em></label>');
    const input = li.querySelector('input');
    input.checked = plan.on.has(id); input.disabled = Boolean(fixed); input.dataset.feat = id;
    li.querySelector('b').textContent = name;
    input.addEventListener('change', () => { input.checked ? plan.on.add(id) : plan.on.delete(id); renderPlan(); });
    featsEl.append(li);
  });
  function renderPlan() {
    const n = sizes.find((s) => s[0] === plan.size)[2];
    let total = 0, items = 0;
    $$('#sizes button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.size === plan.size)));
    feats.forEach(([id, , price, count]) => {
      const c = count(n);
      featsEl.querySelector(`[data-feat="${id}"]`).closest('label').querySelector('em').textContent = c > 1 ? `${c} × ${price}` : `${price}`;
      if (plan.on.has(id)) { total += price * c; items += c; }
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
    const add = (tag, attrs, parent = planSvg) => { const e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); parent.append(e); return e; };
    add('rect', { x: -0.6, y: -0.2, width: 17.2, height: 20.4, fill: '#ddd3c2', rx: 0.3 });
    add('rect', { x: -0.4, y: 11.2, width: 11.6, height: 8.8, fill: '#93a66a' });
    add('rect', { x: 1.2, y: 14.8, width: 7.2, height: 3.6, fill: F.pool.light ? F.pool.colour : '#4fb0c6', rx: 0.2, opacity: 0.9 });
    add('rect', { x: 11.5, y: 20.05, width: 4.9, height: 0.3, fill: F.gateOpen ? 'none' : '#6b4f36', stroke: '#6b4f36', 'stroke-width': 0.08, 'stroke-dasharray': F.gateOpen ? '0.2 0.2' : 'none' });
    for (const r of rooms) {
      const lvl = r.light.on ? r.light.dim / 100 : 0;
      const g = add('g', { 'data-room': r.id, style: 'cursor:pointer' });
      add('rect', { x: r.x, y: 11 - r.z - r.d, width: r.w, height: r.d, fill: lvl ? `hsl(${38 - (100 - r.light.warm) * 0.2} ${40 + r.light.warm * 0.5}% ${55 + lvl * 25}%)` : '#f6f3ee', stroke: F.selected === r.id ? '#e8963a' : '#3a3530', 'stroke-width': F.selected === r.id ? 0.2 : 0.1 }, g);
      const t = add('text', { x: r.x + r.w / 2, y: 11 - r.z - r.d / 2, 'text-anchor': 'middle', 'font-size': 0.6, fill: '#1c1c1e', 'font-family': 'Inter, sans-serif' }, g);
      t.textContent = `${r.name} · ${r.temp.toFixed(0)}°`;
      g.addEventListener('click', () => F.select(F.selected === r.id ? null : r.id));
    }
  };

  /* ---------- toasts ---------- */
  const toasts = $('#toasts');
  function toast(text, action, fn) {
    const t = el('div', 'toast', '<span></span>');
    t.querySelector('span').textContent = text;
    if (action) {
      const b = el('button'); b.type = 'button'; b.textContent = action;
      b.addEventListener('click', () => { fn(); t.remove(); });
      t.append(b);
    }
    toasts.append(t);
    while (toasts.children.length > 2) toasts.firstChild.remove();
    setTimeout(() => t.classList.add('out'), action ? 6000 : 3200);
    setTimeout(() => t.remove(), action ? 6500 : 3700);
  }

  /* ---------- render ---------- */
  function render() {
    const h = F.hour, out = F.outTemp(h), { rise, set } = F.sun(), dark = F.darkness(h);
    hourIn.value = h; hourOut.textContent = fmtHour(h);
    $('#sb-time').textContent = fmtHour(h);
    $('#now').classList.toggle('is-live', F.live);
    $$('.season button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.season === F.season)));
    $('#out-temp').textContent = `${out.toFixed(0)}°`;
    $('#out-sky').textContent = dark > 0.5 ? 'Clear night' : out > 40 ? 'Very hot' : out > 33 ? 'Hot and sunny' : 'Sunny';
    $('#wx use').setAttribute('href', dark > 0.5 ? '#i-moon' : '#i-sun');
    $('#sun-line').textContent = h > rise && h < set ? `Sunset ${fmtHour(set)}` : `Sunrise ${fmtHour(rise)}`;
    document.documentElement.style.setProperty('--dark', dark.toFixed(2));

    // status pills
    const lit = rooms.filter((x) => x.light.on).length, cooling = rooms.filter((x) => x.hasAc && x.ac.on).length, open = F.security.locks.filter((l) => !l.locked).length;
    const pills = [
      ['bulb', lit ? `${lit} room${lit > 1 ? 's' : ''} lit` : 'All dark', lit ? 'amber' : ''],
      ['snow', cooling ? `${cooling} cooling` : 'No AC on', cooling ? 'blue' : ''],
      ['shield', F.security.mode === 'off' ? (open ? `${open} unlocked` : 'Alarm off') : F.security.mode === 'home' ? 'Night alarm' : 'Away alarm', F.security.mode !== 'off' ? 'green' : open ? 'red' : ''],
      ['bolt', `${kw(load())} in use`, ''],
    ];
    const pillsEl = $('#pills');
    if (!pillsEl.children.length) pills.forEach(() => pillsEl.append(el('span', 'pill', '<svg aria-hidden="true"><use/></svg><span></span>')));
    pills.forEach(([ic, text, tone], i) => { const p = pillsEl.children[i]; p.querySelector('use').setAttribute('href', `#i-${ic}`); p.querySelector('span').textContent = text; p.className = `pill ${tone}`; });

    // scenes, room chips, tiles
    $$('.scene').forEach((b) => b.classList.toggle('ran', b.dataset.scene === lastScene));
    const filter = outsideOnly ? 'outside' : F.selected || 'all';
    $$('.rchip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.room === filter)));
    $$('.room-group').forEach((g) => {
      g.hidden = filter !== 'all' && g.dataset.group !== filter;
      const r = byId[g.dataset.group];
      g.querySelector('em').textContent = r ? `${r.temp.toFixed(0)}°` : `${out.toFixed(0)}°`;
    });
    for (const d of defs) {
      const on = d.isOn();
      d.el.classList.toggle('on', on);
      sw(d.el.querySelector('.t-ic'), on);
      d.el.querySelector('span').textContent = d.state();
      if (d.key === 'pool') d.el.style.setProperty('--pool', F.pool.colour);
    }
    $('#whole').hidden = !F.selected;
    $('#hint').hidden = !!F.selected;
    if (current) $('#sh-state').textContent = current.update();

    $$('[data-auto]').forEach((b) => sw(b, F.autos[b.dataset.auto]));

    // security
    $$('#arm button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.mode === F.security.mode)));
    $('#arm').dataset.mode = F.security.mode;
    F.security.locks.forEach((l) => {
      const li = locksEl.querySelector(`[data-lock="${l.id}"]`);
      li.classList.toggle('open', !l.locked);
      li.querySelector('span').textContent = l.locked ? 'Locked' : 'Unlocked';
      const b = li.querySelector('.lockb');
      b.textContent = l.locked ? 'Unlock' : 'Lock';
      b.setAttribute('aria-label', `${l.locked ? 'Unlock' : 'Lock'} the ${l.name.toLowerCase()}`);
    });
    $('#cam-time').textContent = fmtHour(h);
    $('#c-gate2').textContent = F.gateOpen ? 'Close the gate' : 'Open the gate';

    // energy
    if (document.body.dataset.tab === 'energy') {
      const use = load(), sol = solarAt(h);
      $('#e-use').textContent = kw(use); $('#e-solar').textContent = kw(sol);
      $('#e-grid').textContent = use > sol ? kw(use - sol) : `${kw(sol - use)} out`;
      const pts = drawChart() || [];
      let grid = 0;
      pts.forEach((p) => { grid += Math.max(0, p.use - p.sol) * 0.25; });
      $('#e-day').textContent = `${(grid / 1000).toFixed(1)} kWh`;
      $('#e-month').textContent = omr((grid / 1000) * 30 * 0.025);
      const list = devices().sort((a, b) => b.w - a.w).slice(0, 5), top = list[0] ? list[0].w : 1;
      const hogs = $('#hogs');
      hogs.innerHTML = '';
      list.forEach((d) => {
        const li = el('li', `item hog${d.ac ? ' ac' : ''}`, '<div><b></b><i><em></em></i></div><span></span>');
        li.querySelector('b').textContent = d.name;
        li.querySelector('span').textContent = d.w >= 1000 ? kw(d.w) : `${Math.round(d.w)} W`;
        li.querySelector('em').style.width = `${(d.w / top) * 100}%`;
        hogs.append(li);
      });
      const cold = rooms.filter((x) => x.ac.on && x.ac.set < 24).sort((a, b) => a.ac.set - b.ac.set)[0];
      const tip = $('#tip');
      if (cold) {
        const saved = (acWatts(cold, out) - acWatts(cold, out, 24)) / 1000 * 8 * 25;
        tip.innerHTML = '';
        tip.append(`The ${cold.name.toLowerCase()} AC is on ${cold.ac.set}°. At 24° it would save about ${Math.max(5, Math.round(saved))} baisa a day. `);
        const b = el('button'); b.type = 'button'; b.textContent = 'Set to 24°';
        b.addEventListener('click', () => { cold.ac.set = 24; toast(`${cold.name} AC set to 24°`); render(); });
        tip.append(b);
      } else if (sol > 1500 && use < sol) tip.textContent = 'The panels are making more than the home is using. A good time to run the washing machine.';
      else tip.textContent = 'Nothing to fix. Everything that is on is earning its keep.';
    }

    if (F.gl === false) drawPlan();
  }

  /* ---------- go ---------- */
  setStart();
  renderPlan();
  window.addEventListener('fanoos:gl', (e) => { if (!e.detail) { $('#hint').textContent = 'Tap a room on the plan'; render(); } });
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
  if (!seen && !document.documentElement.classList.contains('is-embedded')) setTimeout(() => toast('Everything works. Tap a tile, or press play under the villa.'), 1200);
})();

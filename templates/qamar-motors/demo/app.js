/* Qamar Motors demo: configurator state, fleet, compare, rental builder, lease, branches, chat. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');
const fmt = (n, d = 0) => n.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
const omr = (n, d = 3) => `OMR ${fmt(n, d)}`;

/* ---------- shared configurator state (read by car3d.js) ---------- */
const PAINTS = {
  ignition: { name: 'Ignition Orange', hex: '#d8441b', metal: 0.55 },
  lunar: { name: 'Lunar Silver', hex: '#a9b0b9', metal: 0.75 },
  obsidian: { name: 'Obsidian Black', hex: '#0f1114', metal: 0.5 },
  gulf: { name: 'Gulf Night Blue', hex: '#1b3a6b', metal: 0.65 },
  pearl: { name: 'Pearl White', hex: '#e6e4df', metal: 0.2 },
  wadi: { name: 'Wadi Green', hex: '#2a4637', metal: 0.6 },
};
const WHEELS = { turbine: { name: 'Aero Turbine 21″', short: 'Turbine' }, blade: { name: 'Blade Five 20″', short: 'Blade' }, lattice: { name: 'Lattice 20″', short: 'Lattice' } };
const TRIMS = { carbon: { name: 'Carbon Black', hex: '#1d1f23' }, saddle: { name: 'Saddle Tan', hex: '#8c5631' }, ivory: { name: 'Desert Ivory', hex: '#d9d0c0' } };
const VIEWS = { front: 'Front', side: 'Side', rear: 'Rear', cabin: 'Cabin' };
const config = { paint: 'ignition', wheel: 'turbine', trim: 'carbon', lights: false, view: 'front' };
window.QM = { PAINTS, WHEELS, TRIMS, config, gl: null };

/* ---------- car silhouettes in SVG ---------- */
const BODIES = {
  coupe: { xr: 64, xf: 196, R: 17, sill: 86, pts: [[14, 84], [12, 70], [20, 60], [60, 54], [100, 37], [136, 31], [164, 35], [190, 50], [228, 57], [247, 66], [249, 82]], glass: [[72, 53], [102, 40], [136, 35], [160, 38], [182, 51]], head: [238, 61], tail: [15, 64] },
  sedan: { xr: 64, xf: 198, R: 17, sill: 86, pts: [[13, 84], [12, 64], [22, 56], [52, 53], [80, 38], [112, 31], [150, 31], [178, 48], [228, 55], [247, 64], [249, 82]], glass: [[60, 53], [84, 40], [112, 34], [148, 34], [172, 50]], head: [238, 59], tail: [14, 60] },
  suv: { xr: 62, xf: 198, R: 19, sill: 82, pts: [[12, 80], [11, 46], [18, 30], [50, 26], [150, 25], [176, 44], [230, 50], [247, 58], [249, 80]], glass: [[20, 46], [26, 32], [54, 29], [148, 29], [170, 46]], head: [239, 54], tail: [13, 44] },
  suvl: { xr: 58, xf: 200, R: 19, sill: 82, pts: [[12, 80], [11, 44], [17, 28], [50, 24], [158, 23], [180, 44], [232, 50], [247, 58], [249, 80]], glass: [[19, 44], [24, 30], [52, 27], [156, 27], [174, 46]], head: [240, 54], tail: [13, 42] },
  mpv: { xr: 62, xf: 198, R: 17, sill: 84, pts: [[12, 82], [11, 38], [18, 22], [60, 19], [146, 19], [190, 42], [232, 49], [248, 58], [249, 82]], glass: [[20, 42], [26, 24], [60, 22], [144, 22], [184, 43]], head: [240, 53], tail: [13, 38] },
  hatch: { xr: 74, xf: 186, R: 16, sill: 86, pts: [[30, 84], [28, 58], [34, 40], [60, 34], [124, 31], [150, 40], [174, 50], [214, 54], [230, 62], [231, 82]], glass: [[38, 50], [44, 40], [62, 37], [122, 34], [146, 42], [166, 51]], head: [222, 58], tail: [30, 50] },
  roadster: { xr: 66, xf: 196, R: 17, sill: 86, pts: [[14, 84], [12, 68], [22, 60], [90, 56], [130, 55], [160, 54], [196, 54], [230, 58], [247, 66], [249, 82]], glass: [[146, 55], [162, 40], [168, 40], [158, 55]], head: [238, 62], tail: [15, 64], open: true },
};
function catmull(p, closed) {
  let d = `M${p[0][0]} ${p[0][1]}`;
  const n = p.length, g = (i) => p[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}
function bodyPath(B) {
  const cy = 98 - B.R, Ra = B.R + 4, dx = Math.sqrt(Ra * Ra - (B.sill - cy) ** 2).toFixed(1), last = B.pts[B.pts.length - 1];
  const big = B.sill > cy ? 1 : 0;
  return `${catmull(B.pts)} L${last[0]} ${B.sill} L${B.xf + +dx} ${B.sill} A${Ra} ${Ra} 0 ${big} 0 ${B.xf - dx} ${B.sill} L${B.xr + +dx} ${B.sill} A${Ra} ${Ra} 0 ${big} 0 ${B.xr - dx} ${B.sill} L${B.pts[0][0]} ${B.sill} Z`;
}
let uidN = 0;
function rimSVG(cx, cy, r, style, id) {
  const rr = r * 0.68;
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0b0c0e"/><circle cx="${cx}" cy="${cy}" r="${r - 1.2}" fill="none" stroke="#24272c" stroke-width="1"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="url(#rim${id})"/>`;
  const line = (a, r0, r1, w, c) => `<line x1="${(cx + Math.cos(a) * r0).toFixed(2)}" y1="${(cy + Math.sin(a) * r0).toFixed(2)}" x2="${(cx + Math.cos(a) * r1).toFixed(2)}" y2="${(cy + Math.sin(a) * r1).toFixed(2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  if (style === 'blade') { s += `<circle cx="${cx}" cy="${cy}" r="${rr - 0.6}" fill="#15181c"/>`; for (let i = 0; i < 5; i++) for (const o of [-0.13, 0.13]) s += line(i * 1.2566 + o - 1.57, rr * 0.25, rr * 0.95, r * 0.08, '#c9ced5'); }
  else if (style === 'lattice') { s += `<circle cx="${cx}" cy="${cy}" r="${rr - 0.6}" fill="#101215"/>`; for (let i = 0; i < 14; i++) { const a = i * 0.4488; s += line(a, rr * 0.22, rr * 0.95, r * 0.035, '#8a929c'); s += line(a + 0.3, rr * 0.22, rr * 0.95, r * 0.035, '#5d646d'); } }
  else { s += `<circle cx="${cx}" cy="${cy}" r="${rr - 0.6}" fill="#3a3f46"/>`; for (let i = 0; i < 9; i++) { const a = i * 0.698; s += line(a, rr * 0.38, rr * 0.86, r * 0.07, '#e1e6ec'); } }
  s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.16}" fill="#d5dbe3"/>`;
  return s;
}
function carSVG(type, color, o = {}) {
  const B = BODIES[type], id = `c${++uidN}`, cy = 98 - B.R;
  const paint = o.paintVar ? 'var(--paint)' : color;
  const d = bodyPath(B);
  const gl = B.glass;
  const glassD = B.open ? catmull(gl) + ' Z' : `${catmull(gl)} Z`;
  const belt = Math.max(...gl.map((p) => p[1]));
  const shoulder = `M${gl[0][0] - 4} ${belt + 7} C${(gl[0][0] + B.xf) / 2} ${belt + 4} ${B.xf} ${belt + 4} ${B.head[0] - 8} ${B.head[1] - 1}`;
  const wheel = o.wheel || 'blade';
  return `<svg viewBox="0 0 260 110" ${o.attrs || 'aria-hidden="true" focusable="false"'}>
<defs>
<linearGradient id="sh${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".32" stop-color="#fff" stop-opacity=".06"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
<linearGradient id="gl${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4552"/><stop offset=".45" stop-color="#121820"/><stop offset=".6" stop-color="#26303b"/><stop offset="1" stop-color="#0b0f14"/></linearGradient>
<radialGradient id="rim${id}"><stop offset="0" stop-color="#5a616a"/><stop offset="1" stop-color="#1b1e22"/></radialGradient>
<radialGradient id="fl${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="rf${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="bm${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe6ff" stop-opacity=".45"/><stop offset="1" stop-color="#cfe6ff" stop-opacity="0"/></linearGradient>
<mask id="mk${id}"><rect x="0" y="98" width="260" height="12" fill="url(#rf${id})"/></mask>
</defs>
<g mask="url(#mk${id})" opacity=".55"><g transform="translate(0 196) scale(1 -1)"><path d="${d}" fill="${paint}"/></g></g>
<ellipse cx="${(B.xr + B.xf) / 2}" cy="97" rx="${(B.xf - B.xr) / 2 + 40}" ry="5" fill="url(#fl${id})"/>
${o.lights ? `<path class="beam" d="M${B.head[0]} ${B.head[1]} L262 ${B.head[1] - 6} L262 ${B.head[1] + 22} Z" fill="url(#bm${id})"/>` : ''}
<path d="${d}" fill="${paint}"/>
<path d="${d}" fill="url(#sh${id})"/>
<path d="${glassD}" fill="url(#gl${id})" stroke="#07090b" stroke-width="1.2"/>
${B.open ? '' : `<path d="M${gl[0][0] + 6} ${belt - 4} L${gl[gl.length - 2][0] - 6} ${gl[gl.length - 2][1] + 6}" stroke="#fff" stroke-opacity=".12" stroke-width="3"/>`}
<path d="${shoulder}" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="1"/>
<path d="M${B.xr + 24} ${B.sill - 3} L${B.xf - 24} ${B.sill - 3}" stroke="#000" stroke-opacity=".5" stroke-width="2.5" stroke-linecap="round"/>
<rect x="${B.head[0] - 10}" y="${B.head[1] - 1.6}" width="12" height="3.2" rx="1.6" fill="#eaf4ff"${o.lights ? ' filter="drop-shadow(0 0 4px #cfe6ff)"' : ''}/>
<rect x="${B.tail[0] - 1}" y="${B.tail[1] - 1.5}" width="9" height="3" rx="1.5" fill="#ff3a22"${o.lights ? ' filter="drop-shadow(0 0 4px #ff3a22)"' : ''}/>
${rimSVG(B.xr, cy, B.R, wheel, id)}${rimSVG(B.xf, cy, B.R, wheel, id)}
</svg>`;
}

/* ---------- radio group helper ---------- */
function radioGroup(el, items, value, onChange, make) {
  el.innerHTML = '';
  const btns = items.map((it) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.value = it.value;
    make(b, it); el.append(b); return b;
  });
  const set = (v, focus, fire = true) => {
    btns.forEach((b) => { const on = b.dataset.value === String(v); b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    if (fire) onChange(String(v));
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => set(b.dataset.value));
    b.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      set(btns[(i + d + btns.length) % btns.length].dataset.value, true);
    });
  });
  set(value, false, false);
  return { set: (v) => set(v, false, false), get: () => btns.find((b) => b.getAttribute('aria-checked') === 'true')?.dataset.value };
}

/* ---------- toast ---------- */
const toastEl = $('#toast'); let toastT;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3600); }

/* ---------- number tween ---------- */
function tweenNum(el, to, render, ms = 650) {
  const from = el._v ?? to; el._v = to;
  if (reduceQ.matches || from === to) { el.textContent = render(to); return; }
  const t0 = performance.now(); const id = (el._tid = (el._tid || 0) + 1);
  const step = (now) => {
    if (el._tid !== id) return;
    const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3);
    el.textContent = render(from + (to - from) * e);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ============ MENU ============ */
const burger = $('.burger'), nav = $('#nav');
const closeMenu = (focus) => { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); if (focus) burger.focus(); };
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open);
  if (open) nav.querySelector('a').focus();
});
nav.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) closeMenu(true); });
matchMedia('(min-width:1081px)').addEventListener('change', () => closeMenu());

/* ============ CONFIGURATOR ============ */
const stage = $('#stage'), fallback = $('#fallback'), vState = $('#viewer-state');
function renderFallback() {
  stage.style.setProperty('--paint', PAINTS[config.paint].hex);
  fallback.innerHTML = carSVG('coupe', null, { paintVar: true, wheel: config.wheel, lights: config.lights });
  const svg = fallback.firstElementChild;
  svg.style.transform = config.view === 'rear' ? 'scaleX(-1)' : '';
}
function setConfig(key, value, announce = true) {
  config[key] = value;
  const out = $(`[data-out="${key}"]`);
  const names = { paint: PAINTS, wheel: WHEELS, trim: TRIMS };
  if (out && names[key]) out.textContent = names[key][value].name;
  document.dispatchEvent(new CustomEvent('qm:config', { detail: { key, value } }));
  renderFallback();
  if (announce) {
    const label = { paint: 'Paint', wheel: 'Wheels', trim: 'Interior', view: 'Camera', lights: 'Lights' }[key];
    const v = names[key] ? names[key][value].name : key === 'view' ? VIEWS[value] : value ? 'on' : 'off';
    vState.textContent = `${label}: ${v}`;
  }
}
radioGroup($('[data-group="paint"]'), Object.entries(PAINTS).map(([value, p]) => ({ value, ...p })), config.paint, (v) => setConfig('paint', v), (b, it) => { b.className = 'sw'; b.style.setProperty('--c', it.hex); b.setAttribute('aria-label', it.name); b.title = it.name; });
radioGroup($('[data-group="wheel"]'), Object.entries(WHEELS).map(([value, w]) => ({ value, ...w })), config.wheel, (v) => setConfig('wheel', v), (b, it) => { b.textContent = it.short; b.setAttribute('aria-label', it.name); });
radioGroup($('[data-group="trim"]'), Object.entries(TRIMS).map(([value, t]) => ({ value, ...t })), config.trim, (v) => setConfig('trim', v), (b, it) => { b.className = 'sw'; b.style.setProperty('--c', it.hex); b.setAttribute('aria-label', it.name); b.title = it.name; });
const viewGroup = radioGroup($('[data-group="view"]'), Object.entries(VIEWS).map(([value, name]) => ({ value, name })), config.view, (v) => setConfig('view', v), (b, it) => { b.textContent = it.name; });
const lightsBtn = $('[data-lights]');
lightsBtn.addEventListener('click', () => {
  const on = lightsBtn.getAttribute('aria-checked') !== 'true';
  lightsBtn.setAttribute('aria-checked', String(on)); lightsBtn.querySelector('.sw-txt').textContent = on ? 'On' : 'Off';
  setConfig('lights', on);
});
renderFallback();
$('[data-rent-spec]').addEventListener('click', () => {
  R.car = 'gte';
  R.spec = `${PAINTS[config.paint].name} · ${WHEELS[config.wheel].name} · ${TRIMS[config.trim].name} interior`;
  $('#r-car').value = 'gte';
  goStep(1, true);
  renderRent();
  $('#rent').scrollIntoView({ behavior: reduceQ.matches ? 'auto' : 'smooth' });
  toast('Spec added to your rental');
});

/* ============ FLEET ============ */
const CARS = [
  { id: 'gte', name: 'Qamar GT-E', type: 'sports', body: 'coupe', color: '#d8441b', seats: 4, trans: 'auto', fuel: 'electric', hp: 480, acc: 3.9, eco: '520 km range', ecoN: 520, lug: 280, day: 68, week: 420, month: 1490, dep: 300, price: 31500, line: 'Our showroom star. Silent, brutal, and it charges while you sleep.' },
  { id: 'gt', name: 'Qamar GT', type: 'sports', body: 'coupe', color: '#a9b0b9', seats: 2, trans: 'manual', fuel: 'petrol', hp: 420, acc: 4.3, eco: '11.2 L/100 km', ecoN: 11.2, lug: 180, day: 58, week: 360, month: 1290, dep: 300, price: 27800, line: 'Six-speed manual, two seats and the coast road to Sur.' },
  { id: 'sahil', name: 'Sahil Roadster', type: 'sports', body: 'roadster', color: '#1b3a6b', seats: 2, trans: 'manual', fuel: 'petrol', hp: 280, acc: 5.4, eco: '8.9 L/100 km', ecoN: 8.9, lug: 150, day: 44, week: 275, month: 980, dep: 250, price: 21500, line: 'Roof down at sunset in Qurum. Back up in twelve seconds.' },
  { id: 'corniche', name: 'Corniche', type: 'sedan', body: 'sedan', color: '#e6e4df', seats: 5, trans: 'auto', fuel: 'hybrid', hp: 245, acc: 7.1, eco: '5.8 L/100 km', ecoN: 5.8, lug: 480, day: 22, week: 135, month: 450, dep: 100, price: 13900, line: 'The quiet business sedan. Hybrid, roomy, easy to park.' },
  { id: 'cornichee', name: 'Corniche E', type: 'sedan', body: 'sedan', color: '#2a4637', seats: 5, trans: 'auto', fuel: 'electric', hp: 300, acc: 6.0, eco: '560 km range', ecoN: 560, lug: 450, day: 26, week: 160, month: 540, dep: 150, price: 15600, line: 'All-electric executive sedan with the longest range we offer.' },
  { id: 'dune', name: 'Dune SUV', type: 'suv', body: 'suv', color: '#0f1114', seats: 5, trans: 'auto', fuel: 'petrol', hp: 310, acc: 6.8, eco: '10.1 L/100 km', ecoN: 10.1, lug: 620, day: 32, week: 199, month: 690, dep: 150, price: 19800, line: 'All-wheel drive for Jebel Akhdar weekends and wadi tracks.' },
  { id: 'jebel', name: 'Jebel 7', type: 'seven', body: 'suvl', color: '#5a6069', seats: 7, trans: 'auto', fuel: 'petrol', hp: 340, acc: 7.4, eco: '11.8 L/100 km', ecoN: 11.8, lug: 780, day: 38, week: 235, month: 820, dep: 150, price: 22400, line: 'Three rows, real luggage space, and 4x4 when you need it.' },
  { id: 'majlis', name: 'Majlis Van', type: 'seven', body: 'mpv', color: '#c9ccd1', seats: 7, trans: 'auto', fuel: 'hybrid', hp: 230, acc: 9.0, eco: '6.9 L/100 km', ecoN: 6.9, lug: 900, day: 30, week: 185, month: 640, dep: 150, price: 17200, line: 'Sliding doors, captain’s chairs. The family airport run, sorted.' },
  { id: 'volt', name: 'Volt City', type: 'city', body: 'hatch', color: '#d8441b', seats: 5, trans: 'auto', fuel: 'electric', hp: 170, acc: 7.8, eco: '410 km range', ecoN: 410, lug: 360, day: 15, week: 92, month: 310, dep: 100, price: 9800, line: 'Small outside, big inside. Free charging at all three branches.' },
];
const carById = (id) => CARS.find((c) => c.id === id);
const TYPE = { sports: 'Sports', sedan: 'Sedan', suv: 'SUV', seven: '7-seater', city: 'City' };
const ICON = {
  seat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v9h9l2 7M7 13l-1 7M10 9h5"/></svg>',
  gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5v14M12 5v14M18 5v7H6"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>',
  fuel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15M3 20h13M14 9h2l2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3M7 8h5"/></svg>',
};
const fState = { type: 'all', seats: 0, trans: 'any', ev: false, sort: 'rec' };
let compare = [];
const carsEl = $('#cars');
function renderCars() {
  let list = CARS.filter((c) => (fState.type === 'all' || c.type === fState.type) && c.seats >= fState.seats && (fState.trans === 'any' || c.trans === fState.trans) && (!fState.ev || c.fuel === 'electric'));
  if (fState.sort === 'lo') list.sort((a, b) => a.day - b.day);
  if (fState.sort === 'hi') list.sort((a, b) => b.day - a.day);
  if (fState.sort === 'hp') list.sort((a, b) => b.hp - a.hp);
  carsEl.innerHTML = list.map((c, i) => `<li class="car${compare.includes(c.id) ? ' is-cmp' : ''}" style="animation-delay:${reduceQ.matches ? 0 : i * 45}ms">
  <div class="car-fig"><div class="car-tags">${c.fuel === 'electric' ? '<span class="tag tag-ev">Electric</span>' : c.fuel === 'hybrid' ? '<span class="tag">Hybrid</span>' : ''}${c.trans === 'manual' ? '<span class="tag">Manual</span>' : ''}</div>${carSVG(c.body, c.color, { wheel: c.type === 'sports' ? 'turbine' : c.type === 'suv' || c.type === 'seven' ? 'lattice' : 'blade' })}</div>
  <div class="car-body">
    <div class="car-name"><h3>${c.name}</h3><span class="car-type">${TYPE[c.type]}</span></div>
    <p class="car-line">${c.line}</p>
    <div class="specs"><span>${ICON.seat}${c.seats} seats</span><span>${ICON.gear}${c.trans === 'auto' ? 'Automatic' : 'Manual'}</span><span>${c.fuel === 'electric' ? ICON.bolt : ICON.fuel}${c.eco}</span></div>
    <dl class="prices"><div><dt>Day</dt><dd>OMR ${c.day}</dd></div><div><dt>Week</dt><dd>OMR ${c.week}</dd></div><div><dt>Month</dt><dd>OMR ${fmt(c.month)}</dd></div></dl>
    <div class="car-act"><button class="btn btn-acc btn-sm" type="button" data-rent="${c.id}">Rent<span class="sr"> the ${c.name}</span></button><button class="cmp-tg" type="button" aria-pressed="${compare.includes(c.id)}" data-cmp="${c.id}"><span class="tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span>Compare<span class="sr"> the ${c.name}</span></button></div>
  </div></li>`).join('');
  $('#empty').hidden = list.length > 0;
  $('#f-count').textContent = `Showing ${list.length} of ${CARS.length} cars`;
}
const typeGroup = radioGroup($('[data-group="ftype"]'), [{ value: 'all', name: 'All' }, ...Object.entries(TYPE).map(([value, name]) => ({ value, name }))], 'all', (v) => { fState.type = v; renderCars(); }, (b, it) => { b.textContent = it.name; });
const transGroup = radioGroup($('[data-group="ftrans"]'), [{ value: 'any', name: 'Any gearbox' }, { value: 'auto', name: 'Automatic' }, { value: 'manual', name: 'Manual' }], 'any', (v) => { fState.trans = v; renderCars(); }, (b, it) => { b.textContent = it.name; });
$('#f-seats').addEventListener('change', (e) => { fState.seats = +e.target.value; renderCars(); });
$('#f-sort').addEventListener('change', (e) => { fState.sort = e.target.value; renderCars(); });
const evBtn = $('#f-ev');
evBtn.addEventListener('click', () => { fState.ev = evBtn.getAttribute('aria-checked') !== 'true'; evBtn.setAttribute('aria-checked', String(fState.ev)); renderCars(); });
$('[data-reset]').addEventListener('click', () => {
  Object.assign(fState, { type: 'all', seats: 0, trans: 'any', ev: false }); typeGroup.set('all'); transGroup.set('any');
  $('#f-seats').value = '0'; evBtn.setAttribute('aria-checked', 'false'); renderCars();
});
carsEl.addEventListener('click', (e) => {
  const r = e.target.closest('[data-rent]'), c = e.target.closest('[data-cmp]');
  if (r) rentCar(r.dataset.rent);
  if (c) toggleCompare(c.dataset.cmp, c);
});
function rentCar(id) {
  R.car = id; R.spec = id === 'gte' ? R.spec : null; $('#r-car').value = id;
  goStep(1, true); renderRent();
  $('#rent').scrollIntoView({ behavior: reduceQ.matches ? 'auto' : 'smooth' });
  toast(`${carById(id).name} added to your rental`);
}
const tray = $('#tray');
function toggleCompare(id, btn) {
  if (compare.includes(id)) compare = compare.filter((x) => x !== id);
  else if (compare.length >= 3) { toast('You can compare up to 3 cars'); return; }
  else compare.push(id);
  $$('[data-cmp]').forEach((b) => { const on = compare.includes(b.dataset.cmp); b.setAttribute('aria-pressed', String(on)); b.closest('.car').classList.toggle('is-cmp', on); });
  renderTray();
  if (btn) btn.focus();
}
function renderTray() {
  tray.hidden = compare.length === 0;
  $('#tray-cars').innerHTML = compare.map((id) => `<span>${carById(id).name}</span>`).join('');
  $('#tray-n').textContent = compare.length;
  $('[data-open-compare]').disabled = compare.length < 2;
  $('[data-open-compare]').setAttribute('aria-label', compare.length < 2 ? 'Compare: pick at least 2 cars' : `Compare ${compare.length} cars`);
  requestAnimationFrame(() => { document.documentElement.style.setProperty('--tray', tray.hidden ? '0px' : `${tray.offsetHeight}px`); window.dispatchEvent(new Event('qm:tray')); });
}
$('[data-clear-compare]').addEventListener('click', () => { compare = []; $$('[data-cmp]').forEach((b) => { b.setAttribute('aria-pressed', 'false'); b.closest('.car').classList.remove('is-cmp'); }); renderTray(); });
const dlg = $('#cmp');
$('[data-open-compare]').addEventListener('click', () => {
  const cs = compare.map(carById);
  const rows = [
    ['Body', (c) => TYPE[c.type]],
    ['Seats', (c) => c.seats, 'max'],
    ['Gearbox', (c) => (c.trans === 'auto' ? 'Automatic' : 'Manual')],
    ['Power', (c) => `${c.hp} hp`, 'max', (c) => c.hp],
    ['0–100 km/h', (c) => `${c.acc} s`, 'min', (c) => c.acc],
    ['Energy', (c) => c.eco],
    ['Luggage', (c) => `${c.lug} L`, 'max', (c) => c.lug],
    ['Per day', (c) => `OMR ${c.day}`, 'min', (c) => c.day],
    ['Per week', (c) => `OMR ${c.week}`, 'min', (c) => c.week],
    ['Per month', (c) => `OMR ${fmt(c.month)}`, 'min', (c) => c.month],
    ['Deposit', (c) => `OMR ${c.dep}`, 'min', (c) => c.dep],
  ];
  const body = rows.map(([label, f, best, num]) => {
    const vals = cs.map((c) => (num ? num(c) : f(c)));
    const target = best === 'max' ? Math.max(...vals) : best === 'min' ? Math.min(...vals) : null;
    const allSame = vals.every((v) => v === vals[0]);
    return `<tr><th scope="row">${label}</th>${cs.map((c, i) => { const isBest = best && !allSame && vals[i] === target; return `<td${isBest ? ' class="best"' : ''}>${f(c)}${isBest ? '<span class="sr"> (best)</span>' : ''}</td>`; }).join('')}</tr>`;
  }).join('');
  $('#cmp-body').innerHTML = `<table><thead><tr><td></td>${cs.map((c) => `<th scope="col">${carSVG(c.body, c.color, { wheel: 'blade' })}<b>${c.name}</b></th>`).join('')}</tr></thead><tbody>${body}<tr><th scope="row"><span class="sr">Action</span></th>${cs.map((c) => `<td><button class="btn btn-acc btn-sm" type="button" data-cmp-rent="${c.id}">Rent<span class="sr"> the ${c.name}</span></button></td>`).join('')}</tr></tbody></table>`;
  dlg.showModal();
});
$('[data-close-compare]').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); const r = e.target.closest('[data-cmp-rent]'); if (r) { dlg.close(); rentCar(r.dataset.cmpRent); } });

/* ============ RENTAL BUILDER ============ */
const BRANCHES = {
  airport: { name: 'Airport · Seeb', short: 'Airport', note: 'Arrivals hall, open 24 hours', fee: 6 },
  qurum: { name: 'City · Qurum', short: 'Qurum', note: 'Showroom, 08:00 – 22:00', fee: 0 },
  khuwair: { name: 'Business · Al Khuwair', short: 'Al Khuwair', note: 'Express desk, 07:30 – 19:00', fee: 0 },
};
const COVER = {
  essential: { name: 'Essential', day: 0, excess: 400, note: 'Included. Excess OMR 400' },
  plus: { name: 'Plus', day: 4, excess: 150, note: 'Excess drops to OMR 150' },
  complete: { name: 'Complete', day: 8, excess: 0, note: 'Zero excess, tyres & glass, half deposit' },
};
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = new Date(); today.setHours(0, 0, 0, 0);
const R = { step: 1, car: 'gte', spec: null, pick: iso(addDays(today, 1)), pickT: '10:00', ret: iso(addDays(today, 4)), retT: '10:00', branch: 'airport', retb: 'same', cover: 'plus', km: 'std', child: 0, driver: false, hotel: false, hotelName: '', add: false, wifi: false };
const times = []; for (let h = 6; h <= 23; h++) for (const m of ['00', '30']) times.push(`${String(h).padStart(2, '0')}:${m}`);
['#r-pick-t', '#r-ret-t'].forEach((s) => { $(s).innerHTML = times.map((t) => `<option>${t}</option>`).join(''); $(s).value = '10:00'; });
$('#r-car').innerHTML = CARS.map((c) => `<option value="${c.id}">${c.name} · from OMR ${c.day}/day</option>`).join('');
$('#r-pick').value = R.pick; $('#r-ret').value = R.ret; $('#r-pick').min = iso(today); $('#r-ret').min = iso(today);

radioGroup($('[data-group="branch"]'), Object.entries(BRANCHES).map(([value, b]) => ({ value, ...b })), R.branch, (v) => { R.branch = v; renderRent(); }, (b, it) => { b.className = 'opt-card'; b.innerHTML = `<b>${it.name}</b><span>${it.note}</span><span class="oc-price">${it.fee ? `Airport fee OMR ${it.fee}` : 'No branch fee'}</span>`; });
radioGroup($('[data-group="cover"]'), Object.entries(COVER).map(([value, c]) => ({ value, ...c })), R.cover, (v) => { R.cover = v; renderRent(); }, (b, it) => { b.className = 'opt-card'; b.innerHTML = `<b>${it.name}</b><span>${it.note}</span><span class="oc-price">${it.day ? `OMR ${it.day} a day` : 'Included'}</span>`; });
radioGroup($('[data-group="km"]'), [{ value: 'std', name: '250 km a day included' }, { value: 'unl', name: 'Unlimited · OMR 4 a day' }], R.km, (v) => { R.km = v; renderRent(); }, (b, it) => { b.textContent = it.name; });

function dt(d, t) { const [y, m, dd] = d.split('-').map(Number); const [h, mi] = t.split(':').map(Number); return new Date(y, m - 1, dd, h, mi); }
function quote() {
  const c = carById(R.car);
  const a = dt(R.pick, R.pickT), b = dt(R.ret, R.retT);
  const valid = !!(R.pick && R.ret) && b > a;
  const days = valid ? Math.max(1, Math.ceil((b - a) / 864e5 - 0.042)) : 1;
  let rate = c.day, plan = 'Daily rate';
  if (days >= 28) { rate = c.month / 30; plan = 'Monthly rate'; } else if (days >= 7) { rate = c.week / 7; plan = 'Weekly rate'; }
  const rental = rate * days, save = c.day * days - rental;
  const sportsK = c.type === 'sports' ? 1.5 : 1;
  const lines = [[`Rental · ${days} day${days > 1 ? 's' : ''} × ${omr(rate, 3)}`, rental]];
  if (save > 0.001) lines.push([`${plan} saving`, -0, 'save', save]);
  const cover = COVER[R.cover].day * days * sportsK; if (cover) lines.push([`${COVER[R.cover].name} cover`, cover]);
  if (R.km === 'unl') lines.push(['Unlimited mileage', 4 * days]);
  if (R.child) lines.push([`Child seat × ${R.child}`, 2 * R.child * days]);
  if (R.driver) lines.push(['Chauffeur', 30 * days]);
  if (R.hotel) lines.push(['Hotel delivery & collection', 10]);
  if (R.add) lines.push(['Additional driver', 3 * days]);
  if (R.wifi) lines.push(['Pocket Wi-Fi', 1.5 * days]);
  if (BRANCHES[R.branch].fee) lines.push(['Airport fee', BRANCHES[R.branch].fee]);
  const retb = R.retb === 'same' ? R.branch : R.retb;
  if (retb !== R.branch) lines.push(['One-way return', 8]);
  if ($('#d-age').value === '21') lines.push(['Young driver', 5 * days]);
  const sub = lines.reduce((s, l) => s + l[1], 0), vat = sub * 0.05;
  const dep = c.dep * (R.cover === 'complete' ? 0.5 : 1);
  return { c, a, b, valid, days, rate, plan, save, lines, sub, vat, total: sub + vat, dep, retb };
}
const fmtDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
let liveT;
function renderRent() {
  const q = quote();
  $('#r-spec').hidden = !(R.spec && R.car === 'gte');
  $('#r-spec').textContent = R.spec ? `Your spec: ${R.spec}` : '';
  const err = $('#r-date-err');
  if (!q.valid) { err.textContent = 'Return must be after pick-up.'; $('#r-ret').setAttribute('aria-invalid', 'true'); }
  else { err.textContent = ''; $('#r-ret').removeAttribute('aria-invalid'); }
  $('#sum-car').innerHTML = `${carSVG(q.c.body, q.c.id === 'gte' && R.spec ? PAINTS[config.paint].hex : q.c.color, { wheel: q.c.id === 'gte' && R.spec ? config.wheel : 'blade' })}<b>${q.c.name}</b><span>${q.valid ? `${fmtDate(q.a)} ${R.pickT} → ${fmtDate(q.b)} ${R.retT}` : 'Choose your dates'}</span><span>${BRANCHES[R.branch].short}${q.retb !== R.branch ? ` → ${BRANCHES[q.retb].short}` : ''}</span><span class="rate">${q.plan}</span>`;
  $('#sum-lines').innerHTML = q.lines.map(([l, v, cls, s]) => `<div${cls ? ` class="${cls}"` : ''}><dt>${l}</dt><dd>${cls === 'save' ? `−${fmt(s, 3)}` : fmt(v, 3)}</dd></div>`).join('') + `<div><dt>VAT 5%</dt><dd>${fmt(q.vat, 3)}</dd></div>`;
  tweenNum($('#sum-total'), q.total, (v) => omr(v, 3));
  $('[data-total-mini]').textContent = omr(q.total, 3);
  $('#sum-dep').innerHTML = `<b>Deposit OMR ${fmt(q.dep)}</b>, pre-authorised on your card at the counter and released within 7 days of return. ${R.cover === 'complete' ? 'Halved with Complete cover.' : 'Halve it with Complete cover.'} Excess: OMR ${COVER[R.cover].excess}.`;
  $('#hotel-wrap').hidden = !R.hotel;
  clearTimeout(liveT); liveT = setTimeout(() => { $('#sum-live').textContent = `Total ${omr(q.total, 3)} including VAT, ${q.days} days, ${q.plan.toLowerCase()}.`; }, 700);
  return q;
}
$('#r-car').addEventListener('change', (e) => { R.car = e.target.value; renderRent(); });
[['#r-pick', 'pick'], ['#r-ret', 'ret'], ['#r-pick-t', 'pickT'], ['#r-ret-t', 'retT'], ['#r-retb', 'retb']].forEach(([s, k]) => $(s).addEventListener('change', (e) => {
  R[k] = e.target.value;
  if (k === 'pick' && R.pick) { $('#r-ret').min = R.pick; if (R.ret <= R.pick) { R.ret = iso(addDays(dt(R.pick, '00:00'), 3)); $('#r-ret').value = R.ret; } }
  renderRent();
}));
$$('[data-step-btn]').forEach((b) => b.addEventListener('click', () => { R.child = Math.max(0, Math.min(3, R.child + +b.dataset.stepBtn)); $('#x-child').textContent = R.child; renderRent(); }));
[['#x-driver', 'driver'], ['#x-hotel', 'hotel'], ['#x-add', 'add'], ['#x-wifi', 'wifi']].forEach(([s, k]) => $(s).addEventListener('change', (e) => { R[k] = e.target.checked; renderRent(); }));
$('#x-hotel-name').addEventListener('input', (e) => { R.hotelName = e.target.value; });
$('#d-age').addEventListener('change', renderRent);

const form = $('#rent-form'), stepsEl = $('#steps');
function setErr(input, msg) {
  const e = $(`#${input.id}-err`);
  if (msg) { input.setAttribute('aria-invalid', 'true'); if (e) e.textContent = msg; }
  else { input.removeAttribute('aria-invalid'); if (e) e.textContent = ''; }
  return !msg;
}
function validate(step) {
  if (step === 1) { const q = quote(); if (!q.valid) { $('#r-ret').focus(); return false; } return true; }
  if (step === 3) {
    const name = $('#d-name'), phone = $('#d-phone'), email = $('#d-email'), lic = $('#d-lic'), age = $('#d-age');
    const ok = [
      setErr(name, name.value.trim().length < 2 ? 'Please enter your full name.' : ''),
      setErr(phone, phone.value.replace(/\D/g, '').length < 7 ? 'Please enter a mobile number we can text.' : ''),
      setErr(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Please enter a valid email address.'),
      setErr(age, age.value === '21' && carById(R.car).type === 'sports' ? 'Sports models need a driver aged 25 or over. Choose another car or driver.' : ''),
      setErr(lic, lic.checked ? '' : 'Please confirm you’ll bring your licence.'),
    ];
    const first = [name, phone, email, age, lic][ok.indexOf(false)];
    if (first) { first.focus(); return false; }
  }
  return true;
}
let maxStep = 1;
function goStep(n, silent) {
  R.step = n; maxStep = Math.max(maxStep, n);
  $$('.step', form).forEach((f) => { f.hidden = +f.dataset.step !== n; });
  $$('button', stepsEl).forEach((b) => {
    const s = +b.dataset.goto;
    if (s === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    b.classList.toggle('is-done', s < n);
  });
  $('[data-prev]').hidden = n === 1;
  $('[data-next]').textContent = n === 4 ? 'Confirm booking request' : 'Continue';
  if (n === 4) renderReview();
  form.hidden = false; $('#done').hidden = true; stepsEl.hidden = false;
  if (!silent) { const first = $(`.step[data-step="${n}"]`, form).querySelector('input,select,button,[tabindex="0"]'); if (first) first.focus({ preventScroll: true }); $('#rb').scrollIntoView({ behavior: reduceQ.matches ? 'auto' : 'smooth', block: 'start' }); }
}
stepsEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-goto]'); if (!b) return;
  const to = +b.dataset.goto;
  if (to <= R.step) { goStep(to); return; }
  for (let s = R.step; s < to; s++) { if (!validate(s)) { goStep(s, true); validate(s); return; } }
  goStep(to);
});
$('[data-prev]').addEventListener('click', () => goStep(Math.max(1, R.step - 1)));
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate(R.step)) return;
  if (R.step < 4) { goStep(R.step + 1); return; }
  const q = quote();
  const ref = `QM-${String(Math.floor(1000 + Math.random() * 9000))}`;
  $('[data-done-car]').textContent = q.c.name; $('[data-done-ref]').textContent = ref;
  form.hidden = true; stepsEl.hidden = true; $('#done').hidden = false; $('#done').focus();
});
function renderReview() {
  const q = quote();
  const extras = [R.child && `${R.child} child seat${R.child > 1 ? 's' : ''}`, R.driver && 'Chauffeur', R.hotel && `Hotel delivery${R.hotelName ? ` (${R.hotelName})` : ''}`, R.add && 'Additional driver', R.wifi && 'Pocket Wi-Fi'].filter(Boolean);
  const rows = [
    ['Car', `${q.c.name}${R.spec && R.car === 'gte' ? ` · ${R.spec}` : ''}`, 1],
    ['Dates', `${fmtDate(q.a)} ${R.pickT} → ${fmtDate(q.b)} ${R.retT} (${q.days} days, ${q.plan.toLowerCase()})`, 1],
    ['Branch', `${BRANCHES[R.branch].name}${q.retb !== R.branch ? `, return to ${BRANCHES[q.retb].name}` : ''}`, 1],
    ['Cover', `${COVER[R.cover].name} · ${R.km === 'unl' ? 'unlimited km' : '250 km a day'}`, 2],
    ['Extras', extras.length ? extras.join(', ') : 'None', 2],
    ['Driver', `${$('#d-name').value.trim()} · ${$('#d-email').value.trim()}`, 3],
    ['Total', `${omr(q.total, 3)} incl. VAT, paid at the counter. Deposit OMR ${fmt(q.dep)}.`, 0],
  ];
  $('#review').innerHTML = rows.map(([k, v, s]) => `<div><dt>${k}</dt><dd><span>${v.replace(/</g, '&lt;')}</span>${s ? `<button type="button" data-edit="${s}">Edit<span class="sr"> ${k.toLowerCase()}</span></button>` : ''}</dd></div>`).join('');
}
$('#review').addEventListener('click', (e) => { const b = e.target.closest('[data-edit]'); if (b) goStep(+b.dataset.edit); });
$('[data-restart]').addEventListener('click', () => { form.reset(); Object.assign(R, { child: 0, driver: false, hotel: false, add: false, wifi: false }); $('#x-child').textContent = '0'; $('#r-car').value = R.car; $('#r-pick').value = R.pick; $('#r-ret').value = R.ret; $('#r-pick-t').value = R.pickT; $('#r-ret-t').value = R.retT; maxStep = 1; goStep(1); renderRent(); });
renderRent();

/* ============ LEASE ============ */
const L = { car: 'gte', term: 36, km: 20000, down: 10, maint: true };
$('#l-car').innerHTML = CARS.map((c) => `<option value="${c.id}">${c.name} · OMR ${fmt(c.price)}</option>`).join('');
const RESID = { 12: 0.66, 24: 0.56, 36: 0.48, 48: 0.41 };
function lease(c, term, km, down, maint) {
  const P = c.price, D = P * down / 100;
  const rv = P * Math.max(0.2, RESID[term] - (km - 15000) / 5000 * 0.015);
  const dep = (P - D - rv) / term, fin = (P - D + rv) * 0.0024;
  const ins = P * 0.024 / 12, svc = maint ? 14 + km / 10000 * 3 : 0;
  const carPart = (dep + fin) * 1.05, svcPart = (ins + svc) * 1.05;
  const monthly = carPart + svcPart;
  return { monthly, carPart, svcPart, D, rv, sign: D + monthly, total: D + monthly * term };
}
radioGroup($('[data-group="term"]'), [12, 24, 36, 48].map((t) => ({ value: String(t) })), '36', (v) => { L.term = +v; renderLease(); }, (b, it) => { b.textContent = `${it.value} mo`; b.setAttribute('aria-label', `${it.value} months`); });
const termGroupEl = $('[data-group="term"]');
const kmIn = $('#l-km'), downIn = $('#l-down');
const fill = (el) => el.style.setProperty('--p', `${(el.value - el.min) / (el.max - el.min) * 100}%`);
kmIn.addEventListener('input', () => { L.km = +kmIn.value; fill(kmIn); renderLease(); });
downIn.addEventListener('input', () => { L.down = +downIn.value; fill(downIn); renderLease(); });
$('#l-car').addEventListener('change', (e) => { L.car = e.target.value; renderLease(); });
$('#l-maint').addEventListener('change', (e) => { L.maint = e.target.checked; renderLease(); });
fill(kmIn); fill(downIn);

// chart
const chart = $('#l-chart'), NS = 'http://www.w3.org/2000/svg';
const TERMS = [12, 24, 36, 48];
let CX0, CX1, CY0 = 22, CY1 = 236, gl = [], bars = [], chartW = 0;
const mk = (tag, attrs, parent = chart) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.append(e); return e; };
function buildChart() {
  const small = chart.parentElement.clientWidth < 480;
  const W = small ? 360 : 560;
  if (W === chartW) return false;
  chartW = W;
  const fs = small ? { v: 15, t: 14, s: 12, a: 12 } : { v: 13, t: 13, s: 11, a: 11 };
  [...chart.childNodes].forEach((n) => { if (n.nodeName !== 'title') n.remove(); });
  chart.setAttribute('viewBox', `0 0 ${W} 300`);
  CX0 = small ? 46 : 64; CX1 = W - (small ? 6 : 20);
  mk('defs', {}).innerHTML = '<linearGradient id="barA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8659"/><stop offset="1" stop-color="#ff5b2e"/></linearGradient><linearGradient id="barGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5b2e" stop-opacity=".28"/><stop offset="1" stop-color="#ff5b2e" stop-opacity="0"/></linearGradient>';
  const gridG = mk('g', {}); gl = [];
  for (let i = 0; i <= 4; i++) { const y = CY1 - (CY1 - CY0) * i / 4; gl.push({ line: mk('line', { x1: CX0, x2: CX1, y1: y, y2: y, stroke: 'rgba(213,219,227,.1)' }, gridG), text: mk('text', { x: CX0 - 8, y: y + 4, 'text-anchor': 'end', fill: '#8d97a3', 'font-size': fs.a, 'font-family': 'Azeret Mono, monospace' }, gridG) }); }
  const slot = (CX1 - CX0) / 4, bw = Math.min(72, slot * 0.68);
  bars = TERMS.map((t, i) => {
    const x = CX0 + slot * i + (slot - bw) / 2, g = mk('g', { class: 'bar-hit' });
    const glow = mk('rect', { x: x - 8, width: bw + 16, y: CY0, height: CY1 - CY0, fill: 'url(#barGlow)', opacity: 0 }, g);
    const b = mk('rect', { x, width: bw, rx: 2, fill: '#7d8894' }, g);
    const a = mk('rect', { x, width: bw, rx: 2, fill: 'url(#barA)' }, g);
    const v = mk('text', { x: x + bw / 2, 'text-anchor': 'middle', fill: '#eef1f5', 'font-size': fs.v, 'font-family': 'Azeret Mono, monospace' }, g);
    mk('text', { x: x + bw / 2, y: CY1 + 24, 'text-anchor': 'middle', fill: '#eef1f5', 'font-size': fs.t, 'font-family': 'Titillium Web, sans-serif', 'font-weight': 700 }, g).textContent = small ? `${t} mo` : `${t} months`;
    const tot = mk('text', { x: x + bw / 2, y: CY1 + 44, 'text-anchor': 'middle', fill: '#8d97a3', 'font-size': fs.s, 'font-family': 'Azeret Mono, monospace' }, g);
    g.addEventListener('click', () => { termGroupEl.querySelector(`[data-value="${t}"]`).click(); });
    return { glow, a, b, v, tot, x, small };
  });
  mk('line', { x1: CX0, x2: CX1, y1: CY1, y2: CY1, stroke: 'rgba(213,219,227,.35)' });
  return true;
}
buildChart();
new ResizeObserver(() => { if (buildChart() && cur) drawChart(cur); }).observe(chart.parentElement);
let cur = null, chartRaf = 0;
function niceMax(v) { const s = [100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000]; return s.find((x) => x >= v) || Math.ceil(v / 500) * 500; }
function drawChart(st) {
  gl.forEach((g, i) => { g.text.textContent = fmt(st.max * i / 4); });
  const h = (v) => (CY1 - CY0) * v / st.max;
  bars.forEach((b, i) => {
    const d = st.bars[i], ha = h(d.a), hb = h(d.b);
    b.b.setAttribute('y', CY1 - hb); b.b.setAttribute('height', Math.max(0, hb));
    b.a.setAttribute('y', CY1 - hb - ha); b.a.setAttribute('height', Math.max(0, ha - 2));
    b.v.setAttribute('y', CY1 - hb - ha - 9); b.v.textContent = fmt(d.a + d.b);
    b.glow.setAttribute('y', CY1 - hb - ha - 34); b.glow.setAttribute('height', Math.max(0, hb + ha + 34));
    b.glow.setAttribute('opacity', d.sel.toFixed(3));
    b.a.setAttribute('opacity', (0.45 + 0.55 * d.sel).toFixed(3));
    b.tot.textContent = `${b.small ? '' : 'total '}${fmt(d.total / 1000, 1)}k`;
  });
}
function renderLease() {
  const c = carById(L.car);
  const all = TERMS.map((t) => lease(c, t, L.km, L.down, L.maint));
  const r = all[TERMS.indexOf(L.term)];
  const target = { max: niceMax(Math.max(...all.map((x) => x.monthly)) * 1.12), bars: all.map((x, i) => ({ a: x.carPart, b: x.svcPart, total: x.total, sel: TERMS[i] === L.term ? 1 : 0 })) };
  $('#l-km-out').textContent = `${fmt(L.km)} km`;
  $('#l-down-out').textContent = `${L.down}% · OMR ${fmt(r.D)}`;
  downIn.setAttribute('aria-valuetext', `${L.down} percent, OMR ${fmt(r.D)}`);
  kmIn.setAttribute('aria-valuetext', `${fmt(L.km)} kilometres a year`);
  tweenNum($('#l-month'), r.monthly, (v) => `OMR ${fmt(v)}`);
  $('#l-sign').textContent = `OMR ${fmt(r.sign)}`;
  $('#l-total').textContent = `OMR ${fmt(r.total)}`;
  $('#l-buy').textContent = `OMR ${fmt(r.rv)}`;
  $('#l-live').textContent = `OMR ${fmt(r.monthly)} a month over ${L.term} months.`;
  $('#l-chart-t').textContent = `Monthly payment by lease term for the ${c.name}: ${TERMS.map((t, i) => `${t} months OMR ${fmt(all[i].monthly)}`).join(', ')}.`;
  if (!cur || reduceQ.matches) { cur = target; drawChart(cur); return; }
  const from = JSON.parse(JSON.stringify(cur)), t0 = performance.now();
  cancelAnimationFrame(chartRaf);
  const step = (now) => {
    const k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 3);
    const lerp = (x, y) => x + (y - x) * e;
    cur = { max: lerp(from.max, target.max), bars: target.bars.map((b, i) => ({ a: lerp(from.bars[i].a, b.a), b: lerp(from.bars[i].b, b.b), total: lerp(from.bars[i].total, b.total), sel: lerp(from.bars[i].sel, b.sel) })) };
    drawChart(cur);
    if (k < 1) chartRaf = requestAnimationFrame(step);
  };
  chartRaf = requestAnimationFrame(step);
}
renderLease();
$('[data-lease-cta]').addEventListener('click', () => selectBranch('qurum'));

/* ============ BRANCHES ============ */
const BR = {
  airport: { name: 'Airport desk', addr: 'Arrivals hall, Seeb, Muscat', hours: [['Every day', 'Open 24 hours']], open: () => true, services: ['Meet & greet', 'Flight tracking', 'EV fast charging', 'Late returns'] },
  qurum: { name: 'Qurum showroom', addr: 'Qurum Heights, Qurum, Muscat', hours: [['Saturday – Thursday', '08:00 – 22:00'], ['Friday', '14:00 – 22:00']], open: (d, m) => (d === 5 ? m >= 840 && m < 1320 : m >= 480 && m < 1320), services: ['3D showroom', 'Test drives', 'Lease advisors', 'Hotel delivery hub'] },
  khuwair: { name: 'Al Khuwair business desk', addr: 'Business District, Al Khuwair, Muscat', hours: [['Sunday – Thursday', '07:30 – 19:00'], ['Saturday', '09:00 – 17:00'], ['Friday', 'Closed']], open: (d, m) => (d === 5 ? false : d === 6 ? m >= 540 && m < 1020 : m >= 450 && m < 1140), services: ['Corporate accounts', 'Lease handovers', 'Express returns'] },
};
function muscatNow() {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Muscat', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const g = (t) => p.find((x) => x.type === t)?.value;
  const d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday'));
  return { d, m: +g('hour') * 60 + +g('minute') };
}
const tabs = $$('[role="tab"]'), panel = $('#pan-branch');
function selectBranch(id, focus) {
  tabs.forEach((t) => { const on = t.dataset.branch === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
  panel.setAttribute('aria-labelledby', `tab-${id}`);
  const b = BR[id], now = muscatNow(), open = b.open(now.d, now.m);
  panel.innerHTML = `<h3>${b.name}</h3><p class="addr">${b.addr}</p><p class="open-now${open ? '' : ' shut'}">${open ? 'Open now' : 'Closed now'} · Muscat time</p><dl>${b.hours.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><ul aria-label="Services">${b.services.map((s) => `<li>${s}</li>`).join('')}</ul><div class="cta-row" style="margin-top:4px"><button class="btn btn-acc btn-sm" type="button" data-pick="${id}">Pick up here</button><button class="btn btn-ghost btn-sm" type="button" data-dir>Get directions</button></div>`;
  $$('.pin').forEach((p) => p.classList.toggle('is-on', p.dataset.pin === id));
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectBranch(t.dataset.branch));
  t.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; let j = null;
    if (d) j = (i + d + tabs.length) % tabs.length; if (e.key === 'Home') j = 0; if (e.key === 'End') j = tabs.length - 1;
    if (j === null) return; e.preventDefault(); selectBranch(tabs[j].dataset.branch, true);
  });
});
$$('.pin').forEach((p) => { p.style.cursor = 'pointer'; p.addEventListener('click', () => selectBranch(p.dataset.pin)); });
panel.addEventListener('click', (e) => {
  const pick = e.target.closest('[data-pick]');
  if (pick) {
    const id = pick.dataset.pick; R.branch = id;
    $('[data-group="branch"]').querySelector(`[data-value="${id}"]`).click();
    goStep(1, true); $('#rent').scrollIntoView({ behavior: reduceQ.matches ? 'auto' : 'smooth' });
    toast(`Pick-up set to ${BRANCHES[id].name}`);
  }
  if (e.target.closest('[data-dir]')) toast('On a live site this opens directions in your maps app. Demo: nothing is opened.');
});
selectBranch('airport');

/* ============ CHAT ============ */
const fab = $('#chat-fab'), chat = $('#chat');
const openChat = (open) => {
  chat.hidden = !open; fab.setAttribute('aria-expanded', String(open));
  if (open) chat.querySelector('[data-chat-close]').focus(); else { fab.focus(); window.dispatchEvent(new Event('qm:tray')); }
};
fab.addEventListener('click', () => openChat(chat.hidden));
chat.querySelector('[data-chat-close]').addEventListener('click', () => openChat(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !chat.hidden) openChat(false); });

// Keep the floating chat button off the configurator controls: when its resting spot would
// cover them, slide it to the nearest clear spot as a compact round button, or tuck it away.
const fabGuard = $$('.config, .spec-card'), topBar = $('#top');
let fabFull = 0, fabRaf = 0;
const placeFab = () => {
  if (fabRaf) return;
  fabRaf = requestAnimationFrame(() => {
    fabRaf = 0;
    if (!chat.hidden) return;
    const vh = window.innerHeight, h = fab.offsetHeight, gap = 12;
    if (!fab.classList.contains('is-mini')) fabFull = fab.offsetWidth;
    const right = fab.getBoundingClientRect().right, left = right - fabFull;
    const baseTop = vh - parseFloat(getComputedStyle(fab).bottom) - h;
    const rects = fabGuard.map((el) => el.getBoundingClientRect())
      .filter((r) => r.width && r.right > left - gap && r.left < right + gap && r.bottom > 0 && r.top < vh);
    const minTop = Math.max(0, topBar.getBoundingClientRect().bottom) + gap;
    const free = (y) => y >= minTop && y <= baseTop + 0.5 && rects.every((r) => y + h + gap <= r.top || y >= r.bottom + gap);
    const spots = [baseTop, ...rects.flatMap((r) => [r.top - gap - h, r.bottom + gap])].filter(free).sort((a, b) => b - a);
    const lift = spots.length ? Math.round(baseTop - spots[0]) : 0;
    fab.style.setProperty('--lift', `${lift}px`);
    fab.classList.toggle('is-mini', lift > 0);
    fab.classList.toggle('is-tucked', !spots.length);
  });
};
['scroll', 'resize', 'load', 'qm:tray'].forEach((t) => window.addEventListener(t, placeFab, { passive: true }));
if ('ResizeObserver' in window) { const ro = new ResizeObserver(placeFab); fabGuard.forEach((el) => ro.observe(el)); ro.observe(document.body); }
placeFab();

/* ============ REVEAL ============ */
const rise = $$('[data-rise]');
if ('IntersectionObserver' in window && !reduceQ.matches) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  rise.forEach((el) => io.observe(el));
} else rise.forEach((el) => el.classList.add('is-in'));

renderCars();
})();

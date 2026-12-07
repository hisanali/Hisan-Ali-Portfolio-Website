// Falak Airways: the same journey without WebGL. Layered SVG scenes driven by the same timeline:
// sky and aircraft, a push into one window, the two cabins in perspective, a seat plan you can click,
// an opening seat, and the view out. Used for ?nogl, for browsers without WebGL2 and if the context is lost.
import { SEATS, seatById, store, matches } from '/templates/falak-air/demo/seats.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const f1 = (n) => n.toFixed(1);

const DEFS = `<defs>
<linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a2c"/><stop offset=".42" stop-color="#1a2a78"/><stop offset=".68" stop-color="#6d3f86"/><stop offset=".86" stop-color="#d0685a"/><stop offset="1" stop-color="#f6ad62"/></linearGradient>
<radialGradient id="st-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7bd"/><stop offset=".18" stop-color="#ffb26b" stop-opacity=".9"/><stop offset="1" stop-color="#ff8a5c" stop-opacity="0"/></radialGradient>
<linearGradient id="st-fus" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf1e2"/><stop offset=".55" stop-color="#eccfb8"/><stop offset="1" stop-color="#8f6f8f"/></linearGradient>
<linearGradient id="st-cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b9b4"/><stop offset=".5" stop-color="#8f7fb4"/><stop offset="1" stop-color="#3b3a78"/></linearGradient>
<linearGradient id="st-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3684"/><stop offset=".55" stop-color="#b9504c"/><stop offset="1" stop-color="#f6ad62"/></linearGradient>
<linearGradient id="st-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset="1" stop-color="#c8743c"/></linearGradient>
<linearGradient id="st-ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a66"/><stop offset=".5" stop-color="#b68aa6"/><stop offset="1" stop-color="#f1d9c0"/></linearGradient>
<linearGradient id="st-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e2cd"/><stop offset="1" stop-color="#c79f8e"/></linearGradient>
<linearGradient id="st-fab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4759b4"/><stop offset="1" stop-color="#232d74"/></linearGradient>
<linearGradient id="st-lea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e6c9"/><stop offset="1" stop-color="#cdb083"/></linearGradient>
<filter id="st-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
</defs>`;

function cloudBank(y, s, o, seed) {
  let out = '', r = seed;
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 16; i++) { const x = -80 + i * 115 + rnd() * 60, rr = (50 + rnd() * 70) * s; out += `<ellipse cx="${f1(x)}" cy="${f1(y - rnd() * 30 * s)}" rx="${f1(rr * 1.5)}" ry="${f1(rr)}"/>`; }
  return `<g fill="url(#st-cl)" opacity="${o}" filter="url(#st-soft)">${out}<rect x="-100" y="${y}" width="1800" height="400"/></g>`;
}
function skyBack() {
  let stars = '', r = 11;
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) stars += `<circle cx="${f1(rnd() * 1600)}" cy="${f1(rnd() * 380)}" r="${(0.5 + rnd() * 1.1).toFixed(2)}" opacity="${(0.3 + rnd() * 0.6).toFixed(2)}"/>`;
  return `<rect width="1600" height="900" fill="url(#st-sky)"/><g fill="#eef0ff">${stars}</g><circle cx="330" cy="760" r="330" fill="url(#st-sun)"/>${cloudBank(735, 0.7, 0.75, 5)}`;
}

/* ----- scene 1: the aircraft, side on ----- */
const WX = 452, WY = 505; // the window we fly through
function exterior() {
  let wins = '';
  for (let i = 0; i < 37; i++) { const x = WX - 6 + i * 19.5; wins += `<rect x="${f1(x)}" y="${WY - 8}" width="12" height="16" rx="5" fill="#2a1a22"/><rect x="${f1(x + 1.6)}" y="${WY - 6.4}" width="8.800" height="12.800" rx="3.600" fill="url(#st-glow)"/>`; }
  const word = '<g fill="none" stroke="#0b1233" stroke-width="3.200" transform="translate(520 448) scale(.9)"><path d="M14.600 1.300H1.300v19.400M1.300 11h10.500"/><path d="M26.600 20.700 36.500 1.300l9.900 19.400"/><path d="M58.900 1.300v19.400h13"/><path d="M83.400 20.700 93.300 1.300l9.900 19.400"/><path d="M115.700 1.300v19.400M130.300 1.300 115.700 13.300M120 9.900l10.600 10.800"/></g>';
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${DEFS}${skyBack()}<g class="cam">
    <path d="M1150 478 1262 318q10-12 30-10l34 4-62 172z" fill="#0b1233"/><g fill="none" stroke="#d8b97f" stroke-width="3" transform="translate(1262 392) scale(1.5)"><ellipse rx="19" ry="8.600" transform="rotate(-24)"/><path d="M-4.400 6.900a8 8 0 1 1 11.700-9.400"/></g>
    <path d="M1180 520l190-20q16 0 16 8t-16 8l-190 22z" fill="#d9c0b4"/>
    <path d="M250 520q4-40 96-52l790-10q150 6 232 44l14 10-14 10q-90 40-240 46l-790-2q-84-8-88-46z" fill="url(#st-fus)"/>
    <path d="M1010 458l120 0q150 6 238 46l-40 0q-150-30-330-36z" fill="#0b1233" opacity=".92"/><path d="M996 462q200 4 360 44" fill="none" stroke="#d8b97f" stroke-width="2"/>
    <path d="M300 486q26-12 60-14l6 12q-36 2-58 12z" fill="#0b1233"/>
    ${wins}${word}
    <path d="M700 540 1210 600q30 6 40 20l-420-12q-90-20-170-56z" fill="#e3c9bd"/><path d="M700 540 1210 600" stroke="#fff3e2" stroke-width="2" fill="none"/>
    <path d="M1236 612q14-30 34-52l-8 54z" fill="#d9c0b4"/>
    <g><rect x="770" y="574" width="150" height="62" rx="30" fill="#161d4d"/><ellipse cx="786" cy="605" rx="16" ry="29" fill="#0a0f2c" stroke="#d8b97f" stroke-width="2.500"/><ellipse cx="786" cy="605" rx="6" ry="11" fill="#c9cfe6"/></g>
    <rect class="st-hero" x="${WX - 6}" y="${WY - 8}" width="12" height="16" rx="5" fill="#2a1a22"/><rect x="${f1(WX - 4.4)}" y="${f1(WY - 6.4)}" width="8.800" height="12.800" rx="3.600" fill="#3a2440"/>
    <clipPath id="st-wclip"><rect x="${f1(WX - 4.4)}" y="${f1(WY - 6.4)}" width="8.800" height="12.800" rx="3.600"/></clipPath>
    <g clip-path="url(#st-wclip)"><g transform="translate(${WX - 4.4} ${WY - 6.4}) scale(.0055)"><rect width="1600" height="900" fill="url(#st-ceil)" transform="scale(1 2.600)"/><rect y="1500" width="1600" height="900" fill="#141a45"/><circle cx="1260" cy="560" r="330" fill="#ffd9a0" opacity=".16"/><circle cx="1260" cy="560" r="70" fill="#ffe6bd"/><rect x="330" y="1080" width="940" height="1300" rx="150" fill="url(#st-lea)"/><rect x="470" y="860" width="660" height="380" rx="130" fill="#f8eeda"/><path d="M470 1420h660M470 1640h660" stroke="#c9ad7c" stroke-width="14" fill="none" opacity=".7"/><rect x="1240" y="1500" width="300" height="60" rx="30" fill="#d8b97f"/></g></g>
    <rect x="${WX - 6}" y="${WY - 8}" width="12" height="16" rx="5" fill="none" stroke="#d8b97f" stroke-width=".22" opacity=".8"/>
  </g>${cloudBank(840, 1.25, 0.95, 9)}</svg>`;
}

/* ----- scenes 2 and 3: the cabins, in one-point perspective ----- */
const VX = 800, VY = 420, K = 760, EYE = 1.42;
const P = (x, y, z) => [VX + (x * K) / z, VY + ((EYE - y) * K) / z];
const poly = (pts, fill, extra = '') => `<path d="M${pts.map((p) => f1(p[0]) + ' ' + f1(p[1])).join('L')}z" fill="${fill}" ${extra}/>`;
function shell(z0, z1) {
  let s = `<rect width="1600" height="900" fill="url(#st-ceil)"/>`;
  s += poly([P(-1.8, 0, z0), P(1.8, 0, z0), P(1.8, 0, z1), P(-1.8, 0, z1)], '#11173f');
  for (const sd of [-1, 1]) {
    s += poly([P(sd * 1.8, 0, z0), P(sd * 1.86, 1.66, z0), P(sd * 1.86, 1.66, z1), P(sd * 1.8, 0, z1)], 'url(#st-wall)');
    s += poly([P(sd * 1.86, 1.62, z0), P(sd * 0.82, 1.78, z0), P(sd * 0.82, 1.78, z1), P(sd * 1.86, 1.62, z1)], '#e9d6c3');
    s += poly([P(sd * 0.82, 1.78, z0), P(sd * 0.74, 2.24, z0), P(sd * 0.74, 2.24, z1), P(sd * 0.82, 1.78, z1)], '#f6e7d4');
    s += `<path d="M${P(sd * 0.74, 2.24, z0).map(f1).join(' ')}L${P(sd * 0.74, 2.24, z1).map(f1).join(' ')}" stroke="#ffcf9a" stroke-width="5" opacity=".9"/>`;
    s += `<path d="M${P(sd * 0.3, 0.005, z0).map(f1).join(' ')}L${P(sd * 0.3, 0.005, z1).map(f1).join(' ')}" stroke="#f4efe6" stroke-width="2.500" opacity=".85"/>`;
    for (let z = z1 - 0.3; z > z0 + 0.2; z -= 0.52) s += poly([P(sd * 1.84, 0.9, z), P(sd * 1.84, 1.27, z), P(sd * 1.84, 1.27, z + 0.26), P(sd * 1.84, 0.9, z + 0.26)], 'url(#st-win)', 'stroke="#fbf1e2" stroke-width="' + f1(26 / z) + '" stroke-linejoin="round"');
  }
  const a = P(-0.36, 0, z1), b = P(0.36, 1.95, z1);
  s += poly([P(-1.8, 0, z1), P(-1.86, 1.66, z1), P(-0.74, 2.24, z1), P(0.74, 2.24, z1), P(1.86, 1.66, z1), P(1.8, 0, z1)], '#2a2358');
  s += `<rect x="${f1(a[0])}" y="${f1(b[1])}" width="${f1(b[0] - a[0])}" height="${f1(a[1] - b[1])}" rx="${f1((b[0] - a[0]) / 2)}" fill="#b0705a"/>`;
  return s;
}
const rr = (x, y, w, h, r, fill, extra = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${f1(r)}" fill="${fill}" ${extra}/>`;
function ecoRow(z) {
  let s = '';
  for (const x of [-1.425, -0.955, -0.485, 0.485, 0.955, 1.425]) {
    const a = P(x - 0.22, 1.16, z), b = P(x + 0.22, 0.42, z), w = b[0] - a[0], h = b[1] - a[1];
    s += rr(a[0], a[1], w, h, w * 0.16, 'url(#st-fab)') + rr(a[0] + w * 0.12, a[1] - h * 0.03, w * 0.76, h * 0.3, w * 0.12, '#f1dfbf') + rr(a[0] + w * 0.24, a[1] + h * 0.36, w * 0.52, h * 0.3, w * 0.04, '#0a0f2c');
  }
  return s;
}
function bizRow(z) {
  let s = '';
  for (const x of [-1.42, -0.33, 0.33, 1.42]) {
    const a = P(x - 0.36, 1.3, z), b = P(x + 0.36, 0.2, z), w = b[0] - a[0], h = b[1] - a[1];
    s += rr(a[0], a[1], w, h, w * 0.2, '#201a4c', 'stroke="#d8b97f" stroke-width="' + f1(8 / z) + '"') + rr(a[0] + w * 0.2, a[1] + h * 0.1, w * 0.6, h * 0.62, w * 0.1, 'url(#st-lea)') + rr(a[0] + w * 0.29, a[1] + h * 0.15, w * 0.42, h * 0.2, w * 0.07, '#141a45');
  }
  return s;
}
function cabinScene(kind) {
  let rows = '';
  if (kind === 'suite') { for (let z = 14.4; z > 8; z -= 0.8) rows += ecoRow(z); for (const z of [6.5, 4.5, 2.5]) rows += bizRow(z); } else for (let z = 10.4; z > 1.4; z -= 0.8) rows += ecoRow(z);
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${DEFS}<g class="cam">${shell(0.9, kind === 'suite' ? 16 : 11.4)}${rows}</g></svg>`;
}

/* ----- scene 4: the seat plan from above ----- */
function planScene() {
  const X = (z) => 140 + z * 73, Y = (x) => 450 - x * 78;
  let seats = '';
  for (const s of SEATS) { const b = s.cabin === 'business', w = b ? 96 : 40, h = b ? 44 : 32; seats += `<rect class="st-seat${b ? ' biz' : ''}" data-id="${s.id}" x="${f1(X(s.z) - w / 2)}" y="${f1(Y(s.x) - h / 2)}" width="${w}" height="${h}" rx="${b ? 16 : 8}"/>`; }
  let wins = '';
  for (let i = 0; i < 33; i++) for (const y of [282, 612]) wins += `<rect x="${f1(X(0.75 + i * 0.52) - 9)}" y="${y}" width="18" height="6" rx="3" fill="url(#st-glow)"/>`;
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" class="st-plan">${DEFS}<rect x="-800" y="-600" width="3200" height="2100" fill="#070b24"/><g transform="translate(150 20) scale(.82)">
    <path d="M40 450Q60 290 250 288H1470q76 0 100 70v184q-24 70-100 70H250Q60 610 40 450z" fill="#11173f" stroke="#f1d9c0" stroke-width="10"/>${wins}
    <path d="M150 450H1500" stroke="#f4efe6" stroke-opacity=".12" stroke-width="40"/><path d="M768 300v300" stroke="#d8b97f" stroke-width="3" stroke-dasharray="6 8"/>${seats}</g></svg>`;
}

/* ----- the open seat ----- */
function seatArt() {
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${DEFS}<rect width="1600" height="900" fill="#0b1030"/><rect width="1600" height="640" fill="#1a2256"/><path d="M0 640H1600" stroke="#d8b97f" stroke-opacity=".5" stroke-width="2"/>
    <g transform="translate(250 60) scale(1.5)"><g class="st-wins"><rect x="150" y="60" width="96" height="140" rx="42" fill="#0b1030"/><rect x="160" y="70" width="76" height="120" rx="34" fill="url(#st-win)"/><rect x="420" y="60" width="96" height="140" rx="42" fill="#0b1030"/><rect x="430" y="70" width="76" height="120" rx="34" fill="url(#st-win)"/></g>
    <g class="st-biz"><path d="M40 386V180q0-70 62-70h14q42 0 50 50l26 226z" fill="#262f6b" stroke="#d8b97f" stroke-width="2"/><path d="M610 386V160q0-30 30-30h18q30 0 30 30v226z" fill="#262f6b" stroke="#d8b97f" stroke-width="2"/><path d="M530 386v-52q0-14 14-14h66v66z" fill="url(#st-lea)"/></g>
    <g class="st-eco"><g transform="rotate(-8 570 350)"><rect x="556" y="170" width="30" height="180" rx="14" fill="url(#st-fab)"/></g><path d="M570 350v36" stroke="#8d94bd" stroke-width="6"/></g>
    <rect class="st-screen" x="596" y="176" width="12" height="110" rx="4" fill="#3a4270"/><path class="st-beam" d="M596 180 430 250v56l166-24z" fill="#8fa6ff"/>
    <g class="st-slide"><g class="st-back"><rect x="212" y="170" width="44" height="170" rx="20" class="st-up"/><rect x="204" y="170" width="60" height="50" rx="16" fill="#f4efe6"/></g>
    <rect x="220" y="318" width="150" height="34" rx="15" class="st-up"/><rect class="st-leg" x="356" y="322" width="96" height="24" rx="12" fill="#dcc596"/></g>
    <rect x="204" y="352" width="190" height="14" rx="5" fill="#0d1238"/><path d="M236 366v20M360 366v20" stroke="#8d94bd" stroke-width="7"/>
    <g class="st-tray"><rect x="380" y="290" width="150" height="9" rx="4" fill="#e9e2d2"/><path d="M400 290v-12h30v12M452 290q0-18 22-18t22 18z" fill="#d8b97f"/></g></g>
    <text class="st-num" x="250" y="820" fill="#f4efe6" opacity=".14" font-family="Encode Sans Expanded, sans-serif" font-weight="300" font-size="150"></text></svg>`;
}

/* ----- scene 5: the view ----- */
function viewScene() {
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${DEFS}<g class="cam"><g transform="translate(340 -140) scale(1.25)">${skyBack()}${cloudBank(620, 1.1, 0.9, 21)}<path d="M-100 690 760 520q40-4 60 16L60 900H-100z" fill="#d9c0b4"/><path d="M780 522q20-50 50-80l-12 96z" fill="#0b1233"/></g>
    <path fill-rule="evenodd" d="M-200-200H1800V1100H-200zM620 240q0-150 150-150h300q150 0 150 150v420q0 150-150 150H770q-150 0-150-150z" fill="url(#st-wall)"/>
    <path d="M620 240q0-150 150-150h300q150 0 150 150v420q0 150-150 150H770q-150 0-150-150z" fill="none" stroke="#fbf1e2" stroke-width="46" opacity=".9"/><path d="M620 240q0-150 150-150h300q150 0 150 150v420q0 150-150 150H770q-150 0-150-150z" fill="none" stroke="#a98478" stroke-width="6"/></g></svg>`;
}

const CSS = `.still .st-seat{fill:#dfe3f4;cursor:pointer;transition:fill .2s,opacity .2s}.still .st-seat.biz{fill:#e9cf9f}.still .st-seat.taken{fill:#3a4066;cursor:not-allowed}.still .st-seat.dim{opacity:.25}.still .st-seat.sel{fill:#e8824a;stroke:#f4efe6;stroke-width:4}.still .st-seat.hov{stroke:#f4efe6;stroke-width:3}
.still .st-up{fill:url(#st-fab)}.still[data-cab="business"] .st-up{fill:url(#st-lea)}.still[data-cab="business"] .st-eco,.still[data-cab="economy"] .st-biz,.still[data-cab="economy"] .st-leg{display:none}
.still :is(.st-back,.st-leg,.st-tray,.st-slide,.st-screen,.st-beam){transition:transform 1.4s cubic-bezier(.22,.7,.2,1),opacity .9s,fill .9s;transform-box:fill-box}
.still .st-back{transform-origin:50% 100%;transform:rotate(-6deg)}.still .st-leg{transform-origin:0 50%;transform:rotate(78deg)}.still .st-tray{transform-origin:100% 50%;transform:translateX(60px);opacity:0}.still .st-beam{opacity:0}
.still.is-open .st-screen{fill:#b9c6ff}.still.is-open .st-beam{opacity:.14}
.still.m-relax .st-back{transform:rotate(-22deg)}.still.m-relax .st-leg{transform:rotate(30deg)}.still.m-relax .st-tray,.still.m-dine .st-tray{transform:none;opacity:1}
.still.m-bed .st-back{transform:rotate(-84deg)}.still.m-bed .st-leg{transform:rotate(0deg)}.still.m-bed .st-slide{transform:translateX(70px)}`;

export function initStills({ host, calm = false }) {
  const style = document.createElement('style'); style.textContent = CSS; host.append(style);
  const mk = (key, html) => { const d = document.createElement('div'); d.className = 'still'; d.dataset.s = key; d.innerHTML = html; host.append(d); return d; };
  const sc = { ext: mk('ext', exterior()), suite: mk('suite', cabinScene('suite')), eco: mk('eco', cabinScene('eco')), plan: mk('plan', planScene()), seat: mk('seat', seatArt()), view: mk('view', viewScene()) };
  const cam = (k) => sc[k].querySelector('.cam');
  const S = { getP: () => 0, pd: 0, calm, raf: 0, last: 0, mode: 'relax', shown: '' };

  function paint() {
    const sel = store.selected && seatById(store.selected);
    for (const r of sc.plan.querySelectorAll('.st-seat')) { const s = seatById(r.dataset.id); r.classList.toggle('taken', s.taken); r.classList.toggle('sel', store.selected === s.id); r.classList.toggle('hov', store.hover === s.id); r.classList.toggle('dim', !matches(s, store.filter) && store.selected !== s.id); }
    if (sel) { sc.seat.dataset.cab = sel.cabin; sc.seat.querySelector('.st-num').textContent = sel.id; }
  }
  function setMode(m) { S.mode = m; for (const k of ['relax', 'bed', 'dine']) sc.seat.classList.toggle('m-' + k, k === m); }
  let wasOpen = false;
  store.on(() => {
    paint();
    const open = !!(store.focus && store.selected);
    if (open && !wasOpen) { sc.seat.classList.remove('is-open', 'm-relax', 'm-bed', 'm-dine'); const m = seatById(store.selected).cabin === 'business' ? 'bed' : 'relax'; setTimeout(() => { sc.seat.classList.add('is-open'); setMode(m); }, S.calm ? 0 : 500); }
    wasOpen = open; draw();
  });
  sc.plan.addEventListener('click', (e) => { const r = e.target.closest('.st-seat'); if (!r) return; const s = seatById(r.dataset.id); if (!s.taken) store.set({ selected: s.id, focus: true, hover: null }, 'map'); });
  sc.plan.addEventListener('pointerover', (e) => { const r = e.target.closest('.st-seat'); const s = r && seatById(r.dataset.id); store.set({ hover: s && !s.taken ? s.id : null }, 'map'); });

  function draw() {
    const p = S.pd, open = store.focus && store.selected && p > 0.47 && p < 0.93;
    const on = open ? 'seat' : p < 0.43 ? 'ext' : p < 0.615 ? 'suite' : p < 0.735 ? 'eco' : p < 0.93 ? 'plan' : 'view';
    if (on !== S.shown) { S.shown = on; for (const k in sc) sc[k].classList.toggle('is-on', k === on); }
    if (on === 'ext') { const e = ease((p - 0.06) / 0.325), k = 0.84 * Math.exp(e * Math.log(44)), m = Math.min(1, e * 2.2), fx = lerp(590, WX, m), fy = lerp(330, WY, m); cam('ext').setAttribute('transform', `translate(800 450) scale(${k.toFixed(3)}) translate(${f1(-fx)} ${f1(-fy)})`); } else if (on === 'suite' || on === 'eco') { const a = on === 'suite' ? (p - 0.43) / 0.185 : (p - 0.615) / 0.12, k = 1 + 0.28 * clamp(a); cam(on).setAttribute('transform', `translate(${VX} ${VY}) scale(${k.toFixed(3)}) translate(${-VX} ${-VY})`); } else if (on === 'view') { const k = 1.5 - 0.5 * ease((p - 0.93) / 0.07); cam('view').setAttribute('transform', `translate(845 450) scale(${k.toFixed(3)}) translate(-845 -450)`); }
  }
  function frame(now) {
    S.raf = 0;
    const dt = Math.min(0.05, (now - S.last) / 1000 || 0.016); S.last = now;
    const p = clamp(S.getP());
    S.pd = S.calm ? p : S.pd + (p - S.pd) * (1 - Math.exp(-dt * 4));
    if (Math.abs(p - S.pd) < 0.0004) S.pd = p;
    if (S.pd !== S.drawn) { S.drawn = S.pd; draw(); }
    S.raf = requestAnimationFrame(frame);
  }
  paint();
  return {
    setProgressSource(fn) { S.getP = fn; }, setCalm(v) { S.calm = v; }, setInsets() {}, setMapZ() {}, setMode, jump() { S.pd = clamp(S.getP()); draw(); },
    get progress() { return S.pd; }, start() { if (!S.raf) { S.last = performance.now(); S.raf = requestAnimationFrame(frame); } }, poke() { draw(); }
  };
}

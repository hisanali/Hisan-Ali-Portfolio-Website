// Master map of Al Noor International Airport. Drawn in world metres: the viewBox is the world.
import { r, C, FONT, MONO, esc, poly, line, rect, rng, signed } from './lib.mjs';
import { WORLD, ZONES, GATES, STAND, MISSION, A01 } from './data.mjs';
import { acSymbol } from './art.mjs';

const NS = 'vector-effect="non-scaling-stroke"';
const halo = (w = 5, col = C.paper) => `paint-order="stroke" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"`;
const text = (x, z, s, size, { cls = '', fill = C.ink, anchor = 'middle', weight = 500, hw = size * .22, hc = C.paper, rot = 0, font = FONT, ar = false } = {}) =>
  `<text x="${r(x)}" y="${r(z)}" font-size="${size}" font-weight="${weight}" text-anchor="${ar ? (anchor === 'start' ? 'end' : anchor === 'end' ? 'start' : anchor) : anchor}" fill="${fill}" font-family="${font}" ${hw ? halo(r(hw), hc) : ''}${cls ? ` class="${cls}"` : ''}${rot ? ` transform="rotate(${rot} ${r(x)} ${r(z)})"` : ''}${ar ? ' direction="rtl" unicode-bidi="embed"' : ''}>${esc(s)}</text>`;
const pair = (x, z, en, ar, size, o = {}) => text(x, z, en, size, { weight: 600, ...o }) + text(x, z + size * 1.05, ar, size * .82, { ...o, weight: 500, ar: true });
// A pin keeps one size on screen: the page rescales it as the view zooms. Drawn in screen pixels.
const pin = (x, z, inner, cls = '') => `<g class="pin ${cls}" data-x="${x}" data-z="${z}" transform="translate(${x} ${z}) scale(3)">${inner}</g>`;
const smooth = pts => { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { if (pts[i][2] === 'arc' && pts[i + 1]) { d += `Q${pts[i][0]} ${pts[i][1]} ${pts[i + 1][0]} ${pts[i + 1][1]}`; i++; } else d += `L${pts[i][0]} ${pts[i][1]}`; } return d; };
// Catmull-Rom through points, for coast, wadi and roads.
function curve(pts, close = false) {
  const p = pts, n = p.length; let d = `M${r(p[0][0])} ${r(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n];
    const p0 = close || i > 0 ? a : b, p3 = close || i < n - 2 ? e : c;
    d += `C${r(b[0] + (c[0] - p0[0]) / 6)} ${r(b[1] + (c[1] - p0[1]) / 6)} ${r(c[0] - (p3[0] - b[0]) / 6)} ${r(c[1] - (p3[1] - b[1]) / 6)} ${r(c[0])} ${r(c[1])}`;
  }
  return d + (close ? 'Z' : '');
}

export function masterMap() {
  const R = rng(20261224), rnd = (a, b) => a + (b - a) * R();
  const { x0, x1, z0, z1 } = WORLD, Wd = x1 - x0, Ht = z1 - z0;

  // ------------------------------------------------------------ terrain
  const coastZ = x => -1500 + 38 * Math.sin(x / 410) + 22 * Math.sin(x / 163 + 1.1) + (x > 1950 ? -70 * Math.exp(-(((x - 2450) / 330) ** 2)) : 0) + (x < -2300 ? 60 * Math.exp(-(((x + 2650) / 200) ** 2)) : 0);
  const coast = []; for (let x = x0 - 100; x <= x1 + 100; x += 100) coast.push([x, coastZ(x)]);
  const coastD = curve(coast);
  const landD = coastD + `L${x1 + 100} ${z1 + 100}L${x0 - 100} ${z1 + 100}Z`;
  const foot = x => 1010 + 70 * Math.sin(x / 520 + .6) + 45 * Math.sin(x / 190) - (x < -1900 ? Math.min(760, (-1900 - x) * 1.25) : 0) - (x > 2300 ? (x - 2300) * .28 : 0);
  const band = (off, jag, seed) => { const q = rng(seed); const pts = []; for (let x = x0 - 50; x <= x1 + 50; x += 75) pts.push([x, foot(x) + off + (q() - .5) * jag]); return line(pts) + `L${x1 + 50} ${z1 + 50}L${x0 - 50} ${z1 + 50}Z`; };
  let ridges = '';
  for (let i = 0; i < 64; i++) {
    let x = rnd(x0, x1), z = foot(x) + rnd(120, 780); if (z > z1 - 30) continue;
    const len = rnd(6, 13), pts = [[x, z]]; let ang = rnd(-.5, .5) - Math.PI / 2;
    for (let k = 0; k < len; k++) { ang += rnd(-.45, .45); x += Math.cos(ang) * rnd(26, 46); z += Math.sin(ang) * rnd(26, 46); if (z < foot(x) + 20) break; pts.push([x, z]); }
    if (pts.length < 3) continue; const d = curve(pts);
    ridges += `<path d="${d}" stroke="#5a4330" stroke-width="16" opacity=".33" transform="translate(7 -6)"/><path d="${d}" stroke="#e2c79d" stroke-width="7" opacity=".55" transform="translate(-4 4)"/><path d="${d}" stroke="${C.rock4}" stroke-width="2.4" opacity=".7"/>`;
    for (let k = 1; k < pts.length - 1; k += 2) { const s = k % 4 === 1 ? 1 : -1, bx = pts[k][0], bz = pts[k][1], a2 = ang + s * rnd(.9, 1.4), l2 = rnd(40, 110); ridges += `<path d="M${r(bx)} ${r(bz)}q${r(Math.cos(a2) * l2 * .5 + 8)} ${r(Math.sin(a2) * l2 * .5)} ${r(Math.cos(a2) * l2)} ${r(Math.sin(a2) * l2)}" stroke="${C.rock4}" stroke-width="1.6" opacity=".45"/>`; }
  }
  const wadi = [[-2700, 1500], [-2640, 1180], [-2520, 820], [-2440, 420], [-2420, 40], [-2400, -400], [-2392, -800], [-2380, -1150], [-2345, -1400], [-2330, -1560]];
  const wadiD = curve(wadi);
  let speck = '';
  for (let i = 0; i < 420; i++) { const x = rnd(x0, x1), z = rnd(-1420, 1000); speck += `<path d="M${r(x)} ${r(z)}q${r(rnd(10, 26))} ${r(rnd(-7, 7))} ${r(rnd(24, 60))} ${r(rnd(-4, 4))}"/>`; }
  let dunes = '';
  for (let i = 0; i < 46; i++) { const x = rnd(2360, 2980), z = rnd(-1150, 240), w = rnd(50, 120); dunes += `<path d="M${r(x)} ${r(z)}q${r(w / 2)} ${r(-w * .32)} ${r(w)} 0q${r(-w / 2)} ${r(-w * .12)} ${r(-w)} 0Z"/>`; }

  const terrain = `<g id="layer-terrain">
<rect x="${x0}" y="${z0}" width="${Wd}" height="${Ht}" fill="url(#sea)"/>
<path d="${coastD}" fill="none" stroke="${C.seaShallow}" stroke-width="330" opacity=".42"/>
<path d="${coastD}" fill="none" stroke="${C.seaShallow}" stroke-width="150" opacity=".6"/>
<path d="${landD}" fill="${C.beach}" stroke="${C.foam}" stroke-width="10"/>
<path d="${landD}" fill="url(#land)" transform="translate(0 46)"/>
<g stroke="#b99f6f" stroke-width="2.2" fill="none" opacity=".22" stroke-linecap="round">${speck}</g>
<g fill="#e9d6a6" stroke="#b79a66" stroke-width="1.4" opacity=".75">${dunes}</g>
<path d="${band(0, 60, 11)}" fill="${C.rock1}"/><path d="${band(-8, 60, 11)}" fill="none" stroke="#e6cfa3" stroke-width="10" opacity=".5"/>
<path d="${band(190, 110, 12)}" fill="${C.rock2}" opacity=".85"/><path d="${band(430, 130, 13)}" fill="${C.rock3}" opacity=".8"/><path d="${band(700, 110, 14)}" fill="${C.rock4}" opacity=".6"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">${ridges}</g>
<path d="${wadiD}" fill="none" stroke="#ead9ae" stroke-width="120" stroke-linecap="round"/><path d="${wadiD}" fill="none" stroke="#f3e8c8" stroke-width="54" stroke-linecap="round"/>
<path d="${wadiD}" fill="none" stroke="#bfa678" stroke-width="3" stroke-dasharray="70 40 20 40" opacity=".7"/>
</g>`;

  // ------------------------------------------------------------ scenery
  let sc = '';
  for (let i = 0; i < 90; i++) { const x = rnd(x0, x1), z = rnd(z0 + 30, -1640); sc += `<path d="M${r(x)} ${r(z)}q14 -9 28 0t28 0" class="l2"/>`; }
  sc = `<g fill="none" stroke="#bfe6e6" stroke-width="2.4" opacity=".5" stroke-linecap="round">${sc}</g>`;
  const dhow = (x, z, a, k = 1) => `<g transform="translate(${x} ${z}) rotate(${a}) scale(${k})"><path d="M-16 0Q0 -9 20 0Q0 9 -16 0Z" fill="#7a5433" stroke="#3f2a18" stroke-width="1"/><path d="M-6 0L10 -15L12 0Z" fill="#f7f2e2" stroke="#b9ad90" stroke-width=".8"/><path d="M26 0q20 -5 44 0" stroke="#e9f6f3" stroke-width="2" fill="none" opacity=".7" transform="scale(-1 1)"/></g>`;
  sc += dhow(-2560, -1700, 20) + dhow(-2380, -1790, -35, 1.2) + dhow(-1300, -1640, 8, .9) + dhow(260, -1720, -12, 1.1) + dhow(1180, -1650, 160) + dhow(2330, -1700, 30, 1.2) + dhow(-640, -1880, 200, 1.3);
  sc += `<g transform="translate(700 -1990) rotate(-8)"><path d="M-70 -9h118l22 9l-22 9h-118Z" fill="#3b5a6a" stroke="#1d3540" stroke-width="1.5"/><g fill="#c9643f"><rect x="-58" y="-6" width="20" height="12"/><rect x="-34" y="-6" width="20" height="12" fill="#3f7f96"/><rect x="-10" y="-6" width="20" height="12" fill="#c9a23a"/><rect x="14" y="-6" width="20" height="12"/></g><rect x="-72" y="-6" width="10" height="12" fill="#f4f2ea"/><path d="M-72 0h-120" stroke="#e9f6f3" stroke-width="5" opacity=".5"/></g>`;
  const islet = (x, z, k) => `<g transform="translate(${x} ${z}) scale(${k})"><path d="M-60 6Q-70 -30 -20 -34Q30 -46 58 -12Q76 22 30 30Q-30 40 -60 6Z" fill="${C.seaShallow}" opacity=".7" transform="scale(1.5)"/><path d="M-60 6Q-70 -30 -20 -34Q30 -46 58 -12Q76 22 30 30Q-30 40 -60 6Z" fill="${C.beach}"/><path d="M-36 2Q-40 -20 -8 -22Q24 -28 38 -6Q46 12 18 16Q-20 22 -36 2Z" fill="${C.rock1}"/><path d="M-20 -2Q-8 -16 14 -10" stroke="${C.rock3}" stroke-width="3" fill="none"/></g>`;
  sc += islet(-250, -1900, 1.3) + islet(-20, -2010, .7) + islet(1260, -1940, .9);
  // Harbour village and lighthouse
  sc += `<path d="M-2820 -1470Q-2860 -1640 -2700 -1690L-2560 -1660" fill="none" stroke="#9a8f7f" stroke-width="16" stroke-linecap="round"/><path d="M-2480 -1480L-2500 -1600" fill="none" stroke="#9a8f7f" stroke-width="14" stroke-linecap="round"/>`;
  sc += `<g transform="translate(-2560 -1662)"><circle r="20" fill="#f4f2ea" stroke="#59636a" stroke-width="2"/><circle r="9" fill="${C.markRed}"/><path d="M0 0L130 -44L130 44Z" fill="#fff6c9" opacity=".28"/></g>`;
  let village = '';
  for (let i = 0; i < 58; i++) { const x = rnd(-2960, -2470), z = rnd(-1440, -1260), w = rnd(14, 30), h = rnd(12, 24); if (Math.hypot(x + 2392, 0) < 90) continue; village += `<rect x="${r(x)}" y="${r(z)}" width="${r(w)}" height="${r(h)}" fill="${['#f7f3e6', '#efe3c9', '#e8d5b2', '#f9f7f0'][i % 4]}" stroke="#a8946e" stroke-width=".8" transform="rotate(${r(rnd(-12, 12))} ${r(x)} ${r(z)})"/>`; }
  sc += `<g class="l2x">${village}</g>`;
  // Mangrove lagoon
  let mg = `<path d="M2040 -1470Q2200 -1600 2470 -1590Q2760 -1600 2900 -1480Q2700 -1400 2460 -1420Q2200 -1400 2040 -1470Z" fill="${C.seaShallow}"/><path d="M2180 -1480Q2380 -1540 2600 -1500Q2760 -1470 2840 -1480" fill="none" stroke="${C.sea}" stroke-width="16" opacity=".6" stroke-linecap="round"/>`;
  for (let i = 0; i < 120; i++) { const a = rnd(0, 6.28), rad = rnd(.75, 1.08), x = 2470 + Math.cos(a) * 400 * rad, z = -1492 + Math.sin(a) * 74 * rad; mg += `<circle cx="${r(x)}" cy="${r(z)}" r="${r(rnd(8, 18))}" fill="${i % 3 ? C.mangrove : '#4f8a63'}"/>`; }
  sc += mg;
  // Palms: symbol reused. Groves along the wadi, the corniche and the town.
  const palmAt = (x, z, k = 1) => `<use href="#palm" x="${r(x)}" y="${r(z)}"${k !== 1 ? ` transform="translate(${r(x * (1 - k))} ${r(z * (1 - k))}) scale(${k})"` : ''}/>`;
  let farms = '';
  for (let i = 0; i < 26; i++) { const t = rnd(.25, .62), k = Math.floor(t * (wadi.length - 1)), px = wadi[k][0] + (i % 2 ? 1 : -1) * rnd(110, 330), pz = wadi[k][1] + rnd(-150, 150), w = rnd(60, 130), h = rnd(50, 110); farms += `<rect x="${r(px)}" y="${r(pz)}" width="${r(w)}" height="${r(h)}" fill="${i % 3 ? '#86a85f' : '#a7bd76'}" stroke="#5f7d45" stroke-width="1.2" rx="3"/>`; for (let a = 8; a < w - 6; a += 18) for (let b = 8; b < h - 6; b += 18) if (i % 3 !== 2) farms += palmAt(px + a, pz + b, .6); }
  sc += farms;
  let cor = ''; for (let x = -2250; x < 2000; x += 46) cor += palmAt(x, coastZ(x) + 88 + (x % 92 ? 6 : -6), .7);
  sc += cor;
  // Town of Madinat Al Noor
  let town = '';
  for (let gx = 0; gx < 15; gx++) for (let gz = 0; gz < 6; gz++) { const bx = 1260 + gx * 88 + (gz % 2) * 10, bz = 250 + gz * 88; if (R() < .12 || (Math.abs(bx - 1790) < 80 && Math.abs(bz - 470) < 70)) continue; const n = 1 + Math.floor(R() * 3); for (let k = 0; k < n; k++) { const w = rnd(18, 34), h = rnd(16, 30), x = bx + rnd(0, 40), z = bz + rnd(0, 40); town += `<rect x="${r(x + 3)}" y="${r(z - 4)}" width="${r(w)}" height="${r(h)}" fill="#3b2f26" opacity=".22"/><rect x="${r(x)}" y="${r(z)}" width="${r(w)}" height="${r(h)}" fill="${['#f7f3e6', '#efe3c9', '#e3ccaa', '#f9f7f0', '#d9b48a'][Math.floor(R() * 5)]}" stroke="#a8946e" stroke-width=".7"/>`; } if (R() < .5) town += palmAt(bx + 70, bz + 60, .7); }
  town += `<g transform="translate(1790 470)"><rect x="-46" y="-40" width="92" height="80" fill="#f4efe0" stroke="#a8946e" stroke-width="1.5"/><rect x="-30" y="-6" width="60" height="38" fill="#e3d6b6"/><circle cx="0" cy="-16" r="17" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="2"/><circle cx="38" cy="-32" r="6" fill="#f9f7f0" stroke="${C.gold}" stroke-width="1.5"/><circle cx="-38" cy="-32" r="6" fill="#f9f7f0" stroke="${C.gold}" stroke-width="1.5"/></g>`;
  sc += town;
  // Solar park
  let solar = `<rect x="-1960" y="20" width="800" height="360" fill="#cdb98f" stroke="#a8946e" stroke-width="1.5"/>`;
  for (let z = 34; z < 372; z += 17) solar += `<path d="M-1946 ${z}H-1570M-1548 ${z}H-1174" stroke="#27496b" stroke-width="9"/>`;
  sc += solar;
  // Radar and viewpoint
  sc += `<g transform="translate(2700 905)"><circle r="26" fill="#e9e2cf" stroke="#8d8368" stroke-width="2"/><circle r="15" fill="#fbfbf9" stroke="#59636a" stroke-width="1.5"/><path d="M-60 60L0 0" stroke="#bfa678" stroke-width="7" fill="none"/></g>`;
  sc += `<g class="l2">` + pair(1900, -2120, 'Gulf of Dhiya', 'خليج الضياء', 46, { fill: '#e9f6f3', hw: 0, weight: 500 }) + pair(-800, 1500, 'Jibal Al Sahab', 'جبال السحاب', 50, { fill: '#f6e9cf', hw: 0 }) + pair(2300, 1560, 'Jibal Al Sahab East Range', 'السلسلة الشرقية', 32, { fill: '#f6e9cf', hw: 0 })
    + pair(-2620, 180, 'Wadi Al Lulu', 'وادي اللؤلؤ', 28, { rot: 0 }) + pair(-2700, -1210, 'Mina Al Fanar harbour', 'ميناء الفنار', 26) + pair(2470, -1360, 'Khor Al Noor mangroves', 'خور النور', 26) + pair(1900, 210, 'Madinat Al Noor', 'مدينة النور', 30)
    + pair(-1560, 440, 'Al Noor Solar Park', 'محطة النور الشمسية', 26) + pair(2700, 990, 'Approach radar', 'رادار الاقتراب', 22) + pair(2700, -520, 'Ramlat Al Dhiya dunes', 'رملة الضياء', 24) + pair(-2450, -1730, 'Fanar lighthouse', 'منارة الفنار', 20, { fill: '#e9f6f3', hw: 0 }) + `</g>`;
  const scenery = `<g id="layer-scenery">${sc}</g>`;

  // ------------------------------------------------------------ airfield pavement
  const rw = { x0: -2100, x1: 1900, z: -1150, w: 60 };
  let af = `<rect x="-2260" y="-1300" width="4320" height="300" fill="#d6c49c" opacity=".8" rx="20"/>`;
  af += rect(-960, -872, 960, -236, `fill="${C.concrete}"`) + rect(990, -805, 1480, -462, `fill="${C.concrete}"`) + rect(-1955, -822, -1145, -482, `fill="${C.concrete}"`) + rect(1600, -822, 2155, -562, `fill="${C.concrete}"`) + rect(996, -440, 1520, -244, `fill="#c6c7c1"`);
  af += `<g class="l3" opacity=".5">` + rect(-960, -872, 960, -236, `fill="url(#slab)"`) + rect(990, -805, 1480, -462, `fill="url(#slab)"`) + rect(-1955, -822, -1145, -482, `fill="url(#slab)"`) + rect(1600, -822, 2155, -562, `fill="url(#slab)"`) + `</g>`;
  const twy = (d, w = 25) => `<path d="${d}" stroke="#8b8f93" stroke-width="${w + 14}" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="${C.asphalt}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
  const TW = {
    alpha: 'M-2100 -970H1900', bravo: 'M-1950 -890H2100',
    a1: 'M-2070 -970V-1150', a6: 'M1870 -970V-1150', a2: 'M-1500 -970L-1240 -1150', a3: 'M-380 -970L-640 -1150', a4: 'M420 -970L680 -1150', a5: 'M1360 -970L1100 -1150',
    links: 'M-1700 -970V-822M-940 -970V-890M-130 -970V-890M130 -970V-890M940 -970V-890M1470 -970V-890M1750 -970V-822',
    n1: 'M130 -890V-425', n2: 'M-130 -890V-425', tango: 'M-940 -425H940', west: 'M-940 -890V-425', east: 'M940 -890V-425',
    remote: 'M940 -600H1470V-890', cargo: 'M-1950 -650H-940', mro: 'M1750 -822V-600'
  };
  af += Object.values(TW).map(d => twy(d)).join('');
  af += `<rect x="${rw.x0 - 120}" y="${rw.z - 30}" width="${rw.x1 - rw.x0 + 240}" height="60" fill="#6d7074"/><rect x="${rw.x0}" y="${rw.z - 37}" width="${rw.x1 - rw.x0}" height="74" fill="#7c8085"/><rect x="${rw.x0}" y="${rw.z - 30}" width="${rw.x1 - rw.x0}" height="60" fill="${C.runway}"/>`;
  let rm = `<path d="M${rw.x0} ${rw.z - 28}H${rw.x1}M${rw.x0} ${rw.z + 28}H${rw.x1}" stroke="${C.markWhite}" stroke-width="1.2" fill="none"/><path d="M${rw.x0 + 190} ${rw.z}H${rw.x1 - 190}" stroke="${C.markWhite}" stroke-width="1.4" stroke-dasharray="30 20" fill="none"/>`;
  for (const [ex, dirn] of [[rw.x0, 1], [rw.x1, -1]]) {
    for (let k = -5; k <= 5; k++) if (k) rm += rect(ex + dirn * 8, rw.z + k * 4.6 - 1.2, ex + dirn * 38, rw.z + k * 4.6 + 1.2, `fill="${C.markWhite}"`);
    for (const dx of [400]) rm += rect(ex + dirn * dx, rw.z - 16, ex + dirn * (dx + 50), rw.z - 7, `fill="${C.markWhite}"`) + rect(ex + dirn * dx, rw.z + 7, ex + dirn * (dx + 50), rw.z + 16, `fill="${C.markWhite}"`);
    for (const dx of [150, 300, 550, 700]) rm += rect(ex + dirn * dx, rw.z - 15, ex + dirn * (dx + 22), rw.z - 9, `fill="${C.markWhite}"`) + rect(ex + dirn * dx, rw.z + 9, ex + dirn * (dx + 22), rw.z + 15, `fill="${C.markWhite}"`);
    for (let c = 0; c < 4; c++) rm += `<path d="M${ex - dirn * (10 + c * 26)} ${rw.z - 26}l${-dirn * 20} 26l${dirn * 20} 26" stroke="${C.markYellow}" stroke-width="2.4" fill="none"/>`;
  }
  rm += text(rw.x0 + 70, rw.z + 9, '09', 26, { fill: C.markWhite, hw: 0, weight: 700, rot: 90 }) + text(rw.x1 - 70, rw.z + 9, '27', 26, { fill: C.markWhite, hw: 0, weight: 700, rot: -90 });
  af += rm;
  af += `<g fill="none" stroke="${C.markYellow}" stroke-width="1.1" class="l2">${Object.values(TW).map(d => `<path d="${d}"/>`).join('')}</g>`;
  // Approach lights, navaids, windsocks
  let lights = '';
  for (let i = 1; i <= 15; i++) { for (const [ex, dirn] of [[rw.x0 - 120, -1], [rw.x1 + 120, 1]]) { const x = ex + dirn * i * 56; lights += `<circle cx="${x}" cy="${rw.z}" r="4"/>`; if (i === 5 || i === 10) lights += `<path d="M${x} ${rw.z - 36}V${rw.z + 36}" stroke="#fff3c4" stroke-width="5"/>`; } }
  af += `<g fill="#fff3c4" stroke="#8a7a45" stroke-width=".8">${lights}</g>`;
  af += `<g class="l2x"><circle cx="-520" cy="-1262" r="22" fill="#f4f2ea" stroke="#59636a" stroke-width="2"/><circle cx="-520" cy="-1262" r="8" fill="${C.hi}"/><path d="M-1820 -1085h10v-26h-10z" fill="${C.hi}"/><path d="M1620 -1085h10v-26h-10z" fill="${C.hi}"/><path d="M-2300 -1178V-1122M2100 -1178V-1122" stroke="${C.hi}" stroke-width="6"/>
<g fill="${C.hi}" stroke="#7a3a10" stroke-width=".8"><path d="M-1930 -1232l34 -7v14z"/><path d="M1730 -1232l34 -7v14z"/><path d="M-100 -1060l34 -7v14z"/></g></g>`;
  // Airside boundary fence
  const fence = 'M-2260 -1340H2180V-360H1540V-236H930M-930 -180H-1080V-236H-1970V-840H-2260Z';
  af += `<path d="${fence}" fill="none" stroke="#7a5c40" stroke-width="2.2" stroke-dasharray="14 7" ${NS.replace('non-scaling-stroke', 'none')}/>`;
  af += `<path d="M-2240 -1322H2160V-380" fill="none" stroke="${C.road}" stroke-width="7"/>`;
  af += `<g class="l2">` + text(-1100, -1195, 'RUNWAY 09/27 · 4,000 m × 60 m', 20, { fill: C.markWhite, hw: 0, weight: 600, font: MONO }) + text(600, -1195, 'المدرج ٠٩/٢٧', 20, { fill: C.markWhite, hw: 0, ar: true })
    + [['A', -1000, -970], ['A', 800, -970], ['B', -600, -890], ['B', 600, -890], ['T', -520, -425], ['T', 560, -425], ['N1', 130, -640], ['N2', -130, -640], ['W', -940, -640], ['E', 940, -700], ['R', 1200, -600], ['K', -1500, -650], ['A1', -2070, -1060], ['A2', -1370, -1060], ['A3', -510, -1060], ['A4', 550, -1060], ['A5', 1230, -1060], ['A6', 1870, -1060]].map(([n, x, z]) => `<g transform="translate(${x} ${z})"><rect x="${-9 - n.length * 4}" y="-11" width="${18 + n.length * 8}" height="22" fill="#15191c" stroke="${C.markYellow}" stroke-width="1.5"/><text y="6.5" font-size="17" font-weight="700" text-anchor="middle" fill="${C.markYellow}" font-family="${MONO}">${n}</text></g>`).join('') + `</g>`;
  const airfield = `<g id="layer-airfield">${af}</g>`;

  // ------------------------------------------------------------ landside ground
  const blvd = [[720, 850], [600, 745], [430, 650], [250, 560], [110, 480], [0, 430]];
  const blvdD = curve(blvd);
  const loopD = 'M0 372V232Q0 222 20 222H300Q346 222 346 176V-60Q346 -118 290 -118H-290Q-346 -118 -346 -60V176Q-346 222 -300 222H-20Q0 222 0 232';
  const roadsLand = {
    expressway: curve([[-3000, 905], [-2400, 880], [-1500, 850], [-600, 842], [300, 850], [1200, 858], [2100, 838], [3000, 800]]),
    cargoRd: 'M-60 430H-760Q-1000 430 -1050 330L-1090 240V-205',
    techRd: 'M346 -22H930Q1100 -22 1180 -120L1260 -205H1560Q1760 -205 1880 -300L1900 -360M1560 -205Q1900 -205 2100 -300L2330 -360',
    corniche: curve(Array.from({ length: 29 }, (_, i) => { const x = -2900 + i * 200; return [x, Math.min(-1372, coastZ(x) + 110)]; })),
    link: 'M720 850L760 905M-1090 240Q-1090 700 -1250 852',
    staff: 'M-346 -62H-380M-640 -90H-720Q-760 -90 -760 -40V430'
  };
  let ls = '';
  const road = (d, w, col = C.road) => `<path d="${d}" stroke="#5a5f66" stroke-width="${w + 3}" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
  ls += road(roadsLand.expressway, 34) + `<path d="${roadsLand.expressway}" stroke="${C.sandWarm}" stroke-width="5" fill="none"/><path d="${roadsLand.expressway}" stroke="${C.roadLine}" stroke-width="1" stroke-dasharray="14 14" fill="none" transform="translate(0 -9)"/><path d="${roadsLand.expressway}" stroke="${C.roadLine}" stroke-width="1" stroke-dasharray="14 14" fill="none" transform="translate(0 9)"/>`;
  ls += `<g transform="translate(740 880)"><circle r="70" fill="none" stroke="#5a5f66" stroke-width="15"/><circle r="70" fill="none" stroke="${C.road}" stroke-width="12"/><circle r="52" fill="${C.lawn}" opacity=".7"/></g>`;
  ls += road(roadsLand.corniche, 10) + road(roadsLand.cargoRd, 12) + road(roadsLand.techRd, 12) + road(roadsLand.link, 12) + road(roadsLand.staff, 9);
  // Boulevard: landscaped median, two carriageways, palms both sides.
  ls += `<path d="${blvdD}" stroke="${C.lawn}" stroke-width="86" fill="none" stroke-linecap="round" opacity=".9"/>` + road(blvdD, 44) + `<path d="${blvdD}" stroke="#7fae5d" stroke-width="12" fill="none"/><path d="${blvdD}" stroke="${C.seaShallow}" stroke-width="3" fill="none" stroke-dasharray="30 22"/>`;
  ls += `<path d="M0 372V232" stroke="${C.lawn}" stroke-width="86" fill="none"/>` + road('M0 372V232', 44) + `<path d="M0 372V232" stroke="#7fae5d" stroke-width="12" fill="none"/>` + road(loopD.replace('M0 372V232', 'M0 232'), 20);
  ls += `<g transform="translate(0 430)"><circle r="74" fill="#5a5f66"/><circle r="72" fill="${C.road}"/><circle r="46" fill="${C.lawn}"/><circle r="30" fill="${C.seaShallow}" stroke="${C.foam}" stroke-width="3"/><path d="${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `M0 0L${r(Math.cos(a) * 22)} ${r(Math.sin(a) * 22)}`; }).join('')}" stroke="${C.gold}" stroke-width="3"/><circle r="7" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="2"/></g>`;
  let bp = '';
  for (let i = 0; i < blvd.length - 1; i++) { const [ax, az] = blvd[i], [bx, bz] = blvd[i + 1], L = Math.hypot(bx - ax, bz - az), nxx = -(bz - az) / L, nzz = (bx - ax) / L; for (let t = 12; t < L - 40; t += 26) for (const o of [-34, 34]) bp += palmAt(ax + (bx - ax) * t / L + nxx * o, az + (bz - az) * t / L + nzz * o + ((i * 7 + t) % 3 - 1) * 4); }
  for (let z = 238; z < 366; z += 24) bp += palmAt(-34, z) + palmAt(34, z) + palmAt(0, z + 12, .8);
  ls += bp;
  // Forecourt plaza, kerbs, car parks, long stay, mosque, rental
  ls += rect(-330, -140, 330, -128, `fill="#c9c4b3"`) + rect(-300, -104, 300, 10, `fill="#e6dfcc" rx="10"`) + `<g class="l3" opacity=".6">` + rect(-300, -104, 300, 10, `fill="url(#pave)" rx="10"`) + `</g>`;
  ls += `<ellipse cx="0" cy="-48" rx="74" ry="26" fill="${C.seaShallow}" stroke="${C.foam}" stroke-width="3"/><ellipse cx="0" cy="-48" rx="40" ry="12" fill="${C.sea}" opacity=".5"/>`;
  for (let x = -270; x <= 270; x += 30) if (Math.abs(x) > 90) ls += palmAt(x, -84, .8) + palmAt(x, -10, .8);
  ls += `<g transform="translate(0 0)"><circle r="9" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.6"/><path d="M-15 0H15M0 -15V15" stroke="${C.ink}" stroke-width="1.6"/></g>`;
  const mscp = (x0p, x1p) => rect(x0p + 5, 14, x1p + 5, 194, `fill="#3b2f26" opacity=".25"`) + rect(x0p, 20, x1p, 200, `fill="#d7d4c8" stroke="#8e8a7c" stroke-width="1.5" rx="6"`) + rect(x0p + 10, 30, x1p - 10, 190, `fill="url(#bays)" class="l2x"`) + rect(x0p + 60, 60, x1p - 60, 160, `fill="#8fb36b" opacity=".85" rx="4"`);
  ls += mscp(-300, -62) + mscp(62, 300);
  ls += rect(-720, 40, -400, 320, `fill="#8b9096" stroke="#5a5f66" stroke-width="1.5" rx="8"`); for (let z = 62; z < 310; z += 38) ls += rect(-706, z, -414, z + 15, `fill="#27496b" opacity=".9"`) + `<path d="M-706 ${z + 26}H-414" stroke="${C.roadLine}" stroke-width="1" stroke-dasharray="3 3" class="l3"/>`;
  ls += `<g transform="translate(-190 320)"><rect x="-44" y="-34" width="88" height="68" fill="#f4efe0" stroke="#a8946e" stroke-width="1.5"/><rect x="-28" y="2" width="56" height="26" fill="#d9e6c8"/><circle cx="0" cy="-10" r="16" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="2"/><circle cx="36" cy="-26" r="5.5" fill="#f9f7f0" stroke="${C.gold}" stroke-width="1.5"/></g>`;
  ls += rect(120, 280, 290, 350, `fill="#a9aeb3" stroke="#5a5f66" stroke-width="1.2" rx="5"`) + rect(128, 288, 282, 342, `fill="url(#bays)" class="l2x"`);
  ls += rect(-300, -100, -165, -8, `fill="#b7bbbf" stroke="#70757c" stroke-width="1.2" rx="6"`) + `<path d="M-290 -78H-175M-290 -54H-175M-290 -30H-175" stroke="${C.gold}" stroke-width="5" stroke-dasharray="26 8"/>`;
  // Cargo truck yard, fuel farm
  ls += rect(-1900, -370, -1150, -250, `fill="#8b9096" stroke="#5a5f66" stroke-width="1.5"`); for (let x = -1880; x < -1170; x += 30) ls += rect(x, -366, x + 12, -330, `fill="${['#f4f2ea', '#c9643f', '#3f7f96', '#f4f2ea', '#c9a23a'][Math.abs(x / 30) % 5]}" class="l2x"`);
  ls += rect(2230, -640, 2470, -420, `fill="#c9bb98" stroke="#7a5c40" stroke-width="2" stroke-dasharray="10 6"`); for (const [cx, cz] of [[2290, -580], [2370, -580], [2290, -490], [2370, -490]]) ls += `<circle cx="${cx + 4}" cy="${cz - 5}" r="32" fill="#3b2f26" opacity=".25"/><circle cx="${cx}" cy="${cz}" r="32" fill="#eef0ee" stroke="#8e979d" stroke-width="2"/><circle cx="${cx}" cy="${cz}" r="12" fill="none" stroke="#b6bcbf" stroke-width="1.5"/>`;
  const landside = `<g id="layer-landside">${ls}</g>`;

  // ------------------------------------------------------------ buildings
  const sh = (d, dx = 9, dz = -11) => `<path d="${d}" fill="#22180f" opacity=".26" transform="translate(${dx} ${dz})"/>`;
  let b = '';
  const termD = 'M-320 -330H320V-140Q160 -122 0 -122Q-160 -122 -320 -140Z';
  const pierD = 'M-40 -330V-740A62 62 0 1 1 40 -740V-330Z';
  const eastD = 'M320 -300H880Q900 -300 900 -280V-260Q900 -240 880 -240H320Z';
  const westD = 'M-320 -250H-880Q-900 -250 -900 -230V-210Q-900 -190 -880 -190H-320Z';
  // Boarding bridges and stand lines
  let brid = '', standMk = '';
  for (const g of GATES) {
    if (g.id[0] === 'E' || g.id[0] === 'F') { standMk += `<g transform="translate(${g.nose[0]} ${g.nose[1]}) rotate(${g.heading})"><path d="M0 4V${g.type === 'W' ? 130 : 80}" stroke="${C.markYellow}" stroke-width="1"/><path d="M-4 5H4" stroke="${C.markYellow}" stroke-width="1.4"/></g>`; continue; }
    const k = g.type === 'W' ? 1.72 : 1;
    brid += `<g transform="translate(${g.nose[0]} ${g.nose[1]}) rotate(${g.heading})"><path d="M${-20 * k} ${-22}V${-8}L${-3.6 * k} ${5.5 * k}" stroke="#59636a" stroke-width="5.4" fill="none" stroke-linejoin="round"/><path d="M${-20 * k} ${-22}V${-8}L${-3.6 * k} ${5.5 * k}" stroke="#e8eaea" stroke-width="3.8" fill="none" stroke-linejoin="round"/><circle cx="${-20 * k}" cy="-8" r="3.6" fill="#f4f5f3" stroke="#59636a" stroke-width=".8"/>${g.type === 'W' ? `<path d="M${-34} ${-22}V${4}L${-6.5} ${34}" stroke="#59636a" stroke-width="5.4" fill="none"/><path d="M${-34} ${-22}V${4}L${-6.5} ${34}" stroke="#e8eaea" stroke-width="3.8" fill="none"/>` : ''}<path d="M0 ${5 * k}V${(g.type === 'W' ? 128 : 73)}" stroke="${C.markYellow}" stroke-width="1"/><path d="M-4 ${5 * k}H4" stroke="${C.markYellow}" stroke-width="1.4"/></g>`;
  }
  // Head-of-stand service road
  const hos = 'M-930 -262H-330V-342H-52V-760M52 -760V-342H330V-312H930';
  b += `<path d="${hos}" stroke="${C.asphalt}" stroke-width="8" fill="none" stroke-linejoin="round" opacity=".85"/><path d="${hos}" stroke="${C.roadLine}" stroke-width=".5" fill="none" stroke-dasharray="4 4" class="l3"/>`;
  b += `<g class="l2x">${standMk}${brid}</g>`;
  b += sh(termD, 14, -17) + sh(pierD, 9, -11) + sh(eastD) + sh(westD);
  const ribs = (xa, xb, za, zb, step) => { let d = ''; for (let x = xa; x <= xb; x += step) d += `M${x} ${za}V${zb}`; return `<path d="${d}" stroke="${C.roofRib}" stroke-width="1.1" fill="none" class="l2x"/>`; };
  b += `<path d="${westD}" fill="${C.roof}" stroke="#8e8a7c" stroke-width="1.5"/>` + ribs(-880, -340, -250, -190, 22) + rect(-880, -224, -330, -216, `fill="${C.glass}" rx="4"`);
  b += `<path d="${eastD}" fill="${C.roof}" stroke="#8e8a7c" stroke-width="1.5"/>` + ribs(340, 880, -300, -240, 22) + rect(330, -274, 880, -266, `fill="${C.glass}" rx="4"`);
  b += `<path d="${pierD}" fill="${C.roof}" stroke="#8e8a7c" stroke-width="1.5"/>` + rect(-5, -720, 5, -340, `fill="${C.glass}" rx="4"`) + `<circle cx="0" cy="-787" r="40" fill="${C.glass}" stroke="${C.roofRib}" stroke-width="2"/><circle cx="0" cy="-787" r="15" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="2"/>` + `<path d="${Array.from({ length: 19 }, (_, i) => `M-40 ${-350 - i * 20}H40`).join('')}" stroke="${C.roofRib}" stroke-width="1.1" class="l2x"/>`;
  b += `<path d="${termD}" fill="${C.roof}" stroke="#8e8a7c" stroke-width="1.8"/><path d="M-320 -300H320" stroke="${C.glass}" stroke-width="10"/>`;
  b += `<path d="${Array.from({ length: 15 }, (_, i) => { const x = -280 + i * 40; return `M${x} -330Q${x + 20} -230 ${x} -128`; }).join('')}" stroke="${C.roofRib}" stroke-width="1.3" fill="none" class="l2x"/>`;
  for (let i = 0; i < 7; i++) { const x = -240 + i * 80; b += `<path d="M${x - 26} -250Q${x} -272 ${x + 26} -250Q${x} -206 ${x - 26} -250Z" fill="${C.glass}" stroke="${C.glassDark}" stroke-width="1"/>`; }
  b += `<path d="M-320 -140Q-160 -122 0 -122Q160 -122 320 -140" fill="none" stroke="${C.gold}" stroke-width="5"/><path d="M-330 -140Q-160 -108 0 -108Q160 -108 330 -140" fill="none" stroke="${C.goldSoft}" stroke-width="2" stroke-dasharray="3 5" class="l2x"/>`;
  const block = (x0p, z0p, x1p, z1p, fill = C.roof, extra = '', h = 1) => rect(x0p + 9 * h, z0p - 11 * h, x1p + 9 * h, z1p - 11 * h, `fill="#22180f" opacity=".26"`) + rect(x0p, z0p, x1p, z1p, `fill="${fill}" stroke="#8e8a7c" stroke-width="1.3" rx="3"`) + extra;
  // I: administration and tower
  b += block(430, -200, 640, -150, '#ece8dc') + block(430, -150, 500, -62, '#ece8dc') + rect(445, -190, 625, -160, `fill="${C.glass}" opacity=".7" rx="2"`) + rect(510, -140, 640, -62, `fill="${C.lawn}" rx="6"`) + palmAt(540, -110) + palmAt(580, -90) + palmAt(610, -120);
  b += `<path d="M600 -170L672 -258" stroke="#22180f" stroke-width="13" opacity=".28" stroke-linecap="round"/><circle cx="672" cy="-258" r="15" fill="#22180f" opacity=".28"/><circle cx="600" cy="-170" r="9" fill="#d5d2c6" stroke="#8e8a7c" stroke-width="1.3"/><circle cx="600" cy="-170" r="17" fill="${C.glassDark}" stroke="#f4f2ea" stroke-width="3"/><circle cx="600" cy="-170" r="7" fill="${C.goldSoft}"/>`;
  // K: hotel crescent
  b += `<path d="M395 170A120 120 0 0 1 395 40L431 58A84 84 0 0 0 431 152Z" fill="#22180f" opacity=".26" transform="translate(11 -13)"/><path d="M395 170A120 120 0 0 1 395 40L431 58A84 84 0 0 0 431 152Z" fill="#efeadc" stroke="#8e8a7c" stroke-width="1.3"/>` + block(440, 64, 570, 146, '#e2ecd6', `<ellipse cx="505" cy="105" rx="34" ry="20" fill="${C.seaShallow}" stroke="${C.foam}" stroke-width="2"/>`, .2) + palmAt(455, 76) + palmAt(555, 76) + palmAt(455, 136) + palmAt(555, 136) + palmAt(560, 106);
  // L: staff centre
  b += block(-620, -150, -470, -100, '#e9e6dc') + block(-620, -100, -570, -40, '#e9e6dc') + rect(-560, -92, -470, -40, `fill="${C.lawn}" rx="5"`) + rect(-455, -150, -385, -40, `fill="#a9aeb3" stroke="#5a5f66" stroke-width="1" rx="4"`) + rect(-450, -145, -390, -45, `fill="url(#bays)" class="l2x"`) + palmAt(-540, -66) + palmAt(-500, -66);
  // F: cargo terminal
  b += block(-1880, -478, -1240, -384, '#e2e0d8', ribs(-1860, -1260, -478, -384, 40)) + block(-1220, -470, -1160, -400, '#cfe0e6') + rect(-1880, -384, -1240, -374, `fill="${C.teal}"`);
  // G: maintenance hangar, wash and run-up
  b += block(1700, -560, 1900, -450, '#e7e5dd', `<path d="M1700 -505H1900" stroke="${C.roofRib}" stroke-width="2"/><path d="M1710 -560H1890" stroke="${C.teal}" stroke-width="5"/>`, 1.6) + block(1920, -540, 1990, -470, '#d9dde0') + `<path d="M2000 -810H2130V-700" fill="none" stroke="#5a5f66" stroke-width="7"/><path d="M2000 -810H2130V-700" fill="none" stroke="${C.markYellow}" stroke-width="2" stroke-dasharray="8 8"/>`;
  // H: equipment depot and flight kitchen
  b += block(1010, -410, 1190, -350, '#e3e1d8', ribs(1020, 1180, -410, -350, 20)) + block(1010, -330, 1120, -262, '#d9dde0') + block(1360, -410, 1500, -300, '#efe9dc', `<path d="M1360 -300H1500" stroke="${C.gold}" stroke-width="4"/>`);
  let gse = ''; for (let i = 0; i < 26; i++) gse += rect(1200 + (i % 13) * 11, -400 + Math.floor(i / 13) * 22, 1207 + (i % 13) * 11, -388 + Math.floor(i / 13) * 22, `fill="${i % 4 ? '#f6f6f2' : C.teal}" stroke="#59636a" stroke-width=".4"`);
  b += `<g class="l2x">${gse}</g>`;
  // M: fire station
  b += block(-1050, -850, -950, -790, C.markRed, `<path d="M-1040 -850V-866M-1015 -850V-866M-990 -850V-866M-965 -850V-866" stroke="#f4f2ea" stroke-width="12"/>`);
  const buildings = `<g id="layer-buildings">${b}</g>`;

  // ------------------------------------------------------------ stands and aircraft
  let st = '', gl = '';
  const parked = new Set(['A01', 'A03', 'A04', 'A06', 'A07', 'B01', 'B02', 'B04', 'B05', 'B08', 'B09', 'B11', 'B12', 'C01', 'C02', 'C04', 'C06', 'C07', 'C09', 'C10', 'D01', 'D03', 'D04', 'D06', 'E02', 'E03', 'E06', 'F01', 'F03']);
  for (const g of GATES) {
    const wide = g.type === 'W';
    if (parked.has(g.id)) st += `<use href="#ac-sh" transform="translate(${g.nose[0] + 5} ${g.nose[1] - 6}) rotate(${g.heading})${wide ? ' scale(1.72)' : ''}"/><use${g.id === 'A01' ? ' data-key="aircraft-a01"' : ''} href="#${g.id[0] === 'F' ? 'ac-f' : 'ac'}" transform="translate(${g.nose[0]} ${g.nose[1]}) rotate(${g.heading})${wide ? ' scale(1.72)' : ''}"/>`;
    const a = (g.heading - 90) * Math.PI / 180, off = g.id[0] === 'E' || g.id[0] === 'F' ? -14 : -30, lx = g.nose[0] + Math.cos(a) * off, lz = g.nose[1] + Math.sin(a) * off;
    gl += `<g transform="translate(${r(lx)} ${r(lz)})"><rect x="-13" y="-7" width="26" height="14" rx="3" fill="${g.id === 'A01' ? C.gold : C.ink}"/><text y="4" font-size="10" font-weight="600" text-anchor="middle" fill="#fff" font-family="${MONO}">${g.id}</text></g>`;
  }
  const stands = `<g id="layer-stands"><g class="l2x">${st}</g><g class="l3">${gl}</g></g>`;

  // ------------------------------------------------------------ future expansion
  const fx = [
    ['FX1', 'West concourse extension', 'three more wide-body gates', rect(-1075, -250, -900, -190, ''), -988, -150],
    ['FX2', 'Remote apron second row', 'stands E09 to E16', rect(1000, -800, 1470, -660, ''), 1235, -735],
    ['FX3', 'Cargo village phase 2', 'logistics park', rect(-1950, -225, -1300, -50, ''), -1625, -150],
    ['FX4', 'Second maintenance hangar', '', rect(1920, -690, 2120, -580, ''), 2020, -640],
    ['FX5', 'Metro line and forecourt station', '', `<path d="M3000 720Q1700 770 900 760Q420 740 230 560Q60 420 0 300V214" fill="none"/>` + rect(-46, 204, 46, 232, ''), 1500, 730],
    ['FX6', 'Runway extension east', '400 m and end safety area', rect(1900, -1180, 2300, -1120, ''), 2110, -1215],
    ['FX7', 'Noor Gateway business district', '', rect(700, 90, 1120, 500, ''), 910, 290],
    ['FX8', 'Long-stay car park P4', '', rect(-1020, 40, -745, 320, ''), -883, 180],
    ['FX9', 'Executive aviation terminal', '', rect(1610, -350, 1840, -250, ''), 1725, -222]
  ];
  let fu = `<g fill="url(#hatch)" stroke="${C.future}" stroke-width="2.4" stroke-dasharray="9 6" ${NS}>${fx.map(f => f[3]).join('')}</g>`;
  fu += fx.map(f => `<g class="l2">` + text(f[4], f[5], `${f[0]} · ${f[1]}`, 20, { fill: '#4a2a94', weight: 600 }) + (f[2] ? text(f[4], f[5] + 22, f[2], 16, { fill: '#4a2a94' }) : '') + `</g>`).join('');
  fu += fx.map(f => pin(f[4], f[5] - 52, `<rect x="-17" y="-9" width="34" height="18" rx="9" fill="${C.future}"/><text y="4.2" font-size="10.5" font-weight="700" text-anchor="middle" fill="#fff" font-family="${MONO}">${f[0]}</text>`, 'pin-small')).join('');
  const future = `<g id="layer-future">${fu}</g>`;

  // ------------------------------------------------------------ connections
  const cl = (d, col, dash = '') => `<path d="${d}" fill="none" stroke="#fff" stroke-width="5.5" opacity=".75" ${NS} stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3" ${dash ? `stroke-dasharray="${dash}"` : ''} ${NS} stroke-linejoin="round" stroke-linecap="round"/>`;
  let cn = '';
  cn += [roadsLand.expressway, blvdD, 'M0 372V232', loopD.replace('M0 372V232', 'M0 232'), roadsLand.cargoRd, roadsLand.techRd, roadsLand.corniche, roadsLand.link, roadsLand.staff].map(d => cl(d, C.cRoad)).join('');
  const svc = [hos, 'M-2240 -1322H2160V-380', 'M930 -312H975Q996 -312 996 -340V-440H1520M1250 -244V-262M1470 -462V-440M1520 -440H1590Q1640 -440 1660 -480L1690 -562', 'M-930 -262H-1040Q-1090 -262 -1110 -300L-1150 -482M-1100 -236V-262', 'M-640 -180V-262M-2240 -1322V-840H-1970', 'M996 -440V-462'];
  cn += svc.map(d => cl(d, C.cService)).join('');
  cn += Object.values(TW).map(d => cl(d, C.cTaxi)).join('') + cl(`M${rw.x0} ${rw.z}H${rw.x1}`, '#f7f6f0', '14 8');
  cn += ['M400 40L330 -128', 'M-180 20V-128M180 20V-128', 'M-470 -125H-385M-385 -90L-320 -150', 'M-190 286V222', 'M-400 180H-346M-560 40V10H-360'].map(d => cl(d, C.cWalk, '7 5')).join('');
  cn += cl('M300 -336H330V-312H930H975Q996 -312 996 -340V-452H1440', C.cBus, '2 6') + cl('M-560 330V372H-20M0 372V232', C.cBus, '2 6');
  const sgs = [['SG1', -640, -180, 'Staff Gate 1'], ['SG2', -1100, -236, 'Cargo Gate'], ['SG3', 1250, -244, 'Depot Gate'], ['SG4', 1880, -360, 'Technical Gate']];
  cn += sgs.map(([n, x, z]) => pin(x, z, `<rect x="-13" y="-8" width="26" height="16" rx="2" fill="${C.cGate}" stroke="#fff" stroke-width="1.5"/><text y="3.8" font-size="9.5" font-weight="700" text-anchor="middle" fill="#fff" font-family="${MONO}">${n}</text>`, 'pin-small')).join('');
  cn += `<g class="l2">` + sgs.map(([n, x, z, nm]) => text(x, z + 34, nm, 16, { fill: '#8f1f14', weight: 600 })).join('') + pair(250, 700, 'Al Noor Boulevard', 'جادة النور', 22, { fill: '#8a3d12' }) + text(-1900, 830, 'Coastal Expressway', 22, { fill: '#8a3d12', weight: 600 }) + text(-560, 412, 'Cargo Road', 18, { fill: '#8a3d12', weight: 600 }) + text(1400, -182, 'Technical Road', 18, { fill: '#8a3d12', weight: 600 }) + text(1000, -1400, 'Corniche Road', 18, { fill: '#8a3d12', weight: 600 }) + text(1260, -476, 'Airside bus loop', 15, { fill: '#5b2385', weight: 600 }) + text(-1200, -1306, 'Perimeter road and fence', 16, { fill: '#1b4f8a', weight: 600 }) + text(365, 0, 'Hotel walkway', 14, { fill: '#17663a', weight: 600, anchor: 'start' }) + `</g>`;
  const connections = `<g id="layer-connections">${cn}</g>`;

  // ------------------------------------------------------------ player paths
  const pl = (d, dash = '') => `<path d="${d}" fill="none" stroke="#fff" stroke-width="6.5" opacity=".85" ${NS} stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${C.path}" stroke-width="3.4" ${dash ? `stroke-dasharray="${dash}"` : ''} ${NS} stroke-linejoin="round" stroke-linecap="round"/>`;
  const routes = [
    ['P01', 'Mission 01 baggage run', 'Phase 01', smooth(MISSION.walk) + smooth(MISSION.drive) + smooth(MISSION.tow), 84, -372, ''],
    ['P02', 'Pushback from A01', 'Phase 03', 'M140 -357V-410Q140 -425 160 -425H260', 215, -440, '8 5'],
    ['P03', 'Shift start: staff centre to crew room', 'Phase 03', 'M-545 -100H-640V-262H-330V-336H-52M52 -336H66', -470, -262, '8 5'],
    ['P04', 'Baggage runs to the north concourse', 'Phase 05', 'M94 -334H52V-750', 52, -610, '8 5'],
    ['P05', 'Remote stand bus and tow runs', 'Phase 05', 'M200 -336H330V-312H975Q996 -312 996 -340V-452H1430', 700, -312, '8 5'],
    ['P06', 'Cargo run', 'Phase 06', 'M-200 -336H-330V-262H-1040Q-1090 -262 -1110 -300L-1150 -482H-1300', -760, -262, '8 5'],
    ['P07', 'Catering run from the flight kitchen', 'Phase 05', 'M1430 -300V-250H1250V-440H996V-340Q996 -324 975 -324H340V-348H160', 1340, -250, '8 5'],
    ['P08', 'Aircraft tow to maintenance', 'Phase 06', 'M140 -425H940V-890H1750V-600', 1350, -890, '8 5'],
    ['P09', 'Terminal walk: forecourt to Gate A01', 'Phase 07', 'M0 -4V-140Q0 -235 60 -290L140 -318', 30, -210, '2 6']
  ];
  let pp = routes.map(q => pl(q[3], q[6])).join('');
  pp += routes.map(q => pin(q[4], q[5], `<rect x="-17" y="-9" width="34" height="18" rx="9" fill="${C.path}" stroke="#fff" stroke-width="1.5"/><text y="4.2" font-size="10.5" font-weight="700" text-anchor="middle" fill="#fff" font-family="${MONO}">${q[0]}</text>`, 'pin-small')).join('');
  const paths = `<g id="layer-paths">${pp}</g>`;

  // ------------------------------------------------------------ grid and coordinates
  let gr = '', minor = '';
  for (let x = x0; x <= x1; x += 100) (x % 500 ? (minor += `M${x} ${z0}V${z1}`) : (gr += `M${x} ${z0}V${z1}`));
  for (let z = z0 + 100 - ((z0 % 100) + 100) % 100; z <= z1; z += 100) (z % 500 ? (minor += `M${x0} ${z}H${x1}`) : (gr += `M${x0} ${z}H${x1}`));
  let gt = '';
  for (let x = x0 + 500; x < x1; x += 500) gt += text(x, z1 - 22, 'X ' + signed(x), 30, { fill: '#fdf6e3', hw: 5, hc: '#3b2c1f', font: MONO, weight: 500 });
  for (let z = -1500; z < z1; z += 500) gt += text(x0 + 26, z - 10, 'Z ' + signed(z), 30, { fill: '#fdf6e3', hw: 5, hc: '#3b2c1f', font: MONO, weight: 500, anchor: 'start' });
  const grid = `<g id="layer-grid"><path d="${minor}" stroke="#fff" stroke-width=".6" opacity=".22" fill="none" class="l3" ${NS}/><path d="${gr}" stroke="#fff" stroke-width="1" opacity=".42" fill="none" ${NS}/><g class="t1">${gt}</g></g>`;

  // ------------------------------------------------------------ labels
  let lb = `<g class="t1 zname">` + ZONES.map(zn => { const big = 'ABCM'.includes(zn.id) ? 34 : 28; const [x, z] = zn.at; return zn.id === 'M' ? pair(x + 70, z + 8, zn.name, zn.ar, big, { anchor: 'start' }) : pair(x, z + 80, zn.name, zn.ar, big); }).join('') + `</g>`;
  lb += `<g class="l2">` + pair(0, 48, 'Forecourt plaza', 'ساحة الاستقبال', 13) + text(22, 24, 'O (0, 0, 0)', 11, { font: MONO, anchor: 'start' }) + pair(-181, 104, 'P1', 'موقف ١', 22) + pair(181, 104, 'P2', 'موقف ٢', 22) + pair(-560, 196, 'P3 long stay', 'موقف طويل الأمد', 20, { fill: '#fff', hc: '#27496b' }) + pair(-190, 384, 'Airport Mosque', 'مسجد المطار', 15) + pair(205, 372, 'Car rental', 'تأجير السيارات', 14) + pair(-232, -112, 'Bus and taxi', 'حافلات وأجرة', 13)
    + pair(0, -160, 'Departures kerb', 'رصيف المغادرة', 13) + pair(600, -214, 'Control tower 78 m', 'برج المراقبة', 14, { anchor: 'start' }) + pair(-1000, -872, 'Fire station', 'محطة الإطفاء', 16) + pair(-1560, -436, 'Cargo terminal', 'مبنى الشحن', 16) + pair(-1525, -300, 'Truck yard', 'ساحة الشاحنات', 16, { fill: '#fff', hc: '#3b4247' }) + pair(1800, -590, 'Noor Technics hangar', 'حظيرة الصيانة', 16) + pair(2065, -745, 'Engine run-up bay', 'ساحة اختبار المحركات', 14) + pair(1100, -428, 'Equipment garage', 'ورشة المعدات', 14) + pair(1430, -428, 'Flight kitchen', 'مطبخ الطيران', 14) + pair(2350, -660, 'Fuel farm', 'مستودع الوقود', 16)
    + pair(0, -800, 'Rotunda lounge', 'صالة القبة', 12) + pair(0, 525, 'Light Fountain', 'نافورة النور', 14) + pair(-520, -1300, 'Beacon', 'منارة ملاحية', 13) + pair(505, 205, 'Al Noor Gateway Hotel', 'فندق بوابة النور', 14) + pair(-545, -168, 'Staff centre', 'مركز الموظفين', 14) + `</g>`;
  const labels = `<g id="layer-labels">${lb}</g>`;

  // ------------------------------------------------------------ zone pins and the A01 highlight
  const pins = `<g id="layer-pins">` + ZONES.map(zn => pin(zn.at[0], zn.at[1], `<a href="#zone-${zn.id}"><title>Zone ${zn.id}: ${esc(zn.name)}</title><circle r="13" fill="${C.ink}" stroke="#fff" stroke-width="2"/><text y="5" font-size="14" font-weight="700" text-anchor="middle" fill="#fff" font-family="${FONT}">${zn.id}</text></a>`, 'pin-zone')).join('') + `</g>`;
  const d = STAND.detail;
  const hl = `<g id="layer-a01"><a href="gate-a01-plan.svg" id="a01-link"><title>Gate A01: open the enlarged drawing</title>
<rect x="${d.x[0]}" y="${d.z[0]}" width="${d.x[1] - d.x[0]}" height="${d.z[1] - d.z[0]}" fill="${C.gold}" fill-opacity=".14" stroke="${C.gold}" stroke-width="3" stroke-dasharray="10 5" ${NS}/>
${pin(194, -372, `<path d="M11 -7L1 0L11 7Z" fill="${C.gold}" stroke="#fff" stroke-width="2"/><g transform="translate(72 0)"><rect x="-62" y="-16" width="124" height="32" rx="6" fill="${C.gold}" stroke="#fff" stroke-width="2"/><text x="0" y="-2" font-size="11" font-weight="700" text-anchor="middle" fill="#1b1305" font-family="${FONT}">GATE A01 · بوابة</text><text x="0" y="10.5" font-size="8.5" font-weight="500" text-anchor="middle" fill="#1b1305" font-family="${FONT}">Phase 01 · enlarged drawing</text></g>`, 'pin-a01')}</a></g>`;

  // ------------------------------------------------------------ cartouche: title, north, scale, legend
  const lg = (x, z, sym, label) => `<g transform="translate(${x} ${z})">${sym}<text x="74" y="9" font-size="26" fill="${C.ink}" font-family="${FONT}">${esc(label)}</text></g>`;
  const sw = (fill, stroke = 'none', extra = '') => `<rect x="0" y="-12" width="56" height="26" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="2" ${extra}/>`;
  const ln = (col, dash = '') => `<path d="M0 1H56" stroke="#fff" stroke-width="9"/><path d="M0 1H56" stroke="${col}" stroke-width="5" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  const L0x = -2940, L0z = -2240;
  let car = `<g id="legend"><rect x="${L0x}" y="${L0z}" width="2230" height="560" rx="10" fill="${C.paper}" opacity=".95" stroke="${C.ink}" stroke-width="3"/>
<text x="${L0x + 34}" y="${L0z + 52}" font-size="34" font-weight="700" fill="${C.ink}">Legend</text><text x="${L0x + 180}" y="${L0z + 52}" font-size="30" fill="${C.inkSoft}" direction="rtl" unicode-bidi="embed" text-anchor="end">مفتاح الخريطة</text>`;
  const items = [
    [sw(C.roof, '#8e8a7c'), 'Terminal and concourse roofs'], [sw(C.glass, C.glassDark), 'Glazing and skylights'], [sw(C.concrete, C.concreteLine), 'Concrete apron'], [sw(C.asphalt), 'Taxiway'], [sw(C.runway), 'Runway'], [sw(C.road), 'Road surface'], [sw(C.lawn), 'Landscape and palms'], [sw(C.rock2), 'Mountains'],
    [ln(C.cRoad), 'Public road'], [ln(C.cService), 'Airside service road'], [ln(C.cTaxi), 'Aircraft taxi route'], [ln(C.cWalk, '14 9'), 'Pedestrian link'], [ln(C.cBus, '4 10'), 'Bus route'], [`<rect x="14" y="-11" width="30" height="22" rx="2" fill="${C.cGate}"/>`, 'Security gate (SG)'], [ln('#7a5c40', '12 6'), 'Airside boundary fence'], [`<circle cx="28" cy="1" r="14" fill="${C.ink}" stroke="#fff" stroke-width="2"/><text x="28" y="9" font-size="20" font-weight="700" text-anchor="middle" fill="#fff">A</text>`, 'Zone marker, A to N'],
    [ln(C.path), 'Player path, Phase 01'], [ln(C.path, '14 9'), 'Player path, later phase'], [sw('url(#hatch)', C.future, 'stroke-dasharray="9 6"'), 'Future expansion (FX)'], [sw(C.gold, '#fff', 'fill-opacity=".4" stroke-dasharray="9 5"'), 'Gate A01 enlarged drawing'], [`<rect x="2" y="-11" width="52" height="24" rx="4" fill="${C.ink}"/><text x="28" y="7" font-size="17" font-weight="600" text-anchor="middle" fill="#fff" font-family="${MONO}">B04</text>`, 'Gate or stand number'], [`<rect x="12" y="-11" width="32" height="24" fill="#15191c" stroke="${C.markYellow}" stroke-width="2"/><text x="28" y="8" font-size="19" font-weight="700" text-anchor="middle" fill="${C.markYellow}" font-family="${MONO}">A</text>`, 'Taxiway name'], [`<path d="M0 1H56M28 -14V16" stroke="#fff" stroke-width="2"/><rect x="0" y="-14" width="56" height="30" fill="#2f8ea3" opacity=".25"/>`, 'Grid, 500 m (100 m when zoomed)'], [`<g transform="translate(28 1)"><circle r="8" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/><path d="M-14 0H14M0 -14V14" stroke="${C.ink}" stroke-width="2"/></g>`, 'Origin O (0, 0, 0)']
  ];
  items.forEach((it, i) => { car += lg(L0x + 36 + Math.floor(i / 8) * 740, L0z + 104 + (i % 8) * 54, it[0], it[1]); });
  car += `</g>`;
  const T0x = 1480, T0z = -2240;
  car += `<g id="title"><rect x="${T0x}" y="${T0z}" width="1460" height="560" rx="10" fill="${C.ink}" opacity=".96"/>
<text x="${T0x + 40}" y="${T0z + 74}" font-size="52" font-weight="700" fill="#fff">Al Noor International Airport</text>
<text x="${T0x + 1420}" y="${T0z + 136}" font-size="46" font-weight="600" fill="${C.goldSoft}" text-anchor="start" direction="rtl" unicode-bidi="embed">مطار النور الدولي</text>
<text x="${T0x + 40}" y="${T0z + 136}" font-size="27" fill="#cfe1e4">Master map · Ground Control · Phase 00</text>
<text x="${T0x + 40}" y="${T0z + 196}" font-size="23" fill="#cfe1e4" font-family="${MONO}">1 unit = 1 m · +X east · +Z south · +Y up</text>
<text x="${T0x + 40}" y="${T0z + 230}" font-size="23" fill="#cfe1e4" font-family="${MONO}">Origin O: forecourt plaza datum · Gate A01 stop mark X ${signed(STAND.stop[0], 1)}, Z ${signed(STAND.stop[1], 1)}</text>
<g transform="translate(${T0x + 40} ${T0z + 330})"><path d="M0 0H1000" stroke="#fff" stroke-width="3"/><rect x="0" y="-12" width="250" height="12" fill="#fff"/><rect x="500" y="-12" width="250" height="12" fill="#fff"/><rect x="250" y="-12" width="250" height="12" fill="none" stroke="#fff" stroke-width="2"/><rect x="750" y="-12" width="250" height="12" fill="none" stroke="#fff" stroke-width="2"/>
${[0, 250, 500, 750, 1000].map(v => `<text x="${v}" y="34" font-size="24" text-anchor="middle" fill="#fff" font-family="${MONO}">${v}</text>`).join('')}<text x="1040" y="34" font-size="24" fill="#fff" font-family="${MONO}">m</text><text x="0" y="-28" font-size="22" fill="#cfe1e4">Scale bar: 1,000 m. Drawn to scale throughout.</text></g>
<g transform="translate(${T0x + 1290} ${T0z + 330})"><circle r="92" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M0 -84L24 20L0 4L-24 20Z" fill="#fff"/><path d="M0 84L24 -20L0 -4L-24 -20Z" fill="none" stroke="#fff" stroke-width="2"/><text y="-104" font-size="40" font-weight="700" text-anchor="middle" fill="${C.goldSoft}">N</text><text y="150" font-size="22" text-anchor="middle" fill="#cfe1e4" direction="rtl" unicode-bidi="embed">الشمال</text></g>
<text x="${T0x + 40}" y="${T0z + 440}" font-size="21" fill="#cfe1e4">North is up. Runway 09/27 runs due east to west in game space.</text>
<text x="${T0x + 40}" y="${T0z + 474}" font-size="21" fill="#cfe1e4">Fictional airport, airline and coast. Illustrative, not for operational use.</text>
<text x="${T0x + 40}" y="${T0z + 522}" font-size="19" fill="${C.goldSoft}" font-family="${MONO}">Sheet GC-00-MAP · linked sheet GC-00-A01</text></g>`;
  const cartouche = `<g id="layer-cartouche" class="l2c">${car}</g>`;

  // ------------------------------------------------------------ defs
  const defs = `<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.seaDeep}"/><stop offset=".14" stop-color="${C.sea}"/><stop offset=".2" stop-color="${C.seaShallow}"/></linearGradient>
<linearGradient id="land" x1="0" y1="0" x2="0" y2="1"><stop offset=".18" stop-color="${C.beach}"/><stop offset=".26" stop-color="${C.sand}"/><stop offset=".7" stop-color="${C.sandWarm}"/><stop offset="1" stop-color="${C.sandDark}"/></linearGradient>
<pattern id="slab" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M0 0H25M0 0V25" stroke="${C.concreteLine}" stroke-width=".5" fill="none"/></pattern>
<pattern id="pave" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0H8M0 0V8" stroke="#c9bf9f" stroke-width=".5" fill="none"/></pattern>
<pattern id="bays" width="6" height="16" patternUnits="userSpaceOnUse"><rect width="6" height="16" fill="#9a9ea3"/><path d="M0 0V5.5M0 10.5V16" stroke="${C.roadLine}" stroke-width=".5"/><rect x="1.2" y=".8" width="3.6" height="4.2" rx=".6" fill="#e9ebe8" opacity=".8"/></pattern>
<pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="${C.future}" opacity=".12"/><path d="M0 0V14" stroke="${C.future}" stroke-width="2.4" opacity=".55"/></pattern>
<g id="palm"><circle r="7" fill="#2c5a34" opacity=".35" transform="translate(3 -3)"/><path d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2ZM-6.4 -6.4L0 -2.2L6.4 -6.4L2.2 0L6.4 6.4L0 2.2L-6.4 6.4L-2.2 0Z" fill="${C.palm}"/><circle r="1.6" fill="#7a5c40"/></g>
${acSymbol('ac')}${acSymbol('ac-f', C.gold)}<path id="ac-sh" d="${'M0 0C1.2 .6 1.95 2.6 1.95 5L1.95 14.2L17 22.3L17.7 24L6.5 22.4L1.95 22.8V29C1.95 33 .9 37 .25 38.6L-.25 38.6C-.9 37-1.95 33-1.95 29V22.8L-6.5 22.4L-17.7 24L-17 22.3L-1.95 14.2V5C-1.95 2.6-1.2 .6 0 0Z'}" fill="#22180f" opacity=".22"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${z0} ${Wd} ${Ht}" font-family="${FONT}" role="img" aria-label="Master map of Al Noor International Airport" data-world="1">
<title>Al Noor International Airport master map</title>
<desc>Aerial master map in game coordinates. One unit is one metre, +X east, +Z south. Layers: terrain, scenery, airfield, landside, buildings, stands, future expansion, connections, player paths, grid, labels.</desc>
<defs>${defs}</defs>
${terrain}
${scenery}
${airfield}
${landside}
${buildings}
${stands}
${future}
${connections}
${paths}
${grid}
${labels}
${hl}
${pins}
${cartouche}
</svg>`;
}

// Gate A01 enlarged plan, sheet GC-00-A01. Ten drawing units per metre.
// Every position comes from data.mjs, the same file the master map reads.
import { r, C, FONT, MONO, esc, rect, rng, signed } from './lib.mjs';
import { STAND, A01, ASTER, MISSION, STEPS, CAMERAS } from './data.mjs';
import { acTopDetail, AC_OUTLINE, tractorTop, cartTop, loaderTop, cateringTop, personTop } from './art.mjs';

export const PLAN = { ox: 70, oy: 104, s: 10, x0: STAND.detail.x[0], z0: STAND.detail.z[0], x1: STAND.detail.x[1], z1: STAND.detail.z[1] };
const S = PLAN.s, px = X => r(PLAN.ox + (X - PLAN.x0) * S), pz = Z => r(PLAN.oy + (Z - PLAN.z0) * S);
const IY = PLAN.oy + (PLAN.z1 - PLAN.z0) * S + 110, pzi = Z => r(IY + (Z + 330) * S);   // Level 1 inset
const smooth = pts => { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { if (pts[i][2] === 'arc' && pts[i + 1]) { d += `Q${pts[i][0]} ${pts[i][1]} ${pts[i + 1][0]} ${pts[i + 1][1]}`; i++; } else d += `L${pts[i][0]} ${pts[i][1]}`; } return d; };

export function a01Plan() {
  const R = rng(101), rnd = (a, b) => a + (b - a) * R();
  const T = [];   // lettering, in sheet units
  const flip = a => a === 'start' ? 'end' : a === 'end' ? 'start' : a;
  const lab = (X, Z, s, { size = 13, anchor = 'middle', fill = C.ink, weight = 500, ar = false, halo = true, font = FONT, y = pz, rot = 0 } = {}) => T.push(`<text x="${px(X)}" y="${y(Z)}" font-size="${size}" font-weight="${weight}" text-anchor="${ar ? flip(anchor) : anchor}" fill="${fill}" font-family="${font}"${halo ? ` paint-order="stroke" stroke="#f3f2ec" stroke-width="${r(size * .28)}" stroke-linejoin="round"` : ''}${ar ? ' direction="rtl" unicode-bidi="embed"' : ''}${rot ? ` transform="rotate(${rot} ${px(X)} ${y(Z)})"` : ''}>${esc(s)}</text>`);
  const two = (X, Z, en, ar, o = {}) => { lab(X, Z, en, { weight: 600, ...o }); lab(X, Z + (o.size || 13) * .115, ar, { ...o, size: (o.size || 13) * .9, ar: true }); };
  const lead = (X, Z, LX, LZ, s, o = {}) => { T.push(`<path d="M${px(X)} ${(o.y || pz)(Z)}L${px(LX)} ${(o.y || pz)(LZ)}" stroke="${C.ink}" stroke-width="1" fill="none"/><circle cx="${px(X)}" cy="${(o.y || pz)(Z)}" r="2.6" fill="${C.ink}"/>`); lab(LX + (o.anchor === 'end' ? -.5 : o.anchor === 'middle' ? 0 : .5), LZ + .45, s, { anchor: 'start', ...o }); };
  const at = (X, Z, rot, inner, extra = '') => `<g transform="translate(${X} ${Z}) rotate(${rot})"${extra}>${inner}</g>`;
  const nx = A01.nose[0], nz = A01.nose[1];

  // ---------------------------------------------------------------- ground
  let g = rect(50, -434, 192, -330, `fill="${C.concrete}"`);
  let patches = ''; for (const [x, z, w, h] of [[105, -420, 10, 5], [150, -410, 5, 10], [125, -350, 5, 5], [170, -385, 10, 5], [60, -390, 5, 5]]) patches += rect(x, z, x + w, z + h, `fill="#c4c5bf"`);
  g += patches;
  let joints = '', exp = '';
  for (let x = 50; x <= 192; x += 5) (x % 25 ? (joints += `M${x} -434V-340`) : (exp += `M${x} -434V-340`));
  for (let z = -430; z <= -340; z += 5) (z % 25 ? (joints += `M50 ${z}H192`) : (exp += `M50 ${z}H192`));
  g += `<g id="concrete-joints"><path d="${joints}" stroke="${C.concreteLine}" stroke-width=".07" fill="none"/><path d="${exp}" stroke="#7f827e" stroke-width=".16" fill="none"/></g>`;
  // Wear: rubber, stains, spalls, drain
  let wear = '';
  for (let i = 0; i < 14; i++) wear += `<path d="M${r(nx + rnd(-.5, .5))} ${r(-424 + i * 4.6)}v${r(rnd(2.5, 4.4))}" stroke="#2b2f33" stroke-width="${r(rnd(.25, .6))}" opacity="${r(rnd(.08, .22))}" stroke-linecap="round"/>`;
  for (const sgn of [-1, 1]) for (let i = 0; i < 9; i++) wear += `<path d="M${r(nx + sgn * 3.8 + rnd(-.4, .4))} ${r(-424 + i * 5.2)}v${r(rnd(2, 4.5))}" stroke="#2b2f33" stroke-width="${r(rnd(.5, 1))}" opacity="${r(rnd(.06, .16))}" stroke-linecap="round"/>`;
  const blot = (x, z, k, o = .16, col = '#3a3327') => `<path d="M${r(x - k)} ${r(z)}q${r(k * .2)} ${r(-k * .9)} ${r(k)} ${r(-k * .7)}q${r(k * 1.1)} ${r(k * .1)} ${r(k * .9)} ${r(k * .8)}q${r(-k * .1)} ${r(k * .9)} ${r(-k)} ${r(k * .7)}q${r(-k * .8)} ${r(-k * .1)} ${r(-k * .9)} ${r(-k * .8)}Z" fill="${col}" opacity="${o}"/>`;
  for (const [x, z, k, o] of [[134.2, -366.5, 1.1, .2], [145.8, -366.8, .9, .18], [140.3, -370.5, .7, .14], [66.2, -346, .8, .22], [62.3, -348, .5, .18], [70.4, -347.2, .6, .16], [127.6, -384, .7, .12], [147.4, -349, .6, .2], [113.4, -360, .5, .1], [139.4, -357.8, .5, .2], [131, -380.6, .6, .15], [88, -328, .7, .14], [160.2, -352, .6, .12]]) wear += blot(x, z, k, o);
  for (let i = 0; i < 40; i++) { const x = 50 + Math.floor(rnd(0, 28)) * 5, z = -430 + Math.floor(rnd(0, 18)) * 5; wear += `<path d="M${x} ${z}l${r(rnd(-.5, .5))} ${r(rnd(-.5, .5))}l${r(rnd(-.3, .3))} ${r(rnd(-.3, .3))}Z" fill="#6f716c" stroke="#6f716c" stroke-width=".12" opacity=".7"/>`; }
  wear += `<path d="M50 -404.6H192" stroke="#6a6f72" stroke-width=".22" stroke-dasharray=".8 .16"/>`;
  for (const x of [80, 130, 180]) wear += rect(x - .5, -405.1, x + .5, -404.1, `fill="#2b2f33"`);
  g += `<g id="wear">${wear}</g>`;
  // Service road
  g += rect(50, -340, 192, -332, `fill="${C.asphalt}"`) + rect(50, -332, 192, -330, `fill="#c9cac4"`) + `<path d="M50 -339.75H192M50 -332.25H192" stroke="${C.markWhite}" stroke-width=".15" opacity=".9"/><path d="M50 -336H192" stroke="${C.markWhite}" stroke-width=".12" stroke-dasharray="3 3" opacity=".85"/>`;
  for (const [x, z, d] of [[100, -334, 1], [176, -334, 1], [58, -338, -1], [150, -338, -1]]) g += `<path d="M${x - 1.6 * d} ${z}h${2.4 * d}m${-.9 * d} -.55l${.9 * d} .55l${-.9 * d} .55" stroke="${C.markWhite}" stroke-width=".16" fill="none" opacity=".85"/>`;
  g += `<g opacity=".9"><circle cx="124" cy="-334" r=".95" fill="none" stroke="${C.markWhite}" stroke-width=".14"/><circle cx="184" cy="-338" r=".95" fill="none" stroke="${C.markWhite}" stroke-width=".14"/></g>`;
  lab(124, -333.6, '25', { size: 9, fill: '#fff', halo: false, weight: 700 }); lab(184, -337.6, '25', { size: 9, fill: '#fff', halo: false, weight: 700 });
  // Zebra and painted crew walkway
  let zeb = ''; for (let z = -339.6; z < -332.4; z += 1) zeb += rect(68, z, 72, z + .5, `fill="${C.markWhite}"`);
  g += zeb + `<path d="M70 -330V-341.4L67.4 -343.2" stroke="#2f9d57" stroke-width="1.5" fill="none" opacity=".28"/>`;

  // ---------------------------------------------------------------- stand markings
  let mk = '';
  mk += `<path d="M50 -425H192" stroke="${C.markYellow}" stroke-width=".18"/><path d="M118 -425Q${nx} -425 ${nx} -403M162 -425Q${nx} -425 ${nx} -403M${nx} -404V${STAND.stop[1] + 1.2}" stroke="${C.markYellow}" stroke-width=".18" fill="none"/>`;
  mk += `<path d="M${nx - 3} ${STAND.stop[1]}H${nx + 3}" stroke="${C.markYellow}" stroke-width=".3"/><path d="M${nx - 2} ${STAND.stop[1] - 3.2}H${nx + 2}" stroke="${C.markYellow}" stroke-width=".16"/>`;
  mk += rect(nx - 3.6, -412.6, nx + 3.6, -408.8, `fill="#1c1f22"`) + rect(nx - 3.6, -412.6, nx + 3.6, -408.8, `fill="none" stroke="${C.markYellow}" stroke-width=".14"`);
  mk += `<path d="M119 -346H161V-396H119Z" fill="none" stroke="${C.markRed}" stroke-width=".22"/><path d="M50 ${STAND.rear}H192" stroke="${C.markRed}" stroke-width=".2" stroke-dasharray="1.2 .8"/><path d="M50 ${STAND.rear + .28}H192" stroke="${C.markWhite}" stroke-width=".12" stroke-dasharray="1.2 .8" stroke-dashoffset="1"/>`;
  // Bridge keep-clear hatching
  let hat = ''; for (let i = 0; i < 12; i++) hat += `M${163.5 + i * 1.6 - 12} -341.5l-6 -13`;
  mk += `<clipPath id="bz"><path d="M146 -341.5H166V-352Q158 -362 146 -358.5Z"/></clipPath><g clip-path="url(#bz)"><path d="${hat}" stroke="${C.markRed}" stroke-width=".18" opacity=".85"/></g><path d="M146 -341.5H166V-352Q158 -362 146 -358.5Z" fill="none" stroke="${C.markRed}" stroke-width=".2"/>`;
  // Equipment lane and turning arc
  const [l0, l1] = STAND.lane;
  mk += `<path d="M${l0} -340.4V-394M${l1} -340.4V-388" stroke="${C.markWhite}" stroke-width=".14" stroke-dasharray="1.5 1"/>`;
  mk += `<path d="M${l0} -394A9.55 9.55 0 0 1 130.1 -394M${l1} -394A5.05 5.05 0 0 1 125.6 -394" stroke="${C.markWhite}" stroke-width=".14" stroke-dasharray="1.5 1" fill="none"/>`;
  for (const z of [-350, -366, -382]) mk += `<path d="M113.25 ${z + 1.4}v-2.6m-.6 .9l.6 -.9l.6 .9" stroke="${C.markWhite}" stroke-width=".16" fill="none"/>`;
  mk += `<circle cx="113.25" cy="-343.4" r=".85" fill="none" stroke="${C.markWhite}" stroke-width=".13"/>`; lab(113.25, -343.05, '5', { size: 8.5, fill: '#fff', halo: false, weight: 700 });
  // Cart box, tractor stop line and red wing line
  const cb = STAND.cartBox;
  mk += rect(cb.x[0], cb.z[0], cb.x[1], cb.z[1], `fill="#fff" fill-opacity=".1" stroke="${C.markWhite}" stroke-width=".16"`);
  for (const [x, z, sx, sz] of [[cb.x[0], cb.z[0], 1, 1], [cb.x[1], cb.z[0], -1, 1], [cb.x[0], cb.z[1], 1, -1], [cb.x[1], cb.z[1], -1, -1]]) mk += `<path d="M${x} ${z + sz * 1.1}V${z}H${x + sx * 1.1}" stroke="${C.markYellow}" stroke-width=".3" fill="none"/>`;
  mk += `<path d="M${cb.x[0] - .5} -376.9H${cb.x[1] + .5}" stroke="${C.markYellow}" stroke-width=".22"/><path d="M${cb.x[0] - 2.2} -375.7H${cb.x[1] + 2.2}" stroke="${C.markRed}" stroke-width=".26"/>`;
  for (const z of [-380.5, -384.45, -388.35]) mk += `<path d="M${cb.x[0]} ${z}h.5M${cb.x[1]} ${z}h-.5" stroke="${C.markWhite}" stroke-width=".12"/>`;
  // Loader and catering position marks, GPU bay, hydrant pit
  mk += `<path d="M130.2 -381.7V-379.3" stroke="${C.markWhite}" stroke-width=".14"/><path d="M128.4 -358.9V-356.1" stroke="${C.markWhite}" stroke-width=".14"/>`;
  mk += rect(145.9, -350, 149.1, -347, `fill="none" stroke="${C.markWhite}" stroke-width=".13" stroke-dasharray=".6 .4"`);
  mk += `<circle cx="${STAND.hydrant[0]}" cy="${STAND.hydrant[1]}" r=".55" fill="#4b5054" stroke="${C.markRed}" stroke-width=".18"/><circle cx="${STAND.hydrant[0]}" cy="${STAND.hydrant[1]}" r="1.3" fill="none" stroke="${C.markRed}" stroke-width=".1" stroke-dasharray=".4 .3"/>`;
  // GSE bays
  for (let i = 0; i < 4; i++) { const x = 60 + i * 4; mk += rect(x, -352, x + 4, -342, `fill="none" stroke="${C.markWhite}" stroke-width=".14"`) + rect(x + 1.5, -353.3, x + 2.5, -352.4, `fill="#2f9d57" stroke="#1c2a30" stroke-width=".05"`); lab(x + 2, -342.9, 'B' + (i + 1), { size: 9, fill: '#fff', halo: false, weight: 600 }); }
  g += `<g id="markings" opacity=".93">${mk}</g>`;
  lab(nx, -409.75, 'A01', { size: 22, fill: C.markYellow, halo: false, weight: 700, font: MONO });

  // ---------------------------------------------------------------- terminal, level 0
  let t0 = rect(50, -330, 192, -306, `fill="#e8e5db"`);
  t0 += rect(79, -330, 98, -325.4, `fill="#bdbeb8"`) + `<path d="M79 -330H98" stroke="${C.inkSoft}" stroke-width=".1" stroke-dasharray=".6 .4"/>`;
  // rooms
  const wall = d => `<path d="${d}" stroke="#3b4247" stroke-width=".34" fill="none" stroke-linejoin="miter"/>`;
  t0 += rect(58, -330, 78, -312, `fill="#f4f1e6"`) + rect(98, -330, 132, -306, `fill="#dcd9cf"`) + rect(78, -325.4, 98, -306, `fill="#dcd9cf"`) + rect(132, -330, 150, -306, `fill="#d0d3d4"`) + rect(150, -330, 170, -306, `fill="#e3e6e6"`) + rect(170, -330, 192, -306, `fill="#eceae1"`) + rect(50, -330, 58, -306, `fill="#d0d3d4"`) + rect(58, -312, 78, -306, `fill="#e2ded2"`);
  t0 += wall('M50 -330H69.2M70.8 -330H79M98 -330H158.9M161.1 -330H192') + wall('M79 -330V-325.4H98V-330') + wall('M58 -330V-306M78 -325.4V-306M58 -312H66M68 -312H78M132 -330V-306M150 -330V-306M170 -330V-306');
  t0 += `<path d="M50 -330H192" stroke="${C.glassDark}" stroke-width=".12" stroke-dasharray=".1 2.9" transform="translate(0 -.3)"/>`;
  for (const x of [79, 88.5, 98]) t0 += `<circle cx="${x}" cy="-329.6" r=".4" fill="#8e979d" stroke="#3b4247" stroke-width=".08"/>`;
  // crew room furniture
  let cr = '';
  for (let i = 0; i < 12; i++) cr += rect(58.4, -329.4 + i * 1.0, 59.1, -328.5 + i * 1.0, `fill="${i % 3 ? '#8fa7b3' : C.teal}" stroke="#3b4247" stroke-width=".04"`);
  cr += rect(60.2, -327.5, 60.7, -320, `fill="#a8946e"`) + rect(62.5, -322.6, 67.5, -320.6, `fill="#c9b48c" stroke="#7a6a48" stroke-width=".06" rx=".2"`);
  for (let i = 0; i < 4; i++) cr += `<circle cx="${63.2 + i * 1.2}" cy="-323.2" r=".3" fill="#59636a"/><circle cx="${63.2 + i * 1.2}" cy="-320" r=".3" fill="#59636a"/>`;
  cr += rect(72, -313, 77.6, -312.3, `fill="#22282c"`) + rect(74.2, -329.6, 77.6, -328.7, `fill="#cfd4d3" stroke="#59636a" stroke-width=".05"`) + rect(71.4, -329.6, 73, -329, `fill="#2f9d57"`) + rect(66.4, -329.6, 68.4, -329, `fill="${C.hi}"`) + `<circle cx="61.5" cy="-314" r=".4" fill="${C.seaShallow}" stroke="#3b4247" stroke-width=".05"/>` + rect(64, -316.8, 70, -313.6, `fill="#b9a27c" opacity=".5" rx=".2"`);
  t0 += cr;
  // baggage make-up hall: lateral belt and cart lanes
  t0 += `<path d="M84 -309.5H124A3.6 3.6 0 0 0 124 -316.7H84A3.6 3.6 0 0 0 84 -309.5Z" fill="#3b4247" stroke="#22282c" stroke-width=".1"/><path d="M84 -311.4H124A1.7 1.7 0 0 0 124 -314.8H84A1.7 1.7 0 0 0 84 -311.4Z" fill="#dcd9cf"/>`;
  const bc = ['#b04a3a', '#2f5d8a', '#3b3f45', '#c9a23a', '#4d7a55', '#6b4a7a'];
  for (let i = 0; i < 26; i++) { const x = 84 + i * 1.55, top = i % 2; t0 += rect(x, top ? -316.3 : -311, x + rnd(.6, .9), (top ? -316.3 : -311) + rnd(.5, .9), `fill="${bc[i % 6]}" rx=".1"`); }
  t0 += `<path d="M104 -316.7V-325.4M104 -321h-6" stroke="#59636a" stroke-width=".9"/><path d="M104 -316.7V-325.4M104 -321h-6" stroke="#8e979d" stroke-width=".6"/>`;
  for (const x of [106, 114, 122]) t0 += rect(x, -328.6, x + 6.4, -326.6, `fill="none" stroke="${C.markWhite}" stroke-width=".1" stroke-dasharray=".5 .4"`);
  t0 += rect(133.5, -328.5, 139, -323, `fill="#aeb4b7" stroke="#59636a" stroke-width=".08"`) + rect(141, -328.5, 148.5, -324.5, `fill="#aeb4b7" stroke="#59636a" stroke-width=".08"`) + `<path d="M133.5 -328.5L139 -323M139 -328.5L133.5 -323" stroke="#59636a" stroke-width=".06"/>`;
  t0 += rect(156, -327, 164, -320.5, `fill="#f4f5f3" stroke="#59636a" stroke-width=".08"`) + `<path d="${Array.from({ length: 9 }, (_, i) => `M${156.5 + i * .7} -327V-323.6`).join('')}" stroke="#8e979d" stroke-width=".06"/>` + rect(161.6, -326.4, 163.6, -324.2, `fill="#cfd4d3" stroke="#59636a" stroke-width=".06"`) + `<path d="M161.6 -326.4L163.6 -324.2M163.6 -326.4L161.6 -324.2" stroke="#59636a" stroke-width=".05"/>`;
  g += `<g id="terminal-level-0">${t0}</g>`;

  // ---------------------------------------------------------------- lighting
  let lt = '';
  for (const [x, z] of STAND.masts) lt += `<circle cx="${x + 12}" cy="${z - 22}" r="34" fill="url(#pool)"/>`;
  lt += `<circle cx="${nx}" cy="-338" r="16" fill="url(#pool)" opacity=".6"/><circle cx="88.5" cy="-331" r="10" fill="url(#pool)" opacity=".7"/>`;
  g += `<g id="lighting">${lt}</g>`;

  // ---------------------------------------------------------------- aircraft, bridge, equipment
  let ob = at(nx + 1.6, nz - 1.9, 180, `<path d="${AC_OUTLINE}" fill="#1c1f22" opacity=".2"/>`) + `<g data-key="aircraft-a01">${at(nx, nz, 180, acTopDetail())}</g>`;
  // chocks and cones
  for (const [x, z] of [[nx, STAND.stop[1] - .75], [nx, STAND.stop[1] + .75], [nx - 3.8, nz - ASTER.mainGear - .9], [nx + 3.8, nz - ASTER.mainGear - .9], [nx - 3.8, nz - ASTER.mainGear + .9], [nx + 3.8, nz - ASTER.mainGear + .9]]) ob += rect(x - .45, z - .16, x + .45, z + .16, `fill="${C.markYellow}" stroke="#1c1f22" stroke-width=".05"`);
  for (const [x, z] of [[nx - 17.7, nz - 25.3], [nx + 17.7, nz - 25.3], [nx, nz - 40.2], [nx - 5.75, nz - 11.2], [nx + 5.75, nz - 11.2], [nx - 2.6, nz + 1.4]]) ob += `<circle cx="${r(x)}" cy="${r(z)}" r=".3" fill="${C.hi}" stroke="#fff" stroke-width=".1"/>`;
  // Bridge
  const [rx, rz] = STAND.rotunda, [cx, cz] = STAND.cab, ang = Math.atan2(cz - rz, cx - rx), len = Math.hypot(cx - rx, cz - rz);
  ob += rect(rx - 1.5 + .8, -330 - .9, rx + 1.5 + .8, rz - .9, `fill="#1c1f22" opacity=".18"`) + rect(rx - 1.5, -330, rx + 1.5, rz, `fill="#e9ebea" stroke="#59636a" stroke-width=".1"`) + `<path d="${Array.from({ length: 6 }, (_, i) => `M${rx - 1.5} ${-332 - i * 2}h3`).join('')}" stroke="#aab1b5" stroke-width=".06"/>`;
  ob += `<g transform="translate(${rx} ${rz}) rotate(${r(ang * 180 / Math.PI)})"><rect x="0" y="-.5" width="${r(len)}" height="2.9" fill="#1c1f22" opacity=".18"/><rect x="0" y="-1.35" width="${r(len - 1)}" height="2.7" fill="#eef0ef" stroke="#59636a" stroke-width=".1"/><rect x="${r(len * .45)}" y="-1.5" width="${r(len * .55 - 1)}" height="3" fill="#f6f7f6" stroke="#59636a" stroke-width=".1"/><path d="M1 0H${r(len - 2)}" stroke="${C.glass}" stroke-width=".5" opacity=".8"/><rect x="${r(len * .62)}" y="-2.3" width="2.6" height="4.6" rx=".3" fill="#59636a" opacity=".55"/><path d="${Array.from({ length: 9 }, (_, i) => `M${r(2 + i * 2.1)} -1.35v2.7`).join('')}" stroke="#aab1b5" stroke-width=".05"/></g>`;
  ob += `<circle cx="${rx}" cy="${rz}" r="2.4" fill="#f4f5f3" stroke="#59636a" stroke-width=".12"/><circle cx="${rx}" cy="${rz}" r=".7" fill="#8e979d"/>`;
  ob += `<g transform="translate(${cx} ${cz})"><path d="M-2.6 -1.9H1.6V1.9H-2.6Q-1.9 0 -2.6 -1.9Z" fill="#f4f5f3" stroke="#59636a" stroke-width=".1"/><path d="M-2.6 -1.9Q-1.9 0 -2.6 1.9" stroke="#22282c" stroke-width=".3" fill="none"/><rect x="-.6" y="-1.5" width="1.6" height="3" fill="${C.glass}" opacity=".6"/></g>`;
  ob += rect(rx + 2.2, rz - 1, rx + 3.4, rz + 2.4, `fill="#cfd4d3" stroke="#59636a" stroke-width=".06"`) + `<path d="${Array.from({ length: 6 }, (_, i) => `M${rx + 2.2} ${rz - .6 + i * .5}h1.2`).join('')}" stroke="#59636a" stroke-width=".05"/>`;
  // GPU and cable
  ob += rect(STAND.gpu[0] - 1.1, STAND.gpu[1] - .7, STAND.gpu[0] + 1.1, STAND.gpu[1] + .7, `fill="${C.markYellow}" stroke="#59636a" stroke-width=".06" rx=".15"`) + `<path d="M${STAND.gpu[0] - 1.1} ${STAND.gpu[1]}Q${nx + 4} ${nz - 1} ${nx + 1.2} ${nz - 4.2}" stroke="#1c1f22" stroke-width=".12" fill="none"/>`;
  // Equipment in mission end state
  ob += at(STAND.loader.tip[0], STAND.loader.tip[1], 90, loaderTop()) + at(STAND.catering.tip[0], STAND.catering.tip[1], 90, cateringTop());
  STAND.train.carts.forEach((c, i) => { ob += at(c[0], c[1], 180, cartTop(i)); });
  ob += at(STAND.train.tractor[0], STAND.train.tractor[1], 180, tractorTop());
  // Other bays, start-state ghosts
  ob += at(62, -347, 180, tractorTop()) + rect(73.2, -350.6, 74.8, -344, `fill="#b98b4f" stroke="#7a5c40" stroke-width=".06"`) + `<g fill="${C.hi}">${Array.from({ length: 6 }, (_, i) => `<circle cx="${72.6 + (i % 2) * .5}" cy="${-349.6 + Math.floor(i / 2) * .6}" r=".2"/>`).join('')}</g>`;
  const ghost = 'opacity=".5"';
  ob += `<g id="start-state" ${ghost}>` + at(STAND.bay[0], STAND.bay[1], 180, tractorTop()) + STAND.dock.carts.map((c, i) => at(c[0], c[1], 90, cartTop(i))).join('') + `</g>`;
  // masts, signs, safety points
  for (const [x, z] of STAND.masts) ob += `<circle cx="${x}" cy="${z}" r=".75" fill="#8e979d" stroke="#3b4247" stroke-width=".1"/><path d="M${x - 1.3} ${z}h2.6M${x} ${z - 1.3}v2.6" stroke="#3b4247" stroke-width=".08"/><rect x="${x - 1.6}" y="${z - 1.9}" width="3.2" height=".5" fill="#fff6c9" stroke="#3b4247" stroke-width=".06"/>`;
  ob += rect(nx - 1.2, -330.7, nx + 1.2, -330.15, `fill="#1c1f22" stroke="${C.markYellow}" stroke-width=".06"`) + rect(136.6, -343.4, 137.4, -342.6, `fill="#1c1f22" stroke="${C.markYellow}" stroke-width=".08"`);
  for (const [x, z] of [[118.4, -344.6], [163.8, -348], [77, -341.2]]) ob += rect(x - .35, z - .35, x + .35, z + .35, `fill="${C.markRed}" stroke="#fff" stroke-width=".06"`);
  ob += rect(116.4, -343.8, 117.4, -342.8, `fill="${C.markYellow}" stroke="#3b4247" stroke-width=".06"`);
  for (let x = 100; x < 190; x += 6) if (Math.abs(x - rx) > 3) ob += `<circle cx="${x}" cy="-331.2" r=".16" fill="${C.markYellow}" stroke="#3b4247" stroke-width=".04"/>`;
  g += `<g id="objects">${ob}</g>`;

  // ---------------------------------------------------------------- people on the apron
  const ppl = [[nx, -345.6, C.lime, C.gold], [121.2, -378.2, C.hi, C.tealDark], [158.8, -378, C.hi, C.tealDark], [130.2, -382.6, C.hi, C.tealDark], [129.6, -384.4, C.hi, C.tealDark], [136.9, -357.1, '#f6f6f2', '#f6f6f2'], [136.2, -358, '#f6f6f2', '#f6f6f2'], [143.9, -371.6, '#f8f8f6', C.navy], [118.6, -352.5, C.lime, C.gold], [131.2, -379.9, C.hi, C.tealDark], [149.4, -349.6, C.hi, C.tealDark], [64.5, -320.4, C.hi, C.tealDark], [63.8, -323.3, C.navy, '#2a2420'], [75.6, -327.4, C.navy, '#2a2420'], [100.5, -318, C.hi, C.tealDark], [112, -317.6, C.hi, C.tealDark]];
  g += `<g id="crew">${ppl.map(p => at(p[0], p[1], Math.round(rnd(0, 360)), personTop(p[2], p[3]))).join('')}</g>`;

  // ---------------------------------------------------------------- mission path, steps, cameras
  const pathD = k => smooth(MISSION[k]);
  let ms = `<path d="${pathD('walk')}" fill="none" stroke="#fff" stroke-width="1" opacity=".8" stroke-linecap="round"/><path d="${pathD('walk')}" fill="none" stroke="${C.path}" stroke-width=".5" stroke-dasharray=".2 1" stroke-linecap="round"/>`;
  for (const k of ['drive', 'tow']) ms += `<path d="${pathD(k)}" fill="none" stroke="#fff" stroke-width="1.1" opacity=".8" stroke-linejoin="round"/><path d="${pathD(k)}" fill="none" stroke="${C.path}" stroke-width=".55" ${k === 'drive' ? 'stroke-dasharray="1.6 .8"' : ''} stroke-linejoin="round"/>`;
  for (const [x, z, a] of [[80, -334, 90], [113.2, -356, 0], [113.2, -384, 0], [120.5, -401, 90], [127.8, -388, 180]]) ms += at(x, z, a, `<path d="M0 -1.1L.8 .5L0 .1L-.8 .5Z" fill="${C.path}" stroke="#fff" stroke-width=".12"/>`);
  const stepPos = { 1: [73.4, -322], 2: [73.2, -336], 3: [57.2, -347], 4: [95.8, -323.4], 5: [106, -337.6], 6: [108.4, -372], 7: [120.5, -405], 8: [133.6, -388.4] };
  let stepsSvg = '';
  for (const s of STEPS) { const [x, z] = stepPos[s.n]; stepsSvg += `<g transform="translate(${px(x)} ${pz(z)})"><circle r="13" fill="${C.path}" stroke="#fff" stroke-width="2.5"/><text y="5.2" font-size="15" font-weight="700" text-anchor="middle" fill="#fff" font-family="${FONT}">${s.n}</text></g>`; }
  let cams = '', camLab = '';
  for (const c of CAMERAS) {
    const a = Math.atan2(c.look[1] - c.at[1], c.look[0] - c.at[0]), h = c.fov * Math.PI / 360, L = c.id === 'C5' ? 44 : c.id === 'C4' ? 0 : 13;
    if (c.id === 'C4') cams += rect(c.at[0] - 7.2, c.at[1] - 11.5, c.at[0] + 7.2, c.at[1] + 11.5, `fill="${C.future}" fill-opacity=".07" stroke="${C.future}" stroke-width=".16" stroke-dasharray=".8 .5"`);
    else cams += `<path d="M${c.at[0]} ${c.at[1]}L${r(c.at[0] + Math.cos(a - h) * L)} ${r(c.at[1] + Math.sin(a - h) * L)}A${L} ${L} 0 0 1 ${r(c.at[0] + Math.cos(a + h) * L)} ${r(c.at[1] + Math.sin(a + h) * L)}Z" fill="${C.future}" fill-opacity=".1" stroke="${C.future}" stroke-width=".12" stroke-dasharray=".8 .5"/>`;
    const [bx, bz] = c.id === 'C4' ? [c.at[0] + 9.2, c.at[1] + 9.8] : c.at;
    camLab += `<g transform="translate(${px(bx)} ${pz(bz)})"><rect x="-15" y="-10" width="30" height="20" rx="4" fill="${C.future}" stroke="#fff" stroke-width="2"/><text y="4.6" font-size="12" font-weight="700" text-anchor="middle" fill="#fff" font-family="${MONO}">${c.id}</text></g>`;
  }

  // ---------------------------------------------------------------- level 1 inset: glass lounge
  let L1 = rect(96, -330, 186, -304, `fill="#efe9da"`) + rect(96, -312, 186, -304, `fill="#e3dccb"`);
  let tile = ''; for (let x = 96; x <= 186; x += 1.5) tile += `M${x} -330V-304`; for (let z = -330; z <= -304; z += 1.5) tile += `M96 ${z}H186`;
  L1 += `<path d="${tile}" stroke="#d6ceb9" stroke-width=".04" fill="none"/>`;
  L1 += rect(100, -327.6, 152, -313.4, `fill="${C.teal}" opacity=".1" rx=".8"`);
  // glass wall with mullions and columns
  L1 += `<path d="M96 -330H158.8M161.2 -330H186" stroke="${C.glassDark}" stroke-width=".42"/><path d="M96 -329.72H158.8M161.2 -329.72H186" stroke="${C.glass}" stroke-width=".16"/><path d="${Array.from({ length: 31 }, (_, i) => `M${96 + i * 3} -330.3v.7`).join('')}" stroke="#3b4247" stroke-width=".12"/>`;
  for (let x = 102; x <= 180; x += 12) L1 += `<circle cx="${x}" cy="-328" r=".45" fill="#f9f9f7" stroke="#59636a" stroke-width=".1"/><circle cx="${x}" cy="-313" r=".45" fill="#f9f9f7" stroke="#59636a" stroke-width=".1"/>`;
  // seating: back-to-back rows
  const seats = (x, z, n, col = '#2f6f79') => { let s2 = ''; for (let i = 0; i < n; i++) s2 += rect(x + i * .62, z, x + i * .62 + .56, z + .62, `fill="${col}" rx=".1"`) + rect(x + i * .62, z + .78, x + i * .62 + .56, z + 1.4, `fill="${col}" rx=".1"`); return s2 + rect(x - .1, z + .62, x + n * .62, z + .78, `fill="#22282c"`); };
  const people = [];
  for (const [x, z, n, col] of [[104, -326, 7], [110.4, -326, 7], [104, -322, 7, '#b88a3a'], [110.4, -322, 7, '#b88a3a'], [104, -318, 7], [110.4, -318, 7], [122, -326, 8], [129, -326, 8], [122, -322, 8, '#b88a3a'], [129, -322, 8, '#b88a3a'], [122, -318, 8], [129, -318, 8], [140, -322, 7], [140, -318, 7], [146.2, -318, 7]]) {
    L1 += seats(x, z, n, col);
    for (let i = 0; i < n; i++) for (const dz of [.3, 1.1]) if (R() < .5) people.push([x + i * .62 + .28, z + dz]);
  }
  // tables, planters, charging bar, kiosk, gate desk, lanes
  for (const [x, z] of [[118.6, -325.2], [118.6, -317.2], [137.6, -321.2]]) L1 += `<circle cx="${x}" cy="${z}" r=".7" fill="#c9b48c" stroke="#7a6a48" stroke-width=".06"/>`;
  for (const [x, z] of [[101, -328.6], [119, -321], [137.4, -326.6], [153.5, -314.2], [168, -328.4], [184, -328.4], [101, -314.4]]) L1 += rect(x - 1, z - 1, x + 1, z + 1, `fill="#d9c7a0" stroke="#a8946e" stroke-width=".08" rx=".25"`) + `<circle cx="${x}" cy="${z}" r=".75" fill="${C.palm}"/><path d="M${x - .7} ${z}h1.4M${x} ${z - .7}v1.4M${x - .5} ${z - .5}l1 1M${x + .5} ${z - .5}l-1 1" stroke="#2c5a34" stroke-width=".1"/>`;
  L1 += rect(140.5, -329.2, 154, -328.6, `fill="#c9b48c" stroke="#7a6a48" stroke-width=".06"`); for (let x = 141.2; x < 154; x += 1.1) { L1 += `<circle cx="${r(x)}" cy="-327.9" r=".24" fill="#59636a"/>`; if (R() < .45) people.push([x, -327.75]); }
  L1 += rect(171, -325.6, 181, -317.4, `fill="#f4efe0" stroke="#a8946e" stroke-width=".1" rx=".5"`) + rect(172, -324.6, 180, -318.4, `fill="none" stroke="${C.gold}" stroke-width=".3" rx=".4"`) + rect(174, -323, 178, -320, `fill="#6b4a2e"`);
  for (const [x, z] of [[169.4, -322.5], [169.4, -319.8], [182.6, -322.5], [182.6, -319.8]]) L1 += `<circle cx="${x}" cy="${z}" r=".5" fill="#c9b48c" stroke="#7a6a48" stroke-width=".05"/>`;
  L1 += rect(155.4, -326.4, 158.6, -325.4, `fill="${C.tealDark}" rx=".2"`) + rect(161.4, -326.4, 164, -325.4, `fill="${C.tealDark}" rx=".2"`);
  L1 += `<path d="M158.9 -324.8V-316.5M161.1 -324.8V-316.5M163.4 -324.4V-318" stroke="${C.gold}" stroke-width=".1" stroke-dasharray=".1 .9" stroke-linecap="round"/><path d="M158.9 -324.8V-316.5M161.1 -324.8V-316.5M163.4 -324.4V-318" stroke="#22282c" stroke-width=".04"/>`;
  L1 += rect(158.8, -330.4, 161.2, -329.6, `fill="${C.gold}"`) + rect(159.1, -336, 160.9, -330.4, `fill="#e9ebea" stroke="#59636a" stroke-width=".08"`);
  for (let i = 0; i < 9; i++) people.push([160, -324 + i * .85, 1]);
  for (let i = 0; i < 4; i++) people.push([162.3, -323.6 + i * .9, 1]);
  // moving walkway and wayfinding totem
  L1 += rect(104, -309.6, 146, -308.2, `fill="#8e979d" stroke="#59636a" stroke-width=".08"`) + rect(104, -307.6, 146, -306.2, `fill="#8e979d" stroke="#59636a" stroke-width=".08"`) + `<path d="${Array.from({ length: 10 }, (_, i) => `M${107 + i * 4} -308.9h1.6m-.5 -.3l.5 .3l-.5 .3M${110 + i * 4} -306.9h-1.6m.5 -.3l-.5 .3l.5 .3`).join('')}" stroke="#fff" stroke-width=".1" fill="none"/>`;
  L1 += rect(151.4, -310.2, 152.2, -307.2, `fill="${C.ink}"`) + rect(164, -305, 176, -304.2, `fill="${C.ink}"`) + rect(118, -329.4, 121.6, -329.1, `fill="#1c1f22"`) + rect(146, -313.2, 149, -312.9, `fill="#1c1f22"`);
  const paxCols = ['#f7f6f1', '#22282c', '#7b8fa6', '#b04a3a', '#c9a23a', '#4d7a55', '#f7f6f1', '#6b4a7a', '#2f5d8a'], hats = ['#e8e2d2', '#3b3f45', '#5a3d26', '#1c1c1c', '#2a2420', '#e8e2d2', '#c9b48c'];
  let pax = '';
  for (let i = 0; i < 16; i++) people.push([rnd(98, 184), rnd(-311.5, -304.6)]);
  people.forEach((p, i) => { pax += at(r(p[0]), r(p[1]), p[2] ? 0 : Math.round(rnd(0, 360)), personTop(paxCols[i % 9], hats[i % 7])); });
  const crewL1 = [[156.6, -327.1, C.tealDark, C.goldSoft], [162.6, -327.1, C.tealDark, C.goldSoft], [165.6, -322, '#f8f8f6', C.navy], [166.5, -321.2, '#f8f8f6', C.navy], [166.2, -319.6, C.teal, C.tealDark], [167.2, -320.4, C.teal, C.tealDark], [165.4, -320, C.teal, C.tealDark], [167, -318.6, C.tealDark, '#1c1c1c']];
  pax += crewL1.map(p => at(p[0], p[1], 0, personTop(p[2], p[3]))).join('');
  L1 += `<g id="passengers">${pax}</g>`;

  // ---------------------------------------------------------------- lettering
  // frame ticks and coordinates
  let frame = `<rect x="${px(50)}" y="${pz(-434)}" width="${(PLAN.x1 - PLAN.x0) * S}" height="${(PLAN.z1 - PLAN.z0) * S}" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
  for (let x = 50; x <= 190; x += 10) frame += `<path d="M${px(x)} ${pz(-434)}v-9M${px(x)} ${pz(-306)}v9" stroke="${C.ink}" stroke-width="1.2"/><text x="${px(x)}" y="${pz(-434) - 15}" font-size="13" text-anchor="middle" fill="${C.ink}" font-family="${MONO}">X ${signed(x)}</text>`;
  for (let z = -430; z <= -310; z += 10) frame += `<path d="M${px(50)} ${pz(z)}h-9M${px(192)} ${pz(z)}h9" stroke="${C.ink}" stroke-width="1.2"/><text x="${px(50) - 14}" y="${pz(z) + 4.5}" font-size="13" text-anchor="end" fill="${C.ink}" font-family="${MONO}">${signed(z)}</text>`;
  frame += `<text x="${px(50) - 14}" y="${pz(-434) + 5}" font-size="13" text-anchor="end" fill="${C.ink}" font-family="${MONO}">Z</text>`;
  frame += `<rect x="${px(96)}" y="${pzi(-330)}" width="900" height="260" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
  for (let x = 100; x <= 180; x += 10) frame += `<path d="M${px(x)} ${pzi(-304)}v8" stroke="${C.ink}" stroke-width="1.2"/><text x="${px(x)}" y="${pzi(-304) + 22}" font-size="12" text-anchor="middle" fill="${C.ink}" font-family="${MONO}">X ${signed(x)}</text>`;
  frame += `<path d="M${px(96)} ${pz(-306) + 2}V${pzi(-330)}M${px(186)} ${pz(-306) + 2}V${pzi(-330)}" stroke="${C.inkSoft}" stroke-width="1" stroke-dasharray="5 5"/>`;

  two(151.5, -393.6, 'Noor Airways Aster 360', 'طيران النور', { size: 14 });
  lab(151.5, -389.4, 'NR-AST · nose south', { size: 11, font: MONO });
  two(120, -429.2, 'Taxilane T', 'ممر تانغو', { size: 14, anchor: 'start' });
  lab(52, -403.2, 'Stand rear limit', { size: 12, anchor: 'start', fill: '#8f1f14', weight: 600 });
  lab(52, -405.4, 'Slot drain', { size: 11, anchor: 'start' });
  two(170, -336.4, 'Service road · eastbound lane', 'طريق الخدمات', { size: 12, fill: '#fff', halo: false });
  two(68, -358.4, 'Equipment bays B1 to B4', 'مواقف المعدات', { size: 13 });
  lab(68, -354.6, 'charging posts', { size: 10.5 });
  two(68, -317.6, 'Ramp Crew Room RC-A', 'غرفة طاقم الساحة', { size: 14 });
  lab(68, -308.6, 'Wash room and showers', { size: 10.5 });
  two(87, -321.4, 'Baggage dock BD-1', 'رصيف الأمتعة', { size: 13 });
  lab(88.5, -330.8, 'covered dock, carts start here', { size: 10.5 });
  two(113, -319.6, 'Baggage make-up hall', 'قاعة فرز الأمتعة', { size: 13 });
  lab(141, -319.6, 'Power and air plant', { size: 11.5 }); lab(141, -317.8, '400 Hz · cooled air', { size: 10 });
  lab(160, -317.6, 'Stair and lift S-A01', { size: 11.5 }); lab(160, -315.8, 'to bridge and lounge', { size: 10 });
  lab(181, -319.6, 'A02 crew room', { size: 11.5 });
  lab(54, -318, 'Plant', { size: 11, rot: -90 });
  lead(rx, rz, 172, -352.5, 'Boarding bridge rotunda', { size: 12.5 });
  lead(cx + .4, cz + .2, 172, -357.5, 'Bridge cab at door L1', { size: 12.5 });
  lead(162.5, -350.5, 172, -347.6, 'Bridge keep-clear zone', { size: 12.5, fill: '#8f1f14' });
  lead(STAND.gpu[0] + 1.1, STAND.gpu[1], 172, -343.2, 'Ground power unit', { size: 12.5 });
  lead(STAND.hydrant[0], STAND.hydrant[1], 172, -371, 'Fuel hydrant pit', { size: 12.5 });
  lead(161, -384, 172, -384, 'Equipment restraint line (red)', { size: 12.5, fill: '#8f1f14' });
  lead(STAND.masts[1][0], STAND.masts[1][1], 172, -339.4 - 23.2, 'Floodlight mast, 25 m', { size: 12.5 });
  lead(nx, -330.4, 148, -327.2, 'Docking display', { size: 11.5 });
  lead(nx, STAND.stop[1], 150.5, -361.2, 'Stop mark  X +140.0  Z −357.0', { size: 12, font: MONO });
  lead(134, -357.5, 121, -351.2, 'Catering truck CT-2 at door R1', { size: 12.5, anchor: 'end' });
  lead(133.5, -380.5, 136.5, -398.4, 'Belt loader BL-03 at aft hold', { size: 12.5 });
  lead(cb.x[0], -386, 100, -386, 'Cart box 2.6 × 16.2 m', { size: 12.5, anchor: 'end' });
  lead(cb.x[0] - 2.2, -375.7, 100, -377.6, 'Red wing line', { size: 12.5, anchor: 'end', fill: '#8f1f14' });
  lead(cb.x[0] - .5, -376.9, 100, -381.8, 'Tractor stop line ±0.30 m', { size: 12.5, anchor: 'end' });
  lead(l0, -362, 100, -366, 'A01 equipment lane, 4.5 m', { size: 12.5, anchor: 'end' });
  lead(113.8, -399.2, 100, -398, 'Turning arc behind the tail', { size: 12.5, anchor: 'end' });
  lead(nx, -345.6, 127, -347.6, 'Marshaller', { size: 12, anchor: 'end' });
  lead(121.2, -378.2, 100, -373.4, 'Wing walker', { size: 12, anchor: 'end' });
  lead(143.9, -371.6, 150.5, -366.4, 'Captain, walk-round', { size: 12 });
  lead(nx - 17.7, nz - 25.3, 100, -369.6, 'Wingtip cone', { size: 12, anchor: 'end' });
  // dimensions
  const dimH = (xa, xb, z, s) => T.push(`<path d="M${px(xa)} ${pz(z)}H${px(xb)}M${px(xa)} ${pz(z) - 6}v12M${px(xb)} ${pz(z) - 6}v12" stroke="${C.inkSoft}" stroke-width="1" fill="none"/>`) && lab((xa + xb) / 2, z - .7, s, { size: 11.5, font: MONO, fill: C.inkSoft });
  const dimV = (x, za, zb, s) => T.push(`<path d="M${px(x)} ${pz(za)}V${pz(zb)}M${px(x) - 6} ${pz(za)}h12M${px(x) - 6} ${pz(zb)}h12" stroke="${C.inkSoft}" stroke-width="1" fill="none"/>`) && lab(x - .9, (za + zb) / 2, s, { size: 11.5, font: MONO, fill: C.inkSoft, rot: -90 });
  dimH(nx - 17.7, nx + 17.7, -415.6, 'span 35.4 m'); dimH(119, 161, -419.4, 'stand envelope 42.0 m'); dimV(165.4, nz - 38.6, nz, 'length 38.6 m'); dimV(188.6, -352, -330, 'nose to facade 22.0 m'); dimV(55.5, -340, -332, 'road 8.0 m');
  // level 1 lettering
  const li = { y: pzi };
  lab(96, -331.4, 'LEVEL 1 · DEPARTURES LOUNGE A01 · floor at +6.0 m · aligned in X with the plan above', { size: 13.5, anchor: 'start', weight: 600, y: pzi, halo: false });
  lab(110, -328.6, 'Glass curtain wall to the apron · واجهة زجاجية', { size: 11.5, ...li });
  two(127, -323.6, 'Seating bays, 174 seats', 'مقاعد الانتظار', { size: 12.5, ...li });
  two(160, -313.6, 'Gate desk and boarding lanes', 'مكتب البوابة', { size: 12, ...li });
  two(176, -315.6, 'Qahwa bar', 'ركن القهوة', { size: 12, ...li });
  lab(147.2, -326.4, 'Charging bar on the glass', { size: 11, ...li });
  two(125, -310.6, 'Moving walkway', 'ممشى متحرك', { size: 11.5, ...li });
  lab(152, -305.2, 'Wayfinding totem', { size: 10.5, anchor: 'start', ...li }); lab(170, -306.2, 'Prayer rooms · Toilets  مصلى · دورات المياه', { size: 10.5, ...li });
  lab(167.6, -323.6, 'Flight crew', { size: 10.5, anchor: 'start', ...li }); lab(161.6, -333.6, 'to bridge', { size: 10.5, ...li, anchor: 'start' });
  two(109, -313.8, 'Gate A01', 'بوابة A01', { size: 15, ...li, fill: C.tealDark });

  // ---------------------------------------------------------------- notes block (left of the inset) and key (right)
  const NX = 34, NY = IY - 8;
  let notes = `<g id="notes" font-family="${FONT}"><text x="${NX}" y="${NY}" font-size="15" font-weight="700" fill="${C.ink}">Key positions</text>`;
  const rows = [['Nose wheel stop mark', STAND.stop], ['Door L1, bridge cab', STAND.doorL1], ['Aft hold door', STAND.holdAft], ['Cart box centre', [cb.centre, (cb.z[0] + cb.z[1]) / 2]], ['Tractor stop, parked', STAND.train.tractor], ['Crew room door', STAND.crewDoor], ['Tractor bay B2', STAND.bay], ['Baggage dock, coupling', STAND.dock.tractor], ['Bridge rotunda', STAND.rotunda]];
  rows.forEach((q, i) => { notes += `<text x="${NX}" y="${NY + 24 + i * 19}" font-size="12.5" fill="${C.ink}">${q[0]}</text><text x="${NX + 474}" y="${NY + 24 + i * 19}" font-size="12" text-anchor="end" fill="${C.ink}" font-family="${MONO}">X ${signed(q[1][0], 1)}  Z ${signed(q[1][1], 1)}</text>`; });
  notes += `<text x="${NX}" y="${NY + 214}" font-size="11.5" fill="${C.inkSoft}">Y = 0.0 at apron level. Lounge floor Y +6.0. Door L1 sill Y +3.4.</text><text x="${NX}" y="${NY + 232}" font-size="11.5" fill="${C.inkSoft}">Faded items show the mission start: T-07 in bay B2, three carts in the dock.</text></g>`;
  const KX = px(96), KY = IY + 260 + 58;
  let key = `<g id="key" font-family="${FONT}">`;
  const kk = [[`<path d="M0 0h30" stroke="${C.path}" stroke-width="5"/>`, 'Mission 01 tow'], [`<path d="M0 0h30" stroke="${C.path}" stroke-width="5" stroke-dasharray="12 6"/>`, 'Drive, no carts'], [`<path d="M0 0h30" stroke="${C.path}" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/>`, 'Walk'], [`<circle cx="15" r="9" fill="${C.path}"/>`, 'Mission step'], [`<rect x="2" y="-8" width="26" height="16" rx="3" fill="${C.future}"/>`, 'Camera view'], [`<path d="M0 0h30" stroke="${C.markRed}" stroke-width="3"/>`, 'Keep clear'], [`<path d="M0 0h30" stroke="${C.markYellow}" stroke-width="3"/>`, 'Aircraft guide'], [`<path d="M0 0h30" stroke="#8e979d" stroke-width="3"/><path d="M0 0h30" stroke="#fff" stroke-width="1.5" stroke-dasharray="6 4"/>`, 'Vehicle lane'], [`<circle cx="15" r="9" fill="#fff6c9" stroke="#c9a23a"/>`, 'Light pool'], [`<path d="M0 0h30" stroke="#7f827e" stroke-width="2.5"/>`, 'Expansion joint']];
  kk.forEach((q, i) => { key += `<g transform="translate(${KX + (i % 5) * 182} ${KY + Math.floor(i / 5) * 26})">${q[0]}<text x="40" y="4.5" font-size="12" fill="${C.ink}">${q[1]}</text></g>`; });
  key += `</g>`;
  // scale bar and north arrow, top right outside the frame
  const SBx = px(160), SBy = pz(-434) - 52;
  const scale = `<g transform="translate(${SBx} ${SBy})"><rect x="0" y="-7" width="100" height="7" fill="${C.ink}"/><rect x="100" y="-7" width="100" height="7" fill="none" stroke="${C.ink}" stroke-width="1.2"/><rect x="200" y="-7" width="100" height="7" fill="${C.ink}"/>${[0, 10, 20, 30].map(v => `<text x="${v * 10}" y="-12" font-size="11.5" text-anchor="middle" fill="${C.ink}" font-family="${MONO}">${v}${v === 30 ? ' m' : ''}</text>`).join('')}</g><g transform="translate(${px(50) + 22} ${SBy - 6})"><path d="M0 -16L7 8L0 3L-7 8Z" fill="${C.ink}"/><text x="14" y="5" font-size="13" font-weight="700" fill="${C.ink}">N</text></g>
<text x="${px(50) + 62}" y="${SBy - 1}" font-size="13" fill="${C.ink}">Level 0 plan at apron level. Ten drawing units per metre. Coordinates are game metres, the same as the master map.</text>`;

  const W = PLAN.ox + (PLAN.x1 - PLAN.x0) * S + 40, H = IY + 260 + 106 + 74 + 14;
  const tf = `translate(${PLAN.ox} ${PLAN.oy}) scale(${S}) translate(${-PLAN.x0} ${-PLAN.z0})`, tfi = `translate(${PLAN.ox} ${IY}) scale(${S}) translate(${-PLAN.x0} 330)`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="${FONT}" role="img" aria-label="Gate A01 enlarged plan" data-plan="1">
<title>Gate A01 enlarged plan</title>
<desc>Enlarged plan of Stand A01 at ten units per metre, in the same game coordinates as the master map. Level 0 apron plan with the Level 1 lounge below.</desc>
<defs><radialGradient id="pool"><stop offset="0" stop-color="#fff3b8" stop-opacity=".5"/><stop offset=".6" stop-color="#fff3b8" stop-opacity=".14"/><stop offset="1" stop-color="#fff3b8" stop-opacity="0"/></radialGradient>
<clipPath id="clipA"><rect x="50" y="-434" width="142" height="128"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="${C.paper}"/>
<rect x="14" y="14" width="${W - 28}" height="${H - 28}" fill="none" stroke="${C.ink}" stroke-width="2"/>
<g id="plan-level-0" transform="${tf}" clip-path="url(#clipA)">${g}</g>
<g id="plan-level-1" transform="${tfi}">${L1}</g>
<g id="layer-mission"><g transform="${tf}">${ms}</g>${stepsSvg}</g>
<g id="layer-cameras"><g transform="${tf}" clip-path="url(#clipA)">${cams}</g>${camLab}</g>
<g id="frame">${frame}${scale}</g>
<g id="lettering">${T.join('')}</g>
${notes}${key}
<g id="title-block"><rect x="14" y="${H - 74}" width="${W - 28}" height="60" fill="${C.ink}"/>
<text x="34" y="${H - 38}" font-size="24" font-weight="600" fill="${C.paper}">Gate A01 · enlarged plan</text><text x="340" y="${H - 38}" font-size="22" font-weight="500" fill="${C.goldSoft}" direction="rtl" unicode-bidi="embed" text-anchor="end">بوابة A01 · مخطط مكبّر</text>
<text x="34" y="${H - 22}" font-size="12" fill="${C.goldSoft}">Main Terminal, Zone A · Al Noor International Airport · Phase 01 play space</text>
<text x="${W - 34}" y="${H - 42}" font-size="13" text-anchor="end" fill="${C.paper}" font-family="${MONO}">GC-00-A01 · Ground Control · Phase 00 · detail of GC-00-MAP</text>
<text x="${W - 34}" y="${H - 24}" font-size="10.5" text-anchor="end" fill="${C.paperLine}">Illustrative planning drawing. Fictional airport, airline, aircraft and procedures. Not for operational use.</text></g>
</svg>`;
}

// Bella Bathwares, Al Ma'bela: outside, every opening, panel and board is measured from photographs of the building. Units: the front is 440 across and 1 unit up is 3.5 cm, as in docs/mabela-checklist.md. A sharper corner photograph, checked against the map outline and the cars in it, showed the storeys above the shop glass are a tenth lower than first read: lift() puts them there.
import * as THREE from 'three';
import { place } from '../build.js';
import { rng } from '../build-rng.js';
import { turf } from './outside.js';
import { ac, pipe } from '../fittings.js';
import { canvas } from '../world.js';
import { pierced, frame, win } from './houses.js';
import { solid, word, MARK } from './letters.js';
const PI = Math.PI, H = 13.45, Y = p => H - p * .0351, GREY = 0x656668, SEAM = 0x2e3033, RED = 0x65232b, WHITE = 0xf1f1ee, BAND = 3.06, OUT = .13;
/** heights above the shop glass as first read from the front, brought to their true size; T is the real roof edge */
const SY = .9, up = y => y > BAND ? BAND + (y - BAND) * SY : y, T = up(H), lift = M => new THREE.Matrix4().makeTranslation(0, BAND * (1 - SY), 0).multiply(new THREE.Matrix4().makeScale(1, SY, 1)).multiply(M);
export const MAIN = place(-10, 0, -10.4, 0), SIDE = place(-10, 0, 10.5, PI / 2), LM = 20, LS = 20.9;
const PILLS = [['سيراميك', 'CERAMICS'], ['دشاش', 'SHOWERS'], ['حنفيات', 'FAUCETS'], ['مغسلة', 'SINKS'], ['صحي', 'SANITARY']], PW = [[203, 246], [255, 293], [302, 338], [349, 378], [388, 425]];
/** the printed parts: pill boards, the line under the name, the small company names */
const CELL = []; function sheet() { CELL.length = 0; return canvas(1024, (g, W, Hh) => { g.clearRect(0, 0, W, Hh); g.textAlign = 'center'; g.textBaseline = 'middle'; const pill = (x, y, w, h, t, ar) => { g.fillStyle = '#122834'; g.beginPath(); g.roundRect(x, y, w, h, h / 2); g.fill(); g.strokeStyle = '#f4f4f2'; g.lineWidth = h * .038; g.beginPath(); g.roundRect(x + h * .07, y + h * .07, w - h * .14, h * .86, h * .43); g.stroke(); g.fillStyle = '#fbfbf8'; g.font = ar ? `900 ${h * .62}px "Noto Kufi Arabic","Geeza Pro","Segoe UI",Tahoma,sans-serif` : `900 ${h * .60}px "Arial Black",Inter,Arial,sans-serif`; g.direction = ar ? 'rtl' : 'ltr'; const m = g.measureText(t).width, k = Math.min(1.25, (w - h * .62) / m); g.save(); g.translate(x + w / 2, y + h * (ar ? .50 : .54)); g.scale(k, 1); g.fillText(t, 0, 0); g.lineWidth = h * .012; g.strokeText(t, 0, 0); g.restore(); };
    PILLS.forEach(([a, e], i) => { const w = (PW[i][1] - PW[i][0]) * 9.6, h = 96; for (const [t, ar, c] of [[a, 1, 0], [e, 0, 1]]) { const x = 8 + c * 500, y = 8 + i * 106; pill(x, y, w, h, t, ar); CELL.push([x, y, w, h]); } });
    const line = (t, x, y, w, h, f, c = '#fbfbf8') => { g.fillStyle = c; g.font = f; g.save(); g.translate(x + w / 2, y + h / 2); g.scale(Math.min(1.6, w / g.measureText(t).width), 1); g.fillText(t, 0, 0); g.restore(); CELL.push([x, y, w, h]); };
    g.direction = 'ltr'; line('bathing luxury', 8, 560, 560, 104, '900 78px "Trebuchet MS",Inter,Verdana,sans-serif'); line('GREEN OLIVE DISTINCTIVE L.L.C', 8, 680, 560, 44, '700 34px Inter,Arial,sans-serif'); g.direction = 'rtl'; line('الزيتون الأخضر المميزة ش.م.م', 8, 740, 560, 54, '700 38px "Segoe UI",Tahoma,sans-serif'); line('موافقة بلدية مسقط', 8, 810, 300, 40, '700 28px "Segoe UI",Tahoma,sans-serif');
    // Al Bayrahaa. Both roof signs have two lines and face away from each other.
    const F = '900 80px "Arial Black",Inter,Arial,sans-serif', A = '900 84px "Noto Kufi Arabic","Geeza Pro","Segoe UI",Tahoma,sans-serif'; line('البيرحاء', 610, 560, 400, 104, A, '#1fae62'); line('شقق فندقية', 610, 670, 400, 104, A, '#e0302a'); g.direction = 'ltr'; line('AL-BAYRAHAA', 610, 784, 400, 84, F, '#1fae62'); line('HOTEL APARTMENTS', 610, 880, 400, 84, F, '#df3933');
    line('C.R:1281146   M.M:18304/2017', 8, 866, 540, 42, '700 33px Arial,sans-serif');
    // Round glass decals seen on the doors. Keep the flag colours and shop
    // name without advertising a past National Day offer all year.
    {
      const x = 86, y = 964, radius = 54;
      g.fillStyle = '#faf8ef'; g.beginPath(); g.arc(x, y, radius, 0, PI * 2); g.fill();
      g.fillStyle = '#bb2636'; g.fillRect(x - 40, y - 21, 80, 6);
      g.fillStyle = '#1f7954'; g.fillRect(x - 40, y + 17, 80, 6);
      g.fillStyle = '#1b5164'; g.font = 'italic 900 29px Arial,sans-serif'; g.fillText('Bella', x, y);
      CELL.push([x - 56, y - 56, 112, 112]);
    }
    g.font = 'italic 900 65px Arial,sans-serif'; g.fillStyle = '#3788ff'; g.fillText('Bella', 426, 970);
    for (const [u,v,c] of [[505,937,'#2991fc'],[527,937,'#f8fafb'],[527,959,'#33cc7d']]) { g.fillStyle = c; g.fillRect(u,v,19,19); }
    CELL.push([332, 925, 226, 87]);
  }, true, false); }
const uv = i => { const [x, y, w, h] = CELL[i], a = x / 1024, e = (x + w) / 1024, t = 1 - y / 1024, l = 1 - (y + h) / 1024; return [[a, l], [e, l], [e, t], [a, t]]; };
const print = (b, i, xl, xr, y0, y1, z, tilt = 0) => b.quad(i > 10 && i < 14 ? 'bella~' : 'bella', [xl, y0, z], [xr, y0 + tilt, z], [xr, y1 + tilt, z], [xl, y1, z], 0xffffff, uv(i));
export const roofSign = (b, c, y, z, scale = 1) => {
  const left = c + 9 * scale, right = c - 9 * scale;
  for (const [id, a, e, bottom, top] of [[17, left, c + .8, 0, 1.05], [16, left, c + .95, 1.14, 2.12],
    [15, c - .8, right, 0, 1.05], [14, c - 1.05, right, 1.14, 2.12]]) {
    print(b, id, a, e, y + bottom, y + top, z);
  }
  // Weathered brass disc between the two names, with no borrowed artwork.
  b.geo('metal', new THREE.CylinderGeometry(.56, .56, .09, 24).rotateX(PI / 2), 0xbc965c, place(c, y + 1.4, z));
  b.geo('metal', new THREE.TorusGeometry(.46, .025, 4, 28), 0xeec889, place(c, y + 1.4, z - .055));
};
export const doorDecal = (b, x) => print(b, 19, x + .155, x - .155, 1.35, 1.66, -.009);
export function materials(W) { const map = sheet(); map.anisotropy = 8; W.m.bella = W.M({ map, alphaTest: .45, roughness: .4, vertexColors: false, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: .2 }, { noCast: 1 }); W.m.acp = W.M({ roughness: .35, metalness: .06, envMapIntensity: .8 }); W.m.board = W.M({ roughness: .62, envMapIntensity: .45 }); W.m.letter = W.M({ roughness: .4, emissive: 0xffffff, emissiveIntensity: .2 }); const n = W.m.letter, was = n.onBeforeCompile; n.onBeforeCompile = q => { was.call(n, q); q.fragmentShader = q.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance*=vColor.rgb;'); }; n.customProgramCacheKey = () => 'letter'; }
/** a capsule of the same outline as the printed pill */
const capsule = (w, h) => { const r = h / 2; return [`M${r} 0L${w - r} 0Q${w - r * .42} 0 ${w - r * .16} ${r * .36}Q${w} ${r * .62} ${w} ${r}Q${w} ${r * 1.38} ${w - r * .16} ${r * 1.64}Q${w - r * .42} ${h} ${w - r} ${h}L${r} ${h}Q${r * .42} ${h} ${r * .16} ${r * 1.64}Q0 ${r * 1.38} 0 ${r}Q0 ${r * .62} ${r * .16} ${r * .36}Q${r * .42} 0 ${r} 0Z`]; };
/** all that is fixed to the red: x(u) gives the place along the wall of a unit counted from the reader's left */
function boards(b, x, k) { const z = -OUT, W = 'letter', E = 'plain', dk = 0x2d1b1c, w = (a, e) => x(a) - x(e);
  word(b, 'WATER STUDIO', x(202), Y(86), z, .70, .13, 0xffffff, W, E, dk, { sx: w(202, 311) / (743 * .0070) }); solid(b, MARK.tap, x(249), Y(56.5), z, .0072, .13, 0x4b8df0, W, E, 0x162c55, { sx: w(249, 267) / .72 }); solid(b, MARK.drop, x(248.6), Y(62.5), z, .0062, .12, 0x7fb4ff, W, E, 0x162c55, { sx: k });
  word(b, 'Bella', x(332), Y(62), z, .85, .16, 0xffffff, W, E, 0x2c3a2e, { sx: w(332, 400) / (300 * .0085), skew: .2 }); const f = .0112, fx = { sx: w(396, 425) / (75 * .0112), skew: .27 }; solid(b, MARK.tl, x(394), Y(56), z, f, .16, 0xe14632, W, E, 0x812028, fx); solid(b, MARK.tr, x(394), Y(56), z, f, .16, 0xf2f2f0, W, E, 0x2a2a2c, fx); solid(b, MARK.br, x(394), Y(56), z, f, .16, 0x179344, W, E, 0x126237, fx);
  for (let i = 0; i < 5; i++) for (const [q, p] of [[0, 100.5], [1, 115.7]]) { const [a, e] = PW[i], L = w(a, e), h = 11.4 * .0351, y = Y(p + 11.4); solid(b, capsule(L * 100, h * 100), x(a), y, z, .01, .11, 0x122834, E, E, 0x3a1418); print(b, i * 2 + q, x(a), x(e), y, y + h, z - .13); }
  print(b, 10, x(351), x(398), Y(75.5), Y(65.5), z - .05); print(b, 10, x(351.6), x(398.6), Y(75.9), Y(65.9), z - .02); print(b, 11, x(202), x(238), Y(22.5), Y(20.2), z - .006); print(b, 12, x(395), x(426), Y(23.6), Y(20.6), z - .006); print(b, 18, x(204), x(236), Y(158), Y(155.6), z - .006); print(b, 13, x(405), x(428), Y(158), Y(155.6), z - .006); }
/** joints between the big metal panels */
function joints(b, x0, x1, y0, y1, holes, z, col, px, py) { const n = Math.max(1, Math.round((x1 - x0) / px)), m = Math.max(1, Math.round((y1 - y0) / py)), J = .009; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; let y = y0; for (const h of holes.filter(h => h.x0 < x && h.x1 > x).sort((a, c) => a.y0 - c.y0)) { if (h.y0 > y) b.box('plain', x - J, x + J, y, h.y0, z - .004, z, col, 'stbew'); y = Math.max(y, h.y1); } if (y < y1) b.box('plain', x - J, x + J, y, y1, z - .004, z, col, 'stbew'); } for (let i = 1; i < m; i++) { const y = y0 + (y1 - y0) * i / m; let x = x0; for (const h of holes.filter(h => h.y0 < y && h.y1 > y).sort((a, c) => a.x0 - c.x0)) { if (h.x0 > x) b.box('plain', x, h.x0, y - J, y + J, z - .004, z, col, 'stbew'); x = Math.max(x, h.x1); } if (x < x1) b.box('plain', x, x1, y - J, y + J, z - .004, z, col, 'stbew'); } }
/** the grey sheets as they are hung on the wall: columns and rows of unequal width read from two photographs, each sheet a little lighter or darker, with a dark open seam between */
const COLS = { main: [0, 28, 60, 90, 116, 143, 168, 194], side: [216, 244, 272, 297, 325, 349, 374, 400, 424, 440] }, ROWS = [10, 39.5, 90, 139, 167, 215.6, 266, 296];
function sheets(b, xs, ys, holes, r, z = -.014) { const J = .0085; xs = [...xs].sort((a, c) => a - c); ys = [...ys].sort((a, c) => a - c); for (let i = 1; i < xs.length; i++) for (let k = 1; k < ys.length; k++) { const [a, e, l, h] = [xs[i - 1] + J, xs[i] - J, ys[k - 1] + J, ys[k] - J], H = holes.filter(q => q.x0 < e && q.x1 > a && q.y0 < h && q.y1 > l), v = .955 + r() * .09, lean = (r() - .5) * .05, cut = (p, q, m) => [...new Set([p, q, ...m.filter(w => w > p && w < q)])].sort((c, d) => c - d), X = cut(a, e, H.flatMap(q => [q.x0, q.x1])), V = cut(l, h, H.flatMap(q => [q.y0, q.y1]));
    const col = (x, y) => { const s = v * (.965 + .06 * (y - l) / (h - l) + lean * ((x - a) / (e - a) - .5)), g = n => Math.min(255, (GREY >> n & 255) * s) | 0; return g(16) << 16 | g(8) << 8 | g(0); };
    for (let m = 1; m < X.length; m++) for (let n = 1; n < V.length; n++) { const [p, q, s, u] = [X[m - 1], X[m], V[n - 1], V[n]]; if (H.some(o => o.x0 < (p + q) / 2 && o.x1 > (p + q) / 2 && o.y0 < (s + u) / 2 && o.y1 > (s + u) / 2)) continue; b.quad('board', [q, s, z], [p, s, z], [p, u, z], [q, u, z], [col(q, s), col(p, s), col(p, u), col(q, u)]); } } }
/** a small window deep in the cladding: white frame, and what stands behind it: 0 slider, 1 pale curtain, 2 dark over a white board, 3 a cooler in the opening, 4 black vent */
function deep(b, h, k, n) { const z = h.d - .02, w = h.x1 - h.x0, F = 0xe9eaea, B = (a, e, p, q, c = F, o = .05, m = 'plain') => b.box(m, a, e, p, q, z - o, z, c, 's'); if (k === 4) { b.face('dark', h.x0, h.x1, h.y0, h.y1, z, 0x0c0d0f); return; } b.pane(h.x0, h.x1, h.y0, h.y1, z, 0, n); const t = .05, mid = h.y0 + (h.y1 - h.y0) * .46; B(h.x0, h.x0 + t, h.y0, h.y1); B(h.x1 - t, h.x1, h.y0, h.y1); B(h.x0, h.x1, h.y0, h.y0 + t); B(h.x0, h.x1, h.y1 - t, h.y1);
  if (k === 0) { const m = (h.x0 + h.x1) / 2; B(m - .035, m + .035, h.y0, h.y1, F, .07); B(m + .035, h.x1 - t, h.y0 + t, h.y1 - t, 0xb9b8ae, .012); } if (k === 1) { B(h.x0 + t, h.x1 - t, h.y0 + t, h.y1 - .42, 0xd8d5cc, .014); B(h.x0 + w * .55, h.x0 + w * .62, h.y0, h.y1 - .42, F, .06); } if (k === 2) { B(h.x0, h.x1, mid - .04, mid + .05); B(h.x0 + t, h.x0 + w * .34, h.y0, mid, 0xdfe0de, .04); B(h.x0 + w * .55, h.x1 - t, h.y0, mid, 0xdfe0de, .04); } if (k === 3) { B(h.x0 + .06, h.x1 - .1, h.y0, h.y0 + .3, 0xdedfda, .24); for (let i = 0; i < 7; i++) b.box('plain', h.x0 + .1, h.x1 - .14, h.y0 + .05 + i * .034, h.y0 + .062 + i * .034, z - .246, z - .24, 0x8c8e8c, 's'); } if (k === 5) B(h.x0 + t, h.x1 - t, h.y0 + t, mid, 0xc4c5c0, .02); }
const KIND = { main: [0, 1], side: [0, 3, 5, 1, 2, 2, 4] };
/** a small round tower of the old white roof room, with its ring of rounded teeth */
function turret(b, x, z, y0, y1, R) { const c = 0xf7f5f0; b.at(null); b.cyl('render', x, y0, z, R, R, y1 - .3 - y0, 28, c); b.cyl('render', x, y1 - .74, z, R + .05, R + .05, .09, 28, 0xf1eee7); const n = Math.round(PI * 2 * R / .30), s = new THREE.Shape(); s.moveTo(-.115, 0); s.lineTo(.115, 0); s.lineTo(.115, .2); s.absarc(0, .2, .115, 0, PI, false); s.lineTo(-.115, 0); for (let i = 0; i < n; i++) { const a = i / n * PI * 2; b.geo('render', new THREE.ExtrudeGeometry(s, { depth: .09, bevelEnabled: false, curveSegments: 5 }), c, place(x + Math.sin(a) * (R - .09), y1 - .32, z + Math.cos(a) * (R - .09), a)); } }
/** on the roof behind the stair head: the white room the building had before its cladding, seen from the corner and from the mosque */
export const ROOM = [-8.85, -5.5, -2.4, 2.24, 14.62], TURRETS = [[-7.2, .85, 15.92, 1.02], [-6.8, -2.15, 15.26, .98]];
function rooftop(b, r) { const [a, e, p, q, h] = ROOM, F = T - .9; b.at(null); b.box('render', a, e, F, h, p, q, 0xf5f3ee); b.box('render', a - .05, e + .05, h - .16, h, p - .05, q + .02, 0xf0ede6, 'nsewt'); for (const [x, z, y, R] of TURRETS) turret(b, x, z, z > 0 ? h - .1 : F, y, R);
  for (let i = 0; i < 3; i++) b.cyl('plain', a - .07, F, -1.22 - i * .13, .036, .036, 2.55 - i * .1, 8, 0xe4e2db); b.box('plain', a - .12, a, F + .85, F + .9, -1.6, -1.12, 0xd9d7d0); b.box('plain', a - .1, a - .03, F + .42, F + .49, p, -1.12, 0xe4e2db);
  const m = TOWER[5]; for (const [z, k] of [[-.72, .3], [.42, .95], [.8, .34]]) { b.cyl('metal', -9.6, m, z, .022, .022, k, 6, 0x4a4c4e); b.box('metal', -9.72, -9.52, m + k - .05, m + k + .03, z - .02, z + .17, 0x3b3d3f); }
  for (const [x, z, w, y, d, c] of [[-8.2, 2.75, .3, .42, .4, 0xe3e3df], [-8.0, 3.45, .75, .62, .5, 0x8c9291], [-7.8, 4.75, 1.7, .36, .8, 0xc9cac6]]) { b.box('plain', x - d / 2, x + d / 2, T - .5, T + y, z - w / 2, z + w / 2, c); b.box('metal', x - d / 2 + .04, x + d / 2 - .04, F, T - .5, z - w / 2 + .04, z + w / 2 - .04, 0x5a5c5d, 'nsew'); } b.cyl('metal', -8.4, F, 5.7, .02, .03, 2.0, 6, 0x56585a); }
const spots = (b, x0, x1, y, z, n) => { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n; b.cyl('metal', x, y - .03, z, .075, .085, .03, 14, 0xd9d7d0); b.cyl('neon', x, y - .036, z, .055, .055, .008, 12, 0xffe2b0); } };
const FM = { up: [[11, 93, 166, 240], [143, 194, 166, 240], [223, 284, 166, 241], [334, 417, 166, 241]], sq: [[57, 81, 65, 95], [164, 188, 65, 95]] }, FS = { up: [[27, 87, 166, 241], [119, 194, 166, 241]], sq: [[261, 293, 77, 108], [306, 331, 77, 108], [264, 274, 181, 204], [216.4, 229, 15, 54], [216.4, 229, 102, 138], [216.4, 229, 205, 245], [323, 329, 170.5, 179]], end: [361, 414, 169, 244] };
/** the first-floor windows with goods standing in them: frame, opening, what is shown */
export const SHOWN = [];
const Xm = u => (440 - u) / 440 * LM, Xs = u => (440 - u) / 440 * LS, hole = (X, [a, e, t, l], d, rev) => ({ x0: X(e), x1: X(a), y0: Y(l), y1: Y(t), d, rev, see: 1 }), real = h => ({ ...h, y0: up(h.y0), y1: up(h.y1) });
SHOWN.push(...FM.up.map((q, i) => [MAIN, real(hole(Xm, q, i < 2 ? .34 : .55)), i < 2 ? 0 : OUT, i]), ...FS.up.map((q, i) => [SIDE, real(hole(Xs, q, .55)), OUT, 4 + i]), [SIDE, real(hole(Xs, FS.end, .3)), 0, 6]);
/** the stair head: a thin upright box flush with the side wall, x0 x1 z0 z1, foot and top */
export const TOWER = [-10, -8.85, -1.05, 2.24, T - .33, 15.5];
/** the walls, boards and everything fixed to the building */
export function* outside(b) {
  const r = rng(77), SK = M => M.clone().multiply(place(0, 0, -OUT));
  for (const [M, X, L, main] of [[MAIN, Xm, LM, 1], [SIDE, Xs, LS, 0]]) { b.edge = null; const [ra, re] = main ? [-OUT, X(194)] : [X(216), L + OUT], [ga, ge] = main ? [re, L] : [0, ra];
    const gh = (main ? [...FM.up.slice(0, 2), ...FM.sq] : [...FS.sq, FS.end]).map((q, i) => hole(X, q, main && i < 2 ? .34 : main || i < 7 ? .36 : .3, 0x55585c)), rh = (main ? FM.up.slice(2) : FS.up).map(q => hole(X, q, .55, 0xb5452c));
    b.at(lift(M)); b.at(lift(M).multiply(place(0, 0, .05))); pierced(b, ga, ge, BAND, H, gh.map(h => ({ ...h, d: h.d - .05 })), 'board', SEAM, GREY); b.at(lift(M)); sheets(b, (main ? COLS.main : COLS.side).map(u => Math.min(ge, Math.max(ga, X(u)))), ROWS.map(Y).map(y => Math.max(BAND, y)), gh, r); gh.slice(main ? 2 : 0, main ? 4 : 7).forEach((h, i) => deep(b, h, KIND[main ? 'main' : 'side'][i], h.x0 * 7 & 63));
    if (main) { b.box('acp', X(140), X(105), Y(241), Y(166), -.05, 0, WHITE, 'stbew'); }
    b.at(lift(SK(M))); pierced(b, ra, re, BAND, H - .36, rh, 'acp', RED); joints(b, ra, re, BAND, H - .36, rh, 0, 0x4a1216, 2.45, 1.32); b.quad('acp', [ra, BAND, 0], [re, BAND, 0], [re, BAND, .4], [ra, BAND, .4], 0x4a1519); b.quad('acp', [ra, H - .36, .3], [re, H - .36, .3], [re, H - .36, 0], [ra, H - .36, 0], RED); if (main) b.quad('acp', [re, BAND, 0], [re, H - .36, 0], [re, H - .36, OUT], [re, BAND, OUT], RED); else b.quad('acp', [ra, BAND, OUT], [ra, H - .36, OUT], [ra, H - .36, 0], [ra, BAND, 0], RED);
    if (main) for (const h of rh) spots(b, h.x0 + .1, h.x1 - .1, h.y1, .28, h.x1 - h.x0 > 3 ? 4 : 3); else for (const h of rh) spots(b, h.x0 + .1, h.x1 - .1, h.y1, .28, 3); b.at(lift(M)); for (const h of gh.filter(h => h.x1 - h.x0 > 2)) spots(b, h.x0 + .2, h.x1 - .2, h.y1, .17, 3);
    // the red face behind its own edge, then the coping that runs round the whole roof
    for (const [a, e] of main ? [[-.16, L]] : [[0, 10.5 - TOWER[3]], [10.5 - TOWER[2], L + .16]]) b.box('acp', a, e, H - .36, H + .06, -.17, .3, GREY, 'b'); for (let x = 1.4; x < L; x += 2.45) if (main || x < 10.5 - TOWER[3] || x > 10.5 - TOWER[2]) b.box('plain', x - .006, x + .006, H - .36, H + .06, -.175, -.17, 0x3a3c3e, 'stbew');
    boards(b, main ? X : u => X((u - 194) * 216 / 246), main ? 1 : .88); yield;
    // ground floor
    b.at(M);
    const open = main ? [[10, 91], [141, 194], [222, 283], [331, 428]] : [[12, 94], [111, 190], [216.6, 230], [255, 331], [353, 415]], holes = open.map(([a, e]) => ({ x0: X(e), x1: X(a), y0: 0, y1: 3.0, d: .2, rev: 0xd9d7d1, see: 1 })), wall = main ? [[0, 91, GREY], [91, 141, WHITE], [194, 222, RED], [283, 291, RED], [291, 321, WHITE], [321, 331, 0x49494a], [428, 446, WHITE]] : [[-6, 12, WHITE], [94, 111, 0x39383a], [190, 204, RED], [204, 216.6, RED], [230, 440, GREY]];
    for (const [a, e, c] of wall) { const x0 = Math.max(0, X(e)), x1 = Math.min(L, X(a)); pierced(b, x0, x1, 0, BAND + .02, holes.filter(h => h.x0 >= x0 - .01 && h.x1 <= x1 + .01).map(h => ({ ...h, d: 0 })), c === RED ? 'acp' : 'board', c); } for (const h of holes) { pierced(b, h.x0, h.x1, 0, BAND, [h], 'acp', 0xd9d7d1); if (main) spots(b, h.x0 + .3, h.x1 - .3, 3.0, .1, 2); } b.box('stone', 0, L, 0, .10, -.02, 0, 0x8b8780, 'sb');
    if (main) {
      // The warm vertical strips are in the reveal, clear of the moving glass.
      for (const [a,e] of [[211,222],[283,290]]) {
        b.box('dark', X(e), X(a), .07, 3, -.04, 0, 0x211d1b, 's');
        for (let u = a + .4; u < e; u += .92) {
          b.box('metal', X(u + .54), X(u), .07, 3, -.068, -.04, 0x503d32, 's');
        }
      }
      for (let i = 0; i < 4; i++) {
        const x = X(212 + i * 2.8);
        b.box('neon', x - .017, x + .017, .18, 2.91, -.073, -.068, 0xffdd94, 's');
      }
      b.box('stone', X(284), X(221), .008, .066, -.25, .22, 0x9e968b, 'b');
      b.box('metal', X(283), X(222), .065, .074, -.04, .14, 0xb4b3af, 'b');
    } else {
      b.box('acp', X(198), L + .13, BAND - .43, BAND + .04, -.15, 0, WHITE, 's');
      b.box('acp', X(206), L + .13, BAND - .14, BAND + .04, -.42, -.15, WHITE, 's');
      // The downlights throw warm scallops on the white return below the lip.
      // Use the existing day/night material instead of seven extra point lights.
      const pitch = (L - X(198)) / 7;
      for (let i = 0; i < 7; i++) {
        const x = X(198) + (i + .5) * pitch;
        b.cyl('metal', x, BAND - .17, -.3, .07, .08, .03, 12, 0x3a3a3a);
        b.cyl('glow', x, BAND - .176, -.3, .055, .055, .006, 12, 0xffd796);
        const u = [-.5, -.2, -.09, 0, .09, .2, .5];
        const top = [0x686864, 0x686864, 0x9c8e76, 0xffefc0, 0x9c8e76, 0x686864, 0x686864];
        const low = [0x686864, 0x81796a, 0xab996c, 0xbca775, 0xab996c, 0x81796a, 0x686864];
        for (let j = 1; j < u.length; j++) {
          b.face('letter', x + u[j - 1] * pitch, x + u[j] * pitch, BAND - .43, BAND - .14, -.154,
            [low[j], low[j - 1], top[j - 1], top[j]]);
        }
      }
      const e = holes[4]; b.face('plain', e.x0, e.x1, 2.32, 3.0, .19, 0xd7ddd2); b.box('metal', e.x0, e.x1, 2.26, 2.36, .1, .19, 0x8f9490, 'sb'); for (let i = 0; i < 20; i++) { const y = .03 + i * .112; b.quad('plain', [e.x1, y, .15], [e.x0, y, .15], [e.x0, y + .1, .185], [e.x1, y + .1, .185], i % 3 ? 0x9ba19b : 0x8f968f); b.box('dark', e.x0, e.x1, y + .1, y + .112, .186, .19, 0x3c403d, 's'); } for (const x of [e.x0, e.x1 - .06]) b.box('metal', x, x + .06, 0, 2.3, .1, .19, 0x7d827e, 'sew'); spots(b, e.x0 + .2, e.x1 - .2, 3.0, .08, 3); { const a = X(331), q = X(311), z = .3; b.face('plain', a, q, 0, 3.0, z, 0xa9804a); b.box('plain', a, q, 0, .1, z - .015, z, 0x3a2f22, 's'); for (let x = a + .3; x < q; x += .3) b.box('plain', x - .004, x + .004, .1, 3, z - .003, z, 0x7d5d34, 's'); b.box('plain', a, q, 2.86, 3, z - .05, z, 0x5e4526, 'sb'); for (const [x, y, w, h] of [[.18, 1.62, .15, .27], [.5, 1.58, .16, .3], [.2, 1.16, .26, .2], [.56, 1.14, .2, .24]]) { b.box('plain', a + x, a + x + w, y, y + h, z - .12, z, 0xecebe5); b.box('dark', a + x + w * .3, a + x + w * .7, y + .02, y + .05, z - .125, z - .12, 0x222426, 's'); } } const v = holes[2]; b.pane(v.x0, v.x1, 0, 3.0, .19, 0, 5); }
    // warm light washing the deep red sides of the upper windows
    b.at(lift(SK(M))); for (const h of rh) { const d = h.d - .06, e = .004, c = 0x8c2c17, q = 0x4c150d, t = .02; b.quad('letter', [h.x0 + e, h.y0, d], [h.x0 + e, h.y0, t], [h.x0 + e, h.y1, t], [h.x0 + e, h.y1, d], [q, q, c, c]); b.quad('letter', [h.x1 - e, h.y0, t], [h.x1 - e, h.y0, d], [h.x1 - e, h.y1, d], [h.x1 - e, h.y1, t], [q, q, c, c]); } b.at(M);
  }
  // blue number plates by the shop doors, the lit sign inside the big window, and the strip of green matting along the side glass
  for (const [M, X, us] of [[MAIN, Xm, [100]], [SIDE, Xs, [247, 340, 428]]]) { b.at(M); for (const u of us) { const x = X(u); b.box('plain', x - .13, x + .13, 1.72, 1.98, -.03, 0, 0x1f5fa8, 's'); b.box('plain', x - .10, x + .10, 1.86, 1.93, -.033, -.03, 0xf2f4f6, 's'); b.box('plain', x - .07, x + .07, 1.76, 1.82, -.033, -.03, 0xf2f4f6, 's'); } }
  b.at(MAIN);
  b.box('dark', Xm(366), Xm(344), 2.30, 2.72, .34, .38, 0x0a0c10, 's');
  print(b, 20, Xm(344.5), Xm(365.5), 2.31, 2.71, .332);
  for (const u of [345.5, 364.5]) b.cyl('metal', Xm(u), 2.72, .36, .006, .006, .34, 5, 0x343539);
  b.at(null);
  const grass = rng(427);
  turf(b, -9.96, 1.12, -11.12, -10.41, grass, .026, 0x357649, false);
  turf(b, -3.6, .66, -11.91, -11.11, grass, .027, 0x357649, false);
  turf(b, -11.04, -10.01, -10.4, -1.3, grass, .026, 0x357649, false);
  for (let z = -10.4; z < -1.31; z += .7) b.box('stone', -11.16, -11.04, 0, .09, z + .006, z + .694, 0xa9a499, 'b');
  // Low floodlight brackets above the board and at the ends of the grey fascia.
  for (const [M, units] of [[MAIN,[98,347]], [SIDE,[146,323]]]) {
    b.at(M);
    for (const x of units.map(M === MAIN ? Xm : Xs)) {
      b.box('metal', x - .11, x + .11, T + .056, T + .098, -.12, .2, 0x373c40, 'b');
      b.box('metal', x - .021, x + .021, T + .08, T + .39, -.06, -.015, 0x303437);
      sub(b, place(x, T + .4, -.12).multiply(new THREE.Matrix4().makeRotationX(-.75)), () => {
        b.box('dark', -.19, .19, -.13, .13, -.04, .04, 0x303136);
        b.face('plain', -.16, .16, -.10, .10, -.042, 0xbdbdb5);
      });
    }
  }
  // the eye over the corner, and wires where they leave the wall
  b.at(null); b.box('plain', -10.36, -10.26, 2.72, 2.82, -10.72, -10.5, 0xe9e9e6); b.cyl('dark', -10.31, 2.72, -10.76, .035, .035, .05, 10, 0x111111);
  // The window banks and vertical piers at the service alley mouth are
  // visible from the cross street. Inner plant positions are estimated.
  const B = frame([10, -10.4], [10, 10.4], [1, 0]), C = frame([-10, 10.45], [10, 10.45], [0, 1]);
  for (const [M,L] of [[B,20.8],[C,20]]) {
    b.at(M);
    const hs = [];
    for(const y of [1.6,5.6,9.4]) for(let x=3;x<L-2;x+=4.6){
      if(M===C && x>10) continue;
      if(r()<.6)hs.push({x0:x,x1:x+.9,y0:y,y1:y+1,d:.16,f:0x3a3c3e,n:r()*64|0});
    }
    if(M===C)for(const x of [10.49,13.69,16.89]){
      hs.push({x0:x,x1:x+2.56,y0:4.42,y1:7.06,d:.18,f:0xdcded8,n:3,nx:3});
      hs.push({x0:x,x1:x+2.56,y0:9.06,y1:10.56,d:.18,f:0xf0eee7,n:2,nx:4,ny:2});
      b.box('render',x-.46,x-.17,0,T+.06,-.16,.02,0xb6b6b0,'s');
      b.box('render',x-.16,x+2.68,8.25,8.71,-.06,.01,0xbcbdb8,'s');
    }
    pierced(b,0,L,0,T+.06,hs,'wall',0xd8d5cd);
    for(const h of hs)win(b,h,r);
    for(let i=0;i<(M===B?5:3);i++)ac(b,1.6+i*3.9,4+(i%2)*3.9,r);
    for(const x of [.4,L-.4])pipe(b,x,0,T,0xd0cdc5);
  }
  b.at(null); b.flat('stone', -9.9, 9.95, -10.3, 10.4, T - .9, 0xb9b4a8); for (const [x0, x1, z0, z1] of [[-9.7, -9.68, -10.1, 10.2], [-9.7, 9.8, -10.12, -10.1]]) b.box('wall', x0, x1, T - .9, T, z0, z1, 0xc9c6be, 'tb'); b.box('wall', -10, 10, T - .9, T + .06, 10.25, 10.44, 0xd8d5cd, 'bs'); b.box('wall', 9.8, 9.99, T - .9, T + .06, -10.2, 10.4, 0xd8d5cd, 'be');
  for (let i = 0; i < 6; i++) b.at(place(2 + (i % 3) * 2.4, T - .9, 1 + (i / 3 | 0) * 2.6)), b.box('metal', -.5, .5, 0, .15, -.4, .4, 0x6b6d6e), b.box('plain', -.55, .55, .15, 1.05, -.42, .42, 0xdcdbd5), b.cyl('dark', 0, 1.05, 0, .36, .36, .02, 18, 0x2a2b2c); for (const [x, z] of [[7.6, 7.4], [7.6, 4.8]]) b.at(place(x, T - .9, z)), b.cyl('plain', 0, .5, 0, .75, .75, 1.5, 18, 0xeceae4), b.cyl('plain', 0, 2.0, 0, .75, .2, .22, 18, 0xeceae4), b.box('metal', -.6, .6, 0, .5, -.6, .6, 0x77797a);
  // the stair tower standing up through the roof on the side street
  b.at(null); const V = TOWER, W3 = V[3] - V[2], mid = V[4] + (V[5] - V[4]) * .46, q = rng(5); b.at(place(V[0] - OUT, 0, V[3], PI / 2)); b.face('board', 0, W3, V[4], V[5], .05, SEAM); sheets(b, [0, W3 * .16, W3 * .575, W3 * .95, W3], [V[4], mid, V[5]], [], q); b.at(place(V[0] - OUT, 0, V[2])); b.face('board', 0, V[1] - V[0] + OUT, V[4], V[5], .05, SEAM); sheets(b, [0, V[1] - V[0] + OUT], [V[4], mid, V[5]], [], q); b.at(null); b.box('board', V[0] - OUT + .1, V[1], V[4] - .6, V[5], V[2] + .01, V[3], GREY, 'nwbt'); b.quad('board', [V[0] - OUT, V[4], V[3]], [V[0], V[4], V[3]], [V[0], V[5], V[3]], [V[0] - OUT, V[5], V[3]], GREY); rooftop(b, q); b.at(null);
  // the forecourt's edge: long pale stones laid flush, worn and out of line, turning the corner
  const e = [[10.6, -20.2], [-13.4, -20.1], [-15.2, -19.5], [-16.6, -18.5], [-17.7, -16.9], [-18.4, -14.8], [-18.7, -12], [-18.9, 10.6]]; for (let i = 1; i < e.length; i++) { const [p, q] = [e[i - 1], e[i]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(l / .98)); for (let k = 0; k < n; k++) { const t = (k + .5) / n; if (r() < .03) continue; b.at(place(p[0] + (q[0] - p[0]) * t + r.r(-.012, .012), r.r(-.012, .006), p[1] + (q[1] - p[1]) * t + r.r(-.012, .012), Math.atan2(-(q[1] - p[1]), q[0] - p[0]) + r.r(-.012, .012))); const c = r.pick([0xb9b3a6, 0xc6c0b2, 0xa9a397, 0xd0cabb]); b.box('stone', -l / n / 2 + .008, l / n / 2 - .008, 0, .032, -.16, .16, c, 'b'); } } b.at(null); yield;
}
const sub = (b, m, f) => { const M = b.M; b.at(M.clone().multiply(m)); f(); b.at(M); };
/** from far off: the same blocks, reds and windows without the fittings */
export function outline(b) { for (const [M, X, L, main] of [[MAIN, Xm, LM, 1], [SIDE, Xs, LS, 0]]) { b.at(M); b.face('wall', 0, L, 0, T, 0, 0x55585a); b.at(lift(M)); b.face('wall', main ? 0 : X(216), main ? X(194) : L, 3, H - .36, -.1, 0x5e1c21); for (const q of [...(main ? FM.up : FS.up), ...(main ? FM.sq : [...FS.sq, FS.end])]) { const h = hole(X, q, 0); b.pane(h.x0, h.x1, h.y0, h.y1, -.12, 2, 9, 5); } for (const [a, e] of main ? [[10, 91], [141, 194], [222, 283], [331, 428]] : [[12, 94], [111, 190], [255, 331], [353, 415]]) b.pane(X(e), X(a), .45, 3, -.05, 2, 21, 5); const k = main ? X : u => X((u - 194) * 216 / 246); b.face('wall', k(400), k(332), Y(62), Y(38), -.12, 0xffffff); b.face('wall', k(425), k(398), Y(55), Y(25), -.12, 0xffffff); b.face('wall', k(311), k(202), Y(85), Y(68), -.12, 0xf4f4f0); } b.at(place(10, 0, 10.4, PI)); b.face('wall', 0, 20, 0, T, 0, 0xd8d5cd); b.at(place(10, 0, -10.4, -PI / 2)); b.face('wall', 0, 20.8, 0, T, 0, 0xd8d5cd); b.at(null); b.flat('wall', -10, 10, -10.4, 10.4, T - .5, 0xb9b4a8); b.box('wall', TOWER[0], TOWER[1], T - .5, TOWER[5], TOWER[2], TOWER[3], 0x5a5d5f, 'b'); b.box('wall', ROOM[0], ROOM[1], T - .5, ROOM[4], ROOM[2], ROOM[3], 0xf0eee8, 'b'); for (const [x, z, y, q] of TURRETS) b.cyl('wall', x, T - .5, z, q, q, y - T + .4, 10, 0xf0eee8); }

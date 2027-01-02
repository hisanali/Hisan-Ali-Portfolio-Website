import { northTrucks } from './safa-plan.js';
// Road 10 from the service lane to the big junction and what is seen across it, outsides only. Everything is measured in one drone photograph of the area on Gulf College's own page (windows, floors, boards, tanks, lorries), and Shrooq Al Shadi's gate is from a photograph of December 2025.
// Boards are too small in it to read: the four names here come from the map pins and stand on the board nearest to the pin; every other board is left plain in its own colours.
import * as THREE from 'three';
import { place } from '../build.js';
import { rng } from '../build-rng.js';
import { ac, pipe } from '../fittings.js';
import { fill } from './lettering.js';
import { design, shade, tyres, frame } from './houses.js';
import { rod, sub } from './row.js';
import { kit, wall, cut, unseen } from './row2.js';
import { drift, carton } from './row3.js';
import { plain } from './row8.js';
import { FRONT_GLOW as GLOW1, ownWall as own1, isRow as isRow1, row as row1 } from './row10.js';
import { dull } from './near.js';
import { LORRIES, HUT, BED, BOLLARDS, POLES, YARD5 } from './inland.js';
const PI = Math.PI, WHITE = 0xe9ecee, CREAM = 0xe6d8c2, TEAL = 0x2f8891;

const S = { shr: [0, 0, 2048, 300], lulu: [0, 306, 2048, 160], gulf: [0, 472, 700, 460], gym: [710, 472, 420, 130], twin: [1140, 472, 900, 130], fal: [710, 610, 1330, 130] };
const GROUND = { shr: '#eeeeec', lulu: '#eef0f0', gulf: '#d8c3a6', gym: '#e9ecee', twin: '#2f7f88', fal: '#3b8f97' };
const LETTERS = {
  shr(g, w, h) { const R = '#c2264a', B = '#2b4596'; fill(g, 'شروق الشادي للتجارة', 'sG', w * .86, h * .08, w * .24, h * .15, B); fill(g, 'مصنع أصناف الجبس', 'sG', w * .86, h * .22, w * .24, h * .14, B); fill(g, 'لبيع الديكور والأسقف الصناعية والمواد العازلة', 'sG', w * .5, h * .47, w * .95, h * .38, R); fill(g, 'SALE OF DECORATION, INDUSTRIAL CEILINGS & INSULATING MATERIALS', 'sA', w * .5, h * .8, w * .97, h * .25, B); },
  lulu(g, w, h) { const B = '#23479c'; fill(g, 'لولو لبيع الإطارات وميزان العجلات', 'sG', w * .5, h * .27, w * .8, h * .44, B); fill(g, 'LULU TYRES', 'sA', w * .5, h * .74, w * .42, h * .38, B); },
  gulf(g, w, h) { fill(g, 'كلية الخليج', 'sG', w * .5, h * .56, w * .74, h * .26, '#7a1f33'); fill(g, 'GULF COLLEGE', 'sA', w * .5, h * .82, w * .74, h * .13, '#7a1f33'); },
  gym(g, w, h) { fill(g, 'GYM', 'sA', w * .5, h * .5, w * .9, h * .9, '#23282d'); },
  twin(g, w, h) { fill(g, 'TWIN TURBO GRILL', 'sA', w * .32, h * .5, w * .56, h * .42, '#f3f4f1'); fill(g, 'توين توربو جريل', 'sG', w * .8, h * .5, w * .34, h * .62, '#f3f4f1'); },
  fal(g, w, h) { fill(g, 'AL FALAH RESTAURANT', 'sA', w * .28, h * .5, w * .5, h * .46, '#f3f4f1'); fill(g, 'مطعم الفلاح', 'sG', w * .79, h * .5, w * .34, h * .72, '#f3f4f1'); }
};
const { materials, print, raised } = kit(S, GROUND, LETTERS, {}, 'grav', .5);
export const gravelMaterials = W => { materials(W); dull(W, 'grav'); };
const put = (b, n, a, e, p, q, z, far, off = .05) => far ? print(b, 'grav', n, a, e, p, q, z - .015) : raised(b, n, a, e, p, q, z - .004, off);
export const bd = far => far ? 'wall' : 'board', rd = far => far ? 'wall' : 'render';
export const board = (b, x0, x1, y0, y1, d, c, far, edge) => { b.box(bd(far), x0, x1, y0, y1, -d, 0, c, 's'); if (far || !edge) return; for (const [a, e, p, q] of [[x0, x1, y0, y0 + .05], [x0, x1, y1 - .05, y1], [x0, x0 + .05, y0, y1], [x1 - .05, x1, y0, y1]]) b.box('metal~', a, e, p, q, -d - .02, -d, edge, 's'); };
/** a line of shade where the floors meet */
export const groove = (b, len, y, col, far) => b.box(far ? 'wall' : 'dark', 0, len, y - .035, y + .035, -.006, 0, shade(col, .55), 'stb');
/** plastic water tanks on their stands */
export const tank = (b, x, y, z, r = .62, h = 1.35, c = 0xeef0ee, far) => { if (far) { b.cyl('wall', x, y, z, r, r, h + .5, 7, c); return; } b.box('metal', x - r, x + r, y, y + .32, z - r * .8, z + r * .8, 0x77787a, 'b'); b.cyl('plain', x, y + .32, z, r, r, h, 14, c); for (const k of [.3, .62, .92]) b.cyl('plain', x, y + .32 + h * k, z, r + .02, r + .02, .04, 14, shade(c, .93)); b.cyl('plain', x, y + .32 + h, z, r, .18, .2, 14, c); b.cyl('plain', x, y + .52 + h, z, .2, .2, .05, 10, shade(c, .85)); };
/** a head window under a round arch with a white surround */
export function arch(b, x, y0, w, h, c, far, lit) { const y1 = y0 + h - w / 2, u = w / 2; if (far) { b.face('wall', x - u - .14, x + u + .14, y0 - .1, y0 + h + .12, -.02, c); b.pane(x - u, x + u, y0, y0 + h - .1, -.04, lit ? 1 : 0, x * 3 | 0); return; }
  b.box('render', x - u - .16, x + u + .16, y0 - .14, y0, -.1, 0, c, 's'); for (const s of [-1, 1]) b.box('render', s < 0 ? x - u - .13 : x + u, s < 0 ? x - u : x + u + .13, y0, y1, -.06, 0, c, 's'); b.geo('render', new THREE.RingGeometry(u, u + .13, 10, 1, 0, PI).rotateY(PI), c, place(x, y1, -.06)); b.pane(x - u, x + u, y0, y1, -.02, lit ? 1 : 0, x * 3 | 0); b.geo('dark', new THREE.CircleGeometry(u, 10, 0, PI).rotateY(PI), 0x30383b, place(x, y1, -.02)); b.box('metal', x - .015, x + .015, y0, y0 + h, -.05, -.03, 0xd9dbd8, 's'); }
/** an open shopfront too dark to see into, or a drawn shutter; `n` picks one */
const hole = (b, x0, x1, Y, n, far, r) => unseen(b, x0, x1, Y, n ? 1 : 0, 0, far, r);
export const shops = (b, L, len, W, H, col, far, r, shut = []) => { wall(b, L, len, W, col, far); H.forEach(([a, e, Y], i) => { if (far) b.face(shut.includes(i) ? 'wall' : 'dark', a, e, 0, Y, -.03, shut.includes(i) ? 0xb9bab5 : 0x23292c); else if (shut.includes(i)) hole(b, a, e, Y, 1, far, r); else dim(b, a, e, Y, r); }); };
/** an opening in shade: glass doors in a frame, or an open mouth with crates just inside */
function dim(b, x0, x1, Y, r) { const n = Math.max(2, Math.round((x1 - x0) / 1.1)), c = r.pick([0x8b9294, 0x3a3f42, 0xc9ccca]); b.pane(x0, x1, .1, Y, -.012, 0, 41 + (r() * 40 | 0)); b.box('stone', x0, x1, 0, .1, -.05, 0, 0x8c877c, 's'); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; b.box('metal', Math.max(x0, x - .03), Math.min(x1, x + .03), .1, Y, -.05, -.012, c, 's'); } b.box('metal', x0, x1, 2.3, 2.37, -.05, -.012, c, 's'); b.box('metal', x0, x1, Y - .07, Y, -.05, 0, c, 's'); for (const s of [-.1, .1]) b.box('metal', (x0 + x1) / 2 + s - .012, (x0 + x1) / 2 + s + .012, .95, 1.35, -.09, -.06, 0xd8dad8, ''); }

/* ---- 900: the long white block, three floors: two rows of wide windows with softened upper corners ---- */
const ROWA = [[1.9, 4.9], [6.3, 9], [9.8, 11.7], [12.7, 15.8], [16.8, 20], [21, 24.2], [25.1, 28.6], [29.5, 32.9]], ROWA1 = [[1.5, 4.4], [5.8, 8.5], [9.8, 11.6], [12.7, 15.8], [16.5, 19.9], [20.8, 24], [25, 28.6], [29.4, 32.9]];
function blockA(b, L, q, far) {
  const n = q.len, r = rng(900), R = s => n - s, H = L.h, W = []; for (const [row, y] of [[ROWA, 9.95], [ROWA1, 6.15]]) row.forEach(([a, e], i) => W.push({ x0: R(e), x1: R(a), y0: y, y1: y + 1.28, d: .2, nx: e - a > 2.2 ? 4 : 2, f: 0x6b7276, lit: r() < .16 }));
  const O = [[.6, 4.5, 3.4], [5, 8.9, 3.4], [10.9, 13.4, 3.3], [13.8, 16.1, 3.3], [17, 20.2, 3.6], [20.9, 24.8, 3.6], [25.5, 28.9, 3.5], [29.8, 32.8, 3.3], [33.2, 36.2, 3.3]].map(([a, e, y]) => [R(e), R(a), y]);
  shops(b, L, n, [...W, ...O.map(([a, e, y]) => cut(a, e, 0, y))], O, WHITE, far, r, [4, 6]);
  groove(b, n, 11.6, WHITE, far); groove(b, n, 7.75, WHITE, far);
  if (!far) for (const h of W) for (const s of [0, 1]) { const x = s ? h.x1 : h.x0, t = s ? -.26 : .26; const P = [[x, h.y1 - .26, .02], [x, h.y1, .02], [x + t, h.y1, .02]]; b.quad('render', ...(s ? [P[0], P[2], P[1], P[1]] : [P[0], P[1], P[2], P[2]]), WHITE); }
  board(b, R(9.1), R(-.1) - .1, 4.35, 5.5, .22, 0x23568e, far, 0x7fa4c9); board(b, R(12.85), R(10.8), 3.95, 5.7, .2, 0xe08a22, far, 0xf2d9ae); board(b, R(16.3), R(12.9), 3.6, 5.65, .16, 0x4a342c, far, 0x2c211d);
  board(b, R(25), R(20.5), 4.05, 5.1, .18, 0x2f6fa8, far, 0xeef1f3); b.box(bd(far), R(24.8), R(20.7), 4.53, 4.61, -.19, -.18, 0xeef1f3, 's'); board(b, R(36.5), R(29.6), 3.5, 5.55, .24, 0x2b2422, far, 0x8f8a84); b.box(bd(far), R(36.2), R(29.9), 3.66, 4.2, -.25, -.24, 0xd9dcda, 's');
  // the dark red cloth let down from the first of the upper windows
  b.box(far ? 'wall' : 'fabric', R(9), R(6.5), 8.9, 10.5, -.08, -.02, 0x5e2a26, '');
  // roof: the stair's white box by the lane, dishes, potted green, five tanks towards the inland end
  const y = H - .5, z = 4.6; b.box(rd(far), R(10.6), R(1.2), y, H + 2.5, z, z + 5, WHITE, 'b'); b.box(far ? 'wall' : 'stone', R(10.8), R(1), H + 2.5, H + 2.64, z - .2, z + 5.2, 0xd6cdbc, ''); for (let i = 0; i < 5; i++) tank(b, R(27 + i * 1.55), y, 5.6 + (i % 2) * .7, .6, 1.3, 0xeef0ee, far);
  b.box('wall', R(20.5), R(17.4), y, y + 1.9, 8, 10.6, 0xdedfda, 'b'); if (far) return;
  b.geo('render', new THREE.RingGeometry(.2, .29, 18).rotateY(PI), 0xe8e8e4, place(R(13.9), 4.75, -.17)); for (const s of [17.6, 25.9]) b.geo('metal', new THREE.CylinderGeometry(.62, .62, .5, 14, 1, false, PI / 2, PI).rotateX(PI / 2), TEAL, place(R(s), 4.05, -.25));
  for (const [s, k] of [[16, 1], [18.5, 1.2], [21, .8]]) { b.cyl('metal', R(s), y, 7, .03, .03, 1.2, 6, 0x8b8d8e); b.geo('plain', new THREE.SphereGeometry(.5 * k, 14, 5, 0, 6.3, 0, 1.05).rotateX(-2.1), 0x9a9d9c, place(R(s), y + 1.3, 7)); }
  for (const s of [5.4, 12.2, 24.6]) ac(b, R(s), 5.95, r); for (const s of [9.4, 20.4, 33.4]) pipe(b, R(s), 0, H - .6, 0xdfe1e0);
  drift(b, n); carton(b, R(19), -.5, .5, .4, .5, .2, r); carton(b, R(18.3), -.62, .4, .34, .4, -.3, r); for (const [s, d] of [[26.2, -.6], [27, -.5]]) tyres(b, R(s), d, 3, r);
}

/* ---- 902: the gym's building: a tall white side with a teal panel, big square panes under a set-back top floor ---- */
function gymSide(b, L, q, far) {
  const n = q.len, first = q.e.m[0] < -695; wall(b, L, n, first ? [] : [{ x0: 1.2, x1: 1.75, y0: 6.7, y1: 7.6, d: .1, nx: 1 }, { x0: 3.9, x1: 4.45, y0: 6.6, y1: 7.5, d: .1, nx: 1 }], WHITE, far);
  if (first) { b.box(far ? 'wall' : 'board', 3.4, 12.9, 0, 5.9, -.1, 0, 0x3e8f9b, 's'); if (!far) { for (let x = 5; x < 12.5; x += 1.58) b.box('dark~', x - .01, x + .01, 0, 5.9, -.106, -.1, 0x27626b, 's'); for (const y of [2, 4]) b.box('dark~', 3.4, 12.9, y - .01, y + .01, -.106, -.1, 0x27626b, 's'); } b.box(rd(far), 8.6, n, L.h - .1, 9.7, 0, 4.2, WHITE, 'b'); }
  else b.box(rd(far), 0, 6.2, 3.85, 4.45, -.12, 0, 0xd9cdb9, 's'); if (!far) drift(b, n);
}
function gym(b, L, q, far) {
  const n = q.len, r = rng(902), R = s => n - s, H = L.h, win = [[3.3, 6.7], [7.4, 10.6], [11.3, 14.9], [15.4, 19.1], [19.8, 23.3], [23.8, 27.8]], W = [[.6, 2.8], ...win].map(([a, e], i) => ({ x0: R(e), x1: R(a), y0: i ? 3.95 : 3.35, y1: i ? 6.1 : 5.5, d: .24, nx: i ? 3 : 2, f: 0x3a4043, lit: i > 1 && r() < .6 })); W.push({ x0: R(30.1), x1: R(29.1), y0: 4.3, y1: 5.5, d: .14, nx: 1, f: 0x8f9695 });
  const O = [[.5, 2.9, 2.15], [3.2, 7.2, 2.15], [7.5, 11.4, 2.15], [11.7, 15.5, 2.15], [16.2, 19.4, 2.4], [20, 24.6, 2.4], [25, 30.4, 2.4]].map(([a, e, y]) => [R(e), R(a), y]); shops(b, L, n, [...W, ...O.map(([a, e, y]) => cut(a, e, 0, y))], O, WHITE, far, r, [6]);
  // white fascia with teal lines over the first four, a red strip under it; a longer plain board beyond
  board(b, R(15.8), R(3), 2.75, 3.75, .3, 0xd8e4e6, far, TEAL); b.box(bd(far), R(15.4), R(3.4), 3.18, 3.3, -.31, -.3, TEAL, 's'); b.box(far ? 'wall' : 'metal', R(15.9), R(.05), 2.15, 2.4, -.75, 0, 0xa02c44, ''); board(b, R(30.8), R(16.1), 2.7, 3.5, .24, 0x5fa3a8, far, 0xe6ecec); board(b, R(19.6), R(16.1), 2.55, 3.45, .3, 0x4d4238, far, 0x2c2622);
  put(b, 'gym', R(8), R(11), 6.55, 7.35, 0, far, .06); b.box(bd(far), R(17.6), R(15.2), 7.05, 7.25, -.05, 0, 0x2f5f86, 's'); b.box(bd(far), R(17.2), R(15.6), 6.72, 6.92, -.05, 0, 0x2f5f86, 's');
  // the top floor, three metres back
  const z = 3, X0 = R(21.3), X1 = R(4.4), t = 11.2; b.box(rd(far), X0, X1, H - .6, t, z, z + 8.6, WHITE, 'b'); b.box(rd(far), X0 - .05, X1 + .05, t, t + .1, z - .06, z + 8.66, shade(WHITE, 1.03), ''); for (const [s, w, h] of [[5.4, .85, 1.05], [9, .45, .65], [11.1, .45, .65], [13.2, .45, .65], [15.2, .45, .65], [18.2, .85, 1.05]]) { b.pane(R(s) - w / 2, R(s) + w / 2, 8.75, 8.75 + h, z - .03, s === 11.1 ? 1 : 0, s | 0); if (!far) b.box('metal', R(s) - .015, R(s) + .015, 8.75, 8.75 + h, z - .05, z - .03, 0xc9ccca, 's'); }
  for (const [s, d] of [[8, 5], [10.4, 5.4], [12, 6], [15.6, 5], [19.4, 6.4]]) tank(b, R(s), t, d, .62, 1.3, 0xeef0ee, far); for (const s of [23.4, 26.2, 28]) tank(b, R(s), H - .5, 4, .6, 1.2, 0xeceeea, far); if (far) return;
  for (const [a] of win) pipe(b, R(a - .35), 2.6, H - .5, 0xdfe1e0); for (const s of [12.6, 24.4]) ac(b, R(s), 6.5, r);
  // yellow stand with an ice-cream box by the door, crates, a grey apron
  b.box('stone', R(17), R(2), 0, .07, -2.1, 0, 0xb3aea3, 'b'); sub(b, place(R(15.7), .07, -1.1, .2), () => { b.box('plain', -.5, .5, 0, 1.15, -.36, .36, 0xe2b32a, 'b'); b.box('plain', -.54, .54, 1.15, 1.22, -.4, .4, 0xf0ece0, ''); for (const s of [-.5, .5]) b.box('metal', s - .02, s + .02, 1.2, 2.2, .3, .34, 0xd9d9d4, ''); b.box('plain', -.7, .7, 2.2, 2.28, -.5, .5, 0xe8d79a, ''); });
  for (let i = 0; i < 5; i++) carton(b, R(21 + i * .8), -.5 - r() * .3, .5, .42, .45, r.r(-.3, .3), r); tyres(b, R(28.6), -.7, 4, r); drift(b, n);
}
/* 950 and 951: the low end, a restaurant's long teal board with the kitchen's things put outside, and the small box at the corner */
function annex(b, L, q, far) {
  const n = q.len, r = rng(950), R = s => n - s, O = [[.5, 3.6, 2.35], [4, 7.6, 2.35], [8, 11.8, 2.35]].map(([a, e, y]) => [R(e), R(a), y]); shops(b, L, n, [{ x0: R(3.3), x1: R(2.4), y0: 4, y1: 4.75, d: .12, nx: 1 }, { x0: R(6.6), x1: R(5.2), y0: 4, y1: 4.75, d: .12, nx: 2, lit: 1 }, ...O.map(([a, e, y]) => cut(a, e, 0, y))], O, 0xe2e5e4, far, r);
  board(b, R(11.6), R(1.8), 2.55, 3.7, .26, 0x3b8f97, far, 0xe6ecec); put(b, 'fal', R(2), R(11.4), 2.62, 3.63, -.26, far, .04); b.box(far ? 'wall' : 'metal', 0, n, 2.36, 2.44, -1.7, 0, 0x8f8a7c, ''); tank(b, R(4), L.h - .5, 5, .6, 1.2, 0xeceeea, far); b.box('wall', R(10.5), R(8), L.h - .5, L.h + .9, 3, 5, 0xd2cfc6, 'b'); if (far) return;
  for (const s of [.4, 6, 11.7]) b.box('metal', R(s) - .03, R(s) + .03, 0, 2.4, -1.66, -1.6, 0xa9a59a, 'tb'); for (let i = 0; i < 2; i++) sub(b, place(R(2.2 + i * 5), 0, -2.6, .1 - i * .3), () => { b.box('plain', -.45, .45, .7, .74, -.45, .45, i ? 0xf0f0ec : 0xb8323a, ''); for (const [u, v] of [[-.38, -.38], [.38, -.38], [-.38, .38], [.38, .38]]) b.box('plain', u - .025, u + .025, 0, .7, v - .025, v + .025, 0xd8d8d2, 'tb'); for (const [u, v] of [[0, -.85], [0, .85], [.85, 0]]) { b.box('plain', u - .2, u + .2, .42, .46, v - .2, v + .2, 0xb8323a, ''); for (const [p, k] of [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]]) b.box('plain', u + p - .018, u + p + .018, 0, .42, v + k - .018, v + k + .018, 0xa52c34, 'tb'); } });
  sub(b, place(R(9.4), 0, -.7, .1), () => { b.box('plain', -.62, .62, 0, .95, -.34, .34, 0xc4306a, 'b'); b.box('plain', -.62, .62, .95, 1.0, -.34, .34, 0xf0f0ec, ''); }); for (let i = 0; i < 4; i++) carton(b, R(4.4 + i * .62), -.45, .5, .36 + .1 * (i % 2), .42, r.r(-.2, .2), r); drift(b, n);
}
function kiosk(b, L, q, far) { const n = q.len, r = rng(951); shops(b, L, n, [cut(.4, n - .4, 0, 1.95)], [[.4, n - .4, 1.95]], 0xdedfda, far, r); board(b, .35, n - .35, 2.05, 3.05, .12, 0x8d4a34, far, 0xd6b49a); }

/* ---- 910: past the junction, a low corner row: tyre shop under a long white board, a white tower at its end ---- */
function corner(b, L, q, far) {
  const n = q.len, r = rng(910), O = [[.5, 4.1, 2.75], [4.5, 8.4, 2.75], [8.8, 12.7, 2.75], [13.1, 16.9, 2.75]]; shops(b, L, n, O.map(([a, e, y]) => cut(a, e, 0, y)), O, 0xe4e2dc, far, r, [2]);
  board(b, -.25, 17.3, 2.9, 4.35, .35, 0xeef0f0, far, 0x9aa7b8); put(b, 'lulu', 17, .1, 2.95, 4.3, -.35, far, .04); b.box(rd(far), 17.3, n + .05, 0, 8.4, -.3, 8, 0xf0f1f0, 'b'); b.box(far ? 'wall' : 'stone', 17.2, n + .15, 8.4, 8.52, -.4, 8.1, 0xdadbd8, ''); if (far) return;
  for (const x of [1, 2, 3, 5.4, 9.8, 10.6, 14.2]) tyres(b, x, -.75 - (x % 2) * .3, 3 + (x * 7 | 0) % 3, r); for (const [x, c] of [[6.6, 0x2a6fb0], [7.3, 0x2a6fb0], [6.9, 0x3a7fc0], [12, 0x2f7f9a]]) { const z = x === 6.9 ? -1.5 : -.8; b.cyl('metal', x, 0, z, .29, .29, .88, 14, c); for (const y of [.28, .58]) b.cyl('metal', x, y, z, .3, .3, .03, 14, shade(c, .8)); } sub(b, place(15.4, 0, -1, .2), () => { b.box('metal', -.3, .3, 0, 1.1, -.25, .25, 0xc23a2c, 'b'); b.cyl('metal', 0, 1.1, 0, .32, .32, .06, 16, 0x3a3d40); }); drift(b, n);
}
function turbo(b, L, q, far) {
  const n = q.len, r = rng(911), R = s => n - s, H = [[.5, 4.6], [5.2, 8.6], [9, 11.9], [12.2, 15.4], [16, 19.6], [20, 23.9], [25, 29.2], [30.4, 34], [34.6, 38]], O = H.map(([a, e], i) => [R(e), R(a), i === 6 ? 2.5 : 2.3]); shops(b, L, n, O.map(([a, e, y]) => cut(a, e, 0, y)), O, 0xdcd9d1, far, r, [4, 6, 8]);
  board(b, R(4.8), R(-.35), 2.9, 4.35, .35, 0xeef0f0, far, 0x9aa7b8); for (const [a, e, y0, y1, c, f] of [[5, 8.8, 2.5, 3.7, 0x6f93a3, 0xe6ecec], [9, 15.6, 2.5, 3.8, 0x2f7f88, 0xdfe9ea], [16.1, 24.2, 2.45, 3.6, 0x3a929c, 0xdfe9ea], [24.7, 29.5, 2.6, 3.9, 0x22282b, 0x55595b], [30.2, 34.2, 2.5, 3.7, 0x3a8c96, 0xdfe9ea], [34.5, 38.1, 2.45, 3.6, 0x62a6ab, 0xeef2f2]]) board(b, R(e), R(a), y0, y1, .3, c, far, f); put(b, 'twin', R(9.2), R(15.4), 2.6, 3.7, -.3, far, .04);
  b.box(rd(far), R(38), R(31.4), L.h - .4, 7.3, 4, 8.6, 0xeceeed, 'b'); if (far) return;
  b.geo('metal', new THREE.RingGeometry(.24, .34, 18).rotateY(PI), 0xe8e8e4, place(R(27), 3.25, -.31)); for (const [s, c] of [[33, 0x2a8fc0], [33.8, 0x2a8fc0], [34.6, 0x2a6fb0]]) b.cyl('plain', R(s), 0, -1.3, .42, .46, .95, 14, c); for (const s of [6, 13, 21, 36]) ac(b, R(s), 3.95, r); for (let i = 0; i < 6; i++) carton(b, R(31 + i * .5), -.5, .45, .4, .4, r.r(-.3, .3), r); tyres(b, R(26), -.7, 4, r); tyres(b, R(20.4), -.6, 2, r); drift(b, n);
}
/* ---- 952: four storeys with round-headed windows; 927: two storeys with four-pane windows; both read from some distance ---- */
function fourFront(b, L, q, far) {
  const n = q.len, r = rng(952), R = s => n - s, c = 0xd5dbdf; const O = [[.4, 3.2, 2.1], [3.7, 7, 2.1], [7.4, 10.4, 2.1], [10.8, 14, 2.1]].map(([a, e, y]) => [R(e), R(a), y]); shops(b, L, n, O.map(([a, e, y]) => cut(a, e, 0, y)), O, c, far, r, [1]); for (const y of [6.2, 3.7]) for (const s of [2, 5.6, 9, 12.4]) arch(b, R(s), y, 1.15, 1.75, 0xf2f4f4, far, r() < .3);
  for (const [a, e, k, f] of [[.1, 4.2, 0x2c6f78, 0xbcd0d2], [4.3, 7.6, 0x274f58, 0xbcd0d2], [7.7, 9.4, 0xd9dcda, 0x2c6f78], [9.5, 14.2, 0x33302c, 0xe2b32a]]) board(b, R(e), R(a), 2.2, 3.3, .3, k, far, f); b.box(bd(far), R(13.6), R(10.2), 2.55, 2.95, -.32, -.3, 0xe0a02a, 's');
  b.box(rd(far), .4, n - 1.2, L.h - .5, L.h + 3.1, 4, 14, 0xe6eaec, 'b'); b.box(rd(far), 8.6, 12.6, L.h - .5, L.h + 5.2, 5, 9, 0xeef0f0, 'b'); for (const s of [3.4, 6.2, 9.4]) b.pane(R(s) - .4, R(s) + .4, L.h + .6, L.h + 2, 3.97, 0, s | 0); for (const x of [2, 3.6, 5.2]) tank(b, x, L.h - .5, 2, .55, 1.1, 0xeceeea, far); if (!far) for (const s of [4, 10.7]) ac(b, R(s), 5.4, r);
}
function fourSide(b, L, q, far) { const n = q.len, r = rng(953); wall(b, L, n, [], 0xf0f2f2, far); for (const [y, l] of [[7.7, [2.4, 6.2, 10, 12.9, 16.5, 18.6]], [4.2, [2.4, 6.4, 10, 15.4, 18.6]]]) for (const x of l) arch(b, x, y, .8, 1.4, 0xe2e5e6, far, r() < .15); b.box(rd(far), 1.2, 5.4, 0, 2.3, -.06, 0, 0xb08a64, 's'); if (!far) for (const x of [4.6, 11.8]) pipe(b, x, 0, L.h - .5, 0xcfd3d3); }
function two(b, L, q, far) {
  const m = q.e.n[0] < -.9, n = q.len, r = rng(927 + m), R = s => m ? n - s : s, W = (m ? [[3.4, 5.9], [8, 10.4], [12.4, 14.9]] : [[1.4, 3.6], [5.2, 7.4]]).map(([a, e]) => ({ x0: Math.min(R(a), R(e)), x1: Math.max(R(a), R(e)), y0: 3.7, y1: 5.2, d: .16, nx: 4, f: 0xe9ebea, lit: r() < .4 }));
  const O = m ? [[2.6, 6.4, 2.3], [7.4, 11, 2.3], [11.6, 15.8, 2.3]].map(([a, e, y]) => [R(e), R(a), y]) : []; shops(b, L, n, [...W.filter(w => w.x1 < n), ...O.map(([a, e, y]) => cut(a, e, 0, y))], O, m ? 0xd9dee1 : 0xeef0f0, far, r, [0]); if (!m) return; board(b, R(6.6), R(2.4), 2.4, 3.3, .2, 0x7a4a34, far, 0xc9a78c); board(b, R(15.9), R(11.4), 2.4, 3.2, .2, 0x3a5f7a, far, 0xd8e0e4); b.box(rd(far), 7, 12, L.h - .5, L.h + 3, 5, 9, 0xeef0f0, 'b'); for (const x of [2.4, 4]) tank(b, x, L.h - .5, 3, .55, 1.1, 0xeceeea, far);
}
/* ---- 922: white, a tall fin of a stair tower at one end, an open terrace cut out over the ground floor, blank otherwise ---- */
function tower(b, L, q, far) {
  const n = q.len; if (!(q.e.n[1] < -.9)) { wall(b, L, n, [], 0xf1f3f3, far); return; }
  const T = [8, n - 6, 4.9, 7.6]; wall(b, L, n, far ? [] : [cut(...T)], 0xf1f3f3, far); if (far) b.face('dark', ...T, -.03, 0x3a3f42); else { b.box('render', T[0], T[1], T[2], T[2] + .02, 0, 3, 0xc9c5bc, 'b'); b.face('render', T[0], T[1], T[2], T[3], 2.9, 0xb9bcbc); for (const x of [T[0] + 1.4, T[0] + 5]) b.pane(x, x + 1.4, T[2] + .1, T[2] + 2.1, 2.85, 0, x | 0); b.box('render', T[0], T[1], T[2], T[2] + .9, -.02, .12, 0xf1f3f3, 'b'); }
  b.box(rd(far), n - 4.6, n + .02, 0, 11.4, -.12, 3.4, 0xf4f6f6, 'b'); b.face('dark', 11.4, 12.6, 0, 2.2, -.03, 0x2b2f32); b.box(rd(far), 5, 10.5, 0, 2.6, -1.4, 0, 0xeceeee, 'b');
}
/* ---- 912: an open workshop: a flat brown-topped roof on posts with the shade under it; 919: the shops beside it on the cross road, white boards and red ones ---- */
function canopy(b, L, q, far) { const n = q.len, H = L.h, r = rng(q.len * 9 | 0); b.box(far ? 'wall' : 'metal', 0, n, H - .7, H, -.5, .1, 0xcfcac0, ''); b.face('dark', 0, n, 0, H - .7, 1.2, 0x1e2224); for (let i = 0, k = Math.round(n / 5); i <= k; i++) { const x = .15 + (n - .3) * i / k; b.box(far ? 'wall' : 'metal', x - .14, x + .14, 0, H - .7, -.1, .16, 0xd3d1ca, 'tb'); } if (far) return; for (let i = 0; i < 4; i++) tyres(b, r.r(1, n - 1), -.4, 3 + r() * 3 | 0, r); }
function crossShops(b, L, q, far) {
  const n = q.len, r = rng(919 + (n | 0)); if (n < 9) { wall(b, L, n, [], 0xd9d2c4, far); return; } const k = Math.max(2, Math.round(n / 4.4)), O = []; for (let i = 0; i < k; i++) O.push([n * i / k + .4, n * (i + 1) / k - .4, 2.6]); shops(b, L, n, O.map(([a, e, y]) => cut(a, e, 0, y)), O, 0xddd6c8, far, r, [1, 3]);
  O.forEach(([a, e], i) => board(b, a - .3, e + .3, 2.85, 4, .24, [0xeef0f0, 0xc23a34, 0xeef0f0, 0xe8e2d2][i % 4], far, i % 2 ? 0xf0dcd6 : 0x7c8c9c)); if (!far) drift(b, n);
}

/* ---- 915: across the junction, eighty-five metres of flats over a plain ground floor, a third of it cream, with some forty tanks on the roof. Seen from across the road only ---- */
function flats(b, L, q, far) {
  const n = q.len, H = L.h, R = s => n - s, r = rng(915), y1 = 9.05, y2 = 5.85; b.face('wall', 0, R(29), 0, H, 0, 0xf0ece6); b.face('wall', R(29), n, 0, H, 0, CREAM); b.quad('wall', [0, H - .9, .2], [n, H - .9, .2], [n, H, .2], [0, H, .2], 0xdcd8d0); b.box('wall', 0, n, H, H + .07, -.05, .24, 0xf4f1ec, ''); b.box('wall', 0, n, 0, 3.05, -.12, 0, 0xc9c9c4, 's'); b.box('wall', 0, n, 3.05, 3.17, -.22, 0, 0xe4e2dc, 's');
  for (const y of [y1, y2]) { for (const s of [31.4, 36.7, 40.2, 44.2, 47.8, 52, 55.9, 59.5, 63.5, 67.4, 71.3, 75.4, 79]) arch(b, R(s), y, .85, 1.45, 0xd9cfc4, far, r() < .12); for (const s of [4.5, 11.4, 16.6, 22.6, 25.8]) { b.pane(R(s) - .5, R(s) + .5, y + .1, y + 1.2, -.02, r() < .2 ? 1 : 0, s | 0); if (s > 5) { if (far) b.box('wall', R(s) - 1.6, R(s) - .7, y, y + .65, -.35, 0, 0xd9dbd8, 's'); else ac(b, R(s) - 1.2, y, r); } } }
  // stepped teal front with white columns, pale blue board, the open passage, purple-white board on teal frames, two small ones
  b.box('wall', R(12.9), R(8.2), 2.9, 6, -.5, 0, TEAL, 's'); b.box('wall', R(8.2), R(5.4), 1.2, 3.5, -.3, 0, 0x3a9aa4, 's'); b.face('dark', R(13), R(8.4), 0, 2.9, -.14, 0x1f2a2c); for (let i = 0; i < 5; i++) b.box('wall', R(12.8) + i * 1.05, R(12.8) + i * 1.05 + .3, 0, 2.9, -.45, 0, 0xeef0ee, 's'); b.box('wall', R(23.2), R(16.4), 3.75, 5.5, -.2, 0, 0xc6d3dc, 's'); b.box('wall', R(16.2), R(13.2), 3.8, 5, -.2, 0, 0xd8e2e6, 's'); b.face('dark', R(34.6), R(30.3), 0, 4.4, -.13, 0x3a2f26); b.box('wall', R(35), R(29.7), 4.4, 4.7, -.2, 0, 0xc9a98c, 's');
  b.box('wall', R(53.8), R(46.3), 3, 4.45, -.35, 0, 0xc9bcd4, 's'); b.box('wall', R(53.4), R(46.7), 3.55, 3.75, -.37, -.35, 0x7a3a6a, 's'); b.face('dark', R(53.8), R(46.5), 0, 2.9, -.14, 0x1f2c30); for (let i = 0; i <= 4; i++) b.box('wall', R(53.8) + i * 1.76, R(53.8) + i * 1.76 + .22, 0, 2.95, -.4, 0, TEAL, 's'); b.box('wall', R(59.9), R(56), 3.6, 4.6, -.2, 0, 0x6a5a34, 's'); b.box('wall', R(64.6), R(62), 2.9, 3.9, -.2, 0, 0xb9b2c4, 's'); for (const [a, e] of [[54.6, 58], [58.6, 62.6]]) b.face('dark', R(e), R(a), 0, 2.5, -.14, 0x2a2622);
  // tanks two deep along the front, the stair boxes, the brown wing behind with its tower
  for (let i = 0; i < 40; i++) { const s = i < 14 ? 5 + (i >> 1) * 3.3 : 30 + ((i - 14) >> 1) * 4, d = 1.6 + (i % 2) * 2.6; if (s < 83) tank(b, R(s) + r.r(-.4, .4), H - .7, d, .72, 1.25, r() < .06 ? 0xc98a4a : 0xf0f1ee, true); } for (const [s, w, d, h, c] of [[27, 6, 9, 3, CREAM], [40, 7, 8, 3.2, 0xf4f1ec], [76, 6, 7, 3, 0xf0e4d6]]) b.box('wall', R(s) - w / 2, R(s) + w / 2, H - .7, H + h, d - 2.5, d + 2.5, c, 'b');
  b.box('wall', R(17), R(3), 0, H + .6, 34, 45, 0x9d8a75, 'b'); b.box('wall', R(19.4), R(15.6), 0, H + 4.6, 38, 42, 0xa8957f, 'b'); for (let i = 0; i < 9; i++) tank(b, R(3.9 + i * 1.3), H + .6, 36.5 + (i % 2) * 2.4, .72, 1.25, 0xf0f1ee, true);
  if (!far) for (const s of [29.05, 60.8, 81]) pipe(b, R(s), 0, H - 1, 0xdcd8d0);
}
function flatsSide(b, L, q, far) { const n = q.len, H = L.h, r = rng(916), R = s => n - s; b.face('wall', 0, n, 0, H, 0, 0xe2dfdb); b.box('wall', 0, n, H, H + .07, -.05, .24, 0xf4f1ec, ''); b.quad('wall', [0, H - .9, .2], [n, H - .9, .2], [n, H, .2], [0, H, .2], 0xd6d2ca); if (n < 30) return; for (const y of [8.9, 5.7]) for (const s of [2, 7, 12.5, 17.8, 23.2, 28.5, 33.9, 39.4]) { b.box('wall', R(s) - .62, R(s) + .62, y - .1, y + 1.75, -.06, 0, 0xf4f3f0, 's'); b.pane(R(s) - .42, R(s) + .42, y + .05, y + 1.6, -.08, r() < .15 ? 1 : 0, s | 0); } for (let i = 0; i < 7; i++) { b.face('dark', R(14 + i * 4.2) - 1.7, R(14 + i * 4.2) + 1.7, 0, 2.7, -.03, 0x22282b); b.box('wall', R(14 + i * 4.2) - 1.9, R(14 + i * 4.2) + 1.9, 2.8, 3.7, -.2, 0, i % 3 ? 0x6fa3ac : 0x3a7f88, 's'); } }

/* ---- 936: Gulf College, two hundred metres off across the gravel: white, three floors of windows in threes and fours over a dark ground floor on round columns, the sand-coloured sign block over the entrance ---- */
function college(b, L, q, far) {
  const n = q.len, H = L.h, r = rng(936 + n | 0), e = q.e; b.face('wall', 0, n, 3.9, H, 0, 0xf2f3f3); b.face('dark', 0, n, 0, 3.9, 1.6, 0x4a5356); b.box('wall', 0, n, H, H + .12, -.06, .5, 0xfafafa, ''); b.quad('wall', [0, H - 1, .5], [n, H - 1, .5], [n, H, .5], [0, H, .5], 0xdfe1e1); b.quad('wall', [0, 3.9, 1.6], [n, 3.9, 1.6], [n, 3.9, 0], [0, 3.9, 0], 0xc9cccc);
  for (let x = 1.5; x < n; x += 6) b.cyl('wall', x, 0, .7, .42, .42, 3.9, 8, 0xa9adad); const sign = e.n[1] < -.9 && n > 36 && n < 42; if (n > 6) for (const y of [5.1, 8.5, 11.9]) for (let x = 2.4; x + 4 < n; x += 8.2) for (let i = 0, k = 3 + (x / 8 & 1); i < k; i++) { if (sign && x > 2 && x < n - 6) continue; b.pane(x + i * 1.22, x + i * 1.22 + 1.02, y, y + 1.5, -.03, r() < .1 ? 1 : 0, i + (x | 0)); }
  if (sign) { b.box('wall', 3, n - 3, 4.2, H + 1.6, -3, 0, 0xd2bc9d, ''); put(b, 'gulf', n - 7, 7, 4.8, H + 1, -3, true); b.geo('wall', new THREE.CircleGeometry(1.9, 5).rotateY(PI), 0xa8263c, place(n / 2, 12.2, -3.05)); for (let x = 5; x < n - 3; x += 5) b.cyl('wall', x, 0, -2.4, .34, .34, 4.2, 8, 0xb9bdbd); }
}

/** its low white wall with the date palms along it, the round white gatehouse */
const FENCE = [[-917.6, 262], [-931.6, 242.4], [-991.8, 239.6]], FENCE2 = [[-1020, 238.2], [-1078, 234.9], [-1090.4, 247.4], [-1096.6, 386], [-1082, 390.4], [-1065, 394.6]], PALMS = [[-919, 256.4], [-917.4, 265], [-919, 274.2], [-958, 241.2], [-966.4, 242.4], [-977.6, 240.6], [-987.4, 240.6], [-1020.2, 239.4], [-1037.5, 237.7], [-1045.6, 236.8], [-1053.8, 236.6], [-1062.9, 236.4], [-1070.6, 236], [-1078.8, 234.4], [-1086.5, 240.4], [-1091.3, 248.2], [-1090.6, 262.4], [-1092.6, 276], [-1092.8, 287.8], [-1093.5, 307.4], [-1094.9, 331.2], [-1095.6, 353], [-1096, 372.4], [-1096.7, 388.6], [-1089.5, 398.6], [-1075.6, 400.4], [-1066, 404], [-1057, 404.4], [-1047.4, 405.4], [-1035.6, 405.6], [-1023.6, 408], [-1013.6, 407.6]];
function grounds(b) {
  const r = rng(9360); b.at(null); for (const F of [FENCE, FENCE2]) for (let i = 1; i < F.length; i++) rod(b, 'wall', [F[i - 1][0], .8, F[i - 1][1]], [F[i][0], .8, F[i][1]], .95, 0xeceae4, 4); b.cyl('wall', -1006, 0, 243.4, 4.2, 4.2, 2.6, 14, 0xf4f4f2); b.geo('wall', new THREE.SphereGeometry(4.3, 14, 6, 0, 6.3, 0, PI / 2), 0xf6f6f4, place(-1006, 2.6, 243.4));
  for (const [x, z] of PALMS) { const h = r.r(4.6, 6.6); b.cyl('wall', x, 0, z, .24, .17, h, 5, 0x6d5a45); for (let k = 0; k < 9; k++) { const a = k * .7 + r.r(-.2, .2), l = r.r(2, 2.8), s = Math.sin(a), c = Math.cos(a), w = .34, m = [x + s * l * .55, h + .75, z + c * l * .55], t = [x + s * l, h - r.r(.2, .9), z + c * l], g = shade(0x5c6b3a, r.r(.75, 1.15)); for (const u of [w, -w]) b.quad('wall', [x, h, z], [m[0] + c * u, m[1] - .15, m[2] - s * u], t, t, g), b.quad('wall', t, [m[0] + c * u, m[1] - .15, m[2] - s * u], [x, h, z], [x, h, z], g); } }
}

/* ---- what stands about on the gravel, in world places ---- */
const wheel = (b, x, y, z, R, far) => { if (!far) { b.geo('plain', new THREE.CylinderGeometry(R, R, .28, 16).rotateZ(PI / 2), 0x1d1e1f, place(x, y, z)); b.geo('metal', new THREE.CylinderGeometry(R * .55, R * .55, .3, 10).rotateZ(PI / 2), 0x8f918f, place(x, y, z)); } };
export function lorry(b, [k, x, z, a, l, c, cab], far, s) {
  const r = rng(s * 17 + 3), m = far ? 'wall' : 'plain', h = l / 2, W = 1.2; b.at(place(x, 0, z, a)); const D = shade(c, .72);
  if (k === 'bus') { b.box(m, -W, W, .42, 3.05, -h, h, c, ''); const G = 'dark'; for (const u of [-1, 1]) for (let v = -h + .5, i = 0; v < h - 1.6; v += 1.5, i++) b.box(G, u < 0 ? -W - .01 : W - .01, u < 0 ? -W + .01 : W + .01, 1.5, 2.45, v, v + 1.36, 0x20272a, ''); b.box(G, -W + .1, W - .1, 1.25, 2.7, h - .01, h + .015, 0x20272a, ''); b.box(m, -W - .012, W + .012, .95, 1.08, -h, h, r.pick([0x2f6fa8, 0x8f3a34]), 'tb'); b.box(m, -.8, .8, 3.05, 3.25, -1.6, 1, 0xe2e4e2, 'b'); if (!far) for (const u of [-.8, .8]) { b.box('plain', u - .16, u + .16, .72, .92, h, h + .02, 0xf6f4e6, ''); b.box('plain', u - .12, u + .12, .72, 1.0, -h - .02, -h, 0xa8262c, ''); } for (const u of [-1.02, 1.02]) for (const v of [h - 2.2, -h + 2.4]) wheel(b, u, .48, v, .48, far); b.at(null); return; }
  // the cab with its screen, side glass, bumper and lamps
  const f = h, B = h - 2.1; b.box(m, -W, W, .62, 2.95, B, f, cab, ''); b.box('dark', -W + .1, W - .1, 1.75, 2.62, f - .01, f + .02, 0x20272a, ''); for (const u of [-1, 1]) b.box('dark', u < 0 ? -W - .012 : W - .01, u < 0 ? -W + .01 : W + .012, 1.75, 2.55, B + .75, f - .15, 0x20272a, ''); b.box(m, -W - .03, W + .03, .45, .85, f - .2, f + .1, 0x3a3d40, ''); b.box('metal', -.42, -.3, .62, .95, -h, B, 0x3a3634, ''); b.box('metal', .3, .42, .62, .95, -h, B, 0x3a3634, '');
  if (!far) { for (const u of [-.86, .86]) b.box('plain', u - .2, u + .2, .92, 1.12, f, f + .03, 0xf4f1e2, ''); b.box('plain', -.7, .7, 1.2, 1.55, f, f + .02, shade(cab, .6), ''); for (const u of [-1.38, 1.38]) b.box('plain', u - .1, u + .1, 1.75, 2.25, f - .12, f, 0x1d1e1f, ''); b.box('metal', -1.1, 1.1, .4, .56, -h - .04, -h + .06, 0x55585a, ''); for (const u of [-.95, .95]) b.box('plain', u - .14, u + .14, .6, .74, -h - .06, -h, 0xa8262c, ''); }
  const e = B - .22; if (k === 'box') { b.box(m, -W - .04, W + .04, 1.0, 3.5, -h, e, c, ''); if (!far) { for (let v = -h + .6; v < e; v += .9) for (const u of [-1, 1]) b.box('plain', u < 0 ? -W - .075 : W + .04, u < 0 ? -W - .04 : W + .075, 1.0, 3.5, v - .03, v + .03, D, 'tb'); b.box('dark~', -.012, .012, 1.05, 3.45, -h - .012, -h, 0x26292b, ''); } }
  if (k === 'tank') { b.geo(m, new THREE.CylinderGeometry(1.12, 1.12, e + h - .3, far ? 8 : 20).rotateX(PI / 2).scale(1.06, .92, 1), c, place(0, 2.02, (e - h) / 2)); if (!far) { for (let v = -h + 1; v < e - .4; v += (e + h - .8) / 4) b.geo('metal', new THREE.TorusGeometry(1.13, .03, 6, 24).scale(1.06, .92, 1), D, place(0, 2.02, v)); for (const u of [-1, 1]) for (const [y, q] of [[1.86, 0xb8323a], [2.0, 0x2f6fa8]]) if (l > 14) b.box('plain', u < 0 ? -1.2 : 1.18, u < 0 ? -1.18 : 1.2, y, y + .1, -h + .4, e - .3, q, ''); for (const v of [-.25, .2]) b.cyl('metal', 0, 3.02, (e - h) / 2 + v * (e + h), .26, .26, .14, 14, 0x9a9d9c); b.box('metal', -.25, .25, 3.05, 3.08, -h + .4, e - .4, 0x8b8e8f, ''); } }
  if (k === 'flat') { b.box(m, -W - .03, W + .03, 1.0, 1.18, -h, e, c, ''); b.box(m, -W, W, 1.18, 2.3, e - .1, e, D, ''); if (!far) for (let v = -h + .1; v < e; v += 1.2) for (const u of [-W, W]) b.box('metal', u - .03, u + .03, 1.18, 1.62, v - .03, v + .03, 0x55585a, 'b'); if (!far && s % 2) for (let i = 0; i < 5; i++) b.box('plain', -1, 1, 1.18 + i * .13, 1.29 + i * .13, -h + .6, -h + 3.4, shade(0xb08a5a, r.r(.85, 1.1)), ''); }
  if (k === 'load') { b.box(m, -W, W, .9, 1.7, -h, e, c, ''); b.box(m, -.9, .9, 1.7, 2.5, -h, -h + 1.6, shade(c, .8), ''); const J = [[0, 2.2, -h + 1], [0, 3.4, B - .4], [0, 1.9, h + 1.3]]; for (let i = 1; i < 3; i++) rod(b, m, J[i - 1], J[i], .16, c, 6); b.box(m, -1.1, 1.1, .7, 1.7, h + .9, h + 1.7, 0x6a5a48, ''); }
  if (k === 'tip' || k === 'skip') { const y = k === 'tip' ? 2.5 : 2.2, P = (u, Y, v) => [u, Y, v], v0 = -h - (k === 'skip' ? .5 : 0), T = (p, q, o, w, K) => b.quad(m, p, q, o, w, K); b.box(m, -W + .06, W - .06, 1.0, 1.1, -h + .3, e, D, ''); for (const u of [-1, 1]) { const Q = [P(u * (W - .06), 1.0, v0 + .6), P(u * (W - .06), 1.0, e), P(u * (W + .06), y, e), P(u * (W + .06), y, v0)]; T(...(u < 0 ? Q : [...Q].reverse()), c); T(...(u < 0 ? [...Q].reverse() : Q), D); } b.box(m, -W, W, 1.0, y + .25, e - .08, e, c, ''); T(P(W - .06, 1.0, v0 + .6), P(-W + .06, 1.0, v0 + .6), P(-W - .06, y - .1, v0), P(W + .06, y - .1, v0), c); T(P(-W + .06, 1.0, v0 + .6), P(W - .06, 1.0, v0 + .6), P(W + .06, y - .1, v0), P(-W - .06, y - .1, v0), D); if (!far) { for (let v = v0 + 1; v < e - .2; v += .85) for (const u of [-1, 1]) b.box('plain', u < 0 ? -W - .09 : W + .01, u < 0 ? -W - .01 : W + .09, 1.1, y, v - .04, v + .04, D, ''); if (k === 'skip') for (const u of [-1.3, 1.3]) rod(b, 'metal', [u * .9, 1.2, B - .1], [u * .9, 2.9, -h + 1.6], .07, 0x3a3d40, 6); } }
  const V = [h - 1.1, -h + 1.1, ...(l > 7.9 ? [-h + 2.3] : []), ...(l > 13 ? [-h + 3.5, h - 4.4] : [])]; for (const v of V) for (const u of [-.98, .98]) wheel(b, u, .5, v, .5, far); if (far) b.box('dark', -1.1, 1.1, .1, .62, -h + .5, h - .5, 0x1d1e1f, 'tb'); b.at(null);
}
function hut(b, far) { const [x0, x1, z0, z1] = HUT, h = 2.75, c = 0xe3cfa8; b.at(null); b.box(rd(far), x0, x1, 0, h, z0, z1, c, 'b'); b.box(rd(far), x0 - .15, x1 + .15, h, h + .16, z0 - .15, z1 + .15, 0xd9c6a2, ''); b.at(frame([x0, z0], [x0, z1], [-1, 0])); const n = z1 - z0; b.box(rd(far), 0, n, 0, h + .5, -.12, 0, 0xecd9b4, ''); if (!far) b.geo('render', new THREE.CylinderGeometry(1.1, 1.1, .14, 24, 1, false, -PI / 2, PI).rotateX(-PI / 2), 0xecd9b4, place(1.2, h + .45, -.05)); b.pane(.5, 1.9, .9, 2.1, -.14, 1, 7); b.face('dark', 2.9, 3.9, 0, 2.1, -.13, 0x3a3029); b.box(bd(far), 2.05, 2.8, .7, 1.9, -.15, -.12, 0xb9b4a4, 's'); b.at(null); }
function gravel(b, far) { hut(b, far); const [x0, x1, z0, z1] = BED; const r = rng(77); b.box('stone', x0, x1, 0, .06, z0, z1, 0x5a4634, 'b'); for (const [a, e, p, q] of [[x0, x1, z0, z0 + .2], [x0, x1, z1 - .2, z1], [x0, x0 + .2, z0, z1], [x1 - .2, x1, z0, z1]]) b.box('stone', a, e, 0, .26, p, q, 0x9b8c78, 'b'); for (const [x, z] of BOLLARDS) { b.cyl(far ? 'wall' : 'plain', x, 0, z, .15, .15, 1.05, far ? 6 : 14, 0xe6b01e); if (!far) for (const y of [.35, .7]) b.cyl('plain', x, y, z, .153, .153, .12, 14, 0x26282a); }
  if (!far) for (let i = 0; i < 26; i++) { const x = r.r(x0 + .5, x1 - .5), z = r.r(z0 + .5, z1 - .5), h = r.r(.2, .6); for (let k = 0; k < 5; k++) { const a = r() * 6.3; rod(b, 'plain', [x, .04, z], [x + Math.cos(a) * h * .5, h * r.r(.6, 1), z + Math.sin(a) * h * .5], .012, shade(0x6f7a45, r.r(.7, 1.15)), 3); } } }
const poles = (b, far) => { for (const [i, [x, z]] of POLES.entries()) { b.cyl(far ? 'wall' : 'plain', x, 0, z, .16, .11, 8.6, far ? 5 : 10, 0x5b4a38); if (i % 2) { const [u, v] = POLES[i - 1]; for (const y of [7.6, 8.2]) rod(b, far ? 'wall' : 'plain', [u, y, v], [x, y, z], .07, 0x4f4032, 4); if (!far) for (const t of [.1, .5, .9]) b.cyl('plain', u + (x - u) * t, 8.24, v + (z - v) * t, .06, .05, .26, 8, 0x8a4a34); } } };
/* ---- Shrooq Al Shadi: a yard on the lane under a long sign carried on two posts; pink ceiling boards on pallets, blue sheets, tanks on the block wall, a crate of offcuts ---- */
function shrooq(b, far) {
  const Y = YARD5, r = rng(616), g = Y.gate, BW = 0xa39b8d; b.at(null); for (const [x0, x1, z0, z1] of [[Y.x0, g[0], Y.z0, Y.z0 + .2], [g[1], Y.x1, Y.z0, Y.z0 + .2], [Y.x0 - .2, Y.x0, Y.z0, Y.z1], [Y.x1, Y.x1 + .2, Y.z0, Y.z1]]) b.box(rd(far), x0, x1, 0, 2.2, z0, z1, BW, 'b');
  b.at(frame([g[0], Y.z0], [g[1], Y.z0], [0, -1])); const n = g[1] - g[0], z = -.1; b.box(rd(far), -.55, 0, 0, 5.6, -.3, .3, 0xeceae4, 'b'); b.box(far ? 'wall' : 'metal', n, n + .16, 0, 5.4, -.08, .08, 0x9a9d9c, 'b'); b.box(bd(far), -.1, n + .2, 4.05, 5.45, z - .16, z, 0xeeeeec, ''); put(b, 'shr', n + .1, 0, 4.08, 5.42, z - .16, far, .03); b.box(bd(far), -1.5, -.15, 3.6, 5.8, z - .2, z - .02, 0xf0f0ee, ''); if (!far) { b.box('metal', n / 2 - .02, n / 2 + .02, 4.05, 5.45, z - .175, z - .16, 0x9a9d9c, 's'); b.box('metal', n * .55 - .16, n * .55 + .16, 5.62, 5.86, z - .3, z - .1, 0x3a3d40, ''); b.box('stone', 0, n, 0, .012, .2, 9, 0x8f867b, 'b'); for (const y of [3.7, 5.7]) b.box('dark~', -1.5, -.15, y - .02, y + .02, z - .205, z - .2, 0x30343a, 's'); }
  b.at(place(0, 0, 0, 0)); const [x0, x1, z0, z1] = Y.stack; for (let k = 0; k < 3; k++) { const y = .12 + k * 1.2, c = k ? 0xd9929c : 0xb98a80; b.box(far ? 'wall' : 'plain', x0, x1, y, y + 1.08, z0, z1, c, ''); if (far) continue; for (let i = 1; i < 26; i++) b.box('plain~', x0 - .004, x1 + .004, y + i * .041, y + i * .041 + .012, z0 - .004, z1 + .004, i % 3 ? shade(c, .8) : 0xe9d3d0, 'tb'); b.box('plain', x1 - .5, x1 + .012, y, y + 1.085, z0 - .012, z1 + .012, 0xe6e6e2, ''); for (const u of [.3, .55]) b.box('plain~', x0 + (x1 - x0) * u - .012, x0 + (x1 - x0) * u + .012, y, y + 1.09, z0 - .014, z1 + .01, 0xf2f2ee, ''); for (let v = z0 + .1; v < z1; v += .9) b.box('plain', x0, x1, y - .12, y, v, v + .1, 0x9a7a52, ''); }
  // blue sheets and pallets to the left, tanks up on the wall, the open crate and the loose board to the right
  b.box(far ? 'wall' : 'metal', x1 + .5, x1 + 2.6, 0, 2.05, 326, 326.12, 0x2f78ae, ''); b.box(far ? 'wall' : 'metal', x1 + .6, x1 + 2.2, 0, 1.15, 325.7, 325.8, 0x3a88bc, ''); b.box(rd(far), x1 + .2, Y.x1, 0, 2.6, 329, 331.6, BW, 'b'); tank(b, x1 + 1.2, 2.6, 330.2, .78, 1.55, 0xf0f0ec, far); tank(b, x1 + 3, 2.6, 330.4, .78, 1.5, 0xeeeeea, far); const [c0, c1, d0, d1] = Y.crate; b.box(far ? 'wall' : 'plain', c0, c0 + .08, 0, 1.85, d0, d1, 0xe2e2dd, ''); b.box(far ? 'wall' : 'plain', c0, c1, 0, 1.85, d1 - .08, d1, 0xd9d9d4, ''); b.box(far ? 'wall' : 'plain', c0, c1, 0, 1.85, d0, d0 + .08, 0xe6e6e1, ''); if (far) return;
  for (let i = 0; i < 7; i++) b.box('plain', c0 + .3 + i * .19, c0 + .36 + i * .19, 0, r.r(1.3, 1.75), d0 + .12, d1 - .15, r.pick([0x3f4144, 0xc79a62, 0x8a6a4a, 0xd9d9d4]), ''); sub(b, place(c0 + .8, .42, d0 - .55, .12).multiply(new THREE.Matrix4().makeRotationX(.95)), () => { b.box('plain', -.95, .95, -.62, .62, -.02, .02, 0xeceef0, ''); b.box('plain', -.95, .95, .56, .62, -.04, .04, 0x5a5c5e, ''); });
  for (let i = 0; i < 6; i++) b.box('plain', x1 + 1.1, x1 + 2.2, i * .15, i * .15 + .1, 324.5, 325.4, shade(0x9a7a52, r.r(.8, 1.1)), ''); for (let i = 0; i < 3; i++) b.box('plain', x1 + .55 + i * .16, x1 + .65 + i * .16, 0, r.r(1.1, 1.4), 325.4, 325.5, 0xc9ab7c, ''); for (let i = 0; i < 9; i++) b.box('plain', x0 - 3.4, x0 - .3, .1 + i * .07, .15 + i * .07, 329.4, 330.8, i < 6 ? 0xeae8e2 : 0xc9b08a, '');
}

const pl = plain(WHITE, 6.2), low = plain(0xe2e0da, 0), is = { m: e => e.n[0] < -.9, z: e => e.n[1] < -.9 };
const HERE = { 900: q => is.m(q.e) ? blockA : pl, 902: q => is.m(q.e) ? gym : is.z(q.e) ? gymSide : plain(WHITE, 5), 950: q => is.m(q.e) ? annex : low, 951: q => is.m(q.e) ? kiosk : low, 910: q => is.m(q.e) ? turbo : is.z(q.e) && q.e.m[1] < 465 ? corner : low, 952: q => is.m(q.e) ? fourFront : is.z(q.e) ? fourSide : plain(0xe6eaec, 5), 927: () => two, 922: () => tower, 912: () => canopy, 919: q => is.z(q.e) && q.e.m[1] < 467 ? crossShops : plain(0xdcd5c7, 0), 917: () => plain(0xe2ddd2, 0), 929: () => plain(0xe4e0d6, 0), 915: q => is.z(q.e) && q.len > 60 ? flats : flatsSide, 936: () => college };
/** what is drawn along with a building because it stands before it */
const WITH = { 900: (b, far) => { gravel(b, far); LORRIES.forEach((v, i) => v[2] < 372 && lorry(b, v, far, i)); }, 902: (b, far) => LORRIES.forEach((v, i) => v[2] >= 372 && v[2] < 430 && lorry(b, v, far, i)), 910: (b, far) => { poles(b, far); LORRIES.forEach((v, i) => v[2] >= 430 && lorry(b, v, far, i)); }, 908: shrooq, 936: grounds };
export const FRONT_GLOW = GLOW1;
export const ownWall = (L, q) => HERE[L.id] ? q.len > (L.id === 936 ? .5 : 3) : own1(L, q);
export const isRow = L => !!HERE[L.id] || !!WITH[L.id] || isRow1(L);
export function row(b, L, far = false) { const h = HERE[L.id], w = WITH[L.id]; if (!h && !w) {
    row1(b, L, far);
    if (L.id>=1600) for (const [owner,kind,x,z,len,paint,cab] of northTrucks) if(owner===L.id){
      lorry(b,[kind,x,z,Math.PI/2,len,paint,cab],far,x);
      if(owner===1625||owner===1601){
        const steel=owner===1625?0xd5a044:0x344985;
        b.at(place(x,0,z,Math.PI/2));
        for(const u of [-1.16,1.16]){
          for(let v=-len/2;v<len/2-2;v+=3.3)b.box('metal',u-.07,u+.07,1.1,3.72,v,v+.16,steel,'s');
          b.box('metal',u-.09,u+.09,3.6,3.81,-len/2,len/2-1.9,steel,'s');
        }
        for(let v=-len/2;v<len/2-2;v+=.65)b.box('metal',-1.2,1.2,3.59,3.66,v,v+.13,steel,'s');
      }
      b.at(null);
    }
    return;
  } if (h) for (const q of design(L).E) if (ownWall(L, q)) { b.at(q.M); h(q)(b, L, q, far); b.at(null); } if (w) { b.at(null); w(b, far); b.at(null); } }

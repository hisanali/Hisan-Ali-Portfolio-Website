// Across the big junction on Road 10, outsides only: the grey steel warehouse behind the long flats and its yard, the white building with arched windows, the field of used cars, the long tan shed, the white blocks behind it and the shops along the road.
// The one photograph that shows them is the college's own, from a drone two to four hundred metres away: shapes, windows, colours and heights are read off it, places come from the open map. No board there can be read, so every board is left plain in its own colours; the sides it does not show are plain walls.
import * as THREE from 'three';
import { place } from '../build.js';
import { rng } from '../build-rng.js';
import { ac, pipe } from '../fittings.js';
import { design, shade, tyres } from './houses.js';
import { rod } from './row.js';
import { wall, cut } from './row2.js';
import { drift, carton } from './row3.js';
import { plain } from './row8.js';
import { FRONT_GLOW as GLOW1, ownWall as own1, isRow as isRow1, row as row1, tank, arch, groove, board, shops, lorry, bd, rd } from './row11.js';
import { LORRIES2, CABINS, WALLS2, POLES2 } from './inland.js';
const PI = Math.PI, WHITE = 0xebeeef, STEEL = 0xc3cccf, TAN = 0xbfa98d, world = b => b.at(place(0, 0, 0, 0)), mt = far => far ? 'wall' : 'metal', pl = far => far ? 'wall' : 'plain';

/** steel sheet on a frame: a flat face with its standing ribs */
const steel = (b, n, y0, y1, c, far, z = 0) => { b.face(far ? 'wall' : 'plain', 0, n, y0, y1, z, c); if (!far) for (let x = .5; x < n; x += 1) b.box('plain~', x - .035, x + .035, y0, y1, z - .03, z, shade(c, .93), 'tbn'); };
/** a flat arched window: a wide opening with its upper corners rounded, glass above and a brown panel below */
function seg(b, x, y, w, h, far, lit, low = .55) {
  const u = w / 2, k = .42, y1 = y + h; if (far) { b.face('dark', x - u, x + u, y, y1, -.03, 0x454b4e); if (low) b.face('wall', x - u, x + u, y, y + low, -.04, 0x8f7a68); return; }
  b.box('render', x - u - .1, x + u + .1, y - .1, y, -.08, 0, 0xdfe1e0, 's'); const s = new THREE.Shape([[-u, 0], [u, 0], [u, h - k], [u * .8, h - k * .42], [u * .42, h - k * .08], [0, h], [-u * .42, h - k * .08], [-u * .8, h - k * .42], [-u, h - k]].map(p => new THREE.Vector2(...p))); b.geo('dark', new THREE.ShapeGeometry(s).rotateY(PI), 0x33393c, place(x, y, -.012)); b.pane(x - u + .05, x + u - .05, y + low, y1 - k, -.02, lit ? 1 : 0, x * 7 | 0); if (low) b.box('plain', x - u, x + u, y, y + low, -.03, 0, 0x8f7a68, 's');
  for (const d of [-u / 3, u / 3]) b.box('metal', x + d - .02, x + d + .02, y, y1 - .14, -.045, -.012, 0xb9bcb9, 's'); b.box('metal', x - u, x + u, y + low - .03, y + low + .03, -.045, -.012, 0xb9bcb9, 's');
}
const winds = (b, l, y, w, h, far, r, c = 0x6b7276) => { for (const x of l) { if (!far) b.box('render', x - w / 2 - .08, x + w / 2 + .08, y - .08, y, -.07, 0, 0xe2e3e0, 's'); b.pane(x - w / 2, x + w / 2, y, y + h, -.02, r() < .12 ? 1 : 0, x * 5 | 0); if (!far) { b.box('metal', x - .02, x + .02, y, y + h, -.045, -.02, c, 's'); b.box('metal', x - w / 2, x + w / 2, y + h - .05, y + h, -.045, -.02, c, 's'); } } };
/** the white box of a stair on a roof, in the wall's own measure */
const room = (b, x0, x1, y0, y1, z0, z1, c, far) => { b.box(rd(far), x0, x1, y0, y1, z0, z1, c, 'b'); b.box(rd(far), x0 - .08, x1 + .08, y1, y1 + .12, z0 - .08, z1 + .08, shade(c, .96), ''); };

/* ---- 1005: the warehouse. Its roof is one low gable along the building; the front shows a blue edge under the eave, eight high windows, small vents and two outside stairs ---- */
const WIN5 = [6.5, 13, 20.3, 27.5, 34.5, 41.5, 48, 54.2], RIDGE = 2.5, MID = 541, rise = z => 12.4 + RIDGE * (1 - Math.abs(z - MID) / 18.6);
function shed5(b, L, q, far) {
  const n = q.len, e = q.e, H = L.h, r = rng(1005), R = s => n - s; const C = e.n[0] < -.9 ? shade(STEEL, .9) : STEEL; steel(b, n, 0, H, C, far); b.box(mt(far), 0, n, 0, .5, -.05, 0, 0x9da09e, 's');
  if (e.n[1] < -.9 && n > 50) {
    b.box(mt(far), 0, n, H - .42, H - .02, -.22, 0, 0x2f7397, ''); for (const s of WIN5) { const x = R(s); if (!far) b.box('plain', x - 1.5, x + 1.5, 10.35, 11.3, -.05, 0, 0xc9b18e, 's'); for (const d of [-.95, 0, .95]) b.pane(x + d - .44, x + d + .44, 10.45, 11.2, -.06, r() < .1 ? 1 : 0, s | 0); }
    for (const [s, y] of [[5, 7.6], [10, 7.6], [16.6, 7.5], [31, 7.5], [38, 7.5], [51, 7.6], [10.3, 6.6], [31.4, 6.5]]) b.box('dark', R(s) - .28, R(s) + .28, y, y + .55, -.04, 0, 0x3a4144, 's');
    // the long stair up to a white door, on posts; the short one from it to the roof of the flats
    const stair = (s0, y0, s1, y1) => { const N = far ? 1 : Math.round(Math.abs(y1 - y0) / .2); for (const z of [-1.5, -.3]) { rod(b, mt(far), [R(s0), y0, z], [R(s1), y1, z], .09, 0x6d7674, 4); rod(b, mt(far), [R(s0), y0 + 1, z], [R(s1), y1 + 1, z], .035, 0x7d8684, 4); } if (!far) for (let i = 0; i <= N; i++) { const t = i / N, x = R(s0 + (s1 - s0) * t), y = y0 + (y1 - y0) * t; b.box('metal', x - .15, x + .15, y - .02, y + .02, -1.5, -.3, 0x8a918f, ''); if (i % 5 === 0) for (const z of [-1.5, -.3]) b.cyl('metal', x, y, z, .018, .018, 1, 5, 0x7d8684); } else b.quad('wall', [R(s0), y0, -1.5], [R(s0), y0, -.3], [R(s1), y1, -.3], [R(s1), y1, -1.5], 0x7d8684); };
    stair(9, 1, 22.6, 8.6); const X = R(24.6); b.box(mt(far), X - .9, X + 2, 8.55, 8.65, -1.6, 0, 0x8a918f, ''); b.box(mt(far), X - .9, X + 2, 9.6, 9.66, -1.6, -1.55, 0x7d8684, ''); for (const s of [12, 16.5, 20.5, 22.8, 25.2]) for (const z of [-1.5, -.25]) b.cyl(mt(far), R(s), 0, z, .08, .08, Math.min(8.6, 1 + (s - 9) * .56), far ? 4 : 8, 0x5f6866);
    b.box(rd(far), X - .5, X + .5, 8.65, 10.9, -.08, 0, 0xf0f1ee, 's'); b.box(rd(far), R(44.6) - .5, R(44.6) + .5, 8.4, 10.5, -.08, 0, 0xf0f1ee, 's'); stair(48.4, 6.2, 45.2, 8.4); b.box(mt(far), R(45.6), R(43.6), 8.35, 8.45, -1.6, 0, 0x8a918f, ''); for (const z of [-1.5, -.25]) b.cyl(mt(far), R(44.4), 0, z, .08, .08, 8.4, far ? 4 : 8, 0x5f6866);
    // a white room that reaches over to the flats, brown door in it
    room(b, R(64.4), R(56.8), 6.4, 11.4, -6, 0, WHITE, far); b.box(pl(far), R(58.8), R(57.9), 6.5, 8.7, -6.06, -6, 0x6a4a34, 's');
  }
  if (e.n[0] < -.9) { b.face(rd(far), R(13), R(7), 0, H, -.035, shade(STEEL, .99)); for (const s of [3, 9.6, 16, 24, 32]) for (const d of [-.5, .5]) b.box('dark', R(s) + d - .4, R(s) + d + .4, 11.2, 11.75, -.07, 0, 0x2c4448, 's'); for (const [s, y] of [[5, 6.4], [12, 5.6], [19, 5.4], [27, 8]]) b.box('dark', R(s) - .35, R(s) + .35, y, y + .6, -.06, 0, 0x3a4144, 's'); }
  if (!far && e.n[1] < -.9) for (const s of [3, 30, 52]) pipe(b, R(s), 0, H - .5, 0xaab2b3);
}
function roof5(b, far) {
  world(b); const c = 0x9a938a, m = 'wall', x0 = -881.6, x1 = -810.8, z0 = 522.2, z1 = 560, T = rise; const plane = (a, e, p, q, k) => { const P = (x, z) => [x, T(z), z]; b.quad(m, P(a, q), P(e, q), P(e, p), P(a, p), k); };
  plane(x0, x1, z0, MID, c); plane(x0, x1, MID, z1, shade(c, .92)); plane(x1, -801.6, 533, MID, c); plane(x1, -801.6, MID, 554.2, shade(c, .92));
  const g = (x, a, e, s, k) => { const P = [[x, 12.3, a], [x, T(a), a], [x, T(MID), MID], [x, T(e), e], [x, 12.3, e]]; for (let i = 1; i < 4; i++) { const t = [P[0], P[i], P[i + 1]]; b.quad(m, ...(s ? [t[0], t[1], t[2], t[2]] : [t[0], t[2], t[1], t[1]]), k); } };
  g(-881.3, z0, z1, 0, shade(STEEL, .9)); g(-810.9, z0, z1, 1, STEEL); g(-801.9, 533, 554.2, 1, STEEL); for (const [z, n] of [[533.1, -1], [554, 1]]) { const P = [[-811, 12.3, z], [-801.9, 12.3, z], [-801.9, T(z), z], [-811, T(z), z]]; b.quad(m, ...(n < 0 ? [P[1], P[0], P[3], P[2]] : P), STEEL); }
  if (far) return; rod(b, 'metal', [x0, T(MID) + .03, MID], [-801.6, T(MID) + .03, MID], .09, 0xa8a196, 5); for (const z of [z0, z1]) rod(b, 'metal', [x0, T(z), z], [x1, T(z), z], .07, 0xd6d9d8, 5);
}
/** the yard at its far end, all behind a tan wall: low rooms, a grey flat roof, white tanks in a row */
function yard5(b, far) {
  world(b); const C = 0xb9a590, D = 0xcdbfa9; for (const [a, e, p, q] of [[-890, -889.8, 512, 575], [-890, -882, 512, 512.2]]) b.box(rd(far), a, e, 0, 2.7, p, q, C, 'b'); room(b, -889.4, -883.6, 0, 3.3, 513, 516.4, 0xc4ad95, far); b.box(rd(far), -889.2, -884, 0, 2.6, 518, 533, 0xb9ab9a, 'b'); b.box(mt(far), -889.4, -882.8, 2.6, 2.75, 517.4, 533.6, 0xa9aaa4, ''); room(b, -889.4, -884.2, 0, 3.4, 535.5, 545, D, far); room(b, -889.4, -884.8, 0, 3.2, 546, 556, 0xc2ae99, far); room(b, -889.6, -885.6, 0, 2.9, 558, 566, D, far);
  for (const [z, w] of [[520, 2.6], [524.4, 2.8], [529, 2.8]]) b.box('dark', -884.01, -883.96, .1, 2.2, z, z + w, 0x2f3436, ''); for (const z of [537, 540, 543]) b.box('dark', -884.22, -884.16, 1, 2.2, z - .6, z + .6, 0x3a3f42, ''); for (const z of [548, 551.4]) b.box('dark', -884.82, -884.76, .1, 2.1, z, z + 1, 0x4a3a2e, ''); for (let i = 0; i < 7; i++) tank(b, -887.6, 3.2, 546.8 + i * 1.35, .56, 1.1, 0xf0f1ee, far);
}
/** 1009: a pale flat roof on thin posts, nothing under it but shade and parked parts */
function canopy9(b, L, q, far) { const n = q.len, H = L.h; b.box(mt(far), -.3, n + .3, H - .35, H - .1, -.4, .1, 0xdfe2de, ''); b.face('dark', 0, n, 0, H - .35, 1.4, 0x23282a); for (let i = 0, k = Math.round(n / 4.5); i <= k; i++) { const x = .1 + (n - .2) * i / k; b.cyl(mt(far), x, 0, 0, .07, .07, H - .3, far ? 4 : 8, 0xb9bdb9); } }

/* ---- 1006: the white building with flat arched windows, an L of three floors with its stair towers standing out ---- */
function arches(b, L, q, far) {
  const n = q.len, e = q.e, r = rng(1006 + n | 0), R = s => n - s, H = L.h, c = e.n[0] < -.9 ? 0xd3d8da : 0xedeeec, z = e.n[1] < -.9;
  const bays = z && n > 50 ? [[31.4, 34.8], [35.3, 38.6]] : []; wall(b, L, n, bays.map(([a, e]) => cut(R(e), R(a), 0, 3.5)), c, far); for (const [a, e] of bays) b.face('dark', R(e) - (far ? 0 : 1.6), R(a) + (far ? 0 : 1.6), 0, 3.5, far ? -.03 : .9, 0x2c2826); if (!far) for (const [a, e] of bays) b.box('render', R(e), R(a), 3.45, 3.5, 0, .9, 0xd9d9d5, 's');
  if (n > 50 && z) {
    for (const y of [8, 4.7]) { for (const s of [2.2, 7.6, 12]) seg(b, R(s), y, 1.95, 1.5, far, r() < .15); for (const s of [24, 27.9, 31.8, 35.7, 39.6, 43.5, 47.4, 51.2]) seg(b, R(s), y, 1.85, 1.5, far, r() < .15); seg(b, R(14.7), y, .8, 1.3, far, 0); seg(b, R(21.3), y, 1.1, 1.5, far, 0); winds(b, [R(54)], y, .7, 1.1, far, r); }
    room(b, R(20.2), R(15.7), 0, 15.9, -2.4, 3, 0xf1f2f0, far); for (const y of [13.2, 10.1, 7]) { b.pane(R(16.5) - .3, R(16.5) + .3, y, y + 1.5, -2.43, y === 10.1 ? 1 : 0, y | 0); if (!far) b.box('metal', R(16.5) - .02, R(16.5) + .02, y, y + 1.5, -2.46, -2.43, 0x3f8f9b, 's'); }
    b.box(pl(far), R(15.4), R(12.9), 4, 5.1, -1.4, 0, 0xe4e6e3, ''); if (!far) { ac(b, R(13.8), 7, r); for (const s of [22.8, 38, 53]) ac(b, R(s), 3.9, r); for (const s of [1, 10, 23, 42, 46]) pipe(b, R(s), 0, H - .7, 0xe0e1de); }
    for (const [s, d, k] of [[3, 1.6, .6], [5.2, 2, .6], [7, 1.5, .55], [9.8, 2.2, .7], [12.4, 1.6, .6], [24, 1.6, .5], [27.5, 2.4, .6], [32, 1.8, .66], [35.4, 2, .8], [44, 1.6, .6], [47.2, 2, .7], [50, 1.5, .55], [52, 2.2, .6]]) tank(b, R(s), H - .6, d, k, 1.2, 0xeef0ed, far);
    if (!far) for (const [s, k] of [[22.4, .6], [25.6, 1], [30, .8], [41.5, .7]]) { b.cyl('metal', R(s), H - .6, 1, .03, .03, 1.2, 6, 0x8b8d8e); b.geo('plain', new THREE.SphereGeometry(.55 * k, 14, 5, 0, 6.3, 0, 1.05).rotateX(-2.1), 0xb9bcba, place(R(s), H + .7, 1)); }
  } else if (z && n < 9) { // the stair tower at the far corner
    b.box(rd(far), 0, n, H - .1, 15.2, 0, 7, 0xf1f2f0, 'b'); for (const y of [11.6, 8.2, 4.9]) { b.pane(R(1.2) - .45, R(1.2) + .45, y, y + 1.3, -.03, y === 8.2 ? 1 : 0, y | 0); if (!far) b.box('metal', R(1.2) - .02, R(1.2) + .02, y, y + 1.3, -.06, -.03, 0x3f8f9b, 's'); } if (!far) { b.box('plain', R(6), R(4.6), 0, 2.1, -.05, 0, 0x8a4a34, 's'); ac(b, R(3), 7.4, r); }
  } else if (z && n > 15) { // the end by the road: a low white front with an orange board, a tower at its other end
    seg(b, 3.5, 8.2, 1.9, 1.5, far, 0); b.box(rd(far), 6.4, n + .1, 0, 10, -3, 0, 0xf0f1ef, 'b'); b.box(rd(far), 6.3, n + .2, 10, 10.9, -3.1, -2.9, 0xf4f5f3, ''); b.box(bd(far), n - 2.4, n - .2, 8.3, 10, -3.14, -3.02, 0xd9622a, ''); b.box(bd(far), n - 2.1, n - .5, 9, 9.3, -3.16, -3.14, 0xf2dccb, 's'); b.face('dark', 8, 12, 0, 2.7, -3.03, 0x2a2f31); for (const x of [13.6, 15.6]) b.pane(x, x + 1.2, 1, 2.3, -3.03, 0, x | 0);
  } else if (e.n[0] < -.9) for (const y of [8, 4.7]) for (let x = n > 20 ? 3 : 4.2; x < n - 2; x += n > 20 ? 4.6 : 7) seg(b, x, y, 1.6, 1.5, far, r() < .15); else if (n > 9) { for (const y of [8, 4.7]) for (let x = 2.6; x < n - 1.6; x += 4.4) seg(b, x, y, 1.8, 1.5, far, r() < .15); if (!far) for (let x = 5; x < n; x += 13) pipe(b, x, 0, H - .7, 0xe0e1de); }
  if (e.n[1] < -.9 && n > 3 && n < 7) { room(b, 0, n, 0, 15, -.3, 5.6, 0xf1f2f0, far); arch(b, n / 2, 9.4, .9, 2.1, 0xe2e4e3, far, 0); }
  if (!far) drift(b, n);
}
/** 1011: the round-fronted kiosk before it: an orange band, dark glass in frames, a cream rim */
function kiosk(b, far) {
  world(b); const x = -869, z = 603.5, N = far ? 12 : 32; b.cyl(pl(far), x, 0, z, 4.05, 4.05, 3, N, 0xbd6a34); b.cyl(pl(far), x, .9, z, 4.1, 4.1, .5, N, 0xd09a74); b.cyl('dark', x, 3, z, 3.9, 3.9, 2.6, N, 0x2a2724); b.cyl(pl(far), x, 5.6, z, 4.15, 4.15, .7, N, 0xe3dccb); b.cyl(pl(far), x, 6.28, z, 3.9, 3.9, .04, N, 0xc9c4b8); if (far) return; for (let i = 0; i < 22; i++) { const a = i / 22 * 2 * PI; b.cyl('metal', x + Math.cos(a) * 3.92, 3, z + Math.sin(a) * 3.92, .05, .05, 2.6, 6, 0x7a4a30); } for (const y of [3.02, 4.2]) b.geo('metal', new THREE.TorusGeometry(3.94, .04, 6, 40).rotateX(PI / 2), 0x7a4a30, place(x, y, z)); b.box('dark', x - .6, x + .6, .1, 2.3, z - 4.09, z - 3.9, 0x2b2622, '');
}

/** a car seen from afar: body, glass, roof and the dark of its wheels */
function far_car(b, x, z, a, c, k) { b.at(place(x, 0, z, a)); const h = k ? 1.75 : 1.42; b.box('wall', -.88, .88, .3, .92, -2.2, 2.2, c, 'b'); b.box('dark', -.76, .76, .92, h - .08, k ? -1.9 : -1.5, .95, 0x23292c, 'b'); b.box('wall', -.72, .72, h - .08, h, k ? -1.85 : -1.3, .6, c, ''); b.box('dark', -.89, .89, .02, .42, 1.05, 1.7, 0x17191a, 'tb'); b.box('dark', -.89, .89, .02, .42, -1.7, -1.05, 0x17191a, 'tb'); b.at(null); }
const PAINTS = [0xeceeed, 0xf1f2f0, 0xe4e6e5, 0xdfe2e2, 0x2a2d30, 0x1d2022, 0x8f9496, 0xb9bdbe, 0x2a3a40, 0x3a4650, 0xeceeed, 0x7e2a2a, 0xc9cccc];
/** the packed field of used cars beyond, the scrap under and behind the pale roof, the yellow board over the way in, and what is parked past the building */
function field(b, far) {
  const r = rng(1106); for (let z = 551; z < 634; z += 5.7) for (let x = -930 + Math.max(0, z - 590) * .34; x < -893; x += 2.55) { if (r() < .24 || x > -899 && z > 604 && z < 622) continue; far_car(b, x + r.r(-.3, .3), z + r.r(-.7, .7), r.r(-.12, .12) + (r() < .5 ? PI : 0) + .05, r.pick(PAINTS), r() < .36); }
  for (const [x, z, a, c, k] of [[-797, 700, 1.3, 0xf0f1ef, 1], [-800.6, 695.4, 1.5, 0xeceeed, 1], [-813.8, 695.6, 1.5, 0xe6e8e7, 1], [-838, 699, 1.2, 0x2a2d30, 0], [-852, 705, 1.4, 0xb9bdbe, 0], [-856, 701.6, 1.5, 0x1d2022, 0], [-868, 704, 1.3, 0x2a2d30, 0], [-875, 681, .3, 0xeceeed, 0], [-872, 674, .4, 0x8f9496, 1]]) far_car(b, x, z, a, c, k);
  world(b); b.box('wall', -819.2, -816.8, .5, 2.4, 700.8, 709, 0xe0a22c, ''); rod(b, 'wall', [-818, 2.6, 702], [-818, 4.4, 712.6], .34, 0xe0a22c, 5); // a yellow crane lorry
  for (let z = 586.6; z < 601; z += 2.3) for (let x = -890; x < -874; x += 4.7) { if (x > -878.6 && z > 594) continue; far_car(b, x + r.r(-.6, .6), z + r.r(-.3, .3), PI / 2 + r.r(-.3, .3), r.pick([0x5f6468, 0x3a4044, 0xa9adae, 0x6a4a40, 0xe2e4e2, 0x2a2d30, 0x8f9496]), r() < .3); }
  world(b); for (const [x, z] of [[-887.6, 621.4], [-894.2, 625.6]]) b.cyl('wall', x, 0, z, .12, .12, 3.3, 6, 0x6d7274); b.at(new THREE.Matrix4().makeBasis(new THREE.Vector3(-.845, 0, .535), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-.535, 0, -.845)).setPosition(-890.9, 0, 623.5)); b.box('wall', -3.9, 3.9, 3.1, 5.2, -.1, .1, 0xe3a51c, ''); for (const [u, v, y, h] of [[-3.1, 3.1, 4.35, .36], [-2.9, 2.5, 3.7, .2], [-1.8, 1.6, 3.35, .14]]) for (let x = u, i = 0; x < v; x += .62 + (i++ % 3) * .16) b.box('wall', x, x + .46, y, y + h, .1, .13, 0x2c2a24, ''); b.at(null);
  world(b); for (let x = -880; x < -820; x += 3.4) b.box('wall', x - .09, x + .09, 0, 2.1, 716, 716.2, 0xc9c4b8, 'b'); for (const y of [.5, 1.2, 1.9]) b.box('wall', -880, -820, y, y + .03, 716.08, 716.12, 0xa9a59c, ''); // the fenced plot behind
}

/* ---- 1003 with its lean-to 1051: the long tan shed under a low curved roof ---- */
function shed3(b, L, q, far) {
  const n = q.len, e = q.e, R = s => n - s, r = rng(1003), C = 0xbcb3a4; steel(b, n, 0, L.h, e.n[0] < -.9 ? shade(C, .93) : C, far);
  if (e.n[1] < -.9) { b.face('dark', R(11.4), R(8.6), 0, 3.3, -.04, 0x3a2c26); b.box(pl(far), R(11.6), R(8.4), 3.3, 3.5, -.3, 0, 0xd8d2c4, ''); b.box(bd(far), R(18.3), R(15.9), 4.7, 5.5, -.08, 0, 0x3d76a6, 's'); b.box(bd(far), R(18), R(16.2), 5, 5.2, -.1, -.08, 0xe9edef, 's'); winds(b, [19.4, 21.4, 23.2].map(R), 2.6, .8, .9, far, r); b.box(pl(far), R(24.9), R(24), 0, 2.3, -.05, 0, 0x3f6a78, 's'); b.box(rd(far), R(8), R(0), 0, 3.4, -2.2, 0, 0xe6e4de, 'b'); if (!far) { for (const s of [3, 13]) b.box('metal', R(s) - .3, R(s) + .3, 4.4, 5, -.05, 0, 0x8b8f90, 's'); carton(b, R(13), -.6, .6, .5, .5, .3, r); tyres(b, R(14.6), -.7, 4, r); } }
  if (e.n[0] < -.9) { b.pane(R(n * .97), R(n * .7), 5, 5.8, -.04, 0, 3); b.box(mt(far), R(n * .97), R(n * .1), 5.9, 6, -.08, 0, 0x8b8f90, 's'); for (let s = 3; s < n * .66; s += 3.1) b.pane(R(s) - .9, R(s) + .9, 5.1, 5.7, -.04, 0, s | 0); }
}
function roof3(b, far) { world(b); const x0 = -712, x1 = -685, z0 = 583.6, z1 = 613, N = far ? 6 : 12, Y = i => 6.25 + 2.1 * Math.sin(PI * i / N), X = i => x0 + (x1 - x0) * i / N, c = 0xc6c3ba; for (let i = 0; i < N; i++) { b.quad('wall', [X(i), Y(i), z1], [X(i + 1), Y(i + 1), z1], [X(i + 1), Y(i + 1), z0], [X(i), Y(i), z0], shade(c, 1 + .05 * Math.sin(i * 1.7))); for (const [z, s] of [[z0 + .45, 1], [z1 - .9, 0]]) { const A = [X(i), 6.2, z], B = [X(i + 1), 6.2, z], C = [X(i + 1), Y(i + 1), z], D = [X(i), Y(i), z]; b.quad('wall', ...(s ? [B, A, D, C] : [A, B, C, D]), 0xb4ab9c); } } }
function lean(b, L, q, far) { const n = q.len; wall(b, L, n, [], q.e.n[0] < -.9 ? 0x85695a : 0xdedbd2, far); if (q.e.n[0] < -.9) { b.box(rd(far), 0, n, 2.2, 2.95, -.35, 0, 0xe9e9e4, ''); for (const [s, w, c] of [[4, 3, 0x6b5146], [11, 2.4, 0x3a3532], [19, 3.4, 0x937666], [28, 2.6, 0x3a3532]]) b.box(rd(far), n - s - w, n - s, 0, 2.1, -.03, 0, c, 's'); } if (!far) drift(b, n); }
/** what stands before it: the mesh-sided shelter, tan walls, the gate with a tank over it, two cabins, lorries, poles */
function before(b, far) {
  world(b); const r = rng(1030); for (const [i, [a, e, p, q, h]] of WALLS2.entries()) b.box(rd(far), a, e, 0, h, p, q, i === 2 ? 0x8f6a54 : TAN, 'b'); b.box('dark', -722.6, -719.4, .05, 2, 599.52, 599.6, 0x22262a, ''); for (const x of [-722.8, -719.2]) b.box(rd(far), x - .2, x + .2, 0, 2.6, 599.4, 600, 0x7a5a48, 'b'); b.cyl(mt(far), -718.2, 0, 601.4, .05, .05, 2.6, 5, 0x77787a); b.cyl(mt(far), -719.2, 0, 602.4, .05, .05, 2.6, 5, 0x77787a); tank(b, -718.7, 2.4, 601.9, .75, 1.35, 0xf0f1ee, far);
  const [A, B] = CABINS; b.box(pl(far), A[0], A[1], .15, A[4], A[2], A[3], 0xdcc59c, 'b'); b.box(pl(far), A[0] - .06, A[1] + .06, A[4], A[4] + .08, A[2] - .06, A[3] + .06, 0xe9dcc0, ''); b.box('dark', A[0] - .02, A[0] + .01, .3, 2.2, A[2] + .5, A[2] + 1.4, 0x3a3a38, ''); b.box('dark', -729.4, -728.2, 1.1, 2, A[2] - .02, A[2], 0x3c4448, ''); b.box(pl(far), B[0], B[1], .15, B[4], B[2], B[3], 0xe6ecee, 'b'); b.box(pl(far), B[0] - .1, B[1] + .1, B[4], B[4] + .1, B[2] - .1, B[3] + .1, 0x86bcd6, ''); b.box('dark', B[0] - .02, B[0], .3, 2.2, B[2] + .5, B[2] + 1.4, 0x33393c, ''); if (!far) for (let x = A[0] + .3; x < A[1]; x += .32) b.box('plain~', x - .05, x + .05, .2, A[4], A[2] - .03, A[2], 0xcfb78d, 'tb');
  LORRIES2.forEach((v, i) => lorry(b, v, far, 40 + i)); for (const [i, [x, z]] of POLES2.entries()) { b.cyl(far ? 'wall' : 'plain', x, 0, z, .15, .1, 8.4, far ? 5 : 10, 0x54504a); if (i > 3) { b.box(mt(far), x - .6, x + .6, 8, 8.12, z - .1, z + .1, 0x8b8f90, ''); } else for (const y of [7.5, 8.1]) b.box(far ? 'wall' : 'plain', x - .9, x + .9, y, y + .1, z - .05, z + .05, 0x4f4032, ''); }
}
function shelter(b, L, q, far) { const n = q.len, H = L.h; b.face(far ? 'wall' : 'plain', 0, n, .2, H - .5, .02, 0x49604e); for (let x = .1; x <= n; x += n / 3 - .07) b.cyl(mt(far), x, 0, 0, .06, .06, H, far ? 4 : 8, 0xb9bdb9); b.box(pl(far), -.3, n + .3, H - .14, H + .02, -.35, .1, 0xe2e0d8, ''); }

/* ---- 1007 and 1050: a low white block of two floors with a row of small windows; the taller one behind with its deep galleries ---- */
function white7(b, L, q, far) {
  const n = q.len, e = q.e, r = rng(1007), R = s => n - s, z = e.n[1] < -.9; wall(b, L, n, [], e.n[0] < -.9 ? 0xcfd3d3 : 0xeff0ee, far); if (z) { for (let i = 0; i < 10; i++) winds(b, [R(1.2 + i * 1.44)], 3.9, .72, 1.05, far, r, 0x9a9d9c); b.box(rd(far), 0, n, 3.25, 3.4, -.5, 0, 0xe4e4df, ''); b.box(rd(far), 0, n, 0, 2.3, -.04, 0, 0x8a6a56, 's'); for (const s of [3, 8.4, 12.6]) b.face('dark', R(s) - .9, R(s) + .9, 0, 2.1, -.05, 0x2c2826); } else if (e.n[0] < -.9) winds(b, [R(3), R(7.6)], 4, .8, 1, far, r);
  else winds(b, [n * .3, n * .7], 4, .8, 1, far, r); if (!far) { if (z) for (const s of [4.9, 10.6]) ac(b, R(s), 5.3, r); drift(b, n); }
}
function gallery(b, L, q, far) {
  const n = q.len, e = q.e, r = rng(1050), R = s => n - s, H = L.h, G = 0xa79c90; if (e.n[1] < -.9) {
    wall(b, L, n, [], G, far); b.box(rd(far), 0, n, H - 1.2, H + .05, -.25, 0, 0x8d847b, ''); for (const y of [6.6, 3.4]) { b.box(rd(far), 0, n, y - .3, y, -.9, 0, 0xc9c5bd, ''); b.face('dark', 0, n - 3.6, y, y + 2.5, -.02, 0x3a3a3a); for (let i = 0; i < 6; i++) { const x = R(5.4 + i * 2.35); b.box(rd(far), x - .55, x + .55, y, y + 2.5, -.14, 0, 0xe9eae7, 's'); if (i < 5) b.pane(x - 1.6, x - .75, y + .5, y + 2, -.05, r() < .2 ? 1 : 0, i); } b.box(rd(far), 0, n - 3.6, y, y + .8, -.9, -.82, 0xb9b2a8, ''); }
    for (const y of [3.4, 6.6]) b.box(rd(far), .1, 3.4, y - .2, y + 1, -1.5, 0, 0xf0f1ef, ''); b.face('dark', 1, n - 1, 0, 2.7, -.03, 0x2b2a28); room(b, R(9), R(4), H - .4, H + 2.6, 4, 9, 0xe9ebea, far); for (const x of [4, 6]) tank(b, x, H - .5, 4, .6, 1.2, 0xf0f1ee, far);
  } else if (e.n[0] < -.9) { wall(b, L, n, [], 0xaab4b9, far); winds(b, [R(4), R(9.4)], 7.2, .75, 1.3, far, r, 0xe2e4e2); winds(b, [R(4), R(9.4)], 4, .75, 1.3, far, r, 0xe2e4e2); if (far) b.box('wall', R(15), R(14.4), 0, H, -.16, 0, 0xe6e8e7, 's'); else { pipe(b, R(14.3), 0, H, 0xe6e8e7); pipe(b, R(14.8), 0, H, 0xe6e8e7); } } else { wall(b, L, n, [], G, far); winds(b, [n * .25, n * .6], 7, .8, 1.2, far, r); }
}

/* ---- 1008, 1010 and 1012: the shops along the road: dark glass under a long dark teal board, then a maroon one over a white awning ---- */
function teal8(b, L, q, far) {
  const n = q.len, e = q.e, r = rng(1008), R = s => n - s, H = L.h; if (e.n[0] < -.9) {
    const O = []; for (let i = 0; i < 5; i++) O.push([R(.5 + (i + 1) * 4.05), R(.8 + i * 4.05), 3]); shops(b, L, n, O.map(([a, e, y]) => cut(a, e, 0, y)), O, 0xdfe2e1, far, r); board(b, .1, R(.2), 3.2, 5, .32, 0x2b5f68, far, 0x4f8790); for (const [a, e, c] of [[1, 5.4, 0x3b7f89], [6, 11.4, 0x24525b], [12.2, 18, 0x35717a]]) b.box(bd(far), R(e), R(a), 3.5, 4.5, -.35, -.33, c, 's'); for (let i = 0; i <= 5; i++) b.cyl(pl(far), R(.65 + i * 4.05), 0, -.9, .11, .11, 3.1, far ? 5 : 12, 0xe9ecea); b.box(mt(far), 0, n, 3.05, 3.2, -1.2, 0, 0x46686e, '');
    room(b, R(16.6), R(10.4), H - .5, 9.3, 6.4, 12, 0xeef0ee, far); room(b, R(22), R(18), H - .5, 10.1, 7.4, 13, 0xe9ebe9, far); for (const [s, d] of [[11.4, 8], [13, 9.4], [15, 8.2]]) tank(b, R(s), 9.4, d, .55, 1.15, 0xf0f1ee, far); tank(b, R(19.4), 10.2, 9, .7, 1.4, 0xf0f1ee, far); if (!far) { for (let i = 0; i < 5; i++) carton(b, R(7 + i * .6), -.5, .5, .42, .4, r.r(-.3, .3), r); for (const s of [4, 9]) ac(b, R(s), H - .1, r); drift(b, n); }
  } else if (e.n[1] < -.9) { wall(b, L, n, [], 0xe3e4e0, far); groove(b, n, 3.2, 0xe3e4e0, far); room(b, 7.6, 11.8, H - .5, 8.5, .1, 5, 0xeff0ee, far); b.pane(10, 10.7, 6.5, 7.7, .07, 0, 4); if (!far) b.geo('dark', new THREE.CircleGeometry(.42, 18).rotateY(PI), 0x6f7a7e, place(8.8, 7, .08)); b.box(rd(far), 13, n - 4, H - .5, 7.4, 6, 12, 0xbdb8ae, 'b'); if (!far) drift(b, n); } else plain(0xdcdcd6, 0)(b, L, q, far);
}
function maroon(b, L, q, far) {
  const n = q.len, e = q.e, r = rng(1010), R = s => n - s, H = L.h; if (!(e.n[0] < -.9 && n > 15)) { wall(b, L, n, [], 0xe2d4bc, far); return; }
  const O = [[1, 2.2, 2.2], [4, 7.8, 2.7], [8.1, 12, 2.7], [12.3, 16, 2.7], [16.3, 18.8, 2.7], [19.2, 20.9, 2.5], [21.4, 23.1, 2.5]].map(([a, e, y]) => [R(e), R(a), y]); shops(b, L, n, O.map(([a, e, y]) => cut(a, e, 0, y)), O, 0xe6dac4, far, r, [0]); board(b, R(18.9), R(3.4), 3.1, 4.75, .3, 0x5a3340, far, 0x7d5260); board(b, R(23.4), R(20), 4.2, 5.3, .3, 0x2a7f86, far, 0xbcd6d8); b.quad(pl(far), [R(18.9), 2.72, -1.7], [R(3.6), 2.72, -1.7], [R(3.6), 3.08, -.02], [R(18.9), 3.08, -.02], 0xf0efea); b.quad(pl(far), [R(3.6), 2.7, -1.7], [R(18.9), 2.7, -1.7], [R(18.9), 3.05, -.02], [R(3.6), 3.05, -.02], 0xc9c8c2); b.box(pl(far), R(18.9), R(3.6), 2.5, 2.72, -1.73, -1.68, 0xe6e5df, '');
  for (const s of [20, 23.3]) b.cyl(pl(far), R(s), 0, -1.1, .12, .12, 4.3, far ? 5 : 12, 0xe4e6e3); for (const [s, d, w, h, c] of [[5, 3, 2.6, 1.1, 0xe6e4dd], [9, 4.4, 3, 1.8, 0xcfc6b6], [12.5, 2.6, 1.4, 1, 0xf0f0ec], [15.5, 4, 2.4, 1.3, 0xe2ddd2], [19, 5, 3.4, .9, 0xf2f2ee]]) b.box(rd(far), R(s) - w / 2, R(s) + w / 2, H - .5, H + h, d, d + 2.2, c, 'b'); for (const s of [7, 10.9, 17.4]) tank(b, R(s), H - .5, 6.4, .5, 1, 0xf0f1ee, far); if (!far) drift(b, n);
}
/** a soft shape: a rectangle below drawn in to a smaller one above; each is [half width, back, front, height] */
const hump = (b, m, [w, a, e, y], [W, A, E, Y], c) => { const p = [[-w, y, a], [w, y, a], [w, y, e], [-w, y, e]], q = [[-W, Y, A], [W, Y, A], [W, Y, E], [-W, Y, E]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; b.quad(m, p[j], p[i], q[i], q[j], shade(c, i % 2 ? .94 : 1)); } b.quad(m, q[0], q[3], q[2], q[1], c); };
/** the car under a red cover and the turquoise box at the far end of them; the dark advertising board on the roof of the white shed beyond */
function loose(b, far) {
  b.at(place(-728.6, 0, 648, 1.5)); hump(b, far ? 'wall' : 'fabric', [.97, -2.3, 2.3, .06], [.9, -2.15, 2.1, .9], 0xb32a38); hump(b, far ? 'wall' : 'fabric', [.9, -1.75, 1.3, .9], [.62, -1.05, .5, 1.42], 0xab2634); b.at(place(-728, 0, 657.4, .1)); b.box(pl(far), -.72, .72, .12, 2.2, -.7, .7, 0x3f94a0, 'b'); b.box(pl(far), -.78, .78, 2.2, 2.3, -.76, .76, 0xd9dedc, ''); if (!far) { b.box('plain', -.8, .8, 0, .12, -.78, .78, 0x8a8f8e, 'b'); for (const x of [-.72, 0, .72]) for (const z of [-.72, .72]) b.box('plain', x - .03, x + .03, .12, 2.2, z - .03, z + .03, 0x2f7680, 'tb'); for (const x of [-.74, .74]) { b.box('plain', x - .02, x + .02, .25, 2.05, -.42, .42, 0x35818c, ''); b.box('metal', x - .05, x + .05, 1, 1.14, .28, .33, 0xc9ccca, ''); } } world(b);
  for (const [x, z] of [[-733.2, 678.4], [-738.2, 677.7]]) b.cyl(mt(far), x, 0, z, .17, .17, 7.2, far ? 5 : 10, 0x6b7072); b.box(mt(far), -739.4, -732.4, 7, 10.8, 678.4, 678.7, 0x274f58, ''); b.box(mt(far), -739.5, -732.3, 6.95, 7.1, 678.35, 678.75, 0x8b9294, ''); b.box(mt(far), -739.5, -732.3, 10.75, 10.9, 678.35, 678.75, 0x8b9294, '');
}

/* ---- further back ---- */
function white15(b, L, q, far) {
  const n = q.len, e = q.e, r = rng(1015 + n | 0), R = s => n - s; wall(b, L, n, [], e.n[0] < -.9 ? 0xd2d8da : 0xeef0ef, far); if (n < 4) return; for (const y of [7, 4.2]) for (let s = 1.6; s < n - 1; s += 2.25) winds(b, [R(s)], y, .8, .95, far, r); b.box(rd(far), 0, n, 0, 2.9, -.05, 0, 0xa98a6c, 's'); for (let s = 2.4; s < n - 2; s += 5) b.face('dark', R(s) - 1.3, R(s) + 1.3, 0, 2.4, -.07, 0x2b2826); if (e.n[1] < -.9 && n > 12) { b.box(bd(far), R(7), R(4.6), 3.1, 3.7, -.1, -.05, 0x2f6fa8, 's'); room(b, R(7.4), R(3), L.h - .4, 12.2, 3, 7, 0xeef0ef, far); room(b, R(5), 0, 0, 12.9, 30, 37.8, 0xf1f2f1, far); tank(b, R(10), L.h - .5, 4, .6, 1.2, 0xf0f1ee, far); } if (!far) drift(b, n);
}
/** 915's court and the low strip behind it: a grey flat roof with a few white rooms, well under the flats round it */
function court(b, far) { world(b); for (const [a, e, p, q] of [[-874, -819.2, 479.6, 495], [-874, -838, 495, 508]]) b.box('wall', a, e, 5.2, 5.3, p, q, 0x9d9d98, ''); b.box('wall', -838, -821, 7, 7.25, 498, 515, 0xf0f0ec, ''); b.box('wall', -836, -823, 4.2, 7, 500, 513, 0xdeded8, 'tb'); for (const [x, z] of [[-846, 503], [-852, 499], [-861, 504]]) tank(b, x, 5.3, z, .6, 1.2, 0xf0f1ee, far); }
/** 1023: white, two floors, a long row of square windows over a brown wall */
function white23(b, L, q, far) { const n = q.len, r = rng(1023 + n | 0); wall(b, L, n, [], 0xeceeed, far); for (let x = 1.6; x < n - 1; x += 2.3) winds(b, [x], 4.6, 1, 1.05, far, r); b.box(rd(far), 0, n, 0, 2.8, -.05, 0, 0x8f705a, 's'); for (let x = 3; x < n - 2; x += 5.4) b.face('dark', x - 1.2, x + 1.2, 0, 2.4, -.07, 0x2b2826); }
/** 1014: a cream end wall, a long dark-fronted row turned to the road, a white block of two floors over its far half */
function cream14(b, L, q, far) {
  const n = q.len, e = q.e, r = rng(1014 + n | 0), R = s => n - s; if (e.n[0] < -.9) { const O = []; for (let i = 0; i < 5; i++) O.push([R(4.2 + i * 4.2), R(.5 + i * 4.2), 3]); shops(b, L, n, O.map(([a, e, y]) => cut(a, e, 0, y)), O, 0x4c6a6e, far, r); board(b, .2, R(.2), 3.15, 4.5, .4, 0x274f58, far, 0x47757d); room(b, R(20), R(11.6), 0, 7.9, 1.2, 9, 0xeff0ee, far); for (const s of [13.4, 17.6]) b.pane(R(s) - .5, R(s) + .5, 5.6, 6.9, 1.17, 0, s | 0); }
  else { wall(b, L, n, [], 0xe9ddc9, far); if (e.n[1] < -.9) { b.box(rd(far), 0, n * .52, 0, 3.6, -.05, 0, 0x49666b, 's'); b.box(rd(far), n * .52, n, 0, .6, -.06, 0, 0xb5906e, 's'); } } if (!far) drift(b, n);
}

const back = (c, up = 0) => plain(c, up);
const HERE = { 1005: shed5, 1006: arches, 1003: shed3, 1051: lean, 1007: white7, 1050: gallery, 1008: teal8, 1010: maroon, 1012: back(0xe0ddd4), 1015: white15, 1021: back(0xc2ae94), 1053: back(0xd9d9d4), 1023: white23, 1014: cream14, 1009: canopy9, 1002: shelter, 1011: () => {} };
/** drawn along with a building because it stands by it */
const WITH = { 1005: (b, far) => { roof5(b, far); yard5(b, far); }, 1006: field, 1011: kiosk, 1003: (b, far) => { roof3(b, far); before(b, far); }, 1010: loose, 1053: court };
export const FRONT_GLOW = GLOW1;
export const ownWall = (L, q) => HERE[L.id] ? q.len > (L.id === 1011 ? .5 : 2) : own1(L, q);
export const isRow = L => !!HERE[L.id] || !!WITH[L.id] || isRow1(L);
export function row(b, L, far = false) { const h = HERE[L.id], w = WITH[L.id]; if (!h && !w) return row1(b, L, far); if (h) for (const q of design(L).E) if (ownWall(L, q)) { b.at(q.M); h(b, L, q, far); b.at(null); } if (w) { b.at(null); w(b, far); b.at(null); } }

// Further inland along Road 10, outsides only, from the shops past the big junction to the next cross road: the cream shop with its steel shed and roof hoarding, the white block with glass fronts, the long grey block, the one with the deep grid, and across the road a walled lot, a cream house, a long row of shops and a steel shed.
// Seen only in the college's drone photograph, from five to eight hundred metres: shapes, panels, windows, colours and heights are read off it, places come from the open map. No board there can be read, so every board is left plain in its own colours; the sides it does not show are plain walls.
import * as THREE from 'three';
import { place } from '../build.js';
import { rng } from '../build-rng.js';
import { ac, pipe } from '../fittings.js';
import { design, shade, tyres } from './houses.js';
import { rod } from './row.js';
import { wall, cut } from './row2.js';
import { drift, carton } from './row3.js';
import { tank, groove, board, shops, lorry, bd, rd } from './row11.js';
import { FRONT_GLOW as GLOW1, ownWall as own1, isRow as isRow1, row as row1, steel, room, far_car, back, world } from './row12.js';
import { DEPOT_TRUCKS, LORRIES3, THINGS, SAPLINGS, POLES3, LOT } from './inland.js';
const mt = far => far ? 'wall' : 'metal', pl = far => far ? 'wall' : 'plain', front = e => e.n[1] < -.9, road = e => e.n[0] < -.9;
/** one window on a wall or on a panel standing `z` off it: glass, a thin frame, a sill */
const W = (b, x, y, w, h, z, far, f = 0xc9ccca, lit = 0) => { if (far) z -= .07; b.pane(x - w / 2, x + w / 2, y, y + h, z - .012, lit, Math.abs(x * 5 | 0)); if (far) return; for (const [a, e, p, q] of [[x - w / 2, x + w / 2, y + h - .05, y + h], [x - w / 2, x + w / 2, y, y + .05], [x - w / 2, x - w / 2 + .05, y, y + h], [x + w / 2 - .05, x + w / 2, y, y + h], [x - .02, x + .02, y, y + h]]) b.box('metal', a, e, p, q, z - .045, z - .012, f, 's'); b.box('render', x - w / 2 - .07, x + w / 2 + .07, y - .08, y, z - .08, z, 0xd9dad6, 's'); };
const roofing = (b, l, H, far) => { for (const [x, z, k] of l) tank(b, x, H - .5, z, k, k * 2, 0xeef0ed, far); };

/* ---- 1018: the cream shop on the corner of a steel shed, dark glass along the road, and the hoarding on its roof ---- */
function shop18(b, L, q, far) {
  const n = q.len, e = q.e, H = L.h, R = s => n - s, r = rng(1018);
  if (front(e) && n > 18) { steel(b, n, 2.1, H, 0xa9bec0, far); b.box(rd(far), 0, n, 0, 2.1, -.06, .02, 0xb39c82, 's'); b.box(mt(far), 0, n, H - .12, H + .06, -.1, .1, 0xc3d2d2, ''); b.box('dark', .1, 1.6, 0, 2.5, -.08, -.05, 0x1d2022, 's'); b.box(rd(far), 1.6, 9, 0, 2.3, -.14, -.05, 0xc49c80, 'bs'); return; }
  if (front(e)) { wall(b, L, n, [], 0xe4e0cc, far); b.box(pl(far), R(1.5), R(.8), 0, 2, -.05, 0, 0x5a4234, 's'); b.box(rd(far), R(6.6), R(-.1), 0, 1.15, -1.5, -1.3, 0xc9a083, 'b'); if (!far) { groove(b, n, 4.3, 0xe4e0cc, far); ac(b, R(9.4), 3, r); pipe(b, R(.4), 0, H - .4, 0xd6d1bd); drift(b, n); } return; }
  if (!road(e)) { back(0xcfc8b8)(b, L, q, far); return; } if (n < 6) { wall(b, L, n, [], 0xbab4a4, far); return; }
  const O = [[.5, 3.7], [4, 7.2], [7.5, 10.7], [11, 14.2], [14.5, 17.4]].map(([a, c]) => [R(c), R(a), 3]); shops(b, L, n, O.map(([a, c, y]) => cut(a, c, 0, y)), O, 0xd2d3cb, far, r); board(b, R(18.6), R(.05), 3.05, 4.35, .32, 0x24444f, far, 0x47707b); for (const [a, c, k] of [[.6, 6, 0x2f5d69], [6.6, 12, 0x1f3b45], [12.6, 18, 0x33616c]]) b.box(bd(far), R(c), R(a), 3.3, 4.1, -.35, -.33, k, 's'); b.box(pl(far), R(18.4), R(17.2), .1, 2.3, -.5, -.1, 0xb9542c, ''); if (!far) { carton(b, R(16.6), -.5, .6, .5, .5, .2, r); tyres(b, R(9), -.6, 4, r); drift(b, n); }
}
/** two dark panels one over the other on a steel frame, a narrow white panel beside them, and a few things on the roofs */
function hoarding(b, far) {
  world(b); const a = [-705.5, 710], c = [-715.2, 703.5], l = Math.hypot(c[0] - a[0], c[1] - a[1]), d = [(c[0] - a[0]) / l, (c[1] - a[1]) / l], P = (t, y, o = 0) => [a[0] + d[0] * t + d[1] * o, y, a[1] + d[1] * t - d[0] * o], m = mt(far);
  for (const t of [.3, l / 2, l - .3]) { rod(b, m, P(t, 4.4), P(t, 8.7), .09, 0x4a5356, 5); rod(b, m, P(t, 4.4, 2), P(t, 7.6), .06, 0x4a5356, 4); } for (const y of [5.1, 5.6]) rod(b, m, P(0, y), P(l, y), .06, 0x4a5356, 4);
  for (const s of [1, -1]) { const A = s > 0 ? [0, l] : [l, 0], o = -s * .12, k = s > 0 ? 0x2c565c : 0x6d7678; b.quad(s > 0 ? bd(far) : pl(far), P(A[0], 5.7, o), P(A[1], 5.7, o), P(A[1], 8.7, o), P(A[0], 8.7, o), k); b.quad(pl(far), P(A[1] * .6 + (s < 0 ? l * .0 : 0), 4.7, o), P(A[0] * .6, 4.7, o), P(A[0] * .6, 5.5, o), P(A[1] * .6, 5.5, o), 0x8ba0a2); }
  b.box(pl(far), -706.6, -705.4, 4.6, 8.9, 711, 711.3, 0xe9e9e2, ''); b.box(mt(far), -706.5, -705.5, 8.9, 9.5, 711, 711.3, 0x6b5a48, ''); b.box(rd(far), -707.6, -705.9, 4.6, 5.5, 705.6, 706.8, 0xe6e8e4, 'b'); for (const [x, z, k] of [[-709.4, 701.8, .45], [-711.6, 702.2, .45]]) tank(b, x, 4.4, z, k, .8, 0xf0f1ee, far);
  b.box('wall', -700, -681, 4.96, 5.05, 698, 720, 0x8e9a9b, 'b'); b.box('wall', -715, -701, 4.9, 5.3, 720.6, 721.2, 0xe6e0cd, '');
}

/* ---- 1100: a white block of two floors at the corner of a low row, dark glass behind a frame, then a dark board over shade ---- */
function glass0(b, L, q, far) {
  const n = q.len, e = q.e, R = s => n - s, r = rng(1100), H = L.h, C = 0xedefee;
  if (front(e) && e.m[0] < -710) {
    wall(b, L, n, [cut(.6, 2.3, 0, 2.2), cut(3, 4.9, 0, 2.2)], C, far); b.face('dark', .6, 2.3, 0, 2.2, far ? -.03 : .5, 0x24282a); b.face('dark', 3, 4.9, 0, 2.2, far ? -.03 : .5, 0x24282a); b.box(rd(far), 0, 7.4, H - .1, 7.6, 0, 8, C, 'b'); b.box(rd(far), -.06, 7.46, 7.6, 7.72, -.06, 8.06, 0xf3f4f2, ''); W(b, 6.4, 5.2, .55, 1.4, 0, far); W(b, 2.6, 3.35, 2.1, .85, 0, far); if (!far) { ac(b, 5.2, 3.4, r); pipe(b, 7.2, 0, H, 0xdfe1df); drift(b, n); }
  } else if (road(e) && n > 30) {
    wall(b, L, n, [cut(R(13.2), R(7.8), 0, 3.5)], 0x5b6a6c, far); b.face('dark', R(13.2), R(7.8), 0, 3.5, far ? -.03 : .5, 0x1f2a2d); b.box(rd(far), R(7.4), n + .02, 0, H + .05, -.06, 0, C, 's'); b.box(bd(far), R(13.6), R(7.5), 3.5, H + .1, -.3, 0, 0x2a5157, 's'); for (const s of [8.4, 12.6]) b.cyl(pl(far), R(s), 0, -1.7, .1, .1, 3.1, far ? 5 : 10, 0xaebcbd); b.box(pl(far), R(12.8), R(8.2), 2.9, 3.15, -1.85, -.3, 0x7d9496, ''); for (const s of [9.6, 11.4]) b.box('metal', R(s) - .04, R(s) + .04, 0, 3.4, -.05, 0, 0x6c8285, 's');
    b.box(rd(far), .1, R(14), H - .9, H + .1, -.55, 0, 0x8b9090, ''); for (let i = 0; i < 5; i++) { const s = 15 + i * 4.2; b.face('dark', R(s + 3.5), R(s), 0, 3.1, -.04, i % 2 ? 0x1f3a40 : 0x22292b); if (!far) for (const u of [0, 1.15, 2.3, 3.5]) b.box('metal', R(s + u) - .03, R(s + u) + .03, 0, 3.1, -.09, -.04, 0x4f6a6e, 's'); } if (!far) { tyres(b, R(19), -.8, 5, r); tyres(b, R(24), -.9, 3, r); carton(b, R(30), -.7, .7, .5, .5, .4, r); drift(b, n); }
  } else back(0xd6d6d0)(b, L, q, far);
}

/* ---- 1103: the long grey block: three floors, white walls with grey panels, and small windows in pairs and rows ---- */
const WHITE = 0xe6e6de, GREY = 0x8d8d93;
const PAN = [[1.2, 6], [12.3, 17.2], [21.2, 31.9], [35.3, 40.3], [41.7, 46.8]], WIN = [1.9, 5, 13.1, 16.3, 22.2, 23.5, 24.6, 25.8, 27.1, 28.3, 29.7, 31.1, 36.3, 39.4, 42.8, 45.8];
function grey3(b, L, q, far) {
  const n = q.len, e = q.e, H = L.h, R = s => n - s, r = rng(1103), bar = (s0, s1, y0, y1, z, c) => b.box(rd(far), R(s1), R(s0), y0, y1, z, 0, c, 's');
  if (!front(e) && !road(e)) { back(0xd6d6d0, 3)(b, L, q, far); return; }
  if (front(e)) {
    const O = [[7.4, 10.8, 3], [11.4, 15, 2.9], [15.4, 19, 2.9], [19.4, 23, 2.9], [23.4, 26.8, 2.9], [27.2, 30.2, 2.9], [30.6, 33.6, 2.9], [34, 36.8, 2.8], [37.4, 40.4, 2.9], [42, 46.2, 2.7], [48, 52.4, 2.7]], A = O.map(([a, c, y]) => [R(c), R(a), y]); shops(b, L, n, A.map(([a, c, y]) => cut(a, c, 0, y)), A, WHITE, far, r, [1, 2, 3, 4, 5, 6, 9, 10]);
    for (const [a, c] of PAN) bar(a, c, 4.25, H - .5, -.05, GREY); bar(1.2, 6, 0, 4.25, -.06, 0xa9c0bd); for (const [a, c] of [[1.8, 3.2], [4, 5.6]]) b.box('dark', R(c), R(a), 1.5, 2.9, -.09, -.06, 0x1f4a52, 's');
    for (const y of [5.5, 8.95]) { for (const s of WIN) W(b, R(s), y, s > 21 && s < 32 ? .72 : .9, 1.35, -.05, far, 0x6e7276, r() < .08 ? 1 : 0); for (const s of [49.3, 51.1]) W(b, R(s), y, 1.05, 1.3, -.05, far, 0x5f8a8e); }
    bar(46.9, n, 3.9, H, -.05, 0xe9e4d4); bar(47.6, n - .5, 11, H - .3, -.08, 0xb9a79a); bar(46.9, n, 10.75, 10.95, -.12, 0xf0e9d4);
    for (const [a, c, k] of [[11.2, 30.4, 0x9ba19e], [42, 46.4, 0x9fa6aa], [48, 52.6, 0x9fa6aa]]) b.box(pl(far), R(c), R(a), 2.95, 3.35, -.5, 0, k, 's'); bar(7.3, 11, 2.7, 3.6, -.12, 0x7a5a48); b.box(bd(far), R(30.4), R(27.2), 2.3, 3.3, -.56, -.5, 0x8d8378, ''); b.box(pl(far), R(37), R(33.9), 2.5, 3.3, -1, 0, 0x4d5355, ''); for (const s of [47.1, 41]) bar(s - .6, s + .6, 0, 4, -.16, s > 45 ? 0xe9d3b0 : 0xeeeeea);
    for (const [a, c] of [[42, 46.3], [48.1, 52.5]]) b.box(bd(far), R(c), R(a), 3.4, 3.95, -.14, 0, 0x8f9aa2, 's');
    if (!far) { for (const y of [7.72, 11.2]) b.box('dark', 0, n, y - .03, y + .03, -.062, 0, 0xa9a9a2, 'stb'); for (const s of [7.6, 20.9, 34.6]) pipe(b, R(s), 3.5, H - .6, 0xb9b6ac); for (const s of [9, 19.6, 33, 35]) ac(b, R(s), s > 30 ? 8 : 4.6, r); for (const s of [18, 25, 33.8, 44]) carton(b, R(s), -.7, .6, .45, .5, r.r(-.4, .4), r); drift(b, n); }
    for (const [s, d, w, h, c] of [[30, 2, 20, 1.3, 0xe9ddc0], [34, 1.2, 1.6, 1.7, 0xeef0ee], [51, 1, 1.8, 1, 0xeef0ee]]) b.box(rd(far), R(s + w / 2), R(s - w / 2), H - .5, H + h, d, d + 4, c, 'b'); roofing(b, [[R(12), 2.4, .6], [R(15), 3, .6], [R(44), 2.4, .55]], H, far);
  } else {
    const c = 0xb9c3c4, g = 0x6b767b, O = [[1, 5], [5.6, 9.6], [10.2, 14.2], [14.8, 18.8], [19.4, 23.4], [24, 28], [28.6, 32.6]].map(([a, e]) => [R(e), R(a), 3.1]); shops(b, L, n, O.map(([a, e, y]) => cut(a, e, 0, y)), O, c, far, r);
    for (const [a, e] of [[.7, 6.2], [9, 20.8], [24.4, 28.6]]) bar(a, e, 4.25, H - .5, -.05, g); for (const y of [5.5, 8.95]) for (const s of [1.7, 3.9, 10.2, 11.6, 13, 14.4, 15.8, 17.2, 18.6, 25.6, 27.4]) W(b, R(s), y, .8, 1.35, -.05, far, 0x5d666a, r() < .1 ? 1 : 0); board(b, .4, R(.4), 3.2, 4.1, .3, 0x2b474e, far, 0x4b6a71); if (!far) { for (const y of [7.72, 11.2]) b.box('dark', 0, n, y - .03, y + .03, -.062, 0, 0x8d9797, 'stb'); tyres(b, R(7), -.7, 4, r); carton(b, R(20), -.7, .6, .5, .5, .3, r); drift(b, n); }
  }
}

/* ---- 1108: two floors of tall dark openings between white fins that taper to a point, over a dark ground floor ---- */
function grid8(b, L, q, far) {
  const n = q.len, e = q.e, H = L.h, R = s => n - s, r = rng(1108), C = 0xa9a79f; if (!road(e) || n < 10) { back(front(e) ? 0xd9dbd6 : 0xbcbab1, 3)(b, L, q, far); return; }
  wall(b, L, n, [cut(.9, n - .9, 0, 4)], C, far); b.face('dark', .9, n - .9, 0, 4, far ? -.03 : 1.6, 0x1f2c30); const N = 7, p = (n - 1.6) / N;
  for (const y of [5, 8.5]) for (let i = 0; i < N; i++) { const x = .8 + p * (i + .5), w = p / 2 - .5; b.box('dark', x - w, x + w, y, y + 2.75, -.03, 0, 0x6a7072, 's'); b.pane(x - w + .15, x + w - .15, y + .15, y + 2.6, -.05, r() < .1 ? 1 : 0, i); if (!far) b.box('metal', x - .03, x + .03, y, y + 2.75, -.09, -.05, 0x50585b, 's'); }
  for (let i = 0; i <= N; i++) { const x = .8 + p * i, m = rd(far); for (const y of [4.3, 7.9]) { b.box(m, x - .2, x + .2, y + 1.4, y + 3.5, -.32, 0, 0xdedfd8, 'b'); b.geo(m, new THREE.ConeGeometry(.27, 1.4, 4).rotateY(Math.PI / 4).rotateX(Math.PI), 0xd6d7d0, place(x, y + .7, -.13)); } }
  b.box(rd(far), 0, n, 7.95, 8.25, -.3, 0, 0xb9b8b0, 's'); b.box(rd(far), 0, n, H - .7, H + .05, -.55, 0, 0xd3d3cb, ''); for (let i = 0; i <= N; i++) b.box(rd(far), .8 + p * i - .25, .8 + p * i + .25, 0, 4.1, -.1, .2, 0xdcdcd5, 's'); b.box(rd(far), 0, .9, 0, H, -.6, 0, 0xe3dcc8, 's'); b.box(bd(far), .1, 2.2, .6, 4, -.9, -.62, 0x2aa3cf, ''); if (!far) { for (const s of [5, 9, 13.4, 22]) b.pane(R(s + 3), R(s), .1, 3, 1.5, 0, s | 0); drift(b, n); }
}

/* ---- 1102: a cabin of two floors, a row of small windows on each ---- */
function cabin(b, L, q, far) { const n = q.len, e = q.e, H = L.h, C = front(e) ? 0xe3d8bc : 0xaeb3ab; wall(b, L, n, [], C, far); if (front(e)) for (const y of [.9, 3.05]) for (let i = 0; i < 5; i++) W(b, n * (.12 + i * .19), y, .55, .5, 0, far, 0x8d8a7c); else if (road(e)) { b.box(pl(far), 1, 1.9, 0, 2, -.05, 0, 0xd9dcd6, 's'); if (!far) ac(b, 4, 3, rng(1102)); } b.box(pl(far), 0, n, H / 2 - .06, H / 2 + .06, -.05, 0, shade(C, .85), 's'); }

/* ---- 1109: the cream house and its walled yard ---- */
const CREAM = 0xe4cdab;
function cream9(b, L, q, far) {
  const n = q.len, e = q.e, H = L.h, R = s => n - s, r = rng(1109), z = front(e), c = z ? CREAM : shade(CREAM, .96); wall(b, L, n, [], c, far); b.box(rd(far), 0, n, 0, .35, -.03, 0, 0xd9a92c, 's');
  if (z && n > 8) { room(b, n - 4.6, n, 0, 12.6, -.25, 4.4, CREAM, far); b.box(pl(far), n - 2.6, n - 1.9, 9.1, 11.1, -.28, -.25, 0x3b4650, ''); W(b, 3, 5.3, 1.05, 1.5, 0, far, 0x6f86a0); b.box(rd(far), 2.35, 3.65, 6.8, 7, -.1, 0, 0xeedbbd, 's'); b.box(pl(far), n - 1.1, n + .1, 1.2, 2.3, -.7, -.25, 0xe9ecec, ''); roofing(b, [[3.4, 5, .8], [6, 3.4, .65]], H, far); if (!far) { b.pane(n - 2.5, n - 2, 9.2, 11, -.29, 0, 3); drift(b, n); } }
  else if (road(e)) { for (let i = 0; i < 5; i++) W(b, R(2 + i * 3.9), 5.5, .6, 1.1, 0, far, 0xe9e4d8); if (!far) for (const s of [6, 14]) pipe(b, R(s), 0, H - .6, shade(CREAM, .9)); } else if (e.n[0] > .9) for (let i = 0; i < 3; i++) W(b, 4 + i * 5, 5.5, .6, 1.1, 0, far, 0xe9e4d8);
}

/** the yard walls of the cream house and of the block-built lot nearer the road; each run is two ends, a height and a kind */
function lots(b, far) {
  const r = rng(1131); for (const [a, c, h, k] of LOT) { const l = Math.hypot(c[0] - a[0], c[1] - a[1]), A = Math.atan2(-(c[1] - a[1]), c[0] - a[0]), C = k === 2 ? CREAM : k ? 0xc9c8c0 : 0xa5a59c; b.at(place(a[0], 0, a[1], A)); b.box(rd(far), 0, l, 0, h, -.1, .1, C, 'b'); if (k === 2) { b.box(rd(far), 0, l, 0, .25, -.12, .12, 0xd9a92c, 'b'); for (let x = 0; x <= l + .1; x += l / Math.round(l / 3.4)) b.box(rd(far), x - .18, x + .18, 0, h + .16, -.16, .16, 0xead5b5, 'b'); } else if (!k) for (let x = 0; x <= l + .1; x += l / Math.round(l / 5.5)) b.box(rd(far), x - .17, x + .17, 0, h + .05, -.17, .17, 0xd9d8cf, 'b'); if (!far && k < 2) for (let y = .4; y < h; y += .4) b.box('dark~', 0, l, y - .01, y + .01, -.104, .104, 0x85857d, 'tb'); }
  world(b); b.box(pl(far), -908.6, -907.4, 0, 2.1, 714.75, 714.84, 0xdfe2dd, ''); b.box(rd(far), -842, -828, 0, 3.9, 756.6, 770, 0x9b9b92, 'b'); b.box('dark', -846.3, -844.1, 0, 3.7, 753.6, 755.6, 0x23383c, 'b'); b.box(pl(far), -812, -806.4, 1.6, 1.9, 747, 751, 0xe6eae8, ''); b.box('dark', -811.6, -806.8, 0, 1.6, 747.3, 750.8, 0x1f3e46, 'b'); for (let i = 0; i < 4; i++) b.box(pl(far), -813 + i * .5, -808 + i * .4, 1.95 + i * .16, 2.05 + i * .16, 746 + i * .3, 749 + i * .2, 0xeceeea, '');
  b.cyl('wall', -893, 0, 711.6, 1.7, .25, 1.2, far ? 7 : 14, 0x9a9489); if (far) return; for (let i = 0; i < 16; i++) { const a = r.r(0, 6.3), d = r.r(1.4, 2.4); b.cyl('plain', -893 + Math.cos(a) * d, 0, 711.6 + Math.sin(a) * d, .12, .05, .12, 5, 0x8d877c); }
}

/* ---- 1111: a long row of shops between two plain white boxes ---- */
function shops11(b, L, q, far) {
  const n = q.len, e = q.e, H = L.h, R = s => n - s, r = rng(1111); if (!front(e)) { back(road(e) ? 0xc9cdca : 0xd9d6cc)(b, L, q, far); return; }
  if (n < 9.6) { wall(b, L, n, e.m[0] < -850 ? [cut(.6, 5, 0, 2.3)] : [], 0xeceae0, far); if (e.m[0] < -850) { b.face('dark', .6, 5, 0, 2.3, far ? -.03 : 1.2, 0x2a2624); b.box(bd(far), .3, 5, 3, 4.05, -.16, 0, 0x7a2c42, 's'); b.box(pl(far), .8, 2.4, 3.55, 3.75, -.18, -.16, 0xe6d3d8, 's'); b.box(pl(far), 1, 4.2, 3.2, 3.34, -.18, -.16, 0xd9bcc4, 's'); rod(b, mt(far), [5.6, 0, -2.2], [5.6, 2.3, -2.2], .05, 0x8b8f90, 5); rod(b, mt(far), [8.8, 0, -2.2], [8.8, 2.3, -2.2], .05, 0x8b8f90, 5); b.box(pl(far), 5.4, 9, 2.3, 2.4, -2.4, 0, 0xbfc3bd, ''); } else if (!far) { b.box('render', 0, n, 0, .5, -.04, 0, 0xd3b48c, 's'); pipe(b, .6, 0, H - .5, 0xd9d8cf); } if (!far) drift(b, n); return; }
  // from the viewer's left: [from, to, opening, top, colour of the band, its height, shut]
  const B = [[2.8, 5.2, 0, 2.4, 0xe9e3cf, 3.3], [5.6, 9.4, 1, 2.6, 0xe9e3cf, 3.3], [10.2, 12, 1, 2.9, 0xc9822a, 3.9], [12.6, 14.2, 1, 2.9, 0xc9822a, 3.9], [14.8, 17.2, 1, 2.9, 0xc9822a, 3.9], [18.2, 21.6, 2, 3, 0xe4e4da, 3.5], [22, 25, 0, 2.6, 0xe4e4da, 3.5], [25.6, 30.2, 2, 3, 0xa9cdc8, 3.5], [30.8, 36.4, 1, 3, 0x2b474c, 3.3]].filter(v => v[1] < n), O = B.map(([a, c, k, y]) => [R(c), R(a), y]); shops(b, L, n, O.map(([a, c, y]) => cut(a, c, 0, y)), O, 0xe0ddd0, far, r, B.flatMap((v, i) => v[2] === 2 ? [i] : []));
  b.box(rd(far), R(9.8), R(2.4), 3.3, H + .1, -.2, 0, 0xece7d6, 's'); b.box(rd(far), R(17.8), R(10), 3.2, 5.3, -.25, .3, 0x6b4a3a, 's'); b.box(bd(far), R(17.4), R(10.4), 4.05, 5, -.33, -.25, 0xcf8a2c, ''); if (!far) for (let i = 0; i < 7; i++) b.box('plain', R(11.4 + i * .84), R(10.9 + i * .84), 4.35, 4.68, -.35, -.33, 0x5a3a22, 's'); b.box(rd(far), R(26), R(18), 3.6, H + .1, -.3, 0, 0xeae9df, 's'); b.box(bd(far), R(30.3), R(26), 3.6, H + .1, -.3, 0, 0xa9cfca, 's'); b.box(pl(far), n - 30.4 > 0 ? R(36.4) : 0, R(30.6), 3.4, 3.7, -1.2, 0, 0xc9b28c, ''); for (const s of [10, 12.3, 14.5, 17.5]) b.box(rd(far), R(s) - .2, R(s) + .2, 0, 3.2, -.22, 0, 0xeeece4, 's');
  for (const [s, d, w, h, c] of [[8, 4, 5, 1.1, 0xbfb9a8], [20.4, 3, 1.5, 1.8, 0xe9f0f2], [25, 4, 2.2, 1.6, 0xe9e6d6], [33, 2, 1.2, 1.6, 0xeef0ee]]) b.box(rd(far), R(s + w / 2), R(s - w / 2), H - .5, H + h, d, d + 3, c, 'b'); roofing(b, [[R(13), 5, .6], [R(29), 4, .6]], H, far); if (!far) { for (const s of [4, 24]) ac(b, R(s), 2.9, r); for (const s of [11, 19.6, 27, 34]) carton(b, R(s), -.7, .6, .5, .45, r.r(-.4, .4), r); tyres(b, R(33), -.8, 5, r); drift(b, n); }
}

/* ---- 1120: the long shed: open bays under a white board, a dark mouth, pale sheet over a tan wall, a big white roller gate ---- */
function shed20(b, L, q, far) {
  const n = q.len, e = q.e, H = L.h, R = s => n - s, r = rng(1120); if (!front(e)) { steel(b, n, 0, H, road(e) ? 0x5f7375 : 0xa9aaa3, far); if (road(e)) b.box(rd(far), n - .5, n, 0, H + .3, -.3, 0, 0xeceeea, ''); return; }
  const M = [[5.6, 19.6, 3], [20, 28.4, 3.9]], O = M.map(([a, c, y]) => [R(c), R(a), y]); wall(b, L, n, O.map(([a, c, y]) => cut(a, c, 0, y)), 0xb9b2a2, far); for (const [a, c, y] of O) b.face('dark', a, c, 0, y, far ? -.03 : 2.4, 0x16242a);
  b.box(rd(far), R(5.5), R(0), 0, H, -.06, 0, 0xddc9a6, 's'); b.box(bd(far), R(14.6), R(9.6), 3.1, 4, -.3, 0, 0xcfdedb, 's'); b.box(bd(far), R(13.6), R(10.6), 3.4, 3.7, -.32, -.3, 0x3f8f97, 's'); for (const s of [10, 15, 19.8]) b.box(rd(far), R(s) - .15, R(s) + .15, 0, 3.1, -.05, .2, 0x8f8a7e, 's');
  b.box(far ? 'wall' : 'plain', R(n), R(28.5), 2.4, H, -.05, 0, 0xb4c6ca, 's'); b.box(rd(far), R(n), R(28.5), 0, 2.4, -.08, 0, 0xc9b190, 's'); if (!far) for (let s = 29; s < n; s += 1) b.box('plain~', R(s) - .03, R(s) + .03, 2.4, H, -.075, -.05, 0xabbaba, 'tbn'); for (const s of [32, 46.6]) b.box('dark', R(s) - .45, R(s) + .45, 2.85, 3.6, -.09, 0, 0x37464a, 's');
  b.box(pl(far), R(40.2), R(34.4), 0, 4, -.14, 0, 0xe4e6de, 's'); if (!far) for (let y = .25; y < 3.9; y += .25) b.box('plain~', R(40.1), R(34.5), y - .015, y + .015, -.16, -.14, 0xc3c6be, 's'); b.box('dark', R(40.2), R(34.4), 1.96, 2.04, -.16, -.14, 0x8f938c, 's'); b.box(mt(far), R(40.5), R(34.1), 4, 4.3, -.4, 0, 0xd3d0c0, 's');
  // boards and sheets stood on edge before the open bays, and a frame stack by the far end
  for (let i = 0; i < 11; i++) { const s = 6.2 + i * 1.22, h = r.r(1.1, 1.9); b.box(pl(far), R(s + r.r(.8, 1.1)), R(s), 0, h, -2.1 - (i % 3) * .25, -2 - (i % 3) * .25, [0xb9cdd2, 0xc98a5a, 0xa9a08a, 0xd9dcd6, 0x8fb0b6, 0xcfa06a][i % 6], 'b'); } for (const s of [51.4, 53.6]) for (const u of [0, 1.7]) b.box(mt(far), R(s + u) - .06, R(s + u) + .06, 0, 1.9, -1.2, -1.1, 0x4f585a, ''); b.box(mt(far), R(55.4), R(51.3), 1.8, 1.95, -1.25, -1.05, 0x6f797b, ''); for (const [s, d] of [[49.5, 4], [52, 5], [54.5, 4]]) b.box(pl(far), R(s) - .7, R(s) + .7, H - .4, H + .7, d, d + 1.2, 0xeceee8, 'b'); if (!far) drift(b, n);
}

/* ---- 1127: a white block of three floors with a stair tower over it ---- */
function white27(b, L, q, far) {
  const n = q.len, e = q.e, R = s => n - s, H = L.h, r = rng(1127); wall(b, L, n, [], road(e) ? 0xc6d0d2 : 0xf0f1ef, far); if (!front(e)) { if (n > 9) for (const y of [2.6, 5.9, 9.2]) for (let x = 2.4; x < n - 1; x += 4.4) W(b, x, y, .9, 1.2, 0, far); return; }
  for (const y of [1.7, 5.1, 8.5]) { W(b, R(1.7), y, .55, 1.8, 0, far); for (const s of [4.3, 6]) W(b, R(s), y + .8, .5, .55, 0, far); W(b, R(7.9), y + .2, 1.5, 1.3, 0, far, 0x9a8478, r() < .2 ? 1 : 0); W(b, R(9.9), y + .6, .45, .6, 0, far); } room(b, R(5), R(.2), H - .4, 15.4, .1, 5, 0xf0f1ef, far); W(b, R(1.7), 12.4, .55, 1.6, .1, far); roofing(b, [[R(8), 3, .6], [R(10), 3.4, .6]], H, far); if (!far) { pipe(b, R(3), 0, H - .6, 0xdfe1df); ac(b, R(9), 3.6, r); drift(b, n); }
}

/* ---- 1112, 1113, 1151: sheds with a pale blue-grey band over a pinkish wall ---- */
function band(b, L, q, far) { const n = q.len, e = q.e, H = L.h, k = front(e) ? 1 : .8; wall(b, L, n, [], shade(0xdccfc0, k), far); b.box(pl(far), -.1, n + .1, H - 1.7, H + .08, -.18, 0, shade(0xc4cecc, k), ''); if (!far) { if (front(e) && n > 9) { b.box('plain', 2, 2.9, 0, 2.1, -.05, 0, 0x7a3a30, 's'); pipe(b, n - 1, 0, H - 1.7, 0xcbb7a4); } drift(b, n); } }
/** 1122: a tan front of two floors by the road, dark glass beside it under an orange-brown box sign */
function tan22(b, L, q, far) { const n = q.len, e = q.e, R = s => n - s; if (!road(e) || n < 20) { back(front(e) ? 0xdccdb4 : 0xd2c6b2, 3)(b, L, q, far); return; } wall(b, L, n, [], 0xd6c4aa, far); b.box('dark', R(23), R(10), 0, 6.4, -.06, 0, 0x1f4a50, 's'); if (!far) for (let s = 10; s < 23.1; s += 2.16) b.box('metal', R(s) - .04, R(s) + .04, 0, 6.4, -.1, -.06, 0x3d6c72, 's'); b.box(bd(far), R(27), R(24.4), 5, 7.6, -.9, -.02, 0xb5672c, ''); for (const s of [2.4, 6]) for (const y of [1, 4.6]) W(b, R(s), y, 1.2, 1.5, 0, far); if (!far) drift(b, n); }

/* ---- what stands about ---- */
const CARS = [[-787.3, 708.7, .5, 0, 1], [-782.8, 723.1, .6, 0, 1], [-789.3, 719.7, 1.3, 4, 0], [-798.9, 711.1, .4, 0, 1], [-827.2, 709.4, .5, 4, 0], [-829.6, 711.6, .6, 0, 1], [-842.3, 717.6, 1.1, 4, 1], [-845, 718, 1.1, 6, 0], [-858.9, 714.1, 1.3, 4, 0], [-825.7, 805.5, 1.4, 4, 0], [-829.9, 806.9, 1.5, 4, 0], [-834, 805.2, 1.3, 9, 0], [-838.6, 808.2, .3, 0, 1], [-841.4, 810.4, .1, 0, 0], [-844.2, 809.7, .1, 0, 0], [-847.2, 809, .1, 0, 0], [-850, 803.2, 1.4, 4, 1], [-825.3, 825.7, 1.5, 5, 0], [-837, 830.2, .2, 0, 1], [-840.6, 830, .2, 0, 1], [-848.6, 827.8, 1.2, 0, 0], [-856, 826.6, 1.4, 0, 1], [-881.5, 816, 1.5, 0, 0], [-888.6, 814.5, 1.4, 12, 1], [-897, 822, .3, 1, 0], [-931.2, 758.8, 1.1, 4, 0], [-936, 820.6, 1.4, 0, 1], [-937.4, 802.9, 1.4, 4, 0],
  // the white ones before the cream house, the packed rows of used cars, and those left by the side road
[-920.1, 667.0, 1.58, 0, 0], [-920.3, 677.8, 1.5, 0, 0], [-921.9, 682.6, 1.66, 0, 1], [-922.4, 690.2, 1.18, 0, 1], [-922.3, 702.4, 1.18, 0, 1], [-916.2, 693.5, 1.18, 0, 1], [-918.4, 700.4, 1.42, 0, 0], [-921.9, 696.9, 1.26, 0, 1], [-925.2, 672.9, 1.34, 0, 1], [-916.6, 684.6, 1.5, 0, 0], [-911.8, 680.8, 1.58, 5, 0], [-930.0, 685.3, 1.34, 4, 1], [-928.6, 670.5, 1.18, 5, 0], [-913.9, 660.1, 1.1, 4, 0], [-920.1, 654.7, 1.42, 7, 0], [-907.4, 656.6, 1.34, 4, 1], [-908.3, 650.2, 1.34, 6, 0],
  [-854.3, 688.0, 1.1, 4, 0], [-857.4, 689.0, 1.1, 0, 0], [-860.6, 690.0, 1.66, 0, 0], [-863.3, 683.0, 1.5, 11, 0], [-867.1, 691.4, 1.74, 4, 1], [-873.2, 681.6, 1.34, 4, 0], [-879.6, 675.4, 1.18, 0, 0], [-877.6, 690.9, 1.66, 4, 1], [-886.1, 676.0, 1.66, 0, 1], [-870.3, 673.1, 1.1, 0, 0], [-873.3, 671.8, 1.5, 5, 0], [-878.6, 657.6, 1.1, 4, 1], [-881.5, 658.5, 1.1, 8, 0], [-884.8, 658.9, 1.18, 4, 1], [-888.9, 659.6, 1.42, 5, 1], [-894.0, 659.9, 1.34, 4, 1], [-896.3, 662.0, 1.74, 7, 0], [-901.8, 658.2, 1.1, 0, 1], [-855.3, 715.8, 1.42, 4, 0], [-856.0, 721.3, 1.5, 0, 1],
  [-942.0, 679.9, 1.18, 5, 1], [-947.2, 678.8, 1.18, 4, 1], [-948.8, 685.0, 1.26, 5, 0], [-951.4, 685.1, 1.58, 0, 1], [-943.7, 708.7, 1.42, 0, 0], [-946.7, 695.2, 1.74, 0, 0], [-945.7, 661.1, 1.18, 0, 0], [-947.4, 666.4, 1.5, 11, 0], [-951.0, 664.2, 1.26, 4, 0], [-947.8, 623.9, 1.42, 0, 0], [-946.9, 634.9, 1.26, 0, 0], [-950.9, 637.4, 1.66, 0, 1], [-955.3, 634.0, 1.34, 0, 0], [-960.0, 633.2, 1.5, 0, 1]];
const PAINT = [0xeceeed, 0xf1f2f0, 0xe4e6e5, 0xdfe2e2, 0x2a2d30, 0x1d2022, 0x8f9496, 0xb9bdbe, 0x2a3a40, 0x3a4650, 0xeceeed, 0x7e2a2a, 0xc9cccc];
function across(b, far) {
  lots(b, far); for (const [x, z, a, c, k] of CARS) far_car(b, x, z, a, PAINT[c], k); lorry(b, ['box', -855.4, 805, .2, 6.6, 0xe9ebe8, 0xeceeed], far, 61); lorry(b, ['flat', -803.6, 717.4, .15, 8, 0xb9bdb9, 0xe3b62a], far, 62); world(b); rod(b, 'wall', [-803.4, 2.4, 720], [-801.8, 8.6, 729.4], .2, 0xe3b62a, 5); rod(b, 'wall', [-801.8, 8.6, 729.4], [-801.8, 4.2, 729.6], .03, 0x4a4a46, 3);
  // behind the shops: a small white block over the low roofs, an orange-brown container beyond it
  b.box(rd(far), -820.6, -812.6, 2.8, 8, 883, 890, 0xf0f1ec, 'b'); b.box(rd(far), -811.6, -807.4, 2.8, 6, 884, 890, 0xe4e4dc, 'b'); b.box(mt(far), -851.2, -845.4, 2.9, 5.5, 870, 872.4, 0xb8752a, '');
  b.box(mt(far), -935.2, -923.4, .1, 2.9, 790.6, 793.2, 0x1f97a2, ''); if (!far) for (let x = -935; x < -923.4; x += .6) b.box('plain~', x - .08, x + .08, .2, 2.8, 790.55, 793.25, 0x1b8792, 'tb'); b.box(rd(far), -906.6, -867, 0, .03, 826, 827, 0x9a917f, 'b');
}
/** before the grey block and the glass fronts: a white trailer, an orange skip, an old box trailer, scrap, saplings, poles, and the lorry by the cabin */
function bits(b, far) {
  world(b); const r = rng(1132), [, , X, S, T, O] = THINGS, m = pl(far); b.box(m, X[0], X[1], .5, X[4], X[2], X[3], 0xdfe2df, ''); b.box('dark', X[0] + .4, X[1] - .4, .05, .5, X[2] + .4, X[3] - .4, 0x1d1e1f, '');
  b.box(m, T[0], T[1], .6, .85, T[2], T[3], 0xe9e9e0, ''); b.box(m, T[0], T[0] + .14, .85, 2, T[2], T[3], 0xe9e9e0, ''); for (const x of [T[0] + 1, T[1] - 1]) b.box('dark', x - .4, x + .4, .05, .6, T[2] + .1, T[3] - .1, 0x1d1e1f, ''); b.box(m, O[0], O[1], .15, O[4], O[2], O[3], 0xb5582c, 'b'); b.box('dark', O[0] + .1, O[1] - .1, O[4] - .05, O[4] - .03, O[2] + .1, O[3] - .1, 0x3a2a22, 'b'); b.box(m, O[0] + .3, O[0] + 1.2, 1.2, 1.9, O[2] + .4, O[3] - .5, 0x8a5a40, '');
  for (let i = 0; i < (far ? 5 : 16); i++) { const x = r.r(S[0], S[1] - .8), z = r.r(S[2], S[3] - .6), y = i < 7 ? 0 : .6; b.at(place(x + .5, y, z + .3, r.r(-.6, .6))); b.box(m, -.6, .6, 0, r.r(.4, .8), -.35, .35, r.pick([0x6a5a50, 0x8f8a80, 0x3a4044, 0xa9adaa, 0x7a4a38, 0xd9dad4]), 'b'); } world(b);
  for (const [x, z] of SAPLINGS) { b.cyl('wall', x, 0, z, .05, .03, 1.1, 5, 0x6d5a45); for (let k = 0; k < (far ? 3 : 7); k++) { const a = k * 2.1, y = .9 + k * .13; b.cyl('wall', x + Math.cos(a) * .16, y, z + Math.sin(a) * .16, .34, .06, .6, 5, shade(0x5d5a35, r.r(.8, 1.2))); } }
  for (const [x, z] of POLES3) { b.cyl(far ? 'wall' : 'plain', x, 0, z, .15, .1, 7.6, far ? 5 : 10, 0x5d4a3c); b.box(m, x - .7, x + .7, 7.1, 7.2, z - .05, z + .05, 0x4f4032, ''); } LORRIES3.forEach((v, i) => lorry(b, v, far, 71 + i * 2));
}
const HERE = { 1018: shop18, 1100: glass0, 1103: grey3, 1108: grid8, 1102: cabin, 1109: cream9, 1111: shops11, 1120: shed20, 1127: white27, 1112: band, 1113: band, 1151: band, 1122: tan22, 1150: back(0xdac9b2), 1105: back(0xd6c6b0), 1126: back(0xcfd3cd), 1124: back(0xd9d8cf), 1121: back(0xe6e6e0), 1017: back(0xb9c6c6), 1020: back(0xc6c8c0) };
const WITH = { 1018: hoarding, 1102: bits, 1109: across };
export const FRONT_GLOW = GLOW1;
export const ownWall = (L, q) => HERE[L.id] ? q.len > (L.id === 1018 ? 1 : 2) : own1(L, q);
export const isRow = L => !!HERE[L.id] || !!WITH[L.id] || isRow1(L);
export function row(b, L, far = false) {
  if(L.id===2000){
    DEPOT_TRUCKS.forEach((truck,i)=>lorry(b,truck,far,91+i));
    b.at(null);
  }
  const h = HERE[L.id], w = WITH[L.id]; if (!h && !w) return row1(b, L, far); if (h) for (const q of design(L).E) if (ownWall(L, q)) { b.at(q.M); h(b, L, q, far); b.at(null); } if (w) { b.at(null); w(b, far); b.at(null); } }

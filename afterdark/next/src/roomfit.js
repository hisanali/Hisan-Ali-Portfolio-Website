// The small fixed things that make a room look built: skirting, cornices, switches, vents, frames, shelves.
import * as THREE from 'three';
import { place, rng } from './build.js';

const TAU = Math.PI * 2, BOOKS = [0x7a2e22, 0x1f3f52, 0xd9b98a, 0x35606a, 0x8a4a22, 0xe8e0d0, 0x2f5a3c, 0x40302c];
/** a flat picture on a wall. `d`: 'e' hangs on a wall at low x and faces +x, 'w' faces -x, 'n' faces -z */
function framed(b, x, y, z, w, h, d, k) {
  b.at(place(x, y, z, { e: Math.PI / 2, w: -Math.PI / 2, n: Math.PI }[d])); const F = [0x2b2118, 0x8a5a34, 0x1c1c1e][k % 3], t = .028;
  for (const s of [-1, 1]) { b.box('wood', s * w / 2 - t / 2, s * w / 2 + t / 2, -h / 2 - t / 2, h / 2 + t / 2, 0, .03, F, 'n'); b.box('wood', -w / 2, w / 2, s * h / 2 - t / 2, s * h / 2 + t / 2, 0, .03, F, 'n'); }
  const q = (x0, x1, y0, y1, c, e = .012) => b.quad('plain', [x0, y0, e], [x1, y0, e], [x1, y1, e], [x0, y1, e], c), W = w / 2, H = h / 2, m = .06; q(-W, W, -H, H, 0xefe9dc, .010); const a = -W + m, c = W - m, e = -H + m, f = H - m;
  if (k % 4 === 0) { q(a, c, e, f, [0xe0a070, 0xe0a070, 0x9fc0cc, 0x9fc0cc]); q(a, c, e, e + (f - e) * .42, [0x1f4a58, 0x1f4a58, 0x3f8290, 0x3f8290], .013); for (let i = 0; i < 5; i++) { const X = a + (c - a) * (.1 + i * .17), hh = (f - e) * (.06 + (i * 7 % 4) * .035); q(X, X + (c - a) * .13, e + (f - e) * .42, e + (f - e) * .42 + hh, i % 2 ? 0xe8d8bc : 0xcfb692, .014); } }
  else if (k % 4 === 1) { q(a, c, e, f, 0xd8c7a8); for (let i = 0; i < 4; i++) b.geo('plain', new THREE.CircleGeometry(.05 + i * .022, 20), [0xb8572f, 0x2f5d62, 0xc9a24a, 0x7a2e22][i], place(a + (c - a) * (.2 + i * .2), (i % 2 ? .12 : -.10) * h, .013 + i * .0006)); }
  else if (k % 4 === 2) { q(a, c, e, f, 0xc8b08a); for (let i = 0; i < 7; i++) b.quad('plain', [a, e, .013 + i * .0005], [c, e, .013 + i * .0005], [c, e + (f - e) * Math.max(.02, 7 - i + 1.2 * Math.sin(i * 2.1)) / 9, .013 + i * .0005], [a, e + (f - e) * (7.4 - i) / 9, .013 + i * .0005], [0xa87f55, 0x8a6240, 0xc49a68, 0x6e4c34][i % 4]); }
  else { q(a, c, e, f, 0x22282c); for (let i = 0; i < 9; i++) q(a + .03, a + .03 + (c - a - .06) * (.4 + (i * 5 % 7) / 12), f - .05 - i * (f - e - .06) / 9, f - .038 - i * (f - e - .06) / 9, i ? 0xcfc6b2 : 0xe8b23a, .013); }
  b.at(null);
}
/** a white switch or socket plate */
function plate(b, x, y, z, d, two) { b.at(place(x, y, z, { e: Math.PI / 2, w: -Math.PI / 2, n: Math.PI, s: 0 }[d])); b.box('plain', -.043, .043, -.043, .043, 0, .009, 0xf3f1ea, 'n'); if (two) for (const s of [-.018, .018]) b.box('plain', s - .014, s + .014, -.026, .026, .009, .013, 0xfdfcf8, 'n'); else for (const [u, v] of [[0, .017], [-.014, -.012], [.014, -.012]]) b.box('dark', u - .003, u + .003, v - .006, v + .006, .009, .0095, 0x151515, 'n'); b.at(null); }
/** wall air conditioner, front towards +z of its own frame */
function split(b, x, y, z, ry) { b.at(place(x, y, z, ry)); b.geo('plain', new THREE.BoxGeometry(.92, .27, .20), 0xf4f3ee, place(0, 0, .10)); b.box('plain', -.44, .44, -.10, -.085, .20, .203, 0xc9c8c2, 'n'); b.box('dark', -.42, .42, -.137, -.128, .06, .17, 0x1c1e20); for (let i = 0; i < 9; i++) b.box('plain', -.40 + i * .1, -.396 + i * .1, -.137, -.125, .06, .19, 0xdedcd4); b.box('plain', .30, .36, .02, .032, .20, .202, 0x9aa0a2, 'n'); b.box('neon', .38, .388, .022, .030, .20, .202, 0x66d08a, 'n'); b.at(null); }
/** a floating shelf of books and small things, against a wall at the back of its own frame */
function shelfOf(b, x, y, z, ry, w, seed) { b.at(place(x, y, z, ry)); const r = rng(seed); b.box('wood', -w / 2, w / 2, -.032, 0, 0, .22, 0x8a5a34); for (const s of [-1, 1]) b.box('metal', s * (w / 2 - .12) - .008, s * (w / 2 - .12) + .008, -.12, -.032, 0, .12, 0x1c1c1e); for (let X = -w / 2 + .03; X < w / 2 - .06;) { const k = r(); if (k < .72) { const n = 3 + r() * 5 | 0; for (let i = 0; i < n && X < w / 2 - .05; i++) { const t = .018 + r() * .025, h = .17 + r() * .08; b.box('plain', X, X + t, 0, h, .03, .03 + .13 + r() * .03, r.pick(BOOKS), 'b'); b.box('plain', X + t * .2, X + t * .8, h * .72, h * .78, .19, .1905, 0xd8c08a, 'n'); X += t + .002; } X += .03; } else if (k < .86) { b.cyl('plain', X + .06, 0, .1, .045, .03, .13, 12, r.pick([0xb8572f, 0x2f5d62, 0xe8e0d0])); X += .16; } else { b.cyl('metal', X + .05, 0, .1, .04, .012, .16, 10, 0xc9a24a); X += .14; } } b.at(null); }
const clock = (b, x, y, z, ry) => { b.at(place(x, y, z, ry)); b.geo('metal', new THREE.TorusGeometry(.15, .014, 8, 28), 0x2a2622, place(0, 0, .014)); b.geo('plain', new THREE.CircleGeometry(.148, 28), 0xf6f2e8, place(0, 0, .008)); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; b.geo('plain', new THREE.PlaneGeometry(.007, i % 3 ? .018 : .032), 0x2a2622, new THREE.Matrix4().makeRotationZ(a).multiply(place(0, .125, .010))); } for (const [a, l, w] of [[-1.0, .075, .011], [.9, .112, .007]]) b.geo('plain', new THREE.PlaneGeometry(w, l), 0x1c1a18, new THREE.Matrix4().makeRotationZ(a).multiply(place(0, l / 2 - .012, .012))); b.at(null); };

/** everything fixed to the walls and ceiling of room `r` */
export function fitOut(b, r) {
  const { x0, x1, z0, z1, h: H, kind: k } = r, home = k === 'home', S = home ? 0xf4efe4 : k === 'cafe' ? 0x5a3820 : 0xb9b6ae, sk = home ? .10 : .09;
  // skirting and cornice, broken at the doors
  const run = (a, e) => { if (e - a > .03) b.box('plain', a, e, .012, sk, z0 + .002, z0 + .018, S, 'bn'); }; let x = x0; for (const [a, e] of [...r.doors].sort((p, q) => p[0] - q[0])) { run(x, a - .07); x = e + .07; } run(x, x1);
  b.box('plain', x0, x1, .012, sk, z1 - .016, z1, S, 'bs'); b.box('plain', x0, x0 + .016, .012, sk, z0, z1, S, 'bw'); b.box('plain', x1 - .016, x1, .012, sk, z0, z1, S, 'be');
  for (const w of r.walls || []) { const [a, c, d, e] = [x0 + w[0], x0 + w[1], z0 + w[2], z0 + w[3]]; b.box('plain', a - .014, c + .014, .012, sk, d - .014, e + .014, S, 'b'); }
  if (home) for (const [a, c, d, e, s] of [[x0, x1, z0, z0 + .055, 'tn'], [x0, x1, z1 - .055, z1, 'ts'], [x0, x0 + .055, z0, z1, 'tw'], [x1 - .055, x1, z0, z1, 'te']]) { b.box('plain', a, c, H - .06, H, d, e, 0xf6f2ea, s); b.box('plain', a, c, H - .085, H - .06, d + (s === 'ts' ? .03 : 0), e - (s === 'tn' ? .03 : 0), 0xefe9dd, s); }
  // door casings and mats
  for (const [a, e] of r.doors) { const c = home ? 0xe9e1d2 : 0x2d2a26, m = home ? 'plain' : 'metal', w = home ? .07 : .04; for (const [p, q] of [[a - w, a], [e, e + w]]) b.box(m, p, q, 0, 2.35 + w, z0, z0 + .022, c, 'bn'); b.box(m, a, e, 2.35, 2.35 + w, z0, z0 + .022, c, 'n'); const X = (a + e) / 2, w2 = (e - a) * .42; b.box('fabric', X - w2, X + w2, .012, .024, z0 + .16, z0 + .82, 0x3a3630, 'b'); b.box('fabric', X - w2 + .04, X + w2 - .04, .024, .0255, z0 + .20, z0 + .78, 0x57504a, 'bnsew'); plate(b, e + .22 < x1 ? e + .22 : a - .22, 1.18, z0 + .002, 's', 1); if (!home) { b.box('plain', X - .17, X + .17, 2.44, 2.57, z0 + .002, z0 + .04, 0x11633f, 'n'); b.box('neon', X - .15, X + .15, 2.455, 2.555, z0 + .04, z0 + .042, 0x2f9a62, 'n'); } }
  for (const z of [z0 + 1.2, z0 + 3.9]) plate(b, x1 - .001, .32, z, 'w'); plate(b, x0 + .001, .32, z0 + 1.0, 'e');
  // ceiling: smoke detector, and an air outlet in the shops
  b.cyl('plain', (x0 + x1) / 2 + .8, H - .035, (z0 + z1) / 2 + .5, .055, .062, .035, 18, 0xf6f5f0);
  if (!home) for (const f of [.27, .73]) { const X = x0 + (x1 - x0) * .5, Z = z0 + (z1 - z0) * f; b.box('plain', X - .29, X + .29, H - .012, H, Z - .29, Z + .29, 0xf2f1ec, 't'); for (let i = 0; i < 4; i++) { const q = .24 - i * .06; b.box('plain', X - q, X + q, H - .0145 - i * .002, H - .012, Z - q, Z + q, i % 2 ? 0x3a3c3e : 0xe8e6e0, 't'); } }
  if (home) {
    split(b, x0 + .001, 2.55, z0 + 2.4, Math.PI / 2); split(b, x1 - .001, 2.55, z0 + 6.4, -Math.PI / 2); shelfOf(b, x0 + .001, 1.62, z0 + 3.4, Math.PI / 2, 1.3, 5); shelfOf(b, x0 + .001, 1.98, z0 + 3.3, Math.PI / 2, 1.0, 9); clock(b, x0 + 4.55, 2.1, z1 - .002, Math.PI);
    framed(b, x0 + 9.99, 1.62, z0 + 2.3, 1.1, .75, 'w', 0); framed(b, x0 + 9.99, 1.68, z0 + 3.35, .5, .66, 'w', 1); framed(b, x0 + 5.3, 1.6, z1 - .002, .62, .86, 'n', 2); framed(b, x0 + 6.5, 1.6, z0 + 4.298, .6, .8, 'n', 2); framed(b, x0 + 9.2, 1.62, z0 + 4.298, .9, .62, 'n', 0);
    for (const [px, pz, d] of [[7.05, 4.299, 'n'], [5.898, 8.4, 'w']]) plate(b, x0 + px, d === 'n' ? 1.18 : .32, z0 + pz, d, d === 'n');
    b.box('plain', x0 + .25, x0 + 2.95, 2.2, H - .06, z1 - .33, z1, 0xe2d8c6, 'ts'); // boxed-in space over the kitchen units
  } else if (k === 'cafe') {
    const L = [[.55, 1.9, 0], [1.25, 1.7, 1], [2.0, 1.95, 3]]; for (const [d, y, n] of L) framed(b, x1 - .002, y - .05, z0 + d + .4, .5, .66, 'w', n); framed(b, x1 - .002, 1.75, z0 + 6.6, 1.5, .95, 'w', 0); framed(b, x0 + 9.2, 1.75, z1 - .002, .9, 1.2, 'n', 1); clock(b, x0 + 3.9, 2.35, z1 - .002, Math.PI);
    for (let i = 0; i < 46; i++) b.box('wood', x1 - .03, x1 - .002, .09, 1.1, z0 + .04 + i * .2, z0 + .20 + i * .2, 0x7a4c2c, 'be'); b.box('wood', x1 - .05, x1, 1.1, 1.14, z0, z1, 0x5a3820, 'e');
    for (const z of [2.6, 4.4]) { b.cyl('metal', x1 - .09, 1.62, z0 + z, .012, .012, .16, 8, 0xb8863a); b.box('metal', x1 - .1, x1, 1.68, 1.70, z0 + z - .012, z0 + z + .012, 0xb8863a); b.cyl('neon', x1 - .09, 1.78, z0 + z, .05, .075, .12, 14, 0xffd9a0); }
    shelfOf(b, x0 + 3.0, 1.55, z1 - .001, Math.PI, 1.6, 21); shelfOf(b, x0 + 3.0, 1.95, z1 - .001, Math.PI, 1.6, 23); split(b, x0 + 2.2, 2.85, z1 - .001, Math.PI);
  } else {
    const n = Math.floor((x1 - x0) / 1.2); for (let i = 0; i < n; i++) { const X = x0 + .6 + i * 1.2; b.box('plain', X - .5, X + .5, 2.34, 2.72, z1 - .03, z1, [0x8c2218, 0x0f6b5c, 0xe8b23a, 0x1f4a66][i % 4], 's'); b.box('plain', X - .34, X + .34, 2.49, 2.57, z1 - .032, z1 - .03, 0xf6f1e4, 's'); }
    for (let i = 0; i < 3; i++) framed(b, x1 - .002, 1.95, z0 + .75 + i * .8, .55, .75, 'w', i * 3 + 3); split(b, x0 + .001, 2.75, z0 + 4.2, Math.PI / 2); b.box('metal', x0 + .001, x0 + .012, .8, .86, z0 + .5, z1 - .4, 0x9a9c9e, 'w'); b.box('metal', x1 - .012, x1 - .001, .8, .86, z0 + 2.9, z1 - .4, 0x9a9c9e, 'e');
    // dome camera and a fire extinguisher by the door
    b.geo('dark', new THREE.SphereGeometry(.07, 14, 8, 0, TAU, Math.PI / 2, Math.PI / 2), 0x101214, place(x1 - .7, H - .03, z0 + .7)); b.cyl('plain', x1 - .7, H - .03, z0 + .7, .085, .085, .03, 16, 0xf4f3ee); const e = r.doors[0][1] + .33; b.cyl('plain', e, .25, z0 + .13, .075, .075, .42, 14, 0xb01c14); b.cyl('plain', e, .67, z0 + .13, .075, .03, .05, 14, 0xb01c14); b.cyl('dark', e, .72, z0 + .13, .02, .02, .06, 8, 0x181818); b.box('plain', e - .06, e + .06, .40, .54, z0 + .205, z0 + .2065, 0xf4f0e4, 'n');
  }
}

// The rough ground beside the roads: stones, thorn, dry grass, rockfalls and what blows out of cars. Nothing here is evenly spread: things lie where water, slope and wind would leave them.
import * as THREE from 'three';
import { inVenue } from './venues.js';
import { scrub } from './dress.js';
import { HILL, PLOTS, VIEW, GROUND } from './map.js';
import { collide } from './ground.js';
import { D, lay } from './decals.js';
import { rng } from './build-rng.js';

const TAU = Math.PI * 2, H = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
/** soft noise, 0 to 1 */
export const drift = (x, z) => { const i = Math.floor(x), j = Math.floor(z), e = t => t * t * (3 - 2 * t), u = e(x - i), v = e(z - j); return (H(i, j) * (1 - u) + H(i + 1, j) * u) * (1 - v) + (H(i, j + 1) * (1 - u) + H(i + 1, j + 1) * u) * v; };

// ---- stones: a few broken shapes, turned, tilted and squashed so no two look alike
const KIT = new Map();
function shape(level, k) {
  const id = level * 10 + k; if (KIT.has(id)) return KIT.get(id); const q = new THREE.IcosahedronGeometry(1, level), P = q.attributes.position, r = rng(300 + id), cut = Array.from({ length: 7 + k }, () => { const a = r() * TAU, y = r() * 2 - 1, s = Math.sqrt(1 - y * y); return [s * Math.cos(a), y, s * Math.sin(a), r.r(.34, .80)]; }), at = new Map(), p = [], ix = [];
  // flat faces broken off a ball: rock splits, it is not kneaded
  for (let i = 0; i < P.count; i++) { let v = [P.getX(i), P.getY(i), P.getZ(i)]; const key = v.map(t => Math.round(t * 500)).join(); if (!at.has(key)) { for (const [a, b, c, d] of cut) { const o = v[0] * a + v[1] * b + v[2] * c - d; if (o > 0) v = [v[0] - a * o, v[1] - b * o, v[2] - c * o]; } const m = 1 + .10 * (H(v[0] * 3 + k, v[2] * 3 + v[1]) - .5); at.set(key, p.length); p.push(v.map(t => t * m)); } ix.push(at.get(key)); }
  const n = p.map(() => [0, 0, 0]), F = []; for (let t = 0; t < ix.length; t += 3) { const [a, b, c] = [p[ix[t]], p[ix[t + 1]], p[ix[t + 2]]], u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]), f = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; F.push(f); for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) n[ix[t + j]][i] += f[i]; }
  const o = { p, n, ix, F, hard: level > 0 }; KIT.set(id, o); return o;
}
const M3 = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), VP = new THREE.Vector3(), VS = new THREE.Vector3(), VN = new THREE.Vector3(), CO = new THREE.Color();
export function stone(b, r, x, y, z, s, col, flat = .72) {
  const level = s > .85 ? 2 : s > .26 ? 1 : 0, K = shape(level, r() * 4 | 0), B = b.bin(s < .16 ? 'rock+' : 'rock'), k = B.p.length / 3; VS.set(s * r.r(.8, 1.25), s * flat * r.r(.8, 1.15), s * r.r(.75, 1.1)); M3.compose(VP.set(x, y, z), Q.setFromEuler(EU.set(r.r(-.35, .35), r() * TAU, r.r(-.35, .35))), VS); CO.set(col);
  const push = (p, n) => { VP.set(...p).applyMatrix4(M3); VN.set(n[0] / VS.x, n[1] / VS.y, n[2] / VS.z).applyQuaternion(Q).normalize(); B.p.push(VP.x, VP.y, VP.z); B.n.push(VN.x, VN.y, VN.z); B.u.push(VP.x, VP.z); B.c.push(CO.r, CO.g, CO.b); };
  if (!K.hard) { K.p.forEach((p, i) => push(p, K.n[i])); for (const i of K.ix) B.i.push(k + i); return; }
  for (let t = 0; t < K.ix.length; t++) { const f = K.F[t / 3 | 0], n = K.n[K.ix[t]], a = Math.hypot(...f) || 1, c = Math.hypot(...n) || 1; push(K.p[K.ix[t]], [0, 1, 2].map(i => f[i] / a * .95 + n[i] / c * .4)); B.i.push(k + t); }
}
const PALE = [0xe6dccb, 0xd9cfc0, 0xf2e8d8, 0xc9c0b4, 0xb8b0a8, 0xddcbb0], DUN = [0xd4ccc2, 0xbeb6ac, 0xe6dfd4, 0xa69e96, 0xcac0b2, 0x938c86];

// ---- plants
/** a clump of desert grass: thin blades that rise together, bend and hang, straw at the tips, with dead ones flat on the sand round it */
const STRAW = [[0x7d7a4a, 0xb8a670], [0x7a7848, 0xb0a066], [0x8f8150, 0xc9b684], [0x74764a, 0xa89c66], [0x9a8a5c, 0xd2c194]];
export function tussock(b, r, x, y, z, s, tier) {
  const [lo, hi] = r.pick(STRAW), lean = r() * TAU, blown = r.r(.2, .6); for (let j = 0, n = (tier ? 8 : 6) + s * (tier ? 10 : 5); j < n; j++) {
    const t = j * 2.4 + r() * 1.1, dead = r() < .2, h = dead ? .025 : s * (.22 + r() ** .7 * .55), l = s * (.10 + r() * .36) * (dead ? 1.6 : 1), w = .0042 + .0048 * s + (tier ? 0 : .004), q0 = Math.sqrt(r()) * s * .13, ox = Math.sin(t) * q0, oz = Math.cos(t) * q0, dx = Math.sin(t) + Math.sin(lean) * blown, dz = Math.cos(t) + Math.cos(lean) * blown, cx = Math.cos(t) * w, cz = -Math.sin(t) * w;
    const P = (k, v, q, g) => [x + ox + dx * l * k + cx * q * g, y + v, z + oz + dz * l * k + cz * q * g], a = P(0, -.01, -1, 1), c = P(0, -.01, 1, 1), d = P(.38, h * .74, 1, .8), e = P(.38, h * .74, -1, .8), tip = h * (.72 + r() * .3), f = P(1, tip, 1, .12), g = P(1, tip, -1, .12);
    b.quad('plain', a, c, d, e, dead ? hi : [lo, lo, hi, hi]); b.quad('plain', c, a, e, d, dead ? hi : [lo, lo, hi, hi]); b.quad('plain', e, d, f, g, hi); b.quad('plain', d, e, g, f, hi); } }
/** a dead thorn bush: bare grey twigs that fork, half blown over */
function dead(b, r, x, y, z, s) {
  const twig = (p, a, up, l, w, n) => { const q = [p[0] + Math.cos(a) * l * Math.cos(up), Math.max(y + .01, p[1] + Math.sin(up) * l), p[2] + Math.sin(a) * l * Math.cos(up)], c = r.pick([0x8c7f6e, 0x9d9180, 0x75695a]), o = [Math.sin(a) * w, 0, -Math.cos(a) * w]; for (const [u, v] of [[o, 1], [[0, w, 0], 1]]) { const A = p.map((t, i) => t - u[i]), B = p.map((t, i) => t + u[i]), C = q.map((t, i) => t + u[i] * .55), D = q.map((t, i) => t - u[i] * .55); b.quad('plain+', A, B, C, D, c); b.quad('plain+', B, A, D, C, c); void v; } if (n) for (let i = 0; i < 2; i++) twig(q, a + r.r(-1, 1), up + r.r(-.5, .5), l * r.r(.55, .85), w * .62, n - 1); };
  const g = r() * TAU; for (let i = 0; i < 3; i++) twig([x, y, z], g + i * 1.5 + r(), r.r(.25, 1), s * r.r(.3, .45), .011, 2);
}
// ---- what is thrown or falls from cars
function litter(b, r, x, z) {
  const k = r(), a = r() * TAU, c = Math.cos(a), s = Math.sin(a), P = (u, y, v) => [x + u * c + v * s, y, z - u * s + v * c], both = (p, q, u, v, col) => { b.quad('plain+', p, q, u, v, col); b.quad('plain+', q, p, v, u, col); };
  if (k < .34) { // a strip thrown off a lorry tyre
    const n = 7, L = r.r(.35, .95), w = r.r(.06, .11), cu = r.r(.2, .9); let p = null; for (let i = 0; i <= n; i++) { const t = i / n - .5, u = t * L, y = .012 + Math.max(0, (t * t * 4) * .16 * cu * (t > 0 ? 1 : .3)), v = Math.sin(t * 3 + cu * 5) * .07, j = w * (.55 + .45 * H(i, L)); const q = [P(u, y, v - j), P(u, y + .012, v + j)]; if (p) both(p[1], q[1], q[0], p[0], i & 1 ? 0x232221 : 0x2c2b29); p = q; } }
  else if (k < .62) { const col = r.pick([0xb9cdd2, 0xa9c2c4, 0xc8d2cc]), g = new THREE.CylinderGeometry(.031, .033, .17, 7, 1).rotateZ(Math.PI / 2).rotateY(a); g.scale(1, .78, 1); b.geo('plain+', g, col, new THREE.Matrix4().makeTranslation(x, .024, z)); b.geo('plain+', new THREE.CylinderGeometry(.013, .02, .045, 6).rotateZ(-Math.PI / 2).rotateY(a), r.pick([0x2f62a0, 0xe8e6e0, 0xb03a30]), new THREE.Matrix4().makeTranslation(x + .105 * c, .024, z - .105 * s)); }
  else if (k < .82) { const w = r.r(.12, .24), l = r.r(.16, .34), h = r.r(.02, .07); both(P(-l, .01, w), P(.0, h, w), P(.02, h * .8, -w), P(-l, .012, -w), 0xa98a60); both(P(0, h, w), P(l, .012, w * .9), P(l * .95, .02, -w), P(.02, h * .8, -w), 0x9a7c55); }
  else { const col = r.pick([0xe6e4dc, 0xd9d6cc, 0x2d5f8a]); for (let i = 0; i < 4; i++) { const u = r.r(-.1, .1), v = r.r(-.1, .1), h = r.r(.03, .11); both(P(u - .11, .01, v), P(u, h, v + .09), P(u + .12, .015, v + .02), P(u + .01, h * .5, v - .1), col); } }
}

/** the open plain in one square: bushy hollows, stony pans and long bare stretches between them */
export function* plain(b, c, tier, size) {
  const r = rng(Math.abs(c.k) * 2 + (c.x < 0 ? 78 : 77)), x0 = c.x - size / 2, z0 = c.z - size / 2; let n = 0;
  const free = (x, z) => { if (inVenue(x, z)) return 0; if (PLOTS.some(o => x > o.x0 - 1 && x < o.x1 + 1 && z > o.z0 - 1 && z < o.z1 + 1)) return 0; if (Math.abs(x) < 264 && z < 292) { const q = collide(x, z, .3); if (Math.hypot(q[0] - x, q[1] - z) > .01) return 0; } return 1; };
  for (const g of GROUND) {
    if (g.mat !== 'sand' || g.col === 0xffffff && g.z1 < 0) continue; const a = Math.max(x0, g.x0) + .4, e = Math.min(x0 + size, g.x1) - .4, p = Math.max(z0, g.z0) + .4, q = Math.min(z0 + size, g.z1) - .4; if (e <= a || q <= p) continue;
    const k = (e - a) * (q - p) / (tier ? 96 : 190); for (let i = 0; i < k; i++) {
      const X = a + r() * (e - a), Z = p + r() * (q - p), f = drift(X / 23, Z / 23) * .65 + drift(X / 7 + 40, Z / 7) * .35, put = (R, fn) => { const t = r() * TAU, d = R * (r() + r()) / 2, x = X + Math.cos(t) * d, z = Z + Math.sin(t) * d; if (x > a && x < e && z > p && z < q && free(x, z)) fn(x, z); };
      if (f > .54) { const m = r() * r() * 3.4; for (let j = 0; j < m; j++) put(2.6, (x, z) => { const s = .35 + r() ** 1.6 * 1.05; scrub(b, r, x, -.04, z, s); if (r() < .6) dead(b, r, x, 0, z, s * .8); }); for (let j = 0, t = 2 + r() * (tier ? 8 : 4); j < t; j++) put(4.2, (x, z) => tussock(b, r, x, 0, z, .16 + r() ** 2.2 * .8, tier)); if (r() < .22) put(3, (x, z) => dead(b, r, x, 0, z, r.r(.5, 1.1))); }
      else if (f < .43) { const R = r.r(1.2, 5); for (let j = 0, t = 4 + r() ** 2 * (tier ? 26 : 11); j < t; j++) put(R, (x, z) => { const s = .03 + r() ** 4 * .30; stone(b, r, x, s * .12, z, s, r.pick(PALE)); }); if (r() < .3) put(R + 2, (x, z) => tussock(b, r, x, 0, z, r.r(.14, .4), tier)); }
      else if (r() < .55) { put(2, (x, z) => tussock(b, r, x, 0, z, .14 + r() ** 2 * .6, tier)); if (r() < .4) put(2, (x, z) => { const s = .04 + r() ** 3 * .22; stone(b, r, x, s * .12, z, s, r.pick(PALE)); }); if (r() < .06) put(1, (x, z) => dead(b, r, x, 0, z, r.r(.4, .8))); }
      if (++n % 40 === 0) yield; } }
}
/** the strip between the kerb of the big road and the plain */
export function verge(b, R, a, e, tier) {
  const r = rng(Math.abs(Math.round(a * 5 + R.c * 3)) + 17), clear = u => !R.cross.some(q => Math.abs(u - q) < 3); for (const s of [-1, 1]) for (let u = a + r(); u < e;) {
    const f = drift(u / 9 + s * 50, R.c * .1 + s), at = (v0, v1, fn) => { const x = u + r.r(-.5, .5), z = R.c + s * (R.w + r.r(v0, v1)); if (x > a && x < e && clear(x)) fn(x, z); };
    if (f > .52) { at(.31, .5, (x, z) => tussock(b, r, x, 0, z, r.r(.1, .3), tier)); if (r() < .4) at(.8, 2.8, (x, z) => tussock(b, r, x, 0, z, .14 + r() ** 2 * .55, tier)); if (r() < .13) at(1.6, 2.6, (x, z) => scrub(b, r, x, -.04, z, r.r(.35, .75))); }
    else if (r() < (tier ? .9 : .5)) for (let i = 0, n = 1 + r() ** 2 * 7; i < n; i++) at(.36, .5 + r() * 2.4, (x, z) => { const q = .018 + r() ** 5 * .17; stone(b, r, x, q * .15, z, q, r.pick(PALE)); });
    if (r() < .30) at(.12, .26, (x, z) => { if (x > a + 2 && x < e - 2) lay(b, D.drift, x, .014 + r() * .004, z, r.r(1.6, 4.2), r.r(.5, .95), s > 0 ? 0 : Math.PI, 0xf0e6d8); });
    if (r() < .028) at(.4, 2.2, (x, z) => litter(b, r, x, z)); u += r.r(.35, 1.5) * (f > .3 ? 1 : 2.2); } }

/** the graded edge of the mountain road: gravel pushed up by the blade into a low broken ridge, spilling a little on to the tarmac */
export function shoulder(b, i0, i1, across) {
  const K = i => HILL[Math.max(0, Math.min(HILL.length - 1, i))], N = 4, base = new THREE.Color(0xeee6dc).multiplyScalar(.75); for (const s of [1, -1]) {
    const pos = [], col = [], ix = [], rows = (i1 - i0) * N + 1, cols = 6; for (let j = 0; j < rows; j++) {
      const i = i0 + Math.floor(j / N), t = (j % N) / N, [p, q, w, v] = [K(i - 1), K(i), K(i + 1), K(i + 2)], f = k => .5 * (2 * q[k] + (w[k] - p[k]) * t + (2 * p[k] - 5 * q[k] + 4 * w[k] - v[k]) * t * t + (3 * q[k] - p[k] - 3 * w[k] + v[k]) * t ** 3), A = across(i), B = across(Math.min(HILL.length - 1, i + 1)), nx = A[0] + (B[0] - A[0]) * t, nz = A[1] + (B[1] - A[1]) * t, x = f(0), z = f(1), y = q[2] + (w[2] - q[2]) * t - .14 * Math.max(0, Math.min(1, (332 - z) / 16)), n1 = drift(x / 2.1 + s * 9, z / 2.1), n2 = drift(x / 6.5, z / 6.5 + s * 31), n3 = drift(x / .9, z / .9 + s * 7), ridge = Math.max(0, n2 * 1.5 - .45) * (.5 + .6 * n3) * .15, out = 5.45 + n1 * .8 + n2 * 1.1;
      for (const [o, h, c] of [[3.62 - n1 * n1 * .34, .014, .92], [4.05 + n3 * .3, .020, .98], [5.05, .014, 1], [out - .3, .02 + ridge, 1.04], [out + .35, ridge * .45 - .06, .97], [out + 1.5 + n1 * .9, -.62, .9]]) { pos.push(x + nx * s * o, y + h, z + nz * s * o); const g = c * (.9 + .2 * n2); col.push(base.r * g, base.g * g, base.b * g); } }
    for (let j = 0; j < rows - 1; j++) for (let k = 0; k < cols - 1; k++) { const a = j * cols + k, c = a + cols; if (s > 0) ix.push(a, a + 1, c, c, a + 1, c + 1); else ix.push(a, c, a + 1, a + 1, c, c + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); const nn = g.attributes.normal.array, B = b.bin('rock'), k = B.p.length / 3; let up = 0; for (let i = 1; i < nn.length; i += 3) up += nn[i]; const d = up < 0 ? -1 : 1; for (let i = 0; i < nn.length; i += 3) if (i / 3 % cols > 3) { const y = nn[i + 1] * d + 2, l = Math.hypot(nn[i], y, nn[i + 2]); nn[i] /= l; nn[i + 1] = y / l * d; nn[i + 2] /= l; } for (let i = 0; i < pos.length; i += 3) { B.p.push(pos[i], pos[i + 1], pos[i + 2]); B.n.push(nn[i] * d, nn[i + 1] * d, nn[i + 2] * d); B.u.push(pos[i], pos[i + 2]); B.c.push(Math.min(1, col[i]), Math.min(1, col[i + 1]), Math.min(1, col[i + 2])); } for (let i = 0; i < ix.length; i += 3) d > 0 ? B.i.push(k + ix[i], k + ix[i + 1], k + ix[i + 2]) : B.i.push(k + ix[i], k + ix[i + 2], k + ix[i + 1]); }
}
/** beside the mountain road: rockfalls that fan out downhill, ledges showing through, thorn where water collects, chips along the edge */
export function* slopes(b, c, tier, size, lies) {
  const r = rng(Math.abs(c.k) + 9), S = HILL.filter(h => h[1] > 338 && Math.abs(h[0] - c.x) < size / 2 && Math.abs(h[1] - c.z) < size / 2); let n = 0;
  const off = (x, z, m) => Math.hypot(x - VIEW.x, z - VIEW.z) > VIEW.r + 2 && HILL.every(q => Math.hypot(q[0] - x, q[1] - z) > m), rock = (x, z, s, m = 6.7, f) => { if (off(x, z, m + s)) stone(b, r, x, lies(x, z, s * .8) - s * .16, z, s, r.pick(DUN), f); }, down = (x, z) => { const gx = lies(x - 2, z, .1) - lies(x + 2, z, .1), gz = lies(x, z - 2, .1) - lies(x, z + 2, .1), l = Math.hypot(gx, gz); return l < .05 ? [0, 0, 0] : [gx / l, gz / l, l / 4]; };
  for (const h0 of S) for (let pass = 0; pass < (tier ? 3 : 2); pass++) { const h = h0;
    for (let i = 0, t = r() * (tier ? 2.6 : 1.4); i < t; i++) { const a = r() * TAU, d = r.r(5.4, 7.6), x = h[0] + Math.cos(a) * d, z = h[1] + Math.sin(a) * d, s = .025 + r() ** 4 * .16; if (HILL.every(q => Math.hypot(q[0] - x, q[1] - z) > 5.35)) stone(b, r, x, lies(x, z, .1) + (HILL.some(q => Math.hypot(q[0] - x, q[1] - z) < 6.2) ? .1 : s * .1), z, s, r.pick(DUN)); }
    const wide = pass ? 34 : 13, X = h[0] + (r() + r() - 1) * wide, Z = h[1] + (r() + r() - 1) * wide, f = drift(X / 26 + 3, Z / 26), k = r(), D = down(X, Z), W = [-D[1], D[0]];
    if (D[2] > .28 && k < .5 && f < .62) { // a fall: the biggest pieces roll furthest
      const big = r.r(.35, 1.0) * (1 + D[2] * .5), L = r.r(4, 13); if (r() < .7) rock(X + D[0] * L * .9, Z + D[1] * L * .9, big); for (let i = 0, t = (tier ? 9 : 5) + r() * (tier ? 20 : 7); i < t; i++) { const u = r(), q = (r() + r() - 1) * (1 + L * u * .42); rock(X + D[0] * L * u + W[0] * q, Z + D[1] * L * u + W[1] * q, (.05 + r() ** 3 * .42) * (.45 + u * .8)); } }
    else if (k < .56 && D[2] > .12) { const a = Math.atan2(W[1], W[0]) + r.r(-.3, .3), m = 2 + r() * 6, tall = r.r(.6, 1.5); for (let i = 0; i < m; i++) { const u = (r() + r() - 1) * m * .8, q = r.r(-1.3, 1.3); rock(X + Math.cos(a) * u + W[1] * q, Z + Math.sin(a) * u - W[0] * q, tall * (.12 + r() ** 1.7 * .88), 7.2, r.r(.4, 1.05)); } } // a ledge of bedrock along the contour
    else if (f > .42) { const put = (R, fn) => { const x = X + r.r(-R, R), z = Z + r.r(-R, R); if (off(x, z, 6.6)) fn(x, z); }; for (let i = 0, t = 1 + r() * r() * 4; i < t; i++) put(3, (x, z) => scrub(b, r, x, lies(x, z, .25) - .05, z, (.35 + r() ** 1.5 * 1.15))); for (let i = 0, t = r() * (tier ? 8 : 4); i < t; i++) put(4, (x, z) => tussock(b, r, x, lies(x, z, .1), z, .15 + r() ** 2 * .55, tier)); if (r() < .3) put(3, (x, z) => dead(b, r, x, lies(x, z, .2), z, r.r(.5, 1.1))); }
    else for (let i = 0, t = 2 + r() * (tier ? 9 : 4); i < t; i++) rock(X + r.r(-5, 5), Z + r.r(-5, 5), .05 + r() ** 4 * .5);
    if (++n % 6 === 0) yield; }
}

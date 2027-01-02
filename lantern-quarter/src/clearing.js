/** In Hollow Wood, by the road: a stone cross with one candle, and the clearing where the charcoal is burnt. */
import * as THREE from '../vendor/three.module.js';
import { addCollider, rng } from './layout.js';
import { Instances, Kit } from './geo.js';
import { U } from './gfx.js';
import { Flames } from './drowned.js';
import { makeHalos, makeSmoke } from './fx.js';
import { Puffs } from './habits.js';
import { ease, rot, tool } from './hands.js';
import { CLEARING, CROSS, HEARTH, HEAP, HUT, MOUND, PILE, BLOCK, STAKE, ground, lumps } from './land.js';

const PI = Math.PI, TAU = PI * 2, V = THREE.Vector3, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const _c = new THREE.Color(), _d = new THREE.Color(), shade = (c, k) => _c.set(c).multiplyScalar(k).getHex(), blend = (a, b, t) => _c.set(a).lerp(_d.set(b), clamp(t)).getHex();

// ---------------------------------------------------------------- the mound
/** How high the mound stands at a share t of the way in from its foot (0) to its top (1). */
const swell = t => MOUND.h * (1.25 * t - 0.25 * t * t), crumb = (a, t) => 0.030 * lumps(Math.sin(a) * 5 + 3, Math.cos(a) * 5 + t * 9) + 0.014 * lumps(Math.sin(a) * 17, Math.cos(a) * 17 + t * 24);
/** A point of its skin, from its own middle: a is the way round (0 looks along +z), out: so far off the skin. */
const skin = (a, t, out = 0) => { const r = MOUND.r * (1 - t), h = swell(t) + crumb(a, t) * Math.min(1, (1 - t) * 6), k = MOUND.h * (1.25 - 0.5 * t) / MOUND.r, l = Math.hypot(1, k); return [Math.sin(a) * (r + out * k / l), h + out / l, Math.cos(a) * (r + out * k / l)]; };
const moundY = ground(MOUND.x, MOUND.z);

/** Turves laid like slates, each row over the one below. at(a, t, out): the ground they lie on. */
function turves(K, q, at, t0, t1, rows, span, skip = () => false, hue = 0x5c5a38) {
  for (let j = 0; j < rows; j++) { const t = mix(t0, t1, j / rows), p = at(0, t, 0), r = Math.hypot(p[0], p[2]), n = Math.max(5, Math.round(TAU * r / 0.40)), o = q() * TAU, h = (t1 - t0) / rows * 1.42;
    for (let i = 0; i < n; i++) { const a = o + (i + q.range(-0.10, 0.10)) / n * TAU, w = TAU / n * q.range(0.98, 1.12), T = t + q.range(-0.10, 0.10) * h, th = q.range(0.040, 0.062), A = q.range(0, 9), brown = q.range(0, 0.75), k = q.range(0.72, 1.08), tilt = q.range(-0.12, 0.12); if (skip(a, w / 2, T, T + h)) continue;
      K.sheet('turf', 8, 7, (u, v) => { const x = u * 2 - 1, y = v * 2 - 1, e = Math.max(Math.abs(x), Math.abs(y)), c = Math.max(0, Math.hypot(x, y) - 1.10) * 0.45, X = x * (1 - c) + 0.10 * lumps(y * 2 + A, x + A) * e, Y = y * (1 - c) + 0.10 * lumps(x * 2.2 + A, y) * e; return at(a + X * w / 2, T + (Y + 1) / 2 * h + tilt * X * h, th * (1 - Math.pow(e, 7) * 1.5) + 0.032 * (1 - v) + 0.012 * lumps(x * 3 + A, y * 3)); },
        (u, v) => { const e = Math.max(Math.abs(u * 2 - 1), Math.abs(v * 2 - 1)); return shade(blend(blend(hue, 0x4e4230, brown), 0x3a3026, (e - 0.72) * 3.2), k * (0.92 + 0.10 * lumps(u * 6 + A, v * 6))); }, null, 0.42, 0.34, q() * 2, q() * 2); } }
}

/** A field stone or a lump of earth round c, r in size; its two poles lie at its sides, out of sight. */
function lump(K, mat, c, r, k, col, flat = 0.75, nu = 14, nv = 9, bump = 0.22) {
  K.sheet(mat, nu, nv, (u, v) => { const b = u * TAU, w = v * PI, X = Math.cos(w), Y = Math.sin(b) * Math.sin(w), Z = Math.cos(b) * Math.sin(w), g = r * (1 + bump * lumps(X * 1.5 + k, Z * 1.5 + Y * 1.1 + k) + bump * 0.3 * lumps(X * 4 + k, Z * 4 + Y * 3)); return [c[0] + X * g * 1.12, c[1] + Y * g * flat, c[2] + Z * g]; }, col, null, r * 5, r * 3, k, k);
}
/** A heap seen as one skin, its grain running straight over the top: f(a, k) with k from 0 in the middle to 1 at the foot. */
function dome(K, mat, n, f, col, size) { const at = (u, v) => { const x = v * 2 - 1, z = u * 2 - 1, X = x * Math.sqrt(1 - z * z / 2), Z = z * Math.sqrt(1 - x * x / 2); return [Math.atan2(X, Z), Math.min(1, Math.hypot(X, Z))]; }; K.sheet(mat, n, n, (u, v) => f(...at(u, v)), (u, v) => col(...at(u, v)), null, size, size); }
/** A bar of dressed stone with worn edges, square to its length, from p to q; half sizes at each end. */
function bar(K, p, q, A, B, seed, col, nv = 14, side = [1, 0, 0]) {
  const a = new V(...p), d = new V(...q).sub(a), l = d.length(); d.divideScalar(l); const s = new V(...side), n = new V().crossVectors(s, d), pt = new V(), sq = (x, y) => Math.sign(x) * Math.pow(Math.abs(x), y);
  const at = (b, g, e, up) => { const c = Math.cos(b), o = Math.sin(b), w = mix(A[0], B[0], g), h = mix(A[1], B[1], g), m = Math.min(w, h), k = (1 - 0.020 * clamp(0.3 + lumps(b * 1.3 + seed, g * l * 4)) * (Math.abs(c * o) > 0.36 ? 1 : 0)) * e, wear = 0.0028 * lumps(b * 2.1 + seed, g * l * 6) + 0.003 * lumps(b * 6, g * l * 17 + seed); pt.copy(a).addScaledVector(d, g * l + up).addScaledVector(s, sq(c, 0.24) * (w + wear) * k).addScaledVector(n, sq(o, 0.24) * (h + wear) * k); return [pt.x, pt.y, pt.z]; };
  const tone = (x, y) => shade(blend(col, 0x5c6444, clamp((lumps(x * 1.9 + seed, y * 3.4) - 0.05) * 1.8) * 0.7), 0.90 + 0.13 * lumps(x * 5, y * 11 + seed)), G = v => { const j = v * (nv + 4); return j < 2 ? [0, 0.955 + 0.045 * Math.sin(j / 2 * PI / 2), 0.012 * (j / 2)] : j > nv + 2 ? [1, 0.955 + 0.045 * Math.sin((nv + 4 - j) / 2 * PI / 2), -0.012 * (nv + 4 - j) / 2] : [mix(0.012 / l, 1 - 0.012 / l, (j - 2) / nv), 1, 0]; }, per = 4 * (Math.max(A[0], B[0]) + Math.max(A[1], B[1]));
  K.sheet('stone', 36, nv + 4, (u, v) => { const [g, e, up] = G(v); return at(-u * TAU, g, e, up); }, (u, v) => tone(u * 3.6, v * l), null, per, l, seed, seed * 0.7);
  for (const g of [0, 1]) K.sheet('stone', 10, 10, (u, v) => { const x = u * 2 - 1, y = (1 - v * 2) * (g ? 1 : -1), e = 0.972 * (1 - 0.075 * Math.pow(x * x * y * y, 3)), m = Math.max(Math.abs(x), Math.abs(y)); pt.copy(a).addScaledVector(d, g * l + (g ? 1 : -1) * (0.004 * (1 - Math.pow(m, 4)) - 0.0015 + 0.0025 * lumps(x * 3 + seed, y * 3))).addScaledVector(s, x * e * mix(A[0], B[0], g)).addScaledVector(n, y * e * mix(A[1], B[1], g)); return [pt.x, pt.y, pt.z]; }, (u, v) => tone(u * 1.3 + 4, v * 0.3), null, 2 * mix(A[0], B[0], g), 2 * mix(A[1], B[1], g), seed, seed); // its ends, dressed flat
}

function cross(K, q) {
  const { x, z, yaw } = CROSS, y = ground(x, z); K.tag = 'cross'; K.frame(x, y, z, yaw);
  // two steps of old stones, settled this way and that
  for (const [h0, h1, w, n] of [[-0.25, 0.20, 0.66, 2], [0.19, 0.42, 0.42, 2]]) for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { const s = w * 2 / n, g = 0.006, X = -w + i * s, Z = -w + k * s; { const k = h0 < 0 ? 0.018 : 0; K.push(X + s / 2, 0, Z + s / 2, q.range(-0.02, 0.02), q.range(-k, k), q.range(-k, k)); } bar(K, [0, h0, 0], [0, h1 + (h0 < 0 ? q.range(-0.010, 0.006) : 0), 0], [s / 2 - g, s / 2 - g], [s / 2 - g, s / 2 - g], q() * 40, shade(0x86847a, q.range(0.86, 1.06)), 8); K.pop(); }
  K.push(0, 0.40, -0.05, 0, -0.030, 0.038); bar(K, [0, -0.04, 0], [0, 1.86, 0], [0.135, 0.105], [0.098, 0.082], 3.1, 0x8a887e, 30); bar(K, [-0.44, 1.32, 0], [0.40, 1.32, 0], [0.105, 0.080], [0.100, 0.078], 8.7, 0x88867c, 18, [0, 1, 0]);
  K.pop();
  // the candle: on the upper step out of the wind, in the wax of those before it
  const cy = 0.418, cx = 0.17, cz = 0.225, wax = 0xe6dabc, drip = (px, pz, r, h, k) => K.lathe('plain', px, cy - 0.004, pz, [[r * 2.3, 0], [r * 2.0, 0.006], [r * 1.35, 0.011], [r * 1.06, 0.022], [r, h * 0.5], [r * 0.98, h - 0.006], [r * 0.88, h], [r * 0.55, h - 0.004], [0.001, h - 0.007]], 18, shade(wax, k));
  K.sheet('plain', 26, 5, (u, v) => { const a = u * TAU, r = (0.085 + 0.022 * lumps(Math.cos(a) * 2, Math.sin(a) * 2 + 3)) * (1 - v); return [cx + Math.sin(a) * r * 1.3, cy + 0.007 * Math.sqrt(v), cz + Math.cos(a) * r]; }, shade(wax, 0.90)); drip(cx, cz, 0.019, 0.115, 1); for (const [a, r, h] of [[0.9, 0.055, 0.026], [2.6, 0.050, 0.014], [4.5, 0.066, 0.034]]) drip(cx + Math.sin(a) * r * 1.3, cz + Math.cos(a) * r, 0.016, h, 0.82);
  K.tube('plain', [[cx, cy + 0.100, cz], [cx + 0.0015, cy + 0.117, cz], [cx + 0.004, cy + 0.123, cz]], 0.0014, 5, 0x17120e);
  { const p = [-0.19, 0.418, 0.21]; for (let i = 0; i < 7; i++) { const a = -0.5 + i * 0.16, l = q.range(0.17, 0.25); K.tube('plain', [[p[0] - 0.09, p[1] + 0.006 + i * 0.002, p[2] + 0.02 * i / 7], [p[0], p[1] + 0.014 + (i % 3) * 0.004, p[2] + a * 0.05], [p[0] - 0.09 + l, p[1] + 0.012 + (i % 2) * 0.006, p[2] + a * 0.16]], 0.0021, 4, 0x6a6238); K.sheet('plain', 8, 5, (u, v) => { const b = u * TAU, r = 0.017 * Math.sin(PI * (0.12 + v * 0.80)) * (1 + 0.22 * Math.cos(b * 5)); return [p[0] - 0.09 + l + Math.cos(b) * r, p[1] + 0.006 + v * 0.021 + (i % 2) * 0.006, p[2] + a * 0.16 - Math.sin(b) * r]; }, shade([0x8a5a4a, 0x9a8a5a, 0x7a4a52][i % 3], q.range(0.8, 1.05))); } K.tube('rope', [[p[0] - 0.030, p[1] + 0.001, p[2] - 0.022], [p[0] - 0.030, p[1] + 0.026, p[2]], [p[0] - 0.030, p[1] + 0.001, p[2] + 0.022]], 0.0024, 5, 0xa8946c); } // field flowers, dry long since
  const w = K.world(cx + 0.002, cy + 0.146, cz); K.frame(0, 0, 0); return w;
}

function mound(K, q) {
  K.tag = 'burn'; K.frame(MOUND.x, moundY, MOUND.z); const under = (a, t) => t < 0 ? [Math.sin(a) * (MOUND.r + 0.45), -0.30, Math.cos(a) * (MOUND.r + 0.45)] : skin(a, t);
dome(K, 'earth', 64, (a, k) => under(a, k > 0.93 ? -1 : 1 - k / 0.93), (a, k) => { const t = 1 - k, n = lumps(Math.sin(a) * k * 7, Math.cos(a) * k * 7); return shade(blend(blend(0x6a5c4a, 0x4c4236, 0.5 + 0.6 * n), 0x2c2826, (t - 0.80) * 5), 0.95); }, 7);
  turves(K, q, skin, 0.015, 0.36, 4, 0, () => false, 0x545234);
  for (let i = 0; i < 90; i++) { const a = q() * TAU, t = 0.36 + 0.55 * q(), s = q.range(0.012, 0.045); lump(K, 'earth', skin(a, t, s * 0.2), s, q() * 9, shade(0x5c5042, q.range(0.6, 1.1)), 0.7, 7, 5); }
  // the mouth at the top, propped round with stones, black inside
  K.lathe('plain', 0, MOUND.h - 0.09, 0, [[0.30, 0.02], [0.26, 0.095], [0.20, 0.13], [0.15, 0.12], [0.125, 0.02], [0.001, -0.02]], 26, 0x1c1815);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + q.range(-0.1, 0.1); lump(K, 'stone', [Math.sin(a) * 0.235, MOUND.h + 0.015, Math.cos(a) * 0.235], q.range(0.060, 0.085), q() * 9, shade(0x5a544c, q.range(0.6, 1))); }
  // the draught holes along its foot
  const holes = []; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.30, p = skin(a, 0.40, 0.012), k = [Math.sin(a), Math.cos(a)]; holes.push([a, p]); K.push(p[0], p[1], p[2], a, 0.62 - PI / 2); K.lathe('plain', 0, 0, 0, [[0.105, -0.05], [0.090, 0.012], [0.066, 0.018], [0.050, 0.004], [0.044, -0.05], [0.001, -0.06]], 16, 0x211c18); K.pop(); }
  // a ladder lying on it, to get at the top by
  { const a = MOUND.ladder, L = [0.02, 0.20, 0.40, 0.60, 0.80, 0.92].map(t => t), side = s => L.map(t => { const p = skin(a, t, 0.10 + (t < 0.05 ? 0.0 : 0)); return [p[0] + Math.cos(a) * s * 0.19, p[1], p[2] - Math.sin(a) * s * 0.19]; }), l = side(-1), r = side(1); for (const s of [l, r]) { const f = s[0], g = s[5], m = s.map((_, i) => { const k = i / 5; return [mix(f[0], g[0], k), mix(f[1], g[1], k) + 0.16 * Math.sin(PI * k), mix(f[2], g[2], k)]; }); K.loft('wood', m, m.map(() => [0.027, 0.030]), 9, 0x7a6a54); s.m = m; } for (let i = 0; i < 8; i++) { const k = (i + 0.6) / 8 * 5, j = Math.min(4, k | 0), f = k - j, on = s => [0, 1, 2].map(c => mix(s.m[j][c], s.m[j + 1][c], f)); K.loft('wood', [on(l), on(r)], [[0.017, 0.017], [0.017, 0.017]], 7, 0x867458); } }
  const top = K.world(0, MOUND.h + 0.10, 0), vents = holes.map(([a, p]) => K.world(...p)); K.frame(0, 0, 0); return { top, vents };
}

function hut(K, q) {
  const { x, z, yaw } = HUT, y = ground(x, z), R = 1.50, H = 2.35, DW = 0.40, DH = 1.36, r = t => R * Math.pow(1 - t * 0.965, 0.90), at = (a, t, out = 0) => { const l = r(t) + out * 0.86; return [Math.sin(a) * l, H * t + out * 0.5, Math.cos(a) * l]; }, tD = DH / H, open = t => t < tD ? Math.asin(Math.min(0.98, DW / r(t))) : 0;
  K.tag = 'burn'; K.frame(x, y, z, yaw);
  for (const [o, m, c] of [[0, 'earth', 0x54483a], [-0.13, 'wood', 0x5a4c3a]]) { const inner = o < 0, f = (t, u) => { const d = open(t); return at(mix(d, TAU - d, inner ? 1 - u : u), t, o); }; K.sheet(m, 40, 12, (u, v) => { const p = f(v * tD * 0.9999, u); if (v === 0) p[1] = -0.2; return p; }, c, null, 9, 1.6); K.sheet(m, 40, 9, (u, v) => { const t = mix(tD, 1, v); return at((inner ? 1 - u : u) * TAU, t, o); }, c, null, 6, 1.2); }
  for (const s of [-1, 1]) K.sheet('earth', 3, 12, (u, v) => { const t = v * tD * 0.9999, a = s * open(t); return at(a, t, mix(s > 0 ? -0.13 : 0, s > 0 ? 0 : -0.13, u)); }, 0x3e342a, null, 0.13, 1.6); K.sheet('earth', 12, 3, (u, v) => { const d = open(tD * 0.9999); return at(mix(-d, d, u), tD, mix(-0.13, 0, v)); }, 0x3a3028, null, 0.8, 0.13);
  turves(K, q, at, 0.01, 0.90, 8, 0, (a, w, t0, t1) => { const b = Math.atan2(Math.sin(a), Math.cos(a)); return t0 < tD + 0.015 && Math.abs(b) - w * 0.93 < open(clamp(t0)) + 0.02; }, 0x5e6238);
  // short pieces fill in to the door posts, where a whole turf would not go
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const t0 = i / 6 * tD, h = tD / 6 * 1.3, A = q() * 9, b = open(t0) + 0.03, w = q.range(0.30, 0.42), k = q.range(0.7, 1.0); K.sheet('turf', 6, 6, (u, v) => { const X = u * 2 - 1, Y = v * 2 - 1, e = Math.max(Math.abs(X), Math.abs(Y)), t = t0 + v * h, d = Math.max(open(Math.min(t, tD * 0.999)), t > tD ? 0.3 : 0) + 0.05; return at(s * d + (s > 0 ? u : u - 1) * w, t, 0.042 * (1 - Math.pow(e, 7) * 1.5) + 0.028 * (1 - v) + 0.010 * lumps(u * 5 + A, v * 5)); }, (u, v) => shade(blend(0x5a5a36, 0x43382a, 0.4 + 0.5 * lumps(u * 4 + A, v * 4)), k), null, 0.4, 0.34, q(), q()); }
  // its bones: poles that cross over the top, two for the door and one over it
  for (let i = 0; i < 9; i++) { const a = (i + 0.5) / 9 * TAU, b = at(a, 0.80, -0.05), t = [Math.sin(a + PI) * 0.17 * q.range(0.7, 1.3), H + q.range(0.24, 0.50), Math.cos(a + PI) * 0.17]; K.loft('bark', [b, [(b[0] + t[0]) / 2, (b[1] + t[1]) / 2, (b[2] + t[2]) / 2], t], [[0.036, 0.036], [0.032, 0.032], [0.025, 0.025]], 8, shade(0x8a7c68, q.range(0.8, 1.1))); }
  for (const s of [-1, 1]) K.loft('bark', [-0.10, 0.2, 0.45, 0.62, 0.70].map(k => { const t = Math.max(0, k), p = at(s * open(Math.min(t, tD * 0.999)), t, 0.045); p[0] = s * (DW + 0.02) * (k > 0.6 ? 1 - (k - 0.6) * 1.2 : 1); if (k < 0) p[1] = -0.2; return p; }), [0.046, 0.044, 0.041, 0.038, 0.036].map(r => [r, r]), 9, 0x8c7e68); { const p = at(0, tD, 0.09); K.loft('bark', [[-DW - 0.16, p[1], p[2] - 0.06], [0, p[1] + 0.012, p[2] + 0.005], [DW + 0.17, p[1] - 0.01, p[2] - 0.06]], [[0.040, 0.040], [0.043, 0.043], [0.036, 0.036]], 9, 0x86785f);
    K.sheet('cloth', 26, 14, (u, v) => { const w = mix(0.24, 0.17, Math.sin(PI * Math.min(1, v * 1.15)) * 0.8), X = -DW + 0.015 + u * w, h = v * (DH - 0.10), t = clamp((p[1] - h) / H, 0, 1); return [X, p[1] - 0.035 - h, Math.cos(open(Math.min(t, tD * 0.99))) * r(t) - 0.035 + 0.030 * Math.sin(u * 21 + v * 2) * (0.5 + v * 0.5)]; }, (u, v) => shade(0x6e604a, 0.82 + 0.16 * Math.sin(u * 21 + v * 2) - 0.2 * clamp((v - 0.8) * 4)), () => 0, 0.9, 1.3); } // sacking, drawn to one side
  // a bed of bracken and an old blanket
  K.sheet('turf', 20, 12, (u, v) => { const X = mix(-0.98, 0.98, u), Z = mix(-0.18, -0.98, v), e = Math.max(Math.abs(u * 2 - 1), Math.abs(v * 2 - 1)); return [X * (1 - 0.16 * v), 0.20 * (1 - Math.pow(e, 5)) + 0.025 * lumps(u * 9, v * 7), Z]; }, (u, v) => shade(0x7a6238, 0.8 + 0.3 * lumps(u * 16, v * 14)), null, 2, 1); K.sheet('cloth', 20, 12, (u, v) => { const X = mix(-0.72, 0.42, u), Z = mix(-0.14, -0.90, v), e = Math.max(Math.abs(u * 2 - 1), Math.abs(v * 2 - 1)); return [X, 0.235 * (1 - Math.pow(e, 7) * 0.92) + 0.022 * lumps(u * 6, v * 5), Z]; }, (u, v) => (v * 9 % 3) < 0.5 ? 0x8a7a5a : 0x54483e, () => 0, 1.4, 0.9);
  // a rake with wooden teeth against its side
  { const a = -1.02, g = [Math.sin(a) * (R + 0.42), 0.0, Math.cos(a) * (R + 0.42)], t = at(a, 0.72, 0.09), e = [mix(g[0], t[0], 1.06), mix(g[1], t[1], 1.06), mix(g[2], t[2], 1.06)]; K.loft('wood', [g, [(g[0] + e[0]) / 2, (g[1] + e[1]) / 2, (g[2] + e[2]) / 2], e], [[0.015, 0.015], [0.016, 0.016], [0.014, 0.014]], 8, 0x8a7656); const sx = Math.cos(a), sz = -Math.sin(a), h = [mix(g[0], e[0], 0.97), mix(g[1], e[1], 0.97), mix(g[2], e[2], 0.97)]; K.loft('wood', [[h[0] - sx * 0.27, h[1], h[2] - sz * 0.27], [h[0] + sx * 0.27, h[1], h[2] + sz * 0.27]], [[0.019, 0.019], [0.019, 0.019]], 8, 0x7c6a4c); for (let i = 0; i < 9; i++) { const k = (i - 4) * 0.062, b = [h[0] + sx * k, h[1], h[2] + sz * k]; K.loft('wood', [b, [b[0] + Math.sin(a) * 0.085, b[1] + 0.02, b[2] + Math.cos(a) * 0.085]], [[0.0075, 0.0075], [0.0045, 0.0045]], 6, 0x8a7656); } }
  K.frame(0, 0, 0);
}

/** A round billet from p to q, its cut ends pale. */
function billet(K, p, q, r, tone, cut) {
  const d = [0, 1, 2].map(i => q[i] - p[i]), l = Math.hypot(...d), at = k => [0, 1, 2].map(i => p[i] + d[i] / l * k); K.loft('bark', [p, at(l / 2), q], [[r, r * 0.94], [r * 1.02, r * 0.97], [r * 0.95, r]], 11, tone, 0, false); K.loft('wood', [at(0.006), at(0)], [[r * 0.97, r * 0.91], [r * 0.93, r * 0.87]], 11, cut); K.loft('wood', [at(l - 0.006), at(l)], [[r * 0.92, r * 0.97], [r * 0.88, r * 0.93]], 11, cut);
}
function woodpile(K, q) {
  K.tag = 'burn'; K.frame(PILE.x, ground(PILE.x, PILE.z), PILE.z, PILE.yaw); const r = 0.082, W = 2.1; for (const s of [-0.34, 0.34]) K.loft('bark', [[-W / 2 - 0.1, 0.03, s], [W / 2 + 0.1, 0.03, s]], [[0.05, 0.05], [0.045, 0.045]], 9, 0x6a5e4c);
  for (let j = 0; j < 6; j++) { const n = 12 - (j % 2); for (let i = 0; i < n; i++) { if (j === 5 && (i < 2 || i > 7)) continue; const X = (i - (n - 1) / 2) * r * 2.10, Y = 0.075 + r + j * r * 1.80, o = q.range(-0.05, 0.05), g = q.range(0.88, 1.08) * r; billet(K, [X + q.range(-0.012, 0.012), Y, -0.46 + o], [X + q.range(-0.012, 0.012), Y + q.range(-0.006, 0.006), 0.46 + o], g, shade(0x857a68, q.range(0.75, 1.1)), shade(0xa88c60, q.range(0.75, 1.0))); } }
  for (const s of [-1, 1]) for (const e of [-0.30, 0.30]) K.loft('bark', [[s * (W / 2 + 0.05), -0.3, e], [s * (W / 2 + 0.07), 1.22, e]], [[0.036, 0.036], [0.028, 0.028]], 8, 0x7a6e5a); // stakes at its ends
  // the block, and the axe left standing in it
  K.frame(BLOCK.x, ground(BLOCK.x, BLOCK.z), BLOCK.z, 0.7); K.lathe('bark', 0, -0.06, 0, [[0.30, 0], [0.265, 0.12], [0.255, 0.30], [0.258, 0.52]], 20, 0x81745f); K.lathe('wood', 0, -0.06, 0, [[0.256, 0.518], [0.246, 0.527], [0.13, 0.530], [0.001, 0.528]], 20, 0x9a8260);
  K.push(0.02, 0.475, 0.02, 0.4, 0, 0); { const ax = [[-0.030, 0.02], [0.012, 0.055], [0.11, 0.055]]; K.sheet('metal', 10, 8, (u, v) => { const k = v * 2 - 1, a = (u < 0.5 ? 1 : -1), g = u < 0.5 ? u * 2 : 2 - u * 2, X = mix(-0.045, 0.155, g), h = mix(0.072, 0.034, Math.min(1, g * 1.25)), th = 0.019 * Math.min(1, g * 1.6 + 0.02); return [a * th * Math.sqrt(Math.max(0, 1 - k * k * k * k)), X, k * h]; }, (u) => { const g = u < 0.5 ? u * 2 : 2 - u * 2; return g < 0.2 ? 0x8a8c8c : 0x34322f; }); K.loft('wood', [[0, 0.115, 0.055], [0, 0.118, -0.12], [0, 0.135, -0.36], [0, 0.128, -0.60], [0, 0.150, -0.68]], [[0.012, 0.017], [0.013, 0.018], [0.012, 0.017], [0.013, 0.019], [0.016, 0.022]], 10, 0x9a7e56); } K.pop();
  for (let i = 0; i < 46; i++) { const a = q() * TAU, d = 0.32 + 0.6 * Math.sqrt(q()), X = Math.sin(a) * d, Z = Math.cos(a) * d, w = q.range(0.012, 0.028), l = q.range(0.03, 0.075); K.push(X, 0.004 + ground(BLOCK.x + X, BLOCK.z + Z) - ground(BLOCK.x, BLOCK.z), Z, q() * TAU, q.range(-0.15, 0.15), q.range(-0.2, 0.2)); K.box('wood', -w / 2, 0, -l / 2, w, 0.005, l, shade(0xb09468, q.range(0.65, 1))); K.pop(); } // chips
  K.frame(0, 0, 0);
}
function hearth(K, q) {
  const { x, z } = HEARTH, y = ground(x, z); K.tag = 'burn'; K.frame(x, y, z); K.lathe('plain', 0, -0.03, 0, [[0.44, 0], [0.36, 0.045], [0.18, 0.060], [0.001, 0.066]], 24, 0x2a2624);
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + q.range(-0.08, 0.08); lump(K, 'stone', [Math.sin(a) * 0.40, 0.035, Math.cos(a) * 0.40], q.range(0.085, 0.120), q() * 9, shade(0x6e6a62, q.range(0.8, 1.05)), 0.74, 18, 12); }
  for (const [a, h] of [[0.3, 0.09], [2.5, 0.10], [4.4, 0.085]]) K.loft('bark', [[Math.sin(a) * 0.29, h * 0.7, Math.cos(a) * 0.29], [Math.sin(a) * 0.04, h + 0.02, Math.cos(a) * 0.04]], [[0.034, 0.034], [0.026, 0.026]], 8, 0x2a2522); // three ends pushed in to the middle
  { const g = [HEARTH.seat[0] - x, 0, HEARTH.seat[1] - z], a = HEARTH.seat[2], u = [Math.cos(a), Math.sin(a)], dy = ground(...HEARTH.seat) - y; const e = s => [g[0] + u[0] * s, dy + 0.155, g[2] + u[1] * s]; billet(K, e(-0.52), e(0.52), 0.175, 0x7c705c, 0x8c7452); } // a log to sit on
  { const k = [-0.30, 0.30]; K.lathe('metal', k[0], 0.085, k[1], [[0.001, 0], [0.060, 0.002], [0.082, 0.02], [0.088, 0.055], [0.078, 0.095], [0.052, 0.115], [0.050, 0.118], [0.050, 0.122], [0.012, 0.134], [0.010, 0.142], [0.014, 0.152], [0.001, 0.158]], 20, 0x24211f); K.tube('metal', [[k[0] + 0.068, 0.145, k[1]], [k[0] + 0.112, 0.175, k[1]], [k[0] + 0.128, 0.205, k[1]]], 0.0095, 7, 0x24211f); K.tube('metal', Array.from({ length: 11 }, (_, i) => { const a = i / 10 * PI; return [k[0], 0.185 + Math.sin(a) * 0.095, k[1] + Math.cos(a) * 0.066]; }), 0.0045, 6, 0x2c2a28); } // a kettle, black with use, on two of the stones
  K.frame(0, 0, 0);
}
function heap(K, q) {
  K.tag = 'burn'; K.frame(HEAP.x, ground(HEAP.x, HEAP.z), HEAP.z); dome(K, 'earth', 30, (a, k) => { const r = HEAP.r * k * (1 + 0.10 * lumps(Math.sin(a) * 1.7 + 4, Math.cos(a) * 1.7)), x = Math.sin(a) * r, z = Math.cos(a) * r; return [x, k > 0.995 ? -0.12 : HEAP.h * (1 - Math.pow(k, 1.7)) * (1 + 0.07 * lumps(x * 6, z * 6)) - 0.02, z]; }, (a, k) => shade(0x584a3a, 0.86 + 0.16 * lumps(Math.sin(a) * k * 5, Math.cos(a) * k * 5)), 2.4);
  for (let i = 0; i < 70; i++) { const a = q() * TAU, k = Math.sqrt(q()) * 1.15, s = q.range(0.012, 0.042), v = Math.max(0, 1 - k), h = k < 1 ? HEAP.h * (1 - Math.pow(1 - v, 1.7)) - 0.02 : 0, p = [Math.sin(a) * HEAP.r * k, h + s * 0.2, Math.cos(a) * HEAP.r * k]; lump(K, 'earth', p, s, q() * 9, shade(0x54463a, q.range(0.65, 1.1)), 0.75, 7, 5); }
  K.frame(0, 0, 0);
}

/** A crooked stake driven in, with a lantern on its one short branch. */
function stake(K, q) {
  const h = 1.84; K.tag = 'burn'; K.frame(STAKE.x, ground(STAKE.x, STAKE.z), STAKE.z, 0.5); K.loft('bark', [[0.02, -0.25, 0], [0, 0.3, 0.012], [0.016, 0.8, 0], [-0.006, 1.3, 0.012], [0.008, 1.72, 0.004], [0.030, 2.02, 0]], [[0.040, 0.040], [0.036, 0.037], [0.033, 0.034], [0.031, 0.030], [0.030, 0.029], [0.019, 0.019]], 11, 0x8a7c66); K.loft('wood', [[0.030, 2.02, 0], [0.032, 2.030, 0]], [[0.018, 0.018], [0.013, 0.013]], 11, 0xa08a62);
  K.loft('bark', [[0.004, 1.60, 0.006], [0.07, 1.70, 0.012], [0.165, 1.80, 0.008], [0.235, 1.90, 0], [0.262, 1.965, -0.004]], [[0.024, 0.024], [0.020, 0.020], [0.0165, 0.0165], [0.013, 0.013], [0.008, 0.008]], 9, 0x86785f); const w = K.world(0.172, h - 0.012, 0.008); K.frame(0, 0, 0); return w;
}

// ---------------------------------------------------------------- the shovel and what is on it
const LB = 0.27, CRANK = 0.49, cc = Math.cos(CRANK), sc = Math.sin(CRANK);
/** Where the blade meets the shaft is its origin; the shaft goes up its +y, the hollow of the blade looks along +z and up. */
function shovel(mats) {
  const K = new Kit(), g = new THREE.Group(); K.tag = 0; K.frame(0, 0, 0); const blade = (u, v, back) => { const x = (u * 2 - 1), w = 0.118 * (1 - 0.22 * Math.pow(v, 6)) * (0.80 + 0.20 * Math.min(1, v * 6)), l = v * LB * (1 - 0.10 * x * x * Math.pow(v, 3)), lift = 0.026 * x * x - 0.006 - (back ? 0.0035 : 0), y = -l * cc - lift * -sc, z = l * sc + lift * cc; return [x * w, y, z]; };
  const iron = (u, v) => shade(v > 0.90 ? 0x74726c : v > 0.55 ? 0x56524c : 0x3c3834, 1); K.sheet('metal', 12, 12, (u, v) => blade(1 - u, v, false), (u, v) => iron(u, v)); K.sheet('metal', 12, 12, (u, v) => blade(u, v, true), (u, v) => iron(u, v)); 
  K.loft('metal', [[0, -0.055 * cc, 0.055 * sc + 0.006], [0, 0.0, 0.002], [0, 0.06, 0], [0, 0.17, 0]], [[0.030, 0.012], [0.022, 0.018], [0.0195, 0.0195], [0.0180, 0.0180]], 12, 0x34302c); K.loft('wood', [[0, 0.10, 0], [0, 0.5, 0.004], [0, 0.8, 0.002], [0, 1.035, 0]], [[0.0160, 0.0160], [0.0155, 0.0155], [0.0150, 0.0150], [0.0160, 0.0160]], 12, 0x9a8058); K.loft('wood', [[0, 1.030, 0], [0, 1.050, 0]], [[0.0175, 0.0175], [0.0120, 0.0120]], 12, 0x8a7048);
  for (const m of K.build(g, mats)) m.castShadow = true;
  const L = new THREE.Group(); K.sheet('earth', 18, 9, (u, v) => { const a = u * TAU, r = 1 - v, x = Math.sin(a) * r * 0.104, l = 0.145 + Math.cos(a) * r * 0.118, h = 0.072 * (1 - Math.pow(r, 2.4)) + 0.012 * lumps(Math.sin(a) * r * 3 + 5, Math.cos(a) * r * 3) * (1 - r * r) + 0.026 * (x / 0.118) ** 2 - 0.004; return [x, -l * cc + h * sc, l * sc + h * cc]; }, (u, v) => shade(0x5a4c3c, 0.85 + 0.2 * lumps(u * 9, v * 6)), null, 0.7, 0.2); for (const m of K.build(L, mats)) m.castShadow = true; g.add(L); g.load = L; L.visible = false; return g;
}

/** Earth let go in the air: it falls on the mound and lies there, and is part of it before long. */
class Clods {
  constructor(scene, mat, n = 40) { const K = new Kit(); K.tag = 0; K.frame(0, 0, 0); K.sheet('earth', 7, 5, (u, v) => { const b = u * TAU, c = (v - 0.5) * PI, r = 1 + 0.28 * lumps(Math.cos(b) * 2 + 4, c * 2 + Math.sin(b)); return [Math.sin(b) * Math.cos(c) * r, Math.sin(c) * r * 0.8, Math.cos(b) * Math.cos(c) * r]; }, 0x5a4c3c, null, 0.2, 0.1); this.m = new THREE.InstancedMesh(K.build(new THREE.Group(), { earth: mat })[0].geometry, mat, n); this.m.frustumCulled = false; this.m.receiveShadow = true; this.l = Array.from({ length: n }, () => ({ p: new V(), v: new V(), t: 9, s: 0, r: Math.random() * 6 })); this.i = 0; this.o = new THREE.Object3D(); scene.add(this.m); this.live = true; this.update(0); }
  add(p, v, s) { const e = this.l[this.i = (this.i + 1) % this.l.length]; e.p.copy(p); e.v.copy(v); e.t = 0; e.s = s; e.on = false; this.live = true; }
  update(dt) { if (!this.live) return; let live = false; this.l.forEach((e, i) => { if (e.t < 5) { live = true; e.t += dt; if (!e.on) { e.v.y -= 9.8 * dt; e.p.addScaledVector(e.v, dt); const y = coverY(e.p.x, e.p.z) + e.s * 0.3; if (e.p.y <= y) { e.p.y = y; if (e.v.y < -0.6 && !e.hop) { e.hop = true; e.v.y *= -0.18; e.v.x *= 0.3; e.v.z *= 0.3; } else { e.on = true; e.hop = false; } } e.r += dt * 5; } else e.p.y -= dt * e.s * 0.35; } this.o.position.copy(e.p); this.o.rotation.set(e.r, e.r * 1.7, 0); this.o.scale.setScalar(e.t < 5 ? e.s : 0); this.o.updateMatrix(); this.m.setMatrixAt(i, this.o.matrix); }); this.m.instanceMatrix.needsUpdate = true; this.live = live; }
}
const coverY = (x, z) => { const dx = x - MOUND.x, dz = z - MOUND.z, r = Math.hypot(dx, dz), t = 1 - r / MOUND.r; return t > 0 ? moundY + skin(Math.atan2(dx, dz), t)[1] : ground(x, z); };

// ---------------------------------------------------------------- the place
const LEAK_T = 0.50;
export class Clearing {
  constructor(scene, mats) {
    this.group = new THREE.Group(); this.group.visible = false; scene.add(this.group); const g = this.group, K = new Kit(), q = rng(5150); this.mats = mats; this.on = false; this.t = 0;
    this.candle = cross(K, q); const v = mound(K, q); hut(K, q); woodpile(K, q); hearth(K, q); heap(K, q); this.hook = stake(K, q); this.list = K.build(g, mats, ['cloth']);
    this.flames = new Flames(g); this.flames.group.visible = true; this.wick = this.flames.add({ x: this.candle.x, y: this.candle.y + 0.008, z: this.candle.z, halo: 0.34, power: 0.9, pull: 0.3, c: new THREE.Color(1, 0.55, 0.22) }, 0.62, false); const hy = ground(HEARTH.x, HEARTH.z); this.fire = new V(HEARTH.x, hy + 0.20, HEARTH.z); for (const [x, y, z, k] of [[0.02, 0.10, 0.03, 2.5], [-0.05, 0.09, -0.03, 1.9], [0.07, 0.085, -0.04, 1.6], [-0.02, 0.085, 0.09, 1.3], [0.05, 0.08, 0.075, 1.0], [-0.09, 0.075, 0.035, 0.9]]) this.flames.add({ x: HEARTH.x + x, y: hy + y + 0.02, z: HEARTH.z + z }, k, false);
    this.smoke = makeSmoke(g, [{ p: v.top, k: 1 }, { p: v.top.clone().add(new V(0.05, 0.02, 0)), k: 1 }, { p: v.top, k: 0 }, ...v.vents.map(p => ({ p, k: 0 })), { p: this.fire, k: 0 }], true); this.puffs = new Puffs(g, 30, 0x5c6066); this.clods = new Clods(g, mats.earth);
    this.glows = []; const ember = (pt, n, seed, reach = 1) => { const geo = new THREE.BufferGeometry(), P = [], Q = [], I = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = i / n * 2 - 1, y = j / n * 2 - 1; P.push(...pt(x, y)); Q.push(x, y); } for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; I.push(a, a + 1, a + n + 2, a, a + n + 2, a + n + 1); } geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('q', new THREE.Float32BufferAttribute(Q, 2)); geo.setIndex(I); const k = { value: 0 }, m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { uTime: U.uTime, k, s: { value: seed }, z: { value: reach } }, vertexShader: 'attribute vec2 q; varying vec2 vQ; void main(){ vQ=q; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }', fragmentShader: `uniform float uTime,k,s,z; varying vec2 vQ; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float r=length(vQ); if(r>1.0||k<0.004) discard; vec2 p=vQ*z*3.2+s; float a=n(p)*0.6+n(p*2.3)*0.4, c=1.0-smoothstep(0.0,0.10,abs(a-0.5)); c*=c; float b=0.55+0.45*n(p*1.7+vec2(uTime*0.35,-uTime*0.22)); gl_FragColor=vec4(vec3(3.2,0.62,0.08)*c*b*k*smoothstep(1.0,0.25,r),1.0); }` })); g.add(m); this.glows.push(m); m.k = k; return m; };
    this.bed = ember((x, y) => [HEARTH.x + x * 0.22, hy + 0.048 - 0.02 * (x * x + y * y), HEARTH.z + y * 0.22], 6, 3, 1.5); this.bed.k.value = 1;
    // where it may break through: each with the crack that glows, and the fresh earth that will be laid on it
    this.leaks = MOUND.leaks.map((a, i) => { const at = (x, y, o) => { const s = MOUND.r * (1 - LEAK_T), p = skin(a + x / s, LEAK_T + y / (MOUND.r * 1.32), o); return [MOUND.x + p[0], moundY + p[1], MOUND.z + p[2]]; }, L = { a, k: 0, want: 0, up: -1, to: -1, next: 0, glow: ember((x, y) => at(x * 0.20, y * 0.15, 0.010), 8, i * 13 + 5), p: new V(...at(0, 0, 0.02)) }, N = new V(...at(0, 0, 1)).sub(new V(...at(0, 0, 0))).normalize(); L.n = N; const k = new Kit(); k.tag = 0; k.frame(0, 0, 0); dome(k, 'earth', 18, (b, r) => { const e = 0.27 * (1 + 0.10 * lumps(Math.cos(b) * 2 + i * 7, Math.sin(b) * 2)); return at(Math.sin(b) * r * e * 1.1, -Math.cos(b) * r * e * 0.86, 0.040 * (1 - Math.pow(r, 2.6)) - 0.012 * r + 0.008 * lumps(Math.cos(b) * r * 5 + i, Math.sin(b) * r * 5)); }, (b, r) => shade(0x4e4236, 0.9 + 0.14 * lumps(Math.sin(b) * r * 4, Math.cos(b) * r * 4)), 0.8); L.earth = k.build(g, mats)[0]; L.earth.matrixAutoUpdate = true; L.earth.visible = false; return L; }); this.leaks[0].k = this.leaks[0].want = 1;
    for (const [o, r, h] of [[MOUND, 1.62, 0.85], [MOUND, 0.95, MOUND.h], [HUT, 1.05, 1.35], [HUT, 0.55, 2.4]]) { const y = ground(o.x, o.z); addCollider({ x0: o.x - r, x1: o.x + r, z0: o.z - r, z1: o.z + r, y0: y - 1, y1: y + h, body: false }); }
    { const s = Math.sin(PILE.yaw), c = Math.cos(PILE.yaw), w = 1.12 * Math.abs(c) + 0.5 * Math.abs(s), d = 1.12 * Math.abs(s) + 0.5 * Math.abs(c), y = ground(PILE.x, PILE.z); addCollider({ x0: PILE.x - w, x1: PILE.x + w, z0: PILE.z - d, z1: PILE.z + d, y0: y - 1, y1: y + 1.0, body: false }); }
  }
  /** The one who keeps it burning, slowly. */
  keeper(crowd, H) {
    const s = this.stand(0), p = crowd.add({ who: 'hugo', coat: 0, apron: 0x3e3226, tint: 0xa89a88, height: 1.0, girth: 1.02, pace: 0.9, hat: 'felt', hatColor: 0x2c261f, act: 'listen' }, s.x, s.z, s.yaw); p.fixed = p.solid = true; this.who = p; H.give(p, S => this.work(S, H)); return p;
  }
  /** The same make of lantern as the courier's own, on the stake. */
  light(lamp) { const L = lamp.clone(true); L.position.copy(this.hook); L.rotation.set(0, 0.9, 0); L.visible = true; this.group.add(L); this.halo = makeHalos(this.group, [{ x: this.hook.x, y: this.hook.y - 0.15, z: this.hook.z, halo: 0.5, power: 0.9, c: new THREE.Color(1, 0.55, 0.22) }]); }
  stand(i, out = 0.16) { const a = this.leaks[i].a, r = MOUND.r + out; return { x: MOUND.x + Math.sin(a) * r, z: MOUND.z + Math.cos(a) * r, yaw: a + PI }; }
  *work(S, H) {
    const A = S.A, p = S.p, r = S.r, B = shovel(this.mats), me = this; H.thing(S, B); const KR = 0.94, T = { x: 0.10, y: 0.05, z: 0.90, p: -0.50, w: 0.25, r: 0, k: 0.52 }; S.tool = T; B.T = T;
    A.wield('R', B, 0.3, [0, -KR, 0]); A.R.held.q.multiply(rot(0, -PI / 2, 0)); const set = A.R.held.q.clone(), spin = new THREE.Quaternion(), UP = new V(0, 1, 0);
    // the shovel is where the work needs it; the hands are on its shaft
    const b = new V(), n = new V(), u = new V(), f = new V(), x = new V(), o = new V(), lay = () => { const c = Math.cos(T.p), s = Math.sin(T.p), sw = Math.sin(T.w), cw = Math.cos(T.w); b.set(sw * c, s, cw * c); n.set(-sw * s, c, -cw * s); u.copy(b).multiplyScalar(-cc).addScaledVector(n, sc); f.copy(n).multiplyScalar(cc).addScaledVector(b, sc); x.crossVectors(u, f); if (T.r) x.applyAxisAngle(u, T.r * 0.45); /* the hands turn some of the way, and the shaft turns in them for the rest */ if (A.R.held) A.R.held.q.copy(set).multiply(spin.setFromAxisAngle(UP, T.r * 0.55)); o.set(T.x, T.y, T.z).addScaledVector(b, -LB); };
    let slip = 0; A.after = dt => { const F = A.L.far; slip = clamp(slip + (F > 0.955 ? Math.min(1.1, (F - 0.955) * 16) : F < 0.92 ? -0.22 : 0) * dt, 0, 0.34); }; // the leading hand slides on the shaft rather than let go of it
    const top = () => { lay(); return tool([o.x + u.x * KR, o.y + u.y * KR, o.z + u.z * KR], u.toArray(), x.toArray(), 0.3, 1.0, 0.0155); }, low = () => { lay(); const k = Math.min(T.k + slip, KR - 0.105); return tool([o.x + u.x * k, o.y + u.y * k, o.z + u.z * k], [-u.x, -u.y, -u.z], [-x.x, -x.y, -x.z], 0.3 + 0.4 * clamp(-T.p - 0.35, 0, 1), 1.0, 0.0165); };
    const to = (P, d, q = {}) => { let was; return { d, ...q, start: () => { was = { ...T }; q.start?.(); }, run: (t, dt, v) => { const k = q.hard ? v * v : ease(v); for (const i in P) T[i] = mix(was[i], P[i], k); q.run?.(t, dt, v); } }; }, wait = (d, q = {}) => ({ d, ...q });
    const by = (gx, gz, y, p, w, k) => { const D = (LB + KR * cc) * Math.cos(p) + KR * sc * Math.sin(p); return { x: gx + D * Math.sin(w), y, z: gz + D * Math.cos(w), p, w, r: 0, k }; }; // a pose told from the hand by the hip: the shaft goes past them, not through
    const CARRY = by(-0.27, 0.13, 0.80, 0.17, 0.80, 0.62), REST = { x: 0.02, y: 0.012, z: 0.44, p: -1.02, w: 0.16, r: 0, k: 0.835 }, WALK = by(-0.27, 0.13, 0.70, 0.12, 0.92, 0.66), ahead = [0.1, 0.9, 3];
    const route = function* (i, walk = 0.95) { // round the foot of the mound, never over it
      const g = i < 0 ? { x: HEAP.stand[0], z: HEAP.stand[1], yaw: Math.atan2(HEAP.x - HEAP.stand[0], HEAP.z - HEAP.stand[1]) } : me.stand(i), a0 = Math.atan2(p.pos.x - MOUND.x, p.pos.z - MOUND.z), a1 = Math.atan2(g.x - MOUND.x, g.z - MOUND.z), w = Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0)), m = Math.floor(Math.abs(w) / 0.62); for (let k = 1; k <= m; k++) { const a = a0 + w * k / (m + 1), R = MOUND.r + 0.74, x = MOUND.x + Math.sin(a) * R, z = MOUND.z + Math.cos(a) * R; S.goal = { x, z, yaw: Math.atan2(x - p.pos.x, z - p.pos.z), v: walk }; while (S.goal && Math.hypot(p.pos.x - x, p.pos.z - z) > 0.22) yield wait(0.04); } S.goal = { ...g, v: walk }; while (S.goal) yield wait(0.04);
    };
    const tip = () => { lay(); return A.world([T.x, T.y, T.z]); };
    yield { d: 0.9, R: top, L: low, ramp: 0.8, look: null }; let i = 0;
    for (;;) {
      const L = this.leaks[i]; yield to(WALK, 0.6, { lean: 0.03, look: ahead });
      for (let n = 0; n < 2; n++) {
        yield* route(-1); const top0 = () => [0.05, 0.25, 1.35];
        yield to(by(-0.27, 0.12, 0.42, -0.10, 0.42, 0.62), 0.7, { look: top0, lean: 0.16 }); yield wait(0.12); H.noise(S, 'slide', 0.16, 1.15); yield to({ x: 0.14, y: 0.175, z: 1.13, p: -0.24, w: 0.36, k: 0.70 }, 0.38, { hard: true, lean: 0.40 }); B.load.visible = true; B.load.scale.setScalar(1); yield to({ x: 0.16, y: 0.24, z: 1.12, p: -0.06 }, 0.50, { lean: 0.42 }); yield to(by(-0.27, 0.13, 0.54, 0.10, 0.52, 0.64), 0.55, { lean: 0.22 }); yield to(CARRY, 0.45, { lean: 0.07, look: ahead });
        yield* route(i, 0.85); const at = L.p, g = p.pos.y, h = at.y - g, Z = Math.hypot(at.x - p.pos.x, at.z - p.pos.z), sl = 0.60, see = () => at;
        yield to({ x: 0.03, y: h + 0.24, z: Z - 0.08, p: 0.46, w: 0.26, k: 0.52 }, 0.65, { look: see, lean: 0.10 }); let let0 = false;
        yield to({ y: h + 0.21, z: Z + 0.05, x: 0.05, p: 0.44, r: 1.30 }, 0.55, { lean: 0.17, run: (t, dt, v) => { if (v > 0.62 && !let0) { let0 = true; const w = tip(), fw = new V(Math.sin(p.yaw), 0, Math.cos(p.yaw)); B.load.visible = false; for (let j = 0; j < 17; j++) { const e = new V(w.x, w.y, w.z).addScaledVector(fw, -0.24 * r()).add(new V(r.range(-0.07, 0.07), r.range(-0.04, 0.05), r.range(-0.07, 0.07))); this.clods.add(e, new V(fw.x * r.range(0.1, 0.7) + r.range(-0.25, 0.25), r.range(-0.5, 0.2), fw.z * r.range(0.1, 0.7) + r.range(-0.25, 0.25)), r.range(0.014, 0.034)); } H.noise(S, 'slide', 0.12, 0.8); L.to = n ? 1 : 0.55; L.want = n ? 0 : 0.42; } } });
        const pats = n ? r.int(3, 4) : 2; for (let j = 0; j < pats; j++) { const X = 0.03 + r.range(-0.08, 0.08); yield to({ x: X, y: h + 0.21, z: Z + 0.10, p: sl, r: 0 }, j ? 0.30 : 0.62, { lean: 0.13 }); yield to({ y: h + 0.105, z: Z + 0.085 }, 0.13, { hard: true, lean: 0.18, end: () => { H.noise(S, 'knock', 0.16, 0.42 + r() * 0.05); this.puffs.add(this.near(at, 0.05), new V(r.range(-0.2, 0.2), 0.12, r.range(-0.2, 0.2)), 1.3, 0.08, 0.40, 0.06); } }); yield wait(0.06); }
        yield to({ y: h + 0.20, z: Z - 0.12, p: 0.40 }, 0.40, { lean: 0.06 }); yield to(WALK, 0.55, { lean: 0.02, look: n ? see : ahead });
      }
      // tight again: he stands back and leans on the shovel, and listens
      { const s = this.stand(i, 0.72); S.goal = { x: s.x, z: s.z, yaw: s.yaw, v: 0.6, side: true }; while (S.goal) yield wait(0.05, { look: () => L.p }); } yield to(REST, 0.9, { look: () => L.p, lean: 0.05 }); yield wait(r.range(1.5, 2.5));
      const far = [[2.6, 1.7, -1], [-3, 1.6, 0.6], [3.2, 1.5, 1.4]]; for (const l of r() < 0.5 ? [r.pick(far)] : [far[0], far[1]]) yield wait(r.range(1.8, 3.2), { look: l, twist: Math.sign(l[0]) * 0.20 }); yield wait(0.7, { look: () => L.p, twist: 0 });
      i = (i + 1) % this.leaks.length; const M = this.leaks[i]; M.want = 1; M.to = -1; yield wait(r.range(2.6, 4.2), { look: null }); yield wait(1.1, { look: () => M.p, twist: 0.1 * Math.sign(Math.sin(M.a - L.a)) }); yield wait(0.1, { twist: 0 });
    }
  }
  near(p, d) { return new V(p.x + (Math.random() - 0.5) * d, p.y + 0.03, p.z + (Math.random() - 0.5) * d); }
  update(dt, eye, wild, country) {
    const d = Math.hypot(eye.x - CLEARING.x, eye.z - CLEARING.z), on = country && d < 95, C = U.uCarry.value; if (on !== this.on) { this.on = on; this.group.visible = on; if (!on) C[0].w = C[1].w = C[2].w = C[3].w = 0; } if (!on) return; this.t += dt; const t = this.t;
    { const f = 0.90 + 0.07 * Math.sin(t * 9.1) * Math.sin(t * 3.7) + 0.04 * Math.sin(t * 15.3); C[0].set(this.candle.x, this.candle.y + 0.05, this.candle.z, 0.62 * f); } { const f = 0.86 + 0.09 * Math.sin(t * 7.3) * Math.sin(t * 2.9) + 0.05 * Math.sin(t * 13.7 + 1); C[1].set(this.fire.x, this.fire.y + 0.12, this.fire.z, 2.6 * f); C[3].set(this.hook.x, this.hook.y - 0.15, this.hook.z, 4.6 * (0.95 + 0.05 * Math.sin(t * 5.1) * Math.sin(t * 2.3))); }
    let best = null; for (const L of this.leaks) { L.k += clamp(L.want - L.k, -dt * 0.9, dt * 0.24); L.up += clamp(L.to - L.up, -dt * 0.20, dt * 3.0); L.earth.visible = L.up > -0.99; L.earth.position.copy(L.n).multiplyScalar((L.up - 1) * 0.034); L.glow.k.value = L.k * (0.75 + 0.25 * Math.sin(t * 2.3 + L.a)); if (!best || L.k > best.k) best = L; if (L.k > 0.08 && (L.next -= dt) < 0) { L.next = 0.20; this.puffs.add(this.near(L.p, 0.14), new V((Math.random() - 0.3) * 0.22, 0.34 + Math.random() * 0.2, Math.random() * 0.16), 2.7, 0.10, 0.85, 0.16 * L.k); } }
    C[2].set(best.p.x + best.n.x * 0.22, best.p.y + best.n.y * 0.22, best.p.z + best.n.z * 0.22, 0.9 * best.k); this.puffs.update(dt); this.clods.update(dt);
  }
}

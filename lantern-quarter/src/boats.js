// Clinker boats: lapped plank hulls with ribs, thwarts, oars and gear, riding the same swell the water shows, held by their lines.
import * as THREE from '../vendor/three.module.js';
import { Instances, Kit } from './geo.js';
import { HULL, makeTimber, U, WATER_Y, waveAt } from './gfx.js';
import { rng } from './layout.js';

/** The ferry's own shapes, shared with ferry.js: heights of the boarding step, and where the oar lies in its crutch. */
export const DECK = { seat: 0.445, bench: 1.452,  sole: 0.16, step: 0.32, side: 0.49, x0: 0.34, x1: 0.68, x2: 1.10, z0: 0.12, z1: 0.88 }, PIVOT = new THREE.Vector3(-0.985, 0.875, -1.86), OAR = 4.2;
const V3 = THREE.Vector3, PI = Math.PI, lerp = THREE.MathUtils.lerp, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), G = 9.81;
const TIMBER = [0x8e7a62, 0x7f6e5a, 0x9a8468, 0x75665a], IRON = 0x34302c, ROPE = 0xa58c62;

// ---- lines of the hull. t: -1 transom .. 1 stem; v: 0 keel .. 1 gunwale. Local frame: +z is the bow, y = 0 the waterline at rest.
const beam = (o, t) => (t > 0 ? o.B / 2 * Math.pow(Math.max(0, 1 - Math.pow(t, 2.3)), 0.8) + 0.02 : o.B / 2 * (1 - 0.45 * Math.pow(-t, 2.2)));
const sheer = (o, t) => o.F * (t > 0 ? 1 + 0.95 * t * t : 1 + 0.42 * t * t);
const keel = (o, t) => o.D * (1 - 0.94 * Math.pow(Math.abs(t), t > 0 ? 3 : 3.6));
const long = (o, t, v) => t * o.L / 2 + (t > 0 ? t ** 3 * v * 0.3 : t ** 3 * v * 0.12);
function hull(o, t, v, off = 0) { // off: outward along the skin
  const at = (t, v) => { const a = v * PI / 2, d = keel(o, t), s = sheer(o, t); return [beam(o, t) * Math.pow(Math.sin(a), 0.72), -d + (s + d) * Math.pow(1 - Math.cos(a), 0.92), long(o, t, v)]; }, p = at(t, v); if (!off) return p;
  const e = 0.004, a = at(t, Math.max(0.01, v - e)), b = at(t, Math.min(1, v + e)), c = at(Math.max(-1, t - e), v), d = at(Math.min(1, t + e), v), u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1;
  return [p[0] + n[0] / l * off, p[1] + n[1] / l * off, p[2] + n[2] / l * off];
}
/** Half width inside the planking at a given height. */
function inside(o, t, y) { let a = 0, b = 1; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; hull(o, t, m)[1] < y ? a = m : b = m; } return Math.max(0, hull(o, t, a, -0.03)[0]); }

/** One boat, built about its own waterline. */
function build(o, mats, lantern) {
  let K = new Kit(); const q = rng(o.seed), g = new THREE.Group(), body = new THREE.Group(); g.add(body); K.tag = 0; const col = new THREE.Color(), L = o.L, B = o.B, big = L > 5.5;
  const shade = (c, k) => col.set(c).multiplyScalar(k).getHex(), tim = () => shade(q.pick(TIMBER), q.range(0.72, 1.08));
  /** Grid of points with grain running along v; f(u,v) and an outward side for the winding. */
  const skin = (mat, nu, nv, f, c, su, sv, flip = false) => { const b = K.buf(mat), s = b.u.length, du = q(), dv = q(); K.sheet(mat, nu, nv, flip ? (u, v) => f(1 - u, v) : f, flip && typeof c === 'function' ? (u, v) => c(1 - u, v) : c, null, su, sv); for (let i = s; i < b.u.length; i += 2) { b.u[i] += du; b.u[i + 1] += dv; } };
  /** A squared timber swept along points; w across (x), h up (y) in the frame of the path. */
  const spar = (mat, pts, w, h, c, up = [0, 1, 0]) => { const F = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], t = new V3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), U = new V3(...(typeof up === 'function' ? up(i) : up)), s = new V3().crossVectors(U, t).normalize(), n = new V3().crossVectors(t, s), W = typeof w === 'function' ? w(i) : w, H = typeof h === 'function' ? h(i) : h; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [p[0] + s.x * x * W / 2 + n.x * y * H / 2, p[1] + s.y * x * W / 2 + n.y * y * H / 2, p[2] + s.z * x * W / 2 + n.z * y * H / 2]); });
    let l = q(); for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1], pts[i + 1][2] - pts[i][2]) / 2; for (let e = 0; e < 4; e++) { const f = (e + 1) % 4; K.quad(mat, F[i][e], F[i][f], F[i + 1][f], F[i + 1][e], [0.02 + e * 0.1, l, 0.08 + e * 0.1, l + d], e === 0 ? shade(c, 0.6) : c); } l += d; }
    K.quad(mat, F[0][1], F[0][0], F[0][3], F[0][2], [0, 0, 0.05, 0.05], c); const z = F.at(-1); K.quad(mat, z[0], z[1], z[2], z[3], [0, 0, 0.05, 0.05], c); };
  const ease = t => t * t * (3 - 2 * t), noise = (a, b) => { const s = Math.sin(a * 12.9898 + b * 78.233 + o.seed) * 43758.5453; return s - Math.floor(s); };

  // ---- planking: each strake laps the one below, so its lower edge stands proud
  const N = big ? 8 : 7, NV = big ? 30 : 26, V = k => Math.pow(k / N, 0.86);
  for (const s of [1, -1]) for (let k = 0; k < N; k++) {
    const a = V(k), b = Math.min(1, V(k + 1) + (k < N - 1 ? 0.014 : 0)), top = k === N - 1, paint = top ? o.trim : o.paint, tone = q.range(0.84, 1.1), at = (u, w) => { const t = -1 + 2 * w, v = a + (b - a) * u, p = hull(o, t, v, 0.006 + 0.017 * (1 - u)); return [p[0] * s, p[1], p[2]]; };
    skin('hull', 2, NV, at, (u, w) => { const p = at(u, w), y = p[1]; let k = tone * (0.90 + 0.10 * u); col.set(paint).multiplyScalar(k); const slime = 1 - ease(clamp((y + 0.02 - noise(Math.round(w * NV), 1) * 0.05) / 0.10, 0, 1)); col.lerp(new THREE.Color(0x252c1c), slime * 0.86); const salt = Math.exp(-(((y - 0.115) / 0.03) ** 2)) * 0.16 * noise(Math.round(w * NV), 3); col.lerp(new THREE.Color(0xb8b4a4), salt); return col.getHex(); }, (b - a) * 1.4, L, s < 0);
    skin('hull', 1, NV, (u, w) => { const p = hull(o, -1 + 2 * w, a, 0.023 - 0.02 * u); return [p[0] * s, p[1], p[2]]; }, shade(paint, 0.35), 0.02, L, s < 0); // the shadowed under-edge
    skin('timber', 2, NV, (u, w) => { const p = hull(o, -0.992 + 1.985 * w, a + (b - a) * u, -0.012 - 0.008 * u); return [p[0] * s, p[1], p[2]]; }, (u, w) => shade(TIMBER[k % 4], (0.62 + 0.38 * ease(clamp(hull(o, -1 + 2 * w, a)[1] / o.F + 0.35, 0, 1))) * tone * (u < 0.2 ? 0.74 : 1)), (b - a) * 1.4, L, s > 0);
    if (k) for (let i = 1; i < (big ? 14 : 11); i++) { const t = -0.95 + 1.86 * i / (big ? 14 : 11), p = hull(o, t, a + 0.012, 0.024); if (p[1] > 0.02) K.rbox('iron', p[0] * s, p[1] - 0.004, p[2], 0.010, 0.010, 0.010, 0.003, 0x5a4634); } // copper roves, gone brown
  }
  // ---- backbone, transom, breasthook
  spar('hull', Array.from({ length: 17 }, (_, i) => { const t = -1 + 1.97 * i / 16; return [0, -keel(o, t) - 0.02, long(o, t, 0)]; }), 0.055, 0.085, shade(o.paint, 0.4));
  spar('hull', Array.from({ length: 12 }, (_, i) => { const v = i / 11, p = hull(o, 1, v); return [0, p[1] + (v > 0.95 ? 0.12 : v * 0.02), p[2] + 0.02 + (v > 0.95 ? 0.045 : 0)]; }), 0.062, i => 0.10 - i * 0.002, shade(o.trim, 0.8), [0, 0, 1]);
  K.box('iron', -0.036, sheer(o, 1) - 0.12, long(o, 1, 1) + 0.045, 0.072, 0.03, 0.035, IRON);
  { // inside, a grown knee runs from the keel up behind the stem, over the ends of the planks
    const p = []; for (let i = 0; i <= 5; i++) { const t = 0.70 + 0.045 * i; p.push([0, -keel(o, t) + 0.035, long(o, t, 0)]); } for (let i = 1; i <= 11; i++) { const v = 0.93 * i / 11, h = hull(o, 1, v); p.push([0, h[1] + 0.035 * (1 - v), h[2] - 0.045]); } spar('timber', p, 0.122, 0.085, shade(TIMBER[2], 0.8), i => i < 5 ? [0, 1, 0] : [0, 0.4 * Math.max(0, 1 - (i - 5) / 4), -1]); }
  { const zt = v => long(o, -1, v) - 0.012, ed = (u, v) => { const p = hull(o, -1, v); return [p[0] * (u * 2 - 1), p[1], zt(v)]; };
    for (const [m, dz, f] of [['hull', -0.014, true], ['timber', 0.022, false]]) skin(m, 6, 8, (u, v) => { const p = ed(u, v); p[2] += dz; p[1] += v > 0.99 ? 0.05 * (1 - (u * 2 - 1) ** 2) : 0; return p; }, (u, v) => m === 'hull' ? (ed(u, v)[1] < 0.07 ? 0x23291c : shade(o.paint, 0.95)) : shade(TIMBER[1], 0.85), B * 0.5, 0.5, f);
    const p = []; for (let i = 0; i <= 10; i++) { const u = i / 10 * 2 - 1, e = hull(o, -1, 1); p.push([e[0] * u, e[1] + 0.05 * (1 - u * u) + 0.012, zt(1) + 0.004]); } spar('timber', p, 0.075, 0.03, tim()); }
  for (const s of [1, -1]) spar('hull', Array.from({ length: 12 }, (_, i) => { const p = hull(o, -1, 0.03 + 0.97 * i / 11, 0.008); return [p[0] * s, p[1], p[2] - 0.006]; }), 0.05, 0.036, shade(o.trim, 0.62), [0, 0, 1]); /* a fashion piece covers the plank ends at the transom */
  // ---- ribs, stringer, gunwale and rubbing strake
  const ribs = big ? 13 : 10; for (let i = 0; i < ribs; i++) { const t = -0.86 + 1.62 * i / (ribs - 1), c = shade(TIMBER[i % 4], 0.78); for (const s of [1, -1]) spar('timber', Array.from({ length: 9 }, (_, j) => { const p = hull(o, t, 0.12 + 0.86 * j / 8, -0.036); return [p[0] * s, p[1], p[2]]; }), 0.034, 0.026, c, j => { const p = hull(o, t, 0.12 + 0.86 * j / 8), n = hull(o, t, 0.12 + 0.86 * j / 8, 0.1); return [(p[0] - n[0]) * s, p[1] - n[1], p[2] - n[2]]; }); }
  for (const s of [1, -1]) {
    const run = (v, off, n = 26, t0 = -0.995, t1 = 0.992) => Array.from({ length: n }, (_, i) => { const p = hull(o, t0 + (t1 - t0) * i / (n - 1), v, off); return [p[0] * s, p[1], p[2]]; });
    spar('timber', run(1, -0.004).map(p => [p[0], p[1] + 0.014, p[2]]), 0.074, 0.034, shade(TIMBER[0], 0.98)); spar('hull', run(0.955, 0.034), 0.026, 0.05, shade(o.trim, 0.7));
    spar('timber', run(0.70, -0.052, 20, -0.94, 0.86), 0.022, 0.05, shade(TIMBER[2], 0.72));
    spar('rope', run(0.985, 0.052, 40), 0.03, 0.03, shade(ROPE, 0.6));
  }
  if (o.up) { K.build(body, { ...mats }, ['cloth']); for (const m of body.children) m.castShadow = m.receiveShadow = true; o.tris = K.tris; const [x, y, z, yaw, pitch] = o.up; g.rotation.order = 'YXZ'; g.position.set(x, y, z); g.rotation.set(pitch, yaw, PI); return g; } // hauled out: a bare shell, keel to the sky
  // ---- sole boards, thwarts with knees, stern bench
  const fer = o.ferry, sole = fer ? 0.16 : 0.045, seat = fer ? 0.43 : o.F * 0.62, wide = fer ? 6 : 3; for (let i = -wide; i <= wide; i++) { const x = i * 0.135, z0 = -L * 0.40, z1 = L * 0.33; let a = z0, b = z1; const fit = z => inside(o, clamp(z / (L / 2), -0.98, 0.98), sole) > Math.abs(x) + 0.066; while (a < 0 && !fit(a)) a += 0.05; while (b > 0 && !fit(b)) b -= 0.05; if (b - a < 0.4) continue; for (const [p, r] of [[a, a + (b - a) * 0.52], [a + (b - a) * 0.52 + 0.008, b]]) K.box('timber', x - 0.061, sole - 0.02, p, 0.122, 0.02, r - p, tim(), { skip: 'b', o: q() }); }
  K.sheet('plain', 4, 24, (u, v) => { const t = -0.965 + 1.95 * v; return [(1 - 2 * u) * (inside(o, t, sole - 0.024) + 0.004), sole - 0.024, t * L / 2]; }, 0x090706, null, 1, 1); /* the dark of the bilge under the boards */
  const seats = fer ? [-0.44, 0.44] : big ? [-0.52, -0.04, 0.4] : [-0.42, 0.24]; for (const t of seats) { const z = t * L / 2, w = inside(o, t, seat) - 0.004, n = 3, c = tim(); for (let i = 0; i < n; i++) K.rbox('timber', 0, seat, z + (i - 1) * 0.092, w * 2, 0.03, 0.086, 0.006, shade(c, q.range(0.88, 1.1))); spar('timber', [[0, sole, z], [0, seat, z]], 0.05, 0.06, shade(c, 0.7), [0, 0, 1]);
    for (const s of [1, -1]) for (const e of [-0.12, 0.12]) spar('timber', [[s * (w - 0.17), seat + 0.042, z + e], [s * (w - 0.05), seat + 0.055, z + e], [s * (inside(o, t, sheer(o, t) - 0.03) - 0.012), sheer(o, t) - 0.035, z + e]], 0.028, 0.03, shade(c, 0.8), [0, 0, 1]); }
  { const t0 = -0.97, z0 = t0 * L / 2, d = 0.42; for (let i = 0; i < 4; i++) { const z = z0 + 0.06 + i * d / 4, w = inside(o, (z) / (L / 2), seat) - 0.006; K.rbox('timber', 0, seat, z, w * 2, 0.028, d / 4 - 0.007, 0.005, tim()); } const zf = z0 + d + 0.02, w = inside(o, zf / (L / 2), seat * 0.8) - 0.03; for (let i = 0; i < 5; i++) K.box('timber', -w + i * w * 2 / 5, sole, zf, w * 2 / 5 - 0.008, seat - sole, 0.018, tim()); }
  { const zf = 0.70 * L / 2; for (let i = 0; i < 5; i++) { const z = zf + i * 0.095, w = inside(o, z / (L / 2), sheer(o, z / (L / 2)) - 0.09) - 0.006; if (w > 0.03) K.rbox('timber', 0, sheer(o, z / (L / 2)) - 0.10, z, w * 2, 0.024, 0.088, 0.005, tim()); } } // small foredeck
  // ---- iron: cleats, rowlocks, ringbolt, bilge gear
  const cleat = (x, y, z, r) => { K.push(x, y, z, r); K.rbox('metal', 0, 0, 0, 0.03, 0.03, 0.08, 0.008, IRON); K.tube('metal', [[0, 0.045, -0.10], [0, 0.036, -0.05], [0, 0.034, 0.05], [0, 0.045, 0.10]], 0.011, 6, IRON); K.pop(); };
  o.cleats = [[0, sheer(o, 0.80) - 0.076, 0.80 * L / 2], [(o.side || 1) * (hull(o, -0.84, 1)[0] - 0.03), sheer(o, -0.84) + 0.03, -0.84 * L / 2]]; cleat(...o.cleats[0], 0); cleat(...o.cleats[1], 0.1);
  const lock = -0.16, lx = hull(o, lock, 1)[0], ly = sheer(o, lock) + 0.032; if (!fer) for (const s of [1, -1]) { K.rbox('timber', s * (lx - 0.012), ly - 0.006, lock * L / 2, 0.075, 0.026, 0.26, 0.006, TIMBER[0]); K.tube('metal', Array.from({ length: 9 }, (_, i) => { const a = PI * i / 8; return [s * (lx - 0.012), ly + 0.10 - Math.sin(a) * 0.055 + (i % 8 ? 0 : 0.012), lock * L / 2 + Math.cos(a) * 0.045]; }), 0.008, 6, 0x57504a); K.cyl('metal', s * (lx - 0.012), ly + 0.012, lock * L / 2, 0.010, 0.04, 6, 0x57504a); }
  // ---- oars: a turned loom with leather, flattening into a spooned blade
  const oar = (x0, y0, z0, x1, y1, z1, roll, at = 0.31) => { const a = new V3(x0, y0, z0), d = new V3(x1 - x0, y1 - y0, z1 - z0), len = d.length(); d.normalize(); const s = new V3().crossVectors(new V3(0, 1, 0), d).normalize(), n = new V3().crossVectors(d, s), c = tim(), S = s.clone().multiplyScalar(Math.cos(roll)).addScaledVector(n, Math.sin(roll)), M = n.clone().multiplyScalar(Math.cos(roll)).addScaledVector(s, -Math.sin(roll)), prof = [[0, .014, .014], [.005, .019, .019], [.055, .018, .018], [.06, .026, .026], [at - .01, .025, .025], [at, .029, .029], [at + .07, .029, .029], [at + .08, .024, .024], [.70, .019, .019], [.75, .035, .013], [.80, .062, .008], [.92, .072, .005], [.985, .066, .004], [1, .045, .003]];
    skin('timber', 10, 40, (u, v) => { let i = 1; while (i < prof.length - 1 && prof[i][0] < v) i++; const A = prof[i - 1], B = prof[i], k = clamp((v - A[0]) / (B[0] - A[0]), 0, 1), w = A[1] + (B[1] - A[1]) * k, h = A[2] + (B[2] - A[2]) * k, an = u * PI * 2, p = a.clone().addScaledVector(d, v * len).addScaledVector(S, Math.cos(an) * w).addScaledVector(M, Math.sin(an) * h - (v > 0.75 ? (v - 0.75) ** 2 * 0.5 : 0)); return [p.x, p.y, p.z]; }, (u, v) => v > at && v < at + 0.075 ? 0x3a2416 : v > 0.9 ? shade(o.trim, 0.9) : shade(c, v < 0.055 ? 0.72 : 1.05), 0.12, len); };
  const ol = Math.min(2.9, L * 0.52), oy = seat + 0.056; if (fer) ; else oar(-0.26, oy, -L * 0.22, -0.13, oy + 0.01, -L * 0.22 + ol, 0.12); if (fer) ; else if (big || o.seed & 1) oar(0.13, oy, -L * 0.23, 0.02, oy + 0.052, -L * 0.23 + ol, -0.1); else { const z = lock * L / 2; oar(0.12, seat + 0.24, z - 0.25, lx + 1.25, -0.02 + 0.10, z + 1.35, 0.5); }
  // ---- ropes: a coil on the sole, turns on the cleats, fenders over the side
  const coil = (x, y, z, r, turns, th = 0.013) => { const p = [], n = turns * 14; for (let i = 0; i <= n; i++) { const a = i / 14 * PI * 2, w = r - (i % 42) / 42 * 0.035; p.push([x + Math.cos(a) * w * (1 + 0.03 * Math.sin(a * 2.3)), y + 0.013 + i / n * turns * 0.017, z + Math.sin(a) * w]); } /* the end is taken over the top turn and down inside, whipped so it does not fray */ const e = []; for (let j = 1; j <= 9; j++) { const u = j / 9, a = n / 14 * PI * 2 + u * 2.7, w = lerp(r - 0.02, r * 0.30, u * u * (3 - 2 * u)); e.push([x + Math.cos(a) * w, lerp(y + 0.032 + turns * 0.017, y + 0.014, Math.max(0, u * 1.5 - 0.5) ** 0.8), z + Math.sin(a) * w]); } p.push(...e); K.tube('rope', p, th, 6, ROPE); K.tube('rope', e.slice(-2).map((v, i) => i ? v : v.map((c, k) => lerp(c, e[8][k], 0.35))), th * 1.12, 7, 0x4a3a28); };
  if (!fer) coil(0.02, sole, 0.62 * L / 2 - 0.1, 0.13, big ? 6 : 4); if (big && !fer) coil(-0.12, seat + 0.028, -0.86 * L / 2, 0.12, 4);
  for (const c of o.cleats) for (let i = 0; i < 3; i++) K.tube('rope', Array.from({ length: 13 }, (_, j) => { const a = j / 12 * PI * 2; return [c[0] + Math.sin(a * 2) * 0.026, c[1] + 0.040 + i * 0.012, c[2] + Math.cos(a) * 0.075]; }), 0.0105, 5, shade(ROPE, 0.94));
  for (const t of big ? [-0.55, -0.05, 0.42] : [-0.4, 0.3]) { const s = o.side || 1, p = hull(o, t, 1), top = p[1], x = s * (hull(o, t, 0.8)[0] + 0.095), z = t * L / 2; K.tube('rope', [[s * (p[0] - 0.05), top + 0.036, z], [s * (p[0] + 0.03), top + 0.034, z], [x, top - 0.06, z], [x, top - 0.12, z]], 0.008, 5, ROPE); K.lathe('rope', x, top - 0.44, z, [[0.012, -0.03], [0.035, 0], [0.058, 0.05], [0.062, 0.16], [0.056, 0.27], [0.03, 0.32], [0.014, 0.35]].map(([r, y], i) => [r, y, i & 1 ? 0.72 : 1]), 10, shade(ROPE, 0.72)); }
  // bailer and cargo
  { const z = fer ? -1.72 : -0.24 * L / 2 - 0.42, x = fer ? 0.52 : 0.24; K.lathe('timber', x, sole, z, [[0.07, 0], [0.095, 0.17], [0.088, 0.17], [0.066, 0.02], [0.001, 0.02]], 12, 0x8a7458); for (const y of [0.03, 0.13]) K.lathe('metal', x, sole + y, z, [[0.078 + y * 0.14, 0], [0.079 + y * 0.14, 0.016]], 12, IRON); K.tube('rope', Array.from({ length: 7 }, (_, i) => { const a = PI * i / 6; return [x + Math.cos(a) * 0.09, sole + 0.165 + Math.sin(a) * 0.05, z + Math.sin(a) * 0.07]; }), 0.006, 4, ROPE); }
  if (fer) fittings();
  if (big && !fer) { const z = 0.18 * L / 2; for (const [x, w, h, d, c] of [[-0.22, 0.42, 0.27, 0.34, 0x8a6a48], [0.26, 0.36, 0.22, 0.42, 0x6e5a44]]) { for (let i = 0; i < 3; i++) for (const e of [-1, 1]) { K.box('timber', x - w / 2, sole + i * h / 3, z + e * d / 2 - 0.008, w, h / 3 - 0.008, 0.016, shade(c, q.range(0.8, 1.1)), { swap: true }); K.box('timber', x + e * w / 2 - 0.008, sole + i * h / 3, z - d / 2, 0.016, h / 3 - 0.008, d, shade(c, q.range(0.8, 1.1))); } K.box('timber', x - w / 2 + 0.01, sole + 0.005, z - d / 2 + 0.01, w - 0.02, h * 0.72, d - 0.02, 0x241a12); K.sheet('cloth', 8, 6, (u, v) => [x - w / 2 + 0.02 + u * (w - 0.04), sole + h * 0.74 + 0.05 * Math.sin(u * 3.1) * Math.sin(v * 3.1) + 0.012 * Math.sin(u * 17 + v * 11), z + d / 2 - 0.02 - v * (d - 0.04)], 0x8f8468, null, 0.5, 0.5); }
    // mast stepped through the forward thwart, yard, furled sail
    const mz = -L * 0.02 - 0.0, mh = o.mast; K.lathe('timber', 0, sole, mz, [[0.066, 0], [0.062, 0.6], [0.05, mh * 0.6], [0.03, mh]], 10, 0x7e654a); K.lathe('metal', 0, seat + 0.03, mz, [[0.070, 0], [0.072, 0.045]], 10, IRON); K.push(0, mh * 0.64, mz + 0.075, 0, 0.42); K.tube('timber', [[0, 0, -1.95], [0, 0, -0.8], [0, 0, 1], [0, 0, 2.35]], 0.036, 7, 0x7a6048);
    K.sheet('cloth', 40, 10, (u, v) => { const a = v * PI * 2, r = (0.085 + 0.022 * Math.sin(u * 47) + 0.012 * Math.sin(u * 19 + a * 3)) * Math.pow(Math.sin(clamp(u, 0.012, 0.988) * PI), 0.35); return [Math.cos(a) * r, -0.095 - Math.sin(a) * r * 1.15, -1.8 + u * 4]; }, (u, v) => shade(0x9a8a6c, 0.8 + 0.3 * Math.sin(u * 47) ** 2), null, 3, 0.4); for (let i = 0; i < 9; i++) K.lathe('rope', 0, 0, 0, [], 3), K.tube('rope', Array.from({ length: 9 }, (_, j) => { const a = j / 8 * PI * 2; return [Math.cos(a) * 0.092, -0.07 + Math.sin(a) * 0.118, -1.55 + i * 0.44]; }), 0.007, 4, ROPE); K.pop();
    for (const [x, t] of [[0, 0.97], [0, -0.99]]) K.tube('metal', [[0, mh * 0.97, mz], [x, sheer(o, t) + 0.05, t * L / 2]], 0.006, 4, 0x1c1a18); for (const s of [1, -1]) K.tube('metal', [[0, mh * 0.93, mz], [s * (hull(o, -0.1, 1)[0]), sheer(o, -0.1) + 0.03, -0.1 * L / 2]], 0.006, 4, 0x1c1a18); }
  if (o.canopy) { // bent hoops with a laced canvas over the stern sheets
    const z0 = -0.80 * L / 2, z1 = -0.12 * L / 2, H = 1.16, arch = (t, a, k = 1) => { const w = hull(o, t, 1)[0] - 0.03, y = sheer(o, t); return [Math.cos(a) * w * k, y + Math.pow(Math.sin(a), 0.82) * (H - 0.1 * Math.abs(t)) * k, t * L / 2]; };
    for (let i = 0; i < 4; i++) { const t = (z0 + (z1 - z0) * i / 3) / (L / 2); K.tube('timber', Array.from({ length: 19 }, (_, j) => arch(t, PI * j / 18, 0.982)), 0.016, 6, 0x86704e); }
    for (const a of [0.55, PI / 2, PI - 0.55]) K.tube('timber', Array.from({ length: 13 }, (_, i) => { const z = z0 + (z1 - z0) * i / 12, u = (z - z0 + 0.05) / (z1 - z0 + 0.1); return arch(z / (L / 2), a, 0.979 - 0.022 * Math.sin(u * 3 * PI) ** 2 * Math.sin(a)); }), 0.011, 6, 0x7a6646); // lashed under the hoops, following the cloth
    K.sheet('cloth', 24, 22, (u, v) => { const t = (z0 - 0.05 + (z1 - z0 + 0.1) * u) / (L / 2), a = 0.20 + (PI - 0.40) * v, sag = 1 + 0.006 - 0.022 * Math.sin(u * 3 * PI) ** 2 * Math.sin(a), p = arch(t, a, sag); p[1] += 0.006 * Math.sin(u * 41 + v * 9); return p; }, (u, v) => shade(o.cloth[(v * 9 | 0) & 1], 0.82 + 0.2 * Math.sin(v * PI) - 0.14 * noise(Math.round(u * 24), Math.round(v * 22))), null, 2, 2);
  }
  /** What makes a hull a ferry: a step and a wide rail to board by, a crutch for the long oar, and the oar itself, which moves. */
  function fittings() {
    const D = DECK, z0 = D.z0, z1 = D.z1, w = z1 - z0, n = 4; for (let i = 0; i < 3; i++) K.box('timber', D.x1 + 0.004 + i * 0.14, D.side - 0.032, z0 - 0.05, 0.134, 0.032, w + 0.10, tim(), { o: q() });
    for (const z of [z0 + 0.04, z1 - 0.10]) { K.box('timber', D.x1 + 0.01, sole, z, 0.05, D.side - 0.032 - sole, 0.06, tim()); K.box('timber', D.x1 + 0.01, D.side - 0.09, z, 0.36, 0.058, 0.06, tim(), { swap: true }); }
    for (let i = 0; i < 2; i++) K.box('timber', D.x0 + i * 0.172, D.step - 0.03, z0, 0.166, 0.03, w, tim(), { o: q() }); for (const z of [z0 + 0.03, z1 - 0.06]) K.box('timber', D.x0 + 0.02, sole, z, 0.30, D.step - 0.03 - sole, 0.03, tim(), { swap: true });
    for (let i = 0; i < n; i++) K.box('timber', D.x0 + 0.02, sole + 0.004, z0 + 0.06 + i * (w - 0.12) / n, 0.018, D.step - 0.04 - sole, (w - 0.12) / n - 0.006, tim());
    const P = PIVOT, t = P.z / (L / 2), gx = -hull(o, t, 1)[0], gy = sheer(o, t); spar('timber', [[gx + 0.10, sole + 0.02, P.z], [gx + 0.03, gy - 0.04, P.z], [gx - 0.03, gy + 0.10, P.z], [P.x, P.y - 0.045, P.z]], 0.075, i => 0.13 - i * 0.012, 0x6a5038, [0, 0, 1]);
    for (const s of [-1, 1]) spar('timber', [[P.x, P.y - 0.06, P.z + s * 0.035], [P.x, P.y - 0.02, P.z + s * 0.062], [P.x - 0.01, P.y + 0.06, P.z + s * 0.066]], 0.05, i => 0.05 - i * 0.008, 0x5e4630, [1, 0, 0]);
    K.tube('rope', Array.from({ length: 29 }, (_, i) => { const a = i / 28 * PI * 6; return [P.x + 0.004 + Math.cos(a) * 0.045, P.y - 0.13 + i * 0.0016, P.z + Math.sin(a) * 0.075]; }), 0.008, 5, ROPE);
    const main = K; K = new Kit(); K.tag = 0; oar(0, 0, 0, 0, 0, OAR, 0, 0.325); o.oar = new THREE.Group(); K.build(o.oar, mats); for (const m of o.oar.children) m.castShadow = true; body.add(o.oar); K = main;
  }
  const all = { ...mats }; const meshes = K.build(body, all, ['cloth']); for (const m of meshes) { m.castShadow = m.name !== 'metal'; } o.tris = K.tris;
  // lanterns swing from their hooks
  o.swing = (o.lights || []).map(([x, y, z, s, c]) => { const h = new THREE.Group(), im = new Instances(lantern.geo, lantern.mat); h.position.set(x, y + s * 1.15 + 0.07, z); im.add(new V3(0, -s * 1.15 - 0.07, 0), s, s * 1.15, s, c, 0, 1.55); im.build(h).frustumCulled = false; const k = new Kit(); k.tag = 0; k.tube('metal', [[0, 0, 0], [0, -0.09, 0]], 0.004, 4, IRON); k.build(h, mats); body.add(h); return { h, a: 0, b: 0, va: 0, vb: 0 }; });
  for (const [x, y, z, s] of o.lights || []) if (!o.canopy) { const k = new Kit(); k.tag = 0; const h = y + s * 1.15 + 0.07; k.tube('timber', [[x, seat, z], [x, h - 0.1, z], [x, h + 0.02, z]], 0.017, 8, 0x6e5a44); const zd = 0.70 * L / 2, i0 = Math.round((z - zd) / 0.095), foot = i0 >= 0 ? sheer(o, (zd + i0 * 0.095) / (L / 2)) - 0.076 : seat + 0.03; k.lathe('metal', x, foot, z, [[0.046, 0], [0.045, 0.005], [0.026, 0.008], [0.0225, 0.014], [0.0225, 0.062], [0.018, 0.064]], 12, 0x57504a); for (let i = 0; i < 4; i++) { const a = PI * (0.25 + i / 2); k.cyl('metal', x + Math.cos(a) * 0.035, foot + 0.004, z + Math.sin(a) * 0.035, 0.005, 0.005, 6, 0x8a8076); } k.build(body, mats); } // a short staff for the riding light
  return g;
}

/** Lines laid between two moving ends as one dynamic mesh. */
class Lines {
  constructor(scene, mat, n) { this.S = 14; this.R = 6; this.n = n; const S = this.S, R = this.R, W = R + 1, N = n * (S + 1) * W, i = []; this.p = new Float32Array(N * 3); this.nr = new Float32Array(N * 3); const uv = new Float32Array(N * 2), c = new Float32Array(N * 3).fill(1); const col = new THREE.Color(ROPE);
    for (let l = 0; l < n; l++) for (let a = 0; a <= S; a++) for (let r = 0; r <= R; r++) { const v = (l * (S + 1) + a) * W + r; uv[v * 2] = r / R; uv[v * 2 + 1] = a; c[v * 3] = col.r; c[v * 3 + 1] = col.g; c[v * 3 + 2] = col.b; if (a < S && r < R) i.push(v, v + W, v + 1, v + 1, v + W, v + W + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(this.nr, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(i); this.m = new THREE.Mesh(g, mat); this.m.frustumCulled = false; this.m.castShadow = true; this.m.receiveShadow = true; this.m.name = 'rope'; scene.add(this.m); }
  /** Slack hangs as a parabola and never dips far under the surface. */
  set(l, a, b, len, r = 0.013, edge = null) { const { S, R, p, nr } = this, W = R + 1, dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d = Math.hypot(dx, dy, dz), sag = Math.sqrt(Math.max(0, 0.375 * d * (len - d))), h = Math.hypot(dx, dz) || 1, sx = dz / h, sz = -dx / h;
    // where a quay stands in the way the line bends over its edge: one ring sits on the edge, and nothing beyond it dips below the top
    const at = (this.at ??= Array.from({ length: S + 1 }, () => [0, 0, 0])), lay = (i, t) => { const q = at[i]; q[0] = a.x + dx * t; q[1] = a.y + dy * t - sag * 4 * t * (1 - t); q[2] = a.z + dz * t; }; let m = 0, tE = 0, up = 0;
    if (edge && (edge[0] - a.x) * (edge[0] - b.x) < 0) { tE = (edge[0] - a.x) / dx; m = Math.min(S - 2, Math.max(2, Math.round(S * 0.55))); up = Math.max(0, edge[1] + r * 1.3 - (a.y + dy * tE - sag * 4 * tE * (1 - tE))); }
    for (let i = 0; i <= S; i++) { const t = !m ? i / S : i <= m ? tE * i / m : tE + (1 - tE) * (i - m) / (S - m); lay(i, t); if (up) { const q = at[i]; q[1] += up * (i <= m ? i / m : (S - i) / (S - m)); if (i >= m) q[1] = Math.max(q[1], edge[1] + r * 1.3); if (i === m) q[0] -= Math.sign(dx) * r * 0.6; } }
    for (let i = 0; i <= S; i++) { const o = at[i], u = at[Math.max(0, i - 1)], w = at[Math.min(S, i + 1)], hx = Math.hypot(w[0] - u[0], w[2] - u[2]) || 1e-6, ty = w[1] - u[1], tl = Math.hypot(hx, ty), nx = -dx / h * ty / tl, ny = hx / tl, nz = -dz / h * ty / tl;
      for (let j = 0; j <= R; j++) { const an = j / R * PI * 2, c = Math.cos(an), s = Math.sin(an), v = ((l * (S + 1) + i) * W + j) * 3, X = nx * c + sx * s, Y = ny * c, Z = nz * c + sz * s; p[v] = o[0] + X * r; p[v + 1] = o[1] + Y * r; p[v + 2] = o[2] + Z * r; nr[v] = X; nr[v + 1] = Y; nr[v + 2] = Z; } } }
  done() { this.m.geometry.attributes.position.needsUpdate = this.m.geometry.attributes.normal.needsUpdate = true; }
}

const STEP = 1 / 60;
export class Boats {
  /** list: { x, z, yaw, L, B, paint, trim, canopy, mast, seed, side, lights, ties:[[x,y,z],[x,y,z]], wall? } */
  constructor(scene, mats, list, lantern, T) {
    const own = { ...mats, hull: makeTimber(new THREE.MeshStandardMaterial({ ...T.wood, vertexColors: true, side: THREE.DoubleSide }), true), timber: makeTimber(new THREE.MeshStandardMaterial({ ...T.wood, vertexColors: true }), false), rope: makeRope(mats) };
    this.dry = list.filter(o => o.up).map(o => { const g = build(o, own, lantern); scene.add(g); return g; }); list = list.filter(o => !o.up);
    this.list = list.map((o, i) => { const g = build(o, own, lantern); g.position.set(o.x, WATER_Y, o.z); g.rotation.order = 'YXZ'; scene.add(g); return Object.assign(o, { g, i, y: 0, pitch: 0, roll: 0, dx: 0, dz: 0, dw: 0, vy: 0, vp: 0, vr: 0, vx: 0, vz: 0, vw: 0, work: 0.3, zc: 0, off: Math.random() * 0 + i * 1.7, len: null }); });
    this.rope = own.rope; this.lines = new Lines(scene, own.rope, list.length * 2); this.t = 0; this.a = new V3(); this.b = new V3(); this.m = new THREE.Matrix4(); this.tris = this.list.reduce((s, b) => s + b.tris, 0);
    for (const o of this.list) { this.place(o); o.len = o.ties.map((t, i) => this.end(o, i, this.a).distanceTo(this.b.set(...t)) * 1.035 + 0.05); } // made fast with a hand's breadth of slack
    for (let i = 0; i < 360; i++) this.step(-6 + i * STEP); this.draw();
  }
  end(o, i, v) { return v.set(...o.cleats[i]).setY(o.cleats[i][1] + 0.05).applyMatrix4(o.g.matrixWorld); }
  place(o) { o.g.position.set(o.x + o.dx, WATER_Y + o.y, o.z + o.dz); o.g.rotation.set(o.pitch, o.yaw + o.dw, o.roll); o.g.updateMatrix(); o.g.updateMatrixWorld(true); }
  /** Sample the swell under the hull, fit its height and slopes, and let mass, damping and the lines do the rest. */
  step(t) {
    for (const o of this.list) {
      const yaw = o.yaw + o.dw, s = Math.sin(yaw), c = Math.cos(yaw), X = o.x + o.dx, Z = o.z + o.dz; let h = 0, sp = 0, sr = 0, zz = 0, xx = 0;
      for (const v of [-0.8, -0.4, 0, 0.4, 0.8]) for (const u of [-0.7, 0, 0.7]) { const lz = v * o.L / 2, lx = u * o.B / 2, w = waveAt(X + s * lz + c * lx, Z + c * lz - s * lx, t); h += w; sp += w * lz; sr += w * lx; zz += lz * lz; xx += lx * lx; }
      h /= 15; const tp = -sp / zz, tr = sr / xx, m = o.L / 5, wy = 5.2 / Math.sqrt(m), wp = 4.4 / Math.sqrt(m), wr = 2.9 / Math.sqrt(m);
      let fx = 0, fz = 0, fw = 0, fp = 0, fr = 0; const drift = 0.018 * Math.sin(t * 0.31 + o.off) + 0.010 * Math.sin(t * 0.83 + o.off * 2.3), e = 0.6; fx += drift * 0.93 - (waveAt(X + e, Z, t) - waveAt(X - e, Z, t)) / (2 * e) * G * 0.16; fz += drift * 0.35 - (waveAt(X, Z + e, t) - waveAt(X, Z - e, t)) / (2 * e) * G * 0.16; fw += 0.016 * Math.sin(t * 0.47 + o.off * 1.9);
      o.taut = 0; for (let i = 0; i < 2; i++) if (o.len) { const T = o.ties[i], q = o.cleats[i], ax = X + s * q[2] + c * q[0], az = Z + c * q[2] - s * q[0], ay = WATER_Y + o.y + q[1], ex = T[0] - ax, ey = T[1] - ay, ez = T[2] - az, d = Math.hypot(ex, ey, ez), over = d - o.len[i]; if (over > 0) { const k = 9 * over / d; fx += ex * k; fz += ez * k; const rx = ax - X, rz = az - Z; fw += (rz * ex - rx * ez) * k * 1.3 / m; fp -= ey * k * q[2] * 0.12; fr += ey * k * q[0] * 0.3; o.taut = Math.max(o.taut, over); } }
      const hold = o.len ? 1 : 9; fx -= o.dx * 0.10 * hold; fz -= o.dz * 0.10 * hold; fw -= o.dw * 0.35 * hold; // the current settles her back
      if (o.wall !== undefined) { const [k, j] = o.axis === 'z' ? [s, c] : [c, s], reach = Math.abs(k) * (o.B / 2 + 0.16) + Math.abs(j) * o.L * 0.45, over = o.axis === 'z' ? Math.sign(o.wall - o.z) * (Z - o.wall) + reach : Math.sign(o.wall - o.x) * (X - o.wall) + reach; if (over > 0) { if (o.axis === 'z') fz -= Math.sign(o.wall - o.z) * over * 30; else fx -= Math.sign(o.wall - o.x) * over * 30; } } // fenders
      o.vy += ((h - o.y) * wy * wy - o.vy * 2 * 0.42 * wy) * STEP; o.vp += ((tp - o.pitch) * wp * wp - o.vp * 2 * 0.34 * wp + fp) * STEP; o.vr += ((tr - o.roll) * wr * wr - o.vr * 2 * 0.20 * wr + fr) * STEP; o.vx += (fx / m - o.vx * 0.9) * STEP; o.vz += (fz / m - o.vz * 0.9) * STEP; o.vw += (fw - o.vw * 1.1) * STEP;
      o.y += o.vy * STEP; o.pitch += o.vp * STEP; o.roll += o.vr * STEP; o.dx += o.vx * STEP; o.dz += o.vz * STEP; o.dw += o.vw * STEP;
      o.work += (clamp(Math.abs(o.vr) * 3.2 + Math.abs(o.vp) * 2 + Math.abs(o.vy) * 2.4, 0.05, 1) - o.work) * STEP * 1.2;
      for (const l of o.swing) { l.va += (-l.a * 22 - o.vr * 5 - l.va * 0.9) * STEP; l.vb += (-l.b * 22 - o.vp * 5 - l.vb * 0.9) * STEP; l.a += l.va * STEP; l.b += l.vb * STEP; }
    }
  }
  update(dt, cam) { this.acc = Math.min(0.1, (this.acc || 0) + dt); let n = 0; while (this.acc >= STEP - 1e-6) { this.acc -= STEP; this.step(U.uTime.value - this.acc); n++; } this.draw(cam); }
  draw() {
    const H = HULL.uHull.value, S = HULL.uHullS.value;
    for (const o of this.list) { this.place(o); for (const l of o.swing) l.h.rotation.set(l.b - o.pitch, 0, l.a - o.roll); const y = o.yaw + o.dw; H[o.i].set(o.x + o.dx, o.z + o.dz, Math.sin(y), Math.cos(y)); S[o.i].set(o.L / 2, o.B / 2, 0.10 + o.work * 0.34, o.off); if (!o.ferry) for (let i = 0; i < 2; i++) this.lines.set(o.i * 2 + i, this.end(o, i, this.a), this.b.set(...o.ties[i]), o.show?.[i] ?? o.len?.[i] ?? 0, 0.013, o.edge); }
    this.lines.done();
  }
}
/** Laid rope: the strands spiral in the shading, not the mesh. */
export function makeRope(mats) { const m = mats.plain.clone(), f = mats.plain.onBeforeCompile; m.onBeforeCompile = s => { f(s); s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n{ float k = abs(fract(vRope.x*2.0+vRope.y*3.0)-0.5)*2.0; diffuseColor.rgb *= 0.55+0.6*smoothstep(0.05,0.6,k); }').replace('#include <common>', '#include <common>\nvarying vec2 vRope;'); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vRope;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvRope = uv;'); }; m.customProgramCacheKey = () => 'rope'; return m; }
export { hull, sheer, keel, long };

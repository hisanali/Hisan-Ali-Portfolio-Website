// What shopkeepers and stallholders do between customers: each has one thing of the trade in the left hand and works at it with the right.
import * as THREE from '../vendor/three.module.js';
import { basis } from './doors.js';
import { hand, tool, ease } from './hands.js';
import { mesh, rod, lathe, join, box, grid, rag, knife, steel } from './wares.js';
import { Twine } from './mend.js';
import { rng } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, M = new THREE.Matrix4(), a = new V(), b = new V(), q = new Q(), made = {}, once = (k, f) => made[k] ??= f(), mix = (x, y, t) => x + (y - x) * t;
/** Tie a thing to the hand: with the hand like h, the thing would be at `at`, turned r. */
export const mount = (A, k, obj, h, at, r = new Q()) => { const H = q.setFromRotationMatrix(basis(M, a.set(...h.f), b.set(...h.s))).clone().invert(); A[k].held = { obj, q: H.clone().multiply(r), p: new V(at[0] - h.at[0], at[1] - h.at[1], at[2] - h.at[2]).applyQuaternion(H) }; };

// ---- things of the trade, the grip at the origin
const lamp = c => mesh(once('lamp' + c, () => { const l = [lathe([[0.001, -0.085], [0.052, -0.085], [0.054, -0.070], [0.040, -0.058], [0.034, -0.048], [0.036, -0.044]], 20, c), lathe([[0.034, -0.046], [0.0365, -0.02], [0.0365, 0.03], [0.034, 0.052]], 20, 0xb8c0b4), lathe([[0.036, 0.048], [0.048, 0.054], [0.047, 0.062], [0.026, 0.082], [0.020, 0.100], [0.024, 0.104], [0.001, 0.112]], 20, c)], h = []; for (let i = 0; i <= 10; i++) { const t = PI * i / 10; h.push([Math.cos(t) * 0.030, 0.100 + Math.sin(t) * 0.048, 0]); } l.push(rod(h, 0.0022, 0x4a4238, 6, 24)); for (let i = 0; i < 4; i++) { const t = PI * (i / 2 + 0.25), x = Math.cos(t) * 0.040, z = Math.sin(t) * 0.040; l.push(rod([[x, -0.064, z], [x, 0, z], [x, 0.058, z]], 0.0021, c, 5, 6)); } return join(l); }), 'glaze', true);
const jar = c => mesh(once('jar' + c, () => lathe([[0.001, -0.066], [0.030, -0.066], [0.033, -0.062], [0.047, -0.030], [0.050, 0.005], [0.044, 0.036], [0.030, 0.052], [0.029, 0.062], [0.036, 0.070], [0.034, 0.072], [0.026, 0.063], [0.026, 0.050], [0.040, 0.034], [0.001, -0.055]], 28, (u, v, i) => i > 10 ? 0x3a2a1e : [c, 0x5a4632, i < 3 ? 0.55 : 0.12 * Math.sin(v * 40) + 0.1])), 'glaze', true);
const boot = c => mesh(once('boot' + c, () => { // the shaft in the fist, the toe ahead
  const R = [[-0.080, 0.036, 0.0], [-0.04, 0.037, 0], [0.0, 0.041, -0.002], [0.05, 0.045, -0.004], [0.085, 0.047, -0.004]], up = grid(R.length - 1, 22, (u, v, i) => { const t = v * PI * 2, k = R[i]; return [Math.cos(t) * k[1] * 0.86, k[0], Math.sin(t) * k[1] * 1.12 + k[2]]; }, c);
  const foot = grid(26, 20, (u, v) => { const z = mix(-0.050, 0.178, u), t = v * PI * 2, n = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u * 2 - 1), 4.5))), top = mix(-0.060, -0.105, Math.min(1, Math.max(0, (u - 0.25) / 0.45))) - 0.012 * Math.max(0, u - 0.75) * 4 * 0.5, y = Math.sin(t), h = (top + 0.150) * n; return [Math.cos(t) * n * (0.034 + 0.010 * Math.sin(u * PI * 0.9 + 0.35)), Math.max(-0.148, -0.150 + h * 0.5 + y * h * 0.5), z]; }, c), sole = [], N = 22;
  const edge = g => { for (let i = 0; i < N; i++) { const t = i / N * PI * 2, u = 0.5 + Math.cos(t) * 0.5; g.push([Math.sin(t) * (0.040 + 0.008 * Math.sin(u * 5)), mix(-0.055, 0.185, u)]); } return g; }, E = edge([]); sole.push(grid(5, N, (u, v, i, j) => { const e = E[j % N], k = [0, 1, 1.03, 1.03, 1, 0][i], y = [-0.146, -0.146, -0.148, -0.158, -0.160, -0.160][i]; return [e[0] * k, y, 0.065 + (e[1] - 0.065) * k]; }, 0x241a14)); sole.push(box(-0.032, -0.186, -0.052, 0.064, 0.026, 0.062, 0x1c140f));
  const lace = []; for (let i = 0; i < 5; i++) { const y = -0.055 + i * 0.03, z = 0.044 + (i < 1 ? 0.008 : 0) + i * 0.0012; lace.push(rod([[-0.018, y, z - 0.004], [0, y + 0.006, z + 0.003], [0.018, y + 0.012, z - 0.004]], 0.0017, 0x15100c, 5, 6)); } return join([up, foot, ...sole, ...lace]); }), 'glaze', true);
const brush = () => mesh(once('brush', () => { const l = [box(-0.026, -0.008, -0.070, 0.052, 0.020, 0.140, 0x8a5c34)]; for (let i = 0; i < 9; i++) for (let j = 0; j < 22; j++) { const x = (i - 4) * 0.0054, z = (j - 10.5) * 0.0060; l.push(rod([[x, -0.007, z], [x * 1.08, -0.028 - 0.001 * ((i * 7 + j * 3) % 3), z * 1.04]], 0.0021, (i + j) % 3 ? 0x2a2018 : 0x40301f, 4, 1)); } return join(l); }), 'matte', true);
const mortar = c => mesh(once('mortar' + c, () => lathe([[0.001, -0.050], [0.032, -0.050], [0.034, -0.044], [0.028, -0.036], [0.040, -0.018], [0.050, 0.012], [0.054, 0.036], [0.050, 0.038], [0.044, 0.012], [0.032, -0.014], [0.001, -0.022]], 28, (u, v, i) => i > 8 ? 0x6a5a3c : c)), 'glaze', true), pestle = c => mesh(once('pestle' + c, () => lathe([[0.001, -0.098], [0.011, -0.094], [0.014, -0.082], [0.009, -0.050], [0.0085, 0.010], [0.011, 0.045], [0.013, 0.058], [0.001, 0.066]], 14, c)), 'glaze', true);
/** An open book, its spine along z at the origin, and one leaf that can be turned. */
const COVER = [0x5a2a20, 0x2c4038, 0x33405a, 0x4a3a28];
function volume(c) { const W = 0.125, H = 0.19, leaf = (s, lift = 0) => (u, v) => [s * u * W * 0.97, 0.004 + lift + 0.016 * Math.sin(Math.min(1, u * 1.15) * PI * 0.85) + 0.004 * u, (v - 0.5) * H * 0.96], ink = s => (u, v) => { const row = v * 24, on = u > 0.10 && u < 0.88 && v > 0.07 && v < 0.90 && row % 1 > 0.70 && Math.sin(u * 91 + Math.floor(row) * 37) + Math.sin(u * 47 + Math.floor(row) * 11) > -0.9; return on ? 0x8a7e6a : 0xd8ccb0; };
  const o = mesh(once('book' + c, () => join([box(-W, -0.004, -H / 2, W * 2, 0.004, H, c), grid(14, 96, leaf(1), ink(1)), grid(14, 96, leaf(-1), ink(-1)).applyMatrix4(new THREE.Matrix4()), ...[-1, 1].map(s => box(s > 0 ? 0.004 : -W * 0.97, 0, -H * 0.48, W * 0.97 - 0.004, 0.006, H * 0.96, 0xc4b696))])), once('page', () => { const m = mesh(new THREE.BufferGeometry(), 'matte').material.clone(); m.side = THREE.DoubleSide; return m; }), true);
  const g = grid(10, 4, (u, v) => [u, 0, v - 0.5], 0xd8ccb0), P = g.attributes.position, turn = mesh(g, o.material); turn.visible = false; o.add(turn); turn.frustumCulled = false; o.turn = k => { turn.visible = k > 0.001 && k < 0.999; if (!turn.visible) return; for (let i = 0; i <= 10; i++) { const u = i / 10, t = PI * Math.min(1, Math.max(0, k * 1.25 - 0.25 * (1 - u))), x = -Math.cos(t) * u * W * 0.97, y = 0.007 + Math.sin(t) * u * W * 0.9 + 0.016 * Math.sin(Math.min(1, u * 1.15) * PI * 0.85) * Math.abs(Math.cos(t)); for (let j = 0; j <= 4; j++) P.setXYZ(i * 5 + j, x, y, (j / 4 - 0.5) * H * 0.96); } P.needsUpdate = true; g.computeVertexNormals(); }; o.edge = k => { const t = PI * k; return [-Math.cos(t) * W * 0.93, 0.012 + Math.sin(t) * W * 0.88, 0.055]; }; o.own = true; return o; }
const pencil = () => mesh(once('pencil', () => join([rod([[0, -0.085, 0], [0, 0, 0], [0, 0.050, 0]], 0.0038, 0x8a3a22, 6, 6), rod([[0, 0.050, 0], [0, 0.057, 0], [0, 0.066, 0]], u => 0.0038 * (1 - u * 0.9), (u) => u > 0.7 ? 0x1c1a18 : 0xc8a070, 6, 6)])), 'matte');
/** Work in the lap of the hand: its hem runs away from the fingers and the rest hangs. */
const cloth = c => mesh(once('sewn' + c, () => { const g = grid(16, 34, (u, v) => { const x = 0.055 - v * 0.25, sag = -0.018 * Math.sin(v * PI) - 0.028 * v; return [x + 0.012 * Math.sin(u * 3), sag - u * (0.24 + 0.03 * Math.sin(v * 5)), u * 0.026 * Math.sin(v * 21 + u * 1.5) + 0.020 * u]; }, (u, v) => [c, 0x2a2420, 0.10 + 0.22 * u * (0.5 + 0.5 * Math.sin(v * 21 + u * 1.5 + 2)) + (u < 0.06 ? 0.25 : 0)]); return g; }), once('sewmat', () => { const m = mesh(new THREE.BufferGeometry(), 'matte').material.clone(); m.side = THREE.DoubleSide; return m; }), true);
const pin = () => mesh(once('pin', () => rod([[0, -0.016, 0], [0, 0.010, 0], [0, 0.032, 0]], u => 0.0011 * (1.15 - u), 0xd8dcdc, 6, 4)), 'steel');
const coin = c => mesh(once('coin' + c, () => { const l = [lathe([[0.001, -0.0050], [0.018, -0.0048], [0.0245, -0.0015], [0.0245, 0.0020], [0.0225, 0.0034], [0.0215, 0.0026]], 30, c), lathe([[0.0215, 0.0026], [0.001, 0.0028]], 30, 0xd8d0b8)]; for (let i = 0; i < 12; i++) { const t = i / 12 * PI * 2; l.push(box(-0.0005, 0.0029, 0.0158, 0.001, 0.0004, 0.0038, 0x2a2018).rotateY(t)); } l.push(box(-0.0006, 0.0032, 0, 0.0012, 0.0004, 0.0150, 0x1c1a18).rotateY(0.6), box(-0.0008, 0.0034, 0, 0.0016, 0.0004, 0.0100, 0x1c1a18).rotateY(2.4), rod([[0, 0, 0.024], [0, 0, 0.031]], 0.0034, c, 8, 2)); return join(l).rotateX(-PI / 2); }), 'steel'), loupe = () => mesh(once('loupe', () => { const l = [rod([[0, -0.075, 0], [0, -0.01, 0], [0, 0.038, 0]], u => 0.0062 - 0.003 * u, 0x3a2418, 10, 8)], r = []; for (let i = 0; i <= 20; i++) { const t = i / 20 * PI * 2; r.push([Math.sin(t) * 0.024, 0.062 - Math.cos(t) * 0.024, 0]); } l.push(rod(r, 0.0026, 0xa8843a, 7, 40)); return join(l); }), 'steel', true);
const posy = i => mesh(once('posy' + i, () => { const l = [], K = [[0xc8452e, 0xe0a030, 0xd8ccc0], [0x8a4a8a, 0xd8c8d8, 0xe0b840], [0xe0b03a, 0xc86a2a, 0xe8e0d0]][i % 3]; for (let k = 0; k < 13; k++) { const t = k * 2.399, r = Math.sqrt((k + 0.4) / 13), x = Math.cos(t) * r, z = Math.sin(t) * r, y = 0.165 - r * 0.045 + 0.012 * Math.sin(k * 5), c = K[k % 3]; l.push(rod([[-x * 0.016, -0.115 + 0.006 * (k % 4), -z * 0.016], [x * 0.007, 0, z * 0.007], [x * 0.035, 0.08, z * 0.035], [x * 0.066, y, z * 0.066]], 0.0019, 0x4a6a2c, 5, 10)); for (let n = 0; n < 9; n++) { const h = n * 2.399, R = 0.0085 + 0.007 * Math.sqrt(n / 9), w = grid(3, 2, (u, v) => { const s = Math.sin(u * PI * 0.8 + 0.35) * 0.0085 * (v * 2 - 1), d = R * (0.2 + u); return [x * 0.066 + Math.cos(h) * d - Math.sin(h) * s, y + 0.004 + 0.007 * u - n * 0.0006, z * 0.066 + Math.sin(h) * d + Math.cos(h) * s]; }, [c, 0x3a1c10, 0.15]); l.push(w); } l.push(lathe([[0.001, 0.009], [0.005, 0.006], [0.006, 0.002], [0.001, 0]], 8, 0x6a4a1c).translate(x * 0.066, y + 0.002, z * 0.066)); if (k % 2) l.push(grid(5, 2, (u, v) => { const s = Math.sin(u * PI) * 0.011 * (v * 2 - 1); return [x * (0.02 + u * 0.075) - z * s, 0.050 + u * 0.055 - 0.02 * u * u, z * (0.02 + u * 0.075) + x * s]; }, [0x3a5a24, 0x6a8a3a, 0.4])); } return join(l); }), once('sewmat', () => { const m = mesh(new THREE.BufferGeometry(), 'matte').material.clone(); m.side = THREE.DoubleSide; return m; }), true);

// ---- the work
const C = [0.045, 1.165, 0.325]; // where the hands meet, before the breastbone
const HOLD = (r, at = C, up = 0) => hand(at, [-0.5, 0.10 + up, 0.8], [-0.30, 0.9, -0.2], 0.62, r), SHUT = 0.92;
const yawed = (x, y, z) => new Q().setFromEuler(new THREE.Euler(x, y, z, 'YXZ'));
/** A rest: the hands stay with the work, the eyes go up to the street, or to whoever is standing there. */
function* breather(me, S, low) {
  const r = S.r, p = S.p, you = me.you, near = you && Math.hypot(you.x - p.pos.x, you.z - p.pos.z) < 4.5, eye = near ? () => new V(you.x, you.y + 1.55, you.z) : p.buyer ? me.face(p.buyer) : r.pick([[0, 1.4, 4], [1.6, 1.4, 4], [-1.6, 1.4, 4]]);
  yield { d: 0.7, look: eye, lean: 0, twist: 0, nod: 0, ...low }; if (near) { yield { d: 0.3, nod: 0.12 }; yield { d: 0.4, nod: 0 }; } p.speak = !near && !!p.buyer; yield { d: r.range(1.4, 3.6) }; p.speak = false;
}
const JOBS = {
  /** Rubbed with a cloth all over, turned, held up to the light. */
  *shine(me, S, make, g) {
    const A = S.A, r = S.r, O = me.thing(S, make), K = me.thing(S, rag(r.pick([0xa89468, 0x9a8f7a, 0xb0a68c]))); let yaw = 0, lift = 0; const at = () => [C[0], C[1] + lift, C[2]], L = () => { const s = Math.sin(yaw) * 0.45; return hand(at(), [-0.5 - 0.2 * s, 0.10 + 0.35 * s, 0.8], [-0.30, 0.9, -0.2 - s * 0.5], 0.62, g); };
    mount(A, 'L', O, HOLD(g), C); mount(A, 'R', K, hand([0, 0.020, 0], [0.85, -0.36, 0.35], [0.35, 0, -0.9], 0.6, 0.01), [0, 0, 0]); yield { d: 0.6, L, R: hand([C[0] - 0.12, C[1] - 0.02, C[2]], [0.5, 0.1, 0.8], [-0.1, 0.95, 0], 0.45, 0.012), look: () => O.position.clone(), lean: 0.05, nod: 0.06 };
    for (;;) {
      for (let i = r.int(2, 4); i--;) { const y0 = r.range(-0.035, 0.05), w = r.range(6.5, 8.5), h = r.range(0.010, 0.020), n = r.range(2.2, 4.2), from = yaw, to = r.range(-1.4, 1.4); yield { d: n, ramp: 0.45, look: () => O.position.clone(), run: (t, dt, u) => { yaw = mix(from, to, ease(u)); }, R: t => hand([C[0] - g - 0.024, C[1] + lift + y0 + h * Math.cos(t * w), C[2] - 0.004 + (0.012 + g * 0.25) * Math.sin(t * w)], [0.5, 0.1, 0.8], [-0.1, 0.95, 0], 0.45, 0.012) }; }
      if (r.chance(0.5)) { yield { d: 0.8, R: hand([C[0] - 0.19, C[1] - 0.05, C[2] - 0.05], [0.45, 0.05, 0.9], [-0.1, 0.95, 0], 0.5, 0.012), run: (t, dt, u) => { lift = 0.15 * ease(u); }, lean: -0.02, nod: 0 }; const y = yaw; yield { d: r.range(1.4, 2.4), run: (t, dt, u) => { yaw = y + Math.sin(u * PI * 2) * 0.8; } }; yield { d: 0.7, run: (t, dt, u) => { lift = 0.15 * (1 - ease(u)); }, lean: 0.05, nod: 0.06 }; }
      else { yield* breather(me, S, { R: hand([C[0] - 0.15, C[1] - 0.04, C[2] - 0.02], [0.5, 0.1, 0.85], [-0.1, 0.95, 0], 0.5, 0.012) }); yield { d: 0.6, lean: 0.05, nod: 0.06, look: () => O.position.clone() }; }
    }
  },
  /** A boot by its shaft, brushed from the instep to the toe. */
  *brush(me, S, make) {
    const A = S.A, r = S.r, O = me.thing(S, make), B = me.thing(S, brush()), c = [0.085, 1.20, 0.30], BY = -1.05, ry = yawed(0, BY, 0), toe = u => { const z = mix(0.108, 0.168, u), y = mix(-0.096, -0.106, u); return new V(0, y, z).applyQuaternion(ry).add(a.set(...c)); }, L = hand(c, [-0.5, 0.1, 0.8], [-0.3, 0.9, -0.2], 0.66, 0.040), G = at => hand(at, [0.34, -0.22, 0.91], [0.90, 0.28, -0.27], 0.55, 0.014), over = (t, u, up = 0) => { const v = toe(u); return G([v.x, v.y + 0.034 + up, v.z]); };
    mount(A, 'L', O, L, c, ry); { const h = G([0, 0, 0]); mount(A, 'R', B, h, [0, -0.006, 0], yawed(0.22, BY, 0)); } yield { d: 0.7, L, R: over(0, 0, 0.03), look: () => toe(0.5).applyMatrix4(A.m), lean: 0.06, nod: 0.06 };
    for (;;) {
      for (let i = r.int(2, 3); i--;) { const w = r.range(0.42, 0.55); yield { d: w * r.int(5, 9), ramp: 0.3, look: () => toe(0.5).applyMatrix4(A.m), R: t => { const u = (t / w) % 1, k = u < 0.5 ? ease(u * 2) : 1 - ease(u * 2 - 1); return over(t, k, u < 0.5 ? 0 : 0.026 * Math.sin((u - 0.5) * PI * 2)); } }; yield { d: r.range(0.5, 1.2), R: over(0, 0.1, 0.07) }; }
      yield* breather(me, S, { R: over(0, 0, 0.08) }); yield { d: 0.5, R: over(0, 0, 0.03), lean: 0.06, nod: 0.06, look: () => toe(0.5).applyMatrix4(A.m) };
    }
  },
  /** Something ground small in a mortar. */
  *grind(me, S, make, c) {
    const A = S.A, r = S.r, O = me.thing(S, make), P = me.thing(S, pestle(c)), o = [0.06, 1.10, 0.33], L = hand(o, [-0.55, 0.12, 0.8], [-0.2, 0.9, -0.2], 0.55, 0.046), at = (t, w, k) => { const x = Math.cos(t * w) * 0.013 * k, z = Math.sin(t * w) * 0.013 * k, d = [-0.20 - x * 9, 1, -0.10 - z * 9], n = Math.hypot(...d), f = [o[0] + x, o[1] - 0.012 + (1 - k) * 0.012, o[2] + z]; return tool([f[0] + d[0] / n * 0.098, f[1] + d[1] / n * 0.098, f[2] + d[2] / n * 0.098], d, [0.6, 0, 0.8], 0.25, 1.0, 0.010); };
    mount(A, 'L', O, L, o); A.wield('R', P, 0.25); const eye = [o[0], o[1] + 0.03, o[2]]; yield { d: 0.7, L, R: at(0, 1, 0.2), look: eye, lean: 0.07, nod: 0.05 };
    for (;;) {
      for (let i = r.int(2, 4); i--;) { const w = r.range(5, 7.5); yield { d: r.range(3, 5), ramp: 0.3, look: eye, R: t => at(t, w, 1) }; if (r.chance(0.6)) { const n = r.int(3, 6); yield { d: n * 0.42, ramp: 0.2, R: t => { const h = at(0, 1, 0.1), u = (t / 0.42) % 1; h.at[1] += 0.030 * Math.sin(PI * u); return h; } }; } }
      yield* breather(me, S, { R: at(0, 1, 0.1) }); yield { d: 0.5, look: eye, lean: 0.07, nod: 0.05 };
    }
  },
  /** A knife drawn down a steel, one side and then the other. */
  *hone(me, S) {
    const A = S.A, r = S.r, T = me.thing(S, steel()), N = me.thing(S, knife()), G = 0.92, H0 = new V(0.14, 1.115, 0.27), d = new V(-0.60, 0.62, 0.42).normalize(), dk = new V(0.62, 0.30, 0.72); dk.addScaledVector(d, -dk.dot(d)).normalize(); const m = new V().crossVectors(dk, d), eye = [0.0, 1.24, 0.38];
    const stroke = t => { const i = Math.floor(t), u = t - i, s0 = i % 2 ? -1 : 1, back = ease((u - 0.58) / 0.42), k = u < 0.58 ? ease(u / 0.58) : 1 - back, sd = s0 * (1 - 2 * back), B = mix(0.08, 0.245, k), e = d.clone().multiplyScalar(-0.94).addScaledVector(m, -0.34 * sd).normalize(), w = 0.030 - 0.026 * Math.pow((B - 0.062) / 0.21, 3.2), o = H0.clone().addScaledVector(d, mix(0.285, 0.095, k) + 0.05 * Math.sin(back * PI)).addScaledVector(m, sd * 0.0045).addScaledVector(dk, -B - 0.03 * Math.sin(back * PI)).addScaledVector(e, -w); return tool(o.toArray(), dk.toArray(), e.toArray(), G); };
    A.wield('L', T, G); A.wield('R', N, G); yield { d: 0.8, L: tool(H0.toArray(), d.toArray(), [1, 0.4, 0.1], G), R: stroke(0), look: eye, lean: 0.05, nod: 0.05 }; const low = tool([-0.17, 1.10, 0.26], [0.30, 0.35, 0.88], [0.2, -0.9, 0.3], G);
    for (;;) { const n = r.int(6, 12), s = r.range(0.95, 1.15); yield { d: n * s, ramp: 0.05, arc: 0, look: eye, lean: 0.05, nod: 0.05, R: t => stroke(t / s) }; yield* breather(me, S, { R: low }); yield { d: 0.7, R: stroke(0), look: eye, lean: 0.05, nod: 0.05 }; }
  },
  /** The day's figures, line under line; or only reading, a finger to turn the page. */
  *book(me, S, make, write) {
    const A = S.A, r = S.r, O = me.thing(S, make), o = new V(0.035, 1.135 - (S.low || 0), 0.33), tip = new V(), turn = new Q().setFromEuler(new THREE.Euler(-0.62, PI, 0, 'YXZ')), on = (x, y, z) => new V(x, y, z).applyQuaternion(turn).add(o), under = on(-0.006, -0.040, -0.062), L = hand(under.toArray(), [-0.30, 0.50, 0.81], [0.93, 0.05, 0.30], 0.12, 0.004); mount(A, 'L', O, L, o.toArray(), turn); let k = 0;
    const P = write && me.thing(S, pencil()), line = i => 0.076 - i * 0.0079 * 1.0, pen = (u, i, up = 0) => { const s = on(-(0.112 - 0.092 * u), 0.021 + up, 0); s.copy(on(0.018 + 0.090 * (1 - u), 0.022 + up, line(i))); const d = a.set(0.42, -0.72, 0.55).normalize(); return tool([s.x - d.x * 0.066, s.y - d.y * 0.066, s.z - d.z * 0.066], d.toArray(), [0.5, 0.6, 0.4], 0.62, 0.86, 0.006); }; if (P) A.wield('R', P, 0.62);
    const eye = on(0, 0.02, 0), see = () => tip.copy(eye).applyMatrix4(A.m).clone(), leaf = u => { const e = O.edge(u), v = on(...e); return hand([v.x, v.y, v.z], [0.45, 0.28, 0.85], [0.25, 0.9, -0.35], 0.42, 0.006); }, aside = P ? tool([-0.17, 1.12, 0.27], [0.45, -0.45, 0.78], [0.4, 0.6, 0.6], 0.62, 0.86, 0.006) : null;
    yield { d: 0.7, L, R: aside, look: see, lean: 0.03, nod: 0.12 }; let i = r.int(1, 8);
    for (;;) {
      if (write) { for (let n = r.int(2, 5); n-- && i < 18; i++) { yield { d: 0.45, R: pen(0, i, 0.004), look: see, nod: 0.12 }; const len = r.range(0.55, 0.95), w = r.range(15, 19); yield { d: len * 4.2, ramp: 0.06, arc: 0, run: () => {}, R: t => { const u = Math.min(len, t / 4.2), h = pen(u, i); h.at[1] += 0.0016 * Math.sin(t * w); h.at[2] += 0.0018 * Math.cos(t * w * 1.3); return h; } }; } yield { d: 0.5, R: aside }; if (i < 18) { yield* breather(me, S, {}); yield { d: 0.5, look: see, lean: 0.03, nod: 0.12 }; continue; } i = 1; }
      else { yield { d: r.range(5, 9), look: see, nod: 0.12, lean: 0.03 }; if (r.chance(0.5)) { yield* breather(me, S, {}); yield { d: 0.6, look: see, lean: 0.03, nod: 0.12 }; yield { d: r.range(3, 5) }; } }
      if (write) { yield { d: 1.0 }; continue; } yield { d: 0.8, R: leaf(1), look: see }; yield { d: 1.3, ramp: 0.12, arc: 0, R: () => leaf(1 - k), run: (t, dt, u) => { k = ease(u); O.turn(1 - k); }, end: () => { O.turn(0); k = 0; } }; yield { d: 0.7, R: null };
    }
  },
  /** Needle and thread along a hem. */
  *sew(me, S, make) {
    const A = S.A, r = S.r, O = me.thing(S, make), N = me.thing(S, pin()), o = [0.085, 1.185 - (S.low || 0), 0.30], T = new Twine(14, 0.0009), D = [0.72, 0.30, 0.62], n = Math.hypot(...D), d = D.map(v => v / n), L = hand(o, [-0.62, 0.05, 0.78], [-0.25, 0.92, -0.25], 0.80, 0.005); me.thing(S, T.mesh); mount(A, 'L', O, L, [o[0] - 0.02, o[1] + 0.012, o[2] + 0.006]); A.wield('R', N, 0.62); const E = new V(), W = new V(); let at = 0.055;
    const hem = () => [o[0] + 0.030 - at, o[1] + 0.012 - 0.10 * at, o[2] + 0.006], fine = (x, y, z) => { const h = hem(); return tool([h[0] + x - d[0] * 0.032, h[1] + y - d[1] * 0.032, h[2] + z - d[2] * 0.032], d, [0.3, -0.8, 0.1], 0.62, 0.95, 0.005); }, look = () => a.set(...hem()).applyMatrix4(A.m).clone();
    A.after = () => { W.set(...hem()).applyMatrix4(A.m); N.updateMatrixWorld(); E.set(0, -0.015, 0).applyMatrix4(N.matrixWorld); const len = Math.max(0.24, W.distanceTo(E) + 0.002), g = W.distanceTo(E); for (let i = 0; i < 14; i++) { const u = i / 13; T.at[i].lerpVectors(W, E, u); T.at[i].y -= 4 * u * (1 - u) * 0.45 * Math.sqrt(Math.max(0, len * len - g * g)); } T.fit(); };
    yield { d: 0.7, L, R: fine(-0.05, -0.02, -0.03), look, lean: 0.05, nod: 0.12 };
    for (;;) {
      for (let i = r.int(4, 8); i--;) { const s = r.range(0.9, 1.15); yield { d: 0.50 * s, R: fine(-0.016, -0.012, -0.012), look, arc: 0.05 }; yield { d: 0.32 * s, R: fine(0.014, 0.004, 0.012), arc: 0 }; yield { d: 0.28 * s, R: fine(-0.010, 0.022, 0.0), arc: 0.05 }; yield { d: 0.70 * s, R: fine(-0.19, 0.075, -0.02), arc: 0.05 }; at = at > 0.135 ? 0.045 : at + 0.009; }
      if (r.chance(0.55)) { yield* breather(me, S, { R: fine(-0.13, -0.01, -0.02) }); yield { d: 0.5, look, lean: 0.05, nod: 0.12 }; }
    }
  },
  /** A coin or a stone under the glass. */
  *lens(me, S, make) {
    const A = S.A, r = S.r, O = me.thing(S, make), G = me.thing(S, loupe()), o = [0.050, 1.27, 0.33]; let roll = 0; const L = () => hand(o, [-0.55, 0.35 + 0.18 * Math.sin(roll), 0.75], [-0.15, 0.85, -0.40 - 0.2 * Math.sin(roll)], 0.86, 0.004), mid = [o[0] - 0.016, o[1] + 0.046, o[2] + 0.004], D = new V(0.62, 0.50, 0.22).normalize(), glass = z => tool([mid[0] - D.x * 0.062, mid[1] + 0.036 - D.y * 0.062, mid[2] - 0.060 + z - D.z * 0.062], D.toArray(), [0.1, 0.35, -0.95], 0.6, 0.95, 0.008); mount(A, 'L', O, L(), mid, yawed(0.45, PI, 0)); A.wield('R', G, 0.6); const see = () => O.position.clone(), low = tool([-0.15, 1.12, 0.27], [0.5, 0.55, 0.65], [0.1, 0.35, -0.95], 0.6, 0.95, 0.008);
    yield { d: 0.8, L, R: low, look: see, lean: 0.03, nod: 0.10 };
    for (;;) { let z = 0; yield { d: 0.8, R: () => glass(z), ramp: 0.75, look: see, lean: 0.05, nod: 0.12 }; for (let i = r.int(2, 4); i--;) { const f = roll, t = r.range(-1.2, 1.2), g = r.range(-0.012, 0.014), z0 = z; yield { d: r.range(1.8, 3.2), run: (_, dt, u) => { const k = ease(Math.min(1, u * 2)); roll = mix(f, t, k); z = mix(z0, g, k); } }; } yield { d: 0.7, R: low }; yield* breather(me, S, {}); yield { d: r.range(1, 2.5), look: see, lean: 0.03, nod: 0.10 }; }
  },
  /** The barrel organ's handle, round and round, the other hand on its lid. */
  *organ(me, S) {
    const A = S.A, r = S.r, O = me.thing(S, mesh(once('crank', () => join([rod([[0, 0, 0.075], [0, 0, 0]], 0.009, 0xa8843a, 9, 3), rod([[0, -0.012, 0], [0, 0.06, 0], [0, 0.125, 0]], 0.0075, 0xa8843a, 8, 6), rod([[0, 0.112, 0.004], [0, 0.112, -0.03], [0, 0.112, -0.125]], u => u < 0.12 ? 0.005 : 0.0125 + 0.003 * Math.sin(u * PI), (u) => u < 0.12 ? 0xa8843a : 0x5a3420, 12, 12)])), 'glaze', true)), o = [-0.12, 0.98, 0.395]; let t = 0;
    const grip = () => tool([o[0] + Math.sin(t) * 0.112, o[1] + Math.cos(t) * 0.112, o[2] - 0.068], [0.10, -0.06, 1], [0, -1, 0], 0.92, 1.0, 0.015); A.after = dt => { t += dt * 5.6; me.lay(S, O, o, new Q().setFromAxisAngle(a.set(0, 0, 1), -t)); };
    yield { d: 0.6, R: grip, L: hand([0.24, 1.298, 0.47], [-0.16, -0.12, 0.98], [-0.97, 0.03, -0.12], 0.14, 0.008), lean: 0.06, look: [0, 1.4, 4] }; for (;;) { yield { d: r.range(3, 7), look: r.pick([[0, 1.5, 4], [1.8, 1.4, 4], [-1.8, 1.4, 4], [-0.1, 1.0, 0.4]]), tilt: r.range(-0.05, 0.05), nod: r.range(-0.02, 0.06) }; }
  },
  /** Flowers put in order. */
  *posy(me, S, make) {
    const A = S.A, r = S.r, O = me.thing(S, make), o = [0.055, 1.10, 0.33]; let yaw = 0; const L = () => hand(o, [-0.5, 0.10 + 0.12 * Math.sin(yaw), 0.8], [-0.30, 0.9, -0.2 - 0.25 * Math.sin(yaw)], 0.86, 0.011), see = () => a.set(0, 0.13, 0).applyQuaternion(O.quaternion).add(O.position).clone(), at = (x, y, z) => hand([o[0] - 0.062 + x, o[1] + 0.150 + y, o[2] + z], [0.66, 0.25, 0.68], [-0.10, 0.9, -0.3], 0.62, 0.006); mount(A, 'L', O, L(), o); yield { d: 0.7, L, R: at(-0.05, 0, 0), look: see, lean: 0.03, nod: 0.06 };
    for (;;) { for (let i = r.int(3, 6); i--;) { const x = r.range(-0.005, 0.012), y = r.range(-0.025, 0.018), z = r.range(-0.035, 0.03); yield { d: 0.55, R: at(x - 0.03, y, z), look: see }; yield { d: 0.35, R: at(x, y, z), arc: 0 }; yield { d: 0.5, R: at(x - 0.012, y + 0.018, z), arc: 0 }; if (r.chance(0.4)) { const f = yaw, t = r.range(-1.2, 1.2); yield { d: 1.1, R: at(-0.06, 0, 0), run: (_, dt, u) => { yaw = mix(f, t, ease(u)); } }; } } yield* breather(me, S, { R: at(-0.10, -0.06, -0.02) }); }
  },
};

const DYE = [0x6a3a34, 0x3a4a5c, 0x5a5a40, 0x8a7a5c], BRASS = [0xa8843a, 0x8a6a34, 0x6a5a44], GLAZE = [0x6a8088, 0xa86a42, 0xb8a888, 0x4a6a58];
const WORK = {
  lamp: (m, S, i) => JOBS.shine(m, S, lamp(BRASS[i % 3]), 0.0375), jar: (m, S, i) => JOBS.shine(m, S, jar(GLAZE[i % 4]), 0.0475), boot: (m, S, i) => JOBS.brush(m, S, boot([0x3a1c12, 0x5a3420, 0x1c1613][i % 3])), grind: (m, S, i) => JOBS.grind(m, S, mortar([0xb8ac98, 0x9a8a70, 0x8a9490][i % 3]), 0xc0b49c), hone: (m, S) => JOBS.hone(m, S),
  write: (m, S, i) => JOBS.book(m, S, volume(COVER[i % 4]), true), read: (m, S, i) => JOBS.book(m, S, volume(COVER[i % 4]), false), sew: (m, S, i) => JOBS.sew(m, S, cloth(DYE[i % 4])), sail: (m, S) => JOBS.sew(m, S, cloth(0xb0a080)), lens: (m, S, i) => JOBS.lens(m, S, coin([0xb8923c, 0xa8a8a0][i % 2])), posy: (m, S, i) => JOBS.posy(m, S, posy(i)), organ: (m, S) => JOBS.organ(m, S),
};
/** By the shop's name in the plan, or the kind of stall. */
const SHOP = { post: 'write', lamps: 'lamp', clocks: 'lens', paper: 'write', cobbler: 'boot', bakery: 'write', tailor: 'sew', noodles: 'jar', maps: 'read', physic: 'grind', tea: 'jar', curio: 'lens', candles: 'lamp', umbrellas: 'sew', kettle: 'jar', coin: 'lens', stamps: 'lens', pots: 'jar', books: 'read', piano: 'read', knives: 'hone', rope: 'sail', fish: 'hone', eels: 'hone', shiplamps: 'lamp', heron: 'jar', physic2: 'grind', rope2: 'sail', curio2: 'jar', wicks: 'lamp', rooms: 'write', bakery2: 'grind', seed: 'write', clocks2: 'lens', boots: 'boot', coats: 'sew', noodles2: 'grind', candles2: 'lamp', books2: 'read', quilts: 'sew', teas: 'jar' };
const STALL = { lamps: 'lamp', spice: 'grind', pots: 'jar', bread: 'write', books: 'read', flowers: 'posy', cloth: 'sew' };

export function employ(H, p, what, i, low = 0) { p.act = low ? 'sit' : 'listen'; const S = H.give(p, S => { S.r = rng(5200 + i * 31); S.low = low; /* seated, the lap is that much lower */ return WORK[what](H, S, i); }); S.kind = what; return S; }
/** Work for everyone who stands behind a counter or a stall and has none yet. */
export function keepers(H, crowd, city) {
  let i = 0; for (const v of city.vendors) if (v.seller && !v.seller.trade && !v.seller.job) { v.seller.buyer = v.buyer; employ(H, v.seller, STALL[v.type] ?? 'write', i++); }
  for (const p of crowd.list) if (p.shop && !p.job) employ(H, p, SHOP[p.shop.id] ?? 'write', i++);
  for (const [x, z, w] of [[-14.85, 38.3, 'posy'], [-19.4, 38.90, 'organ'], [22.0, 44.55, 'write']]) { const p = crowd.list.find(p => !p.job && Math.hypot(p.pos.x - x, p.pos.z - z) < 0.15); if (p) employ(H, p, w, i++); }
}

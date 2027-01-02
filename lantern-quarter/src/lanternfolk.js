// Who lives in the lantern-maker's house: a grandmother shelling peas by the range, the lantern-maker pasting paper on a frame, and the old man up on the roof with his pipe.
// Every script speaks in the person's own frame: x to their left, y up, z ahead. The rooms in lanternhouse.js are furnished to the same numbers.
import * as THREE from '../vendor/three.module.js';
import { rng, WICK } from './layout.js';
import { ease, hand, rot } from './hands.js';
import { breather } from './keep.js';
import { box, grid, join, lathe, mesh, rod } from './wares.js';
import { randomLook } from './person.js';
import { BENCH, GORES, gourd, INKS, ROOF, SEAT, TABLE } from './lanternhouse.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, E = PI / 2, a = new V(), b = new V(), c = new V(), q = new Q(), made = {}, once = (k, f) => made[k] ??= f(), mix = (x, y, t) => x + (y - x) * t, sm = (x, y, t) => THREE.MathUtils.smoothstep(t, x, y), UP = new V(0, 1, 0);
const hash = i => { const s = Math.sin(i * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };

// ---------------------------------------------------------------- a lantern being papered
const RL = BENCH.R, WEDGE = PI * 2 / GORES, TOP = RL * 2.16 * 0.5, AXIS = [BENCH.stand[0] - BENCH.peg[0], BENCH.h + 0.055 + TOP, BENCH.stand[1] - BENCH.peg[1]], N = 22, W = 5; // AXIS: the middle of the frame, from his feet
/** Down one rib from the top ring: radius and height at the same step, and how far along the paper that is. */
const RIB = (() => { const l = []; let s = 0; for (let i = 0; i <= N; i++) { const [r, h] = gourd(RL, 1 - i / N); if (i) s += Math.hypot(r - l[i - 1][0], h - l[i - 1][1]); l.push([r, h, s]); } return l; })(), LONG = RIB[N][2], BELLY = RIB.reduce((m, p, i) => p[0] > RIB[m][0] ? i : m, 0);
const along = s => { let i = 1; while (i < N && RIB[i][2] < s) i++; const A = RIB[i - 1], B = RIB[i], k = THREE.MathUtils.clamp((s - A[2]) / (B[2] - A[2]), 0, 1); return [mix(A[0], B[0], k), mix(A[1], B[1], k), Math.atan2(B[1] - A[1], B[0] - A[0])]; };
const sag = w => 1 - 0.030 * (1 - w * w), paper = (ink, w, j) => [ink, 0x6a5a48, 0.05 + 0.20 * Math.pow(Math.abs(w), 10) + 0.10 * hash(j)];
/** The frame: twelve ribs of split cane tied to two rings, and a peg through the middle that stands on the bench. */
function frameOf() {
  const l = [], [r0] = gourd(RL, 0), cane = 0xd0ac74, ring = 0x4a3626; for (let i = 0; i < GORES; i++) { const t = (i + 0.5) * WEDGE, P = []; for (let j = 0; j <= 12; j++) { const [r, h] = gourd(RL, j / 12); P.push([Math.cos(t) * r, h, Math.sin(t) * r]); } l.push(rod(P, 0.0026, [cane, 0x8a6438, hash(i) * 0.5], 6, 26)); for (const e of [-1, 1]) l.push(box(Math.cos(t) * r0 - 0.004, e * TOP - 0.003, Math.sin(t) * r0 - 0.004, 0.008, 0.007, 0.008, 0xb8a888)); }
  for (const e of [-1, 1]) { l.push(lathe([[r0 - 0.011, e * TOP - 0.010], [r0 + 0.002, e * TOP - 0.010], [r0 + 0.004, e * TOP], [r0 + 0.002, e * TOP + 0.010], [r0 - 0.011, e * TOP + 0.010], [r0 - 0.011, e * TOP - 0.010]], 36, ring)); l.push(box(-r0 + 0.006, e * TOP - 0.004, -0.007, r0 * 2 - 0.012, 0.008, 0.014, ring)); } return join(l);
}
const peg = () => lathe([[0.001, 0], [0.075, 0], [0.078, 0.006], [0.078, 0.018], [0.072, 0.024], [0.016, 0.028], [0.012, 0.040], [0.012, 0.050], [0.030, 0.053], [0.030, 0.058], [0.009, 0.062], [0.008, 0.055 + TOP * 2 + 0.030], [0.005, 0.055 + TOP * 2 + 0.042], [0.001, 0.055 + TOP * 2 + 0.044]], 20, (u, v) => [0x8a6a48, 0x4a3422, 0.3 + 0.3 * Math.sin(v * 31)]);
/** The papers already on it: one piece, drawn as far as he has come. */
const coat = ink => { const l = []; for (let k = 0; k < GORES; k++) l.push(grid(N, W, (u, v) => { const [r, h] = RIB[Math.round(u * N)], w = v * 2 - 1, t = -E + k * WEDGE + w * WEDGE * 0.53, R = (r + 0.0032 + 0.0004 * (k % 2)) * sag(w); return [Math.cos(t) * R, h, Math.sin(t) * R]; }, (u, v, i, j) => paper(ink, v * 2 - 1, i * 7 + j + k * 91))); return join(l); };
const paste = () => join([lathe([[0.001, 0.004], [0.036, 0.004], [0.036, 0], [0.041, 0], [0.044, 0.008], [0.056, 0.030], [0.060, 0.052], [0.057, 0.053], [0.052, 0.034], [0.001, 0.032]], 28, (u, v, i) => i > 7 ? 0xb8b09c : [0x5a7480, 0x8a9a9c, i === 6 ? 0.9 : 0.1]), lathe([[0.0535, 0.0375], [0.030, 0.0385], [0.001, 0.0405]].reverse(), 24, 0xb4ab94)]);
const brushOf = () => mesh(once('pastebrush', () => join([rod([[0, -0.110, 0], [0, -0.04, 0], [0, 0.016, 0], [0, 0.036, 0]], u => 0.0026 + 0.0026 * Math.sin(Math.min(1, u * 1.15) * PI * 0.9), 0x7a5230, 10, 16), rod([[0, 0.032, 0], [0, 0.048, 0]], 0.0046, 0x9a8a6a, 10, 2), rod([[0, 0.046, 0], [0, 0.062, 0], [0, 0.082, 0]], u => 0.0062 * Math.pow(1 - u, 0.5) + 0.0003, u => u > 0.4 ? 0xb0a68e : 0x3a2c20, 10, 10)])), 'wood', true);
/** One cut paper, loose: it lies, is lifted by one end and hangs, and is laid down the ribs. */
class Leaf {
  constructor(ink) { this.o = mesh(grid(N, W, (u, v) => [u, v, 0], (u, v, i, j) => paper(ink, v * 2 - 1, i * 7 + j)), 'matte', true); this.o.frustumCulled = false; this.p = new V(); this.hang = []; }
  /** p: where its top end is held. turn: 0 as it lies on the pile, 1 square to the frame. lay: 0 free, 1 on the ribs. glue: how far down it has been pressed. */
  set(p, turn, lay, glue, floor) {
    const P = this.o.geometry.attributes.position, al = turn * E, ux = -Math.cos(al), uz = -Math.sin(al), drop = B => { let y = 0, x = 0; this.hang[0] = [0, 0]; for (let i = 1; i <= N; i++) { const s = (RIB[i][2] + RIB[i - 1][2]) / 2 / LONG, t = E * THREE.MathUtils.clamp(B * 2.2 - s * 1.2, 0, 1) * (B > 0.999 ? 1 : 1), d = RIB[i][2] - RIB[i - 1][2]; x += Math.cos(t) * d; y += Math.sin(t) * d; this.hang[i] = [x, y]; } return y; };
    const room = Math.max(0, p.y - floor); let lo = 0, hi = 1; if (drop(1) > room) { for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; if (drop(m) > room) hi = m; else lo = m; } drop(lo); }
    const [rb, hb, sb] = RIB[BELLY];
    for (let i = 0; i <= N; i++) { const [r, h, s] = RIB[i], [x, y] = this.hang[i], half = r * Math.tan(WEDGE * 0.53), g = i <= BELLY ? 1 : sm(s - 0.05, s + 0.01, glue * (LONG + 0.06)), lr = mix(rb - 0.002 * (s - sb), r, g), lh = mix(hb - (s - sb), h, g);
      for (let j = 0; j <= W; j++) { const w = j / W * 2 - 1, t = -E + w * WEDGE * 0.53, k = mix(1, sag(w), g), R = (lr + 0.0040) * k, curl = 0.010 * w * w * (1 - lay); const fx = p.x + ux * x - Math.sin(al) * w * half * -1, fz = p.z + uz * x + Math.cos(al) * w * half * (turn < 1 ? 1 : 0) - curl * Math.sin(al), fy = p.y - y; P.setXYZ(i * (W + 1) + j, mix(fx, AXIS[0] + Math.cos(t) * R, lay), mix(fy, AXIS[1] + lh, lay), mix(fz, AXIS[2] + Math.sin(t) * R, lay)); } }
    P.needsUpdate = true; this.o.geometry.computeVertexNormals();
  }
}
const POT = [-0.275, BENCH.h + 0.002, 0.375], PILE = [-0.47, BENCH.h + 0.004, 0.375], REST = [-0.385, BENCH.h + 0.002, 0.35];
export function* lantern(me, S) {
  const A = S.A, r = S.r, ink = INKS[0], F = me.thing(S, mesh(once('lframe', frameOf), 'wood', true)), C = me.thing(S, mesh(once('lcoat', () => coat(ink)).clone(), 'matte', true)), P = me.thing(S, mesh(once('lpeg', peg), 'wood', true)), G = me.thing(S, mesh(once('lpaste', paste), 'glaze', true)), T = me.thing(S, brushOf()), L = new Leaf(ink); me.thing(S, L.o);
  const pile = me.thing(S, mesh(once('lpile', () => join(Array.from({ length: 9 }, (_, k) => grid(N, W, (u, v) => { const [rr, , s] = RIB[Math.round(u * N)], w = v * 2 - 1, t = (hash(k + 5) - 0.5) * 0.10 * (k < 8 ? 1 : 0), X = -s, Z = w * rr * Math.tan(WEDGE * 0.53); return [X + t * Z, k * 0.0007 + 0.0015 * Math.pow(Math.abs(w), 2) * (k > 6 ? 1 : 0), Z + t * (s - LONG / 2)]; }, (u, v, i, j) => paper(ink, v * 2 - 1, i * 7 + j + k))))), 'matte')), rest = me.thing(S, mesh(once('lrest', () => join([box(-0.030, 0, -0.011, 0.060, 0.016, 0.022, 0x6a4a30), box(-0.030, 0.016, -0.011, 0.010, 0.006, 0.022, 0x6a4a30), box(0.020, 0.016, -0.011, 0.010, 0.006, 0.022, 0x6a4a30)])), 'wood', true));
  const verts = C.geometry.attributes.position.count / GORES; let done = 5, spin = done * WEDGE, top = new V(...PILE), turn = 0, lay = 0, glue = 0, held = false, loose = false, seen = 0;
  me.lay(S, P, [AXIS[0], BENCH.h + 0.001, AXIS[2]]); me.lay(S, G, POT); me.lay(S, pile, [PILE[0], BENCH.h + 0.002, PILE[2]]); me.lay(S, rest, [REST[0], REST[1], REST[2] + 0.060]);
  // the brush lies with its wet end up on the rest, over the bench and not on it
  const U0 = new V(0, -0.155, -1).normalize(), TIP = new V(REST[0], BENCH.h + 0.0335, REST[2] + 0.110), lie = rot(0, 0, 0).setFromUnitVectors(UP, U0.clone().negate()), onRest = (up = 0) => A.pinch('R', [TIP.x, TIP.y + up, TIP.z], [U0.x, U0.y + up * 4, U0.z], [0.35, -0.75, 0.30], 0.110), put = () => { T.visible = true; me.lay(S, T, TIP.clone().addScaledVector(U0, 0.080).toArray(), lie); }; put();
  const rim = (t, up = 0) => { const k = gourd(RL, 0)[0] + 0.004, s = Math.sin(t), o = Math.cos(t); return hand([AXIS[0] + o * k, AXIS[1] + TOP + 0.014 + up, AXIS[2] - s * k], [-0.62 * o + 0.25 * s, -0.42, 0.66 + 0.1 * s], [-0.74 * o, 0.10, -0.62], 0.62, 0.010); }, free = { at: [0.30, 1.02, 0.28], f: [-0.25, -0.35, 0.9], s: [-0.9, 0.3, -0.2] };
  const onRib = (side, s, off = 0) => { const [R, h] = along(s), t = -E + side * WEDGE / 2; return [AXIS[0] + Math.cos(t) * (R + off), AXIS[1] + h, AXIS[2] + Math.sin(t) * (R + off)]; }, stroke = (side, s, off) => A.pinch('R', onRib(side, s, off), [-0.90, 0, -0.35], [0, 0.60, 0.80], 0.110), dip = up => A.pinch('R', [POT[0] + 0.010, POT[1] + 0.040 + up, POT[2] + 0.005], [-0.30, 0.82, -0.48], [0.35, -0.20, 0.85], 0.110), front = s => { const [R, h] = along(s); return [AXIS[0], AXIS[1] + h, AXIS[2] - R]; };
  /** The open palm on the paper, going down it: fingers up on the shoulder of the lantern, across it lower down. */
  const palm = (s, off = 0) => { const [R, h, t] = along(s), ny = Math.cos(t), nz = Math.sin(t), k = sm(0.30, 0.95, s / LONG), fx = mix(0.55, 0.97, k), fy = Math.sqrt(1 - fx * fx), n = [0, ny * 0.8, -Math.abs(nz)]; return hand([AXIS[0] - 0.012, AXIS[1] + h + n[1] * (off + 0.004), AXIS[2] - R + n[2] * (off + 0.006)], [fx, fy, 0.16], [fy, -fx, 0.02], 0.10, 0); };
  const ends = () => { a.copy(A.R.held ? A.R.held.obj.position : A.R.at); }; // (the brush)
  const tipAt = () => { const h = A.R, pp = h.pp || a.set(0.026, 0.018, 0.042), z = S.p.mesh.scale.y; b.set(pp.x * z, pp.y * z, -pp.z * z).applyQuaternion(h.dq).add(h.at); return b.applyMatrix4(c4.copy(A.m).invert()); }, c4 = new THREE.Matrix4();
  const edge = (p, up = 0) => A.pinch('R', [p[0], p[1], p[2]], [-0.20, 0.86, -0.46], [0.62, -0.30, 0.55], 0.006, 0.62);
  A.after = dt => {
    me.lay(S, F, AXIS, rot(0, spin, 0)); me.lay(S, C, AXIS, rot(0, spin, 0)); C.geometry.setDrawRange(0, verts * done); L.o.gone = !loose; L.o.position.copy(F.position).sub(a.set(...AXIS).applyQuaternion(A.mq)); L.o.quaternion.copy(A.mq);
    if (loose) { L.o.visible = S.p.mesh.visible; if (held) top.copy(tipAt()); if (held || glue < 1) { if (lay < 1) L.set(top, turn, lay, glue, BENCH.h + 0.004); else L.set(a.set(...front(0)), 1, 1, glue, BENCH.h + 0.004); } }
  };
  const eye = { look: front(LONG * 0.4), lean: 0.10, nod: 0.06 }; yield { d: 0.8, R: onRest(0.10), L: rim(0), ...eye };
  for (;;) {
    if (done >= GORES) { // the last paper is on: he turns it about in the light, and a bare frame takes its place when nobody is by
      yield { d: 0.8, R: palm(0.10, 0.05), L: rim(0), look: [0, AXIS[1], AXIS[2]], lean: 0.02 }; yield* breather(me, S, {}); const t0 = S.p.t; do { yield { d: 0.9, L: rim(0), R: [1, 1] && palm(0.16, 0.03), look: [0, AXIS[1], AXIS[2]], lean: 0.04, nod: 0.06 }; const s0 = spin; yield { d: 1.3, arc: 0, ramp: 0.02, L: t => rim(0.7 * ease(Math.min(1, t / 1.3))), run: (t, dt, u) => { spin = s0 + 0.7 * ease(u); } }; yield { d: 0.6, L: rim(0, 0.03) }; yield* breather(me, S, {}); } while (S.p.mesh.visible && S.p.d < 24);
      done = 4; spin = done * WEDGE; }
    // paste down both ribs of the open place that faces him
    yield { d: 0.7, R: onRest(0.03), L: rim(0), look: TIP.toArray(), lean: 0.14, nod: 0.14 }; yield { d: 0.35, arc: 0, R: onRest(), end: () => { A.nib('R', T, 0.080, 0.110); } }; yield { d: 0.35, arc: 0, R: onRest(0.06) };
    for (const side of [-1, 1]) {
      yield { d: 0.6, R: dip(0.06), look: POT, lean: 0.12, nod: 0.14 }; yield { d: 0.28, arc: 0, R: dip(0) }; yield { d: 0.45, arc: 0, ramp: 0.1, R: t => { const g = dip(0.001); g.at[0] += 0.012 * Math.sin(t * 9); g.at[2] += 0.008 * Math.sin(t * 9 + 1.4); return g; } }; yield { d: 0.3, arc: 0, R: dip(0.07) };
      yield { d: 0.6, R: stroke(side, 0.015, 0.05), ...eye }; yield { d: 0.16, arc: 0, R: stroke(side, 0.015, 0.003) }; yield { d: 1.5, arc: 0, ramp: 0.04, R: t => stroke(side, mix(0.015, LONG * 0.90, ease(Math.min(1, t / 1.45))), 0.003), look: front(LONG * 0.5), lean: 0.13, nod: 0.08 }; yield { d: 0.22, arc: 0, R: stroke(side, LONG * 0.90, 0.05) };
    }
    yield { d: 0.75, R: onRest(0.04), look: TIP.toArray(), lean: 0.14, nod: 0.14 }; yield { d: 0.32, arc: 0, R: onRest(), end: () => { A.drop('R'); put(); me.noise(S, 'tink', 0.02, 0.7); } }; yield { d: 0.25, arc: 0, R: onRest(0.05) };
    // takes the top paper by its end, and it comes away and hangs
    const E0 = [PILE[0] - 0.004, PILE[1] + 0.006, PILE[2]]; yield { d: 0.55, R: edge([E0[0] + 0.01, E0[1] + 0.05, E0[2]]), look: E0, lean: 0.16, nod: 0.14 }; yield { d: 0.35, arc: 0, R: edge(E0), end: () => { top.set(...E0); turn = lay = glue = 0; loose = held = true; me.noise(S, 'leaf', 0.05, 1.3); } };
    const f0 = front(0), P1 = [-0.34, BENCH.h + LONG + 0.02, 0.33], P2 = [f0[0], f0[1] + 0.02, f0[2] - 0.05];
    yield { d: 0.9, arc: 0, R: edge(P1), look: () => A.world([-0.34, 1.15, 0.36], new V()), lean: 0.05, nod: 0.04, run: (t, dt, u) => { turn = 0.9 * sm(0.45, 1, u); } }; yield { d: 0.7, arc: 0.05, R: edge(P2), ...eye, run: (t, dt, u) => { turn = mix(0.9, 1, u); } };
    yield { d: 0.45, arc: 0, R: edge([f0[0], f0[1] - 0.001, f0[2] - 0.004]), run: (t, dt, u) => { lay = ease(u); }, end: () => { lay = 1; held = false; } };
    // and smooths it on, from the top down, twice
    yield { d: 0.45, R: palm(0.05, 0.035) }; yield { d: 0.2, arc: 0, R: palm(0.05) }; yield { d: 1.5, arc: 0, ramp: 0.04, R: t => palm(mix(0.05, LONG * 0.82, ease(Math.min(1, t / 1.45)))), start: () => me.noise(S, 'slide', 0.035, 1.9), run: (t, dt, u) => { glue = mix(0.10, 1, ease(u)); }, look: front(LONG * 0.6), lean: 0.14, nod: 0.10, end: () => { glue = 1; } };
    yield { d: 0.5, R: palm(0.06, 0.03), ...eye }; yield { d: 0.18, arc: 0, R: palm(0.06) }; yield { d: 1.0, arc: 0, ramp: 0.04, R: t => palm(mix(0.06, LONG * 0.80, ease(Math.min(1, t)))) }; yield { d: 0.3, arc: 0, R: palm(LONG * 0.80, 0.05), end: () => { done++; loose = false; } };
    // the next open place comes round to him
    const s0 = spin; yield { d: 0.95, arc: 0, ramp: 0.02, L: t => rim(WEDGE * ease(Math.min(1, t / 0.9))), run: (t, dt, u) => { spin = s0 + WEDGE * ease(Math.min(1, u * 0.95 / 0.9)); }, start: () => me.noise(S, 'creak', 0.02, 2.2), end: () => { spin = s0 + WEDGE; } }; yield { d: 0.3, arc: 0, L: rim(WEDGE, 0.035) }; yield { d: 0.35, arc: 0, L: rim(0, 0.03) }; yield { d: 0.22, arc: 0, L: rim(0) }; if (r.chance(0.35)) yield* breather(me, S, {});
  }
}

// ---------------------------------------------------------------- peas for the pot
const SIT = { top: TABLE.h, z: SEAT[0] - TABLE.x - TABLE.w / 2 }, HEAP = [-0.285, SIT.top + 0.003, 0.585], BOWL = [0, SIT.top + 0.003, 0.570], HUSK = [0.290, SIT.top + 0.003, 0.590], PL = 0.088;
const wicker = () => { const l = [], R = y => 0.098 + 0.60 * y; l.push(lathe([[0.001, 0.004], [0.098, 0.004]], 30, 0x6a4e30)); for (let k = 0; k < 8; k++) { const y = 0.006 + k * 0.0068, n = 48; l.push(rod(Array.from({ length: n + 1 }, (_, i) => { const t = i / n * 2 * PI, w = (i % 2 ? 1 : -1) * (k % 2 ? 1 : -1); return [Math.cos(t) * (R(y) + w * 0.0022), y, Math.sin(t) * (R(y) + w * 0.0022)]; }), 0.0042, [0xa8804c, 0x6a4826, hash(k) * 0.6], 6, 96)); } for (let i = 0; i < 24; i++) { const t = i / 24 * 2 * PI; l.push(rod([[Math.cos(t) * R(0), 0.003, Math.sin(t) * R(0)], [Math.cos(t) * R(0.058), 0.058, Math.sin(t) * R(0.058)]], 0.0030, 0x8a6638, 5, 3)); } l.push(rod(Array.from({ length: 41 }, (_, i) => { const t = i / 40 * 2 * PI; return [Math.cos(t) * R(0.060), 0.062, Math.sin(t) * R(0.060)]; }), 0.0062, 0x9a7242, 7, 80)); return join(l); };
/** Half a pod, hinged along the seam under it: its length is y, it opens towards +z. */
const half = s => { const out = k => grid(18, 7, (u, v) => { const e = Math.pow(Math.sin(PI * (0.03 + 0.94 * u)), 0.55), t = v * PI, lump = 1 + 0.07 * Math.cos((u - 0.5) * 7 * 2 * PI) * Math.sin(t); return [s * Math.sin(t) * 0.0066 * e * lump * k, (u - 0.5) * PL, (-Math.cos(t) * 0.0088 * e + 0.0088) * 1 + (1 - e) * 0.0]; }, (u, v) => k < 1 ? [0xa8b878, 0x8aa05a, v] : [0x6c8c3a, 0x4c6a28, 0.45 + 0.10 * Math.sin(u * 9 + v * 3)]); return join([out(1), out(0.86)]); };
const podOf = () => { const g = new THREE.Group(), i = new THREE.Group(), L = mesh(once('podL', () => half(1)), 'matte', true), R = mesh(once('podR', () => half(-1)), 'matte', true), stem = mesh(once('stem', () => rod([[0, PL / 2 - 0.003, 0.008], [0.001, PL / 2 + 0.005, 0.009], [0.003, PL / 2 + 0.011, 0.012]], u => 0.0016 + 0.0006 * u, 0x5a7430, 6, 6)), 'matte'); i.add(L, R, stem); g.add(i); g.pea = Array.from({ length: 6 }, (_, k) => { const o = mesh(pea(), 'glaze'); o.position.set(0, (k - 2.5) * 0.0118, 0.0085); i.add(o); return o; }); g.in = i; g.open = k => { L.rotation.y = k * 0.95; R.rotation.y = -k * 0.95; for (const p of g.pea) p.scale.setScalar(k > 0.05 ? 1 : 0.6); }; g.full = () => g.pea.forEach(p => { p.visible = true; }); g.open(0); return g; };
const pea = () => once('pea', () => lathe([[0.0002, -0.0048], [0.0027, -0.0040], [0.0045, -0.0017], [0.0048, 0], [0.0045, 0.0017], [0.0027, 0.0040], [0.0002, 0.0048]], 9, (u, v) => [0x8aa848, 0x5c7c2c, v * 0.6]));
const scatter = (n, R, H, open, seed) => { const l = [], hL = half(1), hR = half(-1); for (let i = 0; i < n; i++) { const t = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = H * (1 - k * k) * (0.35 + 0.65 * hash(i + seed)) + (open ? 0.005 : 0.022), Y = i * 1.9416 + hash(i * 3 + seed) * 0.4, o = open ? 0.55 + 0.5 * hash(i + 9) : 0, m = new THREE.Matrix4().compose(a.set(Math.cos(t) * k * R, y, Math.sin(t) * k * R), q.setFromEuler(new THREE.Euler((open ? -E : E) + (hash(i + 2 + seed) - 0.5) * 0.34, 0, 0, 'YXZ')).premultiply(new Q().setFromAxisAngle(UP, Y)), b.set(1, 1, 1)); l.push(hL.clone().rotateY(o * 0.95).applyMatrix4(m), hR.clone().rotateY(-o * 0.95).applyMatrix4(m)); } return join(l); };
const mound = () => { const l = []; for (let i = 0; i < 150; i++) { const t = i * 2.39996, k = Math.sqrt((i + 0.5) / 150); l.push(pea().clone().rotateX(hash(i) * 3).translate(Math.cos(t) * k * 0.070, 0.016 * (1 - k * k) + 0.003 * hash(i + 4), Math.sin(t) * k * 0.070)); } l.push(lathe([[0.001, 0.008], [0.040, 0.004], [0.072, -0.006]], 20, 0x5c7c2c)); return join(l); };
const dish = () => lathe([[0.001, 0.006], [0.042, 0.006], [0.042, 0], [0.050, 0], [0.054, 0.010], [0.082, 0.036], [0.097, 0.070], [0.0945, 0.0715], [0.079, 0.038], [0.050, 0.014], [0.001, 0.012]], 34, (u, v, i) => [0xa8a498, 0x5a7088, i === 5 || i === 8 ? 0.9 : 0.06]);
export function* shell(me, S) {
  const A = S.A, r = S.r, B1 = me.thing(S, mesh(once('wicker', wicker), 'matte', true)), B2 = me.thing(S, mesh(once('wicker', wicker), 'matte', true)), H = me.thing(S, mesh(once('podheap', () => scatter(44, 0.070, 0.050, false, 0)), 'matte', true)), X = me.thing(S, mesh(once('husks', () => scatter(18, 0.060, 0.024, true, 40)), 'matte', true)), D = me.thing(S, mesh(once('peadish', dish), 'glaze', true)), M = me.thing(S, mesh(once('peas', mound), 'glaze')), pods = Array.from({ length: 9 }, () => { const o = me.thing(S, podOf()); o.gone = true; return o; }), rolling = Array.from({ length: 8 }, () => { const o = me.thing(S, mesh(pea(), 'glaze')); o.gone = true; return { o, v: new V(), t: 0 }; });
  me.lay(S, B1, HEAP); me.lay(S, B2, HUSK); me.lay(S, H, [HEAP[0], HEAP[1] + 0.006, HEAP[2]]); me.lay(S, X, [HUSK[0], HUSK[1] + 0.006, HUSK[2]]); me.lay(S, D, BOWL); let level = 0.35, next = 0, pod = null, open = 0, flip = 1, thumb = 0, fall = null; const im = new THREE.Matrix4(), up = new V();
  const fill = () => { const k = mix(0.86, 1.24, level); M.scale.set(k, 1, k); me.lay(S, M, [BOWL[0], BOWL[1] + mix(0.020, 0.052, level), BOWL[2]]); }; fill();
  /** Whoever holds the pod, its seam is turned up to her. */
  const seam = () => { const o = pod; if (!o) return; c.set(0, 0.9, -0.44).applyQuaternion(A.mq).applyQuaternion(q.copy(o.quaternion).invert()); o.in.rotation.set(0, 0, 0); if (flip < 0) { o.in.rotation.z = PI; c.x = -c.x; } o.in.rotation.y = 0; const t = Math.atan2(c.x, c.z); o.in.quaternion.setFromAxisAngle(UP, Math.atan2(flip < 0 ? -c.x : c.x, c.z)).multiply(q.setFromAxisAngle(a.set(0, 0, 1), flip < 0 ? PI : 0)); };
  A.after = dt => {
    if (pod) { seam(); pod.open(open); } im.copy(A.m).invert();
    for (const e of rolling) { if (e.o.gone) continue; e.v.y -= 9.8 * dt; e.o.position.addScaledVector(e.v, dt); a.copy(e.o.position).applyMatrix4(im); const d = Math.hypot(a.x - BOWL[0], a.z - BOWL[2]), y = BOWL[1] + mix(0.026, 0.066, level) - 0.010 * (d / 0.07) ** 2; if (a.y < y) { if (e.v.y < -0.35 && !e.t) { e.t = 1; e.v.y *= -0.28; e.v.x *= 0.5; e.v.z *= 0.5; if (S.p.d < 9) me.noise(S, 'tick', 0.05, 1.5 + Math.random() * 0.5); } else { e.o.gone = true; } } }
    if (fall) { fall.v.y -= 9.8 * dt; fall.o.position.addScaledVector(fall.v, dt); fall.o.quaternion.slerp(fall.q, 1 - Math.exp(-14 * dt)); a.copy(fall.o.position).applyMatrix4(im); if (a.y < fall.y) { fall.o.position.y += fall.y - a.y; fall.v.set(0, 0, 0); if (fall.o.quaternion.angleTo(fall.q) < 0.02) fall = null; } }
  };
  const nextPod = () => pods[next++ % pods.length], PK = i => [HEAP[0] + 0.05 * Math.cos(i * 2.4), HEAP[1] + 0.066, HEAP[2] - 0.015 + 0.04 * Math.sin(i * 2.4)];
  const take = (p, up = 0) => A.pinch('R', [p[0], p[1] + up, p[2]], [-0.80, 0.45, -0.20], [0.20, -0.50, 0.80], 0, 0.62), C0 = [0.006, SIT.top + 0.165, 0.475], give = A.pinch('R', C0, [-0.97, 0.05, -0.24], [0.15, -0.35, 0.92], 0, 0.62);
  const holdL = (o = 0, up = 0) => A.pinch('L', [C0[0] + 0.030 + o, C0[1] + up, C0[2] + o * 0.25], [0.97, -0.05 + up * 0, 0.24 - o], [-0.15, -0.35, 0.92], 0, 0.62), press = k => A.pinch('R', [C0[0] + mix(-0.040, 0.018, k), C0[1] + 0.017, C0[2] - 0.004], [-0.62, 0.62, -0.48], [0.50, -0.42, 0.66], 0, 0.62), lap = A.pinch('L', [0.10, SIT.top + 0.06, 0.40], [0.9, 0.1, -0.1], [-0.2, -0.35, 0.9], 0, 0.62), drop = A.pinch('L', [HUSK[0] - 0.02, HUSK[1] + 0.13, HUSK[2] - 0.02], [0.80, 0.45, -0.20], [-0.2, -0.5, 0.8], 0, 0.62);
  const see = { look: C0, lean: 0.10, nod: 0.10 }; yield { d: 0.8, R: take(PK(0), 0.08), L: holdL(0.02), ...see };
  for (;;) {
    if (level > 1 && !(S.p.mesh.visible && S.p.d < 24)) { level = 0.3; fill(); for (const o of pods) if (o !== pod) o.gone = true; }
    const o = nextPod(), at = PK(next), roll = hash(next) * 3; yield { d: 0.6, R: take(at, 0.05), L: holdL(0.02), look: HEAP, lean: 0.12, nod: 0.12, start: () => { o.gone = o !== pods[0] && o.gone; } };
    yield { d: 0.28, arc: 0, R: take(at), start: () => { o.gone = true; }, end: () => { o.gone = false; o.visible = true; o.full(); open = 0; flip = 1; pod = o; A.nib('R', o, 0, 0); } }; yield { d: 0.25, arc: 0, R: take(at, 0.07) }; yield { d: 0.6, R: give, L: holdL(0.03), ...see };
    yield { d: 0.3, arc: 0, L: holdL(), R: give, end: () => { A.drop('R'); flip = -1; A.nib('L', o, -0.030, 0); } };
    // a thumb on the seam: it cracks, and she runs along it
    yield { d: 0.35, arc: 0.1, R: press(0), L: holdL() }; yield { d: 0.22, R: press(0.04), run: (t, dt, u) => { open = 0.45 * ease(u); }, start: () => me.noise(S, 'tick', 0.05, 0.8) };
    let out = 0; yield { d: 1.0, arc: 0, ramp: 0.04, R: t => press(mix(0.04, 1, Math.min(1, t / 0.95))), run: (t, dt, u) => { open = mix(0.45, 1, u); while (out < 6 && u > (out + 0.7) / 6.4) { const k = out++, p = o.pea[flip < 0 ? 5 - k : k]; p.visible = false; const e = rolling.find(e => e.o.gone); if (e) { p.getWorldPosition(e.o.position); e.v.set(0.06 * (Math.random() - 0.5), 0.1, 0.34 + 0.06 * Math.random()).applyQuaternion(A.mq); e.t = 0; e.o.gone = false; e.o.visible = true; } } }, end: () => { level = Math.min(1.02, level + 0.02); fill(); } };
    yield { d: 0.3, arc: 0, R: press(1.3), L: holdL(0.02, 0.01) }; yield { d: 0.65, L: drop, R: take(PK(next + 1), 0.09), look: HUSK, end: () => { A.drop('L'); pod = null; fall = { o, v: new V(0, 0, 0), q: new Q().setFromEuler(new THREE.Euler(E, next * 2.1, 0, 'YXZ')), y: HUSK[1] + 0.034 + 0.006 * (next % 3) }; } }; yield { d: 0.2, arc: 0, L: drop }; if (r.chance(0.22)) yield* breather(me, S, {}); if (r.chance(0.12)) { yield { d: 1.1, look: [-0.9, 1.0, 1.5], lean: 0.02, L: lap }; S.p.speak = true; yield { d: 2.2 }; S.p.speak = false; }
  }
}

/** Sets this household going, after everybody else: crowd.add draws from its own dice. */
export function lanternFolk(crowd, rooms) {
  const H = crowd.habits, r = rng(7719), L = k => WICK.homes.find(h => h.key === k), part = k => rooms.find(r => r.tall?.house === 'wick' && r.tall.part === k), put = (as, x, y, z, yaw, room, o) => { const p = crowd.add({ ...randomLook(r, [as]), coat: 0, hat: '', height: 0.97, y, ...o }, WICK.ox + x, WICK.oz + z, yaw); p.fixed = p.solid = true; if (room) p.shop = room; else p.sight = 30; p.d = 99; return p; }, out = {};
  out.gran = put('nadia', SEAT[0], WICK.Y[0], SEAT[1], -E, part('kitchen'), { act: 'sit' }); H.give(out.gran, s => shell(H, s));
  out.maker = put('karl', L('pastry').a + BENCH.stand[0], L('pastry').y, WICK.z + BENCH.stand[1], PI, part('pastry'), { act: 'listen', apron: 0x6a6252 }); H.give(out.maker, s => lantern(H, s));
  out.old = put('otto', ROOF.chair[0], ROOF.y, ROOF.chair[1], ROOF.chair[2], null, { act: 'sit', coat: 0x4a4038, hat: 'cap', hatColor: 0x3a3a36 }); H.give(out.old, s => H.pipe(s)); return out;
}

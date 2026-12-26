// Money: coins out of a pocket, across the counter from hand to hand, and into a tin where they stay.
import * as THREE from '../vendor/three.module.js';
import { hand, ease } from './hands.js';
import { mesh, lathe, join } from './wares.js';
import { Solid } from './body.js';
import { rng } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, UP = new V(0, 1, 0), a = new V(), b = new V(), q = new Q(), made = {}, once = (k, f) => made[k] ??= f(), mix = (x, y, t) => x + (y - x) * t;
const COPPER = [0xa04f2a, 0xb8783a, 0x9c9a94, 0xc08a3a, 0x86452a, 0xaaa69c]; // copper, brass and worn silver
/** What is struck on it, 0 to 1 at a point of the face: a head in profile, a bust under it, and a ring of beads inside the rim. */
const struck = (x, y) => { const l = Math.hypot(x, y), el = (cx, cy, rx, ry) => 1 - Math.hypot((x - cx) / rx, (y - cy) / ry), k = Math.max(el(0.02, 0.16, 0.30, 0.38), el(-0.12, 0.24, 0.30, 0.32), el(0.30, 0.08, 0.13, 0.10), 0.8 * el(0.20, -0.12, 0.17, 0.14), 0.7 * el(-0.04, -0.24, 0.17, 0.32), 0.9 * el(-0.02, -0.52, 0.44, 0.17)), bead = l > 0.72 && l < 0.86 ? 0.55 * Math.max(0, Math.cos(Math.atan2(y, x) * 26)) : 0; return Math.max(Math.min(1, Math.max(0, k * 4)), bead); };
const BIG = [0.001, 0.10, 0.20, 0.28, 0.36, 0.44, 0.52, 0.60, 0.68, 0.74, 0.79, 0.84, 0.885], SMALL = [0.001, 0.45, 0.885];
export const bitGeo = (i, n = 52) => once('bit' + i % 6 + n, () => {
  const R = [0.0125, 0.0115, 0.0105][i % 3], F = n > 20 ? BIG : SMALL, H = 0.0018, D = 0.0004, m = F.length, pr = [...F.map(f => [f, 0, -1]), [0.90, -1, 0], [0.975, -1, 0], [1, -0.6, 0], [1, 0.6, 0], [0.975, 1, 0], [0.90, 1, 0], ...F.slice().reverse().map(f => [f, 0, 1])];
  const mark = (k, v) => { const [f, , s] = pr[k], t = v * PI * 2; return s ? struck(Math.cos(t) * f * s, Math.sin(t) * f) : 1; }, dark = new THREE.Color(COPPER[i % 6]).multiplyScalar(0.46).getHex(), lit = new THREE.Color(COPPER[i % 6]).lerp(new THREE.Color(0xfff0d0), 0.16).getHex();
  const g = lathe(pr.map(([f, e, s]) => [f * R, e ? H / 2 + e * H / 2 : s < 0 ? D : H - D]), n, (u, v, k) => [dark, lit, 0.3 + 0.7 * mark(k, v)]);
  const P = g.attributes.position; for (let k = 0; k < pr.length; k++) for (let c = 0; c <= n; c++) if (pr[k][2]) P.setY(k * (n + 1) + c, P.getY(k * (n + 1) + c) + pr[k][2] * mark(k, c % n / n) * 0.00032); if (n > 20) { g.computeVertexNormals(); } return g;
});
/** One small coin, lying flat, its underside at the origin. */
export const bit = i => mesh(bitGeo(i), 'steel');

const RIM = 0.046, IN = 0.0415, FULL = 84;
const tinGeo = () => once('tin', () => lathe([[0.001, 0.0015], [0.040, 0.0015], [0.0425, 0.004], [0.0435, 0.040], [0.0455, 0.0425], [RIM, 0.0445], [0.0445, 0.0455], [0.0425, 0.0440], [0.0418, 0.040], [0.0408, 0.006], [0.001, 0.004]], 32, (u, v, i) => i > 7 ? 0x4a4338 : i > 3 && i < 7 ? 0x9a8458 : [0x3c4a44, 0x6e5a3c, 0.35 + 0.35 * Math.sin(v * 37) * Math.sin(u * 23 + v * 9)]));
/** An old tobacco tin with the day's takings in it. What is dropped in lies on what was there. */
export class Till {
  constructor(seed) { this.r = rng(seed); this.o = mesh(tinGeo(), 'steel', true); this.heap = mesh(new THREE.BufferGeometry(), 'steel'); this.o.add(this.heap); this.air = []; this.start = this.r.int(16, 30); this.reset(); }
  reset() { this.n = 0; this.parts = []; while (this.n < this.start) this.parts.push(this.laid(this.r.int(0, 6), this.slot())); this.bake(); }
  /** Where the next one comes to rest: about six to a layer, leaning on its neighbours. */
  slot() { const i = this.n++, r = this.r, R = (IN - 0.0135) * Math.sqrt(r.range(0.02, 1)), t = i * 2.399 + r.range(-0.4, 0.4); return { p: new V(Math.cos(t) * R, 0.0048 + i * 0.00042, Math.sin(t) * R), q: new Q().setFromEuler(new THREE.Euler(r.range(-0.17, 0.17), r.range(0, 6), r.range(-0.17, 0.17), 'YXZ')) }; }
  laid(i, s) { return bitGeo(i, 13).clone().applyMatrix4(new THREE.Matrix4().compose(s.p, s.q, a.set(1, 1, 1))); }
  bake() { const g = join(this.parts); this.heap.geometry.dispose(); this.heap.geometry = g; this.parts = [g]; }
  top() { return 0.006 + this.n * 0.00042; }
  /** Coins let go of over it; `then` when each lands. */
  drop(coins, then) { this.o.updateMatrixWorld(true); coins.forEach((c, i) => { this.o.attach(c); const s = this.slot(); this.air.push({ c, s, t: -i * 0.055, p: c.position.clone(), q: c.quaternion.clone(), d: Math.sqrt(Math.max(0.01, 2 * (c.position.y - s.p.y) / 9.8)), then }); }); }
  update(dt, seen = true) {
    if (!seen && !this.air.length && this.n > FULL * 0.6) { this.reset(); return; } let hit = false;
    for (const f of this.air) { f.t += dt; const u = Math.min(1, Math.max(0, f.t / f.d)), w = Math.max(0, f.t) ** 2 * 4.9; f.c.position.set(mix(f.p.x, f.s.p.x, u), Math.max(f.s.p.y, f.p.y - w), mix(f.p.z, f.s.p.z, u)); f.c.quaternion.slerpQuaternions(f.q, f.s.q, u); if (u >= 1) { f.done = hit = true; this.parts.push(this.laid(f.c.kind, f.s)); f.c.removeFromParent(); f.then?.(); } }
    if (hit) { this.air = this.air.filter(f => !f.done); this.bake(); }
  }
}

/** A few coins together, the way they lie in the hollow of a hand: loose (1) or one on another in a shut fist (0). */
export function purse(r, n) {
  const g = new THREE.Group(); g.coins = Array.from({ length: n }, () => { const k = r.int(0, 5), c = bit(k); c.kind = k; g.add(c); return c; }); const L = g.coins.map((c, i) => { const t = i * 2.2 + r.range(-0.3, 0.3), R = n > 1 ? 0.0105 + 0.002 * (i % 2) : 0; return { p: new V(Math.cos(t) * R, i * 0.0011, Math.sin(t) * R), q: new Q().setFromEuler(new THREE.Euler(i ? r.range(-0.13, 0.13) : 0, r.range(0, 6), i ? r.range(-0.13, 0.13) : 0, 'YXZ')) }; });
  g.lie = u => g.coins.forEach((c, i) => { c.position.set(L[i].p.x * mix(0.45, 1, u), mix(i * 0.0019, L[i].p.y, u), L[i].p.z * mix(0.45, 1, u)); c.quaternion.copy(L[i].q); }); g.lie(0); return g;
}
/** Lying on the skin of that palm. */
const inPalm = (k, h, obj) => ({ obj, tight: true, q: new Q().setFromUnitVectors(UP, new V(0, 0, k === 'R' ? -1 : 1)), p: new V(0.012, 0, (k === 'R' ? 1 : -1) * (h.r - 0.0025)) });
export const hold = (A, k, obj) => { A[k].held = inPalm(k, A[k], obj); };
const seat = (h, o, p, r) => { r.copy(h.aq).multiply(o.q); p.copy(o.p).applyQuaternion(h.aq).add(h.at); };

/** Someone's own right-hand pocket: where the cloth stands at the hip, found on the figure they have. `over` it, or `down` in it behind the cloth. */
function hipPocket(p, own) {
  const h = p.h, B = (p.body ||= new Solid(p)).pose(), d = new V(-0.93, 0, 0.37).normalize(), f = new V(0.10, -0.90, 0.38), c = p.W[p.rig.at.Pelvis].p; f.addScaledVector(d, -f.dot(d)).normalize(); const s = new V().crossVectors(d, f), st = v => [-v.x, v.y, -v.z];
  const skin = y => { for (let r = 0.34; r > 0.04; r -= 0.004) if (B.deep(c.x + d.x * r, y, c.z + d.z * r, false) > 0) return r; return 0.17; }, at = (y, r, z = 0) => own((c.x + d.x * r) * h, y * h, (c.z + d.z * r + z) * h), hi = Math.max(skin(0.99), skin(0.94)), F = st(f), T = st(s);
  const above = at(1.03, hi + 0.045, -0.02), mid = at(0.965, hi + 0.006, 0), low = at(0.865, skin(0.865) - 0.022, 0.03);
  return { over: k => hand(above, F, T, k, 0.007), mouth: k => hand(mid, F, T, k, 0.007), down: (k, up = 0) => hand([low[0], low[1] + up, low[2]], F, T, k, 0.007), open: on => { p.pocket = on ? { k: 'R', t: p.t + 3 } : null; } };
}
/** The buyer's part: a hand into the pocket, the coins looked over, and let go of into the open palm across the counter. `own` puts their own left-to-right, up and forward into the stall's frame. */
export function* paying(A, S, me, own) {
  const p = A.p, r = S.T.r, h = p.h, wait = (d, o = {}) => ({ d, ...o }), P = S.payAt, Pk = hipPocket(p, own), show = hand(own(-0.055, 1.16 * h, 0.30), [-0.42, 0.10, -0.90], [0.88, 0.22, -0.40], 0.20, 0.004), other = () => me.other();
  yield { d: 0.35, nod: 0.10, look: other }; yield { d: 0.8, R: Pk.over(0.12), nod: 0.10, look: own(-0.20, 0.95 * h, 0.20), lean: 0 }; Pk.open(true); yield { d: 0.35, R: Pk.mouth(0.12), arc: 0 }; yield { d: 0.35, R: Pk.down(0.15), arc: 0 }; yield { d: 0.3, R: Pk.down(0.9, 0.012), arc: 0 }; yield { d: 0.3, R: Pk.down(0.6, 0.002), arc: 0 }; yield { d: 0.3, R: Pk.down(1, 0.008), arc: 0 };
  const G = S.add(purse(r, r.int(2, 4))); G.visible = true; hold(A, 'R', G); // shut in the fist until it opens
  const at = () => { G.getWorldPosition(b); return S.at(b); }; yield { d: 0.4, R: Pk.mouth(1), arc: 0 }; yield { d: 0.3, R: Pk.over(1), arc: 0 }; Pk.open(false); yield { d: 0.7, R: { ...show, curl: 1 }, look: at, nod: 0.08 }; yield { d: 0.4, R: show, run: (t, dt, u) => G.lie(ease(u)) }; S.T.heard?.('coins', 0.10, p.pos.x, p.pos.z); yield { d: r.range(0.7, 1.3), nod: 0.12, look: at };
  yield { d: 0.35, R: { ...show, curl: 0.95 }, nod: 0.03, run: (t, dt, u) => G.lie(1 - ease(u)) }; S.coming = true;
  const over = k => hand([P[0], P[1] + 0.080, P[2] + 0.022], [-0.06, -0.30, -0.95], [-0.97, 0.10, 0.05], k, 0.007); yield { d: 0.95, R: { ...over(0.95), at: [P[0] + 0.02, P[1] + 0.12, P[2] + 0.12] }, look: P, lean: 0.12, nod: 0 }; let t = 0; while (!S.palm && t < 9) { yield wait(0.1); t += 0.1; }
  if (!S.palm) { yield { d: 0.9, R: Pk.over(1), look: null, lean: 0 }; Pk.open(true); yield { d: 0.6, R: Pk.down(1), arc: 0 }; A.drop('R'); G.removeFromParent(); yield { d: 0.5, R: Pk.over(0.3), arc: 0 }; Pk.open(false); yield { d: 0.6, R: null }; S.coming = false; return; }
  yield { d: 0.35, R: over(0.95), arc: 0 }; A.drop('R'); const from = G.position.clone(), fq = G.quaternion.clone(), K = S.payHand || 'L', H = S.act[K], to = inPalm(K, H, G), tp = new V(), tr = new Q(); /* turned over, the fingers open, and they lie in the other's hand */
  yield { d: 0.24, ramp: 0.22, R: over(0.12), run: (t, dt, u) => { seat(H, to, tp, tr); const k = Math.min(1, u * 1.25); G.position.lerpVectors(from, tp, k * k); G.quaternion.slerpQuaternions(fq, tr, k); G.lie(k); } }; S.paid = G; hold(S.act, K, G); S.sound('coins', 0.22, 1.1);
  yield { d: 0.6, R: { ...over(0.2), at: [P[0] + 0.03, P[1] + 0.11, P[2] + 0.16] }, look: other, arc: 0 }; yield { d: 0.6, R: null, lean: 0.03, nod: 0 };
}
/** The seller's part: the price said, the palm put out, the coins looked at and dropped in the tin. `x` goes with every step, for a right hand that has work to do meanwhile. */
export function* taking(A, S, C, x = {}) {
  const P = S.payAt, T = S.tinAt, p = S.seller, K = S.payHand || 'L', m = K === 'L' ? 1 : -1, on = () => S.cust === C, palm = (k, up = 0) => hand([P[0], P[1] + up, P[2]], [0.10 * m, 0.02, 1], [0.98 * m, 0.06, -0.10], k, 0.004), step = (d, o) => ({ d, ...x, ...o }); S.palm = S.coming = false; S.paid = null; S.due = true;
  p.speak = true; yield step(0.9, { look: () => C.eyes(), lean: 0.06, twist: 0 }); p.speak = false; let t = 0; while (!S.coming && on() && t < 14) { yield step(0.2, { look: () => C.eyes() }); t += 0.2; } if (!S.coming || !on()) { S.due = false; return; }
  yield step(0.75, { [K]: palm(0.22), look: P, lean: 0.12 }); S.palm = true; t = 0; while (!S.paid && S.coming && on() && t < 12) { yield step(0.1, { look: P }); t += 0.1; } S.palm = false; const G = S.paid; if (!G) { yield step(0.6, { [K]: null, lean: 0.05 }); return; }
  const near = [mix(P[0], T[0], 0.5) - (m < 0 ? 0.09 : 0), P[1] + 0.02, mix(P[2], T[2], 0.42)]; yield step(0.25, { [K]: palm(0.34, -0.008), arc: 0 }); yield step(0.7, { [K]: hand(near, [-0.25 * m, 0.06, 0.95], [0.93 * m, 0.25, 0.22], 0.36, 0.004), look: () => S.at(G), nod: 0.08, lean: 0.06 }); yield step(0.5, { nod: 0.08 }); yield step(0.3, { [K]: hand(near, [-0.25 * m, 0.06, 0.95], [0.93 * m, 0.25, 0.22], 0.95, 0.007), nod: 0, look: () => C.eyes(), run: (t, dt, u) => G.lie(1 - ease(u)) }); yield step(0.35, { nod: 0.12 });
  const over = k => hand([T[0] + 0.005 * m, T[1] + 0.112, T[2] + 0.004], [-0.22 * m, -0.62, 0.72], [-0.94 * m, 0.05, -0.28], k, 0.007); yield step(0.7, { [K]: over(0.95), look: T, nod: 0.05, lean: 0.10 }); A.drop(K); S.till.drop(G.coins.slice(), () => S.sound('coin', 0.16, 1.25)); G.removeFromParent(); S.takings = (S.takings || 0) + G.coins.length;
  yield step(0.22, { ramp: 0.2, [K]: over(0.15) }); yield step(0.35, { look: T }); yield step(0.55, { [K]: null, nod: 0, lean: 0.05 }); S.paid = null; S.coming = false;
}

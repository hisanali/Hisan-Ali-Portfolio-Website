// Something bought goes from one hand to the other: the seller brings it up from behind the counter and holds it out on an open palm, the player reaches over and takes it.
import * as THREE from 'three';
import { qmul, qrot, qconj, qaxis, qto, qnlerp, clamp, smooth } from './math.js';
import { basis, arm, armOf, ease as soon } from './joints.js';
import { HELD, inHand, upright } from './fingers.js';

const X = [1, 0, 0], Y = [0, 1, 0], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), len = a => Math.hypot(...a), lerp = (a, b, t) => a + (b - a) * t;
const qnorm = q => { const l = Math.hypot(...q); return q.map(v => v / l); };
const CHAIN = [0, 1, 2, 3, 4, 5, 10, 11, 12, 13], PALM = [.088, .026, 0], CL = 10, SH = 11, EL = 12, HA = 13;
/** bends somebody in the crowd at the waist and straightens the right arm towards p.reach {x, y, z, w, lean}, palm up. L: their local turns, changed in place; h: hip */
export function reach(p, L, h, par, K) {
  const { pos, rest } = K;
  const R = p.reach, w = clamp(R.w, 0, 1), S = p.scale, s = Math.sin(p.yaw), c = Math.cos(p.yaw), dx = (R.x - p.x) / S, dy = (R.y - p.y) / S, dz = (R.z - p.z) / S, T0 = [dx * c - dz * s, dy, dx * s + dz * c], W = [], P = [], at = i => pos[i];
  for (const i of CHAIN) { const l = [L[i * 4], L[i * 4 + 1], L[i * 4 + 2], L[i * 4 + 3]]; W[i] = par[i] < 0 ? l : qmul(W[par[i]], l); } const loc = {}; for (const i of [4, 5, 10, 11, 12, 13]) loc[i] = qmul(qconj(W[par[i]]), W[i]);
  const g = R.lean * w, e = qmul(qaxis(Y, g * .55), qaxis(X, g * .5)); W[2] = qmul(e, W[2]); W[3] = qmul(qmul(e, e), W[3]); for (const i of [4, 5, 10, 11, 12, 13]) W[i] = qmul(W[par[i]], loc[i]);
  for (const i of CHAIN) P[i] = par[i] < 0 ? [...h] : add(P[par[i]], qrot(W[par[i]], at(i)));
  const f0 = sub(T0, P[SH]), f = [f0[0] * .6, .10, Math.max(.2, f0[2])], q = basis(f, [0, 1, 0]), was = add(P[HA], qrot(W[HA], PALM)); // palm under the thing
  const ids = [CL, SH, EL, HA], turn = i => qnorm(rest[i].slice(0, 4)), o = [0, 0, 0, 1]; qnlerp(o, 0, W[HA], 0, q, 0, smooth(w)); const A = arm(K.arm ||= armOf(-1, at(SH), at(EL), at(HA), qmul(qconj(turn(EL)), turn(HA))), { qC: W[CL], pC: P[CL], chest: qmul(W[3], qconj(turn(3))), qH: o, grab: was.map((v, i) => lerp(v, T0[i], w)), off: PALM, pole: [-.6, -1, -.25] }), to = [A.qC, A.qU, A.qF, A.qH], k = soon(w); R.miss = Math.max(0, A.miss) * S;
  const own = ids.map(i => qmul(qconj(W[par[i]]), W[i])); ids.forEach((i, n) => { const v = [0, 0, 0, 1]; qnlerp(v, 0, own[n], 0, qmul(qconj(n ? to[n - 1] : W[par[CL]]), to[n]), 0, k); own[n] = v; }); ids.forEach((i, n) => { W[i] = qmul(W[par[i]], own[n]); }); const lk = [0, 0, 0, 1]; qnlerp(lk, 0, W[5], 0, qnorm(rest[5].slice(0, 4)), 0, .85 * w * (R.up || 0)); W[5] = lk; // eyes up from the counter to the customer
  W[6] = qmul(W[par[6]], [L[24], L[25], L[26], L[27]]); W[7] = qmul(W[6], [L[28], L[29], L[30], L[31]]); W[8] = qmul(W[7], [L[32], L[33], L[34], L[35]]); for (const [i, n, to] of [[7, 8, [.20, -1, -.30]], [8, 9, [.02, -1, .22]]]) { const o = [0, 0, 0, 1], l = len(to); qnlerp(o, 0, [0, 0, 0, 1], 0, qto(qrot(W[i], at(n)), to.map(v => v / l)), 0, w); W[i] = qmul(o, W[i]); } // the other arm hangs clear of the counter
  for (const i of [2, 3, 5, 7, 8, CL, SH, EL, HA]) { const v = qmul(qconj(W[par[i]]), W[i]); for (let j = 0; j < 4; j++) L[i * 4 + j] = v[j]; }
}
/** how each kind of thing rests on a palm: from its middle down to its foot, or lying down */
const FOOT = { cup: .046, juice: .048, bottle: .086, box: .010, fruit: .014, piece: .01, bag: .044 }, FLAT = { skewer: [.016, .05], corn: [.02, .05], slice: [.014, .05], wrap: [.026, 0], cone: [.030, .03] }; // height of the middle, and how far along it is held
export const TAKE = 1.42, SWAP = .24, END = 2.45;
export class Handover {
  /** use: the player's hands; a: who serves; crowd: draws them; high: top of a tall counter */
  constructor({ use, a, crowd, scene, kind, id, high = 0, done, given }) {
    Object.assign(this, { use, a, crowd, scene, kind, done, given, high, t: 0 }); const F = use.f, p = a.p, dx = p.x - F.x, dz = p.z - F.z, d = this.d = Math.hypot(dx, dz), ux = this.ux = dx / d, uz = this.uz = dz / d; this.side = [uz, -ux];
    const k = clamp(d - .99, .46, .60), y = Math.max(F.y + 1.28 + (p.y - F.y) * .5, high ? F.y + high + .09 : 0); this.M = [F.x + ux * k, y, F.z + uz * k];
    const c = Math.cos(p.yaw), s = Math.sin(p.yaw), rel = (f, r, h) => [p.x + s * f - c * r, p.y + h, p.z + c * f + s * r]; this.C = rel(.30, .20, .74); this.V = rel(.26, .16, y - p.y + .10);
    p.reach = { x: this.C[0], y: this.C[1], z: this.C[2], w: 0, lean: 0 }; use.hold(kind, id); this.m = use.props[kind]; this.m.visible = false; scene.add(this.m); use.give = this; this.k = 0; this.back = 0; this.adj = [0, 0, 0]; this.held = false; this.q0 = new THREE.Quaternion(); this.v0 = new THREE.Vector3(); this.place();
  }
  /** the thing's own height above the palm, and where the player's hand closes on it */
  get grab() { const F = FOOT[this.kind], f = FLAT[this.kind], j = this.adj; return [this.M[0] + j[0], this.M[1] + (f ? f[0] : F ?? .04) + j[1], this.M[2] + j[2]]; }
  place() {
    const m = this.m, w = this.crowd.world[this.a.p.row], k = HA * 7, q = [w[k], w[k + 1], w[k + 2], w[k + 3]], S = this.a.p.scale, palm = add([w[k + 4], w[k + 5], w[k + 6]], add(qrot(q, [.088 * S, 0, 0]), qrot(q, [0, .026 * S, 0]))), f = FLAT[this.kind], yaw = Math.atan2(this.ux, this.uz); // seen from the player's side
    if (f) { m.quaternion.setFromAxisAngle(UP, yaw + .35).multiply(LIE); this.v0.set(palm[0], palm[1] + f[0], palm[2]); this.v0.addScaledVector(AX.set(0, 1, 0).applyQuaternion(m.quaternion), -f[1]); } else { m.quaternion.setFromAxisAngle(UP, yaw + .3); this.v0.set(palm[0], palm[1] + (FOOT[this.kind] ?? .04), palm[2]); } m.position.copy(this.v0);
  }
  attach() { const m = this.m; this.use.p.hero.bones[this.use.p.hero.at.RHand].add(m); inHand(m, this.kind); m.rotation.set(upright(this.kind), 0, 0); m.visible = true; this.held = true; }
  /** after everybody has been posed for this frame */
  update(dt) {
    const t = this.t += dt, R = this.a.p.reach, ease = (a, b) => smooth(clamp((t - a) / (b - a), 0, 1)), u = ease(.50, 1.20), M = this.M; if (!R) { this.stop(); this.done?.(); return; }
    for (const [i, n] of [[0, 'x'], [1, 'y'], [2, 'z']]) R[n] = (1 - u) * (1 - u) * this.C[i] + 2 * u * (1 - u) * this.V[i] + u * u * M[i]; const off = ease(TAKE + SWAP + .05, TAKE + SWAP + .70); R.w = ease(0, .42) * (1 - off); this.more = clamp((this.more || 0) + (u > .3 && t < TAKE ? (R.miss || 0) * 9 * dt : 0), 0, .45); R.lean = .05 + u * (clamp((this.d - .95) * .4, .10, .24) + this.more); R.up = u;
    this.k = ease(.72, TAKE - .04); this.back = ease(TAKE + SWAP * .6, END - .12); if (!this.held) { this.place(); this.m.visible = t > .40; if (this.k > .5) this.aim(dt); if (t > TAKE) { if (!this.said) { this.said = 1; this.given?.(); } const g = smooth(clamp((t - TAKE) / SWAP, 0, 1)), b = this.use.p.hero.bones[this.use.p.hero.at.RHand]; this.inHand(b); this.m.position.lerp(V1, g); this.m.quaternion.slerp(Q1, g); if (g >= 1) this.attach(); } }
    if (t >= END) { this.stop(); this.use.arm = 1; this.done?.(); }
  }
  inHand(b = this.use.p.hero.bones[this.use.p.hero.at.RHand]) { b.updateWorldMatrix(true, false); const h = HELD[this.kind] || HELD.cup; H4.compose(OFF.set(h.x, h.y, .008), TURN.setFromAxisAngle(AX.set(1, 0, 0), upright(this.kind)), ONE).premultiply(b.matrixWorld).decompose(V1, Q1, V2); }
  /** the player watches the thing, so the hand goes to where it really is */
  aim(dt) { this.inHand(); const j = this.adj, m = this.v0, q = Math.min(1, 11 * dt) * this.k; j[0] += (m.x - V1.x) * q; j[1] += (m.y - V1.y) * q; j[2] += (m.z - V1.z) * q; const l = len(j), h = Math.min(1, .20 / (l || 1)); for (let i = 0; i < 3; i++) j[i] *= h; this.off = V1.distanceTo(m); }
  /** over, or cut short: the thing is in the player's hand either way */
  stop() { if (!this.held) this.attach(); delete this.a.p.reach; if (this.use.give === this) this.use.give = null; }
}
const UP = new THREE.Vector3(0, 1, 0), LIE = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -Math.PI / 2)), AX = new THREE.Vector3(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), Q1 = new THREE.Quaternion(), H4 = new THREE.Matrix4(), OFF = new THREE.Vector3(), TURN = new THREE.Quaternion(), ONE = new THREE.Vector3(1, 1, 1);

// The layer on top of captured clips: feet that stay where they were put, legs that reach the real ground, breath that
// follows effort, weight that wanders from hip to hip, eyes that move before the head and a head that moves before the shoulders.
import * as THREE from '../vendor/three.module.js';
import { floorAt } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, { damp, clamp } = THREE.MathUtils, UP = new V(0, 1, 0), PI2 = Math.PI * 2, R = Math.random;
const q1 = new Q(), q2 = new Q(), q3 = new Q(), H = new V(), K = new V(), A = new V(), B = new V(), T = new V(), a = new V(), b = new V(), c = new V(), eu = new THREE.Euler();
const near = x => x - Math.round(x / PI2) * PI2;

export class Idle {
  constructor() { this.t = R() * 60; this.breath = R() * PI2; this.effort = 0; this.side = R() < 0.5 ? 1 : -1; this.hip = 0; this.hipT = 2 + R() * 5; this.gaze = 0; this.dip = 0; this.hold = 1 + R() * 6; this.eye = 0; this.eyeY = 0; this.head = 0; this.headY = 0; this.body = 0; this.blink = R() * 4; this.twice = false; this.late = 0; this.push = this.pull = 0; this.was = 0; this.jit = 0; this.jitT = 0; this.e = {}; for (const n of CHAIN) this.e[n] = [0, 0, 0]; }
  /** Chooses where to look, how hard to breathe and which leg to stand on. `want`: yaw of whatever draws attention, or 0. */
  think(p, dt, wl) {
    this.t += dt; const run = p.run || 0, still = 1 - wl, goal = run > 0.3 ? 1 : wl * 0.22; this.effort += clamp(goal - this.effort, -0.075 * dt, 0.2 * dt); this.breath += dt * (1.45 + this.effort * 3.1);
    const acc = (p.speed - this.was) / Math.max(dt, 1e-3); this.was = p.speed; this.pull = damp(this.pull, clamp(acc * 0.021, -0.13, 0.12), 14, dt); this.push = damp(this.push, this.pull, 14, dt);
    if ((this.hipT -= dt) < 0) { this.side = R() < 0.14 ? 0 : -Math.sign(this.side || R() - 0.5) * (0.55 + R() * 0.45); this.hipT = 3.5 + R() * 8; } this.hip = damp(this.hip, this.side * still, 1.9, dt);
    if ((this.hold -= dt) < 0) { // a glance, then back
      if (this.gaze || this.dip) { this.gaze = this.dip = 0; this.hold = (p.act === 'work' ? 3 : 2) + R() * 7; } else { const s = R() < 0.5 ? -1 : 1; this.gaze = s * (0.28 + R() * 0.75) * (p.act === 'work' ? 0.7 : 1) * (wl > 0.5 ? 0.75 : 1); this.dip = (R() - 0.55) * 0.22; this.hold = 0.7 + R() * R() * 3.4; } if (R() < 0.45) this.blink = Math.min(this.blink, 0.1); this.late = 0.09 + R() * 0.12; }
    if ((this.jitT -= dt) < 0) { this.jit = (R() - 0.5) * 0.09; this.jitT = 0.25 + R() * 1.3; }
    const look = clamp(p.look, -1.15, 1.15), k = Math.min(1, Math.abs(look) / 0.35), yaw = look + this.gaze * (1 - k * 0.8); this.late -= dt; if (this.late < 0) { this.head = damp(this.head, yaw, 6.5, dt); this.headY = damp(this.headY, this.dip * 0.8, 5, dt); this.body = damp(this.body, yaw * (0.10 + 0.24 * still), 2.6, dt); }
    this.eye = damp(this.eye, clamp((yaw - this.head * 0.92 - this.body) * 1.1 + this.jit, -0.5, 0.5), 38, dt); this.eyeY = damp(this.eyeY, clamp(this.dip - this.headY + this.jit * 0.3, -0.25, 0.25), 38, dt);
    // lids: mostly singles at uneven gaps, now and then a pair, more often when out of breath
    if ((this.blink -= dt) < -0.17) { const twice = !this.twice && R() < 0.18; this.blink = twice ? 0.09 : 1.1 - Math.log(1 - R() * 0.96) * 2.3 * (1 - this.effort * 0.35); this.twice = twice; }
  }
  /** 0 open, 1 shut: quick down, slower up. */
  get lid() { const t = -this.blink; return t < 0 || t > 0.17 ? 0 : t < 0.06 ? t / 0.06 : 1 - (t - 0.06) / 0.11; }
  /** Small rotations (pitch, yaw, roll) in the wearer's own axes for each joint up the back. */
  bend(p, wl, close) {
    const E = this.e, br = Math.sin(this.breath) + 0.22 * Math.sin(this.breath * 2 + 0.6), am = 0.011 + this.effort * 0.024, h = close ? this.hip : 0, sit = p.act === 'sit', s = sit ? 0 : h, sw = (Math.sin(this.t * 0.61) + Math.sin(this.t * 0.37 + 2)) * 0.006 * (1 - wl), ln = p.lean + this.push, tr = clamp(-p.turn * 0.030 * wl, -0.14, 0.14), hunch = this.effort * (1 - wl) * 0.07;
    set(E.Pelvis, ln * 0.55 + sw, -s * 0.05, tr + s * 0.040); set(E.Spine, ln * 0.45 + hunch, this.body * 0.35 + s * 0.02, -s * 0.050); set(E.Spine1, -br * am * 0.7 + hunch * 0.5, this.body * 0.35 + s * 0.02, -s * 0.022 - tr * 0.3); set(E.Spine2, -br * am, this.body * 0.3, s * 0.012 - tr * 0.2);
    set(E.Neck, br * am * 0.6 - ln * 0.3, this.head * 0.36, -tr * 0.2); set(E.Head, br * am * 0.8 - ln * 0.4 - hunch - this.headY, this.head * 0.56, -tr * 0.3 + this.head * 0.05 * Math.sin(this.t * 0.23)); this.lift = br * (0.012 + this.effort * 0.034); return E;
  }
}
export const CHAIN = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head'];
function set(e, x, y, z) { e[0] = x; e[1] = y; e[2] = z; }
// how far each joint may face away from the hips (radians): glances add to clips that already turn, and necks have limits
const REACH = { Spine2: 0.55, Neck: 0.85, Head: 1.2 }, q4 = new Q();
function hold(q, rig, i, lim) {
  const r = (rig.unrest ||= [])[i] ||= new Q().setFromRotationMatrix(rig.restW[i]).invert(); T.set(0, 0, 1).applyQuaternion(q4.multiplyQuaternions(q, r));
  const y = Math.atan2(T.x, T.z), m = Math.abs(y), k = lim * 0.6; if (m > k) q.premultiply(q4.setFromAxisAngle(UP, Math.sign(y) * (k + (lim - k) * (1 - Math.exp((k - m) / (lim - k)))) - y));
}
/** Apply the bends up the back, keeping each one in the wearer's axes; then shoulders and eyes. */
export function flex(p, I, E, close) {
  const at = p.rig.at, bn = p.bones; q1.identity();
  for (const n of CHAIN) { const o = bn[at[n]].quaternion, e = E[n]; q2.multiplyQuaternions(q1, o).premultiply(q3.setFromEuler(eu.set(e[0], e[1], e[2], 'YXZ'))); if (REACH[n]) hold(q2, p.rig, at[n], REACH[n]); o.copy(q1.invert()).multiply(q2); q1.copy(q2); if (n === 'Spine2' && close) for (const [k, s] of [['LClavicle', 1], ['RClavicle', -1]]) { const c = bn[at[k]].quaternion; q2.multiplyQuaternions(q1, c).premultiply(q3.setFromAxisAngle(c0, s * I.lift)); c.copy(q3.copy(q1).invert()).multiply(q2); } }
  if (close && !p.isFar) for (const k of ['LEye', 'REye']) { const i = at[k]; if (i === undefined) continue; const o = bn[i].quaternion; q2.multiplyQuaternions(q1, o).premultiply(q3.setFromEuler(eu.set(-I.eyeY, I.eye, 0, 'YXZ'))); o.copy(q3.copy(q1).invert()).multiply(q2); }
}
const c0 = new V(0, 0, 1);

export class Feet {
  constructor() { this.f = [0, 1].map(() => ({ on: false, x: 0, z: 0, yaw: 0, ox: 0, oz: 0, oy: 0, step: 0, sx: 0, sz: 0, sy: 0, gy: 0, up: 0 })); this.drop = 0; this.px = this.pz = 1e9; this.slip = 0; }
  reset() { this.px = 1e9; }
  /** Carried by something under way: feet stay where they are on its boards. From (ax, az) to (bx, bz), turning by d. */
  ride(ax, az, bx, bz, d) { const c = Math.cos(d), s = Math.sin(d), turn = (o, x, z) => { const u = o[x] - ax, v = o[z] - az; o[x] = bx + u * c + v * s; o[z] = bz - u * s + v * c; }; for (const f of this.f) { turn(f, 'x', 'z'); f.yaw += d; } if (this.px < 1e8) turn(this, 'px', 'pz'); }
  /** Works on joint positions already solved in `p.W` (wearer's space) and writes the leg joints back. */
  solve(p, dt, wl) {
    const g = p.mesh, W = p.W, at = p.rig.at, bn = p.bones, yaw = g.rotation.y, cy = Math.cos(yaw), sy = Math.sin(yaw), sx = g.scale.x, sc = g.scale.y, gx = g.position.x, gz = g.position.z, gy = g.position.y, stand = wl < 0.45, run = p.run || 0, hop = Math.hypot(gx - this.px, gz - this.pz) > 1; this.px = gx; this.pz = gz; let drop = 0;
    for (let s = 0; s < 2; s++) {
      const f = this.f[s], n = LEG[s], ball = W[at[n[3]]].p, wx = gx + (ball.x * cy + ball.z * sy) * sx, wz = gz + (-ball.x * sy + ball.z * cy) * sx, ph = (p.phase + (s ? 0.5 : 0)) % 1, o = this.f[1 - s];
      if (hop) { f.on = false; f.ox = f.oz = f.oy = f.step = 0; f.gy = (this.floor ?? floorAt)(wx, wz, gy); }
      const plant = stand ? f.step <= 0 : ph > 0.03 && ph < 0.58 - run * 0.24; if (!stand) f.step = 0;
      if (plant && !f.on) { f.on = true; f.x = wx + f.ox; f.z = wz + f.oz; f.yaw = yaw + f.oy; } else if (!plant && !stand) f.on = false;
      f.up = 0; if (f.on) { f.ox = f.x - wx; f.oz = f.z - wz; f.oy = near(f.yaw - yaw); const d = Math.hypot(f.ox, f.oz), far = stand ? d > 0.13 || Math.abs(f.oy) > 0.42 : d > 0.30; if (far && (!stand || o.step <= 0 || d > 0.4 || Math.abs(f.oy) > 1)) { f.on = false; if (stand) { f.step = 1; f.sx = f.ox; f.sz = f.oz; f.sy = f.oy; } } }
      if (!f.on) { if (f.step > 0) { f.step = Math.max(0, f.step - dt / 0.30); const e = f.step * f.step * (3 - 2 * f.step); f.ox = f.sx * e; f.oz = f.sz * e; f.oy = f.sy * e; f.up = Math.sin(f.step * Math.PI) * 0.05; } else { const e = Math.exp(-11 * dt); f.ox *= e; f.oz *= e; f.oy *= e; } }
      const fl = (this.floor ?? floorAt)(wx + f.ox, wz + f.oz, gy); f.gy = f.on ? damp(f.gy, fl, 40, dt) : damp(f.gy, fl, 16, dt); f.h = (f.gy - gy) / sc + f.up; const low = p.rig.sole[s] - ball.y; f.h += stand && f.on ? clamp(low, -0.05, 0.05) : Math.max(0, low); if (f.on || stand) drop = Math.min(drop, f.h);
    }
    { const to = damp(this.drop, clamp(drop, -0.22, 0), 14, dt), m = 0.75 * dt; this.drop += clamp(to - this.drop, -m, m); } /* a step down, not a trapdoor */ if (Math.abs(this.drop) > 1e-4) { bn[0].position.y += this.drop; for (const w of W) w.p.y += this.drop; }
    // bending the knees: the feet stay as they are, everything above them goes down, back and over
    const Z = p.squat, low = Z && Z.y > 1e-3; if (low) { for (let s = 0; s < 2; s++) { const k = KEEP[s], n = LEG[s]; k.a.copy(W[at[n[2]]].p); k.b.copy(W[at[n[3]]].p); k.q.copy(W[at[n[2]]].q); } bn[0].position.y -= Z.y; bn[0].position.z -= Z.z; bn[0].quaternion.premultiply(q1.setFromAxisAngle(ACROSS, Z.tip)); p.fk(); }
    for (let s = 0; s < 2; s++) {
      const f = this.f[s], n = LEG[s], i0 = at[n[0]], i1 = at[n[1]], i2 = at[n[2]], i3 = at[n[3]], w0 = W[i0], w1 = W[i1], w2 = W[i2], w3 = W[i3]; H.copy(w0.p); K.copy(w1.p); A.copy(w2.p); B.copy(w3.p);
      const ox = (f.ox * cy - f.oz * sy) / sx, oz = (f.ox * sy + f.oz * cy) / sx, turn = q3.setFromAxisAngle(UP, f.oy), k = KEEP[s]; if (!low) { k.a.copy(A); k.b.copy(B); k.q.copy(w2.q); } T.subVectors(k.a, k.b).applyQuaternion(turn).add(k.b); T.x += ox; T.z += oz; T.y += f.h - this.drop; q2.multiplyQuaternions(turn, k.q); // foot keeps its own roll
      const l1 = H.distanceTo(K), l2 = K.distanceTo(A); a.subVectors(T, H); let d = a.length(); const mx = (l1 + l2) * 0.9985; if (d > mx) { a.multiplyScalar(mx / d); T.addVectors(H, a); d = mx; }
      b.subVectors(K, H); c.subVectors(A, K); const ax = SIDE.crossVectors(b, c); ax.x += 0.02 * l1 * l2; ax.normalize(); // knees always fold the way knees do
      const now = Math.PI - Math.acos(clamp(b.dot(c) / (l1 * l2) * -1, -1, 1)), want = Math.PI - Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
      q1.setFromAxisAngle(ax, want - now); c.applyQuaternion(q1); w1.q.premultiply(q1); b.add(c); q1.setFromUnitVectors(b.normalize(), a.divideScalar(d)); w0.q.premultiply(q1); w1.q.premultiply(q1);
      w2.q.copy(q2); const pq = W[p.rig.par[i0]].q; bn[i0].quaternion.copy(q1.copy(pq).invert()).multiply(w0.q); bn[i1].quaternion.copy(q1.copy(w0.q).invert()).multiply(w1.q); bn[i2].quaternion.copy(q1.copy(w1.q).invert()).multiply(w2.q);
      w1.p.copy(bn[i1].position).applyQuaternion(w0.q).add(H); w2.p.copy(bn[i2].position).applyQuaternion(w1.q).add(w1.p); w3.q.multiplyQuaternions(w2.q, bn[i3].quaternion); w3.p.copy(bn[i3].position).applyQuaternion(w2.q).add(w2.p);
    }
  }
}
const ACROSS = new V(1, 0, 0), KEEP = [0, 1].map(() => ({ a: new V(), b: new V(), q: new Q() })), SIDE = new V(), LEG = [['LThigh', 'LCalf', 'LFoot', 'LToe0'], ['RThigh', 'RCalf', 'RFoot', 'RToe0']];

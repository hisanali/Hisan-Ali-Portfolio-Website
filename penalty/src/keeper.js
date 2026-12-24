// The goalkeeper: a set stance on the line, a loaded push from the near foot, true ballistic flight, hands that track the ball, and a landing on the side.
import { Footballer } from '../../football/match/footballer.js';
import { Vector3 as V3, Quaternion as Q4 } from 'three';
import { foresee, R } from './physics.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, D = Math.PI / 180, G = 9.81;
const Y = new V3(0, 1, 0), a1 = new V3(), a2 = new V3(), a3 = new V3(), a4 = new V3(), a5 = new V3(), q1 = new Q4(), q2 = new Q4();
export const STAND = 10.72, REACH = 3.35; // where he stands (heels on the line) and how far his hands can get from there
const ARM = 1.1; // pelvis to hands at full stretch
// Written for a dive to his own left; the other side is the mirror image. Directions: x left, y up, z forward.
const LEFT = {
  wait: { spine: [26, 0, 0], head: [-20, 0, 0], armL: [[0.72, -0.62, 0.2], [0.35, -0.3, 0.9]], armR: [[-0.72, -0.62, 0.2], [-0.35, -0.3, 0.9]], legL: [[0.3, -0.8, 0.52], [0.06, -0.92, -0.4]], legR: [[-0.3, -0.8, 0.52], [-0.06, -0.92, -0.4]] },
  load: { spine: [30, 8, 10], head: [-20, 0, 0], armL: [[0.7, -0.68, 0.1], [0.45, -0.35, 0.8]], armR: [[-0.6, -0.75, 0.05], [-0.1, -0.5, 0.85]], legL: [[0.42, -0.66, 0.62], [-0.05, -0.88, -0.48]], legR: [[-0.45, -0.72, 0.5], [-0.3, -0.9, -0.3]] },
  push: { spine: [8, 6, -4], head: [-8, 0, 0], armL: [[0.45, 0.45, 0.75], [0.15, 0.8, 0.55]], armR: [[-0.2, 0.15, 0.95], [0.1, 0.7, 0.7]], legL: [[0.05, -0.98, 0.12], [0, -0.98, -0.18]], legR: [[0.05, -0.45, 0.88], [0.05, -0.88, -0.45]] },
  fly: { spine: [-9, 0, -7], head: [-6, 0, 0], armL: [[0.14, 1, 0.16], [0.04, 1, 0.2]], armR: [[-0.1, 1, 0.2], [0.02, 1, 0.24]], legL: [[0.05, -1, -0.12], [0, -0.92, -0.42]], legR: [[-0.1, -0.8, 0.55], [-0.02, -0.82, -0.56]] },
  land: { spine: [6, 0, -4], head: [-4, 0, 8], armL: [[0.12, 0.98, 0.3], [0, 0.95, 0.35]], armR: [[-0.1, 0.9, 0.5], [0.05, 0.85, 0.5]], legL: [[0.05, -0.92, 0.35], [0, -0.75, -0.66]], legR: [[-0.12, -0.62, 0.78], [-0.05, -0.9, -0.38]] },
  curl: { spine: [30, 0, 0], head: [10, 0, 0], armL: [[0.3, -0.35, 0.85], [-0.5, 0.25, 0.8]], armR: [[-0.3, -0.35, 0.85], [0.5, 0.25, 0.8]], legL: [[0.12, -0.5, 0.85], [0.02, -0.7, -0.7]], legR: [[-0.12, -0.35, 0.93], [-0.02, -0.75, -0.65]] },
  prop: { spine: [22, 14, 6], head: [-10, 0, 0], armL: [[0.55, -0.8, 0.2], [0.3, -0.9, 0.3]], armR: [[-0.35, -0.6, 0.6], [0.1, -0.5, 0.85]], legL: [[0.1, -0.55, 0.82], [-0.05, -0.3, -0.95]], legR: [[-0.2, -0.3, 0.92], [-0.05, -1, -0.08]] },
  kneel: { spine: [16, 0, 0], head: [-10, 0, 0], armL: [[0.4, -0.88, 0.25], [0.2, -0.7, 0.65]], armR: [[-0.4, -0.88, 0.25], [-0.2, -0.7, 0.65]], legL: [[0.12, -0.92, 0.3], [0.05, -0.35, -0.95]], legR: [[-0.12, -0.35, 0.93], [-0.02, -1, -0.12]] },
  block: { spine: [12, 0, 0], head: [-6, 0, 0], armL: [[0.5, -0.5, 0.65], [0.0, 0.2, 0.98]], armR: [[-0.5, -0.5, 0.65], [0.0, 0.2, 0.98]], legL: [[0.26, -0.85, 0.42], [0.06, -0.93, -0.34]], legR: [[-0.26, -0.85, 0.42], [-0.06, -0.93, -0.34]] },
  leap: { spine: [-8, 0, 0], head: [-14, 0, 0], armL: [[0.15, 1, 0.2], [-0.04, 1, 0.22]], armR: [[-0.15, 1, 0.2], [0.04, 1, 0.22]], legL: [[0.12, -1, 0.05], [0.03, -0.9, -0.42]], legR: [[-0.1, -0.82, 0.55], [-0.02, -0.85, -0.5]] },
  stoop: { spine: [56, 0, 0], head: [-34, 0, 0], armL: [[0.2, -0.85, 0.5], [0, -0.85, 0.5]], armR: [[-0.2, -0.85, 0.5], [0, -0.85, 0.5]], legL: [[0.22, -0.55, 0.8], [0.06, -0.9, -0.42]], legR: [[-0.18, -0.9, 0.4], [-0.1, -0.45, -0.88]] },
};
const flip = v => [-v[0], v[1], v[2]], turn = v => [v[0], -v[1], -v[2]], mirror = p => ({ spine: turn(p.spine), head: turn(p.head), armL: p.armR.map(flip), armR: p.armL.map(flip), legL: p.legR.map(flip), legR: p.legL.map(flip) });
export const diveTime = L => 0.33 + 0.145 * Math.abs(L); // seconds from decision to full stretch
export class Keeper extends Footballer {
  constructor(motion, ball) {
    super(motion, ball, {}); this.box = { x: 6, back: 4, front: 11.6 }; for (const [k, p] of Object.entries(LEFT)) { this.lib['+' + k] = this.build(p); this.lib['-' + k] = this.build(mirror(p)); }
    const B = this.B; this.solid = [['hand_l', 'hand_l', 0.09, 1], ['hand_r', 'hand_r', 0.09, 1], ['lowerarm_l', 'hand_l', 0.05, 2], ['lowerarm_r', 'hand_r', 0.05, 2], ['upperarm_l', 'lowerarm_l', 0.06, 0], ['upperarm_r', 'lowerarm_r', 0.06, 0], ['pelvis', 'spine_03', 0.155, 0], ['spine_03', 'neck_01', 0.15, 0], ['head', 'head', 0.125, 0], ['thigh_l', 'calf_l', 0.085, 0], ['thigh_r', 'calf_r', 0.085, 0], ['calf_l', 'foot_l', 0.06, 0], ['calf_r', 'foot_r', 0.06, 0], ['foot_l', 'ball_l', 0.055, 0], ['foot_r', 'ball_r', 0.055, 0]].map(([a, b, r, k]) => ({ a: B[a] ?? 0, b: B[b] ?? 0, r, k }));
    this.was = this.names.map(() => new V3()); this.hit = 0; this.hope = new V3(); this.seen = new V3(); this.pin = { l: new V3(), r: new V3() }; this.ankle = {}; for (const s of 'lr') this.ankle[s] = this.m.ball - this.off[B['ball_' + s]].y; this.legU = this.off[B.calf_l].length(); this.legL = this.off[B.foot_l].length();
  }
  stage(x = 0) { this.reset(x, STAND, Math.PI); this.update(1 / 120, { x: 0, z: 0 }); this.grab = null; this.start('wait'); this.act.seed = this.t % 7; for (const s of 'lr') this.pin[s].set(x + (s === 'l' ? -0.27 : 0.27), this.ankle[s], STAND + 0.03); for (let i = 0; i < 40; i++) this.update(1 / 120, {}); this.stash(); this.assist = 0.42; }
  stash() { for (let i = 0; i < this.gp.length; i++) this.was[i].copy(this.gp[i]); }
  // aim: world (x, y) his hands go for. One decision per kick.
  dive(x, y) {
    if (this.act?.type !== 'wait') return false; const dx = clamp(x - this.p.x, -REACH, REACH); y = clamp(y, 0.12, 2.42); const far = Math.abs(dx) > 0.72; this.hope.set(this.p.x + dx, y, STAND - 0.3); this.start(far ? 'fly' : 'block', {}); const A = this.act; A.dx = dx; A.y = y; A.s = -Math.sign(dx) || 1; A.T = far ? diveTime(dx) : 0.3 + Math.max(0, y - 1.7) * 0.12; A.k = A.s > 0 ? '+' : '-'; A.foot = { l: this.pin.l.clone(), r: this.pin.r.clone() }; this.aimed = null; this.events.push({ type: 'dive', x: this.p.x + dx, y }); return true;
  }
  limb(u, l, e, T, pole, ru, rl, A, B) { // two bones to a point, in world space
    const S = this.gp[u]; a2.copy(T).sub(S); const len = clamp(a2.length(), 0.2, (A + B) * 0.996); a2.normalize(); const c = clamp((A * A + len * len - B * B) / (2 * A * len), -1, 1); a3.copy(pole).addScaledVector(a2, -pole.dot(a2)).normalize(); a4.copy(a2).multiplyScalar(c * A).addScaledVector(a3, Math.sqrt(1 - c * c) * A);
    const P = this.gq[this.parent[u]]; q1.setFromUnitVectors(a5.copy(ru).applyQuaternion(P), a3.copy(a4).normalize()); this.gq[u].copy(q1).multiply(P); this.gp[l].copy(S).add(a4); a2.multiplyScalar(len).sub(a4).normalize(); q1.setFromUnitVectors(a5.copy(rl).applyQuaternion(this.gq[u]), a2); this.gq[l].copy(q1).multiply(this.gq[u]); this.gp[e].copy(this.gp[l]).addScaledVector(a2, B);
    this.pose.q[u].copy(q2.copy(P).invert()).multiply(this.gq[u]); this.pose.q[l].copy(q2.copy(this.gq[u]).invert()).multiply(this.gq[l]);
  }
  // Keep a boot where it stands; w eases it off as it leaves the grass, heel first.
  plant(s, at, w, toe = 0) {
    if (w <= 0) return; const B = this.B, f = B['foot_' + s], b = B['ball_' + s], sg = s === 'l' ? 1 : -1; a1.copy(at); a1.y += Math.sin(toe) * 0.13; a1.lerp(this.gp[f], 1 - w); const pole = new V3(sg * 0.32, 0.1, 1).applyAxisAngle(Y, this.h); this.limb(B['thigh_' + s], B['calf_' + s], f, a1, pole, this.rest[s].thigh, this.rest[s].calf, this.legU, this.legL);
    q1.setFromAxisAngle(Y, this.h + sg * 0.3).multiply(q2.setFromAxisAngle(a5.set(1, 0, 0), toe)); this.gq[f].copy(q1.clone().slerp(this.gq[f].copy(this.gq[B['calf_' + s]]), 1 - w)); this.pose.q[f].copy(q2.copy(this.gq[B['calf_' + s]]).invert()).multiply(this.gq[f]); this.gp[b].copy(this.off[b]).applyQuaternion(this.gq[f]).add(this.gp[f]); this.gq[b].copy(this.gq[f]); this.pose.q[b].identity();
  }
  runAct(dt) {
    const A = this.act; if (!['wait', 'fly', 'block'].includes(A.type)) return super.runAct(dt); A.t += dt; const t = A.t, ox = this.p.x, oz = this.p.z, pose = this.pose; let end = 1e9, toe = { l: 0, r: 0 }, hold = { l: 1, r: 1 }, F = this.pin, y = null;
    if (A.type === 'wait') { // light on his feet, weight rocking side to side
      const w = t * 5.2 + A.seed, set = smooth(0, 0.4, this.set || 0); this.key([[0.3, '+wait', 0.8, [8, 0, 0]]], t); pose.r.y = lerp(0.815, 0.77, set) + Math.sin(w * 2) * 0.011; this.p.x = A.x + Math.sin(w) * 0.05 * (1 - set * 0.6); toe.l = Math.max(0, Math.sin(w)) * 0.22; toe.r = Math.max(0, -Math.sin(w)) * 0.22;
    } else if (A.type === 'fly') {
      const { s, T, k } = A, L = Math.abs(A.dx), t0 = T * 0.44, tf = T - t0, ph = lerp(87, 33, clamp((A.y - 0.15) / 2.1, 0, 1)) * smooth(0.3, 1.5, L + 0.25), cy = clamp(A.y - ARM * Math.cos(ph * D), 0.24, 1.42), tx = Math.max(0.12, L - Math.sin(ph * D) * ARM), y0 = 0.74, vy = clamp((cy - y0 + 0.5 * G * tf * tf) / tf, -1.6, 4.4), vx = tx / (tf + t0 / 2.6);
      const drop = (vy + Math.sqrt(vy * vy + 2 * G * (y0 - 0.19))) / G, dn = t0 + drop, slide = u => vx * 0.8 * (1 - Math.exp(-6.5 * u)) / 6.5; A.dn = dn; end = dn + (this.ball.held ? 2.4 : 1.75);
      const tr = t < t0 ? vx * t0 / 2.6 * Math.pow(t / t0, 2.6) : t < dn ? vx * (t0 / 2.6 + t - t0) : vx * (t0 / 2.6 + drop) + slide(t - dn); this.p.x = A.x - s * tr; this.p.z = A.z - 0.3 * smooth(0, T, t) - 0.12 * smooth(T, dn + 0.3, t);
      const u = t - t0; y = t < t0 ? null : t < dn ? y0 + vy * u - 0.5 * G * u * u : null; const roll = ph + (89 - ph) * 0.0; this.key([[t0 * 0.55, k + 'load', 0.68, [10, 0, -9 * s]], [t0, k + 'push', y0, [6, 0, -lerp(24, 42, clamp(1 - A.y / 2.2, 0, 1)) * s * Math.min(1, L / 1.4)]], [Math.max(t0 + 0.06, T - 0.05), k + 'fly', cy, [0, 6 * s, -roll * s]], [Math.max(T, dn - 0.02), k + 'fly', 0.2, [0, 4 * s, -86 * s]], [Math.max(T, dn) + 0.16, k + 'land', 0.17, [4, 0, -89 * s]], [dn + 0.55, k + (this.ball.held ? 'curl' : 'land'), 0.18, [6, 0, -84 * s]], ...(this.ball.held ? [[dn + 1.2, k + 'curl', 0.18, [8, 0, -82 * s]]] : []), [end - 0.75, k + 'prop', 0.36, [16, 0, -40 * s]], [end - 0.35, k + 'kneel', 0.52, [6, 0, -4 * s]], [end, '+wait', 0.8, [8, 0, 0]]], t); if (y !== null) pose.r.y = Math.max(0.17, y);
      const near = s > 0 ? 'l' : 'r', far = s > 0 ? 'r' : 'l', st = clamp(t / (t0 * 0.6), 0, 1), F0 = A.foot[near]; F[near].copy(F0); F[near].x -= s * 0.2 * smooth(0, 1, st) * Math.min(1, L / 1.6); F[near].z -= 0.12 * smooth(0, 1, st); F[near].y += Math.sin(Math.PI * st) * 0.06; toe[near] = smooth(t0 * 0.75, t0 + 0.05, t) * 0.95; toe[far] = smooth(0, t0 * 0.5, t) * 0.8; hold[near] = 1 - smooth(t0, t0 + 0.12, t); hold[far] = 1 - smooth(t0 * 0.45, t0 * 0.9, t);
      if (t > dn && !A.down) { A.down = true; this.events.push({ type: 'land', v: vx }); }
    } else { // a step across, or up, or down behind it
      const { s, T, k } = A, high = A.y > 2.02, low = A.y < 0.62, up = high ? clamp(A.y - 1.98, 0.06, 0.4) : 0, vy = Math.sqrt(2 * G * up), t0 = Math.max(0.12, T - vy / G); end = T + 1.25; this.p.x = A.x + A.dx * (low ? 0.8 : 0.75) * smooth(0, T, t); this.p.z = A.z - 0.16 * smooth(0, T, t);
      const n = high ? 'leap' : low ? 'stoop' : 'block', py = high ? 0.93 : low ? lerp(0.44, 0.62, A.y / 0.62) : lerp(0.72, 0.9, clamp((A.y - 0.6) / 1.2, 0, 1)); this.key([[Math.min(t0, T * 0.45), k + 'load', 0.7, [8, 0, 0]], [T, k + n, py, [low ? 14 : 4, 0, 0]], [T + 0.45, k + (high ? 'block' : n), py, [low ? 14 : 4, 0, 0]], [end, '+wait', 0.8, [8, 0, 0]]], t);
      if (high && t > t0) { const u = t - t0; if (u < 2 * vy / G) { pose.r.y = 0.93 + vy * u - 0.5 * G * u * u; hold.l = hold.r = 0; } else hold.l = hold.r = smooth(0, 0.1, u - 2 * vy / G); }
      for (const f of 'lr') { F[f].copy(A.foot[f]); const lead = (f === 'l') === (s > 0), q = lead ? smooth(0, T * 0.6, t) : smooth(T * 0.35, T, t), m = high ? 0.75 : 0.8; F[f].x += A.dx * m * q; F[f].z -= 0.14 * q; F[f].y += Math.sin(Math.PI * q) * 0.05 * Math.min(1, Math.abs(A.dx) * 4); if (low && f === (s > 0 ? 'r' : 'l')) { toe[f] = smooth(T * 0.4, T, t) * (1 - smooth(end - 0.4, end, t)) * 0.9; } }
    }
    this.p.z = Math.min(this.p.z, 11.2); this.v.set((this.p.x - ox) / dt, 0, (this.p.z - oz) / dt); this.fk(pose, this.p, this.h); this.track(dt); if (this.grab) this.hands(dt); else if (this.grabW > 0) this.hands(dt);
    for (const s of 'lr') this.plant(s, F[s], hold[s], toe[s]);
    let low = 0; const B = this.B; for (const s of 'lr') for (const n of ['foot_', 'ball_', 'calf_', 'hand_', 'lowerarm_', 'upperarm_', 'thigh_']) low = Math.min(low, this.gp[B[n + s]].y - (n === 'ball_' ? this.m.ball - 0.004 : n === 'foot_' ? 0.055 : n === 'upperarm_' ? 0.09 : n === 'thigh_' ? 0.1 : 0.05)); low = Math.min(low, this.gp[0].y - 0.14, this.gp[B.head].y - 0.09); if (low < -0.001 && A.type !== 'wait') for (const g of this.gp) g.y -= low;
    this.feet(dt); if (t >= end) { if (this.ball.held) A.t = end; else { this.grab = null; this.rise(); } }
  }
  // Where the hands go: first where he guessed, then, once the ball is on its way, towards it by as much as he can adjust.
  track(dt) {
    const A = this.act, b = this.ball; if (A.type === 'wait') { this.grab = null; return; } const g = this.aimed ||= this.hope.clone(), t = A.t;
    if (b.held) { a1.set(0, 0.06, 0.34).applyQuaternion(this.gq[this.B.spine_03]).add(this.gp[this.B.spine_03]); a2.copy(this.hope); const late = smooth(A.type === 'fly' ? A.dn : A.T, (A.type === 'fly' ? A.dn : A.T) + 0.4, t); this.grab = g.lerp(a1, late > 0 ? 1 - Math.exp(-14 * late * dt * 2) : 0); if (late === 0 && A.type === 'fly') g.x += this.v.x * dt * 0.6; return; }
    const live = b.v.z > 1 && b.p.z < 10.9; if (live) { const q = this.seen, tm = foresee(b, STAND - (A.type === 'fly' ? 0.34 : 0.42), q); if (tm !== null) { const r = this.assist * (A.type === 'fly' ? 1 : 1.25); a1.copy(q).sub(this.hope); a1.z = 0; const l = a1.length(); a1.multiplyScalar(l > r ? r / l : 1).add(this.hope); a1.z = q.z + 0.1; g.lerp(a1, 1 - Math.exp(-13 * dt)); } }
    const T = A.T, on = A.type === 'fly' ? t > T * 0.5 && t < T + 0.1 && !(b.v.z < 0 && t > T - 0.1) : t > 0.06 && t < T + 0.35 && !(this.hit && b.v.z < 0);
    if (A.type === 'fly' && t > T) { g.x += this.v.x * dt; g.y -= 2 * dt; } this.grab = on ? g : null;
  }
  // Solid body against the ball, at a fraction of the way through this step.
  touch(b, f, dt) {
    if (b.held) return; if (Math.abs(b.p.x - this.p.x) > 2.6 || Math.abs(b.p.z - this.p.z) > 2.4) return; const L = this.palms(a5), near = L.distanceTo(b.p);
    for (const s of this.solid) {
      const P = this.gp[s.a], Q = this.gp[s.b], p0 = this.was[s.a], q0 = this.was[s.b]; a3.copy(p0).lerp(P, f); a4.copy(q0).lerp(Q, f); const sv = a2.copy(P).sub(p0).add(Q).sub(q0).multiplyScalar(0.5 / dt).clampLength(0, 9);
      if (s.k === 1) { a1.copy(Q).sub(this.gp[s.b === this.B.hand_l ? this.B.lowerarm_l : this.B.lowerarm_r]).setLength(0.13); a4.add(a1); a3.addScaledVector(a1, 0.35); }
      const spd = b.v.length(), e = b.capsule(a3.x, a3.y, a3.z, a4.x, a4.y, a4.z, s.r, s.k ? 0.3 : 0.42, 0.45, sv); if (e <= 0) continue;
      if (s.k && this.act) { const both = Math.max(this.gp[this.B.hand_l].distanceTo(b.p), this.gp[this.B.hand_r].distanceTo(b.p)) < 0.36, st = this.act.type === 'fly' ? clamp(Math.abs(this.act.dx) / REACH, 0.3, 1) : 0.05; if (both && spd < 21.5 - 9.5 * st) { b.held = true; b.v.set(0, 0, 0); b.w.set(0, 0, 0); this.events.push({ type: 'catch', e: spd }); this.keep = b.p.clone().sub(this.palms(new V3())); return; } }
      if (this.t - this.hit > 0.09 && e > 0.8) { this.hit = this.t; this.events.push({ type: 'save', part: s.k ? 'glove' : 'body', e, near }); }
    }
    if (this.act && this.act.A !== 0 && near < 0.3 && b.v.length() < 4 && this.act.t > (this.act.T || 9)) { b.held = true; this.events.push({ type: 'catch', e: 1 }); this.keep = b.p.clone().sub(this.palms(new V3())); }
  }
  carry(b, dt) { if (!b.held) return; const z = a1.set(0, 0, 1).applyQuaternion(this.gq[this.B.spine_03]); a2.copy(z).multiplyScalar(0.1); this.keep.lerp(a2, 1 - Math.exp(-12 * dt)); this.palms(a3).add(this.keep); a3.y = Math.max(R, a3.y); if (dt > 0) b.v.copy(a3).sub(b.p).multiplyScalar(1 / dt); b.p.copy(a3); b.v.set(0, 0, 0); b.w.set(0, 0, 0); }
  tick(dt) { this.stash(); this.update(dt, { x: 0, z: 0, face: Math.PI }); if (!this.act && this.mood && !this.ball.held) this.hold(this.mood, null, 0, 0.5); }
}

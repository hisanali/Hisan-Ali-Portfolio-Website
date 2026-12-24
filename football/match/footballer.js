// A match footballer: the approved training player, plus strafing, controlling, heading, tackling, falling, throwing and goalkeeping.
import { Vector3 as V3, Quaternion as Q4 } from '../../evermile/vendor/three.module.js';
import { Player } from '../training/player.js';
import { R as BR } from '../training/ball.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), damp = (r, dt) => 1 - Math.exp(-r * dt);
const Y = new V3(0, 1, 0), a1 = new V3(), a2 = new V3(), a3 = new V3(), a4 = new V3(), a5 = new V3(), r1 = new Q4(), r2 = new Q4(), r3 = new Q4(), D = Math.PI / 180;
// Poses are written as limb directions in the body's own frame (x left, y up, z forward), so they read like a description.
const POSES = {
  dive: { spine: [-8, 0, 6], head: [-6, 0, 0], armL: [[0.12, 1, 0.12], [0.05, 1, 0.18]], armR: [[-0.12, 1, 0.12], [-0.05, 1, 0.18]], legL: [[0.16, -0.75, 0.62], [0.1, -0.8, -0.5]], legR: [[-0.12, -1, -0.1], [-0.05, -0.95, -0.3]] },
  tuck: { spine: [14, 0, 0], head: [8, 0, 0], armL: [[0.3, -0.35, 0.85], [-0.5, 0.25, 0.8]], armR: [[-0.3, -0.35, 0.85], [0.5, 0.25, 0.8]], legL: [[0.14, -0.55, 0.8], [0.05, -0.75, -0.65]], legR: [[-0.14, -0.7, 0.65], [-0.05, -0.7, -0.7]] },
  kneel: { spine: [16, 0, 0], head: [-14, 0, 0], armL: [[0.35, -0.9, 0.3], [0.2, -0.85, 0.5]], armR: [[-0.35, -0.9, 0.3], [-0.2, -0.85, 0.5]], legL: [[0.12, -0.35, 0.93], [0.02, -1, -0.12]], legR: [[-0.12, -0.92, 0.3], [-0.05, -0.35, -0.95]] },
  scoop: { spine: [52, 0, 0], head: [-26, 0, 0], armL: [[0.2, -0.85, 0.5], [0.0, -0.8, 0.6]], armR: [[-0.2, -0.85, 0.5], [0.0, -0.8, 0.6]], legL: [[0.2, -0.45, 0.88], [0.06, -0.9, -0.42]], legR: [[-0.18, -0.85, 0.5], [-0.05, -0.55, -0.82]] },
  slide: { spine: [24, 0, 0], head: [22, 0, 0], armL: [[0.8, -0.55, -0.35], [0.45, -0.85, -0.3]], armR: [[-0.85, -0.2, 0.3], [-0.6, 0.35, 0.6]], legL: [[0.45, -0.6, 0.72], [-0.55, -0.72, -0.35]], legR: [[-0.06, -0.72, 0.7], [-0.02, -0.85, 0.5]] },
  fall: { spine: [6, 0, 0], head: [-24, 0, 0], armL: [[0.55, 0.35, 0.8], [0.2, 0.75, 0.65]], armR: [[-0.55, 0.35, 0.8], [-0.2, 0.75, 0.65]], legL: [[0.12, -1, -0.02], [0.04, -0.85, -0.45]], legR: [[-0.14, -0.96, 0.25], [-0.04, -0.75, -0.65]] },
  jump: { spine: [-13, 0, 0], head: [-16, 0, 0], armL: [[0.75, 0.1, 0.55], [0.35, 0.65, 0.6]], armR: [[-0.75, 0.1, 0.55], [-0.35, 0.65, 0.6]], legL: [[0.1, -1, 0.02], [0.02, -0.7, -0.7]], legR: [[-0.1, -0.95, 0.3], [-0.02, -0.72, -0.68]] },
  nod: { spine: [24, 0, 0], head: [26, 0, 0], armL: [[0.65, -0.35, -0.3], [0.5, -0.1, 0.6]], armR: [[-0.65, -0.35, -0.3], [-0.5, -0.1, 0.6]], legL: [[0.1, -0.95, 0.3], [0.02, -0.9, -0.3]], legR: [[-0.1, -0.92, 0.35], [-0.02, -0.9, -0.35]] },
  crouch: { spine: [20, 0, 0], head: [-12, 0, 0], armL: [[0.45, -0.85, -0.25], [0.3, -0.6, 0.7]], armR: [[-0.45, -0.85, -0.25], [-0.3, -0.6, 0.7]], legL: [[0.2, -0.75, 0.62], [0.06, -0.88, -0.45]], legR: [[-0.2, -0.75, 0.62], [-0.06, -0.88, -0.45]] },
};
const ARMS = { // upper-body overlays while the legs keep walking
  ready: { spine: [15, 0, 0], armL: [[0.6, -0.75, 0.3], [0.1, -0.25, 0.95]], armR: [[-0.6, -0.75, 0.3], [-0.1, -0.25, 0.95]] },
  over: { spine: [-15, 0, 0], armL: [[0.32, 0.9, 0.05], [-0.28, 0.55, -0.75]], armR: [[-0.32, 0.9, 0.05], [0.28, 0.55, -0.75]] },
  release: { spine: [16, 0, 0], armL: [[0.25, 0.55, 0.8], [-0.08, 0.35, 0.95]], armR: [[-0.25, 0.55, 0.8], [0.08, 0.35, 0.95]] },
  joy: { spine: [-8, 0, 0], armL: [[0.8, 0.62, 0.1], [0.45, 0.92, 0.1]], armR: [[-0.8, 0.62, 0.1], [-0.45, 0.92, 0.1]] },
  wings: { spine: [6, 0, 0], armL: [[1, 0.12, -0.05], [1, 0.08, -0.1]], armR: [[-1, 0.12, -0.05], [-1, 0.08, -0.1]] },
  gutted: { spine: [14, 0, 0], armL: [[0.7, 0.5, 0.45], [-0.65, 0.7, -0.05]], armR: [[-0.7, 0.5, 0.45], [0.65, 0.7, -0.05]] },
  hug: { spine: [8, 0, 0], armL: [[0.3, -0.85, 0.35], [-0.35, 0.1, 0.9]], armR: [[-0.3, -0.85, 0.35], [0.35, 0.1, 0.9]] },
  sling: { spine: [-6, -24, 0], armL: [[0.5, 0.1, 0.85], [0.2, 0.2, 0.95]], armR: [[-0.75, 0.35, -0.55], [-0.35, 0.85, -0.35]] },
  slung: { spine: [16, 22, 0], armL: [[0.6, -0.7, -0.2], [0.4, -0.75, 0.4]], armR: [[-0.2, 0.45, 0.85], [0.05, 0.1, 1]] },
};
export class Footballer extends Player {
  constructor(motion, ball, info) {
    super(motion, ball); Object.assign(this, info); const B = this.B; this.rest = {};
    for (const s of 'lr') this.rest[s] = { up: this.off[B['lowerarm_' + s]].clone().normalize(), fore: this.off[B['hand_' + s]].clone().normalize(), thigh: this.off[B['calf_' + s]].clone().normalize(), calf: this.off[B['foot_' + s]].clone().normalize() };
    this.A1 = this.off[B.lowerarm_l].length(); this.A2 = this.off[B.hand_l].length(); this.lib = {}; for (const [k, p] of Object.entries(POSES)) this.lib[k] = this.build(p); for (const [k, p] of Object.entries(ARMS)) this.lib[k] = this.build(p);
    this.armNames = ['spine_01', 'spine_02', 'spine_03', 'upperarm_l', 'lowerarm_l', 'upperarm_r', 'lowerarm_r'].map(n => B[n]); this.over = null; this.overW = 0;
  }
  reset(x, z, h) { this.act = null; this.over = null; this.overW = 0; this.grab = null; this.grabW = 0; this.face = null; this.strafe = false; super.reset(x, z, h); this.trapF = null; this.joy = null; }
  build(p) {
    const q = this.names.map(() => new Q4()), B = this.B, e = a => { const o = new Q4().setFromAxisAngle(Y, a[1] * D); return o.multiply(new Q4().setFromAxisAngle(new V3(1, 0, 0), a[0] * D)).multiply(new Q4().setFromAxisAngle(new V3(0, 0, 1), a[2] * D)); };
    const sp = p.spine || [0, 0, 0]; for (const n of ['spine_01', 'spine_02', 'spine_03']) q[B[n]].copy(e(sp.map(v => v / 3))); if (p.head) for (const n of ['neck_01', 'head']) q[B[n]].copy(e(p.head.map(v => v / 2)));
    const limb = (s, dirs, up, lo, u, l) => { if (!dirs) return; const a = new Q4().setFromUnitVectors(u, new V3(...dirs[0]).normalize()), b = new Q4().setFromUnitVectors(l, new V3(...dirs[1]).normalize()); q[B[up + s]].copy(a); q[B[lo + s]].copy(a.clone().invert().multiply(b)); };
    limb('_l', p.armL, 'upperarm', 'lowerarm', this.rest.l.up, this.rest.l.fore); limb('_r', p.armR, 'upperarm', 'lowerarm', this.rest.r.up, this.rest.r.fore); limb('_l', p.legL, 'thigh', 'calf', this.rest.l.thigh, this.rest.l.calf); limb('_r', p.legR, 'thigh', 'calf', this.rest.r.thigh, this.rest.r.calf); return q;
  }
  get busy() { return !!this.act; }
  get down() { return !!this.act && this.act.type !== 'jump'; }
  update(dt, input) {
    if (this.act) { this.t += dt; this.events.length = 0; this.own = false; this.pend = null; this.want = 0; this.runAct(dt); return; }
    this.face = input.face ?? null; this.strafe = this.face !== null && !this.own && !this.kick; super.update(dt, input);
  }
  // Sideways and backwards steps, keeping the eyes on play.
  locomote(dt, want) {
    if (!this.strafe) return super.locomote(dt, want);
    this.plan = null; this.stopping = want === 0; const rel = Math.cos(Math.atan2(this.dir.x, this.dir.z) - this.h), top = lerp(2.9, 3.7, (rel + 1) / 2) * this.pace, w = Math.min(want, top); this.turn(this.face, dt, 6.5);
    a1.set((this.dir.x * w - this.v.x) * 8, 0, (this.dir.z * w - this.v.z) * 8); if (a1.length() > 8) a1.setLength(8); this.move(a1, dt);
  }
  // ---- overlays on the walking body
  arms(kf) {
    super.arms(this.over ? kf * 0.2 : kf); const o = this.over; this.overW = clamp(this.overW + (o ? 1 : -1) * 0.075 * (o?.rate || 1), 0, 1); if (o) this.lastOver = o; const L = this.lastOver; if (!L || this.overW <= 0) return;
    const w = smooth(0, 1, this.overW), A = this.lib[L.a], C = L.b ? this.lib[L.b] : null, m = L.mix || 0; for (const i of this.armNames) { r1.copy(A[i]); if (C && m) r1.slerp(C[i], m); this.pose.q[i].slerp(r1, w); }
  }
  hold(a, b = null, mix = 0, rate = 1) { this.over = a ? { a, b, mix, rate } : null; }
  solve(dt) { super.solve(dt); this.hands(dt); }
  // Both hands to a point (goalkeeper's catch, holding the ball).
  hands(dt) {
    const g = this.grab; this.grabW = clamp(this.grabW + (g ? 9 : -7) * dt, 0, 1); if (g) this.grabP = (this.grabP || new V3()).copy(g); if (this.grabW <= 0 || !this.grabP) return; const w = smooth(0, 1, this.grabW), B = this.B;
    for (const [s, sg] of [['l', 1], ['r', -1]]) {
      if (this.oneHand && s === 'l') continue; const u = B['upperarm_' + s], f = B['lowerarm_' + s], h = B['hand_' + s], S = this.gp[u], T = a1.set(sg * 0.10, 0, 0).applyQuaternion(this.gq[B.spine_03]).add(this.grabP), H = this.gp[h]; a2.copy(H).lerp(T, w); const d = a2.sub(S), l = clamp(d.length(), 0.18, (this.A1 + this.A2) * 0.995); d.normalize();
      const ca = clamp((this.A1 ** 2 + l * l - this.A2 ** 2) / (2 * this.A1 * l), -1, 1), pole = a3.set(sg * 0.7, -0.75, -0.25).applyQuaternion(this.gq[B.spine_03]); pole.addScaledVector(d, -pole.dot(d)).normalize(); const el = a4.copy(d).multiplyScalar(ca * this.A1).addScaledVector(pole, Math.sqrt(1 - ca * ca) * this.A1), P = this.gq[this.parent[u]];
      r1.setFromUnitVectors(a5.copy(this.rest[s].up).applyQuaternion(P), pole.copy(el).normalize()); this.gq[u].copy(r1).multiply(P); this.gp[f].copy(S).add(el); const fd = d.multiplyScalar(l).sub(el).normalize(); r1.setFromUnitVectors(a5.copy(this.rest[s].fore).applyQuaternion(this.gq[u]), fd); this.gq[f].copy(r1).multiply(this.gq[u]); this.gp[h].copy(this.gp[f]).addScaledVector(fd, this.A2); this.gq[h].copy(this.gq[f]);
      this.pose.q[u].copy(r2.copy(P).invert()).multiply(this.gq[u]); this.pose.q[f].copy(r2.copy(this.gq[u]).invert()).multiply(this.gq[f]); this.pose.q[h].identity();
    }
  }
  palms(o) { return o.copy(this.gp[this.B.hand_l]).add(this.gp[this.B.hand_r]).multiplyScalar(0.5); }
  // ---- whole-body actions with their own path: dive, slide, fall, jump
  start(type, o = {}) {
    this.kick = null; this.plan = null; this.pend = null; this.over = null; this.overW = 0; if (type !== 'dive' && type !== 'scoop') this.grab = null; const from = { q: this.pose.q.map(q => q.clone()), r: this.pose.r.clone() }; from.r.y = this.gp[0].y; from.q[0].copy(r1.setFromAxisAngle(Y, -this.h)).multiply(this.gq[0]);
    from.r.x = from.r.z = 0; this.p.x = this.gp[0].x; this.p.z = this.gp[0].z; this.act = { type, t: 0, from, x: this.p.x, z: this.p.z, vx: this.v.x, vz: this.v.z, h: this.h, hit: false, ...o }; this.mode = 'act'; this.events.push({ type: 'act', act: type });
  }
  key(list, t) { // list: [time, pose, pelvisY, [pitch, yaw, roll]]
    const P = this.pose, A = this.act; let i = 0; while (i < list.length && t > list[i][0]) i++; const b = list[Math.min(i, list.length - 1)], a = i > 0 ? list[i - 1] : null, u = smooth(a ? a[0] : 0, b[0], t), E = (v, o) => { r2.setFromAxisAngle(a5.set(0, 0, 1), v[2] * D); r3.setFromAxisAngle(a5.set(1, 0, 0), v[0] * D); return o.setFromAxisAngle(Y, v[1] * D).multiply(r2).multiply(r3); };
    const Qb = this.lib[b[1]]; for (let k = 1; k < P.q.length; k++) { P.q[k].copy(a ? this.lib[a[1]][k] : A.from.q[k]).slerp(Qb[k], u); } E(b[3], r1); if (a) E(a[3], P.q[0]); else P.q[0].copy(A.from.q[0]); P.q[0].slerp(r1.clone(), u); P.r.set(0, lerp(a ? a[2] : A.from.r.y, b[2], u), 0);
  }
  runAct(dt) {
    const A = this.act; A.t += dt; const t = A.t, ox = this.p.x, oz = this.p.z; let end = 1;
    if (A.type === 'dive') { // A.L lateral (m, + = player's left), A.y ball height, A.T time of contact
      const sg = Math.sign(A.L) || 1, T = A.T, ph = lerp(86, 34, clamp(A.y / 2.3, 0, 1)), cy = clamp(A.y - 1.12 * Math.cos(ph * D), 0.2, 1.4), reach = Math.sin(ph * D) * 1.12, tx = Math.max(0, Math.abs(A.L) - reach), air = clamp(T * 0.72, 0.2, 0.5), g0 = T - air, fallT = Math.max(0.12, Math.sqrt(2 * Math.max(0.02, cy - 0.17) / 9.8)), dn = T + fallT; end = dn + 1.15;
      const travel = t < T ? tx * Math.pow(clamp(t / T, 0, 1), 1.5) : tx + (tx / T) * 0.5 * (1 - Math.exp(-(t - T) * 3)); const hx = Math.cos(A.h) * sg, hz = -Math.sin(A.h) * sg; this.p.x = A.x + hx * travel + Math.sin(A.h) * 0.25 * smooth(0, T, t); this.p.z = A.z + hz * travel + Math.cos(A.h) * 0.25 * smooth(0, T, t);
      this.key([[Math.max(0.05, g0 * 0.8), 'crouch', 0.72, [6, 0, -10 * sg]], [T, 'dive', cy, [0, 0, -ph * sg]], [dn, 'dive', 0.17, [0, 0, -88 * sg]], [dn + 0.35, 'tuck', 0.2, [6, 0, -84 * sg]], [dn + 0.75, 'kneel', 0.5, [10, 0, -8 * sg]], [end, 'crouch', 0.78, [6, 0, 0]]], t);
    } else if (A.type === 'slide') {
      end = 1.35; const v = A.v0 * Math.exp(-2.5 * t) * (t < 0.8 ? 1 : 0); this.p.x += Math.sin(A.h) * v * dt; this.p.z += Math.cos(A.h) * v * dt; this.key([[0.2, 'slide', 0.42, [-38, 0, 10]], [0.32, 'slide', 0.17, [-52, 0, 14]], [0.72, 'slide', 0.16, [-50, 0, 14]], [1.06, 'kneel', 0.5, [6, 0, 0]], [end, 'crouch', 0.8, [8, 0, 0]]], t);
    } else if (A.type === 'fall') {
      const lie = A.long ? 1.8 : A.brief ? 0.5 : 0.75; end = lie + 0.95; const k = Math.exp(-2.4 * t); this.p.x += A.vx * k * dt; this.p.z += A.vz * k * dt; this.key([[0.22, 'fall', 0.62, [42, 0, 6]], [0.42, 'fall', 0.17, [80, 0, 10]], [lie, 'fall', 0.16, [82, 0, 12]], [lie + 0.5, 'kneel', 0.5, [14, 0, 0]], [end, 'crouch', 0.8, [8, 0, 0]]], t);
    } else if (A.type === 'scoop') {
      end = 1.15; const k = Math.exp(-6 * t); this.p.x += A.vx * k * dt; this.p.z += A.vz * k * dt; this.key([[0.2, 'scoop', 0.52, [16, 0, 0]], [0.62, 'scoop', 0.5, [16, 0, 0]], [end, 'crouch', 0.84, [4, 0, 0]]], t);
    } else if (A.type === 'jump') { // A.T: time of contact, A.rise: height gained
      const T = A.T, up = Math.sqrt(2 * A.rise / 9.8), t0 = Math.max(0.03, T - up); end = T + up + 0.12; const u = clamp(t - t0, 0, up * 2), y = 0.93 + 9.8 * up * u - 4.9 * u * u; const k = t < T ? 1 : 0.5; this.p.x += A.ux * k * dt; this.p.z += A.uz * k * dt;
      this.key([[t0, 'crouch', 0.8, [6, 0, 0]], [Math.max(t0 + 0.05, T - 0.08), A.keeper ? 'dive' : 'jump', y, [A.keeper ? 0 : -8, 0, 0]], [T + 0.04, A.keeper ? 'dive' : 'nod', y, [A.keeper ? 0 : 12, 0, 0]], [end, 'crouch', 0.84, [8, 0, 0]]], t); if (t > t0 && t < t0 + up * 2) this.pose.r.y = Math.max(this.pose.r.y * 0 + y, 0.8);
    }
    const B = this.box; this.p.x = clamp(this.p.x, -B.x, B.x); this.p.z = clamp(this.p.z, B.back, B.front); this.v.set((this.p.x - ox) / dt, 0, (this.p.z - oz) / dt); this.fk(this.pose, this.p, this.h);
    let low = 9; for (const s of 'lr') for (const n of ['foot_', 'ball_', 'calf_', 'hand_', 'lowerarm_']) low = Math.min(low, this.gp[this.B[n + s]].y - (n === 'ball_' ? this.m.ball : n === 'foot_' ? 0.06 : 0.05)); low = Math.min(low, this.gp[0].y - 0.13, this.gp[this.B.head].y - 0.08); if (low < 0) { for (const g of this.gp) g.y -= low; this.pose.r.y -= low; }
    if (this.grab) this.hands(dt); this.feet(dt); if (t >= end) this.rise();
  }
  feet(dt) { const m = this.m; for (const s of 'lr') { const f = this.foot[s], J = this.gp[this.B['ball_' + s]], px = f.tip.x, py = f.tip.y, pz = f.tip.z; f.last.copy(J); f.tip.set(0, 0.012, 0.022).applyQuaternion(this.gq[this.B['ball_' + s]]).add(J); f.heel.set(0, -0.045, -0.02).applyQuaternion(this.gq[this.B['foot_' + s]]).add(this.gp[this.B['foot_' + s]]); if (dt > 0) f.tipV.set((f.tip.x - px) / dt, (f.tip.y - py) / dt, (f.tip.z - pz) / dt); f.lock = false; f.step = null; f.curYaw = this.footYaw(s); f.planted = false; } }
  // Back on the feet: hand the body to the walking system from wherever it is.
  rise() {
    const A = this.act; this.act = null; r1.setFromAxisAngle(Y, -this.h).multiply(this.gq[0]); this.pose.q[0].copy(r1); this.startBlend(0.28); this.mode = 'stand'; this.crouch = 0; this.drop = 0; this.lean.set(0, 0, 0); this.hv = 0; this.v.multiplyScalar(0.2); this.acc.set(0, 0, 0); this.phase = 0; this.dirAng = 0; this.air = 0;
    for (const s of 'lr') { const f = this.foot[s]; f.pos.copy(f.last); f.out.copy(f.last); f.off.set(0, 0, 0); f.offYaw = 0; f.aimW = 0; f.y0 = undefined; f.held = false; this.beginStep(s); f.step.d = s === 'l' ? 0.22 : 0.3; } this.free = this.t + 0.15; this.events.push({ type: 'up', act: A.type });
  }
  // Meet a ball that arrives with pace: put the nearer foot to it.
  aimFoot(S, f, dt) {
    const T = this.trapF; if (T && T.s === S && !this.kick) { const b = this.ball; a1.set(b.p.x - this.p.x, 0, b.p.z - this.p.z); const l = a1.length() || 1; a1.multiplyScalar(1 / l); a2.set(b.p.x - a1.x * (BR + 0.075), clamp(b.p.y - 0.04, 0.068, 0.45), b.p.z - a1.z * (BR + 0.075)).sub(f.out); const m = a2.length(); const rc = T.r || 0.42; if (m > rc) a2.multiplyScalar(rc / m); f.aimOff.copy(a2).multiplyScalar(T.w); f.out.add(f.aimOff); f.aimW = 1; if (f.lock) { f.lock = false; } return; }
    super.aimFoot(S, f, dt);
  }
}

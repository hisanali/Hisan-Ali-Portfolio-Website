// The goalkeeper. Stance, dive, landing and getting up are motion capture; timing, height and reach are bent to meet the ball, with true free fall in between.
import { Actor, clamp, lerp, smooth, D } from './actor.js';
import { Vector3 as V3, Quaternion as Q4, Matrix4 as M4 } from 'three';
import { foresee, R } from './physics.js';
const R0 = R, G = 9.81, Z = new V3(0, 0, 1), a1 = new V3(), a2 = new V3(), a3 = new V3(), a4 = new V3(), a5 = new V3(), q1 = new Q4(), Q1 = new Q4(), Q2 = new Q4(), BM = new M4();
export const STAND = 10.72, REACH = 3.35; // where he stands (heels on the line) and how far his hands can get from there
const AHEAD = 0.56; // how far in front of his hips the hands meet the ball in a dive
const GO = 7, OFF = 25, DOWN = 43; // frames of the captured dive: first move, last boot off the grass, body on the grass
export const diveTime = L => 0.33 + 0.145 * Math.abs(L); // seconds from decision to full stretch
export class Keeper extends Actor {
  constructor(motion, ball) {
    super(motion, ball); this.box = { x: 6, back: 4, front: 11.6 };
    const B = this.B; this.solid = [['hand_l', 'hand_l', 0.09, 1], ['hand_r', 'hand_r', 0.09, 1], ['lowerarm_l', 'hand_l', 0.05, 2], ['lowerarm_r', 'hand_r', 0.05, 2], ['upperarm_l', 'lowerarm_l', 0.06, 0], ['upperarm_r', 'lowerarm_r', 0.06, 0], ['pelvis', 'spine_03', 0.155, 0], ['spine_03', 'neck_01', 0.15, 0], ['head', 'head', 0.125, 0], ['thigh_l', 'calf_l', 0.085, 0], ['thigh_r', 'calf_r', 0.085, 0], ['calf_l', 'foot_l', 0.06, 0], ['calf_r', 'foot_r', 0.06, 0], ['foot_l', 'ball_l', 0.055, 0], ['foot_r', 'ball_r', 0.055, 0]].map(([a, b, r, k]) => ({ a: B[a] ?? 0, b: B[b] ?? 0, r, k }));
    this.was = this.names.map(() => new V3()); this.hit = 0; this.hope = new V3(); this.seen = new V3(); this.pin = { l: new V3(), r: new V3() };
  }
  stage(x = 0) { this.reset(x, STAND, Math.PI); this.update(1 / 120, { x: 0, z: 0 }); this.grab = null; this.start('wait'); this.act.seed = this.t % 7; for (const s of 'lr') { const at = this.track('guard', s, 0, false, a1); this.pin[s].set(x - at.x, at.y, STAND - at.z + 0.18); } for (let i = 0; i < 40; i++) this.update(1 / 120, {}); this.stash(); this.assist = 0.42; }
  stash() { for (let i = 0; i < this.gp.length; i++) this.was[i].copy(this.gp[i]); }
  // aim: world (x, y) his hands go for. One decision per kick.
  dive(x, y) {
    if (this.act?.type !== 'wait') return false; const dx = clamp(x - this.p.x, -REACH, REACH); y = clamp(y, 0.12, 2.42); const far = Math.abs(dx) > (y < 1 ? 0.86 : 0.72); this.hope.set(this.p.x + dx, y, STAND - (far ? AHEAD : 0.4)); this.start(far ? 'fly' : 'block', {});  const A = this.act; A.dx = dx; A.y = y; A.s = -Math.sign(dx) || 1; A.T = far ? diveTime(dx) : 0.3 + Math.max(0, y - 1.7) * 0.12; A.p0 = { q: this.pose.q.map(q => q.clone()), r: this.pose.r.clone() }; A.foot = { l: this.pin.l.clone(), r: this.pin.r.clone() }; this.aimed = null; this.sink = 0; if (far) this.plan3(A); this.events.push({ type: 'dive', x: this.p.x + dx, y }); return true;
  }
  // Choose how the capture must be bent so that its hands arrive at the aimed point: which frame, how far the hips travel, how high, and how much the body tilts.
  plan3(A) {
    const L = Math.abs(A.dx), h = clamp((A.y - 0.2) / 1.1, 0, 1), m = A.s > 0; A.L = L; A.low = 1 - h; A.fc = lerp(34, 28, h); const R0 = this.track('dive', 'root', A.fc, m, a1).clone(), H = this.track('dive', 'L', A.fc, m, a2).add(this.track('dive', 'R', A.fc, m, a3)).multiplyScalar(0.5).sub(R0), side = H.x * A.s, r = Math.hypot(side, H.y), at = Math.atan2(side, H.y) / D;
    const lean = lerp(88, 36, clamp((A.y - 0.2) / 2.05, 0, 1)) * smooth(0.2, 1.35, L); A.tilt = clamp(lean - at, -60, 14); const a = (at + A.tilt) * D; A.px = Math.max(0.08, L - Math.sin(a) * r); A.cy = clamp(A.y - Math.cos(a) * r, 0.26, 1.42); A.k = A.px / Math.abs(R0.x); A.dy = A.cy - R0.y; A.t0 = A.T * 0.6; A.y0 = null; A.go = 1.12 * A.px / A.T;
  }
  runAct(dt) {
    const A = this.act; if (A.type === 'cheer' || A.type === 'slump') return this.runMood(dt); if (!['wait', 'fly', 'block'].includes(A.type)) return super.runAct(dt); A.t += dt; const t = A.t, ox = this.p.x, oz = this.p.z, pose = this.pose, P = this.cap, F = this.pin, hold = { l: 1, r: 1 }; let end = 1e9;
    if (A.type === 'wait') { // light on his feet, weight rocking side to side
      const w = t * 4.4 + A.seed, set = smooth(0, 0.5, A.set = (A.set || 0) + (this.set ? dt : 0)); this.clip('guard', t * 30 + A.seed * 9, true, false, P); if (set) { this.clip('dive', 7.5, false, false, this.raw2 ||= this.m.pose()); this.m.mix(P, this.raw2, set * 0.75); } P.r.x = P.r.z = 0; P.r.y += Math.sin(w * 2) * 0.007 - 0.015; this.to(P, smooth(0, 0.3, t), t < 0.3 ? A.from : null); this.p.x = A.x + Math.sin(w) * 0.035;
    } else if (A.type === 'fly') {
      const { s, T, t0, fc, k } = A, m = s > 0, near = s > 0 ? 'l' : 'r', far = s > 0 ? 'r' : 'l', J = this.trk.dive; let f, y;
      if (t < T) { f = t < t0 ? lerp(GO, OFF, Math.pow(t / t0, 0.92)) : lerp(OFF, fc, (t - t0) / (T - t0)); this.clip('dive', f, false, m, P); y = P.r.y + A.dy * smooth(t0 * 0.35, T, t) - A.low * 0.2 * smooth(12, 25, f) * (1 - smooth(25, fc, f)); if (A.ly !== undefined) A.vy = (y - A.ly) / dt; A.ly = y; const u = t / T; A.side = A.px * u * u * (1.88 - 0.88 * u); }
      else {
        if (A.y0 === null) { A.y0 = A.ly ?? A.cy; const v = clamp(A.vy || 0, -2.4, 1.1), g = A.y0 - 0.2; A.vy = v; A.dn = T + Math.max(0.07, (v + Math.sqrt(Math.max(0, v * v + 2 * G * g))) / G); A.f = fc; }
        const u = t - T; A.f += dt * (A.f < DOWN ? clamp((DOWN - fc) / (A.dn - T), 30, 62) : this.ball.held && A.f > 44 && !this.up ? lerp(20, 15, smooth(48, 54, A.f)) * clamp((61 - A.f) / 5, 0, 1) : 33.6); f = A.f; this.clip('dive', f, false, m, P); y = t < A.dn ? Math.max(0.17, A.y0 + A.vy * u - 0.5 * G * u * u) : f < DOWN ? 0.17 : lerp(0.17, P.r.y, smooth(DOWN, DOWN + 4, f));
        if (t >= A.dn) { if (!A.slid) { A.slid = true; A.go *= 0.62; } A.go = Math.max(0, A.go - 6.5 * dt); } A.side += A.go * dt; } // skids to a stop on the wet grass
      const up = f > 52 ? Math.abs(P.r.x) - Math.abs(J.root[52].x) : 0; this.p.x = A.x - s * (A.side + up); this.p.z = A.z - 0.22 * P.r.z; const fz = 0.22;
      P.r.set(0, y, 0); const tilt = A.tilt * smooth(t0 * 0.6, T, t) * (1 - smooth(T, (A.dn || T + 0.4) + 0.02, t)); P.q[0].premultiply(q1.setFromAxisAngle(Z, -s * tilt * D)); this.to(P, smooth(0, Math.min(0.13, t0 * 0.7), t), t < 0.2 ? A.p0 : null); if (t >= 0.2) this.to(P, 1);
      // the near boot steps out and drives; the far one swings up
      const g = Math.min(f, OFF), st = clamp(k * 1.15, 0.22, 1); for (const q of [near, far]) { const from = this.track('dive', q, GO, m, a1).clone(), at = this.track('dive', q, g, m, a2).sub(from); F[q].copy(A.foot[q]); F[q].x -= at.x * st; F[q].z -= at.z * fz * 1.4; F[q].y += at.y; } hold[near] = 1 - smooth(OFF - 1, OFF + 3, f); hold[far] = 1 - smooth(14, 19, f);
      if (A.dn && t > A.dn && !A.down) { A.down = true; this.events.push({ type: 'land', v: 2 + k * 2 }); } end = f >= J.n - 2 && !this.ball.held ? t : 1e9;
    } else { // straight at him: up for it, a step across, or down behind it
      const { s, T } = A, low = A.y < 0.95, m = s > 0, jump = A.y > 1.85; let f, py; end = T + 1.2;
      if (low) { const q = clamp((A.y - 0.1) / 0.85, 0, 1); this.clip('dive', lerp(13, 9, q), false, m, P); py = lerp(0.52, 0.8, q); } else { if (A.fc === undefined) { const J = this.trk.leap; let i = 13; while (i < 23 && (J.L[i].y + J.R[i].y) / 2 < A.y + 0.02) i++; A.fc = i; } f = t < T ? lerp(9, A.fc, t / T) : jump ? A.fc + (t - T) * 30 : A.fc; this.clip('leap', f, false, m, P); py = P.r.y; if (jump) for (const q of 'lr') hold[q] = 1 - smooth(16.2, 17.4, f) + smooth(34, 36, f); }
      const back = smooth(T + (jump ? 0.62 : 0.4), end, t); this.clip('guard', 0, true, false, this.raw2 ||= this.m.pose()); this.m.mix(P, this.raw2, back); P.r.set(0, lerp(py, 0.9, back), 0); this.to(P, smooth(0, Math.max(0.12, T * 0.6), t), t < T ? A.p0 : null); if (t >= T) this.to(P, 1);
      const go = A.dx * (low ? 0.8 : 0.72); this.p.x = A.x + go * smooth(0, T, t); this.p.z = A.z - 0.08 * smooth(0, T, t); for (const q of 'lr') { F[q].copy(A.foot[q]); const lead = (q === 'l') === (s > 0), u = lead ? smooth(0, T * 0.6, t) : smooth(T * 0.35, T, t); F[q].x += go * u; F[q].z -= 0.08 * u; F[q].y += Math.sin(Math.PI * u) * 0.06 * Math.min(1, Math.abs(A.dx) * 4); if (low && !lead) F[q].y += 0.03 * smooth(0, T, t) * (1 - back); }
    }
    this.p.z = Math.min(this.p.z, 11.2); this.v.set((this.p.x - ox) / dt, 0, (this.p.z - oz) / dt); this.fk(pose, this.p, this.h); this.track3(dt); for (const s of 'lr') this.stand(s, F[s], clamp(hold[s], 0, 1)); this.hands(dt); this.clear(); this.ease(dt); this.clasp(dt); this.ground();
    this.feet(dt); if (t >= end) { if (this.ball.held) A.t = end; else { this.grab = null; this.rise(); } }
  }
  // The captured arms, drawn the last of the way to the ball.
  hands(dt) {
    if (!this.act) return super.hands(dt); const g = this.grab; this.grabW = clamp(this.grabW + (g ? 9 : -6) * dt, 0, 1); if (g) this.grabP = (this.grabP || new V3()).copy(g); if (this.grabW <= 0 || !this.grabP) return; const w = smooth(0, 1, this.grabW), B = this.B;
    for (const [s, sg] of [['l', 1], ['r', -1]]) { const h = this.gp[B['hand_' + s]]; a4.set(sg * 0.105, 0, 0).applyQuaternion(this.gq[B.spine_03]).add(this.grabP); this.reach(B['upperarm_' + s], B['lowerarm_' + s], B['hand_' + s], a5.copy(h).lerp(a4, w).clone()); }
  }
  // A caught ball sits between two gloves: wrists a ball apart, palms on its sides, until he lets go.
  clasp(dt) {
    this.held = this.ball.held ? Math.min(1, (this.held || 0) + dt * 8) : 0; if (!this.held) { this.push?.set(0, 0, 0); return; } const w = smooth(0, 1, this.held), B = this.B, gp = this.gp, L = gp[B.hand_l], R = gp[B.hand_r], mid = this.mid ||= new V3(), side = this.side ||= new V3(), fwd = this.fwd ||= new V3();
    mid.copy(L).add(R).multiplyScalar(0.5); side.copy(L).sub(R).multiplyScalar(2).add(a1.set(0.25, 0, 0).applyQuaternion(this.gq[B.spine_03])).normalize(); fwd.copy(mid).multiplyScalar(2).sub(gp[B.lowerarm_l]).sub(gp[B.lowerarm_r]).add(a1.set(0, 0, 0.12).applyQuaternion(this.gq[B.spine_03])); fwd.addScaledVector(side, -fwd.dot(side)).normalize();
    // knees push it away rather than pass through it
    const c = a5.copy(mid).addScaledVector(fwd, 0.1), was = a4.copy(c); for (let n = 0; n < 2; n++) for (const [u, v, r] of [['thigh_l', 'calf_l', 0.1], ['thigh_r', 'calf_r', 0.1], ['calf_l', 'foot_l', 0.075], ['calf_r', 'foot_r', 0.075]]) { const P = gp[B[u]]; a1.copy(gp[B[v]]).sub(P); a2.copy(c).sub(P); a2.addScaledVector(a1, -clamp(a2.dot(a1) / a1.lengthSq(), 0, 1)); const l = a2.length(), need = r + R0; if (l < need && l > 1e-4) c.addScaledVector(a2, need / l - 1); }
    c.y = Math.max(c.y, R0); this.push = (this.push || new V3()).lerp(a1.copy(c).sub(was), 1 - Math.exp(-22 * dt)); mid.add(this.push);
    for (const [s, g] of [['l', 1], ['r', -1]]) {
      const i = B['hand_' + s]; this.reach(B['upperarm_' + s], B['lowerarm_' + s], i, a5.copy(gp[i]).lerp(a4.copy(mid).addScaledVector(side, g * 0.118), w).clone());
      // at rest the fingers carry on from the forearm, thumb forward, palm towards the body
      const f = a1.copy(this.off[i]).normalize(), n = a2.set(0, 0, 1).cross(f).normalize(); if (n.x * g > 0) n.negate(); BM.makeBasis(f, n, a3.copy(f).cross(n)); Q1.setFromRotationMatrix(BM).invert(); a1.copy(fwd).addScaledVector(side, g * 0.12).normalize(); a2.copy(side).multiplyScalar(-g).addScaledVector(a1, a1.dot(side) * g).normalize(); BM.makeBasis(a1, a2, a3.copy(a1).cross(a2)); Q2.setFromRotationMatrix(BM).multiply(Q1); this.gq[i].slerp(Q2, w * 0.9); this.local(i);
    }
  }
  // Where the hands go: first where he guessed, then, once the ball is on its way, towards it by as much as he can adjust.
  track3(dt) {
    const A = this.act, b = this.ball; if (A.type === 'wait') { this.grab = null; return; } const g = this.aimed ||= this.hope.clone(), t = A.t;
    if (b.held) { a1.set(0, 0.06, 0.34).applyQuaternion(this.gq[this.B.spine_03]).add(this.gp[this.B.spine_03]); a2.copy(this.hope); const late = smooth(A.type === 'fly' ? A.dn ?? 99 : A.T, (A.type === 'fly' ? A.dn ?? 99 : A.T) + 0.4, t); this.grab = g.add(a1.sub(g).multiplyScalar(late > 0 ? 1 - Math.exp(-14 * late * dt * 2) : 0).clampLength(0, 4 * dt)); /* gathered in, not snatched */ if (late === 0 && A.type === 'fly') g.x += this.v.x * dt * 0.6; return; }
    const live = b.v.z > 1 && b.p.z < 10.9; if (live) { const q = this.seen, tm = foresee(b, STAND - (A.type === 'fly' ? AHEAD : 0.42), q); if (tm !== null) { const r = this.assist * (A.type === 'fly' ? 1 : 1.25); a1.copy(q).sub(this.hope); a1.z = 0; const l = a1.length(); a1.multiplyScalar(l > r ? r / l : 1).add(this.hope); a1.z = q.z + 0.1; g.lerp(a1, 1 - Math.exp(-13 * dt)); } }
    const T = A.T, on = A.type === 'fly' ? t > T * 0.5 && t < T + 0.1 && !(b.v.z < 0 && t > T - 0.1) : t > 0.06 && t < T + 0.35 && !(this.hit && b.v.z < 0);
    const chest = this.gp[this.B.spine_03]; if (A.type === 'fly' && t > T) g.add(a2.copy(chest).sub(A.chest)); (A.chest ||= new V3()).copy(chest); this.grab = on ? g : null;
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
  // He stays down on a ball he has caught in a dive; when the match is over he is shown back on his feet with it.
  stood(b, dt) { this.up = true; for (let i = 0; i < 480; i++) { this.tick(dt); this.carry(b, dt); } this.up = false; }
  carry(b, dt) { if (!b.held) return; if (this.fwd && this.held) a2.copy(this.fwd).multiplyScalar(0.1); else a2.set(0, 0, 0.1).applyQuaternion(this.gq[this.B.spine_03]); this.keep.lerp(a2, 1 - Math.exp(-12 * dt)); this.palms(a3).add(this.keep); a3.y = Math.max(R, a3.y); if (dt > 0) b.v.copy(a3).sub(b.p).multiplyScalar(1 / dt); b.p.copy(a3); b.v.set(0, 0, 0); b.w.set(0, 0, 0); }
  tick(dt) { this.stash(); this.update(dt, { x: 0, z: 0, face: Math.PI }); if (!this.act && this.mood && !this.ball.held) this.feel(this.mood); }
}

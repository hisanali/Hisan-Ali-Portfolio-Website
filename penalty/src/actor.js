// What both players share: whole-body motion capture played as an action, limbs corrected to a point without losing the captured twist, and how each takes the result.
import { Footballer } from '../../football/match/footballer.js';
import { Vector3 as V3, Quaternion as Q4 } from 'three';
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, D = Math.PI / 180;
const X = new V3(1, 0, 0), Y = new V3(0, 1, 0), S = new V3(), d = new V3(), e = new V3(), p = new V3(), k = new V3(), q = new Q4(), q2 = new Q4();
export class Actor extends Footballer {
  constructor(motion, ball) {
    super(motion, ball, {}); const swap = n => this.names.indexOf(n.endsWith('_l') ? n.slice(0, -1) + 'r' : n.endsWith('_r') ? n.slice(0, -1) + 'l' : n); this.flip = this.names.map(swap); this.raw = motion.pose(); this.cap = motion.pose(); this.trk = {};
    this.legU = this.off[this.B.calf_l].length(); this.legL = this.off[this.B.foot_l].length(); this.ankle = {}; for (const s of 'lr') this.ankle[s] = this.m.ball - this.off[this.B['ball_' + s]].y;
    // Where ankles, hands and hips are in every frame of a capture, for reaching and for feet that stay where they are put.
    for (const c of ['guard', 'dive', 'leap', 'cheer', 'stand']) { const n = this.m.clips[c].n, T = this.trk[c] = { n, l: [], r: [], L: [], R: [], root: [] }; for (let f = 0; f < n; f++) { this.m.sample(c, f, true, this.cap); this.fk(this.cap, { x: 0, z: 0 }, 0); for (const [a, b] of [['l', 'foot_l'], ['r', 'foot_r'], ['L', 'hand_l'], ['R', 'hand_r'], ['root', 'pelvis']]) T[a].push(this.gp[this.B[b]].clone()); } }
  }
  // One frame of a capture, or its mirror image.
  clip(name, f, loop, mirror, out) {
    if (!mirror) return this.m.sample(name, f, loop, out); this.m.sample(name, f, loop, this.raw); const Q = this.raw.q; for (let i = 0; i < Q.length; i++) { const v = Q[this.flip[i]]; out.q[i].set(v.x, -v.y, -v.z, v.w); } out.r.set(-this.raw.r.x, this.raw.r.y, this.raw.r.z); return out;
  }
  track(name, what, f, mirror, o) { const T = this.trk[name], key = mirror ? { l: 'r', r: 'l', L: 'R', R: 'L', root: 'root' }[what] : what; f = clamp(f, 0, T.n - 1.001); const i = Math.floor(f); o.copy(T[key][i]).lerp(T[key][i + 1], f - i); if (mirror) o.x = -o.x; return o; }
  to(pose, w, from = null) { const P = this.pose; for (let i = 0; i < P.q.length; i++) { if (from) P.q[i].copy(from.q[i]); P.q[i].slerp(pose.q[i], w); } if (from) P.r.copy(from.r); P.r.lerp(pose.r, w); }
  // Move the end of a limb to T. Each bone takes the smallest turn that does it, so elbows, knees and wrists keep the bend and roll they were captured with.
  reach(u, l, n, T, keep = true) {
    const A = this.off[l].length(), C = this.off[n].length(), gp = this.gp, gq = this.gq; S.copy(gp[u]); d.copy(T).sub(S); const len = clamp(d.length(), 0.16, (A + C) * 0.997); d.normalize(); e.copy(gp[l]).sub(S); p.copy(e).addScaledVector(d, -e.dot(d)); if (p.lengthSq() < 1e-5) p.set(0, 0, 1).applyQuaternion(gq[u]); p.normalize(); const c = clamp((A * A + len * len - C * C) / (2 * A * len), -1, 1);
    k.copy(d).multiplyScalar(c * A).addScaledVector(p, Math.sqrt(1 - c * c) * A); q.setFromUnitVectors(e.normalize(), p.copy(k).normalize()); const end = q2.copy(gq[n]); gq[u].premultiply(q); gq[l].premultiply(q); gq[n].premultiply(q); e.copy(gp[n]).sub(gp[l]).applyQuaternion(q).normalize(); gp[l].copy(S).add(k); p.copy(d).multiplyScalar(len).sub(k).normalize(); q.setFromUnitVectors(e, p); gq[l].premultiply(q); gq[n].premultiply(q); gp[n].copy(gp[l]).addScaledVector(p, C); if (!keep) gq[n].copy(end);
    this.local(u); this.local(l); this.local(n);
  }
  local(i) { this.pose.q[i].copy(this.gq[this.parent[i]]).invert().multiply(this.gq[i]); }
  // Hold an ankle at a point, boot turned as captured; w lets go of it.
  stand(s, at, w) { if (w <= 0) return; const B = this.B, f = B['foot_' + s], b = B['ball_' + s]; this.reach(B['thigh_' + s], B['calf_' + s], f, p.copy(this.gp[f]).lerp(at, w).clone(), false); this.gq[b].copy(this.gq[f]).multiply(this.pose.q[b]); this.gp[b].copy(this.off[b]).applyQuaternion(this.gq[f]).add(this.gp[f]); }
  // Nothing goes through the grass: the trunk is lifted, hands and boots are set down on it.
  ground() {
    const B = this.B, gp = this.gp; let low = 0; for (const [n, r] of [['pelvis', 0.135], ['spine_02', 0.125], ['spine_03', 0.12], ['neck_01', 0.09], ['head', 0.10], ['thigh_l', 0.09], ['thigh_r', 0.09], ['calf_l', 0.058], ['calf_r', 0.058], ['upperarm_l', 0.062], ['upperarm_r', 0.062], ['lowerarm_l', 0.045], ['lowerarm_r', 0.045]]) low = Math.min(low, gp[B[n]].y - r); this.sink = low < (this.sink || 0) ? low : lerp(this.sink || 0, low, 0.2); if (this.sink < -5e-4) for (const g of gp) g.y -= this.sink;
    for (const s of 'lr') { const h = gp[B['hand_' + s]]; if (h.y < 0.05) this.reach(B['upperarm_' + s], B['lowerarm_' + s], B['hand_' + s], k.copy(h).setY(0.05).clone()); const b = gp[B['ball_' + s]], f = gp[B['foot_' + s]], up = Math.max(this.m.ball - 0.003 - b.y, 0.055 - f.y); if (up > 0) this.stand(s, k.copy(f).setY(f.y + up).clone(), 1); }
  }
  // Hands stay outside the shirt and shorts.
  clear() {
    const B = this.B; for (const s of 'lr') { const h = this.gp[B['hand_' + s]], a = this.gp[B.pelvis], b = this.gp[B.spine_03]; d.copy(b).sub(a); const L = d.length(); d.multiplyScalar(1 / L); e.copy(h).sub(a); const t = e.dot(d); if (t < -0.22 || t > L + 0.12) continue; e.addScaledVector(d, -t); S.set(1, 0, 0).applyQuaternion(this.gq[t > L * 0.5 ? B.spine_03 : B.pelvis]); const x = e.dot(S), z = p.copy(e).addScaledVector(S, -x).length(), n = Math.hypot(x / 0.235, z / 0.205); if (n >= 1 || n < 0.05) continue; this.reach(B['upperarm_' + s], B['lowerarm_' + s], B['hand_' + s], k.copy(h).addScaledVector(e, 1 / n - 1).clone()); }
  }
  // Arms never snap: when a solution jumps from one instant to the next, the difference is kept and let go of over a tenth of a second.
  ease(dt) {
    const B = this.B, E = this.soft ||= { off: {}, a: {}, b: {}, n: 0, at: -1 }; if (E.at !== this.act) { E.at = this.act; E.n = E.n ? 1 : 0; }
    for (const s of 'lr') for (const n of ['upperarm_', 'lowerarm_', 'hand_']) { const i = B[n + s], c = this.pose.q[i], O = E.off[i] ||= new Q4(), a = E.a[i] ||= new Q4(), b = E.b[i] ||= new Q4(); if (!E.n) { a.copy(c); b.copy(c); O.identity(); continue; }
      q.copy(b).invert().multiply(a).premultiply(a); if (q.angleTo(c) > 0.035) O.multiply(q.multiply(q2.copy(c).invert())).normalize(); b.copy(a); a.copy(c); O.slerp(q2.identity(), 1 - Math.exp(-15 * dt)); c.premultiply(O); const P = this.parent[i]; this.gq[i].copy(this.gq[P]).multiply(c); this.gp[i].copy(this.off[i]).applyQuaternion(this.gq[P]).add(this.gp[P]); }
    E.n = 1;
  }
  // ---- how they take it
  feel(mood) { this.start(mood === 'joy' ? 'cheer' : 'slump'); const A = this.act; A.feet = { l: this.gp[this.B.foot_l].clone(), r: this.gp[this.B.foot_r].clone() }; A.lead = A.feet.l.y > A.feet.r.y ? 'l' : 'r'; A.p0 = { q: this.pose.q.map(v => v.clone()), r: new V3(0, this.gp[0].y, 0) }; A.p0.q[0].copy(q.setFromAxisAngle(Y, -this.h)).multiply(this.gq[0]); }
  runMood(dt) {
    const A = this.act, joy = A.type === 'cheer', c = joy ? 'cheer' : 'stand', t = A.t += dt, v = Math.exp(-5 * t), P = this.cap; A.go = (A.go || 0) + dt * v; const f = joy ? 9 + t * 30 * (t < 0.9 ? 1.12 : 0.9) : 10 + t * 30, n = this.trk[c].n; this.clip(c, joy ? Math.min(f, n - 2) : f, !joy, false, P); const root = this.track(c, 'root', joy ? 9 : 10, false, S).clone(); P.r.x -= root.x; P.r.z -= root.z;
    const down = joy ? smooth(1.45, 2.0, t) : 0, B = this.B, beat = joy ? 0.5 - 0.5 * Math.cos(t * 10.5) : 0;
    if (joy) { // both fists up, pumping from the knees through the shoulders; then they come down into one clenched fist
      const up = smooth(0.38, 0.8, t) * (1 - down), hard = up * smooth(0.7, 0.9, t); P.r.y -= beat * hard * 0.05; P.q[B.spine_02].multiply(q.setFromAxisAngle(X, beat * hard * 0.1)); P.q[B.head].multiply(q.setFromAxisAngle(X, up * (0.1 * beat - 0.1)));
      for (const [s, g] of [['l', 1], ['r', -1]]) { P.q[B['upperarm_' + s]].premultiply(q.setFromAxisAngle(k.set(0, 0, 1), -g * up * (0.34 + 0.16 * beat * hard + (g > 0 ? 0.1 : 0)))); P.q[B['lowerarm_' + s]].multiply(q.setFromAxisAngle(X, -up * 0.2 - hard * beat * 0.55)); }
      if (down > 0) { const W = this.cap2 ||= { q: P.q.map(v => v.clone()), r: new V3() }; this.clip('stand', 10 + t * 30, true, false, W); for (let i = 1; i < P.q.length; i++) P.q[i].slerp(W.q[i], down); const sag = smooth(1.6, 2.0, t) * (1 - smooth(3.0, 3.8, t)); P.q[B.spine_02].multiply(q.setFromAxisAngle(X, 0.16 * sag)); P.q[B.spine_03].multiply(q.setFromAxisAngle(X, 0.12 * sag)); P.r.y -= 0.035 * sag; } }
    else { const w = smooth(0.1, 0.9, t), sh = Math.sin(t * 2.6) * 0.10 * smooth(0.7, 1.3, t); for (const [b, a] of [['spine_02', 0.10], ['spine_03', 0.12], ['neck_01', 0.26], ['head', 0.30]]) P.q[B[b]].multiply(q.setFromAxisAngle(X, a * w)); P.q[B.head].multiply(q.setFromAxisAngle(Y, sh)); for (const [s, g] of [['l', 1], ['r', -1]]) P.q[B['clavicle_' + s]].premultiply(q.setFromAxisAngle(k.set(0, 0, 1), -g * 0.10 * w)); }
    const w = smooth(0, joy ? 0.34 : 0.5, t); this.to(P, w, A.p0); this.p.x = A.x + A.vx * A.go; this.p.z = A.z + A.vz * A.go; this.v.set(A.vx * v, 0, A.vz * v); this.fk(this.pose, this.p, this.h);
    for (const s of 'lr') { const at = this.track(c, s, joy ? Math.min(f, n - 2) : 10, false, k).clone(); at.x -= root.x; at.z -= root.z; at.applyAxisAngle(Y, this.h); at.x += this.p.x; at.z += this.p.z; const u = s === A.lead ? smooth(0, 0.26, t) : smooth(0.2, 0.48, t), g = A.feet[s].clone(); g.y = Math.max(g.y, this.ankle[s] - 0.01); g.lerp(at, u); g.y += Math.sin(Math.PI * u) * 0.05; this.stand(s, g, 1); }
    if (down > 0) { // the right fist, clenched in front of the chest and shaken twice
      const w = down * (1 - smooth(3.1, 3.9, t)), b = 0.5 - 0.5 * Math.cos((t - 1.9) * 9.5), hit = smooth(1.85, 2.0, t) * (1 - smooth(3.0, 3.3, t)) * b, i = this.B.hand_r; if (w > 0) { d.set(-0.17, 0.2 - 0.17 * hit, 0.3 + 0.04 * hit).applyQuaternion(q.setFromAxisAngle(Y, this.h)).add(this.gp[this.B.spine_03]); this.reach(this.B.upperarm_r, this.B.lowerarm_r, i, e.copy(this.gp[i]).lerp(d, w).clone()); this.gq[i].slerp(this.gq[this.B.lowerarm_r], w); this.local(i); } }
    this.clear(); this.ease(dt); this.ground(); this.feet(dt);
  }
}

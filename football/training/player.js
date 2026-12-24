// The footballer: velocity control, captured gait blending, planted feet, leg IK, lean, dribble touches and kicks.
import { Vector3 as V3, Quaternion as Q4 } from '../../evermile/vendor/three.module.js';
import { R as BR, ROLL, Ball } from './ball.js';
const Y = new V3(0, 1, 0), clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), frac = v => v - Math.floor(v), damp = (r, dt) => 1 - Math.exp(-r * dt);
export const SPEED = { walk: 1.45, jog: 3.5, sprint: 6.7, dribbleSprint: 6.0 };
const TOE = 0.072;                      // ball-of-foot joint to the front of the boot
const TOUCH = 0.9;                      // gait phase (after that foot's landing) at which it meets the ball
const GAIT = [['walk', 1.19], ['jog', 2.98], ['run', 4.33], ['sprint', 6.0]];
const STRIDE = [[0, 0.62], [0.6, 0.95], [1.19, 1.4], [2.98, 2.42], [4.33, 3.05], [6, 3.6], [7, 3.9]];
const table = (T, x) => { for (let i = 1; i < T.length; i++) if (x <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
const v1 = new V3(), v2 = new V3(), v3 = new V3(), v4 = new V3(), q1 = new Q4(), q2 = new Q4(), q3 = new Q4();

// Turning with the ball: how far the approach may swing (rad, rad/s), and how much pace a cut costs before/after the touch.
const CUT = { swing: 0.2, rate: 2, into: 0.65, out: 0.2, push: 20, lead: 0.5, wait: 0.05, need: 17, fast: 1.5, stop: 7, turn: 10, reach: 0.95, foot: 0.75, brake: 13, rest: 0.2, err: 0.35, err2: 0.45, min: 0.65, back: 2.1, sm: 2.6, kill: 0.3, lim: 18, vmin: 1.8, near: 0.5, slow: 0.4 };
export class Player {
  constructor(motion, ball) {
    this.m = motion; this.ball = ball; const S = motion.skeleton, idx = Object.fromEntries(S.names.map((n, i) => [n, i]));
    this.names = motion.bones; this.B = Object.fromEntries(this.names.map((n, i) => [n, i]));
    this.parent = this.names.map(n => this.names.indexOf(S.names[S.parents[idx[n]]])); this.off = this.names.map(n => new V3(...S.offsets[idx[n]]));
    this.pose = motion.pose(); this.tmp = motion.pose(); this.kp = motion.pose(); this.from = motion.pose();
    this.gq = this.names.map(() => new Q4()); this.gp = this.names.map(() => new V3());
    this.L1 = this.off[this.B.calf_l].length(); this.L2 = this.off[this.B.foot_l].length(); this.legs = this.L1 + this.L2;
    this.events = []; this.stats = { reach: 0 }; this.box = { x: 22.5, back: -18.5, front: 25.2 }; this.pace = 1; this.may = true; this.strafe = false; this.reset();
  }
  reset(x = 0, z = 0, h = 0) {
    this.p = new V3(x, 0, z); this.v = new V3(); this.acc = new V3(); this.h = h; this.hv = 0; this.phase = 0; this.rate = 0; this.t = 0; this.mode = 'stand'; this.lean = new V3(); this.crouch = 0; this.drop = 0; this.blend = 0; this.blendT = 1;
    this.kick = null; this.pend = null; this.plan = null; this.cut = null; this.hard = 0; this.own = true; this.meet = 0; this.touches = []; this.headYaw = 0; this.headPitch = 0; this.stopping = false; this.dir = new V3(Math.sin(h), 0, Math.cos(h)); this.kv = 1; this.dirAng = 0; this.air = 0; this.free = 0; this.shield = 0; this.rev = false; this.lastTouch = null; this.lastAt = 0; this.want = 0; this.fromLocal = false; this.idleT = 0;
    this.foot = {}; for (const s of 'lr') this.foot[s] = { s, lock: false, pos: new V3(), yaw: h, off: new V3(), offYaw: 0, step: null, out: new V3(), prev: new V3(), aim: 0, aimOff: new V3(), last: new V3(), planted: false, tip: new V3(), heel: new V3(), tipV: new V3() };
    this.idle(this.pose); this.fk(this.pose, this.p, this.h);
    for (const s of 'lr') { const f = this.foot[s]; f.pos.copy(this.gp[this.B['ball_' + s]]); f.pos.y = this.m.ball; f.yaw = this.footYaw(s); f.lock = true; f.out.copy(f.pos); f.last.copy(f.pos); }
    this.solve(0.001);
  }
  footYaw(s) { v1.set(0, 0, 1).applyQuaternion(this.gq[this.B['foot_' + s]]); return Math.atan2(v1.x, v1.z); }
  fk(pose, p, h) {
    q1.setFromAxisAngle(Y, h); v1.copy(pose.r).applyQuaternion(q1);
    for (let i = 0; i < this.names.length; i++) {
      const a = this.parent[i];
      if (a < 0) { this.gq[i].copy(q1).multiply(pose.q[i]); this.gp[i].set(p.x + v1.x, v1.y, p.z + v1.z); }
      else { this.gq[i].copy(this.gq[a]).multiply(pose.q[i]); this.gp[i].copy(this.off[i]).applyQuaternion(this.gq[a]).add(this.gp[a]); }
    }
  }
  sub(i) { for (let k = i + 1; k < this.names.length; k++) { let a = this.parent[k]; while (a > i) a = this.parent[a]; if (a === i) { const p = this.parent[k]; this.gq[k].copy(this.gq[p]).multiply(this.pose.q[k]); this.gp[k].copy(this.off[k]).applyQuaternion(this.gq[p]).add(this.gp[p]); } } }
  get speed() { return Math.hypot(this.v.x, this.v.z); }
  gaitAt(s) { let i = 0; while (i < GAIT.length - 2 && s > GAIT[i + 1][1]) i++; return [GAIT[i][0], GAIT[i + 1][0], smooth(GAIT[i][1], GAIT[i + 1][1], s)]; }
  window(s) { const [a, b, t] = this.gaitAt(this.speed), A = this.m.clips[a].win[s], C = this.m.clips[b].win[s]; return [lerp(A[0], C[0], t), lerp(A[1], C[1], t) - smooth(4.5, 6.7, this.speed) * 0.04]; }
  touchPhase(s) { return s === 'l' ? TOUCH : TOUCH - 0.5; }
  reach(s = this.speed) { return lerp(0.34, 0.5, smooth(0.6, 5, s)) + 0; }

  // ---------- control ----------
  update(dt, input) {
    this.t += dt; this.events.length = 0; const b = this.ball, bx = b.p.x - this.p.x, bz = b.p.z - this.p.z, bd = Math.hypot(bx, bz);
    const mag = Math.min(1, Math.hypot(input.x, input.z)); let want = 0;
    if (mag > 0.12) { v1.set(input.x, 0, input.z).normalize(); this.dir.copy(v1); want = input.walk ? SPEED.walk : input.sprint ? (this.own ? SPEED.dribbleSprint : SPEED.sprint) : input.analog ? lerp(1, SPEED.jog + 0.2, smooth(0.15, 0.9, mag)) : SPEED.jog; want *= this.pace; }
    this.want = want; const rel = Math.hypot(b.v.x - this.v.x, b.v.z - this.v.z);
    const was = this.own; this.own = this.kick || !this.may ? false : b.p.y < 0.45 && (was ? bd < (this.t < this.hard ? 2.4 : 1.9) && rel < (this.t < this.hard ? 9 : 7) : bd < 1.25 && rel < 9 && this.t > (this.free || 0));
    if (this.pend) { this.pend.t -= dt; if (this.pend.t < 0) this.pend = null; else if (!this.kick && (this.own || bd < 2.2) && b.p.y < 0.5) this.startKick(this.pend); }
    if (this.kick) this.runKick(dt); else this.locomote(dt, want);
    this.animate(dt); this.solve(dt); this.contacts(dt);
  }
  // Accelerate so that we arrive at (x,z) with velocity (vx,vz) after T seconds.
  arrive(x, z, vx, vz, T, lim) { T = Math.max(T, 0.07); v1.set(6 * (x - this.p.x) / (T * T) - (4 * this.v.x + 2 * vx) / T, 0, 6 * (z - this.p.z) / (T * T) - (4 * this.v.z + 2 * vz) / T); const l = v1.length(); if (l > lim) v1.multiplyScalar(lim / l); return v1; }
  turn(to, dt, rate) { const e = wrap(to - this.h), s = this.speed, lim = rate || lerp(8.5, 3.4, smooth(1, 6, s)); const w = clamp(e * 9, -lim, lim); this.hv += (w - this.hv) * damp(16, dt); this.h = wrap(this.h + this.hv * dt); return e; }
  move(a, dt) { this.acc.lerp(a, damp(18, dt)); const ox = this.v.x, oz = this.v.z; this.v.x += a.x * dt; this.v.z += a.z * dt; this.p.x += (ox + this.v.x) / 2 * dt; this.p.z += (oz + this.v.z) / 2 * dt; this.p.x = clamp(this.p.x, -this.box.x, this.box.x); this.p.z = clamp(this.p.z, this.box.back, this.box.front); }
  // A sharp change of direction does not wait for the stride: the free foot goes to the ball at once.
  startCut(want) {
    if (this.cut || !want || this.mode !== 'gait' || this.t < this.lastAt + CUT.rest || this.t < (this.cutAt || 0)) return; const b = this.ball, s = this.speed, vb = Math.hypot(b.v.x, b.v.z), to = Math.atan2(this.dir.x, this.dir.z), e = Math.abs(wrap(to - (vb > 1 ? Math.atan2(b.v.x, b.v.z) : this.h)));
    const stuck = this.hard > 0 && this.t < this.hard + 1 && s < 1.2 && vb < 0.9; // checked, but the ball is sitting still: put a foot to it rather than wait for a stride
    if (!stuck && (e < CUT.min || (s < 1.4 && vb < 1.4)) || b.p.y > 0.3 || Math.hypot(b.p.x - this.p.x, b.p.z - this.p.z) > CUT.reach) return; let S = null, d = 9; for (const f of 'lr') { const F = this.foot[f]; if (F.lock || F.step) continue; const g = Math.hypot(b.p.x - F.tip.x, b.p.z - F.tip.z); if (g < d) { d = g; S = f; } }
    if (S && d < CUT.foot) this.cut = { foot: S, t: 0, T: clamp(d / 5.5, 0.08, 0.18), a: to, over: e > 2.1 };
  }
  locomote(dt, want) {
    const b = this.ball, s = this.speed; if (!this.own || !want) this.cut = null; else this.startCut(want);
    if (this.cut) { const c = this.cut; c.t += dt; c.a = Math.atan2(this.dir.x, this.dir.z); this.plan = null; this.stopping = this.rev = false; const vb = Math.hypot(b.v.x, b.v.z), ux = vb > 0.8 ? b.v.x / vb : Math.sin(this.h), uz = vb > 0.8 ? b.v.z / vb : Math.cos(this.h); v1.set(b.v.x + (b.p.x - ux * CUT.near - this.p.x) * 5 - this.v.x, 0, b.v.z + (b.p.z - uz * CUT.near - this.p.z) * 5 - this.v.z).multiplyScalar(12); if (v1.length() > CUT.brake) v1.setLength(CUT.brake); this.move(v1, dt); this.turn(this.h + clamp(wrap(c.a - this.h), -0.9, 0.9), dt, CUT.turn * 0.7); return; }
    if (this.own) {
      const p = this.plan = this.choose(want);
      if (p && this.t < this.hard && p.T > CUT.slow && want) { // just cut: dig in and go after the ball rather than drift round to it
        b.ahead(0.4, v2); const k = 0.4, sx = this.dir.x, sz = this.dir.z; v1.set(((v2.x - sx * CUT.near - this.p.x) / k - this.v.x) * 8, 0, ((v2.z - sz * CUT.near - this.p.z) / k - this.v.z) * 8); if (v1.length() > CUT.lim) v1.setLength(CUT.lim); this.move(v1, dt); this.turn(Math.atan2(sx, sz), dt, CUT.turn); return;
      }
      if (p) {
        const lim = this.t < this.hard ? CUT.lim : lerp(9, 13, smooth(1, 5, s)); this.move(this.arrive(p.x, p.z, p.vx, p.vz, p.T, lim), dt);
        this.turn(Math.atan2(p.dx, p.dz), dt, lerp(CUT.turn, CUT.turn - 3, smooth(2, 6, s))); const c = (want && !this.rev || this.stopping ? Math.max(want * 1.12, 2.2) : Math.min(6.4, Math.hypot(b.v.x, b.v.z) + 1.4)) + 0.2, n = this.speed; if (n > c) this.v.multiplyScalar(lerp(1, c / n, damp(10, dt))); return;
      }
    } else this.plan = null;
    // running free
    let dx = this.dir.x, dz = this.dir.z, target = want;
    const e = wrap(Math.atan2(dx, dz) - this.h);
    if (want > 0) {
      const sharp = smooth(0.9, 1.7, Math.abs(e)) * smooth(1.6, 3, s); target = want * (1 - 0.9 * sharp);
      if (!this.own) { // drift onto a loose ball that is nearly in our path
        const t = 0.35; b.ahead(t, v2); const ax = v2.x - this.p.x - this.v.x * t, az = v2.z - this.p.z - this.v.z * t, d = Math.hypot(ax, az); if (d < 1.6 && d > 0.3 && b.p.y < 0.5 && (ax * dx + az * dz) / d > 0.5 && this.t > (this.free || 0)) { dx = lerp(dx, ax / d, 0.6); dz = lerp(dz, az / d, 0.6); }
      }
      this.turn(Math.atan2(dx, dz), dt);
    } else this.hv *= Math.exp(-12 * dt), this.h = wrap(this.h + this.hv * dt);
    const f = v3.set(Math.sin(this.h), 0, Math.cos(this.h)), vf = this.v.x * f.x + this.v.z * f.z, vl = this.v.x * f.z - this.v.z * f.x;
    const up = lerp(5.2, 1.7, smooth(1, 6.5, vf)), dn = 7.5, af = clamp((target - vf) * 9, -dn, up), al = clamp(-vl * 12, -11, 11);
    this.move(v1.set(f.x * af + f.z * al, 0, f.z * af - f.x * al), dt); this.stopping = want === 0;
  }
  // Pick the next foot/ball meeting: which foot, when, and where the body must be.
  choose(want) {
    const b = this.ball, s = this.speed, back = want > 0 && Math.abs(wrap(Math.atan2(this.dir.x, this.dir.z) - this.h)); this.rev = back > 1.9 && this.t > this.hard && s > (this.rev ? 1.5 : 2.6) && b.v.x * this.dir.x + b.v.z * this.dir.z < 0.3; const W = want > 0 && !this.rev; let dx = this.dir.x, dz = this.dir.z;
    if (!W) { // hold: come to rest with the ball just ahead
      const vb = Math.hypot(b.v.x, b.v.z), stop = b.ahead(9, v2), hx = Math.sin(this.h), hz = Math.cos(this.h);
      if (this.stopping || (s < 1.1 && vb < 1.1)) { this.stopping = true; const x = stop.x - hx * 0.4, z = stop.z - hz * 0.4, d = Math.hypot(x - this.p.x, z - this.p.z); if (vb > 2.4 && d > 1.6) return null; if (d < 0.14 && s < 0.3) { this.v.multiplyScalar(0.8); return { x: this.p.x, z: this.p.z, vx: 0, vz: 0, T: 0.4, dx: hx, dz: hz }; } return { x, z, vx: 0, vz: 0, T: clamp(2 * d / Math.max(s, 0.9), 0.32, 1.2), dx: hx, dz: hz }; }
      dx = hx; dz = hz;
    } else this.stopping = false;
    if (this.mode === 'stand' && !W) return null;
    const rate = Math.max(this.rate, 0.8), rho = this.reach(); let min = W ? this.meet - this.t - 0.22 / rate : (this.lastAt || 0) + 0.28 - this.t; const vb = Math.hypot(b.v.x, b.v.z);
    let best = null, alt = null; const to = Math.atan2(dx, dz), big = W && Math.abs(wrap(to - this.h)) > 0.45, fast = smooth(3.8, 5.2, s) * (big ? 0 : 1), ta = CUT.swing * (1 - fast), tb = CUT.rate * (1 - fast), base = big && vb > 1.2 && s > 1.5 ? Math.atan2(b.v.x, b.v.z) : null, lim = big ? CUT.need : 13; if (big) min = Math.min(min, CUT.wait);
    for (let i = 0; i < 5; i++) for (const f of 'lr') {
      let t = frac(this.touchPhase(f) - this.phase) / rate + i / rate; if (t < 0.012 && this.lastTouch === f) continue;
      if (t < min) continue;
      b.ahead(t, v2);
      // approach direction: turn from the present heading towards the wanted one as far as time allows
      const ang = base === null ? this.h + clamp(wrap(to - this.h), -(ta + t * tb), ta + t * tb) : base + clamp(wrap(to - base), -CUT.lead, CUT.lead), e = base === null ? wrap(ang - this.h) : wrap(to - base), ax = Math.sin(ang), az = Math.cos(ang), side = f === 'l' ? 1 : -1;
      const x = v2.x - ax * rho - az * side * 0.1, z = v2.z - az * rho + ax * side * 0.1;
      const sp = W ? clamp(want, s - 4.5 * t, s + 4.2 * t) * (1 - CUT.into * smooth(0.5, 1.8, Math.abs(e))) : Math.max(1, Math.min(s, vb + 0.4));
      const T = Math.max(t, 0.05), need = Math.hypot(6 * (x - this.p.x) / (T * T) - (4 * this.v.x + 2 * ax * sp) / T, 6 * (z - this.p.z) / (T * T) - (4 * this.v.z + 2 * az * sp) / T);
      const c = { foot: f, T: t, x, z, vx: ax * sp, vz: az * sp, dx: ax, dz: az, need, sp }; if (need < lim || t < 0.16) { if (!best || t < best.T) best = c; } else if (!alt || need + t * 6 < alt.need + alt.T * 6) alt = c;
    }
    return best || alt;
  }
  requestKick(type, power, aim) { this.pend = { type, power, aim, t: type === 'shot' ? 1.4 : 1.4 }; }
  startKick(k) {
    const b = this.ball, clipT = 29 / 60; let best = null;
    const ang = Math.atan2(k.aim.x - b.p.x, k.aim.z - b.p.z);
    for (const s of 'rl') {
      const c = this.m.clips[k.type + (s === 'l' ? '_l' : '')], stance = this.mode === 'stand' || this.foot[s].lock; if (!stance) continue;
      for (let T = 0.38; T <= 0.8; T += 0.03) {
        b.ahead(T, v2); const a = Math.atan2(k.aim.x - v2.x, k.aim.z - v2.z), f = v3.set(c.foot[0], 0, c.foot[2]); const sa = Math.sin(a), ca = Math.cos(a);
        const x = v2.x - sa * (BR + TOE) - (f.x * ca + f.z * sa), z = v2.z - ca * (BR + TOE) - (-f.x * sa + f.z * ca);
        const vm = clamp(this.speed * 0.62, 1.6, 4), need = Math.hypot(6 * (x - this.p.x) / (T * T) - (4 * this.v.x + 2 * sa * vm) / T, 6 * (z - this.p.z) / (T * T) - (4 * this.v.z + 2 * ca * vm) / T), yaw = Math.abs(wrap(a - this.h));
        const cost = need * 0.12 + Math.abs(T - clipT) * 5 + yaw * 0.15 + (yaw / T > 5.5 ? 3 : 0); if (need < 24 && (!best || cost < best.cost)) best = { cost, s, T, vm };
      }
    }
    if (!best || (best.cost > 2.6 && k.t > 0.35)) return; // keep running until a good approach exists
    const name = k.type + (best.s === 'l' ? '_l' : ''), c = this.m.clips[name], f0 = c.contactFrame - 29.5;
    this.kick = { ...k, name, clip: c, foot: best.s, T: best.T, f: f0, play: 29.5 / 60 / best.T, hit: false, vm: best.vm, age: 0, carry: new V3(), ang };
    this.pend = null; this.plan = null; this.startBlend(0.17); this.mode = 'kick'; this.events.push({ type: 'windup' });
  }
  startBlend(t) { this.from.r.copy(this.pose.r); this.from.q.forEach((q, i) => q.copy(this.pose.q[i])); this.fromLocal = true; this.blend = 0; this.blendT = t; }
  clipRoot(c, f, out) { const i = clamp(Math.floor(f), 0, c.n - 2), t = clamp(f - i, 0, 1); return out.set(lerp(c.r[i * 3], c.r[i * 3 + 3], t), 0, lerp(c.r[i * 3 + 2], c.r[i * 3 + 5], t)); }
  clipYaw(c, f) { const i = clamp(Math.round(f), 0, c.n - 1) * this.names.length * 4, q = c.q; q2.set(q[i], q[i + 1], q[i + 2], q[i + 3]); v1.set(0, 0, 1).applyQuaternion(q2); return Math.atan2(v1.x, v1.z); }
  runKick(dt) {
    const k = this.kick, c = k.clip, b = this.ball; k.age += dt; this.clipRoot(c, k.f, v4);
    if (!k.hit) {
      const T = k.T - k.age; b.ahead(Math.max(0, T), v2); const a = Math.atan2(k.aim.x - v2.x, k.aim.z - v2.z), sa = Math.sin(a), ca = Math.cos(a); k.ang = a;
      const fx = c.foot[0], fz = c.foot[2], x = v2.x - sa * (BR + TOE) - (fx * ca + fz * sa), z = v2.z - ca * (BR + TOE) - (-fx * sa + fz * ca);
      this.move(this.arrive(x, z, sa * k.vm, ca * k.vm, T, 26), dt); if (this.speed > 7.5) this.v.multiplyScalar(7.5 / this.speed); const e = wrap(a - this.h); this.h = wrap(this.h + e * Math.min(1, dt / Math.max(T * 0.62, dt))); this.hv = 0;
      k.f += dt * 60 * k.play; k.left = T; k.point = (k.point || new V3()).copy(v2);
      if (T - dt <= 0) { k.f = c.contactFrame; k.ready = true; }
    } else {
      const f = k.f + dt * 60; this.clipRoot(c, f, v3); v3.sub(v4); const sa = Math.sin(this.h), ca = Math.cos(this.h), dx = v3.x * ca + v3.z * sa, dz = -v3.x * sa + v3.z * ca;
      if (!k.c0) { k.c0 = true; k.carry.set(this.v.x - dx / dt, 0, this.v.z - dz / dt); } k.carry.multiplyScalar(Math.exp(-5 * dt));
      const nx = dx / dt + k.carry.x, nz = dz / dt + k.carry.z; v1.set((nx - this.v.x) / dt, 0, (nz - this.v.z) / dt); if (v1.length() > 30) v1.setLength(30); this.acc.lerp(v1, damp(6, dt)); this.v.set(nx, 0, nz); this.p.x += nx * dt; this.p.z += nz * dt; this.p.x = clamp(this.p.x, -this.box.x, this.box.x); this.p.z = clamp(this.p.z, this.box.back, this.box.front); k.f = f;
      const yw = this.clipYaw(c, k.f); if (k.yw0 === undefined) k.yw0 = this.clipYaw(c, c.contactFrame + 9); if (k.f > c.contactFrame + 9) { const d = wrap(yw - k.yw0); this.h = wrap(this.h - (d - (k.ywd || 0)) * 0.85); k.ywd = d; }
      const since = k.f - c.contactFrame, end = k.type === 'shot' ? (this.want ? 34 : 50) : (this.want ? 18 : 38), other = this.foot[k.foot === 'l' ? 'r' : 'l'];
      if (since > end || k.f > c.n - 3) this.endKick(k.foot);
    }
  }
  endKick(foot) {
    this.kick = null; this.startBlend(0.22); this.mode = this.want > 0 || this.speed > 0.7 ? 'gait' : 'stand'; const w = this.window(foot); this.phase = this.foot[foot].lock ? frac(w[0] + 0.04) : frac(this.window(foot)[0] - 0.12); this.dirAng = 0;
    if (this.mode === 'stand') for (const s of 'lr') if (!this.foot[s].lock) this.beginStep(s);
  }

  // ---------- animation ----------
  animate(dt) {
    const s = this.speed, m = this.m;
    if (this.mode === 'stand' && (this.want > 0 || s > 0.55) && !this.kick) this.startGait();
    if (this.mode === 'gait' && s < 0.32 && !this.want) { this.mode = 'stand'; this.startBlend(0.3); for (const f of 'lr') if (!this.foot[f].lock) this.beginStep(f); }
    if (this.kick) m.sample(this.kick.name, this.kick.f, false, this.pose);
    else if (this.mode === 'stand') { this.idle(this.pose); this.rate = 0; }
    else {
      const [a, b, t] = this.gaitAt(s), A = m.clips[a], C = m.clips[b], natural = lerp(A.stride, C.stride, t), want = table(STRIDE, s) * (this.strafe ? 0.7 : 1);
      this.rate = Math.max(s / want, 0.82); this.phase = frac(this.phase + this.rate * dt); this.kv = s / this.rate / natural;
      m.phase(a, this.phase, this.pose); m.mix(this.pose, m.phase(b, this.phase, this.tmp), t);
      const still = 1 - smooth(0.15, 0.9, s); if (still > 0) m.mix(this.pose, this.idle(this.tmp), still * 0.8);
      const e = s > 0.3 ? wrap(Math.atan2(this.v.x, this.v.z) - this.h) : 0; this.dirAng = this.strafe ? wrap(this.dirAng + wrap(e - this.dirAng) * damp(12, dt)) : this.dirAng + (clamp(e, -1.7, 1.7) - this.dirAng) * damp(12, dt);
    }
    if (this.blend < 1 && this.fromLocal) { this.blend = Math.min(1, this.blend + dt / this.blendT); const t = 1 - smooth(0, 1, this.blend); for (let i = 0; i < this.pose.q.length; i++) this.pose.q[i].slerp(this.from.q[i], t); this.pose.r.lerp(this.from.r, t); }
  }
  idle(out) { const c = this.m.clips.idle, a = -0.085; this.m.sample('idle', this.t / c.dur * c.n, true, out); q2.setFromAxisAngle(v3.set(1, 0, 0), a); out.q[0].premultiply(q2); out.r.applyQuaternion(q2); return out; }
  startGait() {
    this.mode = 'gait'; this.startBlend(0.2); const L = this.foot.l.last, Rr = this.foot.r.last, d = this.dir, back = (L.x - Rr.x) * d.x + (L.z - Rr.z) * d.z, swing = back < 0 ? 'l' : 'r';
    this.phase = frac(this.window(swing)[1] + 0.01); for (const s of 'lr') this.foot[s].step = null;
  }
  beginStep(s) { const f = this.foot[s]; f.lock = false; f.step = { t: 0, d: 0.3, from: f.last.clone(), yaw: f.curYaw ?? f.yaw }; f.off.set(0, 0, 0); f.offYaw = 0; }
  contactNow(s) {
    if (this.kick) { const a = this.kick.clip.contact[s], i = clamp(Math.round(this.kick.f), 0, a.length - 1); return !!a[i] && this.blend > 0.4 || (this.foot[s].lock && this.blend < 0.4 && !!a[i]); }
    const [a, b] = this.window(s), w = frac(this.phase - a); return w < b - a;
  }
  solve(dt) {
    const B = this.B, m = this.m, s = this.speed; this.fk(this.pose, this.p, this.h); const root = this.gp[0].clone();
    // --- desired feet from the un-leaned pose, stride-warped to the real speed and direction
    const want = {};
    for (const S of 'lr') {
      const f = this.foot[S], bi = B['ball_' + S], fi = B['foot_' + S], P = v1.copy(this.gp[bi]).clone(), yaw = this.footYaw(S), F = this.gq[fi].clone();
      if (this.mode === 'gait') {
        const hx = Math.sin(this.h), hz = Math.cos(this.h); let rx = P.x - root.x, rz = P.z - root.z, fw = rx * hx + rz * hz, lt = rx * hz - rz * hx;
        fw *= lerp(1, this.kv, 0.96); const c = Math.cos(this.dirAng), n = Math.sin(this.dirAng), f2 = fw * c, l2 = lt + fw * n; P.x = root.x + hx * f2 + hz * l2; P.z = root.z + hz * f2 - hx * l2;
      }
      P.y = Math.max(P.y, m.ball); want[S] = { P, yaw, F };
      const planted = this.mode === 'stand' ? !f.step : this.contactNow(S); if (!planted) f.held = false;
      if (this.mode === 'stand') {
        if (!f.step && !f.lock) { f.lock = true; f.pos.copy(f.last); f.pos.y = m.ball; f.yaw = f.curYaw ?? yaw; }
        const o = this.foot[S === 'l' ? 'r' : 'l'], d = Math.hypot(P.x - f.pos.x, P.z - f.pos.z), dy = Math.abs(wrap(yaw - f.yaw));
        if (f.lock && !o.step && (d > 0.13 || dy > 0.42) && (d * 2 + dy > (o.need || 0))) this.beginStep(S); f.need = f.lock ? d * 2 + dy : 0;
      } else if (planted && !f.lock && !f.held) { f.lock = true; f.pos.copy(f.last); f.yaw = f.curYaw ?? yaw; f.age = 0; f.y0 = f.last.y; if (f.cutAim) { f.cutAim = false; f.aimW = 0; } this.events.push({ type: 'step', foot: S, x: f.pos.x, z: f.pos.z, s }); }
      else if (f.lock && (!planted || (f.over || 0) > 0.018)) { f.held = planted; f.lock = false; f.off.copy(f.last).sub(P); f.offYaw = wrap((f.curYaw ?? f.yaw) - yaw); }
    }
    for (const S of 'lr') {
      const f = this.foot[S], w = want[S]; let yaw;
      if (f.step) {
        const st = f.step; st.t += dt; const u = smooth(0, 1, st.t / st.d); v1.copy(st.from).lerp(w.P, u); v1.y = lerp(st.from.y, m.ball, u) + Math.sin(Math.PI * clamp(st.t / st.d, 0, 1)) * 0.06; f.out.copy(v1); yaw = st.yaw + wrap(w.yaw - st.yaw) * u;
        if (st.t >= st.d) { f.step = null; f.lock = true; f.pos.copy(f.out); f.pos.y = m.ball; f.yaw = yaw; f.age = 1; }
      } else if (f.lock) { f.age = (f.age || 0) + dt; const u = damp(28, dt); f.y0 = lerp(f.y0 ?? m.ball, Math.max(m.ball, this.mode === 'stand' ? m.ball : m.ball), u); f.out.set(f.pos.x, f.y0, f.pos.z); yaw = f.yaw; }
      else { const k = Math.exp(-(this.kick ? 13 : 11) * dt); f.off.multiplyScalar(k); f.offYaw *= k; f.out.copy(w.P).add(f.off); if (f.held) f.out.y += 0.035; yaw = w.yaw + f.offYaw; f.y0 = undefined; }
      // reach for the ball
      this.aimFoot(S, f, dt); f.out.y = Math.max(f.out.y, m.ball);
      f.F = q2.setFromAxisAngle(Y, wrap(yaw - w.yaw)).multiply(w.F).clone(); f.curYaw = yaw; f.planted = f.lock; v2.copy(this.off[B['ball_' + S]]).applyQuaternion(f.F); const up = m.ball - v2.y, flat = (this.mode === 'stand' && !f.step ? 1 : f.lock ? smooth(0.15, 0.108, up) : 0); f.flat = (f.flat || 0) + (flat - (f.flat || 0)) * damp(22, dt); if (f.flat > 0.01) f.F.slerp(q2.setFromAxisAngle(Y, yaw), f.flat);
    }
    // --- lean the body into acceleration while the feet stay down
    const kf = this.kick ? 0.25 : 1, hx = Math.sin(this.h), hz = Math.cos(this.h), af = this.acc.x * hx + this.acc.z * hz, al = this.acc.x * hz - this.acc.z * hx;
    const lf = (clamp(af * 0.055, -0.27, 0.24) + 0.10 * smooth(3, 6.2, s)) * kf, ll = clamp(al * 0.062, -0.42, 0.42) * kf * smooth(0.4, 2, s); v2.set(hx * lf + hz * ll, 0, hz * lf - hx * ll); this.lean.lerp(v2, damp(9, dt));
    const L = this.lean.length(), brake = smooth(1.5, 6.5, -af) * smooth(0.5, 2, s) * kf, cut = smooth(4, 11, Math.abs(al)) * smooth(1, 3, s) * kf; this.crouch += (0.075 * brake + 0.06 * cut - this.crouch) * damp(8, dt);
    this.fk(this.pose, this.p, this.h);
    if (L > 1e-4) {
      q3.setFromAxisAngle(v3.set(this.lean.z / L, 0, -this.lean.x / L), L); const P = this.gp[0]; v1.set(P.x - this.p.x, P.y, P.z - this.p.z).applyQuaternion(q3); P.x = lerp(P.x, this.p.x + v1.x, 0.72); P.z = lerp(P.z, this.p.z + v1.z, 0.72); P.y = lerp(P.y, v1.y, 0.8);
      this.gq[0].premultiply(q3);
    }
    this.gp[0].y -= this.crouch; this.sub(0);
    // --- lower the hips if a planted leg would overstretch
    const max = this.legs * 0.992; let need = 0;
    for (const S of 'lr') { const f = this.foot[S]; f.ank = (f.ank || new V3()).copy(this.off[B['ball_' + S]]).applyQuaternion(f.F).negate().add(f.out); if (f.ank.y < m.ankle - 0.004) f.ank.y = m.ankle - 0.004; const H = this.gp[B['thigh_' + S]], dx = H.x - f.ank.x, dz = H.z - f.ank.z, h2 = dx * dx + dz * dz, ok = Math.sqrt(Math.max(0.05, max * max - h2)); if (f.lock || f.step) need = Math.max(need, H.y - f.ank.y - ok); }
    need = clamp(need, 0, 0.2); this.drop = need > this.drop ? lerp(this.drop, need, damp(45, dt)) : lerp(this.drop, need, damp(9, dt)); if (this.drop < need - 0.02) this.drop = need - 0.02; this.gp[0].y -= this.drop; this.sub(0);
    // --- upper body: twist into turns, eyes on the ball or target
    this.arms(kf); const twist = clamp(this.hv * 0.045, -0.22, 0.22) * kf; const sp = B.spine_02; this.pose.q[sp].premultiply(q2.setFromAxisAngle(Y, twist)); this.look(dt); this.sub(B.spine_01);
    for (const S of 'lr') this.leg(S, dt);
  }
  // Runners carry the elbows back and swing the arms against the legs; add what the slower capture lacks.
  arms(kf) {
    const B = this.B, g = this.mode === 'gait' ? smooth(1.8, 6, this.speed) * kf : 0; this.armW = (this.armW || 0) + (g - (this.armW || 0)) * 0.12; const w = this.armW; if (w < 0.01) return; const c = Math.cos((this.phase - 0.03) * 2 * Math.PI);
    for (const [s, sg] of [['l', -1], ['r', 1]]) { const f = c * sg; this.pose.q[B['upperarm_' + s]].premultiply(q2.setFromAxisAngle(v3.set(1, 0, 0), (0.34 - 0.40 * f) * w)); this.pose.q[B['lowerarm_' + s]].premultiply(q2.setFromAxisAngle(v3.set(1, 0, 0), (-0.22 - 0.16 * f) * w)); }
  }
  look(dt) {
    const B = this.B, b = this.ball, hd = this.gp[B.head], ex = b.p.x - hd.x, ez = b.p.z - hd.z, d = Math.hypot(ex, ez); let y = clamp(wrap(Math.atan2(ex, ez) - this.h), -1, 1) * 0.55, p = clamp(Math.atan2(hd.y - b.p.y, d) - 0.12, -0.2, 0.62) * 0.6;
    if (!this.kick && this.speed < 0.6 && !this.want) { const g = smooth(-0.2, 0.7, Math.sin(this.t * 0.55)); p = lerp(-0.22, p * 0.45, g); y *= g; }
    if (this.kick) { p = this.kick.hit ? -0.38 : -0.16; y *= this.kick.hit ? 0.3 : 0.5; } else if (this.own && this.speed > 1.2) { const up = 0.5 + 0.5 * Math.sin(this.t * 1.7); p *= 0.45 + 0.4 * up; if (this.want) y = lerp(y, clamp(wrap(Math.atan2(this.dir.x, this.dir.z) - this.h), -0.9, 0.9) * 0.7, 0.7); }
    this.headYaw += (y - this.headYaw) * damp(7, dt); this.headPitch += (p - this.headPitch) * damp(6, dt);
    const roll = clamp((this.lean.x * Math.cos(this.h) - this.lean.z * Math.sin(this.h)) * 0.6, -0.25, 0.25);
    for (const [n, w] of [['neck_01', 0.4], ['head', 0.6]]) this.pose.q[B[n]].premultiply(q2.setFromAxisAngle(v3.set(0, 0, 1), roll * w)).premultiply(q2.setFromAxisAngle(v3.set(1, 0, 0), this.headPitch * w)).premultiply(q2.setFromAxisAngle(Y, this.headYaw * w));
  }
  aimFoot(S, f, dt) {
    const k = this.kick, p = this.plan, b = this.ball; let w = 0;
    if (k && k.foot === S) {
      const T = k.hit ? 0 : k.left ?? k.T; if (!k.hit) { w = smooth(0.13, 0.01, T); if (w > 0) { v2.copy(k.point); v3.set(k.aim.x - v2.x, 0, k.aim.z - v2.z).normalize(); v4.set(v2.x - v3.x * (BR + TOE), Math.max(this.m.ball, k.type === 'shot' ? 0.07 : 0.08), v2.z - v3.z * (BR + TOE)); f.aimOff.copy(v4).sub(f.out); } }
      else { f.aimOff.multiplyScalar(Math.exp(-11 * dt)); f.out.add(f.aimOff); return; }
    } else if (this.cut && this.cut.foot === S) { // side of the boot behind the ball, or the sole on top to drag it back
      const c = this.cut, back = c.over ? 0.02 : BR + TOE - 0.02; w = smooth(0, c.T, c.t + dt); f.lock = false; f.held = f.cutAim = true; v4.set(b.p.x - Math.sin(c.a) * back, c.over ? BR * 2 + 0.03 : 0.075, b.p.z - Math.cos(c.a) * back); f.aimOff.copy(v4).sub(f.out); const d = f.aimOff.length(); if (d > 0.55) f.aimOff.multiplyScalar(0.55 / d);
    } else if (p && p.foot === S && !f.lock && !f.step && p.T < 0.17) {
      w = smooth(0.17, 0.012, p.T); b.ahead(p.T, v2); const l = this.strikeDir(v3); v4.set(v2.x - l.x * (BR + TOE), 0.068, v2.z - l.z * (BR + TOE)); f.aimOff.copy(v4).sub(f.out); const d = f.aimOff.length(); if (d > 0.34) f.aimOff.multiplyScalar(0.34 / d);
    } else if (f.aimW > 0.001) { const o = f.aimW; f.aimW *= Math.exp(-13 * dt); f.aimOff.multiplyScalar(f.aimW / o); f.out.add(f.aimOff); if (f.lock) { f.pos.x = f.out.x; f.pos.z = f.out.z; f.aimW = 0; } return; }
    if (w > 0) { f.aimOff.multiplyScalar(w); f.out.add(f.aimOff); f.aimW = 1; }
  }
  strikeDir(o) { const e = clamp(wrap(Math.atan2(this.dir.x, this.dir.z) - this.h), -0.7, 0.7) * (this.want ? 0.6 : 0), a = this.h + e; return o.set(Math.sin(a), 0, Math.cos(a)); }
  leg(S, dt) {
    const B = this.B, f = this.foot[S], ti = B['thigh_' + S], ci = B['calf_' + S], fi = B['foot_' + S], bi = B['ball_' + S], H = this.gp[ti], K = this.gp[ci], A = this.gp[fi], T = f.ank;
    const d0 = H.distanceTo(T), d = clamp(d0, 0.25, this.legs * 0.9985); f.over = d0 - this.legs * 0.9985; if (f.lock && d0 > d) this.stats.reach = Math.max(this.stats.reach, d0 - d); if (d0 > d) T.sub(H).multiplyScalar(d / d0).add(H);
    // knee: set the bend for the distance, keeping the captured knee direction
    const ka = v1.copy(H).sub(K), kb = v2.copy(A).sub(K), cur = Math.acos(clamp(ka.dot(kb) / (this.L1 * this.L2), -1, 1)), tgt = Math.acos(clamp((this.L1 ** 2 + this.L2 ** 2 - d * d) / (2 * this.L1 * this.L2), -1, 1)); const ax = v3.copy(ka).cross(kb), lat = v4.set(1, 0, 0).applyQuaternion(this.gq[ti]);
    if (ax.lengthSq() < 1e-6 || cur > 3.02) { ax.copy(lat).multiplyScalar(-1); if (v4.copy(ka).cross(kb).dot(ax) < 0 && cur < 3.02) ax.negate(); } ax.normalize();
    q1.setFromAxisAngle(ax, tgt - cur); this.gq[ci].premultiply(q1); A.copy(K).add(kb.applyQuaternion(q1));
    q1.setFromUnitVectors(v1.copy(A).sub(H).normalize(), v2.copy(T).sub(H).normalize()); this.gq[ti].premultiply(q1); this.gq[ci].premultiply(q1); K.sub(H).applyQuaternion(q1).add(H); A.copy(this.off[fi]).applyQuaternion(this.gq[ci]).add(K);
    this.gq[fi].copy(f.F); const J = this.gp[bi].copy(this.off[bi]).applyQuaternion(f.F).add(A);
    // toes flatten on the ground while the heel peels off
    this.gq[bi].copy(f.F).multiply(this.pose.q[bi]); const low = smooth(0.075, 0.04, J.y); if (low > 0) this.gq[bi].slerp(q2.setFromAxisAngle(Y, f.curYaw), low);
    f.last.copy(J); const px = f.tip.x, py = f.tip.y, pz = f.tip.z; f.tip.set(0, 0.012, TOE - 0.05).applyQuaternion(this.gq[bi]).add(J); f.heel.set(0, -0.045, -0.02).applyQuaternion(f.F).add(A); if (dt > 0) f.tipV.set((f.tip.x - px) / dt, (f.tip.y - py) / dt, (f.tip.z - pz) / dt);
    for (const i of [ti, ci, fi, bi]) this.pose.q[i].copy(q1.copy(this.gq[this.parent[i]]).invert()).multiply(this.gq[i]);
  }

  // ---------- ball contact ----------
  clear(f, g) { const b = this.ball, dx = b.p.x - f.tip.x, dz = b.p.z - f.tip.z, l = Math.hypot(dx, dz) || 1; b.p.x -= dx / l * g; b.p.z -= dz / l * g; }
  gap(f) { return Math.hypot(this.ball.p.x - f.tip.x, this.ball.p.y - f.tip.y, this.ball.p.z - f.tip.z) - BR - 0.05; }
  contacts(dt) {
    const b = this.ball, k = this.kick, p = this.plan;
    if (k && !k.hit && !k.ready && k.left < 0.07 && this.gap(this.foot[k.foot]) < 0.004) { k.ready = true; k.f = k.clip.contactFrame - 1; }
    if (k && k.ready && !k.hit) {
      const f = this.foot[k.foot], g = this.gap(f); k.hit = true; k.gap = g; if (g < 0) this.clear(f, g); const P = b.p, aim = k.aim, d = Math.hypot(aim.x - P.x, aim.z - P.z), a = k.ang;
      if (g < 0.2 && P.y < 0.6) {
        if (k.launch) k.launch(b, a, k); else if (k.type === 'shot') { const v = lerp(17, 30, k.power), el = lerp(0.10, 0.23, k.power) + (k.lift || 0), curl = k.curl || 0; b.strike(v1.set(Math.sin(a - curl * 0.12) * Math.cos(el) * v, Math.sin(el) * v, Math.cos(a - curl * 0.12) * Math.cos(el) * v), v2.set(-Math.cos(a) * 9, curl * -46, Math.sin(a) * 9)); }
        else { const v = clamp(Math.sqrt(16 + 2 * ROLL * d) * (1 + d * 0.012), 6, 17); b.strike(v1.set(Math.sin(a) * v, 0.35, Math.cos(a) * v), v2.set(Math.cos(a) * v * 5, 0, -Math.sin(a) * v * 5)); }
        this.events.push({ type: k.type, foot: k.foot, gap: g, v: b.v.length(), footV: f.tipV.length() }); this.free = this.t + 0.55; this.own = false;
      } else this.events.push({ type: 'miss', gap: g });
      return;
    }
    if (this.cut && this.own) {
      const c = this.cut, f = this.foot[c.foot], g = this.gap(f); if (c.t >= c.T * 0.7 && g < 0.03 || c.t >= c.T && g < 0.12) { this.cut = null; f.held = false; if (g < 0 && !c.over) this.clear(f, g); this.touch(f, null, g, c); } else if (c.t > c.T + 0.08) { this.cut = null; this.cutAt = this.t + 0.08; } return;
    }
    if (p && p.foot && this.own && p.T < 0.1) {
      const f = this.foot[p.foot], g = this.gap(f);
      if (g < 0) this.clear(f, g); if (g < 0.006 || (p.T - dt <= 0.004 && g < 0.075)) { this.touch(f, p, g); return; }
    }
    // unscheduled contact: boots are solid
    if (this.t < (this.shield || 0)) return;
    for (const S of 'lr') { if (k && S === k.foot && !k.hit) continue; const f = this.foot[S]; for (const c of [f.tip, f.heel]) {
      const dx = b.p.x - c.x, dy = b.p.y - c.y, dz = b.p.z - c.z, d = Math.hypot(dx, dy, dz), r = BR + 0.05; if (d >= r || d < 1e-5) continue;
      const nx = dx / d, nz = dz / d, V = f.lock || (this.stopping && this.own) ? v1.set(0, 0, 0) : v1.copy(f.tipV); if (this.stopping && this.own) { b.v.x *= 0.8; b.v.z *= 0.8; } const lim = this.own ? this.speed + 0.2 : 7; if (V.length() > lim) V.setLength(lim); const vn = (b.v.x - V.x) * nx + (b.v.z - V.z) * nz; b.p.x += nx * (r - d); b.p.z += nz * (r - d); if (vn < 0) { b.v.x -= vn * 1.12 * nx; b.v.z -= vn * 1.12 * nz; if (vn < (this.speed < 1.8 ? -1.2 : 0)) { b.v.x *= 0.75; b.v.z *= 0.75; } if (vn < -2) this.events.push({ type: 'trap', foot: S, e: -vn }); }
    } }
  }
  touch(f, p, g, cut) {
    const b = this.ball, s = this.speed, rate = Math.max(this.rate, 0.8), rev = !cut && this.t > this.hard && this.want > 0 && s > 2.2 && Math.abs(wrap(Math.atan2(this.dir.x, this.dir.z) - this.h)) > 1.9, W = this.want > 0 && !rev; let v, a;
    if (W) {
      const maxT = cut ? 3.2 : lerp(2.6, CUT.fast, smooth(1.5, 6.5, s)); a = this.h + clamp(wrap(Math.atan2(this.dir.x, this.dir.z) - this.h), -maxT, maxT); const e = Math.abs(wrap(a - this.h));
      let n = s > 5 && e < 0.3 ? 3 : 1, sp = clamp(this.want, s - 4 * 0.5 / rate, s + 3.4 * n * 0.5 / rate) * (1 - CUT.out * smooth(0.4, 1.8, e)); if (e > 0.35) n = Math.max(1, Math.min(3, Math.round(Math.hypot(Math.sin(a) * sp - this.v.x, Math.cos(a) * sp - this.v.z) / CUT.push * rate * 2 + 0.2))); const t = n * 0.5 / rate, side = (n % 2 ? (f.s === 'l' ? -1 : 1) : (f.s === 'l' ? 1 : -1)), rho = this.reach(sp), dx = Math.sin(a), dz = Math.cos(a);
      const rx = this.p.x + (this.v.x + dx * sp) / 2 * t, rz = this.p.z + (this.v.z + dz * sp) / 2 * t, tx = rx + dx * rho + dz * side * 0.1 - b.p.x, tz = rz + dz * rho - dx * side * 0.1 - b.p.z, d = Math.hypot(tx, tz); v = Ball.pace(d, t); v1.set(tx / d * v, s > 4.8 ? 0.45 : 0.12, tz / d * v);
      if (cut) { // stay near the player's own momentum: at speed a reversal first kills the ball, and the next touch takes it back
        const go = Math.atan2(this.v.x, this.v.z), m = Math.abs(wrap(a - go)), er = lerp(CUT.err, CUT.err2, smooth(3, 6, s)); if (m > CUT.back && s > 3.6) { v = s * CUT.kill; v1.set(Math.sin(go) * v, 0, Math.cos(go) * v); cut.kill = true; }
        else { const q = a + clamp(wrap(Math.atan2(v1.x, v1.z) - a), -er, er); v = clamp(v, 1.4, lerp(4.2, CUT.vmin, smooth(0.7, CUT.sm, m) * smooth(2.2, 5.5, s))); v1.set(Math.sin(q) * v, 0.12, Math.cos(q) * v); }
        this.hard = this.t + 0.7;
      }
      this.meet = this.t + t;
    } else { a = this.h; const d = s < 1.2 ? 0.02 : s * s / (2 * (rev ? CUT.stop : 4.2)) + (rev ? -0.1 : -0.2); const brake = !rev && s > 3; v = brake ? s * 0.65 : Ball.settle(d); v1.set(Math.sin(a) * v, 0, Math.cos(a) * v); this.stopping = !brake; this.meet = 0; }
    b.strike(v1, v2.set(v1.z / BR * 0.9, 0, -v1.x / BR * 0.9)); this.lastTouch = f.s; this.lastAt = this.t; this.shield = this.t + (cut?.over && !cut.kill ? 0.4 : W ? 0.14 : 0.26); const T = { type: 'touch', cut: !!cut, foot: f.s, gap: g, t: this.t, s, v }; this.touches.push(T); if (this.touches.length > 60) this.touches.shift(); this.events.push(T); this.plan = null;
  }
}

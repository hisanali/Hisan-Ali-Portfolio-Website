// Movement: captured clips chained by foot phase, inertial transitions, planted feet, and steps that look for ground.
// No renderer in here, so the tests can run the same code in Node.
import { height, normal, foothold, onStairs, collide, STAIR } from './ground.js';
import { qmul, qrot, qconj, qnlerp, qyaw, qto, qexp, qlog, wrap, clamp, smooth, qaxis } from './math.js';

const MIRROR = { L: 'R', R: 'L' };
export const PACE = { walk: 1.4, jog: 2.75, sprint: 5.7 };
const LOOPS = ['walkSlow', 'walk', 'walkFast', 'jog', 'run', 'sprint'];

export function decodeMotion(pack) {
  const H = pack.head, nb = H.bones.length, clips = {};
  for (const [k, c] of Object.entries(H.clips)) {
    const w = nb * 4 + 6, d = pack.i16(c.n, w), q = new Float32Array(c.n * nb * 4), pel = new Float32Array(c.n * 3), root = new Float32Array(c.n * 3);
    for (let f = 0; f < c.n; f++) {
      for (let i = 0; i < nb * 4; i++) q[f * nb * 4 + i] = d[f * w + i] / 32767;
      for (let i = 0; i < 3; i++) { pel[f * 3 + i] = d[f * w + nb * 4 + i] / 1e4; root[f * 3 + i] = d[f * w + nb * 4 + 3 + i] / (i < 2 ? 5e3 : 1e4); }
    }
    clips[k] = { ...c, name: k, q, pel, root, ct: c.ct && Array.from(c.ct, x => +x) };
    if (c.kind === 'loop') clips[k].speed = c.stride / (c.n - 1) * 30;
  }
  return { bones: H.bones, fingers: H.fingers, hands: H.hands, clips };
}

export class Mover {
  /** rig: { bones, par, pos, rot } from the hero pack */
  constructor(motion, rig) {
    this.m = motion; this.clips = motion.clips; this.rig = rig;
    const B = this.B = motion.bones, idx = this.ix = Object.fromEntries(B.map((b, i) => [b, i]));
    this.par = B.map(b => { let p = rig.par[rig.bones.indexOf(b)]; return p < 0 ? -1 : idx[rig.bones[p]]; });
    this.off = B.map(b => rig.pos[rig.bones.indexOf(b)]);
    this.legs = ['L', 'R'].map(s => ({ th: idx[s + 'Thigh'], ca: idx[s + 'Calf'], ft: idx[s + 'Foot'], to: idx[s + 'Toe0'], l1: Math.hypot(...this.off[idx[s + 'Calf']]), l2: Math.hypot(...this.off[idx[s + 'Foot']]) }));
    { const W = []; rig.bones.forEach((b, i) => { W[i] = rig.par[i] < 0 ? rig.rot[i] : qmul(W[rig.par[i]], rig.rot[i]); }); for (const L of this.legs) { const f = qconj(W[rig.bones.indexOf(B[L.ft])]), t = qconj(W[rig.bones.indexOf(B[L.to])]), sx = L === this.legs[0] ? 1 : -1; L.heel = [-.022, .022].map(o => qrot(f, [sx * .008 + o, -.103, -.073])); L.tip = [-.03, .03].map(o => qrot(t, [sx * -.004 + o, .004, .078])); }
      for (const L of this.legs) L.front = Math.sign(qrot(W[rig.bones.indexOf(B[L.th])], [0, 1, 0])[2]); }
    const n = B.length; this.n = n;
    this.q = new Float32Array(n * 4); this.pel = new Float32Array(3); this.prevQ = new Float32Array(n * 4); this.prevP = new Float32Array(3);
    this.lastQ = new Float32Array(n * 4); this.lastP = new Float32Array(3);
    this.oq = new Float32Array(n * 3); this.vq = new Float32Array(n * 3); this.op = new Float32Array(3); this.vp = new Float32Array(3);
    this.tq = new Float32Array(n * 4); this.tp = new Float32Array(3);
    this.wq = B.map(() => [0, 0, 0, 1]); this.wp = B.map(() => [0, 0, 0]); this.lq = B.map(() => [0, 0, 0, 1]);
    this.feet = [0, 1].map(() => ({ lock: false, x: 0, z: 0, yaw: 0, ox: 0, oz: 0, h: 0, h0: 0, h1: 0, sx: 0, sz: 0, T: .3, cx: 0, cz: 0, out: [0, 0, 0], tilt: [0, 0, 0, 1], slip: 0, w: 1 }));
    this.reset(0, 0, 0);
  }
  reset(x, z, yaw) {
    Object.assign(this, { x, z, yaw, y: height(x, z), vy: 0, speed: 0, yawRate: 0, phase: .69, mode: 'idle', clip: this.clips.idle, f: 0, rate: 1, warp: 1, lean: 0, pitch: 0, drop: 0, effort: 0, breath: 0, t: 0, still: 0, look: 0, lookPitch: 0, vx: 0, vz: 0, stairK: 0, acc: 0, fresh: true });
    this.oq.fill(0); this.vq.fill(0); this.op.fill(0); this.vp.fill(0);
    for (const f of this.feet) Object.assign(f, { lock: false, ox: 0, oz: 0, h: this.y, h0: this.y, h1: this.y, cx: 0, cz: 0, gx: 0, gz: 0, pick: null, w: 1 });
    this.update(1 / 60, null); this.fresh = false;
  }
  // ---- clips
  sample(c, f, q, p) {
    const last = c.n - 1, loop = c.kind === 'loop' || c.kind === 'idle'; f = loop ? ((f % last) + last) % last : clamp(f, 0, last);
    const a = Math.min(Math.floor(f), last - 1), t = f - a, w = this.n * 4, A = a * w, D = A + w;
    for (let i = 0; i < this.n; i++) { const k = i * 4; qnlerp(q, k, c.q, A + k, c.q, D + k, t); }
    for (let i = 0; i < 3; i++) p[i] = c.pel[a * 3 + i] * (1 - t) + c.pel[a * 3 + 3 + i] * t;
  }
  contact(c, f, j) {
    if (!c.ct) return 1; const last = c.n - 1; f = c.kind === 'loop' ? ((f % last) + last) % last : clamp(f, 0, last);
    const a = Math.floor(f), b = c.kind === 'loop' ? (a + 1) % last : Math.min(a + 1, last), t = f - a, g = k => c.ct[k] >> j & 1; return g(a) * (1 - t) + g(b) * t;
  }
  frame(c, ph) { const n = c.n - 1, r = ((c.R - c.L) % n + n) % n; ph -= Math.floor(ph); return c.L + (ph < .5 ? ph * 2 * r : r + (ph * 2 - 1) * (n - r)); }
  gait(v) {
    const C = LOOPS.map(k => this.clips[k]); if (v <= C[0].speed) return [C[0], C[0], 0, C[0].stride * clamp(v / C[0].speed, .72, 1)];
    let i = 0; while (i < C.length - 2 && v > C[i + 1].speed) i++;
    const t = clamp((v - C[i].speed) / (C[i + 1].speed - C[i].speed), 0, 1); return [C[i], C[i + 1], t, C[i].stride + (C[i + 1].stride - C[i].stride) * t];
  }
  pose(q, p) {
    if (this.mode !== 'move') return this.sample(this.clip, this.f, q, p);
    const [a, b, t] = this.gait(this.gv); this.sample(a, this.frame(a, this.phase), q, p); if (t < 1e-3) return;
    const Q = this.tq2 || (this.tq2 = new Float32Array(this.n * 4)), P = this.tp2 || (this.tp2 = [0, 0, 0]); this.sample(b, this.frame(b, this.phase), Q, P);
    for (let i = 0; i < this.n; i++) qnlerp(q, i * 4, q, i * 4, Q, i * 4, t); for (let i = 0; i < 3; i++) p[i] += (P[i] - p[i]) * t;
  }
  /** Start a new clip without a pop: remember how far, and how fast, the old pose was from the new one. */
  go(mode, clip, f, rate = 1, warp = 1) {
    const dt = this.dt || 1 / 60; Object.assign(this, { mode, clip, f, rate, warp }); if (mode === 'move') { this.gv = this.speed; this.freq = this.speed / this.gait(this.speed)[3]; }
    this.pose(this.tq, this.tp);
    for (let i = 0; i < this.n; i++) {
      const k = i * 4, now = this.lastQ.subarray(k, k + 4), was = this.prevQ.subarray(k, k + 4), nw = this.tq.subarray(k, k + 4);
      const a = qlog(qmul(now, qconj(nw))), b = qlog(qmul(was, qconj(nw)));
      for (let j = 0; j < 3; j++) { this.oq[i * 3 + j] = a[j]; this.vq[i * 3 + j] = clamp((a[j] - b[j]) / dt, -9, 9) * .5; }
    }
    for (let j = 0; j < 3; j++) { this.op[j] = this.lastP[j] - this.tp[j]; this.vp[j] = clamp((this.lastP[j] - this.prevP[j]) / dt, -2, 2) * .5; }
  }
  // ---- choices
  begin(dir, pace) {
    const a = wrap(dir - this.yaw), d = Math.abs(a); this.dir0 = dir;
    if (d < .5) { const run = pace > 2; this.go('start', this.clips[run ? 'runStart' : 'walkStart'], run ? 2 : 5, run ? 1.3 : 1.5); this.turnTo = a; return; }
    const g = d < 1.55 ? 60 : d < 2.6 ? 120 : 180, c = this.clips['turn' + (a > 0 ? 'L' : 'R') + g]; this.go('start', c, 2, { 60: 1.45, 120: 1.6, 180: 1.7 }[g], d / (g * Math.PI / 180)); this.turnTo = 0;
  }
  halt() {
    const run = this.speed > 2.1; let best = [9]; for (const s of ['', 'M']) { const c = this.clips[(run ? 'runStop' : 'walkStop') + s]; for (let f = 0; f <= (run ? 3 : 9); f++) { const e = Math.abs(((c.ph[f] - this.phase + 1.5) % 1) - .5) + f * .004; if (e < best[0]) best = [e, c, f]; } }
    const [, c, f] = best, v = Math.max(.6, (c.root[f * 3 + 4] - c.root[f * 3 + 1]) * 30); this.go('stop', c, f, clamp(this.speed / v, .95, 1.5));
  }
  // ---- one step
  update(dt, inp) {
    this.dt = dt; this.t += dt; const want = inp && inp.mag > .08, dir = want ? inp.dir : this.yaw; let pace = want ? inp.pace : 0;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    // stairs set the stride: one tread a step walking, two when moving faster
    const near = onStairs(this.x + fx * .35, this.z + fz * .35, .25) || onStairs(this.x, this.z, .15), along = Math.abs(fx); this.stairK += ((near && along > .5 ? 1 : 0) - this.stairK) * (1 - Math.exp(-dt * 9)); const stairs = near && along > .5;
    if (stairs) pace = pace > 2 ? Math.min(pace, 2.45) : Math.min(pace, .92);
    const nrm = normal(this.x, this.z), up = -(nrm[0] * fx + nrm[2] * fz); if (!stairs) pace *= 1 - clamp(up, -.5, .5) * .9;
    let dx = 0, dz = 0;
    if (this.mode === 'idle') {
      this.speed = 0; this.f += dt * this.clip.fps; this.still += dt;
      if (this.clip.name === 'look' && this.f > this.clip.n - 6) this.go('idle', this.clips.idle, 0); else if (this.clip.name === 'idle' && this.still > 14) { this.still = 0; this.go('idle', this.clips.look, 0); }
      if (want) { this.still = 0; this.begin(dir, pace); }
    } else if (this.mode === 'start' || this.mode === 'stop') {
      const c = this.clip, f0 = this.f, f1 = Math.min(c.n - 1, f0 + dt * 30 * this.rate); this.f = f1;
      const r = (f, i) => { const a = Math.min(Math.floor(f), c.n - 2), t = f - a; return c.root[a * 3 + i] * (1 - t) + c.root[a * 3 + 3 + i] * t; };
      const y0 = r(f0, 2), rx = r(f1, 0) - r(f0, 0), rz = r(f1, 1) - r(f0, 1), lx = rx * Math.cos(y0) - rz * Math.sin(y0), lz = rx * Math.sin(y0) + rz * Math.cos(y0);
      const s = Math.sin(this.yaw), k = Math.cos(this.yaw); dx = lx * k + lz * s; dz = -lx * s + lz * k; this.speed = Math.hypot(rx, rz) / dt;
      let dy = (r(f1, 2) - y0) * this.warp; const u = f1 / (c.n - 1);
      if (this.mode === 'start') {
        if (this.turnTo) { const q = this.turnTo * (1 - Math.exp(-dt * 6)); this.turnTo -= q; dy += q; } // small angles
        if (want && u > .35) { const left = (c.root[(c.n - 1) * 3 + 2] - r(f1, 2)) * this.warp + (this.turnTo || 0), e = wrap(dir - this.yaw - dy - left); dy += clamp(e * 5, -2.6, 2.6) * dt; } // follow a stick that moved on
        this.yaw = wrap(this.yaw + dy);
        if (!want && (u < .45 || this.speed < .35)) this.go('idle', this.clips.idle, 0); else if (!want) { this.phase = c.ph[Math.round(f1)]; if (this.speed < 1) this.speed = 1; this.halt(); }
        else if (u >= .97) { this.phase = c.ph[c.n - 1]; this.speed = clamp(this.speed, .85, 2.6); this.acc = 0; this.go('move', null, 0); }
      } else {
        this.yaw = wrap(this.yaw + dy); const end = c.name.startsWith('run') ? 27 : 38;
        if (want) { if (this.speed > .75 && f1 < end * .55) { this.phase = c.ph[Math.round(f1)]; this.acc = 0; this.go('move', null, 0); } else if (this.speed < .45 || f1 > end * .7) this.begin(dir, pace); }
        else if (f1 >= end) { this.still = 0; this.go('idle', this.clips.idle, 0); }
      }
    } else {
      const e = wrap(dir - this.yaw), a = Math.abs(e); let tgt = pace || 0;
      if (want) { if (a > 1.7 && this.speed > 1) tgt = Math.min(tgt, 1.15); else if (a > .8) tgt = Math.min(tgt, 1.2 + 2.4 * (1.7 - a)); tgt = Math.max(tgt, .8); }
      const lim = want ? (tgt > this.speed ? (this.speed < 2.2 ? 3.4 : 4.6) : stairs ? 8 : 7) : 9, goal = want ? tgt : 2.7;
      const ac = clamp((goal - this.speed) * 6, -lim, lim); this.acc += (ac - this.acc) * (1 - Math.exp(-dt * 14)); this.speed = Math.max(.7, this.speed + this.acc * dt);
      const max = clamp(4.4 - this.speed * .38, 2.1, 4.2); this.yawRate += (clamp(e * 7, -max, max) - this.yawRate) * (1 - Math.exp(-dt * 11)); this.yaw = wrap(this.yaw + this.yawRate * dt);
      this.gv = this.speed; let [, , , stride] = this.gait(this.speed);
      if (this.stairK > .01) { const s = 2 * STAIR.run * (this.speed > 1.35 ? 2 : 1) / Math.max(.5, along); stride += (s - stride) * this.stairK; if (this.speed < 1.35) this.gv = Math.max(this.gv, 1.1); }
      this.phase += dt * this.speed / stride; this.freq = this.speed / stride; dx = Math.sin(this.yaw) * this.speed * dt; dz = Math.cos(this.yaw) * this.speed * dt;
      if (!want && (this.speed < 3.15 || stairs)) this.halt();
    }
    if (this.mode !== 'move') { this.yawRate *= Math.exp(-dt * 9); this.acc *= Math.exp(-dt * 9); }
    const [nx, nz] = collide(this.x + dx, this.z + dz); const got = Math.hypot(nx - this.x, nz - this.z), asked = Math.hypot(dx, dz);
    if (this.mode === 'move' && asked > 1e-5 && got < asked * .5) this.speed = Math.max(.7, this.speed * Math.exp(-dt * 8)); // walking into something
    this.vx = (nx - this.x) / dt; this.vz = (nz - this.z) / dt; this.x = nx; this.z = nz;
    // ---- pose with inertial offsets
    this.pose(this.q, this.pel); const w = 15, ex = Math.exp(-w * dt);
    for (let i = 0; i < this.n; i++) {
      const v = [0, 0, 0]; for (let j = 0; j < 3; j++) { const k = i * 3 + j, x = this.oq[k], c = this.vq[k] + w * x; v[j] = this.oq[k] = (x + c * dt) * ex; this.vq[k] = (this.vq[k] - w * c * dt) * ex; }
      const k = i * 4, r = qmul(qexp(v), this.q.subarray(k, k + 4)); this.q[k] = r[0]; this.q[k + 1] = r[1]; this.q[k + 2] = r[2]; this.q[k + 3] = r[3];
    }
    for (let j = 0; j < 3; j++) { const x = this.op[j], c = this.vp[j] + w * x; this.op[j] = (x + c * dt) * ex; this.vp[j] = (this.vp[j] - w * c * dt) * ex; this.pel[j] += this.op[j]; }
    this.prevQ.set(this.lastQ); this.prevP.set(this.lastP); this.lastQ.set(this.q); this.lastP.set(this.pel); if (this.fresh) { this.prevQ.set(this.q); this.prevP.set(this.pel); }
    this.layers(dt, inp, up, stairs); this.plant(dt, stairs);
  }
  // ---- body layers over the captured pose
  layers(dt, inp, up, stairs) {
    const ease = (a, b, r) => a + (b - a) * (1 - Math.exp(-dt * r)), v = this.speed, dirUp = Math.sin(this.yaw) > 0 ? 1 : -1;
    this.lean = ease(this.lean, clamp(v * this.yawRate / 9.8 * .8, -.24, .24), 8);
    this.pitch = ease(this.pitch, clamp(this.acc * .012, -.07, .07) + clamp(up, -.3, .3) * .5 + this.stairK * (dirUp > 0 ? .11 : -.02), 7);
    this.effort = ease(this.effort, clamp(v / 5.7, 0, 1), v > 3 ? .16 : .07); this.breath += dt * (1.5 + this.effort * 3.2);
    const rel = inp && inp.look != null ? wrap(inp.look - this.yaw) : 0, lk = Math.abs(rel) < 1.9 ? clamp(rel, -.95, .95) * (this.mode === 'idle' ? .75 : .4) : 0; this.look = ease(this.look, clamp(lk + this.yawRate * .1, -.9, .9), 4.5);
    const I = this.ix, b = Math.sin(this.breath), amp = .010 + this.effort * .030, add = (n, ax, an) => { const k = I[n]; this.extra[k] = this.extra[k] ? qmul(qaxis(ax, an), this.extra[k]) : qaxis(ax, an); };
    this.extra = {}; add('Pelvis', [0, 0, 1], -this.lean * .75); add('Pelvis', [1, 0, 0], this.pitch * .35); add('Spine1', [1, 0, 0], this.pitch * .65); add('Spine1', [0, 0, 1], -this.lean * .15);
    add('Spine2', [1, 0, 0], -b * amp); add('Neck', [1, 0, 0], b * amp * .8 - this.pitch * .6); add('LClavicle', [0, 0, 1], b * amp * .9); add('RClavicle', [0, 0, 1], -b * amp * .9);
    add('Spine2', [0, 1, 0], this.look * .18); add('Neck', [0, 1, 0], this.look * .34); add('Head', [0, 1, 0], this.look * .48); add('Head', [0, 0, 1], this.lean * .5);
  }
  /** forward kinematics in world space; extra turns are given in the body's own upright frame */
  fk(rootY) {
    const Y = qyaw(this.yaw), Yi = qconj(Y);
    for (let i = 0; i < this.n; i++) {
      const p = this.par[i], k = i * 4, l = [this.q[k], this.q[k + 1], this.q[k + 2], this.q[k + 3]]; let w;
      if (p < 0) { w = qmul(Y, l); const o = qrot(Y, this.pel); this.wp[i] = [this.x + o[0], rootY + o[1], this.z + o[2]]; }
      else { w = qmul(this.wq[p], l); const o = qrot(this.wq[p], this.off[i]), P = this.wp[p]; this.wp[i] = [P[0] + o[0], P[1] + o[1], P[2] + o[2]]; }
      const e = this.extra[i]; if (e) w = qmul(qmul(Y, qmul(e, Yi)), w); this.wq[i] = w;
    }
  }
  // ---- feet
  plant(dt, stairs) {
    const F = this.feet, fx = Math.sin(this.yaw), fz = Math.cos(this.yaw); this.fk(0); const raw = this.legs.map(L => [this.wp[L.to].slice()]); raw.forEach((b, j) => this.sole(j, b[0][1]));
    for (let j = 0; j < 2; j++) {
      const f = F[j], [ball] = raw[j]; let c, left = .25, T = .3;
      if (this.mode === 'move') {
        const [a, b, t] = this.gait(this.gv); c = this.contact(a, this.frame(a, this.phase), j) * (1 - t) + this.contact(b, this.frame(b, this.phase), j) * t;
        const at = j ? .5 : 0; left = ((at - this.phase) % 1 + 1) % 1 / Math.max(.3, this.freq); T = left;
      } else { c = this.contact(this.clip, this.f, j); if (this.clip.ct && c < .5) { let g = Math.floor(this.f); while (g < this.clip.n - 1 && !(this.clip.ct[g] >> j & 1)) g++; left = Math.max(.01, (g - this.f) / 30 / this.rate); } T = left; }
      const down = c > .5, bx = ball[0] + f.ox, bz = ball[2] + f.oz;
      if (!down) f.wait = false; if (down && !f.lock && !f.wait) { f.lock = true; f.x = bx; f.z = bz; f.h1 = height(bx, bz); f.yaw = this.yaw; }
      if (f.lock) {
        const dx = f.x - ball[0], dz = f.z - ball[2], d = Math.hypot(dx, dz);
        if (!down || d > .30 + .22 * this.stairK || (f.far && !(stairs && this.speed < 1.35 && f.h1 < f.h0 - .02))) { f.lock = false; f.wait = down; f.h0 = f.h; f.T = Math.max(.12, T); f.sx = f.x; f.sz = f.z; f.cx = f.cz = f.gx = f.gz = 0; f.pick = null; }
        else { f.ox = dx; f.oz = dz; f.h += (f.h1 - f.h) * (1 - Math.exp(-dt * 40)); }
      }
      if (!f.lock) {
        const s = clamp(1 - left / f.T, 0, 1), e = Math.exp(-dt * (6 + 10 * s)); f.ox = (f.ox - f.cx) * e + f.cx; f.oz = (f.oz - f.cz) * e + f.cz;
        // where will this foot come down, and is that a good place for a shoe?
        const lx = ball[0] + this.vx * left, lz = ball[2] + this.vz * left, ahead = this.mode === 'move' ? this.reach(j) : null, near1 = s * s, px = ahead ? (this.x + this.vx * left + ahead[0]) * (1 - near1) + lx * near1 : lx, pz = ahead ? (this.z + this.vz * left + ahead[1]) * (1 - near1) + lz * near1 : lz;
        const mv = this.mode === 'move';
        if (mv && (!f.pick || Math.hypot(f.pick[0] - px, f.pick[1] - pz) > .27)) { const g = foothold(px, pz, fx, fz); f.pick = Math.hypot(g[0] - px, g[1] - pz) > .002 ? g : null; }
        const ta = mv && f.pick ? f.pick[0] - px : 0, tb = mv && f.pick ? f.pick[1] - pz : 0, gl = 1 - Math.exp(-dt * 16); f.gx += (ta - f.gx) * gl; f.gz += (tb - f.gz) * gl; f.h1 = height(px + ta, pz + tb);
        const w = smooth(s), nx = f.gx * w, nz = f.gz * w; f.ox += nx - f.cx; f.oz += nz - f.cz; f.cx = nx; f.cz = nz;
        const rise = f.h1 - f.h0, u = rise > 0 ? smooth(clamp(s * 1.75, 0, 1)) : smooth(clamp(s * 1.15 - .05, 0, 1)); let h = f.h0 + rise * u + (rise > 0 ? .28 : -.10) * rise * Math.sin(Math.PI * s) * clamp(1 - f.sole / .12, 0, 1) - Math.max(0, f.sole - .05) * .8 * clamp(Math.abs(rise) / .3, 0, 1); // a heel already folded up behind needs no extra lift
        // never let the shoe pass through an edge
        const X = ball[0] + f.ox, Z = ball[2] + f.oz, g = this.clear(X, Z, fx, fz); h = Math.max(h, g - Math.max(0, Math.min(ball[1], f.sole) - .012));
        f.h += (h - f.h) * (1 - Math.exp(-dt * 45)); f.h = Math.max(f.h, g - Math.max(0, Math.min(ball[1], f.sole)) - .004);
      }
      f.w += ((down ? 1 : 0) - f.w) * (1 - Math.exp(-dt * 26)); const by = Math.max(.007, ball[1]); const fy = by + (Math.min(by, .016) - by) * f.w; this.sole(j, fy); f.out = [ball[0] + f.ox, fy + f.h, ball[2] + f.oz];
      const n = normal(f.out[0], f.out[2]), t = qto([0, 1, 0], n); f.tilt = f.tilt.map((v, i) => v + (t[i] - v) * (1 - Math.exp(-dt * 16)));
    }
    // the body rides between the feet and sinks when a leg would have to stretch
    const low = Math.min(F[0].h, F[1].h), mid = (F[0].h + F[1].h) / 2, ty = low + (mid - low) * (stairs ? .75 : .9);
    if (this.fresh) { this.y = ty; this.vy = 0; } const k = stairs ? 11 : 14, c = this.vy + k * (this.y - ty), ex = Math.exp(-k * dt), q = this.y - ty; this.y = ty + (q + c * dt) * ex; this.vy = (this.vy - k * c * dt) * ex;
    let need = 0; const tg = [];
    for (let j = 0; j < 2; j++) {
      const L = this.legs[j], f = F[j], a = qrot(qmul(f.tilt, f.fq), this.off[L.to].map(v => -v)), t = [f.out[0] + a[0], f.out[1] + a[1], f.out[2] + a[2]], H = this.wp[L.th]; tg.push(t);
      const R = (L.l1 + L.l2) * .985, h2 = (H[0] - t[0]) ** 2 + (H[2] - t[2]) ** 2, mx = t[1] + Math.sqrt(Math.max(.02, R * R - h2)), hy = H[1] + this.y; if (hy > mx) need = Math.max(need, (hy - mx) * (f.lock ? 1 : stairs && this.speed < 1.35 ? .85 : .6));
    }
    this.drop += (Math.min(need, .22) - this.drop) * (1 - Math.exp(-dt * (need > this.drop ? 40 : 9))); this.fk(this.y - this.drop);
    for (let j = 0; j < 2; j++) this.leg(this.legs[j], tg[j], F[j]);
    for (let i = 0; i < this.n; i++) this.lq[i] = this.par[i] < 0 ? this.wq[i] : qmul(qconj(this.wq[this.par[i]]), this.wq[i]);
  }
  /** offset of the ball from the body at the moment it lands, in world axes */
  reach(j) {
    const [a, , , st] = this.gait(this.gv), key = a.name + j; this.rc ||= {};
    if (!this.rc[key]) { const q = new Float32Array(this.n * 4), p = [0, 0, 0]; this.sample(a, this.frame(a, j ? .5 : 0), q, p); let W = [], P = []; for (let i = 0; i < this.n; i++) { const pr = this.par[i], l = q.subarray(i * 4, i * 4 + 4); if (pr < 0) { W[i] = l; P[i] = p; } else { W[i] = qmul(W[pr], l); const o = qrot(W[pr], this.off[i]); P[i] = o.map((v, k) => v + P[pr][k]); } } this.rc[key] = P[this.legs[j].to]; }
    const r = this.rc[key], s = Math.sin(this.yaw), c = Math.cos(this.yaw), z = r[2]; return [r[0] * c + z * s, -r[0] * s + z * c];
  }
  /** highest ground under the shoe, widened into a ramp around every edge so the foot starts rising before it gets there */
  clear(x, z, fx, fz) { let g = -9; for (let d = -.41; d <= .37; d += .04) g = Math.max(g, height(x + fx * d, z + fz * d) - Math.max(0, d - .10, -.17 - d) * 2.2); return g; }
  /** With the ball at height y over flat ground, turn the foot until its heel rests on that ground instead of in it, then bend the toes the same way. */
  sole(j, y) {
    const L = this.legs[j], f = this.feet[j]; let q = this.wq[L.ft], t = this.wq[L.to]; const o = this.off[L.to]; let low = y;
    const lift = (pts, turn) => { let w = null; for (const p of pts) { const v = turn(p); if (!w || v[1] < w[1]) w = v; } const r = Math.hypot(...w); if (y + w[1] >= 0) { low = Math.min(low, y + w[1]); return null; } const ny = -y, k = Math.sqrt(Math.max(.01, r * r - ny * ny)) / (Math.hypot(w[0], w[2]) || 1); low = Math.min(low, 0); return qto(w, [w[0] * k, ny, w[2] * k]); };
    for (let n = 0; n < 2; n++) { const a = lift(L.heel, p => qrot(q, [p[0] - o[0], p[1] - o[1], p[2] - o[2]])); if (!a) break; q = qmul(a, q); t = qmul(a, t); }
    for (let n = 0; n < 2; n++) { const a = lift(L.tip, p => qrot(t, p)); if (!a) break; t = qmul(a, t); }
    f.fq = q; f.tq = t; f.sole = low;
  }
  leg(L, T, F) {
    const H = this.wp[L.th], K = this.wp[L.ca], A = this.wp[L.ft], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    let d = sub(T, H), l = Math.hypot(...d); F.far = l > (L.l1 + L.l2) * 1.012; const m = (L.l1 + L.l2) * .9985, sf = .014, da = m - sf; if (l > da) { const k = da + sf * (1 - Math.exp(-(l - da) / sf)); d = d.map(v => v * k / l); l = k; } const u = d.map(v => v / l);
    const kn = sub(K, H), fw = qrot(this.wq[L.th], [0, L.front, 0]), fu = dot(fw, u); // the knee only ever bends the way the thigh faces
    const pole = fw.map((v, i) => v - u[i] * fu), pl = Math.hypot(...pole) || 1;
    const a = (L.l1 * L.l1 - L.l2 * L.l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0, L.l1 * L.l1 - a * a)), K2 = H.map((v, i) => v + u[i] * a + pole[i] / pl * h), A2 = H.map((v, i) => v + d[i]);
    const q1 = qto(kn, sub(K2, H)), q2 = qto(qrot(q1, sub(A, K)), sub(A2, K2));
    this.wq[L.th] = qmul(q1, this.wq[L.th]); this.wq[L.ca] = qmul(q2, qmul(q1, this.wq[L.ca])); this.wq[L.ft] = qmul(F.tilt, F.fq); this.wq[L.to] = qmul(F.tilt, F.tq);
    this.wp[L.ca] = K2; this.wp[L.ft] = A2; const o = qrot(this.wq[L.ft], this.off[L.to]); this.wp[L.to] = A2.map((v, i) => v + o[i]);
  }
}

// A 2.6 tonne luxury SUV: four springs, four tyres with real load on each, eight gears. Runs at 240 steps a second, without a renderer.
import { height, collide, MOVING, push } from './ground.js';
import { clamp, wrap } from './math.js';

export const SUV = { m: 2600, iz: 5400, ip: 5000, ir: 1250, h: .74, R: .42, zf: 1.70, zr: -1.36, tr: .86, k: 60000, c: 4600, bar: 21000, rest: .11, power: 320e3, max: 11500, brake: 27500, gears: [4.7, 3.0, 2.15, 1.77, 1.52, 1.28, 1, .85], final: 3.4, top: 52, hw: 1.03, hl: 2.7, lock: .62, mu: 1.02 };
const DT = 1 / 240;
export class Drive {
  constructor(spec = SUV) { this.s = spec; this.w = [[1, 1], [-1, 1], [1, 0], [-1, 0]].map(([sx, f]) => ({ x: sx * spec.tr, z: f ? spec.zf : spec.zr, f, c: spec.rest, cv: 0, g: 0, load: 0, spin: 0, slip: 0 })); this.body = { x: 0, z: 0, yaw: 0, hw: spec.hw, hl: spec.hl }; this.reset(0, 0, 0); }
  reset(x, z, yaw) { Object.assign(this, { x, z, yaw, u: 0, v: 0, r: 0, y: height(x, z), vy: 0, pitch: 0, vp: 0, roll: 0, vr: 0, steer: 0, thr: 0, brk: 0, rear: 0, gear: 1, rpm: 700, ax: 0, ay: 0, hit: 0, acc: 0, skid: 0, hold: true }); for (const w of this.w) Object.assign(w, { c: this.s.rest, spin: 0, slip: 0, g: this.env(w) }); this.y = this.w.reduce((s, w) => s + w.g, 0) / 4; this.sync(); }
  sync() { Object.assign(this.body, { x: this.x, z: this.z, yaw: this.yaw }); }
  /** ground under one tyre, as the round tyre feels it: a kerb lifts it before the axle arrives */
  env(w) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), R = this.s.R; let g = -9; for (let d = -.32; d <= .33; d += .16) { const X = this.x + c * w.x + s * (w.z + d), Z = this.z - s * w.x + c * (w.z + d); g = Math.max(g, height(X, Z) - (R - Math.sqrt(R * R - d * d))); } return g; }
  /** in: { steer -1..1 (left +), gas 0..1, brake 0..1, hand } */
  update(dt, i) { this.acc += Math.min(dt, .1); this.hit = 0; while (this.acc >= DT) { this.acc -= DT; this.step(DT, i); } this.sync(); }
  step(dt, i) {
    const S = this.s, g0 = 9.81; let { u, v, r } = this; const sp = Math.abs(u), e = (a, b, k) => a + (b - a) * (1 - Math.exp(-dt * k));
    // pedals: brake at a standstill selects reverse
    let gas = i.gas || 0, brk = i.brake || 0; if (i.still) this.rear = 0; this.rest0 = brk > .1 && !gas && sp < .4 ? (this.rest0 || 0) + dt : 0; if (this.rest0 > .45 && !this.rear && !i.still) this.rear = 1; if (gas > .05 && this.rear && u > -.6) this.rear = 0; if (this.rear) [gas, brk] = [brk, u < -.3 ? gas : 0]; if (this.rear && !gas && u > -.3 && i.gas) this.rear = 0;
    this.thr = e(this.thr, gas, gas > this.thr ? 7 : 14); this.brk = e(this.brk, brk, brk > this.brk ? 16 : 24); this.hold = !gas && sp < .35;
    const lim = Math.min(S.lock, Math.atan((S.zf - S.zr) * 7.6 / Math.max(1, u * u)) * 1.12), want = clamp(i.steer || 0, -1, 1) * lim, rate = (Math.abs(want) < Math.abs(this.steer) || want * this.steer < 0 ? 2.6 : 1.5) * (1 - .45 * clamp(sp / 35, 0, 1)); this.steer += clamp(want - this.steer, -rate * dt, rate * dt);
    // gearbox
    const wheelRpm = sp / S.R * 9.55 * S.final; let G = S.gears; if (this.rear) this.gear = 1; else { const up = 2100 + 3700 * this.thr, dn = 1150 + 1500 * this.thr; if ((this.shift = Math.max(0, (this.shift || 0) - dt)) === 0) { if (this.gear < 8 && wheelRpm * G[this.gear - 1] > up) { this.gear++; this.shift = .45; } else if (this.gear > 1 && wheelRpm * G[this.gear - 1] < dn) { this.gear--; this.shift = .35; } } }
    this.rpm = e(this.rpm, Math.max(680 + 900 * this.thr * clamp(1 - sp / 3, 0, 1), wheelRpm * G[this.gear - 1]), 9);
    const lift = this.shift > .3 ? .55 : 1; let drive = this.thr * Math.min(S.max, S.power / Math.max(4, sp)) * lift * (this.rear ? -.55 : 1); if (this.rear && u < -7) drive = 0; if (sp > S.top) drive = 0; if (!gas) drive -= Math.sign(u) * Math.min(1, sp) * 520; if (!gas && !brk && !this.hold && u > -.1 && u < 1.6 && !this.rear) drive += 700;
    // springs
    const X = [0, 0, 0, 0], cy = Math.cos(this.yaw), sy = Math.sin(this.yaw); let Fz = 0, Tp = 0, Tr = 0, Fx = 0, Fy = 0, Ty = 0, skid = 0;
    this.w.forEach((w, n) => { w.g = this.env(w); const c = S.rest - (this.y + this.pitch * w.z + this.roll * w.x - w.g), cv = clamp((c - w.c) / dt, -3, 3); w.c = c; X[n] = c; w.cv = cv; w.load = Math.max(0, S.k * c + S.c * cv + (c > .2 ? (c - .2) * 4e5 : 0)); if (c < -.09) w.load = 0; });
    for (const a of [0, 2]) { const t = (this.w[a].c - this.w[a + 1].c) * S.bar * (a ? .7 : 1); this.w[a].load = Math.max(0, this.w[a].load + t); this.w[a + 1].load = Math.max(0, this.w[a + 1].load - t); }
    const fr = (this.w[0].g + this.w[1].g - this.w[2].g - this.w[3].g) / 2 / (S.zf - S.zr), sd = (this.w[0].g + this.w[2].g - this.w[1].g - this.w[3].g) / 4 / S.tr;
    for (const w of this.w) {
      const d = w.f ? this.steer : 0, cd = Math.cos(d), sd2 = Math.sin(d), vf = u - r * w.x, vl = v + r * w.z, lon = vf * cd + vl * sd2, lat = -vf * sd2 + vl * cd, cap = S.mu * (this.dry ?? 1) * w.load * (1 - .06 * (w.load / 6400 - 1)), hb = i.hand && !w.f;
      let fl = drive * (w.f ? .4 : .6) / 2; const stop = this.brk * S.brake * (w.f ? .31 : .19) + (hb ? 5200 : 0) + (this.hold ? 6000 : 0); fl -= clamp(lon * S.m / 4 / dt * .5, -stop, stop) + lon * 9; const mx = cap * (hb && Math.abs(lon) > 2 ? .8 : .95); fl = clamp(fl, -mx, mx);
      const al = Math.atan2(lat, Math.abs(lon) + .6), room = Math.sqrt(Math.max(.04, 1 - (fl / Math.max(1, cap)) ** 2)) * (hb ? .5 : 1); let fs = -cap * room * Math.sin(1.45 * Math.atan(9.5 * al)); const most = Math.abs(lat) * S.m / 4 / dt * .4; fs = clamp(fs, -most, most);
      w.slip = clamp((Math.abs(al) - .13) * 6, 0, 1) * clamp(Math.hypot(lon, lat) / 4, 0, 1) + (hb ? clamp(Math.abs(lon) / 8, 0, 1) * .8 : 0); if (w.load > 500) skid = Math.max(skid, w.slip); w.spin += (hb && Math.abs(lon) > .5 ? 0 : lon / S.R) * dt;
      const a = fl * cd - fs * sd2, b = fl * sd2 + fs * cd; Fx += a; Fy += b; Ty += w.z * b - w.x * a; Fz += w.load; Tp += w.load * w.z; Tr += w.load * w.x;
    }
    this.skid = skid; const mg = S.m * g0; Fx -= .62 * u * sp + mg * fr * (this.hold && Math.abs(fr) < .25 ? 0 : 1); Fy -= mg * sd * (sp < .5 ? 0 : 1);
    const ax = clamp(Fx / S.m, -14, 14), ay = clamp(Fy / S.m, -17, 17); this.ax = e(this.ax, ax, 12); this.ay = e(this.ay, ay, 12);
    this.u += (ax + r * v) * dt; this.v += (ay - u * r) * dt; this.r += Ty / S.iz * dt; if (this.hold && !i.gas) { const k = Math.exp(-dt * 14); this.u *= k; this.v *= k; this.r *= k; }
    this.vy += (Fz / S.m - g0) * dt; this.vp += ((Tp + Fx * S.h * .8) / S.ip - this.vp * 1.2) * dt; this.vr += ((Tr + Fy * S.h * .62) / S.ir - this.vr * 1.5) * dt; this.y += this.vy * dt; this.pitch = clamp(this.pitch + this.vp * dt, -.35, .35); this.roll = clamp(this.roll + this.vr * dt, -.25, .25);
    this.yaw = wrap(this.yaw + this.r * dt); this.x += (sy * this.u + cy * this.v) * dt; this.z += (cy * this.u - sy * this.v) * dt; this.touch(dt);
  }
  /** three circles down the middle of the car against walls, posts and other traffic */
  touch() {
    const S = this.s, r = S.hw; for (const o of [S.hl - r, 0, r - S.hl]) {
      const s = Math.sin(this.yaw), c = Math.cos(this.yaw), px = this.x + s * o, pz = this.z + c * o; let [nx, nz] = collide(px, pz, r, this.body), dx = nx - px, dz = nz - pz, l = Math.hypot(dx, dz); if (l < 1e-5) continue; dx /= l; dz /= l; l = Math.min(l, .25);
      this.x += dx * l; this.z += dz * l; const vx = s * this.u + c * (this.v + this.r * o), vz = c * this.u - s * (this.v + this.r * o), vn = vx * dx + vz * dz; if (vn >= 0) continue;
      const nl = dx * c - dz * s, nf = dx * s + dz * c, arm = o * nl, J = -(1.12) * vn / (1 / S.m + arm * arm / S.iz); this.u += J * nf / S.m; this.v += J * nl / S.m; this.r += J * arm / S.iz; this.hit = Math.max(this.hit, -vn); const tf = 1 - Math.min(.3, -vn * .02); this.u *= tf;
    }
  }
  get kmh() { return Math.abs(this.u) * 3.6; }
}

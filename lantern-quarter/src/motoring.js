// The motor car: started by its handle from in front, climbed into from the left, driven by its wheel; its lamps, its smoke, and what is heard of it.
import * as THREE from '../vendor/three.module.js';
import { Act, hand, tool } from './hands.js';
import { heightAt } from './layout.js';
import { abroad, backs, clearWay, narrow, report, rideable, stood } from './traffic.js';
import { GARAGE, HOME, STABLE, country, driveway } from './land.js';
import { BASE, Car, ON } from './motor.js';
import { Ride, Track, legs } from './ride.js';
import { Beam, Exhaust } from './exhaust.js';

const V = THREE.Vector3, Q = THREE.Quaternion, M4 = THREE.Matrix4, { clamp, damp, lerp, smoothstep: smooth } = THREE.MathUtils, { sin, cos, tan, atan, abs, max, min, PI, hypot, sqrt, atan2 } = Math, TAU = PI * 2, wrap = a => a - TAU * Math.round(a / TAU), E = PI / 2;
const Y = new V(0, 1, 0), ONE = new V(1, 1, 1), a = new V(), b = new V(), c = new V(), d = new V(), q = new Q(), q1 = new Q();
const STEP = [1.04, 0.92], FRONT = [-0.09, 3.02], TOP = 3.45, CRANK = 3.65, SIT = 1.137, OUT = 1.12; // where one stands to climb in, and to turn the handle; how long each takes; how high the hips are, seated
/** What is hard: along from the back axle, how far out, and how round. */
const BODY = [[-0.42, 0.44, 0.32], [-0.42, -0.44, 0.32], [0.20, 0.46, 0.31], [0.20, -0.46, 0.31], [0.80, 0.46, 0.31], [0.80, -0.46, 0.31], [1.40, 0.46, 0.31], [1.40, -0.46, 0.31], [2.02, 0.46, 0.31], [2.02, -0.46, 0.31], [2.12, 0, 0.36], [2.30, 0.55, 0.19], [2.30, -0.55, 0.19]];
const FEEL = [[2.20, 0.44, 0.40], [2.20, -0.44, 0.40], [1.05, 0.46, 0.36], [1.05, -0.46, 0.36], [-0.15, 0.46, 0.36], [-0.15, -0.46, 0.36]]; // the corners a driver keeps in mind
const RIM0 = [0.62, PI - 0.62]; // where on the wheel the hands like to be: left, right

export class Motoring {
  constructor(hero, scene, mats, sound, note) {
    this.hero = hero; this.sound = sound; this.note = note; this.car = new Car(scene, mats); this.beam = new Beam(scene); this.smoke = new Exhaust(scene); this.state = 'home'; this.k = 0; this.t = 0; this.act = null; this.F = new M4(); this.Fq = new Q(); this.G = new M4(); this.Gq = new Q(); this.leg = legs(hero); this.others = []; this.hook = { p: new V(), k: 0, yaw: 0 }; this.up = 0; this.bow = 0; this.told = false; this.w = 0; this.grip = [0, 1].map(i => ({ a: RIM0[i], n: 9 })); this.home();
  }
  /** The parts of a rider's business that are the same on wheels. */
  get h() { return this.car; }
  get base() { return this.car; }
  get on() { return this.state === 'start' || this.state === 'mount' || this.state === 'ride' || this.state === 'down'; }
  get busy() { return this.on || !!this.walk; }
  get lively() { return this.car.run > 0.6; }
  home() { const C = this.car; C.place(HOME.x, HOME.z, HOME.yaw); C.run = C.rev = C.lit = C.angle = 0; C.update(1 / 60); this.state = 'home'; this.alive = false; this.w = 0; this.beam.set(C); this.smoke.clear(); }
  reset() { this.leave(); this.home(); }
  leave() { this.act?.stop(); this.act = null; this.walk = null; const p = this.hero; p.ride = null; for (const l of p.cloths) { l.astride(null); l.bench(null); } p.gear.hook = null; this.k = 0; this.up = 0; }
  frames() { const C = this.car; this.F.copy(C.box.matrixWorld); this.Fq.setFromRotationMatrix(this.F); this.Gq.setFromAxisAngle(Y, C.yaw); this.G.compose(a.set(C.pos.x, C.y, C.pos.z), this.Gq, ONE); }

  // ---------------------------------------------------------------- what is offered
  near(pl) {
    if (this.walk || this.state === 'mount' || this.state === 'down' || this.state === 'start') return null; const C = this.car;
    if (this.state === 'ride') return abs(C.v) < 0.25 && !this.pushed ? this.offDown ||= { use: () => this.getDown(pl), verb: 'Get down', text: () => 'Get down' } : null;
    if (!C.group.visible) return null; const l = this.local(pl.pos, d); if (l.z < -1.7 || l.z > 4.0 || abs(l.x) > 1.95) return null;
    return this.lively ? this.offIn ||= { use: () => this.climb(pl), verb: 'Climb in', text: () => 'Climb into the motor car' } : this.offStart ||= { use: () => this.handle(pl), verb: 'Start', text: () => 'Start the motor car' };
  }
  handle(pl) { this.go(pl, FRONT, PI, () => this.crank(pl)); }
  climb(pl) { this.go(pl, STEP, -E, () => this.mount(pl)); }
  /** Round the car, never through it: by the corners that lie between. */
  go(pl, to, yaw, then) {
    const l = this.local(pl.pos, d), P = [], s = l.x < 0 ? -1 : 1, front = to === FRONT, F = 3.05, B = -1.12; const side = [s * max(OUT, min(abs(l.x), 1.35)), l.z];
    if (front) { if (l.z < 2.75) { if (l.z > -0.9) P.push(side); else P.push([s * OUT, B]); P.push([s * OUT, F - 0.25]); } } else if (l.z > 2.5) { if (l.x < OUT - 0.1) P.push([OUT, F - 0.1]); } else if (l.x < 0.75) { if (l.z < 0.6) { if (l.z > -0.9) P.push(side); P.push([s * OUT, B], [OUT, B]); } else P.push(side, [-OUT, F], [OUT, F]); }
    this.walk = { path: [...P, to], i: 0, yaw, then, t: 0 };
  }
  drive(dt, pl) {
    const w = this.walk; if (!w) return null; w.t += dt; const last = w.i === w.path.length - 1, yaw = wrap(this.car.yaw + w.yaw); this.spot(w.path[w.i], a); const dx = a.x - pl.pos.x, dz = a.z - pl.pos.z, r = hypot(dx, dz); if (!last && r < 0.22) { w.i++; return this.drive(0, pl); }
    if (w.t > 11) { this.walk = null; return null; } if (last && r < 0.05) { if (abs(wrap(yaw - pl.yaw)) < 0.12) { this.walk = null; pl.vel.set(0, 0, 0); w.then(); } return { vx: 0, vz: 0, yaw }; }
    const v = last ? min(2.1, max(0.35, r * 3.2)) : 2.1, far = r > 0.4 || !last; return { vx: dx / (r || 1) * v, vz: dz / (r || 1) * v, yaw: far ? atan2(dx, dz) : yaw };
  }

  // ---------------------------------------------------------------- the handle
  /** How far the handle has been turned, at t: over compression once, slowly, then round and round until it fires. */
  wound(t) { const A = smooth(t, 0.80, 1.50), u = clamp((t - 1.66) / 1.10, 0, 1); return -TAU * A - 2 * TAU * (0.35 * u * u + 0.65 * u * u * (3 - 2 * u)) - (t > 2.76 ? 0.42 * Math.exp(-3.4 * (t - 2.76)) * sin(11 * (t - 2.76)) : 0); }
  crank(pl) {
    this.state = 'start'; this.t = 0; this.len = CRANK; this.took = []; this.begin(pl); const f = this.foot0, s = this.from, g = this.g0, turn = s[2] + wrap(PI - s[2]), L0 = f[0], R0 = f[1], tl = this.leg[0].toe + g, tr = this.leg[1].toe + g, near = (y, to) => y + wrap(to - y), lift = i => cos(this.wound(this.t)) * i; // lift: 1 with the handle at the bottom, -1 at the top
    const work = (x, z, h, bend, tw) => () => [x + 0.022 * sin(this.wound(this.t)), z, h + g - 0.055 * lift(1), 0, bend + 0.080 * lift(1), tw + 0.05 * sin(this.wound(this.t))].toSpliced(2, 0, turn);
    this.body = new Track([[0, [s[0], s[1], turn, 0.888 + g, 0, 0.02, 0], 1], [0.70, work(-0.075, 2.965, 0.640, 0.60, -0.20), 1], [2.62, work(-0.075, 2.965, 0.640, 0.60, -0.20), 1], [3.35, [-0.09, 3.10, turn, 0.880 + g, 0, 0.05, 0], 1], [CRANK, [-0.09, 3.10, turn, 0.888 + g, 0, 0.02, 0], 1]]);
    const l = [-0.235, tl, 2.86, near(L0[3], PI + 0.10), 0, 1], r = [0.10, tr, 3.24, near(R0[3], PI - 0.35), 0.10, 1], l2 = [-0.185, tl, 2.99, near(L0[3], PI + 0.10), 0, 1], r2 = [0.02, tr, 3.02, near(R0[3], PI - 0.10), 0, 1], mid = (p, o, h) => [(p[0] + o[0]) / 2, tl + h, (p[2] + o[2]) / 2, (p[3] + o[3]) / 2, 0.25, 0.6];
    this.path = [new Track([[0, L0, 1], [0.12, L0, 1], [0.32, mid(L0, l, 0.05)], [0.52, l, 1], [2.86, l, 1], [3.04, mid(l, l2, 0.04)], [3.22, l2, 1], [9, l2, 1]]), new Track([[0, R0, 1], [0.36, R0, 1], [0.54, mid(R0, r, 0.05)], [0.74, r, 1], [3.12, r, 1], [3.32, mid(r, r2, 0.05)], [3.52, r2, 1], [9, r2, 1]])];
    const K = new Track([[0, [0.12, 0, 1], 1], [0.7, [0.42, 0.1, 1], 1], [2.8, [0.42, 0.1, 1], 1], [3.4, [0.12, 0, 1], 1]]); this.knee = [K, K]; this.script2(pl);
  }
  script2() { this.act = new Act(this.hero, this.F, function* () { while (true) yield { d: 1e9 }; }); this.act.mq.copy(this.Fq); }
  /** The fist round the handle, hung over it from above; it turns inside the fingers. */
  gCrank() { const w = this.car.angle, x = sin(w) * ON.throw, y = -cos(w) * ON.throw; return hand([ON.crank[0] + x, ON.crank[1] + y, ON.crank[2] + 0.092], [-0.30 - 0.18 * sin(w), -0.92, -0.10], [0.05, -0.10, -1], 1.12, 0.015); }
  gGuard() { return { at: [-0.33, 0.62, 2.80], f: [0, -1, -0.1], s: [0, 0.1, -1], curl: 1.0, r: 0.006 }; }
  turning(t) {
    const A = this.act, C = this.car, once = this.once(t), snd = (n, v, r) => this.sound?.play(n, v, { pos: [C.pos.x, C.pos.z], rate: r }); C.angle = this.wound(t);
    once(0, 0.05, () => A.set('R', () => this.gCrank(), 0.62, 0.15)); once(1, 0.70, () => snd('handle', 0.26, 0.9)); once(2, 1.18, () => this.cough(0.55)); once(3, 1.66, () => snd('handle', 0.18, 0.75)); once(4, 2.12, () => this.cough(0.75)); once(5, 2.50, () => { this.alive = true; this.cough(1); C.rev = 0.55; }); once(6, 2.74, () => { A.set('R', null, 0.7); snd('handle', 0.20, 0.8); });
    this.view2 = t < 2.7 ? [0, 0.62, 2.35] : [0, 1.25, 1.2];
  }
  /** It fires once, and thinks better of it. */
  cough(k) { const C = this.car; C.vb[0] -= 0.10 * k; C.vb[2] += 0.16 * k; this.sound?.chug?.(C.pos.x, C.pos.z, k); this.smoke.puff(C, 4 + 3 * k, 1.3); }
  once(t, back) { const k = this.took; return (i, at, fn) => { if (!k[i] && (back ? t <= at : t >= at)) { k[i] = true; fn(); } }; }

  // ---------------------------------------------------------------- in, and out again
  mount(pl) { this.state = 'mount'; this.t = 0; this.len = TOP; this.took = []; this.begin(pl); this.script(); this.script2(); }
  script() {
    const s = this.from, [L0, R0] = this.foot0, g = this.g0, tl = this.leg[0].toe, tr = this.leg[1].toe, fl = ON.floor, X = ON.sit[0], Z = ON.sit[1], slope = (z, t) => fl + max(0, z - ON.bend) * 0.359 + t, bd = ON.board, rest = (x, y, t) => [X + x, slope(0.94, t), 0.94, y, -ON.slope, 0];
    // x, z, turned, hips, how much the car carries, bend of the back, twist
    this.body = new Track([[0, [s[0], s[1], s[2], 0.888 + g, 0, 0.02, 0], 1], [0.45, [1.02, 0.90, -1.54, 0.888 + g, 0, 0.05, 0], 1], [0.92, [1.00, 0.90, -1.52, 0.892 + g, 0, 0.16, 0]], [1.28, [0.93, 0.88, -1.48, 0.97 + g, 0.25, 0.32, 0]], [1.66, [0.74, 0.79, -1.38, 1.20, 0.9, 0.36, 0]], [2.00, [0.55, 0.62, -1.10, 1.29, 1, 0.38, 0]], [2.32, [0.40, 0.45, -0.62, 1.26, 1, 0.36, 0]], [2.66, [0.29, 0.335, -0.18, 1.165, 1, 0.24, 0]], [3.02, [X, Z + 0.01, 0, SIT + 0.006, 1, 0.12, 0]], [TOP, [X, Z, 0, SIT, 1, 0.05, 0], 1]]);
    this.path = [
      new Track([[0, L0, 1], [0.60, L0, 1], [0.86, [0.80, 0.42, 0.98, -1.52, 0.35, 0]], [1.12, [0.625, bd + tl, 1.00, -1.54, 0.04, 0], 1], [1.78, [0.625, bd + tl, 1.00, -1.54, 0.35, 0], 1], [2.10, [0.56, 0.80, 0.93, -1.20, 0.70, 0]], [2.32, [0.44, 0.82, 0.93, -0.65, 0.30, 0]], [2.66, rest(0.108, 0.12, tl), 1], [9, rest(0.108, 0.12, tl), 1]]),
      new Track([[0, R0, 1], [0.25, R0, 1], [1.12, [R0[0], R0[1], R0[2], R0[3], 0.06, 1], 1], [1.30, [R0[0], R0[1], R0[2], R0[3], 0.55, 1]], [1.50, [0.80, 0.56, 0.72, -1.48, 0.75, 0]], [1.66, [0.60, 0.785, 0.70, -1.44, 0.40, 0]], [1.86, [0.33, fl + tr, 0.68, -1.25, 0, 0], 1], [2.36, [0.33, fl + tr, 0.68, -1.25, 0.15, 0], 1], [2.60, [0.20, fl + 0.13, 0.80, -0.60, 0.20, 0]], [2.88, rest(-0.108, -0.12, tr), 1], [9, rest(-0.108, -0.12, tr), 1]])];
    this.knee = [new Track([[0, [0.12, 0, 1], 1], [0.6, [0.12, 0.1, 1], 1], [1.05, [0.22, 0.6, 1]], [1.8, [0.25, 0.4, 1]], [2.6, [0.16, 0.8, 1], 1], [9, [0.16, 0.9, 1], 1]]), new Track([[0, [0.12, 0, 1], 1], [1.2, [0.12, 0, 1]], [1.55, [0.10, 0.25, 1]], [2.4, [0.16, 0.5, 1]], [3.0, [0.16, 0.8, 1], 1], [9, [0.16, 0.9, 1], 1]])];
  }
  /** On the top rail of the seat's side, and on the rim of the wheel, at an angle round it from its left. */
  gRail() { return hand([0.545, 1.268, 0.10], [-0.88, -0.44, -0.15], [0.05, -0.42, 0.90], 1.05, 0.016); }
  gRim(i, an, lift = 0) {
    const u = this.rimM ||= new M4().makeRotationX(-ON.tilt), R = ON.rim, ca = cos(an), sa = sin(an), T = v => a.set(...v).applyMatrix4(u).toArray(), at = T([ca * (R + 0.002), 0.004 + lift, sa * (R + 0.002)]), t = T(i ? [sa, 0, -ca] : [-sa, 0, ca]), e = T([ca * 0.80, -0.60, sa * 0.80]); return tool([ON.wheel[0] + at[0], ON.wheel[1] + at[1], ON.wheel[2] + at[2]], t, e, 0.50, 1.12, 0.0135);
  }
  /** Where a hand is on the rim now: it goes round with the wheel as far as it likes to, then lets go and takes hold again. */
  hold(i) { const g = this.grip[i], o = this.car.st * ON.gear, u = clamp(g.n / 0.30, 0, 1), e = u * u * (3 - 2 * u), an = lerp(g.was ?? g.a, RIM0[i] + clamp(g.a - (o - g.o0) - RIM0[i], -0.72, 0.72), e); return this.gRim(i, an, 0.045 * sin(PI * u) * (g.was === undefined ? 0 : 1)); }
  shuffle(dt) { const o = this.car.st * ON.gear; for (const i of [0, 1]) { const g = this.grip[i]; if (g.o0 === undefined) { g.o0 = o; g.a = RIM0[i]; g.was = undefined; g.n = 9; } g.n += dt; const now = RIM0[i] + clamp(g.a - (o - g.o0) - RIM0[i], -0.72, 0.72), far = now - RIM0[i]; /* past that the rim slips through his fingers */ if (g.n > 0.34 && this.grip[1 - i].n > 0.30 && abs(far) > (this.w0 === o ? 0.30 : 0.52)) { g.was = now; g.a = RIM0[i] + clamp(far * 0.55, -0.35, 0.35); g.o0 = o; g.n = 0; } } this.w0 = o; }
  gHook() { const H = ON.hook; return hand([H[0] + 0.012, H[1] + 0.022, H[2] - 0.010], [-0.80, 0.30, 0.35], [0.05, 0.35, -0.93], 0.95, 0.006); }
  cues(t) {
    const A = this.act, G = this.hero.gear, once = this.once(t), C = this.car, snd = (n, v, r) => this.sound?.play(n, v, { pos: [C.pos.x, C.pos.z], rate: r }), was = this.took[1];
    once(0, 0, () => { A.set('L', this.gHook(), 0.55, 0.3); for (const g of this.grip) g.o0 = undefined; this.shuffle(0); }); once(1, 0.60, () => { G.hook = this.hook; this.hang0 = t; snd('handle', 0.16, 1.25); }); this.hook.k = this.took[1] ? clamp((t - this.hang0) / 0.12, 0, 1) : 0;
    once(2, 0.62, () => A.set('R', () => this.gRail(), 0.55, 0.2)); once(3, 0.76, () => A.set('L', () => this.hold(0), 0.50, 0.12)); once(4, 1.10, () => { C.vb[2] -= 0.05; snd('creak', 0.14, 0.9); }); once(5, 2.40, () => A.set('R', () => this.hold(1), 0.62, 0.15)); once(6, 2.62, () => { C.vb[0] -= 0.10; snd('creak', 0.10, 1.1); });
  }
  uncues(t) {
    const A = this.act, G = this.hero.gear, once = this.once(t, true), C = this.car; once(0, 9, () => A.set('R', () => this.hold(1), 0.1)); once(1, 2.86, () => A.set('R', () => this.gRail(), 0.6, 0.2)); once(2, 1.02, () => { A.set('L', this.gHook(), 0.46, 0.15); A.set('R', null, 0.6); }); once(3, 0.42, () => { this.hang0 = t; }); if (this.took[3]) this.hook.k = clamp(1 - (this.hang0 - t) / 0.10, 0, 1); once(4, 0.22, () => { G.hook = null; A.set('L', null, 0.6); });
  }
  getDown(pl) {
    this.spot(STEP, a); b.copy(a); b.y = a.y = heightAt(a.x, a.z); this.firm(b, 0.28); if (hypot(b.x - a.x, b.z - a.z) > 0.06) { this.note('There is no room to get down here', 'The left side has to be clear'); return; }
    this.state = 'down'; this.t = 0; this.back = TOP; this.took = []; const g = this.g0 = heightAt(a.x, a.z) - this.car.y; this.from = [1.04, 0.92, -1.50]; this.foot0 = [[0.87, g + this.leg[0].toe, 1.03, -1.50, 0, 1], [0.86, g + this.leg[1].toe, 0.80, -1.60, 0, 1]]; this.script();
  }
  /** Read the tracks at t, and put the driver where they say. */
  place(t) {
    const B = this.body.at(t), v = this.now ||= {}, C = this.car, go = this.state !== 'start'; v.k = clamp(B[4], 0, 1); v.hip = B[3] + this.up; v.foot = this.path.map(k => k.at(t)); v.knee = this.knee.map(k => k.at(t)); const p = this.hero, m = p.mesh, k = smooth(v.k, 0, 1);
    q.copy(this.Gq).slerp(this.Fq, 0.6 * k); a.set(B[0], 0, B[1]); b.copy(a).applyMatrix4(this.G); a.y = v.hip; a.applyMatrix4(this.F); c.set(0, v.hip, 0).applyQuaternion(q); a.sub(c); m.position.copy(b.lerp(a, k)); m.quaternion.copy(q).multiply(q1.setFromAxisAngle(Y, B[2])); m.updateMatrix(); m.updateMatrixWorld(true);
    // backing, he looks over his shoulder across the empty seat, and turns a little with it
    const A = this.act, bend = B[5] + this.bow, rear = this.rear = damp(this.rear || 0, go && this.state === 'ride' && C.v < -0.12 ? 1 : 0, 4.5, this.dt || 0.016), way = clamp(C.st, -0.5, 0.5) * (1 - rear) - rear * 2.2; if (A) { A.want.look = (this.view ||= new V()).set(...(!go ? this.view2 : t < 0.7 ? ON.hook : t < 1.9 ? [0.3, 1.0, 0.7] : t < 2.9 ? [0.2, 1.2, 1.6] : [ON.sit[0] + 7 * sin(way), 1.60, 0.3 + 7 * cos(way)])).applyMatrix4(this.F); A.want.lean = A.lean = bend; A.want.twist = A.twist = B[6] - 0.30 * rear; A.want.tilt = this.tip = damp(this.tip || 0, k * (-C.roll * 0.6 + clamp(C.v * C.v * tan(C.st) / BASE * 0.022, -0.07, 0.07)), 6, this.dt); A.m.copy(this.F); A.mq.copy(this.Fq); }
    if (go) { this.snug = this.state === 'mount' ? smooth(t, 2.65, TOP) : damp(this.snug || 0, 1, 1.8, this.dt); for (const l of p.cloths) { l.bench(this.F, ON.seat + 0.004, ON.sit[1] - 0.16, ON.front + 0.012, smooth(t, 2.40, 2.95)); l.snug = this.snug; } }
  }

  // ---------------------------------------------------------------- each frame
  step(dt, pl, m, mag, cam) {
    const C = this.car; if (this.walk || !this.on) return null; this.t += dt; this.dt = dt; this.bow = 0; const v0 = C.v;
    if (this.state === 'ride') this.steer(dt, m, mag, cam); else { this.wantV = 0; if (this.state !== 'start') this.wantS = this.state === 'down' ? 0 : C.st; } this.roll(dt); if (this.state === 'ride') this.clear(); if (this.state === 'start') this.turning(min(this.t, CRANK)); this.alone(dt); C.update(dt); this.floor = C.y; this.frames();
    const k = 1 - Math.exp(-18 * dt); this.up += (clamp(-(C.bob?.[0] || 0) * 0.45, -0.010, 0.010) * (this.state === 'start' ? 0 : 1) - this.up) * k; this.bow = this.bw = damp(this.bw || 0, this.state === 'ride' ? clamp((C.v - v0) / max(dt, 1e-3) * 0.022, -0.07, 0.05) : 0, 6, dt); this.shuffle(dt);
    let t, T = TOP; if (this.state === 'start') { t = min(this.t, CRANK); T = CRANK; } else if (this.state === 'mount') { t = this.t; this.cues(t); if (t >= TOP) { this.state = 'ride'; this.shift = 0; if (!this.told) { this.told = true; this.note(matchMedia('(pointer: coarse)').matches ? 'Push forward to drive. Tap Run to go faster' : 'Forward to drive. Hold Shift to go faster', 'Pull back to stop, and keep pulling to back up'); } } } else if (this.state === 'down') { this.back -= dt * (1.22 - 0.42 * smooth(this.back, 1.0, 1.3) * (1 - smooth(this.back, 1.7, 2.0))); t = max(0, this.back); this.uncues(t); /* the long step down is taken with care */ } else t = TOP;
    const going = this.state !== 'start'; this.k = going ? smooth(t, 1.0, 3.0) : 0; this.place(min(t, T)); { const H = this.hook; H.p.set(...ON.hook).applyMatrix4(this.F); H.p.y += 0.004; H.yaw = C.yaw; }
    const M = this.hero.mesh; pl.pos.x = M.position.x; pl.pos.z = M.position.z; pl.y = pl.pos.y = lerp(C.y + this.g0, C.y + this.now.hip - 0.888, this.now.k); pl.yaw = wrap(C.yaw + this.body.at(min(t, T))[2]); pl.vel.set(sin(C.yaw) * C.v, 0, cos(C.yaw) * C.v); pl.grade = 0;
    if (this.state === 'start' && this.t >= CRANK || this.state === 'down' && this.back <= 0) this.landed(pl); return { v: max(0, C.v), tr: this.w * dt, mount: true, x: m.x };
  }
  landed(pl) { this.leave(); this.state = 'left'; const p = this.hero; p.mesh.rotation.set(0, pl.yaw, 0); p.feet.reset(); pl.vel.set(0, 0, 0); pl.y = pl.pos.y = heightAt(pl.pos.x, pl.pos.z); this.floor = undefined; }
  after() { const A = this.act; if (this.on && A) A.m.copy(this.F); }
  /** What the engine does by itself, driven or not: runs, hunts, smokes, lights its lamps, and gives up. */
  alone(dt) {
    const C = this.car; C.run = damp(C.run, this.alive ? 1 : 0, this.alive ? 7 : 5, dt); if (C.run < 0.004 && !this.alive) C.run = 0; const load = this.state === 'ride' ? clamp(abs(C.v) / 8.5 * 0.75 + max(0, (this.wantV || 0) - C.v) * 0.10, 0, 1) : 0; C.rev = damp(C.rev || 0, this.alive ? load + 0.02 * sin(C.t * 1.7) : 0, 3.2, dt); C.lit = damp(C.lit, this.alive ? 0.94 + 0.06 * C.rev : 0, this.alive ? 2.2 : 3.0, dt); if (C.lit < 0.003) C.lit = 0;
    this.fire = (this.fire || 0) + dt * lerp(5.2, 9, C.rev) * C.run; if (this.fire > 1) { this.fire %= 1; if (C.run > 0.5) this.smoke.puff(C, 1, lerp(0.75, 0.5, C.rev) + 0.5 * max(0, load - C.rev)); }
  }
  idle(dt, pl) {
    const C = this.car; if (this.on) return; const r = hypot(pl.pos.x - C.pos.x, pl.pos.z - C.pos.z); C.v = 0; if (this.alive && r > 9 && !this.walk) { if ((this.lone = (this.lone || 0) + dt) > 2.5) { this.alive = false; this.cough(0.6); } } else this.lone = 0; if (r < 130 || this.alive || C.run) { this.alone(dt); C.update(dt); }
  }
  /** Lamps, smoke and sound wherever it is; and taken home when nobody is there to see. */
  tail(dt, cam, pl) {
    const C = this.car, p = cam.position, r = hypot(p.x - C.pos.x, p.z - C.pos.z); C.group.visible = this.on || r < 150 && (p.z > -70 || country(p.x, p.z)) && (p.x < -40 || abroad(p.x, p.z)); this.idle(dt, pl); report('car', C.group.visible, C.pos.x, C.pos.z, C.yaw, -0.9, 3.0, 0.80, this.on ? C.v : 0); this.beam.set(C, cam); this.smoke.update(dt, cam); this.sound?.motor?.(dt, C.pos.x, C.pos.z, C.run, C.rev, abs(C.v), C.jolt); if (this.state !== 'left' || this.walk || this.alive) return;
    const w = cam.getWorldDirection(a), seen = (x, z, far) => { const dx = x - p.x, dz = z - p.z, l = hypot(dx, dz); return l < (country(x, z) ? 16 : 45) || l < far && (dx * w.x + dz * w.z) / l > 0.3; }; if (!C.group.visible || !seen(C.pos.x, C.pos.z, 160) && !seen(HOME.x, HOME.z, country(p.x, p.z) ? 160 : 14)) { if ((this.gone = (this.gone || 0) + dt) > 6) { this.gone = 0; this.home(); } } else this.gone = 0;
  }

  // ---------------------------------------------------------------- driving
  roll(dt) { const C = this.car, to = this.wantV || 0, v = C.v, up = to > v ? lerp(1.7, 0.75, clamp(v / 8, 0, 1)) : v > 0 ? (this.pushed && to > 0.5 ? 1.6 : 3.4) : 2; C.v += clamp(to - v, -up * dt, up * dt); if (abs(C.v) < 0.03 && !to) C.v = 0; const lim = 1.25 * dt; C.st += clamp((this.wantS || 0) - C.st, -lim, lim); this.w = C.v * tan(C.st) / BASE; C.yaw += this.w * dt; C.pos.x += sin(C.yaw) * C.v * dt; C.pos.z += cos(C.yaw) * C.v * dt; }
  shutAt(x, z, r = 0.8) { a.set(x, heightAt(x, z), z); b.copy(a); this.firm(b, r); if (hypot(a.x - b.x, a.z - b.z) > 0.03) return 1; if (!rideable(x, z, z > -8.5 ? -98.7 : -97.2)) return 2; if (narrow(x, z)) return 3; if (x > STABLE.x0 - 1 && x < STABLE.x1 + 1 && z > STABLE.z0 - 1.2 && z < STABLE.z1 + 1) return 3; return 0; }
  /** Drives it on in the mind, towards a heading, for D metres: how far it gets with every wheel and corner clear, and what stops it. */
  run(to, D) {
    const C = this.car, h = 0.5, most = this.most(C.v), v = max(2, C.v); let x = C.pos.x, z = C.pos.z, y = C.yaw, st = C.st; for (let l = h; l <= D; l += h) { const want = clamp(wrap(to - y) * 1.25, -most, most), lim = 1.25 * h / v; st += clamp(want - st, -lim, lim); y += tan(st) / BASE * h; const s = sin(y), k = cos(y); x += s * h; z += k * h; for (const [f, o, r] of FEEL) { const X = x + s * f + k * o, Z = z + k * f - s * o, g = this.shutAt(X, Z, r) || (stood(X, Z, r) ? 4 : 0); if (g) { this.why = g; return l - h; } } } return D;
  }
  most(v) { return min(0.68, atan(BASE * 2.6 / max(0.5, v * v))); }
  /** The heading to steer for: the one that is asked, or the nearest to it by which the car gets through. */
  along(to) {
    const v = this.car.v, D = min(15, 3.4 + v * 0.5 + v * v / 5); if (this.rut && this.run(to, 1.5) >= 1.5) { this.lead = undefined; this.block2 = 0; this.free = 9; return to; } if (this.lead !== undefined && --this.wait > 0 && abs(wrap(to - this.ask)) < 0.05) return wrap(to + this.lead); this.wait = 5; this.ask = to; let best = 1e9; const got = this.lead || 0; this.lead = 0; for (const e of [0, 0.18, -0.18, 0.36, -0.36, 0.56, -0.56, 0.78, -0.78, 1.02, -1.02, 1.3, -1.3]) { const f = this.run(to + e, D), c = (1 - f / D) * 5 + abs(e) * 0.8 + (e && e * got < 0 ? 0.25 : 0); if (c < best) { best = c; this.lead = e; this.free = f; this.block2 = f < D ? this.why : 0; } if (!e && f >= D) break; } return wrap(to + this.lead);
  }
  /** Between garage and gate she keeps to her own ruts, if that is anything like the way he wants to go. */
  ruts(to) {
    const { x, z } = this.car.pos; this.rut = 0; if (z > -4.6 || x < -108) return to; const f = sin(this.car.yaw), g = cos(this.car.yaw); for (const d of z < -10 || x > -103 ? (g < -0.2 || f > 0.5 ? [-1, 1] : [1, -1]) : (f > 0 ? [-1, 1] : [1, -1])) { const p = driveway(x, z, d, 2.6), far = driveway(x, z, d, 7); if (p.off > 1.7 || p.left > 0.01) continue; const h = atan2(p.x - x, p.z - z); if (abs(wrap(h - this.car.yaw)) < 1.2 && (abs(wrap(to - h)) < 0.75 || abs(wrap(to - atan2(far.x - x, far.z - z))) < 0.75)) { this.rut = z > -14 ? 2.6 : z < -19 ? 2.8 : 4; return h; } } return to;
  }
  steer(dt, m, mag, cam) {
    const C = this.car, s = sin(cam.yaw), k = cos(cam.yaw), wx = -m.y * s - m.x * k, wz = -m.y * k + m.x * s; this.pushed = mag > 0.12; let want = 0, st = C.st * (C.v ? 0.9 : 1), back = false;
    if (this.pushed) { const raw = atan2(wx, wz), er0 = wrap(raw - C.yaw); back = abs(er0) > 2.15; if (back) { this.held = (this.held || 0) + dt; if (C.v < 0.05 && (this.held > 0.35 || C.v < 0)) { want = m.run ? -1.9 : -1.2; st = clamp(wrap(er0 - PI) * 1.1, -0.55, 0.55); } } else { this.held = 0; const er = wrap(this.along(this.ruts(raw)) - C.yaw), most = this.most(C.v); st = clamp(er * 1.25, -most, most); want = (m.run ? 8.6 : 3.4) * min(1, 0.45 + mag * 0.55); want *= clamp(1 - C.pitch * -1.4, 0.55, 1.15); if (this.rut) want = min(want, this.rut); if (abs(er) > 0.25) want = min(want, lerp(4.2, 1.7, smooth(abs(er), 0.25, 1.1))); } } else this.held = 0;
    const fs = sin(C.yaw), fc = cos(C.yaw); let hit = 0; if (this.pushed && !back) { if (this.block2) { want = min(want, sqrt(max(0, this.free - 0.25) * 4.4)); if (this.free < 0.6) hit = this.block2; } } else this.lead = undefined; const wall = () => this.shutAt(C.pos.x - fs * 1.05, C.pos.z - fc * 1.05, 0.62); if (back && wall()) want = 0;
    if (!back) want = min(want, sqrt(clearWay(C.pos.x, C.pos.z, C.yaw, 3.05, 0.78, 14 + C.v * C.v / 4.4, C.y) * 4.4));
    // no room to finish the turn: he backs off with the wheel hard over and has another go at it, as anyone would
    if (!this.pushed || back) this.shunt = this.goes = 0; else { const er = wrap(atan2(wx, wz) - C.yaw); if (this.shunt > 0) { this.shunt -= dt; if (wall()) this.shunt = 0; else { want = -1.25; st = -Math.sign(er) * 0.62; hit = 0; } } else if (hit && abs(C.v) < 0.12 && abs(er) > 0.35 && (this.goes || 0) < 4) { this.shunt = 1.7; this.goes = (this.goes || 0) + 1; this.lead = undefined; } else if (C.v > 2.2) this.goes = 0; }
    if (hit && this.pushed && !back && C.v < 0.25) { this.stuck = (this.stuck || 0) + dt; if (this.stuck > 1.1 && !(this.said > 0)) { this.said = 9; hit === 3 ? this.note('The motor car would frighten the horses in there', 'Leave it outside') : hit === 2 ? this.note('The motor car cannot go in among the houses', 'Get down, or drive out by the gate') : this.note('There is no way through here', 'Pull back, and keep pulling, to back up'); } } else this.stuck = 0; this.said = max(0, (this.said || 0) - dt); this.wantV = want; this.wantS = st;
  }
  /** Wheels, body and lamps are kept out of whatever is solid: shifted, and turned by the push. */
  clear() {
    const C = this.car; for (let it = 0; it < 4; it++) {
      const s = sin(C.yaw), k = cos(C.yaw); let px = 0, pz = 0, tq = 0; for (const [f, o, r] of BODY) { a.set(C.pos.x + s * f + k * o, 0, C.pos.z + k * f - s * o); b.copy(a); b.y = a.y = heightAt(a.x, a.z); this.firm(b, r); const lim = (b.z > -8.5 ? -98.2 : -96.2) - r; if (b.x > lim && backs(b.x, b.z)) b.x = lim; const dx = b.x - a.x, dz = b.z - a.z; if (hypot(dx, dz) < 1e-4) continue; const lat = dx * k - dz * s, fw = dx * s + dz * k, u = f / 1.6; tq += lat * u / (1 + u * u) / 1.6 - fw * o * 0.3; const j = 1 / (1 + u * u), X = s * fw + k * lat * j, Z = k * fw - s * lat * j; if (abs(X) > abs(px)) px = X; if (abs(Z) > abs(pz)) pz = Z; }
      if (!px && !pz && !tq) break; C.pos.x += clamp(px * 0.8, -0.05, 0.05); C.pos.z += clamp(pz * 0.8, -0.05, 0.05); C.yaw += clamp(tq, -0.012, 0.012); if (it === 0 && (px * s + pz * k) * C.v < -0.004) C.v *= 0.80;
    }
    const d = this.deep(), P = this.fit ??= { x: 1e9, z: 0, yaw: 0, d: 0 }; if (d > 0.03 && d >= P.d - 1e-4 && hypot(P.x - C.pos.x, P.z - C.pos.z) < 0.35) { C.pos.x = P.x; C.pos.z = P.z; C.yaw = P.yaw; C.v = 0; } else { P.x = C.pos.x; P.z = C.pos.z; P.yaw = C.yaw; P.d = d; }
  }
  deep() { const C = this.car, s = sin(C.yaw), k = cos(C.yaw); let m = 0; for (const [f, o, r] of BODY) { a.set(C.pos.x + s * f + k * o, 0, C.pos.z + k * f - s * o); a.y = heightAt(a.x, a.z); b.copy(a); this.firm(b, r); m = max(m, hypot(b.x - a.x, b.z - a.z)); } return m; }
  /** Nobody walks through it while it stands. */
  push(p, r) {
    const C = this.car; if (!C.group.visible || this.on) return; const s = sin(C.yaw), k = cos(C.yaw), dx = p.x - C.pos.x, dz = p.z - C.pos.z; if (dx * dx + dz * dz > 14) return; let x = dx * k - dz * s, z = dx * s + dz * k, hit = false; for (const [x0, x1, z0, z1] of [[-0.76, 0.76, -0.74, 2.36], [-0.15, 0.15, 2.3, 2.47]]) { const cx = clamp(x, x0, x1), cz = clamp(z, z0, z1), ox = x - cx, oz = z - cz, l = hypot(ox, oz); if (l >= r) continue; hit = true; if (l > 1e-5) { x = cx + ox / l * r; z = cz + oz / l * r; } else { const g = [x - x0 + r, x1 - x + r, z - z0 + r, z1 - z + r], i = g.indexOf(min(...g)); if (i === 0) x = x0 - r; else if (i === 1) x = x1 + r; else if (i === 2) z = z0 - r; else z = z1 + r; } }
    if (hit) { p.x = C.pos.x + x * k + z * s; p.z = C.pos.z - x * s + z * k; }
  }
  block(p, r) { this.push(p, r); }
  boom(x, y, z, dx, dy, dz, most) {
    const C = this.car; if (!C.group.visible || this.on) return most; const s = sin(C.yaw), k = cos(C.yaw), X = x - C.pos.x, Z = z - C.pos.z; if (hypot(X, Z) > 8) return most; const o = [X * k - Z * s, y - C.y, X * s + Z * k], v = [dx * k - dz * s, dy, dx * s + dz * k]; let t0 = 0, t1 = most; for (const [i, lo, hi] of [[0, -0.86, 0.86], [1, 0, 1.55], [2, -0.84, 2.55]]) { if (abs(v[i]) < 1e-6) { if (o[i] < lo || o[i] > hi) return most; continue; } const p = (lo - o[i]) / v[i], g = (hi - o[i]) / v[i]; t0 = max(t0, min(p, g)); t1 = min(t1, max(p, g)); } return t0 < t1 && t0 > 0.02 ? max(0.4, t0) : most;
  }
}
for (const n of ['local', 'spot', 'firm', 'begin', 'pose']) Motoring.prototype[n] = Ride.prototype[n];

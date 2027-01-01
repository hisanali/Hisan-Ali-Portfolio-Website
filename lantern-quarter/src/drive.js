// Driving the cart: the grey stands harnessed by the gate; one calms it, unties it, climbs up by the step, hangs the lamp on its post, takes the reins, and drives.
import * as THREE from '../vendor/three.module.js';
import { Act, hand } from './hands.js';
import { heightAt, resolve } from './layout.js';
import { abroad, backs, clearWay, narrow, report, rideable, stood } from './traffic.js';
import { GARAGE, POST, STABLE, STAND, country } from './land.js';
import { Harness } from './harness.js';
import { AHEAD, Cart, ON } from './cart.js';
import { Ride, Track, flat } from './ride.js';

const V = THREE.Vector3, Q = THREE.Quaternion, M4 = THREE.Matrix4, { clamp, damp, lerp, smoothstep: smooth } = THREE.MathUtils, { sin, cos, abs, max, min, PI, hypot, sqrt, atan2 } = Math, TAU = PI * 2, wrap = a => a - TAU * Math.round(a / TAU), E = PI / 2;
const Y = new V(0, 1, 0), ONE = new V(1, 1, 1), a = new V(), b = new V(), c = new V(), d = new V(), e = new V(), q = new Q(), q1 = new Q(), mA = new M4(), mB = new M4();
const STEP = [1.02, 0.99], HEAD = [0.66, 1.06], TOP = 3.75, SIT = 1.420; // where one stands to climb up, by the cart; how long it takes; how high the hips are, seated
/** What is hard: along from the axle, how far out, and how round. */
const BODY = [[0, 0.70, 0.27], [0, -0.70, 0.27], [-0.72, 0.30, 0.38], [-0.72, -0.30, 0.38], [0.75, 0.30, 0.34], [0.75, -0.30, 0.34], [-1.0, 0.50, 0.19], [-1.0, -0.50, 0.19], [1.0, 0.50, 0.19], [1.0, -0.50, 0.19], [1.5, 0, 0.52], [AHEAD - 0.7, 0, 0.50], [AHEAD - 0.1, 0, 0.50], [AHEAD + 0.55, 0, 0.48], [AHEAD + 1.05, 0, 0.28], [AHEAD + 1.42, 0, 0.20]];

export class Drive extends Ride {
  constructor(roam, hero, scene, mats, sound, note) {
    const cart = new Cart(scene, mats); super(roam, hero, scene, mats, sound, note, { name: 'grey', cart, tack: new Harness(roam.h, mats), home: { x: STAND.x + sin(STAND.yaw) * AHEAD, z: STAND.z + cos(STAND.yaw) * AHEAD, yaw: STAND.yaw }, root: [POST.x + sin(POST.yaw) * 0.079, POST.y - 0.062, POST.z + cos(POST.yaw) * 0.079], took2: [0, 0], rh: [new V(), new V()], w: 0 });
  }
  get base() { return this.byCart ? this.cart : this.h; }
  tie() { const C = this.cart; C.place(STAND.x, STAND.z, STAND.yaw); super.tie(); C.update(1 / 60, this.h.y); this.w = 0; this.took2[0] = this.took2[1] = 0; this.byCart = false; }
  leave() { super.leave(); this.byCart = false; this.took2[0] = this.took2[1] = 0; }
  frames() {
    if (!this.on) return super.frames(); const C = this.cart; this.h.group.updateMatrixWorld(true); this.F.copy(C.box.matrixWorld); this.Fq.setFromRotationMatrix(this.F); this.Gq.setFromAxisAngle(Y, C.yaw); this.G.compose(a.set(C.pos.x, C.y, C.pos.z), this.Gq, ONE);
  }
  near(pl) {
    if (this.walk || this.state === 'calm' || this.state === 'mount' || this.state === 'down') return null; const C = this.cart, h = this.h;
    if (this.state === 'ride') return abs(C.v) < 0.25 && !this.pushed ? this.offDown ||= { use: () => this.getDown(pl), verb: 'Get down', text: () => 'Get down' } : null;
    if (!h.group.visible) return null; this.byCart = true; const l = this.local(pl.pos, d); this.byCart = false; if (l.z < -0.4 || l.z > AHEAD + 2.3 || abs(l.x) > (l.z > 2 ? 1.7 : 2.0)) return null;
    if (l.x < 0.15) return this.offSide ||= { use: () => this.note('Go round to the cart’s left side', 'The step is there'), verb: 'Cart', text: () => 'Go round to the left side' };
    return this.calm ? this.offOn ||= { use: () => this.climb(pl), verb: 'Climb up', text: () => 'Climb up on the cart' } : this.offCalm ||= { use: () => this.befriend(pl), verb: 'Calm', text: () => 'Calm the grey' };
  }
  befriend(pl) { this.byCart = false; super.befriend(pl); }
  climb(pl) { if (this.tied) { this.next = () => this.climb(pl); this.byCart = false; this.go(HEAD, -E, () => this.stroke(pl, true)); } else { this.byCart = true; this.go(STEP, -E, () => this.mount(pl)); } }

  // ---------------------------------------------------------------- up
  mount(pl) {
    const p = this.hero; this.state = 'mount'; this.t = 0; this.len = TOP; this.o.ridden = true; this.took = Array(8).fill(false); this.byCart = true; this.begin(pl); this.script();
    this.act = new Act(p, this.F, function* () { while (true) yield { d: 1e9 }; }); this.act.mq.copy(this.Fq);
  }
  begin(pl) { super.begin(pl); this.g0 = heightAt(pl.pos.x, pl.pos.z) - this.cart.y; this.from[2] = wrap(pl.yaw - this.cart.yaw); }
  script() {
    const f = this.foot0, s = this.from, [L0, R0] = f, g = this.g0, tl = this.leg[0].toe, tr = this.leg[1].toe, fl = ON.floor, slope = (z, t) => fl + max(0, z - 0.985) * 0.359 + t;
    // x, z, turned, hips, how much the cart carries, bend of the back, twist
    this.body = new Track([[0, [s[0], s[1], s[2], 0.888 + g, 0, 0.02, 0], 1], [0.50, [1.01, 1.00, -1.54, 0.888 + g, 0, 0.05, 0], 1], [1.00, [0.99, 0.98, -1.52, 0.892 + g, 0, 0.18, 0]], [1.38, [0.93, 0.96, -1.50, 0.98 + g, 0.2, 0.36, 0]], [1.80, [0.70, 0.94, -1.45, 1.31, 0.8, 0.40, 0]], [2.18, [0.44, 0.90, -1.22, 1.62, 1, 0.34, 0]], [2.55, [0.20, 0.82, -0.62, 1.70, 1, 0.30, 0]], [2.92, [0.05, 0.69, -0.14, 1.60, 1, 0.34, 0]], [3.35, [0, ON.sitZ + 0.03, 0, SIT + 0.015, 1, 0.22, 0]], [TOP, [0, ON.sitZ, 0, SIT, 1, 0.04, 0], 1]]);
    const [sx, sy, sz] = ON.step; this.path = [
      new Track([[0, L0, 1], [0.72, L0, 1], [0.98, [0.86, 0.36, 1.00, -1.52, 0.35, 0]], [1.26, [sx + 0.012, sy + tl, sz + 0.005, -1.54, 0.04, 0], 1], [1.95, [sx + 0.012, sy + tl, sz + 0.005, -1.54, 0.42, 0], 1], [2.22, [0.60, 0.86, 0.97, -1.30, 0.70, 0]], [2.42, [0.44, fl + 0.14, 1.02, -0.85, 0.30, 0]], [2.74, [0.135, slope(1.13, tl), 1.13, 0.12, -ON.slope, 0], 1], [9, [0.135, slope(1.13, tl), 1.13, 0.12, -ON.slope, 0], 1]]),
      new Track([[0, R0, 1], [0.25, R0, 1], [1.22, [R0[0], R0[1], R0[2], R0[3], 0.06, 1], 1], [1.42, [R0[0], R0[1], R0[2], R0[3], 0.58, 1]], [1.62, [0.83, 0.62, 0.83, -1.50, 0.75, 0]], [1.80, [0.62, 1.00, 0.84, -1.48, 0.45, 0]], [2.02, [0.32, fl + tr, 0.86, -1.35, 0, 0], 1], [2.62, [0.32, fl + tr, 0.86, -1.35, 0.20, 0], 1], [2.84, [0.02, fl + 0.15, 0.95, -0.70, 0.25, 0]], [3.12, [-0.135, slope(1.13, tr), 1.13, -0.12, -ON.slope, 0], 1], [9, [-0.135, slope(1.13, tr), 1.13, -0.12, -ON.slope, 0], 1]])];
    this.knee = [new Track([[0, [0.12, 0, 1], 1], [0.7, [0.12, 0.1, 1], 1], [1.15, [0.22, 0.6, 1]], [2.0, [0.25, 0.4, 1]], [2.8, [0.18, 0.5, 1], 1], [9, [0.18, 0.6, 1], 1]]), new Track([[0, [0.12, 0, 1], 1], [1.3, [0.12, 0, 1]], [1.7, [0.15, 0.6, 1]], [2.6, [0.18, 0.3, 1]], [3.2, [0.18, 0.5, 1], 1], [9, [0.18, 0.6, 1], 1]])];
  }
  /** A hand closed round the lamp post, on the iron at the seat's end, on the reins where they lie. */
  gPost() { return hand([ON.post[0] + 0.006, ON.post[1], ON.post[2] - 0.004], [-0.55, 0.05, 0.84], [0.05, 0.99, 0], 1.12, 0.008); }
  gRail() { return hand([ON.rail[0], ON.rail[1] + 0.006, ON.rail[2]], [-0.88, -0.46, 0.05], [0.05, 0.02, 1], 1.05, 0.010); }
  gReins() { return hand([0.03, ON.reins[1] + 0.016, ON.reins[2] - 0.004], [-0.10, -0.60, 0.80], [-0.98, 0.05, -0.10], 1.0, 0.008); }
  fist(s) { const h = this.h, nod = this.nodZ || 0, pl = this.pull || 0; return { ...hand([s * (0.088 + 0.03 * max(0, -s * (h.turn || 0))), 1.640 + 0.02 * pl, 0.905 + nod - 0.09 * pl - 0.10 * max(0, s * (h.turn || 0))], [-0.30 * s, -0.10, 0.95], [0.12 * s, 0.97, 0.20], 1.22, 0.004), one: 1 }; }
  cues(t) {
    const A = this.act, k = this.took, G = this.hero.gear, once = (i, at, fn) => { if (!k[i] && t >= at) { k[i] = true; fn(); } }, H = ON.hook, snd = (n, v, r) => this.sound?.play(n, v, { pos: [this.cart.pos.x, this.cart.pos.z], rate: r });
    once(0, 0, () => A.set('L', { ...hand([H[0] + 0.012, H[1] + 0.022, H[2] - 0.010], [-0.80, 0.45, 0.35], [0.05, 0.35, -0.93], 0.95, 0.006) }, 0.58, 0.3)); once(1, 0.62, () => { G.hook = this.hook; this.hang0 = t; snd('handle', 0.16, 1.25); }); this.hook.k = k[1] ? clamp((t - this.hang0) / 0.12, 0, 1) : 0;
    once(2, 0.30, () => A.set('R', () => this.gRail(), 0.6, 0.2)); once(3, 0.78, () => A.set('L', () => this.gPost(), 0.42, 0.1)); once(4, 1.36, () => snd('creak', 0.20, 0.8)); once(5, 2.14, () => { A.set('L', () => this.gReins(), 0.50, 0.15); }); once(6, 2.42, () => A.set('R', () => { const s = this.fist(1); s.at = [s.at[0] - 0.050, s.at[1] - 0.005, s.at[2] - 0.005]; const o = this.fist(-1); return { ...o, at: s.at }; }, 0.85, 0.1)); once(7, 2.74, () => A.set('L', () => this.fist(1), 0.55, 0.05));
    if (t > 3.30 && !this.part) { this.part = true; A.set('R', () => this.fist(-1), 0.36, 0.05); }
    this.took2[0] = smooth(t, 2.62, 2.72); this.took2[1] = this.took2[0]; this.right = smooth(t, 3.24, 3.32); if (t < 3.3) this.part = false;
  }
  uncues(t) {
    const A = this.act, k = this.took, G = this.hero.gear, H = ON.hook, once = (i, at, fn) => { if (!k[i] && t <= at) { k[i] = true; fn(); } };
    once(0, 9, () => { A.set('R', () => { const s = this.fist(1), o = this.fist(-1); return { ...o, at: [s.at[0] - 0.050, s.at[1], s.at[2]] }; }, 0.30, 0.05); }); once(1, 3.38, () => A.set('L', () => this.gReins(), 0.45, 0.1)); once(2, 3.20, () => A.set('R', () => this.gRail(), 0.75, 0.2)); once(3, 2.62, () => { A.set('L', () => this.gPost(), 0.42, 0.15); }); once(4, 1.02, () => { A.set('L', { ...hand([H[0] + 0.012, H[1] + 0.022, H[2] - 0.010], [-0.80, 0.45, 0.35], [0.05, 0.35, -0.93], 0.95, 0.006) }, 0.42, 0.15); A.set('R', null, 0.6); });
    once(5, 0.46, () => { this.hang0 = t; }); if (k[5]) this.hook.k = clamp(1 - (this.hang0 - t) / 0.10, 0, 1); once(6, 0.26, () => { G.hook = null; A.set('L', null, 0.6); }); this.right = smooth(t, 3.30, 3.40); this.took2[0] = this.took2[1] = smooth(t, 2.66, 2.76);
  }
  getDown(pl) {
    this.byCart = true; this.spot(STEP, a); b.copy(a); b.y = a.y = heightAt(a.x, a.z); this.firm(b, 0.28); if (hypot(b.x - a.x, b.z - a.z) > 0.06) { this.note('There is no room to get down here', 'The left side has to be clear'); return; }
    this.state = 'down'; this.t = 0; this.len = 3; this.h.want = 0; this.took = Array(8).fill(false); this.g0 = heightAt(a.x, a.z) - this.cart.y; const g = this.g0; this.from = [1.02, 0.99, -1.50]; this.foot0 = [[0.86, g + this.leg[0].toe, 1.09, -1.50, 0, 1], [0.85, g + this.leg[1].toe, 0.86, -1.60, 0, 1]]; this.script();
  }
  place(t) {
    const B = this.body.at(t), v = this.now ||= {}, C = this.cart; v.k = clamp(B[4], 0, 1); v.hip = B[3] + this.up; v.foot = this.path.map(k => k.at(t)); v.knee = this.knee.map(k => k.at(t)); const p = this.hero, m = p.mesh, k = smooth(v.k, 0, 1);
    q.copy(this.Gq).slerp(this.Fq, 0.6 * k); a.set(B[0], 0, B[1]); b.copy(a).applyMatrix4(this.G); a.y = v.hip; a.applyMatrix4(this.F); c.set(0, v.hip, 0).applyQuaternion(q); a.sub(c); m.position.copy(b.lerp(a, k)); m.quaternion.copy(q).multiply(q1.setFromAxisAngle(Y, B[2])); m.updateMatrix(); m.updateMatrixWorld(true);
    const A = this.act, bend = B[5] + this.bow; if (A) { A.want.look = (this.view ||= new V()).set(...(t < 0.7 ? ON.hook : t < 2.1 ? [0.2, 1.3, 0.9] : t < 3.2 ? [0, 1.3, 1.6] : [6 * (this.w || 0), 1.9, 7])).applyMatrix4(this.F); A.want.lean = A.lean = bend; A.want.twist = A.twist = B[6]; A.want.tilt = this.tip = damp(this.tip || 0, -C.roll * 0.6 * k, 6, this.dt); A.m.copy(this.F); A.mq.copy(this.Fq); }
    const on = smooth(t, 0.5, 1.2); this.snug = this.state === 'mount' ? smooth(t, 2.95, TOP) : damp(this.snug || 0, 1, 1.8, this.dt); for (const l of p.cloths) { l.bench(this.F, 1.383, 0.388, 0.692, smooth(t, 2.70, 3.25)); l.snug = this.snug; }
  }
  shape() {}

  // ---------------------------------------------------------------- each frame
  step(dt, pl, m, mag, cam) {
    const h = this.h, C = this.cart; if (this.walk) return null; if (this.state === 'calm') { this.o.met = false; this.floor = undefined; return { v: 0, tr: 0, still: true }; }
    if (!this.on) return null; this.t += dt; this.dt = dt; this.bow = 0; const w0 = C.v; if (this.state === 'ride') this.steer(dt, m, mag, cam); else { this.wantV = 0; this.w = damp(this.w, 0, 8, dt); } this.roll(dt); if (this.state === 'ride') this.clear(dt); this.couple(dt);
    h.legs.forEach(l => { if (l.landed) { l.landed = false; this.sound?.hoof(l.at.x, l.at.z, max(abs(h.v), 0.6)); } }); const jolt = clamp(abs(C.vb) * 0.6, 0, 0.12); this.sound?.wheels?.(dt, C.pos.x, C.pos.z, max(abs(C.v), abs(this.w) * 0.75), jolt);
    this.floor = C.y; this.frames(); this.shape(); const run = smooth(C.v, 2, 3.2), k = 1 - Math.exp(-18 * dt), ph = h.ph * TAU; this.up += (clamp(-C.bob * 0.45, -0.008, 0.008) - this.up) * k; this.bow = damp(this.bw || 0, clamp((C.v - w0) / max(dt, 1e-3) * 0.030, -0.09, 0.07) + 0.05 * run + 0.010 * sin(ph * 2) * smooth(C.v, 0.2, 1.4), 7, dt); this.bw = this.bow; this.nodZ = damp(this.nodZ || 0, 0.012 * sin(ph * 2 + 0.6) * smooth(C.v, 0.2, 1.4) * (1 - run), 14, dt);
    let t; if (this.state === 'mount') { t = this.t; this.cues(t); if (t >= TOP) { this.state = 'ride'; if (!this.told) { this.told = true; this.note(matchMedia('(pointer: coarse)').matches ? 'Push forward to drive on. Tap Run to trot' : 'Forward to drive on. Hold Shift to trot', 'Pull back to stop, and keep pulling to back up'); } } } else if (this.state === 'down') { t = max(0, TOP - this.t * 1.22); this.uncues(t); } else { t = 9; this.right = this.took2[0] = this.took2[1] = 1; }
    this.k = smooth(t, 1.2, 3.2); this.place(min(t, TOP)); { const H = this.hook; H.p.set(...ON.hook).applyMatrix4(this.F); H.p.y += 0.004; H.yaw = C.yaw; }
    const M = this.hero.mesh; pl.pos.x = M.position.x; pl.pos.z = M.position.z; pl.y = pl.pos.y = lerp(C.y + this.g0, C.y + this.now.hip - 0.888, this.now.k); pl.yaw = wrap(C.yaw + this.body.at(min(t, TOP))[2]); pl.vel.set(sin(C.yaw) * C.v, 0, cos(C.yaw) * C.v); pl.grade = 0;
    if (this.state === 'down' && this.t * 1.22 >= TOP) this.landed(pl); return { v: max(0, C.v), tr: this.w * dt, mount: true, x: m.x };
  }
  /** The axle goes where it points; the horse, between the shafts, goes with them. */
  roll(dt) { const C = this.cart, to = this.wantV || 0, up = to > C.v ? 1.1 : 2.4; C.v += clamp(to - C.v, -up * dt, up * dt); if (abs(C.v) < 0.02 && !to) C.v = 0; C.w = this.w; C.yaw = C.yaw + this.w * dt; C.pos.x += sin(C.yaw) * C.v * dt; C.pos.z += cos(C.yaw) * C.v * dt; }
  couple(dt) {
    const h = this.h, C = this.cart, dl = clamp(this.w * 0.30, -0.11, 0.11); this.slant = damp(this.slant || 0, dl, 4, dt); h.want = h.v = C.v; h.turn = this.w; h.side = this.w * AHEAD; h.lookTo = this.state === 'ride' ? null : { yaw: 0.15, pitch: 0.05 }; h.yaw = C.yaw - this.w * dt + this.slant; C.fore(e); h.pos.x = e.x - (sin(h.yaw) * h.v + cos(h.yaw) * h.side) * dt; h.pos.z = e.z - (cos(h.yaw) * h.v - sin(h.yaw) * h.side) * dt; h.update(dt, heightAt); C.update(dt, h.y);
  }
  after(dt) {
    super.after(dt); const A = this.act; if (this.on && A) { A.m.copy(this.F); this.harness(dt); }
  }
  /** Reins from the rail they lie on, or from the hands that hold them. */
  harness(dt) {
    const A = this.act, on = this.on && A; for (const i of [0, 1]) { const s = i ? -1 : 1, r = this.rh[i]; this.cart.at([ON.reins[0] * s, ON.reins[1], ON.reins[2]], r); if (on && this.took2[i] > 0) { a.copy(A.L.at); if (i) a.lerp(A.R.at, this.right || 0); r.lerp(a, this.took2[i]); } } const loose = on && this.state === 'ride' ? lerp(0.55, 0.12, clamp((this.pull || 0) + 0.3 * smooth(this.cart.v, 1.5, 3), 0, 1)) : 0.75; this.loose = damp(this.loose ?? 0.75, loose, 5, dt); { const l = on && this.hero.cloths[0]; this.tack.lap = l && l.sit?.k > 0.9 ? p => { const g = this.h.group.matrixWorld; return this.lap(l, e.copy(p).applyMatrix4(g)) - g.elements[13]; } : null; (this.tack.lapped ??= new V()).set(0, 0, 1).transformDirection(this.F).applyQuaternion(q1.copy(this.h.group.quaternion).invert()); } this.tack.update(dt, this.cart, this.rh, this.loose);
  }
  idle(dt, p, pv, cd) {
    const h = this.h; if (this.on) return; this.byCart = false; const l = this.local(p, d), r = hypot(p.x - h.pos.x, p.z - h.pos.z), an = atan2(l.x, l.z), calmed = this.state === 'calm'; this.shy = damp(this.shy || 0, !this.calm && r < 4.5 && pv > 3.4 ? 1 : 0, 3, dt); h.want = h.v = h.turn = h.side = 0; this.w = 0; this.cart.v = 0; this.cart.w = 0;
    h.lookTo = calmed ? { yaw: 0.34, pitch: 0.30 } : r < 9 && abs(an) < 2.5 ? { yaw: clamp(an, -0.70, 0.70), pitch: 0.12 - 0.40 * this.shy } : null; h.update(dt, heightAt); for (const q of h.legs) q.landed = false; this.cart.update(dt, h.y); this.frames(); this.harness(dt); this.tack.lod(cd < 16 ? 0 : 1); this.sound?.wheels?.(dt, this.cart.pos.x, this.cart.pos.z, 0, 0); if (this.walk) this.byCart = this.walk.to === STEP;
  }
  /** How high the coat lies over the knees at a place: what is left of the reins rests on it. */
  lap(l, p) { const x = l.x, low = l.sit.m.elements[13] + l.sit.top + 0.05; let s = 0, y = 0; for (let i = l.D.cols * 3; i < l.n * 3; i += 3) { if (x[i + 1] < low) continue; const d = (x[i] - p.x) ** 2 + (x[i + 2] - p.z) ** 2; if (d > 0.01) continue; const w = Math.exp(-d / 0.0007); s += w; y += w * x[i + 1]; } return s > 0.02 ? y / s + 0.024 /* two layers where it buttons */ : -1e3; }
  tail(dt, cam) { this.cart.group.visible = this.h.group.visible; super.tail(dt, cam); const C = this.cart; report('cart', C.group.visible, C.pos.x, C.pos.z, C.yaw, -1.3, AHEAD + 1.5, 0.85, this.on ? C.v : 0); }
  landed(pl) { super.landed(pl); this.byCart = false; }

  // ---------------------------------------------------------------- driving
  shutAt(x, z, r = 0.95) { a.set(x, heightAt(x, z), z); b.copy(a); this.firm(b, r); if (hypot(a.x - b.x, a.z - b.z) > 0.03) return 1; if (!rideable(x, z, z > -8.5 ? -98.7 : -97.2)) return 2; if (narrow(x, z)) return 3; if (x > STABLE.x0 - 1 && x < STABLE.x1 + 1 && z > STABLE.z0 - 1.2 && z < STABLE.z1 + 1 || x > GARAGE.x0 - 1 && z < GARAGE.z1 + 1) return 3; return 0; }
  along(to) {
    const C = this.cart, far = AHEAD + 2.2 + C.v * C.v / 4, open = y => { const s = sin(y), k = cos(y); for (let f = 1.6; f < far; f += 0.6) { const X = C.pos.x + s * f, Z = C.pos.z + k * f; if (this.shutAt(X, Z, f < AHEAD ? 0.7 : 0.95) || stood(X, Z, 0.95)) return false; } return true; };
    if (abs(wrap(to - C.yaw)) > 1.3 || open(to)) { this.lean2 = 0; return to; } const w = this.lean2 || (wrap(C.yaw - to) < 0 ? -1 : 1); for (let i = 1; i < 11; i++) for (const q of [w, -w]) if (open(to + q * i * 0.10)) { this.lean2 = q; return to + q * i * 0.10; } return C.v < 0.5 ? C.yaw : to;
  }
  steer(dt, m, mag, cam) {
    const C = this.cart, s = sin(cam.yaw), k = cos(cam.yaw), wx = -m.y * s - m.x * k, wz = -m.y * k + m.x * s; this.pushed = mag > 0.12; let want = 0, w = 0, back = false;
    if (this.pushed) { const raw = atan2(wx, wz), er0 = wrap(raw - C.yaw); back = abs(er0) > 2.2; if (back) { this.held = (this.held || 0) + dt; if (C.v < 0.05 && this.held > 0.45) { want = -0.55; w = clamp(-wrap(er0 - PI) * 0.8, -0.16, 0.16); } } else { this.held = 0; const er = wrap(this.along(raw) - C.yaw), lim = lerp(0.44, 0.30, smooth(C.v, 1.0, 3)); want = m.run ? 3.3 : 1.5 * min(1, 0.55 + mag * 0.45); if (abs(er) > 0.35) want = min(want, abs(er) > 1.1 ? 0.45 : 1.15); w = clamp(er * 1.5, -lim, lim); } } else this.held = 0;
    const fs = sin(C.yaw), fc = cos(C.yaw), nose = AHEAD + 1.75; let hit = 0; if (!back) for (let f = nose; f < nose + C.v * C.v / 4 + 1.1; f += 0.35) { const g = this.shutAt(C.pos.x + fs * f, C.pos.z + fc * f, 0.45); if (g) { hit = g; want = min(want, sqrt(max(0, f - nose - 0.1) * 3.2)); break; } } else if (this.shutAt(C.pos.x - fs * 1.3, C.pos.z - fc * 1.3, 0.7)) want = 0;
    if (!back) want = min(want, sqrt(clearWay(C.pos.x, C.pos.z, C.yaw, AHEAD + 1.7, 0.80, 7, C.y) * 3.2));
    if (hit && this.pushed && !back && C.v < 0.25) { this.stuck = (this.stuck || 0) + dt; if (this.stuck > 1.1 && hit > 1 && !(this.said > 0)) { this.said = 9; hit === 3 ? this.note('The cart does not fit in there', 'Get down first') : this.note('The cart cannot go in among the houses', 'Get down, or drive out by the gate'); } } else this.stuck = 0; this.said = max(0, (this.said || 0) - dt);
    this.wantV = want; if (hit && C.v < 0.1 && abs(w) < 0.02) w = 0; this.w = damp(this.w, w, 3, dt); if (abs(this.w) < 0.004 && !w) this.w = 0; this.pull = damp(this.pull || 0, back || !this.pushed && C.v > 0.4 ? 1 : 0, 6, dt);
  }
  /** Wheels, bed, shafts and horse are kept out of whatever is solid: shifted, and turned by the push. */
  clear() {
    const C = this.cart; for (let it = 0; it < 5; it++) {
      const s = sin(C.yaw), k = cos(C.yaw); let px = 0, pz = 0, tq = 0; for (const [f, o, r] of BODY) { a.set(C.pos.x + s * f + k * o, 0, C.pos.z + k * f - s * o); b.copy(a); b.y = a.y = heightAt(a.x, a.z); this.firm(b, r); const lim = (b.z > -8.5 ? -98.5 : -96.2) - r; if (b.x > lim && backs(b.x, b.z)) b.x = lim; const dx = b.x - a.x, dz = b.z - a.z; if (hypot(dx, dz) < 1e-4) continue; const lat = dx * k - dz * s, fw = dx * s + dz * k, u = f / 2.4; tq += lat * u / (1 + u * u) / 2.4 - fw * o * 0.3; const j = 1 / (1 + u * u), X = s * fw + k * lat * j, Z = k * fw - s * lat * j; if (abs(X) > abs(px)) px = X; if (abs(Z) > abs(pz)) pz = Z; }
      if (!px && !pz && !tq) break; C.pos.x += clamp(px * 0.8, -0.04, 0.04); C.pos.z += clamp(pz * 0.8, -0.04, 0.04); C.yaw += clamp(tq, -0.012, 0.012); if (it === 0 && px * s * C.v + pz * k * C.v < -0.004) C.v *= 0.86;
    }
    // jammed with both ends against something: it stands, as far as it had come
    const d = this.deep(), P = this.fit ??= { x: 1e9, z: 0, yaw: 0, d: 0 }; if (d > 0.03 && d >= P.d - 1e-4 && hypot(P.x - C.pos.x, P.z - C.pos.z) < 0.25) { C.pos.x = P.x; C.pos.z = P.z; C.yaw = P.yaw; C.v = 0; this.w = 0; } else { P.x = C.pos.x; P.z = C.pos.z; P.yaw = C.yaw; P.d = d; }
  }
  /** How far any of it is into something solid. */
  deep() {
    const C = this.cart, s = sin(C.yaw), k = cos(C.yaw); let m = 0; for (const [f, o, r] of BODY) { a.set(C.pos.x + s * f + k * o, 0, C.pos.z + k * f - s * o); a.y = heightAt(a.x, a.z); b.copy(a); this.firm(b, r); m = max(m, hypot(b.x - a.x, b.z - a.z)); } return m;
  }
  /** Nobody walks through it while it stands. */
  push(p, r) {
    const C = this.cart; if (!C.group.visible || this.on) return; const s = sin(C.yaw), k = cos(C.yaw), dx = p.x - C.pos.x, dz = p.z - C.pos.z; if (dx * dx + dz * dz > 12) return; let x = dx * k - dz * s, z = dx * s + dz * k; for (const [x0, x1, z0, z1] of [[-0.62, 0.62, -1.11, 1.33], [0.62, 0.90, -0.60, 0.60], [-0.90, -0.62, -0.60, 0.60], [-0.53, 0.53, 1.3, 2.3]]) { const cx = clamp(x, x0, x1), cz = clamp(z, z0, z1), ox = x - cx, oz = z - cz, l = hypot(ox, oz); if (l >= r) continue; if (l > 1e-5) { x = cx + ox / l * r; z = cz + oz / l * r; } else { const g = [x - x0 + r, x1 - x + r, z - z0 + r, z1 - z + r], i = g.indexOf(min(...g)); if (i === 0) x = x0 - r; else if (i === 1) x = x1 + r; else if (i === 2) z = z0 - r; else z = z1 + r; } }
    p.x = C.pos.x + x * k + z * s; p.z = C.pos.z - x * s + z * k;
  }
  block(p, r) { this.push(p, r); super.block(p, r); }
  /** The boom of the eye stops short of the load. */
  boom(x, y, z, dx, dy, dz, most) {
    const C = this.cart; if (!C.group.visible || this.on) return most; const s = sin(C.yaw), k = cos(C.yaw), X = x - C.pos.x, Z = z - C.pos.z; if (hypot(X, Z) > 8) return most; const o = [X * k - Z * s, y - C.y, X * s + Z * k], v = [dx * k - dz * s, dy, dx * s + dz * k]; let t0 = 0, t1 = most; for (const [i, lo, hi] of [[0, -1.02, 1.02], [1, 0.1, 1.62], [2, -1.24, 1.45]]) { if (abs(v[i]) < 1e-6) { if (o[i] < lo || o[i] > hi) return most; continue; } const p = (lo - o[i]) / v[i], g = (hi - o[i]) / v[i]; t0 = max(t0, min(p, g)); t1 = min(t1, max(p, g)); } return t0 < t1 && t0 > 0.02 ? max(0.4, t0) : most;
  }
}

/** The bay to ride and the cart to drive, minded as one. */
export class Mounts {
  constructor(...l) { this.list = l; l.forEach((r, i) => r.others = l.filter(o => o !== r)); }
  get now() { return this.list.find(r => r.busy); }
  get on() { return !!this.now?.on; }
  get k() { return this.now?.k ?? 0; }
  get far() { return this.now?.cart ? 6.2 : this.now?.car ? 6.0 : 4.9; }
  get busy() { return !!this.now; }
  near(pl) { const n = this.now; if (n) return n.near(pl); for (const r of this.list) { const o = r.near(pl); if (o) return o; } return null; }
  step(...a) { return this.now?.step(...a) ?? null; }
  drive(...a) { return this.now?.drive(...a) ?? null; }
  after(dt) { for (const r of this.list) r.after(dt); }
  tail(...a) { for (const r of this.list) r.tail(...a); }
  reset() { for (const r of this.list) r.reset(); }
  push(...a) { for (const r of this.list) r.push?.(...a); }
  boom(x, y, z, dx, dy, dz, m) { return this.list.reduce((q, r) => r.boom?.(x, y, z, dx, dy, dz, q) ?? q, m); }
}

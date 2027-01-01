// Riding the bay: making friends with it at the rail, untying it, climbing on from the left, the riding itself, and getting down again.
import * as THREE from '../vendor/three.module.js';
import { Act, hand } from './hands.js';
import { heightAt, resolve } from './layout.js';
import { abroad, backs, clearWay, narrow, report, rideable, stood } from './traffic.js';
import { GARAGE, RAIL, STABLE, TIED, country, rideKeep } from './land.js';
import { Cord, HOOK, SEAT, Strip, Tack } from './tack.js';
import { Kit } from './geo.js';

const V = THREE.Vector3, Q = THREE.Quaternion, M4 = THREE.Matrix4, { clamp, damp, lerp, smoothstep: smooth } = THREE.MathUtils, { sin, cos, abs, max, min, PI, hypot, sqrt, atan2 } = Math, TAU = PI * 2, wrap = a => a - TAU * Math.round(a / TAU), E = PI / 2;
const X = new V(1, 0, 0), Y = new V(0, 1, 0), ONE = new V(1, 1, 1), a = new V(), b = new V(), c = new V(), d = new V(), e = new V(), q = new Q(), q1 = new Q(), q2 = new Q(), mA = new M4(), mB = new M4(), eu = new THREE.Euler();
const SIDE = [0.76, 0.00], HEAD = [0.66, 1.06]; // where one stands to climb on, and to make friends, seen from the horse

/** Values that change through time, eased where they rest and flowing where they do not. A key: [t, value or function, rest?]. */
export class Track {
  constructor(keys) { this.k = keys; this.n = keys.length; }
  at(t) {
    const K = this.k, v = i => typeof K[i][1] === 'function' ? K[i][1]() : K[i][1]; let i = 0; while (i < this.n - 2 && t > K[i + 1][0]) i++; const p = v(i), r = v(i + 1), T = K[i + 1][0] - K[i][0], u = clamp((t - K[i][0]) / T, 0, 1), u2 = u * u, u3 = u2 * u;
    const slope = (j, L) => { if (K[j][2] || j === 0 || j === this.n - 1) return L.map(() => 0); const A = v(j - 1), B = v(j + 1), g = K[j + 1][0] - K[j - 1][0]; return A.map((x, m) => (B[m] - x) / g * T); }, s0 = slope(i, p), s1 = slope(i + 1, r);
    return p.map((x, m) => (2 * u3 - 3 * u2 + 1) * x + (u3 - 2 * u2 + u) * s0[m] + (3 * u2 - 2 * u3) * r[m] + (u3 - u2) * s1[m]);
  }
}

/** The rope from the rail to the horse's head, with a brass snap at the end of it. */
export class Lead {
  constructor(scene, mats, root) {
    const L = this.len = 1.62, n = this.n = 26; this.c = new Cord(n, L); this.c.drag = 2.4; this.c.stiff = 0.10; this.s = new Strip(mats.rope, n, 0.017, 0.017, 0xb8a67e, 1); this.o = new Float32Array(n * 3); for (let i = 0; i < n; i++) this.o[i * 3 + 1] = 1; this.root = new V(...root); this.end = new V();
    const K = new Kit(); K.tag = 'x'; K.loft('metal', Array.from({ length: 15 }, (_, i) => { const w = -0.5 + (TAU - 0.5) * i / 14; return [sin(w) * 0.013, -0.028 + cos(w) * -0.021, 0]; }), Array.from({ length: 15 }, () => [0.0036, 0.0036]), 7, 0xc8a050); K.tube('metal', [[0, -0.008, 0], [0, 0.016, 0]], 0.0062, 8, 0xc8a050); K.tube('metal', Array.from({ length: 13 }, (_, i) => [cos(i / 12 * TAU) * 0.010, 0.024 + sin(i / 12 * TAU) * 0.009, 0]), 0.0026, 6, 0xc8a050);
    this.snap = new THREE.Group(); this.snap.add(new THREE.Mesh(kitGeo(K), mats.metal)); this.group = new THREE.Group(); this.group.add(this.s.mesh, this.snap); scene.add(this.group);
  }
  /** hold: a point in the world the snap is at, or null when it has been let go. */
  update(dt, hold) {
    const C = this.c, n = this.n; if (C.fresh) { C.fresh = false; const h = hold ?? a.copy(this.root).setY(0.1); for (let i = 0; i < n; i++) { const f = i / (n - 1); b.lerpVectors(this.root, h, f); b.y -= sin(PI * f) * 0.4; b.toArray(C.x, i * 3); } C.v.fill(0); for (let i = 0; i < 40; i++) this.go(1 / 60, hold); }
    this.go(dt, hold); this.s.draw(C.x, this.o); const x = C.x, k = (n - 1) * 3; this.end.fromArray(x, k); b.fromArray(x, k - 6).sub(this.end).normalize(); this.snap.position.copy(this.end); this.snap.quaternion.setFromUnitVectors(Y, b); if (hold) this.snap.position.addScaledVector(b, 0.028);
  }
  go(dt, hold) { const C = this.c; C.pin(0, this.root); if (hold) C.pin(this.len, hold); C.step(dt, c => { const x = c.x; for (let i = 1; i < c.n; i++) { const k = i * 3, g = heightAt(x[k], x[k + 2]) + 0.012; if (x[k + 1] < g) x[k + 1] = g; } }, 12); }
}
function kitGeo(K) { const g = new THREE.BufferGeometry(), p = [], n = [], cc = [], u = [], ix = []; for (const B of K.b.values()) { const o = p.length / 3; p.push(...B.p); n.push(...B.n); cc.push(...B.c); u.push(...B.u); for (const i of B.i) ix.push(i + o); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; }

const LEG = [['LThigh', 'LCalf', 'LFoot', 'LToe0'], ['RThigh', 'RCalf', 'RFoot', 'RToe0']], BODY = [[-0.72, 0.36], [-0.2, 0.40], [0.35, 0.38], [0.95, 0.27], [1.42, 0.20]];
/** Palm laid flat: at = the place touched, o = out from it, f = the way the fingers lie. */
export const flat = (k, at, o, f, curl = 0.12) => { a.set(...o).normalize(); b.set(...f); b.addScaledVector(a, -b.dot(a)).normalize(); c.crossVectors(a, b); if (k === 'L') c.negate(); return { at, f: b.toArray(), s: c.toArray(), curl, r: 0.004 }; };

const NONE = [];
export const legs = hero => { const R = hero.rig, A = R.at, P = n => new V().setFromMatrixPosition(R.restW[A[n]]), rq = n => new Q().setFromRotationMatrix(R.restW[A[n]]); return LEG.map(n => { const [H, K, F, T] = n.map(P); return { n, l1: H.distanceTo(K), l2: K.distanceTo(F), d1: K.clone().sub(H).normalize(), d2: F.clone().sub(K).normalize(), q1: rq(n[0]), q2: rq(n[1]), q3: rq(n[2]), ball: T.clone().sub(F), toe: T.y }; }); };

const h_ = o => !!o.h?.group.visible;
export class Ride {
  constructor(roam, hero, scene, mats, sound, note, o = {}) {
    this.name = 'bay'; this.home = TIED; this.root = [RAIL.x + 0.052, RAIL.y - 0.03, TIED.z + 0.02]; Object.assign(this, o); this.o = roam; this.h = roam.h; this.hero = hero; this.sound = sound; this.note = note; this.tack ??= new Tack(this.h, mats); this.lead = new Lead(scene, mats, this.root); this.state = 'tied'; this.calm = false; this.k = 0; this.t = 0; this.act = null; this.F = new M4(); this.Fq = new Q(); this.G = new M4(); this.Gq = new Q(); this.hold = [null, null]; this.runT = 0; this.wasV = 0; this.feet = [0, 1].map(() => ({ p: new V(), q: new Q() })); this.shut = 0; this.told = false; this.fork = 0; this.rise = 0; this.up = 0; this.hook = { p: new V(), k: 0, yaw: 0 };
    this.leg = legs(hero);
    roam.rider = this; this.tie();
  }
  get on() { return this.state === 'mount' || this.state === 'ride' || this.state === 'down'; }
  get busy() { return this.on || this.state === 'calm' || !!this.walk; }
  /** Back at the rail, saddled, the rope on it. */
  tie() { const h = this.h; h.v = h.want = h.turn = 0; h.side = 0; h.place(this.home.x, this.home.z, this.home.yaw, heightAt); h.y0 = undefined; h.lookTo = null; h.update(1 / 60, heightAt); this.o.what = 'tied'; this.state = 'tied'; this.tied = true; this.lead.c.fresh = true; if (this.tack.rein) this.tack.rein.fresh = true; }
  reset() { this.leave(); this.calm = false; this.tie(); }
  /** Kept out of whatever is solid, and out of the other horse with all it draws. */
  firm(p, r) { if (!this.car && p.z < GARAGE.z1 + 0.6 + r && p.x > -106 && p.x < -96) p.z = GARAGE.z1 + 0.6 + r; /* no horse goes in with the motor car, nor down the slit beside it */ resolve(p, r, true); if (r > 0.31) rideKeep(p, r); for (const o of this.others || NONE) o.block(p, r); }
  block(p, r) {
    const h = this.h; if (!h.group.visible) return; const s = sin(h.yaw), k = cos(h.yaw), dx = p.x - h.pos.x, dz = p.z - h.pos.z, f = clamp(dx * s + dz * k, -0.95, 1.05), ox = dx - s * f, oz = dz - k * f, l = hypot(ox, oz), R = r + 0.36; if (l >= R) return; const X = l > 1e-4 ? ox / l : k, Z = l > 1e-4 ? oz / l : -s; p.x += X * (R - l); p.z += Z * (R - l);
  }
  leave() { this.act?.stop(); this.act = null; this.walk = null; const p = this.hero; p.ride = null; for (const l of p.cloths) { l.astride(null); l.bench(null); } p.gear.hook = null; this.k = 0; this.up = 0; this.hold[0] = this.hold[1] = null; for (const I of this.tack.irons) I.k = 0; this.o.ridden = false; }

  // ---------------------------------------------------------------- where the horse is
  frames() {
    const h = this.h; h.group.updateMatrixWorld(true); this.F.copy(this.tack.frame()).multiply(mA.makeTranslation(-SEAT[0], -SEAT[1], -SEAT[2])); this.Fq.setFromRotationMatrix(this.F); this.Gq.setFromAxisAngle(Y, h.yaw); this.G.compose(a.set(h.pos.x, this.floor ?? h.y, h.pos.z), this.Gq, ONE);
  }
  /** What places are measured from: the horse; for one who climbs on a cart, the cart. */
  get base() { return this.h; }
  /** World to the horse's own measures, as it stands. */
  local(p, o) { const h = this.base, s = sin(h.yaw), k = cos(h.yaw), x = p.x - h.pos.x, z = p.z - h.pos.z; return o.set(x * k - z * s, 0, x * s + z * k); }
  spot([x, z], o = new V()) { const h = this.base, s = sin(h.yaw), k = cos(h.yaw); return o.set(h.pos.x + x * k + z * s, 0, h.pos.z - x * s + z * k); }
  inF(w) { return a.copy(w).applyMatrix4(mB.copy(this.F).invert()).toArray(); }
  /** A place on its neck: how far up from the withers, and how far round from its left side to the crest. */
  neck(f, an, out = 0) {
    const C = this.tack.C, NR = C.stn[0].R.length, get = j => { const S = C.stn[j], k = (an / TAU * NR + NR) % NR, i = Math.floor(k), R = lerp(S.R[i % NR], S.R[(i + 1) % NR], k - i) + out; return new V(...C.N.out(cos(an) * R, S.c + sin(an) * R, j * 0.075)).applyMatrix4(this.tack.stM[j]); }, j = clamp(Math.floor(f), 0, 8), p = get(j).lerp(get(j + 1), f - j).applyMatrix4(this.h.group.matrixWorld); return p;
  }

  // ---------------------------------------------------------------- what is offered
  near(pl) {
    if (this.walk || this.state === 'calm' || this.state === 'mount' || this.state === 'down') return null; const h = this.h;
    if (this.state === 'ride') return h.v < 0.35 && !this.pushed ? this.offDown ||= { use: () => this.getDown(pl), verb: 'Get down', text: () => 'Get down' } : null;
    if (!h.group.visible || h.v > 0.3) return null; const l = this.local(pl.pos, d); if (l.z < -1.0 || l.z > 2.3 || abs(l.x) > 1.7) return null;
    if (l.x < 0.15) return this.offSide ||= { use: () => this.note('Go round to the horse’s left side', 'It is climbed from the left'), verb: 'Horse', text: () => 'Go round to its left side' };
    return this.calm ? this.offOn ||= { use: () => this.climb(pl), verb: 'Climb on', text: () => 'Climb on' } : this.offCalm ||= { use: () => this.befriend(pl), verb: 'Calm', text: () => `Calm the ${this.name}` };
  }
  befriend(pl) { this.go(HEAD, -E, () => this.stroke(pl)); }
  climb(pl) { if (this.tied) this.next = () => this.climb(pl); if (this.tied) this.go(HEAD, -E, () => this.stroke(pl, true)); else this.go(SIDE, -E, () => this.mount(pl)); }
  /** A few steps to a place beside the horse, and turn the right way. */
  go(to, yaw, then) { this.walk = { to, yaw, then, t: 0 }; }
  drive(dt, pl) {
    const w = this.walk; if (!w) return null; w.t += dt; const h = this.base, l = this.local(pl.pos, d), way = w.to; let tx = way[0], tz = way[1]; if (l.x < way[0] - 0.04 && abs(l.z - tz) > 0.35) tz = l.z; /* out from its side first, then along it */ this.spot([tx, tz], a); const dx = a.x - pl.pos.x, dz = a.z - pl.pos.z, r = hypot(dx, dz), last = tz === way[1], yaw = wrap(h.yaw + w.yaw);
    if (last && r < 0.05 || w.t > 6) { const off = wrap(yaw - pl.yaw); if (abs(off) < 0.12 || w.t > 7) { this.walk = null; pl.vel.set(0, 0, 0); w.then(); return { vx: 0, vz: 0, yaw }; } return { vx: 0, vz: 0, yaw }; }
    const v = min(1.7, max(0.35, r * 3.2)), far = r > 0.4; return { vx: dx / (r || 1) * v, vz: dz / (r || 1) * v, yaw: far ? atan2(dx, dz) : yaw };
  }

  // ---------------------------------------------------------------- making friends
  stroke(pl, brief) {
    const p = this.hero, S = this; this.state = 'calm'; this.t = 0; this.frames(); let ropeAt = null; const T = this.tack, snap = () => { const w = T.bit(1, e); a.set(0, -0.045, 0); w.add(a); return S.inF(w); };
    const pat = t => { const u = 0.5 - 0.5 * cos(t * 3.4), f = lerp(6.4, 2.6, u), an = lerp(0.62, 0.45, u), w = S.neck(f, an, 0.006), o = S.neck(f, an, 0.06).sub(w).transformDirection(mB.copy(S.F).invert()), at = S.inF(w); return flat('R', at, o.toArray(), [-0.35, 0.55, 0.75]); };
    const pinch = () => ({ ...hand(snap(), [-0.45, 0.18, 0.85], [0.1, 0.95, -0.25], 0.95, 0.008), pin: 0.8 });
    this.act = new Act(p, this.F, function* (A) {
      if (!brief) { yield { d: 0.45, R: pat(0), lean: 0.03, look: S.neck(7, 0.3), ramp: 0.45 }; yield { d: 1.85, R: pat, ramp: 0.12, look: () => T.bit(1, S.eyeAt ||= new V()) }; }
      yield { d: 0.55, R: pinch, twist: 0.55, lean: 0.10, tilt: 0, look: () => T.bit(1, S.eyeAt ||= new V()), ramp: 0.5 }; yield { d: 0.35, R: pinch, ramp: 0.05, start: () => S.sound?.play('handle', 0.22, { pos: [S.h.pos.x, S.h.pos.z], rate: 1.5 }) };
      yield { d: 0.45, R: () => { const s = S.grab ||= new V(); return { ...hand([0.42, 1.12, 1.55], [-0.6, -0.2, 0.7], [0.1, 0.95, -0.2], 0.95, 0.008), pin: 0.8 }; }, twist: 0.45, start: () => { S.tied = false; S.held = true; }, ramp: 0.45 };
      yield { d: 0.25, twist: 0, lean: 0, look: null, start: () => { S.held = false; }, R: null, ramp: 0.45 };
    }); this.act.mq.copy(this.Fq); this.act.done = () => { S.calm = true; S.ending = 0.62; };
  }

  // ---------------------------------------------------------------- up
  mount(pl) {
    const p = this.hero, T = this.tack, h = this.h; this.state = 'mount'; this.t = 0; this.len = 4.55; this.o.ridden = true; this.took = [false, false, false, false, false]; this.begin(pl); this.script(false);
    this.act = new Act(p, this.F, function* () { while (true) yield { d: 1e9 }; }); this.act.mq.copy(this.Fq); this.act.give = 0.14;
  }
  /** Where the feet and the hips are now, so that everything goes on from there. */
  begin(pl) {
    const p = this.hero, W = p.W, A = p.rig.at, m = p.mesh; m.updateMatrixWorld(); this.floor = this.h.y; this.frames(); const l = this.local(pl.pos, d); this.from = [l.x, l.z, wrap(pl.yaw - this.h.yaw)]; this.g0 = heightAt(pl.pos.x, pl.pos.z) - this.h.y;
    this.foot0 = this.leg.map((L, s) => { const t = W[A[L.n[3]]], w = a.copy(t.p).applyMatrix4(m.matrixWorld), k = this.local(w, new V()); b.copy(L.ball).applyQuaternion(q.copy(L.q3).invert()); b.applyQuaternion(W[A[L.n[2]]].q); /* which way the boot points */ return [k.x, this.g0 + L.toe, k.z, wrap(this.from[2] + atan2(b.x, b.z) - atan2(L.ball.x, L.ball.z)), 0, 1]; }); this.blend = 0; p.ride = (P, dt) => this.pose(dt); p.feet.reset();
  }
  /** Everything the body does on the way up; the way down is the same thing backwards. */
  script() {
    const I = this.tack.irons, iron = i => () => { const t = I[i].tread; return [t.x + SEAT[0], t.y + SEAT[1] + 0.016, t.z + SEAT[2] - 0.004, this.sole[i], this.heel[i], 0]; }, f = this.foot0, s = this.from, L0 = f[0], R0 = f[1], g = this.g0; this.sole = [-1.5, -0.2]; this.heel = [0, 0];
    // x, z, turned, hips, how much the saddle carries, bend of the back, twist
    this.body = new Track([[0, [s[0], s[1], s[2], 0.888 + g, 0, 0.02, 0], 1], [0.55, [0.74, 0, -1.38, 0.888 + g, 0, 0.05, 0.10], 1], [1.45, [0.70, -0.02, -1.20, 0.89 + g, 0, 0.12, 0]], [1.80, [0.62, -0.02, -1.20, 0.97 + g, 0.10, 0.19, 0]], [2.10, [0.48, -0.01, -1.15, 1.28, 0.50, 0.25, 0]], [2.40, [0.38, 0, -1.05, 1.56, 0.85, 0.29, 0]], [2.70, [0.31, -0.01, -0.90, 1.70, 1, 0.31, 0]], [3.00, [0.18, -0.02, -0.52, 1.745, 1, 0.29, 0]], [3.25, [0.07, -0.01, -0.20, 1.745, 1, 0.22, 0]], [3.55, [0.01, 0, -0.03, 1.71, 1, 0.12, 0]], [3.95, [0, 0, 0, 1.655, 1, 0.04, 0], 1], [4.55, [0, 0, 0, 1.655, 1, 0.02, 0], 1]]);
    // ball of the foot: x, y, z, the way it points, heel lifted, on the ground
    this.path = [new Track([[0, L0, 1], [0.80, L0, 1], [1.10, [0.60, 0.66, 0.16, -1.35, 0.30, 0.2]], [1.42, iron(0), 1], [9, iron(0), 1]]),
      new Track([[0, R0, 1], [0.30, R0, 1], [1.45, [R0[0], R0[1], R0[2], R0[3], 0.05, 1], 1], [1.72, [R0[0], R0[1], R0[2], R0[3], 0.55, 1]], [2.02, [0.70, 0.32, -0.15, -1.25, 0.75, 0]], [2.32, [0.61, 0.76, -0.36, -1.20, 0.90, 0]], [2.60, [0.54, 1.12, -0.56, -1.10, 0.95, 0]], [2.84, [0.38, 1.50, -0.76, -0.92, 1.05, 0]], [3.05, [0.03, 1.735, -0.78, -0.72, 1.05, 0]], [3.26, [-0.32, 1.60, -0.58, -0.48, 0.80, 0]], [3.52, [-0.49, 1.20, -0.12, -0.22, 0.35, 0]], [3.90, iron(1), 1], [9, iron(1), 1]])];
    // which way the knees look: out from the middle, up, ahead
    this.knee = [new Track([[0, [0.12, 0, 1], 1], [0.8, [0.12, 0.1, 1], 1], [1.2, [0.75, 0.75, 0.55]], [1.8, [0.80, 0.65, 0.55]], [2.7, [0.55, 0.2, 0.8]], [3.6, [0.62, 0.25, 0.85], 1], [9, [0.62, 0.25, 0.85], 1]]), new Track([[0, [0.12, 0, 1], 1], [2.0, [0.15, 0, 1]], [2.6, [0.65, -0.45, 0.65]], [3.05, [0.95, 0.10, 0.45]], [3.6, [0.62, 0.25, 0.85], 1], [9, [0.62, 0.25, 0.85], 1]])];
  }
  /** Cues for the hands, going up. */
  cues(t) {
    const A = this.act, k = this.took, G = this.hero.gear, T = this.tack, once = (i, at, fn) => { if (!k[i] && t >= at) { k[i] = true; fn(); } }, H = [HOOK[0] + SEAT[0], HOOK[1] + SEAT[1], HOOK[2] + SEAT[2]];
    once(0, 0, () => A.set('L', { ...hand([H[0] + 0.015, H[1] + 0.022, H[2]], [-0.95, -0.28, 0.10], [0.05, 0.05, -1], 0.95, 0.006) }, 0.62, 0.3));
    once(1, 0.66, () => { G.hook = this.hook; this.hang0 = t; this.sound?.play('handle', 0.16, { pos: [this.h.pos.x, this.h.pos.z], rate: 1.25 }); }); this.hook.k = k[1] ? clamp((t - this.hang0) / 0.12, 0, 1) : 0;
    once(2, 0.80, () => { A.set('L', () => this.mane(), 0.55, 0.3); A.set('R', () => this.cantle(), 0.65, 0.2); });
    once(3, 2.86, () => A.set('R', () => this.front(), 0.42, 0.1));
    once(4, 3.72, () => { A.set('L', () => this.fist(1), 0.5, 0.1); A.set('R', () => this.fist(-1), 0.55, 0.1); });
    this.hold[0] = t > 1.38 ? this.hL ||= { p: new V() } : null; this.hold[1] = t > 4.15 ? this.hR ||= { p: new V() } : null;
  }
  mane() { const w = this.neck(0.35, 1.52, 0.012); return hand(this.inF(w), [-0.86, -0.50, 0.05], [0.05, 0, -1], 1.0, 0.014); }
  cantle() { return hand([0.095, 1.652, -0.205], [-0.80, -0.55, -0.12], [0.1, 0, 1], 0.75, 0.014); }
  front() { return hand([-0.075, 1.630, 0.215], [0.25, -0.45, 0.85], [0.95, 0.1, -0.25], 0.65, 0.012); }
  /** A rein in each hand: thumbs up, wrists straight, low in front of the saddle; they give with the horse's head. */
  fist(s) { const h = this.h, run = this.go2 || 0, nod = this.nodZ || 0; return { ...hand([s * 0.078, 1.745 + 0.045 * run + this.up * 0.5, 0.335 + 0.07 * run + nod - 0.05 * (this.pull || 0)], [-0.32 * s, -0.12, 0.95], [0.10 * s, 0.98, 0.14], 1.22, 0.004), one: 1 }; }
  getDown(pl) {
    this.spot([0.80, 0], a); b.copy(a); this.firm(b, 0.28); if (hypot(b.x - a.x, b.z - a.z) > 0.06) { this.note('There is no room to get down here', 'Its left side has to be clear'); return; }
    this.state = 'down'; this.t = 0; this.len = 3.75; this.h.want = 0; this.took = [false, false, false, false, false]; this.g0 = heightAt(a.x, a.z) - this.h.y; const g = this.g0, y0 = -1.30; this.from = [0.76, 0, y0]; this.foot0 = [[0.66, g + this.leg[0].toe, 0.13, -1.22, 0, 1], [0.70, g + this.leg[1].toe, -0.10, -1.42, 0, 1]]; this.script();
  }
  /** And coming down. t runs backwards along the same path. */
  uncues(t) {
    const A = this.act, k = this.took, G = this.hero.gear, once = (i, at, fn) => { if (!k[i] && t <= at) { k[i] = true; fn(); } }, H = [HOOK[0] + SEAT[0], HOOK[1] + SEAT[1], HOOK[2] + SEAT[2]];
    once(0, 9, () => { A.set('L', () => this.mane(), 0.35, 0.1); A.set('R', () => this.front(), 0.35, 0.1); }); once(1, 2.75, () => A.set('R', () => this.cantle(), 0.35, 0.2)); once(2, 1.0, () => { A.set('L', { ...hand([H[0] + 0.015, H[1] + 0.022, H[2]], [-0.95, -0.28, 0.10], [0.05, 0.05, -1], 0.95, 0.006) }, 0.5, 0.2); A.set('R', null, 0.6); });
    once(3, 0.42, () => { this.hang0 = t; }); if (k[3]) this.hook.k = clamp(1 - (this.hang0 - t) / 0.10, 0, 1); once(4, 0.22, () => { G.hook = null; A.set('L', null, 0.6); }); this.hold[1] = t > 4.0 ? this.hR : null; this.hold[0] = t > 1.02 ? this.hL : null;
  }

  // ---------------------------------------------------------------- the body on the horse
  /** Instead of standing: hips where the track says, legs from there to the ground or the irons. */
  pose(dt) {
    const p = this.hero, W = p.W, A = p.rig.at, bn = p.bones, v = this.now; if (!v) return; this.blend = this.state === 'down' ? min(1, this.t < 0.5 ? this.t / 0.5 : 1) : min(1, this.blend + dt / 0.35); const w = smooth(this.blend, 0, 1);
    bn[0].position.y += v.hip - 0.888; { const k = smooth(v.k, 0, 1); bn[0].position.x *= 1 - k; bn[0].position.z = lerp(bn[0].position.z, -0.035, k); if (k > 0) { q.fromArray(p.rig.rq, 0); q1.copy(q).invert().premultiply(bn[0].quaternion); q1.y = q1.z = 0; q1.normalize().multiply(q); bn[0].quaternion.slerp(q1, k); } /* seated hips sit square: shifting from foot to foot is for those who stand */ } p.fk(); mA.copy(p.mesh.matrixWorld).invert(); q2.copy(p.mesh.quaternion).invert();
    this.leg.forEach((L, s) => {
      const [i0, i1, i2, i3] = L.n.map(n => A[n]), f = v.foot[s], sg = s ? -1 : 1; // the boot first
      q.copy(this.Gq).slerp(this.Fq, 1 - f[5]).premultiply(q2); eu.set(f[4], f[3], 0, 'YXZ'); q.multiply(q1.setFromEuler(eu)); /* rest boot, turned */ a.set(f[0], f[1], f[2]); b.copy(a).applyMatrix4(this.G); a.applyMatrix4(this.F).lerp(b, clamp(f[5], 0, 1)).applyMatrix4(mA); c.copy(L.ball).applyQuaternion(q); a.sub(c); // the ankle
      const H = W[i0].p, D = b.subVectors(a, H), l1 = L.l1, l2 = L.l2, dd = min(D.length(), (l1 + l2) * 0.997); D.normalize(); const u = (l1 * l1 - l2 * l2 + dd * dd) / (2 * dd), r = sqrt(max(0, l1 * l1 - u * u)), K = v.knee[s]; c.set(K[0] * sg, K[1], K[2]); c.addScaledVector(D, -c.dot(D)).normalize(); d.copy(H).addScaledVector(D, u).addScaledVector(c, r); a.copy(H).addScaledVector(D, dd);
      const hinge = e.crossVectors(c, D).normalize(); /* the knee's own axle */ const lay = (dir, rest, rq, out) => { frame(mB, rest, X); q1.setFromRotationMatrix(mB).invert(); frame(mB, dir, hinge); return out.setFromRotationMatrix(mB).multiply(q1).multiply(rq); };
      const t1 = lay(c.subVectors(d, H).normalize(), L.d1, L.q1, qA), t2 = lay(c.subVectors(a, d).normalize(), L.d2, L.q2, qB); if (w < 1) { t1.copy(qC.copy(W[i0].q).slerp(t1, w)); t2.copy(qC.copy(W[i1].q).slerp(t2, w)); } q.multiply(L.q3); if (w < 1) q.copy(qC.copy(W[i2].q).slerp(q, w));
      bn[i0].quaternion.copy(q1.copy(W[p.rig.par[i0]].q).invert()).multiply(t1); bn[i1].quaternion.copy(q1.copy(t1).invert()).multiply(t2); bn[i2].quaternion.copy(q1.copy(t2).invert()).multiply(q); bn[i3].quaternion.fromArray(p.rig.rq, i3 * 4);
    }); p.fk();
  }
  /** Read the tracks at t, and put the wearer where they say. */
  place(t) {
    const B = this.body.at(t), v = this.now ||= {}, run = this.go2 || 0; v.k = clamp(B[4], 0, 1); v.hip = B[3] + this.up; v.foot = this.path.map(k => k.at(t)); v.knee = this.knee.map(k => k.at(t)); const p = this.hero, m = p.mesh, k = smooth(v.k, 0, 1); // half the saddle's rocking is taken up in the small of the back
    q.copy(this.Gq).slerp(this.Fq, 0.55 * k); a.set(B[0], 0, B[1] + this.fork); b.copy(a).applyMatrix4(this.G); a.y = v.hip; a.applyMatrix4(this.F); c.set(0, v.hip, 0).applyQuaternion(q); a.sub(c); m.position.copy(b.lerp(a, k)); m.quaternion.copy(q).multiply(q1.setFromAxisAngle(Y, B[2])); m.updateMatrix(); m.updateMatrixWorld(true);
    const A = this.act, bend = B[5] + this.bow; if (A) { A.want.look = (this.view ||= new V()).set(...(t < 1.5 ? [0.05, 1.45, 0.2] : t < 3.3 ? [0, 1.75, 1.1] : [-0.9 * (this.h.turn || 0), 2.25, 5])).applyMatrix4(this.F); A.want.lean = A.lean = bend; A.want.twist = A.twist = B[6]; A.m.copy(this.F); A.mq.copy(this.Fq); }
    // the coat parts in front and lies over the horse
    const on = smooth(t, 0.5, 1.2); this.snug = this.state === 'mount' ? smooth(t, 3.45, 4.35) : damp(this.snug || 0, this.state === 'ride' && this.h.v < 0.3 ? 1 : 0, 1.8, this.dt); for (const l of p.cloths) { l.astride(on > 0 ? this.barrel : null, smooth(t, 2.95, 3.7)); l.snug = this.snug; l.swing = 0.62 - 0.26 * smooth(t, 1.7, 2.1) * (1 - smooth(t, 3.6, 4.0)); /* heavy wool: a leg lifts it, it does not fly */ }
  }

  // ---------------------------------------------------------------- each frame
  /** Before the player moves by themselves. Returns null when they still do. */
  step(dt, pl, m, mag, cam) {
    const h = this.h; if (this.walk) return null;
    if (this.state === 'calm') { this.o.met = false; this.floor = undefined; return { v: 0, tr: 0, still: true }; }
    if (!this.on) return null; this.t += dt; this.dt = dt; this.bow = 0;
    if (this.state === 'ride') this.steer(dt, m, mag, cam); else { h.want = 0; h.turn = damp(h.turn, 0, 8, dt); }
    h.lookTo = this.state === 'ride' ? null : { yaw: 0.25, pitch: 0.05 }; h.update(dt, heightAt); if (this.state === 'ride') this.clear(dt); h.legs.forEach(l => { if (l.landed) { l.landed = false; this.sound?.hoof(l.at.x, l.at.z, h.v); } });
    this.floor = this.state === 'ride' ? undefined : h.y; this.frames(); this.shape();
    if (this.state === 'ride') this.gait(dt); else { this.up = damp(this.up, 0, 8, dt); this.fork = damp(this.fork, 0, 8, dt); this.go2 = damp(this.go2 || 0, 0, 6, dt); this.nodZ = damp(this.nodZ || 0, 0, 6, dt); }
    const I = this.tack.irons; let t; if (this.state === 'mount') { t = this.t; this.cues(t); I[0].k = smooth(t, 2.4, 3.6); I[1].k = smooth(t, 3.5, 3.88); if (t >= this.len) { this.state = 'ride'; if (!this.told) { this.told = true; this.note(matchMedia('(pointer: coarse)').matches ? 'Push forward to walk on. Tap Run to trot, then gallop' : 'Forward to walk on. Hold Shift to trot, then gallop', 'Pull back to stop'); } } }
    else if (this.state === 'down') { t = max(0, 4.55 - this.t * 1.28); this.uncues(t); I[0].k = smooth(t, 2.4, 3.6); I[1].k = smooth(t, 3.5, 3.88); }
    else { t = 9; I[0].k = I[1].k = 1; }
    this.k = smooth(t, 1.4, 3.6); { const s = t < 3.4 ? lerp(-1.5, 0.16, smooth(t, 1.9, 3.5)) : 0.16; this.sole[0] = s; this.sole[1] = -0.16; this.heel[0] = lerp(0.18, -0.13, smooth(t, 2.4, 3.7)) + 0.25 * smooth(t, 1.5, 2.0) * (1 - smooth(t, 2.0, 2.6)); this.heel[1] = -0.13; }
    this.place(min(t, 4.55)); { const H = this.hook; a.set(HOOK[0] + SEAT[0], HOOK[1] + SEAT[1], HOOK[2] + SEAT[2]).applyMatrix4(this.F); H.p.copy(a); H.yaw = h.yaw; }
    const M = this.hero.mesh; pl.pos.x = M.position.x; pl.pos.z = M.position.z; pl.y = pl.pos.y = (this.now.hip - 0.888) * this.now.k + lerp(h.y + this.g0, h.y, this.now.k) ; pl.yaw = wrap(h.yaw + this.body.at(min(t, 4.55))[2]); pl.vel.set(sin(h.yaw) * h.v, 0, cos(h.yaw) * h.v); pl.grade = 0;
    if (this.state === 'down' && this.t * 1.28 >= 4.55) this.landed(pl); return { v: h.v, tr: h.turn * dt, mount: true, x: m.x };
  }
  landed(pl) { this.leave(); this.state = 'left'; this.o.what = 'tied'; const p = this.hero; p.mesh.rotation.set(0, pl.yaw, 0); p.feet.reset(); pl.vel.set(0, 0, 0); pl.y = pl.pos.y = heightAt(pl.pos.x, pl.pos.z); this.floor = undefined; }
  /** After the player's own pose is made: ropes, reins and the rest that follows hands. */
  after(dt) {
    const T = this.tack, A = this.act; if (this.state === 'calm') { if (A) { A.m.copy(this.F); A.mq.copy(this.Fq); } if (this.ending !== undefined && (this.ending -= dt) < 0) { this.ending = undefined; A?.stop(); this.act = null; this.state = 'left'; if (this.next) { const f = this.next; this.next = null; f(); } } }
    for (const [i, s] of [[0, 'L'], [1, 'R']]) if (this.hold[i] && A) this.hold[i].p.copy(A[s].at); if (this.on && !this.cart) T.update(dt, this.hold.some(Boolean) ? this.hold : null);
  }
  /** The horse while nobody is on it. */
  idle(dt, p, pv, cd) {
    const h = this.h; if (this.on) return; const l = this.local(p, d), r = hypot(p.x - h.pos.x, p.z - h.pos.z), an = atan2(l.x, l.z); h.want = 0; h.turn = damp(h.turn, 0, 5, dt); const calmed = this.state === 'calm';
    this.shy = damp(this.shy || 0, !this.calm && r < 4.5 && pv > 3.4 ? 1 : 0, 3, dt); /* anyone who comes running makes it throw its head up */ h.lookTo = calmed ? { yaw: 0.34, pitch: 0.30 } : r < 9 && abs(an) < 2.5 ? { yaw: clamp(an, -0.85, 0.85), pitch: 0.12 - 0.45 * this.shy } : null; h.update(dt, heightAt); for (const q of h.legs) if (q.landed) { q.landed = false; if (cd < 40 && h.moving > 0.3) this.sound?.hoof(q.at.x, q.at.z, 0.6); }
    this.frames(); this.tack.update(dt, null); this.tack.lod(cd < 16 ? 0 : 1);
  }
  /** The rope, wherever its other end is; and the horse led home once nobody is there to see. */
  tail(dt, cam) {
    const C = cam.position, near = hypot(C.x - this.root[0], C.z - this.root[2]) < 45 && country(C.x, C.z); report('bay', h_(this), this.h.pos.x, this.h.pos.z, this.h.yaw, -1.0, 1.5, 0.35, this.on ? this.h.v : 0); this.lead.group.visible = near; if (near) this.rope(dt); if (this.state !== 'left' || this.walk) return;
    const h = this.h, w = cam.getWorldDirection(a), seen = (x, z, far) => { const dx = x - C.x, dz = z - C.z, r = hypot(dx, dz); return r < (country(x, z) ? 14 : 45) || r < far && (dx * w.x + dz * w.z) / r > 0.35; }; if (h.group.visible ? !seen(h.pos.x, h.pos.z, 160) && !seen(this.home.x, this.home.z, country(C.x, C.z) ? 160 : 14) : true) { if ((this.gone = (this.gone || 0) + dt) > 6) { this.gone = 0; this.tie(); } } else this.gone = 0;
  }
  rope(dt) { if (this.held && this.act) { a.copy(this.act.R.at); this.lead.update(dt, a); } else { const w = this.tied ? this.tack.bit(1, a).add(b.set(0, -0.012, 0)) : null; this.lead.update(dt, w); } }
  shape() { const B = this.barrel ||= [0, 1, 2, 3, 4, 5].map(() => ({ a: new V(), b: new V(), r: 0.3 })), at = (i, x, y, z, X2, Y2, Z2, r) => { B[i].a.set(x, y, z).applyMatrix4(this.F); B[i].b.set(X2, Y2, Z2).applyMatrix4(this.F); B[i].r = r; }; at(0, 0, 1.175, 0.42, 0, 1.18, -0.30, 0.335); const up = 0.032 * clamp((this.h.v - 1.5) / 6, 0, 1); /* the back rounds as it runs */ at(1, 0, 1.18 + up * 0.6, -0.28, 0, 1.20 + up, -0.85, 0.345); at(2, 0, 1.50, 0.18, 0, 1.52, -0.20, 0.105); at(3, 0.13, 1.585, -0.215, -0.13, 1.585, -0.215, 0.074); /* its two hips */ for (const q of [1, -1]) at(q > 0 ? 4 : 5, q * 0.10, 1.375, -0.25, q * 0.10, 1.375, -0.66, 0.17); }

  // ---------------------------------------------------------------- riding
  shutAt(x, z) { a.set(x, heightAt(x, z), z); b.copy(a); this.firm(b, 0.42); if (hypot(a.x - b.x, a.z - b.z) > 0.03) return 1; if (!rideable(x, z, -98.3)) return 2; if (x > STABLE.x0 - 0.5 && x < STABLE.x1 + 0.6 && z > STABLE.z0 - 0.7 && z < STABLE.z1 + 0.5 || x > GARAGE.x0 - 0.5 && z < GARAGE.z1 + 0.5) return 3; return 0; }
  /** Ridden at a slant into a hedge or a fence it turns along it, as any horse would; ridden straight at one, it stops. */
  along(to) {
    const h = this.h, far = 2.6 + h.v * h.v / 6.0, open = y => { const s = sin(y), k = cos(y); for (let f = 0.9; f < far; f += 0.45) { const X = h.pos.x + s * f, Z = h.pos.z + k * f; if (this.shutAt(X, Z) || stood(X, Z, 0.5)) return false; } return true; };
    if (abs(wrap(to - h.yaw)) > 1.6 || open(to)) { this.lean2 = 0; return to; } const w = this.lean2 || (wrap(h.yaw - to) < 0 ? -1 : 1); for (let i = 1; i < 12; i++) for (const q of [w, -w]) if (open(to + q * i * 0.12)) { this.lean2 = q; return to + q * i * 0.12; } return h.v < 0.6 ? h.yaw : to;
  }
  steer(dt, m, mag, cam) {
    const h = this.h, s = sin(cam.yaw), k = cos(cam.yaw), wx = -m.y * s - m.x * k, wz = -m.y * k + m.x * s; this.pushed = mag > 0.12; let want = 0, turn = 0, back = false;
    if (this.pushed) { const er = wrap(this.along(atan2(wx, wz)) - h.yaw), v = h.v, lim = lerp(lerp(0.95, 0.85, smooth(v, 0, 2)), 0.42, smooth(v, 3, 9)); back = abs(er) > 2.15 && (v > 0.5 || this.was2); this.was2 = back && v > 0.12;
      if (back) this.runT = 0; else { this.runT = m.run ? this.runT + dt : max(0, this.runT - dt * 3); want = m.run ? min(9.6, 3.4 + max(0, this.runT - 1.6) * 1.9) : 1.75 * min(1, 0.55 + mag * 0.45); if (abs(er) > 0.9) want = min(want, abs(er) > 1.6 ? 0.55 : 1.6); turn = clamp(er * 1.9, -lim, lim); } } else this.runT = 0;
    // it stops of its own accord before whatever it cannot get through
    const fs = sin(h.yaw), fc = cos(h.yaw), stop = h.v * h.v / 6.0 + 0.5; let hit = 0; for (let f = 1.75; f < 1.75 + stop + 0.4; f += 0.35) { const w = this.shutAt(h.pos.x + fs * f, h.pos.z + fc * f); if (w) { hit = w; want = min(want, sqrt(max(0, f - 1.85) * 4.6)); break; } } if (!back) want = min(want, sqrt(clearWay(h.pos.x, h.pos.z, h.yaw, 1.7, 0.42, 9 + h.v * h.v / 4.6, h.y) * 4.6)); if (hit && this.pushed && !back && h.v < 0.25) { this.stuck = (this.stuck || 0) + dt; if (this.stuck > 1.1 && hit > 1 && !(this.said > 0)) { this.said = 9; hit === 3 ? this.note('It is too low to ride in there', 'Get down first') : this.note(`The ${this.name} will not go in among the houses`, 'Get down, or ride out by the gate'); } } else this.stuck = 0; this.said = max(0, (this.said || 0) - dt);
    h.want = want; h.turn = damp(h.turn, turn, 4, dt); this.pull = damp(this.pull || 0, back || !this.pushed && h.v > 0.5 ? 1 : 0, 6, dt);
  }
  /** Kept out of walls, trees and hedges all along its length: pushed aside, and turned by the push. */
  clear() {
    const h = this.h; for (let it = 0; it < 2; it++) { const s = sin(h.yaw), k = cos(h.yaw); let px = 0, pz = 0, tq = 0; for (const [f, r] of BODY) { a.set(h.pos.x + s * f, h.pos.y, h.pos.z + k * f); b.copy(a); b.y = a.y = heightAt(a.x, a.z); this.firm(b, r); if (b.x > -98.0 && backs(b.x, b.z)) b.x = -98.0; const dx = b.x - a.x, dz = b.z - a.z; if (hypot(dx, dz) < 1e-4) continue; if (abs(dx) > abs(px)) px = dx; if (abs(dz) > abs(pz)) pz = dz; tq += f * (dx * k - dz * s) / (f * f + 0.6); }
      if (!px && !pz) break; h.pos.x += px * 0.8; h.pos.z += pz * 0.8; h.yaw += clamp(tq, -0.03, 0.03); const ahead = px * s + pz * k; if (ahead < -0.004) h.v = min(h.v, max(0.2, h.v * 0.9)); }
  }
  /** The rider goes with it: sits to the walk, rises to the trot, stands a little over the gallop. */
  gait(dt) {
    const h = this.h, v = h.v, trot = smooth(v, 2.1, 2.7) * (1 - smooth(v, 4.4, 5.4)), run = smooth(v, 4.6, 6.4), walk = smooth(v, 0.2, 1.2) * (1 - trot) * (1 - run), ph = h.ph * TAU, r = 0.5 - 0.5 * cos(ph - 0.9), k = 1 - Math.exp(-14 * dt); this.go2 = run;
    const up = trot * 0.075 * r * r * (3 - 2 * r) + run * (0.052 + 0.012 * sin(ph)), fork = trot * 0.030 * r + run * 0.035 + walk * 0.008 * sin(ph * 2); this.up += (up - this.up) * k; this.fork += (fork - this.fork) * k; this.bow = damp(this.bw || 0, 0.03 * walk + 0.13 * trot + 0.48 * run + clamp((v - this.wasV) / max(dt, 1e-3) * 0.02, -0.07, 0.08), 6, dt); this.bw = this.bow; this.wasV = v; this.nodZ = damp(this.nodZ || 0, walk * 0.012 * sin(ph * 2 + 0.6) + run * 0.030 * sin(ph + 0.4), 16, dt);
  }
}
const qA = new Q(), qB = new Q(), qC = new Q(), fx = new V(), fy = new V(), fz = new V();
/** Axes from a bone's direction and the axle it bends about. */
function frame(m, dir, ax) { fy.copy(dir); fx.copy(ax).addScaledVector(fy, -ax.dot(fy)).normalize(); fz.crossVectors(fx, fy); return m.makeBasis(fx, fy, fz); }

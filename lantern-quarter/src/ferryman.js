// The ferryman. He sits on his crate with a pipe until somebody comes, unties his line by hand, coils it and throws it aboard, steps in, sculls across,
// and on the other side carries it ashore and makes her fast again. Between trips she lies singled up: the forward line alone holds her, the after one stays
// coiled in the stern, and as soon as somebody comes out on the stage he takes that one off as well and holds her by hand: nobody who has come aboard is kept waiting.
// Places ashore are written in the berth's own frame, which is the same on both sides of the river; places aboard in the boat's.
import * as THREE from '../vendor/three.module.js';
import { DECK } from './boats.js';
import { heightAt, onStage } from './layout.js';
import { Act, ease, hand } from './hands.js';
import { rng } from './layout.js';
import { Rope, LOOP } from './rope.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, ONE = new V(1, 1, 1), UP = new V(0, 1, 0), clamp = THREE.MathUtils.clamp, damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), wrap = a => { a = (a + PI) % (PI * 2); return (a < 0 ? a + PI * 2 : a) - PI; };
const a = new V(), b = new V(), c = new V(), q = new Q(), v = new V(), wait = (d, o = {}) => ({ d, ...o });
const SEAT = [3.30, -0.76], RISE = 0.40, POST = [-0.02, -2.36], WAY = 0.30, BENCH = DECK.bench; // the crate; how far forward he comes getting up; his place at the oar; where people step over the side
/** Each line: the post it goes to, where he stands to it and which way he looks, how it lies aboard, how long it is, how far he has to go down. */
const LINES = [
  { cleat: 0, post: [1.34, 1.11], r: 0.115, y: 0.635, top: 0.76, over: 0.075, stand: [1.76, 0.79], coil: [0.10, 1.45], total: 4.35, down: 0, dir: 1 },
  { cleat: 1, post: [1.85, -0.74], r: 0.085, y: 0.0, top: 0.298, over: 0.17, stand: [1.40, -0.74], coil: [0.40, -1.45], total: 4.40, down: 1, dir: -1 }], TURNS = 2, RO = 0.175, READY = [2.06, 0.78], PITCH2 = 0.03; // where he waits for them, out of their way

// the pocket of his vest, and how the pipe sits in it: bowl out, lying on its side against the chest
const POCKET = [0.118, 1.332, 0.140], DRAWN = new V(0, 0.92, 0.392), INTO = new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new V(0, -0.392, 0.92), new V(1, 0, 0), new V(0, 0.92, 0.392))).multiply(new Q().setFromAxisAngle(new V(0, 0, 1), 1.93)); /* turned so that his forearm comes across in front of him */

export class Ferryman {
  constructor(scene, ferry, man, habits, sound) {
    this.scene = scene; this.f = ferry; this.p = man; this.h = habits; this.sound = sound; this.r = rng(4417); man.fixed = man.job = true; man.squat = { y: 0, z: 0, tip: 0 };
    this.ropes = LINES.map(L => { const r = new Rope(scene, ferry.boats.rope, 0xe2c48e); r.total = L.total; r.dir = L.dir; r.post.r = L.r; return r; }); this.at = { boat: false, x: 0, z: 0, y: 0, yaw: 0 }; this.S = { p: man, r: this.r, things: [] };
  }
  // ---- places
  /** Berth frame to the world. */
  shore(x, z, o = new V()) { const B = this.f.at, s = Math.sin(B.yaw), k = Math.cos(B.yaw); return o.set(B.x + k * x + s * z, 0, B.z - s * x + k * z); }
  /** World to his own frame, as the hands want it. */
  loc(w) { const m = this.p.mesh; c.copy(w).sub(m.position).applyQuaternion(q.copy(m.quaternion).invert()); return [c.x, c.y, c.z]; }
  aboard(x, y, z, o = new V()) { return o.set(x, y, z).applyMatrix4(this.f.o.g.matrixWorld); }
  frame(boat) { // where he stands stays the same, only what it is counted from changes
    const A = this.at, p = this.p; if (A.boat === boat) return; A.boat = boat; if (boat) { v.copy(p.mesh.position).applyMatrix4(this.inv.copy(this.f.o.g.matrixWorld).invert()); A.x = v.x; A.z = v.z; A.y = v.y; A.yaw = wrap(p.yaw - this.f.yaw); } else { const B = this.f.at, dx = p.mesh.position.x - B.x, dz = p.mesh.position.z - B.z, s = Math.sin(B.yaw), k = Math.cos(B.yaw); A.x = k * dx - s * dz; A.z = s * dx + k * dz; A.y = p.mesh.position.y; A.yaw = wrap(p.yaw - B.yaw); }
  }
  inv = new THREE.Matrix4();

  /** Back to the quay, sitting, both lines fast. */
  reset() {
    const p = this.p, S = this.S; for (const t of S.things) this.scene.remove(t); S.things = []; S.puff = S.wis = 0; this.called = this.tying = this.inHand = this.near = false; this.path = null; this.speed = this.rate = this.waited = 0; this.low = 0; this.wantLow = 0; this.pipeIn = this.pipe = this.smoke = null; this.easy = false; this.G = null; this.slide = null; p.slow = 0; p.squat.y = 0; p.v = p.tr = 0; p.clip = null; p.act = 'sit'; p.feet.reset(); p.gape = 0; this.oar = 0;
    Object.assign(this.at, { boat: false, x: SEAT[0], z: SEAT[1], y: -0.30, yaw: 0 }); this.ropes.forEach((r, i) => { this.post(i); r.on = true; r.k = 1; r.n = TURNS; r.lock = 1; r.loops = 0; r.hand = r.pull = r.coil.at = null; r.C.copy(this.f.boats.end(this.f.o, LINES[i].cleat, a)); if (i) this.stowed(i); r.settle(); });
    this.A = new Act(p, new THREE.Matrix4(), A => this.life(A)); S.A = S.act = this.A; this.A.after = dt => this.after(dt); this.place(0);
  }
  /** A line that is not in use: coiled on its thwart. */
  stowed(i) { const r = this.ropes[i], L = LINES[i]; r.on = false; r.n = r.lock = 0; r.coil.at = this.lies(L); r.coil.at(r.coil); r.loops = Math.max(1, Math.round((L.total - r.C.distanceTo(r.coil.p) * 1.1 - 0.25) / LOOP)); this.f.o.len[L.cleat] = 1e3; }
  post(i) { const L = LINES[i], P = this.ropes[i].post; this.shore(L.post[0], L.post[1], a); P.x = a.x; P.z = a.z; P.y = L.y; P.top = L.top; P.foot = L.down ? 0.177 : 0; P.head = L.down ? 0.09 : 0; }

  // ---- every frame: before anyone is posed
  place(dt, move, player) {
    if (player) { const f = this.f; this.player = player; this.shore(2.6, 0, a); const d = Math.hypot(player.x - a.x, player.z - a.z); this.called = f.on || f.state === 'moored' && d < (this.called ? 15 : 12); /* and near is on the stage, or not far off it yet */ this.near = f.on || f.state === 'moored' && d < 6.5 && (this.near || d < 4.8 || onStage(player.x, player.z)); if (this.called && this.easy && this.A.step && !this.A.step.R) this.A.step.d = Math.min(this.A.step.d, this.A.time); }
    const p = this.p, A = this.at, f = this.f, G = this.path, y0 = p.yaw; let vel = 0, tr = 0;
    if (this.slide) { const s = this.slide; s.t += dt; const u = ease(clamp(s.t / s.d, 0, 1)); A.x = s.x0 + (s.x1 - s.x0) * u; A.z = s.z0 + (s.z1 - s.z0) * u; if (s.t >= s.d) this.slide = null; }
    if (G && dt) {
      const t = G.pts[0], last = G.pts.length === 1; if (t.boat !== undefined && t.boat !== A.boat) this.frame(t.boat); const dx = t.x - A.x, dz = t.z - A.z, d = Math.hypot(dx, dz), side = G.side || last && d < 0.10, face = side ? (last && G.yaw !== undefined ? G.yaw : A.yaw) : Math.atan2(dx, dz), w = wrap(face - A.yaw);
      this.rate = damp(this.rate, clamp(w * 5, -3.0, 3.0), 9, dt); if (Math.abs(w) > 0.004) { tr = Math.abs(this.rate * dt) > Math.abs(w) ? w : this.rate * dt; A.yaw = wrap(A.yaw + tr); }
      const pl = this.player, near = pl && (f.on ? A.boat && f.state !== 'board' && (this.waited || 0) < 1.2 && this.ahead(pl, 0.80, 0.34) : this.ahead(pl)); /* aboard he gives them a moment to stand aside */ this.waited = near ? (this.waited || 0) + dt : Math.max(0, (this.waited || 0) - dt * 0.5); let to = Math.abs(w) > 0.7 && !side || near ? 0 : last ? Math.min(G.v, 0.20 + d * 1.9) : G.v; this.speed = damp(this.speed, to, 6, dt); const k = Math.min(d, this.speed * dt);
      if (d > 1e-6) { A.x += dx / d * k; A.z += dz / d * k; } vel = k / dt; if (!last && d < 0.13) G.pts.shift(); else if (last && d < 0.02 && (G.yaw === undefined || Math.abs(wrap(G.yaw - A.yaw)) < 0.02)) { this.path = null; this.speed = this.rate = 0; }
    }
    if (A.boat) { const w = Math.abs(Math.abs(A.z) - BENCH), y = w < 0.35 ? DECK.sole + 0.09 * (1 - ease(w / 0.35)) : f.local(A.x, A.z); /* over a thwart, not up on it */ A.y = dt ? A.y + clamp(damp(A.y, y, 9, dt) - A.y, -1.5 * dt, 1.5 * dt) : y; this.aboard(A.x, A.y, A.z, p.pos); p.yaw = f.yaw + A.yaw; if (move) p.feet.ride(...move); }
    else { this.shore(A.x, A.z, p.pos); const y = heightAt(p.pos.x, p.pos.z); A.y = dt ? A.y + clamp(damp(A.y, y, 10, dt) - A.y, -1.5 * dt, 1.5 * dt) : y; p.pos.y = A.y; p.yaw = f.at.yaw + A.yaw; }
    if (dt) p.yaw = y0 + wrap(p.yaw - y0); /* never the long way round */ p.v = vel < 0.06 ? 0 : vel; p.tr = dt ? tr / dt : 0; p.mesh.position.copy(p.pos); p.mesh.rotation.set(0, p.yaw, 0); p.solid = !A.boat; const M = this.A.m; M.compose(p.mesh.position, p.mesh.quaternion, ONE); this.A.mq.copy(p.mesh.quaternion); this.A.mi = null;
    this.low = damp(this.low, this.wantLow, 4.5, dt); const Z = p.squat; Z.y = this.low * 0.37; Z.z = this.low * 0.19; Z.tip = this.low * 0.50;
    { const g = f.o.g.matrixWorld, under = f.state === 'shove' || f.state === 'row' || f.state === 'close'; this.was ||= g.clone(); if (under && dt) { this.by ||= new THREE.Matrix4(); this.by.copy(this.was).invert().premultiply(g); for (const r of this.ropes) if (!r.on) r.carry(this.by); } this.was.copy(g); }
    for (let i = 0; i < 2; i++) this.ropes[i].C.copy(f.boats.end(f.o, LINES[i].cleat, a)); this.idle = (this.idle || 0) + dt; if (this.idle > 0.1 && dt) for (const r of this.ropes) r.update(dt);
  }
  ahead(pl, far = 0.95, wide = 0.42) { const p = this.p, s = Math.sin(p.yaw), k = Math.cos(p.yaw), x = pl.x - p.pos.x, z = pl.z - p.pos.z, d = x * s + z * k; return d > 0.1 && d < far && Math.abs(x * k - z * s) < wide; }
  /** After he is posed, with the hands where they really are. */
  after(dt) {
    this.idle = 0; const A = this.A, P = this.pipe, p = this.p; if (P) { if (this.pipeIn) { this.part('Spine2', b, q); P.quaternion.copy(q).multiply(this.pipeIn.q); P.position.copy(this.pipeIn.p).applyQuaternion(q).add(b); } P.visible = p.mesh.visible && p.d < 26; this.smoke?.(dt); }
    for (const r of this.ropes) { r.m.visible = p.mesh.visible || p.d > 2 || !(this.inHand || this.tying); /* too close to the eye to be drawn: then nor is what he holds */ r.update(dt); }
  }
  part(n, o, r) { const p = this.p, w = p.W[p.rig.at[n]], m = p.mesh; o.copy(w.p).multiply(m.scale).applyQuaternion(m.quaternion).add(m.position); r.copy(m.quaternion).multiply(w.q); }

  // ---- pieces of work
  /** Walk by these places; the last one may say which way to end up looking. */
  *go(pts, yaw, speed = 1.15, o = {}) { this.path = { pts: pts.map(([x, z, boat]) => ({ x, z, boat })), yaw, v: speed, side: o.side }; yield { d: 40, ...o.with, run: () => { o.each?.(); if (!this.path) this.A.step.d = 0; } }; }
  noise(n, vol, rate = 1, at = this.p.pos) { this.sound.play(n, vol, { pos: [at.x, at.z], rate }); }
  /** Fingers round a rope: palm down, thumb to the inside. */
  grip(w, k = 'R', o) { const s = k === 'R' ? 1 : -1; return hand(this.loc(w), [0.12 * s, -0.50, 0.86], [0.92 * s, 0.36, 0.10], 1.12, 0.0125, o); }
  /** The arms go round the post, not through it. */
  stop(L, r) { this.A.block = { x: r.post.x, z: r.post.z, r: L.down ? 0.125 : L.r, neck: L.down ? 0.088 : L.r, y: L.top }; }
  /** Up and over the head of the post on the outside, with room for the fingers. */
  around(r, o, u, y0, y1) { if (y0 > y1) o.y = y0 + (y1 - y0) * Math.pow(clamp(u, 0, 1), 2.6); else o.y = y1 + (y0 - y1) * Math.pow(1 - clamp(u, 0, 1), 2.6); /* past the head first, and only then down */ const P = r.post, dx = o.x - P.x, dz = o.z - P.z, d = Math.hypot(dx, dz) || 1e-6, k = clamp(u, 0, 1), m = Math.max(r.girth(o.y), r.girth(o.y + 0.03)) + 0.055 + Math.sin(PI * k) * 0.11; if (d < m) { o.x = P.x + dx / d * m; o.z = P.z + dz / d * m; } return o; }
  /** What the left hand does while the right one works the hitch: it holds the line where that comes past him, or steadies the turns on the near side of the pile. */
  other(r, L) { if (L.down) return this.grip(r.along(0.24, a), 'L'); const s = Math.sin(this.p.yaw), k = Math.cos(this.p.yaw), R = L.r + 0.030; a.set(r.post.x - s * R * 0.80 + k * R * 0.60, L.y + PITCH2, r.post.z - k * R * 0.80 - s * R * 0.60); return hand(this.loc(a), [-0.62, 0.10, 0.78], [0.05, 0.99, 0.0], 0.5, 0.004); }
  held(r, k = 'L') { // the coil hangs from the fingers, its loops across the hand
    const A = this.A, h = A[k]; let y = null; return C => { C.p.copy(h.at); a.set(0, 1, 0).applyQuaternion(h.dq); const t = Math.atan2(a.x, a.z); y = y === null ? t : y + wrap(t - y) * 0.2; q.setFromAxisAngle(UP, y); C.q.copy(q); C.flat = 0; };
  }
  /** Both hands up, to bring the line over the top of the pile. */
  high(o = 0) { return { R: hand([-0.05, 1.27 + o, 0.40], [0.35, -0.2, 0.92], [0.80, 0.55, -0.1], 1.12), L: hand([0.10, 1.24 + o, 0.37], [-0.72, -0.12, 0.68], [0.58, 0.35, 0.73], 1.05) }; }
  lies(L, r, t = this.r() * 6) { const Y = DECK.seat + 0.016; return C => { this.aboard(L.coil[0], Y, L.coil[1], C.p); C.flat = 1; C.q.copy(this.f.o.g.quaternion).multiply(q.setFromEuler(new THREE.Euler(-PI / 2, 0, t))); }; }
  /** Out of the hand and through the air to where it will lie. */
  *toss(i, k, to) {
    const r = this.ropes[i], A = this.A, C = r.coil, p0 = new V(), q0 = new Q(), p1 = new V(), q1 = new Q(); let t = 0; const T = 0.62, sg = k === 'L' ? 1 : -1;
    yield { d: 0.36, [k]: hand([0.07 * sg, 0.80, 0.30], [0.1 * -sg, -0.93, 0.25], [-0.15 * sg, 0.25, 0.95], 0.9), look: () => { to(C2); return C2.p; }, lean: 0.10, twist: 0.12 * sg }; yield { d: 0.34, [k]: hand([0.16 * sg, 1.12, 0.50], [0.0, 0.25, 0.96], [-0.80 * sg, 0.5, 0.0], 0.55), ramp: 0.34, arc: 0, lean: 0.20, twist: -0.10 * sg };
    p0.copy(C.p); q0.copy(C.q); r.coil.at = C => { t += A.dt || 0; const u = clamp(t / T, 0, 1); to(C2); p1.copy(C2.p); q1.copy(C2.q); C.p.lerpVectors(p0, p1, u); C.p.y += Math.sin(PI * u) * 0.30; C.q.slerpQuaternions(q0, q1, ease(u)); C.flat = ease(clamp((u - 0.25) / 0.75, 0, 1)); if (u >= 1) { r.coil.at = to; this.noise('knock', 0.16, 1.5, p1); this.noise('slide', 0.14, 1.3, p1); } };
    yield { d: 0.30, [k]: null, ramp: 0.6, lean: 0.05, twist: 0 }; /* it is still in the air when he turns to go */
  }
  /** Undo one line: slip the hitch, take the turns off over the head of the post, and coil what comes free. */
  *untie(i) {
    const A = this.A, r = this.ropes[i], L = LINES[i], o = this.f.o, Y = L.top + L.over, look = () => v.set(r.post.x, L.y + 0.05, r.post.z), K = () => this.grip(r.knot(a)), ring = n => { const th = r.round(n, RO); return this.grip(r.at(th, Y, a, RO)); };
    if (L.down) yield { d: 0.42, R: hand([-0.17, 0.92, 0.44], [0.10, -0.50, 0.86], [0.92, 0.36, 0.10], 0.4), L: hand([0.17, 0.92, 0.44], [-0.10, -0.50, 0.86], [-0.92, 0.36, 0.10], 0.4), ramp: 0.42, look, lean: 0.12 }; /* the hands go out in front before the knees come up */ this.stop(L, r); this.wantLow = L.down; yield { d: 0.60, R: K, L: () => this.other(r, L), ramp: 0.55, look, lean: L.down ? 0.22 : 0.16 };
    r.lock = 0; r.hand = A.R.at; r.grasp = [A.R.dq, 1]; this.noise('slide', 0.12, 1.5); yield { d: 0.5, R: t => { r.knot(a); r.at(r.round(TURNS, RO), Y, b, RO); const y = a.y; return this.grip(this.around(r, a.lerp(b, ease(t / 0.45)), t / 0.45, y, Y)); }, ramp: 0.06 };
    this.noise('slide', 0.16, 1.1); yield { d: TURNS * 0.62, R: () => ring(r.n), ramp: 0.12, run: (t, dt, u) => { r.n = TURNS * (1 - (u + ease(u)) / 2); }, end: () => { r.n = 0; } };
    o.len[L.cleat] = 1e3; yield { d: 0.45, R: hand([-0.04, 1.02, 0.36], [0.35, -0.2, 0.92], [0.80, 0.55, -0.1], 1.12), L: hand([0.09, 1.00, 0.34], [-0.72, -0.12, 0.68], [0.58, 0.35, 0.73], 0.35), ramp: 0.45, lean: 0.06, run: (t, dt, u) => { r.k = 1 - u; }, start: () => { this.wantLow = 0; }, ...(L.down ? {} : this.high()) }; r.on = false; r.k = 1;
    // hand over hand
    const hold = hand([0.04, 1.17, 0.38], [-0.72, -0.12, 0.68], [0.58, 0.35, 0.73], 1.05); yield { d: 0.3, L: hold, R: () => { a.copy(A.L.at); const h = this.grip(a); h.at[0] -= 0.055; return h; }, ramp: 0.28, look: null, nod: 0.18 }; r.coil.at = this.held(r); r.hand = null; r.loops = 0.001;
    const n = Math.max(1, Math.round((r.loose - 0.25) / LOOP)); for (let j = 0; j < n; j++) { const len0 = 0.13; r.pull = null; yield { d: 0.22, R: () => { r.tail(len0, b); return this.grip(b); }, ramp: 0.21, arc: 0 }; r.pull = { p: A.R.at, len: len0, axis: [A.R.dq, 1] }; r.cut(len0);
      yield { d: 0.28, R: hand([-0.36, 0.90, 0.36], [0.30, -0.35, 0.88], [0.86, 0.42, -0.12], 0.8), ramp: 0.28, arc: 0, run: (t, dt, u) => { r.pull.len = len0 + (LOOP - len0) * ease(u); } }; this.noise('slide', 0.07, 1.6);
      yield { d: 0.26, R: () => { const h = this.grip(A.L.at); h.at[0] -= 0.035; h.at[1] += 0.03; return h; }, ramp: 0.25, arc: 0.3 }; r.pull = null; r.loops = j + 1; }
    yield { d: 0.08, R: null, ramp: 0.5, nod: 0 };
  }
  /** Make one line fast, with its coil in the left hand. */
  *tie(i) {
    const A = this.A, r = this.ropes[i], L = LINES[i], f = this.f, o = f.o, Y = L.top + L.over, look = () => v.set(r.post.x, L.y + 0.05, r.post.z), ring = n => this.grip(r.at(r.round(n, RO), Y, a, RO));
    if (!L.down) { yield { d: 0.6, L: this.high().L, look: null }; yield* this.go([[...L.stand]], this.toward(L), 0.9, { side: true }); }
    this.post(i); this.stop(L, r); this.wantLow = L.down; yield { d: 0.55, L: !L.down ? this.high(-0.04).L : hand([0.25, 0.98, 0.22], [-0.35, -0.55, 0.75], [0.35, 0.40, 0.85], 1.05), look, lean: 0.10 }; yield { d: 0.45, R: () => { const h = this.grip(A.L.at); h.at[0] -= 0.05; h.at[2] += 0.02; return h; }, ramp: 0.42 };
    r.hand = A.R.at; r.grasp = [A.R.dq, 1]; r.n = 0; r.k = 0; r.lead(); r.on = true; yield { d: 0.6, R: () => ring(0), ramp: 0.55, lean: L.down ? 0.22 : 0.16, run: (t, dt, u) => { r.k = u; } }; r.k = 1; this.noise('creak', 0.10, 1.3);
    yield { d: TURNS * 0.95, R: () => ring(r.n), ramp: 0.1, run: (t, dt, u) => { r.n = TURNS * (u + ease(u)) / 2; }, end: () => { r.n = TURNS; } }; this.noise('slide', 0.16, 0.9); o.len ||= [1e3, 1e3]; o.len[L.cleat] = r.C.distanceTo(b.set(...o.ties[L.cleat])) * 1.03 + 0.06;
    const l0 = r.loops; yield { d: 0.35, L: hand([0.24, 0.86, 0.26], [-0.2, -0.7, 0.65], [0.35, 0.40, 0.85], 0.3), run: (t, dt, u) => { r.loops = Math.min(l0, Math.max(0, r.loose - 0.12) / LOOP) * (1 - u); } }; r.loops = 0; r.coil.at = null;
    yield { d: 0.68, L: () => this.other(r, L), R: t => { r.at(r.round(TURNS, RO), Y, b, RO); r.knot(a); const y = a.y; return this.grip(this.around(r, b.lerp(a, ease(t / 0.62)), t / 0.62, Y, y)); }, ramp: 0.12 }; r.hand = null; r.lock = 1; this.noise('knock', 0.10, 1.7);
    yield { d: 0.22, R: () => { const h = this.grip(r.knot(a)); h.at[1] += 0.0; return h; }, L: () => this.other(r, L), ramp: 0.1 }; yield { d: 0.5, R: null, L: null, lean: 0, start: () => { this.wantLow = 0; } };
  }
  /** Pick a coil up from where it lies. */
  *lift(i, k, low = 0.8) {
    const r = this.ropes[i], C = r.coil, A = this.A, sg = k === 'L' ? 1 : -1; this.wantLow = low; const over = () => { v.copy(C.p); v.y += 0.03; const l = this.loc(v); return hand([l[0], l[1], l[2] - 0.13], [0.05 * -sg, -0.62, 0.78], [-0.98 * sg, 0.1, 0.0], 0.4, 0.02); };
    yield { d: 0.85, [k]: over, ramp: 0.8, look: () => C.p, lean: 0.42 }; yield { d: 0.16, [k]: () => ({ ...over(), curl: 1.05 }), ramp: 0.14 }; const p0 = C.p.clone(), q0 = C.q.clone(), g = this.held(r, k); let t = 0; r.coil.at = C => { t += A.dt || 0; const u = ease(clamp(t / 0.55, 0, 1)); g(C); C.p.lerpVectors(p0, C.p, clamp(u * 1.6, 0, 1)); C.q.slerpQuaternions(q0, C.q, u); C.flat = 1 - u; if (u >= 1) r.coil.at = g; };
    this.wantLow = 0; yield { d: 0.7, [k]: hand([0.31 * sg, 0.84, 0.14], [0.05 * -sg, -0.97, 0.2], [-0.12 * sg, 0.18, 0.97], 1.05), ramp: 0.7, lean: 0, look: null };
  }
  *sit() {
    const A = this.A, p = this.p; if (Math.hypot(this.at.x - SEAT[0], this.at.z - SEAT[1] - RISE) > 0.05) yield* this.go([...(this.at.x < 1.7 ? [[1.62, 0.20, false]] : []), [2.75, 0.05, false], [SEAT[0], SEAT[1] + RISE]], 0, 1.05); if (this.called) return false;
    p.slow = 1.15; p.act = 'sit'; this.slide = { t: 0, d: 1.1, x0: this.at.x, x1: SEAT[0], z0: this.at.z, z1: SEAT[1] }; yield { d: 0.55, lean: 0.42, look: null }; yield { d: 0.75, lean: 0.0 }; p.slow = 0; return true;
  }
  *stand() { const p = this.p; yield { d: 0.35, lean: 0.38 }; p.slow = 1.15; p.act = 'free'; this.slide = { t: 0, d: 1.05, x0: SEAT[0], x1: SEAT[0], z0: SEAT[1], z1: SEAT[1] + RISE }; yield { d: 0.45, lean: 0.40 }; yield { d: 0.75, lean: 0 }; p.slow = 0; }
  /** Before there is work for both hands the pipe goes into the breast pocket, stem down, and there it stays until he sits again. */
  *pocket() { const A = this.A, P = this.pipe; if (this.pipeIn || !P) return; yield { d: 0.85, R: this.breast(0.075), ramp: 0.8, look: null, nod: 0.16, run: (t, dt, u) => { P.lit = Math.max(0, 1 - u * 1.3); P.fit(); }, end: () => { P.lit = 0; P.fit(); } }; yield { d: 0.45, R: this.breast(0), ramp: 0.4, arc: 0 }; this.rec = A.R.held; this.part('Spine2', b, q); const i = q.clone().invert(); this.pipeIn = { q: i.clone().multiply(P.quaternion), p: P.position.clone().sub(b).applyQuaternion(i) }; A.drop('R'); yield { d: 0.5, R: null, nod: 0 }; }
  *back() { const A = this.A; if (!this.pipeIn) return; const f = this.holding(this.breast(0)); yield { d: 0.8, R: f, ramp: 0.75, nod: 0.16 }; A.R.held = this.rec; this.pipeIn = null; yield { d: 0.35, R: this.breast(0.075), ramp: 0.32, arc: 0, nod: 0 }; }
  holding(f) { const rec = this.rec; return () => { const A = this.A, h = A.R.held; A.R.held = rec; const g = f(); A.R.held = h; return g; }; }
  /** Where the pipe is in the pocket, or drawn up out of it by so much: it moves with the chest. */
  breast(up) { const at = new V(), to = new Q(), o = new V(), inv = new THREE.Matrix4(); return () => { const p = this.p, i = p.rig.at.Spine2, w = p.W[i]; inv.copy(p.rig.restW[i]).invert(); at.set(...POCKET).addScaledVector(DRAWN, up).applyMatrix4(inv).applyQuaternion(w.q).add(w.p); to.setFromRotationMatrix(inv).multiply(INTO).premultiply(w.q); at.multiplyScalar(p.mesh.scale.x); return this.A.bring('R', at.toArray(), to, 0.66, 0.018); }; }
  *smoking() { // the pipe, for as long as nobody wants anything
    const A = this.A, S = this.S; if (!this.G) { this.G = this.h.pipe(S); const n = this.G.next(); this.pipe = S.things[0]; this.smoke = A.after; A.after = dt => this.after(dt); yield n.value; } else yield* this.back();
    this.easy = true; while (!this.called) yield this.G.next().value; this.easy = false;
    this.h.quiet?.(S); this.pipe.glow = 0; yield* this.pocket();
  }

  // ---- his life
  *life(A) {
    const f = this.f, r = this.r; let seated = true, first = true; const you = () => v.copy(this.player || this.p.pos).setY((this.player?.y ?? 0) + 1.5).clone();
    for (;;) {
      for (;;) { // nobody aboard: on the crate, until there is
        if (this.inHand) { // the boat on her line, and the line in his hand, for as long as anybody may want her
          while (this.near && !f.on) yield wait(r.range(0.8, 1.6), { look: r.chance(0.6) ? you : () => this.aboard(0, 0.4, 0.6, v) }); if (f.on) break;
          this.tying = true; yield* this.tie(0); this.tying = this.inHand = false;
        }
        if (!this.called) { if (!seated) seated = yield* this.sit(); if (seated) yield* this.smoking(); }
        if (seated) { yield* this.stand(); seated = false; }
        if (!f.on && !this.near) { yield* this.go([...(this.at.x > 2.6 ? [[2.80, 0.10, false]] : []), [...READY, false]], this.toward(LINES[0]), 1.2); if (!this.near) { yield { d: 0.4, look: you }; yield { d: 0.25, nod: 0.16 }; yield { d: 0.35, nod: 0 }; } while (this.called && !this.near) yield wait(0.12, { look: you }); }
        if (this.near) yield* this.free();
      }
      // away: the line goes in as soon as they make for the side, and he after them
      const L = LINES[0]; this.inHand = false; yield* this.toss(0, 'L', this.lies(L));
      while (f.state === 'board') yield wait(0.05); f.o.len = null;
      f.manned = false; yield* this.go([[1.62, WAY + 0.05, false], [0.86, WAY, true], [0.16, 0.10], [0.0, -1.0], POST], 0, 1.65, { with: { look: null }, each: () => { if (f.state === 'cast' && this.at.boat && this.at.x < 0.60) { f.go('shove'); this.noise('knock', 0.22, 0.6); } /* his back foot sends her off the stage as it leaves it */ } }); if (f.state === 'cast') f.go('shove'); yield { d: 0.45, R: () => this.loom(0), L: () => this.loom(1), ramp: 0.42, look: null }; f.manned = true;
      while (f.state !== 'close') yield { d: 0.6, R: () => this.loom(0), L: () => this.loom(1), ramp: 0.05, look: null, run: () => { A.want.lean = 0.12 + 0.17 * f.swing; A.want.twist = -0.10 - 0.06 * f.swing; } };
      // alongside: the forward line goes ashore with him, behind the passenger
      yield { d: 0.4, R: null, L: null, lean: 0, twist: 0 }; yield* this.go([[-0.10, -1.95]], 0, 1.15, { with: { look: null } }); while (f.state === 'close' || f.on && f.lx < 1.0) yield wait(0.05, { look: you }); /* the way out is the passenger's first */ this.tying = true; yield* this.go([[-0.14, -1.45], [0.02, -1.0], [0.02, 0.0], [0.02, 0.96]], 0, 1.25, { with: { look: null } }); yield { d: 0.22, look: you }; yield { d: 0.2, nod: 0.18 }; yield { d: 0.2, nod: 0, look: null }; yield* this.lift(0, 'L');
      yield* this.go([[0.16, WAY + 0.1], [0.92, WAY], [1.62, WAY, false], [...LINES[0].stand]], this.toward(LINES[0]), 1.15); while (f.state === 'land') yield wait(0.05); this.inHand = true; this.tying = false;
    }
  }
  /** The line off its post and coiled in his left hand: she is held by that alone. */
  *free() { const L = LINES[0]; yield* this.go([...(this.at.x > 2.6 ? [[2.80, 0.10, false]] : []), [...L.stand, false]], this.toward(L), 1.3, { with: { look: null } }); yield* this.untie(0); this.inHand = true; yield { d: 0.35, L: hand([0.27, 0.98, 0.24], [-0.35, -0.55, 0.75], [0.35, 0.40, 0.85], 1.05), look: null, lean: 0 }; }
  toward(L) { return Math.atan2(L.post[0] - L.stand[0], L.post[1] - L.stand[1]); }
  /** One hand on the loom of the oar: 0 the right, further down it, 1 the left, at its end. */
  loom(e) { const f = this.f, m = this.p.mesh; c.copy(f.dir).applyQuaternion(q.copy(m.quaternion).invert()); const B = [c.x, c.y, c.z], k = -0.42 * B[1] + B[2], F = [-B[0] * k, -0.42 - B[1] * k, 1 - B[2] * k], s = (e ? 1 : -1) * (B[0] < 0 ? 1 : -1); return hand(this.loc(f.hands[e]), F, B.map(x => x * s), 1.05, e ? 0.02 : 0.026); }
}
const C2 = { p: new V(), q: new Q(), flat: 0 };

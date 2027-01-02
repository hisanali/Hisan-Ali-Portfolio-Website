// What people do when they are not buying or selling: smoke, yawn, eat, drink tea, sweep, carry crates, look at the water.
import * as THREE from '../vendor/three.module.js';
import { basis } from './doors.js';
import { Act, hand, tool, rot, ease } from './hands.js';
import { bowl, spoon, mesh, rod, lathe, join, box } from './wares.js';
import { ROLL, spoonAt } from './trades.js';
import { produce } from './produce.js';
import { rng, addCollider, heightAt } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, M = new THREE.Matrix4(), ONE = new V(1, 1, 1), UP = new V(0, 1, 0), a = new V(), b = new V(), q = new Q(), wait = (d, o = {}) => ({ d, ...o });
const made = {}, once = (k, f) => made[k] ??= f();

// ---- smoke that leaves lips and embers
export class Puffs {
  constructor(scene, n = 26, tint = 0x8f8a86) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); for (let i = 0; i < 9; i++) { const X = 32 + Math.cos(i * 2.4) * i * 1.3, Y = 32 + Math.sin(i * 2.4) * i * 1.3, R = 20 - i * 0.8, g = x.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); } const map = new THREE.CanvasTexture(c);
    this.l = Array.from({ length: n }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: tint, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; scene.add(s); return { s, t: 9, life: 1, v: new V(), from: 0, to: 0, k: 0 }; }); this.i = 0;
  }
  /** at, velocity, seconds, size at first and last, thickness */
  add(at, v, life, from, to, k) { const e = this.l[this.i = (this.i + 1) % this.l.length]; e.s.position.copy(at); e.v.copy(v); e.t = 0; e.life = life; e.from = from; e.to = to; e.k = k; e.s.material.rotation = Math.random() * 6; e.s.visible = true; }
  update(dt) { for (const e of this.l) { if (!e.s.visible) continue; e.t += dt; const u = e.t / e.life; if (u >= 1) { e.s.visible = false; continue; } e.v.multiplyScalar(Math.exp(-2.6 * dt)); e.v.y += 0.16 * dt; e.v.x += 0.05 * dt; e.s.position.addScaledVector(e.v, dt); e.s.scale.setScalar(e.from + (e.to - e.from) * Math.sqrt(u)); e.s.material.rotation += dt * 0.25; e.s.material.opacity = e.k * Math.min(1, u * 9) * (1 - u) ** 1.4; } }
}

// ---- things
const PAPERC = 0xd8d0bc;
/** Mouth end at the origin, the lit end along +y. */
function cigarette() { const o = new THREE.Group(), L = 0.066, s = mesh(once('cig', () => rod([[0, 0, 0], [0, L, 0]], 0.0039, PAPERC, 9, 4)), 'matte'), ash = mesh(once('ash', () => rod([[0, 0, 0], [0, 0.007, 0]], u => 0.0038 - 0.0009 * u, 0x6a6662, 8, 3)), 'matte'), em = new THREE.Mesh(once('ember', () => new THREE.SphereGeometry(0.0041, 9, 7)), new THREE.MeshBasicMaterial({ color: 0xff5a18 })); em.scale.y = 0.6; o.add(s, ash, em); o.len = 1; o.glow = 0; o.fit = () => { s.scale.y = o.len; em.position.y = L * o.len; ash.position.y = L * o.len; em.material.color.setRGB(1.2 + o.glow * 3.2, 0.25 + o.glow * 0.75, 0.05 + o.glow * 0.1); }; o.tip = () => L * o.len + 0.006; o.fit(); return o; }
/** Bowl at the origin, mouthpiece behind and above it. */
const BIT = [0, 0.030, -0.135];
function pipe() { const o = mesh(once('pipe', () => join([lathe([[0.001, -0.026], [0.011, -0.024], [0.0165, -0.012], [0.0175, 0.006], [0.0165, 0.02], [0.0145, 0.021], [0.0118, 0.02], [0.0115, 0.006], [0.001, 0.002]], 16, (u, v, i) => i > 5 ? 0x1a120c : [0x5c3018, 0x351a0c, u]), rod([[0, -0.014, -0.012], [0, -0.012, -0.045], [0, 0.004, -0.082], [0, 0.025, -0.118], [0, 0.030, -0.137]], u => 0.0062 - 0.0026 * u, 0x241812, 8, 20)])), 'glaze'), em = new THREE.Mesh(once('pipeember', () => new THREE.CircleGeometry(0.0112, 12).rotateX(-PI / 2)), new THREE.MeshBasicMaterial({ color: 0xff5a18 })); em.position.y = 0.0125; o.add(em); o.glow = 0; o.lit = 1; /* 0: gone out, grey ash */ o.fit = () => { const k = o.lit = Math.max(o.lit, Math.min(1, o.glow * 1.5)), d = (1 - k) * 0.022; em.material.color.setRGB(0.25 * k + d + o.glow * 2.4, 0.06 * k + d + o.glow * 0.55, 0.02 * k + d + o.glow * 0.06); }; o.fit(); return o; }
export const mug = () => { const o = mesh(once('mug', () => join([lathe([[0.001, 0.004], [0.030, 0.004], [0.031, 0], [0.034, 0.002], [0.037, 0.045], [0.038, 0.085], [0.0355, 0.0855], [0.034, 0.045], [0.031, 0.009], [0.001, 0.008]], 22, (u, v, i) => i > 5 ? 0x9a8a6c : [0x6a7a74, 0x4a5650, u]), rod([[0.0365, 0.072, 0], [0.054, 0.070, 0], [0.060, 0.045, 0], [0.052, 0.022, 0], [0.036, 0.018, 0]], 0.0048, 0x5a6a64, 8, 18)])), 'glaze', true), t = mesh(once('tea', () => lathe([[0.001, 0], [0.034, 0]], 18, 0x5a2c10)), 'wet'); t.position.y = 0.066; o.add(t); o.tea = t; return o; };
const roll = () => mesh(once('roll', () => { const g = new THREE.SphereGeometry(1, 18, 12), p = g.attributes.position, c = new Float32Array(p.count * 3), A = new THREE.Color(0x8a4c1e), B = new THREE.Color(0xc08a50), C = new THREE.Color(); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), cut = Math.max(0, 1 - Math.abs(x - z * 0.3) * 6) * Math.max(0, y); p.setXYZ(i, x * 0.045, y * 0.029 - cut * 0.003, z * 0.038); C.copy(B).lerp(A, Math.min(1, 0.35 + y * 0.8 - cut * 0.7)); c.set([C.r, C.g, C.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); return g; }), 'matte', true);
/** Foot of the bristles at the origin, the handle along +y. */
const LONG = 1.50, broom = () => mesh(once('broom', () => { const l = [rod([[0, 0.17, 0], [0.002, 0.7, 0], [0, LONG, 0]], 0.0125, 0x8a6a42, 9, 12), rod([[0, 0.10, 0], [0, 0.20, 0]], u => 0.034 - 0.018 * u, 0x6a4a2a, 12, 6), rod([[0, 0.150, 0], [0, 0.158, 0]], 0.028, 0x3a2a1c, 12, 2), rod([[0, 0.122, 0], [0, 0.130, 0]], 0.0335, 0x3a2a1c, 12, 2)]; for (let i = 0; i < 64; i++) { const t = i * 2.399, r = Math.sqrt((i + 0.5) / 64), x = Math.cos(t) * r, z = Math.sin(t) * r; l.push(rod([[x * 0.028, 0.115, z * 0.026], [x * 0.055, 0.06, z * 0.036], [x * 0.088, 0.004 * (i % 3), z * 0.046]], u => 0.0034 - 0.0016 * u, i % 3 ? 0x9a7c44 : 0x7a5c30, 4, 3)); } return join(l); }), 'matte', true);
/** A slatted crate with a cleat along each side to lift it by, and fruit in it. */
const CW = 0.21, CD = 0.15, CH = 0.24, CLEAT = 0.165;
const crate = (full = true) => { const o = mesh(once('crate', () => { const l = [], w = (i) => [0x9a7650, 0x84623e, 0xa88658][i % 3]; for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { l.push(box(-CW, 0.012 + i * 0.078, s * CD - (s > 0 ? 0.012 : 0), 2 * CW, 0.066, 0.012, w(i + s + 1))); l.push(box(s * CW - (s > 0 ? 0.012 : 0), 0.012 + i * 0.078, -CD + 0.012, 0.012, 0.066, 2 * CD - 0.024, w(i))); } for (let i = 0; i < 4; i++) l.push(box(-CW + 0.012, 0.0, -CD + 0.012 + i * 0.071, 2 * CW - 0.024, 0.012, 0.062, w(i))); for (const x of [-1, 1]) for (const z of [-1, 1]) l.push(box(x * (CW - 0.024) - 0.012, 0.012, z * (CD - 0.024) - 0.012, 0.024, CH - 0.014, 0.024, 0x7a5a38)); for (const s of [-1, 1]) l.push(box(s * (CW + 0.011) - 0.011, CLEAT, -CD + 0.02, 0.022, 0.024, 2 * CD - 0.04, 0x7a5a38)); return join(l); }), 'wood', true); if (full) { const f = new THREE.Mesh(once('cratefruit', () => { const g = produce().geos.apple, l = []; let i = 0; for (let k = 0; k < 2; k++) for (let x = 0; x < 5 - k; x++) for (let z = 0; z < 3; z++) { const e = g.clone(), c = e.attributes.color, C = new THREE.Color([0xa8281c, 0xb8451e, 0x9aa03a][(i * i + x + k) % 3]); for (let n = 0; n < c.count; n++) c.setXYZ(n, c.getX(n) * C.r, c.getY(n) * C.g, c.getZ(n) * C.b); e.applyMatrix4(new THREE.Matrix4().compose(new V((x - (4 - k) / 2) * 0.077, 0.146 + k * 0.050, (z - 1) * 0.084), new Q().setFromEuler(new THREE.Euler(i * 1.3, i * 2.1, i * 0.7)), new V(0.039, 0.039, 0.039))); l.push(e); i++; } return joinAll(l); }), once('fruitmat', () => { const m = mesh(new THREE.BufferGeometry(), 'glaze').material.clone(); m.roughness = 0.42; return m; })); f.castShadow = f.receiveShadow = true; o.add(f); o.fruit = f; } return o; };
const wrap = v => Math.atan2(Math.sin(v), Math.cos(v));
const leaf = () => once('leaf', () => { const g = new THREE.PlaneGeometry(0.075, 0.05, 4, 3).rotateX(-PI / 2), p = g.attributes.position, c = new Float32Array(p.count * 3).fill(1); for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 0.0375, z = p.getZ(i) / 0.025; p.setZ(i, z * 0.025 * Math.sqrt(Math.max(0.02, 1 - x * x * 0.96)) * (1 - x * 0.25)); p.setY(i, 0.006 + 0.010 * x * x + 0.006 * z * z); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); return g; });
const joinAll = l => join(l.map(g => { g.deleteAttribute('uv'); return g; }));

/** Tie a thing to the hand: with the hand like h, the thing would be at `at`, turned `r` (all in one frame). */
function mount(A, k, obj, h, at, r = new Q()) { const H = q.setFromRotationMatrix(basis(M, a.set(...h.f), b.set(...h.s))).clone().invert(); A[k].held = { obj, q: H.clone().multiply(r), p: new V(at[0] - h.at[0], at[1] - h.at[1], at[2] - h.at[2]).applyQuaternion(H) }; }
const see = (o, p) => { o.visible = o.far ? p.mesh.visible || p.d < o.far : p.mesh.visible && p.d < 26; };

export class Habits {
  constructor(scene, crowd, sound) {
    this.scene = scene; this.crowd = crowd; this.sound = sound; this.r = rng(909); this.l = []; this.puffs = new Puffs(scene); this.at = new V(); this.sp = new V();
    const near = (x, z) => crowd.list.find(p => Math.hypot(p.pos.x - x, p.pos.z - z) < 0.12), put = (x, z, f, ...o) => { const p = near(x, z); if (p) this.give(p, f, ...o); return p; };
    // two who stand and talk, one with a cigarette, one who has been up too long
    const PA = near(1.6, -7.2), PB = near(2.5, -6.5), chat = { who: 0, t: 3 }; this.chat = [chat]; if (PA && PB) { chat.p = [PA, PB]; const face = (p, o, k) => { p.act = 'listen'; p.yaw = Math.atan2(o.pos.x - p.pos.x, o.pos.z - p.pos.z) + k; p.mesh.rotation.y = p.yaw; }; face(PA, PB, -0.25); face(PB, PA, 0.2); this.give(PA, s => this.smoke(s, chat, PB)); this.give(PB, s => this.yawn(s, chat, PA)); }
    put(-1.55, -7.98, s => this.pipe(s)); put(2.6, 6.75, s => this.bread(s));
    put(20.4 + 0.78, 50.4, s => this.supper(s)); put(23.8 + 0.78, 50.2, s => this.supper(s)); put(20.4 - 0.78, 50.4, s => this.tea(s));
    // and three with somewhere to be: one sweeps the quay, one carries fruit to a stall, one looks at the water
    const come = (o, x, z, yaw, f) => { const p = crowd.add({ ...o, act: 'listen' }, x, z, yaw); p.fixed = p.solid = true; return this.give(p, f); };
    come({ ...SWEEPER }, -19.6, -11.2, -PI / 2, s => this.sweep(s)); come({ ...PORTER }, -3.4, -13.09, 0, s => this.carry(s)); come({ ...IDLER }, -24.1, 20.27, PI, s => this.rail(s));
  }
  add(o) { this.scene.add(o); return o; }
  give(p, f) { p.job = true; const S = { p, r: this.r, things: [] }, A = S.act = new Act(p, new THREE.Matrix4(), () => f(S)); S.A = A; this.l.push(S); this.frame(S); return S; }
  thing(S, o) { this.add(o); S.things.push(o); return o; }
  /** The script speaks in the person's own frame: x to their left, y up, z ahead. */
  frame(S) { const A = S.A, m = S.p.mesh; A.m.compose(m.position, m.quaternion, ONE); A.mq.copy(m.quaternion); A.mi = null; }
  world(S, v, o = this.at) { return o.set(...v).applyMatrix4(S.A.m); }
  /** Lay a thing down in the person's frame. */
  lay(S, o, at, r = new Q()) { S.A.set3(o, at, r); }
  noise(S, n, v, rate = 1) { const p = S.p.pos; this.sound?.play(n, v, { pos: [p.x, p.z], rate, bus: this.sound.street, wet: 1.5 }); }
  reed(S, f, d, v) { const p = S.p.pos; this.sound?.reed(f, d, v, [p.x, p.z]); }
  face(o) { return () => a.set(0, 1.55 * o.h, 0).applyQuaternion(o.mesh.quaternion).add(o.mesh.position).clone(); }
  /** Breath let go: a stream from the lips that slows and spreads. */
  blow(S, t, dt, k = 0.15) { S.puff = (S.puff ?? 0) - dt; if (S.puff > 0) return; S.puff = 0.09; const m = S.A.mouth(); this.world(S, [m[0], m[1] - 0.004, m[2] + 0.02]); this.sp.set((Math.random() - 0.5) * 0.10, 0.02 + (Math.random() - 0.5) * 0.10, 0.75 - t * 0.2).applyQuaternion(S.p.mesh.quaternion); this.puffs.add(this.at, this.sp, 2.4 + Math.random(), 0.025, 0.38, k); }
  wisp(S, dt, at, k = 0.12) { S.wis = (S.wis ?? 0) - dt; if (S.wis > 0 || S.p.d > 14) return; S.wis = 0.42; this.sp.set((Math.random() - 0.5) * 0.03, 0.16, (Math.random() - 0.5) * 0.03); this.puffs.add(at, this.sp, 1.7, 0.012, 0.11, k); }

  *smoke(S, chat, other) {
    const A = S.A, r = S.r, C = this.thing(S, cigarette()), K = 0.16, REST = { at: [-0.235, 1.02, 0.235], f: [0.42, 0.22, 0.88], s: [-0.12, 0.97, -0.2] }, LIP = { f: [0.62, 0.78, 0.08], s: [-0.78, 0.62, 0.02] }, him = this.face(other);
    const rest = () => hand(REST.at, REST.f, REST.s, K), lips = (off = 0) => () => { const m = A.mouth(), h = hand([0, 0, 0], LIP.f, LIP.s, K), H = q.setFromRotationMatrix(basis(M, a.set(...h.f), b.set(...h.s))); if (S.pin) b.copy(S.pin).applyQuaternion(H); else b.set(0, 0, 0); h.at = [m[0] - b.x - 0.003, m[1] - b.y, m[2] - b.z - 0.004 + off]; return h; };
    // the cigarette lies between the first two fingers, wherever this hand has them
    const pinch = () => { const p = S.p, W = p.W, i = p.rig.at, h = A.R; a.copy(W[i.RFinger11].p).add(W[i.RFinger21].p).multiplyScalar(0.5); b.copy(a).multiply(p.mesh.scale).applyQuaternion(p.mesh.quaternion).add(p.mesh.position).sub(h.at).applyQuaternion(q.copy(h.aq).invert()); /* palm frame: x fingers, y thumb, z away */ const n = Math.sign(b.z) || 1; S.pin = new V(b.x, b.y, b.z - n * 0.026); S.pinq = new Q().setFromUnitVectors(UP, new V(0, 0, n)); h.held = { obj: C, p: S.pin.clone(), q: S.pinq.clone(), tight: true }; };
    A.after = dt => { if (S.take) { S.take = false; pinch(); } C.fit(); if (A.R.held && C.visible) { a.set(0, C.tip(), 0).applyQuaternion(C.quaternion).add(C.position); this.wisp(S, dt, a); } };
    yield { d: 0.7, R: rest(), look: him }; yield { d: 0.2, end: () => { S.take = true; } };
    for (;;) {
      yield wait(r.range(2.5, 6), { look: him, lean: 0.01, tilt: r.range(-0.03, 0.03) });
      if (r.chance(0.5)) { yield { d: 0.35, R: hand([-0.30, 0.99, 0.30], [0.3, 0.05, 0.95], [-0.25, 0.95, 0.0], K), look: [-0.30, 0.95, 0.32] }; for (let i = 0; i < 2; i++) { yield { d: 0.09, R: hand([-0.30, 0.982, 0.305], [0.3, -0.16, 0.95], [-0.25, 0.95, 0.16], K), arc: 0 }; yield { d: 0.10, R: hand([-0.30, 0.99, 0.30], [0.3, 0.05, 0.95], [-0.25, 0.95, 0.0], K), arc: 0 }; } yield { d: 0.4, R: rest(), look: him }; yield wait(r.range(0.6, 2)); }
      yield { d: 0.95, R: lips(), ramp: 0.9, look: null, nod: 0.03 }; yield { d: r.range(1.0, 1.5), run: (t, dt, u) => { C.glow = Math.min(1, u * 4) * (u > 0.85 ? (1 - u) / 0.15 : 1); C.len = Math.max(0.3, C.len - 0.055 * dt); }, end: () => { C.glow = 0; } };
      yield { d: 0.8, R: rest(), look: r.chance(0.5) ? him : [0.9, 1.75, 2], nod: 0, tilt: 0 }; yield wait(0.25); yield { d: r.range(1.2, 1.8), nod: -0.06, run: (t, dt) => this.blow(S, t, dt) }; yield { d: 0.3, nod: 0 };
      if (C.len < 0.42) { // done: dropped, trodden on, and in a while another
        yield { d: 0.5, R: hand([-0.29, 0.86, 0.26], [0.15, -0.65, 0.74], [-0.2, 0.7, 0.68], K), look: [-0.2, 0.0, 0.5] }; A.drop('R'); const y0 = S.p.mesh.position.y + 0.005; let v = 0; yield { d: 0.7, run: (t, dt) => { v += 9.8 * dt; C.position.y = Math.max(y0, C.position.y - v * dt); if (C.position.y === y0) C.quaternion.slerp(q.setFromAxisAngle(a.set(1, 0, 0), PI / 2), 1 - Math.exp(-20 * dt)); } }; yield { d: 0.6, R: null, look: him }; yield wait(r.range(9, 20)); C.visible = false; C.gone = true;
        const POCKET = hand([-0.215, 0.80, 0.075], [0.12, -0.97, 0.15], [0.1, 0.16, 0.98], 0.35); yield { d: 0.8, R: POCKET, look: [-0.2, 0.8, 0.2] }; yield wait(0.7); C.len = 1; C.gone = false; const h = A.R; h.held = { obj: C, p: S.pin.clone(), q: S.pinq.clone(), tight: true }; yield { d: 0.9, R: lips(), ramp: 0.85, look: null };
        const F = S.flame ??= this.match(S); yield { d: 0.6, L: hand([0.20, 0.82, 0.10], [-0.1, -0.95, 0.2], [0.1, 0.2, 0.97], 0.4) }; F.visible = true; mount(A, 'L', F, hand([0, 0, 0], [-0.75, 0.62, 0.2], [0.3, 0.6, -0.72], 0.6), [0, 0, 0]); { const at = () => { const m = A.mouth(), h = hand([m[0] + 0.045, m[1] - 0.035, m[2] + 0.10], [-0.75, 0.62, 0.2], [0.3, 0.6, -0.72], 0.6); return h; }; yield { d: 0.9, L: at, ramp: 0.8 }; yield { d: 1.1, L: at, ramp: 0.1, run: (t, dt, u) => { C.glow = u; } }; } C.glow = 0; F.visible = false; A.drop('L'); yield { d: 0.5, L: null, R: rest() }; yield { d: 1.2, look: him, run: (t, dt) => this.blow(S, t, dt) };
      }
    }
  }
  match(S) { const g = new THREE.Group(), s = mesh(once('match', () => rod([[0, 0, 0], [0, 0.045, 0]], 0.0013, 0xb89868, 5, 2)), 'matte'), f = new THREE.Mesh(once('flame', () => lathe([[0.001, 0], [0.004, 0.006], [0.003, 0.014], [0.0005, 0.024]], 8, 0xffffff)), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.7, 0.5) })); f.position.y = 0.043; g.add(s, f); g.visible = false; return this.thing(S, g); }

  *yawn(S, chat, other) {
    const A = S.A, p = S.p, r = S.r, him = this.face(other);
    for (;;) {
      yield wait(r.range(5, 11), { look: him, nod: 0, lean: 0 }); const k = turnOf(S, [3, 2, 2]);
      if (k === 0) { // a yawn: it builds, the hand comes up late, the eyes shut, and it lets go
        const over = () => { const m = A.mouth(); return hand([m[0] + 0.004, m[1] + 0.004, m[2] + 0.040], [0.80, 0.60, 0.02], [-0.60, 0.80, 0.0], 0.22, 0); };
        yield { d: 0.9, look: null, nod: -0.08, lean: -0.05, run: (t, dt, u) => { p.gape = ease(u) * 0.45; p.drowse = ease(u) * 0.35; } }; yield { d: 0.8, R: over, ramp: 0.75, nod: -0.17, lean: -0.09, run: (t, dt, u) => { p.gape = 0.45 + ease(u) * 0.55; p.drowse = 0.35 + ease(u) * 0.65; } }; yield { d: r.range(1.1, 1.7), R: over, ramp: 0.1 }; yield { d: 0.6, nod: 0.02, lean: 0, run: (t, dt, u) => { p.gape = 1 - ease(u); p.drowse = 1 - ease(u) * 0.8; } }; p.gape = 0; yield { d: 0.7, R: null, nod: 0.05, run: (t, dt, u) => { p.drowse = 0.2 * (1 - u); } }; p.drowse = 0; yield { d: 0.22, twist: 0.05 }; yield { d: 0.25, twist: -0.05 }; yield { d: 0.3, twist: 0, look: him };
      } else if (k === 1) { // rubs the back of the neck
        const at = z => hand([-0.045, 1.475 * p.h, -0.055 + z], [0.93, 0.12, -0.35], [-0.10, 0.98, 0.05], 0.35, 0.0); yield { d: 0.9, R: at(0), nod: 0.14, look: null }; yield { d: 1.7, ramp: 0.2, R: t => { const h = at(0); h.at = [h.at[0] - 0.022 * Math.sin(t * 6), h.at[1] + 0.012 * Math.cos(t * 6), h.at[2]]; return h; }, tilt: 0.05 }; yield { d: 0.8, R: null, nod: 0, tilt: 0, look: him };
      } else { // arms folded for a while
        yield { d: 0.9, L: hand([-0.115, 1.165 * p.h, 0.185], [-0.93, 0.12, -0.30], [0.05, 0.98, 0.1], 0.3, 0.01), R: hand([0.105, 1.115 * p.h, 0.215], [0.93, 0.20, -0.25], [-0.15, 0.97, 0.1], 0.35, 0.01) }; yield wait(r.range(6, 12), { look: him }); yield { d: 0.8, L: null, R: null };
      }
    }
  }
  get bit() { return BIT; }
  *pipe(S) {
    const A = S.A, r = S.r, P = this.thing(S, pipe()), G = { at: [0, 0, 0], f: [0.36, 0.06, 0.93], s: [0.02, 1, -0.07] }, K = 0.66, W = 0.018; mount(A, 'R', P, hand(G.at, G.f, G.s, K, W), [0.004, 0.034, 0.016]); P.scale.setScalar(1.18);
    const knee = () => A.bring('R', [-0.17, 0.735, 0.35], rot(-0.12, 0.35, -0.12), K, W), lips = () => { const m = A.mouth(); return A.bring('R', [m[0] - BIT[0] * 1.18 - 0.004, m[1] - BIT[1] * 1.18 - 0.001, m[2] - BIT[2] * 1.18 - 0.005], rot(), K, W); };
    A.after = dt => { P.fit(); a.set(0, 0.02, 0).applyQuaternion(P.quaternion).add(P.position); this.wisp(S, dt, a, (0.10 + P.glow * 0.12) * P.lit); }; yield { d: 0.6, R: knee };
    for (;;) {
      yield wait(r.range(4, 9), { look: r.pick([[0.2, 1.35, 5], [2, 1.4, 5], [-2.5, 1.35, 5], [0.5, 1.5, 6]]) }); yield { d: 1.1, R: lips, ramp: 1.05, look: [0.1, 1.25, 4], nod: 0 }; const n = r.int(2, 3); for (let i = 0; i < n; i++) { yield { d: 0.7, run: (t, dt, u) => { P.glow = Math.sin(PI * u); } }; yield { d: 0.45, run: (t, dt) => { if (t < 0.25) this.blow(S, 0.4, dt, 0.10); } }; }
      if (r.chance(0.4)) { yield wait(r.range(1.5, 4)); yield { d: 0.6, run: (t, dt, u) => { P.glow = Math.sin(PI * u); } }; } yield { d: 1.0, R: knee, ramp: 0.95 }; yield { d: r.range(1.2, 1.7), nod: -0.05, run: (t, dt) => this.blow(S, t, dt, 0.14) }; yield { d: 0.3, nod: 0 };
    }
  }
  *bread(S) {
    const A = S.A, r = S.r, B = this.thing(S, roll()), G = hand([0, 0, 0], [0.55, 0.35, 0.76], [-0.35, 0.93, -0.18], 0.62, 0.03); mount(A, 'R', B, G, [0, 0, 0], rot(0.3, 0.6, 0));
    const lap = () => hand([-0.10, 0.74, 0.33], G.f, G.s, 0.62, 0.03), lips = () => { const m = A.mouth(); return hand([m[0] - 0.004, m[1] - 0.012, m[2] + 0.030 * S.size], [0.72, 0.58, -0.38], [-0.55, 0.81, 0.18], 0.62, 0.03); }; S.size = 1; yield { d: 0.6, R: lap };
    for (;;) {
      yield { d: 0.85, R: lips, ramp: 0.8, look: null, lean: 0.06 }; yield { d: 0.25, nod: 0.05 }; S.size -= 0.09; B.scale.setScalar(0.55 + 0.45 * S.size); yield { d: 0.8, R: lap, nod: 0, lean: 0.02 }; S.p.speak = true; yield wait(r.range(2.2, 3.6), { look: r.pick([null, [1.5, 1.2, 3], [-2, 1.2, 4], [-0.1, 0.8, 0.35]]) }); S.p.speak = false; yield wait(r.range(0.8, 4));
      if (S.size < 0.4) { yield { d: 0.8, R: lips, ramp: 0.75, look: null }; B.gone = true; yield { d: 0.6, R: hand([-0.045, 0.80, 0.33], [0.35, 0.2, 0.9], [-0.1, 0.97, -0.2], 0.1, 0), L: hand([0.045, 0.80, 0.33], [-0.35, 0.2, 0.9], [0.1, 0.97, -0.2], 0.1, 0), look: [0, 0.8, 0.35] }; for (let i = 0; i < 3; i++) { yield { d: 0.16, ramp: 0.15, arc: 0, R: hand([-0.012, 0.825, 0.34], [0.35, 0.2, 0.9], [-0.1, 0.97, -0.2], 0.1, 0), L: hand([0.012, 0.785, 0.33], [-0.35, 0.2, 0.9], [0.1, 0.97, -0.2], 0.1, 0) }; yield { d: 0.16, ramp: 0.15, arc: 0, R: hand([-0.012, 0.785, 0.33], [0.35, 0.2, 0.9], [-0.1, 0.97, -0.2], 0.1, 0), L: hand([0.012, 0.825, 0.34], [-0.35, 0.2, 0.9], [0.1, 0.97, -0.2], 0.1, 0) }; } yield { d: 0.8, R: null, L: null, look: null }; do yield wait(8); while (S.p.mesh.visible && S.p.d < 30); S.size = 1; B.scale.setScalar(1); B.gone = false; yield { d: 0.5, R: lap }; }
    }
  }
  *supper(S) {
    const A = S.A, r = S.r, T = 0.74, O = [-0.05, T, 0.49], B = this.thing(S, bowl(r.pick([0xc4b49a, 0x9aa8a4, 0xa88a6a]))), sp = this.thing(S, spoon()); this.lay(S, B, O); B.fill(0.95); A.wield('R', sp, 0.3); A.R.held.q.multiply(new Q().setFromAxisAngle(UP, -ROLL));
    const REST = hand([O[0] + 0.185, T + 0.006, O[2] - 0.045], [-0.42, 0.02, 0.90], [-0.90, 0.05, -0.42], 0.16, 0), idle = () => spoonAt([O[0] - 0.02, T + 0.125, O[2] - 0.02], [0.75, -0.42, 0.1], [0.3, 0.9, 0]), dig = [O[0] + 0.01, T + 0.028, O[2]]; yield { d: 0.6, L: REST, R: idle(), lean: 0.12, look: O };
    for (;;) {
      const g = [dig[0], dig[1] + 0.02 * B.level, dig[2]]; yield { d: 0.5, R: spoonAt([g[0] - 0.02, g[1], g[2] - 0.01], [0.55, -0.75, 0.1], [0.5, 0.75, 0]), look: O, arc: 0.05, lean: 0.14 }; yield { d: 0.35, R: spoonAt([g[0] + 0.025, g[1] + 0.004, g[2]], [0.8, -0.35, 0.05], [0.3, 0.9, 0]) }; B.fill(Math.max(0, B.level - 0.05)); sp.sip.visible = true; yield { d: 0.8, arc: 0, ramp: 0.72, R: () => { const m = A.mouth(); return spoonAt([m[0] - 0.003, m[1] - 0.005, m[2] + 0.010], [0.45, 0.10, -0.88], [0, 1, 0]); }, lean: 0.27 }; yield wait(0.25, { nod: 0.03 }); sp.sip.visible = false; yield { d: 0.55, R: idle(), lean: 0.10, nod: 0 }; S.p.speak = true; yield wait(r.range(1.2, 3), { look: r.pick([O, O, null, [0.6, 1.15, 1.6], [0, 1.2, 1.5]]) }); S.p.speak = false; if (r.chance(0.18)) yield wait(r.range(3, 7), { lean: 0.02, look: r.pick([[0, 1.2, 1.5], [1.4, 1.2, 2], [-1.6, 1.3, 2]]) });
      if (B.level < 0.06) { yield { d: 0.6, R: spoonAt([O[0] + 0.02, T + 0.026, O[2]], [0.75, -0.6, 0], [0.4, 0.8, 0]), look: O }; A.drop('R'); this.noise(S, 'cup', 0.2, 1.3); yield { d: 0.8, R: null, L: null, lean: -0.03, look: null }; do yield wait(8, { look: r.pick([[0, 1.2, 1.5], [1.4, 1.2, 2], null]) }); while (S.p.mesh.visible && S.p.d < 30); B.fill(0.95); A.wield('R', sp, 0.3); A.R.held.q.multiply(new Q().setFromAxisAngle(UP, -ROLL)); yield { d: 0.6, L: REST, R: idle(), lean: 0.12, look: O }; }
    }
  }
  *tea(S) {
    const A = S.A, r = S.r, T = 0.74, O = [-0.15, T, 0.49], C = this.thing(S, mug()), turn = rot(0, PI * 0.80, 0); this.lay(S, C, O, turn); // handle towards the right hand
    const H = { f: [0.77, 0.24, 0.59], s: [-0.18, 0.97, -0.16] }, near = rot(0, PI * 0.80 + 0.95, 0), take = at => hand([at[0] + 0.0, at[1] + 0.046, at[2]], H.f, H.s, 0.72, 0.036); S.level = 1; // near: turned in the fingers on the way up, so the elbow hangs instead of sticking out
    for (;;) {
      yield wait(r.range(4, 9), { look: r.pick([[0, 1.2, 1.5], [0, 1.2, 1.5], [1.2, 1.2, 2], null]), lean: 0.03 }); yield { d: 0.8, R: take([O[0] - 0.05, O[1], O[2] - 0.02]), look: O, lean: 0.10 }; yield { d: 0.25, R: take(O), arc: 0 }; mount(A, 'R', C, take(O), O, turn); A.grab('R', C); const o = A.R.held, q0 = o.q.clone(), p0 = o.p.clone(), slip = k => { k = k * k * (3 - 2 * k); q.setFromAxisAngle(a.set(0, 0, 1), -0.42 * k); o.q.copy(q).multiply(q0); o.p.copy(p0).applyQuaternion(q); }; /* the cup gives a little in the fingers as it rises: the knuckles go up and the elbow stays down */
      const tip = u => { const m = A.mouth(), R = new Q().setFromAxisAngle(a.set(1, 0, 0), -0.12 - u * 0.55).multiply(near), rim = b.set(0, 0.085, 0).applyQuaternion(R), k = new V(0, 0, -0.038).applyQuaternion(q.setFromAxisAngle(a.set(1, 0, 0), -0.12 - u * 0.55)); return A.bring('R', [m[0] - rim.x - k.x, m[1] - rim.y - k.y - 0.004, m[2] - rim.z - k.z + 0.002], R, 0.72, 0.036); }; let u = 0;
      yield { d: 1.0, R: () => tip(0), ramp: 0.95, look: null, lean: 0.02, run: (t, dt, k) => slip(k) }; yield { d: 1.3, ramp: 0.05, R: () => tip(u), nod: -0.05, run: (t, dt, k) => { u = Math.sin(PI * k); } }; if (r.chance(0.4)) { yield { d: 0.6, R: A.bring('R', [-0.10, 0.98, 0.30], turn, 0.72, 0.036), nod: 0 }; yield wait(r.range(1.5, 4), { look: [0, 1.2, 1.5] }); yield { d: 0.6, R: () => tip(0), ramp: 0.55, look: null }; yield { d: 1.1, ramp: 0.05, R: () => tip(u), nod: -0.05, run: (t, dt, k) => { u = Math.sin(PI * k); } }; }
      yield { d: 1.0, R: () => A.bring('R', O, turn, 0.72, 0.036), look: O, nod: 0, lean: 0.10, run: (t, dt, k) => slip(1 - k) }; A.drop('R'); this.lay(S, C, O, turn); this.noise(S, 'cup', 0.2); yield { d: 0.3, R: take([O[0] - 0.05, O[1], O[2] - 0.02]), arc: 0 }; yield { d: 0.7, R: null, lean: 0.03 }; S.p.speak = true; yield wait(r.range(2, 4), { look: [0, 1.2, 1.5] }); S.p.speak = false;
    }
  }
  /** Walk there (and face that way): the feet carry the body, and what is in the hands comes along. */
  go(S, x, z, yaw, v = 1.0) { S.goal = { x, z, yaw, v }; }
  *gone(S, o) { if (o) yield wait(0.05, o); while (S.goal) yield wait(0.05); }
  travel(S, dt, player) {
    const g = S.goal, p = S.p, m = p.mesh; if (!g || !dt) { if (S.goal === null) { p.v = p.tr = 0; } return; } const X = p.pos.x, Z = p.pos.z, Y = p.yaw, dx = g.x - X, dz = g.z - Z, d = Math.hypot(dx, dz), face = d > 0.02 && !g.side ? Math.atan2(dx, dz) : g.yaw, w = wrap(face - Y);
    let v = 0, tr = 0; const turn = Math.abs(w) > 0.5 && !g.side; S.rate = (S.rate ?? 0) + (clampv(w * 5, -2.6, 2.6) - (S.rate ?? 0)) * (1 - Math.exp(-9 * dt)); if (Math.abs(w) > 0.004) { tr = Math.abs(S.rate * dt) > Math.abs(w) ? w : S.rate * dt; p.yaw = wrap(Y + tr); } const free = !this.crowd.list.some(o => o !== p && !o.off && ahead(o.pos.x - X, o.pos.z - Z, dx / d, dz / d)) && !(player && ahead(player.x - X, player.z - Z, dx / d, dz / d));
    if (d > 0.02 && !turn && free) v = Math.min(g.v, 0.22 + d * 1.9); S.v = (S.v ?? 0) + (v - (S.v ?? 0)) * (1 - Math.exp(-6 * dt)); const k = d < 1e-6 ? 0 : Math.min(d, S.v * dt); if (d <= 0.02 && Math.abs(w) < 0.01) { p.pos.x = g.x; p.pos.z = g.z; p.yaw = g.yaw; S.goal = null; S.v = S.rate = 0; } else { p.pos.x += dx / (d || 1) * k; p.pos.z += dz / (d || 1) * k; }
    p.v = k / dt < 0.06 ? 0 : k / dt; p.tr = tr / dt; q.setFromAxisAngle(UP, p.yaw - Y); p.pos.y = heightAt(p.pos.x, p.pos.z, p.pos.y); for (const h of [S.A.R, S.A.L]) if (h.held) { const o = h.held.obj; o.position.x -= X; o.position.z -= Z; o.position.applyQuaternion(q); o.position.x += p.pos.x; o.position.z += p.pos.z; o.quaternion.premultiply(q); } m.position.copy(p.pos); m.rotation.y = p.yaw;
  }

  *sweep(S) {
    const A = S.A, p = S.p, r = S.r, B = this.thing(S, broom()), LOW = 0.94, HIGH = 1.26, F = [-0.24, 0.0, 0.70], TOP = [0.05, 1.13 * p.h, 0.33], LEAVES = 58, N = 170, X0 = -25.2, X1 = -19.6, Z = -11.2; S.F = F;
    A.wield('R', B, 0.3, [0, -LOW, 0]); A.R.held.q.multiply(new Q().setFromAxisAngle(UP, PI / 2));
    const shaft = (k, e) => () => { const d = new V(TOP[0] + F[0] * 0.22 - F[0], TOP[1] - F[1] * 0.4 - F[1], TOP[2] - F[2] + (F[2] - 0.74) * 0.08).normalize(); return tool([F[0] + d.x * k, F[1] + d.y * k, F[2] + d.z * k], d.toArray(), e, 0.3, 1.05, 0.0125); };
    // what lies about to be swept: fallen leaves, pushed along by the bristles
    const L = new THREE.InstancedMesh(leaf(), mesh(new THREE.BufferGeometry(), 'matte').material, N), l = []; L.receiveShadow = true; L.frustumCulled = false; this.thing(S, L); const one = new THREE.Object3D(), c = new THREE.Color(), lay = i => { const e = l[i]; one.position.set(e.x, e.y, e.z); one.rotation.set(e.a, e.t, e.b, 'YXZ'); one.scale.set(e.s, e.s, e.s * e.n); one.updateMatrix(); L.setMatrixAt(i, one.matrix); L.instanceMatrix.needsUpdate = true; };
    const strew = () => { for (let i = 0; i < N; i++) { const g = i >= LEAVES; /* the rest is grit, straw and crumbs of paper */ l[i] = { x: r.range(X0 - 0.5, X1 + 0.3), z: Z + r.range(-0.95, 0.95), y: 0.004, t: r.range(0, 6.3), a: r.range(-0.12, 0.12), b: r.range(-0.12, 0.12), s: g ? r.range(0.22, 0.48) : r.range(0.75, 1.2), n: g ? r.range(0.25, 1.1) : 1, v: 0, w: 0, u: 0 }; L.setColorAt(i, c.set(r.pick(g ? [0x3a3228, 0x4a4030, 0x8a7a50, 0x2e2a26, 0x9a9484] : [0x7a4a1c, 0x8a5a20, 0x6a3a1a, 0x9a6a24, 0x5a4a22]))); lay(i); } L.instanceColor.needsUpdate = true; }; strew();
    const foot = new V(), was = new V(), on = new V(); let down = false, dust = 0;
    A.after = dt => { // the bristles take along whatever they meet
      foot.setFromMatrixPosition(B.matrixWorld.compose(B.position, B.quaternion, ONE)); if (dt > 0) { on.subVectors(foot, was).divideScalar(dt); on.y = 0; const sp = Math.min(2.2, on.length()); if (down && sp > 0.5 && p.d < 12 && (dust -= dt) < 0) { dust = 0.11; this.sp.set(on.x * 0.35 + r.range(-0.08, 0.08), 0.05, on.z * 0.35 + r.range(-0.08, 0.08)); this.at.copy(foot); this.at.y += 0.03; this.puffs.add(this.at, this.sp, 1.1, 0.04, 0.30, 0.055); } for (let i = 0; i < N; i++) { const e = l[i], dx = e.x - foot.x, dz = e.z - foot.z; if (down && sp > 0.25 && Math.hypot(dx, dz) < 0.125 && dx * on.x + dz * on.z > -0.03) { const k = 0.75 + (i % 7) * 0.05; e.v = on.x * k; e.w = on.z * k + dz * 1.5; e.u = r.range(-8, 8); } if (e.v || e.w) { e.x += e.v * dt; e.z += e.w * dt; e.t += e.u * dt; const f = Math.exp(-6.5 * dt); e.v *= f; e.w *= f; e.u *= f; const q0 = Math.hypot(e.v, e.w); e.y = 0.004 + Math.min(0.03, q0 * 0.018) * Math.abs(Math.sin(e.t * 3)); if (q0 < 0.03) { e.v = e.w = 0; e.y = 0.004; } lay(i); } } } was.copy(foot);
    };
    const set = (x, y, z) => { F[0] = x; F[1] = y; F[2] = z; }; yield { d: 0.8, R: shaft(LOW, [0.25, 0.1, 1]), L: shaft(HIGH, [-0.35, 0.1, 1]), look: () => A.world([F[0] * 0.7, 0, 0.95]), lean: 0.12 }; let way = -1, lane = 0; const LANE = [Z - 0.42, Z + 0.20]; // away from the shop fronts, so what he gathers ends in one long line by the kerb
    for (;;) {
      const n = r.int(3, 5); for (let i = 0; i < n; i++) { const z0 = r.range(0.62, 0.74), d = r.range(0.55, 0.72), to = -way, x0 = -to * r.range(0.29, 0.37), x1 = to * r.range(0.25, 0.34), f = [...F]; yield { d: r.range(0.42, 0.55), lean: 0.12, twist: -0.13 * to, run: (t, dt, u) => { const k = ease(u); set(f[0] + (x0 - f[0]) * k, f[1] + (0.004 - f[1]) * k + Math.sin(PI * u) * 0.055, f[2] + (z0 - f[2]) * k); }, end: () => { down = true; } }; this.noise(S, 'slide', 0.10, r.range(1.7, 2.1)); yield { d, twist: 0.13 * to, lean: 0.15, run: (t, dt, u) => { const k = ease(u); set(x0 + (x1 - x0) * k, 0.004, z0 + Math.sin(PI * k) * 0.06); }, end: () => { down = false; } }; }
      const x = p.pos.x + way * 0.42; if (x < X0 || x > X1) { // the end of the strip: a rest on the broom, then back the other way
        const f = [...F]; yield { d: 0.8, lean: 0, twist: 0, run: (t, dt, u) => { const k = ease(u); set(f[0] + (-0.06 - f[0]) * k, Math.sin(PI * u) * 0.04 + 0.002, f[2] + (0.40 - f[2]) * k); } }; yield wait(r.range(4, 9), { look: r.pick([[1.5, 1.5, 4], [-1.5, 1.5, 4], [0.4, 1.4, 5]]) }); lane = 1 - lane; if (!lane) { do { yield wait(r.range(4, 8), { look: r.pick([[1.5, 1.5, 4], [-1.5, 1.5, 4], [0.4, 0.2, 1.6]]) }); } while (p.mesh.visible && p.d < 24); strew(); } /* swept: he leans on the broom, and there is more by the time anyone comes back */ way = -way; const h = [...F]; yield { d: 0.4, run: (t, dt, u) => set(h[0], ease(u) * 0.05, h[2]) }; this.go(S, p.pos.x, LANE[lane], way * PI / 2); yield* this.gone(S, { look: null }); yield { d: 0.1, look: () => A.world([F[0] * 0.7, 0, 0.95]) }; continue; }
      const f = [...F]; yield { d: 0.35, twist: 0, lean: 0.06, run: (t, dt, u) => set(f[0], f[1] + (0.05 - f[1]) * ease(u), f[2]) }; this.go(S, x, LANE[lane], way * PI / 2, 0.7); yield* this.gone(S); if (r.chance(0.12)) { yield { d: 0.6, lean: 0, look: [1.2, 1.5, 4], run: (t, dt, u) => set(F[0], 0.05 * (1 - ease(u)) + 0.002, F[2]) }; yield wait(r.range(2, 4)); yield { d: 0.3, look: () => A.world([F[0] * 0.7, 0, 0.95]) }; }
    }
  }

  *carry(S) {
    const A = S.A, p = S.p, r = S.r, H = CH * 3, RISE = [0, 0.90, 0.375], FAR = 0.49, col = [[-6.72, -15.22, PI], [-6.24, -15.22, PI], [-3.64, -12.60, 0], [-3.16, -12.60, 0]]; // two piles by the stall, two where the boat left them
    const M4 = new THREE.Matrix4(), base = []; for (const [i, c] of col.entries()) for (let k = 0; k < 3; k++) { const o = this.thing(S, crate(k === 2)); o.position.set(c[0] + (k % 2 ? 0.006 : -0.004) * (i % 2 ? 1 : -1), heightAt(c[0], c[1]) + k * CH, c[1] + 0.005 * (i - 1.5)); o.rotation.y = c[2] + (k % 2 ? 0.035 : -0.02) * (i % 2 ? -1 : 1); o.castShadow = true; o.far = 45; base.push(o); }
    addCollider({ x0: -6.95, x1: -6.01, z0: -15.38, z1: -15.06, y0: 0, y1: 1.0, cam: false }); addCollider({ x0: -3.87, x1: -2.93, z0: -12.76, z1: -12.44, y0: 0, y1: 1.0, cam: false });
    const box = i => { const o = this.thing(S, crate(true)); o.castShadow = true; o.far = 45; return o; }, full = box(), bare = box(), G = [0, 0, 0]; let hold = 0, near = 1; const spot = (o, i) => { o.position.set(col[i][0], heightAt(col[i][0], col[i][1]) + H, col[i][1]); o.rotation.set(0, col[i][2], 0); }, reset = () => { spot(full, 2); spot(bare, 1); bare.fruit.visible = false; }; reset();
    // fingers under the cleats, thumbs up the sides
    const gR = () => hand([G[0] - CW - 0.020 - hold, G[1] + CLEAT - 0.004, G[2]], [0.16, -0.10, 0.98], [-0.62, 0.78, 0.18], 0.95 * near, 0.012), gL = () => hand([G[0] + CW + 0.020 + hold, G[1] + CLEAT - 0.004, G[2]], [-0.16, -0.10, 0.98], [0.62, 0.78, 0.18], 0.95 * near, 0.012), look = () => A.world([G[0], G[1] + 0.2, G[2]]);
    const stand = i => { const s = col[i][2] === 0 ? -1 : 1; this.go(S, col[i][0], col[i][1] + s * FAR, col[i][2] === 0 ? 0 : PI); }, slide = (a0, a1, up) => (t, dt, u) => { const k = ease(u), y = ease(up ? Math.min(1, u * 1.7) : Math.max(0, u * 1.7 - 0.7)); G[0] = a0[0] + (a1[0] - a0[0]) * k; G[1] = a0[1] + (a1[1] - a0[1]) * y; G[2] = a0[2] + (a1[2] - a0[2]) * ease(up ? Math.max(0, u * 1.5 - 0.5) : Math.min(1, u * 1.5)); };
    const me = this, REST = [0, H, FAR]; function* lift(o) { G.splice(0, 3, ...REST); hold = 0.045; near = 0.25; yield { d: 0.8, R: gR, L: gL, ramp: 0.8, look, lean: 0.16 }; yield { d: 0.28, run: (t, dt, u) => { hold = 0.045 * (1 - ease(u)); near = 0.25 + 0.75 * ease(u); }, end: () => { hold = 0; near = 1; } }; yield wait(0.12); mount(A, 'R', o, gR(), G, rot()); A.R.held.q.copy(me.level(S, gR())); yield { d: 0.95, lean: -0.05, run: slide(REST, RISE, true) }; me.noise(S, 'knock', 0.10, 0.9); }
    function* put(o, i) { yield { d: 0.95, look, lean: 0.16, run: slide(RISE, REST, false) }; A.drop('R'); spot(o, i); me.noise(S, 'knock', 0.28, 0.7); yield { d: 0.25, run: (t, dt, u) => { hold = 0.05 * ease(u); near = 1 - 0.75 * ease(u); } }; yield { d: 0.75, R: null, L: null, lean: 0, look: null }; }
    const ahead = () => A.world([0, 1.45, 4]);
    for (;;) {
      stand(2); yield* this.gone(S, { look: null }); yield* lift(full); stand(0); yield* this.gone(S, { look: ahead, lean: -0.05 }); yield* put(full, 0); this.go(S, -7.55, -13.75, PI + 0.35); yield* this.gone(S, { look: null }); p.speak = true; yield wait(r.range(1.5, 3), { look: () => A.world([0.1, 1.5, 3]) }); p.speak = false; yield { d: 0.3, nod: 0.12 }; yield { d: 0.3, nod: 0 };
      stand(1); yield* this.gone(S, { look: null }); yield* lift(bare); stand(3); yield* this.gone(S, { look: ahead, lean: -0.03 }); yield* put(bare, 3);
      // done for now: a hand across the brow, a hand to the small of the back
      this.go(S, -4.35, -13.45, 0.5); yield* this.gone(S, { look: null }); { const brow = x => () => { const m = A.mouth(); return hand([m[0] + x, m[1] + 0.105, m[2] + 0.022], [0.95, 0.25, -0.15], [-0.25, 0.95, 0.05], 0.18, 0.004); }; yield { d: 0.8, R: brow(0.045), ramp: 0.75, nod: 0.05 }; yield { d: 0.55, R: brow(-0.045), ramp: 0.5, arc: 0 }; yield { d: 0.8, R: null, nod: 0 }; }
      do { yield wait(r.range(4, 8), { look: r.pick([[2, 1.4, 3], [-2, 1.4, 4], [0.4, 1.5, 5]]) }); if (r.chance(0.4)) { yield { d: 0.8, R: hand([-0.125, 1.0 * p.h, -0.115], [0.75, -0.55, 0.05], [0.1, 0.2, -0.97], 0.2, 0.01), L: hand([0.125, 1.0 * p.h, -0.115], [-0.75, -0.55, 0.05], [-0.1, 0.2, -0.97], 0.2, 0.01), look: null }; yield { d: 1.4, lean: -0.16, nod: -0.12 }; yield { d: 0.8, lean: 0, nod: 0, R: null, L: null }; } } while (p.mesh.visible && p.d < 30); reset();
    }
  }
  /** How a level thing sits in a hand held like h. */
  level(S, h) { return new Q().setFromRotationMatrix(basis(M, a.set(...h.f), b.set(...h.s))).invert(); }

  *rail(S) {
    const A = S.A, p = S.p, r = S.r, D = 0.525, Y = 0.955, on = s => hand([s * -0.27, Y, D], [s * 0.10, -0.22, 0.97], [s * 0.97, 0.05, -0.10], 0.92, 0.022), away = [[0.8, 0.1, 4], [-1.5, -0.4, 4], [2.5, 1.4, 7], [-3, 1.6, 6], [0, 0.4, 5]];
    for (;;) {
      yield { d: 1.0, R: on(1), L: on(-1), lean: 0.24, look: [0, 0.2, 3] }; const n = r.int(2, 5); for (let i = 0; i < n; i++) { const g = r.range(-0.035, 0.035); yield { d: r.range(3, 7), look: r.pick(away), lean: r.range(0.18, 0.30), tilt: g }; }
      const k = turnOf(S, [2, 1, 1]); if (k === 0) { yield { d: 0.8, R: null, L: null, lean: 0, tilt: 0, look: r.pick(away) }; yield wait(r.range(3, 7)); } else if (k === 1) { const chin = () => { const m = A.mouth(); return hand([m[0] - 0.012, m[1] - 0.050, m[2] + 0.018], [0.45, 0.85, -0.2], [-0.8, 0.5, 0.3], 0.62, 0.004); }; yield { d: 0.9, R: chin, ramp: 0.85, lean: 0.1 }; yield wait(r.range(1.5, 3), { look: r.pick(away) }); }
      else { yield { d: 0.9, lean: -0.08, nod: -0.1, look: null, R: null, L: null }; yield { d: 1.6, run: (t, dt, u) => { p.gape = Math.sin(PI * u) * 0.8; p.drowse = Math.sin(PI * u); }, end: () => { p.gape = p.drowse = 0; } }; yield { d: 0.5, nod: 0, lean: 0 }; }
    }
  }
  update(dt, player) {
    this.you = player;
    this.puffs.update(dt); for (const c of this.chat) if (c.p && (c.t -= dt) < 0) { c.who = 1 - c.who; c.t = this.r.range(2, 5); const g = c.p[c.who]; c.p[0].speak = c.p[1].speak = false; if (!g.gape && this.r.chance(0.8)) g.speak = true; }
    for (const S of this.l) { this.travel(S, dt, player); this.frame(S); for (const o of S.things) { if (o.gone) o.visible = false; else if (o !== S.flame) see(o, S.p); } }
  }
}
const clampv = THREE.MathUtils.clamp, ahead = (x, z, dx, dz) => { const f = x * dx + z * dz; return f > 0.1 && f < 0.95 && Math.abs(x * dz - z * dx) < 0.42; };
const SWEEPER = { who: 'otto', coat: 0, apron: 0x4a5650, tint: 0xb8b0a0, height: 0.99, girth: 1.03, pace: 0.95, hat: 'cap', hatColor: 0x3a3630 }, PORTER = { who: 'bram', coat: 0, tint: 0xc8b8a0, height: 1.02, girth: 1.05, pace: 1.0, hat: 'cap', hatColor: 0x4a3a2c }, IDLER = { who: 'emil', coat: 0x2c3440, tint: 0xb0b0b0, height: 1.0, girth: 1.0, pace: 0.95, hat: 'felt', hatColor: 0x2a2622 };
const turnOf = (S, w) => { if (S.next !== undefined) return S.next; let t = 0; const v = w.map((x, i) => S.was === i ? 0 : x); for (const x of v) t += x; let g = S.r() * t, k = 0; while ((g -= v[k]) > 0 && k < v.length - 1) k++; return S.was = k; };

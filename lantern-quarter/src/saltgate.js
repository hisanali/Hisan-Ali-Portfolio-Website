// The doors of the Saltgate: two oak leaves on strap hinges, a balanced bar across them, and the keeper who lifts it and puts a shoulder to them.
import * as THREE from '../vendor/three.module.js';
import { Kit } from './geo.js';
import { ease, hand } from './hands.js';
import { addCollider } from './layout.js';

const PI = Math.PI, HX = 2.49, W = 2.475, Z = 57.34, TOP = 5.46, THICK = 0.09, OAK = 0x8a6850, IRON = 0x26231f, WIDE = PI / 2 - 0.004, wait = (d, o) => ({ d, ...o });
const BAR = { x: 0.9, y: 1.24, z: -0.150, long: 1.52, h: 0.105, d: 0.075, over: PI / 2 + 0.10 }; // where it turns, on the right hand leaf; how far past upright it comes to rest

/** One leaf, hung at the origin and reaching along s; the town sees its -z side. */
function leaf(s) {
  const K = new Kit(); K.tag = 0; K.frame(0, 0, 0); const B = (m, x, y, z, w, h, d, c, o) => K.box(m, s > 0 ? x : -x - w, y, z, w, h, d, c, o), n = 8, w = W / n;
  for (let i = 0; i < n; i++) B('wood', i * w + 0.002, 0.03, 0.002 * (i % 3), w - 0.004, TOP - 0.03, 0.055, [OAK, 0x82604a, 0x926f56, 0x7c5b46][i * 3 % 4], { o: ((i * 3 + (s > 0 ? 0 : 4)) % 10) / 10 + 0.01, clean: true });
  B('wood', 0.004, 0.034, 0.030, W - 0.008, TOP - 0.038, 0.022, 0x32251b, { o: 0.51, clean: true }); // the inner skin, so no light comes between the boards
  for (const y of [0.35, 1.9, 3.45, 4.95]) B('wood', 0.02, y, 0.058, W - 0.04, 0.24, THICK - 0.058, 0x7a5a44, { swap: true, o: Math.round(y) % 10 / 10 + 0.01, skip: 'k', clean: true });
  const stud = (x, y, z, r) => { K.push(s * x, y, z, PI); K.push(0, 0, 0, 0, PI / 2); K.lathe('metal', 0, 0, 0, [[r, 0], [r * 0.92, r * 0.35], [r * 0.55, r * 0.72], [0.001, r * 0.85]], 8, IRON); K.pop(); K.pop(); };
  for (const y of [0.62, 2.62, 4.55]) { B('metal', 0.0, y - 0.055, -0.014, W * 0.80, 0.11, 0.014, IRON, { o: 0.2, skip: 'f' }); const e = W * 0.80, z = -0.014; K.quad('metal', ...(s > 0 ? [[e + 0.16, y, z], [e, y - 0.055, z], [e, y, z], [e, y + 0.055, z]] : [[-e, y - 0.055, z], [-e - 0.16, y, z], [-e, y + 0.055, z], [-e, y, z]]), [0, 0, 0.1, 0.1], IRON);
    for (let i = 0; i < 6; i++) stud(0.16 + i * w * 1.18, y, -0.014, 0.021); K.lathe('metal', 0, y - 0.10, 0.0, [[0.001, 0], [0.034, 0], [0.034, 0.20], [0.001, 0.20]], 12, IRON); } // the knuckle it turns on
  for (let i = 0; i < n; i++) for (const y of [0.42, 2.06, 3.57, 5.07]) if (s > 0 || i !== 4 || y !== 2.06) stud((i + 0.5) * w, y, 0.002 * (i % 3), 0.017);
  B('metal', 0, 0.03, -0.006, W, 0.16, 0.008, 0x2c2824, { o: 0.5 }); // a shoe of plate iron along the foot
  if (s > 0) B('wood', W - 0.05, 0.03, -0.026, 0.10, TOP - 0.07, 0.026, 0x7c5b46, { o: 0.21, clean: true }); // the bead that covers the meeting of the two
  const keep = x => { const y = BAR.y - BAR.h / 2 - 0.003, z = BAR.z; B('metal', x - 0.03, y - 0.10, -0.016, 0.06, 0.26, 0.016, IRON); B('metal', x - 0.03, y - 0.016, z - BAR.d / 2 - 0.022, 0.06, 0.016, -z + BAR.d / 2 + 0.010, IRON); B('metal', x - 0.03, y - 0.016, z - BAR.d / 2 - 0.022, 0.06, 0.085, 0.014, IRON); for (const u of [-0.075, 0.135]) stud(x, y + u, -0.016, 0.012); };
  if (s > 0) { keep(HX - 0.50); } else { keep(HX - 0.30); K.push(-(HX - BAR.x), BAR.y, 0); // the pin the bar turns on, and the peg it leans against when it is up
    K.box('metal', -0.075, -0.075, -0.020, 0.15, 0.15, 0.020, IRON); K.push(0, 0, 0, 0, -PI / 2); K.lathe('metal', 0, 0, 0, [[0.022, 0], [0.022, 0.20], [0.036, 0.20], [0.036, 0.222], [0.001, 0.226]], 12, 0x3a3632); K.pop(); const px = 0.70 * Math.sin(0.10) + BAR.h / 2 + 0.022; K.push(px, 0.70, 0, 0, -PI / 2); K.lathe('metal', 0, 0, 0, [[0.036, 0], [0.036, 0.012], [0.018, 0.016], [0.018, 0.20], [0.026, 0.205], [0.020, 0.222], [0.001, 0.226]], 10, 0x3a3632); K.pop(); K.pop(); }
  return K;
}
/** The bar, about its pin: the long arm to the left, a short one weighted with iron to the right. */
function bar() {
  const K = new Kit(), { long: L, h, d } = BAR; K.tag = 0; K.frame(0, 0, 0); K.box('wood', -L, -h / 2, -d / 2, L + 0.42, h, d, 0x9a765a, { swap: true, o: 0.71, clean: true, fine: 0.8 });
  for (const x of [-L + 0.02, -0.06]) K.box('metal', x, -h / 2 - 0.005, -d / 2 - 0.005, x < -1 ? 0.05 : 0.12, h + 0.01, d + 0.010, IRON); K.rbox('metal', 0.36, -0.125, 0, 0.17, 0.25, 0.13, 0.018, 0x2e2a26); return K;
}

export class Saltgate {
  constructor(scene, city, crowd, sound) {
    this.sound = sound; this.a = 0; this.w = 0; this.up = 0; this.rise = 0; this.open = false; this.shown = null; const M = city.mats;
    this.leaves = [1, -1].map(s => { const g = new THREE.Group(); g.position.set(-s * HX, 0, Z); leaf(s).build(g, M); g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(g); return { s, g }; });
    this.bar = new THREE.Group(); bar().build(this.bar, M); this.bar.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); this.bar.position.set(-(HX - BAR.x), BAR.y, BAR.z); this.leaves[1].g.add(this.bar);
    this.shut = addCollider({ x0: -2.6, x1: 2.6, z0: Z - 0.03, z1: Z + THICK, y0: 0, y1: 5.6 }); this.sides = [-1, 1].map(s => addCollider({ x0: s < 0 ? -2.6 : 2.21, x1: s < 0 ? -2.21 : 2.6, z0: Z + 0.6, z1: Z + 2.2, y0: 0, y1: 2.9, cam: false, body: false }));
    const H = crowd.habits, p = this.man = crowd.add({ who: 'emil', act: 'listen', coat: 0x2a3038, tint: 0xb0aca4, height: 1.01, girth: 1.03, pace: 0.95, hat: 'cap', hatColor: 0x20242a }, ...POST); p.fixed = p.solid = true; H.give(p, S => this.keeper(H, S)); this.pose();
  }
  /** Where a hand on the bar is, so far from the pin. */
  grip(r) { return [BAR.x - r * Math.cos(this.up), BAR.y + r * Math.sin(this.up), Z + BAR.z]; }
  at(n, v, rate, z = Z) { this.sound.play(n, v, { pos: [0, z], rate, bus: this.sound.street, wet: 2 }); }
  *keeper(H, S) {
    const A = S.A, p = S.p, r = S.r, me = this, local = v => [v[0] - p.pos.x, v[1], v[2] - p.pos.z];
    // hands behind the back, waiting
    let oz = 99; const near = () => { const y = H.you; if (!y) return; const d = y.z - oz; oz = y.z; return Math.abs(y.x) < 5.5 && y.z < 57.5 && (y.z > 53.8 || y.z > 44 && d > 0.15); }; // somebody walking up to the gate, not somebody only standing in the street
    while (!near()) yield wait(0.3, r.chance(0.06) ? { look: r.pick([null, [1.5, 1.5, 4], [-1.5, 1.5, 4], [0.3, 1.6, 5]]) } : {});
    me.room = true; me.lim = 99; // the bar
    const X0 = BAR.x - 1.12; p.speak = true; H.go(S, X0, Z + BAR.z - 0.46, 0, 1.45); yield* H.gone(S, { look: null }); p.speak = false;
    const f = () => { const u = Math.min(1, me.up / 0.9); return [0, 0.30 + 0.62 * u, 0.95 - 0.55 * u]; }, on = (d, s) => () => { const g = local(me.grip(d)), c = Math.cos(me.up), n = Math.sin(me.up); return hand([g[0], g[1] + 0.004, g[2] - BAR.d / 2 - 0.004], f(), s > 0 ? [c, -n, 0] : [-c, n, 0], 0.95, 0.040); }, see = () => new THREE.Vector3(...me.grip(1.1));
    yield { d: 0.65, R: on(1.36, 1), L: on(0.90, -1), ramp: 0.6, look: see, lean: 0.06 };
    yield { d: 0.85, look: see, lean: -0.03, run: (t, dt, u) => { me.up = 0.58 * u * u; if (!me.creaked) { me.creaked = true; me.at('creak', 0.22, 0.42); me.at('handle', 0.35, 0.6); } }, end: () => { me.rise = 1.5; } };
    // over it goes by itself; he steps to the middle and lays a palm on each leaf
    yield { d: 0.35, R: null, L: null, lean: 0 }; H.go(S, 0, Z - 0.52, 0, 1.2); yield* H.gone(S, { look: null }); while (me.up < BAR.over - 0.02) yield wait(0.05);
    const R = 2.17, foot = 0.50, palm = s => () => { const c = Math.cos(me.a), n = Math.sin(me.a), x = -s * (HX - R * c), z = Z + R * n; return hand(local([x + s * n * 0.018, 1.33, z - c * 0.018]), [-s * 0.10, 0.97, 0.10], [s * c, 0.05, n], 0.10, 0.004); }; // s: 1 the right hand, on the left leaf
    yield { d: 0.6, R: palm(1), L: palm(-1), ramp: 0.55, look: null, lean: 0.16 }; let v = 0, z = p.pos.z; p.solid = false; me.at('creak', 0.55, 0.34);
    yield { d: 2.1, R: palm(1), L: palm(-1), ramp: 0.01, lean: 0.24, look: null, run: (t, dt) => { v += (0.86 - v) * (1 - Math.exp(-1.9 * dt)); z = Math.min(z + v * dt, Z - foot + R * Math.sin(0.58)); p.pos.z = z; p.mesh.position.z = z; p.v = v; S.v = v; me.a = Math.max(me.a, Math.asin(Math.min(0.99, Math.max(0, (z + foot - Z) / R)))); me.w = v / (R * Math.cos(me.a)); }, end: () => { p.v = 0; me.free = true; me.open = true; } }; me.room = false;
    yield { d: 0.45, R: null, L: null, lean: 0 }; p.solid = true;
    H.go(S, -1.45, Z + 0.75, -PI / 2, 1.0); yield* H.gone(S); H.go(S, -1.5, 55.4, PI, 1.0); yield* H.gone(S, { look: null }); H.go(S, ...POST, 1.0); yield* H.gone(S); yield { d: 0.35, nod: 0.16 }; yield { d: 0.4, nod: 0 };
    for (;;) yield wait(r.range(3, 7), { look: r.pick([null, null, [1.5, 1.5, 4], [-1.5, 1.5, 4], [0.4, 1.5, 5]]) });
  }
  pose() { for (const { s, g } of this.leaves) g.rotation.y = -s * this.a; this.bar.rotation.z = -this.up; }
  update(dt, cam) {
    if (this.rise) { this.rise = Math.max(0.55, this.rise - 0.9 * dt); this.up += this.rise * dt; if (this.up >= BAR.over) { this.up = BAR.over; this.rise = 0; this.at('knock', 0.34, 0.8); } }
    if (this.free) { this.w = Math.min(this.w, (WIDE - this.a) * 1.5 + 0.03); this.a += this.w * dt; if (this.a >= WIDE) { this.a = WIDE; this.free = false; this.at('shut', 0.42, 0.55, Z + 2); } }
    const wide = this.a > 0.60; if (wide === this.shut.body) { this.shut.body = this.shut.cam = !wide; for (const c of this.sides) c.body = wide; }
    this.pose();
  }
  /** Whoever stands where he has to work takes a step or two back, and waits there till the way is open. */
  drive(pl) {
    const p = pl.pos; if (!this.room || p.z > 57.3 || Math.abs(p.x) > 4) { this.back = null; return null; } if (!this.back && p.z > 55.62 && Math.abs(p.x) < 2.6) this.back = [Math.max(0.75, p.x), 55.35]; if (!this.back) return null;
    const x = this.back[0] - p.x, z = this.back[1] - p.z, d = Math.hypot(x, z); if (d < 0.10) { this.back = null; return null; } const v = Math.min(1.25, 0.25 + d * 2.2); return { vx: x / d * v, vz: z / d * v, yaw: 0 };
  }
  /** A leaf still on its way is walked round, not through. */
  push(p, r) { if (this.room && p.z > 55.5 && p.z < 57.3 && Math.abs(p.x) < 4) { this.lim = Math.max(55.5, Math.min(this.lim, p.z)); p.z = Math.min(p.z, this.lim); } if (this.a <= 0 || this.a >= WIDE) return; for (const { s } of this.leaves) { const c = Math.cos(this.a), n = Math.sin(this.a), x = p.x + s * HX, z = p.z - Z, t = Math.max(0, Math.min(W, s * x * c + z * n)), dx = x - s * t * c, dz = z - t * n, d = Math.hypot(dx, dz); if (d < r + 0.05 && d > 1e-5) { p.x += dx * (r + 0.05 - d) / d; p.z += dz * (r + 0.05 - d) / d; } } }
}
const POST = [-3.35, 55.35, PI - 0.25];

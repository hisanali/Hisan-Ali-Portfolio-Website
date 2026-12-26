// Bats. They hang under the jetties of the Drowned Quarter, wrapped in their own wings, until somebody comes too close with a light; then all of them go at once.
// Each one is a body with fur, ears and feet, and two wings made as wings are: an arm, three long fingers, and the skin between them. The joints are worked out here and the skin follows.
import * as THREE from '../vendor/three.module.js';
import { patch } from './gfx.js';
import { rng } from './layout.js';

const V = THREE.Vector3, PI = Math.PI, clamp = THREE.MathUtils.clamp, mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), UP = new V(0, 1, 0);
// joints of the left wing in the body's own frame: x out, y up, z towards the head. Open, and folded round the body.
const OPEN = [[.011, .004, .020], [.058, .002, -.004], [.104, .002, .034], [.204, 0, .004], [.150, -.002, -.060], [.094, -.004, -.070], [.017, -.003, -.060], [.008, 0, -.052]];
const SHUT = [[.012, .000, .018], [.021, -.002, -.026], [.0165, -.012, .030], [.0135, -.017, -.030], [.0165, -.014, -.036], [.0195, -.009, -.038], [.0095, .001, -.068], [.007, .002, -.050]];
const [S, E, W, F1, F2, F3, A, T] = [0, 1, 2, 3, 4, 5, 6, 7]; // shoulder, elbow, wrist, three finger tips, ankle, tail root
const BONES = [[S, E, .0026, .0020], [E, W, .0021, .0017], [W, F1, .0015, .0006], [W, F2, .0012, .0005], [W, F3, .0012, .0005], [T, A, .0022, .0014]];
const SKIN = [[S, E, W, 0], [E, W, F3, 0], [E, F3, A, 1], [S, E, A, 0], [W, F1, F2, 1], [W, F2, F3, 1]]; // three corners each; 1: the edge from the second to the third is free and hangs in a curve
const N = 4;

/** The body, once: fur in two tones, a short face, tall ears, feet that hook. */
function body() {
  const P = [], C = [], I = [], c = new THREE.Color(), r = rng(808);
  const lathe = (prof, seg, col, at = [0, 0, 0], tilt = 0, flat = 1) => { const b = P.length / 3; for (const [R, z] of prof) for (let i = 0; i < seg; i++) { const a = i / seg * PI * 2; let x = Math.cos(a) * R, y = Math.sin(a) * R * flat, Z = z; if (tilt) { const k = Math.cos(tilt), s = Math.sin(tilt); [y, Z] = [y * k + Z * s, Z * k - y * s]; } P.push(at[0] + x, at[1] + y, at[2] + Z); c.set(col).multiplyScalar((y < -0.004 ? 1.5 : 0.9) * r.range(0.75, 1.2)); C.push(c.r, c.g, c.b); } for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < seg; i++) { const u = b + j * seg + i, v = b + j * seg + (i + 1) % seg; I.push(u, v, u + seg, v, v + seg, u + seg); } };
  lathe([[.0005, -.056], [.006, -.052], [.0105, -.040], [.0135, -.022], [.0150, -.002], [.0155, .012], [.0135, .024], [.0105, .032]], 10, 0x1c1512); lathe([[.0100, .030], [.0112, .038], [.0108, .046], [.0085, .053], [.0052, .058], [.0040, .062], [.0005, .0635]], 10, 0x231914, [0, .001, 0]);
  for (const s of [1, -1]) { lathe([[.0052, 0], [.0050, .005], [.0036, .012], [.0004, .018]], 6, 0x16100d, [s * .0075, .0085, .041], PI / 2 - 0.35, 0.45); lathe([[.0011, -.001], [.0013, .0005], [.0002, .0018]], 5, 0x050404, [s * .0062, .0050, .0535]); for (let k = -1; k <= 1; k++) lathe([[.0011, 0], [.0008, -.006], [.0002, -.009]], 4, 0x120d0a, [s * (.0095 + k * .0018), .001 - Math.abs(k) * .0005, -.067]); }
  return { P, C, I };
}

export class Bats {
  /** roosts: { x, y, z, along: 'x' | 'z', mid, at }: the middle of the row they hang in, where each hangs along it, and the middle of the lane it looks on to. */
  constructor(scene, sound, roosts) {
    this.sound = sound; const r = this.r = rng(4242), B = this.B = body(), nb = B.P.length / 3; this.l = []; this.roosts = roosts; this.spare = [];
    for (const R of roosts) { R.state = 'hang'; R.t = 0; for (const [u, dy] of R.at) { const along = R.along === 'x'; this.l.push(this.one(R, new V(R.x + (along ? u : 0), R.y + dy, R.z + (along ? 0 : u)), r.range(-PI, PI))); } }
    for (let i = 0; i < 4; i++) { const b = this.one(null, new V(), 0); this.spare.push(b); this.l.push(b); }
    // the shape of one, and as many copies as there are bats
    const bones = BONES.length * 2 * 10, tri = (N + 1) * (N + 2) / 2, skin = SKIN.length * 2 * tri; this.nb = nb; this.nv = nb + bones + skin; const M = this.l.length, C = new Float32Array(this.nv * M * 3), I = [], c = new THREE.Color();
    for (let m = 0; m < M; m++) { const o = m * this.nv, g = r.range(0.8, 1.25); for (let i = 0; i < nb * 3; i++) C[o * 3 + i] = B.C[i] * g; for (const i of B.I) I.push(o + i); let v = o + nb; const put = h => { c.set(h).multiplyScalar(g * r.range(0.85, 1.15)); C.set([c.r, c.g, c.b], v * 3); v++; };
      for (let k = 0; k < BONES.length * 2; k++) { const b = v; for (let i = 0; i < 10; i++) put(0x1c1512); for (let i = 0; i < 5; i++) I.push(b + i, b + (i + 1) % 5, b + 5 + i, b + (i + 1) % 5, b + 5 + (i + 1) % 5, b + 5 + i); }
      for (let k = 0; k < SKIN.length * 2; k++) { const b = v, at = (i, j) => b + i * (i + 1) / 2 + j; for (let i = 0; i < tri; i++) put(0x100d0c); for (let i = 0; i < N; i++) for (let j = 0; j <= i; j++) { I.push(at(i, j), at(i + 1, j), at(i + 1, j + 1)); if (j < i) I.push(at(i, j), at(i + 1, j + 1), at(i, j + 1)); } } }
    const g = this.g = new THREE.BufferGeometry(); for (const k of ['position', 'normal']) { g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(this.nv * M * 3), 3)); g.attributes[k].setUsage(THREE.DynamicDrawUsage); } g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(I); this.per = I.length / M; this.ix = g.index;
    this.mesh = new THREE.Mesh(g, patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, side: THREE.DoubleSide }), { key: 'bat', wrap: '0.35' })); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.visible = false; scene.add(this.mesh);
    // how the skin of one side hangs on the joints: fixed shares, and how far its free edge is drawn in
    this.J = Array.from({ length: 8 }, () => new V()); this.X = new V(); this.Y = new V(); this.Z = new V(); this.a = new V(); this.b = new V(); this.c = new V(); this.n = new V();
  }
  one(R, home, yaw) { const r = this.r; return { R, home, yaw, size: r.range(1.5, 1.85), at: home.clone(), dir: new V(0, 0, 1), up: new V(0, 1, 0), v: new V(), ph: r(), hz: r.range(9.5, 12), open: 0, sway: r() * 9, on: !!R, fly: null, t: 0, wait: 0, flap: 0 }; }
  /** Send one along a line of points; it is there from the first of them, and gone at the last. */
  send(b, pts, speed, wait = 0) { const k = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); b.fly = { k, L: k.getLength(), s: 0, v: speed * 0.25, top: speed, jx: this.r() * 9, jy: this.r() * 9 }; b.wait = wait; b.on = true; }
  /** The whole roost, past whoever has walked under it, and away up over the roofs. */
  burst(R, pl, quiet) {
    const r = this.r, ax = R.along === 'x', p = ax ? pl.x : pl.z, q = ax ? R.x : R.z, d = Math.sign(p - q) || 1, side = Math.sign((ax ? R.z : R.x) - R.mid); R.state = 'gone'; R.t = 0; const P = (along, across, y) => ax ? new V(q + d * along, y, R.mid + across) : new V(R.mid + across, y, q + d * along);
    for (const b of this.l) if (b.R === R) { const u = (ax ? b.home.x : b.home.z) - q, w = r.range(-0.75, 0.75), far = Math.abs(p - q), out = r.chance(0.8) ? 1 : -1, h = b.home, y = r.range(1.85, 2.7); // over the shoulder, beside the ear, or the other way altogether
      this.send(b, [h.clone(), new V(h.x, h.y - 0.22, h.z).lerp(P(u * d, side * 0.55, h.y - 0.3), 0.35), P(u * d + out * 0.9, side * r.range(0, 0.3), y - 0.15), P(out * (far + r.range(0.2, 0.6)), w, y), P(out * (far + 3.6), w * 0.8, y + r.range(0.4, 1.0)), P(out * (far + 8), w * 0.6, y + r.range(2.6, 4)), P(out * (far + 14), r.range(-1, 1), 8.4 + r() * 2), P(out * (far + 22), r.range(-5, 5), 14 + r() * 4)], r.range(5.2, 7.4), r() * r() * 1.5); }
    if (!quiet) this.sound?.burst([R.x, R.z]);
  }
  /** One on its own, from behind, close over the head and on into the dark. */
  pass(pl, dx, dz, clear) {
    const b = this.spare.find(b => !b.on); if (!b) return 0; const r = this.r, s = r.chance(0.5) ? 1 : -1, P = (f, a, y) => new V(pl.x + dx * f - dz * a, y, pl.z + dz * f + dx * a); if (!clear(P(-9, s * 0.8, 0), P(14, -s, 0))) return 0;
    this.send(b, [P(-15, s * 0.9, 9), P(-8, s * 0.8, 4.6), P(-2.5, s * 0.6, 2.7), P(0.2, s * 0.42, 2.12), P(3, -s * 0.1, 2.35), P(7, -s * 0.8, 3.6), P(12, -s * 0.9, 7.6), P(20, -s * 1.5, 13)], r.range(6.5, 8)); return s;
  }
  /** near(p): how the night sees the player; hid(p): nobody is looking there. */
  update(dt, pl, live, hid) {
    let any = 0; const far = R => Math.hypot(pl.x - R.x, pl.z - R.z);
    for (const R of this.roosts) { const d = far(R); if (R.state === 'gone') { R.t += dt; if (R.t > 240 && d > 17 && hid(R)) { R.state = 'hang'; for (const b of this.l) if (b.R === R) { b.fly = null; b.on = true; b.open = 0; b.at.copy(b.home); } } } R.near = d < 26; if (live && R.state === 'hang' && d < (R.shy ??= this.r.range(2.0, 2.9))) { R.shy = null; this.burst(R, pl); } }
    let n = 0; for (const b of this.l) { if (!b.on || !b.fly && !b.R?.near) continue; this.move(b, dt); if (!b.on) continue; this.write(b, n++); any++; }
    this.mesh.visible = any > 0; if (any) { this.g.setDrawRange(0, n * this.per); this.g.attributes.position.needsUpdate = this.g.attributes.normal.needsUpdate = true; }
  }
  move(b, dt) {
    const f = b.fly, a = this.a, c = this.b; b.sway += dt; if (f && b.wait > 0) { b.wait -= dt; b.open = Math.min(0.12, b.open + dt * 0.5); }
    if (!f || b.wait > 0) { const s = 0.05 * Math.sin(b.sway * 0.9) + (f ? 0.18 * Math.sin(b.sway * 23) : 0); b.at.copy(b.home); b.dir.set(Math.sin(b.yaw) * s, -1, Math.cos(b.yaw) * s).normalize(); b.up.set(Math.sin(b.yaw), 0, Math.cos(b.yaw)); b.at.addScaledVector(b.dir, 0.072 * b.size); b.flap = 0; return; }
    f.v += (f.top - f.v) * (1 - Math.exp(-3.2 * dt)); f.s += f.v * dt; const u = f.s / f.L; if (u >= 1) { b.on = false; b.fly = null; return; }
    f.k.getPointAt(u, a); const j = Math.min(1, f.s * 0.8) * 0.10, t = b.sway; a.x += j * Math.sin(t * 5.1 + f.jx); a.y += j * Math.sin(t * 6.7 + f.jy) + 0.018 * Math.sin(b.ph * PI * 2); a.z += j * Math.cos(t * 4.3 + f.jx); const k0 = Math.min(1, f.s / 0.35); if (k0 < 1) { c.copy(b.home); c.y -= 0.072 * b.size; a.lerp(c, 1 - ease(k0)); }
    f.k.getTangentAt(u, c); const turn = 1 - Math.exp(-9 * dt); b.v.copy(b.dir); b.dir.lerp(c, turn).normalize(); a.y = Math.max(a.y, 1.5); b.at.copy(a); const bank = clamp((b.v.x * c.z - b.v.z * c.x) * -14, -0.9, 0.9); c.set(-b.dir.z, 0, b.dir.x).multiplyScalar(bank).add(UP).normalize(); b.up.lerp(c, turn).normalize(); b.open = Math.min(1, b.open + dt * 5.5); b.ph += b.hz * dt * (0.8 + 0.4 * Math.min(1, f.top / (f.v + 1))); b.flap = b.open;
  }
  /** Lay the skin and bones of one over its joints, into place m of the mesh. */
  write(b, m) {
    const P = this.g.attributes.position.array, Nn = this.g.attributes.normal.array, B = this.B, X = this.X, Y = this.Y, Z = this.Z, a = this.a, c = this.c, n = this.n, J = this.J, o = m * this.nv, s = b.size;
    Z.copy(b.dir); X.crossVectors(b.up, Z).normalize(); Y.crossVectors(Z, X);
    const put = (v, x, y, z) => { P[v * 3] = b.at.x + (X.x * x + Y.x * y + Z.x * z) * s; P[v * 3 + 1] = b.at.y + (X.y * x + Y.y * y + Z.y * z) * s; P[v * 3 + 2] = b.at.z + (X.z * x + Y.z * y + Z.z * z) * s; }, nor = (v, x, y, z) => { const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l; Nn[v * 3] = X.x * x + Y.x * y + Z.x * z; Nn[v * 3 + 1] = X.y * x + Y.y * y + Z.y * z; Nn[v * 3 + 2] = X.z * x + Y.z * y + Z.z * z; };
    for (let i = 0; i < this.nb; i++) { const x = B.P[i * 3], y = B.P[i * 3 + 1], z = B.P[i * 3 + 2]; put(o + i, x, y, z); nor(o + i, x, y, z > 0.05 ? 0.3 * x : 0.0001); }
    let v = o + this.nb; const w = b.ph * PI * 2, up = Math.max(0, -Math.cos(w)), k = ease(clamp(b.open, 0, 1)), vb = v, vs = v + BONES.length * 20, tri = (N + 1) * (N + 2) / 2;
    for (let i = 0; i < 8; i++) { const A0 = OPEN[i], A1 = SHUT[i]; let x = A0[0], y = A0[1], z = A0[2]; if (i > 0 && i < 6 && b.flap) { const r = x - OPEN[S][0], lag = r / 0.2, th = b.flap * (0.12 + 0.86 * Math.sin(w - lag * 0.9)) , in1 = 1 - 0.26 * up * lag * b.flap; /* drawn in on the way up */ x = OPEN[S][0] + r * Math.cos(th) * in1; y += r * Math.sin(th) * in1; z += 0.020 * up * (i === W ? 1 : 0) - 0.012 * up * lag; } J[i].set(mix(A1[0], x, k), mix(A1[1], y, k), mix(A1[2], z, k)); }
    for (let q = 0; q < 2; q++) { const sg = q ? -1 : 1; v = vb + q * BONES.length * 10;
      for (const [i, j, r0, r1] of BONES) { a.subVectors(J[j], J[i]).normalize(); c.set(0, 1, 0.01).addScaledVector(a, -a.y).normalize(); n.crossVectors(a, c); for (let e = 0; e < 2; e++) for (let t = 0; t < 5; t++) { const h = t / 5 * PI * 2, x = c.x * Math.cos(h) + n.x * Math.sin(h), y = c.y * Math.cos(h) + n.y * Math.sin(h), z = c.z * Math.cos(h) + n.z * Math.sin(h), R = e ? r1 : r0, p = J[e ? j : i]; put(v, sg * (p.x + x * R), p.y + y * R, p.z + z * R); nor(v++, sg * x, y, z); } }
      v = vs + q * SKIN.length * tri; const belly = k * (0.010 + 0.012 * Math.cos(w)) * (b.flap || 0.3);
      for (const [i, j, l, free] of SKIN) { const p = J[i], g = J[j], h = J[l]; a.subVectors(g, p); c.subVectors(h, p); n.crossVectors(a, c).normalize(); if (n.y < 0) n.negate();
        for (let I = 0; I <= N; I++) for (let K = 0; K <= I; K++) { const e = I / N, t = I ? K / I : 0, out = e * (free ? 1 - 0.24 * k * Math.sin(PI * t) * e : 1), full = belly * Math.sin(PI * t) * e; const x = p.x + (a.x * (1 - t) + c.x * t) * out + n.x * full, y = p.y + (a.y * (1 - t) + c.y * t) * out + n.y * full, z = p.z + (a.z * (1 - t) + c.z * t) * out + n.z * full; put(v, sg * x, y, z); const f = Math.cos(PI * t) * 0.35 * k; nor(v++, sg * (n.x + f * n.y * 0.5), n.y, n.z + f); } } }
  }
}

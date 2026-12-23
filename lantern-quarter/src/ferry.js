// The ferry: a broad open boat sculled across the river by one oarsman. It lies at whichever bank the player is on, takes them aboard over its
// side deck, casts off, crosses under way with the player free to move and look about, and is made fast again at the other landing.
import * as THREE from '../vendor/three.module.js';
import { DECK, OAR, PIVOT } from './boats.js';
import { basis, brace } from './doors.js';
import { U, WATER_Y, WAVE_GLSL, waveAt } from './gfx.js';
import { deck } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), wrap = a => { a = (a + PI) % (PI * 2); return (a < 0 ? a + PI * 2 : a) - PI; };
/** Where she lies on each side: her centre, heading, the fender line, and what the bow and stern lines are made fast to. */
export const BERTHS = [
  { x: -36.22, z: -5, yaw: 0, wall: -35, ties: [[-34.78, -0.02, -4.14], [-34.88, 0.44, -6.11]], text: 'Cross to the Far Bank' },
  { x: -70.78, z: -1, yaw: -PI, wall: -72, ties: [[-72.12, 0.44, -2.11], [-72.2, -0.02, -0.14]], text: 'Cross back to the Quarter' }];
const OFF = 0.85, SPEED = 1.62, STEP = [0.02, 0.5], SPOT = [-0.12, 0.55], MAN = [-0.02, -2.36], ROOM = [-0.5, 0.18, -1.05, 1.02];

/** Zero curvature at both ends, so she leaves and comes in on a straight keel. */
function route(a, b) {
  const p = (B, k, d) => { const s = Math.sin(B.yaw), c = Math.cos(B.yaw); return [B.x - c * OFF + s * k * d, B.z + s * OFF + c * k * d]; }, P = [p(a, 1, 0), p(a, 1, 5), p(a, 1, 11.5), p(b, -1, 11.5), p(b, -1, 5), p(b, -1, 0)], C = [1, 5, 10, 10, 5, 1], N = 240, out = []; let s = 0;
  for (let i = 0; i <= N; i++) { const t = i / N; let x = 0, z = 0; for (let k = 0; k < 6; k++) { const w = C[k] * t ** k * (1 - t) ** (5 - k); x += P[k][0] * w; z += P[k][1] * w; } if (i) s += Math.hypot(x - out[i - 1][0], z - out[i - 1][1]); out.push([x, z, s]); } return out;
}
const at = (R, s) => { let a = 0, b = R.length - 1; while (b - a > 1) { const m = (a + b) >> 1; R[m][2] > s ? b = m : a = m; } const k = clamp((s - R[a][2]) / (R[b][2] - R[a][2] || 1), 0, 1); return [R[a][0] + (R[b][0] - R[a][0]) * k, R[a][1] + (R[b][1] - R[a][1]) * k]; };

export class Ferry {
  constructor(scene, boats, sound, man) {
    this.o = boats.list.find(o => o.ferry); this.sound = sound; this.man = man; this.boats = boats; this.routes = [route(BERTHS[0], BERTHS[1]), route(BERTHS[1], BERTHS[0])];
    this.oarQ = new Q(); this.H = new V(); this.hands = [new V(), new V()]; this.bar = new V(); this.tip = new V(); this.rings = makeRings(scene); man.grasp = p => this.grasp(p); man.fixed = true; man.act = 'free';
    this.inv = new THREE.Matrix4(); this.v3 = new V(); deck.at = (x, z) => this.floor(x, z); this.item = { verb: 'Board', text: () => BERTHS[this.side].text, use: () => this.board() }; this.reset();
  }
  reset() { this.side = 0; this.state = 'moored'; this.t = 0; this.s = 0; this.v = 0; this.ph = 0.62; this.amp = 0; this.on = false; this.lx = SPOT[0]; this.lz = SPOT[1]; this.berth(0); this.o.dx = this.o.dz = this.o.dw = this.o.vx = this.o.vz = this.o.vw = 0; this.yaw = this.o.yaw; this.boats.place(this.o); this.sit(0); this.rings.clear(); }
  berth(i) { const o = this.o, B = BERTHS[i]; this.side = i; o.x = B.x; o.z = B.z; o.yaw = B.yaw; o.wall = B.wall; o.ties = B.ties.map(t => [...t]); this.boats.place(o); this.lengths(); }
  lengths() { const o = this.o; o.len = o.ties.map((t, i) => this.boats.end(o, i, new V()).distanceTo(this.v3.set(...t)) * 1.03 + 0.06); }
  /** Height of whatever is underfoot inside the boat, or null outside it. */
  floor(x, z) {
    const o = this.o; if (!o) return null; const dx = x - o.g.position.x, dz = z - o.g.position.z; if (dx * dx + dz * dz > 13) return null; const s = Math.sin(this.yaw), c = Math.cos(this.yaw), lx = c * dx - s * dz, lz = s * dx + c * dz; if (Math.abs(lz) > 3.2 || lx < -1 || lx > 1.24) return null;
    const D = DECK, y = lz > D.z0 - 0.1 && lz < D.z1 + 0.1 ? (lx > D.x1 ? D.side : lx > D.x0 ? D.step : D.sole) : D.sole; if (lx > 0.86 && y === D.sole) return null; return this.v3.set(lx, y, lz).applyMatrix4(o.g.matrixWorld).y;
  }
  near(pos) { if (this.state !== 'moored') return null; const o = this.o, p = this.v3.set(2.0, 0, 0.5).applyMatrix4(o.g.matrixWorld); return Math.hypot(pos.x - p.x, pos.z - p.z) < 1.75 ? this.item : null; }
  board() { if (this.state !== 'moored') return; this.state = 'board'; this.t = 0; this.leg = 0; this.on = true; this.fresh = true; }
  go(s) { this.state = s; this.t = 0; }
  /** Her own movement for this frame; the swell and the lines are added in boats.js straight after. */
  step(dt) {
    const o = this.o, st = this.state; this.t += dt; const A = BERTHS[this.side], B = BERTHS[1 - this.side]; let row = 0;
    const cleat = i => { const c = o.cleats[i]; return this.v3.set(c[0], c[1] + 0.05, c[2] + (i ? 0.17 : -0.17)).applyMatrix4(o.g.matrixWorld).toArray(); };
    if (st === 'cast' || st === 'fast') { // each line is lifted off and drawn in, or thrown across and made fast
      const F = st === 'fast' ? B : A; for (let i = 0; i < 2; i++) { const u = clamp((this.t - (st === 'cast' ? 0.25 : 0) - i * 0.7) / 0.95, 0, 1), k = ease(st === 'cast' ? u : 1 - u), q = cleat(i); o.ties[i] = F.ties[i].map((v, j) => v + (q[j] - v) * k + (j === 1 ? Math.sin(k * PI) * 0.42 : 0)); if (o.len) o.len[i] = 1e3; const d = Math.hypot(...o.ties[i].map((v, j) => v - q[j])); this.slack[i] = d * (1 + 0.05 * Math.sin(k * PI)) + 0.05; const hit = st === 'cast' ? u > 0 : u >= 1; if (hit && !this.done[i]) { this.done[i] = true; this.sound.play(i ? 'knock' : 'slide', 0.4, { pos: [o.x, o.z], rate: 0.8 }); } }
      o.show = this.slack; if (this.t > 2.05) { if (st === 'cast') { o.len = null; o.wall = undefined; this.go('shove'); } else { this.berth(1 - this.side); o.show = null; this.go('land'); this.leg = 0; } }
    } else if (st === 'shove' || st === 'close') { // a push off the stage with the oar, or the last of her way carrying her in
      const T = st === 'shove' ? 2.6 : 3.0, k = ease(clamp(this.t / T, 0, 1)), D = st === 'shove' ? A : B, e = (st === 'shove' ? k : 1 - k) * OFF; o.x = D.x - Math.cos(D.yaw) * e; o.z = D.z + Math.sin(D.yaw) * e; o.yaw = D.yaw; row = st === 'shove' ? k * 0.8 : 0; this.v = st === 'shove' ? 0 : this.v * Math.exp(-2 * dt);
      if (this.t >= T) { if (st === 'shove') { this.go('row'); this.s = 0; this.v = 0; } else { this.go('fast'); this.done = [false, false]; o.vr += 0.10; this.sound.play('knock', 0.7, { pos: [B.wall, o.z], rate: 0.45 }); this.sound.play('creak', 0.35, { pos: [B.wall, o.z], rate: 0.5 }); } }
    } else if (st === 'row') {
      const R = this.routes[this.side], L = R.at(-1)[2], left = L - this.s, want = Math.min(SPEED, Math.sqrt(Math.max(0, left) * 2 * 0.16) + 0.03), pull = this.drive ? 1 : 0; this.v = damp(this.v, want * (0.90 + 0.20 * pull), want < this.v ? 3 : 0.55, dt); this.s = Math.min(L, this.s + this.v * dt); row = left > 3 ? 1 : 0;
      const p = at(R, this.s), a = at(R, Math.max(0, this.s - 0.35)), b = at(R, Math.min(L, this.s + 0.35)); o.x = p[0]; o.z = p[1]; const y = Math.atan2(b[0] - a[0], b[1] - a[1]); o.yaw += wrap(y - o.yaw); if (left < 0.02) this.go('close');
    }
    if (o.len === null) { for (let i = 0; i < 2; i++) o.ties[i] = cleat(i); this.slack = [0.2, 0.2]; o.show = this.slack; }
    // ---- the oar
    this.amp = damp(this.amp, row, 1.6, dt); const p0 = this.ph; if (this.amp > 0.03) this.ph = (this.ph + dt / 2.7 * (0.55 + 0.45 * this.amp)) % 1; else this.ph += (0.62 - this.ph) * (1 - Math.exp(-2 * dt)); this.drive = this.ph < 0.45; const hit = x => (p0 < x && this.ph >= x) || (this.ph < p0 && (p0 < x || this.ph >= x));
    if (this.amp > 0.15) { const t = this.tip, pos = [t.x, t.z]; if (hit(0.03)) { this.sound.play('splash', 0.30 * this.amp, { pos, rate: 0.75 + Math.random() * 0.15 }); this.rings.drop(t.x, t.z, 0.8 * this.amp); } if (hit(0.2)) this.sound.play('creak', 0.22 * this.amp, { pos: [o.x, o.z], rate: 0.55 + Math.random() * 0.12 }); if (hit(0.47)) { this.rings.drop(t.x, t.z, this.amp); this.sound.play('splash', 0.16, { pos, rate: 1.1 }); } if (hit(0.6) || hit(0.72)) { this.sound.play('drip', 0.35, { pos, rate: 0.9 + Math.random() * 0.3 }); this.rings.drop(t.x, t.z, 0.35); } }
    this.rings.update(dt);
  }
  /** After the boat has been placed: the oar in its crutch, the oarsman at his post. dt = 0 only sets them. */
  sit(dt) {
    const o = this.o, y = o.yaw + o.dw, g = o.g, d = wrap(y - this.yaw); this.turned = d; const ph = this.ph, dr = ph < 0.45, u = dr ? ease(ph / 0.45) : ease((ph - 0.45) / 0.55), sw = dr ? -1 + 2 * u : 1 - 2 * u, a = 0.30 + 0.70 * this.amp;
    const dip = dr ? Math.min(1, Math.sin(clamp(ph / 0.45, 0, 1) * PI) * 2.2) : 0, tipY = 0.10 + 0.10 * (dr ? 0 : Math.sin((ph - 0.45) / 0.55 * PI)) - 0.30 * dip * a, H = this.H.set(0.27, 1.4, -1.985 + 0.225 * sw * a), P = PIVOT; // handle; then its height, so the blade is where it should be
    for (let i = 0; i < 6; i++) { const l = H.distanceTo(P), r = OAR / l; H.y = (P.y * r - tipY) / (r - 1); } const D = this.bar.subVectors(P, H).normalize(), oar = o.oar; oar.position.copy(H); const roll = dr ? 0 : Math.sin(clamp((ph - 0.45) / 0.55, 0, 1) * PI) * 1.15; ZX.copy(UP).addScaledVector(D, -D.y).normalize(); ZY.crossVectors(D, ZX); oar.quaternion.setFromRotationMatrix(M.makeBasis(ZX, ZY, D)).multiply(q.setFromAxisAngle(FWD, roll)); g.updateMatrixWorld(true);
    this.tip.copy(H).addScaledVector(D, OAR * 0.93).applyMatrix4(g.matrixWorld); this.hands[0].copy(H).addScaledVector(D, 0.44).applyMatrix4(g.matrixWorld); this.hands[1].copy(H).addScaledVector(D, 0.07).applyMatrix4(g.matrixWorld); this.dir = this.dir || new V(); this.dir.copy(D).transformDirection(g.matrixWorld); this.swing = sw * a;
    const m = this.man, w = this.v3.set(MAN[0], DECK.sole, MAN[1]).applyMatrix4(g.matrixWorld); const ox = this.px ?? g.position.x, oz = this.pz ?? g.position.z; this.move = [ox, oz, g.position.x, g.position.z, d]; m.feet.ride(...this.move); m.pos.copy(w); m.mesh.position.copy(w); m.yaw = y; m.mesh.rotation.y = y; this.px = g.position.x; this.pz = g.position.z; this.yaw = y;
  }
  /** The passenger. Returns null while they are ashore and their own master. */
  ride(dt, pl, mv, cam) {
    if (!this.on) return null; const o = this.o, g = o.g, c = Math.cos(this.yaw), s = Math.sin(this.yaw), st = this.state; if (this.fresh) { this.fresh = false; const p = V1.copy(pl.pos).applyMatrix4(this.inv.copy(g.matrixWorld).invert()); this.lx = p.x; this.lz = p.z; pl.vel.set(0, 0, 0); this.px0 = null; }
    else { pl.yaw += this.turned; if (st === 'row' || st === 'shove' || st === 'close') cam.yaw = wrap(cam.yaw + this.turned); pl.feet?.ride(...this.move); }
    if (st === 'land') cam.yaw = wrap(cam.yaw + clamp(wrap(Math.atan2(c, -s) - cam.yaw) * 1.6, -1.5, 1.5) * Math.min(1, this.t * 1.6) * dt); /* the view comes round to where they are going */
    let vx = 0, vz = 0, face = null; const to = (x, z, v) => { const dx = x - this.lx, dz = z - this.lz, d = Math.hypot(dx, dz), k = Math.min(v, d / Math.max(dt, 1e-4)); vx = dx / (d || 1) * k; vz = dz / (d || 1) * k; return d; };
    if (st === 'board') { const L = [[1.62, STEP[1]], [0.72, STEP[1]], [0.18, STEP[1]], SPOT], d = to(...L[this.leg], [1.7, 1.05, 0.85, 0.8][this.leg]); if (d < 0.06) { this.leg++; if (this.leg === 2) { o.vr -= 0.16; this.sound.play('creak', 0.3, { rate: 0.6 }); } if (this.leg === L.length) { this.go('cast'); this.done = [false, false]; this.slack = [...o.len]; } } }
    else if (st === 'land') { const L = [[0.18, STEP[1]], [0.72, STEP[1]], [1.75, STEP[1]], [2.75, STEP[1]]], d = to(...L[this.leg], [1.2, 0.85, 1.15, 1.7][this.leg]); if (d < 0.08 && ++this.leg === 2) o.vr += 0.14; if (this.leg >= L.length) { this.on = false; this.go('moored'); const w = V1.set(this.lx, 0, this.lz).applyMatrix4(g.matrixWorld); pl.pos.x = w.x; pl.pos.z = w.z; pl.vel.set((c * vx + s * vz), 0, (-s * vx + c * vz)); return null; } }
    else if (mv.mag > 0.05) { const top = 1.15, S = Math.sin(cam.yaw), C = Math.cos(cam.yaw), wx = (-mv.y * S - mv.x * C) * top, wz = (-mv.y * C + mv.x * S) * top; vx = c * wx - s * wz; vz = s * wx + c * wz; }
    const k = 1 - Math.exp(-9 * dt), W = this.w ||= { x: 0, z: 0 }; if (st === 'board' || st === 'land') { W.x = vx; W.z = vz; } else { W.x += (vx - W.x) * k; W.z += (vz - W.z) * k; } const ax = this.lx, az = this.lz; this.lx += W.x * dt; this.lz += W.z * dt;
    if (st !== 'board' && st !== 'land') { this.lx = clamp(this.lx, ROOM[0], ROOM[1]); this.lz = clamp(this.lz, ROOM[2], ROOM[3]); }
    const mx = (this.lx - ax) / Math.max(dt, 1e-4), mz = (this.lz - az) / Math.max(dt, 1e-4), v = Math.hypot(mx, mz); if (v > 0.12) face = Math.atan2(c * mx + s * mz, -s * mx + c * mz); let tr = 0; if (face !== null) { tr = wrap(face - pl.yaw) * (1 - Math.exp(-8 * dt)); pl.yaw += tr; }
    const w = V1.set(this.lx, 0.3, this.lz).applyMatrix4(g.matrixWorld); pl.pos.x = w.x; pl.pos.z = w.z; pl.vel.set(0, 0, 0); return { v: Math.min(v, 1.7), tr, y: this.floor(w.x, w.z) };
  }
  /** Keep the boom clear of the oarsman. */
  boom(x, z, dx, dz, want) { const m = this.man.pos; let d = want; for (let i = 0; i < 24 && d > 0.95; i++) { if (Math.hypot(x + dx * d - m.x, z + dz * d - m.z) > 0.72) break; d -= 0.08; } return d; }
  /** Both hands on the loom, back and shoulders behind the stroke. Runs on the pose just before it is drawn. */
  grasp(p) {
    const W = p.W, A = p.rig.at, bn = p.bones, par = p.rig.par, m = p.mesh; m.updateMatrixWorld(); inv.copy(m.quaternion).invert(); H0.lean = 0.10 + 0.17 * this.swing; H0.twist = -0.10 - 0.06 * this.swing; brace(p, H0); inv.copy(m.quaternion).invert(); const bar = B0.copy(this.dir).applyQuaternion(inv);
    const set = (i, w) => { bn[i].quaternion.copy(q.copy(W[par[i]].q).invert()).multiply(w); };
    for (let e = 0; e < 2; e++) {
      const k = e ? 'L' : 'R', sg = e ? 1 : -1, iC = A[k + 'Clavicle'], iU = A[k + 'UpperArm'], iF = A[k + 'Forearm'], iH = A[k + 'Hand'], S = W[iU].p; T.copy(this.hands[e]).sub(m.position).applyQuaternion(inv).divide(m.scale);
      F.set(0, -0.42, 1).addScaledVector(bar, -(F.dot(bar))).normalize(); T.addScaledVector(F, -0.078).addScaledVector(UP, 0.034); // the wrist sits above and behind the bar
      { const C = W[iC].p, l = S.distanceTo(W[iF].p) + W[iF].p.distanceTo(W[iH].p), far = clamp(T.distanceTo(S) - l * 0.95, 0, 0.09); if (far > 1e-4) { a.subVectors(S, C).normalize(); b.subVectors(T, S).setLength(far).add(S).sub(C).normalize(); q2.setFromUnitVectors(a, b).multiply(W[iC].q); set(iC, q2); p.fk(); } }
      const l1 = S.distanceTo(W[iF].p), l2 = W[iF].p.distanceTo(W[iH].p); c.subVectors(T, S); let D = c.length(); this.short = Math.max(this.short || 0, D - (l1 + l2) * 0.995); D = Math.min(D, (l1 + l2) * 0.995); c.normalize(); T.copy(S).addScaledVector(c, D);
      const u = (l1 * l1 - l2 * l2 + D * D) / (2 * D), r = Math.sqrt(Math.max(0, l1 * l1 - u * u)); pole.set(sg * 0.6, -1, -0.3); pole.addScaledVector(c, -pole.dot(c)).normalize(); E.copy(S).addScaledVector(c, u).addScaledVector(pole, r);
      q1.setFromUnitVectors(a.subVectors(W[iF].p, S).normalize(), b.subVectors(E, S).normalize()); a.subVectors(W[iH].p, W[iF].p).normalize(); W[iU].q.premultiply(q1); q2.setFromUnitVectors(a.applyQuaternion(q1), b.subVectors(T, E).normalize()); W[iF].q.premultiply(q1).premultiply(q2);
      { const cur = basis(M, a.subVectors(W[A[k + 'Finger2']].p, W[iH].p), b.subVectors(W[A[k + 'Finger1']].p, W[A[k + 'Finger4']].p)); q1.setFromRotationMatrix(cur).invert(); L.copy(bar).multiplyScalar(-sg * (bar.x < 0 ? -1 : 1)); q2.setFromRotationMatrix(basis(N, F.clone(), L)).multiply(q1); W[iH].q.premultiply(q2); }
      set(iU, W[iU].q); set(iF, W[iF].q); set(iH, W[iH].q); p.fk();
      a.subVectors(W[A[k + 'Finger2']].p, W[iH].p).normalize(); b.subVectors(W[A[k + 'Finger1']].p, W[A[k + 'Finger4']].p); b.addScaledVector(a, -b.dot(a)).normalize(); if (e) b.negate(); const amt = [0.75, 1.15, 0.75];
      for (let jn = 0; jn < 3; jn++) { q2.setFromAxisAngle(b, amt[jn]); for (const f of [1, 2, 3, 4]) { const i = A[k + 'Finger' + f + ['', '1', '2'][jn]]; if (i !== undefined) set(i, q1.copy(W[i].q).premultiply(q2)); } p.fk(); }
    }
  }
}
const H0 = { lean: 0, twist: 0, nod: 0.02 }, V1 = new V(), a = new V(), b = new V(), c = new V(), F = new V(), L = new V(), T = new V(), E = new V(), B0 = new V(), pole = new V(), ZX = new V(), ZY = new V(), UP = new V(0, 1, 0), FWD = new V(0, 0, 1), q = new Q(), q1 = new Q(), q2 = new Q(), inv = new Q(), M = new THREE.Matrix4(), N = new THREE.Matrix4();

/** Rings where the blade goes in and comes out, laid on the moving surface itself. */
function makeRings(scene) {
  const n = 10, g = new THREE.PlaneGeometry(2, 2, 14, 14); g.rotateX(-PI / 2); const list = Array.from({ length: n }, () => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: U.uTime, uAt: { value: new THREE.Vector4(0, 0, 0, 0) } }, vertexShader: `uniform float uTime; uniform vec4 uAt; varying vec2 q; varying float d; ${WAVE_GLSL} void main(){ q=position.xz; vec2 w=uAt.xy+q*uAt.z; vec4 v=viewMatrix*vec4(w.x,${WATER_Y.toFixed(3)}+waveAt(w)+0.012,w.y,1.0); d=-v.z; gl_Position=projectionMatrix*v; }`, fragmentShader: 'varying vec2 q; varying float d; uniform vec4 uAt; void main(){ float r=length(q); if(r>1.0) discard; float a=smoothstep(0.10,0.0,abs(r-0.86))+0.6*smoothstep(0.08,0.0,abs(r-0.58))+0.35*smoothstep(0.07,0.0,abs(r-0.33)); gl_FragColor=vec4(vec3(0.50,0.52,0.60),a*uAt.w*0.34*exp(-d*0.03)); }' })); m.frustumCulled = false; m.visible = false; m.renderOrder = 3; scene.add(m); return { m, t: 9, k: 0 }; }); let i = 0;
  return { list, drop(x, z, k) { const r = list[i = (i + 1) % n]; r.t = 0; r.k = k; r.m.material.uniforms.uAt.value.set(x, z, 0.05, 0); r.m.visible = true; }, update(dt) { for (const r of list) if (r.m.visible) { r.t += dt; const u = r.m.material.uniforms.uAt.value; u.z = 0.08 + r.t * 0.42; u.w = r.k * clamp(1 - r.t / 2.4, 0, 1) * Math.min(1, r.t * 8); if (r.t > 2.4) r.m.visible = false; } }, clear() { for (const r of list) r.m.visible = false; } };
}

// The ferry: a broad open boat sculled across the river by one oarsman. It lies at whichever bank the player is on, takes them aboard over its
// side deck, casts off, crosses under way with the player free to move and look about, and is made fast again at the other landing.
import * as THREE from '../vendor/three.module.js';
import { DECK, OAR, PIVOT } from './boats.js';
import { Ferryman } from './ferryman.js';
import { U, WATER_Y, WAVE_GLSL, waveAt } from './gfx.js';
import { deck } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), wrap = a => { a = (a + PI) % (PI * 2); return (a < 0 ? a + PI * 2 : a) - PI; };
/** Where she lies on each side: her centre, heading, the fender line, and what the bow and stern lines are made fast to. */
export const BERTHS = [
  { x: -36.22, z: -5, yaw: 0, wall: -35, ties: [[-34.88, 0.635, -3.89], [-34.37, 0.0, -5.74]], text: 'Take the ferry' },
  { x: -70.78, z: -1, yaw: -PI, wall: -72, ties: [[-72.12, 0.635, -2.11], [-72.63, 0.0, -0.26]], text: 'Cross back to the Quarter' },
  { x: -56.78, z: -96, yaw: -PI, wall: -58, ties: [[-58.12, 0.635, -97.11], [-58.63, 0.0, -95.26]], text: 'Cross back to the Quarter' }]; // upriver, the Sunken Stairs
const OFF = 0.85, WAY = 0.30, SPOT = [-0.30, 0.45], ROOM = [-0.5, 0.18, -1.05, 1.02];

/** Zero curvature at both ends, so she leaves and comes in on a straight keel. */
function route(a, b) {
  const p = (B, k, d) => { const s = Math.sin(B.yaw), c = Math.cos(B.yaw); return [B.x - c * OFF + s * k * d, B.z + s * OFF + c * k * d]; }, P = [p(a, 1, 0), p(a, 1, 5), p(a, 1, 11.5), p(b, -1, 11.5), p(b, -1, 5), p(b, -1, 0)], C = [1, 5, 10, 10, 5, 1], N = 240, out = []; let s = 0;
  for (let i = 0; i <= N; i++) { const t = i / N; let x = 0, z = 0; for (let k = 0; k < 6; k++) { const w = C[k] * t ** k * (1 - t) ** (5 - k); x += P[k][0] * w; z += P[k][1] * w; } if (i) s += Math.hypot(x - out[i - 1][0], z - out[i - 1][1]); out.push([x, z, s]); } return out;
}
/** The long way, upriver or down: a smooth cubic through waypoints, clamped at both ends so she still leaves and comes in on a straight keel. */
function river(P) {
  const Q = [P[0], P[0], ...P, P.at(-1), P.at(-1)], out = [], N = 24; let s = 0;
  for (let i = 0; i + 3 < Q.length; i++) for (let j = i ? 1 : 0; j <= N; j++) { const t = j / N, w = [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6]; let x = 0, z = 0; for (let k = 0; k < 4; k++) { x += Q[i + k][0] * w[k]; z += Q[i + k][1] * w[k]; } const l = out.at(-1), d = l ? Math.hypot(x - l[0], z - l[1]) : 0; if (l && d < 1e-4) continue; s += d; out.push([x, z, s]); } return out;
}
const UP_RIVER = [[-37.07, -5], [-37.07, -2], [-37.07, 2], [-37.3, 9], [-40.5, 17], [-47.5, 18], [-52, 11], [-53, 0], [-53, -14], [-53, -32], [-53.5, -52], [-55.4, -68], [-55.93, -79], [-55.93, -86], [-55.93, -91], [-55.93, -96]], DOWN_RIVER = [[-55.93, -96], [-55.93, -99], [-55.93, -103], [-55.6, -110], [-52, -117.5], [-45, -118], [-40.5, -111], [-40, -98], [-40, -78], [-40, -54], [-39, -34], [-37.07, -22], [-37.07, -15], [-37.07, -10], [-37.07, -5]];
const at = (R, s) => { let a = 0, b = R.length - 1; while (b - a > 1) { const m = (a + b) >> 1; R[m][2] > s ? b = m : a = m; } const k = clamp((s - R[a][2]) / (R[b][2] - R[a][2] || 1), 0, 1); return [R[a][0] + (R[b][0] - R[a][0]) * k, R[a][1] + (R[b][1] - R[a][1]) * k]; };

/** A boat sculled by one person standing in the stern: the oar, the hands on it, the splash. */
export class Sculled {
  constructor(o, sound, rings) { this.o = o; this.sound = sound; this.rings = rings; this.oarQ = new Q(); this.H = new V(); this.hands = [new V(), new V()]; this.bar = new V(); this.tip = new V(); this.dir = new V(); this.ph = 0.62; this.amp = 0; }
  /** One oar over the quarter, from the catch through the drive and back, with what it does to the water. row: how hard he is pulling, 0 to 1. */
  stroke(dt, row) {
    const o = this.o; this.amp = damp(this.amp, row, 1.6, dt); const p0 = this.ph; if (this.amp > 0.03) this.ph = (this.ph + dt / 2.7 * (0.55 + 0.45 * this.amp)) % 1; else this.ph += (0.62 - this.ph) * (1 - Math.exp(-2 * dt)); this.drive = this.ph < 0.45; const hit = x => (p0 < x && this.ph >= x) || (this.ph < p0 && (p0 < x || this.ph >= x));
    if (this.amp > 0.15) { const t = this.tip, pos = [t.x, t.z]; if (hit(0.03)) { this.sound.play('splash', 0.15 * this.amp, { pos, rate: 0.62 + Math.random() * 0.12 }); this.sound.pull(this.amp, pos); this.rings.drop(t.x, t.z, 0.8 * this.amp); } if (hit(0.2) && Math.random() < 0.6) this.sound.play('creak', (0.07 + 0.06 * Math.random()) * this.amp, { pos: [o.x, o.z], rate: 0.55 + Math.random() * 0.12 }); if (hit(0.47)) { this.rings.drop(t.x, t.z, this.amp); this.sound.play('splash', 0.07, { pos, rate: 0.9 + Math.random() * 0.15 }); } if (hit(0.6) || hit(0.72)) { this.sound.play('drip', 0.35, { pos, rate: 0.9 + Math.random() * 0.3 }); this.rings.drop(t.x, t.z, 0.35); } }
  }
  /** After the boat has been placed: the oar in its crutch, the oarsman at his post. dt = 0 only sets them. */
  sit(dt, player) {
    const o = this.o, y = o.yaw + o.dw, g = o.g, d = wrap(y - this.yaw); this.turned = d; const ph = this.ph, dr = ph < 0.45, u = dr ? ease(ph / 0.45) : ease((ph - 0.45) / 0.55), sw = dr ? -1 + 2 * u : 1 - 2 * u, a = 0.30 + 0.70 * this.amp;
    const dip = dr ? Math.min(1, Math.sin(clamp(ph / 0.45, 0, 1) * PI) * 2.2) : 0, tipY = 0.10 + 0.10 * (dr ? 0 : Math.sin((ph - 0.45) / 0.55 * PI)) - 0.30 * dip * a, H = this.H.set(0.27, 1.4, -1.985 + 0.225 * sw * a), P = PIVOT; // handle; then its height, so the blade is where it should be
    for (let i = 0; i < 6; i++) { const l = H.distanceTo(P), r = OAR / l; H.y = (P.y * r - tipY) / (r - 1); } const D = this.bar.subVectors(P, H).normalize(), oar = o.oar; oar.position.copy(H); const roll = dr ? 0 : Math.sin(clamp((ph - 0.45) / 0.55, 0, 1) * PI) * 1.15; ZX.copy(UP).addScaledVector(D, -D.y).normalize(); ZY.crossVectors(D, ZX); oar.quaternion.setFromRotationMatrix(M.makeBasis(ZX, ZY, D)).multiply(q.setFromAxisAngle(FWD, roll)); g.updateMatrixWorld(true);
    this.tip.copy(H).addScaledVector(D, OAR * 0.93).applyMatrix4(g.matrixWorld); this.hands[0].copy(H).addScaledVector(D, 0.44).applyMatrix4(g.matrixWorld); this.hands[1].copy(H).addScaledVector(D, 0.07).applyMatrix4(g.matrixWorld); this.dir.copy(D).transformDirection(g.matrixWorld); this.swing = sw * a;
    const ox = this.px ?? g.position.x, oz = this.pz ?? g.position.z; this.move = [ox, oz, g.position.x, g.position.z, d]; this.px = g.position.x; this.pz = g.position.z; this.yaw = y; this.worker.place(dt, this.move, player);
  }
}

export class Ferry extends Sculled {
  constructor(scene, boats, sound, man, habits) {
    super(boats.list.find(o => o.ferry), sound, makeRings(scene)); this.man = man; this.boats = boats; this.routes = { '0>1': route(BERTHS[0], BERTHS[1]), '1>0': route(BERTHS[1], BERTHS[0]), '0>2': river(UP_RIVER), '2>0': river(DOWN_RIVER) };
    this.at = BERTHS[0]; this.worker = new Ferryman(scene, this, man, habits, sound);
    this.inv = new THREE.Matrix4(); this.v3 = new V(); deck.at = (x, z) => this.floor(x, z); this.item = { verb: 'Board', text: () => BERTHS[this.side].text, use: () => this.side === 0 && this.ask ? this.ask() : this.board() }; this.reset();
  }
  reset() { this.side = 0; this.to = 1; this.state = 'moored'; this.t = 0; this.s = 0; this.v = 0; this.ph = 0.62; this.amp = 0; this.on = false; this.lx = SPOT[0]; this.lz = SPOT[1]; this.berth(0); this.o.dx = this.o.dz = this.o.dw = this.o.vx = this.o.vz = this.o.vw = 0; this.yaw = this.o.yaw; this.px = undefined; this.boats.place(this.o); this.o.g.updateMatrixWorld(true); this.worker.reset(); this.sit(0); this.rings.clear(); }
  berth(i) { const o = this.o, B = BERTHS[i]; this.side = i; this.at = B; o.x = B.x; o.z = B.z; o.yaw = B.yaw; o.wall = B.wall; o.ties = B.ties.map(t => [...t]); this.boats.place(o); this.lengths(); }
  lengths() { const o = this.o; o.len = o.ties.map((t, i) => this.boats.end(o, i, new V()).distanceTo(this.v3.set(...t)) * 1.03 + 0.06); }
  /** Height of whatever is underfoot inside the boat, or null outside it. */
  floor(x, z) {
    const o = this.o; if (!o) return null; const dx = x - o.g.position.x, dz = z - o.g.position.z; if (dx * dx + dz * dz > 13) return null; const s = Math.sin(this.yaw), c = Math.cos(this.yaw), lx = c * dx - s * dz, lz = s * dx + c * dz; if (Math.abs(lz) > 3.2 || lx < -1 || lx > 1.24) return null;
    const D = DECK; if (lx > 0.86 && !(lz > D.z0 - 0.1 && lz < D.z1 + 0.1)) return null; return this.v3.set(lx, this.local(lx, lz), lz).applyMatrix4(o.g.matrixWorld).y;
  }
  /** The same in the boat's own measure: the sole, the step up to the side, the thwarts. */
  local(lx, lz) {
    const D = DECK, y = lz > D.z0 - 0.1 && lz < D.z1 + 0.1 ? (lx > D.x1 ? D.side : lx > D.x0 ? D.step : D.sole) : D.sole; return y === D.sole && Math.abs(Math.abs(lz) - D.bench) < 0.15 ? D.seat : y;
  }
  near(pos) { if (this.state !== 'moored' || this.worker.tying) return null; const o = this.o, p = this.v3.set(2.0, 0, 0.35).applyMatrix4(o.g.matrixWorld); return Math.hypot(pos.x - p.x, pos.z - p.z) < 1.75 ? this.item : null; }
  /** Aboard for `to`: from the quay either landing, from a landing only back to the quay. */
  board(to = 1) { if (this.state !== 'moored') return; this.to = this.side ? 0 : to; this.state = 'board'; this.t = 0; this.leg = 0; this.on = true; this.fresh = true; }
  go(s) { this.state = s; this.t = 0; }
  /** Her own movement for this frame; the swell and the lines are added in boats.js straight after. */
  step(dt) {
    const o = this.o, st = this.state; this.t += dt; const A = BERTHS[this.side], B = BERTHS[this.to]; let row = 0;
    if (st === 'cast' || st === 'fast') { // the ferryman is busy with the lines, and says when he is done
    } else if (st === 'shove' || st === 'close') { // a push off the stage with the oar, or the last of her way carrying her in
      if (st === 'shove') o.wall = undefined; const T = st === 'shove' ? 2.2 : 2.6, k = ease(clamp(this.t / T, 0, 1)), D = st === 'shove' ? A : B, e = (st === 'shove' ? k : 1 - k) * OFF; o.x = D.x - Math.cos(D.yaw) * e; o.z = D.z + Math.sin(D.yaw) * e; o.yaw = D.yaw; row = st === 'shove' && this.manned ? k * 0.8 : 0; this.v = st === 'shove' ? 0 : this.v * Math.exp(-2 * dt);
      if (this.t >= T && (st !== 'shove' || this.manned)) { if (st === 'shove') { this.go('row'); this.s = 0; this.v = 0; } else { this.berth(this.to); o.len = null; this.leg = 0; this.go('land'); /* she is alongside: nobody has to wait for the lines */ o.vr += 0.10; this.sound.play('knock', 0.7, { pos: [B.wall, o.z], rate: 0.45 }); this.sound.play('creak', 0.35, { pos: [B.wall, o.z], rate: 0.5 }); } }
    } else if (st === 'row') {
      const far = this.side + this.to === 2, R = this.routes[`${this.side}>${this.to}`], L = R.at(-1)[2], left = L - this.s, want = Math.min(far ? 3.0 : 2.4, Math.sqrt(Math.max(0, left) * 2 * 0.16) + 0.03), pull = this.drive ? 1 : 0; this.v = damp(this.v, want * (0.90 + 0.20 * pull), want < this.v ? 3 : 0.75, dt); this.s = Math.min(L, this.s + this.v * dt); row = left > 3 ? 1 : 0;
      const p = at(R, this.s), a = at(R, Math.max(0, this.s - 0.35)), b = at(R, Math.min(L, this.s + 0.35)); o.x = p[0]; o.z = p[1]; const y = Math.atan2(b[0] - a[0], b[1] - a[1]); o.yaw += wrap(y - o.yaw); if (left < 0.02) this.go('close');
    }
    this.sound.way = this.on ? this.v : 0;
    this.stroke(dt, row); this.rings.update(dt);
  }
  /** The passenger. Returns null while they are ashore and their own master. */
  ride(dt, pl, mv, cam) {
    if (!this.on) return null; const o = this.o, g = o.g, c = Math.cos(this.yaw), s = Math.sin(this.yaw), st = this.state; if (this.fresh) { this.fresh = false; const p = V1.copy(pl.pos).applyMatrix4(this.inv.copy(g.matrixWorld).invert()); this.lx = p.x; this.lz = p.z; pl.vel.set(0, 0, 0); this.px0 = null; }
    else { pl.yaw += this.turned; if (st === 'row' || st === 'shove' || st === 'close') cam.yaw = wrap(cam.yaw + this.turned); pl.feet?.ride(...this.move); }
    if (st === 'land') cam.yaw = wrap(cam.yaw + clamp(wrap(Math.atan2(c, -s) - cam.yaw) * 1.6, -1.5, 1.5) * Math.min(1, this.t * 1.6) * dt); /* the view comes round to where they are going */
    let vx = 0, vz = 0, face = null; const to = (x, z, v) => { const dx = x - this.lx, dz = z - this.lz, d = Math.hypot(dx, dz), k = Math.min(v, d / Math.max(dt, 1e-4)); vx = dx / (d || 1) * k; vz = dz / (d || 1) * k; return d; };
    if (st === 'board') { const L = [[1.62, WAY], [0.72, WAY], [0.18, WAY], SPOT], d = to(...L[this.leg], [1.7, 1.05, 0.85, 0.8][this.leg]); if (d < 0.06) { this.leg++; if (this.leg === 2) { o.vr -= 0.16; this.sound.play('creak', 0.3, { rate: 0.6 }); } if (this.leg === L.length) { this.go('cast'); } } }
    else if (st === 'land') { const L = [[0.18, WAY], [0.72, WAY], [1.45, 0.04], [3.75, 0.0]], d = to(...L[this.leg], [1.2, 0.85, 1.15, 1.9][this.leg]); if (d < 0.08 && ++this.leg === 2) o.vr += 0.14; if (this.leg >= L.length) { this.on = false; this.go('moored'); const w = V1.set(this.lx, 0, this.lz).applyMatrix4(g.matrixWorld); pl.pos.x = w.x; pl.pos.z = w.z; pl.vel.set((c * vx + s * vz), 0, (-s * vx + c * vz)); return null; } }
    else if (mv.mag > 0.05) { const top = 1.15, S = Math.sin(cam.yaw), C = Math.cos(cam.yaw), wx = (-mv.y * S - mv.x * C) * top, wz = (-mv.y * C + mv.x * S) * top; vx = c * wx - s * wz; vz = s * wx + c * wz; }
    const k = 1 - Math.exp(-9 * dt), W = this.w ||= { x: 0, z: 0 }; if (st === 'board' || st === 'land') { W.x = vx; W.z = vz; } else { W.x += (vx - W.x) * k; W.z += (vz - W.z) * k; } const ax = this.lx, az = this.lz; if (st !== 'board' && st !== 'land' && this.worker.at.boat) { /* nobody walks into the ferryman */ const dx = ax - this.worker.at.x, dz = az - this.worker.at.z, e = Math.hypot(dx, dz) || 1, q = (W.x * dx + W.z * dz) / e, u = clamp((0.85 - e) / 0.25, 0, 1); if (q < 0 && u) { W.x -= dx / e * q * u; W.z -= dz / e * q * u; } if (W.x > 0 && Math.abs(dz) < 1) W.x *= 1 - u; } this.lx += W.x * dt; this.lz += W.z * dt;
    if (st !== 'board' && st !== 'land') { this.room(dt); this.lx = clamp(this.lx, ROOM[0], ROOM[1]); this.lz = clamp(this.lz, ROOM[2], ROOM[3]); }
    const mx = (this.lx - ax) / Math.max(dt, 1e-4), mz = (this.lz - az) / Math.max(dt, 1e-4), v = Math.hypot(mx, mz); if (v > 0.12) face = Math.atan2(c * mx + s * mz, -s * mx + c * mz); let tr = 0; if (face !== null) { tr = wrap(face - pl.yaw) * (1 - Math.exp(-8 * dt)); pl.yaw += tr; }
    const w = V1.set(this.lx, 0.3, this.lz).applyMatrix4(g.matrixWorld); pl.pos.x = w.x; pl.pos.z = w.z; pl.vel.set(0, 0, 0); return { v: Math.min(v, 1.7), tr, y: this.floor(w.x, w.z) };
  }
  /** Room for the ferryman to go by: the passenger moves over to the far side. */
  room(dt) { const w = this.worker.at; if (!w.boat || w.x > 0.9) return; const dx = this.lx - w.x, dz = this.lz - w.z, d = Math.abs(dz); if (d < 1.0) this.lx += clamp(ROOM[0] - this.lx, -0.9 * dt, 0) * Math.min(1, (1.0 - d) * 4); const e = Math.hypot(dx, dz); if (e < 0.56 && e > 1e-3) { const k = Math.min(0.56 - e, 2.0 * dt); if (dx < 0 || d < 0.3) this.lx += dx / e * k; this.lz += dz / e * k; } }
  /** Keep the boom clear of the oarsman: it draws in by degrees as he comes near its line, so he can walk behind you and the view never jumps. */
  boom(x, z, dx, dz, want) { const l = Math.hypot(dx, dz) || 1, m = this.man.pos, mx = m.x - x, mz = m.z - z, u = (mx * dx + mz * dz) / l, s = Math.abs(mx * dz - mz * dx) / l, e = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }, k = e((1.5 - s) / 1.1) * e(u / 1.1), near = Math.min(want, Math.max(Math.min(want, 0.95), (u - 0.72) / l)); return want + (near - want) * k; }
}
const V1 = new V(), ZX = new V(), ZY = new V(), UP = new V(0, 1, 0), FWD = new V(0, 0, 1), q = new Q(), M = new THREE.Matrix4();

/** Rings where the blade goes in and comes out, laid on the moving surface itself. */
export function makeRings(scene) {
  const n = 10, g = new THREE.PlaneGeometry(2, 2, 14, 14); g.rotateX(-PI / 2); const list = Array.from({ length: n }, () => { const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uTime: U.uTime, uAt: { value: new THREE.Vector4(0, 0, 0, 0) } }, vertexShader: `uniform float uTime; uniform vec4 uAt; varying vec2 q; varying float d; ${WAVE_GLSL} void main(){ q=position.xz; vec2 w=uAt.xy+q*uAt.z; vec4 v=viewMatrix*vec4(w.x,${WATER_Y.toFixed(3)}+waveAt(w)+0.012,w.y,1.0); d=-v.z; gl_Position=projectionMatrix*v; }`, fragmentShader: 'varying vec2 q; varying float d; uniform vec4 uAt; void main(){ float r=length(q); if(r>1.0) discard; float a=smoothstep(0.10,0.0,abs(r-0.86))+0.6*smoothstep(0.08,0.0,abs(r-0.58))+0.35*smoothstep(0.07,0.0,abs(r-0.33)); gl_FragColor=vec4(vec3(0.50,0.52,0.60),a*uAt.w*0.34*exp(-d*0.03)); }' })); m.frustumCulled = false; m.visible = false; m.renderOrder = 3; scene.add(m); return { m, t: 9, k: 0 }; }); let i = 0;
  return { list, drop(x, z, k) { const r = list[i = (i + 1) % n]; r.t = 0; r.k = k; r.m.material.uniforms.uAt.value.set(x, z, 0.05, 0); r.m.visible = true; }, update(dt) { for (const r of list) if (r.m.visible) { r.t += dt; const u = r.m.material.uniforms.uAt.value; u.z = 0.08 + r.t * 0.42; u.w = r.k * clamp(1 - r.t / 2.4, 0, 1) * Math.min(1, r.t * 8); if (r.t > 2.4) r.m.visible = false; } }, clear() { for (const r of list) r.m.visible = false; } };
}

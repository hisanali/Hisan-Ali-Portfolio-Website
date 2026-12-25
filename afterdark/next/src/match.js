// A kickabout on the sand. Two sides chase a real ball: it rolls, bounces, slows in the sand and goes where it is kicked, by them or by you.
import * as THREE from 'three';
import { VENUES, GOAL } from './venues.js';
import { MOVING, height } from './ground.js';
import { wrap, clamp } from './math.js';
import { audio } from './audio.js';

const V = VENUES.pitch, { w: W, l: L, g: G, h: H } = GOAL, R = .11, hyp = Math.hypot, KIT = [[.62, .07, .07], [.86, .85, .80]], KEEP = [[.80, .62, .10], [.10, .42, .30]];
export class Match {
  constructor(people, scene, tier) {
    this.people = people; this.side = tier ? 4 : 3; this.on = 0; this.list = []; const g = new THREE.IcosahedronGeometry(R, 3), p = g.attributes.position, c = new Float32Array(p.count * 3), I = new THREE.IcosahedronGeometry(1, 0).attributes.position, v = new THREE.Vector3(), q = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let m = -1; for (let j = 0; j < I.count; j++) m = Math.max(m, v.dot(q.fromBufferAttribute(I, j).normalize())); c.fill(m > .925 ? .035 : .66 + .06 * Math.sin(v.x * 9) * Math.sin(v.z * 7), i * 3, i * 3 + 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals();
    this.mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62 })); this.mesh.castShadow = true; this.mesh.visible = false; scene.add(this.mesh); this.b = { x: 0, y: R, z: 0, vx: 0, vy: 0, vz: 0 }; this.ax = new THREE.Vector3(); this.dq = new THREE.Quaternion();
  }
  open(h) { return h >= 6.5 && h < 9 || h >= 15.5 && h < 23.2; }
  start() { const n = this.side; for (let t = 0; t < 2; t++) for (let i = 0; i < n; i++) { const s = t ? 1 : -1, x = i ? (i - n / 2) * 4.4 + Math.random() : 0, z = i ? s * (3 + Math.random() * 6) : s * (L - .7), a = this.people.someone(V.x + x, V.z + z, t ? Math.PI : 0, { male: 1, body: i % 2 ? 'polo' : 'shirt' }); if (!a) continue; a.p.as.dye = i ? KIT[t] : KEEP[t]; this.people.crowd.wear(a.p); Object.assign(a, { kind: 'play', scene: this, t, s, i, cool: 0, run: 3.0 + Math.random() * .7 }); a.scene = this; this.list.push(a); } this.on = 1; this.mesh.visible = true; this.kickoff(); }
  stop() { for (const a of [...this.list]) if (this.people.list.includes(a)) this.people.drop(a); this.list = []; this.on = 0; this.mesh.visible = false; }
  get live() { return this.list; } set live(v) { this.list = v; } // people.drop() tidies its owner's list
  kickoff() { Object.assign(this.b, { x: 0, y: .5, z: 0, vx: Math.random() - .5, vy: 0, vz: Math.random() - .5 }); this.dead = 0; }
  kick(vx, vy, vz, k) { const b = this.b; b.vx = vx; b.vz = vz; b.vy = vy; const s = hyp(vx, vz); if (k > .02) { audio.burst(170 + s * 14, .8, .07, .5 * k * Math.min(1, s / 9)); audio.burst(1100, .7, .05, .12 * k); } }
  update(dt, P0, hour) {
    const d = hyp(P0.x - V.x, P0.z - V.z); if (!this.on) { if (d < 74 && this.open(hour)) this.start(); return; } if (d > 100 || !this.open(hour) && d > 60) { this.stop(); return; }
    dt = Math.min(dt, .05); const b = this.b, k = 1 / (1 + (d / 14) ** 2), F = this.people, me = { x: P0.x - V.x, z: P0.z - V.z };
    // the ball
    b.x += b.vx * dt; b.z += b.vz * dt; b.y += b.vy * dt; b.vy -= 9.8 * dt; const gy = height(V.x + b.x, V.z + b.z) + R; if (b.y < gy) { b.y = gy; if (b.vy < -1) { if (b.vy < -2.4) audio.burst(150, .8, .06, .22 * k); b.vy *= -.48; } else b.vy = 0; const f = Math.max(0, 1 - 1.15 * dt), s = hyp(b.vx, b.vz), q = s > 0 ? Math.max(0, s * f - .55 * dt) / s : 0; b.vx *= q; b.vz *= q; }
    for (const s of [-1, 1]) for (const g of [-G, G]) { const dx = b.x - g, dz = b.z - s * L, r = hyp(dx, dz); if (r < R + .05 && b.y < H) { const n = (b.vx * dx + b.vz * dz) / r; if (n < 0) { b.vx -= 1.6 * n * dx / r; b.vz -= 1.6 * n * dz / r; audio.tone(620, .16, .07 * k, 'triangle'); } } }
    if (Math.abs(b.x) > W + .9) { b.vx = -Math.sign(b.x) * Math.abs(b.vx) * .4; b.x = Math.sign(b.x) * (W + .9); } const past = Math.abs(b.z) > L, inside = Math.abs(b.x) < G && b.y < H; if (past && inside && !this.dead) { this.dead = 3.4; this.won = b.z > 0 ? 0 : 1; audio.burst(900, .6, .16, .2 * k); for (let i = 0; i < 4; i++) setTimeout(() => audio.voice(.9 * k, 1), i * 130); } if (this.dead && past) { b.vx *= 1 - 5 * dt; b.vz *= 1 - 7 * dt; b.x = clamp(b.x, -G + .15, G - .15); if (Math.abs(b.z) > L + .95) b.z = Math.sign(b.z) * (L + .95); } else if (Math.abs(b.z) > L + 2.2) { b.vz = -Math.sign(b.z) * Math.abs(b.vz) * .3; b.z = Math.sign(b.z) * (L + 2.2); }
    if (this.dead) { this.dead -= dt; if (this.dead <= 0) { this.dead = 0; const s = Math.sign(b.z) || 1; b.z = s * (L - .5); this.kick(-b.x * .5, 3.2, -s * 9.5, k); } }
    const sp = hyp(b.vx, b.vz); if (sp > .02) { this.ax.set(b.vz / sp, 0, -b.vx / sp); this.mesh.quaternion.premultiply(this.dq.setFromAxisAngle(this.ax, sp * dt / R)); } this.mesh.position.set(V.x + b.x, b.y, V.z + b.z);
    if (P0.foot && b.y < .8 && !(this.mine > 0)) { const dx = b.x - me.x, dz = b.z - me.z, r = hyp(dx, dz); if (r < .42) { const v = Math.max(.6, P0.v || 0), c = Math.cos(P0.yaw), s = Math.sin(P0.yaw), q = v > 1 ? .75 : 0; this.kick((s * q + dx / r * (1 - q)) * v * 1.7, v > 3 ? 1 + v * .42 : .2, (c * q + dz / r * (1 - q)) * v * 1.7, 1); this.mine = .25; } } this.mine = Math.max(0, (this.mine || 0) - dt);
    // the players
    const at = a => [a.p.x - V.x, a.p.z - V.z], P = this.list.map(a => { const [x, z] = at(a); return { a, x, z, d: hyp(b.x + b.vx * .35 - x, b.z + b.vz * .35 - z) }; }); const first = [0, 1].map(t => P.filter(q => q.a.t === t && q.a.i).sort((p, q) => p.d - q.d)[0]);
    for (const q of P) { const { a, x, z } = q, p = a.p; if (F.dodge(a, 0, [])) continue; a.cool -= dt; let tx, tz, want = a.run, face = null; const near = hyp(b.x - x, b.z - z);
      if (this.dead) { const c = a.t === this.won; tx = c ? x * .92 : a.s * -1 + x; tz = c ? z * .95 - a.s * .3 : a.s * (a.i ? 5 : L - .7); want = c ? 1.4 : 1.1; }
      else if (!a.i) { tx = clamp(b.x * .32, -G * .8, G * .8); tz = a.s * (L - .7); if (near < 3 && Math.abs(b.z) > L - 4) { tx = b.x; tz = clamp(b.z, -L, L); } want = near < 6 ? 2.7 : 1.1; face = [b.x - x, b.z - z]; }
      else if (first[a.t] === q) { tx = b.x + b.vx * .25; tz = b.z + b.vz * .25 + a.s * .22; want = near < 1 ? Math.max(1.5, sp) : a.run + .5; }
      else { const o = this.side - 1, u = (a.i - (o + 1) / 2) / o; tx = u * W * 1.5 + b.x * .28 + Math.sin(F.time * .5 + a.seed * 20) * 1.2; tz = b.z * .55 + a.s * (1.5 + a.i * 2.1) + Math.cos(F.time * .4 + a.seed * 9) * 1.3; tx = clamp(tx, -W + .8, W - .8); tz = clamp(tz, -L + 3, L - 3); want = clamp(hyp(tx - x, tz - z) * .75, .4, a.run); face = [b.x - x, b.z - z]; }
      let dx = tx - x, dz = tz - z; const r = hyp(dx, dz); if (r < .22) want = 0; if (P0.foot) { const ox = x - me.x, oz = z - me.z, e = hyp(ox, oz); if (e < 1.1) { dx += ox / e * r * 1.5; dz += oz / e * r * 1.5; } if (e < .5) { p.x += ox / e * (.5 - e); p.z += oz / e * (.5 - e); } } for (const o of P) if (o !== q) { const ox = x - o.x, oz = z - o.z, e = hyp(ox, oz) || .01; if (e < .72) { p.x += ox / e * (.72 - e) * .5; p.z += oz / e * (.72 - e) * .5; } }
      const go = want > .3 ? Math.atan2(dx, dz) : face ? Math.atan2(...face) : p.yaw, t = wrap(go - p.yaw); p.yaw = wrap(p.yaw + clamp(t * 7, -6, 6) * dt); const v = want * clamp(1.2 - Math.abs(t) * .5, .15, 1); a.v += clamp(v - a.v, -7 * dt, 4.6 * dt); if (a.v < .03) a.v = 0; p.x += Math.sin(p.yaw) * a.v * dt; p.z += Math.cos(p.yaw) * a.v * dt; p.y += (height(p.x, p.z) - p.y) * Math.min(1, dt * 10); a.body.x = p.x; a.body.z = p.z; a.body.yaw = p.yaw; a.body.v = a.v; F.gait(a); F.glance(a, dt, face || a.v < .5 ? wrap(Math.atan2(b.x - x, b.z - z) - p.yaw) : 0);
      if (this.dead || a.cool > 0 || near > (a.i ? .62 : .95) || b.y > (a.i ? .95 : 1.9)) continue; const way = -a.s, gz = way * L, far = Math.abs(gz - z), R0 = () => Math.random() - .5; a.cool = .42;
      if (!a.i) { const m = P.filter(o => o.a.t === a.t && o.a.i).sort(() => R0())[0], mx = m ? m.x - x : 0, mz = m ? m.z - z : way * 8, e = hyp(mx, mz) || 1, s = clamp(e * .9, 5, 9.5); this.kick(mx / e * s, 2.4, mz / e * s, k); a.cool = 1.2; continue; }
      const crowd = P.some(o => o.a.t !== a.t && hyp(o.x - x, o.z - z) < 1.5), m = P.filter(o => o.a.t === a.t && o !== q && o.a.i).sort((p, q) => way * (q.z - p.z))[0];
      if (far < 9.5 && Math.random() < .62) { const ax = clamp(R0() * 4.4, -2.3, 2.3) - x, az = gz - z, e = hyp(ax, az), s = 9 + Math.random() * 3.5; this.kick(ax / e * s, .8 + Math.random() * 2.6, az / e * s, k); a.cool = .9; }
      else if (m && (crowd || Math.random() < .13)) { const lx = m.x + Math.sin(m.a.p.yaw) * m.a.v * .5 - x, lz = m.z + Math.cos(m.a.p.yaw) * m.a.v * .5 - z, e = hyp(lx, lz) || 1, s = clamp(e * 1.15 + 1.4, 3.5, 10.5); this.kick(lx / e * s, Math.random() < .3 ? 2 : .2, lz / e * s, k); a.cool = .8; if (Math.random() < .4) audio.voice(.7 * k, 1); }
      else { const ax = clamp(x * .6 + R0() * 3, -W + 1, W - 1) - x, az = gz - z, e = hyp(ax, az), s = a.v + 1.3; this.kick(ax / e * s, .15, az / e * s, k * .4); }
    } void MOVING;
  }
}

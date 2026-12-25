import * as THREE from 'three';
import { HAUNTS, WATER } from './terrain.js';
import { Turtle } from './turtle.js';
import { TAU, clamp, damp, lerp, smooth, wrap } from './util.js';

/* ---------- Giant turtles: old, slow and harmless. Each keeps to its own clearing. ---------- */
const FEET = [[.119, .122], [-.119, .122], [.121, -.134], [-.121, -.134]], ORDER = [.25, .75, 0, .5], SWING = .27, STRIDE = .165;
const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), V = new THREE.Vector3(), M = new THREE.Matrix4();

class Elder {
  constructor(world, sound, haunt, i) {
    this.world = world; this.sound = sound; this.haunt = haunt; this.S = haunt.size; this.size = this.S / 16; this.model = new Turtle('giant'); this.K = this.model.K; this.group = new THREE.Group(); this.group.add(this.model.root); this.group.scale.setScalar(this.S); world.scene.add(this.group); this.inv = new THREE.Matrix4();
    this.at = (i * 2.4) % TAU; const [x, z] = this.path(this.at); this.x = x; this.z = z; const n = this.path(this.at + .05); this.yaw = Math.atan2(n[1] - z, n[0] - x); this.speed = this.turn = 0; this.phase = 0; this.t = i * 7.3; this.go(['graze', 'walk', 'look', 'rest'][i % 4], 6 + i * 3); this.out = 1; this.tuck = 0; this.rise = this.state === 'rest' ? 0 : 1; this.lift = this.look = this.gape = this.lids = 0; this.wink = 2 + i; this.stir = 0; this.sway = 0; this.tug = 0; this.fast = 0;
    this.feet = FEET.map(([a, b], k) => { const at = this.home(a, b, new THREE.Vector3()); return { at, from: at.clone(), to: at.clone(), q: 1, was: ORDER[k], local: new THREE.Vector3() }; }); this.p = [0, 1, 2].map(() => new THREE.Vector3()); this.r = [0, 0, 0]; this.c = new Float32Array(3); this.y = new Float32Array(1); this.rings = 0; this.head = new THREE.Vector3(); this.settle(0); this.pose(0);
  }
  dispose() { this.world.scene.remove(this.group); this.model.dispose(); }
  path(a) { const h = this.haunt, u = Math.cos(a) * h.a, v = Math.sin(a) * h.b, c = Math.cos(h.yaw), s = Math.sin(h.yaw); return [h.x + u * c - v * s, h.z + u * s + v * c]; }
  go(state, long) { this.state = state; this.clock = 0; this.long = long; }
  // Where a foot stands under the body: `a` to its left, `b` ahead, in lengths of the model.
  home(a, b, out, ahead = 0) { const c = Math.cos(this.yaw), s = Math.sin(this.yaw), f = b * this.S + ahead, l = a * this.S; out.set(this.x + c * f + s * l, 0, this.z + s * f - c * l); out.y = this.world.terrain.height(out.x, out.z); return out; }
  // How near the python is to its shell, counting every part of the body, and how near the head is.
  sense() { const p = this.world.python, c = p.c; let d = 99; if (Math.hypot(p.pos.x - this.x, p.pos.z - this.z) < p.length + 9) for (let i = 0; i <= p.rings; i += 3) d = Math.min(d, Math.hypot(c[i * 3] - this.x, c[i * 3 + 2] - this.z) - p.r[i]); return d - .2 * this.S; }
  update(dt, snake) {
    this.t += dt; this.clock += dt; const near = this.sense(), head = Math.hypot(snake.x - this.x, snake.z - this.z) - .2 * this.S, face = wrap(Math.atan2(snake.z - this.z, snake.x - this.x) - this.yaw), hide = near < 2.1 + 1.5 * Math.min(1, snake.noise) || head < 2.6 + 2.4 * Math.min(1, snake.noise); let pace = 0, out = 1, tuck = 0, rise = 1, lift = .15, look = 0, gape = 0, shut = 0;
    if (this.state !== 'hide' && hide && !(snake.high > .5)) { this.go('hide', 5 + Math.random() * 4); this.sound.sigh(this.head.x, this.head.z); this.fast = 1; }
    if (this.state === 'hide') { // down with a thump and a long breath out, and there it stays until all is quiet
      out = 0; tuck = 1; rise = 0; lift = 0; if (near < 4.5 || head < 6.5) this.clock = Math.min(this.clock, 1.2); if (!this.fell && this.rise < .12) { this.fell = true; this.sound.tread(this.x, this.z, 1); } if (this.clock > this.long) { this.go('peer', 5 + Math.random() * 3); this.fell = false; this.fast = 0; }
    } else if (this.state === 'peer') { // first the head comes out a little, looks about, then the legs
      const q = this.clock / this.long; out = lerp(.25, .85, smooth(.05, .8, q)); tuck = smooth(.75, .35, q); rise = 0; lift = .25 * smooth(.3, .9, q); look = .5 * Math.sin(this.clock * .9) * smooth(.15, .4, q); if (q > 1) this.go('look', 5);
    } else if (this.state === 'walk') { pace = near < 3.6 ? 0 : .42; look = clamp(this.turn * .9, -.35, .35); lift = .12 + .08 * Math.sin(this.t * .7); if (this.clock > this.long) this.go('graze', 12 + Math.random() * 14);
    } else if (this.state === 'graze') { // the neck goes down, the beak takes hold, a tug, then it chews
      const q = this.clock % 5.2; lift = lerp(-.96, -.55, smooth(3.0, 3.6, q) * smooth(5.2, 4.6, q)); look = .32 * Math.sin(Math.floor(this.clock / 5.2) * 2.4 + .6); gape = q < 2.4 ? .75 * Math.max(0, Math.sin(q * 2.62)) : .30 * Math.max(0, Math.sin(q * 7)); this.tug = q > .7 && q < 1.2 ? Math.sin((q - .7) / .5 * Math.PI) : 0; if (this.clock > this.long) this.go(Math.random() < .5 ? 'look' : 'walk', 7 + Math.random() * 16);
    } else if (this.state === 'look') { lift = .85 + .08 * Math.sin(this.t * .5); look = Math.abs(face) < 2 && head < 16 ? clamp(face, -.9, .9) : .6 * Math.sin(this.t * .37); if (this.clock > this.long) { const r = Math.random(); this.go(r < .55 ? 'walk' : r < .75 ? 'rest' : 'graze', 14 + Math.random() * 18); }
    } else { rise = 0; out = .92; lift = -.25; look = .12 * Math.sin(this.t * .1); tuck = .10; shut = smooth(2, 5, this.clock); if (this.clock > this.long || head < 11) { shut = 0; if (this.clock > this.long + 1.5 || head < 11) this.go('look', 6 + Math.random() * 4); } }
    if (this.state !== 'graze') this.tug = 0; const quick = this.fast ? 9 : 1.6; this.out = damp(this.out, out, quick, dt); this.tuck = damp(this.tuck, tuck, this.fast ? 7 : 1.5, dt); this.rise = damp(this.rise, rise, this.fast ? 5.5 : 1.1, dt); this.lift = damp(this.lift, lift, this.fast ? 6 : 1.9, dt); this.look = damp(this.look, look, this.fast ? 6 : 1.7, dt); this.gape = damp(this.gape, gape, 14, dt);
    this.wink -= dt; if (this.wink < -.13) this.wink = 3 + Math.random() * 6; this.lids = damp(this.lids, Math.max(shut, this.wink < 0 ? 1 : 0, this.tuck > .8 ? .4 : 0), shut ? 2 : 20, dt);
    if (this.rise < .86) pace = 0; this.speed = damp(this.speed, pace, pace ? 1.2 : 3, dt); if (this.speed > .004) this.walk(dt); else this.speed = 0; this.settle(dt); this.pose(dt);
  }
  walk(dt) { // round its own worn path, steering for a point a little ahead on it
    let [x, z] = this.path(this.at); for (let i = 0; i < 8 && Math.hypot(x - this.x, z - this.z) < 1.5; i++) { this.at += .04; [x, z] = this.path(this.at); } const e = wrap(Math.atan2(z - this.z, x - this.x) - this.yaw); this.turn = damp(this.turn, clamp(e * .8, -.24, .24), 2, dt); this.yaw = wrap(this.yaw + this.turn * dt * this.speed / .42); this.x += Math.cos(this.yaw) * this.speed * dt; this.z += Math.sin(this.yaw) * this.speed * dt; this.phase += this.speed * dt / (STRIDE * this.S);
  }
  // Every foot stands still on the ground until it is its turn to be carried forward.
  settle(dt) {
    const T = this.world.terrain, time = SWING * STRIDE * this.S / .42; let up = 0, tip = 0, lean = 0; this.feet.forEach((f, i) => {
      const [a, b] = FEET[i], q = (this.phase + ORDER[i]) % 1; if (this.speed > .02 && q < f.was - .5) { f.from.copy(f.at); f.q = 0; } f.was = q;
      if (f.q < 1) { f.q = Math.min(1, f.q + dt / time); this.home(a, b, f.to, STRIDE * this.S * (.5 * (1 - SWING) + SWING * (1 - f.q)) * this.speed / .42); const k = smooth(0, 1, f.q); f.at.lerpVectors(f.from, f.to, k); f.at.y = lerp(f.from.y, f.to.y, k); if (f.q >= 1) { f.at.y = T.height(f.at.x, f.at.z); this.landed = i; if (i > 1) this.sound.tread(f.at.x, f.at.z, .3); } }
      const g = i > 1 ? -1 : 1; up += f.at.y / 4; tip += g * f.at.y / 4; lean += (i % 2 ? -1 : 1) * f.at.y / 4; });
    // The shell lies the way the ground does, and never lower than what is under its middle.
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw); let bed = up; for (const [a, b] of [[0, 0], [0, .11], [0, -.11], [.08, 0], [-.08, 0]]) bed = Math.max(bed, T.height(this.x + c * b * this.S + s * a * this.S, this.z + s * b * this.S - c * a * this.S) - b / .128 * tip - a / .120 * lean); const k = dt ? 1 - Math.exp(-dt * 5) : 1; this.gy = lerp(this.gy ?? 0, lerp(bed, lerp(up, bed, .5), this.rise), k); this.tip = lerp(this.tip || 0, tip / (.128 * this.S), k); this.lean = lerp(this.lean || 0, lean / (.120 * this.S), k);
    Z.set(c, this.tip, s).normalize(); X.set(s, this.lean, -c).addScaledVector(Z, -(s * Z.x + this.lean * Z.y - c * Z.z)).normalize(); Y.crossVectors(Z, X); M.makeBasis(X, Y, Z); this.group.quaternion.setFromRotationMatrix(M); this.group.position.set(this.x, this.gy, this.z); this.group.updateMatrixWorld(true); this.inv.copy(this.group.matrixWorld).invert();
  }
  pose(dt) {
    const go = this.speed / .42, a = this.phase * TAU; for (const f of this.feet) { f.local.copy(f.at).applyMatrix4(this.inv); f.local.y += .0135 + (f.q < 1 ? Math.sin(f.q * Math.PI) * .030 : 0); } const breath = Math.sin(this.t * 1.1) * .0012;
    this.model.pose({ out: clamp(this.out - this.tug * .05 + go * .015 * Math.sin(a * 2), 0, 1), look: this.look, lift: this.lift, rock: Math.sin(a + .6) * .020 * go, rise: this.rise + breath * 8 + Math.sin(a * 2) * .035 * go, feet: this.feet.map((f) => f.local), gape: this.gape, shut: this.lids, wag: this.t * .8 + a, tuck: this.tuck });
    const e = this.model.bones[3].matrix.elements; this.head.set(e[12] + e[8] * .19, e[13] + e[9] * .19, e[14] + e[10] * .19).applyMatrix4(this.group.matrixWorld);
    this.shellY = lerp(-.020, .053, this.rise); this.p[0].set(0, this.shellY + .10, .05).applyMatrix4(this.group.matrixWorld); this.p[1].set(0, this.shellY + .10, -.06).applyMatrix4(this.group.matrixWorld); this.p[2].copy(this.head); this.r[0] = this.r[1] = .165 * this.S; this.r[2] = .05 * this.S; this.c[0] = this.x; this.c[1] = this.y[0] = this.p[0].y; this.c[2] = this.z;
  }
  get grounded() { return true; }
  get hug() { return 1.35; } // steep sides: the python lies closer against them
  axis() { return this.gy; }
  // How high its shell, or the legs folded in front of it, stand at a point; -99 beside it.
  crown(x, z) {
    const dx = x - this.x, dz = z - this.z, S = this.S; if (dx * dx + dz * dz > .1 * S * S) return -99; const K = this.K, c = Math.cos(this.yaw), s = Math.sin(this.yaw), b = (dx * c + dz * s) / S, a = (dx * s - dz * c) / S, q = Math.hypot(a / K.a, b / (b > 0 ? K.f : K.b)); let h = q < 1.06 ? this.shellY + K.y + K.knob * .35 + Math.max(.012, K.h * Math.sqrt(Math.max(0, 1 - q ** K.p))) : -99;
    if (this.tuck > .5) for (const e of [1, -1]) { const d = Math.hypot(a - e * .066, b - .185); if (d < .05) h = Math.max(h, .035 + .045 * Math.sqrt(1 - (d / .05) ** 2)); } return h < -90 ? -99 : this.gy + (h + a * this.lean + b * this.tip) * S;
  }
  // Distance to its hide, for everyone who has to go round it. For the python near by, the shell is a hill it may climb; only the head and neck are not.
  near(x, z) {
    const dx = x - this.x, dz = z - this.z, S = this.S; if (Math.abs(dx) + Math.abs(dz) > 12) return 9; const P = this.world.python, own = P.y && !P.high && Math.abs(x - P.pos.x) + Math.abs(z - P.pos.z) < 5, c = Math.cos(this.yaw), s = Math.sin(this.yaw), b = (dx * c + dz * s) / S, a = (dx * s - dz * c) / S; let d = 9; if (!own) { const l = Math.hypot(a, b) || 1e-4, q = Math.hypot(a / .185, b / .225); d = Math.min(d, (l - l / Math.max(q, 1e-3)) * S); }
    if (this.out > .35) { const ex = this.head.x - this.x, ez = this.head.z - this.z, f = clamp((dx * ex + dz * ez) / (ex * ex + ez * ez + 1e-6), .6, 1.1); d = Math.min(d, Math.hypot(dx - ex * f, dz - ez * f) - .036 * S); } return Math.min(9, d);
  }
}

export class Elders {
  constructor(world, sound) {
    this.world = world; this.all = HAUNTS.map((h, i) => new Elder(world, sound, h, i)); this.reach = world.tier ? 74 : 60; const T = world.terrain, others = T.guest; this.others = others; T.guest = (x, z) => { let d = others ? others(x, z) : 9; for (const e of this.all) if (d > -1) d = Math.min(d, e.near(x, z)); return d; }; this.settle();
  }
  dispose() { this.all.forEach((e) => e.dispose()); this.world.terrain.guest = null; }
  // How near the closest one is to the python's head.
  get near() { const p = this.world.python.pos; return this.all.reduce((d, e) => Math.min(d, Math.hypot(e.x - p.x, e.z - p.z)), 99); }
  // After the crocodiles have had their say: those within reach are ground too, and the camera and the water keep clear of the nearest.
  settle() {
    const w = this.world, p = w.python, h = p.pos, T = w.terrain, cam = w.camera.position, g = w.guest; let near = g ? Math.hypot(g.x - h.x, g.z - h.z) : 99;
    for (const e of this.all) { const d = Math.hypot(e.x - h.x, e.z - h.z); e.group.visible = Math.hypot(e.x - cam.x, e.z - cam.z) < this.reach; if (d < 12 + p.length) { let q = 1e9; for (let i = 0; i <= p.rings; i += 4) q = Math.min(q, Math.abs(p.c[i * 3] - e.x) + Math.abs(p.c[i * 3 + 2] - e.z)); e.gap = q - .6 * e.S - 4; if (e.gap < 0) T.backs?.push(e); } if (d < near && d < 30) { near = d; w.guest = e; } }
  }
  update(dt, snake) { const h = this.world.python.pos; for (const e of this.all) if (Math.hypot(e.x - h.x, e.z - h.z) < 58) e.update(dt, snake); this.settle(); }
}

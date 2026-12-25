import * as THREE from 'three';
import { WATER, poolDistance } from './terrain.js';
import { Turtle, dryness } from './turtle.js';
import { clamp, lerp, smooth, wrap } from './util.js';

/* ---------- Turtles that sun themselves on half-sunk logs ---------- */
const SPOT = -.45, TOP = .2, ROUND = .125, OFF = -.03; // a flat stretch of the log model, how high its back is there and how thick it is
const N = new THREE.Vector3(), F = new THREE.Vector3(), R = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
const turnTo = (a, b, k) => a + wrap(b - a) * k;

class Basker {
  constructor(world, sound, log, size) {
    this.world = world; this.sound = sound; this.size = size; const T = world.terrain, s = log.scale, c = Math.cos(log.turn), z = Math.sin(log.turn); this.model = new Turtle(); this.group = new THREE.Group(); this.group.add(this.model.root); this.group.scale.setScalar(size); world.scene.add(this.group);
    this.round = ROUND * s; this.x = log.x + c * SPOT * s + z * OFF * s; this.z = log.z - z * SPOT * s + c * OFF * s; this.axis = log.level + (TOP - ROUND) * s; this.along = Math.atan2(-z, c); if (Math.random() < .5) this.along += Math.PI;
    // It goes in on the side where the water is deeper.
    const deep = (e) => { let d = 0; for (const q of [.8, 1.4, 2, 2.6]) d += Math.min(0, T.groundHeight(this.x + z * e * q, this.z + c * e * q) - WATER); return d; }, e = deep(1) < deep(-1) ? 1 : -1; this.side = [z * e, c * e]; this.out = Math.atan2(c * e, z * e); this.wet = deep(e) / 4;
    this.pos = new THREE.Vector3(); this.do = 'bask'; this.t = Math.random() * 9; this.clock = 0; this.dry = 1; this.arc = 0; this.yaw = this.along; this.stride = 0; this.stretch = 1; this.look = this.gaze = 0; this.fear = 0; this.swim = this.walk = 0; this.tilt = 0;
  }
  dispose() { this.world.scene.remove(this.group); this.model.dispose(); }
  wild(x, z) { const d = this.world.terrain.groundHeight(x, z) - WATER; return d < -.42 && (z > 45 || poolDistance(x, z) > -2.6) && Math.abs((x - this.x) * this.side[0] + (z - this.z) * this.side[1]) > .75; }
  // Somewhere in the water near its log, on its own side of it.
  water(from) { let best = null, score = -1e9; for (let i = 0; i < 26; i++) { const a = this.out + (Math.random() - .5) * 2.6, d = 1.3 + Math.random() * 3.6, x = this.x + Math.cos(a) * d, z = this.z + Math.sin(a) * d; if (!this.wild(x, z)) continue; const s = (from ? Math.hypot(x - from.x, z - from.z) : 0) + Math.random(); if (s > score) { score = s; best = [x, z]; } } return best || [this.x + this.side[0] * 1.6, this.z + this.side[1] * 1.6]; }
  // Set down on the curve of the log: `arc` 0 is its back, about 1.7 the waterline.
  lie(up) { const c = Math.cos(this.arc), s = Math.sin(this.arc), r = this.round + up * this.size; N.set(this.side[0] * s, c, this.side[1] * s); this.pos.set(this.x + this.side[0] * s * r, this.axis + c * r, this.z + this.side[1] * s * r); F.set(Math.cos(this.yaw), 0, Math.sin(this.yaw)); F.addScaledVector(N, -F.dot(N)); if (F.lengthSq() < .02) F.set(-this.side[0] * .1, 1, -this.side[1] * .1).addScaledVector(N, -N.y); F.normalize(); }
  update(dt, snake) {
    const T = this.world.terrain, far = Math.hypot(this.x - snake.x, this.z - snake.z); this.group.visible = far < 44; if (!this.group.visible) { if (far > 60) { this.do = 'bask'; this.arc = 0; this.yaw = this.along; this.dry = 1; this.fear = 0; } return; }
    this.t += dt; this.clock += dt; const near = Math.hypot(this.pos.x - snake.x, this.pos.z - snake.z), ease = (v, to, k) => lerp(v, to, 1 - Math.exp(-dt * k)), sense = 4.6 + 3.2 * Math.min(1, snake.noise); let out = 1, lift = 0, walk = 0, swim = 0, splay = 0;
    if (this.do === 'bask') {
      // Neck stretched to the light; when something nears it draws in, waits a moment, then goes.
      const wary = near < sense + 3.4; this.fear = clamp(this.fear + dt * (near < sense ? 2.6 : wary ? .12 : -.3)); if (wary && this.fear < .8) this.fear = Math.max(this.fear, .1); this.arc = ease(this.arc, 0, 6); this.yaw = turnTo(this.yaw, this.along, 1 - Math.exp(-dt * 2)); splay = 1; out = this.fear > .1 ? lerp(.8, .5, smooth(.1, .7, this.fear)) : .94 + .06 * Math.sin(this.t * .4); lift = this.fear > .1 ? .35 : .75 + .2 * Math.sin(this.t * .31);
      if (wary) this.gaze = clamp(wrap(Math.atan2(snake.z - this.pos.z, snake.x - this.pos.x) - this.yaw), -1, 1) * -1; else if (Math.random() < dt * .35) this.gaze = (Math.random() - .5) * 1.5; this.dry = Math.min(1, this.dry + dt / 45); this.lie(-.020); if (this.fear >= 1) this.go('bolt');
    } else if (this.do === 'bolt') {
      const q = this.clock; walk = 1; this.yaw = turnTo(this.yaw, this.out, 1 - Math.exp(-dt * 13)); this.stride += dt * 26; this.gaze = 0; if (q > .16) this.arc += dt * (1.2 + (q - .16) * 9); this.lie(lerp(-.012, .004, smooth(.1, .3, q))); if (this.arc > 1.15) { this.vel = F.clone().multiplyScalar(1.9); this.go('fall'); }
    } else if (this.do === 'fall') {
      this.vel.y -= 9.8 * dt; this.pos.addScaledVector(this.vel, dt); F.copy(this.vel).normalize(); N.set(0, 1, 0).addScaledVector(F, -F.y).normalize(); walk = .4; this.stride += dt * 20;
      if (this.pos.y < WATER - .03) { const w = this.world; w.water.splash(this.pos.x, this.pos.z, .62, this.out); this.sound.plop(this.pos.x, this.pos.z); for (let i = 0; i < 9 && this.z < 0; i++) w.pool.bubble(this.pos.x + (Math.random() - .5) * .4, WATER - .1 - Math.random() * .5, this.pos.z + (Math.random() - .5) * .4, .015 + Math.random() * .04); this.goal = this.water(snake); this.speed = 1.7; this.yaw = this.out; this.tilt = Math.asin(clamp(F.y, -.9, .9)); this.dry = 0; this.calm = 0; this.go('swim'); }
    } else if (this.do === 'swim' || this.do === 'home') {
      // Down and away with strong strokes; later only the head breaks the surface, watching.
      const home = this.do === 'home', gx = home ? this.x + this.side[0] * (this.round + .62) : this.goal[0], gz = home ? this.z + this.side[1] * (this.round + .62) : this.goal[1], d = Math.hypot(gx - this.pos.x, gz - this.pos.z), scared = near < 3.6; this.calm = near > 10 ? (this.calm || 0) + dt : 0; swim = 1; this.gaze = clamp(this.turn || 0, -.6, .6) * -.6;
      if (scared && this.clock > .7) { this.goal = this.water(snake); this.speed = Math.max(this.speed, 1.6); this.clock = 0; if (home) this.go('swim'); } else if (d < .3) { if (home) { this.go('climb'); this.arc = 1.62; this.from = this.pos.clone(); } else if (this.clock > 5) { this.goal = this.water(); this.clock = 0; } } if (!home && this.calm > 12) this.go('home');
      const want = Math.atan2(gz - this.pos.z, gx - this.pos.x), pace = scared ? 1.7 : d < .3 ? .04 : .42; this.speed = ease(this.speed || 0, pace, scared ? 5 : 1.4); this.turn = wrap(want - this.yaw); if (d > .3) this.yaw += clamp(this.turn * 2.4, -1, 1) * dt * (scared ? 4.5 : 1.7); this.pos.x += Math.cos(this.yaw) * this.speed * dt; this.pos.z += Math.sin(this.yaw) * this.speed * dt;
      const bed = T.groundHeight(this.pos.x, this.pos.z), peek = !scared && this.clock > 2.2 && (home || this.calm > 3) ? 1 : 0, level = Math.max(bed + .02, peek ? WATER - .125 * this.size : Math.max(WATER - .75, bed + .12)), was = this.pos.y; this.pos.y = ease(this.pos.y, level, scared ? 2.6 : 1.1); this.tilt = ease(this.tilt, clamp((this.pos.y - was) / Math.max(dt, .001) * .7 + .20 * peek, -.6, .5), 4); lift = peek ? 1 : .1; this.stride += dt * (2.2 + this.speed * 5.2);
      if (this.pos.y < WATER - .3 && this.z < 0 && Math.random() < dt * 1.3) this.world.pool.bubble(this.pos.x, this.pos.y + .12, this.pos.z, .012 + Math.random() * .02); if (peek && Math.random() < dt * .8) this.world.water.ripple(this.pos.x, this.pos.z, .25);
      F.set(Math.cos(this.yaw) * Math.cos(this.tilt), Math.sin(this.tilt), Math.sin(this.yaw) * Math.cos(this.tilt)); N.set(0, 1, 0).addScaledVector(F, -F.y).normalize();
    } else if (this.do === 'climb') {
      // Up the side in heaves, slipping back a little between them, then round to lie along the log.
      if (near < sense + 1) { this.go('bolt'); this.fear = 1; } const q = this.clock, beat = .5 + .5 * Math.sin(q * 5.2); walk = 1; this.stride += dt * (3 + 5 * beat); this.arc = Math.max(0, this.arc - dt * lerp(-.06, .86, beat)); this.yaw = turnTo(this.yaw, this.arc > .12 ? this.out + Math.PI : this.along, 1 - Math.exp(-dt * (this.arc > .12 ? 5 : 1.6))); lift = .5; this.lie(.004); const k = smooth(0, .7, q); if (k < 1) this.pos.lerpVectors(this.from, this.pos.clone(), k); if (this.arc < .02 && Math.abs(wrap(this.yaw - this.along)) < .12) { this.fear = 0; this.go('bask'); }
    }
    this.stretch = ease(this.stretch, out, this.fear > .1 ? 12 : 1.6); this.swim = ease(this.swim, swim, 9); this.walk = ease(this.walk, walk, 12); this.look = ease(this.look, this.gaze, this.do === 'bask' ? 2.4 : 5); this.lifted = ease(this.lifted || 0, lift, 3); this.spread = ease(this.spread || 0, splay, 2.5);
    R.crossVectors(N, F).normalize(); M.makeBasis(R, N, F); Q.setFromRotationMatrix(M); if (this.do === 'swim' || this.do === 'climb') this.group.quaternion.slerp(Q, 1 - Math.exp(-dt * 11)); else this.group.quaternion.copy(Q); this.group.position.copy(this.pos);
    this.model.pose({ t: this.t, out: this.stretch, look: this.look, lift: this.lifted, stride: this.stride, walk: this.walk * (1 - this.swim), swim: this.swim, splay: this.spread * (1 - this.swim), round: this.round / this.size, shut: this.blink(dt), wag: this.t * .9, tuck: 0 + (1 - this.stretch) * .8 });
  }
  go(state) { this.do = state; this.clock = 0; }
  // Heavy lids: a blink now and then, and long slow ones in the sun.
  blink(dt) { this.wink = (this.wink ?? 3) - dt; if (this.wink < 0) { this.wink = 2.5 + Math.random() * 6; this.closed = this.do === 'bask' && this.fear < .05 && Math.random() < .5 ? 2.2 : .16; } this.closed = (this.closed || 0) - dt; return this.lids = lerp(this.lids || 0, this.closed > 0 ? 1 : 0, 1 - Math.exp(-dt * (this.closed > 1 ? 4 : 18))); }
}

// One by the clear pool, and one or two in the swamp.
export class Baskers {
  constructor(world, sound) { const logs = world.terrain.baskers; this.all = logs.map((l, i) => new Basker(world, sound, l, 1.5 - i * .12)); }
  update(dt, snake) { let best = null, d = 1e9; for (const b of this.all) { b.update(dt, snake); const q = Math.hypot(b.pos.x - snake.x, b.pos.z - snake.z); if (q < d) { d = q; best = b; } } this.near = best?.do === 'bask' ? d : 99; if (best) dryness.value = best.dry; }
  dispose() { this.all.forEach((b) => b.dispose()); }
}

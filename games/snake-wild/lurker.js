import * as THREE from 'three';
import { Crocodile } from './crocodile.js';
import { POOL } from './shading.js';
import { WATER, poolDistance, streamDistance } from './terrain.js';
import { TAU, clamp, damp, lerp, noise, smooth, wrap } from './util.js';

// The crocodile of the clear pool: what it notices, what it wants, and how much warning it gives.
const FLOATING = WATER - .36, ARRIVE = 60, WARN = 2.4, COOL = 14;
const J1 = 12; // tail tip
const view = new THREE.Frustum(), project = new THREE.Matrix4(), ball = new THREE.Sphere();

export class Lurker {
  constructor(world, sound, tell) {
    this.world = world; this.terrain = world.terrain; this.sound = sound; this.tell = tell; this.croc = new Crocodile(world.scene, world.terrain, world.tier > 1); this.state = 'away'; this.t = 0; this.time = 0; this.aware = 0; this.cool = 0; this.solid = 0; this.bank = this.site(); this.sun = 45 + Math.random() * 25; this.side = 1;
    this.terrain.guest = this.near; world.guest = this.croc; world.renderer.compileAsync?.(this.croc.group, world.camera, world.scene)?.catch?.(() => {});
  }
  dispose() { this.terrain.guest = this.world.guest = null; this.croc.dispose(); }
  // Where it can come ashore: a lane from the shallows, along the bank and back in again, clear of roots, stones and trees.
  site() {
    const T = this.terrain, at = (a, q) => { let r = POOL.r; for (let i = 0; i < 8; i++) r += (q - poolDistance(POOL.x + Math.cos(a) * r, POOL.z + Math.sin(a) * r)) * .8; return [POOL.x + Math.cos(a) * r, POOL.z + Math.sin(a) * r]; }; let best = null, score = -1e9;
    const LANE = [[-1.15, -2.7], [-.90, -1.5], [-.66, -.3], [-.42, .75], [-.18, 1.45], [.06, 1.65], [.30, 1.45], [.54, .7], [.78, -.4], [1.02, -1.7], [1.2, -2.8]];
    for (let k = 0; k < 48; k++) for (const d of [1, -1]) {
      const a = k / 48 * TAU, lane = LANE.map(([b, q]) => at(a + b * d, q)); let room = 9, steep = 0; for (let i = 0; i < lane.length; i++) { const p = lane[i], n = lane[Math.min(i + 1, lane.length - 1)]; for (let e = 0; e < 3; e++) { const x = lerp(p[0], n[0], e / 3), z = lerp(p[1], n[1], e / 3); room = Math.min(room, T.still(x, z), streamDistance(x, z) + .2); if (i > 2 && i < 7) steep = Math.max(steep, Math.abs(T.height(x, z) - T.height(lane[5][0], lane[5][1]))); } }
      const s = Math.min(room, 1.2) - steep * .8; if (s > score) { score = s; best = { lane, stop: 5, room, steep }; }
    }
    return best.room > .62 ? best : null;
  }
  // How far a point is from its hide. It only counts for a python at about the same depth.
  near = (x, z) => {
    if (this.solid < .02) return 9; const c = this.croc, p = c.p; if (Math.abs(x - c.x) > 6 || Math.abs(z - c.z) > 6) return 9; let d = 9; const from = this.biting ? 2 : 0;
    for (let i = from; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], ex = b.x - a.x, ez = b.z - a.z, t = clamp(((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez + 1e-6)), q = Math.hypot(x - a.x - ex * t, z - a.z - ez * t) - lerp(c.r[i], c.r[i + 1], t) * 1.05; if (q < d) d = q; }
    return Math.min(9, d + (1 - this.solid) * 1.4);
  };
  get biting() { return this.state === 'lunge' || this.state === 'hold'; }
  get angry() { return this.state === 'stalk' || this.state === 'lunge'; }
  get asleep() { return this.state === 'away' || this.state === 'bask' || this.state === 'haul' || this.cool > 9; } // the pool is safe to hide in
  seen(x, y, z, r = 3) { const c = this.world.camera; view.setFromProjectionMatrix(project.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse)); return view.intersectsSphere(ball.set(ball.center.set(x, y, z), r)); }
  go(state, t = 0) { this.state = state; this.t = 0; this.long = t; this.step = 0; }
  // Nearest ring of the python to a point, no further off in depth than it could touch.
  body(x, z, y, deep = 1) { const p = this.world.python, c = p.c; let d = 9, at = -1; for (let i = 0; i <= p.rings; i += 2) { const q = Math.hypot(c[i * 3] - x, c[i * 3 + 2] - z) - p.r[i]; if (q < d && Math.abs(c[i * 3 + 1] - y) < deep) { d = q; at = i; } } this.at = at; return d; }
  swim(dt, want, speed, agility, room = -2.1) {
    const c = this.croc; let limit = speed; const q = poolDistance(c.x, c.z), home = Math.atan2(POOL.z - c.z, POOL.x - c.x); if (q > room - 1.4 && Math.cos(want - home) < .2) want = wrap(home + clamp(wrap(want - home), -1.2, 1.2) * (1 - smooth(room - 1.4, room, q) * .6));
    if (!this.biting) { const h = c.head, a = c.yaws[0]; const e = Math.min(this.body(h.x + Math.cos(a) * .5, h.z + Math.sin(a) * .5, h.y), this.body(h.x + Math.cos(a) * 1.3, h.z + Math.sin(a) * 1.3, h.y) + .2); if (e < .7) { limit *= smooth(.05, .7, e); if (!this.angry && e < .3) { limit = -.35; want = c.yaw + this.side * .8; } } }
    const turn = clamp(wrap(want - c.yaw) * 2.2, -1, 1) * agility; c.turn = damp(c.turn, turn, 4, dt); c.speed = damp(c.speed, limit * (1 - .55 * smooth(.5, 2, Math.abs(wrap(want - c.yaw)))), limit > c.speed ? (this.state === 'lunge' ? 9 : 1.4) : 2.2, dt); c.stand = 0;
    if (q > room && !this.biting) { c.x += Math.cos(home) * Math.min(q - room, dt * .9); c.z += Math.sin(home) * Math.min(q - room, dt * .9); }
  }
  // Along the lane on foot, or through the shallows at either end of it. It will not tread on a snake in its way: it waits, or backs off.
  follow(dt, to, speed) {
    const L = this.bank.lane, c = this.croc, p = L[Math.min(this.step, L.length - 1)], d = Math.hypot(p[0] - c.x, p[1] - c.z); if (d < .75 && this.step < to) this.step++; const want = Math.atan2(p[1] - c.z, p[0] - c.x), off = wrap(want - c.yaw), h = c.head, a = c.yaws[0], s = Math.sign(off), ox = -Math.sin(c.yaw) * s, oz = Math.cos(c.yaw) * s;
    const clear = smooth(.1, .8, this.body(h.x + Math.cos(a) * .7, h.z + Math.sin(a) * .7, h.y)); let beside = 9; for (const i of [0, 1, 2]) { const q = c.p[i], w = c.r[i] + .25; beside = Math.min(beside, this.body(q.x + ox * w, q.z + oz * w, q.y) - .05); } for (const i of [4, 6, 8, 10]) { const q = c.p[i], w = c.r[i] + .2; beside = Math.min(beside, this.body(q.x - ox * w, q.z - oz * w, q.y) - .05); } this.shut = Math.min(clear, smooth(0, .4, beside));
    let flank = 9; for (const i of [1, 2, 3, 4]) flank = Math.min(flank, this.body(c.p[i].x, c.p[i].z, c.p[i].y) - c.r[i]); const back = clear < .2 && this.body(c.p[J1].x - Math.cos(c.yaws[J1 - 1]) * .4, c.p[J1].z - Math.sin(c.yaws[J1 - 1]) * .4, c.p[J1].y) > .3;
    c.turn = damp(c.turn, clamp(off * 1.8, -.75, .75) * (.25 + .75 * clear) * smooth(0, .4, beside), 9, dt); c.speed = damp(c.speed, back ? -.35 : speed * clear * smooth(-.12, .12, flank) * (1 - .7 * smooth(.6, 1.6, Math.abs(off))), 4, dt); return this.step >= to && d < .75;
  }
  update(dt, threat, over) {
    const c = this.croc, T = this.terrain, p = this.world.python, h = p.pos; this.time += dt; this.t += dt; this.cool = Math.max(0, this.cool - dt);
    const away = Math.hypot(h.x - POOL.x, h.z - POOL.z); if (this.state === 'away') { this.solid = 0; if (this.time > ARRIVE && !over && away > POOL.r + 3 && (away > 36 || !this.seen(POOL.x, WATER, POOL.z, POOL.r + 1))) this.arrive(); return; }
    c.group.visible = Math.hypot(c.x - this.world.camera.position.x, c.z - this.world.camera.position.z) < 46; const head = c.head, dx = h.x - head.x, dz = h.z - head.z, far = Math.hypot(dx, dz), wet = poolDistance(h.x, h.z) < -.35, deep = p.y[0];
    // Noise and closeness wake its interest; lying still or creeping lets it fade. Asleep in the sun it notices half as much.
    const lazy = this.state === 'bask' || this.state === 'haul' ? .45 : 1; if (wet && !over && this.cool <= 0 && !this.biting) this.aware = clamp(this.aware + dt * lazy * (threat.noise > .37 ? threat.noise * .36 * (1.25 - Math.min(1, far / 12)) : -.12)); else if (this.state !== 'stalk') this.aware = Math.max(0, this.aware - dt * .25);
    if (!this.met && c.group.visible && away < 17 && this.seen(c.x, c.p[3].y, c.z, 1)) { this.met = true; this.tell('croc', 'seen'); }
    const near = this.state === 'float' || this.state === 'sink'; let look = 0, nod = 0, gape = 0, goal = FLOATING; c.shake = 0; c.thrash = 0;
    if (near) {
      if (this.aware >= 1) this.stalk(); else {
        const low = this.state === 'sink', drift = Math.max(0, noise(this.time * .09, 4) - .42) * 3.2; if (this.t < .1 || (this.hop -= dt) <= 0) { this.hop = 7 + Math.random() * 6; const a = Math.random() * TAU, r = Math.random() * 2.4; this.x = POOL.x + Math.cos(a) * r; this.z = POOL.z + Math.sin(a) * r; }
        const want = Math.atan2(this.z - c.z, this.x - c.x), there = Math.hypot(this.x - c.x, this.z - c.z) < .9; this.swim(dt, there ? c.yaw : want, there ? 0 : low ? .5 : .35 + drift * .5, .55); goal = low ? T.groundHeight(c.x, c.z) + .1 : FLOATING; if (this.aware > .35) look = clamp(wrap(Math.atan2(dz, dx) - c.yaw), -.6, .6) * smooth(.35, .8, this.aware);
        if (low && this.t > .5 && Math.random() < dt * .5) this.world.pool.bubble(head.x, head.y + .1, head.z, .02 + Math.random() * .03);
        if (this.t > this.long) { if (!low && this.time > this.sun && this.bank && !wet && this.free()) { this.go('haul'); } else this.go(low ? 'float' : 'sink', low ? 16 + Math.random() * 12 : 10 + Math.random() * 8); }
      }
    } else if (this.state === 'haul') {
      c.stand = smooth(.1, .5, c.p[2].y - (WATER - .1)); if (this.aware >= 1 && this.step < 3) this.stalk(); else if (this.follow(dt, this.bank.stop, this.step > 2 ? .85 : .8)) this.go('bask', 36 + Math.random() * 22); else if (this.t > 45) { this.sun = this.time + 40; this.go('leave'); }
    } else if (this.state === 'bask') {
      c.speed = damp(c.speed, 0, 4, dt); c.turn = damp(c.turn, 0, 4, dt); c.stand = 0; const face = wrap(Math.atan2(dz, dx) - c.yaw), close = far < 5.2 + p.headLength && !over; gape = smooth(8, 11, this.t) * (.5 + .1 * Math.sin(this.time * .7)); nod = gape;
      if (close) { if (!this.hiss) { this.hiss = .01; this.sound.hiss(head.x, head.z); this.tell('croc', 'hiss'); } this.hiss += dt; look = clamp(face, -.85, .85); nod = .6; gape = .75; if (this.hiss > 1.1 && far < 1.9 + p.headLength * .5 && Math.abs(face) < 1 && this.cool <= 0) { this.go('snap'); this.aim = face; this.sound.snap(head.x, head.z, 1); } } else if (this.hiss) { this.hiss += dt; if (far > 9) { this.hiss = 0; if (this.t > 12) this.t = this.long; } }
      if (this.t > this.long || this.aware >= 1) { this.go('leave'); }
    } else if (this.state === 'snap') { // on land it is slow; only what lies right in front of the jaws is in danger
      const k = this.t; look = clamp(this.aim, -.9, .9); nod = .3; gape = k < .16 ? 1 : 0; c.speed = damp(c.speed, k < .22 ? 2.2 : 0, 14, dt); if (k > .12 && k < .3 && !this.done && this.touch(.42)) { this.done = true; this.bite(28); } if (k > .55) { this.done = false; this.cool = 7; this.go('leave'); }
    } else if (this.state === 'leave') {
      const L = this.bank.lane; if (!this.step) { let d = 1e9; L.forEach((q, i) => { const e = Math.hypot(q[0] - c.x, q[1] - c.z); if (e < d && i < L.length - 1) { d = e; this.step = i + 1; } }); } c.stand = smooth(.1, .5, c.p[2].y - (WATER - .1)); if (this.follow(dt, L.length - 1, 1.15) || (this.t > 30 && this.shut > .9)) { this.hiss = 0; this.sun = this.time + 60 + Math.random() * 40; this.go('float', 14 + Math.random() * 10); } if (this.aware >= 1 && poolDistance(c.x, c.z) < -1.6) this.stalk();
    } else if (this.state === 'stalk') { // the warning: a growl, rings on the water, and a slow turn to face its prey
      const want = Math.atan2(dz, dx), face = Math.abs(wrap(want - c.yaw)); this.swim(dt, want, face < .9 ? lerp(.35, 1.3, smooth(0, WARN, this.t)) * smooth(1.6, 3, far) : 0, 1.05, -1.5); look = clamp(wrap(want - c.yaw), -.6, .6); goal = clamp(deep + .05, T.groundHeight(c.x, c.z) + .2, FLOATING + .05); c.thrash = .3;
      if ((this.ring = (this.ring || 0) - dt) < 0) { this.ring = .34; for (const i of [1, 3]) if (c.p[i].y > WATER - .7) this.world.water.ripple(c.p[i].x + (Math.random() - .5) * .6, c.p[i].z + (Math.random() - .5) * .6, .9); for (let i = 0; i < 3; i++) this.world.pool.bubble(head.x + (Math.random() - .5) * .3, head.y + .1, head.z + (Math.random() - .5) * .3, .02 + Math.random() * .04); }
      if (!wet || over) { this.calm(over ? 'end' : 'lost', 6); } else if (this.t > WARN && face < .3 && far < 6.6) { this.go('lunge'); this.sound.lunge(head.x, head.z); if (head.y > WATER - .8) this.world.water.splash(head.x, head.z, 1.1, c.yaw); } else if (this.t > 9) this.calm('lost', 5);
    } else if (this.state === 'lunge') { // straight and short: it can barely correct once it has gone
      const ahead = clamp(far / 12, 0, .45), want = Math.atan2(dz + Math.sin(p.heading) * p.speed * ahead * .6, dx + Math.cos(p.heading) * p.speed * ahead * .6); this.swim(dt, want, 9.4, 1.25, -1.3); c.speed = Math.max(c.speed, 1); look = clamp(wrap(want - c.yaw), -.4, .4); goal = clamp(deep, T.groundHeight(c.x, c.z) + .2, FLOATING + .15); gape = smooth(0, .16, this.t); c.thrash = 1; const q = poolDistance(c.x, c.z) + 1.1; if (q > 0) { const a = Math.atan2(POOL.z - c.z, POOL.x - c.x); c.x += Math.cos(a) * q; c.z += Math.sin(a) * q; }
      if (!over && this.touch(.34)) { this.bite(this.at < p.rings * .45 ? 45 : 25); this.go('hold'); } else if (this.t > .78 || poolDistance(h.x, h.z) > .5) { this.sound.snap(head.x, head.z, .7); this.calm(over ? 'end' : 'missed', 8); }
    } else if (this.state === 'hold') { c.speed = damp(c.speed, 0, 9, dt); c.turn = damp(c.turn, 0, 6, dt); c.shake = smooth(.7, .3, this.t); gape = .22; goal = c.level[0]; p.speed *= Math.exp(-4 * dt); if (this.t > .7) { this.side = Math.random() < .5 ? 1 : -1; this.go('sink', 11); this.x = POOL.x * 2 - h.x; this.z = POOL.z * 2 - h.z; this.hop = 9; this.t = .2; this.cool = COOL; this.aware = 0; } }
    c.look = damp(c.look, look, this.state === 'snap' ? 18 : 2.6, dt); c.nod = damp(c.nod, nod, 4, dt); c.gape = damp(c.gape, gape, this.biting || this.state === 'snap' ? 22 : 1.8, dt); c.goal = goal; c.quick = this.angry ? 1.6 : .7; c.move(dt);
    // The two animals are solid to each other wherever they share the same depth.
    let gap = 9; const y = p.c; if (away < 18) for (let i = 0; i <= p.rings; i += 4) { const k = i * 3; if (Math.abs(y[k] - c.x) > 5 || Math.abs(y[k + 2] - c.z) > 5) continue; for (let j = 0; j < c.p.length; j += 2) { const o = c.p[j]; if (Math.hypot(o.x - y[k], o.z - y[k + 2]) < 1.5 + p.r[i]) gap = Math.min(gap, Math.abs(o.y - y[k + 1]) - p.r[i] * .6 - c.r[j] * .4); } } this.solid = damp(this.solid, gap > 8 ? 1 : smooth(.75, .3, gap), 5, dt);
  }
  arrive() { const c = this.croc, h = this.world.python.pos, a = Math.atan2(POOL.z - h.z, POOL.x - h.x); c.place(POOL.x + Math.cos(a) * 1.5, POOL.z + Math.sin(a) * 1.5, Math.random() * TAU, FLOATING); this.go('float', 12 + Math.random() * 10); this.x = c.x; this.z = c.z; this.hop = 6; this.sun = Math.max(this.sun, this.time + 25); }
  free() { return this.bank.lane.every(([x, z]) => this.body(x, z, WATER, 9) > 2.2); }
  touch(r) { const c = this.croc, h = c.head, a = c.yaws[0]; for (const o of [-.35, .05, .3]) if (this.body(h.x + Math.cos(a) * o, h.z + Math.sin(a) * o, h.y, .95) < r) return true; return false; }
  stalk() { const h = this.croc.head; this.go('stalk'); this.aware = 0; this.ring = 0; this.sound.growl(h.x, h.z); this.tell('croc', 'warn'); }
  bite(cost) { const h = this.croc.head; this.sound.snap(h.x, h.z, 1); this.tell('croc', 'bite', cost); }
  calm(why, cool) { this.cool = cool; this.aware = 0; this.go(why === 'missed' ? 'float' : 'float', 12 + Math.random() * 8); this.x = POOL.x; this.z = POOL.z; this.hop = 5; this.t = .2; this.tell('croc', why); }
}

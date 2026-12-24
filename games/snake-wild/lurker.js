import * as THREE from 'three';
import { Blood } from './blood.js';
import { Crocodile, SHAKE } from './crocodile.js';
import { POOL } from './shading.js';
import { DENS, WATER, poolDistance, streamDistance } from './terrain.js';
import { TAU, clamp, damp, lerp, noise, smooth, wrap } from './util.js';

// The crocodile of the clear pool: what it notices, what it wants, and how much warning it gives.
const WARN = 2.4, COOL = 14;
const SHUT = .09; // how long the jaws take to close
const J1 = 12; // tail tip
const HOLD = 1.9; // and how long they hold on
const view = new THREE.Frustum(), project = new THREE.Matrix4(), ball = new THREE.Sphere();

export class Lurker {
  constructor(world, sound, tell, blood, size = 1.25) {
    this.world = world; this.terrain = world.terrain; this.sound = sound; this.tell = tell; this.blood = blood; this.k = size; this.croc = new Crocodile(world.scene, world.terrain, world.tier > 1, size); this.floating = WATER - .36 * this.croc.big; this.t = 0; this.time = 0; this.aware = 0; this.cool = 0; this.bank = this.site(); this.sun = 45 + Math.random() * 25; this.side = 1;
    this.arrive(); this.croc.group.visible = true;
  }
  dispose() { this.croc.grip = null; this.croc.dispose(); }
  // Where it can come ashore: a lane from the shallows, along the bank and back in again, clear of roots, stones and trees.
  site() {
    const T = this.terrain, at = (a, q) => { let r = POOL.r; for (let i = 0; i < 8; i++) r += (q - poolDistance(POOL.x + Math.cos(a) * r, POOL.z + Math.sin(a) * r)) * .8; return [POOL.x + Math.cos(a) * r, POOL.z + Math.sin(a) * r]; }; let best = null, score = -1e9;
    const LANE = [[-1.30, -3.0], [-1.02, -1.7], [-.76, -.35], [-.50, .95], [-.22, 1.95], [.08, 2.25], [.38, 1.95], [.66, .95], [.92, -.4], [1.16, -1.8], [1.36, -3.0]];
    for (let k = 0; k < 48; k++) for (const d of [1, -1]) {
      const a = k / 48 * TAU, lane = LANE.map(([b, q]) => at(a + b * d, q * this.k)); let room = 9, steep = 0; for (let i = 0; i < lane.length; i++) { const p = lane[i], n = lane[Math.min(i + 1, lane.length - 1)]; for (let e = 0; e < 3; e++) { const x = lerp(p[0], n[0], e / 3), z = lerp(p[1], n[1], e / 3); room = Math.min(room, T.still(x, z), streamDistance(x, z) + .2); if (i > 2 && i < 7) steep = Math.max(steep, Math.abs(T.height(x, z) - T.height(lane[5][0], lane[5][1]))); } }
      const s = Math.min(room, 1.7) - steep * .8; if (s > score) { score = s; best = { lane, stop: 5, room, steep }; }
    }
    return best.room > 1.0 ? best : null;
  }
  // It does not settle on a snake that lies below it: the lowest its back line may go for now.
  beneath() {
    const c = this.croc, p = this.world.python, q = c.p; let low = -99; if (c.grounded) return low;
    for (let i = 0; i <= p.rings; i += 2) {
      const x = p.c[i * 3], z = p.c[i * 3 + 2]; if (Math.abs(x - c.x) + Math.abs(z - c.z) > 9 * this.k) continue;
      for (let j = 0; j < q.length - 1; j++) { const a = q[j], b = q[j + 1], ex = b.x - a.x, ez = b.z - a.z, t = clamp(((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez + 1e-6)); if (Math.hypot(x - a.x - ex * t, z - a.z - ez * t) > lerp(c.w[j], c.w[j + 1], t) + p.r[i] + .25) continue; const y = p.c[i * 3 + 1]; if (y < lerp(a.y, b.y, t)) { low = Math.max(low, y + p.r[i] + lerp(c.h[j], c.h[j + 1], t) + .18); break; } }
    } return low;
  }
  // How far a point is from its hide, at the depth the python's head is swimming. Well above or below it the way is open.
  near = (x, z) => {
    const c = this.croc, p = c.p, P = this.world.python, far = 5 * this.k + 4; if (Math.abs(x - c.x) > far || Math.abs(z - c.z) > far) return 9; let d = 9; const high = P.y && Math.abs(x - P.pos.x) + Math.abs(z - P.pos.z) < 5 ? P.y[0] : null, tall = P.headLength * .22 + .04;
    // Its back is a way across like any log, on land or awash; only the head has to be gone around, or the whole of it once roused.
    const back = !this.angry && !this.biting && (c.grounded || (high !== null && high > c.axis(x, z)));
    for (let i = 0; i < (back ? 1 : p.length - 1); i++) {
      const a = p[i], b = p[i + 1], ex = b.x - a.x, ez = b.z - a.z, t = clamp(((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez + 1e-6)), l = Math.hypot(x - a.x - ex * t, z - a.z - ez * t), w = lerp(c.w[i], c.w[i + 1], t); if (l - w > d) continue; let q = l - w;
      if (high !== null) { const v = Math.abs(high - lerp(a.y, b.y, t)) / (lerp(c.h[i], c.h[i + 1], t) + tall); if (v >= 1) continue; q = l - w * Math.sqrt(1 - v * v) + smooth(.72, 1, v) * 2; } if (q < d) d = q;
    }
    return Math.min(9, d);
  };
  get biting() { return this.state === 'lunge' || this.state === 'hold' || this.state === 'release'; }
  get angry() { return this.state === 'stalk' || this.state === 'lunge'; }
  get asleep() { return this.state === 'bask' || this.state === 'haul' || this.cool > 9; } // the pool is safe to hide in
  seen(x, y, z, r = 3) { const c = this.world.camera; view.setFromProjectionMatrix(project.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse)); return view.intersectsSphere(ball.set(ball.center.set(x, y, z), r)); }
  go(state, t = 0) { this.state = state; this.t = 0; this.long = t; this.step = 0; }
  // Nearest ring of the python to a point, no further off in depth than it could touch.
  body(x, z, y, deep = 1) { const p = this.world.python, c = p.c; let d = 9, at = -1; for (let i = 0; i <= p.rings; i += 2) { const q = Math.hypot(c[i * 3] - x, c[i * 3 + 2] - z) - p.r[i]; if (q < d && Math.abs(c[i * 3 + 1] - y) < deep) { d = q; at = i; } } this.at = at; return d; }
  swim(dt, want, speed, agility, room = -3.1) {
    room *= this.k; const c = this.croc; let limit = speed; const q = poolDistance(c.x, c.z), home = Math.atan2(POOL.z - c.z, POOL.x - c.x); if (q > room - 1.4 && Math.cos(want - home) < .2) want = wrap(home + clamp(wrap(want - home), -1.2, 1.2) * (1 - smooth(room - 1.4, room, q) * .6));
    if (!this.biting) { const h = c.head, a = c.yaws[0]; const e = Math.min(this.body(h.x + Math.cos(a) * .4, h.z + Math.sin(a) * .4, h.y), this.body(h.x + Math.cos(a) * 1.5, h.z + Math.sin(a) * 1.5, h.y) + .2); if (this.ridden) limit = 0; else if (e < .7) { limit *= smooth(.05, .7, e); if (!this.angry && e < .3) { limit = -.35; want = c.yaw + this.side * .8; } } }
    let turn = clamp(wrap(want - c.yaw) * 2.2, -1, 1) * agility; if (!this.biting) turn *= this.berth(Math.sign(turn)); c.turn = damp(c.turn, turn, 4, dt); c.speed = damp(c.speed, limit * (1 - .55 * smooth(.5, 2, Math.abs(wrap(want - c.yaw)))), limit > c.speed ? (this.state === 'lunge' ? 9 : 1.4) : 2.2, dt); c.stand = 0;
    if (q > room && !this.biting) { c.x += Math.cos(home) * Math.min(q - room, dt * .9); c.z += Math.sin(home) * Math.min(q - room, dt * .9); }
  }
  // It does not swing its head or its tail into another body: how freely it can turn that way.
  berth(side) { const c = this.croc, ox = -Math.sin(c.yaw) * side, oz = Math.cos(c.yaw) * side; let free = 9; for (const [i, e] of [[0, 1], [1, 1], [6, -1], [9, -1], [12, -1]]) { const q = c.p[i], w = c.w[i] + .15; free = Math.min(free, this.body(q.x + ox * w * e, q.z + oz * w * e, q.y, .8)); } return smooth(-.05, .45, free); }
  // Along the lane on foot, or through the shallows at either end of it. It will not tread on a snake in its way: it waits, or backs off.
  follow(dt, to, speed) {
    const L = this.bank.lane, c = this.croc, p = L[Math.min(this.step, L.length - 1)], d = Math.hypot(p[0] - c.x, p[1] - c.z); if (d < this.k && this.step < to) this.step++; const want = Math.atan2(p[1] - c.z, p[0] - c.x), off = wrap(want - c.yaw), h = c.head, a = c.yaws[0], s = Math.sign(off), ox = -Math.sin(c.yaw) * s, oz = Math.cos(c.yaw) * s;
    const clear = smooth(.1, .8, this.body(h.x + Math.cos(a) * .7, h.z + Math.sin(a) * .7, h.y)); let beside = 9; for (const i of [0, 1, 2]) { const q = c.p[i], w = c.w[i] + .25; beside = Math.min(beside, this.body(q.x + ox * w, q.z + oz * w, q.y) - .05); } for (const i of [4, 6, 8, 10]) { const q = c.p[i], w = c.w[i] + .2; beside = Math.min(beside, this.body(q.x - ox * w, q.z - oz * w, q.y) - .05); } this.shut = Math.min(clear, smooth(0, .4, beside));
    let flank = 9; for (const i of [1, 2, 3, 4]) flank = Math.min(flank, this.body(c.p[i].x, c.p[i].z, c.p[i].y, 1.4 * this.k) - c.w[i]); const back = clear < .2 && this.body(c.p[J1].x - Math.cos(c.yaws[J1 - 1]) * .4, c.p[J1].z - Math.sin(c.yaws[J1 - 1]) * .4, c.p[J1].y) > .3;
    c.turn = damp(c.turn, clamp(off * 1.8, -.62, .62) * (.25 + .75 * clear) * smooth(0, .4, beside), 9, dt); c.speed = damp(c.speed, back ? -.35 : speed * clear * smooth(-.12, .12, flank) * (1 - .7 * smooth(.6, 1.6, Math.abs(off))), 4, dt); return this.step >= to && d < this.k;
  }
  update(dt, threat, over) {
    const c = this.croc, T = this.terrain, p = this.world.python, h = p.pos; this.time += dt; this.t += dt; this.cool = Math.max(0, this.cool - dt);
    const head = c.head, dx = h.x - head.x, dz = h.z - head.z, far = Math.hypot(dx, dz), wet = !this.land && poolDistance(h.x, h.z) < -.35, deep = p.y[0];
    // Noise and closeness wake its interest; lying still or creeping lets it fade. Asleep in the sun it notices half as much.
    const lazy = this.state === 'bask' || this.state === 'haul' ? .45 : 1; if (wet && !over && this.cool <= 0 && !this.biting) this.aware = clamp(this.aware + dt * lazy * (threat.noise > .37 ? threat.noise * .36 * (1.25 - Math.min(1, far / 12)) : -.12)); else if (this.state !== 'stalk') this.aware = Math.max(0, this.aware - dt * .25);
    if (!this.met && !this.biting && Math.hypot(h.x - c.x, h.z - c.z) < 17 && this.seen(c.x, c.p[3].y, c.z, 1)) { this.met = true; this.tell('croc', this.land ? 'there' : 'seen'); }
    // A weight on its back: it keeps still under it, and in the water it soon wakes.
    this.ridden = false; if (Math.hypot(h.x - c.x, h.z - c.z) < p.length + 6 * this.k) for (let i = 0; i <= p.rings && !this.ridden; i += 3) { const x = p.c[i * 3], z = p.c[i * 3 + 2]; if (Math.abs(x - c.x) + Math.abs(z - c.z) < 7 * this.k) { const y = c.crown(x, z); this.ridden = y > -90 && p.c[i * 3 + 1] > y - p.r[i] && p.c[i * 3 + 1] < y + p.r[i] * 2; } } if (this.ridden && wet && !over && this.cool <= 0 && !this.biting) this.aware += dt * .22;
    const near = this.state === 'float' || this.state === 'sink'; let look = 0, nod = 0, gape = 0, goal = this.floating; c.shake = 0; c.thrash = 0; let twist = 0;
    if (near) {
      if (this.aware >= 1) this.stalk(); else {
        const low = this.state === 'sink', drift = Math.max(0, noise(this.time * .09, 4) - .42) * 3.2; if (this.t < .1 || (this.hop -= dt) <= 0) { this.hop = 7 + Math.random() * 6; const a = Math.random() * TAU, r = Math.random() * 2.2; this.x = POOL.x + Math.cos(a) * r; this.z = POOL.z + Math.sin(a) * r; }
        const want = Math.atan2(this.z - c.z, this.x - c.x), there = Math.hypot(this.x - c.x, this.z - c.z) < 1.3; this.swim(dt, there ? c.yaw : want, there ? 0 : low ? .5 : .35 + drift * .5, .55); goal = low ? Math.min(this.floating, Math.max(T.groundHeight(c.x, c.z) + .1, this.beneath())) : this.floating; if (this.aware > .35) look = clamp(wrap(Math.atan2(dz, dx) - c.yaw), -.6, .6) * smooth(.35, .8, this.aware);
        if (low && this.t > .5 && Math.random() < dt * .5) this.world.pool.bubble(head.x, head.y + .1, head.z, .02 + Math.random() * .03);
        if (this.t > this.long) { if (!low && this.time > this.sun && this.bank && !wet && this.free()) { this.go('haul'); } else this.go(low ? 'float' : 'sink', low ? 16 + Math.random() * 12 : 10 + Math.random() * 8); }
      }
    } else if (this.state === 'haul') {
      c.stand = smooth(.1, .5, c.p[2].y - (WATER - .1 * c.big)); if (this.aware >= 1 && this.step < 3) this.stalk(); else if (this.follow(dt, this.bank.stop, this.step > 2 ? .85 : .8)) this.go('bask', 36 + Math.random() * 22); else if (this.t > (this.land ? 80 : 45)) { this.sun = this.time + 40; this.go('leave'); }
    } else if (this.state === 'bask') {
      c.speed = damp(c.speed, 0, 4, dt); c.turn = damp(c.turn, 0, 4, dt); c.stand = 0; const face = wrap(Math.atan2(dz, dx) - c.yaw), close = far < 5.6 * this.k + p.headLength && !over; gape = smooth(8, 11, this.t) * smooth(-1, 0, this.long - this.t) * (.5 + .1 * Math.sin(this.time * .7)) * (c.p[0].y > WATER + .1 ? 1 : .35); nod = gape;
      if (close) { if (!this.hiss) { this.hiss = .01; this.sound.hiss(head.x, head.z); this.tell('croc', 'hiss'); } this.hiss += dt; look = clamp(face, -.85, .85); nod = .6; gape = .75; const at = this.hiss > 1.1 && this.cool <= 0 ? this.pick(2.35 * this.k) : -1, turn = at < 0 ? face : wrap(Math.atan2(p.c[at * 3 + 2] - head.z, p.c[at * 3] - head.x) - c.yaw); if ((at >= 0 || (this.hiss > 2.6 && far < 1.9 * this.k + p.headLength * .5 && this.cool <= 0)) && Math.abs(turn) < 1) { this.go('snap'); this.aim = turn; this.sound.snap(head.x, head.z, 1); } } else if (this.hiss) { this.hiss += dt; if (far > 9 * this.k) { this.hiss = 0; if (!this.land && this.t > 12) this.t = this.long; } }
      if (this.land && this.t > this.long) { if (this.free()) { this.go('haul'); this.step = 1; } else this.long += 6; } else if (!this.land && (this.t > this.long || this.aware >= 1)) this.go('leave');
    } else if (this.state === 'snap') { // on land it is slow; only what lies right in front of the jaws is in danger
      const k = this.t, at = this.pick(3 * this.k), reach = k < .55; if (at >= 0 && reach) this.aim = wrap(Math.atan2(p.c[at * 3 + 2] - head.z, p.c[at * 3] - head.x) - c.yaw); look = clamp(this.aim, -.9, .9); nod = .15; gape = reach ? this.agape(at) : 0; c.speed = damp(c.speed, !reach ? 0 : at < 0 ? 5 * smooth(.1, .8, this.body(head.x + Math.cos(c.yaws[0]) * .5, head.z + Math.sin(c.yaws[0]) * .5, head.y)) : clamp((Math.hypot(p.c[at * 3] - this.m.x, p.c[at * 3 + 2] - this.m.z) - p.r[at] * .3) * 9, .6, 7), 16, dt); c.turn = reach ? clamp(this.aim * 4, -2, 2) * this.berth(Math.sign(this.aim)) : damp(c.turn, 0, 9, dt); c.stand = 1; if (at >= 0) c.grip = { s: p.s[at], room: 1.5 };
      if (k > .1 && reach && this.touch(.24, .5)) this.seize(28, true); else if (k > .75) { this.cool = 7; this.go('leave'); }
    } else if (this.state === 'leave') {
      const L = this.bank.lane; if (!this.step) { let d = 1e9; L.forEach((q, i) => { const e = Math.hypot(q[0] - c.x, q[1] - c.z); if (e < d && i < L.length - 1) { d = e; this.step = i + 1; } }); } c.stand = smooth(.1, .5, c.p[2].y - (WATER - .1 * c.big)); if (this.follow(dt, L.length - 1, 1.15) || (this.t > 30 && this.shut > .9)) { if (this.land) this.go('bask', 30 + Math.random() * 25); else { this.hiss = 0; this.sun = this.time + 60 + Math.random() * 40; this.go('float', 14 + Math.random() * 10); } } if (this.aware >= 1 && poolDistance(c.x, c.z) < -1.6) this.stalk();
    } else if (this.state === 'stalk') { // the warning: a growl, rings on the water, and a slow turn to face its prey
      const want = Math.atan2(dz, dx), face = Math.abs(wrap(want - c.yaw)); this.swim(dt, want, face < .9 ? lerp(.35, 1.3, smooth(0, WARN, this.t)) * smooth(2.2 * this.k, 3.8 * this.k, far) : 0, 1.05, -2.4); look = clamp(wrap(want - c.yaw), -.6, .6); goal = clamp(deep + .05, T.groundHeight(c.x, c.z) + .2, this.floating + .05); c.thrash = .3;
      if ((this.ring = (this.ring || 0) - dt) < 0) { this.ring = .34; for (const i of [1, 3]) if (c.p[i].y > WATER - .7 * c.big) this.world.water.ripple(c.p[i].x + (Math.random() - .5) * .6, c.p[i].z + (Math.random() - .5) * .6, .9); for (let i = 0; i < 3; i++) this.world.pool.bubble(head.x + (Math.random() - .5) * .3, head.y + .1, head.z + (Math.random() - .5) * .3, .02 + Math.random() * .04); }
      if (!wet || over) { this.calm(over ? 'end' : 'lost', 6); } else if (this.t > WARN && face < .3 && far < 6.8 * this.k) { this.go('lunge'); this.sound.lunge(head.x, head.z); if (head.y > WATER - .8 * c.big) this.world.water.splash(head.x, head.z, 1.1, c.yaw); } else if (this.t > 9) this.calm('lost', 5);
    } else if (this.state === 'lunge') { // straight and short: it can barely correct once it has gone
      const at = this.pick(4 * this.k), k = Math.max(0, at) * 3, M = this.mouth(at), tx = at < 0 ? h.x : p.c[k], tz = at < 0 ? h.z : p.c[k + 2], ty = at < 0 ? deep : p.c[k + 1], want = Math.atan2(tz - c.p[1].z, tx - c.p[1].x), gap = Math.hypot(tx - M.x, tz - M.z);
      this.swim(dt, want, 9.4, 1.25, -2.2); c.speed = Math.max(c.speed, 1); look = clamp(wrap(want - c.yaw), -.45, .45); goal = clamp(c.level[0] + ty - M.y, T.groundHeight(c.x, c.z) + .2, this.floating + .3); c.quick = 3; gape = this.agape(at) * smooth(0, .16, this.t); c.thrash = 1; const q = poolDistance(c.x, c.z) + 1.9 * this.k; if (q > 0) { const a = Math.atan2(POOL.z - c.z, POOL.x - c.x); c.x += Math.cos(a) * q; c.z += Math.sin(a) * q; }
      c.grip = at < 0 ? null : { s: p.s[at], room: 1.5 }; if (gap < 1.6) c.speed = Math.min(c.speed, 1 + gap * 5);
      if (!over && this.touch(.16)) this.seize(p.s[at] < p.length * .45 ? 45 : 25, false); else if (this.t > .78 || poolDistance(h.x, h.z) > .5) { this.sound.snap(head.x, head.z, .7); this.calm(over ? 'end' : 'missed', 8); }
    } else if (this.state === 'hold') { // teeth in, it shakes; whatever it holds goes with it
      const w = this.hurt, at = this.loop(w.s), k = this.t; c.speed = damp(c.speed, 0, 9, dt); c.turn = damp(c.turn, 0, 6, dt); const deep_ = !this.ashore && c.swim > .6; c.shake = smooth(.16, .34, k) * smooth(HOLD, HOLD - .35, k) * (.72 + .28 * Math.sin(k * 5)); twist = c.shake * Math.sin(k * 6.2 + 1) * (deep_ ? .42 : .14); look = this.held; gape = c.round(p.r[at] * .46, this.far); nod = .5; goal = c.level[0] + (deep_ && this.held.y > WATER - .5 ? .05 : 0); c.thrash = 1; if (k > .2) c.speed = damp(c.speed, -.9 * c.shake, 6, dt); if (p.held) p.held.fight = c.shake; p.speed *= Math.exp(-6 * dt); if (k >= SHUT && c.grip.shut !== true) { c.grip.shut = true; c.gore.value = 1; this.blood.burst(p.c[at * 3], p.c[at * 3 + 1], p.c[at * 3 + 2], p.r[at]); this.sound.crunch(p.c[at * 3], p.c[at * 3 + 2], !this.ashore); } if (k > HOLD) this.go('release'); // the teeth go in as the jaws meet it
      // Each jerk is felt: water thrown up or stirred, blood driven out to that side, and the snake gaping back at it.
      if (!p.dart) p.mouthTo = k > .08 ? .62 + .2 * Math.sin(k * 19) : 0; const swing = Math.sign(Math.cos(c.t * SHAKE)); if (c.shake > .2 && swing !== this.swing) {
        this.swing = swing; const x = p.c[at * 3], y = p.c[at * 3 + 1], z = p.c[at * 3 + 2], a = c.yaws[0], dx = -Math.sin(a) * swing, dz = Math.cos(a) * swing, W = this.world; this.blood.jerk(x, y, z, dx, dz, p.r[at]); this.sound.thrash(x, z, !this.ashore); if (this.ashore) W.trail.press(x + dx * .5, z + dz * .5, 2.1, 1); // the plants round about are beaten flat
        if (!this.ashore) { if (y > WATER - 1.1) { W.water.splash(x + dx * .5, z + dz * .5, y > WATER - .6 ? 1.6 : .7, Math.atan2(dz, dx)); W.water.pond.poke(x + dx * .7, z + dz * .7, 1.3, .09, 1); W.water.pond.poke(x - dx * .6, z - dz * .6, .9, -.07, .7); } else W.water.pond.poke(x, z, .8, .03, .1); this.fizz(x, y, z, 5); }
      }
    } else if (this.state === 'release') { // the jaws open first, then it backs away
      { const at = this.loop(this.hurt.s); gape = c.grip ? lerp(c.round(p.r[at], this.far), this.agape(at), smooth(0, .22, this.t)) : 0; } nod = .3; look = this.held; c.shake = 0; p.speed *= Math.exp(-5 * dt * smooth(.8, .1, this.t)); if (!p.dart) p.mouthTo = this.t < .55 ? .4 : 0; let room = 1; for (const i of [6, 9, 12]) { const q = c.p[i]; room = Math.min(room, smooth(-.02, .5, this.body(q.x - Math.cos(c.yaw) * .5, q.z - Math.sin(c.yaw) * .5, q.y, .8) - c.w[i])); } c.speed = damp(c.speed, this.t > .15 ? -1.5 * room : 0, 6, dt); // not into coils lying behind it
      c.turn = damp(c.turn, 0, 6, dt); goal = c.level[0]; if (this.ashore || this.land) c.stand = 1;
      if (this.t > (c.grip ? 3 : 1.5)) { this.cool = COOL; this.aware = 0; if (this.land || this.ashore) { this.cool = 7; this.go('leave'); } else { this.side = Math.random() < .5 ? 1 : -1; this.go('sink', 11); this.x = POOL.x * 2 - h.x; this.z = POOL.z * 2 - h.z; this.hop = 9; this.t = .2; } }
    }
    if (c.grip && !this.biting && this.state !== 'snap') gape = this.agape(this.loop(c.grip.s)); // never shut while anything still lies in them
    c.twist = damp(c.twist, twist, 14, dt); c.look = damp(c.look, look, this.state === 'snap' ? 18 : 2.6, dt); c.nod = damp(c.nod, nod, 4, dt); c.gape = damp(c.gape, gape, this.biting || this.state === 'snap' ? 22 : 1.8, dt); c.goal = goal; c.quick = this.state === 'lunge' ? 3 : this.angry ? 1.6 : .7;
    // Where they press on each other the crocodile gives way too, as far as something that heavy does.
    const P = c.press; if (!this.biting) { const k = Math.min(1, dt * 5), wet_ = c.swim; c.x += clamp(P.x * k, -dt * .7, dt * .7) * wet_; c.z += clamp(P.z * k, -dt * .7, dt * .7) * wet_; c.level[0] += clamp(P.y * 2, -.8, .8) * dt * wet_; } P.x = P.y = P.z = 0;
    c.move(dt); this.clasp(dt); c.gore.value = Math.max(0, c.gore.value - dt * (c.swim > .5 ? .16 : .06));
  }
  loop(s) { const p = this.world.python; let k = 1; while (k < p.rings - 1 && p.s[k] < s) k++; return k; }
  mouth(at) { const r = at < 0 ? .4 : this.world.python.r[at], k = this.croc.size; this.far = clamp(r * 3, 1.15 * k, 1.42 * k); return this.croc.maw(this.far, this.m ||= new THREE.Vector3()); }
  // Open far enough to take that part in whole, with room to spare.
  agape(at) { return clamp(this.croc.round((at < 0 ? .4 : this.world.python.r[at]) + .13, this.far), 1.7, 2.5); }
  // The part of the body the jaws could close across: behind the head, before the tail thins out, and lying side-on to them.
  pick(reach) {
    const p = this.world.python, c = this.croc, a = c.yaws[0], hx = Math.cos(a), hz = Math.sin(a), M = this.mouth(-1), best0 = p.headLength + 1.5 + .5 * c.size, from = Math.min(best0 - .9, p.length * .42), to = p.length * .62; let best = reach, at = -1;
    for (let i = 4; i < p.rings - 4; i += 2) { const s = p.s[i]; if (s < from) continue; if (s > to) break; const k = i * 3, dx = p.c[k] - M.x, dz = p.c[k + 2] - M.z, tx = p.c[k + 9] - p.c[k - 9], tz = p.c[k + 11] - p.c[k - 7], l = Math.hypot(tx, tz) || 1, along = Math.abs(tx * hx + tz * hz) / l; if (along > .8) continue; const d = Math.hypot(dx, dz) + along * .5 + s * .05 + Math.max(0, best0 - s) * .7 + (this.mark !== undefined && Math.abs(s - this.mark) < .5 ? -.35 : 0); if (d < best) { best = d; at = i; } }
    this.mark = at < 0 ? undefined : p.s[at]; return this.prey = at;
  }
  // Is that part between the teeth?
  touch(slack, tall = .3) { const p = this.world.python, at = this.prey ?? -1; if (at < 0) return false; const k = at * 3, M = this.mouth(at); return Math.hypot(p.c[k] - M.x, p.c[k + 2] - M.z) < p.r[at] * .45 + slack && Math.abs(p.c[k + 1] - M.y) < p.r[at] + tall; }
  seize(cost, ashore) {
    const p = this.world.python, c = this.croc, at = this.prey, k = at * 3, a = c.yaws[0], tx = p.c[k - 3] - p.c[k + 3], tz = p.c[k - 1] - p.c[k + 5]; this.ashore = ashore && this.terrain.groundHeight(p.c[k], p.c[k + 2]) > WATER - .3; this.held = c.look;
    // The body's own right-hand side is (-tz, tx) with its tangent toward the head; the scales run round from there.
    // The upper teeth come over the back and down the far side: that is where it tears, clear of the head.
    const side = -(Math.sign(Math.cos(a) * tz - Math.sin(a) * tx) || 1); this.hurt = this.blood.open(p.s[at], side, p.r[at], 1, .15 * c.K); this.hurt.film = .25; p.held = { by: this, s: p.s[at], half: .36 * c.size, x: p.c[k], y: p.c[k + 1], z: p.c[k + 2], ax: 0, ay: 0, az: 0, way: Math.sign(Math.cos(a) * tz - Math.sin(a) * tx) || 1, tilt: 0, flat: 0, k: 0, lean: 0, fight: 0, far: this.far, wedge: 1 }; c.grip = { s: p.s[at], room: 1.5 }; this.hurt.t = -SHUT; this.swing = 0;
    if (!this.ashore) { this.fizz(p.c[k], p.c[k + 1], p.c[k + 2], 16); if (p.c[k + 1] > WATER - 1.2) { this.world.water.splash(p.c[k], p.c[k + 2], 2.1, a); this.world.water.pond.poke(p.c[k], p.c[k + 2], 1.6, -.12, 1); } } this.go('hold'); this.bite(cost);
  }
  fizz(x, y, z, n) { for (let i = 0; i < n; i++) this.world.pool.bubble(x + (Math.random() - .5) * .9, Math.min(WATER - .1, y + (Math.random() - .3) * .5), z + (Math.random() - .5) * .9, .012 + Math.random() ** 2 * .06); }
  // Teeth and body stay together: the shaking moves the body, and the body's weight moves the crocodile.
  clasp(dt) {
    const p = this.world.python, c = this.croc, held = p.held?.by === this ? p.held : null;
    if (held) {
      const at = this.loop(held.s);
      if (this.state === 'hold') {
        const M = this.mouth(at), ease = smooth(0, .12, this.t), pull = 1 - Math.exp(-7 * dt), at0 = p.free3 || M, q = held.was; let a = c.yaws[0]; held.x = M.x; held.y = M.y; held.z = M.z; if (q) { held.x += M.x - q[0]; held.z += M.z - q[1]; a += wrap(a - q[2]); } held.was = [M.x, M.z, c.yaws[0]]; held.k = ease; // where the mouth will be when the body next takes its shape
        held.flat = smooth(.02, .13, this.t); held.far = this.far; held.wedge = Math.tan(c.wide / 2) * 1.02; held.lean = c.twist * held.way;
        held.ax = -Math.sin(a) * held.way; held.az = Math.cos(a) * held.way; held.tilt = c.slope + c.wide / 2; if (p.free3) { const x = (at0.x - M.x) * pull, z = (at0.z - M.z) * pull; c.carry(x, 0, z, dt); held.was[0] += x; held.was[1] += z; } // the snake's own weight draws the crocodile after it
      } else { held.flat *= Math.exp(-3 * dt); held.lean = c.twist * held.way; held.fight = damp(held.fight, 0, 3, dt); held.wedge = Math.max(held.wedge, Math.tan(c.wide / 2) * .6); const M = c.hinge, out = Math.hypot(held.x - M.x, held.z - M.z) - this.far, slip = smooth(.5 * c.size, 2 * c.size, out); if (c.grip) c.grip.s = held.s = Math.min(held.s + Math.max(0, p.speed) * dt, p.length * .9); /* it draws itself on through the open jaws */ held.k = Math.min(held.k, 1 - slip); if (!c.grip) held.k -= dt * 1.5; if (held.k <= 0) p.held = null; }
    }
    if (c.grip && this.state !== 'hold') this.rein();
    // Once the jaws are clear of it the head is solid to that part again.
    const g = c.grip, o = this.gums ||= {}; if (g && this.state !== 'hold' && this.state !== 'lunge' && this.state !== 'snap') { let clear = true; for (let i = 0; i <= p.rings && clear; i++) if (Math.abs(p.s[i] - g.s) < g.room && c.mouth(p.c[i * 3], p.c[i * 3 + 2], o) && o.past < p.r[i] && p.y[i] + p.r[i] > o.floor - .1 && p.y[i] - p.r[i] < o.roof + .1) clear = false; if (clear) c.grip = null; }
  }
  // Nothing goes deeper into the mouth than it fits: whatever lies too close to the corner of the jaws stops the head there.
  rein() {
    const p = this.world.python, c = this.croc, g = c.grip, o = this.gums ||= {}, k = Math.max(.12, Math.sin(c.wide / 2)); let back = 0; for (let i = 2; i < p.rings; i += 2) { if (Math.abs(p.s[i] - g.s) > g.room || !c.mouth(p.c[i * 3], p.c[i * 3 + 2], o)) continue; if (Math.abs(p.c[i * 3 + 1] - (o.floor + o.roof) / 2) > p.r[i] * 2 + .3) continue; back = Math.max(back, Math.min(.9 * c.K, (p.r[i] * .92 + .02) / k) - o.far); }
    if (back > 0) { const a = c.yaws[0]; back = Math.min(back, .25); c.carry(-Math.cos(a) * back, 0, -Math.sin(a) * back, 0); if (this.state !== 'release') c.speed = Math.min(c.speed, .5); }
  }
  arrive() { const c = this.croc, a = Math.random() * TAU; c.place(POOL.x + Math.cos(a) * 1.2, POOL.z + Math.sin(a) * 1.2, Math.random() * TAU, this.floating); this.go('float', 12 + Math.random() * 10); this.x = c.x; this.z = c.z; this.hop = 6; this.sun = Math.max(this.sun, this.time + 25); }
  free() { return !this.ridden && this.bank.lane.every(([x, z]) => this.body(x, z, WATER, 9) > 2.8); }
  stalk() { const h = this.croc.head; this.go('stalk'); this.aware = 0; this.ring = 0; this.sound.growl(h.x, h.z); this.tell('croc', 'warn'); }
  bite(cost) { const h = this.croc.head; this.sound.snap(h.x, h.z, 1); this.tell('croc', 'bite', cost); }
  calm(why, cool) { this.cool = cool; this.aware = 0; this.go(why === 'missed' ? 'float' : 'float', 12 + Math.random() * 8); this.x = POOL.x; this.z = POOL.z; this.hop = 5; this.t = .2; this.tell('croc', why); }
}


// One that keeps to its own clearing: on a bank, or half out of the stream. Now and then it hauls itself round and settles again.
class Basker extends Lurker {
  get land() { return true; }
  site() { const { x, z, yaw, a, b, rest, turn } = this.den = DENS[Basker.at], lane = Array.from({ length: 15 }, (_, i) => { const t = rest + i / 14 * TAU * turn, u = Math.cos(t) * a, v = Math.sin(t) * b; return [x + u * Math.cos(yaw) - v * Math.sin(yaw), z + u * Math.sin(yaw) + v * Math.cos(yaw)]; }); return { lane, stop: 14 }; }
  arrive() { const L = this.bank.lane, [x, z] = L[14], back = L[12]; this.croc.place(x, z, Math.atan2(z - back[1], x - back[0]), this.terrain.height(x, z) < WATER - .5 ? this.floating : -9); this.go('bask', 25 + Math.random() * 40); }
}

// Every crocodile of the valley, there from the first moment. The rest of the game asks this one thing about all of them.
export class Crocs {
  constructor(world, sound, tell) {
    this.world = world; this.blood = new Blood(world.scene, world.terrain, world.water); this.pool = new Lurker(world, sound, tell, this.blood);
    this.all = [this.pool, ...DENS.map((d, i) => { Basker.at = i; return new Basker(world, sound, tell, this.blood, d.size); })]; this.reach = world.tier ? 74 : 60;
    world.terrain.guest = (x, z) => { let d = 9; for (const l of this.all) d = Math.min(d, l.near(x, z)); return d; }; world.terrain.backs = []; this.settle(); world.renderer.compileAsync?.(this.pool.croc.group, world.camera, world.scene)?.catch?.(() => {});
  }
  dispose() { const { world: w } = this; this.blood.dispose(); w.python.held = null; w.terrain.hulk = w.terrain.guest = w.terrain.backs = w.guest = null; for (const l of this.all) l.dispose(); }
  // The one that matters now: whichever is after the snake, else the one in the pool.
  get now() { return this.all.find((l) => l.biting) || this.all.find((l) => l.angry) || this.pool; }
  settle() {
    const w = this.world, h = w.python.pos, T = w.terrain, cam = w.camera.position; let near = 1e9; T.backs.length = 0; T.hulk = null; w.guest = null;
    for (const l of this.all) { const c = l.croc, d = Math.hypot(c.x - h.x, c.z - h.z) - (l.biting ? 99 : 0); c.group.visible = Math.hypot(c.x - cam.x, c.z - cam.z) < this.reach; if (d < 20 + w.python.length && c.grounded && (c.gap = this.gap(c)) < 0) T.backs.push(c); if (d < near) { near = d; T.hulk = d < 26 ? c : null; w.guest = d < 40 ? c : null; } }
  }
  // From the python's body to all a crocodile could cover and a few steps more: below zero it counts as ground.
  gap(c) { const p = this.world.python; let d = 1e9; for (let i = 0; i <= p.rings; i += 4) d = Math.min(d, Math.abs(p.c[i * 3] - c.x) + Math.abs(p.c[i * 3 + 2] - c.z)); return d - 9 * c.size - 5; }
  update(dt, threat, over) { const h = this.world.python.pos; for (const l of this.all) if (l === this.pool || l.biting || l.croc.gore.value > 0 || Math.hypot(l.croc.x - h.x, l.croc.z - h.z) < 58) l.update(dt, threat, over); this.settle(); this.blood.update(dt, this.world.python); }
}

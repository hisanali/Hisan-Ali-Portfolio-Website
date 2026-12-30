import * as THREE from 'three';
import { PRESS } from './climb.js';
import { CAVE, POOL, shared } from './shading.js';
import { HeldFish, Shoal } from './shoal.js';
import { Baskers } from './basker.js';
import { Elders } from './elder.js';
import { Herd } from './deer.js';
import { Troop } from './monkey.js';
import { CrabPrey, shore } from './crab.js';
import { Crocs } from './lurker.js';
import { ARENA, RANGE, WATER, arenaDistance, poolDistance, streamDistance, streamHalf, streamX, waterDistance } from './terrain.js';
import { Prey } from './critters.js';
import { BirdPrey, Drift, LizardPrey } from './wildlife.js';
import { Raid } from './hawk.js';
import { Tracks } from './tracks.js';
import { Catch, Mouthful } from './catch.js';
import { TAU, clamp, damp, lerp, noise, smooth, wrap } from './util.js';

class Mode {
  constructor(world, sound, tell, name) { this.name = name; this.world = world; this.python = world.python; this.terrain = world.terrain; this.sound = sound; this.tell = tell; this.prey = []; this.time = 0; this.score = 0; this.eaten = 0; this.over = null; this.wet = 0; }
  spawn(kind, x, z) { const S = this.world.scene, T = this.terrain, p = kind === 'lizard' ? new LizardPrey(S, T) : kind === 'bird' ? new BirdPrey(S, T, this.drift) : kind === 'crab' ? new CrabPrey(S, T) : new Prey(S, T, kind); if (this.name === 'classic') p.group.scale.multiplyScalar(1.7); p.place(x, z); this.prey.push(p); return p; }
  dispose() { this.prey.forEach((p) => p.remove()); this.prey = []; shared.uPools.value.forEach((v) => { v.z = 0; }); shared.uHawk.value.w = 0; }
  // Up to six sunlit pools follow the closest animals.
  pools() { const h = this.python.pos, near = this.prey.map((p) => [Math.hypot(p.x - h.x, p.z - h.z), p]).sort((a, b) => a[0] - b[0]); shared.uPools.value.forEach((v, i) => { const p = near[i]?.[1]; if (p) v.set(p.x, p.z, this.name === 'classic' ? 1.35 : .5); else v.z = 0; }); }
  // `how`: 'held' once a wrapped meal is already down, 'seen' to show it going in, else simply gone.
  capture(p, how) {
    if (p.kind !== 'fish') this.prey.splice(this.prey.indexOf(p), 1); this.eaten++; const mouse = p.kind === 'mouse'; if (how === 'held') return mouse; if (p.kind === 'fish' && how === 'seen') { const f = new HeldFish(this.world.scene, p), P = this.world.pool; p.remove(); for (let i = 0; i < 7; i++) P.bubble(p.x + (Math.random() - .5) * .3, p.y + Math.random() * .15, p.z + (Math.random() - .5) * .3, .012 + Math.random() * .03); p = f; }
    if (how === 'seen') { this.bite?.end(); this.bite = new Mouthful(this.python, p, this.terrain); p.gone = true; } else p.remove();
    this.python.swallow(mouse ? .5 : p.kind === 'bird' ? .44 : p.kind === 'lizard' ? .3 : p.kind === 'crab' ? .34 : p.slim ? .2 : .36, how === 'seen' ? { wait: .4, part: 0 } : undefined); this.sound.gulp(p.x, p.z); return mouse;
  }
  end(reason) { if (this.over) return; this.over = reason; this.python.liftTo = 0; this.python.mouthTo = 0; this.sound.thud(); this.tell('over', reason); }
  stream(dt) {
    const p = this.python, q = p.snout, inside = this.terrain.height(q.x, q.z) < WATER - .1; this.wet -= dt; // the water itself reacts in water.js; this is only what is heard
    if (p.speed > .4 && inside && (this.wet <= 0 || !this.inside)) { this.wet = .5 + Math.random() * .35; this.sound.splash(q.x, q.z); } this.inside = inside;
  }
}

export class Classic extends Mode {
  constructor(...a) {
    super(...a, 'classic'); this.python.overlap = true; this.python.reset(-11, .5, 0, 8.4); this.want = 0; this.world.ring.visible = true; this.food(3, 0);
  }
  open(x, z) { return arenaDistance(x, z) < -1.9 && streamDistance(x, z) > .5; }
  food(px, pz) {
    let x = px, z = pz;
    for (let i = 0; i < 200 && (px == null || i); i++) { x = (Math.random() * 2 - 1) * ARENA.x; z = (Math.random() * 2 - 1) * ARENA.z; const h = this.python.pos; if (this.open(x, z) && Math.hypot(x - h.x, z - h.z) > 6 && !this.python.touches(x, z, 1.1, 0)) break; }
    if (px != null && !this.open(px, pz)) { x = -1; z = 0; } this.spawn('frog', x, z);
  }
  step(dt, input) {
    const p = this.python; if (this.over) { p.steer(dt, { want: null, speed: 0, sway: 0 }); p.dead = damp(p.dead, 1, 5, dt); p.update(dt); return; }
    this.time += dt; if (input.angle != null) this.want = input.angle;
    const pace = 5.1 + Math.min(3, this.eaten * .085), s0 = p.snout, near = this.prey.reduce((m, q) => Math.min(m, Math.hypot(q.x - s0.x, q.z - s0.z)), 99);
    p.steer(dt, { want: this.want, speed: pace * (input.sprint ? 1.5 : 1), agility: 4.1 + pace * .16, sway: .40, accel: 5 }); p.mouthTo = near < 1.9 ? .55 : 0; p.update(dt);
    for (const q of [...this.prey]) {
      q.update(dt, null, (x, z) => this.open(x, z) && !p.touches(x, z, .6, 0), true); if (q.hop && !q.heard) { q.heard = true; this.sound.hop(q.x, q.z); } if (!q.hop) q.heard = false;
      const s = p.snout; if (Math.hypot(q.x - s.x, q.z - s.z) < .62 + p.girth) { const mouse = this.capture(q); this.score += mouse ? 3 : 1; p.grow(mouse ? 3.4 : 2.2); this.tell('score'); if (!mouse) { this.food(); if (this.eaten % 5 === 0) { this.food(); const f = this.prey.pop(), m = this.spawn('mouse', f.x, f.z); f.remove(); m.leaves = 11; } } }
      else if (q.leaves && (q.leaves -= dt) <= 0) { this.prey.splice(this.prey.indexOf(q), 1); q.remove(); }
    }
    this.stream(dt); this.pools();
    const s = p.snout; if (arenaDistance(s.x, s.z) > -.1) return this.end('edge');
    if (p.touches(s.x, s.z, p.girth * .3, p.girth * 7 + 2.6)) this.end('tail');
  }
}

const REACH = 4.6;
// What each animal is worth: energy, seconds without hunger, growth, points.
const MEALS = { frog: [32, 5, 1, 10], mouse: [50, 9, 1.7, 20], lizard: [36, 6, 1, 15], crab: [30, 5, .9, 15], bird: [62, 11, 1.9, 30], fish: [24, 5, .8, 10], silver: [14, 3, .4, 6] };
export class Survival extends Mode {
  constructor(...a) {
    super(...a, 'survival'); this.python.reset(-9, 5, -.3, 8.6); this.world.ring.visible = false; this.energy = 100; this.want = -.3; this.idle = 0; this.strike = null; this.cool = 0; this.cover = 0; this.evaded = 0; this.coiling = 0;
    this.raid = new Raid(this); this.drift = new Drift(this.world.scene, this.terrain); this.tracks = new Tracks(this.world); this.danger = { state: 'away', t: 26 }; this.jolt = 0; this.tally = {}; this.shoal = new Shoal(this.world.scene, this.terrain); this.turtles = new Baskers(this.world, this.sound); this.under = false; this.breath = 1; this.near = false; this.bitten = 0;
    this.crocs = new Crocs(this.world, this.sound, (what, why, cost) => { if (why === 'bite') { this.energy -= cost; this.bitten = .6; this.jolt = .5; this.sound.thud(); this.under = false; } else if (why === 'missed') { this.score += 15; this.dodged = (this.dodged || 0) + 1; this.tell('score'); } this.tell(what, why); }); this.elders = new Elders(this.world, this.sound); this.herd = new Herd(this.world, this.sound); this.troop = new Troop(this.world, this.sound);
    this.spawn('frog', -1, 2.5); this.spawn('mouse', 1.5, -5); this.spawn('lizard', -13, -5); this.spawn('bird', 6, 7); for (let i = 0; i < 7; i++) this.populate(12);
  }
  get lurker() { return this.crocs.now; }
  spawn(kind, x, z) { const q = super.spawn(kind, x, z); if (kind === 'mouse') q.grow(1.5 + (this.python.girth - .37) * 1.6); return q; }
  end(reason) { if (!this.over && this.grip) { this.grip.drop(); this.grip.prey.remove(); this.grip = null; } super.end(reason); }
  dispose() { this.release(); this.bite?.end(); super.dispose(); this.world.shelter = null; this.raid.dispose(); this.drift.dispose(); this.tracks.dispose(); this.sound.wary = false; this.shoal.dispose(); this.turtles.dispose(); this.elders.dispose(); this.herd.dispose(); this.troop.dispose(); this.crocs.dispose(); }
  open = (x, z) => Math.hypot(x, z) < RANGE - 3 && waterDistance(x, z) > .3 && this.terrain.clearance(x, z) > .75;
  populate(min = 20, more = 17) {
    const h = this.python.pos; if (this.prey.filter((p) => p.kind === 'crab').length < 3) for (let i = 0; i < 30; i++) { const z = h.z + (Math.random() - .5) * 2 * (min + more), x = streamX(z) + (Math.random() < .5 ? -1 : 1) * (streamHalf(z) + Math.random() * 1.3), d = Math.hypot(x - h.x, z - h.z); if (d > min && d < min + more && shore(this.terrain, x, z) && this.terrain.clearance(x, z) > .7 && this.prey.every((p) => Math.hypot(p.x - x, p.z - z) > 4)) { this.spawn('crab', x, z); return; } }
    for (let i = 0; i < 60; i++) { const a = Math.random() * TAU, d = min + Math.random() * more, x = h.x + Math.cos(a) * d, z = h.z + Math.sin(a) * d; if (this.open(x, z) && this.prey.every((p) => Math.hypot(p.x - x, p.z - z) > 6)) { const n = (k) => this.prey.filter((p) => p.kind === k).length, frogs = n('frog'), mice = n('mouse'); this.spawn(n('lizard') < 2 ? 'lizard' : n('bird') < 2 && d > 15 ? 'bird' : frogs < 5 && (mice >= 3 || Math.random() < .6) ? 'frog' : 'mouse', x, z); return; } }
  }
  // A climbable tree close by: E or the button sends the python up it, to hang from the low branch out of sight; the same again, or steering off, brings it down.
  climbing(dt, input, camYaw) {
    const p = this.python, was = this.tree, centre = () => { const h = p.here, k = p.girth * PRESS; return [p.pos.x + h[1] * k, h[0] + h[2] * k, p.pos.z + h[3] * k]; }, up = () => [p.here[1], p.here[2], p.here[3]], way = () => { const f = p.way3; return [f.x, f.y, f.z]; }; let a = this.aloft;
    if (!a) {
      this.tree = null; for (const q of this.terrain.perches) { const d = Math.hypot(q.x - p.pos.x, q.z - p.pos.z); if (d < 5.4 && d > q.o.r * 1.4) this.tree = q; } if (this.tree && !was && !p.moult.off) this.tell('tree', 'near'); if (!this.tree || !input.dive || p.moult.off || this.strike || p.climbing || p.slack > .3) return false;
      const T = this.terrain, c = p.c, floors = (x, z) => { let h = 0; for (let i = 24; i <= p.rings; i += 5) { const dx = c[i * 3] - x, dz = c[i * 3 + 2] - z, w = p.r[i] + p.girth; if (dx < w && dx > -w && dx * dx + dz * dz < w * w) h = Math.max(h, (c[i * 3 + 1] + p.r[i] - T.height(x, z)) * Math.sqrt(1 - (dx * dx + dz * dz) / (w * w))); } return h; };
      const R = this.tree.up([p.pos.x, T.height(p.pos.x, p.pos.z) + p.girth * PRESS, p.pos.z], p.heading, p.girth, floors); if (!R) { this.tell('tree', 'blocked'); return false; } p.ride(R, 1); a = this.aloft = { q: this.tree, phase: 'up', push: 0 }; this.climbs = (this.climbs || 0) + 1; this.coiling = this.idle = 0; p.liftTo = p.mouthTo = 0; this.tell('tree', 'up');
    }
    const r = p.route, high = p.y[0] - this.terrain.height(p.pos.x, p.pos.z), down = () => { a.phase = 'down'; p.lookAt = null; p.dart = false; p.ride(a.q.down(centre(), way(), up(), p.girth, input.angle == null ? null : camYaw + input.angle), -1); this.tell('tree', 'down'); };
    p.hang = damp(p.hang, a.phase === 'rest' ? 1 : 0, a.phase === 'lunge' ? 20 : 2, dt); if (p.hang < .004) p.hang = 0;
    if (a.phase === 'up') { p.speed = damp(p.speed, 2.7 * smooth(-.15, 1.2, r.end - r.u), 4, dt); if (p.glide(p.speed * dt, dt)) { a.phase = 'rest'; p.speed = 0; a.t = 0; this.tell('tree', 'rest'); } else if (input.dive && high > 1.6 && r.u > 2) down(); }
    else if (a.phase === 'rest') {
      p.speed = 0; a.t += dt; a.push = input.angle == null ? 0 : a.push + dt; const aim = this.below(); p.lookAt = aim; if (a.t > 4 && Math.floor(a.t / 5) !== Math.floor((a.t - dt) / 5) && !this.prey.some((q) => Math.hypot(q.x - p.pos.x, q.z - p.pos.z) < 9)) this.populate(9, 4);
      if (input.dive || a.push > .4) down();
      else if (input.strike && this.cool <= 0) { const s = p.snout, f = way(), g = aim || { x: s.x + f[0] * 1.6, z: s.z + f[2] * 1.6 }, d = Math.hypot(g.x - p.pos.x, g.z - p.pos.z) || 1, k = p.headLength * .55; a.aim = aim; p.ride(a.q.lunge(centre(), f, up(), p.girth, [g.x - (g.x - p.pos.x) / d * k, this.terrain.height(g.x, g.z) + p.girth * .9, g.z - (g.z - p.pos.z) / d * k]), 0); a.phase = 'lunge'; a.t = 0; a.hit = false; this.energy -= .5; this.sound.strike(); }
    } else if (a.phase === 'lunge') { p.dart = true; p.mouthTo = 1; p.speed = 14; a.t += dt; const end = p.glide(lerp(9, 24, clamp(a.t / .12)) * dt, dt), s = p.snout; for (const q of [...this.prey]) if (!a.hit && !q.gone && q.high < .8 && Math.hypot(q.x - s.x, q.z - s.z) < .95 && s.y - q.y < 1.1) { this.feed(q); a.hit = true; } if (end || a.hit) { a.phase = 'back'; a.t = 0; p.speed = 0; p.dart = false; p.lookAt = null; } }
    else if (a.phase === 'back') { a.t += dt; p.mouthTo = a.hit && a.t < .8 ? .2 * (1 + Math.sin(a.t * 22)) : 0; if (a.t > .25) { p.speed = damp(p.speed, 2.2, 3, dt); p.glide(-Math.min(p.speed, .3 + r.u * 2) * dt, dt); if (r.u < .004) { p.glide(-1, dt); p.speed = 0; a.phase = 'rest'; a.t = 0; this.cool = .3; } } }
    else { p.speed = damp(p.speed, 2.9, 3, dt); if (p.glide(p.speed * dt, dt)) { p.land(); this.aloft = null; p.hang = 0; this.want = p.heading; } }
    return true;
  }
  // Every so often it outgrows its skin: the colours dull, the eyes cloud, and it has to rub the old layer loose on something rough and crawl out of it.
  shedding(dt) {
    const p = this.python, m = p.moult, said = p.shed; p.shed = '';
    if (!m.phase || m.phase === 'left') { if (p.grown >= (this.outgrown ||= 14.5) && !this.aloft && !m.fresh) { this.outgrown = p.grown + 9; m.ripen(); } }
    else if (m.phase === 'dull' && m.dull >= .7 && !p.climbing && !this.strike && p.sunk < .05 && p.speed > 1) { const s = p.snout, near = Math.min(this.terrain.still(s.x, s.z), this.terrain.still(p.pos.x, p.pos.z) - .25); if (near < p.girth + .4 || m.wait > 45) { m.begin(); this.tell('shed', 'off'); } }
    if (said === 'ripe') this.tell('shed', 'ripe'); else if (said === 'done') { this.score += 40; this.energy = Math.min(100, this.energy + 20); this.shed = (this.shed || 0) + 1; this.tell('score'); this.tell('shed', 'done'); }
  }
  below() { const p = this.python; let best = null, score = 5.2; for (const q of this.prey) { const d = Math.hypot(q.x - p.pos.x, q.z - p.pos.z), off = Math.abs(wrap(Math.atan2(q.z - p.pos.z, q.x - p.pos.x) - p.headYaw)); if (!q.gone && !q.aloft && off < 1.25 && d > 1 && d + off < score) { score = d + off; best = q; } } return best; }
  // The long bodies in the pool, as points with a thickness: the fish go round them.
  bodies(croc) { const o = this.solid ||= [], p = this.python; let n = 0; const add = (x, y, z, r) => { const q = o[n++] ||= {}; q.x = x; q.y = y; q.z = z; q.r = r; }; for (let i = 0; i < croc.p.length; i++) { const a = croc.p[i], b = croc.p[Math.min(i + 1, croc.p.length - 1)], w = croc.w[Math.min(i, croc.w.length - 1)]; add(a.x, a.y, a.z, w); add((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, w); } if (p.sunk > .05) for (let i = 0, at = -1; i <= p.rings; i++) if (p.s[i] - at > .35) { at = p.s[i]; add(p.c[i * 3], p.y[i], p.c[i * 3 + 2], p.girth); } o.length = n; return o; }
  target() { const p = this.python, s = p.snout; let best = null, score = 1e9; for (const q of p.sunk > .4 ? this.shoal.fish : this.prey) { if (q.gone || q.aloft) continue; const d = Math.hypot(q.x - s.x, q.z - s.z), off = Math.abs(wrap(Math.atan2(q.z - p.pos.z, q.x - p.pos.x) - p.headYaw)); if (d > REACH + 1.4 || off > .75) continue; if (d + off * 4 < score) { score = d + off * 4; best = q; } } return best; }
  // Coil, launch, and gather the body up again. The body behind the neck holds its ground throughout.
  striking(dt) {
    const k = this.strike, p = this.python; k.t += dt; p.dart = k.phase === 'launch'; p.ahead = k.phase === 'load' ? REACH : k.phase === 'launch' ? k.reach - k.moved : 0;
    if (k.phase === 'load') {
      if (k.wary == null) k.wary = k.aim?.kind === 'fish' ? k.aim.fear : 0; // a fish that has already seen the snake slips the strike
      if (k.aim) p.lookAt = k.aim; // only the head turns; the launch itself curves toward the prey
      p.speed = damp(p.speed, 0, 9, dt); k.coil = p.gather; p.slack = Math.min(k.coil, p.slack + dt * 10); p.liftTo = .5; p.mouthTo = k.t > .1 ? .7 : 0; if (p.speed > .2) p.steer(dt, { want: null, speed: 0, sway: 0, solid: true });
      if (k.t > .19) { k.phase = 'launch'; k.t = 0; if (p.sunk > .4) { this.shoal.startle(p.snout, k.wary > .35 ? k.aim : null); if (k.wary > .35) k.aim = null; } k.moved = 0; k.from = p.length - p.slack; k.reach = k.aim && !k.aim.gone ? clamp(Math.hypot(k.aim.x - p.pos.x, k.aim.z - p.pos.z) - p.headLength * .35, 1.4, REACH + .8) : REACH; this.sound.strike(); }
    } else if (k.phase === 'launch') {
      const v = lerp(38, 22, clamp(k.moved / k.reach)), d = Math.min(v * dt, k.reach - k.moved), before = p.odometer, o = k.aim && !k.aim.gone && k.reach - k.moved > .6 ? k.aim : null; let met = false;
      for (let q = 0; q < d && !met; q += .04) { const e = Math.min(.04, d - q); if (o) p.bend(Math.atan2(o.z - p.pos.z, o.x - p.pos.x), e); met = p.headSpace(p.heading, p.pos.x + Math.cos(p.heading) * .06, p.pos.z + Math.sin(p.heading) * .06) < 0; if (!met) p.advance(Math.cos(p.heading) * e, Math.sin(p.heading) * e, true); } p.travel = p.heading; p.phase = 0; p.lookAt = null; k.met = met;
      k.moved += d; p.slack = Math.max(0, k.coil * (1 - k.moved / k.reach * 1.1)); p.stretch = clamp((k.from + k.moved) / (p.length - p.slack), 1, 1.13); p.mouthTo = 1; p.liftTo = .28;
      const s = p.snout; for (const q of p.sunk > .4 ? this.shoal.fish : [...this.prey]) if (!q.gone && !(q.high > .8) && (q.kind !== 'fish' || Math.abs(q.y - p.y[0]) < .8) && Math.hypot(q.x - s.x, q.z - s.z) < (q.kind !== 'fish' ? 1.05 : q === k.aim ? .95 : .4)) { k.hit = true; k.moved = k.reach; if (!this.hold(q)) this.feed(q); break; }
      if (met || k.moved >= k.reach - .01 || (d > .1 && p.odometer - before < d * .3)) { k.phase = 'recover'; k.t = 0; p.speed = 0; }
    } else { p.mouthTo = k.hit && k.t < .5 ? .35 * (1 + Math.sin(k.t * 26)) * .5 : 0; p.liftTo = 0; p.lookAt = null; if (k.met && k.t < .2) p.back(dt * 2.6); else p.slack = damp(p.slack, 0, 7, dt); if (k.t > (k.hit ? .42 : .3)) { this.strike = null; this.cool = .22; p.mouthTo = 0; } }
  }
  // The pool: E or the button takes the python down and brings it up again; so does running out of breath or of water.
  diving(dt, input) {
    const p = this.python, s = p.snout, d = poolDistance(s.x, s.z), was = this.near; this.near = d < -1; if (this.near && !was) this.tell('pool', 'near');
    if (input.dive && !this.over) { if (this.under) this.under = false; else if (this.near && this.breath > .25 && !this.lurker.biting) { this.under = true; this.dived = true; this.tell('pool', 'down'); } }
    if (this.under && (this.over || this.breath <= 0 || d > -.7)) { this.under = false; this.tell('pool', 'up'); } this.breath = clamp(this.breath + (p.sunk > .35 ? -dt / 18 : dt / 5)); if (this.under && this.breath < .28 && !this.gasp) { this.gasp = true; this.tell('pool', 'air'); } else if (!this.under) this.gasp = false;
    let to = 0; if (this.under) { const fish = this.strike?.aim || this.target(); to = p.speed < .5 && !this.strike ? 9 : fish?.kind === 'fish' ? clamp(WATER - fish.y + .1, .7, 2.8) : 1.9; } p.sunkTo = to;
  }
  // A larger animal, struck on open ground with nothing hunting the snake, is wrapped and squeezed first.
  hold(q) {
    if (q.kind !== 'mouse' || this.danger.state !== 'away' || this.over || this.bitten > 0 || !Catch.room(this.python, this.terrain, q)) return false; const h = this.python.pos;
    for (const l of this.crocs.all) if (l.biting || l.angry || Math.hypot(l.croc.head.x - h.x, l.croc.head.z - h.z) < 9) return false;
    this.grip = new Catch(this.python, this.terrain, q, this.sound); this.danger.t = Math.max(this.danger.t, 3); q.gone = true; this.tell('catch', 'held'); return true;
  }
  holding(dt, input) {
    const g = this.grip, p = this.python; if (input.strike && g.time > .9) g.skip(); if (this.crocs.now.biting && !g.hurried) { g.time = 9; g.skip(); }
    if (g.update(dt)) { this.feed(g.prey, 'held'); this.tell('catch', 'down'); } p.slack = p.slack < .01 ? 0 : damp(p.slack, 0, 16, dt); p.stretch = damp(p.stretch, 1, 9, dt);
    if (g.done) { this.release(); }
  }
  release() { const g = this.grip; if (!g) return; this.grip = null; g.drop(); g.prey.remove(); this.cool = .25; this.idle = 0; this.tell('catch', 'over'); }
  // Prey in the mouth moves with the head, once the head has settled for this frame.
  mouthful(dt) { if (this.grip) this.grip.pose(); if (this.bite) { if (this.bite.update(dt)) { this.bite = null; this.python.mouthTo = 0; } else this.bite.pose(); } }
  feed(q, how = 'seen') { if (this.aloft) how = how === 'held' ? how : ''; const [food, full, size, points] = MEALS[q.band ? 'silver' : q.kind]; this.capture(q, how); this.tally[q.kind] = (this.tally[q.kind] || 0) + 1; this.energy = Math.min(100, this.energy + food); this.full = Math.max(this.full || 0, full); this.python.grow(size * clamp(1.2 - this.python.grown / 60, .12, 1)); this.score += points; this.tell('score'); }
  step(dt, input, camYaw) {
    this.view = camYaw + Math.PI / 2; const p = this.python; if (this.over) { if (this.aloft) p.speed = 0; else p.steer(dt, { want: null, speed: 0, sway: 0 }); p.slack = damp(p.slack, 0, 5, dt); p.dead = damp(p.dead, 1, 4, dt) * (1 - p.high); p.update(dt); this.crocs.update(dt, { noise: 0 }, true); this.elders.update(dt, { x: p.pos.x, z: p.pos.z, noise: 0, high: p.high }); this.herd.update(dt, { x: p.pos.x, z: p.pos.z, noise: 0, high: p.high }); this.troop.update(dt, { x: p.pos.x, z: p.pos.z, noise: 0 }, this.aloft?.q); this.raid.update(dt); this.mouthful(dt); this.drift.update(dt); this.turtles.update(dt, { x: p.pos.x, z: p.pos.z, noise: 0 }); return; }
    this.time += dt; this.cool -= dt; const aloft = !this.grip && this.climbing(dt, this.near ? { ...input, dive: false } : input, camYaw); this.diving(dt, aloft || this.tree ? { ...input, dive: this.near && input.dive } : input); const moving = input.angle != null, sprint = moving && input.sprint && this.energy > 4;
    if (aloft) this.want = p.heading; else if (input.strike && !this.strike && !this.grip && this.cool <= 0) { this.strike = { phase: 'load', t: 0, aim: this.target() }; this.energy -= .5; this.idle = 0; this.coiling = 0; }
    if (this.grip) this.holding(dt, input); else if (aloft) { /* the line it climbs decides */ } else if (this.strike) this.striking(dt);
    else if (moving) { this.idle = 0; this.coiling = 0; p.liftTo = 0; p.lookAt = null; this.want = camYaw + input.angle; const slow = (this.danger.state === 'holding' ? .22 : 1) * (1 - (input.force != null ? 1 - clamp(input.force, .35, 1) : 0)); p.steer(dt, { want: this.want, speed: (sprint ? 8.7 : 4.7) * slow * (1 - .12 * this.cover), agility: sprint ? 4.2 : 3.7, sway: sprint ? .42 : .56, accel: 3.4, solid: true }); }
    else {
      this.idle += dt; const rest = this.idle > 5 && this.coiling < p.length * .82 + 3;
      if (rest) { this.coiling += p.speed * dt; const t = clamp(this.coiling / (p.length * .82)), radius = lerp(1.9 + p.length * .045, p.girth * 2.1, t); const wet = p.sunk > .3 ? smooth(-4.6, -2.8, poolDistance(p.pos.x, p.pos.z)) : 0, home = wrap(Math.atan2(POOL.z - p.pos.z, POOL.x - p.pos.x) - p.travel); p.steer(dt, { want: p.travel + lerp(1, clamp(home, -1, 1), wet), speed: 2.1 * (1 - t * .55), agility: p.speed / (p.sunk > .3 ? lerp(Math.min(3.1, 1.4 + p.length * .07), p.girth * 2.1, t) : radius), sway: 0, accel: 2, solid: true }); }
      else { p.steer(dt, { want: null, speed: 0, accel: 2.4, sway: .5, solid: true }); const t = this.target(); p.lookAt = t; p.liftTo = this.idle > 1.2 ? .55 : .12; }
    }
    if (!this.strike) p.slack = p.slack < .01 ? 0 : damp(p.slack, 0, 9, dt);
    p.update(dt); this.mouthful(dt); this.shedding(dt); const s = p.snout; this.cover = Math.max(this.terrain.coverAt(p.pos.x, p.pos.z), this.submerged, p.high * smooth(1, 2.4, p.y[0] - this.terrain.height(p.pos.x, p.pos.z)));
    for (const q of [...this.prey]) if (!this.strike && !aloft && !q.gone && !(q.high > .5) && Math.hypot(q.x - s.x, q.z - s.z) < .62 + p.girth * .5) this.feed(q);
    if (!this.strike && p.sunk > .4) for (const q of this.shoal.fish) if (!q.gone && Math.hypot(q.x - s.x, q.z - s.z) < .34 + p.girth * .4 && Math.abs(q.y - p.y[0]) < .6) this.feed(q);
    const threat = { x: p.pos.x, y: p.y[0], z: p.pos.z, noise: (.16 + clamp(p.speed / 4.7, 0, 1) * .5 + smooth(5, 8.5, p.speed) * 1.15 + (this.strike?.phase === 'launch' ? .4 : 0)) * (1 - this.cover * .5) * (1 - .85 * p.high) }; const lure = this.aloft?.phase === 'rest' ? { x: p.pos.x, z: p.pos.z } : null;
    this.alarm(p); this.prey.forEach((q) => { if (q.gone) return; const hop = q.hop; q.lure = lure; q.update(dt, threat, this.open); if (q.hop && !hop) this.sound.hop(q.x, q.z); if (q.said) this.sound.said(q.said, q.x, q.z, q.high); }); this.drift.update(dt); this.turtles.update(dt, threat);
    this.crocs.update(dt, threat, false); threat.high = p.high; this.elders.update(dt, threat); this.herd.update(dt, threat, this.crocs.all); this.troop.update(dt, threat, this.aloft?.q); const { croc, biting } = this.crocs.pool; this.shoal.update(dt, threat, { x: croc.head.x, y: croc.head.y, z: croc.head.z, noise: biting ? 1.3 : .05 }, this.bodies(croc)); if (this.shoal.flash && this.under) this.sound.dart(this.shoal.school.x, this.shoal.school.z);
    for (const q of [...this.prey]) if (Math.hypot(q.x - p.pos.x, q.z - p.pos.z) > 42) { this.prey.splice(this.prey.indexOf(q), 1); q.remove(); } if (this.prey.length < 11) this.populate(this.prey.length < 6 ? 14 : 22);
    // A meal holds hunger off for a few seconds; after that it rises gently and levels out, so regular eating always keeps up.
    if (this.grip) this.full = Math.max(this.full || 0, .2); this.full = Math.max(0, (this.full || 0) - dt); this.energy -= dt * ((this.full ? 0 : .95 + Math.min(.6, this.time * .0025)) + (sprint ? 1.1 : 0)); this.points = (this.points || 0) + dt; if (this.points >= 1) { this.points -= 1; this.score += 1; this.tell('score'); }
    this.jolt = Math.max(0, this.jolt - dt); this.stream(dt); this.pools(); this.raid.update(dt); this.marks(dt); if (this.energy <= 0) { this.energy = 0; this.end(this.bitten > 0 ? 'crocodile' : this.struck > 0 ? 'hawk' : 'hunger'); } this.struck = Math.max(0, (this.struck || 0) - dt); this.bitten = Math.max(0, this.bitten - dt);
  }
  marks(dt) { const p = this.python, T = this.terrain, m = this.tracks; if (!this.aloft) m.python(p, T); for (const l of this.crocs.all) if (Math.hypot(l.croc.x - p.pos.x, l.croc.z - p.pos.z) < 26) m.crocodile(l.croc, T); m.update(dt, p.pos.x, p.pos.z); }
  // The animals watch one another too: small ones leap away from a crocodile on the move and freeze beneath the hawk, and butterflies scatter from anything sudden.
  alarm(p) {
    const h = shared.uHawk.value, s = this.danger.state, over = h.w > .25 && (s === 'circling' || s === 'diving'), flies = this.world.butterflies; this.sound.wary = s !== 'away';
    for (const q of this.prey) { if (q.gone) continue; if (over && Math.hypot(q.x - h.x, q.z - h.y) < 6.5) q.shade(h.x, h.y); }
    if (over) flies.startle(h.x, h.y, 3); if (s === 'holding' && this.was !== s) { const g = this.raid.goal; flies.startle(g.x, g.z, 9); for (const q of this.prey) if (Math.hypot(q.x - g.x, q.z - g.z) < 7) { q.frozen = 0; q.startle(g.x, g.z, .1); } } this.was = s;
    if (this.strike?.phase === 'launch') flies.startle(p.pos.x, p.pos.z, 4);
    for (const e of this.elders.all) if (e.speed > .2) for (const q of this.prey) if (Math.hypot(q.x - e.x, q.z - e.z) < .3 * e.S) q.startle(e.x, e.z, .1);
    for (const l of this.crocs.all) { const c = l.croc, lunge = l.biting, pace = Math.abs(c.speed); if (!lunge && pace < .22) continue; const r = lunge ? 8 : 4 + Math.min(2, pace * 1.2); for (const q of this.prey) { const a = Math.hypot(q.x - c.head.x, q.z - c.head.z), b = Math.hypot(q.x - c.x, q.z - c.z); if (Math.min(a, b) < (q.kind === 'frog' ? r : r * .8)) q.startle(a < b ? c.head.x : c.x, a < b ? c.head.z : c.z, lunge ? 0 : .1); } if (lunge) flies.startle(c.head.x, c.head.z, 7); }
  }
  // What the player needs while a hawk is about: where to hide, whether it is working, and how long is left.
  refuge() {
    const h = this.danger, on = !this.over && (h.state === 'circling' || h.state === 'diving'); if (!on) { this.world.shelter = this.haven = null; return null; }
    const c = this.nearestCover(); if (!this.haven || c.d < Math.hypot(this.haven.x - this.python.pos.x, this.haven.z - this.python.pos.z) - this.haven.r - 1.5 || (c.cave && c.d < 0)) this.haven = c; const safe = this.cover > .5;
    this.world.shelter = { x: this.haven.x, z: this.haven.z, r: this.haven.r, level: safe ? .3 : 1 }; return { x: this.haven.x, z: this.haven.z, pool: !!this.haven.pool, cave: !!this.haven.cave, safe, left: h.state === 'circling' ? clamp(h.t / h.total) : 0 };
  }
  nearestCover() { const p = this.python.pos; let best = null, d = 1e9; for (const c of this.terrain.cover) { if (c.cave) continue; const q = Math.hypot(c.x - p.x, c.z - p.z) - c.r; if (q < d) { d = q; best = c; } } { const q = Math.hypot(CAVE.dx - p.x, CAVE.dz - p.z), into = Math.hypot(CAVE.x - p.x, CAVE.z - p.z) - CAVE.r; if (Math.min(q, into + 4) < d || into < 0) return { x: CAVE.dx - .6, z: CAVE.dz, r: 1.7, d: into < 0 ? into : q, cave: true }; } const w = poolDistance(p.x, p.z) + 1.6; if (w < d && this.crocs.pool.asleep) return { x: POOL.x, z: POOL.z, r: POOL.r, d: w, pool: true }; return { x: best.x, z: best.z, r: best.r, d }; }
  // Safe from the air once the head and the middle of the body are well down.
  get submerged() { const p = this.python; return p.under ? smooth(.25, .6, Math.min(p.sunk, p.sink[p.rings >> 1])) : 0; }
}

// A calm documentary shot behind the menu.
export class Attract extends Mode {
  constructor(...a) { super(...a, 'attract'); this.world.ring.visible = false; this.python.reset(-4, 3, .1, 13); this.spawn('frog', 2.6, -3.2); }
  step(dt) { const p = this.python, h = p.pos; this.time += dt; const out = Math.max(0, Math.hypot((h.x + 5) / 1.3, h.z) - 5), home = Math.atan2(-h.z, -5 - h.x), want = out > 0 ? p.travel + clamp(wrap(home - p.travel), -.5, .5) : p.travel + .25 * Math.sin(this.time * .3); if ((this.look = (this.look || 0) - dt) <= 0) { this.look = .12; this.veer = wrap(p.around(want, 7) - want); } p.steer(dt, { want: want + this.veer, solid: true, speed: 1.35 + .5 * Math.sin(this.time * .5), sway: .55, agility: .9, accel: 1 }); p.update(dt); this.prey.forEach((q) => q.update(dt, null, (x, z) => arenaDistance(x, z) < -2 && streamDistance(x, z) > .5 && Math.hypot(x - h.x, z - h.z) > 4, true)); this.stream(dt); this.pools(); }
}

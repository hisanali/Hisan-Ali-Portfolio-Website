import * as THREE from 'three';
import { Frog, Rat } from './animals.js';
import { TAU, clamp, damp, lerp, noise, smooth, wrap } from './util.js';

export class Prey {
  constructor(scene, terrain, kind, model) {
    this.kind = kind; this.scene = scene; this.terrain = terrain; this.group = new THREE.Group(); this.body = new THREE.Group(); this.group.add(this.body); this.x = this.z = 0; this.y = 0; this.yaw = Math.random() * TAU; this.t = Math.random() * 9; this.fear = 0; this.wait = 1 + Math.random() * 3; this.hop = null; this.flee = 0; this.speed = 0; this.gone = false; this.size = kind === 'frog' ? 1.08 : 1.1; this.high = 0;
    this.model = model || (kind === 'frog' ? new Frog() : new Rat()); this.body.add(this.model.root); this.gait = {};
    this.group.scale.setScalar(this.size); scene.add(this.group);
  }
  place(x, z) { this.x = x; this.z = z; this.y = this.terrain.height(x, z); this.hop = null; this.fear = this.flee = 0; this.gone = false; this.group.visible = true; this.group.position.set(x, this.y, z); }
  grow(size) { this.size = size; this.group.scale.setScalar(size); }
  remove() { this.scene.remove(this.group); this.gone = true; this.model.dispose(); }
  jump(angle, distance, time) { this.hop = { t: 0, time, x0: this.x, z0: this.z, x1: this.x + Math.cos(angle) * distance, z1: this.z + Math.sin(angle) * distance, y0: this.y, high: distance * .32 }; this.yaw = angle; const p = { x: this.hop.x1, z: this.hop.z1 }; this.terrain.resolve(p, .5); this.hop.x1 = p.x; this.hop.z1 = p.z; }
  // Something other than the python: it runs from there, after a moment to notice.
  startle(x, z, delay = 0) { if (this.gone || this.flee > .8 || this.scare) return; this.scare = { x, z, t: delay + Math.random() * .22 }; }
  // Under a hawk's shadow everything small goes flat and still, and bolts once it has passed.
  shade(x, z) { if (this.gone || this.flee) return; if (!(this.frozen > 0)) this.hush = .12 + Math.random() * .25; this.frozen = .9 + (this.t % .6); this.dread = { x, z }; }
  // threat: { x, z, noise } – noise comes from the python's speed and is muffled by cover.
  update(dt, threat, allowed, calm) {
    this.t += dt; const dx = this.x - (threat?.x ?? 1e6), dz = this.z - (threat?.z ?? 1e6), d = Math.hypot(dx, dz); let away = Math.atan2(dz, dx);
    if (this.scare && (this.scare.t -= dt) <= 0) { this.from = this.scare; this.scare = null; this.frozen = 0; this.flee = this.kind === 'mouse' ? 2 : 1.5; this.wait = 0; }
    if (this.frozen > 0) { this.frozen -= dt; this.hush -= dt; if (d < 1.5 + this.fear) this.frozen = 0; else if (this.frozen <= 0 && this.kind === 'mouse') this.startle(this.dread.x, this.dread.z); } const still0 = this.frozen > 0 && this.hush <= 0;
    if (!this.flee) this.from = null; else if (this.from && d > 2.2) away = Math.atan2(this.z - this.from.z, this.x - this.from.x);
    if (threat && !this.flee) { const facing = Math.cos(wrap(this.yaw - (away + Math.PI))), sense = (this.kind === 'mouse' ? 8.4 : 6.6) * threat.noise * lerp(.72, 1.12, facing * .5 + .5) * (still0 ? .5 : 1); this.fear = clamp(this.fear + dt * (d < sense ? 1.1 + (1 - d / sense) * 2.4 : -.5)); if (d < 1.1) this.fear = 1; if (this.fear >= 1) { this.flee = this.kind === 'mouse' ? 2.6 : 2.2; this.wait = 0; } }
    this.flee = Math.max(0, this.flee - dt); if (!this.flee && this.fear >= 1) this.fear = .35;
    const fleeing = this.flee > 0, ok = (a, r) => !allowed || allowed(this.x + Math.cos(a) * r, this.z + Math.sin(a) * r);
    const choose = (r) => { const base = fleeing ? away + (Math.random() - .5) * .9 : this.lure && Math.random() < .75 ? Math.atan2(this.lure.z - this.z, this.lure.x - this.x) + (Math.random() - .5) * .7 : Math.random() * TAU; for (let i = 0; i < 9; i++) { const a = base + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .5; if (ok(a, r)) return a; } return null; };
    if (this.kind === 'frog') {
      if (this.hop) {
        const h = this.hop; h.t += dt / h.time; const q = clamp(h.t); this.x = lerp(h.x0, h.x1, q); this.z = lerp(h.z0, h.z1, q); const g = this.terrain.height(h.x1, h.z1); this.y = Math.max(lerp(h.y0, g, q) + Math.sin(q * Math.PI) * h.high, this.terrain.height(this.x, this.z)); this.body.rotation.x = -Math.cos(q * Math.PI) * .5 * smooth(0, .12, q) * smooth(1, .85, q); if (h.t >= 1) { this.hop = null; this.landed = .22; this.wait = fleeing ? .1 : calm ? 3 + Math.random() * 4 : 1.8 + Math.random() * 3.4; }
      } else { this.body.rotation.x = damp(this.body.rotation.x, 0, 20, dt); if (!still0) this.wait -= dt; else this.wait = Math.max(this.wait, .3); this.y = damp(this.y, this.terrain.height(this.x, this.z), 14, dt); if (this.wait <= 0) { const r = fleeing ? 2.9 : calm ? 1 : 1.5, a = choose(r); if (a != null) this.jump(a, r, fleeing ? .33 : .36); else this.wait = .5; } }
      // Folds deep to land and just before it goes; between hops the throat flutters, the eyes blink and it shifts its gaze.
      this.landed = Math.max(0, (this.landed || 0) - dt); const still = !this.hop && !this.flee, ready = still && this.wait < .18 ? 1 - this.wait / .18 : 0, glance = noise(this.t * .35, 5);
      this.crouch = damp(this.crouch || 0, Math.max(Math.sin(this.landed / .22 * Math.PI) * 1.2, ready * .9, this.fear * .7, still0 ? 1.05 : 0), 22, dt); this.look = damp(this.look || 0, still && !still0 ? (glance > .25 ? .16 : glance < -.25 ? -.16 : 0) : 0, 6, dt);
      this.blink = (this.blink ?? 2) - dt; if (this.blink < -.2) this.blink = 2 + Math.random() * 4;
      this.model.pose({ air: this.hop ? clamp(this.hop.t) : null, crouch: this.crouch, throat: .5 + .5 * Math.sin(this.t * (13 + this.fear * 6)) * smooth(-.4, .2, noise(this.t * .5, 9)), blink: this.blink < 0 ? Math.sin(-this.blink / .2 * Math.PI) : 0, look: this.look });
    } else {
      if (!still0) this.wait -= dt; let want = 0;
      if (fleeing) { want = 6.1; if (this.wait <= 0) { this.goal = choose(3) ?? away + Math.PI; this.wait = .35 + Math.random() * .3; } }
      else if (this.wait <= 0) { this.run = this.run ? 0 : 1; this.goal = choose(2.5) ?? this.yaw + Math.PI; this.wait = this.run ? .5 + Math.random() * 1.1 : 1.4 + Math.random() * 2.8; }
      if (!fleeing) want = this.run ? 1.9 : 0; if (calm && want) want = 2.6; if (still0) want = 0; if (want && !ok(this.goal ?? this.yaw, 1.2)) this.goal = choose(2) ?? this.yaw + Math.PI;
      this.speed = damp(this.speed, want, still0 ? 26 : 9, dt); if (want) this.yaw += wrap((this.goal ?? this.yaw) - this.yaw) * (1 - Math.exp(-9 * dt)); this.x += Math.cos(this.yaw) * this.speed * dt; this.z += Math.sin(this.yaw) * this.speed * dt; this.terrain.resolve(this, .35); this.stride = (this.stride || 0) + this.speed * dt * 12;
      const run = smooth(.2, 2.5, this.speed), up = !still0 && !run && Math.sin(this.t * .7) > .55 ? 1 : 0; this.upright = damp(this.upright || 0, Math.max(up, still0 ? 0 : this.fear * .6) * (1 - run), still0 ? 16 : 6, dt); this.y = damp(this.y, this.terrain.height(this.x, this.z), 18, dt);
      this.flat = damp(this.flat || 0, still0 ? 1 : 0, 14, dt); this.body.scale.set(1 + .06 * this.flat, 1 - .15 * this.flat, 1); const calmly = (1 - run) * (1 - this.fear) * (1 - this.flat), spin = wrap(this.yaw - (this.faced ?? this.yaw)) / Math.max(dt, .001); this.faced = this.yaw; this.bent = damp(this.bent || 0, clamp(-spin * .07, -.5, .5), 8, dt); this.wash = damp(this.wash || 0, this.upright > .5 && noise(this.t * .5, 4) > .1 ? calmly : 0, 6, dt); this.gazed = damp(this.gazed || 0, noise(this.t * .6, 8) * .7 * calmly, 9, dt);
      this.model.pose({ t: this.t, stride: this.stride, run: smooth(.1, .9, this.speed), gallop: smooth(2.6, 4.6, this.speed), upright: this.upright, wash: this.wash, lookY: this.gazed, sniff: Math.sin(this.t * 26) * .022 * smooth(-.1, .3, noise(this.t * .9, 2)) * (.3 + calmly) * (1 - this.flat), turn: this.bent, breath: Math.sin(this.t * lerp(9, 23, this.flat)) * lerp(.008, .017, this.flat) });
    }
    this.group.position.set(this.x, this.y, this.z); this.group.rotation.y = Math.PI / 2 - this.yaw;
  }
}

// The bay on the farm road: what it does when nobody is asking anything of it, how one walks round it, and how it sounds.
import * as THREE from '../vendor/three.module.js';
import { Horse, loadHorse } from './horse.js';
import { heightAt } from './layout.js';
import { country } from './land.js';

const { clamp, damp } = THREE.MathUtils, wrap = a => a - Math.PI * 2 * Math.round(a / (Math.PI * 2)), Z = -6.95, W = -176, E = -114; // it keeps to the level stretch, between the gate and the first bend, and to its own side, so that there is room to go by
// what is hard in the way: from the quarters to the chest, then up the neck to the poll
const BODY = [[-0.92, 0.30], [-0.55, 0.40], [-0.10, 0.42], [0.35, 0.38], [0.72, 0.30], [1.05, 0.22], [1.42, 0.17]], NEAR2 = 3.2 * 3.2;

export class Roam {
  constructor(scene, renderer, camera, sound) {
    this.sound = sound; this.h = null; this.rand = THREE.MathUtils.seededRandom; this.t = 5; this.what = 'stand'; this.dir = -1; this.to = -132; this.last = [false, false, false, false]; this.d = 1e9; this.shove = 0; this.met = false; this.len = 9; this.up = 0;
    this.ready = loadHorse().then(async () => { const h = new Horse({ seed: 0.31 }); h.place(-122, Z + 0.1, -Math.PI / 2 + 0.12, heightAt); h.update(1 / 60, heightAt); await renderer.compileAsync(h.group, camera, scene).catch(() => { }); h.group.visible = false; scene.add(h.group); this.h = h; }).catch(e => console.warn('the horse did not come', e));
  }
  next() {
    const h = this.h, r = Math.random(); if (this.what !== 'stand') { this.what = 'stand'; this.t = 7 + r * 9; return; }
    const x = h.pos.x, far = this.dir < 0 ? x - W : E - x; if (far < 14) this.dir *= -1; const room = this.dir < 0 ? x - W : E - x;
    this.what = r < 0.62 || room < 26 ? 'walk' : r < 0.86 ? 'trot' : 'gallop'; if (this.what === 'gallop' && room < 40) this.what = 'trot'; this.to = x + this.dir * Math.min(room, this.what === 'walk' ? 10 + 14 * Math.random() : this.what === 'trot' ? 26 + 20 * Math.random() : 60); this.t = 90;
  }
  /** p: the player; pv: how fast they come. */
  update(dt, p, pv, cam, on) {
    const h = this.h; if (!h) return; const cd = Math.hypot(cam.x - h.pos.x, cam.z - h.pos.z), see = on && country(cam.x, cam.z) && cd < 190; h.group.visible = see; if (!see) { this.d = 1e9; return; }
    h.lod(cd > (h.k ? 15 : 17) ? 1 : 0); const dx = p.x - h.pos.x, dz = p.z - h.pos.z, d = this.d = Math.hypot(dx, dz), a = wrap(Math.atan2(dx, dz) - h.yaw);
    // it watches whoever comes, as far round as a neck will go; and it lets a quiet person walk up, but not one who runs
    h.lookTo = d < 11 && Math.abs(a) < 2.5 && h.v < 3 ? { yaw: clamp(a, -1.05, 1.05), pitch: d < 2.2 ? 0.16 : 0.02 } : null;
    if (d < 5.5 && pv > 3.6 && this.what !== 'trot') { this.dir = dx > 0 ? -1 : 1; if ((this.dir < 0 ? h.pos.x - W : E - h.pos.x) < 9) this.dir *= -1; const room = this.dir < 0 ? h.pos.x - W : E - h.pos.x; this.what = 'trot'; this.to = h.pos.x + this.dir * Math.min(room, 24); this.t = 60; }
    else if (d < 4.5 && pv < 3.6 && this.what === 'walk' && Math.abs(wrap(this.dir * Math.PI / 2 - h.yaw)) < 0.5 && Math.abs(a) < 1.2) { this.what = 'stand'; this.t = 6; } else if (d < 4 && this.what === 'stand') this.t = Math.max(this.t, 4);
    // leant on, it gives way and walks off a little
    this.shove = this.met ? this.shove + dt : Math.max(0, this.shove - dt); this.met = false; if (this.shove > 0.6 && this.what === 'stand' && Math.abs(a) > 0.8) { const o = Math.sin(h.yaw) < 0 ? -1 : 1, room = o < 0 ? h.pos.x - W : E - h.pos.x; if (room > 3) { this.shove = 0; this.dir = o; this.what = 'walk'; this.to = h.pos.x + o * Math.min(room, 6); this.t = 20; } }
    if ((this.t -= dt) < 0) this.next(); const left = (this.to - h.pos.x) * this.dir;
    if (this.what === 'stand') { h.want = 0; h.turn = damp(h.turn, 0, 5, dt); }
    else {
      const top = { walk: 1.5, trot: 3.5, gallop: 9.0 }[this.what], e = wrap(this.dir * Math.PI / 2 + clamp((h.pos.z - Z) * 0.35, -0.5, 0.5) * this.dir - h.yaw); // round first, at a walk, and then away
      const ahead = d < 3.4 && Math.abs(a) < 0.7, most = h.v > 0.9 && Math.abs(e) > 0.5 ? 0.12 : 0.70, turn = clamp(e * 1.6, -most, most); h.want = ahead ? 0 : Math.abs(e) > 0.5 ? 0.30 : Math.min(top, Math.sqrt(Math.max(0, left) * 5.2) + 0.3); h.turn = damp(h.turn, ahead ? 0 : turn, 4, dt);
      if (left < 0.25) { this.what = 'stand'; this.t = 7 + 9 * Math.random(); }
    }
    h.update(dt, heightAt);
    h.legs.forEach((l, i) => { if (l.landed) { l.landed = false; if (cd < 60) this.sound?.hoof(l.at.x, l.at.z, h.v); } });
  }
  /** Keep a person of radius r out of it. */
  push(p, r) {
    const h = this.h; if (!h?.group.visible) return; const dx = p.x - h.pos.x, dz = p.z - h.pos.z; if (dx * dx + dz * dz > NEAR2) return; const s = Math.sin(h.yaw), c = Math.cos(h.yaw), n = h.look.yaw;
    for (const [k, q] of BODY) { const b = k > 0.8 ? n * (k - 0.8) * 1.1 : 0, f = 0.8 * (k > 0.8) + (k > 0.8 ? k - 0.8 : k) * Math.cos(b), g = k > 0.8 ? (k - 0.8) * Math.sin(b) : 0, x = p.x - h.pos.x - s * f - c * g, z = p.z - h.pos.z - c * f + s * g, d = Math.hypot(x, z), m = q + r; if (d < m) { const w = d > 1e-4 ? (m - d) / d : 0; p.x += x * w; p.z += z * w; this.met = true; } }
  }
  /** How near its flank is behind the player, so the eye can go up and look over its back. */
  veil(x, z, dx, dz, max) {
    const h = this.h; if (!h?.group.visible || this.d > 5) return null; const s = Math.sin(h.yaw), c = Math.cos(h.yaw);
    for (let t = 0.1; t < max; t += 0.1) for (const [k, q] of BODY) if (k < 1.1 && Math.hypot(x + dx * t - h.pos.x - s * k, z + dz * t - h.pos.z - c * k) < q + 0.12) return { d: t, y: h.pos.y + (k > 0.8 ? 2.1 : 1.72) }; return null;
  }
  /** And if it walks into the eye, the eye goes up over it, no quicker than it comes. */
  lift(C, dt) {
    const h = this.h; if (!h?.group.visible || this.d > 7) { this.up = 0; return; } const s = Math.sin(h.yaw), c = Math.cos(h.yaw); let m = 9; for (const [k, q] of BODY) m = Math.min(m, Math.hypot(C.x - h.pos.x - s * k, C.z - h.pos.z - c * k) - q);
    const y = h.pos.y + 1.92 - 1.2 * clamp(m / 0.35, 0, 1); const to = m < 0.35 && C.y < y && C.y > h.pos.y + 0.7 ? y - C.y : 0; this.up = to > this.up ? Math.min(to, this.up + dt * 5) : Math.max(to, this.up - dt * 2); C.y += this.up;
  }
  /** The boom stops short of it. */
  boom(x, y, z, dx, dy, dz, max, dt) {
    const to = this.reach(x, y, z, dx, dy, dz, max); this.len = to < this.len ? Math.max(to, Math.min(this.len, max) - dt * 9) : to; return Math.min(max, this.len); // not all at once: it is a beast that has walked by, not a wall
  }
  reach(x, y, z, dx, dy, dz, max) {
    const h = this.h; if (!h?.group.visible || this.d > 7) return max; const s = Math.sin(h.yaw), c = Math.cos(h.yaw);
    if (y + dy * max - h.pos.y > 2.05) return max; // it already looks down over the back of it
    for (let t = 0.3; t < max; t += 0.08) { const Y = y + dy * t - h.pos.y; if (Y > 2.3 || Y < 0.6) continue; for (const [k, q] of BODY) if (Y < (k > 0.8 ? 2.3 : 1.86) && Math.hypot(x + dx * t - h.pos.x - s * k, z + dz * t - h.pos.z - c * k) < q + 0.16) return Math.max(0.3, t - 0.1); } return max;
  }
}

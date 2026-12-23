// Swimming in the sea. Walk in from the sand until it is too deep to stand, or dive from a pontoon or the
// raft. The pier is high enough to swim beneath; pontoons, walls and boats are not.

import * as THREE from 'three';
import type { Input } from '../core/input';
import { angleLerp, type Player } from '../world/actors';
import { PIER, RAFT, SWIM_OUT } from './coast';
import type { Deck } from './deck';
import { riverAt } from './network';
import { deckAt } from './parkland';
import { BOUNDS, SEA_LEVEL } from './plan';
import { pushOut, type Solids } from './solids';
import { coastZ, type Terrain } from './terrain';

const DEEP = 0.5, STAND = 0.4, SPEED = 2.65, BODY = 0.34;
const low = (d: Deck) => d.kind === 'pontoon' || d.kind === 'finger' || d.kind === 'raft', solidDeck = (d: Deck) => d.kind !== 'pier' && d.kind !== 'steps';

export class SeaSwim {
  /** Swimming in the sea, rather than in somebody's pool. */
  active = false;
  /** Dry land to come back to after a break in the game. */
  readonly shore = { x: 0, z: 0 };
  private jump?: { t: number; ax: number; ay: number; az: number; bx: number; by: number; bz: number; up: boolean };
  private told = 0;

  constructor(private p: Player, private terrain: Terrain, private solids: Solids, private say: (text: string) => void) { this.shore.x = p.x; this.shore.z = p.z; }

  private within(x: number, z: number) { return z > 178 && z < Math.min(coastZ(x) + SWIM_OUT, BOUNDS.z1 - 3) && x > BOUNDS.x0 + 8 && x < 176; }
  /** Open sea, deep enough to swim in and with nothing built across it. */
  open(x: number, z: number, depth = DEEP) { return this.within(x, z) && this.terrain.water(x, z) > depth && !deckAt(x, z, BODY, solidDeck); }
  private level(x: number, z: number) { const r = riverAt(x, z); return r.d < 0 ? Math.max(SEA_LEVEL, r.level) : SEA_LEVEL; }
  private body(x: number, z: number) { return Math.max(this.level(x, z) - 0.72 + 0.27 * this.p.stride + 0.04 * Math.sin(this.p.phase), this.terrain.landHeight(x, z) - 0.22); }

  /** A walker is stopped by deep water: true when they swim on instead. */
  wade(from: { x: number; z: number }, dx: number, dz: number) {
    const { p } = this, l = Math.hypot(dx, dz);
    if (this.active || p.bikeSelected || p.carSeat || l < 1e-4 || deckAt(from.x, from.z) || this.terrain.water(from.x, from.z) < 0.12) return false;
    const x = from.x + dx / l * 0.3, z = from.z + dz / l * 0.3;
    if (!this.open(x, z, 0.42)) return false;
    this.shore.x = from.x; this.shore.z = from.z;
    this.active = true; p.waterPose = 'swim'; p.x = from.x + dx; p.z = from.z + dz; p.y = this.body(p.x, p.z);
    return true;
  }

  /** Where F would take them: off the edge of a pontoon, or up out of the water. */
  spot(): { label: string; x: number; z: number; up: boolean } | undefined {
    const { p } = this;
    if (p.carSeat || p.bikeSelected || this.jump) return undefined;
    if (this.active) {
      const d = deckAt(p.x, p.z, 1.5, low); if (!d) return undefined;
      const dx = p.x - d.x, dz = p.z - d.z, clamp = THREE.MathUtils.clamp, u = clamp(dx * d.c - dz * d.s, -d.hw + 0.4, d.hw - 0.4), v = clamp(dx * d.s + dz * d.c, -d.hd + 0.4, d.hd - 0.4), q = { x: d.x + u * d.c + v * d.s, z: d.z - u * d.s + v * d.c };
      this.solids.push(q, 0.36);
      return deckAt(q.x, q.z, 0.05, low) ? { label: 'Climb out', ...q, up: true } : undefined;
    }
    const d = deckAt(p.x, p.z, 0, low); if (!d) return undefined;
    const dx = p.x - d.x, dz = p.z - d.z, u = dx * d.c - dz * d.s, v = dx * d.s + dz * d.c;
    let best: { label: string; x: number; z: number; up: boolean } | undefined, near = 1.15;
    for (const [side, a, b] of [[d.hw - u, d.hw + 1.1, v], [d.hw + u, -d.hw - 1.1, v], [d.hd - v, u, d.hd + 1.1], [d.hd + v, u, -d.hd - 1.1]]) {
      const x = d.x + a * d.c + b * d.s, z = d.z - a * d.s + b * d.c;
      if (side < near && this.open(x, z) && !this.solids.near(x, z, 0.6).some(o => pushOut({ x, z }, 0.45, o))) { near = side; best = { label: 'Dive in', x, z, up: false }; }
    }
    return best;
  }
  /** F was pressed. */
  use() {
    const at = this.spot(), { p } = this; if (!at) return false;
    if (!at.up) { this.shore.x = p.x; this.shore.z = p.z; }
    const by = at.up ? this.terrain.ground(at.x, at.z) : this.level(at.x, at.z) - 0.72;
    this.jump = { t: 0, ax: p.x, ay: p.y, az: p.z, bx: at.x, by, bz: at.z, up: at.up };
    this.active = true; p.vx = p.vz = 0; p.waterPose = at.up ? 'climb' : 'jump'; p.rot = Math.atan2(at.x - p.x, at.z - p.z);
    return true;
  }

  /** One step in the water. False when they are on dry land. */
  step(dt: number, input: Input, yaw: number, time: number) {
    if (!this.active) return false;
    const { p, terrain } = this, j = this.jump;
    if (j) {
      j.t = Math.min(1, j.t + dt / (j.up ? 0.64 : 0.55)); const e = j.t * j.t * (3 - 2 * j.t);
      p.x = j.ax + (j.bx - j.ax) * e; p.z = j.az + (j.bz - j.az) * e;
      p.y = j.ay + (j.by - j.ay) * (j.up ? Math.sin(j.t * Math.PI / 2) : j.t * j.t) + Math.sin(j.t * Math.PI) * (j.up ? 0.15 : 0.5);
      p.animate(dt, 0, 1);
      if (j.t === 1) { this.jump = undefined; if (j.up) this.leave(); else p.waterPose = 'swim'; }
      return true;
    }
    const dx = input.x * Math.cos(yaw) - input.y * Math.sin(yaw), dz = -input.x * Math.sin(yaw) - input.y * Math.cos(yaw), fast = SPEED * (input.sprinting ? 1.4 : 1);
    p.vx = THREE.MathUtils.damp(p.vx, dx * fast, 6, dt); p.vz = THREE.MathUtils.damp(p.vz, dz * fast, 6, dt);
    const go = (vx: number, vz: number) => {
      const q = { x: p.x + vx * dt, z: p.z + vz * dt };
      for (const o of this.solids.near(q.x, q.z, 1)) if (!deckAt(o.x, o.z)) pushOut(q, BODY, o);
      this.posts(q);
      // Either still in open water, or far enough up the sand to stand.
      const wading = this.within(q.x, q.z) && !deckAt(q.x, q.z, 0, solidDeck) && terrain.water(q.x, q.z) <= STAND && terrain.landHeight(q.x, q.z) - terrain.landHeight(p.x, p.z) < 0.35;
      if (!this.open(q.x, q.z, STAND) && !wading) return false;
      p.x = q.x; p.z = q.z;
      return true;
    };
    if (Math.hypot(p.vx, p.vz) > 0.02 && !go(p.vx, p.vz)) {
      let ok = false;
      for (const a of [0.5, -0.5, 1, -1, 1.4, -1.4]) { const c = Math.cos(a), s = Math.sin(a); if (go((p.vx * c - p.vz * s) * c, (p.vx * s + p.vz * c) * c)) { ok = true; break; } }
      if (!ok) { p.vx *= 0.5; p.vz *= 0.5; }
      if (time > this.told && p.z + 1 > Math.min(coastZ(p.x) + SWIM_OUT, BOUNDS.z1 - 3)) { this.told = time + 12; this.say('That is far enough out. The buoys mark the edge'); }
    }
    const effort = Math.min(1, Math.hypot(p.vx, p.vz) / SPEED);
    if (effort > 0.09) p.rot = angleLerp(p.rot, Math.atan2(p.vx, p.vz), dt * 7);
    p.animate(dt, effort, 1.6); p.y = this.body(p.x, p.z);
    if (terrain.water(p.x, p.z) <= STAND) this.leave();
    return true;
  }
  /** The pier's piles, two rows of them in every bay. */
  private posts(q: { x: number; z: number }) {
    if (Math.abs(q.x - PIER.x) > 3.2 || q.z < PIER.z0 || q.z > PIER.z1) return;
    const bay = (PIER.z1 - PIER.z0) / 6;
    for (const side of [-2, 2]) for (const row of [1.2, 5.2]) {
      const k = Math.round((q.z - PIER.z0 - row) / bay), z = PIER.z0 + row + k * bay, dx = q.x - PIER.x - side, dz = q.z - z, d = Math.hypot(dx, dz), r = BODY + 0.17;
      if (d < r && d > 1e-4) { q.x += dx / d * (r - d); q.z += dz / d * (r - d); }
    }
  }
  private leave() { this.active = false; this.p.waterPose = undefined; this.p.vx = this.p.vz = 0; this.p.y = this.terrain.ground(this.p.x, this.p.z); if (Math.hypot(this.p.x - RAFT.x, this.p.z - RAFT.z) > 4) { this.shore.x = this.p.x; this.shore.z = this.p.z; } }
}

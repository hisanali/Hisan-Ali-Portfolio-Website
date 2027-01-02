// Benches, café chairs, picnic rugs, jetties and a swing that the player can use.

import type { RestSpot } from '../config/rest';
import type { Player } from '../world/actors';
import type { Perch } from './park';
import { swingAngle } from './motion';
import { SWING_LONG } from './park-kit';

const CELL = 8, REACH = 1.7;

export class Seats {
  private cells = new Map<string, Perch[]>();
  private on?: Perch;
  constructor(private player: Player, perches: Perch[], private ground: (x: number, z: number) => number, private taken: (x: number, z: number) => boolean) {
    this.add(perches);
  }
  add(perches: Perch[]) {
    for (const p of perches) { const k = this.key(p.x, p.z); const c = this.cells.get(k); if (c) c.push(p); else this.cells.set(k, [p]); }
  }
  remove(perches: Perch[]) { for (const p of perches) { const c = this.cells.get(this.key(p.x, p.z)), i = c?.indexOf(p) ?? -1; if (i >= 0) c!.splice(i, 1); } }
  private key(x: number, z: number) { return Math.floor(x / CELL) + ',' + Math.floor(z / CELL); }
  get sitting() { return !!this.on; }
  /** What is being sat on. */
  get kind() { return this.on?.kind; }
  /** The swing in use, if any. */
  get swing() { return this.on?.swing ?? -1; }
  /** A free seat within reach, on the same level. */
  spot(): Perch | undefined {
    const p = this.player; let best: Perch | undefined, near = REACH;
    if (this.on || p.unavailable || p.bikeSelected || p.stack.count) return undefined;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const s of this.cells.get(this.key(p.x + i * CELL, p.z + j * CELL)) ?? []) {
      const d = Math.min(Math.hypot(s.x - p.x, s.z - p.z), Math.hypot(s.outX - p.x, s.outZ - p.z) + 0.2);
      if (d < near && !this.taken(s.x, s.z) && Math.abs(p.y - this.ground(s.outX, s.outZ)) < 0.9) { near = d; best = s; }
    }
    return best;
  }
  /** The seat somebody at that point is on, for a friend whose message only says where they are. */
  at(x: number, z: number) {
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const s of this.cells.get(this.key(x + i * CELL, z + j * CELL)) ?? []) if (Math.hypot(s.x - x, s.z - z) < (s.swing === undefined ? 0.3 : 1.6)) return s;
    return undefined;
  }
  sit() {
    const s = this.spot(), p = this.player; if (!s) return false;
    this.on = s; p.vx = p.vz = 0;
    p.restAt({ id: 'park', group: 'park', kind: s.kind, label: s.label, x: s.x, y: s.y, z: s.z, rot: s.ry, exitX: s.outX, exitZ: s.outZ, seat: s.seat, recline: s.recline } as RestSpot);
    return true;
  }
  stand() {
    const p = this.player, s = this.on; if (!s) return;
    this.on = undefined; p.restAt(undefined); p.x = s.outX; p.z = s.outZ; p.y = this.ground(p.x, p.z);
  }
  /** True while a seat decides where the player is. Any push of the stick gets them up. */
  step(dt: number, t: number, push: number) {
    const s = this.on, p = this.player; if (!s) return false;
    if (push > 0.3) { this.stand(); return true; }
    if (s.swing !== undefined) { const a = swingAngle(t, s.swing); p.x = s.x - Math.sin(a) * SWING_LONG * Math.sin(s.ry); p.z = s.z - Math.sin(a) * SWING_LONG * Math.cos(s.ry); p.y = s.y + (1 - Math.cos(a)) * SWING_LONG; }
    p.animate(dt, 0, 1); return true;
  }
}

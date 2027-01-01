// Over the garden fence. Somebody who keeps walking (or pedalling) into a low fence, a hedge, a holding
// wall or the lip of a bank hops over it: a look at where it would land first, then one smooth arc.

import type { Player } from '../world/actors';
import { deckAt } from './parkland';
import { BOUNDS } from './plan';
import { pushOut, type Solid, type Solids } from './solids';
import type { Terrain } from './terrain';

/** The furthest a hop reaches, and how far down and up it may land. */
const REACH = 2.7, DOWN = 2.5, UP = 1.6;

export class Vault {
  private press = 0;
  private hop?: { x: number; y: number; z: number; tx: number; ty: number; tz: number; t: number; long: number; high: number };
  constructor(private terrain: Terrain, private solids: Solids, private others: (x: number, z: number) => Solid[]) {}
  get active() { return !!this.hop; }

  /** Is there a dry, clear place to stand here? */
  private stand(x: number, z: number) {
    const { terrain: t } = this;
    if (x < BOUNDS.x0 + 1 || x > BOUNDS.x1 - 1 || z < BOUNDS.z0 + 1 || z > BOUNDS.z1 - 1 || deckAt(x, z, 0.2) || t.water(x, z) > -0.05) return false;
    const hit = t.net.query(x, z); if (hit?.span && hit.d < 0.6) return false;
    const q = { x, z }; if (this.solids.push(q, 0.42)) return false;
    return !this.others(x, z).some(o => pushOut(q, 0.42, o));
  }
  /** What is in the way here: nothing, only things low enough to clear, or something that cannot be. */
  private between(x: number, z: number): 0 | 1 | 2 {
    const { terrain: t } = this, q = { x, z }; let low: 0 | 1 = 0;
    if (deckAt(x, z) || t.water(x, z) > 0) return 2;
    const hit = t.net.query(x, z); if (hit?.span && hit.d < 0.3) return 2;
    for (const o of this.solids.near(x, z, 0.3)) if (pushOut({ x, z }, 0.26, o)) { if (!o.low) return 2; low = 1; }
    return this.others(x, z).some(o => pushOut(q, 0.26, o)) ? 2 : low;
  }
  /** The nearest good landing that way, if what stops the player is something to be hopped. */
  look(x: number, z: number, dx: number, dz: number) {
    const { terrain: t } = this, y0 = t.ground(x, z); let low = false, steep = false, top = y0, was = y0;
    for (let d = 0.15; d <= REACH; d += 0.15) {
      const px = x + dx * d, pz = z + dz * d, what = this.between(px, pz); if (what === 2) return undefined;
      const y = t.ground(px, pz); low ||= what === 1; steep ||= Math.abs(y - was) > 0.3; top = Math.max(top, y + (what ? 0.95 : 0)); was = y;
      if (d > 0.8 && !low && !steep) return undefined;
      if (what || d < 0.7 || !(low || steep)) continue;
      if (y - y0 > UP) return undefined;
      if (y0 - y > DOWN) return undefined;
      if (this.stand(px, pz)) return { x: px, y, z: pz, top, long: d };
    }
    return undefined;
  }

  /** After each step of walking: `want` is where the legs were taking the player, `went` how far that way they got. */
  watch(dt: number, p: Player, wantX: number, wantZ: number, went: number) {
    const want = Math.hypot(wantX, wantZ);
    if (want < 0.4 * dt || went > want * 0.4) { this.press = Math.max(0, this.press - dt * (want ? 1 : 4)); return; }
    // On a road or a path it takes a longer push, so that nobody cutting a bend goes over the rail by accident.
    this.press += dt; if (this.press < 0.2) return;
    if (this.press < 0.6 && (this.terrain.net.query(p.x, p.z)?.d ?? 9) < 0.1) return;
    this.press = 0;
    const dx = wantX / want, dz = wantZ / want; let to = this.look(p.x, p.z, dx, dz);
    // Met at a slant, a fence is taken square on.
    if (!to) for (const o of [...this.solids.near(p.x, p.z, 0.7)]) {
      if (!o.low) continue;
      const q = { x: p.x, z: p.z }; if (!pushOut(q, 0.6, o)) continue;
      const nx = p.x - q.x, nz = p.z - q.z, n = Math.hypot(nx, nz); if (n < 1e-4 || (nx * dx + nz * dz) / n < 0.45) continue;
      if (to = this.look(p.x, p.z, nx / n, nz / n)) break;
    }
    if (!to) return;
    // A bicycle comes down on both its wheels.
    const ty = p.cycling ? this.terrain.cycle(to.x, to.z, p.rot).y : to.y;
    // The higher it goes the longer it takes, or a hop up a bank is a shot from a gun.
    const high = to.top + 0.05, lift = Math.max(0.28, high - (p.y + ty) / 2);
    this.hop = { x: p.x, y: p.y, z: p.z, tx: to.x, ty, tz: to.z, t: 0, long: Math.max(0.34 + 0.13 * to.long + 0.06 * Math.max(0, p.y - ty), Math.sqrt(lift * 0.55)), high };
  }

  /** Carries the player over. True while they are in the air. */
  step(dt: number, p: Player) {
    const h = this.hop; if (!h) return false;
    h.t = Math.min(1, h.t + dt / h.long); const { t } = h;
    // One arc through both ends, just clearing the top of what is crossed.
    const mid = (h.y + h.ty) / 2, lift = Math.max(0.28, h.high - mid);
    p.x = h.x + (h.tx - h.x) * t; p.z = h.z + (h.tz - h.z) * t; p.y = h.y + (h.ty - h.y) * t + 4 * t * (1 - t) * lift;
    if (t === 1) this.hop = undefined;
    return true;
  }
  stop() { this.hop = undefined; this.press = 0; }
}

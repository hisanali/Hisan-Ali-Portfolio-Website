import { type CharacterRenderer, type Look, type Pose, randomLook } from '../gfx/characters';

// Passers-by. They only stroll along the two pavements and are never customers, so they need
// no pathfinding: each keeps to a lane and is put back at the far end once out of sight.

/** Lanes along the shop-side pavement (clear of the lamp posts) and the park side across the road. */
const NEAR = [2.15, 2.48];
const FAR = [13.5, 14.05, 14.55];
/** How far from the player a walker may get before being recycled. */
const RANGE = 34;

interface Walker {
  x: number;
  z: number;
  /** The lane this walker keeps to; z drifts off it to step around the player. */
  lane: number;
  dir: 1 | -1;
  speed: number;
  phase: number;
  /** Seconds left standing still (people stop to look around now and then). */
  rest: number;
  stride: number;
  look: Look;
  /** Kept off the street by the density; comes back in from the far end. */
  away?: boolean;
}

const pose: Pose = { phase: 0, stride: 0, carrying: false, sitting: false, hop: 0 };

export class Walkers {
  private list: Walker[] = [];
  /** 0..1: the share of passers-by out on the street (fewer late at night, and on low quality). */
  density = 1;

  constructor(near = 4, far = 6) {
    for (let i = 0; i < near + far; i++) {
      const lanes = i < near ? NEAR : FAR;
      const w: Walker = { x: 0, z: lanes[i % lanes.length], lane: lanes[i % lanes.length], dir: 1, speed: 1, phase: Math.random() * 6, rest: 0, stride: 1, look: randomLook() };
      this.reset(w, 0, (Math.random() * 2 - 1) * RANGE);
      this.list.push(w);
    }
  }

  private reset(w: Walker, centre: number, offset?: number) {
    w.dir = Math.random() < 0.5 ? 1 : -1;
    w.speed = 1.15 + Math.random() * 0.75;
    w.look = randomLook();
    // Come in from the end they will walk away from.
    w.x = centre + (offset ?? -w.dir * (RANGE - Math.random() * 4));
    w.rest = 0;
  }

  /** True when a passer-by who is out stands inside the box. */
  busy(x0: number, x1: number, z0: number, z1: number): boolean {
    const out = Math.round(this.list.length * this.density);
    for (let i = 0; i < out; i++) {
      const w = this.list[i];
      if (!w.away && w.x > x0 && w.x < x1 && w.z > z0 && w.z < z1) return true;
    }
    return false;
  }

  draw(chars: CharacterRenderer, dt: number, playerX: number, playerZ: number) {
    // Walkers past the density cut are simply not out tonight; they keep their place for later.
    const out = Math.round(this.list.length * this.density);
    for (let i = out; i < this.list.length; i++) this.list[i].away = true;
    for (let i = 0; i < out; i++) {
      const w = this.list[i];
      if (w.away) { w.away = false; this.reset(w, playerX); }
      if (w.rest > 0) {
        w.rest -= dt;
      } else {
        w.x += w.dir * w.speed * dt;
        if (Math.random() < dt * 0.03) w.rest = 1.5 + Math.random() * 3;
      }
      if (Math.abs(w.x - playerX) > RANGE) this.reset(w, playerX);
      // Step around the player rather than through them.
      let aim = w.lane;
      const ahead = (playerX - w.x) * w.dir;
      if (ahead > -0.9 && ahead < 2.6 && Math.abs(playerZ - w.lane) < 0.85) {
        aim = playerZ >= w.lane ? playerZ - 0.95 : Math.min(2.5, playerZ + 0.95);
        if (aim < 0.9) aim = Math.min(2.5, playerZ + 0.95);
      }
      const dz = aim - w.z;
      w.z += dz * Math.min(1, dt * 3.5);
      const target = w.rest > 0 ? 0 : 1;
      w.stride += (target - w.stride) * Math.min(1, dt * 10);
      w.phase += dt * (4.2 + w.speed * 1.9) * (0.25 + w.stride);
      pose.phase = w.phase;
      pose.stride = w.stride;
      chars.draw(w.x, 0, w.z, Math.atan2(w.dir, Math.max(-0.7, Math.min(0.7, dz * 0.9))), w.look, pose);
    }
  }
}

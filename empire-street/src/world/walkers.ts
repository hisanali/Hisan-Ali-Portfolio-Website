import { ridgeHeight, ridgeSlope } from '../config/ridge';
import { type CharacterRenderer, type Look, type Pose, randomLook } from '../gfx/characters';

// Passers-by. They only stroll along the two pavements and are never customers, so they need
// no pathfinding: each keeps to a lane and is put back at the far end once out of sight.

/** Lanes along the shop-side pavement (clear of the lamp posts) and the park side across the road. */
const NEAR = [0.86, 1.48];
const FAR = [14.25, 14.8, 15.32];
/** How far from the player a walker may get before being recycled. */
const RANGE = 34;
function pavement(x:number,lane:number){
  const t=Math.min(1,Math.max(0,(x-620)/5));
  return lane+t*(lane<3?.22:1.05);
}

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
  slot: number;
  activity?: 'dog' | 'run' | 'shop';
  /** Kept off the street by the density; comes back in from the far end. */
  away?: boolean;
}

const pose: Pose = { phase: 0, stride: 0, carrying: false, sitting: false, hop: 0 };

export class Walkers {
  private list: Walker[] = [];
  /** 0..1: the share of passers-by out on the street (fewer late at night, and on low quality). */
  density = 1;
  phase: 'night' | 'morning' | 'day' = 'morning';
  wet = false;

  constructor(near = 4, far = 6, phase: Walkers['phase'] = 'morning', wet = false) {
    this.phase = phase;
    this.wet = wet;
    for (let i = 0; i < near + far; i++) {
      const lanes = i < near ? NEAR : FAR;
      const w: Walker = { slot: i, x: 0, z: lanes[i % lanes.length], lane: lanes[i % lanes.length], dir: 1, speed: 1, phase: Math.random() * 6, rest: 0, stride: 1, look: randomLook() };
      this.reset(w, 0, (Math.random() * 2 - 1) * RANGE);
      this.list.push(w);
    }
  }

  private reset(w: Walker, centre: number, offset?: number) {
    w.dir = Math.random() < 0.5 ? 1 : -1;
    w.speed = 1.15 + Math.random() * 0.75;
    w.look = randomLook();
    // Choose routines only at entry so clothes and companions never pop in mid-walk.
    w.activity = undefined;
    if (w.slot === 0 || w.slot === 5) {
      w.activity = 'dog';
      w.speed = 1.45;
    } else if (!this.wet && (w.slot === 4 || (this.phase === 'morning' && w.slot === 2))) {
      w.activity = 'run';
      w.speed = 3.15;
      Object.assign(w.look, { hat: 'cap', hatColor: w.look.shirt, shorts: true, skirt: 0, bag: 0, shoes: 0xffffff });
    } else if (this.phase !== 'night' && w.slot % 3 === 1) {
      w.activity = 'shop';
      w.look.bag = 0;
    }
    // Come in from the end they will walk away from.
    w.x = centre + (offset ?? -w.dir * (RANGE - Math.random() * 4));
    w.z = pavement(w.x,w.lane);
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
        if (w.activity !== 'run' && Math.random() < dt * 0.03) w.rest = 1.5 + Math.random() * 3;
      }
      if (Math.abs(w.x - playerX) > RANGE) this.reset(w, playerX);
      // Step around the player rather than through them.
      let aim = pavement(w.x,w.lane);
      const ahead = (playerX - w.x) * w.dir;
      if (ahead > -0.9 && ahead < 2.6 && Math.abs(playerZ - aim) < 0.85) {
        const mid = pavement(w.x,w.lane < 3 ? 1.1 : 14.8);
        aim = mid + (playerZ >= mid ? -.66 : .66);
      }
      const dz = aim - w.z;
      w.z += dz * Math.min(1, dt * 3.5);
      const target = w.rest > 0 ? 0 : 1;
      w.stride += (target - w.stride) * Math.min(1, dt * 10);
      w.phase += dt * (4.2 + w.speed * 1.9) * (0.25 + w.stride);
      pose.jogging = w.activity === 'run';
      pose.groceryBasket = w.activity === 'shop';
      pose.dog = w.activity === 'dog';
      pose.phase = w.phase;
      pose.stride = w.stride;
      pose.umbrella=this.wet;
      chars.draw(w.x, w.x>=620?-.12:ridgeHeight(w.x), w.z, Math.atan2(w.dir, Math.max(-0.7, Math.min(0.7, dz * 0.9))), w.look, pose);
    }
  }
}

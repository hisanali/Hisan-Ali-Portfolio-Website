import * as THREE from 'three';
import { ECON, playerCarry, playerSpeed } from '../config/economy';
import type { ItemKind } from '../config/types';
import type { CharacterRenderer, Look, Pose } from '../gfx/characters';
import { PLAYER_LOOK, TRAY_TABLE_Y } from '../gfx/characters';
import { CarryStack, ItemPool } from '../gfx/items';
import type { Input } from '../core/input';
import { type AABB, type NavGrid, resolveCircle } from './nav';

export function angleLerp(a: number, b: number, k: number): number {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * Math.min(1, k);
}

const pose: Pose = { phase: 0, stride: 0, carrying: false, sitting: false, hop: 0 };
const tmp = new THREE.Vector3();

/** Anything that walks: customers, staff and the player share this. */
export class Actor {
  x = 0;
  z = 0;
  y = 0;
  rot = 0;
  speed = 2.5;
  phase = Math.random() * 6;
  stride = 0;
  hop = 0;
  protected reachTime = 0;
  protected reachAngle = 0;
  sitting = false;
  mealTray = false;
  groceryBasket = false;
  wiping = false;
  /** Running on the spot (a treadmill). */
  jog = false;
  passenger = false;
  rearOccupied = false;
  cycling = false;
  pedal = 0;
  curling = false;
  /** Asleep on a bed: drawn flat on the back. */
  lying = false;
  stack: CarryStack;
  private path: number[] = [];
  private pathIdx = 0;
  arrived = true;
  /** Facing to settle into after arriving (optional). */
  faceAfter: number | null = null;

  constructor(pool: ItemPool, public look: Look) {
    this.stack = new CarryStack(pool);
  }

  goTo(nav: NavGrid, x: number, z: number) {
    this.followPath(nav.findPath(this.x, this.z, x, z));
  }

  followPath(waypoints: number[]) {
    this.path = waypoints;
    this.pathIdx = 0;
    this.arrived = false;
    this.sitting = false;
  }

  goStraight(x: number, z: number) {
    this.path = [x, z];
    this.pathIdx = 0;
    this.arrived = false;
  }

  stop() { this.path = []; this.arrived = true; }

  reachToward(x: number, z: number, delay = 0) {
    this.reachAngle = Math.atan2(x - this.x, z - this.z);
    this.reachTime = 0.5 + delay;
  }

  /** Advance along the current path. */
  step(dt: number) {
    let moving = false;
    if (!this.arrived) {
      let budget = this.speed * dt;
      while (budget > 0 && this.pathIdx < this.path.length) {
        const tx = this.path[this.pathIdx];
        const tz = this.path[this.pathIdx + 1];
        const dx = tx - this.x;
        const dz = tz - this.z;
        const d = Math.hypot(dx, dz);
        if (d <= budget) {
          this.x = tx;
          this.z = tz;
          budget -= d;
          this.pathIdx += 2;
        } else {
          this.x += (dx / d) * budget;
          this.z += (dz / d) * budget;
          this.rot = angleLerp(this.rot, Math.atan2(dx, dz), dt * 12);
          budget = 0;
          moving = true;
        }
      }
      if (this.pathIdx >= this.path.length) this.arrived = true;
    }
    const facing = this.reachTime > 0 ? this.reachAngle : this.faceAfter;
    if (this.arrived && facing !== null) this.rot = angleLerp(this.rot, facing, dt * 12);
    this.animate(dt, moving || this.jog ? 1 : 0, this.speed);
  }

  animate(dt: number, target: number, speed: number) {
    this.stride += (target - this.stride) * Math.min(1, dt * 12);
    this.phase += dt * (4.2 + speed * 1.9) * (0.25 + this.stride);
    this.hop = Math.max(0, this.hop - dt * 4);
    this.reachTime = Math.max(0, this.reachTime - dt);
  }

  stackBase(out: THREE.Vector3): THREE.Vector3 {
    const s = this.look.scale;
    // Level with the hands; a seated customer's food sits on the table instead.
    if (this.mealTray && this.sitting) return out.set(this.x + Math.sin(this.rot) * 0.68, TRAY_TABLE_Y, this.z + Math.cos(this.rot) * 0.68);
    if (this.passenger) return out.set(this.x, this.y + 0.81*s, this.z);
    if (this.cycling && this.rearOccupied) return out.set(this.x + Math.sin(this.rot)*.50*s, this.y+.94*s, this.z + Math.cos(this.rot)*.50*s);
    if (this.cycling) return out.set(this.x - Math.sin(this.rot)*0.43*s, this.y + 0.64*s, this.z - Math.cos(this.rot)*0.43*s);
    const h = this.sitting ? 0.68 : 0.74;
    return out.set(this.x + Math.sin(this.rot) * 0.46 * s, this.y + h * s, this.z + Math.cos(this.rot) * 0.46 * s);
  }

  /** Where a newly received item should land (top of the carried stack). */
  stackTop(out: THREE.Vector3): THREE.Vector3 {
    this.stackBase(out);
    return this.groceryBasket ? out : this.stack.top(out.x, out.y, out.z, out);
  }

  draw(chars: CharacterRenderer, dt: number, visible = true) {
    if (visible) {
      pose.phase = this.phase;
      pose.passenger = this.passenger || undefined;
      pose.pedal = this.cycling ? this.pedal : undefined;
      pose.groceryBasket = this.groceryBasket || undefined;
      pose.mealTray = this.mealTray || undefined;
      pose.curling = this.curling || undefined;
      pose.wiping = this.wiping || undefined;
      pose.stride = this.stride;
      pose.carrying = this.groceryBasket || this.stack.count > 0;
      pose.reach = this.reachTime > 0 && this.reachTime < 0.5 ? Math.sin(this.reachTime * Math.PI * 2) : undefined;
      pose.heldItem = chars.recording ? this.stack.items[this.groceryBasket ? this.stack.count - 1 : 0]?.kind : undefined;
      pose.sitting = this.sitting && !this.lying;
      pose.lying = this.lying;
      pose.hop = this.hop;
      chars.draw(this.x, this.y, this.z, this.rot, this.look, pose);
    }
    this.stackBase(tmp);
    this.stack.update(dt, tmp.x, tmp.y, tmp.z, this.rot, visible, this.groceryBasket);
  }

  give(product: string, kind: ItemKind, from: THREE.Vector3) {
    this.stack.push(product, kind, from.x, from.y, from.z);
  }
}

export class Player extends Actor {
  vx = 0;
  vz = 0;
  transferTimer = 0;
  bikeSelected = false;
  private stepDist = 0;
  onStep: (() => void) | null = null;

  constructor(pool: ItemPool) {
    super(pool, PLAYER_LOOK);
  }

  capacity(level: number) { return playerCarry(level); }

  move(dt: number, input: Input, speedLevel: number, obstacles: AABB[], yaw = 0) {
    if (this.passenger) return;
    this.cycling = this.bikeSelected && this.z >= 0;
    const max = playerSpeed(speedLevel) * (this.cycling ? 1.72 : 1);
    // "Up" on the stick walks into the screen whichever way the camera is turned.
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    const tx = (input.x * cos - input.y * sin) * max;
    const tz = (-input.x * sin - input.y * cos) * max;
    // Snappy acceleration, slightly softer stop: feels responsive under a thumb.
    const accel = (tx !== 0 || tz !== 0) ? 16 : 13;
    const k = Math.min(1, dt * accel);
    this.vx += (tx - this.vx) * k;
    this.vz += (tz - this.vz) * k;
    const sp = Math.hypot(this.vx, this.vz);
    let strideSpeed = sp;
    if (sp > 0.05) {
      const startX = this.x, startZ = this.z;
      this.x += this.vx * dt;
      this.z += this.vz * dt;
      resolveCircle(this, 0.38, obstacles);
      if (sp > 0.6) this.rot = angleLerp(this.rot, Math.atan2(this.vx, this.vz), dt * 14);
      if (this.cycling) {
        const distance = Math.hypot(this.x - startX, this.z - startZ);
        this.pedal = (this.pedal + distance * 1.8) % (Math.PI * 2);
        strideSpeed = dt > 0 ? distance / dt : 0;
      }
      this.stepDist += sp * dt;
      if (this.stepDist > 1.25) { this.stepDist = 0; if (!this.cycling) this.onStep?.(); }
    } else {
      this.vx = 0;
      this.vz = 0;
      if (this.reachTime > 0) this.rot = angleLerp(this.rot, this.reachAngle, dt * 14);
    }
    this.speed = max;
    this.animate(dt, Math.min(1, strideSpeed / max), max);
  }

  get moving() { return Math.hypot(this.vx, this.vz) > 0.8; }
}

export const TRANSFER = ECON.player.transferInterval;

import { MathUtils } from 'three';
import type { Input } from '../core/input';
import type { AABB } from './nav';
import { angleLerp, type Player } from './actors';

const clamp = MathUtils.clamp;
export type WaterPose = 'jump' | 'swim' | 'climb';

export class SwimArea {
  constructor(private w: AABB, private shore = false) {}

  contains(x: number, z: number) {
    return x > this.w.x0 && x < this.w.x1 && z > this.w.z0 && z < this.w.z1;
  }
  private t = 0;
  private ax = 0;
  private az = 0;
  private bx = 0;
  private bz = 0;
  private ay = 0;

  /** Called after a walking step crosses the coping. A restored swimmer starts in the water. */
  enter(p: Player, oldX: number, oldZ: number) {
    const w = this.w;
    if (!this.contains(p.x, p.z) || p.carSeat || p.passenger) return;
    p.cycling = false;
    if (this.shore || this.contains(oldX, oldZ)) {
      p.waterPose = 'swim';
      p.y = this.shore ? this.seaHeight(p) : -0.82;
      return;
    }
    const dx = p.x - oldX,
      dz = p.z - oldZ,
      length = Math.hypot(dx, dz);
    p.rot = Math.atan2(dx, dz);
    this.transition(
      p,
      'jump',
      clamp(p.x + (0.9 * dx) / length, w.x0 + 0.7, w.x1 - 0.7),
      clamp(p.z + (0.9 * dz) / length, w.z0 + 0.7, w.z1 - 0.7),
    );
  }

  private transition(p: Player, pose: WaterPose, x: number, z: number) {
    this.t = 0;
    this.ax = p.x;
    this.az = p.z;
    this.ay = p.y;
    this.bx = x;
    this.bz = z;
    p.vx = p.vz = 0;
    p.waterPose = pose;
  }

  private seaHeight(p: Player) {
    const depth = MathUtils.smoothstep(this.w.z1-p.z,0,1.25);
    return -0.10 + depth * (-0.72 + 0.27*p.stride + 0.04*Math.sin(p.phase));
  }

  move(p: Player, dt: number, input: Input, yaw: number) {
    const w = this.w;
    if (p.waterPose !== 'swim') {
      const jump = p.waterPose === 'jump';
      this.t = Math.min(1, this.t + dt / (jump ? 0.5 : 0.64));
      const t = this.t,
        ease = t * t * (3 - 2 * t);
      p.x = MathUtils.lerp(this.ax, this.bx, ease);
      p.z = MathUtils.lerp(this.az, this.bz, ease);
      p.y =
        MathUtils.lerp(this.ay, jump ? -0.82 : 0.03, jump ? t * t : Math.sin((t * Math.PI) / 2)) +
        Math.sin(t * Math.PI) * (jump ? 0.53 : 0.15);
      p.animate(dt, 0, 1);
      if (t === 1) p.waterPose = jump ? 'swim' : undefined;
      return;
    }
    const dx = input.x * Math.cos(yaw) - input.y * Math.sin(yaw);
    const dz = -input.x * Math.sin(yaw) - input.y * Math.cos(yaw);
    p.vx = MathUtils.damp(p.vx, dx * 2.65, 6, dt);
    p.vz = MathUtils.damp(p.vz, dz * 2.65, 6, dt);
    if (this.shore && p.z+p.vz*dt >= w.z1 && dz > 0) {
      p.z = w.z1+.08;
      p.y = 0;
      p.waterPose = undefined;
      return;
    }
    p.x = clamp(p.x + p.vx * dt, w.x0 + 0.26, w.x1 - 0.26);
    p.z = clamp(p.z + p.vz * dt, w.z0 + 0.26, w.z1 - (this.shore ? 0 : 0.26));
    const effort = Math.hypot(p.vx, p.vz) / 2.65;
    if (effort > 0.09) p.rot = angleLerp(p.rot, Math.atan2(p.vx, p.vz), dt * 7);
    p.animate(dt, effort, 1.6);
    p.y = -0.82 + 0.31 * p.stride + 0.036 * Math.sin(p.phase);
    if (this.shore) {
      p.y = this.seaHeight(p);
      return;
    }
    const ex = dx < -0.2 && p.x <= w.x0 + 0.27 ? -1 : dx > 0.2 && p.x >= w.x1 - 0.27 ? 1 : 0;
    const ez = dz < -0.2 && p.z <= w.z0 + 0.27 ? -1 : dz > 0.2 && p.z >= w.z1 - 0.27 ? 1 : 0;
    if (ex || ez) {
      // Take one edge at corners so hands and feet land together on solid coping.
      const across = ex && (!ez || Math.abs(dx) >= Math.abs(dz));
      const x = across ? (ex < 0 ? w.x0 - 0.48 : w.x1 + 0.48) : p.x;
      const z = across ? p.z : ez < 0 ? w.z0 - 0.48 : w.z1 + 0.48;
      p.rot = Math.atan2(x - p.x, z - p.z);
      this.transition(p, 'climb', x, z);
    }
  }
}

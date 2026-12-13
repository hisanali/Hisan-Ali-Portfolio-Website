import { angleLerp, type Player } from './actors';

export type Gesture = 'hug' | 'hands';
export function available(p: Player) {
  return !p.unavailable && !p.sitting && !p.cycling && !p.kite && !p.stack.count;
}

/** Render-only pairing. Neither player can move the other player's collision body or saved position. */
export class Together {
  private age = 0;
  private yaw: number;
  constructor(readonly a: Player, readonly b: Player, readonly kind: Gesture) {
    this.yaw = Math.atan2(a.z-b.z,b.x-a.x);
  }
  clear() { this.a.together = this.b.together = undefined; }
  update(dt: number) {
    const {a,b,kind} = this, hug = kind === 'hug';
    this.age += dt;
    const dx = b.x-a.x, dz = b.z-a.z, distance = Math.hypot(dx,dz);
    const duration = hug ? 3.2 : 12;
    if (this.age >= duration || distance > 2.5 || Math.abs(a.y-b.y) > .38 ||
        !available(a) || !available(b) || (hug && Math.max(a.stride,b.stride) > .55)) {
      this.clear();
      return false;
    }
    const k = Math.min(1,this.age/.32,(duration-this.age)/.32);
    // The inviter leads the turn when both walk. Keep the final heading at rest.
    if (!hug && (a.stride > .25 || b.stride > .25)) {
      this.yaw = angleLerp(this.yaw, a.stride > .25 ? a.rot : b.rot, dt*12);
    } else if (hug && distance > .2) {
      this.yaw = angleLerp(this.yaw, Math.atan2(-dz,dx), dt*12);
    }
    const half = (hug ? .25 : .43)*(a.look.scale+b.look.scale)/2;
    const pose = (p:Player,side:number) => {
      const target = this.yaw + (hug ? side*Math.PI/2 : 0);
      p.together = {
        x:p.x+((a.x+b.x)/2-side*half*Math.cos(this.yaw)-p.x)*k,
        z:p.z+((a.z+b.z)/2+side*half*Math.sin(this.yaw)-p.z)*k,
        rot:angleLerp(p.rot,target,k), side, kind, k,
      };
    };
    pose(a,1); pose(b,-1);
    return true;
  }
}

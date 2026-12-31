import * as THREE from 'three';
import { angleLerp, type Player } from './actors';
import { kitStep } from './kit-motion';

export type Gesture = 'hug' | 'hands';
export type Three = [number, number, number];
/** Where one hand of a hug lies on the other person, in the world: its place, where the fingers and the thumb point, and the elbow. */
export interface Hold { at: Three; along: Three; thumb: Three; elbow: Three }
/** Arms round somebody: how far they have closed, how much bigger the other person is, and the right hand and the left. */
export interface Hug { k: number; taller: number; sway: number; hands: [Hold, Hold] }
export interface Paired {
  x: number; z: number; rot: number; side: number; kind: Gesture; k: number;
  /** Steps taken to come together, on top of the walking a person does anyway. */
  stride: number; step: number;
  hug?: Hug;
  /** The place the two hands meet, seen from this person, and how far the arms have swung forward. */
  meet?: Three; swing: number;
}
export function available(p: Player) {
  return !p.unavailable && !p.sitting && !p.cycling && !p.kite && !p.stack.count;
}

const ease = THREE.MathUtils.smootherstep, damp = THREE.MathUtils.damp;
const hold = (): Hold => ({ at: [0, 0, 0], along: [0, 0, 0], thumb: [0, 0, 0], elbow: [0, 0, 0] });
const HUG = 3.7, HANDS = 24;
interface Side { p: Player; side: number; x: number; z: number; px: number; pz: number; rot: number; vx: number; vz: number; stride: number; step: number; hug: Hug }

/** Render-only pairing. Neither player can move the other player's collision body or saved position. */
export class Together {
  private age = 0; private yaw: number; private coming = 0; private left = 0; private time = 0; private swing = 0;
  private sides: [Side, Side]; private still = 0;
  /** Who walks first; the other comes along. */
  leader?: Player;
  constructor(readonly a: Player, readonly b: Player, readonly kind: Gesture) {
    this.yaw = Math.atan2(a.z-b.z,b.x-a.x);
    const at = (p: Player, side: number): Side => ({ p, side, x: p.x, z: p.z, px: p.x, pz: p.z, rot: p.rot, vx: 0, vz: 0, stride: 0, step: 0, hug: { k: 0, taller: 0, sway: 0, hands: [hold(), hold()] } });
    this.sides = [at(a, 1), at(b, -1)];
    // They walk up to each other, at a walking pace.
    const far = Math.abs(Math.hypot(b.x-a.x,b.z-a.z)/2-this.half);
    this.coming = THREE.MathUtils.clamp(far/.95,.5,1.3);
    this.left = this.coming+(kind === 'hug' ? HUG : HANDS);
  }
  private get mean() { return (this.a.look.scale+this.b.look.scale)/2; }
  private get half() { return (this.kind === 'hug' ? .172 : .335)*this.mean; }
  clear() { this.a.together = this.b.together = undefined; }

  /** Hand in hand, whoever does not steer walks along with the one who does. */
  leading(p: Player, dt: number): { x: number; z: number } | undefined {
    const [a, b] = this.sides, me = p === this.a ? a : b, other = me === a ? b : a;
    if (this.kind !== 'hands' || this.leader !== other.p || this.age < this.coming || this.age > this.left) return;
    const reach = -me.side*2*this.half, dx = other.p.x+reach*Math.cos(this.yaw)-p.x, dz = other.p.z-reach*Math.sin(this.yaw)-p.z;
    const gone = Math.hypot(other.vx,other.vz); if (gone < .25 && Math.hypot(dx,dz) < .16) return;
    const k = Math.min(2.6,.5/Math.max(dt,.001)); return { x: other.vx+dx*k, z: other.vz+dz*k };
  }

  update(dt: number) {
    const {a,b,kind} = this, hug = kind === 'hug';
    this.time += dt;
    const dx = b.x-a.x, dz = b.z-a.z, distance = Math.hypot(dx,dz);
    const walking = !hug && this.age > this.coming && this.age < this.left && (a.stride > .25 || b.stride > .25);
    // People who walk hand in hand let go when they have arrived somewhere, not on the way.
    if (!walking) this.age += dt; else this.age = Math.min(this.age, this.left-HANDS*.4);
    const over = this.left+(hug ? .25+this.coming : .7);
    if (this.age >= over || distance > 2.8 || Math.abs(a.y-b.y) > .5 ||
        !available(a) || !available(b) || (hug && Math.max(a.stride,b.stride) > .55)) {
      this.clear();
      return false;
    }
    if (a.stride < .08 && b.stride < .08) this.leader = undefined;
    else if (!this.leader) this.leader = a.stride > .25 ? a : b.stride > .25 ? b : undefined;
    else {
      const other = this.leader === a ? b : a; this.still = this.leader.stride < .08 ? this.still+dt : 0;
      if (this.still > .5 && other.stride > .25 && distance > 1.4) this.leader = other;
    }
    const back = this.age-this.left, near = ease(this.age,0,this.coming)*(1-(hug ? ease(back,.25,.25+this.coming) : ease(back,0,.7)));
    const arms = hug ? ease(this.age,this.coming*.45,this.coming+.35)*(1-ease(back,-.1,.6)) : ease(this.age,this.coming*.5,this.coming+.25)*(1-ease(back,0,.5));
    // Whoever leads turns the pair when they walk. Keep the final heading at rest.
    if (!hug && this.leader && this.leader.stride > .25) this.yaw = angleLerp(this.yaw, this.leader.rot, 1-Math.exp(-dt*6));
    else if (hug && distance > .2) this.yaw = angleLerp(this.yaw, Math.atan2(-dz,dx), 1-Math.exp(-dt*12));
    const cos = Math.cos(this.yaw), sin = Math.sin(this.yaw), close = this.half-(hug ? .012*this.mean*ease(this.age,this.coming+.3,this.coming+1)*(1+.4*Math.sin(this.time*1.9)) : 0);
    // Each stands a little to the right of the other, so that the heads lie side by side.
    const aside = hug ? .118*this.mean*(1-Math.min(1,Math.abs(a.look.scale-b.look.scale)/this.mean*3)) : 0;
    for (const s of this.sides) {
      const {p,side} = s, x = (a.x+b.x)/2-side*close*cos-side*aside*sin, z = (a.z+b.z)/2+side*close*sin-side*aside*cos;
      const ax = p.x+(x-p.x)*near, az = p.z+(z-p.z)*near, gx = ax-s.x-(p.x-s.px), gz = az-s.z-(p.z-s.pz), gone = Math.hypot(gx,gz);
      s.rot = angleLerp(p.rot,this.yaw+(hug ? side*Math.PI/2 : 0),Math.min(1,near*1.6));
      const apart = near > 0 && near < 1; s.stride = damp(s.stride,apart ? Math.min(1,gone/Math.max(dt,.001)/.9) : 0,14,dt);
      if (apart) s.step += Math.PI*Math.min(gone,dt*3)/(kitStep(0)*p.look.scale)*(gx*Math.sin(s.rot)+gz*Math.cos(s.rot) < 0 ? -1 : 1);
      const k = 1-Math.exp(-dt*9); s.vx += ((p.x-s.px)/Math.max(dt,.001)-s.vx)*k; s.vz += ((p.z-s.pz)/Math.max(dt,.001)-s.vz)*k;
      s.x = ax; s.z = az; s.px = p.x; s.pz = p.z;
    }
    if (hug) this.embrace(arms); else this.link(dt,arms);
    for (const s of this.sides) {
      const t: Paired = s.p.together = { x: s.x, z: s.z, rot: s.rot, side: s.side, kind, k: arms, stride: s.stride, step: s.step, swing: this.swing };
      if (hug) t.hug = s.hug; else t.meet = this.seen(s);
    }
    return true;
  }

  /** The right arm goes over the other's shoulder and the left one round the waist; somebody much smaller reaches round the waist with both. */
  private embrace(k: number) {
    const t = this.time, held = k*THREE.MathUtils.smoothstep(this.age,this.coming+.6,this.coming+1);
    for (const s of this.sides) {
      const o = s.side > 0 ? this.sides[1] : this.sides[0], big = o.p.look.scale, tall = (s.p.look.scale-big)/this.mean, cos = Math.cos(o.rot), sin = Math.sin(o.rot);
      s.hug.k = k; s.hug.taller = tall; s.hug.sway = s.side*held*.028*Math.sin(t*1.5);
      for (const n of [0, 1] as const) {
        const hand = n ? 1 : -1, up = tall > .13 || tall > -.13 && !n, h = s.hug.hands[n];
        // A pat or two on the back; the other hand strokes slowly.
        const pat = up ? .030*held*Math.max(0,Math.sin(t*8.6+s.side))*THREE.MathUtils.smoothstep(Math.sin(t*1.55+s.side),.1,.5) : 0, stroke = up ? 0 : .022*held*Math.sin(t*1.7+s.side);
        const y = (up ? 1.235 : 1.045)+stroke, x = -hand*(up ? .045 : .03), z = (up ? -.140 : -.150)-pat+(y-.90)*.14;
        h.at[0] = o.x+(x*cos+z*sin)*big; h.at[1] = o.p.y+y*big; h.at[2] = o.z+(z*cos-x*sin)*big;
        // Seen from the one who is held: the fingers lie across the back, the palm on it.
        const way = (v: Three, a: number, b: number, c: number) => { v[0] = a*cos+c*sin; v[1] = b; v[2] = c*cos-a*sin; };
        way(h.along,hand,up ? -.42 : .22,up ? .02 : -.08); way(h.thumb,hand*(up ? .42 : -.22),1,0); way(h.elbow,-hand*(up ? .75 : .85),up ? .35 : -.45,up ? .1 : .2);
      }
    }
  }

  private meetAt: Three = [0, 0, 0];
  /** One place in the world where the two hands are, low enough for the bigger arm and high enough for the smaller. */
  private link(dt: number, k: number) {
    const {a,b} = this, m = this.mean, st = Math.max(a.stride,b.stride), run = Math.max(a.runBlend,b.runBlend);
    // The inner arms swing as one, so the two walk as one: the inner legs step out together too.
    const [first, second] = this.leader === b ? [b,a] : [a,b];
    if (st > .15) { const w = Math.PI*2, off = first.phase+Math.PI-second.phase; second.phase += (off-Math.round(off/w)*w)*(1-Math.exp(-dt*9))*k; }
    const want = .05-st*(.34+.18*run)*Math.cos(a.phase-.32)+(1-st)*.035*Math.sin(this.time*1.25);
    this.swing = damp(this.swing,want*k,16,dt);
    const long = .50*m, [p, q] = this.sides, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw);
    const low = Math.max(a.y+.800*a.look.scale,b.y+.800*b.look.scale), out = Math.sin(this.swing)*long+.03*m;
    this.meetAt[0] = (p.x+q.x)/2+out*sn; this.meetAt[2] = (p.z+q.z)/2+out*cs;
    this.meetAt[1] = low+(1-Math.cos(this.swing))*long;
  }
  private seen(s: Side): Three {
    const x = this.meetAt[0]-s.x, z = this.meetAt[2]-s.z, c = Math.cos(s.rot), n = Math.sin(s.rot), k = s.p.together?.k ?? 0, sc = s.p.look.scale;
    const at: Three = [s.side*(x*c-z*n),this.meetAt[1]-s.p.y,x*n+z*c], rest: Three = [.27*sc,.78*sc,.03*sc];
    return [rest[0]+(at[0]-rest[0])*k,rest[1]+(at[1]-rest[1])*k,rest[2]+(at[2]-rest[2])*k];
  }
}

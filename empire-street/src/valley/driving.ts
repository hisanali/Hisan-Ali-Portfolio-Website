// The player's own car on the road graph. The pedals and steering match the original street; what
// is new is that wheels stay on the carriageway and the body leans with the slope.

import * as THREE from 'three';
import { HOME } from '../config/home';
import type { Input } from '../core/input';
import type { Player } from '../world/actors';
import { Builder } from '../gfx/builder';
import { CAR_COLORS, carMesh } from '../gfx/models';
import { cabin, steeringWheel as rim } from '../gfx/car-seats';
import { setCarSignals, vehicleLamps } from '../gfx/night';
import type { Network } from './network';
import type { Terrain } from './terrain';
import { overlap, solid, type Solid, type Solids } from './solids';

export const CAR = { width: 0.92, length: 1.86, axle: 1.18, top: 10.7 };
/** Wheels may brush the dropped edge of the kerb, no more. */
const KERB_ROOM = 0.16;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export class PlayerCar {
  /** The player's chosen top speed, 1 = as fast as the car goes. */
  pace = 1;
  x = 0; y = 0; z = 0; rot = 0; pitch = 0; roll = 0; speed = 0;
  driving = false;
  readonly mesh: THREE.Mesh;
  readonly box: Solid = solid(0, 0, CAR.width, CAR.length);
  private wheel: THREE.Mesh;
  private steering = 0;
  private reversing = false;
  private stopped = 0;
  braking = false;

  constructor(private net: Network, private terrain: Terrain, private solids: Solids, readonly paint: number = CAR_COLORS[3]) {
    this.mesh = carMesh(paint, true);
    this.mesh.rotation.order = 'YXZ';
    this.mesh.add(vehicleLamps('car'));
    const b = new Builder();
    b.box(0.319, 0.033, 0.028, 0x252833, 0, -0.016, 0, { r: 0.009 });
    b.box(0.041, 0.155, 0.027, 0x252833, 0, -0.155, 0, { r: 0.01 });
    b.box(0.031, 0.009, 0.005, 0xf4c758, 0, 0.133, -0.022);
    this.wheel = b.mesh();
    this.wheel.position.set(-cabin.side, rim.y, rim.z);
    this.wheel.rotation.x = rim.tilt;
    this.mesh.add(this.wheel);
  }

  /** The player's own drive, and the car parks. */
  private offRoad(x: number, z: number) { const { home, parks } = this.terrain.lots; return home.drives(x, z) || parks.some(p => Math.hypot(p.x - x, p.z - z) < p.r + 8 && p.drives(x, z)); }

  /** Does the whole car fit on the carriageway here, clear of everything solid? */
  fits(x: number, z: number, rot: number, others: Solid[]) {
    const s = Math.sin(rot), c = Math.cos(rot);
    for (const v of [CAR.length, CAR.length / 2, 0, -CAR.length / 2, -CAR.length]) for (const u of [-CAR.width, CAR.width]) {
      const hit = this.net.query(x + s * v + c * u, z + c * v - s * u, true);
      if ((!hit || hit.kerb > KERB_ROOM) && !this.offRoad(x + s * v + c * u, z + c * v - s * u)) return false;
    }
    const body = solid(x, z, CAR.width, CAR.length, rot);
    return !this.solids.hits(body) && !others.some(o => overlap(body, o));
  }

  put(x: number, z: number, rot: number) {
    this.x = x; this.z = z; this.rot = wrap(rot); this.speed = this.steering = 0;
    this.stand(0);
    this.show();
  }

  /** Rest the four wheels on the road. */
  stand(dt: number) {
    const s = Math.sin(this.rot), c = Math.cos(this.rot), g = (u: number, v: number) => this.terrain.ground(this.x + s * v + c * u, this.z + c * v - s * u);
    const a = g(-0.7, CAR.axle), b = g(0.7, CAR.axle), d = g(-0.7, -CAR.axle), e = g(0.7, -CAR.axle);
    const k = dt ? 1 - Math.exp(-dt * 18) : 1, mid = (a + b + d + e) / 4;
    this.y = Math.max(this.y + (mid - this.y) * k, mid - 0.05);
    this.pitch += (Math.atan2((a + b - d - e) / 2, 2 * CAR.axle) - this.pitch) * k;
    // Seen from behind, +x of the body is its left side.
    this.roll += (THREE.MathUtils.clamp(Math.atan2((b + e - a - d) / 2, 1.4), -0.16, 0.16) - this.roll) * k;
    const o = this.box; o.x = this.x; o.z = this.z; o.c = c; o.s = s;
  }
  private show() {
    this.mesh.position.set(this.x, this.y + 0.012, this.z);
    this.mesh.rotation.set(-this.pitch, this.rot, this.roll);
  }

  drive(dt: number, input: Input, yaw: number, behind: boolean, manual: boolean, others: Solid[]) {
    if (behind && !manual) yaw = this.rot + Math.PI;
    const strength = Math.min(1, Math.hypot(input.x, input.y));
    const dx = input.x * Math.cos(yaw) - input.y * Math.sin(yaw), dz = -input.x * Math.sin(yaw) - input.y * Math.cos(yaw);
    const keyboard = input.reversing || (behind && input.keyboardTravel), steer = keyboard ? Math.sign(input.x) : 0;
    let heading = this.rot, target = 0;
    this.steering += (steer - this.steering) * (1 - Math.exp(-dt * (steer ? 9 : 21)));
    if (Math.abs(this.steering) < 0.001) this.steering = 0;
    if (keyboard) {
      if (!input.braking) target = input.reversing || input.y < 0 ? -3.7 : input.y > 0 ? CAR.top * this.pace : 0;
      heading -= Math.sign(this.speed) * this.steering * Math.min(1, Math.abs(this.speed) / 2) * 2.05 / (1 + 0.035 * Math.abs(this.speed)) * dt;
    } else if (!input.braking && strength > 0.025) {
      let delta = wrap(Math.atan2(dx, dz) - this.rot);
      this.reversing = Math.abs(delta) > (this.reversing ? Math.PI / 2 - 0.12 : Math.abs(this.speed) < 0.45 ? Math.PI / 2 + 0.12 : 2.38);
      if (this.reversing) delta -= Math.sign(delta) * Math.PI;
      const turn = Math.min(1, 0.35 + Math.abs(this.speed) / 1.4) * 2.05 * dt;
      heading += behind ? turn * Math.sin(delta) : THREE.MathUtils.clamp(delta, -turn, turn);
      target = (this.reversing ? -3.7 : CAR.top * this.pace) * strength * (0.32 + 0.68 * Math.max(0, Math.cos(delta)));
    }
    target *= THREE.MathUtils.clamp(1 - Math.tan(this.pitch) * Math.sign(target) * 1.65, 0.65, 1.16);
    const slowing = this.speed * target < 0 || Math.abs(target) < Math.abs(this.speed);
    this.braking = input.braking || (slowing && Math.abs(this.speed) > 0.2);
    const change = dt * (input.braking ? 18 : slowing ? 10 : 5.5);
    this.speed += THREE.MathUtils.clamp(target - this.speed, -change, change);
    if (this.stopped && Math.sign(target) !== this.stopped) this.stopped = 0;
    const startRot = this.rot, distance = this.speed * dt;
    if (Math.abs(distance) > 1e-5) {
      const go = (h: number, d: number) => {
        const x = this.x + Math.sin(h) * d, z = this.z + Math.cos(h) * d;
        if (!this.fits(x, z, h, others)) return false;
        this.x = x; this.z = z; this.rot = wrap(h);
        return true;
      };
      if (!go(heading, distance) && !go(this.rot, distance) && !this.glance(heading, distance, others)) {
        if (heading !== this.rot) go(heading, 0);
        this.stopped = Math.sign(this.speed);
        this.speed = 0;
      }
    }
    const curve = Math.abs(distance) > 0.001 ? wrap(this.rot - startRot) / distance : 0;
    const wheel = keyboard ? -this.steering * 0.34 : THREE.MathUtils.clamp(Math.atan(2.31 * curve), -0.34, 0.34);
    this.wheel.rotation.z = -wheel * 1.85;
    this.stand(dt);
    this.show();
  }

  /** A kerb met at an angle scrubs the car back towards the road instead of pinning it there. */
  private glance(want: number, distance: number, others: Solid[]) {
    const hit = this.net.query(this.x, this.z, true), { home, parks } = this.terrain.lots, park = parks.find(p => p.distance(this.x, this.z) < 0);
    // Towards the middle of the street, or of the junction.
    let nx = 0, nz = 0;
    if (home.drives(this.x, this.z)) { const p = home.place.toLocal(this), to = home.place.toWorld({ x: (HOME.garage.x0 + HOME.garage.x1) / 2, z: p.z }); nx = to.x - this.x; nz = to.z - this.z; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; }
    else if (park) { const to = park.middle(this.x, this.z), l = Math.hypot(to.x - this.x, to.z - this.z) || 1; nx = (to.x - this.x) / l; nz = (to.z - this.z) / l; }
    else if (!hit) return false;
    else if (hit.edge) { const f = this.net.frame(hit.edge, hit.s, 0), k = -Math.sign(hit.lat); nx = -f.tz * k; nz = f.tx * k; }
    else if (hit.junction) { nx = hit.junction.x - this.x; nz = hit.junction.z - this.z; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; }
    const steer = THREE.MathUtils.clamp(wrap(want - this.rot), -0.07, 0.07), scrub = THREE.MathUtils.clamp(Math.abs(distance) * 0.7, 0.03, 0.09);
    for (const push of [0, scrub * 0.4, scrub]) for (const turn of [steer, steer / 2, 0, 0.012, -0.012, 0.035, -0.035, 0.08, -0.08, 0.15, -0.15]) {
      const h = this.rot + turn, slow = distance * (1 - Math.abs(turn) * 2.4), x = this.x + Math.sin(h) * slow + nx * push, z = this.z + Math.cos(h) * slow + nz * push;
      if (!this.fits(x, z, h, others)) continue;
      this.x = x; this.z = z; this.rot = wrap(h);
      this.speed *= 1 - Math.abs(turn) * 0.35 - push * 0.3;
      return true;
    }
    return false;
  }

  seat(p: Player) {
    p.x = this.x; p.z = this.z; p.y = this.y; p.rot = this.rot;
    p.carSeat = 'driver'; p.seatIndex = 0; p.seatForward = 0;
    p.seatPitch = this.pitch; p.seatSlope = this.roll; p.wheelAngle = this.wheel.rotation.z;
    p.cycling = false; p.waterPose = undefined; p.stride = 0;
    p.vx = Math.sin(this.rot) * this.speed; p.vz = Math.cos(this.rot) * this.speed;
  }
  leave(p: Player, free: (x: number, z: number) => boolean) {
    p.carSeat = undefined; p.seatPitch = undefined; p.seatSlope = 0; p.vx = p.vz = 0;
    const s = Math.sin(this.rot), c = Math.cos(this.rot), side = CAR.width + 0.56, end = CAR.length + 0.6;
    for (const [u, v] of [[side, 0.1], [-side, 0.1], [side, -1], [-side, -1], [0, -end], [0, end]]) {
      const x = this.x + c * u + s * v, z = this.z - s * u + c * v;
      if (free(x, z)) { p.x = x; p.z = z; break; }
    }
    this.speed = 0; this.driving = false; this.braking = false;
    p.y = this.terrain.ground(p.x, p.z);
  }
  signals() { setCarSignals(this.mesh, false, this.driving && this.braking ? 1 : 0); }

  /** The nearest kerbside space with room for the car, facing the way traffic runs. */
  space(x: number, z: number, others: Solid[]) {
    let best: { x: number; z: number; rot: number } | undefined, close = Infinity;
    // Not across the way in or out of a car park or a yard.
    const drives = [...this.terrain.lots.all, ...this.terrain.lots.parks, this.terrain.lots.rescue].filter(l => l.kind !== 'walk');
    const across = (x: number, z: number) => drives.some(l => {
      if (Math.abs(l.x - x) > 32 || Math.abs(l.z - z) > 32) return false;
      const q = l.place.toLocal({ x, z }); return Math.abs(q.z - l.setback) < 7.5 && l.openings().some(([a, b]) => q.x > a - 2.6 && q.x < b + 2.6);
    });
    for (const e of this.net.edges) {
      if (e.foot) continue;
      for (let s = e.t0 + 5; s < e.t1 - 5; s += 3) {
        if (e.span && s > e.span.s0 - 4 && s < e.span.s1 + 4) continue;
        const mid = this.net.frame(e, s, 0);
        if (Math.hypot(mid.x - x, mid.z - z) > close + 6) continue;
        for (const way of [1, -1]) {
          const f = this.net.frame(e, s, -way * (e.hw - CAR.width - 0.06)), rot = Math.atan2(f.tx * way, f.tz * way), d = Math.hypot(f.x - x, f.z - z) * (e.kind === 'avenue' ? 0.8 : 1);
          if (d < close && !across(f.x, f.z) && this.fits(f.x, f.z, rot, others)) { close = d; best = { x: f.x, z: f.z, rot }; }
        }
      }
    }
    return best;
  }
}

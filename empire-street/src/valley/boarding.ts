// Getting in and out of anything on wheels: walk round to the door, take the handle, swing it open,
// one foot in, sit down, and pull it shut. From the passenger's side one then moves over to the wheel, one
// leg after the other. Getting out is the same thing the other way about.

import * as THREE from 'three';
import type { Actor } from '../world/actors';
import { openSeats } from '../gfx/car-seats';
import { satchel } from '../gfx/car-bag';
import type { PlayerCar } from './driving';

const HIP = 0.56, wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const ease = (t: number, a: number, b: number) => THREE.MathUtils.smoothstep(t, a, b), mix = THREE.MathUtils.lerp;
/** When each thing happens, in seconds from taking the handle. */
const T = { latch: 0.32, open: 1, in: 0.72, stood: 1.25, sat: 1.86, pull: 1.72, shut: 2.36, all: 2.66 }, HOP = 0.62;
/** Moving across from the other seat: when it starts, and how long it takes where it can be seen and where not. */
const OVER = 2.44, ACROSS = 1.5, HIDDEN = 0.8;

export interface BoardingSounds { doorOpen(): void; doorShut(heavy: boolean): void; ignition(): void }

export class Boarding {
  /** The tests' short cut: straight into the seat. */
  static quick = false;
  private path: { x: number; z: number }[] = []; private walked = 0; private pace = 2.7;
  private t: number; private rung = false; private v = new THREE.Vector3(); private from = 0; done = false;
  private end: { x: number; z: number };
  /** The rucksack, on its way from the back to the floor beside the seat. */ private bag?: THREE.Mesh; private spot2 = new THREE.Vector3();
  /** Seconds to let somebody else out of the way first. */ hold = 0;

  /**
   * @param side the door used, +1 the left of the car as it faces
   * @param out getting out, to `to`
   */
  constructor(readonly who: Actor, readonly car: PlayerCar, readonly side: 1 | -1, readonly out: boolean, private ground: (x: number, z: number) => number,
    private sounds?: BoardingSounds, readonly slot = 0) {
    this.t = out ? this.long : 0; this.from = who.rot; this.end = Boarding.beside(car, side);
    who.stride = 0; who.hop = 0;
    if (car.spec.door && !this.walks && (who.look.bag || who.look.kit)) { this.bag = (car.mesh.getObjectByName('satchel' + slot) as THREE.Mesh | undefined) ?? satchel(who.look.bag || 0xff8c42); this.bag.name = 'satchel' + slot; this.bag.visible = false; car.mesh.add(this.bag); }
    if (out) { who.carSeat = undefined; who.astride = false; who.seatPitch = undefined; who.seatSlope = 0; this.pose(); }
    else {
      this.path = Boarding.round(car, who, side); let d = 0, a: { x: number; z: number } = who; for (const q of this.path) { d += Math.hypot(q.x - a.x, q.z - a.z); a = q; }
      // Nobody wants to wait: the longer way round is taken at a jog.
      this.pace = THREE.MathUtils.clamp(d / 1.1, 2.4, 5.4);
    }
  }
  private get hops() { return !this.car.spec.door; }
  private get walks() { return this.car.spec.door?.leaves === 2; }
  /** Came in by the door that is not the driver's. */
  private get across() { return !this.hops && !this.walks && this.slot === 0 && this.side * this.car.spec.seat.x < 0; }
  private get moving() { return this.car.spec.open || this.car.seats ? ACROSS : HIDDEN; }
  private get long() { return this.hops ? HOP : this.across ? OVER + this.moving + 0.14 : T.all; }

  /** Where somebody stands to open this door. */
  static beside(car: PlayerCar, side: 1 | -1) {
    const d = car.spec.door, u = side * (car.spec.hw + 0.46), v = !d ? -0.12 : d.leaves === 2 ? (d.z0 + d.z1) / 2 : d.z0 - 0.17;
    return Boarding.at(car, d?.leaves === 2 ? side * (car.spec.hw + 0.75) : u, v);
  }
  static at(car: { x: number; z: number; rot: number }, u: number, v: number) { const s = Math.sin(car.rot), c = Math.cos(car.rot); return { x: car.x + c * u + s * v, z: car.z - s * u + c * v }; }
  /** The way there from here, round the bonnet or the boot when it is on the far side. */
  static round(car: PlayerCar, p: { x: number; z: number }, side: 1 | -1) {
    const s = Math.sin(car.rot), c = Math.cos(car.rot), dx = p.x - car.x, dz = p.z - car.z, u = dx * c - dz * s, v = dx * s + dz * c, W = car.spec.hw + 0.46, L = car.spec.hd + 0.42, to = Boarding.beside(car, side);
    if (u * side > car.spec.hw + 0.1) return [to];
    const out: { x: number; z: number }[] = [], k = Math.abs(v) > car.spec.hd ? Math.sign(v) : v + 0.4 > 0 ? 1 : -1;
    if (Math.abs(v) < car.spec.hd + 0.1) out.push(Boarding.at(car, -side * W, k * L));
    out.push(Boarding.at(car, side * W, k * L), to); return out;
  }

  /** True until it is finished. */
  step(dt: number) {
    const { who, car } = this;
    if (this.done) return false;
    if (this.hold > 0 && this.path.length) { this.hold -= dt; who.animate(dt, 0, 1); return true; }
    if (this.path.length) {
      let left = this.pace * dt;
      while (left > 0 && this.path.length) {
        const q = this.path[0], d = Math.hypot(q.x - who.x, q.z - who.z);
        if (d > 0.01) { const want = Math.atan2(q.x - who.x, q.z - who.z); who.rot += wrap(want - who.rot) * (1 - Math.exp(-dt * 14)); }
        if (d <= left) { who.x = q.x; who.z = q.z; left -= d; this.path.shift(); } else { who.x += (q.x - who.x) / d * left; who.z += (q.z - who.z) / d * left; left = 0; }
      }
      this.walked += dt; who.y = this.ground(who.x, who.z); who.runBlend = THREE.MathUtils.damp(who.runBlend, ease(this.pace, 2.6, 5), 10, dt);
      who.animate(dt, 1, this.pace); if (!this.path.length) this.from = who.rot;
      return true;
    }
    who.animate(dt, 0, 1); who.runBlend = THREE.MathUtils.damp(who.runBlend, 0, 14, dt);
    const was = this.t; this.t += this.out ? -dt * 1.12 : dt;
    const passed = (at: number) => this.out ? was >= at && this.t < at : was < at && this.t >= at;
    if (!this.hops) {
      // The latch gives as the door first moves, and catches as it closes.
      if (passed(this.out ? T.shut - 0.04 : T.latch - 0.02)) this.sounds?.doorOpen();
      if (passed(this.out ? T.latch : T.shut)) this.sounds?.doorShut(car.spec.hd > 2.3);
    }
    if (!this.out && !this.rung && this.t > this.long - 0.16) { this.rung = true; this.sounds?.ignition(); }
    this.pose();
    if (this.out ? this.t <= 0 : this.t >= this.long) this.finish();
    return !this.done;
  }
  /** Straight to the end of it. */
  finish() {
    const { who, car, slot } = this; if (this.done) return; this.done = true; who.sitIn = who.grip = undefined; who.handsBusy = who.bagOff = false; if (this.bag && (this.out || slot > 0 || !car.seats)) this.bag.removeFromParent(); if (slot > 0) car.mesh.getObjectByName('satchel0')?.removeFromParent(); car.setDoor(this.side, 0);
    if (this.out) { who.x = this.end.x; who.z = this.end.z; who.y = this.ground(who.x, who.z); who.stride = 0; }
  }

  private pose() {
    const { who, car, side, slot } = this, { spec } = car, d = spec.door, t = THREE.MathUtils.clamp(this.t, 0, this.long), m = car.mesh; m.updateMatrixWorld();
    const world = (u: number, h: number, v: number) => this.v.set(u, h, v).applyMatrix4(m.matrixWorld), cabin = car.seats ?? openSeats, rim = cabin.wheel, own = who.look.scale, stand = this.end, facing = car.rot - side * Math.PI / 2;
    who.handsBusy = t > 0.02;
    let sc = own; const from = this.out ? facing : this.from; who.carRoom = car.seats;
    if (!d) {
      // A leg over the saddle.
      const k = ease(t, 0.12, HOP), q = world(spec.seat.x, spec.seat.y, spec.seat.z); who.x = mix(stand.x, q.x, k); who.z = mix(stand.z, q.z, k);
      who.y = mix(this.ground(stand.x, stand.z), q.y, k) + 0.12 * Math.sin(k * Math.PI); who.rot = from + wrap(car.rot - from) * ease(t, 0, 0.4); who.sitIn = { k: 0.55 * k, side: -side }; return;
    }
    const swing = ease(t, T.latch, T.open) * (1 - 0.3 * ease(t, T.sat - 0.35, T.pull + 0.1)) * (1 - THREE.MathUtils.clamp((t - T.pull - 0.08) / (T.shut - T.pull - 0.08), 0, 1) ** 1.7); car.setDoor(side, swing);
    if (this.walks) {
      // Up the step and along to the cab, out of sight behind the panes.
      const a = world(side * 0.28, d.y0 + 0.02, (d.z0 + d.z1) / 2).clone(), b = world(spec.seat.x, d.y0 + 0.02, spec.seat.z - 0.3).clone(), k = ease(t, 0.8, 1.45), j = ease(t, 1.45, 1.95);
      who.x = mix(mix(stand.x, a.x, k), b.x, j); who.z = mix(mix(stand.z, a.z, k), b.z, j); who.y = mix(this.ground(stand.x, stand.z), a.y, ease(k, 0.1, 0.6)); who.rot = from + wrap(facing - from) * ease(t, 0, 0.25) + wrap(car.rot - facing) * ease(t, 1.4, 1.65); who.stride = t > 0.8 && t < 1.95 ? 0.8 : 0; who.phase += who.stride * 0.12;
      return;
    }
    const across = this.across, wheel = spec.open || car.seats ? { x: slot % 2 ? cabin.side : -cabin.side, h: cabin.hip, z: cabin.front } : { x: slot % 2 ? -spec.seat.x : spec.seat.x, h: d.cab.seat + 0.12, z: spec.seat.z }, seat = across ? { ...wheel, x: -wheel.x } : wheel;
    // Beside the car, then in the opening with the door held back, then down onto the seat.
    const ajar = world(side * (spec.hw + 0.02), 0, seat.z - 0.06).clone(), down = world(seat.x, seat.h, seat.z).clone(), k = ease(t, T.in, T.stood), j = ease(t, T.stood - 0.02, T.sat), low = ease(t, T.stood - 0.2, T.sat - 0.16); if (car.seats) sc = mix(own, Math.min(own, cabin.scale), low);
    const y0 = this.ground(stand.x, stand.z), hip = y0 + HIP * sc, tall = down.y - y0 > 0.86;
    who.x = mix(mix(stand.x, ajar.x, k), down.x, j); who.z = mix(mix(stand.z, ajar.z, k), down.z, j);
    // Heads are ducked under the roof; a high cab is climbed.
    who.y = mix(hip, down.y, tall ? ease(t, T.stood - 0.25, T.sat - 0.18) : low) - HIP * sc;
    who.rot = from + wrap(facing - from) * ease(t, 0, 0.25) + wrap(car.rot - facing) * ease(t, T.in + 0.1, T.stood + 0.18);
    const stepping = t > T.in && t < T.stood ? Math.sin((t - T.in) / (T.stood - T.in) * Math.PI) : 0; who.stride = 0.55 * stepping; if (stepping) who.phase += 0.09;
    const sunk = tall ? j : low, tug = ease(t, T.sat - 0.24, T.pull + 0.06) * (1 - ease(t, T.pull + 0.2, T.shut));
    who.sitIn = sunk > 0.001 ? { k: sunk, side: -side, lean: side * tug } : undefined;
    // The bag comes off the shoulders as the car is entered, and goes to the floor on the far side.
    who.bagOff = false; if (this.bag) {
      const off = t > T.in + 0.12, b = ease(t, T.in + 0.12, T.stood + 0.05), s = Math.sin(who.rot), c = Math.cos(who.rot); this.bag.visible = who.bagOff = off;
      if (off) {
        const back = m.worldToLocal(this.v.set(who.x - s * 0.17 * sc, who.y + 0.93 * sc, who.z - c * 0.17 * sc));
        const rest = -Math.sign(wheel.x) * cabin.side; // Swung round behind the shoulder, not through the chest.
        const wide = Math.sin(b * Math.PI) * 0.34 * (1 - b); this.bag.position.set(mix(back.x, rest, b), mix(back.y, cabin.hip - 0.02, b) + 0.2 * Math.sin(b * Math.PI) * (1 - b), mix(back.z, cabin.front + 0.42, b) - wide); this.bag.rotation.set(-0.25 * b, (who.rot - car.rot) * (1 - b), 0); this.bag.scale.setScalar(sc);
      }
    }
    // Over the middle: the hips lift and shift, the near leg goes first and the other follows.
    const g = across ? THREE.MathUtils.clamp((t - OVER) / this.moving, 0, 1) : 0, hump = Math.sin(g * Math.PI);
    if (g > 0) {
      const q = world(wheel.x, wheel.h, wheel.z), over = ease(g, 0.16, 0.84);
      who.x = mix(who.x, q.x, over); who.z = mix(who.z, q.z, over); who.y = mix(who.y, q.y - HIP * sc, over) + 0.085 * hump; who.rot -= side * 0.3 * hump; who.sitIn = { k: 1, side: -side, over: g };
    }
    // The near hand takes the handle and lets go once the door is wide; the other then draws it shut by its armrest.
    const grip: NonNullable<Actor['grip']> = [], leaf = car.door;
    const outer = ease(t, 0, T.latch - 0.06) * (1 - ease(t, T.in - 0.04, T.in + 0.24)), inner = ease(t, T.sat - 0.24, T.pull + 0.06), after = ease(t, T.shut - 0.02, T.all - 0.04), steers = slot === 0 && !across, wheelY = spec.open || car.seats ? rim.y : wheel.h + rim.y - cabin.hip, wheelZ = spec.open || car.seats ? rim.z : wheel.z + rim.z - cabin.front;
    if (outer > 0.01) { const q = leaf ? leaf.handle(this.v) : this.v.set(side * (spec.hw + 0.02), d.y0 + (d.belt - d.y0) * 0.72, d.z0 + 0.1); m.localToWorld(q); grip.push({ side: side < 0 ? 1 : -1, x: q.x, y: q.y, z: q.z, k: outer }); }
    if (inner > 0.01 && (steers || after < 0.99)) { const q = leaf ? leaf.pull(this.v) : this.v.set(side * d.x, d.y0 + (d.belt - d.y0) * 0.68, d.z1 - 0.33); if (steers) q.lerp(this.spot2.set(wheel.x + side * rim.radius, wheelY, wheelZ), after); m.localToWorld(q); grip.push({ side, x: q.x, y: q.y, z: q.z, k: steers ? inner : inner * (1 - after) }); }
    // The other hand steadies itself on the steering wheel on the way down, and stays there.
    const hang = steers ? ease(t, T.stood - 0.02, T.sat - 0.2) : 0; if (hang > 0.01) { const q = m.localToWorld(this.v.set(wheel.x - side * rim.radius, wheelY, wheelZ)); grip.push({ side: side < 0 ? 1 : -1, x: q.x, y: q.y, z: q.z, k: hang }); }
    if (g > 0) {
      // One hand reaches for the wheel, the other pushes off the seat and then joins it.
      const hold = (hand: number, k: number, x: number, y: number, z: number) => { if (k > 0.01) { const q = m.localToWorld(this.v.set(x, y, z)); grip.push({ side: hand, x: q.x, y: q.y, z: q.z, k }); } };
      const wy = spec.open || car.seats ? rim.y : wheel.h + rim.y - cabin.hip, wz = spec.open || car.seats ? rim.z : wheel.z + rim.z - cabin.front, push = ease(g, 0, 0.14) * (1 - ease(g, 0.52, 0.7)), join = ease(g, 0.7, 0.96);
      hold(-side, ease(g, 0.04, 0.3), wheel.x - side * rim.radius * mix(-0.8, 1, ease(g, 0.55, 0.9)), wy, wz);
      if (join > 0.01) hold(side, join, wheel.x + side * rim.radius, wy, wz); else hold(side, push, seat.x + side * 0.16, seat.h - 0.06, seat.z - 0.04);
    }
    who.grip = grip.length ? grip : undefined;
  }
}

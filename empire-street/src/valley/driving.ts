// The player's own car on the road graph. The pedals and steering match the original street; what
// is new is that the car goes anywhere there is dry ground, slides along what it meets, and leans with the slope.

import { inGarage, level } from './garage-plan';
import { Rolling } from './rolling';
import * as THREE from 'three';
import type { Input } from '../core/input';
import type { Player } from '../world/actors';
import { Builder, crafted, finished, unfurnished } from '../gfx/builder';
import { CAR_COLORS, carMesh } from '../gfx/models';
import { cabin, steeringWheel as rim, type Seats } from '../gfx/car-seats';
import { SHELLS } from '../gfx/car-cabin';
import { fitOut, type Cabin } from '../gfx/car-interior';
import { brakeLamp, setCarSignals, vehicleLamps } from '../gfx/night';
import type { Network } from './network';
import type { Terrain } from './terrain';
import { BOUNDS } from './plan';
import { overlap, solid, wayOut, type Solid, type Solids } from './solids';
import type { VehicleKind } from '../online/home-car';
import { openDoor, type OpenDoor } from '../gfx/car-doors';
import { fleetMesh } from '../gfx/city-fleet';
import { flatbedMesh } from '../gfx/models';
import { CAR_STYLES, paintFor, styleMesh, type CarStyle } from '../gfx/car-styles';
import { ambulance, fireEngine, patrolCar } from './rescue-kit';
import { VEHICLES, type DriveKind, type VehicleSpec } from './vehicles';

/** The sideways pull, in metres a second squared, that the tyres hold, and the pace left on soft ground. */
/** The tangent of the front wheels' angle at full lock. */
const LOCK = 0.72;
const GRIP = 15, SOFT = 0.72;
/** Wheels may brush the dropped edge of the kerb, no more. */
const KERB_ROOM = 0.16;
const CAB = 0xf2c230;
const LAMPS = { car: 'car', taxi: 'car', pickup: 'pickup', van: 'van', truck: 'truck', bus: 'bus', scooter: 'scooter', engine: 'engine', ambulance: 'van', patrol: 'car', saloon: 'car', flatbed: 'truck',
  bubble: 'bubble', estate: 'estate', coupe: 'coupe', offroad: 'offroad', limousine: 'limousine', camper: 'camper', buggy: 'buggy', baron: 'baron', fellrunner: 'fellrunner', grandee: 'grandee', solenne: 'solenne', drover: 'drover', falchion: 'falchion', halcyon: 'halcyon', larkspur: 'larkspur' } as const;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export class PlayerCar {
  /** The player's chosen top speed, 1 = as fast as the car goes. */
  pace = 1;
  x = 0; y = 0; z = 0; rot = 0; pitch = 0; roll = 0; speed = 0;
  driving = false;
  readonly mesh: THREE.Mesh;
  readonly spec: VehicleSpec;
  readonly box: Solid; private probe: Solid;
  /** Told how hard each knock was, 0 to 1. */
  hit?: (hard: number) => void;
  private knock = 0;
  private wheel: THREE.Mesh;
  /** What can be seen through the windows, and where people sit in there. */
  cabin?: Cabin; seats?: Seats;
  private steering = 0;
  private reversing = false;
  /** How long the brake has been held since the car stood still. */
  private still = 0;
  braking = false; private press = 0; private glow = 0;

  /** The door that is open just now. */
  door?: OpenDoor; ajar = 0; doorSide: 1 | -1 = -1;
  setDoor(side: 1 | -1, open: number) {
    if (this.door && (open <= 0 || side !== this.doorSide)) { this.door.shut(); this.door = undefined; }
    this.ajar = Math.max(0, open);
    if (open <= 0 || !this.spec.door) return;
    this.doorSide = side; this.door ??= crafted('body', () => openDoor(this.mesh, this.spec, side, this.kind === 'taxi' ? CAB : this.kind === 'engine' ? 0xb8402f : this.kind === 'ambulance' ? 0xf0e6d4 : this.kind === 'patrol' ? 0x2f6f73 : paintFor(this.kind, this.paint), this.cabin)); this.door?.set(open);
  }

  constructor(private net: Network, private terrain: Terrain, private solids: Solids, readonly paint: number = CAR_COLORS[3], readonly kind: DriveKind = 'car') {
    this.spec = VEHICLES[kind]; this.box = solid(0, 0, this.spec.hw, this.spec.hd); this.probe = solid(0, 0, this.spec.hw, this.spec.hd);
    this.mesh = finished(unfurnished(() => crafted('body', () => kind === 'car' ? carMesh(paint, true) : kind === 'saloon' ? carMesh(paint) : kind === 'engine' ? fireEngine() : kind === 'ambulance' ? ambulance() : kind === 'patrol' ? patrolCar() : kind === 'flatbed' ? flatbedMesh(paint) : CAR_STYLES.includes(kind as CarStyle) ? styleMesh(kind as CarStyle, paint, !matchMedia('(pointer: coarse)').matches) : fleetMesh(kind as VehicleKind, paint))));
    if (!SHELLS.has(kind)) this.cabin = fitOut(this.mesh, kind, this.spec);
    if (this.cabin) { const P = this.cabin.plan; this.seats = { side: P.side, hip: P.hip, front: P.z, rear: P.rows[0] ?? P.z, scale: P.scale, floor: P.open ? undefined : P.floor, wheel: P.wheel }; }
    this.mesh.rotation.order = 'YXZ'; this.rolling = new Rolling(this.mesh, kind !== 'scooter');
    this.mesh.add(vehicleLamps(LAMPS[kind], 0.02, this.mesh)); if (LAMPS[kind] !== 'car' && !this.mesh.userData.style) this.mesh.userData.lampKind = LAMPS[kind];
    const b = new Builder();
    b.box(0.319, 0.033, 0.028, 0x252833, 0, -0.016, 0, { r: 0.009 });
    b.box(0.041, 0.155, 0.027, 0x252833, 0, -0.155, 0, { r: 0.01 });
    b.box(0.031, 0.009, 0.005, 0xf4c758, 0, 0.133, -0.022);
    this.wheel = this.cabin?.wheel ?? b.mesh();
    if (!this.cabin) { this.wheel.position.set(-cabin.side, rim.y, rim.z); this.wheel.rotation.x = rim.tilt; if (this.spec.open) this.mesh.add(this.wheel); }
  }

  /** The player's own drive, and the car parks. */
  private offRoad(x: number, z: number) { const { home, parks } = this.terrain.lots; return inGarage(x, z) || home.drives(x, z) || parks.some(p => Math.hypot(p.x - x, p.z - z) < p.r + 8 && p.drives(x, z)); }

  /** Does the whole car fit on the carriageway here, clear of everything solid? */
  fits(x: number, z: number, rot: number, others: Solid[]) {
    const s = Math.sin(rot), c = Math.cos(rot);
    for (const v of [this.spec.hd, this.spec.hd / 2, 0, -this.spec.hd / 2, -this.spec.hd]) for (const u of [-this.spec.hw, this.spec.hw]) {
      const hit = this.net.query(x + s * v + c * u, z + c * v - s * u, true);
      if ((!hit || hit.kerb > KERB_ROOM) && !this.offRoad(x + s * v + c * u, z + c * v - s * u)) return false;
    }
    const body = solid(x, z, this.spec.hw, this.spec.hd, rot);
    return !this.solids.hits(body) && !others.some(o => overlap(body, o));
  }

  put(x: number, z: number, rot: number, y = NaN) {
    this.y = y; this.x = x; this.z = z; this.rot = wrap(rot); this.speed = this.steering = 0;
    this.stand(0);
    this.show();
  }

  private rolling: Rolling;
  /** Where the front wheels point, and the steering wheel with them. */
  private point = 0;
  private aim(wheel: number) { this.point = wheel; this.wheel.rotation.z = -wheel * (this.cabin ? 3.4 : 1.4); }

  /** Somebody else is driving: go where they say it is, with the wheels rolling and steering the way it goes. */
  carry(x: number, z: number, rot: number, dt: number, y = this.y) {
    if (Math.abs(y - this.y) > 2 && inGarage(x, z)) this.y = y;
    const s = Math.sin(this.rot), c = Math.cos(this.rot), dx = x - this.x, dz = z - this.z, far = dx * s + dz * c, bend = wrap(rot - this.rot), jump = Math.hypot(dx, dz) > 3;
    if (jump || dt <= 0) { this.put(x, z, rot, y); return; }
    this.x = x; this.z = z; this.rot = wrap(rot); this.speed += (far / dt - this.speed) * Math.min(1, dt * 12);
    if (Math.abs(far) > 0.002) this.aim(this.point + (THREE.MathUtils.clamp(Math.atan(2 * this.spec.axle * bend / far), -0.6, 0.6) - this.point) * Math.min(1, Math.abs(far) * 2.5));
    this.rolling.turn(far, this.point); this.rolling.spring(dt, this.speed, this.rot); this.cabin?.show(this.speed, true);
    this.stand(dt); this.show();
  }
  /** Rest the four wheels on the road. */
  stand(dt: number) { const was = level.y; level.y = this.y; this.settleWheels(dt); level.y = was; }
  private settleWheels(dt: number) {
    const s = Math.sin(this.rot), c = Math.cos(this.rot), g = (u: number, v: number) => this.terrain.wheel(this.x + s * v + c * u, this.z + c * v - s * u, s, c);
    const a = g(-0.7, this.spec.axle), b = g(0.7, this.spec.axle), d = g(-0.7, -this.spec.axle), e = g(0.7, -this.spec.axle);
    const k = dt ? 1 - Math.exp(-dt * 26) : 1, mid = (a + b + d + e) / 4;
    // The springs smooth the ride, but never enough to leave the wheels in the air.
    this.y = Number.isNaN(this.y) ? mid : THREE.MathUtils.clamp(this.y + (mid - this.y) * k, mid - 0.05, mid + 0.05);
    this.pitch += (Math.atan2((a + b - d - e) / 2, 2 * this.spec.axle) - this.pitch) * k;
    // Seen from behind, +x of the body is its left side.
    this.roll += (THREE.MathUtils.clamp(Math.atan2((b + e - a - d) / 2, 1.4), -0.3, 0.3) - this.roll) * k;
    const o = this.box; o.x = this.x; o.z = this.z; o.c = c; o.s = s;
  }
  private show() {
    this.mesh.position.set(this.x, this.y + 0.012, this.z);
    this.mesh.rotation.set(-this.pitch, this.rot, this.roll); this.rolling.tip();
  }

  drive(dt: number, input: Input, yaw: number, behind: boolean, manual: boolean, others: Solid[]) {
    if (behind && !manual) yaw = this.rot + Math.PI;
    const { spec } = this, strength = Math.min(1, Math.hypot(input.x, input.y)), v = Math.abs(this.speed);
    const dx = input.x * Math.cos(yaw) - input.y * Math.sin(yaw), dz = -input.x * Math.sin(yaw) - input.y * Math.cos(yaw);
    const keyboard = input.reversing || (behind && input.keyboardTravel), feet = input.enabled && !keyboard && !input.keyboardTravel ? input.pedals : undefined, steer = keyboard ? Math.sign(input.x) : feet?.steer ?? 0;
    // The brake stops the car first. Held on, it then backs up, so there is no gear to choose.
    this.still = feet?.brake && this.speed < 0.3 ? this.still + dt : 0;
    const back = this.still > 0.22 || !!feet?.brake && this.speed < -0.3, brake = input.braking || !!feet?.brake && !back;
    // Tight at a crawl, and no sharper at speed than the tyres could hold.
    // The front wheels only turn so far, so a standing car cannot turn at all; one caught against something may shuffle round.
    const agile = Math.min(spec.turn, GRIP / Math.max(1, v), v * Math.max(0.17, LOCK / (2 * spec.axle)) + (this.knock > 0 || this.held > 0.2 ? 0.5 : 0)), onward = this.pace * (this.paved(this.x, this.z) ? 1 : SOFT);
    let heading = this.rot, target = 0;
    this.steering += (steer - this.steering) * (1 - Math.exp(-dt * (feet ? 18 : steer ? 9 : 21)));
    if (Math.abs(this.steering) < 0.001) this.steering = 0;
    if (keyboard) {
      if (!input.braking) target = input.reversing || input.y < 0 ? -spec.back : input.y > 0 ? spec.top * onward : 0;
      heading -= Math.sign(this.speed) * this.steering * agile * dt;
    } else if (feet) {
      target = back ? -spec.back : feet.gas && !brake ? spec.top * onward : 0;
      heading -= Math.sign(this.speed) * this.steering * agile * dt;
    } else if (!input.braking && strength > 0.025) {
      let delta = wrap(Math.atan2(dx, dz) - this.rot);
      // Pulling back goes backwards: at once from a standstill or after a bump, and at speed once the stick is well round.
      this.reversing = Math.abs(delta) > (this.reversing ? Math.PI / 2 - 0.12 : v < 0.8 ? Math.PI / 2 + 0.12 : 2.2);
      if (this.reversing) delta -= Math.sign(delta) * Math.PI;
      const turn = agile * dt;
      heading += behind ? turn * Math.sin(delta) : THREE.MathUtils.clamp(delta, -turn, turn);
      target = (this.reversing ? -spec.back : spec.top * onward) * strength * (0.32 + 0.68 * Math.max(0, Math.cos(delta)));
    }
    target *= THREE.MathUtils.clamp(1 - Math.tan(this.pitch) * Math.sign(target) * 1.65, 0.65, 1.16);
    const slowing = this.speed * target < 0 || Math.abs(target) < v;
    // Off both pedals the car rolls on and slows gently.
    const rolling = !!feet && !brake && !back && !feet.gas;
    this.braking = brake || (slowing && v > 0.2 && !rolling); [this.press, this.glow] = brakeLamp(this.braking, this.press, this.glow, dt);
    const change = dt * (brake ? 20 : rolling ? 3.2 : slowing ? 11 : spec.pull * (1 - 0.55 * Math.min(1, v / spec.top)));
    this.speed += THREE.MathUtils.clamp(target - this.speed, -change, change);
    const startRot = this.rot, distance = this.speed * dt;
    this.knock = Math.max(0, this.knock - dt * 3);
    if (Math.abs(distance) > 1e-5 || heading !== this.rot) {
      const n = Math.max(1, Math.ceil(Math.abs(distance) / 0.22)), turn = wrap(heading - this.rot) / n, way = Math.sign(this.speed);
      for (let i = 0; i < n; i++) { this.step(this.rot + turn, distance / n, others); if (Math.sign(this.speed) !== way) break; }
    } else this.settle(others);
    const curve = Math.abs(distance) > 0.001 ? wrap(this.rot - startRot) / distance : 0;
    // Hard over at a crawl, as a real car's wheels go, and only a little at speed.
    const lock = THREE.MathUtils.clamp(Math.atan(2 * spec.axle * agile / Math.max(0.6, Math.abs(this.speed))), 0.2, 0.6), over = Math.abs(this.speed) < 0.6 ? 0.6 : lock;
    const wanted = keyboard || feet ? -this.steering * over : THREE.MathUtils.clamp(Math.atan(2 * spec.axle * curve), -0.6, 0.6); this.aim(this.point + (wanted - this.point) * (1 - Math.exp(-dt * 14)));
    this.cabin?.show(this.speed, true); this.rolling.turn(this.speed * dt, this.point); this.rolling.spring(dt, this.speed, this.rot);
    this.stand(dt);
    this.show();
  }

  /** One small move. Whatever it meets pushes the body aside, so a wall is slid along, a corner turns it, and backing out always works. */
  private step(rot: number, far: number, others: Solid[]) {
    const from = { x: this.x, z: this.z, rot: this.rot }, was = this.pressed(this.x, this.z, this.rot, others);
    // It turns about its back wheels, which only roll the way they point.
    const axle = far ? this.spec.axle : 0;
    let x = this.x + Math.sin(rot) * far + axle * (Math.sin(rot) - Math.sin(this.rot)), z = this.z + Math.cos(rot) * far + axle * (Math.cos(rot) - Math.cos(this.rot));
    let nx = 0, nz = 0;
    for (let k = 0; k < 5; k++) {
      const out = this.deepest(x, z, rot, others);
      if (!out) break;
      const d = Math.min(out.deep + 0.002, was > 0.05 ? 0.12 : 1);
      x += out.x * d; z += out.z * d; nx += out.x; nz += out.z;
    }
    // Wedged between two things: leave the body where it was rather than squeeze it through one of them.
    if (this.pressed(x, z, rot, others) > Math.max(0.1, was)) { this.bump(Math.abs(this.speed)); this.speed *= -0.12; this.wedged += 1 / 60; if (this.wedged > 0.3) this.work(far, others, was); return; }
    if (far) this.wedged = Math.max(0, this.wedged - 1 / 180);
    const hx = Math.sin(rot), hz = Math.cos(rot);
    if (!this.dry(from, x, z, rot)) {
      // The water's edge, a parapet or a drop: go along it if there is a way.
      let found = false, along = 0;
      // Held for a moment with a wheel against a bank, it may lift that wheel, so long as the car itself does not climb.
      const free = this.held > 0.4; this.held += 1 / 60;
      for (const a of free ? [0, 0.3, -0.3, 0.7, -0.7, 1.15, -1.15] : [0.3, -0.3, 0.7, -0.7, 1.15, -1.15]) {
        const X = from.x + Math.sin(rot + a) * far * Math.cos(a), Z = from.z + Math.cos(rot + a) * far * Math.cos(a);
        if (this.pressed(X, Z, rot, others) > Math.max(0.1, was) || !this.dry(from, X, Z, rot, free)) continue;
        x = X; z = Z; found = true; this.speed *= 1 - 0.12 * Math.abs(a); along = Math.sign(a) * Math.sign(far) * 0.02;
        break;
      }
      if (!found) { this.bump(Math.abs(this.speed)); this.speed = Math.abs(this.speed) > 2 ? this.speed * -0.15 : 0; return; }
      this.x = x; this.z = z; this.rot = wrap(rot); this.nudge(along); return;
    }
    if (Math.hypot(x - from.x, z - from.z) > 0.002) this.held = Math.max(0, this.held - 1 / 180);
    this.x = x; this.z = z; this.rot = wrap(rot);
    const n = Math.hypot(nx, nz);
    if (!n || !far) return;
    // How squarely it was met decides what is left of the speed; the nose is nudged round to run alongside.
    const square = -(hx * nx + hz * nz) / n * Math.sign(far), side = hx * nz - hz * nx;
    if (square <= 0.02) return;
    this.bump(Math.abs(this.speed) * square);
    if (square > 0.75) this.speed = Math.abs(this.speed) > 2.5 ? this.speed * -0.14 : 0;
    else { this.speed *= 1 - square * 0.22; this.nudge(-Math.sign(side) * Math.sign(far) * Math.min(0.03, 0.05 * square)); }
  }
  private held = 0; private wedged = 0;
  /** Caught between two things: shuffle out by whichever small move leaves it freest, never deeper into either. */
  private work(far: number, others: Solid[], was: number) {
    const go = Math.sign(far) * 0.03; let best: { x: number; z: number; rot: number } | undefined, least = Math.max(0.1, was) + 1e-3;
    for (const on of [go, 0]) for (const aside of [0, 0.03, -0.03]) for (const turn of [0, 0.015, -0.015, 0.04, -0.04]) {
      if (!on && !aside && !turn) continue;
      const rot = wrap(this.rot + turn), s = Math.sin(rot), c = Math.cos(rot), x = this.x + s * on + c * aside, z = this.z + c * on - s * aside, deep = this.pressed(x, z, rot, others) + (on ? 0 : 0.02);
      if (deep < least && this.dry(this, x, z, rot)) { least = deep; best = { x, z, rot }; }
    }
    if (best) { this.x = best.x; this.z = best.z; this.rot = best.rot; }
  }
  private nudge(turn: number) { const to = wrap(this.rot + turn); if (this.dry(this, this.x, this.z, to)) this.rot = to; }
  /** Something has come up against the car while it stood still: give way to it. */
  private settle(others: Solid[]) {
    const out = this.deepest(this.x, this.z, this.rot, others); if (!out || out.deep < 0.02) return;
    const d = Math.min(0.05, out.deep), x = this.x + out.x * d, z = this.z + out.z * d;
    if (this.dry(this, x, z, this.rot)) { this.x = x; this.z = z; }
  }
  private bump(v: number) { if (v > 1.4 && this.knock <= 0) { this.knock = 1; this.hit?.(Math.min(1, v / 12)); } }
  private deepest(x: number, z: number, rot: number, others: Solid[]) {
    const body = this.probe; body.x = x; body.z = z; body.c = Math.cos(rot); body.s = Math.sin(rot);
    let best: ReturnType<typeof wayOut>;
    for (const o of this.solids.near(x, z, body.r)) { const w = wayOut(body, o); if (w && w.deep > (best?.deep ?? 0)) best = w; }
    for (const o of others) { const w = wayOut(body, o); if (w && w.deep > (best?.deep ?? 0)) best = w; }
    return best;
  }
  private pressed(x: number, z: number, rot: number, others: Solid[]) { return this.deepest(x, z, rot, others)?.deep ?? 0; }
  /** How far a point is somewhere no car can be: out in the water, off a bridge, or off the map. */
  private bad(x: number, z: number) {
    const b = BOUNDS, off = Math.max(b.x0 - x, x - b.x1, b.z0 - z, z - b.z1);
    if (off > 0) return 1 + off;
    const hit = this.net.query(x, z);
    if (hit?.span && hit.d < 0.7) return Math.max(0, hit.d + 0.3);
    return hit && hit.d <= 0 ? 0 : Math.max(0, this.terrain.depth(x, z) - 0.3);
  }
  /** Would every part of the body stay on ground it can stand on? A part that is already somewhere bad may only get out of it. */
  private dry(from: { x: number; z: number; rot: number }, x: number, z: number, rot: number, free = false) {
    const s0 = Math.sin(from.rot), c0 = Math.cos(from.rot), s = Math.sin(rot), c = Math.cos(rot), { hw, hd } = this.spec;
    for (const [u, v] of [[-hw, hd], [hw, hd], [0, 0], [-hw, 0], [hw, 0], [-hw, -hd], [hw, -hd]]) {
      const x0 = from.x + s0 * v + c0 * u, z0 = from.z + c0 * v - s0 * u, x1 = x + s * v + c * u, z1 = z + c * v - s * u;
      const now = this.bad(x1, z1), then = now > 0 ? this.bad(x0, z0) : 0;
      if (now > then + 1e-4) return false;
      if (now > 0) continue;
      const a = this.net.query(x1, z1), b = this.net.query(x0, z0);
      // Onto a bridge only from its ends, and off it the same way.
      if (a?.span && a.d <= 0 && !(b && b.d <= 0.1)) return false;
      if (b?.span && b.d <= 0 && !(a && a.d <= 0)) return false;
      if (a && a.d <= 0) continue;
      const run = Math.hypot(x1 - x0, z1 - z0); if (run < 1e-5) continue;
      const dx = (x1 - x0) / run, dz = (z1 - z0) / run, climb = (this.terrain.ground(x0 + dx * 0.9, z0 + dz * 0.9) - this.terrain.ground(x0, z0)) / 0.9;
      if (free && (u || v)) {
        // A corner already inside a bank comes out of it freely; one on the level still may not hang over a drop.
        if (climb < -3 && this.terrain.ground(x0, z0) < this.terrain.ground(from.x, from.z) + 1.5) return false;
        continue;
      }
      if (climb > (free && !this.awash(from) ? 0.5 : 0.95) || climb < -1.5) return false;
    }
    return true;
  }
  /** With an end of it in the water, as after sliding down a river bank: then it may climb back the way it came. */
  private awash(at: { x: number; z: number; rot: number }) {
    const s = Math.sin(at.rot) * this.spec.hd, c = Math.cos(at.rot) * this.spec.hd;
    return this.terrain.depth(at.x + s, at.z + c) > 0 || this.terrain.depth(at.x - s, at.z - c) > 0;
  }
  /** Tarmac, paving or a drive, rather than grass and sand. */
  private paved(x: number, z: number) {
    const hit = this.net.query(x, z);
    return !!hit && hit.d <= 0.2 || this.offRoad(x, z) || inGarage(x, z, 8) && z > 0 && x < 226 || this.terrain.lots.plots.some(l => l.distance(x, z) < 0);
  }

  /** In a closed car the driver is out of sight behind the glass, which `seatForward` tells the drawing. */
  seat(p: Player) {
    p.x = this.x; p.z = this.z; p.y = this.y; p.rot = this.rot;
    p.carSeat = 'driver'; p.seatIndex = 0; p.seatForward = this.spec.open || this.kind === 'scooter' ? 0 : Math.max(0.01, this.spec.seat.z); p.astride = this.kind === 'scooter'; p.carRoom = this.seats;
    if (p.astride) { p.x -= Math.sin(this.rot) * 0.2; p.z -= Math.cos(this.rot) * 0.2; p.y += 0.49; }
    p.seatPitch = this.pitch + this.rolling.pitch; p.seatSlope = this.roll + this.rolling.roll; p.wheelAngle = this.wheel.rotation.z;
    p.cycling = false; p.waterPose = undefined; p.stride = 0;
    p.vx = Math.sin(this.rot) * this.speed; p.vz = Math.cos(this.rot) * this.speed;
  }
  leave(p: Player, free: (x: number, z: number) => boolean) {
    p.carSeat = p.carRoom = undefined; p.astride = false; p.seatForward = 0; p.seatPitch = undefined; p.seatSlope = 0; p.vx = p.vz = 0;
    const s = Math.sin(this.rot), c = Math.cos(this.rot), side = this.spec.hw + 0.56, end = this.spec.hd + 0.6;
    for (const [u, v] of [[side, 0.1], [-side, 0.1], [side, -1], [-side, -1], [0, -end], [0, end]]) {
      const x = this.x + c * u + s * v, z = this.z - s * u + c * v;
      if (free(x, z)) { p.x = x; p.z = z; break; }
    }
    this.speed = 0; this.driving = false; this.braking = false; this.press = this.glow = 0;
    p.y = this.terrain.ground(p.x, p.z);
  }
  signals() { setCarSignals(this.mesh, false, this.driving && this.glow > 0 ? 1 : 0); if (!this.driving) this.cabin?.show(0, false); }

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
          const f = this.net.frame(e, s, -way * (e.hw - this.spec.hw - 0.06)), rot = Math.atan2(f.tx * way, f.tz * way), d = Math.hypot(f.x - x, f.z - z) * (e.kind === 'avenue' ? 0.8 : 1);
          if (d < close && !across(f.x, f.z) && this.fits(f.x, f.z, rot, others)) { close = d; best = { x: f.x, z: f.z, rot }; }
        }
      }
    }
    return best;
  }
}

// Every vehicle in the valley can be driven. This finds whichever one the player is standing beside or
// waving at, takes it out of whatever was looking after it, and hands it over with its driver, if it has one.

import type { Garage } from './garage';
import type * as THREE from 'three';
import type { Traffic, Car } from './traffic';
import type { CarParks } from './carparks';
import type { Rescue } from './rescue';
import type { Transit } from './transit';
import type { Port } from './port';
import type { Shops } from './shops';
import type { Garden } from './gardens';
import type { Flock } from './flock';
import type { Solids } from './solids';
import type { Network } from './network';
import { VEHICLES, type DriveKind } from './vehicles';
import { pavement } from './access';
import { Boarding } from './boarding';
import type { PlayerCar } from './driving';
import { CAR_PAINTS } from './garden-kit';
import { randomLook, type CharacterRenderer, type Look } from '../gfx/characters';
import { Actor } from '../world/actors';
import type { ItemPool } from '../gfx/items';

export const NAMES: Record<DriveKind, string> = { car: 'car', saloon: 'car', taxi: 'taxi', pickup: 'pickup', van: 'van', truck: 'lorry', bus: 'bus', scooter: 'scooter', engine: 'fire engine', ambulance: 'ambulance', patrol: 'patrol car', flatbed: 'lorry',
  bubble: 'bubble car', estate: 'estate car', coupe: 'sports car', offroad: '4×4', limousine: 'limousine', camper: 'camper', buggy: 'buggy', baron: 'Baron 4×4', fellrunner: 'Fellrunner 4×4', grandee: 'Grandee', solenne: 'Solenne', drover: 'Drover 4×4', falchion: 'Falchion', halcyon: 'Halcyon', larkspur: 'Larkspur' };
export interface Ride {
  key: object; kind: DriveKind; paint: number; x: number; y: number; z: number; rot: number; v: number;
  /** The very vehicle, when it may have something aboard. */
  body?: THREE.Object3D;
  /** Whoever is at the wheel. */
  driver?: Look;
  /** Metres from the player to its bodywork. */
  gap?: number;
  /** Let go of it: from now on the player's copy is the only one. */
  take(): void;
}
interface Stroller { who: Actor; way: { x: number; z: number }[]; wait: number; aside?: boolean; age: number }
interface Works { traffic: Traffic; parks: CarParks; garage: Garage; rescue: Rescue; transit: Transit; port: Port; shops: Shops; gardens: Garden[]; flock: Flock; solids: Solids; net: Network; items: ItemPool; ground(x: number, z: number): number }

/** Metres from the bodywork within which a standing vehicle can be got into, and a passing one waved down. */
export const REACH = 1.7, HAIL = 3.4;
/** A standing one is offered from this far when nothing nearer wants the button: a few steps, which the player walks. */
export const STROLL = 3.2;

export class Borrow {
  private drivers = new WeakMap<object, Look>();
  private folk: Stroller[] = [];
  /** The one that is pulling up for the player. */
  hailed?: Car; private since = 0;

  constructor(private w: Works) {}

  private kindOf(c: Car): DriveKind {
    if (c.role === 'rescue') { const u = this.w.rescue.units.find(u => u.car === c); if (u) return u.kind === 'truck' ? 'engine' : u.kind === 'van' ? 'ambulance' : 'patrol'; }
    const v = c.mesh?.userData.vehicle as { kind: string; pickup?: boolean; flat?: boolean } | undefined;
    return c.style ?? (v ? v.flat ? 'flatbed' : v.pickup ? 'pickup' : v.kind === 'car' ? 'saloon' : v.kind as DriveKind : c.kind as DriveKind);
  }
  private look(key: object, own?: Look) { if (own) return own; let l = this.drivers.get(key); if (!l) this.drivers.set(key, l = { ...randomLook(), bag: 0 } as Look); return l; }

  /** The vehicle within reach of somebody standing at `p`, facing `rot`. */
  at(p: { x: number; y: number; z: number; rot: number }, vehicles = true): Ride | undefined {
    if (!vehicles) return undefined;
    const { w } = this; let best: Ride | undefined, near = Infinity;
    const offer = (d: number, make: () => Ride) => { if (d < near) { near = d; best = make(); best.gap = d; } };
    // From the edge of the bodywork, not from the middle: a bus is long.
    const gap = (o: { x: number; z: number; rot: number }, hw: number, hd: number) => {
      const s = Math.sin(o.rot), c = Math.cos(o.rot), dx = p.x - o.x, dz = p.z - o.z; return Math.hypot(Math.max(0, Math.abs(dx * c - dz * s) - hw), Math.max(0, Math.abs(dx * s + dz * c) - hd));
    };
    const cars = (list: Car[], manned: boolean, take: (c: Car) => void) => {
      for (const c of list) {
        if (c === w.traffic.mine || Math.hypot(c.x - p.x, c.z - p.z) > (c === this.hailed ? 14 : 9) || Math.abs(c.y - p.y) > 1.6) continue;
        const kind = this.kindOf(c), { hw, hd } = VEHICLES[kind], d = gap(c, hw, hd), moving = Math.abs(c.v) > 0.4;
        // One going by is only meant when the player is looking at it.
        if (d > (c === this.hailed ? 10 : moving ? HAIL : STROLL) || (moving && c !== this.hailed && (c.x - p.x) * Math.sin(p.rot) + (c.z - p.z) * Math.cos(p.rot) < 0.4)) continue;
        const paint = (c.mesh?.userData.vehicle as { color: number } | undefined)?.color ?? c.color;
        offer(d + (moving ? 1.5 : 0), () => ({ key: c, kind, paint, body: c.mesh, x: c.x, y: c.y, z: c.z, rot: c.rot, v: Math.abs(c.v), driver: manned || !c.off ? this.look(c, c.rider) : undefined, take: () => take(c) }));
      }
    };
    cars(w.traffic.cars, true, c => { if (c.role === 'bus' || c.role === 'taxi') w.transit.lent(c); w.traffic.whisk(c); });
    cars(w.traffic.parked, false, c => { if (!w.garage.release(c) && !w.parks.release(c)) w.rescue.lend(c); });
    for (const g of w.gardens) if (g.car && g.parked !== undefined) {
      const o = g.car; if (Math.hypot(o.x - p.x, o.z - p.z) > 6) continue;
      const rot = g.facing!, d = gap({ x: o.x, z: o.z, rot }, 0.95, 2.05), y = w.ground(o.x, o.z); if (d > STROLL || Math.abs(y - p.y) > 1.6) continue;
      offer(d, () => ({ key: g, kind: CAR_PAINTS[g.parked!].style ?? 'saloon', paint: CAR_PAINTS[g.parked!].paint, x: o.x, y, z: o.z, rot, v: 0, take: () => { w.flock.remove('parked' + g.parked, o.x, o.z); g.unshade?.(); w.solids.remove(o); g.car = undefined; } }));
    }
    for (const q of w.shops.borrowable(p.x, p.z, 9)) {
      const kind: DriveKind = q.pickup ? 'pickup' : q.kind === 'car' ? q.style ?? 'saloon' : q.kind as DriveKind, { hw, hd } = VEHICLES[kind], d = gap(q, hw, hd); if (d > STROLL || q.v > 1.2) continue;
      offer(d, () => ({ key: q.mesh, kind, paint: q.color, x: q.x, y: w.ground(q.x, q.z), z: q.z, rot: q.rot, v: 0, driver: this.look(q.mesh, q.rider), take: q.take }));
    }
    const l = w.port.borrowable(); if (l) { const { hw, hd } = VEHICLES.flatbed, d = gap(l, hw, hd); if (d < STROLL) offer(d, () => ({ key: l.mesh, kind: 'flatbed', paint: l.color, body: l.mesh, x: l.x, y: w.ground(l.x, l.z), z: l.z, rot: l.rot, v: 0, driver: this.look(l.mesh), take: l.take })); }
    return best;
  }
  /** Standing on the driver's side of it, rather than at the passengers' door. */
  static atWheel(r: Ride, p: { x: number; z: number }) { return (p.x - r.x) * Math.cos(r.rot) - (p.z - r.z) * Math.sin(r.rot) < -0.2; }

  hail(c: Car | undefined) { this.hailed = this.w.traffic.flagged = c; this.since = 0; }

  /** The driver has got out: a wave, and away on foot. */
  farewell(who: Actor, car: PlayerCar, door: 1 | -1) {
    const { net } = this.w, { edge, s } = net.nearest(who.x, who.z, true), f = net.frame(edge, s), side: 1 | -1 = (car.x - f.x) * -f.tz + (car.z - f.z) * f.tx > 0 ? 1 : -1, ahead: 1 | -1 = Math.sin(car.rot) * f.tx + Math.cos(car.rot) * f.tz > 0 ? 1 : -1;
    // Round the front of the car to the pavement on its own side of the road.
    const c = Math.cos(car.rot), sn = Math.sin(car.rot), off = door * (car.spec.hw + 1.15), aside = Boarding.at(car, off, Math.max(1.1, car.spec.hd - 0.5)), nose = Boarding.at(car, off, car.spec.hd + 1.2);
    this.folk.push({ who, way: [aside, nose, ...pavement(net, edge, side, s + ahead * 5, ahead, 46)], wait: 1.3, age: 0 }); while (this.folk.length > 5) this.folk.shift();
  }

  update(dt: number, p: { x: number; z: number }) {
    if (this.hailed && ((this.since += dt) > 7 || Math.hypot(this.hailed.x - p.x, this.hailed.z - p.z) > 16 || !this.w.traffic.cars.includes(this.hailed))) this.hail(undefined);
    this.folk = this.folk.filter(f => {
      const { who } = f; f.age += dt; who.wave = f.wait > 0 && f.aside ? 1 : undefined;
      if (f.wait > 0 && f.aside) { f.wait -= dt; const a = Math.atan2(p.x - who.x, p.z - who.z); who.rot += Math.atan2(Math.sin(a - who.rot), Math.cos(a - who.rot)) * (1 - Math.exp(-dt * 7)); who.stride = 0; who.phase += dt * 2.1; return true; }
      const q = f.way[0];
      if (q) {
        const d = Math.hypot(q.x - who.x, q.z - who.z), v = (f.aside ? 1.5 : 2.1) * dt, a = Math.atan2(q.x - who.x, q.z - who.z);
        who.rot += Math.atan2(Math.sin(a - who.rot), Math.cos(a - who.rot)) * (1 - Math.exp(-dt * 9));
        if (d <= v) { who.x = q.x; who.z = q.z; f.way.shift(); f.aside = true; } else { who.x += (q.x - who.x) / d * v; who.z += (q.z - who.z) / d * v; }
        who.y = this.w.ground(who.x, who.z); who.animate(dt, 0.85, 1.5);
      } else who.animate(dt, 0, 1);
      return !(f.age > 4 && this.w.traffic.hidden(who.x, who.z)) && f.age < 90;
    });
  }
  draw(chars: CharacterRenderer, dt: number) { for (const f of this.folk) f.who.draw(chars, dt); }
  /** Somebody to climb down from the cab. */
  person(look: Look) { const a = new Actor(this.w.items, look); a.openGround = true; return a; }
}

// Cars that drive the same road graph as everyone else: on the left, one lane each way, slowing for
// bends, giving way at junctions and stopping for people. A car keeps its own trip for its whole
// life; those far from the camera go on driving without being drawn.

import { apart } from './garage-plan';
import { recast, rollingOf, type Rolling } from './rolling';
import * as THREE from 'three';
import { fleetMesh } from '../gfx/city-fleet';
import { styleAt, styleMesh, type CarStyle } from '../gfx/car-styles';
import { VEHICLES, type DriveKind } from './vehicles';
import { Glances } from '../gfx/car-glance';
import type { Look } from '../gfx/characters';
import type { VehicleKind } from '../online/home-car';
import { Builder, MAT, crafted, finished, unfurnished } from '../gfx/builder';
import { CAR_COLORS } from '../gfx/models';
import { brakeLamp, setCarSignals, vehicleLamps } from '../gfx/night';
import type { Arm, Edge, Junction, Network } from './network';
import type { Terrain } from './terrain';
import { overlap, solid, type Solid } from './solids';

/** A turn from the end of one lane to the start of the next. */
interface Turn { line: number[]; length: number; junction: Junction; from: Arm; to: Arm; bend: number }
/** What a car is to somebody who would drive it. */
function kindOf(car: Car): DriveKind {
  const own = car.mesh!.userData.vehicle as { kind: string; pickup?: boolean; flat?: boolean; style?: CarStyle } | undefined, name = car.mesh!.name;
  if (name === 'Fire engine') return 'engine'; if (name === 'Ambulance') return 'ambulance'; if (name === 'Patrol car') return 'patrol';
  return own ? ownKind(own) : car.style ?? car.kind;
}
/** A shop's customer: every car without a shape of its own is the closed saloon. */
export const ownKind = (v: { kind: string; pickup?: boolean; flat?: boolean; style?: CarStyle }): DriveKind => v.pickup ? 'pickup' : v.flat ? 'flatbed' : v.kind === 'car' ? v.style ?? 'saloon' : v.kind as DriveKind;
export interface Car {
  /** Which shape of car a 'car' is; without one it is the saloon. */
  style?: CarStyle;
  rolling?: Rolling; shownAt?: number;
  id: number; kind: VehicleKind | 'scooter'; color: number; mesh?: THREE.Mesh;
  edge: Edge; dir: 1 | -1; s: number; turn?: Turn; t: number; next: Turn;
  v: number; x: number; y: number; z: number; rot: number; pitch: number;
  /** Seconds it may still take to creep out of a jam nobody else can undo. */
  creep?: number;
  /** Drawn in full just now; left out because the camera is under its roof. */
  seen?: boolean; under?: boolean;
  /** The brake lamps: how long the pedal has been down, how much longer they stay lit, and when that was last looked at. */
  press?: number; glow?: number; litAt?: number; flash?: number; winks?: -1 | 0 | 1;
  /** Shut in from behind as well: for this long whoever follows is asked to back up a little. */
  tight?: number;
  /** How often it has tried that since it last got moving. */
  tries?: number;
  waited: number; box: Solid; length: number; brake: boolean; blink: -1 | 0 | 1; moved: number; shift: number;
  /** Out round something: how far ahead it will be back in its own lane. */
  out?: number;
  /** Shut in behind something by a steady stream coming the other way: how far beyond itself it needs to be let through. */
  plea?: number;
  /** A call that is getting nowhere: seconds it has stood, worked off again only by travelling. */
  held?: number;
  /** It has waited long enough for people who keep on coming, and has this long to get by. */
  grace?: number;
  /** Drawing in to the kerb for one that is stuck out in the road in front of it. */
  squeeze?: boolean;
  /** What it is waiting for just now, for the checks. */
  by?: unknown;
  /** At a junction with its way out clear, waiting for a turn. */
  asking: boolean;
  /** On its way to a business. */
  errand?: Errand;
  /** Not one of the city's regular cars: it leaves once nobody can see it. */
  extra?: boolean;
  /** What is left of the way from where it pulled out to the middle of the lane. */
  drift?: { x: number; z: number };
  rider?: Look;
  /** Where one of the city's own cars is off to. */
  goal?: Goal;
  /** Buses, taxis and the rescue service keep their place on the road for good. */
  role?: 'bus' | 'taxi' | 'rescue';
  /** The next place to stop at the kerb. */
  halt?: Halt; halted?: boolean;
  /** Done at the kerb and coming back into the lane: those behind let it out. */
  pulling?: boolean;
  /** Where it would like to be across its lane: towards the kerb below zero, towards the middle above. */
  aim: number;
  /** How far the nose is turned out of line while it moves across. */
  slew: number;
  /** Which way its lane runs here; the body itself follows its wheels. */
  line?: number;
  /** Where the front wheels point. */
  steer?: number;
  /** Seconds left of making its way round something: it steers out, backing up first when it stands too close. */
  nudged?: number; round?: number; backed?: number; rev?: number; wide?: number;
  /** On a call, lamps flashing. Everyone makes room. */
  siren?: boolean;
  /** Drawn in to the kerb to let a call go by. */
  yielding?: boolean;
  /** Standing in a car park with its engine and lamps off. */
  off?: boolean;
}
/** Somewhere to drive to: a place along one lane of a road. */
export interface Goal { key: string; edge: Edge; dir: 1 | -1; gate(): number }
/** A stop at the kerb. `wait` is asked all the while it stands there, and says when it may go. */
export interface Halt { edge: Edge; dir: 1 | -1; at: number; wait(car: Car, dt: number): boolean; gone?(): void; missed?(): void }
/** A trip to a business. The vehicle drives there by road and is handed over at the gate. */
export interface Errand extends Goal {
  mesh?: THREE.Mesh; kind: VehicleKind | 'scooter'; rider?: Look;
  ready(car: Car): boolean;
  arrive(car: Car): void;
}
export interface Claim {
  /** Whoever made it lets go of it, rather than the shops. */
  own?: boolean;
  path: Solid[]; since: number;
  /** Seconds since anything standing in the way last moved. */
  stuck?: number; mark?: number;
  /** Where its vehicle was, and how long it has been standing there. */
  at?: { x: number; z: number }; idle?: number;
  /** Given, rather than only asked for. */
  moving: boolean;
  /** The near lane has emptied out of the way, so those coming the other way are asked to wait as well. */
  clear?: boolean;
  /** Nobody else sets off across this junction meanwhile, but for those already in the way on `lane`. */
  junction?: Junction; lane: { edge: Edge; dir: 1 | -1 };
}
/** Somebody in the road. Who is `walking` across will be gone in a moment, so nobody drives round them. */
export interface Obstacle { x: number; z: number; r: number; walking?: boolean }

const LONG: Record<string, number> = { car: 2.1, taxi: 2.1, van: 2.35, pickup: 2.2, bus: 2.75, truck: 3, scooter: 0.95 };


/** How far away a car on the road can still be made out. */
export const FAR = 320;
const PUT = new THREE.Matrix4(), SPIN = new THREE.Quaternion(), LEAN = new THREE.Euler(), SPOT = new THREE.Vector3(), SIZE = new THREE.Vector3(), HUE = new THREE.Color();
/** Far-off vehicles in their real outlines: a car with a raked cabin on its wheels, and a tall one with a cab. */
function distantCars(tall: boolean) {
  const b = new Builder(), GLASS = 0x4b5d68, TYRE = 0x24262b;
  for (const s of [-1, 1]) for (const z of tall ? [-1.15, 1.1] : [-1.16, 1.18]) b.cyl(0.34, 0.34, 0.2, TYRE, s * 0.8, tall ? 0.16 : 0.24, z, { rz: Math.PI / 2, seg: 10 });
  if (tall) {
    b.box(1.86, 0.5, 3.66, 0xffffff, 0, 0.32, 0, { r: 0.08 }); b.box(1.8, 0.8, 2.6, 0xf1ead9, 0, 0.8, -0.5, { r: 0.08 });
    b.fin([[-1.82, 0], [-1.2, 0], [-1.2, 0.62], [-1.62, 0.62]], 1.72, 0xffffff, 0, 0.8, 0, { ry: Math.PI / 2 }); b.fin([[-1.86, 0], [-1.3, 0], [-1.3, 0.46], [-1.68, 0.46]], 1.56, GLASS, 0, 0.87, 0, { ry: Math.PI / 2 }); b.fin([[-1.72, 0], [-1.24, 0], [-1.24, 0.44], [-1.6, 0.44]], 1.76, GLASS, 0, 0.88, 0, { ry: Math.PI / 2 });
  } else {
    b.fin([[-1.86, 0], [-1.88, 0.32], [-1.7, 0.46], [-0.8, 0.54], [1.5, 0.54], [1.84, 0.42], [1.86, 0]], 1.72, 0xffffff, 0, 0.32, 0, { ry: Math.PI / 2 });
    b.fin([[-0.84, 0], [-0.24, 0.5], [0.86, 0.5], [1.34, 0]], 1.44, GLASS, 0, 0.85, 0, { ry: Math.PI / 2 }); b.box(1.42, 0.06, 1.2, 0xffffff, 0, 1.33, -0.32, { r: 0.025 });
    for (const s of [-1, 1]) b.box(0.03, 0.48, 0.08, 0xffffff, s * 0.72, 0.86, -0.2);
  }
  for (const s of [-1, 1]) { b.box(0.24, 0.12, 0.05, 0xfff3cf, s * 0.6, 0.56, 1.86); b.box(0.22, 0.12, 0.05, 0xb5382f, s * 0.62, 0.58, -1.86); }
  const m = new THREE.InstancedMesh(b.geometry(), MAT.solid, 90);
  m.name = 'far-cars'; m.frustumCulled = false; m.count = 0; m.visible = false; return m;
}
export class Traffic {
  readonly group = new THREE.Group();
  cars: Car[] = [];
  private turns = new Map<string, Turn>(); private meets = new Map<Turn, Map<Turn, 0 | 1 | 2>>();
  private hold = new Map<Junction, { car: Car; turn: Turn }[]>();
  private seed = 4242;
  /** Cars drawn inside this distance of the camera's subject. */
  view = 130;
  /** Where the camera behind the player is. */
  eye?: { x: number; y: number; z: number };
  /** The vehicle the player is riding in. */
  mine?: Car;

  constructor(private net: Network, private terrain: Terrain, count: number, avoid: { x: number; z: number }) {
    this.group.name = 'traffic'; this.group.add(...this.far);
    const roads = net.edges.filter(e => !e.foot && e.t1 - e.t0 > 16), total = roads.reduce((n, e) => n + e.length, 0);
    const kinds: VehicleKind[] = ['car', 'car', 'van', 'car', 'pickup', 'car', 'truck', 'car', 'car'];
    for (let i = 0; i < count; i++) {
      let at = (i + 0.5) / count * total, e = roads[0];
      for (const q of roads) { e = q; if (at < q.length) break; at -= q.length; }
      const s = Math.min(e.t1 - 7, Math.max(e.t0 + 7, at)), dir: 1 | -1 = this.random() < 0.5 ? 1 : -1;
      const kind = kinds[i % kinds.length], p = net.frame(e, s, -dir * e.spec.lane);
      if (Math.hypot(p.x - avoid.x, p.z - avoid.z) < 16) continue;
      const car: Car = { id: i, kind, color: CAR_COLORS[(i * 5 + 1) % CAR_COLORS.length], edge: e, dir, s, t: 0, next: undefined as unknown as Turn, v: e.spec.speed * 0.6, x: p.x, y: p.y, z: p.z, rot: 0, pitch: 0, waited: 0, box: solid(p.x, p.z, 0.95, LONG[kind] ?? 1.9), length: LONG[kind] ?? 1.9, brake: false, blink: 0, moved: 0, shift: 0, asking: false, aim: 0, slew: 0 };
      if (this.cars.some(o => Math.hypot(o.x - p.x, o.z - p.z) < 11)) continue;
      this.newGoal(car); car.next = this.choose(car);
      this.place(car);
      if (kind === 'car') this.restyle(car);
      this.cars.push(car);
    }
    this.regulars = this.cars.length;
  }
  private regulars = 0;
  private random() { this.seed = (this.seed * 48271) % 2147483647; return this.seed / 2147483647; }

  private turnFor(j: Junction, from: Arm, to: Arm): Turn {
    const key = `${j.id}|${from.edge.key}${from.atStart}|${to.edge.key}${to.atStart}`;
    const known = this.turns.get(key);
    if (known) return known;
    // Arriving on the left of the arm we leave by; leaving on the left of the arm we join.
    const a = this.net.mouth(from, from.edge.spec.lane), b = this.net.mouth(to, -to.edge.spec.lane);
    const ax = -a.tx, az = -a.tz, chord = Math.hypot(b.x - a.x, b.z - a.z), angle = Math.atan2(ax * b.tz - az * b.tx, ax * b.tx + az * b.tz);
    // Try a few swings through the junction and keep the one whose sweep stays off the kerb and turns widest.
    let line: number[] = [], length = 0, best = Infinity;
    for (const swing of [0.35 + 0.09 * Math.abs(angle), 0.3, 0.36, 0.42, 0.48, 0.55]) {
      const k = chord * swing, l: number[] = [];
      let run = 0, tight = 0, over = 0.1, was = Math.atan2(ax, az);
      for (let i = 0; i <= 14; i++) {
        const t = i / 14, m = 1 - t, p = m * m * m, q = 3 * m * m * t, r = 3 * m * t * t, w = t * t * t;
        const x = p * a.x + q * (a.x + ax * k) + r * (b.x - b.tx * k) + w * b.x, z = p * a.z + q * (a.z + az * k) + r * (b.z - b.tz * k) + w * b.z;
        if (i) {
          const px = l[l.length - 2], pz = l[l.length - 1], h = Math.atan2(x - px, z - pz), part = Math.hypot(x - px, z - pz);
          run += part; tight = Math.max(tight, Math.abs(Math.atan2(Math.sin(h - was), Math.cos(h - was))) / Math.max(0.05, part)); was = h;
          const s = Math.sin(h), c = Math.cos(h);
          for (const v of [-1.9, 0, 1.9]) for (const u of [-0.9, 0.9]) over = Math.max(over, this.net.query(x + s * v + c * u, z + c * v - s * u, true)?.kerb ?? 5);
        }
        l.push(x, z);
      }
      const score = over * 2 + tight;
      if (score < best - 0.02) { best = score; line = l; length = run; }
    }
    const turn = { line, length, junction: j, from, to, bend: angle };
    this.turns.set(key, turn);
    return turn;
  }

  /** How open a road is to somebody joining it at this end: 1 when empty, near 0 with a queue all along it. */
  private room(a: Arm) {
    const dir = a.atStart ? 1 : -1;
    let n = 0;
    for (const c of this.cars) if (c.edge === a.edge && c.dir === dir) n += c.v < 0.5 && !c.turn ? 2 : 1;
    return Math.max(0.02, Math.exp(-n * 12 / a.edge.length));
  }
  /** Regular traffic kept off the road while the shops send out plenty of their own. */
  private resting: Car[] = [];
  private tended = 0;
  /** Hold the number of vehicles in town steady, coming and going only where nobody is looking. */
  private tend(dt: number) {
    if ((this.tended -= dt) > 0) return;
    this.tended = 0.5; if (this.away.length) this.comeBack();
    const extra = this.cars.filter(c => c.extra).length, regular = this.cars.length - extra - this.cars.filter(c => c.role).length, want = Math.max(this.regulars * 0.45, this.regulars - Math.max(0, extra - 4));
    // Somebody hopelessly stuck, with nobody looking, starts again from another street.
    const lost = this.cars.find(c => !c.extra && !c.role && !c.errand && c.waited > (c.turn ? 70 : 45) && this.hidden(c.x, c.z));
    if (lost) { this.drop(lost); this.resting.push(lost); return; }
    if (regular > want + 1) {
      const own = this.cars.filter(c => !c.extra && !c.role && !c.turn && !c.errand && this.hidden(c.x, c.z)), c = own.find(c => c.v > 0.5) ?? own[0];
      if (c) { this.drop(c); this.resting.push(c); }
    } else if (regular < want - 1 && this.resting.length) {
      const c = this.resting[0], roads = this.net.edges.filter(e => !e.foot && e.t1 - e.t0 > 16 && !(c.length > 2.3 && e.kind === 'lane'));
      for (let i = 0; i < 8; i++) {
        const e = roads[Math.floor(this.random() * roads.length)], dir: 1 | -1 = this.random() < 0.5 ? 1 : -1, s = e.t0 + 7 + this.random() * (e.t1 - e.t0 - 14), p = this.net.frame(e, s, -dir * e.spec.lane);
        if (!this.hidden(p.x, p.z) || this.cars.some(o => Math.hypot(o.x - p.x, o.z - p.z) < 14)) continue;
        this.resting.shift(); if (c.mesh) this.group.add(c.mesh);
        Object.assign(c, { edge: e, dir, s, t: 0, turn: undefined, v: e.spec.speed * 0.6, waited: 0, shift: 0, moved: 0, drift: undefined, asking: false, aim: 0, slew: 0, y: p.y });
        this.newGoal(c); c.next = this.choose(c); this.place(c); this.stand(c, 0); this.cars.push(c); break;
      }
    }
  }

  /** Pick the next road. Turning round is only for a road's end. */
  private choose(car: Car): Turn {
    const j = this.net.junctions.get(car.dir > 0 ? car.edge.b : car.edge.a)!;
    const from = j.arms.find(a => a.edge === car.edge && a.atStart === (car.dir < 0))!;
    const options = j.arms.filter(a => a !== from && !a.edge.foot && !(car.length > 2.3 && a.edge.kind === 'lane'));
    const list = options.length ? options : j.arms.filter(a => a !== from && !a.edge.foot);
    if (car.errand) {
      const far = this.distances(car.errand);
      let best: Arm | undefined, near = Infinity;
      for (const a of j.arms) if (a !== from && !a.edge.foot) { const d = far.get(a.edge.key + a.atStart) ?? Infinity; if (d < near) { near = d; best = a; } }
      return this.turnFor(j, from, best ?? list[0] ?? from);
    }
    if (car.goal) {
      // The way there, but round about if the short way is full.
      const far = this.distances(car.goal, car.length > 2.3 ? 'wide' : 'easy');
      let best: Arm | undefined, near = Infinity;
      for (const a of list) { const d = (far.get(a.edge.key + a.atStart) ?? 1e6) + Math.min(260, 9 * (1 / this.room(a) - 1)); if (d < near) { near = d; best = a; } }
      if (best) return this.turnFor(j, from, best);
    }
    // Drivers know the town: the fuller a road already is, the fewer of them pick it.
    const weights = list.map(a => (a.edge.kind === 'avenue' ? 2.2 : a.edge.kind === 'lane' ? 0.45 : a.edge.key.includes('high') || a.edge.key === 'pass' ? 0.7 : 1) * this.room(a));
    let at = this.random() * weights.reduce((p, q) => p + q, 0), pick = list[list.length - 1] ?? from;
    for (let i = 0; i < list.length; i++) { at -= weights[i]; if (at <= 0) { pick = list[i]; break; } }
    return this.turnFor(j, from, pick);
  }

  // ---- trips to the businesses ------------------------------------------------------------------
  private routes = new Map<string, Map<string, number>>();
  /**
   * Metres still to drive to a gate from the start of each lane that leads there. `easy` counts a narrow lane as
   * nearly twice its length and an avenue as a little shorter, the way people choose; `wide` never uses a lane.
   */
  private distances(q: Goal, way: 'short' | 'easy' | 'wide' = 'short') {
    const key = way === 'short' ? q.key : `${way} ${q.key}`, known = this.routes.get(key);
    if (known) return known;
    const cost = (e: Edge) => way === 'short' ? 1 : e.kind === 'lane' ? way === 'wide' ? 40 : 1.9 : e.kind === 'avenue' ? 0.9 : 1.1;
    const far = new Map<string, number>(), name = (e: Edge, dir: number) => e.key + (dir > 0);
    const roads = this.net.edges.filter(e => !e.foot);
    far.set(name(q.edge, q.dir), q.dir > 0 ? q.gate() - q.edge.t0 : q.edge.t1 - q.gate());
    for (let again = true, n = 0; again && n < 60; n++) {
      again = false;
      for (const e of roads) for (const dir of [1, -1]) {
        if (e === q.edge && dir === q.dir) continue;
        const j = this.net.junctions.get(dir > 0 ? e.b : e.a)!;
        let best = Infinity;
        for (const a of j.arms) if (!a.edge.foot && !(a.edge === e && a.atStart === (dir < 0))) best = Math.min(best, far.get(name(a.edge, a.atStart ? 1 : -1)) ?? Infinity);
        const d = best + e.length * cost(e);
        if (d < (far.get(name(e, dir)) ?? Infinity) - 0.01) { far.set(name(e, dir), d); again = true; }
      }
    }
    this.routes.set(key, far);
    return far;
  }
  /** Metres to drive from where this car is to a gate, by the shortest way. */
  reach(car: Car, q: Goal) {
    const far = this.distances(q), left = car.turn ? 0 : car.dir > 0 ? car.edge.t1 - car.s : car.s - car.edge.t0;
    if (!car.turn && car.edge === q.edge && car.dir === q.dir && (q.gate() - car.s) * car.dir > 0) return (q.gate() - car.s) * car.dir;
    const a = (car.turn ?? car.next).to, from = car.turn ?? car.next; return left + from.length + (far.get(a.edge.key + a.atStart) ?? Infinity);
  }
  /** Everywhere a car might be going: the middle of each stretch of road, the busy streets more often. */
  private goals: { goal: Goal; weight: number }[] = [];
  /** Asked now and then whether a car would like to park. It may give an errand to a free bay. */
  parking?: (car: Car) => Errand | undefined;
  /** Think of somewhere to go: across town rather than round the corner. */
  /** Send a vehicle somewhere else, unless it has already been given the junction ahead. */
  steer(car: Car, q: Goal) {
    car.goal = q;
    if (!car.turn && !this.hold.get(car.next?.junction)?.some(h => h.car === car)) car.next = this.choose(car);
  }
  /** Metres a wide vehicle drives from a place on one road to a gate. */
  between(e: Edge, dir: 1 | -1, s: number, q: Goal) {
    if (e === q.edge && dir === q.dir && (q.gate() - s) * dir > 0) return (q.gate() - s) * dir;
    const far = this.distances(q, 'wide'), j = this.net.junctions.get(dir > 0 ? e.b : e.a)!; let best = Infinity;
    for (const a of j.arms) if (!a.edge.foot && a.edge.kind !== 'lane' && !(a.edge === e && a.atStart === (dir < 0))) best = Math.min(best, far.get(a.edge.key + a.atStart) ?? Infinity);
    return (dir > 0 ? e.t1 - s : s - e.t0) + best;
  }
  /** Make room before something is put on the road: the city's own cars there start again elsewhere. */
  clear(x: number, z: number, r: number) {
    for (const c of this.cars.filter(o => !o.role && !o.extra && !o.errand && Math.hypot(o.x - x, o.z - z) < r)) { this.drop(c); this.resting.push(c); }
  }
  /** Waved down by the player. */
  flagged?: Car;
  /** Taken from under everyone's eyes: it carries on with whatever it was doing from a street nobody can see. */
  whisk(car: Car) {
    if (this.flagged === car) this.flagged = undefined;
    const { goal, halt } = car; this.drop(car);
    if (car.role) this.away.push({ car, goal, halt });
    // Whoever was expecting it hears that it is not coming after all.
    else if (car.extra) car.errand?.ready(car); else { car.errand = undefined; this.resting.push(car); }
  }
  private away: { car: Car; goal?: Goal; halt?: Halt }[] = [];
  private comeBack() {
    const { car, goal, halt } = this.away[0], roads = this.net.edges.filter(e => !e.foot && e.t1 - e.t0 > 16 && e.kind !== 'lane');
    for (let i = 0; i < 8; i++) {
      const e = roads[Math.floor(this.random() * roads.length)], dir: 1 | -1 = this.random() < 0.5 ? 1 : -1, s = e.t0 + 7 + this.random() * (e.t1 - e.t0 - 14), f = this.net.frame(e, s, -dir * e.spec.lane);
      if (!this.hidden(f.x, f.z) || this.cars.some(o => Math.hypot(o.x - f.x, o.z - f.z) < 14)) continue;
      this.away.shift(); car.goal = goal; car.halt = halt; car.drift = undefined; car.y = f.y;
      this.enter(car, e, dir, s, f.x, f.z, Math.atan2(f.tx * dir, f.tz * dir), 4); if (car.mesh) this.wearing(car); return;
    }
  }
  newGoal(car: Car) {
    car.goal = undefined;
    if (car.role) return;
    if (!this.goals.length) for (const e of this.net.edges) if (!e.foot && e.length > 26) for (const dir of [1, -1] as const) {
      const at = (e.t0 + e.t1) / 2, hill = /high|pass/.test(e.key);
      this.goals.push({ goal: { key: `to ${e.key} ${dir}`, edge: e, dir, gate: () => at }, weight: (hill ? 0.4 : e.kind === 'avenue' ? 2.4 : e.kind === 'lane' ? 0.6 : 1.4) * Math.min(2, e.length / 60) });
    }
    if (car.next && car.length < 2.3 && this.random() < 0.4 && (car.errand = this.parking?.(car))) return;
    const wide = car.length > 2.3;
    for (let n = 0; n < 6; n++) {
      let at = this.random() * this.goals.reduce((n, g) => n + g.weight, 0);
      for (const g of this.goals) if ((at -= g.weight) <= 0) { if (!(wide && g.goal.edge.kind === 'lane')) car.goal = g.goal; break; }
      if (!car.goal) continue;
      const f = this.net.frame(car.goal.edge, car.goal.gate()), d = Math.hypot(f.x - car.x, f.z - car.z);
      if (d > 110 && d < 420 && car.goal.edge !== car.edge) return;
    }
  }
  /** Bring a vehicle to a business from somewhere out of sight. False if there is nowhere for it to start just now. */
  send(q: Errand, hidden: (x: number, z: number) => boolean) {
    // Nobody sets out for the shops while the roads are already full of people doing so.
    if (this.cars.filter(c => c.errand && c.extra).length >= 12 || this.cars.filter(c => c.waited > 10).length > 4) return false;
    const far = this.distances(q), roads = this.net.edges.filter(e => !e.foot && e.t1 - e.t0 > 16), gate = q.gate(), long = LONG[q.kind] ?? 1.9;
    let best: { e: Edge; dir: 1 | -1; s: number; d: number } | undefined;
    for (let i = 0; i < 60; i++) {
      const e = roads[Math.floor(Math.random() * roads.length)], dir: 1 | -1 = Math.random() < 0.5 ? 1 : -1;
      const s = e.t0 + 7 + Math.random() * (e.t1 - e.t0 - 14), whole = far.get(e.key + (dir > 0));
      if (whole === undefined) continue;
      const d = whole - (dir > 0 ? s - e.t0 : e.t1 - s);
      if (d < 45 || (e === q.edge && dir === q.dir && (gate - s) * dir < 45) || (best && best.d <= d)) continue;
      const p = this.net.frame(e, s, -dir * e.spec.lane);
      if (!hidden(p.x, p.z) || this.cars.some(o => Math.hypot(o.x - p.x, o.z - p.z) < 13)) continue;
      best = { e, dir, s, d };
    }
    if (!best || best.d > 420) return false;
    const car = this.make(q.kind, 0, best.e, best.dir, best.s, long);
    car.mesh = q.mesh; car.errand = q; car.extra = true; car.rider = q.rider;
    car.next = this.choose(car);
    if (q.mesh) this.group.add(q.mesh);
    this.place(car); this.cars.push(car);
    return true;
  }
  /** Room in the road that a vehicle pulling out of a yard has been given. Everyone else stops short of it. */
  readonly claims = new Map<object, Claim>();
  /** People at a crossing: `since` is how long they have stood there, 0 once they are on their way over. */
  readonly waiting: { edge: Edge; s: number; since: number }[] = [];
  /** The junction an exit opens onto, when it comes out past the point where a car waits its turn. */
  mouth(e: Edge, dir: 1 | -1, s: number) { return (dir > 0 ? e.t1 - s : s - e.t0) < 2.6 ? this.net.junctions.get(dir > 0 ? e.b : e.a) : undefined; }
  /** How long the first one short of here on this lane has been standing, in seconds. */
  held(e: Edge, dir: 1 | -1, s: number) {
    let near = 16, waited = 0;
    for (const c of this.cars) if (!c.turn && c.edge === e && c.dir === dir) { const d = (s - c.s) * dir; if (d > 0 && d < near) { near = d; waited = c.waited; } }
    return waited;
  }
  /** Is anyone on this lane, or turning, standing on the path? */
  cluttered(path: Solid[], e: Edge, dir: 1 | -1) { return this.inTheWay(path).some(c => c.turn || (c.edge === e && c.dir === dir)); }
  inTheWay(path: Solid[]) { return this.cars.filter(c => Math.hypot(c.x - path[0].x, c.z - path[0].z) < 40 && path.some(q => overlap(q, c.box, 0.2))); }
  /** Would a vehicle following this path get across without meeting anyone who can't stop for it? */
  free(path: Solid[], junction?: Junction) {
    if (junction && this.hold.get(junction)?.length) return false;
    const first = path[0], last = path[path.length - 1], p = { x: 0, y: 0, z: 0, rot: 0 };
    for (const [, c] of this.claims) if (c.moving && c.path.some(a => path.some(b => overlap(a, b)))) return false;
    for (const o of this.cars) {
      if (Math.hypot(o.x - first.x, o.z - first.z) > 34 && Math.hypot(o.x - last.x, o.z - last.z) > 34) continue;
      if (path.some(q => overlap(q, o.box, 0.2))) return false;
      // Those already turning finish their turn; the rest need the length of road it takes them to stop.
      // One standing in its lane waits where it is: it has stopped for this very vehicle, often only just short of it.
      const see = o.turn ? o.length + o.turn.length - o.t + 3 : o.v < 0.2 ? 0 : o.length + 1 + o.v * o.v / 9;
      for (let d = 1; d < see; d += 1.1) {
        this.spot(o, d, p);
        const box = solid(p.x, p.z, o.box.hw, 0.6, p.rot);
        if (path.some(q => overlap(q, box, 0.1))) return false;
      }
      // Out past something, it will want its own lane back: that stretch is spoken for too.
      if (!o.turn && !o.siren && o.shift > 0.35 && o.v > 0.2) for (let d = 0; d < o.length + 13; d += 1.6) {
        const f = this.net.frame(o.edge, Math.min(o.edge.t1, Math.max(o.edge.t0, o.s + o.dir * d)), -o.dir * o.edge.spec.lane), box = solid(f.x, f.z, o.box.hw, 0.9, Math.atan2(f.tx, f.tz));
        if (path.some(q => overlap(q, box, 0.1))) return false;
      }
    }
    return true;
  }
  /** A vehicle leaving a business carries on as part of the traffic. */
  join(mesh: THREE.Mesh, kind: Car['kind'], e: Edge, dir: 1 | -1, s: number, x: number, z: number, rot: number, v: number, rider?: Look) {
    const car = this.make(kind, 0, e, dir, s, LONG[kind] ?? 1.9);
    car.mesh = mesh; car.extra = true; car.rider = rider;
    this.enter(car, e, dir, s, x, z, rot, v);
  }
  /** Put a vehicle that has pulled out into the lane beside it. */
  /** How fast something may come up behind whoever is in front of it in the lane, given how hard it brakes and the gap it leaves. */
  pace(x: number, z: number, rot: number, half: number, brake = 3.4, gap = 1) {
    const sx = Math.sin(rot), sz = Math.cos(rot); let top = Infinity;
    for (const o of this.cars) {
      const dx = o.x - x, dz = o.z - z, along = dx * sx + dz * sz;
      if (along <= 0 || along > 16 || Math.abs(dx * sz - dz * sx) > 1.7 || Math.cos(o.rot - rot) < 0.3) continue;
      // Close behind, it still rolls up the last of the way, but not into it.
      const room = along - o.length - half; top = Math.min(top, Math.max(room > 0.25 ? 0.4 : 0, Math.sqrt(o.v * o.v + 2 * brake * Math.max(0, room - gap))));
    }
    return top;
  }
  enter(car: Car, e: Edge, dir: 1 | -1, s: number, x: number, z: number, rot: number, v: number) {
    v = Math.min(v, this.pace(x, z, rot, car.length, 8, 0.2));
    // Exactly level with where it stands, bend or no bend, or it would slip along the lane as it settles into it.
    for (let i = 0; i < 2; i++) { const f = this.net.frame(e, Math.min(e.t1 - 0.1, Math.max(e.t0 + 0.1, s)), -dir * e.spec.lane), off = (x - f.x) * f.tx + (z - f.z) * f.tz; if (Math.abs(off) < 1.5) s += off; }
    Object.assign(car, { edge: e, dir, s: Math.min(e.t1 - 0.1, Math.max(e.t0 + 0.1, s)), t: 0, turn: undefined, waited: 0, shift: 0, aim: 0, slew: 0, asking: false, halted: false, pulling: false, v, x, z, rot, moved: 0.001 });
    if (!car.goal && !car.extra) this.newGoal(car);
    car.next = this.choose(car);
    const f = this.net.frame(e, car.s, -dir * e.spec.lane);
    // Start from where it really is and drift into the middle of the lane.
    car.drift = { x: x - f.x, z: z - f.z };
    if (car.mesh) this.group.add(car.mesh);
    this.place(car); this.stand(car, 0); this.cars.push(car);
    // Out beside the stop line, it goes straight on over the junction that was kept clear for it.
    const j = this.mouth(e, dir, s);
    if (j) this.hold.set(j, [...this.hold.get(j) ?? [], { car, turn: car.next }]);
  }
  /** Give a car the next of the city's shapes, with room round it to match. */
  private shapes = 0;
  restyle(car: Car) { car.style = styleAt(this.shapes++); car.length = car.style ? Math.max(1.86, VEHICLES[car.style].hd) : 2.1; car.box = solid(car.x, car.z, 0.95, car.length, car.rot); return car; }
  private made = 1000;
  make(kind: Car['kind'], color: number, edge: Edge, dir: 1 | -1, s: number, length: number): Car {
    const p = this.net.frame(edge, s, -dir * edge.spec.lane);
    return { id: this.made++, kind, color, edge, dir, s, t: 0, next: undefined as unknown as Turn, v: edge.spec.speed * 0.8, x: p.x, y: p.y, z: p.z, rot: 0, pitch: 0, waited: 0, box: solid(p.x, p.z, kind === 'scooter' ? 0.4 : 0.95, length), length, brake: false, blink: 0, moved: 0, shift: 0, asking: false, aim: 0, slew: 0 };
  }
  drop(car: Car) {
    car.mesh?.removeFromParent();
    const at = this.cars.indexOf(car); if (at < 0) return; this.cars.splice(at, 1);
    for (const list of this.hold.values()) { const i = list.findIndex(h => h.car === car); if (i >= 0) list.splice(i, 1); }
  }
  /** Cars off the road, in a car park: drawn, and minded by everyone, but driven by the car park. */
  readonly parked: Car[] = [];
  park(car: Car) { this.parked.push(car); this.wear(car); this.group.add(car.mesh!); }
  /** Draw a vehicle that brought its own body along, lamps and all. */
  wearing(car: Car) { const m = car.mesh!; if (!m.userData.lamps) { m.userData.lamps = vehicleLamps(car.kind === 'taxi' ? 'car' : car.kind, 0.02, m); m.add(m.userData.lamps as THREE.Group); } this.group.add(m); }
  unpark(car: Car) { const i = this.parked.indexOf(car); if (i >= 0) this.parked.splice(i, 1); }
  /** Stand a parked or parking car somewhere. */
  pose(car: Car, x: number, z: number, rot: number, dt: number) {
    car.x = x; car.z = z; car.rot = rot; const o = car.box; o.x = x; o.z = z; o.c = Math.cos(rot); o.s = Math.sin(rot); this.stand(car, dt);
  }
  /** Out of sight, so a vehicle may come or go there. Set by the valley. */
  hidden: (x: number, z: number) => boolean = () => false;

  private spot(car: Car, ahead: number, out: { x: number; z: number; rot: number; y: number }) {
    let turn = car.turn, d: number;
    if (!turn) {
      const left = car.dir > 0 ? car.edge.t1 - car.s : car.s - car.edge.t0;
      if (ahead <= left) {
        const f = this.net.frame(car.edge, car.s + car.dir * ahead, -car.dir * car.edge.spec.lane);
        out.x = f.x; out.z = f.z; out.y = f.y; out.rot = Math.atan2(f.tx * car.dir, f.tz * car.dir);
        return out;
      }
      turn = car.next; d = ahead - left;
    } else d = car.t + ahead;
    if (d > turn.length) {
      const e = turn.to.edge, dir = turn.to.atStart ? 1 : -1, s = (dir > 0 ? e.t0 : e.t1) + dir * Math.min(d - turn.length, e.t1 - e.t0);
      const f = this.net.frame(e, s, -dir * e.spec.lane);
      out.x = f.x; out.z = f.z; out.y = f.y; out.rot = Math.atan2(f.tx * dir, f.tz * dir);
      return out;
    }
    const n = turn.line.length / 2 - 1, u = d / turn.length * n, i = Math.min(n - 1, Math.floor(u)), k = u - i, l = turn.line;
    out.x = l[i * 2] + (l[i * 2 + 2] - l[i * 2]) * k; out.z = l[i * 2 + 1] + (l[i * 2 + 3] - l[i * 2 + 1]) * k;
    out.rot = Math.atan2(l[i * 2 + 2] - l[i * 2], l[i * 2 + 3] - l[i * 2 + 1]); out.y = turn.junction.y;
    return out;
  }
  private a = { x: 0, y: 0, z: 0, rot: 0 };
  private b = { x: 0, y: 0, z: 0, rot: 0 };

  private place(car: Car) {
    // The nose looks a little way along the lane, so the body follows a bend smoothly.
    const reach = car.length * 0.62, f = this.spot(car, reach, this.a), back = this.spot(car, 0, this.b);
    const dx = f.x - back.x, dz = f.z - back.z, want = Math.hypot(dx, dz) > 0.2 ? Math.atan2(dx, dz) : back.rot;
    const near = (to: number, from: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from));
    const placed = car.line === undefined || Math.hypot(back.x - car.x, back.z - car.z) > 6, line = car.line = placed ? want : car.line! + near(want, car.line!) * Math.min(1, 0.35 + Math.abs(car.moved));
    const wasX = car.x, wasZ = car.z, axle = car.length * 0.62;
    let px = back.x - Math.cos(line) * car.shift, pz = back.z + Math.sin(line) * car.shift;
    if (car.drift) {
      // It comes over to its lane no steeper than its front wheels can turn it.
      const off = Math.hypot(car.drift.x, car.drift.z), far = Math.abs(car.moved), k = off < 0.01 ? 0 : 1 - Math.min(1 - Math.exp(-far * 0.45), far * 0.6 / off);
      car.drift.x *= k; car.drift.z *= k; px += car.drift.x; pz += car.drift.z;
      if (off < 0.01) car.drift = undefined;
    }
    // Like any car: the back wheels only roll the way they point, so the tail follows where the front has gone.
    const before = car.rot, went = Math.hypot(px - wasX, pz - wasZ); car.x = px; car.z = pz;
    if (placed || went > 2.5) car.rot = line;
    else if (car.moved > 0.0005) car.rot = Math.atan2(px - wasX + Math.sin(car.rot) * axle, pz - wasZ + Math.cos(car.rot) * axle);
    else if (car.moved < 0) car.rot += near(line, car.rot) * Math.min(1, -car.moved * 0.5);
    const curve = Math.abs(car.moved) > 0.004 ? Math.atan(2 * axle * near(car.rot, before) / car.moved) : car.steer ?? 0;
    car.steer = (car.steer ?? 0) + (THREE.MathUtils.clamp(curve, -0.6, 0.6) - (car.steer ?? 0)) * Math.min(1, Math.abs(car.moved) * 2.5);
    const o = car.box; o.x = car.x; o.z = car.z; o.c = Math.cos(car.rot); o.s = Math.sin(car.rot);
  }

  private stand(car: Car, dt: number) {
    const sx = Math.sin(car.rot), sz = Math.cos(car.rot), r = car.length * 0.62;
    const f = this.terrain.ground(car.x + sx * r, car.z + sz * r), b = this.terrain.ground(car.x - sx * r, car.z - sz * r);
    const k = dt ? 1 - Math.exp(-dt * 16) : 1;
    car.y += ((f + b) / 2 - car.y) * k;
    car.pitch += (Math.atan2(f - b, 2 * r) - car.pitch) * k;
  }

  update(dt: number, people: Obstacle[], blocks: Solid[], focusX: number, focusZ: number, time: number) {
    const probe = { x: 0, y: 0, z: 0, rot: 0 };
    this.tend(dt); if (this.parked.length) blocks = [...blocks, ...this.parked.map(c => c.box)];
    // Cars on their way in or out of a bay: nobody noses round one of those until it stands still.
    const swinging = this.swinging = new Set<Solid>(this.parked.filter(c => !c.off && c.v > 0.15).map(c => c.box));
    for (const [m, c] of this.claims) {
      c.since += dt; const p = (m as Partial<THREE.Mesh>).position; if (!p) continue;
      if (c.at && Math.hypot(p.x - c.at.x, p.z - c.at.z) < 0.25) c.idle = (c.idle ?? 0) + dt; else { c.at = { x: p.x, z: p.z }; c.idle = 0; }
    }
    // Round a breakdown two queues can end up nose to nose with no room for anybody to give way. When whoever is at the
    // front has stood for longer than any queue takes, it edges by the others, one at a time, until it is clear of them.
    if (!this.cars.some(c => c.creep)) {
      const front = (c: Car) => c.waited > 80 && !c.halted && !c.pulling && c.by !== 'person' && !(c.by && c.by !== 'claim' && c.waited < 150 && (!((c.by as Car).edge || (c.by as Solid).caller) || ((c.by as Car).edge === c.edge && (c.by as Car).dir === c.dir && !(c.by as Car).turn)));
      // A queue behind somebody standing in the road is only waiting for them to step aside: nobody in it pushes through the rest.
      const held = this.cars.filter(c => c.by === 'person' && c.waited > 8);
      const patient = (c: Car) => { if (!held.length) return false; let o: unknown = c; for (let n = 0; n < 40 && o; n++) { const by: unknown = (o as Car).by; if (by === 'person') return true; if (!by || typeof by !== 'object') break; o = by; } return held.some(h => Math.hypot(h.x - c.x, h.z - c.z) < 70); };
      // Whoever has tried already lets the next one have a go, or one that cannot get out would keep them all there.
      const rank = (c: Car) => c.waited - 60 * (c.tries ?? 0);
      const first = this.cars.reduce<Car | undefined>((a, c) => front(c) && (!a || rank(c) > rank(a)) && !patient(c) ? c : a, undefined); if (first) { first.creep = 25; first.tries = (first.tries ?? 0) + 1; }
    }
    // A stretch of road kept for one that is itself shut in keeps nobody else waiting.
    const going = (c: Claim) => c.moving && (c.idle ?? 0) < 7;
    // One that cannot move itself is waited for no longer, or nobody would ever clear its way.
    const calls = this.cars.filter(c => c.siren && (c.held ?? 0) < 5);
    for (const car of [...this.cars]) {
      if (car.extra && !car.errand && this.hidden(car.x, car.z)) { this.drop(car); continue; }
      const e = car.edge, left = car.turn ? 0 : car.dir > 0 ? e.t1 - car.s : car.s - e.t0;
      let limit = car.turn ? Math.max(2.6, Math.min(5.6, 8.4 - 3.2 * Math.abs(car.turn.bend))) : e.spec.speed;
      const stopFor = (room: number) => { limit = Math.min(limit, room <= 0 ? 0 : Math.sqrt(2 * 3.4 * room)); };
      if (!car.turn) {
        // Ease off before a bend: compare the heading here with the heading a little farther on.
        const h0 = this.spot(car, 0, probe).rot, h1 = this.spot(car, 9, probe).rot, bend = Math.abs(Math.atan2(Math.sin(h1 - h0), Math.cos(h1 - h0)));
        limit = Math.min(limit, Math.max(2.7, e.spec.speed * (1 - 0.62 * Math.min(1, bend / 1.1))));
        car.aim = car.siren ? this.through(car) : 0; car.yielding = false;
        // Not out past a queue so near its head that somebody already swinging into this road would meet it nose to nose.
        if (car.siren && left < 24 && car.shift < 0.8 && this.hold.get(car.next.junction)?.some(h => h.car !== car && h.car.turn && h.turn.to.edge === e)) car.aim = 0;
        if (car.goal && !car.errand && car.goal.edge === e && car.goal.dir === car.dir && (car.goal.gate() - car.s) * car.dir < 0) {
          this.newGoal(car);
          if (!this.hold.get(car.next.junction)?.some(h => h.car === car)) car.next = this.choose(car);
        }
        if (car.siren) {
          limit *= 1.3;
          // Easy past anybody still on their way over to the side.
          if (car.shift > 0.3 && this.cars.some(o => o.edge === e && o.dir !== car.dir && !o.turn && !o.halted && this.abroad(o) && (o.s - car.s) * car.dir > -3 && (o.s - car.s) * car.dir < 20)) limit = Math.min(limit, 3.4);
        } else if (calls.length) this.giveWay(car, calls, left, stopFor, blocks);
        this.atKerb(car, dt, stopFor, blocks);
        // Somebody wants to cross: stop at the line for them, if there is still room to do it gently.
        car.grace = car.waited >= 16 ? 6 : Math.max(0, (car.grace ?? 0) - dt);
        let walkers = false;
        if (!car.siren && !car.grace) for (const w of this.waiting) if (w.edge === e && (!w.since || w.since > 1)) {
          const room = (w.s - car.s) * car.dir - car.length - 2.1; if (room > -0.5 && room < 26 && room > car.v * car.v / 9 - 0.6) { stopFor(room); if (room < 1 && car.waited > 2) walkers = true; }
        }
        const q = car.errand;
        if (q && q.edge === e && q.dir === car.dir) {
          const room = (q.gate() - car.s) * car.dir;
          if (room <= 0.4) {
            car.errand = undefined;
            if (q.ready(car) && room > -5) { this.drop(car); q.arrive(car); continue; }
            if (!car.extra) this.newGoal(car);
          } else limit = Math.min(limit, Math.sqrt(12 + 2 * 2.4 * room));
        }
        // Out of its lane with somebody already turning into this road: a call leaves them room to come in and draw aside.
        if (car.siren && left < 40 && left > 3 && (car.shift > 0.3 || car.aim > 0.3) && this.hold.get(car.next.junction)?.some(h => h.car !== car && h.turn.to.edge === e && h.car.turn)) stopFor(Math.max(0, left - 13));
        if (left < 14) {
          const slow = Math.max(2.6, Math.min(5.6, 8.4 - 3.2 * Math.abs(car.next.bend)));
          limit = Math.min(limit, Math.sqrt(slow * slow + 2 * 2.6 * left));
          // Whoever has to wait does so behind the painted line, clear of the crossing, unless already past it.
          const line = !car.siren && this.painted(e, car.dir > 0 ? e.b : e.a) && left - car.length > 3.6 ? 4.95 : 0.7;
          // One movement at a time through each crossing point of a junction.
          const list = this.hold.get(car.next.junction) ?? [];
          // Only the first in the lane may ask, or it would wait for the one behind it.
          const ahead = this.cars.some(o => o !== car && !o.turn && o.edge === e && o.dir === car.dir && (o.s - car.s) * car.dir > 0), first = !ahead || (!!car.siren && car.waited < 3);
          // A call that can't get past the ones in front lets them go across first.
          if (!first && car.siren) { const i = list.findIndex(h => h.car === car); if (i >= 0) list.splice(i, 1); }
          // A junction is kept clear for a call on its way to it, though nobody is kept waiting for one call after another.
          let shut = !car.siren && calls.some(c => !c.turn && c.next.junction === car.next.junction && (c.dir > 0 ? c.edge.t1 - c.s : c.s - c.edge.t0) < (car.waited > 25 ? 16 : 48));
          for (const c of this.claims.values()) {
            if (c.junction !== car.next.junction) continue;
            // Whoever is standing on the way out, or between it and the stop line, has to go first or nobody can.
            const out = c.path[c.path.length - 1], past = c.lane.edge === e && c.lane.dir === car.dir && (car.x - out.x) * Math.sin(car.rot) + (car.z - out.z) * Math.cos(car.rot) > -car.length - 2;
            if (c.moving ? going(c) : !(past || (c.lane.edge === e && c.lane.dir === car.dir && c.path.some(q => overlap(q, car.box, 0.3))))) shut = true;
          }
          // Standing at the line while people cross in front of it, a car leaves the junction to the others.
          if (walkers) { shut = true; const i = list.findIndex(h => h.car === car); if (i >= 0 && left - car.length > 2.6) list.splice(i, 1); }
          // Coming by the ones that wait, a call lets anybody already on the way across get clear first.
          if (car.siren && ahead && list.some(h => h.car !== car && h.car.edge === e && h.car.dir === car.dir)) shut = true;
          if (left < Math.max(9, line + car.length + 2.4) && first && !shut && !list.some(h => h.car === car)) {
            // Room to get right over the crossing at the far side, so as not to queue on top of it; though not for ever.
            const zebra = !car.siren && car.waited < 12 && this.painted(car.next.to.edge, car.next.to.atStart ? car.next.to.edge.a : car.next.to.edge.b);
            const exit = car.next.to, busy = this.cars.some(o => o !== car && !o.turn && o.edge === exit.edge && o.dir === (exit.atStart ? 1 : -1) && (exit.atStart ? o.s - exit.edge.t0 : exit.edge.t1 - o.s) < o.length + (zebra ? car.length * 2 + 5.9 : car.length * 1.6 + 1.9) && o.v < 2.2 && !(car.siren && o.yielding)) || !car.siren && this.full(exit, zebra ? car.length * 2 + 5.9 : car.length * 1.6 + 1.9);
            // Nor into a road where a call is coming out past the queue to this same corner.
            const facing = !car.siren && this.cars.some(o => o.siren && !o.turn && o.shift > 0.3 && o.edge === exit.edge && o.dir === (exit.atStart ? -1 : 1) && (exit.atStart ? o.s - exit.edge.t0 : exit.edge.t1 - o.s) < 20);
            // A stream that keeps filling the road they want can't take their turn for ever: now and then they hold it.
            car.asking = !facing && (!busy || car.waited > 18 && car.waited % 30 > 5);
            // With the way ahead full to the end, somebody with nowhere particular to be takes another.
            if (busy && !car.errand && car.waited > 9 && car.waited % 3 < dt) car.next = this.choose(car);
            // Whoever has stood here longest goes next; a steady stream on the main road can't shut out a side street.
            const after = this.cars.some(o => o !== car && o.asking && o.next.junction === car.next.junction && o.waited > Math.max(5, car.waited) && this.conflict(o.next, car.next, o.length > 2.6 || car.length > 2.6));
            if (!busy && !facing && !after && !list.some(h => this.crosses(h, car))) { list.push({ car, turn: car.next }); this.hold.set(car.next.junction, list); }
          }
          else car.asking = false;
          // Given its turn, but not off the line yet when a call comes out of that road past the queue: the turn goes back.
          if (!car.siren && list.some(h => h.car === car) && this.cars.some(o => o.siren && !o.turn && o.shift > 0.3 && o.edge === car.next.to.edge && o.dir === (car.next.to.atStart ? -1 : 1) && (car.next.to.atStart ? o.s - o.edge.t0 : o.edge.t1 - o.s) < 20)) list.splice(list.findIndex(h => h.car === car), 1);
          if (list.some(h => h.car === car)) car.asking = false;
          if (!list.some(h => h.car === car)) stopFor(left - car.length - line);
        }
      }
      // Coming round a corner, somebody already on the crossing beyond it is waited for as well.
      else if (!car.siren && !(car.grace = car.waited >= 16 ? 6 : Math.max(0, (car.grace ?? 0) - dt))) for (const w of this.waiting) if (!w.since && w.edge === car.turn.to.edge) {
        const to = car.turn.to, room = car.turn.length - car.t + (to.atStart ? w.s - to.edge.t0 : to.edge.t1 - w.s) - car.length - 2.1; if (room > -0.5 && room < 16) stopFor(room);
      }
      // One out of the same lane, just ahead round the corner, is followed even when it is going another way.
      if (car.turn && !car.siren) for (const o of this.cars) if (o !== car && o.turn && o.turn !== car.turn && o.turn.from === car.turn.from && o.t > car.t && Math.hypot(o.x - car.x, o.z - car.z) < Math.max(5.4, o.length + car.length + 1.6)) stopFor(o.t - car.t - o.length - car.length - 0.7);
      // Follow the car in front, wait for people, and never drive into something parked in the lane.
      const see = Math.min(17, 5 + car.v * 1.7);
      const kept: Solid[] = []; if (car === this.flagged) limit = 0;
      const crossing = !!car.turn || !!this.hold.get(car.next.junction)?.some(h => h.car === car);
      // Whoever already stands on the piece asked for, or all but touches it, drives on: it is the one being waited for.
      for (const c of this.claims.values()) if ((going(c) || (!c.moving && !crossing && (c.clear || (c.lane.edge === e && c.lane.dir === car.dir)))) && Math.hypot(c.path[0].x - car.x, c.path[0].z - car.z) < 40 && !c.path.some(q => overlap(q, car.box, c.moving ? 0 : 0.25))) kept.push(...c.path);
      let blocked = false; car.by = undefined;
      // Nose to nose with one, it draws in to the kerb to let them by.
      car.squeeze = (!!car.squeeze || (!!car.yielding && car.waited > 1.5)) && !car.turn && this.cars.some(o => o.edge === e && o.dir !== car.dir && !o.turn && o.shift > 0.4 && Math.abs(o.s - car.s) < 14);
      // Leave room for one coming the other way round something in its lane to get back in.
      // So does a call that has got nowhere for a while: whoever is out round a bus in front of it can't go back.
      if (car.siren && !car.turn && (car.held ?? 0) >= 5 && this.cars.some(o => o.out && !o.turn && o.edge === e && o.dir !== car.dir && o.waited > 4 && (o.s - car.s) * car.dir > 0 && (o.s - car.s) * car.dir < 14)) car.squeeze = true;
      // Off the junction and at once nose to nose with a call out of its lane: no room to roll forward, so in to the kerb from where they stand.
      if (!car.siren && !car.turn && car.waited > 5 && this.cars.some(o => o.siren && !o.turn && o.edge === e && o.dir !== car.dir && o.shift > 0.4 && o.waited > 3 && (o.s - car.s) * car.dir > 0 && (o.s - car.s) * car.dir < 14)) car.squeeze = true;
      if (!car.turn && !car.siren) for (const o of this.cars) if (o.out && o.edge === e && o.dir !== car.dir && !o.turn) {
        // All but back in its lane and standing there, it leaves room enough to go by.
        if (o.waited > 2 && e.spec.lane * 2 - o.shift - Math.max(0, car.shift) > car.box.hw + o.box.hw + 0.4) continue;
        let room = (o.s - car.s) * car.dir - o.out - car.length - 0.6;
        // Neither has moved for a while and somebody behind is still stuck on the junction: roll up closer, so that it can clear.
        if (car.waited > 9 && o.waited > 9 && this.cars.some(q => q.turn?.to.edge === e && q.turn.to.atStart === car.dir > 0 && q.waited > 6)) room = Math.max(room, (o.s - car.s) * car.dir - o.length - car.length - 4.6);
        if (room > -7 && (o.s - car.s) * car.dir > 0 && (o.s - car.s) * car.dir < 60) { stopFor(room); car.by = o; }
        // Nose to nose, however much road the other still needs, it draws in and lets them by.
        if (car.waited > 6 && o.waited > 4 && (o.s - car.s) * car.dir > 0 && (o.s - car.s) * car.dir < 14) car.squeeze = true;
      }
      // Somebody has stood behind a parked car over there for a good while: hold back and let them round.
      if (!car.turn && !car.siren) for (const o of this.cars) if (o.plea && o.edge === e && o.dir !== car.dir && !o.turn) {
        const room = (o.s - car.s) * car.dir - o.plea - car.length - 1.2; if (room > 0.4 && room < 40) { stopFor(room); car.by = o; }
      }
      // Only what lies within reach of that look ahead needs measuring step by step.
      const reach = see + 6, round = this.cars.filter(o => o !== car && Math.abs(o.x - car.x) < reach && Math.abs(o.z - car.z) < reach), walking = people.filter(q => Math.abs(q.x - car.x) < reach && Math.abs(q.z - car.z) < reach), stones = blocks.filter(q => Math.abs(q.x - car.x) < reach + q.r && Math.abs(q.z - car.z) < reach + q.r);
      if (car.creep) {
        // At least a few seconds of it, and then for as long as it is still beside somebody.
        car.creep = Math.max(0, car.creep - dt); if (car.creep < 20 && !this.cars.some(o => o !== car && overlap(o.box, car.box, 0.35))) car.creep = 0;
        // It edges past those across its way or coming towards it, never through the back of a queue it stands in.
        const s0 = Math.sin(car.rot), c0 = Math.cos(car.rot), ahead = round.filter(o => { const x = o.x - car.x, z = o.z - car.z; return Math.cos(o.rot - car.rot) > 0.8 && x * s0 + z * c0 > car.length + o.length - 0.4 && Math.abs(x * c0 - z * s0) < 1.5 && !overlap(o.box, car.box, 0); });
        limit = 1.8; kept.length = round.length = 0; round.push(...ahead); if ((car.tries ?? 0) > 1) stones.length = 0; for (let i = stones.length; i--;) if (stones[i].caller) stones.splice(i, 1);
      }
      for (let d = car.length + 0.4; d < see && !blocked; d += 1.1) {
        const p = this.spot(car, d, probe);
        p.x -= Math.cos(p.rot) * car.shift; p.z += Math.sin(p.rot) * car.shift;
        let nearest = Infinity;
        for (const o of round) {
          if (Math.abs(o.x - p.x) > 5.4 || Math.abs(o.z - p.z) > 5.4) continue;
          if (Math.abs(o.y - car.y) > 3) continue;
          const u = (p.x - o.x) * o.box.c - (p.z - o.z) * o.box.s, w = (p.x - o.x) * o.box.s + (p.z - o.z) * o.box.c, facing = Math.cos(o.rot - p.rot);
          // Out round something, the lane it has to come back to counts as well.
          // A bus drawn in to the kerb can be passed; one that is coming out again is given the lane.
          const loose = car.siren && facing < -0.3 && !o.squeeze && this.abroad(o), wide = car.siren ? car.box.hw + o.box.hw + (loose ? 0.2 : 0.04) : facing > 0.5 ? (!o.halted && (o.pulling || car.pulling)) || (!o.halted && (this.rejoining(o) || this.rejoining(car))) ? 2.8 : car.length > 2.6 && o.length > 2.6 ? car.box.hw + o.box.hw + 0.06 + Math.max(0, o.halted ? 0 : car.shift) : o.halted ? Math.min(1.95, car.box.hw + o.box.hw + 0.12) : 1.86 + Math.max(0, car.shift) : 1.75;
          if (Math.abs(u) > wide || Math.abs(w) > o.length + 0.25) {
            // On a bend a corner reaches farther than the width says; a call at speed allows for it.
            if (!(car.siren && facing < -0.3 && overlap(solid(p.x, p.z, car.box.hw, 0.5, p.rot), o.box, loose ? 0.2 : 0.06))) continue;
          }
          if (car.pulling && facing > 0.5 && w > 0) continue;
          // Never wait for one that is behind, going the same way.
          if (facing > 0.5 && (o.x - car.x) * Math.sin(car.rot) + (o.z - car.z) * Math.cos(car.rot) < 0) continue;
          // Oncoming traffic keeps to its own lane; only what is in ours counts.
          if (facing < -0.6 && !(car.siren && car.shift > 0.3) && Math.abs(u) > (o.squeeze ? 1.9 : o.shift > 0.3 || car.shift > 0.3 ? 1.92 : 1.05)) continue;
          if (car.turn && o.turn && car.id < o.id && facing < 0.6 && !(o.edge === car.edge && o.t > car.t)) continue;
          if (o.halted && car.shift < -0.3 && Math.abs(u) > 1.6) continue;
          const room = d - car.length - 1.5 + (facing > 0.5 ? o.v * o.v / 7.5 : 0); blocked = true;
          if (room >= nearest) continue;
          nearest = room; stopFor(room); car.by = o; if (o.halted && car.shift > 0.05 && d - car.length > 0.6) limit = Math.max(limit, 0.9);
        }
        if (!blocked) for (const q of walking) if (Math.hypot(q.x - p.x, q.z - p.z) < 1.15 + q.r && (car.shift > -0.1 || Math.abs((q.x - p.x) * Math.cos(p.rot) - (q.z - p.z) * Math.sin(p.rot)) < 1.22)) { stopFor(d - car.length - 1.7); blocked = true; car.by = 'person'; break; }
        if (!blocked) for (const q of kept) if (Math.hypot(q.x - p.x, q.z - p.z) < q.r + 1.2 && overlap(solid(p.x, p.z, 1, 0.4, p.rot), q, 0.3)) { stopFor(d - car.length - 1.2); blocked = true; car.by = 'claim'; break; }
        if (!blocked) for (const q of stones) if (Math.hypot(q.x - p.x, q.z - p.z) < q.r + 1.2 && overlap(solid(p.x, p.z, 1, 0.4, p.rot), q, 0.15)) { stopFor(d - car.length - 1.6); blocked = true; car.by = q; if (car.shift > 0.05 && !swinging.has(q)) limit = Math.max(limit, 0.9); break; }
      }
      // One standing at the kerb is passed as well, if it is not too near the corner.
      const stopping = car.halt && car.halt.edge === e && car.halt.dir === car.dir && (car.halt.at - car.s) * car.dir < 20;
      const still = car.turn || stopping ? [] : this.cars.filter(o => o.halted && o !== car && o.edge === e && o.dir === car.dir && Math.abs(o.s - car.s) < 16 && (car.shift > 0.1 || left > o.length * 2 + 13)).map(o => o.box);
      // Somebody standing about in the road is waited for, and then driven round.
      if (!car.turn && (car.waited > 5 || car.shift > 0.1 || car.round)) for (const q of people) if (!q.walking && Math.abs(q.x - car.x) < 9 && Math.abs(q.z - car.z) < 9) still.push(solid(q.x, q.z, q.r, q.r));
      this.pass(car, blocks, still, dt, blocked);
      if (car.round) limit = this.goRound(car, blocks, still, dt, limit, car.by === 'person' || car.by === undefined || !(car.by as Car).edge || !!(car.by as Car).halted); else { car.backed = 0; car.rev = this.makeRoom(car, people, dt); if (car.rev) limit = 0; }
      // A corner of the body about to touch somebody: hold until they are by. Of two that move, one gives way.
      const nudge = !car.creep && car.v + limit > 0.05 && (car.nudged ?? 0) < 2.5 && this.brush(car);
      // A moment is all it gives: nobody stands in a junction over it.
      car.nudged = nudge ? (car.nudged ?? 0) + dt : Math.max(0, (car.nudged ?? 0) - dt * 0.25);
      if (nudge) limit = 0;
      car.brake = limit < car.v - 0.25 || limit < 0.1;
      const before = car.v;
      car.v = limit < car.v ? Math.max(limit, car.v - (nudge ? 14 : 8.5) * dt) : Math.min(limit, car.v + 2.1 * dt);
      if (car.v < 0.03 && limit < 0.05) car.v = 0;
      car.waited = car.v < 0.12 ? car.waited + dt : 0; if (car.tries && !car.creep && car.v > 1) car.tries = 0;
      if (car.siren) car.held = car.v < 0.3 ? Math.min(9, (car.held ?? 0) + dt) : Math.max(0, (car.held ?? 0) - car.v * dt * 0.5); else car.held = undefined;
      const step = (before + car.v) / 2 * dt - (car.rev ?? 0) * dt;
      car.moved = step;
      if (car.turn) {
        car.t += step;
        if (car.t >= car.turn.length) {
          const turn = car.turn, dir = turn.to.atStart ? 1 : -1;
          car.edge = turn.to.edge; car.dir = dir; car.s = (dir > 0 ? car.edge.t0 : car.edge.t1) + dir * (car.t - turn.length); car.turn = undefined; car.t = 0;
          car.next = this.choose(car);
        }
      } else {
        car.s += car.dir * step;
        const over = car.dir > 0 ? car.s - e.t1 : e.t0 - car.s;
        if (over >= 0) { car.turn = car.next; car.t = over; }
      }
      const held = car.turn?.junction;
      for (const [j, list] of this.hold) {
        const i = list.findIndex(h => h.car === car);
        // Let go of a junction once the tail has cleared it.
        if (i >= 0 && j !== held && !(!car.turn && car.next.junction === j) ) { const f = this.net.junctions.get(j.id)!; if (Math.hypot(car.x - f.x, car.z - f.z) > f.radius + car.length * 0.6) list.splice(i, 1); }
      }
      if (car.turn) {
        // A call turning off keeps out until its tail is past the ones it has come by.
        const beside = car.siren && car.shift > 0.3 && car.edge === e && this.cars.some(o => o !== car && !o.turn && o.edge === e && o.dir === car.dir && Math.hypot(o.x - car.x, o.z - car.z) < car.length + o.length + 1);
        car.aim = beside ? car.shift : 0; car.yielding = false;
      }
      const turning = car.halt && !car.pulling && car.halt.edge === e && car.halt.dir === car.dir && (car.halt.at - car.s) * car.dir < 16 ? true : car.errand && car.errand.edge === e && car.errand.dir === car.dir && (car.errand.gate() - car.s) * car.dir < 13;
      car.blink = car.pulling || (car.halted && car.aim === 0) ? 1 : turning ? -1 : car.turn ? (Math.abs(car.turn.bend) > 0.5 ? (car.turn.bend > 0 ? -1 : 1) : 0) : left < 13 && Math.abs(car.next.bend) > 0.5 ? (car.next.bend > 0 ? -1 : 1) : 0;
      if (step || car.shift || !car.mesh) this.place(car);
      this.stand(car, dt);
      this.show(car, focusX, focusZ, time);
    }
    for (const c of this.parked) this.show(c, focusX, focusZ, time);
    this.distance(focusX, focusZ);
  }
  /** Pull out round a car left standing in the lane, once nothing is coming the other way. */
  private pass(car: Car, blocks: Solid[], still: Solid[], dt: number, blocked: boolean) {
    const sx = Math.sin(car.line ?? car.rot), sz = Math.cos(car.line ?? car.rot);
    let want = 0, past = 0, plea: number | undefined;
    // One that is just pulling out into the lane is waited for, not driven round.
    const leaving = [...this.claims.values()].filter(c => c.moving && c.at && (c.idle ?? 0) < 5 && Math.hypot(c.at.x - car.x, c.at.z - car.z) < 14);
    for (const q of still.length ? [...blocks, ...still] : blocks) {
      if (leaving.some(c => Math.hypot(c.at!.x - q.x, c.at!.z - q.z) < 0.9)) continue;
      const ahead = (q.x - car.x) * sx + (q.z - car.z) * sz, side = -(q.x - car.x) * sz + (q.z - car.z) * sx;
      if (ahead < -5.5 || ahead > 9 || Math.abs(side) > 3.4 || car.turn) continue;
      const own = side + car.shift;
      // Drawing in to the kerb, whatever is standing along it counts too: keep out beside it.
      if (own < 1.4 && own > (car.shift < -0.03 || car.aim < 0 ? -3 : car.length > 2.6 && q.hd > 2.6 ? -2.35 : -2.1)) { want = Math.max(want, 0.04, own + 0.92 + q.hw + (still.includes(q) ? 0.75 : 0.4)); past = Math.max(past, ahead + q.r + car.length * 2 + 3); }
    }
    if (want > 0.35 && car.shift < 0.1) {
      const clear = !this.cars.some(o => {
        if (o === car || Math.cos(o.rot - car.rot) > -0.3) return false;
        const a = (o.x - car.x) * sx + (o.z - car.z) * sz; if (a < -2 || a > past + 2 + o.v * (car.waited > 12 ? 1.1 : 2.2) || Math.hypot(o.x - car.x, o.z - car.z) > 60) return false;
        // Two that stand waiting for each other on either side of something: the one that has been there longer goes.
        // One drawn in to the far kerb is out of the way altogether.
        // Nor is anybody in the way who keeps to their own side of a road wide enough for both.
        // On one road that is measured across the road, or a bend ahead would put it farther off than it will be.
        const same = !o.turn && !car.turn && o.edge === car.edge;
        if ((same ? want + o.shift - 2 * car.edge.spec.lane : -(o.x - car.x) * sz + (o.z - car.z) * sx + car.shift + want) < (o.halted ? -2.1 : -2.05) && (o.halted || (!o.turn && o.edge === car.edge && Math.cos(o.rot - car.rot) < -0.93 && o.shift < 0.1))) return false;
        return !(o.v < 0.1 && o.waited > 3 && !o.turn && a > past + 1 && (car.waited > o.waited || (car.waited === o.waited && car.id < o.id)));
      })
        // ...and there is room to come back in on the far side.
        && !this.cars.some(o => { const a = (o.x - car.x) * sx + (o.z - car.z) * sz; return o !== car && !o.halted && a > 0 && a < past + o.length && Math.cos(o.rot - car.rot) > 0.3 && Math.abs(-(o.x - car.x) * sz + (o.z - car.z) * sx) < 1.8; });
      if (!clear && car.waited > 15) plea = past;
      if (!clear || !car.round && (!blocked || car.waited < 0.8)) want = 0;
    }
    car.plea = plea;
    // Coming back across takes some road as well.
    car.out = want > 0.35 ? past + 4.5 : car.shift > 0.4 && !car.siren ? Math.max(car.shift * 2.2, (car.out ?? 0) - (car.v + 1.5) * dt) : undefined;
    // Going in to the kerb and coming out again takes some forward way on; nothing slides sideways.
    // Only one that drew in to the kerb and stands there with something other than a car before it edges back out.
    const boxed = car.shift < -0.05 && (want || car.aim) > car.shift && car.waited > 3 && !!car.by && car.by !== 'person' && !(car.by as Car).edge;
    const to = want ? Math.min(2.6, want) : car.squeeze ? Math.min(car.aim, this.inset(car.edge)) : car.aim,
      // It moves across only as it rolls: sharply round something, gently away from the kerb so that the tail does not sweep over it.
      rate = Math.min(1.5, (car.siren || car.squeeze || boxed ? 0.45 : (want || car.shift > 0) && car.shift > -0.3 ? 0.6 : 0.2) * car.v), was = car.shift;
    const stiff = (boxed || car.squeeze || car.siren) && Math.abs(to - car.shift) > 0.06 && (car.waited > 2 || !!car.round);
    car.round = (want > 0.35 && !car.siren || stiff) && !car.creep ? 1.5 : Math.max(0, (car.round ?? 0) - dt); car.wide = to;
    let move = Math.max(-rate * dt, Math.min(rate * dt, to - car.shift));
    // Easing off as the kerb comes near, so that the nose of a long one doesn't swing over it first.
    if (move < 0 && to < 0 && car.v > 0.4) move = Math.max(move, -Math.max(0.05, (car.shift - to) * 0.8 * car.v / car.length) * dt);
    // Never into the side of somebody who is alongside.
    if (move) for (const o of this.cars) {
      if (o === car || Math.abs(o.y - car.y) > 3) continue;
      const dx = o.x - car.x, dz = o.z - car.z, along = dx * sx + dz * sz, side = -dx * sz + dz * sx;
      if (Math.abs(along) > car.length + o.length + 0.5 || side * move <= 0) continue;
      const room = Math.max(0, Math.abs(side) - car.box.hw - o.box.hw - 0.18);
      // Steering across swings a corner out ahead of the body, so the angle is kept to what the gap allows.
      const most = car.v > 0.4 ? Math.min(room, room / car.length * car.v * dt) : room;
      if (Math.abs(move) > most) move = Math.sign(move) * most;
    }
    // Nor across into one that is swinging out of a bay beside it: stay put until it has gone by.
    if (move) for (const q of this.swinging) if (Math.abs(q.x - car.x) < 9 && Math.abs(q.z - car.z) < 9) {
      const there = solid(car.x + sz * -move, car.z + sx * move, car.box.hw, car.box.hd, car.rot);
      if (overlap(there, q, 0.3) && Math.hypot(there.x - q.x, there.z - q.z) < Math.hypot(car.x - q.x, car.z - q.z)) { move = 0; break; }
    }
    car.shift += move;
    if (!car.aim && Math.abs(car.shift) < 0.004) car.shift = 0;
  }
  /** Would it touch another car within the road it needs to stop? */
  private brush(car: Car) {
    const far = 0.25 + car.v * car.v / 24, bend = Math.tan(car.steer ?? 0) / (car.length * 1.24) * far, rot = car.rot + bend, to = solid(car.x + Math.sin(rot) * far, car.z + Math.cos(rot) * far, car.box.hw, car.box.hd, rot);
    for (const o of this.cars) {
      if (o === car || Math.abs(o.x - car.x) > 11 || Math.abs(o.z - car.z) > 11 || Math.abs(o.y - car.y) > 3 || !overlap(to, o.box, 0.05) || overlap(car.box, o.box, -0.02)) continue;
      if (o.nudged && o.v < 0.1) continue;
      if (o.v < 0.1 || car.id > o.id || (o.x - car.x) * Math.sin(car.rot) + (o.z - car.z) * Math.cos(car.rot) > car.length) return true;
    }
    return false;
  }
  /** The one in front can neither get out nor back: a couple of metres of room for them, if there are any behind. */
  private makeRoom(car: Car, people: Obstacle[], dt: number) {
    const o = car.by as Car | undefined, asked = !!o && typeof o === 'object' && !!o.edge && !!o.tight && o.edge === car.edge && o.dir === car.dir && !o.turn && !car.turn && !car.halted && car.v < 0.1;
    car.tight = Math.max(0, (car.tight ?? 0) - dt);
    if (!asked || (o.s - car.s) * car.dir - o.length - car.length > 2.6 || (car.dir > 0 ? car.s - car.edge.t0 : car.edge.t1 - car.s) < car.length + 1.5) return 0;
    const at = solid(car.x - Math.sin(car.rot) * 0.5, car.z - Math.cos(car.rot) * 0.5, car.box.hw, car.box.hd, car.rot);
    if (this.cars.some(c => c !== car && c !== o && Math.abs(c.x - at.x) < 12 && Math.abs(c.z - at.z) < 12 && Math.abs(c.y - car.y) < 3 && overlap(at, c.box, 0.1))) { car.tight = 1; return 0; }
    if (people.some(q => Math.hypot(q.x - at.x, q.z - at.z) < 9 && overlap(at, solid(q.x, q.z, q.r, q.r), 0.4))) return 0;
    return Math.min(0.6, (car.rev ?? 0) + 1.2 * dt);
  }
  /** Round something in its way: back a little if the bumper is too near to swing out, then out on full lock, past, and in again. */
  private goRound(car: Car, blocks: Solid[], still: Solid[], dt: number, limit: number, fixed: boolean) {
    const sx = Math.sin(car.rot), sz = Math.cos(car.rot), all = blocks;
    const hits = (far: number, room: number) => { const at = solid(car.x + sx * far, car.z + sz * far, car.box.hw, car.box.hd, car.rot); return all.some(q => Math.abs(q.x - at.x) < 9 && Math.abs(q.z - at.z) < 9 && overlap(at, q, room)) || still.some(q => Math.abs(q.x - at.x) < 9 && Math.abs(q.z - at.z) < 9 && overlap(at, q, room + 0.35)) || this.cars.some(o => o !== car && Math.abs(o.x - at.x) < 12 && Math.abs(o.z - at.z) < 12 && Math.abs(o.y - car.y) < 3 && overlap(at, o.box, room)); };
    const out = Math.abs((car.wide ?? 0) - car.shift), need = Math.min(3.4, 0.5 + 1.35 * Math.max(0, out));
    const start = car.dir > 0 ? car.s - car.edge.t0 : car.edge.t1 - car.s, end = car.dir > 0 ? car.edge.t1 - car.s : car.s - car.edge.t0, may = !car.turn && start > car.length * 2 + 5 && (car.backed ?? 0) < 4;
    // Boxed in at both ends, it works its way out in short goes.
    const short = car.waited > 6 || (car.backed ?? 0) > 0.1;
    let back = false;
    if (out > 0.3 && car.v < 0.3 && may) {
      // Once it has begun to back up it goes on until there is room, rather than a hand's breadth at a time.
      back = hits((car.rev ?? 0) > 0.05 ? need : Math.min(need, 0.6 + out * 1.2), 0.05) && !((car.rev ?? 0) > 0.05 && short ? hits(-0.25, 0.05) : hits(short ? -0.45 : -0.9, 0.1));
    }
    car.tight = out > 0.3 && !back && car.v < 0.1 && may && car.waited > 6 && hits(0.5 + out, 0.05) ? 1 : Math.max(0, (car.tight ?? 0) - dt);
    car.rev = back ? Math.min(0.9, (car.rev ?? 0) + 1.4 * dt) : Math.max(0, (car.rev ?? 0) - 3 * dt); car.backed = (car.backed ?? 0) + car.rev * dt;
    if (car.rev > 0) return 0;
    if (out > 0.05 && fixed && !car.turn && end > car.length + 3 && !hits(0.3, 0.04)) return Math.max(limit, 1.1);
    return limit;
  }
  /** The way a call takes between those that have drawn in on either side: how far out from its own lane. */
  private through(car: Car) {
    let out = car.edge.spec.lane * 0.72, most = car.edge.spec.lane * 2 - 0.3;
    for (const o of this.cars) {
      if (o === car || o.turn || o.edge !== car.edge) continue;
      const d = (o.s - car.s) * car.dir, room = car.box.hw + o.box.hw + (o.dir !== car.dir && this.abroad(o) ? 0.3 : 0.12); if (d < -car.length - o.length || d > 26) continue;
      if (o.dir === car.dir) out = Math.max(out, o.shift + room + 0.2); else most = Math.min(most, car.edge.spec.lane * 2 - o.shift - room);
    }
    return Math.max(0, Math.min(out, most));
  }
  /** Room to come out of a gate and be right in the lane: nobody standing just beyond it, or about to for a walker. */
  roomy(e: Edge, dir: 1 | -1, s: number, length: number) {
    return !this.cars.some(o => !o.turn && o.edge === e && o.dir === dir && o.v < 2.6 && (o.s - s) * dir > 0 && (o.s - s) * dir < o.length + length + 2.4)
      && !this.waiting.some(w => w.edge === e && (w.s - s) * dir > 0 && (w.s - s) * dir < length + 9);
  }
  /** Not yet drawn in out of the way of a call. */
  private abroad(o: Car) { return !(o.yielding && o.shift < o.aim + 0.3); }
  /** Coming back out from the side of the road: it and the lane beside it go one behind the other. */
  private rejoining(c: Car) { return !c.turn && c.shift < -0.5 && c.aim > c.shift + 0.3; }
  /** How far the corners of a long vehicle swing out past its middle where the road bends. */
  private swing(car: Car, s: number) {
    const e = car.edge, a = this.net.frame(e, Math.max(e.t0, s - 2.5), 0), b = this.net.frame(e, Math.min(e.t1, s + 2.5), 0);
    return Math.min(0.6, car.length * car.length / 2 * Math.abs(Math.atan2(a.tx * b.tz - a.tz * b.tx, a.tx * b.tx + a.tz * b.tz)) / 5);
  }
  /** How far a vehicle can draw in from the middle of its lane before its wheels touch the kerb. */
  inset(e: Edge) { return -Math.max(0, e.hw - e.spec.lane - 1); }
  /** Something left at the kerb just ahead: in behind it there would be no swinging out again. */
  private tucked(car: Car, blocks: Solid[]) {
    const sx = Math.sin(car.rot), sz = Math.cos(car.rot);
    return blocks.some(q => { const x = q.x - car.x, z = q.z - car.z, on = x * sx + z * sz, off = z * sx - x * sz + car.shift; return on > 0 && on < car.length + q.hd + 6 && off > -2.9 && off < 1.4; });
  }
  /** Stopping at the kerb, standing there, and coming out again when the lane is clear. */
  private atKerb(car: Car, dt: number, stopFor: (room: number) => void, blocks: Solid[]) {
    if (car.pulling && Math.abs(car.shift) < 0.08) car.pulling = false;
    const h = car.halt;
    if (!h || h.edge !== car.edge || h.dir !== car.dir) return;
    const room = (h.at - car.s) * car.dir;
    if (!car.halted) {
      // A taxi finding its place at the kerb taken by a parked car looks for another.
      let taken = false;
      if (car.role === 'taxi' && room < 16) { const f = this.net.frame(h.edge, h.at, -h.dir * (h.edge.spec.lane - this.inset(h.edge))), spot = solid(f.x, f.z, 0.95, car.length, Math.atan2(f.tx, f.tz)); taken = blocks.some(q => Math.hypot(q.x - f.x, q.z - f.z) < 6 && overlap(q, spot, 0.2)); }
      if (room < -4 || taken) { car.halt = undefined; car.aim = 0; h.missed?.(); return; }
      // In to the kerb, once clear of anybody already standing along it.
      const past = !this.cars.some(o => o !== car && !o.turn && o.edge === car.edge && o.dir === car.dir && (o.halted || o.pulling) && (o.s - car.s) * car.dir > -car.length - o.length && (o.s - car.s) * car.dir < car.length + o.length + 6);
      if (room < 17) car.aim = past && !this.tucked(car, blocks) ? Math.min(0, this.inset(car.edge) + (car.length > 2.4 ? this.swing(car, car.s) : 0)) : Math.min(0, car.shift);
      stopFor(Math.max(0, room - 0.15) * 0.62);
      if (room < 0.6 && car.v < 0.05) car.halted = true;
      return;
    }
    stopFor(0); car.waited = 0;
    if (!h.wait(car, dt)) { car.aim = Math.min(car.aim, this.inset(car.edge) + (car.length > 2.4 ? this.swing(car, car.s) : 0)); return; }
    // Nobody coming up close beside it: indicate, then go.
    const close = this.cars.some(o => {
      if (o === car || o.turn || o.edge !== car.edge || o.dir !== car.dir || (o.by === car && o.waited > 3)) return false;
      const ahead = (car.s - o.s) * car.dir, both = car.length + o.length;
      // Nor out into the side of somebody standing in the queue next to it.
      return ahead > -both && ahead < (o.v > 0.6 ? both + 1 + o.v * o.v / 8 : both - 0.3);
    });
    if (close) return;
    car.halted = false; car.halt = undefined; car.pulling = true; h.gone?.();
  }
  /**
   * Is there less than `need` metres of standing room at the start of a road? Whoever is still rolling along it
   * ends up behind the last one that stands, or behind the line at the far end when nobody there has the turn yet.
   */
  private full(exit: Arm, need: number) {
    const { edge, atStart } = exit, dir = atStart ? 1 : -1, along = (o: Car) => atStart ? o.s - edge.t0 : edge.t1 - o.s;
    const lane = this.cars.filter(o => !o.turn && o.edge === edge && o.dir === dir && !o.halted).sort((a, b) => along(a) - along(b)), first = lane[lane.length - 1];
    if (!first) return false;
    let room = this.hold.get(first.next.junction)?.some(h => h.car === first) ? Infinity : edge.t1 - edge.t0 - 1;
    const stands = lane.findIndex(o => o.v < 0.6);
    if (stands >= 0) room = Math.min(room, along(lane[stands]) - lane[stands].length - 1.4);
    for (const o of stands >= 0 ? lane.slice(0, stands) : lane) room -= o.length * 2 + 1.4;
    return room < need;
  }
  /** Does this end of a road have a crossing painted over it? */
  private painted(e: Edge, node: string) { return !e.foot && e.kind !== 'lane' && e.kind !== 'road' && (this.net.junctions.get(node)?.arms.length ?? 0) > 2; }
  /** Draw in and stop while a call goes by. */
  private giveWay(car: Car, calls: Car[], left: number, stopFor: (room: number) => void, blocks: Solid[]) {
    // Off the junction first: stopping with its tail still on the crossing would shut the call out.
    if (car.halted || [...this.hold.values()].some(l => l.some(h => h.car === car))) return;
    for (const c of calls) {
      // It is just swinging off across the front of this one.
      if (c.turn && c.edge === car.edge && c.dir === car.dir && c.t < c.length * 2 + 2 && left < 16) { car.aim = Math.min(0, car.shift); car.yielding = true; stopFor(0); return; }
      if (Math.abs(c.x - car.x) > 60 || Math.abs(c.z - car.z) > 60 || Math.abs(c.y - car.y) > 4) continue;
      const same = !c.turn && c.edge === car.edge, coming = !same && (c.turn ?? c.next).to.edge === car.edge;
      if (!same && !coming) continue;
      const way = same ? c.dir : (c.turn ?? c.next).to.atStart ? 1 : -1, from = way > 0 ? car.edge.t0 : car.edge.t1;
      const d = same ? (car.s - c.s) * way : (car.s - from) * way + (c.turn ? c.turn.length - c.t : c.dir > 0 ? c.edge.t1 - c.s : c.s - c.edge.t0);
      if (d < -c.length - car.length || d > 46) continue;
      // It is stopping hereabouts: drive on, and leave it the kerb.
      if (c.halt && c.halt.edge === car.edge && c.halt.dir === way && car.dir === way && (c.halt.at - car.s) * way < 20) continue;
      // A long one keeps its corners off the pavement where the road bends.
      car.aim = Math.min(0, this.inset(car.edge) + (car.length > 2.4 ? Math.max(0.35, this.swing(car, car.s)) : 0)); car.yielding = true;
      // Not in towards somebody standing at the kerb: beside or behind them it stops where it is.
      if (this.cars.some(o => o !== car && o.edge === car.edge && o.dir === car.dir && !o.turn && (o.halted || o.pulling || o.shift < car.shift - 0.5) && (o.s - car.s) * car.dir > -car.length - o.length && (o.s - car.s) * car.dir < car.length + o.length + 5)) car.aim = Math.max(car.aim, Math.min(0, car.shift));
      if (this.tucked(car, blocks)) car.aim = Math.max(car.aim, Math.min(0, car.shift));
      // Far enough along to leave the call room to come round the corner behind it.
      if (coming && (car.s - from) * way < 11 && left > 16) return;
      // Keep rolling until it is properly in at the side, then wait.
      if (d < 34 && car.shift < car.aim + 0.25) stopFor(0); else if (d < 34) stopFor(Math.min(0.35, left));
      return;
    }
  }

  /** Whether somebody on the junction is in the way of a turn. One already standing on its way out only counts where it stands. */
  private crosses(h: { car: Car; turn: Turn }, who: Car) {
    // The one before it out of the same lane has stopped just round the corner: there is no room beside it yet.
    if (h.turn.from === who.next.from && h.car.turn === h.turn && h.car.v < 1 && h.car.t < h.car.length + who.length + 1.5) return true;
    const c = h.car, b = who.next, big = c.length > 2.6 || who.length > 2.6; if (c.turn || c.edge !== h.turn.to.edge || c.next.junction === h.turn.junction || h.turn.to === b.to) return this.conflict(h.turn, b, big);
    const box = solid(c.x, c.z, c.box.hw, c.length, c.rot);
    for (let i = 0; i < b.line.length; i += 2) if (overlap(solid(b.line[i], b.line[i + 1], 1.05, 1.05, 0), box, 0.25)) return true;
    return false;
  }
  private conflict(a: Turn, b: Turn, big = false) {
    if (a === b) return false;
    if (a.to === b.to) return true;
    if (a.from === b.from) return false;
    let known = this.meets.get(a); if (!known) this.meets.set(a, known = new Map());
    let how = known.get(b); if (how === undefined) known.set(b, how = this.meeting(a, b));
    return how === 2 || how === 1 && big;
  }
  /** Whether two turns can be driven at once: 0 always, 1 unless one of them is a bus or a lorry, 2 never. */
  private meeting(a: Turn, b: Turn): 0 | 1 | 2 {
    for (let i = 0; i < a.line.length; i += 4) for (let j = 0; j < b.line.length; j += 4) if (Math.hypot(a.line[i] - b.line[j], a.line[i + 1] - b.line[j + 1]) < 2.15) return 2;
    // Their centres pass well apart, but what about the corners?
    const sweep = (t: Turn, hw: number, hd: number) => { const r: Solid[] = [], l = t.line, n = l.length / 2; for (let i = 0; i < n; i++) { const j = Math.min(n - 2, i) * 2; r.push(solid(l[i * 2], l[i * 2 + 1], hw, hd, Math.atan2(l[j + 2] - l[j], l[j + 3] - l[j + 1]))); } return r; };
    const touch = (p: Solid[], q: Solid[]) => p.some(m => q.some(n => overlap(m, n, 0)));
    const small = sweep(a, 0.95, 2.2), other = sweep(b, 0.95, 2.2), long = sweep(a, 1.18, 3.2), others = sweep(b, 1.18, 3.2);
    if (touch(small, other)) return 2;
    return touch(long, other) || touch(small, others) ? 1 : 0;
  }

  /** The insides of all the cars about. */
  readonly inside = new Glances(VEHICLES);
  /** Open a car up, so that its cabin and whoever drives it can be seen. Before its wheels are taken off. */
  fit(mesh: THREE.Mesh, kind: DriveKind) {
    if (mesh.userData.asked) return; mesh.userData.asked = true;
    this.inside.want(mesh, kind, (g, body) => { mesh.userData.glance = g; if (body) recast(mesh, body); });
  }

  private wear(car: Car) {
    if (car.mesh) return;
    const mesh = car.mesh = finished(crafted('body', () => car.style && car.style !== 'buggy' ? unfurnished(() => styleMesh(car.style!, car.color)) : fleetMesh(car.kind as VehicleKind, car.color))), lamps = mesh.userData.lamps = vehicleLamps(car.style ?? (car.kind === 'taxi' ? 'car' : car.kind), 0.02, mesh);
    mesh.add(lamps);
  }

  private worn = -1; private swinging = new Set<Solid>();
  private show(car: Car, x: number, z: number, time: number) {
    const d = Math.hypot(car.x - x, car.z - z);
    // Once the city is open, one new body a frame: they come into view far away, and a row of them together would stall the picture.
    if (d < this.view && !car.mesh && (time < 1 || this.worn !== time)) { this.worn = time; this.wear(car); this.group.add(car.mesh!); }
    if (!car.mesh) return;
    car.mesh.position.set(car.x, car.y + 0.012, car.z);
    car.mesh.rotation.set(-car.pitch, car.rot, 0);
    if (!car.rolling) {
      if (car.kind !== 'scooter') this.fit(car.mesh, kindOf(car));
      if (!car.mesh.userData.style && car.kind !== 'car' && car.kind !== 'taxi') car.mesh.userData.lampKind ??= car.kind;
      car.mesh.rotation.order = 'YXZ'; car.rolling = rollingOf(car.mesh);
    }
    { const dt = time - (car.shownAt ?? time); car.shownAt = time; if (dt > 0 && dt < 0.5) { car.rolling.turn((car.v - (car.rev ?? 0)) * dt, car.steer); if (d < 40 && !car.role && !car.extra) car.rolling.spring(dt, car.v, car.rot); } if (d < 40) car.rolling.tip(); }
    // Once in sight it stays so a little further out, or one that keeps pace at that distance would come and go.
    car.seen = d < this.view + (car.seen ? 8 : 0); car.mesh.visible = car.seen;
    // One that has driven up under the camera is left out, or its roof would fill the picture.
    const q = this.eye;
    if (q && d < 14 && car !== this.mine) { const b = car.box, dx = q.x - b.x, dz = q.z - b.z, spare = car.under ? 1.1 : 0.7; car.under = Math.abs(dx * b.c - dz * b.s) < b.hw + spare && Math.abs(dx * b.s + dz * b.c) < b.hd + spare && q.y < car.y + (car.kind === 'truck' || car.kind === 'bus' ? 4.6 : 3); if (car.under) car.mesh.visible = false; } else car.under = false;
    this.inside.ride(car.mesh, d, car.steer ?? 0, !car.off, (car.pitch ?? 0) + car.rolling.pitch, car.rolling.roll);
    if (car.mesh.userData.lamps) (car.mesh.userData.lamps as THREE.Group).visible = !car.off;
    const since = Math.min(0.1, Math.max(0, time - (car.litAt ?? time))); car.litAt = time; [car.press, car.glow] = brakeLamp(car.brake || car.v < 0.1, car.press ?? 0, car.glow ?? 0, since);
    // An indicator flashes whole flashes: what it says is settled as each one begins.
    const flash = Math.floor(time / 0.9); if (flash !== car.flash) { car.flash = flash; car.winks = car.off ? 0 : car.blink; }
    setCarSignals(car.mesh, !!car.winks && time % 0.9 < 0.5, !car.off && car.glow! > 0 ? 1 : 0, car.winks! < 0 ? -1 : 1);
  }

  /** Beyond the distance where cars are drawn in full, a plain shape in the right colour keeps the far roads alive. */
  private far = [distantCars(false), distantCars(true)];
  private distance(x: number, z: number) {
    const n = [0, 0];
    for (const c of [...this.cars, ...this.parked]) {
      const d = Math.hypot(c.x - x, c.z - z);
      if ((c.mesh ? c.seen : d < this.view) || d > FAR || c.kind === 'scooter') continue;
      const big = c.kind === 'van' || c.kind === 'truck' || c.kind === 'bus' ? 1 : 0; if (n[big] >= 90) continue;
      const long = c.length / 1.86, high = !big ? c.kind === 'pickup' ? 1.12 : 1 : c.kind === 'van' ? 1.25 : c.kind === 'bus' ? 1.55 : 1.8;
      SPIN.setFromEuler(LEAN.set(-c.pitch, c.rot, 0, 'YXZ'));
      this.far[big].setMatrixAt(n[big], PUT.compose(SPOT.set(c.x, c.y, c.z), SPIN, SIZE.set(c.kind === 'truck' ? 1.2 : 1, high, long)));
      this.far[big].setColorAt(n[big]++, HUE.setHex(c.color || 0xd8cfc0));
    }
    this.far.forEach((m, i) => { m.count = n[i]; m.visible = n[i] > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
  }

  /** Solid boxes of the cars near a point, for people and for the player's own car. */
  boxes(x: number, z: number, r: number) { return [...this.cars, ...this.parked].filter(c => Math.abs(c.x - x) < r && Math.abs(c.z - z) < r && !apart(c)).map(c => c.box); }
}

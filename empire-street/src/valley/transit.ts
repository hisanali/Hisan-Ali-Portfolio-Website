// Buses and taxis. They drive in the city's own traffic and stop at real kerbs. People wait at the stops,
// get on and off, and walk away along the pavement. The player can ride on the top deck of a bus, or take a
// taxi to anywhere on the map.

import type { Glance } from '../gfx/car-glance';
import * as THREE from 'three';
import { crafted, finished } from '../gfx/builder';
import type { Builder } from '../gfx/builder';
import { randomLook, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import { COACH_SEATS, type RestSpot } from '../config/rest';
import type { Player } from '../world/actors';
import { fleetMesh } from '../gfx/city-fleet';
import { vehicleLamps } from '../gfx/night';
import { pavement } from './access';
import type { Edge, Network } from './network';
import type { Perch } from './park';
import { placer } from './placer';
import { BUS_LINES, BUS_STOPS, TAXI_RANKS, type KerbPlan } from './plan';
import { DOOR, SEATS, TOP, flag, openBus, rank, shelter } from './transit-kit';
import { solid, type Solid } from './solids';
import { VEHICLES } from './vehicles';
import type { Town } from './town';
import type { Car, Goal, Halt, Traffic } from './traffic';
import { RIDING, WAITING, WAITING_SEATED, turnOf } from './folk';

interface Spot { x: number; z: number }
/** How high the bench of a shelter is. */
const SHELTER_SEAT = 0.48;
interface Wait extends Spot { ry: number; sit?: boolean; y?: number }
/** A kerb where something stops: its place on the road, and where people wait for it. */
export interface Kerb extends KerbPlan { /** The floor of its shelter. */ base?: number; id: string; edge: Edge; s: number; slots: Wait[]; board: Spot; sheltered: boolean }
export interface Kerbs { stops: Kerb[]; ranks: Kerb[]; perches: Perch[]; missed: string[] }

const lat = (e: Edge, dir: number, out: number) => -dir * (e.hw + out);
const verge = (e: Edge, dir: number) => (dir > 0 ? e.left : e.right) - e.hw;
/** On the pavement beside the kerb, `along` metres on in the direction of travel. */
function beside(net: Network, k: { edge: Edge; dir: 1 | -1; s: number }, along: number, out: number) {
  const f = net.frame(k.edge, k.s + k.dir * along, lat(k.edge, k.dir, out)); return { x: f.x, z: f.z, ry: Math.atan2(-k.dir * f.tz, k.dir * f.tx), way: Math.atan2(k.dir * f.tx, k.dir * f.tz) };
}

/** Set up every stop and taxi rank. Each looks for the clearest place near where the plan puts it. */
export function kerbs(t: Town, statics: Builder, glow: Builder): Kerbs {
  const missed: string[] = [], perches: Perch[] = [], { put, perch, land } = placer(t, missed, perches), { net, solids, night, signs } = t;
  const both = (x: number, y: number, z: number, ry: number, f: (b: Builder, lit: Builder) => void) => { statics.push(x, y, z, ry); glow.push(x, y, z, ry); f(statics, glow); statics.pop(); glow.pop(); };
  const find = (plan: KerbPlan, id: string, room: (k: Kerb) => boolean) => {
    const edge = net.edge(plan.road);
    for (const move of [0, 2, -2, 4, -4, 6, -6, 8, -8, 10, -10, 13, -13, 16, -16]) {
      const s = plan.at + plan.dir * move; if (s < edge.t0 + 10 || s > edge.t1 - 10) continue;
      if (edge.span && s > edge.span.s0 - 6 && s < edge.span.s1 + 6) continue;
      const k: Kerb = { ...plan, id, edge, s, slots: [], board: { x: 0, z: 0 }, sheltered: false };
      if (room(k)) return k;
    }
    return undefined;
  };
  const free = (x: number, z: number, r: number) => !solids.near(x, z, r + 1).some(o => { const u = (x - o.x) * o.c - (z - o.z) * o.s, v = (x - o.x) * o.s + (z - o.z) * o.c; return Math.abs(u) < o.hw + r && Math.abs(v) < o.hd + r; });
  const stops = Object.entries(BUS_STOPS).map(([id, plan], n) => {
    const lines = BUS_LINES.filter(l => l.stops.includes(id)).map(l => l.color), wide = verge(net.edge(plan.road), plan.dir);
    let roofed = true;
    const room = (k: Kerb) => {
      const f = beside(net, k, 2.1, 0.8), d = beside(net, k, DOOR.z, 0.7);
      if (!free(f.x, f.z, 0.3) || !free(d.x, d.z, 0.5)) return false;
      if (!roofed) return true;
      const h = beside(net, k, -1.6, wide + 0.7), g = land(h.x, h.z), base = Math.max(g, land(d.x, d.z)), hit = [-1.4, 1.4].some(u => Math.abs(land(beside(net, k, -1.6 + u, wide + 0.7).x, beside(net, k, -1.6 + u, wide + 0.7).z) - g) > 0.35);
      return !hit && t.terrain.water(h.x, h.z) < 0.02 && put('shelter', h.x, h.z, h.ry, 1.45, 0.6, (b, lit) => shelter(b, lit, lines[0]), { must: false, gap: 0.1, y: base }) && !!(k.sheltered = true) && !!((k.base = base), true);
    };
    let k = find(plan, id, room); if (!k) { roofed = false; k = find(plan, id, room); }
    if (!k) { missed.push(`bus stop ${plan.name}`); k = { ...plan, id, edge: net.edge(plan.road), s: plan.at, slots: [], board: { x: 0, z: 0 }, sheltered: false }; }
    const f = beside(net, k, 2.1, 0.8), y = land(f.x, f.z); both(f.x, y, f.z, f.way, (b, lit) => flag(b, lit, lines)); solids.add(solidAt(f.x, f.z));
    for (const s of [0, Math.PI]) signs.add(`bus${Math.floor(n / 5) + 1}` as 'bus1', n % 5, f.x + Math.sin(f.way + s) * 0.032, y + 1.97, f.z + Math.cos(f.way + s) * 0.032, f.way + s, 1.12, 0.2, true);
    night.fixture(f.x, y + 2.42, f.z, 0.24, 0xffdf9c, 3.2, 0.7);
    k.board = beside(net, k, DOOR.z, 0.55);
    if (k.sheltered) {
      const h = beside(net, k, -1.6, wide + 0.7), at = (u: number, v: number) => ({ x: h.x + u * Math.cos(h.ry) + v * Math.sin(h.ry), z: h.z - u * Math.sin(h.ry) + v * Math.cos(h.ry), ry: h.ry });
      night.fixture(h.x, land(h.x, h.z) + 2.1, h.z, 0.3, 0xffd592, 4, 0.8);
      k.slots.push({ ...at(-0.85, -0.14), sit: true, y: k.base }, { ...at(-0.25, -0.14), sit: true, y: k.base }); const p = at(0.4, -0.14); perch(p.x, p.z, h.ry, 'Wait for the bus', 'beach', 0.95, k.base, SHELTER_SEAT);
    }
    for (const u of [-0.9, -1.8, -2.7]) { const w = beside(net, k, u, Math.min(1.1, wide - 0.5)); if (free(w.x, w.z, 0.2)) k.slots.push(w); }
    return k;
  });
  const ranks = TAXI_RANKS.map((plan, i) => {
    const k = find(plan, `rank${i}`, q => { const f = beside(net, q, 2.4, 0.55), d = beside(net, q, -0.4, 0.7); return free(f.x, f.z, 0.3) && free(d.x, d.z, 0.4); }) ?? { ...plan, id: `rank${i}`, edge: net.edge(plan.road), s: plan.at, slots: [], board: { x: 0, z: 0 }, sheltered: false };
    const f = beside(net, k, 2.4, 0.55), y = land(f.x, f.z); both(f.x, y, f.z, f.ry, (b, lit) => rank(b, lit)); solids.add(solidAt(f.x, f.z)); night.fixture(f.x, y + 2.4, f.z, 0.34, 0xffe2a0, 4, 0.8);
    k.board = beside(net, k, -0.4, 0.55); k.slots.push(beside(net, k, 1.2, Math.min(1.1, verge(k.edge, k.dir) - 0.5)));
    return k;
  });
  return { stops, ranks, perches, missed };
}
const solidAt = (x: number, z: number): Solid => solid(x, z, 0.14, 0.14);

/** Someone on their way to or from a vehicle, on foot. */
interface Walker { look: Look; path: Spot[]; run: number; end: number; slot: number; state: 'come' | 'wait' | 'board' | 'leave'; pause: number }
interface Bus { car: Car; line: number; next: number; open: number; stood: number; riders: (Look | undefined)[]; at?: Kerb }
interface Taxi { car: Car; rank?: Kerb; fare?: Look; stood: number; stay: number; free: boolean; call?: Kerb }
interface Crowd { kerb: Kerb; people: Walker[]; due: number }

const long = (p: Spot[]) => { let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i].x - p[i - 1].x, p[i].z - p[i - 1].z); return l; };
/** How far off the people at a stop are followed one by one. */
const NEAR = 95, WALK = 46;

export interface Ride { x: number; z: number; name: string }

export class Transit {
  readonly buses: Bus[] = []; readonly taxis: Taxi[] = [];
  /** What the player is riding on, if anything. */
  aboard?: { bus?: Bus; taxi?: Taxi }; private trip?: Ride; private wants = false; private told = ''; private slot = 0;
  private crowds: Crowd[]; private spots = new Map<string, Kerb>();
  /** The player's taxi is standing still, waiting to be told where to go. */
  get asking() { return !!this.aboard?.taxi && !this.trip && !!this.aboard.taxi.car.halted; }
  get riding() { return !!this.aboard; }
  /** Called when a taxi needs to know where to go. */
  choose?: () => void;
  constructor(private player: Player, private net: Network, private traffic: Traffic, private kerb: Kerbs, private relocated: (x: number, z: number) => void, private say: (t: string, s?: number) => void, private ground: (x: number, z: number) => number, private bump: (x: number, z: number) => Spot, private ping: () => void, running: boolean) {
    this.crowds = [...kerb.stops, ...kerb.ranks].map((k, i) => ({ kerb: k, people: [], due: 2 + i % 7 }));
    for (const k of [...kerb.stops, ...kerb.ranks]) this.spots.set(k.id, k);
    if (!running) return;
    BUS_LINES.forEach((l, line) => { for (let n = 0; n < l.buses; n++) {
      const i = Math.floor(n * l.stops.length / l.buses), k = this.spots.get(l.stops[i])!, mesh = this.dress(openBus(l.color, `${l.no}  ${l.name.toUpperCase()}`), 'bus');
      const car = this.put('bus', k, mesh, l.color, 2.75), b: Bus = { car, line, next: i, open: 0, stood: 0, riders: SEATS.map((_, j) => j && (j * 3 + n) % 5 < 2 ? this.someone() : undefined) };
      this.buses.push(b); this.head(b, i);
    } });
    for (let n = 0; n < kerb.ranks.length - 2; n++) { const k = kerb.ranks[n], car = this.put('taxi', k, this.dress(finished(crafted('body', () => fleetMesh('taxi', 0))), 'car'), 0xf2c230, 2.1), t: Taxi = { car, stood: 0, stay: 12 + n * 9, free: true }; this.taxis.push(t); this.stand(t, k); }
  }
  private someone(): Look { return { ...randomLook(), bag: 0 }; }
  private dress(mesh: THREE.Mesh, kind: 'bus' | 'car') { mesh.rotation.order = 'YXZ'; mesh.add(vehicleLamps(kind, 0.02, mesh)); return mesh; }
  private put(kind: 'bus' | 'taxi', k: Kerb, mesh: THREE.Mesh, color: number, half: number) {
    const f = this.net.frame(k.edge, k.s - k.dir * 5, -k.dir * k.edge.spec.lane); this.traffic.clear(f.x, f.z, 13);
    const car = this.traffic.make(kind, color, k.edge, k.dir, k.s - k.dir * 5, half); car.role = kind; car.mesh = mesh;
    this.traffic.enter(car, k.edge, k.dir, k.s - k.dir * 5, f.x, f.z, Math.atan2(f.tx * k.dir, f.tz * k.dir), 1); return car;
  }
  private goal(k: { id: string; edge: Edge; dir: 1 | -1; s: number }): Goal { return { key: `kerb ${k.id}`, edge: k.edge, dir: k.dir, gate: () => k.s + k.dir * 2 }; }
  private halt(car: Car, k: { id: string; edge: Edge; dir: 1 | -1; s: number }, wait: Halt['wait'], gone: () => void, missed = gone) {
    car.halt = { edge: k.edge, dir: k.dir, at: k.s, wait, gone, missed }; this.traffic.steer(car, this.goal(k));
  }

  // ---- buses -------------------------------------------------------------------------------------
  private stopOf(b: Bus, n: number) { const s = BUS_LINES[b.line].stops; return this.spots.get(s[(n + s.length) % s.length])!; }
  /** Send a bus to a stop on its line. */
  private head(b: Bus, n: number) {
    b.next = n % BUS_LINES[b.line].stops.length; const k = this.stopOf(b, b.next);
    this.halt(b.car, k, (_, dt) => this.serve(b, k, dt), () => { b.open = 0; b.at = undefined; this.head(b, b.next + 1); });
  }
  /** Everything that happens while a bus stands at a stop. True once it may go. */
  private serve(b: Bus, k: Kerb, dt: number) {
    const crowd = this.crowds.find(c => c.kerb === k)!, p = this.player, near = this.close(k, NEAR);
    if (b.at !== k) {
      b.at = k; b.stood = 0;
      // A few of those on board get off, one after the other.
      let n = 0; b.riders.forEach((r, i) => { if (r && Math.random() < 0.38) { b.riders[i] = undefined; if (near) crowd.people.push(this.leaving(r, k, 0.9 + 0.9 * n++)); } });
      if (this.aboard?.bus === b) { this.ping(); this.say(`${k.name}. ${BUS_LINES[b.line].name}, next stop ${this.stopOf(b, b.next + 1).name}`, 4); if (this.wants) { this.wants = false; this.alight(); } }
    }
    b.stood += dt; b.open = Math.min(1, b.open + dt * 2);
    let last = 0;
    if (b.stood > 1.5) for (const w of crowd.people) if (w.state === 'wait' && w.pause <= 0 && this.seatFree(b)) { w.state = 'board'; w.path = [w.path[w.path.length - 1], k.board, this.doorOf(b.car)]; w.run = 0; w.end = long(w.path); w.pause = last; last += 0.9; }
    const busy = crowd.people.some(w => w.state === 'board' || (w.state === 'leave' && w.pause > 0));
    // A bus right behind the one in front waits a little, so they do not end up running in pairs.
    const bunched = this.buses.some(o => o !== b && o.line === b.line && [0, 1].includes((o.next - b.next + BUS_LINES[b.line].stops.length) % BUS_LINES[b.line].stops.length));
    const linger = !this.riding && !p.carSeat && Math.hypot(p.x - k.board.x, p.z - k.board.z) < 9 ? 12 : 6.5;
    return !(busy && b.stood < 24) && b.stood > (bunched ? 16 : linger);
  }
  private seatFree(b: Bus) { return b.riders.some((r, i) => !r && i > 0); }
  private doorOf(car: Car): Spot { const c = Math.cos(car.rot), s = Math.sin(car.rot), u = car.role === 'bus' ? 0.75 : 0.5, v = car.role === 'bus' ? DOOR.z : -0.5; return { x: car.x + u * c + v * s, z: car.z - u * s + v * c }; }
  private leaving(look: Look, k: Kerb, pause: number): Walker {
    const dir: 1 | -1 = Math.random() < 0.5 ? 1 : -1, way = pavement(this.net, k.edge, -k.dir as 1 | -1, k.s + dir * 3.4, dir, WALK), path = [this.kerbDoor(k), k.board, ...way];
    return { look, path, run: 0, end: long(path), slot: -1, state: 'leave', pause };
  }
  private kerbDoor(k: Kerb): Spot { return beside(this.net, k, k.id.startsWith('rank') ? -0.4 : DOOR.z, -0.35); }

  // ---- taxis -------------------------------------------------------------------------------------
  private stand(t: Taxi, k: Kerb) {
    t.rank = k; t.free = true; t.stood = 0; t.call = undefined;
    this.halt(t.car, k, (_, dt) => this.idle(t, k, dt), () => { if (this.aboard?.taxi === t && this.trip) this.drive(t, this.trip); else if (t.call) this.stand(t, t.call); else if (t.fare) this.hire(t); else this.home(t); }, () => this.home(t));
  }
  /** Back to a rank nobody else has taken, the nearest first. */
  private home(t: Taxi) {
    const open = this.kerb.ranks.filter(k => k !== t.rank && !this.taxis.some(o => o !== t && o.rank === k)), d = (k: Kerb) => this.traffic.reach(t.car, this.goal(k)) - (this.close(k, 130) ? 500 : 0);
    this.stand(t, open.sort((a, b) => d(a) - d(b))[0] ?? t.rank!);
  }
  private idle(t: Taxi, k: Kerb, dt: number) {
    if (this.aboard?.taxi === t) return !!this.trip;
    if (t.call) return true;
    const p = this.player, crowd = this.crowds.find(c => c.kerb === k)!; t.stood += dt;
    // It stays for somebody walking up to it.
    if (t.fare) return !crowd.people.some(w => w.state === 'board');
    if (!this.riding && !p.carSeat && Math.hypot(p.x - k.board.x, p.z - k.board.z) < 14) return false;
    // Rather than hold everybody up, it goes.
    if (!crowd.people.some(w => w.state === 'board') && this.traffic.cars.some(c => c.by === t.car && c.waited > 16)) { t.fare = this.someone(); return true; }
    if (t.stood < t.stay) return false;
    const w = crowd.people.find(o => o.state === 'wait');
    if (w) { t.fare = w.look; w.state = 'board'; w.path = [w.path[w.path.length - 1], k.board, this.doorOf(t.car)]; w.run = 0; w.end = long(w.path); w.pause = 0; return false; }
    if (this.close(k, NEAR)) return false;
    t.fare = this.someone(); return false;
  }
  /** Take the person on board across town and set them down at the kerb. */
  private hire(t: Taxi) {
    t.free = false; t.rank = undefined; t.stay = 25 + Math.random() * 45;
    const roads = this.net.edges.filter(e => !e.foot && e.t1 - e.t0 > 34 && !/high|pass/.test(e.key)), e = roads[Math.floor(Math.random() * roads.length)], dir: 1 | -1 = Math.random() < 0.5 ? 1 : -1;
    const k: Kerb = { id: `drop ${e.key} ${dir}`, name: e.name, road: e.key, edge: e, dir, at: 0, s: e.t0 + 14 + Math.random() * (e.t1 - e.t0 - 28), slots: [], board: { x: 0, z: 0 }, sheltered: false }; k.id += ` ${Math.round(k.s)}`; k.board = beside(this.net, k, -0.4, 0.55);
    let stood = 0, out = false;
    this.halt(t.car, k, (_, dt) => {
      stood += dt; if (!out && stood > 0.8) { out = true; if (t.fare && this.close(k, NEAR)) this.loose.push(this.leaving(t.fare, k, 0.4)); t.fare = undefined; }
      return stood > 4;
    }, () => { t.fare = undefined; this.home(t); });
  }
  private loose: Walker[] = [];
  private drive(t: Taxi, r: Ride) {
    t.free = false; t.rank = undefined;
    const { edge: e, s } = this.net.nearest(r.x, r.z, true), f = this.net.frame(e, s), side = (r.x - f.x) * -f.tz + (r.z - f.z) * f.tx, dir: 1 | -1 = side > 0 ? -1 : 1;
    const k = { id: `ride ${e.key} ${dir} ${Math.round(s)}`, edge: e, dir, s: Math.min(e.t1 - 7, Math.max(e.t0 + 7, s)) }, car = t.car;
    this.halt(car, k, (_, dt) => this.arrived(t, dt), () => this.home(t), () => { if (this.aboard?.taxi === t) this.drive(t, r); else this.home(t); });
  }
  private arrived(t: Taxi, dt: number) {
    if (this.aboard?.taxi === t) { t.stood = 0; if (this.trip) { this.ping(); this.say(`Here you are: ${this.trip.name}`, 4); this.trip = undefined; this.alight(); } return false; }
    return (t.stood += dt) > 1.6;
  }
  /** Where the player would like to go, picked on the map. */
  ride(x: number, z: number, name: string) {
    const t = this.aboard?.taxi; if (!t) return false;
    this.trip = { x, z, name }; if (!t.car.halted) this.drive(t, this.trip);
    this.say(`${name}, right away`, 3); return true;
  }
  /** Stop at the kerb as soon as there is room. */
  private pullOver(t: Taxi) {
    const c = t.car, e = c.edge, s = c.s + c.dir * (7 + c.v * c.v / 6);
    if (c.turn || s < e.t0 + 5 || s > e.t1 - 5) return false;
    this.trip = { x: 0, z: 0, name: e.name }; this.halt(c, { id: `here ${e.key} ${c.dir} ${Math.round(s)}`, edge: e, dir: c.dir, s }, (_, dt) => this.arrived(t, dt), () => this.home(t), () => { this.wants = true; }); return true;
  }

  // ---- the player --------------------------------------------------------------------------------
  private close(k: Spot | Kerb, r: number) { const q = 'board' in k ? k.board : k; return Math.hypot(q.x - this.player.x, q.z - this.player.z) < r; }
  /** A bus or a taxi standing with its door open within reach. */
  private get offer() {
    const p = this.player; if (this.riding || p.unavailable || p.stack.count) return undefined;
    const at = (c: Car) => { const d = this.doorOf(c); return !!c.halted && Math.hypot(d.x - p.x, d.z - p.z) < 3.4 && Math.abs(c.y - p.y) < 1.2; };
    const bus = this.buses.find(b => b.open > 0.4 && at(b.car)); if (bus) return { bus };
    const taxi = this.taxis.find(t => t.free && !t.fare && at(t.car)); return taxi && { taxi };
  }
  spot(): { label: string } | undefined {
    const a = this.aboard, o = this.offer;
    if (a?.bus) return { label: a.bus.at ? 'Get off' : this.wants ? 'Stopping next' : 'Get off next' };
    if (a?.taxi) return { label: a.taxi.car.halted ? 'Get out' : this.wants ? 'Stopping' : 'Stop here' };
    return o && { label: o.bus ? `Bus ${BUS_LINES[o.bus.line].no}` : 'Take taxi' };
  }
  /** What to show beside the clock on the way. */
  get where() {
    const a = this.aboard; if (a?.bus) return `Bus ${BUS_LINES[a.bus.line].no} to ${this.stopOf(a.bus, a.bus.next + (a.bus.at ? 1 : 0)).name}`;
    return a ? this.trip ? `Taxi to ${this.trip.name}` : 'Taxi' : undefined;
  }
  use() {
    const a = this.aboard, p = this.player;
    if (a?.bus) { if (a.bus.at) this.alight(); else { this.wants = !this.wants; this.say(this.wants ? `Getting off at ${this.stopOf(a.bus, a.bus.next).name}` : 'Staying on'); } return true; }
    if (a?.taxi) { if (a.taxi.car.halted) this.alight(); else { this.wants = true; this.say('Stopping at the next clear kerb'); } return true; }
    const o = this.offer; if (!o) return false;
    this.aboard = o; this.wants = false; this.trip = undefined; p.vx = p.vz = 0; p.bikeSelected = p.cycling = false;
    if (o.bus) {
      this.slot = o.bus.riders[0] ? o.bus.riders.findIndex(r => !r) : 0; if (this.slot < 0) { this.slot = 0; o.bus.riders[0] = undefined; }
      p.restAt({ id: 'bus', group: 'bus', kind: 'dining', label: 'Get off', x: p.x, y: p.y, z: p.z, rot: p.rot, exitX: p.x, exitZ: p.z, seat: COACH_SEATS.bus } as RestSpot);
      this.say(`Bus ${BUS_LINES[o.bus.line].no}, ${BUS_LINES[o.bus.line].name}. Next stop ${this.stopOf(o.bus, o.bus.next + 1).name}`, 4);
    } else { p.carSeat = 'guest'; p.carRoom = (o.taxi!.car.mesh?.userData.glance as Glance | undefined)?.seats; p.seatIndex = 2; p.seatForward = 0; this.say('Where to? Pick a place on the map', 4); }
    this.seat(); this.relocated(p.x, p.z); if (o.taxi) this.choose?.(); return true;
  }
  /** Step down on to the pavement. */
  private alight() {
    const p = this.player, { x, z } = this.out(); this.trip = undefined; this.aboard = undefined; this.wants = false;
    if (p.restSpot) p.restAt(undefined); p.carSeat = undefined; p.carRoom = undefined; p.seatIndex = 0; p.seatPitch = p.seatSlope = 0;
    const q = this.bump(x, z); p.x = q.x; p.z = q.z; p.y = this.ground(q.x, q.z); p.vx = p.vz = 0; this.relocated(p.x, p.z);
  }
  private out(): Spot {
    const c = (this.aboard?.bus ?? this.aboard?.taxi)!.car, on = c.turn?.to;
    // Halfway round a corner it is the start of the road being turned into.
    const k = on ? { edge: on.edge, dir: (on.atStart ? 1 : -1) as 1 | -1, s: on.atStart ? on.edge.t0 + 3 : on.edge.t1 - 3 } : { edge: c.edge, dir: c.dir, s: Math.min(c.edge.t1, Math.max(c.edge.t0, c.s)) }; return beside(this.net, k, c.role === 'bus' ? DOOR.z : -0.4, Math.min(0.95, verge(c.edge, c.dir) * 0.6));
  }
  /** Where the player would be if the game were closed now. */
  exit() { if (!this.aboard) return undefined; const o = this.out(); return this.bump(o.x, o.z); }
  private seat() {
    const p = this.player, a = this.aboard!, c = (a.bus ?? a.taxi)!.car; p.vx = p.vz = 0; p.rot = c.rot;
    if (a.taxi) { p.x = c.x; p.y = c.y + 0.012; p.z = c.z; p.seatPitch = c.pitch; return; }
    const [u, v] = SEATS[this.slot], q = this.top(c, u, v); p.x = q.x; p.y = q.y; p.z = q.z;
  }
  /** A place on the top deck, in the world. */
  private top(c: Car, u: number, v: number) { const cs = Math.cos(c.rot), sn = Math.sin(c.rot), w = v * Math.cos(c.pitch) - TOP * Math.sin(c.pitch); return { x: c.x + u * cs + w * sn, y: c.y + TOP * Math.cos(c.pitch) + v * Math.sin(c.pitch), z: c.z - u * sn + w * cs }; }

  // ---- every step --------------------------------------------------------------------------------
  update(dt: number, night: number) {
    const a = this.aboard, p = this.player;
    if (a) { this.seat(); p.animate(dt, 0, 1); if (a.taxi && this.wants && this.pullOver(a.taxi)) this.wants = false; }
    for (const c of this.crowds) this.gather(c, dt, night);
    for (const w of this.loose) this.step(w, dt); this.loose = this.loose.filter(w => w.run < w.end);
    this.tell(); for (const v of [...this.buses, ...this.taxis]) this.unstick(v.car);
  }
  /** Tell somebody who walks up to a stop when the next bus is due. */
  private tell() {
    const p = this.player, r = this.riding || p.carSeat ? undefined : this.kerb.ranks.find(q => this.close(q, 6));
    if (r) {
      if (this.told === r.id || !this.taxis.length) return; this.told = r.id;
      if (this.taxis.some(t => t.rank === r && t.car.halted)) return this.say(`${r.name}. Step in and pick a place on the map`, 4);
      // Nobody here: the nearest one that is free comes over.
      const near = (t: Taxi) => this.traffic.reach(t.car, this.goal(r)), t = this.taxis.find(o => o.rank === r) ?? this.taxis.filter(o => o.free && !o.fare).sort((a, b) => near(a) - near(b))[0];
      if (t && t.rank !== r) { if (t.car.halted) t.call = r; else this.stand(t, r); }
      return this.say(t ? `${r.name}. A taxi is on its way, about ${Math.max(1, Math.round(near(t) / 330))} min` : `${r.name}. Every taxi is out just now`, 4);
    }
    const k = this.riding || p.carSeat ? undefined : this.kerb.stops.find(q => this.close(q, 6)); if (!k) { this.told = ''; return; }
    if (this.told === k.id || !this.buses.length) return; this.told = k.id;
    const due = this.buses.map(b => ({ b, s: this.due(b, k) })).filter(o => o.s !== undefined).sort((m, n) => m.s! - n.s!)[0]; if (!due) return;
    const l = BUS_LINES[due.b.line], s = Math.max(5, Math.round(due.s! / 10) * 10); this.say(due.b.at === k ? `Bus ${l.no}, ${l.name}, is here` : `${k.name}. Bus ${l.no}, ${l.name}, in about ${s < 90 ? `${s} seconds` : `${Math.round(s / 60)} minutes`}`, 4.5);
  }
  /** Seconds until a bus reaches one of the stops on its line. */
  due(b: Bus, k: Kerb) {
    const { stops } = BUS_LINES[b.line], n = stops.indexOf(k.id); if (n < 0) return undefined; if (b.at === k) return 0;
    let s = this.traffic.reach(b.car, this.goal(this.stopOf(b, b.next))) / 5.2;
    for (let i = b.next, left = stops.length; i !== n && left > 0; i = (i + 1) % stops.length, left--) s += 9 + this.leg(b.line, i) / 5.2;
    return s;
  }
  private legs = new Map<string, number>();
  /** Metres by road from one stop to the next. */
  private leg(line: number, i: number) {
    const id = `${line} ${i}`; let m = this.legs.get(id); if (m !== undefined) return m;
    const { stops } = BUS_LINES[line], a = this.spots.get(stops[i])!, b = this.spots.get(stops[(i + 1) % stops.length])!; m = this.traffic.between(a.edge, a.dir, a.s, this.goal(b)); this.legs.set(id, m); return m;
  }
  /** The player has driven off in it: whoever was getting on or off is done with it for now. */
  lent(c: Car) {
    const b = this.buses.find(o => o.car === c), t = this.taxis.find(o => o.car === c);
    // Everybody aboard gets off here, by the door, and carries on along the pavement.
    const { door, hw } = VEHICLES[b ? 'bus' : 'taxi'], z = b ? (door!.z0 + door!.z1) / 2 : -0.6, sn = Math.sin(c.rot), cs = Math.cos(c.rot), at = (u: number) => ({ x: c.x + cs * u + sn * z, z: c.z - sn * u + cs * z });
    const { edge, s } = this.net.nearest(c.x, c.z, true), f = this.net.frame(edge, s), side: 1 | -1 = (c.x - f.x) * -f.tz + (c.z - f.z) * f.tx > 0 ? 1 : -1;
    [...b?.riders ?? [], t?.fare].filter(r => !!r).forEach((look, i) => {
      const dir: 1 | -1 = i % 2 ? 1 : -1, path = [at(hw + 0.1), at(hw + 1), ...pavement(this.net, edge, side, s + dir * 3.4, dir, WALK)];
      this.loose.push({ look: look!, path, run: 0, end: long(path), slot: -1, state: 'leave', pause: 1.3 + 0.85 * i });
    });
    if (b) { b.open = 0; b.at = undefined; b.riders.fill(undefined); } if (t) { t.stood = 0; t.fare = undefined; } c.halted = false;
    for (const q of this.crowds) q.people = q.people.filter(w => w.state !== 'board');
  }
  /** Something that has been held up far too long, with nobody looking, is put back on the road a little farther on. */
  private unstick(c: Car) {
    const h = c.halt; if (!h || c.halted || c.waited < (c.turn ? 75 : 50) || (this.aboard && (this.aboard.bus ?? this.aboard.taxi)!.car === c) || !this.traffic.hidden(c.x, c.z)) return;
    const s = h.at - h.dir * 6, f = this.net.frame(h.edge, s, -h.dir * h.edge.spec.lane); if (!this.traffic.hidden(f.x, f.z)) return;
    const { goal, halt } = c; this.traffic.drop(c); this.traffic.clear(f.x, f.z, 12); this.traffic.enter(c, h.edge, h.dir, s, f.x, f.z, Math.atan2(f.tx * h.dir, f.tz * h.dir), 2); c.goal = goal; c.halt = halt;
  }
  private gather(c: Crowd, dt: number, night: number) {
    if (!this.buses.length) return;
    const { kerb: k, people } = c, near = this.close(k, NEAR), taxi = k.id.startsWith('rank'), most = Math.min(k.slots.length, taxi ? 1 : night > 0.6 ? 2 : 4);
    if (!near) { if (people.length) c.people = people.filter(w => w.state === 'wait'); }
    if ((c.due -= dt) <= 0) {
      c.due = (taxi ? 22 : 9) + Math.random() * 16; const used = c.people.filter(w => w.state !== 'leave').map(w => w.slot), slot = k.slots.findIndex((_, i) => !used.includes(i));
      if (slot >= 0 && used.length < most) {
        const dir: 1 | -1 = slot % 2 ? 1 : -1, way = pavement(this.net, k.edge, -k.dir as 1 | -1, k.s + dir * 4, dir, WALK).reverse(), path = [...way, k.slots[slot]], end = long(path);
        c.people.push({ look: this.someone(), path, end, run: near ? 0 : end, slot, state: near ? 'come' : 'wait', pause: 0 });
      }
    }
    for (const w of c.people) {
      this.step(w, dt); if (w.run < w.end) continue;
      if (w.state === 'come') w.state = 'wait';
      else if (w.state === 'board') { const b = this.buses.find(o => o.at === k), i = b ? b.riders.findIndex((r, n) => !r && n > 0 && !(this.aboard?.bus === b && n === this.slot)) : -1; if (b && i > 0) b.riders[i] = w.look; w.slot = -2; }
      else if (w.state === 'leave') w.slot = -2;
    }
    c.people = c.people.filter(w => w.slot !== -2);
  }
  private step(w: Walker, dt: number) { if (w.pause > 0) { w.pause -= dt; return; } if (w.state !== 'wait') w.run = Math.min(w.end, w.run + dt * 1.35); }

  // ---- drawing -----------------------------------------------------------------------------------
  draw(chars: CharacterRenderer, time: number, wet: boolean) {
    const p = this.player, pose = (phase: number, o: Partial<Pose> = {}): Pose => ({ phase, stride: 0, carrying: false, sitting: false, hop: 0, lookAround: 0.4 * Math.sin(phase * 0.23), ...o });
    const walker = (w: Walker, i: number, k?: Kerb) => {
      if (w.state === 'leave' && w.pause > 0) return;
      const slot = k?.slots[w.slot], still = w.state === 'wait' || (w.state === 'board' && w.pause > 0);
      if (still && slot) { chars.draw(slot.x, slot.y ?? this.ground(slot.x, slot.z), slot.z, slot.ry + (slot.sit ? 0 : 0.35 * Math.sin(time * 0.21 + i * 2)), w.look, pose(time * 1.5 + i * 3, { sitting: slot.sit, seat: slot.sit ? SHELTER_SEAT : undefined, umbrella: wet && !slot.sit, deed: turnOf(slot.sit ? WAITING_SEATED : WAITING, time, i * 3.7) })); return; }
      let left = w.run;
      for (let n = 1; n < w.path.length; n++) { const a = w.path[n - 1], b = w.path[n], l = Math.hypot(b.x - a.x, b.z - a.z); if (left <= l || n === w.path.length - 1) { const u = l ? Math.min(1, left / l) : 1, x = a.x + (b.x - a.x) * u, z = a.z + (b.z - a.z) * u; chars.draw(x, this.ground(x, z), z, Math.atan2(b.x - a.x, b.z - a.z), w.look, pose(w.run * 4.4, { stride: 1, lookAround: 0, umbrella: wet })); return; } left -= l; }
    };
    for (const c of this.crowds) if (this.close(c.kerb, NEAR)) c.people.forEach((w, i) => walker(w, i, c.kerb));
    this.loose.forEach((w, i) => walker(w, i));
    for (const b of this.buses) {
      const c = b.car; if (Math.hypot(c.x - p.x, c.z - p.z) > 85) continue;
      b.riders.forEach((r, i) => { if (!r || (this.aboard?.bus === b && i === this.slot)) return; const [u, v] = SEATS[i], q = this.top(c, u, v); chars.draw(q.x, q.y + 0.012, q.z, c.rot, r, pose(time * 1.4 + i * 2, { sitting: true, seat: 0.4, lookAround: 0.7 * Math.sin(time * 0.31 + i * 1.7), umbrella: wet && i % 2 === 0, deed: turnOf(RIDING, time, i * 5.3) })); });
    }
  }
}

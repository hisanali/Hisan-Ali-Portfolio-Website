// Valley Rescue. A fire engine, an ambulance and a patrol car stand in the station on Port Road. Now and
// then one of them is wanted somewhere: it pulls out of its bay, drives there through the city's own
// traffic with its lamps going, and the crew see to whoever called. Then it comes home and backs in.

import * as THREE from 'three';
import { Builder, crafted, finished, unfurnished } from '../gfx/builder';
import { type CharacterRenderer, type Look, type Pose, randomLook, staffLook } from '../gfx/characters';
import { carMesh } from '../gfx/models';
import type { Player } from '../world/actors';
import type { Merge } from './access';
import { Track } from './carparks';
import { letterMaterial, lettering } from './lettering';
import type { RescuePlot } from './lots';
import type { Edge, Network } from './network';
import { HALL, ambulance, beacons, fireEngine, flagpole, hydrant, keepClear, patrolCar, shutter, station, type Beacons } from './rescue-kit';
import { overlap, solid, type Solid } from './solids';
import type { Town } from './town';
import type { Car, Goal, Traffic } from './traffic';
import { HELPING, turnOf } from './folk';

type P = { x: number; z: number };
interface Call { edge: Edge; dir: 1 | -1; s: number; text: string; caller: Look; there: boolean; done: number; ry: number; at: P; door: P }
interface Unit {
  bay: number; kind: 'truck' | 'van' | 'car'; name: string; car: Car; lamps: Beacons; crew: Look[]; shut: number;
  state: 'home' | 'turnout' | 'merge' | 'pull' | 'going' | 'busy' | 'back' | 'in' | 'reverse' | 'lent';
  track?: Track; s: number; v: number; stop: number; stuck: number; off: P; rest: number; call?: Call; out: number;
}
const CALLS: Record<Unit['kind'], string[]> = {
  truck: ['A kitten is stuck up a tree', 'Somebody burnt the toast', 'A kite is caught on a chimney', 'A barbecue is smoking more than it should'],
  van: ['Somebody has twisted an ankle', 'A grazed knee needs a plaster', 'Somebody came over dizzy in the sun'],
  car: ['A lost teddy bear has been handed in', 'A bicycle has been found without its owner', 'Somebody has lost their way', 'Some ducks are crossing the road'],
};
/** How long the crew stay, and how far off anybody notices them. */
const STAY = 17, NEAR = 75;
/** Manoeuvring in front of the station. */
const MOVING = new Set<Unit['state']>(['turnout', 'merge', 'pull', 'in', 'reverse']);

export class Rescue {
  readonly group = new THREE.Group(); readonly units: Unit[]; private next = 40 + Math.random() * 50;
  private doors: THREE.Mesh[] = []; private still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /** Calls answered so far, for the checks. */
  answered = 0;
  constructor(private plot: RescuePlot, private player: Player, private net: Network, private traffic: Traffic, private merge: Merge,
    private others: (x: number, z: number, r: number) => Solid[], private ground: (x: number, z: number) => number,
    /** Places at the kerb that belong to somebody: bus stops, taxi ranks and ways in. */
    private kept: P[], private say: (text: string, seconds?: number) => void, private running: boolean) {
    const kit: [Unit['kind'], string, () => THREE.Mesh, number, { x: number; y: number; z: number; w: number }[], [number, number], Look[]][] = [
      ['truck', 'Fire engine', fireEngine, 3, [{ x: 0, y: 2.7, z: 1.9, w: 1.7 }, { x: 0, y: 2.0, z: -2.78, w: 1.7 }], [0x3b8cff, 0x3b8cff], [0, 3].map(n => staffLook({ shirt: 0x34404a, pants: 0x34404a, hat: 'cap', hatColor: 0xc8452f }, n + 1))],
      ['van', 'Ambulance', ambulance, 2.35, [{ x: 0, y: 2.14, z: 0.21, w: 1.4 }, { x: 0, y: 2.055, z: -1.64, w: 1.5 }], [0x3b8cff, 0xff4a38], [2, 5].map(n => staffLook({ shirt: 0x2f7f7a, pants: 0x2b4a4e, hat: 'none' }, n))],
      ['car', 'Patrol car', patrolCar, 2.1, [{ x: 0, y: 1.392, z: -0.2, w: 0.8 }], [0x3b8cff, 0x3b8cff], [4].map(n => staffLook({ shirt: 0x33506e, pants: 0x28323f, hat: 'cap', hatColor: 0x28384c }, n))],
    ];
    this.units = kit.map(([kind, name, make, length, spots, colors, crew], bay) => {
      const car = traffic.make(kind, [0xb8402f, 0xf0e6d4, 0x2f6f73][bay], plot.edge!, plot.dir, plot.gateOut(bay), length), lamps = beacons(spots, colors, this.still);
      for (const l of crew) l.apron = 0;
      car.role = 'rescue'; car.mesh = finished(crafted('body', () => unfurnished(make))); car.mesh.rotation.order = 'YXZ'; car.mesh.name = name; car.mesh.add(lamps.group);
      const u: Unit = { bay, kind, name, car, lamps, crew, shut: 0, state: 'home', s: 0, v: 0, stop: 0, stuck: 0, off: { x: 0, z: 0 }, rest: 0, out: 0 }; this.settle(u); return u;
    });
    // The doors, and the name over them.
    const frame = plot.place.frame(), door = new Builder(); shutter(door); const g = door.geometry();
    for (const x of plot.bays) { const m = new THREE.Mesh(g, carMesh(0x2f6f73).material); m.position.set(x, 0, plot.face - 0.36); m.visible = false; this.doors.push(m); frame.add(m); }
    const mid = (HALL.x0 + HALL.x1) / 2; for (const [t, high, y, wide] of [['VALLEY RESCUE', 0.5, HALL.top + 0.03, 9]] as const) { const m = new THREE.Mesh(lettering(t, { high, wide, color: 0xfff0cf, side: 0x8a5a2f, face: 'serif', deep: 0.12 }).geo, letterMaterial); m.position.set(mid, y - 0.12, plot.face - 0.05); frame.add(m); }
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.9, 10, 1).translate(0.75, 0, 0), new THREE.MeshLambertMaterial({ color: 0x2f6f73, side: THREE.DoubleSide })); flag.position.set(9.7, 5.8, 0.6); flag.name = 'rescue-flag'; frame.add(flag); this.flag = flag;
    this.group.add(frame);
  }
  private flag: THREE.Mesh;
  private rng = Math.random;
  /** Stand it in its bay, engine off. */
  private settle(u: Unit) {
    const { car } = u, p = this.plot.place.toWorld({ x: this.plot.bays[u.bay], z: this.plot.deep });
    Object.assign(car, { off: true, siren: false, v: 0, goal: undefined, errand: undefined, halt: undefined, halted: false, pulling: false, shift: 0, aim: 0, slew: 0, turn: undefined, waited: 0, blink: 0, brake: false });
    u.state = 'home'; u.call = undefined; u.track = undefined; u.rest = 30; u.v = 0; this.traffic.park(car); if (car.mesh && !car.mesh.parent) this.traffic.wearing(car); this.traffic.pose(car, p.x, p.z, this.plot.place.turn, 0);
  }
  /** A stretch of kerb with nothing on it, close to where the player is more often than not. */
  private place(kind: Unit['kind']): Call | undefined {
    const e0 = this.plot.edge!, near = this.rng() < 0.65;
    for (let n = 0; n < 40; n++) {
      const e = this.net.edges[Math.floor(this.rng() * this.net.edges.length)], dir: 1 | -1 = this.rng() < 0.5 ? 1 : -1;
      if (e.foot || e.kind === 'lane' || e.kind === 'road' || e === e0 || e.t1 - e.t0 < 40) continue;
      const s = e.t0 + 17 + this.rng() * (e.t1 - e.t0 - 34); if (e.span && s > e.span.s0 - 12 && s < e.span.s1 + 12) continue;
      const out = -dir * (e.hw + 0.9), at = this.net.frame(e, s + dir * 3.4, out), p = this.player;
      const d = Math.hypot(at.x - p.x, at.z - p.z); if (near && n < 32 ? d < 14 || d > 95 : d > 330) continue;
      if (this.kept.some(q => Math.hypot(q.x - at.x, q.z - at.z) < 17)) continue;
      if (this.traffic.between(e0, this.plot.dir, this.plot.gateOut(0), { key: `call ${e.key} ${dir} ${Math.round(s)}`, edge: e, dir, gate: () => s }) > 520) continue;
      const door = this.net.frame(e, s + dir * (kind === 'car' ? 0.2 : kind === 'van' ? 1.1 : 1.9), -dir * (e.hw + 0.35)), text = CALLS[kind].filter(t => !this.dark || !/sun|kite|ducks/.test(t));
      return { edge: e, dir, s, text: text[Math.floor(this.rng() * text.length)], caller: randomLook(), there: false, done: 0, ry: Math.atan2(-dir * at.tx, -dir * at.tz), at, door };
    }
    return undefined;
  }
  /** Send one out. Given a kind, that one; for the checks and for whoever rings. */
  send(kind?: Unit['kind']) {
    // One at a time on the forecourt.
    if (this.units.some(o => MOVING.has(o.state))) return undefined;
    const u = this.units.filter(o => o.state === 'home' && (!kind || o.kind === kind)).sort((a, b) => a.out - b.out || this.rng() - 0.5)[0], call = u && this.place(u.kind);
    if (!u || !call) return undefined;
    u.call = call; u.out++; u.car.off = false; u.car.siren = true; u.state = 'turnout';
    u.track = new Track(this.plot.out(u.bay).map(p => this.plot.place.toWorld(p))); u.s = 0; u.v = 0; u.stuck = 0; u.off = { x: 0, z: 0 };
    let hold = 0; while (hold < u.track.long && this.plot.place.toLocal(u.track.point(hold)).z + u.car.length < this.plot.setback - 0.2) hold += 0.1; u.stop = hold; return u;
  }
  private blocked(u: Unit, x: number, z: number, rot: number) {
    const p = this.player, { car } = u, me = solid(x, z, car.box.hw, car.length, rot), dx = p.x - x, dz = p.z - z;
    if (!p.carSeat && Math.abs(dx * me.c - dz * me.s) < me.hw + 0.5 && Math.abs(dx * me.s + dz * me.c) < me.hd + 0.6) return true;
    const met = (o: Solid) => o !== car.box && overlap(me, o, 0.05) && !(overlap(car.box, o, 0.05) && Math.hypot(x - o.x, z - o.z) > Math.hypot(car.x - o.x, car.z - o.z) + 1e-4);
    return this.traffic.boxes(x, z, 10).some(met) || this.others(x, z, 10).some(met);
  }
  /** Follow the line it is on. True once it has come to the end. */
  private follow(u: Unit, dt: number, top: number) {
    const { car } = u, t = u.track!, left = u.stop - u.s, back = u.state === 'reverse', dir = back ? -1 : 1; if (left < 0.05) { u.v = 0; return true; }
    const look = t.heading(Math.min(t.long, u.s + 1.8)), bend = Math.abs(Math.atan2(Math.sin(look - t.heading(u.s)), Math.cos(look - t.heading(u.s)))), end = u.state === 'pull' ? 9 : 1.3;
    if (u.state === 'pull') top = Math.min(top, this.traffic.pace(car.x, car.z, car.rot, car.length));
    const want = Math.min(top - top * 0.45 * Math.min(1, bend / 0.6), Math.sqrt(2 * end * left) + 0.08), q = t.point(u.s + Math.max(0.03, u.v * dt)), rot = t.heading(u.s) + (back ? Math.PI : 0);
    if (this.blocked(u, q.x + Math.sin(rot) * 0.6 * dir, q.z + Math.cos(rot) * 0.6 * dir, rot)) {
      u.v = Math.max(0, u.v - 9 * dt); u.stuck += dt; car.brake = true;
      if (u.v < 0.3) { u.v = car.v = 0; return false; }
    } else { u.stuck = 0; const k = want - u.v; car.brake = k < -0.3; u.v += Math.max(-4 * dt, Math.min(1.9 * dt, k)); }
    u.s = Math.min(u.stop, u.s + u.v * dt); u.off.x *= Math.exp(-dt * 1.6); u.off.z *= Math.exp(-dt * 1.6);
    const p = t.point(u.s), h = t.heading(u.s) + (back ? Math.PI : 0); car.v = u.v;
    this.traffic.pose(car, p.x + u.off.x, p.z + u.off.z, car.rot + Math.atan2(Math.sin(h - car.rot), Math.cos(h - car.rot)) * Math.min(1, dt * 9), dt); return false;
  }
  /** On its way to the call: stop at the kerb there until the crew are done. */
  private attend(u: Unit) {
    const c = u.call!, q: Goal = { key: `call ${c.edge.key} ${c.dir} ${Math.round(c.s)}`, edge: c.edge, dir: c.dir, gate: () => c.s };
    u.car.siren = true; u.state = 'going';
    u.car.halt = { edge: c.edge, dir: c.dir, at: c.s, missed: () => this.homeward(u), gone: () => this.homeward(u), wait: (_, dt) => {
      if (!c.there) { c.there = true; this.answered++; u.state = 'busy'; u.car.siren = false; if (Math.hypot(c.at.x - this.player.x, c.at.z - this.player.z) < 45) this.say(`${u.name}: ${c.text[0].toLowerCase()}${c.text.slice(1)}`, 4); }
      return (c.done += dt) > STAY; } };
    this.traffic.steer(u.car, q);
  }
  private homeward(u: Unit) {
    const { car } = u, { plot } = this; u.state = 'back'; car.siren = false; car.halt = undefined;
    car.errand = { key: `rescue ${u.bay}`, edge: plot.edge!, dir: plot.dir, gate: () => plot.gateIn(u.bay), kind: u.kind,
      ready: () => !this.units.some(o => o !== u && MOVING.has(o.state)),
      arrive: () => {
        u.track = new Track(plot.in(u.bay).map(p => plot.place.toWorld(p))); const a = u.track.point(0); u.off = { x: car.x - a.x, z: car.z - a.z }; car.goal = undefined; car.shift = 0;
        u.s = 0; u.v = car.v; u.stop = u.track.long; u.stuck = 0; u.state = 'in'; u.call = undefined; this.traffic.park(car); this.traffic.wearing(car);
      } };
    this.traffic.steer(car, { key: car.errand.key, edge: plot.edge!, dir: plot.dir, gate: car.errand.gate });
  }
  /** The player has taken it out of the yard. Another stands in its bay once nobody is looking. */
  lend(car: Car) {
    const u = this.units.find(u => u.car === car); if (!u) return;
    this.merge.release(car.mesh!); this.traffic.unpark(car); car.mesh!.removeFromParent(); car.siren = false; u.state = 'lent'; u.rest = 40; u.call = u.track = undefined;
  }
  private dark = false;
  update(dt: number, time: number, night: number) {
    this.dark = night > 0.4;
    if (this.running && (this.next -= dt) < 0) this.next = this.units.filter(u => u.state !== 'home').length < 2 && this.units.some(u => u.state === 'home' && u.rest <= 0) && this.send() ? 70 + this.rng() * 90 : 6;
    for (const u of this.units) {
      const { car } = u, { plot } = this;
      if (u.state === 'lent') { const p = plot.place.toWorld({ x: plot.bays[u.bay], z: plot.deep }); if ((u.rest -= dt) < 0 && this.traffic.hidden(p.x, p.z) && !this.others(p.x, p.z, 4).length) this.settle(u); continue; }
      if (u.state === 'home') u.rest -= dt;
      else if (u.state === 'turnout') { car.blink = 0; if (this.follow(u, dt, 2.6)) { u.state = 'merge'; car.v = 0; } }
      else if (u.state === 'merge') {
        if (this.merge.claim(car.mesh!, u.kind, car.x, car.z, car.rot, u.track!.rest(u.s), dt, { edge: plot.edge!, dir: plot.dir }, plot.gateOut(u.bay) - plot.dir * 7, plot.gateOut(u.bay))) { u.state = 'pull'; u.stop = u.track!.long; }
      } else if (u.state === 'pull') {
        if (this.follow(u, dt, 4)) { this.merge.release(car.mesh!); this.traffic.unpark(car); this.traffic.enter(car, plot.edge!, plot.dir, plot.gateOut(u.bay), car.x, car.z, car.rot, 3); this.attend(u); }
        else if (u.stuck > 3 && plot.place.toLocal(car).z < plot.setback + 0.5) { this.merge.release(car.mesh!); u.state = 'merge'; u.stop = u.s; u.stuck = 0; u.v = car.v = 0; }
      } else if (u.state === 'in') { car.blink = u.track!.veer(0, 9); if (this.follow(u, dt, 3.2)) { u.track = new Track(plot.back(u.bay).map(p => plot.place.toWorld(p))); u.s = 0; u.stop = u.track.long; u.state = 'reverse'; u.off = { x: 0, z: 0 }; } }
      else if (u.state === 'reverse') { car.blink = time % 0.9 < 0.45 ? -1 : 1; if (this.follow(u, dt, 1.5)) { this.traffic.unpark(car); this.settle(u); } }
      else {
        // Passed the gate because somebody else was in the way there: round again.
        if (u.state === 'back' && !car.errand) this.homeward(u);
        // Held up for minutes where nobody can see it: it is home already.
        const b = plot.place.toWorld({ x: plot.bays[u.bay], z: plot.deep });
        if (car.waited > 50 && this.traffic.hidden(car.x, car.z) && this.traffic.hidden(b.x, b.z)) { this.traffic.drop(car); this.settle(u); }
      }
      // Shut in on the way back to its bay with nobody about: it is home already.
      if (MOVING.has(u.state) && u.stuck > 40 && u.state !== 'turnout' && this.traffic.hidden(car.x, car.z)) { this.merge.release(car.mesh!); this.traffic.unpark(car); this.settle(u); }
      u.lamps.set(!!car.siren || u.state === 'busy', time, night);
      const shut = u.state === 'home' || MOVING.has(u.state) ? 0 : 1; u.shut += Math.max(-dt * 0.5, Math.min(dt * 0.3, shut - u.shut));
      const door = this.doors[u.bay]; door.visible = u.shut > 0.01; door.scale.y = Math.max(0.01, u.shut); door.position.y = HALL.tall * (1 - u.shut);
    }
    const a = this.flag.geometry.getAttribute('position') as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) { const x = a.getX(i); a.setZ(i, Math.sin(time * 2.6 - x * 3.2) * 0.12 * x); } a.needsUpdate = true;
  }
  /** What can be heard of a call from here: how loud, and whether it is coming closer. */
  heard(x: number, z: number) {
    let loud = 0, coming = false; for (const { car } of this.units) if (car.siren) { const d = Math.hypot(car.x - x, car.z - z), v = 0.42 * Math.max(0, 1 - d / 85) ** 2; if (v > loud) { loud = v; coming = (x - car.x) * Math.sin(car.rot) + (z - car.z) * Math.cos(car.rot) > 0; } }
    return { loud, coming };
  }
  draw(chars: CharacterRenderer, time: number, wet: boolean) {
    const idle: Pose = { phase: time * 1.7, stride: 0, carrying: false, sitting: false, hop: 0, lookAround: 0.35 * Math.sin(time * 0.5), umbrella: false };
    for (const u of this.units) {
      const c = u.call; if (!c || (u.state !== 'going' && u.state !== 'busy') || Math.hypot(c.at.x - this.player.x, c.at.z - this.player.z) > NEAR) continue;
      const t = c.there ? c.done : 0, walk = Math.min(1, Math.max(0, (t - 0.8) / 2.6)), home = Math.min(1, Math.max(0, (t - STAY + 3.4) / 2.6)), k = walk - home, move = (walk > 0 && walk < 1) || (home > 0 && home < 1);
      // Whoever called waves until help is there, and again when it leaves.
      const back = { x: Math.sin(c.ry), z: Math.cos(c.ry) };
      chars.draw(c.at.x, this.ground(c.at.x, c.at.z), c.at.z, c.ry, c.caller, { ...idle, umbrella: wet && walk > 0.9 && !home, wave: !c.there || home > 0.2 ? 1 : undefined, hop: 0 });
      if (t < 0.8 || t > STAY - 0.8) continue;
      for (const [i, look] of u.crew.entries()) {
        const side = i ? 0.42 : -0.42, goal = { x: c.at.x + back.x * 1.15 + back.z * side, z: c.at.z + back.z * 1.15 - back.x * side }, from = { x: c.door.x - back.x * i * 0.7, z: c.door.z - back.z * i * 0.7 };
        const x = from.x + (goal.x - from.x) * k, z = from.z + (goal.z - from.z) * k, way = Math.atan2(goal.x - from.x, goal.z - from.z) + (home > 0 ? Math.PI : 0), ry = move ? way : c.ry + Math.PI + side * 0.35;
        chars.draw(x, this.ground(x, z), z, ry, look, { ...idle, phase: move ? time * 8 + i * 2 : time * 1.7 + i, stride: move ? 0.8 : 0, deed: move ? undefined : i ? 'note' : turnOf(HELPING, time, 2, 5) });
      }
    }
  }
  /** For the checks: what each one is doing. */
  get state() { return this.units.map(u => ({ kind: u.kind, state: u.state, stuck: u.stuck, waited: u.car.waited, x: u.car.x, z: u.car.z, edge: u.car.edge?.key, out: u.out })); }
}

/** Put the station up on its plot. */
export function rescueStation(t: Town, plot: RescuePlot, statics: Builder, glow: Builder) {
  const { place, floor, rect: r, face } = plot, at = (x: number, z: number, ry: number, f: (b: Builder, lit: Builder) => void, y = plot.surface(x, z) - 0.02) => { const w = place.toWorld({ x, z }); for (const b of [statics, glow]) b.push(w.x, y, w.z, place.turn + ry); f(statics, glow); statics.pop(); glow.pop(); };
  const block = (x0: number, x1: number, z0: number, z1: number) => { const w = place.toWorld({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 }); t.solids.add(solid(w.x, w.z, (x1 - x0) / 2, (z1 - z0) / 2, place.turn, true)); };
  const back = r.z0 + 0.3; at(0, 0, 0, (b, lit) => station(b, lit, plot.bays, face, back), floor);
  block(HALL.x0, HALL.x1, back, face + 0.05); block(HALL.x1, 9.5, back, face + 0.9);
  at((plot.bays[0] + plot.bays[2]) / 2, (face + 0.5) / 2 + 0.1, 0, b => keepClear(b, 11.8, 2.6), floor + 0.002);
  at(9.7, 0.6, 0, flagpole); block(9.5, 9.9, 0.4, 0.8); at(-9.4, 1.2, 0, hydrant); block(-9.6, -9.2, 1, 1.4);
  for (const [x, z] of [[-9.3, face - 1.4], [-9.3, face - 4.2], [-9.3, face - 7]]) { at(x, z, 0, b => { for (let i = 0; i < 4; i++) b.sphere(0.55, [0x5d8250, 0x6d9159, 0x7c9d5d][i % 3], 0.25 * Math.sin(i * 2.1), 0.3 + 0.12 * (i % 2), -0.8 + i * 0.52, { seg: 8, rings: 6, sy: 0.85 }); }); block(x - 0.6, x + 0.6, z - 1.2, z + 1.2); }
  for (const x of plot.bays) { const w = place.toWorld({ x, z: face + 0.6 }); t.night.fixture(w.x, floor + 3.3, w.z, 0.2, 0xffd79a, 4.6, 0.8); }
}

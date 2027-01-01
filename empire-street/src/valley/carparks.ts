// Public car parks. The city's own cars turn in off the road, take a free bay, and stand there while the
// driver walks off; later the driver comes back, the car backs out and joins the traffic again.

import type { Builder } from '../gfx/builder';
import { randomLook, type CharacterRenderer, type Look } from '../gfx/characters';
import type { Player } from '../world/actors';
import { pavement, type Merge } from './access';
import type { CarPark } from './lots';
import type { Network } from './network';
import { low, overlap, solid, type Solid } from './solids';
import type { Town } from './town';
import type { Car, Errand, Traffic } from './traffic';
import { strollingDeed } from '../gfx/people/deeds';

type P = { x: number; z: number };
const TAU = Math.PI * 2;
/** How far a driver is seen walking, and how far off anybody notices. */
const WALK = 24, NEAR = 85;
const COLORS = [0x3f6f86, 0xb5533f, 0xd8c08a, 0x5f7f58, 0x7a4a55, 0xe0dccf, 0x44525c, 0xc9883f];

/** A line to drive or walk along, by distance. */
export class Track {
  private at: number[] = [0]; readonly long: number;
  constructor(readonly points: P[]) { let n = 0; for (let i = 1; i < points.length; i++) this.at.push(n += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z)); this.long = n; }
  point(d: number): P {
    const { at, points: p } = this; let i = 1; while (i < p.length - 1 && at[i] < d) i++;
    const u = Math.max(0, Math.min(1, (d - at[i - 1]) / Math.max(1e-6, at[i] - at[i - 1]))); return { x: p[i - 1].x + (p[i].x - p[i - 1].x) * u, z: p[i - 1].z + (p[i].z - p[i - 1].z) * u };
  }
  heading(d: number, reach = 0.7) { const a = this.point(Math.max(0, d - reach)), b = this.point(Math.min(this.long, d + reach)); return Math.atan2(b.x - a.x, b.z - a.z); }
  /** Which way it bends between two points, as an indicator shows it: 1 to the left, -1 to the right, 0 straight on. */
  veer(a: number, b: number): -1 | 0 | 1 { const d = this.heading(Math.min(this.long, b)) - this.heading(Math.max(0, a)), t = Math.atan2(Math.sin(d), Math.cos(d)); return t > 0.3 ? 1 : t < -0.3 ? -1 : 0; }
  /** What is still ahead, for keeping the road clear. */
  rest(d: number) { const out: number[] = []; for (let s = d + 1; s < this.long; s += 1) { const q = this.point(s); out.push(q.x, q.z); } const e = this.points[this.points.length - 1]; out.push(e.x, e.z); return out; }
}

interface Bay { index: number; car?: Car; due?: Car; rest: number; owner?: Look; walk?: { track: Track; run: number; home: boolean } }
interface Mover { bay: Bay; car: Car; way: 'in' | 'back' | 'out' | 'merge' | 'pull'; track: Track; s: number; v: number; stop: number; stuck: number; off: P; gate?: number }
interface Yard { park: CarPark; bays: Bay[]; mover?: Mover }

export class CarParks {
  private yards: Yard[]; private last = new Map<Car, Yard>();
  constructor(private player: Player, private net: Network, private traffic: Traffic, parks: CarPark[], private merge: Merge,
    /** Everything else on wheels round a point: the shops' vehicles and the player's own cars. */
    private others: (x: number, z: number, r: number) => Solid[], private ground: (x: number, z: number) => number, private running: boolean) {
    this.yards = parks.map((park, n) => {
      const bays: Bay[] = park.bays.map((_, index) => ({ index, rest: 0 })), yard = { park, bays };
      const full = (i: number) => i < bays.length && (i * 2 + n) % 3 !== 1;
      for (const [i, b] of bays.entries()) if (full(i)) {
        const e = park.edge!, long = (i + n) % 5 === 4 && !full(i + 1), car = traffic.make(long ? 'pickup' : 'car', COLORS[(n * 3 + i) % COLORS.length], e, park.dir, park.gateOut, long ? 2.2 : 1.86);
        if (!long) traffic.restyle(car);
        const p = park.place.toWorld({ x: park.bays[i], z: park.stand(car.length) });
        car.off = true; car.v = 0; b.car = car; b.owner = randomLook(); b.rest = 14 + Math.random() * 90; traffic.park(car); traffic.pose(car, p.x, p.z, park.place.turn + Math.PI, 0);
      }
      return yard;
    });
    if (running) traffic.parking = car => this.reserve(car);
  }
  /** Bays nobody stands in, the player's own cars included. */
  private free(y: Yard, car?: Car) {
    return y.bays.filter(b => {
      if (b.car || (b.due && b.due !== car)) return false;
      // A pickup needs the bay on its open side empty to swing round in.
      const after = y.bays[b.index + 1], before = y.bays[b.index - 1], long = (c?: Car) => !!c && c.length > 2;
      if ((long(car) && after && (after.car || after.due)) || long(before?.car) || long(before?.due)) return false;
      const c = y.park.place.toWorld({ x: y.park.bays[b.index], z: y.park.deep }), box = solid(c.x, c.z, 1.1, 2.3, y.park.place.turn);
      return !this.others(c.x, c.z, 6).some(o => overlap(o, box)) && !(Math.hypot(this.player.x - c.x, this.player.z - c.z) < 2.6);
    });
  }
  /** A car on the road would like to park. */
  private reserve(car: Car): Errand | undefined {
    if (this.yards.reduce((n, y) => n + y.bays.filter(b => b.due).length, 0) >= 5) return undefined;
    const open = this.yards.filter(y => y !== this.last.get(car) && y.bays.filter(b => b.due).length < 2 && this.free(y, car).length > 1), y = open[Math.floor(Math.random() * open.length)];
    if (!y) return undefined;
    const { park } = y, bay = this.free(y, car)[0]; bay.due = car;
    return {
      key: park.id, edge: park.edge!, dir: park.dir, gate: () => park.gateIn, kind: 'car',
      ready: () => { const at = this.free(y, car), ok = !y.mover && !this.afoot(y) && at.length > 0 && this.open(y); for (const b of y.bays) if (b.due === car) b.due = undefined; if (ok) at[Math.floor(at.length / 2)].due = car; return ok; },
      arrive: () => {
        const b = y.bays.find(o => o.due === car)!, track = new Track([...park.way.in.slice(0, -1), ...park.into(b.index, car.length)].map(p => park.place.toWorld(p))), a = track.point(0);
        b.due = undefined; b.car = car; b.owner = randomLook(); car.off = false; car.goal = undefined; car.shift = 0;
        this.traffic.park(car); y.mover = { bay: b, car, way: 'in', track, s: 0, v: car.v, stop: track.long, stuck: 0, off: { x: car.x - a.x, z: car.z - a.z } };
      },
    };
  }
  /** Hand over the one the player is getting into. */
  release(car: Car) {
    for (const y of this.yards) for (const b of y.bays) if (b.car === car) {
      if (y.mover?.car === car) y.mover = undefined;
      this.merge.release(car.mesh!); this.traffic.unpark(car); b.car = b.walk = undefined; b.rest = 0;
      Object.assign(car, { off: false, goal: undefined }); this.traffic.whisk(car); return true;
    }
    return false;
  }
  /** Nothing left standing across the way in. */
  private open(y: Yard) {
    const track = new Track(y.park.way.in.map(p => y.park.place.toWorld(p)));
    for (let s = 1; s < track.long; s += 1.2) { const q = track.point(s), me = solid(q.x, q.z, 1.08, 0.7, track.heading(s)); if (this.others(q.x, q.z, 5).some(o => overlap(o, me))) return false; }
    return true;
  }
  /** Somebody is walking between the cars. */
  private afoot(y: Yard) { return y.bays.some(b => b.walk && this.inside(y, b.walk)); }
  private inside(y: Yard, w: NonNullable<Bay['walk']>) { return y.park.distance(w.track.point(w.run).x, w.track.point(w.run).z) < -0.4; }

  private leave(y: Yard, b: Bay) {
    const { park } = y, line = park.into(b.index, b.car!.length).reverse(), end = line[line.length - 1]; line.push({ x: end.x - 0.4, z: end.z });
    const track = new Track(line.map(p => park.place.toWorld(p))), car = b.car!;
    car.off = false; y.mover = { bay: b, car, way: 'back', track, s: 0, v: 0, stop: track.long, stuck: 0, off: { x: 0, z: 0 } };
  }
  private drive(y: Yard, dt: number) {
    const m = y.mover!, { car, bay } = m, { park } = y, e = park.edge!, left = m.stop - m.s;
    if (left < 0.05) {
      m.v = 0;
      if (m.way === 'in') { car.off = true; car.v = 0; bay.rest = 40 + Math.random() * 110; this.away(y, bay); y.mover = undefined; return; }
      if (m.way === 'back') {
        const from = park.into(bay.index)[0], last = park.way.out[0], track = new Track([{ x: from.x - 0.4, z: from.z }, ...(last.x - from.x > 0.5 ? [from] : []), ...park.way.out].map(p => park.place.toWorld(p)));
        let hold = 0; while (hold < track.long && park.place.toLocal(track.point(hold)).z < park.setback - 1.35) hold += 0.2;
        Object.assign(m, { way: 'out', track, s: 0, stop: hold }); return;
      }
      if (m.way === 'out') { m.way = 'merge'; car.v = 0; return; }
      if (m.way === 'merge') {
        // Better to wait at the gate than half way across the lane, though not for ever.
        m.gate = (m.gate ?? 0) + dt; if (m.gate < 25 && !this.traffic.claims.get(car.mesh!)?.moving && !this.traffic.roomy(e, park.dir, park.gateOut, car.length)) return;
        if (this.merge.claim(car.mesh!, car.kind, car.x, car.z, car.rot, m.track.rest(m.s), dt, { edge: e, dir: park.dir }, park.gateOut - park.dir * 7, park.gateOut)) { m.way = 'pull'; m.stop = m.track.long; }
        return;
      }
      this.merge.release(car.mesh!); this.traffic.unpark(car); bay.car = undefined; y.mover = undefined; this.last.set(car, y); car.goal = undefined;
      this.traffic.enter(car, e, park.dir, park.gateOut, car.x, car.z, car.rot, 3); return;
    }
    const back = m.way === 'back', look = m.track.heading(Math.min(m.track.long, m.s + 1.6)), bend = Math.abs(Math.atan2(Math.sin(look - m.track.heading(m.s)), Math.cos(look - m.track.heading(m.s))));
    const want = Math.min(back ? 1.5 : m.way === 'pull' ? Math.min(3.6, this.traffic.pace(car.x, car.z, car.rot, car.length)) : 3.4 - 2 * Math.min(1, bend / 0.6), Math.sqrt(2 * (m.way === 'pull' ? 9 : 1.4) * left) + 0.08);
    const next = m.track.point(m.s + Math.max(0.02, m.v * dt)), rot = m.track.heading(m.s) + (back ? Math.PI : 0), dir = back ? -1 : 1;
    // After a few seconds it squeezes by with a hand's breadth less to spare.
    if (this.blocked(y, car, next.x + Math.sin(rot) * 0.5 * dir, next.z + Math.cos(rot) * 0.5 * dir, rot, m.way === 'pull' || m.stuck > 6)) {
      m.v = Math.max(0, m.v - 9 * dt); m.stuck += dt; car.brake = true;
      // Someone in the way before it is out on the road: let the traffic go by meanwhile.
      if (m.way === 'pull' && m.stuck > 2.5 && park.place.toLocal(car).z < park.setback + 0.7) { this.merge.release(car.mesh!); m.way = 'merge'; m.stop = m.s; m.stuck = 0; m.v = car.v = 0; return; }
      // Out on the road and nose to nose with somebody: it joins the traffic where it stands, which knows how to shuffle free.
      if (m.way === 'pull' && m.stuck > 10 && park.place.toLocal(car).z > park.setback + 0.7) {
        this.merge.release(car.mesh!); this.traffic.unpark(car); bay.car = undefined; y.mover = undefined; this.last.set(car, y); car.goal = undefined;
        this.traffic.enter(car, e, park.dir, park.along(park.place.toLocal(car).x), car.x, car.z, car.rot, 0); return;
      }
      // The way in is shut after all: give the bay up and drive on.
      if (m.way === 'in' && m.stuck > 5 && park.place.toLocal(car).z > park.setback + 1.6) {
        this.traffic.unpark(car); bay.car = undefined; y.mover = undefined; this.last.set(car, y); car.goal = undefined;
        this.traffic.enter(car, e, park.dir, park.along(park.place.toLocal(car).x) + park.dir * 0.4, car.x, car.z, car.rot, 0.5); return;
      }
      if (m.stuck > 40 && this.traffic.hidden(car.x, car.z)) {
        // Out of sight it is simply there; left standing in the lane it would shut the car park for good.
        m.s = m.stop - 0.04; m.stuck = 0; m.off.x = m.off.z = 0; const end = m.track.point(m.s); this.traffic.pose(car, end.x, end.z, m.track.heading(m.s) + (back ? Math.PI : 0), dt);
      }
      if (m.v < 0.3) { m.v = car.v = 0; return; }
    } else { m.stuck = 0; const k = want - m.v; car.brake = k < -0.3; m.v += Math.max(-4 * dt, Math.min(1.7 * dt, k)); }
    m.s = Math.min(m.stop, m.s + m.v * dt); m.off.x *= Math.exp(-dt * 1.6); m.off.z *= Math.exp(-dt * 1.6);
    const q = m.track.point(m.s), h = m.track.heading(m.s) + (back ? Math.PI : 0), turn = Math.atan2(Math.sin(h - car.rot), Math.cos(h - car.rot));
    car.v = m.v; car.blink = m.way === 'in' ? m.s < 9 ? m.track.veer(0, 9) : 0 : (m.way === 'out' || m.way === 'pull') && m.s > m.track.long - 9 ? m.track.veer(m.track.long - 9, m.track.long) : 0;
    this.traffic.pose(car, q.x + m.off.x, q.z + m.off.z, car.rot + turn * Math.min(1, dt * 9), dt);
  }
  private blocked(y: Yard, car: Car, x: number, z: number, rot: number, claimed: boolean) {
    const p = this.player, me = solid(x, z, car.box.hw - (claimed ? 0.1 : 0), car.length - (claimed ? 0.1 : 0), rot), near = (q: P, r: number) => { const dx = q.x - x, dz = q.z - z; return Math.abs(dx * me.c - dz * me.s) < me.hw + r && Math.abs(dx * me.s + dz * me.c) < me.hd + r; };
    if (!p.carSeat && near(p, 0.5)) return true;
    for (const b of y.bays) if (b.walk && near(b.walk.track.point(b.walk.run), 0.35)) return true;
    // Two that have come to touch may still draw apart.
    const met = (o: Solid) => o !== car.box && overlap(me, o, claimed ? 0 : 0.12) && !(overlap(car.box, o, claimed ? 0 : 0.12) && Math.hypot(x - o.x, z - o.z) > Math.hypot(car.x - o.x, car.z - o.z) + 1e-4);
    return this.traffic.boxes(x, z, 9).some(met) || this.others(x, z, 9).some(met);
  }

  /** The driver's way between the car and the pavement, and on along it. */
  private steps(y: Yard, b: Bay): Track {
    const { park } = y, x = park.bays[b.index] + 1.34, at = (x: number, z: number) => park.place.toWorld({ x, z }), dir: 1 | -1 = Math.random() < 0.5 ? 1 : -1;
    return new Track([at(x, park.deep + 0.2), at(x, -2.6), at(park.gap, 0.2), at(park.gap, park.setback + 0.9), ...pavement(this.net, park.edge!, -park.dir as 1 | -1, park.along(park.gap) + dir * 1.6, dir, WALK)]);
  }
  private away(y: Yard, b: Bay) { if (Math.hypot(y.park.x - this.player.x, y.park.z - this.player.z) < NEAR) b.walk = { track: this.steps(y, b), run: 0, home: false }; }

  update(dt: number) {
    for (const y of this.yards) {
      if (y.mover) this.drive(y, dt);
      for (const b of y.bays) {
        if (b.due && !b.due.errand) b.due = undefined;
        if (b.walk) { b.walk.run += dt * 1.35; if (b.walk.run >= b.walk.track.long) { if (b.walk.home) b.rest = -100; b.walk = undefined; } continue; }
        if (!b.car || !b.car.off || !this.running) continue;
        if (b.rest > 0) { b.rest -= dt; continue; }
        // The owner walks back first, if there is anybody about to see it.
        if (b.rest > -50) {
          if (Math.hypot(y.park.x - this.player.x, y.park.z - this.player.z) > NEAR) { b.rest = -100; continue; }
          b.walk = { track: new Track([...this.steps(y, b).points].reverse()), run: 0, home: true }; continue;
        }
        const coming = y.bays.some(o => o.due && o.due.edge === y.park.edge && o.due.dir === y.park.dir && (y.park.gateIn - o.due.s) * y.park.dir < 45);
        if (!y.mover && !coming && !this.afoot(y)) this.leave(y, b);
      }
    }
  }

  draw(chars: CharacterRenderer, time: number, wet: boolean) {
    for (const y of this.yards) for (const b of y.bays) {
      if (!b.walk || !b.owner || Math.hypot(y.park.x - this.player.x, y.park.z - this.player.z) > NEAR + 20) continue;
      const { track, run } = b.walk, q = track.point(run);
      chars.draw(q.x, this.ground(q.x, q.z), q.z, track.heading(run, 0.35), b.owner, { phase: time * 8.4 + b.index, stride: 0.85, carrying: false, sitting: false, hop: 0, lookAround: 0.3 * Math.sin(time * 0.4 + b.index), umbrella: wet, deed: strollingDeed((b.index * 0.37) % 1) });
    }
  }
  /** For the checks: where everything is. */
  get state() { return this.yards.map(y => ({ id: y.park.id, taken: y.bays.filter(b => b.car).length, bays: y.bays.length, due: y.bays.filter(b => b.due).length, way: y.mover?.way, stuck: y.mover?.stuck ?? 0 })); }
}

// ---- what stands on them ---------------------------------------------------------------------------
const STONE = 0xb7ab98, WOOD = 0x8c5b38, IRON = 0x2f3a3c, WHITE = 0xf3ead6, BRICK = 0x9c5a44, BLUE = 0x2f5f86, LEAF = 0x5d8250;

function lampPost(b: Builder, lit: Builder) {
  b.cyl(0.09, 0.13, 0.3, IRON, 0, 0, 0, { seg: 10 }); b.cyl(0.045, 0.06, 3.1, IRON, 0, 0.25, 0, { seg: 8 }); b.box(0.06, 0.06, 0.7, IRON, 0, 3.24, 0.3); b.cone(0.26, 0.2, IRON, 0, 3.02, 0.6, { seg: 12 }); lit.sphere(0.11, 0xffe3a4, 0, 2.98, 0.6, { seg: 10, rings: 7 });
}
/** The blue sign with its white P, readable from both sides. */
function sign(b: Builder) {
  b.cyl(0.05, 0.06, 2.7, IRON, 0, 0, 0, { seg: 8 }); b.box(0.78, 0.86, 0.07, WHITE, 0, 2.2, 0, { r: 0.03 }); b.box(0.7, 0.78, 0.09, BLUE, 0, 2.24, 0, { r: 0.03 });
  for (const s of [-1, 1]) { const z = s * 0.052; b.box(0.095, 0.52, 0.02, WHITE, -0.12 * s, 2.37, z); b.torus(0.115, 0.047, WHITE, -0.02 * s, 2.72, z, { seg: 20, rings: 6, sz: 0.25 }); }
}
function ticket(b: Builder, lit: Builder) {
  b.box(0.42, 1.24, 0.32, 0x3f6b6a, 0, 0, 0, { r: 0.04 }); b.box(0.54, 0.07, 0.5, WOOD, 0, 1.255, 0.02, { rx: 0.16, r: 0.02 }); b.box(0.3, 0.3, 0.02, WHITE, 0, 0.82, 0.165); lit.box(0.22, 0.12, 0.012, 0xffe0a0, 0, 0.96, 0.18); b.box(0.16, 0.05, 0.04, IRON, 0, 0.62, 0.17);
}
/** The low edge along the front: brick with a coping, a clipped hedge, or posts and rope in the marram. */
function front(b: Builder, l: number, style: CarPark['style'], seed: number) {
  if (style === 'wall') { b.box(l, 0.5, 0.26, BRICK, 0, 0, 0, { r: 0.02 }); b.box(l + 0.08, 0.09, 0.36, STONE, 0, 0.5, 0, { r: 0.03 }); for (const s of [-1, 1]) { b.box(0.4, 0.72, 0.4, BRICK, s * (l / 2 - 0.1), 0, 0, { r: 0.02 }); b.box(0.5, 0.1, 0.5, STONE, s * (l / 2 - 0.1), 0.72, 0, { r: 0.03 }); b.sphere(0.24, LEAF, s * (l / 2 - 0.1), 0.95, 0, { seg: 9, rings: 6, sy: 0.8 }); } return; }
  if (style === 'hedge') { b.box(l, 0.16, 0.6, STONE, 0, 0, 0, { r: 0.04 }); for (let i = 0, n = Math.max(1, Math.round(l / 0.55)); i < n; i++) b.sphere(0.4, [LEAF, 0x6a8f58, 0x55784c][(i * 5 + seed) % 3], -l / 2 + 0.3 + i * (l - 0.6) / Math.max(1, n - 1), 0.42, 0, { seg: 9, rings: 6, sy: 0.82 + 0.08 * ((i * 7 + seed) % 3), sz: 0.78 }); return; }
  for (let i = 0, n = Math.max(1, Math.round(l / 1.5)); i <= n; i++) { const x = -l / 2 + 0.1 + i * (l - 0.2) / n; b.cyl(0.08, 0.1, 0.78, 0xa58a66, x, 0, 0, { seg: 8 }); b.cyl(0.085, 0.085, 0.04, WHITE, x, 0.62, 0, { seg: 8 }); }
  for (const y of [0.32, 0.56]) b.box(l - 0.2, 0.035, 0.035, 0xd9c7a0, 0, y, 0);
  for (let i = 0; i < l * 5; i++) { const u = (i * 0.618 + seed * 0.3) % 1, a = i * 2.4; b.cone(0.03, 0.32 + 0.22 * ((i * 7) % 5) / 5, [0x8f9a62, 0xa9a56c, 0x7d8c58][i % 3], -l / 2 + u * l, 0, 0.2 * Math.sin(a * 3), { rx: 0.25 * Math.sin(a), rz: 0.25 * Math.cos(a), seg: 4 }); }
}

export function carParks(t: Town, parks: CarPark[], statics: Builder, glow: Builder) {
  for (const [n, park] of parks.entries()) {
    const { place, floor, rect: r, bays, style } = park, turn = place.turn;
    const at = (x: number, z: number, ry: number, f: (b: Builder, lit: Builder) => void, y = park.surface(x, z) - 0.02) => { const w = place.toWorld({ x, z }); statics.push(w.x, y, w.z, turn + ry); glow.push(w.x, y, w.z, turn + ry); f(statics, glow); statics.pop(); glow.pop(); };
    const block = (x: number, z: number, hw: number, hd: number, tall = false, hop = false) => { const w = place.toWorld({ x, z }); const o = solid(w.x, w.z, hw, hd, turn, tall); t.solids.add(hop ? low(o) : o); };
    // Bays, an arrow along the aisle and a stop for the wheels.
    at(0, 0, 0, b => {
      for (let i = 0; i <= bays.length; i++) b.box(0.1, 0.03, 4.3, WHITE, (bays[i] ?? bays[bays.length - 1] + 2.7) - 1.35, -0.022, park.deep - 0.05);
      for (const [i, x] of bays.entries()) { b.box(1.7, 0.12, 0.17, STONE, x, 0, park.deep - 2.32, { r: 0.03 }); if (i % 2) b.fin([[-0.75, -0.07], [0.25, -0.07], [0.25, -0.24], [0.75, 0], [0.25, 0.24], [0.25, 0.07], [-0.75, 0.07]], 0.03, WHITE, x - 1.3, -0.007, -1.1, { rx: -Math.PI / 2 }); }
    }, floor);
    for (const [i, [a, c]] of park.wall.entries()) if (c - a > 0.8) { at((a + c) / 2, 0.75, 0, b => front(b, c - a, style, n + i)); block((a + c) / 2, 0.75, (c - a) / 2, 0.2, false, true); }
    // The back and the ends are planted; the hedge is what headlamps fall on.
    const back = (x: number, z: number, l: number, ry: number) => { at(x, z, ry, b => { if (style === 'wall') { b.box(l, 1.15, 0.28, BRICK, 0, -0.1, 0, { r: 0.02 }); b.box(l + 0.1, 0.1, 0.4, STONE, 0, 1.05, 0, { r: 0.03 }); } else if (style === 'dune') { for (let i = 0; i < l / 0.24; i++) b.box(0.17, 0.86 + 0.09 * ((i * 5 + n) % 4) / 4, 0.035, [0xb79f78, 0xa98f68, 0xc4ad86][(i * 7) % 3], -l / 2 + 0.12 + i * 0.24, 0, 0, { r: 0.01 }); for (const y of [0.24, 0.66]) b.box(l, 0.06, 0.05, 0x9a8060, 0, y, -0.04); } else for (let i = 0, k = Math.round(l / 0.75); i < k; i++) b.sphere(0.56, [LEAF, 0x6a8f58, 0x55784c, 0x719660][(i * 5 + n) % 4], -l / 2 + 0.4 + i * (l - 0.8) / (k - 1), 0.5, 0, { seg: 9, rings: 7, sy: 1.02 + 0.1 * ((i * 7 + n) % 3), sz: 0.72 }); }); block(x, z, ry ? 0.2 : l / 2, ry ? l / 2 : 0.2); };
    back(0, r.z0 + 0.42, r.x1 - r.x0 - 0.5, 0); for (const s of [-1, 1]) back(s * (r.x1 - 0.42), r.z0 + 2.95, 4.4, Math.PI / 2);
    // Two lamps between the cars and the hedge, the sign by the way in and the machine by the gap.
    for (const x of [bays[0] - 1.35, bays[bays.length - 1] + 1.35]) { at(x, r.z0 + 0.95, 0, lampPost); block(x, r.z0 + 0.95, 0.12, 0.12); const w = place.toWorld({ x, z: r.z0 + 1.55 }); t.night.fixture(w.x, floor + 2.95, w.z, 0.3, 0xffe0a0, 6, 0.9); }
    const post = park.gap - 1.1, edge = park.wall[0][0] + 0.45; at(edge, 1.12, 0.35, sign); block(edge, 1.12, 0.12, 0.12);
    at(post, 0.75, Math.PI, ticket); block(post, 0.75, 0.24, 0.2);
    if (style !== 'dune') { const x = r.x0 + 1.5, z = r.z0 + 1.7; at(x, z, 0, b => { b.box(1.5, 0.42, 1.5, style === 'wall' ? BRICK : STONE, 0, 0, 0, { r: 0.05 }); b.cyl(0.1, 0.15, 2.2, 0x6b4a35, 0, 0.3, 0, { seg: 8 }); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; b.sphere(0.72, [LEAF, 0x6d9159, 0x7c9d5d][i % 3], Math.cos(a) * 0.5, 2.6 + 0.35 * (i % 2), Math.sin(a) * 0.5, { seg: 9, rings: 7 }); } b.sphere(0.8, 0x7c9d5d, 0, 3.2, 0, { seg: 9, rings: 7 }); }); block(x, z, 0.78, 0.78, true); }
  }
}

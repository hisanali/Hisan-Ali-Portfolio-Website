// Cars that drive the same road graph as everyone else: on the left, one lane each way, slowing for
// bends, giving way at junctions and stopping for people. A car keeps its own trip for its whole
// life; those far from the camera go on driving without being drawn.

import * as THREE from 'three';
import { fleetMesh } from '../gfx/city-fleet';
import type { VehicleKind } from '../online/home-car';
import { CAR_COLORS } from '../gfx/models';
import { setCarSignals, vehicleLamps } from '../gfx/night';
import type { Arm, Edge, Junction, Network } from './network';
import type { Terrain } from './terrain';
import { overlap, solid, type Solid } from './solids';

/** A turn from the end of one lane to the start of the next. */
interface Turn { line: number[]; length: number; junction: Junction; from: Arm; to: Arm; bend: number }
export interface Car {
  id: number; kind: VehicleKind; color: number; mesh?: THREE.Mesh;
  edge: Edge; dir: 1 | -1; s: number; turn?: Turn; t: number; next: Turn;
  v: number; x: number; y: number; z: number; rot: number; pitch: number;
  waited: number; box: Solid; length: number; brake: boolean; blink: -1 | 0 | 1; moved: number; shift: number;
  /** At a junction with its way out clear, waiting for a turn. */
  asking: boolean;
}
export interface Obstacle { x: number; z: number; r: number }

const LONG: Record<string, number> = { car: 1.86, taxi: 1.86, van: 2.35, pickup: 2.2, bus: 2.75, truck: 3 };

export class Traffic {
  readonly group = new THREE.Group();
  cars: Car[] = [];
  private turns = new Map<string, Turn>();
  private hold = new Map<Junction, { car: Car; turn: Turn }[]>();
  private seed = 4242;
  /** Cars drawn inside this distance of the camera's subject. */
  view = 130;

  constructor(private net: Network, private terrain: Terrain, count: number, avoid: { x: number; z: number }) {
    const roads = net.edges.filter(e => !e.foot && e.t1 - e.t0 > 16), total = roads.reduce((n, e) => n + e.length, 0);
    const kinds: VehicleKind[] = ['car', 'taxi', 'car', 'van', 'car', 'pickup', 'bus', 'car', 'truck', 'car'];
    for (let i = 0; i < count; i++) {
      let at = (i + 0.5) / count * total, e = roads[0];
      for (const q of roads) { e = q; if (at < q.length) break; at -= q.length; }
      const s = Math.min(e.t1 - 7, Math.max(e.t0 + 7, at)), dir: 1 | -1 = this.random() < 0.5 ? 1 : -1;
      const kind = kinds[i % kinds.length], p = net.frame(e, s, -dir * e.spec.lane);
      if (Math.hypot(p.x - avoid.x, p.z - avoid.z) < 16) continue;
      const car: Car = { id: i, kind, color: CAR_COLORS[(i * 5 + 1) % CAR_COLORS.length], edge: e, dir, s, t: 0, next: undefined as unknown as Turn, v: e.spec.speed * 0.6, x: p.x, y: p.y, z: p.z, rot: 0, pitch: 0, waited: 0, box: solid(p.x, p.z, 0.95, LONG[kind] ?? 1.9), length: LONG[kind] ?? 1.9, brake: false, blink: 0, moved: 0, shift: 0, asking: false };
      if (this.cars.some(o => Math.hypot(o.x - p.x, o.z - p.z) < 11)) continue;
      car.next = this.choose(car);
      this.place(car);
      this.cars.push(car);
    }
  }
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

  /** Pick the next road. Turning round is only for a road's end. */
  private choose(car: Car): Turn {
    const j = this.net.junctions.get(car.dir > 0 ? car.edge.b : car.edge.a)!;
    const from = j.arms.find(a => a.edge === car.edge && a.atStart === (car.dir < 0))!;
    const options = j.arms.filter(a => a !== from && !a.edge.foot && !(car.length > 2.3 && a.edge.kind === 'lane'));
    const list = options.length ? options : j.arms.filter(a => a !== from && !a.edge.foot);
    const weights = list.map(a => a.edge.kind === 'avenue' ? 2.2 : a.edge.kind === 'lane' ? 0.45 : a.edge.key.includes('high') || a.edge.key === 'pass' ? 0.7 : 1);
    let at = this.random() * weights.reduce((p, q) => p + q, 0), pick = list[list.length - 1] ?? from;
    for (let i = 0; i < list.length; i++) { at -= weights[i]; if (at <= 0) { pick = list[i]; break; } }
    return this.turnFor(j, from, pick);
  }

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
    car.rot = car.moved ? car.rot + Math.atan2(Math.sin(want - car.rot), Math.cos(want - car.rot)) * Math.min(1, 0.35 + car.moved) : want;
    car.x = back.x - Math.cos(car.rot) * car.shift; car.z = back.z + Math.sin(car.rot) * car.shift;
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
    for (const car of this.cars) {
      const e = car.edge, left = car.turn ? 0 : car.dir > 0 ? e.t1 - car.s : car.s - e.t0;
      let limit = car.turn ? Math.max(2.6, Math.min(5.6, 8.4 - 3.2 * Math.abs(car.turn.bend))) : e.spec.speed;
      const stopFor = (room: number) => { limit = Math.min(limit, room <= 0 ? 0 : Math.sqrt(2 * 3.4 * room)); };
      if (!car.turn) {
        // Ease off before a bend: compare the heading here with the heading a little farther on.
        const h0 = this.spot(car, 0, probe).rot, h1 = this.spot(car, 9, probe).rot, bend = Math.abs(Math.atan2(Math.sin(h1 - h0), Math.cos(h1 - h0)));
        limit = Math.min(limit, Math.max(2.7, e.spec.speed * (1 - 0.62 * Math.min(1, bend / 1.1))));
        if (left < 14) {
          const slow = Math.max(2.6, Math.min(5.6, 8.4 - 3.2 * Math.abs(car.next.bend)));
          limit = Math.min(limit, Math.sqrt(slow * slow + 2 * 2.6 * left));
          // One movement at a time through each crossing point of a junction.
          const list = this.hold.get(car.next.junction) ?? [];
          if (left < 9 && !list.some(h => h.car === car)) {
            const exit = car.next.to, busy = this.cars.some(o => o !== car && !o.turn && o.edge === exit.edge && o.dir === (exit.atStart ? 1 : -1) && (exit.atStart ? o.s - exit.edge.t0 : exit.edge.t1 - o.s) < car.length + o.length + 2.2 && o.v < 1.5);
            car.asking = !busy;
            // Whoever has stood here longest goes next; a steady stream on the main road can't shut out a side street.
            const after = this.cars.some(o => o !== car && o.asking && o.next.junction === car.next.junction && o.waited > Math.max(5, car.waited) && this.conflict(o.next, car.next));
            if (!busy && !after && !list.some(h => this.conflict(h.turn, car.next))) { list.push({ car, turn: car.next }); this.hold.set(car.next.junction, list); }
          }
          if (list.some(h => h.car === car)) car.asking = false;
          if (!list.some(h => h.car === car)) stopFor(left - car.length - 0.7);
        }
      }
      // Follow the car in front, wait for people, and never drive into something parked in the lane.
      const see = Math.min(17, 5 + car.v * 1.7);
      let blocked = false;
      for (let d = car.length + 0.4; d < see && !blocked; d += 1.1) {
        const p = this.spot(car, d, probe);
        p.x -= Math.cos(p.rot) * car.shift; p.z += Math.sin(p.rot) * car.shift;
        for (const o of this.cars) {
          if (o === car || Math.abs(o.x - p.x) > 4.6 || Math.abs(o.z - p.z) > 4.6) continue;
          if (Math.abs(o.y - car.y) > 3) continue;
          const u = (p.x - o.x) * o.box.c - (p.z - o.z) * o.box.s, w = (p.x - o.x) * o.box.s + (p.z - o.z) * o.box.c;
          if (Math.abs(u) > 1.75 || Math.abs(w) > o.length + 0.25) continue;
          // Oncoming traffic keeps to its own lane; only what is in ours counts.
          const facing = Math.cos(o.rot - p.rot);
          if (facing < -0.6 && Math.abs(u) > 1.05) continue;
          if (car.turn && o.turn && car.id < o.id && facing < 0.6) continue;
          stopFor(d - car.length - 1.5 + (facing > 0.5 ? o.v * o.v / 7.5 : 0)); blocked = true; break;
        }
        if (!blocked) for (const q of people) if (Math.hypot(q.x - p.x, q.z - p.z) < 1.15 + q.r) { stopFor(d - car.length - 1.7); blocked = true; break; }
        if (!blocked) for (const q of blocks) if (Math.hypot(q.x - p.x, q.z - p.z) < q.r + 1.2 && overlap(solid(p.x, p.z, 1, 0.4, p.rot), q, 0.15)) { stopFor(d - car.length - 1.6); blocked = true; if (car.shift > 0.05) limit = Math.max(limit, 0.9); break; }
      }
      this.pass(car, blocks, dt, blocked);
      car.brake = limit < car.v - 0.25 || limit < 0.1;
      const before = car.v;
      car.v = limit < car.v ? Math.max(limit, car.v - 8.5 * dt) : Math.min(limit, car.v + 2.1 * dt);
      if (car.v < 0.03 && limit < 0.05) car.v = 0;
      car.waited = car.v < 0.12 ? car.waited + dt : 0;
      const step = (before + car.v) / 2 * dt;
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
      car.blink = car.turn ? (Math.abs(car.turn.bend) > 0.5 ? (car.turn.bend > 0 ? 1 : -1) : 0) : left < 13 && Math.abs(car.next.bend) > 0.5 ? (car.next.bend > 0 ? 1 : -1) : 0;
      if (step > 0 || car.shift || !car.mesh) this.place(car);
      this.stand(car, dt);
      this.show(car, focusX, focusZ, time);
    }
  }
  /** Pull out round a car left standing in the lane, once nothing is coming the other way. */
  private pass(car: Car, blocks: Solid[], dt: number, blocked: boolean) {
    const sx = Math.sin(car.rot), sz = Math.cos(car.rot);
    let want = 0;
    for (const q of blocks) {
      const ahead = (q.x - car.x) * sx + (q.z - car.z) * sz, side = -(q.x - car.x) * sz + (q.z - car.z) * sx;
      if (ahead < -5.5 || ahead > 9 || Math.abs(side) > 3.4 || car.turn) continue;
      const own = side + car.shift;
      if (own < 1.4 && own > -2.1) want = Math.max(want, own + 0.92 + 0.95 + 0.4);
    }
    if (want && car.shift < 0.1) {
      const clear = !this.cars.some(o => o !== car && Math.cos(o.rot - car.rot) < -0.3 && (o.x - car.x) * sx + (o.z - car.z) * sz > -2 && Math.hypot(o.x - car.x, o.z - car.z) < 24);
      if (!blocked || car.waited < 0.8 || !clear) want = 0;
    }
    car.shift += Math.max(-1.5 * dt, Math.min(1.5 * dt, Math.min(2.6, want) - car.shift));
    if (car.shift < 0.004) car.shift = 0;
  }

  private conflict(a: Turn, b: Turn) {
    if (a === b) return false;
    if (a.to === b.to) return true;
    if (a.from === b.from) return false;
    for (let i = 0; i < a.line.length; i += 4) for (let j = 0; j < b.line.length; j += 4) if (Math.hypot(a.line[i] - b.line[j], a.line[i + 1] - b.line[j + 1]) < 2.15) return true;
    return false;
  }

  private show(car: Car, x: number, z: number, time: number) {
    const d = Math.hypot(car.x - x, car.z - z);
    if (d < this.view && !car.mesh) {
      const mesh = fleetMesh(car.kind, car.color);
      mesh.rotation.order = 'YXZ';
      mesh.add(vehicleLamps(car.kind === 'taxi' ? 'car' : car.kind));
      car.mesh = mesh; this.group.add(mesh);
    }
    if (!car.mesh) return;
    car.mesh.position.set(car.x, car.y + 0.012, car.z);
    car.mesh.rotation.set(-car.pitch, car.rot, 0);
    car.mesh.visible = d < this.view;
    setCarSignals(car.mesh, car.blink !== 0 && time % 0.9 < 0.5, car.brake || car.v < 0.1 ? 1 : 0);
  }

  /** Solid boxes of the cars near a point, for people and for the player's own car. */
  boxes(x: number, z: number, r: number) { return this.cars.filter(c => Math.abs(c.x - x) < r && Math.abs(c.z - z) < r).map(c => c.box); }
}

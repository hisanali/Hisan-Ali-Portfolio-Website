// How customers reach a business: along the real pavements, round the real corners, and in vehicles
// that come through the city's own traffic, turn in at the lot, and pull out again behind it.

import type * as THREE from 'three';
import type { LotAccess, Visit } from '../world/site';
import type { Lot } from './lots';
import type { Edge, Network } from './network';
import { overlap, solid, type Solid } from './solids';
import type { Terrain } from './terrain';
import type { Errand, Traffic } from './traffic';

/** How far off a customer on foot first appears, in metres of pavement. */
const WALK = 52;

/** Half the length and width of what comes to a business. */
export const HALF: Record<string, [number, number]> = { car: [1.86, 0.95], taxi: [1.86, 0.95], van: [2.35, 1], pickup: [2.2, 0.98], scooter: [0.95, 0.4], truck: [3, 1.1] };

/** Points along the middle of a pavement, from (edge, s) onwards, keeping to the same side round each corner. */
export function pavement(net: Network, edge: Edge, side: 1 | -1, s: number, dir: 1 | -1, metres: number) {
  const out: { x: number; z: number }[] = [];
  let left = metres, e = edge;
  const middle = (q: Edge, sd: number) => sd > 0 ? (q.hw + q.right) / 2 + 0.15 : -(q.hw + q.left) / 2 - 0.15;
  const put = (x: number, z: number) => {
    const last = out[out.length - 1];
    if (last) left -= Math.hypot(x - last.x, z - last.z);
    out.push({ x, z });
  };
  for (let hop = 0; hop < 5 && left > 0; hop++) {
    const end = dir > 0 ? e.t1 : e.t0;
    for (; left > 0 && (end - s) * dir > 0; s += dir * 2.5) { const f = net.frame(e, s, middle(e, side)); put(f.x, f.z); }
    if (left <= 0) break;
    const at = net.frame(e, end, middle(e, side)); put(at.x, at.z);
    const j = net.junctions.get(dir > 0 ? e.b : e.a), i = j ? j.arms.findIndex(a => a.edge === e && a.atStart === (dir < 0)) : -1;
    if (!j || i < 0 || j.arms.length < 2) break;
    // Of the two corners beside this arm, the one on our own side of the road.
    const n = j.arms.length, corner = (k: number) => {
      const { kerb, outer } = j.corners[k], line: { x: number; z: number }[] = [];
      for (let q = 0; q < Math.min(kerb.length, outer.length); q += 2) line.push({ x: (kerb[q] + outer[q]) / 2, z: (kerb[q + 1] + outer[q + 1]) / 2 });
      return line;
    };
    const near = (l: { x: number; z: number }[], last: boolean) => { const p = l[last ? l.length - 1 : 0]; return p ? Math.hypot(p.x - at.x, p.z - at.z) : 99; };
    const a = corner(i), b = corner((i + n - 1) % n), forward = near(a, false) <= near(b, true);
    const line = forward ? a : b.reverse(), arm = j.arms[forward ? (i + 1) % n : (i + n - 1) % n];
    if (!line.length || arm.edge.foot) break;
    for (const p of line) put(p.x, p.z);
    e = arm.edge; dir = arm.atStart ? 1 : -1; s = arm.atStart ? e.t0 : e.t1;
    const p = line[line.length - 1], r = net.frame(e, s, middle(e, 1)), l = net.frame(e, s, middle(e, -1));
    side = Math.hypot(r.x - p.x, r.z - p.z) < Math.hypot(l.x - p.x, l.z - p.z) ? 1 : -1;
  }
  return out;
}

/** Pulling out of a yard into the traffic. Everything here is in world coordinates. */
export class Merge {
  /** `own`: the caller lets go of its road itself. Otherwise the shops clear up after vehicles that have left them. */
  constructor(private traffic: Traffic, private yards: (x: number, z: number, r: number) => Solid[], private own = false) {}
  /** Wait at the pavement for a gap, then keep that piece of road until the vehicle is out on it. */
  claim(mesh: THREE.Mesh, kind: string, x: number, z: number, rot: number, route: number[], dt: number, lane: { edge: Edge; dir: 1 | -1 }, from: number, to: number) {
    const { claims } = this.traffic, asked = claims.get(mesh);
    if (asked?.moving) return true;
    const waited = (this.waits.get(mesh) ?? 0) + dt;
    this.waits.set(mesh, waited);
    const path = this.sweep(kind, x, z, rot, route);
    const junction = this.traffic.mouth(lane.edge, lane.dir, to);
    // Turn about: whoever in the lane has been held up longer than this goes first.
    if (!asked && this.traffic.held(lane.edge, lane.dir, from) > Math.max(12, waited)) return false;
    if (this.traffic.free(path, junction)
      && !path.slice(2).some(q => this.yards(q.x, q.z, 9).some(o => Math.hypot(o.x - path[0].x, o.z - path[0].z) > 0.5 && overlap(q, o)))) {
      claims.set(mesh, { path, since: 0, moving: true, junction, lane, own: this.own });
      return true;
    }
    // After a fair wait somebody lets it out: sooner when others are lined up behind it. It keeps its turn as long
    // as the road in front is getting any clearer. When nothing there moves it stands back a moment instead, and
    // keeps its place in the order of who has waited longest.
    if (asked) {
      const way = this.traffic.inTheWay(path), mark = way.reduce((n, c) => n + c.x * 3 + c.z, way.length * 1000);
      asked.clear = !this.traffic.cluttered(path, lane.edge, lane.dir);
      asked.stuck = asked.mark !== undefined && Math.abs(mark - asked.mark) < 0.02 ? (asked.stuck ?? 0) + dt : 0; asked.mark = mark;
      // A slow queue may stand longer than that between two moves: the longer the wait so far, the longer it holds on.
      const long = Math.min(30, waited * 0.4);
      if (asked.stuck > 22 + long || asked.since > 80 + long) { claims.delete(mesh); this.rests.set(mesh, waited + (waited > 60 ? 3 : 7)); }
    } else {
      const behind = this.yards(path[0].x, path[0].z, 12).length - 1;
      if (waited > Math.max(9 - 2 * Math.min(3, Math.max(0, behind)), this.rests.get(mesh) ?? 0) && ![...claims.values()].some(c => c.path.some(a => path.some(b => overlap(a, b))))) claims.set(mesh, { path, since: 0, moving: false, junction, lane, own: this.own });
    }
    return false;
  }
  release(mesh: THREE.Mesh) { this.traffic.claims.delete(mesh); this.waits.delete(mesh); this.rests.delete(mesh); }
  private waits = new Map<THREE.Mesh, number>();
  private rests = new Map<THREE.Mesh, number>();
  /** The ground a vehicle covers along a route, as one rectangle for each step of it. */
  private sweep(kind: string, x: number, z: number, rot: number, route: number[]): Solid[] {
    const half = HALF[kind] ?? HALF.car, out: Solid[] = [], pts = [...route];
    let at = rot;
    for (let n = 0; n < 40; n++) {
      out.push(solid(x, z, half[1] + 0.18, half[0] + 0.12, at));
      let left = 0.7;
      while (left > 0 && pts.length) {
        const dx = pts[0] - x, dz = pts[1] - z, d = Math.hypot(dx, dz), k = Math.min(1, left / Math.max(d, 1e-6)), to = Math.atan2(dx, dz);
        if (d > 0.05) at += Math.atan2(Math.sin(to - at), Math.cos(to - at)) * 0.5;
        x += dx * k; z += dz * k; left -= d;
        if (k === 1) pts.splice(0, 2);
      }
      if (!pts.length) break;
    }
    return out;
  }
}

export class Access implements LotAccess {
  private walks: [number[], number[]];
  readonly span: number;
  constructor(readonly lot: Lot, private net: Network, private terrain: Terrain, private traffic: Traffic, private hidden: (x: number, z: number) => boolean,
    private yards: (x: number, z: number, r: number) => Solid[]) {
    const { shell, lotX } = lot.def;
    this.span = shell.w + (shell.expand?.w ?? 0);
    this.merge = new Merge(traffic, yards);
    const line = (west: boolean) => {
      const x = west ? lotX - 1.2 : lotX + this.span + 1.2, near = [x, 2.2];
      let far: { x: number; z: number }[];
      if (lot.edge) {
        const from = west ? Math.min(x, lot.rect.x0 - 0.6) : Math.max(x, lot.rect.x1 + 0.6);
        // A yard is crossed at its end, clear of the vehicles standing in it.
        far = pavement(net, lot.edge, -lot.dir as 1 | -1, this.along(lot.kind === 'yard' ? x : from), (west ? -lot.dir : lot.dir) as 1 | -1, WALK);
      } else if (lot.plan.square === 'skyline') {
        // Round the forecourt and out along the pavement: north to Airport Road, or south down Cargo Road.
        const e = net.edge('cargo')!, at = net.frame(e, e.t1 - 2, 0), s = west ? e.t1 - 1 : net.nearest(at.x + 12, 86, true).s;
        far = pavement(net, e, 1, s, west ? 1 : -1, WALK);
      } else far = (west ? [[74, 23], [70, 34], [67, 47], [58, 47]] : [[103, 23], [107.5, 34], [107.5, 46], [118, 41]]).map(([wx, wz]) => ({ x: wx, z: wz }));
      for (const p of far) { const q = lot.place.toLocal(p); near.push(q.x, q.z); }
      return near;
    };
    this.walks = [line(true), line(false)];
  }
  /** Distance along the lot's own road of an x in the shop's frame. */
  private along(x: number) { return this.lot.plan.square !== undefined ? 0 : this.lot.plan.at + this.lot.dir * (x - this.lot.def.lotX - this.span / 2); }
  private from(s: number) { return this.lot.def.lotX + this.span / 2 + (s - (this.lot.plan as { at: number }).at) * this.lot.dir; }
  walk(west: boolean) { return this.walks[west ? 0 : 1]; }

  lane(x: number) {
    const e = this.lot.edge!, f = this.net.frame(e, this.along(x), -this.lot.dir * e.spec.lane), p = this.lot.place.toLocal(f);
    return { x: p.x, z: p.z };
  }
  send(v: Visit) {
    const lot = this.lot, errand: Errand = {
      key: lot.id, edge: lot.edge!, dir: lot.dir, mesh: v.mesh, kind: v.kind, rider: v.rider,
      gate: () => this.along(v.gate()),
      // Turn in only where there is room; two at once would stand in each other's way for ever.
      ready: car => {
        const wanted = v.ready(), me = solid(car.x, car.z, 1.05, (HALF[v.kind] ?? HALF.car)[0] + 1.1, car.rot);
        return wanted && !this.yards(car.x, car.z, 9).some(o => overlap(me, o, 0.35));
      },
      arrive: car => {
        const p = lot.place.toLocal(car);
        v.arrive(p.x, p.z, car.rot - lot.place.turn, car.v);
      },
    };
    return this.traffic.send(errand, this.hidden);
  }
  /** Wait at the pavement for a gap, then keep that piece of road until the vehicle is out on it. */
  claim(mesh: THREE.Mesh, kind: Visit['kind'], x: number, z: number, rot: number, route: number[], dt: number) {
    const { place } = this.lot, at = place.toWorld({ x, z }), way: number[] = [];
    for (let i = 0; i < route.length; i += 2) { const p = place.toWorld({ x: route[i], z: route[i + 1] }); way.push(p.x, p.z); }
    return this.merge.claim(mesh, kind, at.x, at.z, rot + place.turn, way, dt, { edge: this.lot.edge!, dir: this.lot.dir }, this.along(x), this.along(route[route.length - 2]));
  }
  release(mesh: THREE.Mesh) { this.merge.release(mesh); }
  unseen(x: number, z: number) { const w = this.lot.place.toWorld({ x, z }); return this.hidden(w.x, w.z); }
  /** Coming out behind a queue it slows down for it. */
  pace(kind: Visit['kind'], x: number, z: number, rot: number) { const w = this.lot.place.toWorld({ x, z }); return this.traffic.pace(w.x, w.z, rot + this.lot.place.turn, (HALF[kind] ?? HALF.car)[0]); }
  private merge: Merge;
  join(mesh: THREE.Mesh, kind: Visit['kind'], x: number, z: number, rot: number, v: number, rider?: Visit['rider']) {
    const w = this.lot.place.toWorld({ x, z });
    this.traffic.join(mesh, kind, this.lot.edge!, this.lot.dir, this.along(x), w.x, w.z, rot + this.lot.place.turn, v, rider);
  }
  stand(mesh: THREE.Object3D, x: number, z: number, rot: number) {
    const { place } = this.lot, w = place.toWorld({ x, z }), a = rot + place.turn, sx = Math.sin(a), sz = Math.cos(a), r = 1.25;
    const f = this.terrain.ground(w.x + sx * r, w.z + sz * r), b = this.terrain.ground(w.x - sx * r, w.z - sz * r);
    mesh.position.set(x, (f + b) / 2 - place.floor + 0.012, z);
    mesh.rotation.set(-Math.atan2(f - b, 2 * r), rot, 0, 'YXZ');
  }
}

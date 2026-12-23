// How customers reach a business: along the real pavements, round the real corners, and in vehicles
// that come through the city's own traffic, turn in at the lot, and pull out again behind it.

import type * as THREE from 'three';
import type { LotAccess, Visit } from '../world/site';
import type { Lot } from './lots';
import type { Edge, Network } from './network';
import type { Terrain } from './terrain';
import type { Errand, Traffic } from './traffic';

/** How far off a customer on foot first appears, in metres of pavement. */
const WALK = 52;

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

export class Access implements LotAccess {
  private walks: [number[], number[]];
  readonly span: number;
  constructor(readonly lot: Lot, private net: Network, private terrain: Terrain, private traffic: Traffic, private hidden: (x: number, z: number) => boolean) {
    const { shell, lotX } = lot.def;
    this.span = shell.w + (shell.expand?.w ?? 0);
    const line = (west: boolean) => {
      const x = west ? lotX - 1.2 : lotX + this.span + 1.2, near = [x, 2.2];
      let far: { x: number; z: number }[];
      if (lot.edge) {
        const from = west ? Math.min(x, lot.rect.x0 - 0.6) : Math.max(x, lot.rect.x1 + 0.6);
        // A yard is crossed at its end, clear of the vehicles standing in it.
        far = pavement(net, lot.edge, -lot.dir as 1 | -1, this.along(lot.kind === 'yard' ? x : from), (west ? -lot.dir : lot.dir) as 1 | -1, WALK);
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
      gate: () => this.along(v.gate()), ready: v.ready,
      arrive: car => {
        const p = lot.place.toLocal(car);
        v.arrive(p.x, p.z, car.rot - lot.place.turn, car.v);
      },
    };
    return this.traffic.send(errand, this.hidden);
  }
  clear(x: number) { return this.traffic.gap(this.lot.edge!, this.lot.dir, this.along(x)); }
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

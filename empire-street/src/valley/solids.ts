// Turned rectangles that nobody can pass: buildings, trunks, benches, rails and parked or moving cars.

import type { AABB } from '../world/nav';
import { level } from './garage-plan';

export interface Solid { /** Somebody on foot goes over or through this one: steps, or a house with its door open. */ walk?: boolean; /** The steps before a front door: where they end, and what keeps cars off them. */ porch?: { end: number; step?: Solid }; x: number; z: number; hw: number; hd: number; c: number; s: number; r: number; tall: boolean; /** Low enough to be hopped over: a garden fence, a hedge, a holding wall. */ low?: boolean; /** Only for those who stand higher than this, or lower than that. */ lo?: number; hi?: number; /** A door that is open just now. */ open?: boolean; /** A customer's vehicle at a shop. */ caller?: boolean }
export const solid = (x: number, z: number, hw: number, hd: number, rot = 0, tall = false): Solid =>
  ({ x, z, hw, hd, c: Math.cos(rot), s: Math.sin(rot), r: Math.hypot(hw, hd), tall });

/** A fence or a wall that can be hopped over. */
export const low = (o: Solid): Solid => { o.low = true; return o; };

const CELL = 12;
const key = (cx: number, cz: number) => (cx + 512) * 1024 + cz + 512;

/** Move a circle out of a rectangle. Returns true when they were touching. */
export function pushOut(p: { x: number; z: number }, r: number, o: Solid) {
  const dx = p.x - o.x, dz = p.z - o.z;
  if (Math.abs(dx) > o.r + r || Math.abs(dz) > o.r + r) return false;
  // A trunk or a post is round: whoever meets it slips past on the nearer side instead of stopping flat against it.
  if (o.hw === o.hd && o.hw < 0.7) {
    const far = Math.hypot(dx, dz), full = o.hw * 1.06 + r; if (far >= full) return false;
    const k = far > 1e-6 ? full / far : 0; p.x = k ? o.x + dx * k : o.x + full; p.z = o.z + dz * k; return true;
  }
  let u = dx * o.c - dz * o.s, v = dx * o.s + dz * o.c;
  const cu = Math.min(o.hw, Math.max(-o.hw, u)), cv = Math.min(o.hd, Math.max(-o.hd, v));
  const du = u - cu, dv = v - cv, d = Math.hypot(du, dv);
  if (d >= r) return false;
  if (d > 1e-6) { u = cu + du / d * r; v = cv + dv / d * r; }
  else if (o.hw - Math.abs(u) < o.hd - Math.abs(v)) u = Math.sign(u || 1) * (o.hw + r);
  else v = Math.sign(v || 1) * (o.hd + r);
  p.x = o.x + u * o.c + v * o.s;
  p.z = o.z - u * o.s + v * o.c;
  return true;
}

/** Do two rectangles overlap, with `gap` metres to spare? */
export function overlap(a: Solid, b: Solid, gap = 0) {
  const dx = b.x - a.x, dz = b.z - a.z;
  if (dx * dx + dz * dz > (a.r + b.r + gap) ** 2) return false;
  for (const [ux, uz] of [[a.c, -a.s], [a.s, a.c], [b.c, -b.s], [b.s, b.c]]) {
    const reach = (o: Solid) => o.hw * Math.abs(o.c * ux - o.s * uz) + o.hd * Math.abs(o.s * ux + o.c * uz);
    if (Math.abs(dx * ux + dz * uz) >= reach(a) + reach(b) + gap) return false;
  }
  return true;
}

/** The shortest way out of `b` for `a`, as a direction and a distance, or nothing when they are apart. */
export function wayOut(a: Solid, b: Solid): { x: number; z: number; deep: number } | undefined {
  const dx = a.x - b.x, dz = a.z - b.z;
  if (dx * dx + dz * dz > (a.r + b.r) ** 2) return undefined;
  let deep = Infinity, x = 0, z = 0;
  for (const [ux, uz] of [[a.c, -a.s], [a.s, a.c], [b.c, -b.s], [b.s, b.c]]) {
    const reach = (o: Solid) => o.hw * Math.abs(o.c * ux - o.s * uz) + o.hd * Math.abs(o.s * ux + o.c * uz);
    const along = dx * ux + dz * uz, over = reach(a) + reach(b) - Math.abs(along);
    if (over <= 0) return undefined;
    if (over < deep) { const k = along < 0 ? -1 : 1; deep = over; x = ux * k; z = uz * k; }
  }
  return { x, z, deep };
}

export class Solids {
  /** Asking for somebody on their own two feet. */
  afoot = false;
  private cells = new Map<number, Solid[]>();
  readonly all: Solid[] = [];
  add(o: Solid) {
    this.all.push(o);
    for (let cx = Math.floor((o.x - o.r) / CELL); cx <= Math.floor((o.x + o.r) / CELL); cx++)
      for (let cz = Math.floor((o.z - o.r) / CELL); cz <= Math.floor((o.z + o.r) / CELL); cz++) {
        const k = key(cx, cz), list = this.cells.get(k);
        if (list) list.push(o); else this.cells.set(k, [o]);
      }
    return o;
  }
  remove(o: Solid) {
    const i = this.all.indexOf(o);
    if (i >= 0) this.all.splice(i, 1);
    for (const list of this.cells.values()) { const k = list.indexOf(o); if (k >= 0) list.splice(k, 1); }
  }
  private found: Solid[] = [];
  /** In the car park a parapet on the roof is nothing to whoever is two floors below it. */
  private away(o: Solid) { return !!o.open || this.afoot && !!o.walk || o.lo !== undefined && level.y < o.lo || o.hi !== undefined && level.y > o.hi; }
  near(x: number, z: number, r: number) {
    const out = this.found;
    out.length = 0;
    for (let cx = Math.floor((x - r) / CELL); cx <= Math.floor((x + r) / CELL); cx++)
      for (let cz = Math.floor((z - r) / CELL); cz <= Math.floor((z + r) / CELL); cz++)
        for (const o of this.cells.get(key(cx, cz)) ?? []) if (!out.includes(o) && !this.away(o)) out.push(o);
    return out;
  }
  push(p: { x: number; z: number }, r: number) {
    let hit = false;
    for (const o of this.near(p.x, p.z, r)) hit = pushOut(p, r, o) || hit;
    return hit;
  }
  hits(o: Solid, gap = 0) {
    return this.near(o.x, o.z, o.r + gap).some(q => overlap(o, q, gap));
  }
  /** Upright boxes that stand in for tall solids when the camera looks for a clear view. */
  walls(x: number, z: number, r: number): AABB[] {
    const out: AABB[] = [];
    for (const o of this.near(x, z, r)) {
      if (!o.tall) continue;
      // A turned wall is covered by small squares, so a slanted façade does not shorten the view early.
      const nu = Math.max(1, Math.ceil(o.hw / 1.1)), nv = Math.max(1, Math.ceil(o.hd / 1.1)), straight = Math.min(Math.abs(o.c), Math.abs(o.s)) < 0.02;
      const hu = o.hw / nu, hv = o.hd / nv;
      if (straight) {
        const ex = Math.abs(o.c) > 0.5 ? o.hw : o.hd, ez = Math.abs(o.c) > 0.5 ? o.hd : o.hw;
        out.push({ x0: o.x - ex, x1: o.x + ex, z0: o.z - ez, z1: o.z + ez });
        continue;
      }
      const e = Math.max(hu, hv);
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        if (i && j && i < nu - 1 && j < nv - 1) continue;
        const u = -o.hw + (2 * i + 1) * hu, v = -o.hd + (2 * j + 1) * hv;
        const px = o.x + u * o.c + v * o.s, pz = o.z - u * o.s + v * o.c;
        if (Math.abs(px - x) > r || Math.abs(pz - z) > r) continue;
        out.push({ x0: px - e, x1: px + e, z0: pz - e, z1: pz + e });
      }
    }
    return out;
  }
}

// Where the camera behind the player may stand. Walls and ceilings stay whole: the lens keeps to the
// room the player is in, slides along its walls, and looks in or out only through an open door.

import type { Placement } from '../world/placement';
import type { Solid } from './solids';

export interface Walls { x0: number; x1: number; z0: number; z1: number }
/** A way through a wall that runs along x, or along z: the span it covers there, its top above its own floor, and the storey it is on. */
export interface Way { along: 'x' | 'z'; face: number; back: number; a: number; b: number; top: number; storey?: number }
/** A straight flight of stairs from one storey to the next, in a well open to the floor above. `solid`: panelled in underneath. */
export interface Flight { along: 'x' | 'z'; box: Walls; foot: number; landing: number; storey: number; solid: boolean }
/** A building someone can walk into, in its own frame. */
export interface Hollow {
  place: Placement; floor: number;
  /** Inner faces of the outer walls, and their outer faces. */
  room: Walls; hull: Walls;
  doors: Way[];
  /** Height of each floor above the ground floor, and of the ceiling over it. */
  storeys: [number, number][];
  /** Walls between rooms, storey by storey. */
  inner?: Walls[][];
  stairs?: Flight[];
}
/** Kept between the lens and any wall, so that the corners of the picture stay clear of it too. */
const GAP = 0.27;
/** Posts, trunks and lamps thinner than this never move the camera. */
const THIN = 0.68;
/** Clear of the door frame by this much. */
const EDGE = 0.14;
/** Doors are open to someone this near them, and shut to the lens otherwise. It goes out by degrees over the last of it. */
const AJAR = 2.1, SWING = 0.7;
/** Between the lens and the steps below it, and from the steps down to the underside of a flight overhead. */
const TREAD = 0.55, UNDER = 0.4;
/** And above the boards at the top of the stairs, when it looks down them. */
const BOARDS = 1;
/** To each side by this angle, and how much further than there it may stand here. */
const FEEL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map(n => [n * 0.06, n * 0.24]);
const ease = (v: number) => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); };

export class Lens {
  /** The highest the lens may be at this moment. */
  top = Infinity;
  /** And the lowest, above the boards of an upper floor. */
  low = -Infinity;
  /** Above the steps, where it stands over a flight of stairs. */
  tread = -Infinity;
  /** Is the player under a roof here? */
  inside = false;

  constructor(private readonly solids: (x: number, z: number, r: number) => Solid[], private readonly hollows: (x: number, z: number, r: number) => Hollow[]) {}

  /** How far the lens can go from the player in the direction (sx, sz), up to `range`. Sets how high it may be there.
   * It feels a little to both sides as well, and draws in before a corner or a door post comes round, not when it is there. */
  reach(x: number, y: number, z: number, sx: number, sz: number, range: number) {
    this.around = this.hollows(x, z, range + 1); this.near = this.solids(x, z, range + 1);
    let most = range;
    for (const [a, more] of FEEL) if (more < most) for (const t of [-a, a]) { const c = Math.cos(t), s = Math.sin(t); most = Math.min(most, this.ray(x, y, z, sx * c - sz * s, sx * s + sz * c, range) + more); }
    return this.ray(x, y, z, sx, sz, most);
  }
  private around: Hollow[] = [];
  private near: Solid[] = [];
  private ray(x: number, y: number, z: number, sx: number, sz: number, range: number) {
    let clear = range;
    this.top = Infinity; this.low = this.tread = -Infinity; this.inside = false;
    for (const h of this.around) {
      const p = h.place.toLocal({ x, z }), q = h.place.toLocal({ x: x + sx, z: z + sz }), dx = q.x - p.x, dz = q.z - p.z, { room, hull } = h;
      const up = y - h.floor, at = h.storeys.reduce((n, s, i) => up > s[0] - 1.7 ? i : n, 0), [base, ceiling] = h.storeys[at];
      if (up > h.storeys[h.storeys.length - 1][1] - 0.6) continue;
      const within = p.x > hull.x0 && p.x < hull.x1 && p.z > hull.z0 && p.z < hull.z1;
      const wall = () => Math.min(dx > 1e-6 ? (room.x1 - GAP - p.x) / dx : dx < -1e-6 ? (room.x0 + GAP - p.x) / dx : Infinity, dz > 1e-6 ? (room.z1 - GAP - p.z) / dz : dz < -1e-6 ? (room.z0 + GAP - p.z) / dz : Infinity);
      const door = h.doors.find(d => (d.storey ?? 0) === at && Math.abs(up - base) < 1 && this.through(d, p.x, p.z, dx, dz, range));
      if (within) {
        this.inside = true;
        this.top = h.floor + ceiling - GAP;
        const on = this.climb(h, p.x, p.z, dx, dz, up, at, clear), high = this.top;
        clear = on.clear;
        if (on.storey && on.storey < h.storeys.length && !on.well) this.low = h.floor + h.storeys[on.storey][0] + (on.storey > at ? BOARDS : 0.35);
        for (const w of h.inner?.[on.storey] ?? []) { const t = enter(p.x, p.z, dx, dz, w); if (t !== undefined && t < clear) clear = t; }
        // Standing in the doorway counts as out as soon as the lens is.
        if (door && !on.well) { this.top = Infinity; this.head(y, this.far, range, h.floor + base + door.top); const far = this.past(x, z, sx, sz, range), w = Math.max(0, wall()); return Math.min(clear, w < far ? w + (far - w) * this.open : far); }
        this.top = high;
        return Math.max(0, Math.min(clear, wall()));
      }
      const t = enter(p.x, p.z, dx, dz, hull);
      if (t === undefined || t > clear) continue;
      if (door) { this.head(y, this.far, range, h.floor + base + door.top); clear = Math.min(clear, t + Math.max(0, wall() - t) * this.open); if (at) this.low = h.floor + base + 0.35; } else clear = t;
    }
    return Math.max(0, Math.min(clear, this.past(x, z, sx, sz, range)));
  }
  /** Follow the ray past the stairs: over the steps, up the well and out at the top, or stopped by a flight that hangs in the way. */
  private climb(h: Hollow, x: number, z: number, dx: number, dz: number, up: number, at: number, clear: number) {
    const out = { clear, storey: at, well: false }, flights = h.stairs ?? [], floors = h.storeys;
    // From the top down: a flight overhead decides first how far there is to go.
    for (let i = flights.length; i--;) {
      const f = flights[i];
      const b = f.box, X = f.along === 'x', low = floors[f.storey][0], high = floors[f.storey + 1]?.[0] ?? floors[f.storey][1], length = f.landing - f.foot;
      const k = (t: number) => ((X ? x + dx * t : z + dz * t) - f.foot) / length, steps = (t: number) => low + (high - low) * Math.max(0, Math.min(1, k(t)));
      const side = X ? z : x, inLine = side > (X ? b.z0 : b.x0) - GAP && side < (X ? b.z1 : b.x1) + GAP;
      const climbing = inLine && k(0) > -0.02 && k(0) < 1.02 && Math.abs(up - steps(0)) < 0.7, ascent = (up - low) / (high - low);
      // On the way up or down, the lens stays in the well while it would otherwise pass through the floor above.
      if (climbing) {
        const pace = (X ? dx : dz) / length;
        if (pace < -1e-4) { const past = 4.9 * (1 - ease(ascent / 0.42) + ease((ascent - 0.76) / 0.24)); out.clear = Math.min(out.clear, (k(0) + Math.max(0, past - GAP) / Math.abs(length)) / -pace); }
      }
      let over = 0, stepped = false;
      for (let t = 0; t <= out.clear; t += 0.06) {
        const lx = x + dx * t, lz = z + dz * t, here = lx > b.x0 - GAP && lx < b.x1 + GAP && lz > b.z0 - GAP && lz < b.z1 + GAP;
        if (!here) {
          // Out over the landing at the top.
          if (over === 1 && inLine && k(t) > 1 && f.storey + 1 > out.storey) {
            if (high + BOARDS > up + 3.3) { out.clear = Math.max(0, t - 0.06); break; }
            out.storey = f.storey + 1; out.well = false; this.tread = -Infinity; this.top = h.floor + (floors[f.storey + 1]?.[1] ?? 1e3) - GAP; }
          else if (over === 1 && k(t) < 0) { out.well = false; this.tread = -Infinity; this.top = h.floor + floors[at][1] - GAP; }
          over = 0; continue;
        }
        const s = steps(t), rise = TREAD + (BOARDS - TREAD) * ease(k(t) * 2 - 1);
        if (!over) over = s - up < 1.4 ? 1 : 2;
        if (over === 2) {
          const roof = s - UNDER - 0.25;
          if (s < low + 0.05 && !f.solid) continue;
          if (f.solid ? f.storey === at : roof < up + 1.85) { out.clear = Math.max(0, t - 0.06); break; }
          if (f.storey >= at) this.top = Math.min(this.top, h.floor + roof);
          continue;
        }
        const above = flights.some(o => o.storey === f.storey + 1), lid = inLine && f.storey <= at ? (above ? s + (high - low) - UNDER - 0.25 : (floors[f.storey + 1]?.[1] ?? 1e3) - GAP) : floors[at][1] - GAP;
        if (s + rise > Math.min(lid, up + 3.3)) { out.clear = Math.max(0, t - 0.06); break; }
        this.tread = h.floor + s + rise; this.top = h.floor + lid; out.well = inLine; stepped = true;
      }
      if (stepped) break;
    }
    return out;
  }
  private far = 0;
  private open = 1;
  /** Does the lens look through this door? It has to clear both edges, on both faces of the wall. */
  private through(d: Way, x: number, z: number, dx: number, dz: number, range: number) {
    const [p, q, u, v] = d.along === 'x' ? [z, x, dz, dx] : [x, z, dx, dz];
    if (Math.abs(u) < 0.05) return false;
    const near = (d.face - p) / u, back = (d.back - p) / u, first = Math.min(near, back), last = Math.max(near, back);
    if (last < 0 || first > range) return false;
    this.open = ease((AJAR - Math.min(Math.abs(d.face - p), Math.abs(d.back - p))) / SWING);
    if (!this.open) return false;
    const e = q + v * Math.max(0, first), f = q + v * last;
    this.far = Math.max(0.2, last);
    return Math.min(e, f) > d.a + EDGE && Math.max(e, f) < d.b - EDGE;
  }
  /** Low enough at its furthest to see the player under the head of the door. */
  private head(y: number, far: number, range: number, lintel: number) { this.top = Math.min(this.top, y + 1.48 + Math.max(0.1, lintel - 0.2 - y - 1.48) * Math.max(1, range / far)); }
  /** The same among the houses of the street. */
  private past(x: number, z: number, sx: number, sz: number, range: number) {
    let clear = range;
    for (const o of this.near) {
      if (!o.tall || (o.hw < THIN && o.hd < THIN)) continue;
      const rx = x - o.x, rz = z - o.z;
      const t = enter(rx * o.c - rz * o.s, rx * o.s + rz * o.c, sx * o.c - sz * o.s, sx * o.s + sz * o.c, { x0: -o.hw, x1: o.hw, z0: -o.hd, z1: o.hd });
      if (t !== undefined && t < clear) clear = t;
    }
    return clear;
  }
}

/** How far along a ray a box with some room round it begins, for a ray that starts outside it. */
function enter(x: number, z: number, dx: number, dz: number, b: Walls) {
  const ix = 1 / (dx || 1e-8), iz = 1 / (dz || 1e-8);
  const a = (b.x0 - GAP - x) * ix, c = (b.x1 + GAP - x) * ix, e = (b.z0 - GAP - z) * iz, f = (b.z1 + GAP - z) * iz;
  const from = Math.max(Math.min(a, c), Math.min(e, f)), to = Math.min(Math.max(a, c), Math.max(e, f));
  return from <= to && to > 0.02 && from > -GAP ? Math.max(0, from) : undefined;
}

// Sets things down in the world: every piece is tried against the paths and its neighbours first.

import type { Builder } from '../gfx/builder';
import * as F from './furniture';
import * as K from './park-kit';
import { solid } from './solids';
import type { Deck } from './deck';
import type { Town } from './town';
import type { Doing, Place } from './folk';
import type { Perch } from './park';

const TAU = Math.PI * 2;
export type Make = (b: Builder, lit: Builder) => void;

export function placer(t: Town, missed: string[], perches: Perch[]) {
  const { clutter, solids, places, night, net, terrain, rand } = t, land = (x: number, z: number) => terrain.ground(x, z);
  /** Place something with a footprint, unless it would stand on a path or in something else. */
  const put = (name: string, x: number, z: number, ry: number, hw: number, hd: number, f: Make, o: { must?: boolean; tall?: boolean; y?: number; gap?: number } = {}) => {
    const s = solid(x, z, hw, hd, ry, !!o.tall), hit = net.query(x, z);
    if (hw && (solids.hits(s, o.gap ?? 0.2) || (hit && hit.d < Math.min(hw, hd) + 0.05))) { if (o.must !== false) missed.push(name); return false; }
    clutter.put(x, o.y ?? land(x, z), z, ry, f); if (hw) solids.add(s); return true;
  };
  const who = (x: number, z: number, ry: number, doing: Doing, more: Partial<Place> = {}) => places.push({ x, y: land(x, z), z, ry, doing, ...more });
  const perch = (x: number, z: number, ry: number, label: string, kind: Perch['kind'] = 'beach', out = 0.75, y = land(x, z)) => perches.push({ x, y, z, ry, label, kind, outX: x + Math.sin(ry) * out, outZ: z + Math.cos(ry) * out });
  const local = (o: { x: number; z: number }, ry: number, u: number, v: number) => ({ x: o.x + u * Math.cos(ry) + v * Math.sin(ry), z: o.z - u * Math.sin(ry) + v * Math.cos(ry) });
  /** A bench with room for two. One end is often taken; the other is free for the player. */
  const bench = (name: string, x: number, z: number, ry: number, taken = rand() < 0.5) => {
    if (!put(name, x, z, ry, 0.82, 0.28, F.seat, { must: false })) return false;
    const a = local({ x, z }, ry, -0.36, 0.02), b = local({ x, z }, ry, 0.36, 0.02);
    if (taken) who(a.x, a.z, ry, 'sit'); else perch(a.x, a.z, ry, 'Sit down'); perch(b.x, b.z, ry, 'Sit down'); return true;
  };
  /** A café table; `guests` of its chairs are for people, the rest for the player. */
  const table = (name: string, x: number, z: number, turn: number, seats: number, color: number, shadeOver: boolean, guests: number) => {
    if (!put(name, x, z, turn, 0.4, 0.4, (b, lit) => F.cafe(b, lit, color, seats, shadeOver))) return;
    for (let i = 0; i < seats; i++) {
      const a = Math.PI / 2 + i * TAU / seats + turn, sx = x + Math.sin(a) * 0.72, sz = z + Math.cos(a) * 0.72;
      if (i < guests) who(sx, sz, a + Math.PI, 'sit'); else perches.push({ x: sx, y: land(sx, sz), z: sz, ry: a + Math.PI, label: 'Take a table', kind: 'dining', outX: x + Math.sin(a) * 1.5, outZ: z + Math.cos(a) * 1.5 });
      solids.add(solid(sx, sz, 0.2, 0.2, turn));
    }
    if (!shadeOver) night.fixture(x, land(x, z) + 0.9, z, 0.16, 0xffc060, 1.7, 0.45);
  };
  /** A rail across part of a deck, from u0 to u1 along one of its edges, that also keeps people in. */
  const rail = (d: Deck, edge: 'front' | 'left' | 'right', u0: number, u1: number, color?: number) => {
    const turn = edge === 'front' ? 0 : edge === 'right' ? Math.PI / 2 : -Math.PI / 2, off = (edge === 'front' ? d.hd : d.hw) - 0.1;
    clutter.put(d.x, d.y, d.z, d.ry + turn, b => K.railing(b, u0, u1, off, color));
    const p = local(d, d.ry + turn, (u0 + u1) / 2, off); solids.add(solid(p.x, p.z, (u1 - u0) / 2, 0.08, d.ry + turn));
  };
  return { put, who, perch, local, bench, table, rail, land };
}

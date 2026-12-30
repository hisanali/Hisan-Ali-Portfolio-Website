/**
 * Where everybody in a shop stands to do their work, and what their hands do there. A cashier is within reach of the
 * keys, a cook right in front of the stove; the work is done on the thing itself, never in the air beside it.
 */
import { PRODUCER_LAYOUT } from '../gfx/models';
import type { Look } from '../gfx/characters';
import type { DeedName } from '../gfx/people/deeds';
import { mindOf, time as clockNow } from '../gfx/mood';
import type { ItemKind, StaffDef, StationDef, Vec2 } from '../config/types';

export type Spot3 = readonly [number, number, number];
/** Work done in turns: a deed and where on the thing it happens; `null` lets the arms hang for a while. */
export type Turn = { deed: DeedName; at?: Spot3 } | null;
/** A machine in its own frame, front toward +z: how far from its middle somebody stands, and what they do there. */
interface Bench { x: number; back: number; turns: readonly Turn[] }

const wipe = (x: number, y: number, z = .32): Turn => ({ deed: 'polish', at: [x, y + .02, z] });
const jot: Turn = { deed: 'note' };
const BENCHES: Record<string, Bench> = {
  grill: { x: .06, back: .30, turns: [{ deed: 'grill', at: [.12, 1.16, .12] }, { deed: 'grill', at: [.12, 1.16, .12] }, null] },
  wok: { x: -.13, back: .28, turns: [{ deed: 'stir', at: [-.13, 1.13, .02] }, { deed: 'stir', at: [-.13, 1.13, .02] }, wipe(-.10, .98, .38)] },
  teabar: { x: -.35, back: .28, turns: [{ deed: 'froth', at: [-.32, 1.08, .34] }, wipe(-.35, .93), { deed: 'froth', at: [-.32, 1.08, .34] }, null] },
  espresso: { x: 0, back: .28, turns: [{ deed: 'froth', at: [.02, 1.10, .40] }, { deed: 'froth', at: [.02, 1.10, .40] }, wipe(0, .95, .38)] },
  oven: { x: -.45, back: .52, turns: [{ deed: 'peel', at: [-.42, 1.08, .74] }, { deed: 'peel', at: [-.42, 1.08, .74] }, null] },
  pizzaoven: { x: 0, back: .52, turns: [{ deed: 'peel', at: [.03, 1.09, .76] }, { deed: 'peel', at: [.03, 1.09, .76] }, null] },
  mixer: { x: .10, back: .26, turns: [{ deed: 'knead', at: [.12, .97, .26] }, { deed: 'knead', at: [.12, .97, .26] }, wipe(.12, .94)] },
  bench: { x: -.35, back: .26, turns: [{ deed: 'mend', at: [-.33, .97, .26] }, { deed: 'mend', at: [-.33, .97, .26] }, null] },
  softserve: { x: -.45, back: .30, turns: [{ deed: 'swirl', at: [-.40, 1.30, .28] }, { deed: 'swirl', at: [-.40, 1.30, .28] }, null] },
  blender: { x: -.50, back: .26, turns: [{ deed: 'chop', at: [-.48, .975, .24] }, { deed: 'chop', at: [-.48, .975, .24] }, wipe(-.45, .96)] },
  washer: { x: 0, back: .28, turns: [wipe(0, .96, .20), jot, wipe(.05, .96, .22)] },
  fountain: { x: -.45, back: .30, turns: [{ deed: 'froth', at: [-.42, 1.12, .36] }, wipe(-.40, .96, .36), null] },
  saw: { x: -.35, back: .28, turns: [{ deed: 'plane', at: [-.32, .98, .16] }, { deed: 'plane', at: [-.32, .98, .16] }, null] },
  joinery: { x: -.40, back: .28, turns: [{ deed: 'plane', at: [-.37, .98, .16] }, { deed: 'plane', at: [-.37, .98, .16] }, { deed: 'mend', at: [-.37, .95, .26] }] },
  upholstery: { x: -.30, back: .26, turns: [{ deed: 'mend', at: [-.28, 1.0, .26] }, { deed: 'mend', at: [-.28, 1.0, .26] }, null] },
  assembly: { x: -.40, back: .28, turns: [{ deed: 'mend', at: [-.38, .97, .28] }, { deed: 'mend', at: [-.38, .97, .28] }, jot] },
  robotcell: { x: -.70, back: .30, turns: [jot, null, jot] },
  press: { x: -.70, back: .32, turns: [jot, null] },
  cnc: { x: -.70, back: .32, turns: [jot, null] },
  keys: { x: -.45, back: .28, turns: [jot, wipe(-.30, .97), null] },
  printer: { x: -.40, back: .30, turns: [{ deed: 'tap', at: [-.38, 1.40, .30] }, jot, null] },
  popper: { x: -.45, back: .30, turns: [jot, null] },
  fryer: { x: 0, back: .32, turns: [{ deed: 'grill', at: [.05, 1.16, .16] }, null] },
  changer: { x: -.60, back: .32, turns: [jot, null] },
  sorter: { x: -.60, back: .34, turns: [jot, null, jot] },
  tank: { x: -.50, back: .36, turns: [jot, null] },
  pallet: { x: .20, back: .36, turns: [jot, null, jot] },
  crates: { x: .20, back: .36, turns: [jot, null, jot] },
};
/** Machines nobody stands at. */
const spin = (x: number, z: number, rot = 0): Vec2 => { const a = rot * Math.PI / 2, s = Math.sin(a), c = Math.cos(a); return [x * c + z * s, z * c - x * s]; };

export interface Work { x: number; z: number; /** Facing it. */ face: number; station: StationDef; turns: readonly Turn[] }
const works = new WeakMap<StationDef, Work | null>();
/** The place in front of a machine where it is worked, in the room, with everything on it in the room too. */
export function workOf(s: StationDef): Work | null {
  let w = works.get(s);
  if (w !== undefined) return w;
  w = null;
  if (s.type === 'producer' && BENCHES[s.model]) {
    const b = BENCHES[s.model], rot = s.rot ?? 0, [x, z] = spin(b.x, (PRODUCER_LAYOUT[s.model]?.d ?? 1) / 2 + b.back, rot);
    w = { x: s.x + x, z: s.z + z, face: rot * Math.PI / 2 + Math.PI, station: s, turns: b.turns.map(t => { if (!t?.at) return t; const [u, v] = spin(t.at[0], t.at[2], rot); return { deed: t.deed, at: [s.x + u, t.at[1], s.z + v] as const }; }) };
  }
  works.set(s, w);
  return w;
}
/** Where somebody waits for the next thing to do: at their machine, their till or their window. */
export function postOf(p: StaffDef, stations: readonly StationDef[], taken: Set<StationDef>): Vec2 {
  if (p.role === 'server') {
    const s = stations.find(q => q.id === p.station);
    if (s?.type !== 'service') return p.home;
    if (s.model === 'till') return [s.x + .86, s.z + .37];
    if (s.kind === 'counter') return [s.x + 1.13, s.z - .80];
    // A window, a pump or a washing bay: one short step nearer than they used to stand.
    const dx = s.x - p.home[0], dz = s.z - p.home[1], far = Math.hypot(dx, dz), step = s.kind === 'bay' ? .35 : .30;
    return far > 1.2 && far < 2.6 ? [p.home[0] + dx / far * step, p.home[1] + dz / far * step] : p.home;
  }
  if (p.role !== 'hauler' || p.vehicle) return p.home;
  // Their own machine first: the one whose goods they carry. Else the nearest that still wants somebody.
  const own = new Set(p.routes?.flatMap(r => r.from));
  let best: { work: Work; round: number } | null = null, near = 6.5;
  const rank = (s: StationDef) => !own.has(s.id) ? 2 : s.model === 'pallet' || s.model === 'crates' ? 1 : 0;
  for (const round of [0, 1, 2]) for (const s of (best && best.round < round ? [] : stations) as readonly StationDef[]) {
    const w: Work | null = taken.has(s) || rank(s) !== round ? null : workOf(s); if (!w) continue;
    const d = Math.hypot(w.x - p.home[0], w.z - p.home[1]); if (d < Math.min(near, round < 2 ? 6.5 : 3.4)) { near = d; best = { work: w, round }; }
  }
  if (!best) return p.home;
  taken.add(best.work.station);
  return [best.work.x, best.work.z];
}

/** Somebody who has not been drawn yet has no mind of their own so far. */
const seedOf = (look: Look) => mindOf(look)?.seed ?? 0;
/** Which of the turns it is; everybody has their own rhythm. */
/** What somebody minding a stall or a loading bay does while nothing comes in. */
const MINDING: readonly Turn[] = [{ deed: 'note' }, null, { deed: 'behind' }, { deed: 'phone' }, null, { deed: 'mug' }];
export const minding = (look: Look) => turnNow(MINDING, look, 12)?.deed;
export function turnNow(turns: readonly Turn[], look: Look, long = 13): Turn { const t = clockNow() / long + seedOf(look) * 17; return turns[Math.floor(t) % turns.length]; }
/** A place in the room, as the working hand of somebody at (x, z) who faces `rot` would call it. */
export function reachOf(look: Look, x: number, z: number, rot: number, at: Spot3, out: [number, number, number]) {
  const dx = at[0] - x, dz = at[2] - z, s = Math.sin(rot), c = Math.cos(rot);
  out[0] = (seedOf(look) > .88 ? 1 : -1) * (dx * c - dz * s); out[1] = at[1]; out[2] = dx * s + dz * c;
  return out;
}

/** What eating or drinking a thing looks like, and whether the whole of it is in the hand meanwhile. */
export const TASTE: Partial<Record<ItemKind, { deed: DeedName; whole: boolean }>> = {
  burger: { deed: 'burger', whole: true }, pizza: { deed: 'slice', whole: false }, noodles: { deed: 'noodles', whole: true },
  coffee: { deed: 'sip', whole: true }, water: { deed: 'sip', whole: true }, bottle: { deed: 'sip', whole: true }, milk: { deed: 'sip', whole: true },
  boba: { deed: 'boba', whole: true }, soda: { deed: 'boba', whole: true }, shake: { deed: 'boba', whole: true }, smoothie: { deed: 'boba', whole: true },
  icecream: { deed: 'cone', whole: true }, croissant: { deed: 'croissant', whole: true }, donut: { deed: 'donut', whole: true }, bread: { deed: 'croissant', whole: false },
  fruit: { deed: 'apple', whole: false }, popcorn: { deed: 'popcorn', whole: true }, chocolate: { deed: 'croissant', whole: false },
};

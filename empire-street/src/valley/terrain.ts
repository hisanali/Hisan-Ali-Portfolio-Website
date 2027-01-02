// The shape of the land. Natural ground is bent to meet every road, path, river bank and levelled
// pad, then baked into a grid. The mesh, footing, water depth and map all sample that same grid,
// so what is drawn is what is walked on. No rendering code lives here.

import { Lots } from './lots';
import { BOUNDS, COAST, PADS, SEA_LEVEL, railAt, railY } from './plan';
import { KERB, Network, riverAt, type Hit } from './network';
import type { Paving } from './paving';
import { garageFloor } from './garage-plan';
import { DECKS, POND, deckAt, deckY, pondAt } from './parkland';

export const GRID = 3;
const MARGIN = 27;
export const X0 = BOUNDS.x0 - MARGIN, Z0 = BOUNDS.z0 - MARGIN;
export const NX = Math.round((BOUNDS.x1 - BOUNDS.x0 + 2 * MARGIN) / GRID) + 1;
export const NZ = Math.round((BOUNDS.z1 - BOUNDS.z0 + 2 * MARGIN) / GRID) + 1;
/** How far the land mesh is tucked beneath a road, and how wide the verge that hides it is. */
const TUCK = 0.5;
/** Every road and path keeps at least this much air above the land mesh. */
const CLEAR = 0.06;
export const VERGE = 1.7;
export const VERGE_DROP = 0.5;
/** Beyond the verge an earth bank carries on down, so that a road on a hillside never ends in a little cliff. */
export const BANK = 2.6;
export const BANK_FALL = 0.62;
/** The most that anybody drops in one stride: a kerb or a step, not a ledge. */
const LEDGE = 0.24;
const PADDLE = 0.16;

export const clamp01 = (v: number) => v < 0 ? 0 : v > 1 ? 1 : v;
export const smooth = (a: number, b: number, v: number) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (x: number, z: number) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x: number, z: number) {
  const ix = Math.floor(x), iz = Math.floor(z);
  let u = x - ix, v = z - iz;
  u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
  const a = hash(ix, iz), b = hash(ix + 1, iz), c = hash(ix, iz + 1), d = hash(ix + 1, iz + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export const fbm = (x: number, z: number) => (noise(x, z) - 0.5) + 0.5 * (noise(x * 2.1 + 7, z * 2.1 + 3) - 0.5) + 0.25 * (noise(x * 4.3 + 1, z * 4.3 + 9) - 0.5);

export function coastZ(x: number) {
  let i = 0;
  while (i < COAST.length - 2 && COAST[i + 1][0] < x) i++;
  const [ax, az] = COAST[i], [bx, bz] = COAST[i + 1];
  const u = clamp01((x - ax) / (bx - ax));
  return az + (bz - az) * u * u * (3 - 2 * u);
}

const RISE: [number, number][] = [
  [-900, 150], [-560, 124], [-450, 104], [-370, 78], [-310, 57], [-245, 41], [-185, 26], [-135, 15.5], [-90, 9.8], [-40, 7.2], [40, 5.3], [110, 4.4], [170, 3.6], [400, 3.6],
];
function rise(z: number) {
  let i = 0;
  while (i < RISE.length - 2 && RISE[i + 1][0] < z) i++;
  const [az, ay] = RISE[i], [bz, by] = RISE[i + 1];
  return ay + (by - ay) * clamp01((z - az) / (bz - az));
}
const hump = (x: number, z: number, cx: number, cz: number, r: number, h: number) => h * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (r * r));

/** The land before anybody built on it. */
export function natural(x: number, z: number) {
  const inland = coastZ(x) - z;
  if (inland < 0) return SEA_LEVEL - 0.15 - Math.min(9, -inland * 0.1);
  const north = smooth(-60, -260, z), far = smooth(-300, -520, z);
  let y = rise(z);
  y += fbm(x / 46, z / 46) * (1 + 13 * north) + fbm(x / 13, z / 13) * (0.35 + 2.6 * north);
  y += hump(x, z, -266, -36, 52, 9) + hump(x, z, 224, -150, 60, 11) + hump(x, z, -20, -330, 70, 9);
  // The mountains behind the pass, and the hills that close the valley on either side.
  const crest = 1 - Math.abs(2 * noise(x / 118 + 3.3, z / 118) - 1);
  y += far * (crest * crest * 62 - 8 + fbm(x / 34, z / 34) * 24);
  y += smooth(300, 470, Math.abs(x + 6)) * smooth(96, -90, z) * (30 + 26 * crest);
  const shore = smooth(0, 34, inland);
  return (SEA_LEVEL - 0.12) + (y - SEA_LEVEL + 0.12) * shore;
}

export class Terrain {
  /** Ground height at each grid point, and the height of the drawn mesh there (tucked beneath roads). */
  readonly land = new Float32Array(NX * NZ);
  readonly mesh = new Float32Array(NX * NZ);
  /** Squares and courts laid over the land, once they are built. */
  paving?: Paving;
  /** Plots for the businesses, each levelled to its own floor. */
  readonly lots: Lots;
  /** `slow`: the caller works through `bake` a piece at a time, so that the page stays alive meanwhile. */
  constructor(readonly net: Network, slow = false) {
    this.lots = new Lots(net, natural, (x, z) => this.ground(x, z));
    if (!slow) for (const _ of this.bake());
  }

  *bake(): Generator<void> {
    const n = NX * NZ, base = new Float32Array(n), offset = new Float32Array(n), fixed = new Uint8Array(n), tucked = new Uint8Array(n);
    for (let iz = 0; iz < NZ; iz++) for (let ix = 0; ix < NX; ix++) {
      if (!ix && iz % 6 === 0) yield;
      const i = iz * NX + ix, x = X0 + ix * GRID, z = Z0 + iz * GRID;
      base[i] = natural(x, z);
      const hit = this.net.query(x, z);
      const water = riverAt(x, z), bed = this.lots.bed(x, z, 4.3);
      if (bed !== undefined && !(hit && hit.d < (this.lots.distance(x, z) < 0 ? 0.25 : 2.4))) { fixed[i] = 1; offset[i] = bed - base[i]; continue; }
      if (hit && !hit.span && hit.d < 2.4 && !(water.d < -0.5 && hit.d > 0.5)) {
        fixed[i] = 1; offset[i] = hit.y - 0.05 - base[i];
        if (hit.d < 0.25) tucked[i] = 1;
      } else if (water.d < (z > coastZ(x) - 6 ? 0 : 1.6) && z < coastZ(x) + 40) {
        const t = clamp01(-water.d / water.hw), depth = Math.min(2.4, 0.6 + water.hw * 0.16);
        const bed = water.level - 0.22 - depth * (1 - (1 - t) ** 2);
        fixed[i] = 1; offset[i] = (water.d < 0 ? bed : water.level + 0.08 + 0.28 * water.d) - base[i];
      } else if (pondAt(x, z) < 1.7) {
        const d = pondAt(x, z), t = clamp01(-d / 5);
        fixed[i] = 1; offset[i] = (d < 0 ? POND.level - 0.2 - 1.15 * (1 - (1 - t) ** 2) : POND.level + 0.14 + 0.2 * d) - base[i];
      } else if (railAt(x, z, 0.8)) {
        // The trackbed, in a cutting where it runs into the hill. The land closes over it at the portal.
        const r = railAt(x, z, 0.8)!;
        fixed[i] = 1; offset[i] = z < r.portal + 1 ? 0 : railY(r, z) - base[i];
      } else {
        const pad = PADS.find(p => Math.abs(x - p.x) <= p.w / 2 && Math.abs(z - p.z) <= p.d / 2);
        if (pad) { fixed[i] = 1; offset[i] = pad.y - base[i]; }
      }
    }
    // Let each fixed height fade into the natural ground around it (a screened membrane).
    const keep = 4 + (GRID / 13) ** 2;
    for (let pass = 0; pass < 90; pass++) for (let iz = (pass % 12 || (yield), 1); iz < NZ - 1; iz++) for (let ix = 1 + (iz + pass) % 2; ix < NX - 1; ix += 2) {
      const i = iz * NX + ix;
      if (!fixed[i]) offset[i] += 1.55 * ((offset[i - 1] + offset[i + 1] + offset[i - NX] + offset[i + NX]) / keep - offset[i]);
    }
    for (let i = 0; i < n; i++) {
      this.land[i] = base[i] + offset[i];
      // The meadow dips lower than the pond to the south, so the pond has a low rim there.
      if (!fixed[i] && this.land[i] < POND.level + 0.42) { const d = pondAt(X0 + (i % NX) * GRID, Z0 + Math.floor(i / NX) * GRID); if (d < 9) this.land[i] = Math.max(this.land[i], POND.level + 0.42 - 0.06 * d); }
      this.mesh[i] = this.land[i] - (tucked[i] ? TUCK : 0);
    }
    for (const d of DECKS) if (d.from) d.y = this.landHeight(d.from[0], d.from[1]) + d.lift;
    yield;
    yield* this.clear();
  }

  /** Three-metre triangles can cut the corner of a steep bend. Lower any that reach a road or path. */
  private *clear(): Generator<void> {
    const press = (x: number, z: number, y: number) => {
      const over = this.meshHeight(x, z) - (y - CLEAR);
      if (over <= 0) return;
      const ix = Math.floor((x - X0) / GRID), iz = Math.floor((z - Z0) / GRID), i = iz * NX + ix;
      const u = (x - X0) / GRID - ix, v = (z - Z0) / GRID - iz;
      for (const k of [i, u > v ? i + 1 : i + NX, i + NX + 1]) this.mesh[k] -= over;
    };
    // What to press is the same both times round.
    const spots: number[] = [];
    for (const j of this.net.junctions.values()) for (let x = j.x - j.radius; x <= j.x + j.radius; x += 0.45) for (let z = j.z - j.radius; z <= j.z + j.radius; z += 0.45) {
      const hit = this.net.query(x, z);
      if (hit?.junction === j && hit.d <= 0.2) spots.push(x, z, j.y);
    }
    for (let pass = 0; pass < 2; pass++) {
      yield;
      for (const e of this.net.edges) for (let s = e.t0; s <= e.t1; s += 0.6) {
        if (e.span && s > e.span.s0 - 0.5 && s < e.span.s1 + 0.5) continue;
        // A little beyond the edge as well, where a trail is cut into a steep bank.
        const c = this.net.frame(e, s, 0), end = e.right + 0.3;
        for (let lat = -e.left - 0.3; ; lat = Math.min(lat + 0.5, end)) { press(c.x - c.tz * lat, c.z + c.tx * lat, c.y); if (lat >= end) break; }
      }
      yield;
      for (let i = 0; i < spots.length; i += 3) press(spots[i], spots[i + 1], spots[i + 2]);
      for (const l of this.lots.plots) for (let x = l.rect.x0; x <= l.rect.x1; x += 0.75) for (let z = l.rect.z0, end = l.edgeAt(x).z; z <= end; z += 0.75) {
        const w = l.place.toWorld({ x, z });
        press(w.x, w.z, l.surface(x, z));
      }
      for (const d of DECKS) {
        const nu = Math.max(12, Math.ceil(d.hw / 0.4)), nv = Math.max(12, Math.ceil(d.hd / 0.4));
        for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = d.hw * (2 * i / nu - 1), v = d.hd * (2 * j / nv - 1), x = d.x + u * d.c + v * d.s, z = d.z - u * d.s + v * d.c; press(x, z, deckY(d, x, z) - 0.12); }
      }
    }
  }

  /** Height on the drawn triangles; the diagonal runs from north-west to south-east in every cell. */
  private on(grid: Float32Array, x: number, z: number) {
    const fx = (x - X0) / GRID, fz = (z - Z0) / GRID;
    if (fx < 0 || fz < 0 || fx >= NX - 1 || fz >= NZ - 1) return natural(x, z);
    const ix = Math.floor(fx), iz = Math.floor(fz), u = fx - ix, v = fz - iz, i = iz * NX + ix;
    const a = grid[i], b = grid[i + 1], c = grid[i + NX], d = grid[i + NX + 1];
    return u > v ? a + (b - a) * u + (d - b) * v : a + (c - a) * v + (d - c) * u;
  }
  meshHeight(x: number, z: number) { return this.on(this.mesh, x, z); }
  landHeight(x: number, z: number) { return this.on(this.land, x, z); }

  /** Where feet and wheels rest, on whatever is there: carriageway, pavement, deck, verge or open ground. */
  /** Floors and front steps of the houses that can be walked into. */
  rooms?: (x: number, z: number) => number | undefined;
  ground(x: number, z: number, hit?: Hit) { return this.rooms?.(x, z) ?? this.open(x, z, hit); }
  /** The same, as it is out in the open. */
  open(x: number, z: number, hit: Hit | undefined = this.net.query(x, z)) {
    if (hit && hit.d <= 0) return hit.y;
    const storey = garageFloor(x, z);
    if (storey !== undefined) return storey;
    const lot = this.lots.height(x, z);
    if (lot !== undefined) return lot;
    const deck = deckAt(x, z);
    if (deck) return deckY(deck, x, z);
    const stone = this.paving?.height(x, z);
    if (stone !== undefined) return stone;
    const y = this.meshHeight(x, z);
    if (!hit || hit.span || hit.d >= VERGE + BANK) return y;
    if (hit.d < VERGE) return Math.max(y, hit.y - VERGE_DROP * hit.d / VERGE);
    return Math.max(y, this.bank(x, z, hit.y - VERGE_DROP - (hit.d - VERGE) * BANK_FALL, (hit.d - VERGE) / BANK, y));
  }
  /** Height of a road's bank, `k` of the way down it. It runs out onto the land at its foot; only over a real drop does it end in a ledge. */
  bank(x: number, z: number, high: number, k: number, y = this.meshHeight(x, z)) {
    const over = high - this.washed(x, z) - y; if (over <= 0) return y + over;
    const u = Math.min(1, Math.max(0, (over - 1.3) / 1.1)), ledge = u * u * (3 - 2 * u);
    return y + over * (1 - (1 - ledge) * Math.min(1, Math.max(0, (k - 0.3) / 0.7)));
  }
  /** How far a bank is worn away beside the river, so that it never juts out over the water. */
  washed(x: number, z: number) { return 1.7 * Math.max(0, 1.6 - riverAt(x, z).d); }

  /** Slope along a heading, as rise over run. */
  slope(x: number, z: number, dx: number, dz: number, reach = 0.8) {
    return (this.ground(x + dx * reach, z + dz * reach) - this.ground(x - dx * reach, z - dz * reach)) / (2 * reach);
  }

  /** Height a wheel rolls at, heading (dx, dz): round as it is, it takes a kerb as a short ramp and never as a jump. */
  wheel(x: number, z: number, dx: number, dz: number) {
    const base = this.ground(x, z); let y = base;
    // Past a parapet or a quay the ground is a long way down, and no wheel is there.
    for (const d of [-0.34, -0.17, 0.17, 0.34]) { const h = this.ground(x + dx * d, z + dz * d); y += Math.abs(h - base) < 0.6 ? h : base; }
    return y / 5;
  }
  /** A bicycle's two wheels: its height half way between them, and its tilt. */
  cycle(x: number, z: number, rot: number) {
    const s = Math.sin(rot), c = Math.cos(rot), base = this.ground(x, z), at = (d: number) => { const h = this.wheel(x + s * d, z + c * d, s, c); return Math.abs(h - base) < 0.6 ? h : base; };
    const f = at(0.55), b = at(-0.55); return { y: (f + b) / 2, pitch: Math.atan2(f - b, 1.1) };
  }

  /** Depth of water over open ground here; zero or less on dry land. */
  depth(x: number, z: number) { return deckAt(x, z) ? -1 : this.water(x, z); }
  /** The same, whatever has been built over the water. */
  water(x: number, z: number) {
    const y = this.landHeight(x, z), r = riverAt(x, z);
    const sea = z > coastZ(x) - 40 ? SEA_LEVEL - y : -1;
    return Math.max(sea, r.d < 1.6 ? r.level - y : -1, pondAt(x, z) < 1.7 ? POND.level - y : -1);
  }

  /** May somebody on foot or on a bicycle move from one spot to the next? */
  canStep(x0: number, z0: number, x: number, z: number, riding = false, /** Planning a way over the land itself, whatever steps stand on it. */ bare = false) {
    if (x < BOUNDS.x0 || x > BOUNDS.x1 || z < BOUNDS.z0 || z > BOUNDS.z1) return false;
    const hit = this.net.query(x, z);
    // (Dry land that merely has a bridge for its nearest road is open ground like any other.)
    if (hit?.span && hit.d < 0.35) {
      // Parapets: a bridge is entered only from its ends, never up through its side.
      if (hit.d > -0.42) return false;
      const was = this.net.query(x0, z0);
      return !!was && was.d <= 0.1;
    }
    // Nobody walks off a ledge: they are turned along it instead.
    const run = Math.hypot(x - x0, z - z0);
    const at = (x: number, z: number, hit?: Hit) => bare ? this.open(x, z, hit) : this.ground(x, z, hit);
    // Looked at a hand's breadth at a time, so that a bicycle at speed does not leap one between two frames.
    // A bandstand, a terrace or a flight of stairs has a floor of its own, with a step up to it.
    const stage = deckAt(x, z) || deckAt(x0, z0) ? 0.85 : 0, down = stage || LEDGE, up = stage || 0.45;
    for (let i = 1, n = Math.max(1, Math.min(4, Math.ceil(run / 0.12))), y = at(x0, z0); i <= n; i++) {
      const next = i === n ? at(x, z, hit) : at(x0 + (x - x0) * i / n, z0 + (z - z0) * i / n);
      if (y - next > down + 0.95 * run / n || next - y > up + 1.15 * run / n) return false;
      y = next;
    }
    if (hit && hit.d <= 0) return true;
    const was = this.net.query(x0, z0);
    if (was?.span && was.d <= 0) return false;
    // The sea shelves gently and is there to swim in. A stream or a pond is for paddling at its very edge.
    const deep = this.depth(x, z);
    if (deep > (z > coastZ(x) - 40 ? 0.45 : PADDLE) && deep >= this.depth(x0, z0)) return false;
    if (run < 1e-5) return true;
    const dx = (x - x0) / run, dz = (z - z0) / run;
    const climb = (this.ground(x0 + dx * 0.7, z0 + dz * 0.7) - this.ground(x0, z0)) / 0.7;
    // Nobody rides straight up a bank or over a drop; along it, or slantwise, they can.
    // Down is another matter: a hillside that is only steep is ridden down with the brakes on.
    return riding ? climb < 0.62 && climb > -1.5 : climb < 1.15 && climb > -2.4;
  }
}

export { KERB };

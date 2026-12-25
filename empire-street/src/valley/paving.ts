// Stone laid between the buildings: squares, courts and the backs of town streets. It lies a few
// centimetres over the land and tucks under the pavements, with edges cut to the exact shape.
// Drawing and footing read the same grid, so what is drawn is what is walked on.

import { PLAZAS, TOWNS, type PlazaPlan, type TownPlan } from './plan';
import { KERB, type Network } from './network';
import { GRID, X0, Z0, noise, smooth, type Terrain } from './terrain';

const CELL = GRID / 2;
/** How far the stone runs on beneath a pavement, and how far below its surface. */
const UNDER = 0.25, LIP = 0.025;

/** Signed distance to a polygon: negative inside. */
export function polyDistance(p: [number, number][], x: number, z: number) {
  let best = Infinity, inside = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [ax, az] = p[i], [bx, bz] = p[j], ex = bx - ax, ez = bz - az;
    let t = ((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez); t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = x - ax - ex * t, pz = z - az - ez * t, q = px * px + pz * pz;
    if (q < best) best = q;
    if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) inside = !inside;
  }
  return inside ? -Math.sqrt(best) : Math.sqrt(best);
}
/** The box round each square, so that a point far from one is told apart at a glance. */
const boxes = PLAZAS.map(p => { const x = p.poly.map(q => q[0]), z = p.poly.map(q => q[1]); return [Math.min(...x), Math.max(...x), Math.min(...z), Math.max(...z)]; });
export const plazaAt = (x: number, z: number, gap = 0): PlazaPlan | undefined => PLAZAS.find((p, i) => {
  const b = boxes[i];
  return x > b[0] - gap && x < b[1] + gap && z > b[2] - gap && z < b[3] + gap && polyDistance(p.poly, x, z) < gap;
});

export interface Tile { x: number; y: number; z: number }
interface Patch { town: TownPlan; ix: number; iz: number; nx: number; nz: number; f: Float32Array; h: Float32Array }

export class Paving {
  readonly patches: Patch[] = [];
  constructor(private net: Network, private terrain: Terrain, slow = false) { if (!slow) for (const _ of this.build()); }
  /** Lay it a piece at a time. */
  *build(): Generator<void> {
    // The evening square lies north of its street, so each town's grid also covers its squares.
    for (const town of TOWNS) {
      const mine = PLAZAS.filter(p => polyDistance(town.poly, p.cx, p.cz) < 40), all = [town.poly, ...mine.map(p => p.poly)].flat();
      this.patches.push(yield* this.lay(town, mine, all));
    }
  }

  private *lay(town: TownPlan, plazas: PlazaPlan[], all: [number, number][]): Generator<void, Patch> {
    const lo = (k: 0 | 1, o: number) => Math.floor((Math.min(...all.map(p => p[k])) - 4 - o) / GRID) * 2;
    const hi = (k: 0 | 1, o: number) => Math.ceil((Math.max(...all.map(p => p[k])) + 4 - o) / GRID) * 2;
    const ix = lo(0, X0), iz = lo(1, Z0), nx = hi(0, X0) - ix + 1, nz = hi(1, Z0) - iz + 1;
    const f = new Float32Array(nx * nz), h = new Float32Array(nx * nz), road = new Float32Array(nx * nz), street = new Float32Array(nx * nz).fill(1e3), low = new Float32Array(nx * nz), back = new Uint8Array(nx * nz);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      if (!i && j % 24 === 0) yield;
      const k = j * nx + i, x = X0 + (ix + i) * CELL, z = Z0 + (iz + j) * CELL, hit = this.net.query(x, z);
      const land = this.terrain.landHeight(x, z);
      road[k] = hit ? hit.d : 9; low[k] = land + 0.012;
      if (hit && hit.edge?.kind !== 'bikeway') street[k] = hit.d;
      let y = land + 0.045;
      if (hit && !hit.span) {
        // Over a carriageway the edge is worked out from the pavement beside it.
        const foot = hit.edge?.foot ?? hit.junction?.foot, top = hit.y + (!foot && hit.d < 0 && hit.kerb < 0.02 ? KERB : 0);
        y = Math.max((top - LIP) + (y - top + LIP) * smooth(1.2, 3.2, hit.d), land + 0.02);
        if (hit.d < 0) y = Math.min(y, top - 0.014);
      }
      h[k] = y;
    }
    // On curves and slopes a triangle can still cross the kerb between two corners: press those down.
    // The streets don't move between rounds, so the points that matter are looked up once: cell, u, v, height.
    const near: number[] = [];
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      if (!i && j % 24 === 0) yield;
      const k = j * nx + i;
      const r0 = road[k], r1 = road[k + 1], r2 = road[k + nx], r3 = road[k + nx + 1];
      // Every point of a cell is within its diagonal of each corner; cells wholly outside or deep inside have none.
      if (Math.min(r0, r1, r2, r3) > 0 || Math.max(r0, r1, r2, r3) < -UNDER - 0.2 - CELL * 1.5) continue;
      for (let a = 0; a <= 4; a++) for (let c = 0; c <= 4; c++) {
        const hit = this.net.query(X0 + (ix + i + a / 4) * CELL, Z0 + (iz + j + c / 4) * CELL);
        if (!hit || hit.span || hit.d > 0 || hit.d < -UNDER - 0.2) continue;
        near.push(k, a / 4, c / 4, hit.y);
      }
    }
    for (let round = 0; round < 3; round++) for (let n = 0; n < near.length; n += 4) {
      const k = near[n], u = near[n + 1], v = near[n + 2]; {
        const corners: [number, number][] = [[k, 1 - Math.max(u, v)], [u > v ? k + 1 : k + nx, Math.abs(u - v)], [k + nx + 1, Math.min(u, v)]];
        const over = corners.reduce((y, [q, w]) => y + h[q] * w, 0) - near[n + 3] + 0.012, under = corners.filter(([q]) => road[q] < 0.3), share = under.reduce((n, [, w]) => n + w, 0);
        if (over > 0 && share > 0.02) for (const [q] of under) {
          h[q] = Math.max(low[q], h[q] - over / share);
          // Too steep to tuck under: the stone stops short of the kerb here instead.
          if (round === 2) for (const [c0] of corners) back[c0] = 1;
        }
      }
    }
    // Walking distance to the nearest street, spread across the grid from the edges of the roads.
    const pass = (from: number, to: number, step: number, near: [number, number][]) => {
      for (let j = from; j !== to; j += step) for (let q = 0; q < nx; q++) {
        const i = step > 0 ? q : nx - 1 - q, k = j * nx + i;
        for (const [di, dj] of near) { const a = i + di, b = j + dj; if (a >= 0 && b >= 0 && a < nx && b < nz) street[k] = Math.min(street[k], street[b * nx + a] + CELL * (di && dj ? 1.36 : 0.96)); }
      }
    };
    pass(0, nz, 1, [[-1, 0], [0, -1], [-1, -1], [1, -1]]);
    pass(nz - 1, -1, -1, [[1, 0], [0, 1], [1, 1], [-1, 1]]);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      if (!i && j % 24 === 0) yield;
      const k = j * nx + i, x = X0 + (ix + i) * CELL, z = Z0 + (iz + j) * CELL;
      const wobble = (noise(x * 0.31, z * 0.31) - 0.5) * 1.7;
      let v = Math.max(polyDistance(town.poly, x, z), street[k] - town.depth + wobble);
      for (const p of plazas) v = Math.min(v, polyDistance(p.poly, x, z) - 2.6);
      f[k] = Math.max(v, (back[k] ? 0.12 : -UNDER) - road[k], -0.04 - this.terrain.lots.distance(x, z));
    }
    return { town, ix, iz, nx, nz, f, h };
  }

  private sample(x: number, z: number): { f: number; h: number } | undefined {
    for (const p of this.patches) {
      const gx = (x - X0) / CELL - p.ix, gz = (z - Z0) / CELL - p.iz, i = Math.floor(gx), j = Math.floor(gz);
      if (i < 0 || j < 0 || i >= p.nx - 1 || j >= p.nz - 1) continue;
      const u = gx - i, v = gz - j, k = j * p.nx + i;
      const on = (g: Float32Array) => { const a = g[k], b = g[k + 1], c = g[k + p.nx], d = g[k + p.nx + 1]; return u > v ? a + (b - a) * u + (d - b) * v : a + (c - a) * v + (d - c) * u; };
      const f = on(p.f);
      if (f < 0) return { f, h: on(p.h) };
    }
    return undefined;
  }
  /** Height of the stone here, or nothing where the ground is unpaved. */
  height(x: number, z: number) { return this.sample(x, z)?.h; }
  /** Is this spot well inside the stone, so that no grass verge is needed? */
  covers(x: number, z: number, by = 0.3) { const s = this.sample(x, z); return !!s && s.f < -by; }

  /** Every paved triangle, cut where the paving ends. Corners run clockwise seen from below. */
  *tiles(): Generator<[town: TownPlan, a: Tile, b: Tile, c: Tile]> {
    for (const p of this.patches) for (let j = 0; j < p.nz - 1; j++) for (let i = 0; i < p.nx - 1; i++) {
      const at = (di: number, dj: number) => { const k = (j + dj) * p.nx + i + di; return { x: X0 + (p.ix + i + di) * CELL, z: Z0 + (p.iz + j + dj) * CELL, y: p.h[k], f: p.f[k] }; };
      const a = at(0, 0), b = at(1, 0), c = at(0, 1), d = at(1, 1);
      for (const tri of [[a, d, b], [a, c, d]]) {
        if (tri.every(q => q.f >= 0)) continue;
        const cut: Tile[] = [];
        for (let k = 0; k < 3; k++) {
          const q = tri[k], n = tri[(k + 1) % 3];
          if (q.f < 0) cut.push(q);
          if ((q.f < 0) !== (n.f < 0)) { const t = q.f / (q.f - n.f); cut.push({ x: q.x + (n.x - q.x) * t, y: q.y + (n.y - q.y) * t, z: q.z + (n.z - q.z) * t }); }
        }
        for (let k = 1; k < cut.length - 1; k++) yield [p.town, cut[0], cut[k], cut[k + 1]];
      }
    }
  }
}

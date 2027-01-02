// Where Central Park's pond lies and where the timber decks and jetties stand. Shape only: the land,
// the water, the map and the scenery all read these numbers, so none of them can disagree.

import { river } from './network';
import { deck, deckY, type Deck } from './deck';
import { COAST_DECKS } from './coast';
import { RAIL_DECKS } from './rails';
import { UPLAND_DECKS } from './upland';
import { PORT_DECKS } from './wharf';
import { G } from './garage-plan';

export { deckY, type Deck };

/** The pond: a soft, uneven oval that the land is dug out to hold. */
export const POND = { x: 26, z: -27, rx: 10.2, rz: 7.8, level: 5.72, reach: 14 };
const wobble = (a: number) => 1 + 0.09 * Math.sin(2 * a + 0.7) + 0.07 * Math.sin(3 * a + 2.1) + 0.03 * Math.sin(5 * a);
/** Distance from the water's edge, negative over water. Exact at the edge and near enough beyond it. */
export function pondAt(x: number, z: number) {
  const dx = x - POND.x, dz = z - POND.z, r = Math.hypot(dx, dz);
  if (r > POND.reach + 8) return r - POND.reach;
  if (r < 0.01) return -POND.rz;
  return r - pondRadius(Math.atan2(dz, dx));
}
const pondRadius = (a: number) => wobble(a) / Math.hypot(Math.cos(a) / POND.rx, Math.sin(a) / POND.rz);
/** A point on the shore, `out` metres beyond the water. The angle runs from east towards south. */
export function shore(a: number, out = 0) {
  const r = pondRadius(a) + out;
  return { x: POND.x + r * Math.cos(a), z: POND.z + r * Math.sin(a) };
}

/** The river's edge at a latitude: `side` is 1 on the west bank and -1 on the east. `ry` faces the water. */
export function bankAt(z: number, side: 1 | -1, out = 0) {
  let i = 0;
  for (let k = 1; k < river.n; k++) if (Math.abs(river.z[k] - z) < Math.abs(river.z[i] - z)) i = k;
  const lat = side * (river.hw[i] + out);
  return { x: river.x[i] - river.tz[i] * lat, z: river.z[i] + river.tx[i] * lat, level: river.level[i], ry: Math.atan2(side * river.tz[i], -side * river.tx[i]) };
}

const jetty = (key: string, z: number, side: 1 | -1, out: number, back = 1.3) => {
  const b = bankAt(z, side), m = (out - back) / 2;
  return deck(key, 'jetty', b.x + Math.sin(b.ry) * m, b.z + Math.cos(b.ry) * m, b.ry, 0.95, (out + back) / 2, { y: b.level + 0.36 });
};
const landing = shore(-Math.PI / 2 + 0.42, -1.1);
export const DECKS: Deck[] = [
  // Outside the boathouse, half over the water.
  deck('boathouse', 'terrace', 16.6, -27.4, Math.PI / 2, 4.6, 2.7, { y: POND.level + 0.74 }),
  deck('pond-jetty', 'jetty', landing.x, landing.z, 0, 0.95, 2.5, { y: POND.level + 0.4 }),
  // Willow Tables, on posts above the river.
  deck('willow', 'terrace', -42.4, 5.4, -Math.PI / 2, 4.6, 4.2, { from: [-38, 5.4], lift: 0.12 }),
  jetty('mill-jetty', -14, -1, 4.6), jetty('print-jetty', 67, 1, 5), jetty('quay-jetty', 124, -1, 5.6), jetty('old-jetty', 128, 1, 5.2),
  // The bandstand's floor. Its shape is round, so only `hw` counts.
  deck('bandstand', 'stage', -9, -56, 0, 3.0, 3.0, { from: [-9, -56], lift: 0.62 }),
  ...COAST_DECKS, ...UPLAND_DECKS, ...RAIL_DECKS, ...PORT_DECKS,
  // The airport car park and the tarmac in front of it.
  deck('garage', 'platform', (G.x0 + G.x1) / 2, (G.z0 + G.z1) / 2 + 3, 0, (G.x1 - G.x0) / 2 + 0.3, (G.z1 - G.z0) / 2 + 3.3, { y: G.street }),
];
/** Every deck by the 8 metre squares it touches, so that a look-up reads only the few nearby. */
const near = new Map<number, Deck[]>(), CELL = 8, GROW = 3, cell = (i: number, j: number) => (i + 200) * 1000 + j + 200;
for (const d of DECKS) {
  const rx = Math.abs(d.c) * d.hw + Math.abs(d.s) * d.hd + GROW, rz = Math.abs(d.s) * d.hw + Math.abs(d.c) * d.hd + GROW;
  for (let i = Math.floor((d.x - rx) / CELL); i <= Math.floor((d.x + rx) / CELL); i++) for (let j = Math.floor((d.z - rz) / CELL); j <= Math.floor((d.z + rz) / CELL); j++) {
    const k = cell(i, j), c = near.get(k); if (c) c.push(d); else near.set(k, [d]);
  }
}
/** The deck underfoot, or the highest where two meet. `grow` widens every deck by up to three metres. */
export function deckAt(x: number, z: number, grow = 0, only?: (d: Deck) => boolean) {
  let best: Deck | undefined, top = -Infinity;
  for (const d of near.get(cell(Math.floor(x / CELL), Math.floor(z / CELL))) ?? []) {
    const dx = x - d.x, dz = z - d.z;
    if (d.round ? Math.hypot(dx, dz) > d.hw + grow : Math.abs(dx * d.c - dz * d.s) > d.hw + grow || Math.abs(dx * d.s + dz * d.c) > d.hd + grow) continue;
    if (only && !only(d)) continue;
    const y = deckY(d, x, z); if (y > top) { top = y; best = d; }
  }
  return best;
}

/** The parts of the park with a shape of their own. Distances are negative inside. */
export const ROSES = { x: 27, z: -1, r: 8.3 }, SAND = { x: -1, z: -24, rx: 6, rz: 4.6 };
export const rosesAt = (x: number, z: number) => Math.hypot(x - ROSES.x, z - ROSES.z) - ROSES.r;
export function sandAt(x: number, z: number) {
  const dx = x - SAND.x, dz = z - SAND.z, r = Math.hypot(dx, dz);
  return r < 0.01 ? -SAND.rz : r * (1 - 1 / Math.pow(Math.pow(Math.abs(dx / SAND.rx), 3) + Math.pow(Math.abs(dz / SAND.rz), 3), 1 / 3));
}
/** A point on the sand's edge. */
export function sandEdge(a: number) {
  const c = Math.cos(a), s = Math.sin(a), r = 1 / Math.pow(Math.pow(Math.abs(c / SAND.rx), 3) + Math.pow(Math.abs(s / SAND.rz), 3), 1 / 3);
  return { x: SAND.x + r * c, z: SAND.z + r * s };
}

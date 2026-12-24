// The shape of the coast: the pier, the marina and its breakwater, the café deck, the bathing raft,
// and where people may swim. Shape only, like parkland.ts: every other file reads these numbers.

import { deck, type Deck } from './deck';

export const PIER = { x: -122, y: 2.42, z0: 194.3, z1: 246 };
/** Marina: the quay's walking surface, the floating walkways and the lighthouse at the harbour mouth. */
export const QUAY = { x: 72, z: 192, y: 2.75, hw: 24, hd: 9 }, FLOAT = 0.95, SPINES = [60, 86], FINGERS = [216, 224, 232, 240], LIGHT = { x: 69, z: 256.5, y: 1.95 };
export const LOOKOUT = { x: -53, z: 187.5, hw: 9, hd: 5.6 }, CAFE = { x: -90, z: 199.6 }, RAFT = { x: -157, z: 238 };

/** The breakwater, from the shore to the lighthouse. */
export const MOLE: [number, number][] = [[109, 183], [110, 204], [108, 226], [98, 245], [84, 254.5], [LIGHT.x, LIGHT.z]];
const mole = () => {
  const out: Deck[] = [];
  MOLE.forEach(([x, z], i) => {
    const end = i === MOLE.length - 1;
    if (i) out.push(deck('mole-joint' + i, 'mole', x, z, 0, end ? 5 : 2.1, end ? 5 : 2.1, { y: LIGHT.y, round: true }));
    if (end) return;
    const [nx, nz] = MOLE[i + 1], l = Math.hypot(nx - x, nz - z);
    out.push(deck('mole' + i, 'mole', (x + nx) / 2, (z + nz) / 2, Math.atan2(nx - x, nz - z), 2.1, l / 2, { y: LIGHT.y }));
  });
  return out;
};

export const COAST_DECKS: Deck[] = [
  deck('pier', 'pier', PIER.x, (PIER.z0 + PIER.z1) / 2, 0, 2.3, (PIER.z1 - PIER.z0) / 2, { y: PIER.y }),
  deck('pier-head', 'pier', PIER.x, PIER.z1 + 5, 0, 7, 5, { y: PIER.y }),
  // Steps from the sand on both sides, so the pier never cuts the beach in two.
  ...[-1, 1].map(s => deck('pier-steps' + s, 'steps', PIER.x + s * 4.15, 207, s * Math.PI / 2, 1.5, 1.85, { y: PIER.y - 0.75, fall: 1.5 })),
  deck('beach-cafe', 'terrace', CAFE.x, CAFE.z, 0, 5.4, 4, { from: [CAFE.x, CAFE.z - 4.4], lift: 0.1 }),
  deck('lookout', 'quay', LOOKOUT.x, LOOKOUT.z, 0, LOOKOUT.hw, LOOKOUT.hd, { from: [LOOKOUT.x, LOOKOUT.z - LOOKOUT.hd], lift: 0.06 }),
  deck('lookout-steps', 'steps', LOOKOUT.x - 5.5, LOOKOUT.z + LOOKOUT.hd + 1.95, 0, 1.6, 1.95, { from: [LOOKOUT.x, LOOKOUT.z - LOOKOUT.hd], lift: -0.86, fall: 1.8 }),
  deck('raft', 'raft', RAFT.x, RAFT.z, 0.12, 2.1, 2.1, { y: FLOAT }),
  deck('quay', 'quay', QUAY.x, QUAY.z, 0, QUAY.hw, QUAY.hd, { y: QUAY.y }),
  ...SPINES.flatMap(x => [
    deck('gangway' + x, 'gangway', x, 205.4, 0, 0.95, 4.6, { y: (QUAY.y + FLOAT) / 2, fall: QUAY.y - FLOAT }),
    deck('spine' + x, 'pontoon', x, 227, 0, 1.25, 17, { y: FLOAT }),
    ...FINGERS.flatMap(z => [-1, 1].map(s => deck(`finger${x}:${z}:${s}`, 'finger', x + s * 3.95, z, s * Math.PI / 2, 0.55, 2.8, { y: FLOAT }))),
  ]),
  ...mole(),
];

/** Boats at their berths: one on each side of every finger, bows towards the walkway. */
export interface Berth { x: number; z: number; ry: number; kind: 'sail' | 'cruiser' | 'skiff'; look: number }
export const BERTHS: Berth[] = SPINES.flatMap((x, i) => FINGERS.flatMap((z, j) => [-1, 1].flatMap(s => [-1, 1].map((q, k) => {
  const n = i * 16 + j * 4 + (s + 1) + k, kind = (['sail', 'cruiser', 'sail', 'skiff', 'sail', 'sail', 'skiff', 'cruiser'] as const)[(n * 5 + 2) % 8];
  return { x: x + s * (kind === 'skiff' ? 3.9 : 5.1), z: z + q * 1.95, ry: -s * Math.PI / 2, kind, look: n % 4 };
})))).filter((_, n) => n % 5 !== 3);

/** How far beyond the shoreline somebody may swim, and where the yellow buoys float. */
export const SWIM_OUT = 40, BUOYS = { x0: -228, x1: -44, out: 42, step: 11.5 };

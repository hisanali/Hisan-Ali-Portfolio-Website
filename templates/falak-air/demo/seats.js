// Falak Airways: the cabin plan. One list of seats shared by the 3D cabin, the 2D seat map and the booking.
// Cabin coordinates: nose towards -z, floor at y = 0, port side (A) at -x. Lengths in metres.
export const CABIN = { L: 18, bizRows: [1, 2, 3], ecoRows: [10, 11, 12, 14, 15, 16, 17, 18, 19, 20], extraRows: [10, 16], dividerZ: 8.6 };

const BIZ_X = { A: -1.42, D: -0.33, G: 0.33, K: 1.42 };
const ECO_X = { A: -1.425, B: -0.955, C: -0.485, D: 0.485, E: 0.955, F: 1.425 };
const ECO_KIND = { A: 'window', F: 'window', B: 'middle', E: 'middle', C: 'aisle', D: 'aisle' };

function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export const SEATS = [];
{
  const r = rng(2026);
  CABIN.bizRows.forEach((row, i) => {
    const z = 2.75 + i * 2;
    Object.keys(BIZ_X).forEach((letter) => {
      SEATS.push({
        id: row + letter, row, letter, cabin: 'business', kind: 'suite', window: letter === 'A' || letter === 'K', extra: false,
        x: BIZ_X[letter], z, aisle: letter === 'A' || letter === 'G' ? 1 : -1, frontZ: z - 1.36, price: 0, taken: r() < 0.3
      });
    });
  });
  let z = 9.7;
  CABIN.ecoRows.forEach((row, i) => {
    if (i) z += row === 16 ? 1.05 : 0.8;
    const extra = CABIN.extraRows.includes(row);
    Object.keys(ECO_X).forEach((letter) => {
      const kind = ECO_KIND[letter];
      SEATS.push({
        id: row + letter, row, letter, cabin: 'economy', kind, window: kind === 'window', extra,
        x: ECO_X[letter], z, aisle: ECO_X[letter] < 0 ? 1 : -1, frontZ: row === 10 ? CABIN.dividerZ + 0.06 : z - (row === 16 ? 1.05 : 0.8) + 0.3,
        price: (kind === 'window' ? 7 : kind === 'aisle' ? 6 : 4) + (extra ? 12 : 0), taken: r() < (extra ? 0.3 : 0.4)
      });
    });
  });
  // a few seats are always free so every filter has something to show
  for (const id of ['1A', '2G', '3K', '10A', '12A', '12F', '15C', '16D', '18A', '19F']) SEATS.find((s) => s.id === id).taken = false;
  let bi = 0, ei = 0;
  for (const s of SEATS) s.idx = s.cabin === 'business' ? bi++ : ei++;
}
export const seatById = (id) => SEATS.find((s) => s.id === id) || null;
export const ROWS = [...new Set(SEATS.map((s) => s.row))].map((row) => ({ row, cabin: row < 10 ? 'business' : 'economy', z: SEATS.find((s) => s.row === row).z, extra: CABIN.extraRows.includes(row) }));

export const FILTERS = {
  window: (s) => s.window,
  aisle: (s) => s.kind === 'aisle' || s.cabin === 'business',
  extra: (s) => s.extra,
  business: (s) => s.cabin === 'business'
};
export const matches = (s, f) => !f || FILTERS[f](s);

// A tiny shared store: the 3D film, the seat map and the booking all listen to it.
const listeners = new Set();
export const store = {
  selected: null, hover: null, filter: null,
  on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  set(patch, src) { let ch = false; for (const k in patch) if (store[k] !== patch[k]) { store[k] = patch[k]; ch = true; } if (ch) listeners.forEach((fn) => fn(store, src)); }
};

// District plan: x = east, z = south, metres. Everything else (collision, facades,
// light occlusion, crowd routes) derives from these rectangles.
import { country, landY, landKeep, landName, aloft, stableWall, garageWall } from './land.js';
/** The ship lying in the basin, her bow to the south. Her deck: how wide and how high it is at any place along her. */
export const SHIP = { x: -25.5, mid: 113.75, len: 12.75, q1: 107, f0: 120, go: 0.28, n: 6, s0: 1.7, s1: 2.7, up: 1.15, fore: 1.05, g0: 110.5, g1: 112, foot: -18.5, name: 'The Amber Tern' };
export function shipHalf(z) { const t = Math.max(-1, Math.min(1, (z - 113.75) / 12.75)); return t > 0 ? 3.8 * Math.pow(1 - t * t * t, 0.7) : 3.8 * (1 - 0.3 * Math.pow(-t, 2.4)); }
export const shipDeck = z => { const t = (z - 113.75) / 12.75; return 1.15 + 0.45 * t * t; };
/** The harbour's water: the basin, between the houses north and south of it. */
export const BASIN = { x0: -30, x1: -21, z0: 99, z1: 138 };
export const WALK = [
  { id: 'row',    x0: -6,  z0: 10,   x1: 6,   z1: 56 },    // Tallow Row, the market street
  { id: 'court',  x0: -16, z0: -18,  x1: 16,  z1: 10 },    // Lamp Court
  { id: 'quay',   x0: -30, z0: -14,  x1: -16, z1: 6 },     // Slackwater Quay
  { id: 'stair',  x0: -5,  z0: -26,  x1: 5,   z1: -18 },   // Bellstair
  { id: 'terr',   x0: -12, z0: -44,  x1: 12,  z1: -26 },   // upper terrace
  { id: 'laneN',  x0: 16,  z0: -6,   x1: 36,  z1: -1.5 },  // Needle Lane, three legs
  { id: 'laneE',  x0: 31.5, z0: -6,  x1: 36,  z1: 30 },
  { id: 'laneS',  x0: 6,   z0: 25.5, x1: 36,  z1: 30 },
  // out through the Saltgate: the way under it, Clock Square, and the street that runs down to the river
  { id: 'saltway', x0: -2.5, z0: 56,  x1: 2.5, z1: 60, own: true },
  { id: 'square', x0: -15,  z0: 60,   x1: 16,  z1: 92, own: true },
  { id: 'toll',   x0: -29.5, z0: 71.5, x1: -15, z1: 80.5, own: true },
  // the Old Harbour: an archway out of the square, the quay, the long quay beside the basin, and the ship with her gangway
  { id: 'shiparch', x0: -2, z0: 92, x1: 2, z1: 99, own: true },
  { id: 'quay2',  x0: -21, z0: 99, x1: 24, z1: 113, own: true },
  { id: 'longquay', x0: -21, z0: 113, x1: -8, z1: 130, own: true },
  { id: 'gangway', x0: -22, z0: 110.5, x1: -18.5, z1: 112, own: true },
  ...Array.from({ length: 48 }, (_, i) => { const z = 101.5 + i * 0.5, w = Math.floor((Math.min(shipHalf(z), shipHalf(z + 0.5)) - 0.22) * 2) / 2; return { id: 'ship', x0: -25.5 - w, z0: z, x1: -25.5 + w, z1: z + 0.5, own: true }; }),
  // the Long Bridge, the corners in its walls where one may stand out of the way, and the open place at its foot
  { id: 'long',   x0: -88, z0: 71.5, x1: -29.5, z1: 80.5, own: true },
  ...[-76.5, -65, -53, -41.5].flatMap((x, i) => { const a = Math.round((x - 1) * 2) / 2; return i % 3 ? [{ id: 'boothN' + i, x0: x - 2.5, z0: 67.5, x1: x + 2.5, z1: 71.5, own: true }, { id: 'boothS' + i, x0: x - 2.5, z0: 80.5, x1: x + 2.5, z1: 84.5, own: true }] : [{ id: 'nookN' + i, x0: a, z0: 70.5, x1: a + 2, z1: 71.5, own: true }, { id: 'nookS' + i, x0: a, z0: 80.5, x1: a + 2, z1: 81.5, own: true }]; }),
  { id: 'foot',   x0: -95.5, z0: 69.5, x1: -88, z1: 82.5, own: true },
  // the ferry: a stage at the quay, another across the river, and the wharf it serves
  { id: 'fquay',  x0: -35,  z0: -6,   x1: -30, z1: -4, own: true },
  { id: 'fstage', x0: -78,  z0: -2,   x1: -72, z1: 0,  own: true },
  { id: 'wharf',  x0: -88,  z0: -15,  x1: -78, z1: 13, own: true },
  // the boatbuilder's hall on it, and the width of its doors
  { id: 'shedgate', x0: -85.5, z0: -15.5, x1: -81.5, z1: -15, own: true },
  { id: 'shed',   x0: -88, z0: -27, x1: -79, z1: -15.5, own: true },
  // the tavern by the landing, behind its open door
  { id: 'inngate', x0: -88.5, z0: -3.5, x1: -88, z1: -2, own: true },
  { id: 'inn', x0: -95, z0: -6.5, x1: -88.5, z1: -1.5, own: true },
  // the lodging: a stair up through the next house, a gallery along the backs, and the room that opens off it
  { id: 'stairgate', x0: -88.5, z0: -0.5, x1: -88, z1: 1, own: true },
  { id: 'stairhall', x0: -95, z0: -1, x1: -88.5, z1: 2.5, own: true },
  { id: 'stairtop', x0: -95.5, z0: 1.5, x1: -95, z1: 2.5, own: true },
  { id: 'gallery', x0: -97.5, z0: -1, x1: -95.5, z1: 8, own: true },
  { id: 'lodgegate', x0: -95.5, z0: 6.5, x1: -95, z1: 7.5, own: true },
  { id: 'lodge', x0: -95, z0: 3, x1: -91, z1: 8, own: true },
  // west loop: quay, towpath arch, landing, Heron Bridge, Halfmoon Garden, Dyer's Arch, Tallow Row
  { id: 'tow',    x0: -29.5, z0: 6,    x1: -27, z1: 13, own: true },
  { id: 'landing', x0: -30,  z0: 13,   x1: -16, z1: 14.5, own: true },
  { id: 'bridge', x0: -29.5, z0: 14.5, x1: -27, z1: 19.5, own: true },
  { id: 'garden', x0: -30,   z0: 19.5, x1: -13, z1: 40, own: true },
  { id: 'cutW',   x0: -13,   z0: 19.5, x1: -6,  z1: 22.5, own: true },
  // east loop: Tallow Row, Cooper's Cut, Weighhouse Market, Ropewalk, Needle Lane
  { id: 'cutE',   x0: 6,     z0: 31.5, x1: 15,  z1: 34.5, own: true },
  { id: 'cutE2',  x0: 13,    z0: 34.5, x1: 15,  z1: 37, own: true },
  { id: 'cutS',   x0: 19.5,  z0: 30,   x1: 22,  z1: 37, own: true },
  { id: 'hall',   x0: 13,    z0: 37,   x1: 31,  z1: 55, own: true },
  // the Drowned Quarter, upriver: a stage, the Sunken Stairs, planks over a flooded street, a corner, a lane and an alley that goes under
  { id: 'dstage', x0: -64,   z0: -97,    x1: -58,   z1: -95,    own: true },
  { id: 'dquay',  x0: -72,   z0: -103,   x1: -64,   z1: -89,    own: true },
  { id: 'dplank', x0: -68.5, z0: -117,   x1: -66,   z1: -103,   own: true },
  { id: 'dcross', x0: -72,   z0: -119.5, x1: -66,   z1: -117,   own: true },
  { id: 'dplank2', x0: -72,  z0: -130,   x1: -69.5, z1: -119.5, own: true },
  { id: 'dcorner', x0: -75,  z0: -137,   x1: -66,   z1: -130,   own: true },
  { id: 'dlane',  x0: -97,   z0: -135.5, x1: -75,   z1: -132,   own: true },
  { id: 'dalley', x0: -70,   z0: -144,   x1: -68,   z1: -137,   own: true },
  // a door in the alley: a stair under the houses, a vaulted street below the water, and the room of the well at the end of it
  { id: 'ustair', x0: -68,   z0: -139.5, x1: -62,   z1: -138,   own: true },
  { id: 'ustreet', x0: -62,  z0: -161.5, x1: -57.5, z1: -137,   own: true },
  { id: 'uwell',  x0: -64,   z0: -170,   x1: -55.5, z1: -161.5, own: true },
  // through the gate: a porch, planks down a flooded nave, the choir, the foot of the bell tower, planks again, and one house on its own
  { id: 'cporch', x0: -100.5, z0: -135,  x1: -97,   z1: -132.5, own: true },
  { id: 'cnave',  x0: -113,  z0: -135,   x1: -100.5, z1: -132.5, own: true },
  { id: 'carch',  x0: -113.5, z0: -136,  x1: -113,  z1: -131.5, own: true },
  { id: 'cchoir', x0: -117.5, z0: -137,  x1: -113.5, z1: -130.5, own: true },
  { id: 'cturn',  x0: -116,  z0: -137.5, x1: -115,  z1: -137,   own: true },
  { id: 'ctower', x0: -117.5, z0: -141,  x1: -114,  z1: -137.5, own: true },
  { id: 'cback',  x0: -118,  z0: -140.5, x1: -117.5, z1: -139.5, own: true },
  { id: 'cwalk',  x0: -131,  z0: -140.5, x1: -118,  z1: -139,   own: true },
  { id: 'csill',  x0: -131.5, z0: -140,  x1: -131,  z1: -139,   own: true },
  { id: 'croom',  x0: -136,  z0: -142,   x1: -131.5, z1: -137,  own: true },
  // a plain door in the back wall of the weighhouse: a lobby, a long iron stair, and the old station under the quarter
  { id: 'mdoor',  x0: 31,    z0: 42,     x1: 31.5,  z1: 43,     own: true },
  { id: 'mlobby', x0: 31.5,  z0: 41.5,   x1: 34,    z1: 44,     own: true },
  { id: 'mstair', x0: 32,    z0: 44,     x1: 33.5,  z1: 53,     own: true },
  { id: 'mland',  x0: 32,    z0: 53,     x1: 34,    z1: 54.5,   own: true },
  { id: 'march',  x0: 34,    z0: 53,     x1: 34.5,  z1: 54.5,   own: true },
  { id: 'mgal',   x0: 34.5,  z0: 51,     x1: 37,    z1: 64,     own: true },
  { id: 'mflight', x0: 37,   z0: 51,     x1: 43.5,  z1: 52.5,   own: true },
  { id: 'mside',  x0: 37,    z0: 52.5,   x1: 43.5,  z1: 54.5,   own: true },
  { id: 'mnorth', x0: 43.5,  z0: 50.5,   x1: 68.5,  z1: 54.5,   own: true },
  { id: 'msouth', x0: 37,    z0: 60.5,   x1: 68.5,  z1: 64.5,   own: true },
  { id: 'mplank1', x0: 46.5, z0: 54.5,   x1: 48,    z1: 60.5,   own: true },
  { id: 'mplank2', x0: 60,   z0: 54.5,   x1: 61.5,  z1: 60.5,   own: true },
];
/** The houses of the Drowned Quarter, as solid blocks: [x0, z0, x1, z1]. Between them and the walks there is only water. */
export const DROWNED = [[-79, -130, -72, -84], [-72, -89, -64, -84], [-66, -137, -59, -103], [-99, -132, -75, -125], [-99, -142.5, -75, -135.5], [-75, -148, -70, -137], [-68, -148, -59, -137],
  [-100, -135.5, -97, -135], [-100, -132.5, -97, -132], [-100.5, -139, -100, -135], [-100.5, -132.5, -100, -128.5], [-113.5, -139, -100.5, -138.5], [-113.5, -129, -100.5, -128.5], // porch and nave
  [-113.5, -139, -113, -136], [-113.5, -131.5, -113, -128.5], [-118, -130.5, -113.5, -130], [-118, -137.5, -117.5, -130], // the arch and the choir
  [-117.5, -137.5, -116, -137], [-115, -137.5, -113.5, -137], [-118, -139.5, -117.5, -137.5], [-118, -141.5, -117.5, -140.5], [-117.5, -141.5, -113.5, -141], [-114, -141, -113.5, -137.5], // the tower
  [-131.5, -142.5, -131, -140], [-131.5, -139, -131, -136.5], [-136.5, -142.5, -136, -136.5], [-136, -142.5, -131.5, -142], [-136, -137, -131.5, -136.5]]; // the house
/** The Undermarket: its floor, the flight down to it (n treads of `go` from x0) and the outline of everything dug out down there. */
export const UNDER = { y: -3.9, x0: -67.7, go: 0.285, n: 20, z0: -139.5, z1: -138, bays: [-144, -149, -154, -159], well: { x: -59.75, z: -165.75, r: 0.95 } };
/** Is this point under the houses rather than beside them? True from the threshold of the door in the alley. */
export const below = (x, z) => x > -68 && x < -53 && z < -136.98 && z > -174;
/** The plan of what is dug out: the stair, the street with its arched stalls (every side of every bay but the first on the left), the well room. */
export const vault = (x, z) => z > -139.5 && z < -138 ? x > -68 && x < -57.5 : x > -62 && x < -57.5 && z < -137 && z > -161.6 || x > -64 && x < -55.5 && (z < -161.4 && z > -170 || UNDER.bays.some((b, i) => Math.abs(z - b) < 1.5 && (i > 0 || x > -60)));
/** The Downmarket, in the old station: `y` the platforms, `gal` the iron gallery the first flight comes out on, `water` the black canal between the platforms,
 *  x0..x1 and z0..z1 the hall, `sill` where the vault springs, `rise` how far it goes up from there. Flight a goes down southwards from z `az`, flight b eastwards from x `bx`. */
export const DOWN = { y: -11, gal: -6.6, water: -11.55, x0: 34.5, x1: 68.5, z0: 50.5, z1: 64.5, axis: 57.5, c0: 54.5, c1: 60.5, sill: -6, rise: 4.9, bay: 4.25, az: 44.1, an: 35, ago: 0.25, bx: 37, bn: 23, bgo: 0.27, planks: [47.25, 60.75] };
/** Anywhere below or behind that door. */
export const downIn = (x, z) => x > 31.02 && x < 68.6 && z > 41.4 && z < 64.6;
/** What is open to the lamps down there: lobby, shaft, landing, arch, the hall and the arched stalls along it. */
export const downOpen = (x, z) => z < 44.05 ? x > 31.05 && x < 34 && z > 41.5 : z < 53 && x < 34.4 ? x > 31.95 && x < 33.55 : x < 34.5 ? x > 31.95 && z > 53 && z < 54.5 || x > 31.5 && z > 55 && z < 60 : x < 68.5 ? z > 50.5 && z < 64.5 || z > 49 && z < 66 && stallAt(x) : x < 72 && z > 55 && z < 60;
/** The arched stalls stand in the middle of each bay, `half` a width either side. */
export const STALL = { half: 1.45, deep: 1.5 };
const stallAt = x => { const u = ((x - DOWN.x0) % DOWN.bay) - DOWN.bay / 2; return Math.abs(u) < STALL.half; };
const ROCK = [[-66, -173, -53, -148], [-59, -148, -53, -137]]; // what the camera must not swim through: the river stands over it
const dug = (x, z) => x > -68 && x < -59 && z > -148 && z < -137; // seen from the street this is the inside of a house
export const LOW = -0.38; // the planks of Low Water Street
/** Shops one can walk into. (ox, oz) is the left end of the shopfront as seen from the street and (nx, nz) the way it faces.
 *  Their own frame: x along the front, z = 0 at the wall face, inside is -z. `win` is where the window starts and its width;
 *  `plan` is where the counter stands; `flip` when the door is right of the window. */
const shop = (key, id, name, short, ox, oz, nx, nz, w, door, win, plan, o) => ({ key, id, name, short, ox, oz, nx, nz, y: 0, w, x0: 0.14, x1: w - 0.14, D: 4.8, door, dw: 0.95, win, plan, flip: win[0] < door, ...o });
export const SHOPS = [
  shop('post', 'post', 'Marrow’s Post Room', 'Marrow’s', -6, 44.8, 1, 0, 4.297, 0.85, [2.4, 1.6], 'back'),
  shop('lamps', 'lamps', 'Ilya’s Lampworks', 'Ilya’s', 36, 10.8, -1, 0, 5.228, 1.15, [2.65, 2.3], 'side'),
  // Tallow Row
  shop('clocks', 'clocks', 'Clocks Mended', 'the clock-mender’s', -6, 56, 1, 0, 5.84, 0.5, [2.1, 3.2], 'side', { up: { name: 'Over the Clock Shop', short: 'the clock-mender’s rooms', y: 3.47, jet: 0.5, n: 17, go: 0.22, foot: 1.27 } }),
  shop('paper', 'stamps', 'Paper & Ink', 'Paper & Ink', -6, 50.16, 1, 0, 5.36, 0.55, [2.15, 2.75], 'back', { sign: 4, up: { name: 'Over Paper & Ink', short: 'the painter’s room', y: 3.615, jet: 0, n: 18, go: 0.285, foot: 1.27, turns: true } }),
  shop('cobbler', 'cobbler', 'E. Pell, Cobbler', 'Pell’s', -6, 40.503, 1, 0, 6.933, 2.2, [3.75, 2.75], 'back', { up: { name: 'Over the Cobbler’s', short: 'Pell’s room', y: 3.413, jet: 0, n: 17, go: 0.245, foot: 1.27 } }),
  shop('bakery', 'bakery', 'The Bakery', 'the bakery', -6, 33.57, 1, 0, 4.426, 1.15, [2.62, 1.55], 'back', { up: { name: 'Over the Bakery', short: 'the baker’s rooms', y: 3.543, jet: 0.5, n: 18, go: 0.255, foot: 1.27, turns: true } }),
  shop('tailor', 'tailor', 'Vesper Tailors', 'Vesper Tailors', -6, 29.145, 1, 0, 5.06, 0.5, [2.05, 2.7], 'open', { up: { name: 'Over Vesper Tailors', short: 'the pressing room', y: 3.636, jet: 0, n: 18, go: 0.28, foot: 1.27, turns: true } }),
  shop('noodles', 'noodles', 'Noodles Till Late', 'the noodle bar', 6, 10, -1, 0, 4.806, 0.72, [2.25, 2.2], 'side', { x0: 0.6, D: 3.5 }),
  shop('maps', 'maps', 'Second-hand Maps', 'the map shop', 6, 14.806, -1, 0, 5.407, 3.74, [0.5, 2.8], 'open'),
  shop('physic', 'physic', 'Tinctures', 'the physic shop', 6, 20.213, -1, 0, 5.287, 3.1, [0.45, 2.25], 'back', { x1: 4.6 }),
  shop('tea', 'tea', 'Harbour Teas', 'Harbour Teas', 6, 36.631, -1, 0, 4.905, 3.2, [0.45, 2.35], 'side'),
  shop('curio', 'curio', 'Brass & Bone', 'Brass & Bone', 6, 41.536, -1, 0, 4.756, 3.1, [0.45, 2.25], 'open'),
  shop('candles', 'candles', 'Wicks, Tallow & Wax', 'the chandler’s', 6, 46.291, -1, 0, 4.391, 0.45, [2.0, 2.0], 'side'),
  shop('umbrellas', 'umbrellas', 'Umbrellas', 'the umbrella shop', 6, 50.682, -1, 0, 5.318, 3.66, [0.5, 2.7], 'open'),
  // Lamp Court
  shop('kettle', 'kettle', 'The Low Kettle', 'the Low Kettle', -6, 10, 0, -1, 5.202, 3.56, [1.0, 2.1], 'eat', { x0: 0.69 }),
  shop('coin', 'coin', 'Old Coin Bought', 'the coin dealer’s', 16, 10, 0, -1, 6.33, 4.65, [1.1, 3.0], 'back'),
  shop('stamps', 'stamps', 'Stamps & Seals', 'the seal-cutter’s', 16, -18, -1, 0, 7.177, 5.465, [1.6, 3.4], 'back'),
  shop('pots', 'pots', 'Pots & Crockery', 'the crockery shop', 16, -10.823, -1, 0, 4.823, 0.35, [1.9, 2.1], 'open', { x1: 4.14 }),
  shop('books', 'books', 'Books Bought & Sold', 'the bookshop', 16, 5.009, -1, 0, 4.991, 0.6, [2.15, 2.4], 'open'),
  shop('piano', 'piano', 'Pianos Tuned', 'the piano tuner’s', -16, -18, 0, 1, 5.791, 4.1, [0.6, 3.0], 'open'),
  shop('knives', 'knives', 'Knives Ground', 'the knife-grinder’s', -10.209, -18, 0, 1, 5.209, 0.35, [1.9, 2.4], 'side', { x1: 4.52 }),
  shop('rope', 'rope', 'Rope & Sailcloth', 'the ropemaker’s', 5, -18, 0, 1, 6.719, 5.08, [1.2, 3.4], 'side', { x0: 0.69 }),
  // Slackwater Quay
  shop('fish', 'fish', 'Salt Fish Daily', 'the fishmonger’s', -30, -14, 0, 1, 4.423, 2.76, [0.45, 1.9], 'side'),
  shop('eels', 'eels', 'Eels', 'the eel shop', -25.577, -14, 0, 1, 4.656, 2.6, [0.45, 1.75], 'back'),
  shop('shiplamps', 'lamps', 'Ship Lamps', 'the ship-lamp maker’s', -20.921, -14, 0, 1, 4.921, 2.35, [0.4, 1.6], 'side', { x1: 4.23, sign: 7 }),
  shop('heron', 'kettle', 'The Heron Coffee Room', 'the Heron', -16, 6, 0, -1, 6.169, 0.95, [2.55, 2.9], 'eat', { x0: 0.69, sign: 24 }),
  shop('physic2', 'physic', 'Quayside Tinctures', 'the quayside physic', -22.169, 6, 0, -1, 4.431, 2.77, [0.45, 1.95], 'side'),
  // Needle Lane
  shop('rope2', 'rope', 'Lane Rope & Sailcloth', 'the lane ropemaker’s', 36, -6, -1, 0, 4.226, 2.57, [0.45, 1.75], 'back'),
  shop('curio2', 'curio', 'Brass & Bone, Needle Lane', 'Brass & Bone', 36, 2.449, -1, 0, 4.371, 2.72, [0.45, 1.9], 'back'),
  shop('wicks', 'lamps', 'Oil & Wicks', 'Oil & Wicks', 36, 6.821, -1, 0, 3.979, 0.35, [1.9, 1.75], 'back', { sign: 10, up: { name: 'The Puppet-Maker’s, over Oil & Wicks', short: 'the puppet-maker’s room', y: 3.4924, jet: 0.55, n: 18, go: 0.225, foot: 1.27, turns: true } }),
  shop('rooms', 'rooms', 'Rooms by the Week', 'the lodging house', 36, 21.593, -1, 0, 3.895, 0.35, [1.88, 1.7], 'back', { up: { name: 'A Room by the Week', short: 'the lodgers’ room', y: 3.4602, jet: 0.4, n: 18, go: 0.215, foot: 1.27, turns: true } }),
  shop('bakery2', 'bakery', 'Needle Lane Bakery', 'the lane bakery', 31.5, 20.958, 1, 0, 4.684, 3.02, [0.45, 2.15], 'side'),
  shop('seed', 'seed', 'Seed & Grain', 'the seed merchant’s', 31.5, 7.553, 1, 0, 5.155, 0.4, [1.95, 2.85], 'side'),
  shop('clocks2', 'clocks', 'Clocks Mended, Needle Lane', 'the lane clock-mender’s', 31.5, 2.398, 1, 0, 3.898, 0.3, [1.82, 1.3], 'back', { x1: 3.22 }),
  shop('boots', 'cobbler', 'Boots Resoled', 'the boot-mender’s', 11.074, 25.5, 0, 1, 5.483, 0.45, [2.0, 2.9], 'side', { sign: 14 }),
  shop('coats', 'tailor', 'Coats Turned', 'the coat-turner’s', 36, 30, 0, -1, 5.209, 3.54, [0.6, 2.5], 'back', { sign: 17 }),
  shop('noodles2', 'noodles', 'Needle Lane Noodles', 'the lane noodle bar', 30.791, 30, 0, -1, 4.26, 0.35, [1.9, 2.0], 'back'),
  shop('candles2', 'candles', 'Needle Lane Candles', 'the lane chandler’s', 26.532, 30, 0, -1, 3.73, 0.35, [1.88, 1.5], 'back'),
  shop('books2', 'books', 'Needle Lane Books', 'the lane bookshop', 19.037, 30, 0, -1, 3.756, 0.35, [1.88, 1.5], 'back'),
  // Bellstair Terrace
  shop('quilts', 'quilts', 'Quilter & Daughter', 'the quilter’s', -12, -26, 1, 0, 4.542, 2.88, [0.45, 2.05], 'back', { y: 3 }),
  shop('teas', 'tea', 'Harbour Teas, Bellstair', 'the terrace tea room', 12, -38.129, -1, 0, 6.787, 0.4, [2.0, 4.1], 'eat', { y: 3 }),
];
export const FRONT = 0.3, SILL = 0.022; // thickness of the shopfront wall, height of the boards
export const toShop = (s, X, Z) => { const dx = X - s.ox, dz = Z - s.oz; return [s.nz * dx - s.nx * dz, s.nx * dx + s.nz * dz]; };
export const fromShop = (s, x, z) => [s.ox + s.nz * x + s.nx * z, s.oz - s.nx * x + s.nz * z];
/** Bounds of a stretch of a shop's own floor, in the street's frame: [x0, z0, x1, z1]. */
export const shopRect = (s, x0, z0, x1, z1) => { const a = fromShop(s, x0, z0), b = fromShop(s, x1, z1); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])]; };
for (const s of SHOPS) s.box = shopRect(s, s.x0, -s.D, s.x1, 0);
/** Shops with somebody living overhead. The stair goes up behind the shop's back wall, between two walls of its own, from a doorway at the
 *  near end to one at the far end of the room above: `foot` is the first riser, `n` risers of `go` each; `y` the boards upstairs, `jet` how far
 *  that storey leans out over the street. Everything between BAY.z0 and BAY.z1 has one height only; over the shop itself there are two.
 *  Where the house is too narrow for that the stair `turns`: half the risers go up along the back of the house to a landing at `top`, height
 *  `mid`, and the other half come back along zm to end over the hall they started from, so the door above stands over the door below. */
export const BAY = { z: -4.8, z0: -4.95, z1: -6.02, lo: [0.24, 1.19], h: 2.1, H: 2.5, zm: -5.845, z2: -6.74 };
export const UPS = SHOPS.filter(s => s.up);
for (const s of UPS) { const u = s.up, top = u.foot + ((u.turns ? u.n / 2 : u.n) - 1) * u.go; Object.assign(u, { z1: u.turns ? BAY.z2 : BAY.z1, mid: SILL + (u.y - SILL) / 2, key: s.key + '-up', id: 'up', shop: s, up: true, top, hi: u.turns ? BAY.lo : [top + 0.03, Math.min(top + 0.98, s.x1 - 0.06)], z: u.jet - 0.24, x0: s.x0, x1: s.x1, w: s.w, ox: s.ox, oz: s.oz, nx: s.nx, nz: s.nz, rise: (u.y - SILL) / u.n }); u.box = shopRect(s, s.x0, u.z1, s.x1, Math.max(0, u.z)); }
/** Is someone standing at height y in the rooms above this shop, and not in the shop? */
const over = (s, y) => y !== undefined && y > s.y + 2.2;
/** Is this on the strip of Tallow Row, or of Needle Lane, that has rooms above the shops? Cheap enough to ask for every step. */
export const row = x => x < -5 && x > -13 || x > 35.6 && x < 42.8;
/** The boards or stairs of an upstairs at this point, or null. `real` gives the treads themselves and not the slope through them. */
function storey(X, Z, y, real) {
  for (let i = 0; i < UPS.length; i++) { const s = UPS[i], u = s.up, b = u.box; if (X < b[0] || X > b[2] || Z < b[1] || Z > b[3]) continue; const [x, z] = toShop(s, X, Z); if (x < s.x0 || x > s.x1) continue;
    if (z >= BAY.z) { if (!over(s, y) || z > u.z) return null; return [u.y, u, true]; } if (z < u.z1) return null;
    if (u.turns) { const back = z < BAY.zm, N = u.n / 2; if (x < u.foot - (real ? 0 : u.go / 2)) return over(s, y) ? [u.y, u, true] : [s.y + SILL, u, false]; if (x > u.top + (real ? 0 : u.go / 2)) return [u.mid, u, true]; const t = back ? x - u.foot : u.top - x, k = real ? Math.min(N, Math.floor(t / u.go) + 1) : t / u.go + 0.5; return [(back ? s.y + SILL : u.mid) + u.rise * k, u, !back]; }
    if (x < u.foot - u.go / 2) return [s.y + SILL, u, false]; if (x > u.top + u.go / 2) return [u.y, u, true];
    const k = real ? x < u.foot ? 0 : Math.min(u.n, Math.floor((x - u.foot) / u.go) + 1) : (x - u.foot + u.go / 2) / u.go; return [s.y + SILL + u.rise * k, u, x > u.foot + 2]; }
  return null;
}
/** A house of homes on Lamp Court, in the same terms as a shop. Behind the street door a passage runs under the first floor to a stair that goes round
 *  on itself at the back (between z0 and z1, its two sides parted at zm) and comes out on a landing at every floor; each landing has two doors.
 *  Y: the boards of the three floors; `st`: the two storeys of the stair, up along the back from `foot` and back along the front; z: how far the
 *  homes reach over the street; x0..hall the passage; part: the wall between the two homes of a floor. */
export const HOUSE = { key: 'tenement', id: 'tenement', name: 'Nine, Lamp Court', short: 'number nine', ox: 16, oz: -1.5, nx: -1, nz: 0, y: 0, w: 6.509, x0: 0.36, x1: 6.37, D: 6.74, door: 0.45, dw: 0.95, hall: 1.95, zw: -4.62, z0: -4.92, z1: -6.74, zm: -5.845, z: 0.26, part: [2.06, 2.14], H: 2.5, Y: [SILL, 3.6405, 6.4905] };
HOUSE.box = shopRect(HOUSE, HOUSE.x0, -HOUSE.D, HOUSE.x1, HOUSE.z);
HOUSE.st = [[9, 0], [7, 1]].map(([N, i]) => { const y0 = HOUSE.Y[i], y1 = HOUSE.Y[i + 1], go = 0.22, foot = 3.78; return { i, N, n: N * 2, y0, y1, go, foot, top: foot + (N - 1) * go, mid: (y0 + y1) / 2, rise: (y1 - y0) / (N * 2), turns: true }; });
/** The homes off its landings, each in the terms of a shop whose street is the landing. `a`, `b`: where it starts and ends along the house. */
export const HOMES = [['sailor', 'The Old Sailor’s Cabin', 'the sailor’s room', 1, 0.36, 2.06, 1.96], ['wash', 'The Washing Room', 'the washerwoman’s room', 1, 2.14, 6.37, 3.60], ['watch', 'The Night Watchman’s', 'the night watchman’s room', 2, 0.36, 2.06, 1.96], ['cradle', 'The Cradle Room', 'the young mother’s room', 2, 2.14, 6.37, 3.60]].map(([key, name, short, lv, a, b, e]) => ({ key, id: 'up', name, short, lv, a, b, home: true, shut: key === 'watch', ox: 16 - HOUSE.z0, oz: -1.5 + b, nx: 1, nz: 0, y: HOUSE.Y[lv] - SILL, w: b - a, x0: 0, x1: b - a, D: HOUSE.z - HOUSE.z0, door: b - e, dw: 0.92 }));
Object.assign(HOUSE, { homes: HOMES, foot: 3.78 });
/** The lantern-maker's own house across the court, in the same terms: the whole ground floor is a kitchen, a room fills each floor above it, and the stair goes on up
 *  through a little house of its own on to the roof, which is open to the sky (`open`). */
export const WICK = { key: 'wick', id: 'tenement', name: 'The Lantern-Maker’s House', short: 'the lantern-maker’s house', ox: 11.719, oz: -18, nx: 0, nz: 1, y: 0, w: 4.281, x0: 0.16, x1: 4.12, D: 6.74, door: 0.24, dw: 0.95, inner: 0.67, hall: 9, zw: -4.62, z0: -4.92, z1: -6.74, zm: -5.845, z: 0.26, H: 2.5, Y: [SILL, 3.5716, 6.4216, 9.2916], foot: 1.62, flags: true };
WICK.box = shopRect(WICK, WICK.x0, -WICK.D, WICK.x1, WICK.z);
WICK.st = [[9, 0, 0.22], [7, 1, 0.28], [7, 2, 0.28]].map(([N, i, go]) => { const y0 = WICK.Y[i], y1 = WICK.Y[i + 1], foot = WICK.foot; return { i, N, n: N * 2, y0, y1, go, foot, top: foot + (N - 1) * go, mid: (y0 + y1) / 2, rise: (y1 - y0) / (N * 2), turns: true }; });
WICK.homes = [['pastry', 'The Lantern Room', 'the lantern room', 1], ['sleepers', 'The Lantern-Maker’s Bedroom', 'the bedroom', 2], ['leads', 'The Roof over Lamp Court', 'the roof', 3]].map(([key, name, short, lv]) => ({ key, id: 'up', name, short, lv, a: WICK.x0, b: WICK.x1, home: true, shut: false, open: lv === 3, ox: WICK.ox + WICK.x1, oz: WICK.oz + WICK.z0, nx: 0, nz: -1, y: WICK.Y[lv] - SILL, w: WICK.x1 - WICK.x0, x0: 0, x1: WICK.x1 - WICK.x0, D: WICK.z - WICK.z0, door: WICK.x1 - WICK.inner - WICK.dw, dw: WICK.dw }));
export const HOUSES = [HOUSE, WICK];
const homeAt = (H, lv, x) => H.homes.find(h => h.lv === lv && x < h.b + 0.04) ?? H.homes.findLast(h => h.lv === lv), houseNear = (X, Z) => X > 15.7 && X < 23 && Z > -2 ? HOUSE : X > 11.7 && X < 16 && Z < -17.7 && Z > -25 ? WICK : null;
/** What one stands on in that house at height y: [height, whose floor, is it boards], or null. */
function houseAt(X, Z, y = 0, real = false) {
  const H = houseNear(X, Z); if (!H) return null; const b = H.box; if (X < b[0] || X > b[2] || Z < b[1] || Z > b[3]) return null; const [x, z] = toShop(H, X, Z);
  if (z > H.z0) { const lv = H.Y.findLastIndex((v, i) => !i || y > v - 1); if (lv) return [H.Y[lv], z < H.zw ? H : homeAt(H, lv, x), true]; return z < 0 && (z < -FRONT ? x < H.hall : x > H.door && x < H.door + H.dw) ? [SILL, H, false] : null; }
  const back = z < H.zm; let best = null, low = null; const see = h => { if (h <= y + 0.6 && (best === null || h > best)) best = h; if (low === null || h < low) low = h; };
  for (const u of H.st) { const e = real ? 0 : u.go / 2; if (x < u.foot - e) { see(u.y0); see(u.y1); } else if (x > u.top + e) see(u.mid); else { const t = back ? x - u.foot : u.top - x, k = real ? Math.min(u.N, Math.floor(t / u.go) + 1) : t / u.go + 0.5; see((back ? u.y0 : u.mid) + u.rise * k); } }
  const h = best ?? low; return [h, H, h > 0.1];
}
/** The upstairs, or its stair, that this point is on. */
export const upstairs = (X, Z, y) => houseNear(X, Z) ? (y > 1.2 || toShop(houseNear(X, Z), X, Z)[1] < -4.9) && houseAt(X, Z, y)?.[2] ? houseNear(X, Z) : null : row(X) ? storey(X, Z, y)?.[1] ?? null : null;
/** On such a stair: which way it climbs, and how steeply. */
export const upFlight = (X, Z, y = 0) => { const H = houseNear(X, Z); if (H) { const [x, z] = toShop(H, X, Z); if (z > H.z0 + 0.1 || z < H.z1 - 0.1 || x < H.x0 || x > H.x1) return null; const back = z < H.zm, j = H.Y.findLastIndex((v, i) => !i || y > v - 0.6), u = H.st[x < H.foot ? back ? j : j - 1 : H.st.findLastIndex((u, i) => !i || y > (back ? H.st[i - 1].mid + u.y0 : u.y0 + u.mid) / 2)]; return u ? { s: H, x, u, a: Math.atan(u.rise / u.go) * (back ? 1 : -1) } : null; }
  for (const s of UPS) { const [x, z] = toShop(s, X, Z), u = s.up; if (z < BAY.z0 + 0.1 && z > u.z1 - 0.1 && x > s.x0 && x < s.x1) { const back = z < BAY.zm; if (u.turns && x < u.foot && back === over(s, y)) return null; return { s, x, u, a: Math.atan(u.rise / u.go) * (u.turns && !back ? -1 : 1) }; } } return null; };
/** The shop whose floor (doorway included) this point is on, if any. */
export function indoors(X, Z, y) {
  if (row(X)) { const u = storey(X, Z, y); if (u) return u[1]; } if (houseNear(X, Z)) { const u = houseAt(X, Z, y); if (u) return u[1].open ? null : u[1]; }
  if (X > 31 && Z > 40) return X < 34 && Z > 41.5 && Z < 44.05 ? GATE : null;
  if (X < -400) return X > -501.4 && X < -494.4 && Z > -16.2 && Z < -3.8 && (X < -494.8 || Z < -9.46 && Z > -10.52) ? HALL : null;
  if (X < -90.85 && X > LOFT.back && Z > 2.9 && Z < 8.4) return LODGE;
  for (let i = 0; i < SHOPS.length; i++) { const s = SHOPS[i], b = s.box; if (X < b[0] || X > b[2] || Z < b[1] || Z > b[3]) continue; const [x, z] = toShop(s, X, Z); if (z >= 0 || z < -s.D) continue; if (z < -FRONT ? x > s.x0 && x < s.x1 : x > s.door && x < s.door + s.dw) return s; }
  return null;
}
/** The lodging over the Far Bank. x, z: its front corner; w: along the front, hw of it the house with the room in it; y: the upper floor.
 *  The stair climbs away from the wharf from `foot`, n risers of y/n, between z0 and z1. */
export const LOFT = { x: -88, z: 8.4, w: 9.8, d: 7.4, hw: 5.6, y: 2.90, n: 17, go: 0.265, foot: -89.9, z0: 1.30, z1: 2.66, back: -95.4 };
/** The room's door, in the same terms as a shop's; its front is the back of the house, looking west. */
export const LODGE = { key: 'lodge', id: 'lodge', name: 'Your Room', short: 'your room', ox: LOFT.back, oz: -1.4, nx: -1, nz: 0, y: LOFT.y, w: LOFT.w, x0: 4.34, x1: 9.66, D: 4.5, door: 7.93, dw: 0.95 };
/** The door of the iron stair, in the same terms: it faces west, into the weighhouse. */
export const HALL = { key: 'lantern', id: 'lantern', name: 'The Last Lantern', short: 'the inn', ox: -494.4, oz: -3.4, nx: 1, nz: 0, y: 5.23, w: 13.2, x0: 0.42, x1: 12.78, D: 6.98, door: 6.06, dw: 1.06 };
export const GATE = { key: 'gate', id: 'gate', name: 'The Iron Stair', short: 'the old station', ox: 31, oz: 41.5, nx: -1, nz: 0, y: 0, w: 2.5, x0: 0, x1: 2.5, D: 3, door: 0.5, dw: 0.95 };
/** How far one is out on the gallery under the moon, 0 to 1: it grows on the way up the stair. */
export const moonlit = (x, z) => country(x, z) ? 1 : x < -30 && z > 60 ? Math.min(1, Math.max(0, (-40 - x) / 44)) : x < LOFT.foot && x > -98 && z > -1.4 && z < 8.4 ? x < -94.2 ? 1 : z > 2.7 ? 1 : z > 1.24 ? Math.min(1, (LOFT.foot - x) / 3.6) : 0 : 0;
/** Fields behind the houses of the Far Bank: nobody walks there, but the eye goes out over them. */
export const FARM = { x: -95.5, z0: -58, z1: 66 };
export const CANAL = { x0: -30, z0: 14.5, x1: -16, z1: 19.5 };
export const BRIDGE = { x0: -29.5, x1: -27, z: 17, half: 4.2, rise: 1.1 };
export const TERRACE_Y = 3;
export const STEPS = 18;

/** Three districts that cannot see into each other except through their gateways. */
/** The Long Bridge, from Toll Street to the far bank: where it stands, the middles of its piers, half their width, and how far their points reach out. */
/** The four small shops hung over the river on the two middle piers: where, which side (1: south), and the name. */
export const BOOTHS = [{ id: 'toffee', x: -53, s: 1, name: 'The Toffee Pan' }, { id: 'toys', x: -53, s: -1, name: 'Small Wonders' }, { id: 'spy', x: -65, s: 1, name: 'The Long Glass' }, { id: 'bells', x: -65, s: -1, name: 'Bell & Clapper' }];
export const booth = (x, z, m = 0) => x < -50 && x > -68 && z > 60 && Math.abs(z - 76) > 4.72 - m ? BOOTHS.find(b => Math.abs(x - b.x) < 2.62 && (z - 76) * b.s > 0 && (z - 76) * b.s < 8.4) : undefined;
export const LONG = { x0: -88, x1: -30, mid: -59, z: 76, span: 58, half: 4.5, rise: 2.4, piers: [-76.5, -65, -53, -41.5], pier: 1.3, nib: 0.75, nose: 2.3 };
/** The height of the road on it: easy at both ends, highest over the middle arch. */
export function longY(x) { const d = Math.min(x - LONG.x0, LONG.x1 - x), k = 4, m = LONG.span / 2 - k / 2; return d <= 0 ? 0 : LONG.rise * Math.sin(Math.PI / 2 * Math.min(1, (d < k ? d * d / (2 * k) : d - k / 2) / m)); }
export const inHarbour = (x, z) => z > 92 && x > -30 && x < 24.1;
export const onShip = (x, z) => z > 101 && z < 126.5 && Math.abs(x - SHIP.x) < shipHalf(z) + 0.05;
const onGang = (x, z) => x < SHIP.foot + 0.05 && x > -22.05 && z > SHIP.g0 - 0.02 && z < SHIP.g1 + 0.02;
/** Heights of the harbour: the quay, the gangway, and the three decks with the steps between them. real: each tread by itself, as a sole meets it. */
function harbour(x, z, real) {
  const S = SHIP; if (onShip(x, z)) {
    const u = Math.abs(x - S.x), y = shipDeck(z), up = shipDeck(S.q1) + S.up, fo = shipDeck(S.f0) + S.fore, in_ = u > S.s0 - 0.06 && u < S.s1 + 0.06, h = S.go / 2;
    if (in_ && z > S.q1 - h && z < S.q1 + S.go * (S.n - 0.5)) { const k = (z - S.q1) / S.go, lo = shipDeck(S.q1 + S.go * 5); return real ? up - (up - lo) * Math.min(S.n, Math.max(0, Math.floor(k) + 1)) / S.n : lerp(up, lo, (k + 0.5) / S.n); }
    if (in_ && z < S.f0 + h && z > S.f0 - S.go * (S.n - 0.5)) { const k = (S.f0 - z) / S.go, lo = shipDeck(S.f0 - S.go * 5); return real ? fo - (fo - lo) * Math.min(S.n, Math.max(0, Math.floor(k) + 1)) / S.n : lerp(fo, lo, (k + 0.5) / S.n); }
    return z < S.q1 ? y + S.up : z > S.f0 ? y + S.fore : y;
  }
  if (onGang(x, z)) return lerp(0.03, shipDeck(111.25) + 0.05, (S.foot - x) / 3.2);
  return x < BASIN.x1 && z > BASIN.z0 ? -0.62 : 0;
}
export function zoneOf(x, z) { return downIn(x, z) ? 'down' : country(x, z) ? 'bank' : x < -30 && z < -62 ? 'drown' : x < -56 ? 'bank' : z > 56 ? 'square' : x >= 12.5 && z >= 36.5 ? 'hall' : x <= -13 && z >= 13 ? 'garden' : 'main'; }
export function placeName(x, z, y) {
  const shop = indoors(x, z, y) ?? (houseNear(x, z) && houseAt(x, z, y)?.[1]); if (shop) return shop.name;
  if (country(x, z)) return landName(x, z);
  if (below(x, z)) return z < -161.5 ? 'The Listening Well' : x < -62 ? 'The Under Stair' : 'The Undermarket';
  if (x < -30 && z < -60) return x < -130.9 ? 'The Sexton’s House' : x < -118 ? 'Dead Man’s Walk' : x < -113.4 && z < -137 ? 'The Bell Tower' : x < -97 ? 'The Drowned Chapel' : z < -136.9 ? 'Undertow Steps' : x < -74.9 ? 'Chapel Lane' : z < -129.9 ? 'Candle Corner' : x > -57.9 ? 'On the River' : z < -102.9 ? 'Low Water Street' : 'The Sunken Stairs';
  { const b = booth(x, z); if (b) return b.name; } if (x < -30 && z > 60) return x < -88 ? 'Bridge Foot' : 'The Long Bridge';
  if (x < -88.05 && z > -1.1 && z < 2.9) return 'The Lodging Stair'; if (x < -88.05 && z > -7 && z < -1) return 'The Dry Anchor'; if (x < -77.9 && z < -15.2) return 'Hallow & Sons’ Shed'; if (x < -77.9) return 'Far Bank Wharf'; if (x < -71.9) return 'Far Bank Landing'; if (x < -35) return 'On the River'; if (x < -30) return 'Ferry Stairs';
  if (downIn(x, z)) return x < 34.5 ? 'The Iron Stair' : 'The Downmarket';
  if (inHarbour(x, z)) return onShip(x, z) ? SHIP.name : 'The Old Harbour';
  if (z > 56 && x > -30 && x < 16.5) return z < 60.2 ? 'The Saltgate' : x < -15 ? 'Toll Street' : 'Clock Square';
  if (x >= 13 && z >= 37) return 'Weighhouse Market';
  if (z > 30 && x > 15.5) return 'The Ropewalk';
  if (z > 31 && x > 6) return 'Cooper’s Cut';
  if (z > 6 && x < -26.5 && z < 12.8) return 'Slackwater Towpath';
  if (x < -13 && z > 12.5 && z < 21.2 && (x < -26.5 || z < 15)) return 'Heron Bridge';
  if (x < -13 && z > 19) return 'Halfmoon Garden';
  if (x < -6 && z > 19) return 'Dyer’s Arch';
  if (z < -26) return 'Bellstair Terrace';
  if (z < -18) return 'The Bellstair';
  if (x < -16) return 'Slackwater Quay';
  if (x > 16 || (x > 6 && z > 12)) return 'Needle Lane';
  if (z > 10) return 'Tallow Row';
  return 'Lamp Court';
}

/** The ferry fills this in: the height of her boards under a point, or null where she is not. */
export const deck = { at: null };
const lerp = (a, b, k) => a + (b - a) * Math.min(1, Math.max(0, k));
/** Heights of the Drowned Quarter: stone at 0, planks a step lower, and an alley whose steps go on down under the water. */
function drowned(x, z) {
  if (x < -96.98) return chapel(x, z);
  if (below(x, z)) return x < -61.9 && z > -139.6 ? lerp(0, UNDER.y, (x - UNDER.x0 + UNDER.go / 2) / (UNDER.go * UNDER.n)) : UNDER.y;
  if (z < -136.98) return x > -70.02 && x < -67.98 ? lerp(0, -0.62, (-139.7 - z) / 3.584) : -0.62;
  if (z < -129.98) return x < -65.98 ? 0 : -0.62;
  if (z < -102.98) return x < -69.48 && z < -117 ? lerp(LOW, 0, (-128.2 - z) / 1.7) : z < -116.98 || x > -68.52 ? lerp(0, LOW, (-103.1 - z) / 1.7) : -0.62;
  if (x <= -64) return 0;
  return x < -57.98 && z > -97.02 && z < -94.98 ? lerp(-0.004, -0.30, (x + 64) / 1.1) : -0.62;
}
function chapel(x, z) {
  if (x > -100.5 || x <= -131) return 0;
  if (x > -113) return z > -135.02 && z < -132.48 ? Math.max(lerp(0, LOW, (-100.5 - x) / 1.7), lerp(LOW, 0, (-111.3 - x) / 1.7)) : -0.62;
  if (x > -118) return 0;
  return z > -140.52 && z < -138.98 ? Math.max(lerp(0, LOW, (-118 - x) / 1.7), lerp(LOW, 0, (-129.3 - x) / 1.7)) : -0.62;
}
/** Up the lodging stair and along the gallery. Past the rail the camera keeps to the same level, over the fields. */
function loft(x, z) {
  if (z < -1.4 || z > 8.4) return 0;
  if (x < -95.26 || z > 2.75 && x < -90.8) return LOFT.y;
  return z > 1.24 && z < 2.75 ? lerp(0, LOFT.y, (LOFT.foot + LOFT.go / 2 - x) / (LOFT.go * LOFT.n)) : 0;
}
/** Over the river: both stages with their ramps, the wharf, and otherwise the water. */
function west(x, z) {
  if (country(x, z)) return landY(x, z);
  { const b = booth(x, z); if (b) return longY(b.x); }
  if (z > 60) return x <= -88 ? 0 : Math.abs(z - LONG.z) < LONG.half + (LONG.piers.some(p => Math.abs(x - p) < 1.3) ? 2.4 : 0.3) ? longY(x) : lerp(0, -0.62, Math.min(-30 - x, x + 88) / 3.5);
  if (z < -62) return drowned(x, z);
  if (x > -35.02 && z > -6.02 && z < -3.98) return lerp(0, -0.30, (-30.05 - x) / 1.55);
  if (x <= -78) return x < -88 ? loft(x, z) : 0;
  if (x < -71.98 && z > -2.02 && z < 0.02) return lerp(-0.004, -0.30, (x + 78) / 1.1);
  return lerp(0, -0.62, (-30 - x) / 3.5);
}
/** On one of the two landing stages. */
export const onStage = (x, z) => x > -35.09 && x < -30 && z > -6.02 && z < -3.98 || x > -78 && x < -71.91 && z > -2.02 && z < 0.02 || x > -64 && x < -57.91 && z > -97.02 && z < -94.98;
/** Timber underfoot: the stages and the wharf. */
export const onBoards = (x, z, y) => booth(x, z) || (row(x) || houseNear(x, z)) && upstairs(x, z, y) || z > 99 && (onShip(x, z) || onGang(x, z)) ? true : country(x, z) ? !!aloft(x, z) || z > -12.2 && indoors(x, z) === HALL : x > 31 && z > 41.4 ? z > DOWN.c0 && z < DOWN.c1 && x > 37 : z < -62 ? x > -63.95 && z > -136.9 || x < -118 || x < -100.5 && x > -113 || z < -102.95 && z > -129.9 : x < -77.9 && z < 60 || (x < -30.05 && z > -6.1 && z < 0.1);
/** Heights of the iron stair and the station below it. */
function down(x, z) {
  if (z < 44.05) return SILL;
  if (x < 34 && z < 53) return lerp(SILL, DOWN.gal, (z - DOWN.az + DOWN.ago / 2) / (DOWN.ago * DOWN.an));
  if (x < 37 && !(z > 54.55 && x < 34.5)) return DOWN.gal;
  if (z < 52.55 && x < 43.5 && z > 50.9) return lerp(DOWN.gal, DOWN.y, (x - DOWN.bx + DOWN.bgo / 2) / (DOWN.bgo * DOWN.bn));
  if (z > DOWN.c0 && z < DOWN.c1) { const d = (z - DOWN.axis) / 3; return DOWN.planks.some(c => Math.abs(x - c) < 0.85) ? DOWN.y + 0.34 * (1 - d * d) + 0.04 : DOWN.water; }
  return DOWN.y;
}
/** On either flight: which way it falls and how steeply, for the camera. */
export const downFlight = (x, z) => x > 31.9 && x < 33.6 && z > 43.6 && z < 53.2 ? 1 : x > 36.6 && x < 43.6 && z > 50.9 && z < 52.55 ? 2 : 0;
export function heightAt(x, z, y) {
  if (row(x)) { const u = storey(x, z, y); if (u) return u[0]; } if (houseNear(x, z)) { const u = houseAt(x, z, y); if (u) return u[0]; }
  if (x > 31 && downIn(x, z)) return down(x, z);
  if (x < -30) return deck.at?.(x, z) ?? west(x, z);
  if (z > 92) return harbour(x, z);
  const shop = indoors(x, z); if (shop) return shop.y + SILL;
  if (z >= -18) { const d = Math.abs(z - BRIDGE.z) / BRIDGE.half; return d < 1 && x >= BRIDGE.x0 - 0.01 && x <= BRIDGE.x1 + 0.01 ? BRIDGE.rise * 0.5 * (1 + Math.cos(Math.PI * d)) : 0; }
  if (z <= -26) return TERRACE_Y;
  return ((-18 - z) / 8) * TERRACE_Y;
}

/** The surface a sole meets: real treads on the Bellstair, the same as heightAt elsewhere. */
export function floorAt(x, z, y) {
  if (row(x)) { const u = storey(x, z, y, true); if (u) return u[0]; } if (houseNear(x, z)) { const u = houseAt(x, z, y, true); if (u) return u[0]; }
  if (z < -18 && z > -26 && x > -5.01 && x < 5.01) return Math.min(STEPS, Math.floor((-18 - z) / 8 * STEPS) + 1) * TERRACE_Y / STEPS;
  if (x < -61.9 && x > -68 && z < -137.9 && z > -139.6) return -Math.min(UNDER.n, Math.max(0, Math.floor((x - UNDER.x0) / UNDER.go) + 1)) * -UNDER.y / UNDER.n;
  if (x > 31.9) { const f = downFlight(x, z); if (f === 1 && z > 44.05) return SILL + (DOWN.gal - SILL) * Math.min(DOWN.an, Math.max(0, Math.floor((z - DOWN.az) / DOWN.ago) + 1)) / DOWN.an; if (f === 2) return DOWN.gal + (DOWN.y - DOWN.gal) * Math.min(DOWN.bn, Math.max(0, Math.floor((x - DOWN.bx) / DOWN.bgo) + 1)) / DOWN.bn; }
  if (country(x, z)) return landY(x, z, true);
  if (x < LOFT.foot && x > -95.26 && z > 1.24 && z < 2.75) return Math.min(LOFT.n, Math.floor((LOFT.foot - x) / LOFT.go) + 1) * LOFT.y / LOFT.n;
  if (z > 92 && x > -30) return harbour(x, z, true);
  return heightAt(x, z);
}

// ---- walk grid ------------------------------------------------------------
export const CELL = 0.5, GX0 = -144, GZ0 = -180, GW = 432, GH = 640;
export const open = new Uint8Array(GW * GH);
for (const r of WALK) {
  for (let z = r.z0; z < r.z1; z += CELL) for (let x = r.x0; x < r.x1; x += CELL)
    open[((z - GZ0) / CELL | 0) * GW + ((x - GX0) / CELL | 0)] = 1;
}
/** Floor one can stand on: the streets, and the rooms behind the working doors. */
export function isOpen(x, z) { return outdoors(x, z) || !!indoors(x, z); }
function outdoors(x, z) {
  const i = Math.floor((x - GX0) / CELL), j = Math.floor((z - GZ0) / CELL);
  return i >= 0 && j >= 0 && i < GW && j < GH && open[j * GW + i] === 1;
}
// open water and open fields are not walkable but does not block light
export function isWater(x, z) { return country(x, z) || (x > 37 && x < 68.5 && z > DOWN.c0 && z < DOWN.c1) || (x < FARM.x && z > FARM.z0 && z < FARM.z1) || (x < -30 && z <= -60 && z > -180 && !DROWNED.some(b => x > b[0] && x < b[2] && z > b[1] && z < b[3])) || (x > BASIN.x0 - 0.01 && x < BASIN.x1 && z > BASIN.z0 && z < BASIN.z1) || (x < -30 && x > -88 && z > -60 && z < 140 && !(x < -78.5 && z < -15 && z > -27.5)) || (x < CANAL.x1 && x > CANAL.x0 && z > CANAL.z0 && z < CANAL.z1); }
export function blocksLight(x, z) { return x > 31 && z > 41 || x < -97 && (stableWall(x, z) || garageWall(x, z)) || dug(x, z) || !outdoors(x, z) && !isWater(x, z); }

// ---- colliders ------------------------------------------------------------
// lv: 1 stops only who is downstairs, 2 only who is over their heads, either side of ym
// {x0,z0,x1,z1,y0,y1, body: stops people, cam: stops the camera, npc: stops everyone but the player, pc: stops only the player}
export const colliders = [];
const HASH = 4, hash = new Map();
const key = (i, j) => i * 4096 + j;
export function addCollider(c) {
  const o = { y0: -5, y1: 50, body: true, cam: true, ...c };
  colliders.push(o);
  for (let i = Math.floor(o.x0 / HASH); i <= Math.floor(o.x1 / HASH); i++)
    for (let j = Math.floor(o.z0 / HASH); j <= Math.floor(o.z1 / HASH); j++) {
      const k = key(i + 100, j + 100);
      if (!hash.has(k)) hash.set(k, []);
      hash.get(k).push(o);
    }
  return o;
}
/** Add a collider given in a shop's own frame. */
export function shopCollider(s, x0, z0, x1, z1, o) { const a = fromShop(s, x0, z0), b = fromShop(s, x1, z1); return addCollider({ x0: Math.min(a[0], b[0]), z0: Math.min(a[1], b[1]), x1: Math.max(a[0], b[0]), z1: Math.max(a[1], b[1]), ...o }); }
/** The whole grid cells a shop is carved out of. */
function plot(s) { const a = fromShop(s, s.x0, s.up ? s.up.z1 : -s.D), b = fromShop(s, s.x1, 0), f = v => Math.floor(v / CELL + 1e-6) * CELL, c = v => Math.ceil(v / CELL - 1e-6) * CELL; return [f(Math.min(a[0], b[0])), f(Math.min(a[1], b[1])), c(Math.max(a[0], b[0])), c(Math.max(a[1], b[1]))]; }
const minus = (r, q) => q[0] >= r[2] - 1e-6 || q[2] <= r[0] + 1e-6 || q[1] >= r[3] - 1e-6 || q[3] <= r[1] + 1e-6 ? [r] : [[r[0], r[1], q[0], r[3]], [q[2], r[1], r[2], r[3]], [Math.max(r[0], q[0]), r[1], Math.min(r[2], q[2]), q[1]], [Math.max(r[0], q[0]), q[3], Math.min(r[2], q[2]), r[3]]].filter(p => p[2] - p[0] > 1e-4 && p[3] - p[1] > 1e-4);
for (const s of [...SHOPS, ...HOUSES]) { // and the exact walls that stand in the carved cells, less any neighbour's floor and the street
  const [X, Z, X1, Z1] = plot(s), p = toShop(s, X, Z), q = toShop(s, X1, Z1), l = Math.min(p[0], q[0]), r = Math.max(p[0], q[0]), b = Math.min(p[1], q[1]), e = s.door + s.dw, y = s.y;
  for (const c of [[l, b, s.x0, 0], [s.x1, b, r, 0], [l, b, r, s.up ? s.up.z1 : -s.D]]) { let w = c[2] - c[0] > 1e-4 && c[3] - c[1] > 1e-4 ? [shopRect(s, ...c)] : []; for (const o of SHOPS) if (o !== s) w = w.flatMap(a => minus(a, o.box)); if (s !== WICK) w = w.flatMap(a => minus(a, shopRect(WICK, WICK.x0, WICK.z1, WICK.x1, 0))); for (const o of WALK) w = w.flatMap(a => minus(a, [o.x0, o.z0, o.x1, o.z1])); for (const a of w) addCollider({ x0: a[0], z0: a[1], x1: a[2], z1: a[3] }); }
  if (s === HOUSE) { houseWalls(); continue; } if (s === WICK) { wickWalls(); continue; }
  const u = s.up, low = u ? { y1: u.y, lv: 1, ym: y + 2.2 } : {}, high = u && { y0: u.y - 0.3, lv: 2, ym: y + 2.2 };
  shopCollider(s, s.x0, -FRONT, s.door, 0, low); shopCollider(s, e, -FRONT, s.x1, 0, low);
  shopCollider(s, s.door, -FRONT, e, 0, { y0: y + 2.2, ...u && { y1: u.y }, body: false }); shopCollider(s, s.x0, -s.D, s.x1, 0, { y0: y + 3.06, ...u && { y1: u.y }, body: false });
  if (u) { // the wall towards the stair with a doorway below and one above, the front of the room upstairs, and its ceiling
    const W = (a, b, o) => b - a > 0.01 && shopCollider(s, a, BAY.z0, b, BAY.z, o), [a, b] = BAY.lo, [c, d] = u.hi;
    if (u.turns) { // one door over the other; the stairs are solid down to the ground, and a balustrade keeps the two flights apart
      W(s.x0, a); W(b, s.x1); W(a, b, { y0: u.y + BAY.h, body: false }); const P = (x0, z0, x1, z1, o) => shopCollider(s, x0, z0, x1, z1, o), eye = { body: false }, m = BAY.zm;
      P(u.foot - 0.05, m - 0.045, u.top + 0.06, m + 0.045, { cam: false }); P(u.foot, m, u.foot + 0.12, BAY.z0, { ...low, cam: false }); P(u.foot - 0.05, u.z1, u.foot + 0.03, m, { ...high, cam: false }); P(s.x0, u.z1, u.foot, BAY.z0, { y0: u.y - 0.24, y1: u.y, ...eye }); P(u.top, u.z1, s.x1, BAY.z0, { y1: u.mid, ...eye });
      for (let i = 0; i < u.n / 2 - 1; i++) { const p = u.foot + i * u.go, r = u.top - i * u.go; P(p, u.z1, p + u.go, m, { y1: y + SILL + u.rise * (i + 1), ...eye }); P(r - u.go, m, r, BAY.z0, { y1: u.mid + u.rise * (i + 1), ...eye }); }
    } else { W(s.x0, a); W(a, b, { ...high, y0: y + BAY.h }); W(b, c); W(c, d, low); W(c, d, { y0: u.y + BAY.h, body: false }); W(d, s.x1); } W(a, b, { y0: y + BAY.h, y1: u.y, body: false });
    shopCollider(s, s.x0, u.z, s.x1, u.jet, high); shopCollider(s, s.x0, u.z1, s.x1, u.jet, { y0: u.y + BAY.H, body: false }); if (u.z > 0) shopCollider(s, s.x0, 0, s.x1, u.z, { y0: u.y - 0.4, y1: u.y, body: false }); if (u.z < 0) shopCollider(s, s.x0, u.jet, s.x1, 0, { y0: u.y, body: false });
  } if (y) shopCollider(s, s.x0, -s.D, s.x1, 0, { y1: y - 0.2, body: false }); shopCollider(s, s.door, -FRONT, e, 0, { npc: true, cam: false });
}
/** The walls, floors and stairs inside the house on Lamp Court. `at`: between which heights a wall counts for somebody's feet. */
function houseWalls() {
  const H = HOUSE, [Y0, Y1, Y2] = H.Y, P = (x0, z0, x1, z1, o = {}) => shopCollider(H, x0, z0, x1, z1, o), eye = { body: false }, up = [1.8, 99], X0 = H.x0, X1 = H.x1, e = H.door + H.dw, [p, q] = H.part, top = Y2 + H.H, slab = 0.28;
  P(X0, -FRONT, H.door, 0, { at: [-9, 1.8], y1: Y1 }); P(e, -FRONT, X1, 0, { at: [-9, 1.8], y1: Y1 }); P(H.door, -FRONT, e, 0, { y0: 2.2, y1: Y1, ...eye }); P(H.door, -FRONT, e, 0, { npc: true, cam: false, at: [-9, 1.8] });
  P(H.hall, H.z0, X1, -FRONT, { at: [-9, 1.8], y1: Y1 }); P(X0, H.z0, X1, H.z, { y0: Y1 - slab, y1: Y1, ...eye }); P(X0, H.z0, X1, H.z, { y0: Y1 + H.H, y1: Y2, ...eye }); P(X0, H.z1, X1, H.z, { y0: top, ...eye }); // the floors
  P(X0, H.z, X1, 0.5, { at: up, y0: Y1 - 0.3 }); P(p, H.zw, q, H.z, { at: up, y0: Y1, y1: top });
  for (const lv of [1, 2]) { const y = H.Y[lv], f = [lv === 1 ? 1.8 : 5.1, lv === 1 ? 5.1 : 99], [A, B] = HOMES.filter(h => h.lv === lv), a = A.b - A.door - A.dw, b = A.b - A.door, c = B.b - B.door - B.dw, d = B.b - B.door, o = { at: f, y0: y, y1: y + H.H }; for (const [l, r] of [[X0, a], [b, c], [d, X1]]) P(l, H.z0, r, H.zw, o); for (const [l, r, h] of [[a, b, A], [c, d, B]]) { if (h.shut) P(l, H.z0, r, H.zw, o); else { P(l, H.z0, r, H.zw, { y0: y + 2.2, y1: y + H.H, ...eye }); P(l, H.z0, r, H.zw, { npc: true, cam: false, at: f }); } } }
  const m = H.zm, g = [[-9, 3.75], [3.75, 99]]; for (const u of H.st) {
    P(u.foot - 0.05, m - 0.045, u.top + 0.06, m + 0.045, { cam: false, at: g[u.i] }); const low = u.i ? -0.30 : -9; P(u.top, H.z1, X1, H.z0, { y0: u.i ? u.mid - 0.24 : -5, y1: u.mid, ...eye }); P(X0, H.z1, u.foot, H.z0, { y0: u.y1 - 0.24, y1: u.y1, ...eye });
    for (let i = 0; i < u.N - 1; i++) { const a = u.foot + i * u.go, r = u.top - i * u.go, ya = u.y0 + u.rise * (i + 1), yr = u.mid + u.rise * (i + 1); P(a, H.z1, a + u.go, m, { y0: ya + low, y1: ya, ...eye }); P(r - u.go, m, r, H.z0, { y0: yr + low, y1: yr, ...eye }); } }
  P(3.78, m, 3.90, H.z0, { at: [-9, 1], cam: false }); P(3.73, H.z1, 3.81, m, { at: [5.8, 99], cam: false }); // under the stair, and along the edge of the top landing
}
/** The same for the lantern-maker's house. */
function wickWalls() {
  const H = WICK, Y = H.Y, P = (x0, z0, x1, z1, o = {}) => shopCollider(H, x0, z0, x1, z1, o), eye = { body: false }, X0 = H.x0, X1 = H.x1, a = H.door, b = a + H.dw, m = H.zm, F = H.foot, last = Y.length - 1, top = Y[last] + H.H, stop = [-9, ...H.st.map(u => u.mid - 0.05), 99];
  P(X0, -FRONT, a, 0, { at: [-9, 1.8], y1: Y[1] }); P(b, -FRONT, X1, 0, { at: [-9, 1.8], y1: Y[1] }); P(a, -FRONT, b, 0, { y0: 2.2, y1: Y[1], ...eye }); P(a, -FRONT, b, 0, { npc: true, cam: false, at: [-9, 1.8] });
  for (let i = 1; i <= last; i++) P(X0, H.z0, X1, H.z, { y0: i > 1 ? Y[i - 1] + H.H : Y[i] - 0.28, y1: Y[i], ...eye }); P(X0, H.z1, X1, H.zw, { y0: top, y1: top + 0.4, ...eye }); // the floors, and the roof of the stair
  P(X0, H.z, X1, 0.5, { at: [1.8, 99], y0: Y[1] - 0.3, y1: Y[last] }); P(X0, H.z, X1, 0.5, { at: [7.9, 99], y0: Y[last], y1: Y[last] + 0.86 }); // the front, and the low wall round the roof
  for (let i = 0; i <= last; i++) { const o = { at: [stop[i], stop[i + 1]], y0: i ? Y[i] : -5, y1: i ? Y[i] + H.H + 0.3 : Y[1] }, a = i ? H.inner : H.door, b = a + H.dw; P(X0, H.z0, a, H.zw, o); P(b, H.z0, X1, H.zw, o); P(a, H.z0, b, H.zw, { y0: Y[i] + 2.2, y1: o.y1, ...eye }); P(a, H.z0, b, H.zw, { npc: true, cam: false, at: o.at }); }
  for (const u of H.st) {
    P(F - 0.05, m - 0.045, u.top + 0.06, m + 0.045, { cam: false, at: [u.i ? u.y0 + 0.11 : -9, u.i < last - 1 ? u.y1 + 0.11 : 99] }); const low = u.i ? -0.30 : -9; P(u.top, H.z1, X1, H.z0, { y0: u.i ? u.mid - 0.24 : -5, y1: u.mid, ...eye }); P(X0, H.z1, F, H.z0, { y0: u.y1 - 0.24, y1: u.y1, ...eye });
    for (let i = 0; i < u.N - 1; i++) { const p = F + i * u.go, r = u.top - i * u.go, ya = u.y0 + u.rise * (i + 1), yr = u.mid + u.rise * (i + 1); P(p, H.z1, p + u.go, m, { y0: ya + low, y1: ya, ...eye }); P(r - u.go, m, r, H.z0, { y0: yr + low, y1: yr, ...eye }); } }
  P(F, m, F + 0.12, H.z0, { at: [-9, 1], cam: false }); P(F - 0.05, H.z1, F + 0.03, m, { at: [Y[last] - 0.7, 99], cam: false });
}
// Solid mass = everything not walkable, greedily merged into boxes near the walkable edge.
{
  const solid = new Uint8Array(GW * GH);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) solid[j * GW + i] = open[j * GW + i] || country(GX0 + (i + 0.5) * CELL, GZ0 + (j + 0.5) * CELL) ? 0 : isWater(GX0 + (i + 0.5) * CELL, GZ0 + (j + 0.5) * CELL) && !ROCK.some(b => GX0 + (i + 0.5) * CELL > b[0] && GX0 + (i + 0.5) * CELL < b[2] && GZ0 + (j + 0.5) * CELL > b[1] && GZ0 + (j + 0.5) * CELL < b[3]) ? 2 : 1;
  for (const s of [...SHOPS, ...HOUSES]) { const [X, Z, X1, Z1] = plot(s); for (let j = Math.floor((Z - GZ0) / CELL); j * CELL + GZ0 < Z1; j++) for (let i = Math.floor((X - GX0) / CELL); i * CELL + GX0 < X1; i++) { const x = GX0 + (i + 0.5) * CELL, z = GZ0 + (j + 0.5) * CELL; if (x > X && x < X1 && z > Z && z < Z1) solid[j * GW + i] = 0; } }
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    const kind = solid[j * GW + i]; if (!kind) continue;
    let w = 1; while (i + w < GW && solid[j * GW + i + w] === kind) w++;
    let h = 1;
    outer: while (j + h < GH) { for (let k = 0; k < w; k++) if (solid[(j + h) * GW + i + k] !== kind) break outer; h++; }
    for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) solid[(j + b) * GW + i + a] = 0;
    const x0 = GX0 + i * CELL, z0 = GZ0 + j * CELL, x1 = x0 + w * CELL, z1 = z0 + h * CELL;
    if (kind === 2) { addCollider({ x0, z0, x1, z1, y0: -20, cam: false }); continue; }   // water: camera may drift over it
    addCollider({ x0, z0, x1, z1, y0: x1 > 31 && z1 > 41 ? -20 : -5 });   // the station lies deep
  }
}
const _near = [], _seen = new Set();
function gather(x0, z0, x1, z1) {
  _near.length = 0; _seen.clear();
  for (let i = Math.floor(x0 / HASH); i <= Math.floor(x1 / HASH); i++)
    for (let j = Math.floor(z0 / HASH); j <= Math.floor(z1 / HASH); j++) {
      const l = hash.get(key(i + 100, j + 100));
      if (l) for (const c of l) if (!_seen.has(c)) { _seen.add(c); _near.push(c); }
    }
  return _near;
}
/** Push a circle out of all solid bodies. Mutates p, returns true when it touched something. */
export function resolve(p, r, player = false) {
  let hit = false; const h = p.y ?? 0; // nobody's height given: down in the street
  for (let it = 0; it < 3; it++) {
    let moved = false;
    for (const c of gather(p.x - r, p.z - r, p.x + r, p.z + r)) {
      if (!c.body || (player ? c.npc : c.pc) || c.lv && (c.lv === 2) !== (h > c.ym) || c.at && (h < c.at[0] || h >= c.at[1])) continue;
      const nx = Math.max(c.x0, Math.min(p.x, c.x1)), nz = Math.max(c.z0, Math.min(p.z, c.z1));
      let dx = p.x - nx, dz = p.z - nz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 > 1e-9) { const d = Math.sqrt(d2), k = (r - d) / d; p.x += dx * k; p.z += dz * k; }
      else { // centre is inside: leave by the shallowest side
        const a = p.x - c.x0, b = c.x1 - p.x, e = p.z - c.z0, f = c.z1 - p.z, m = Math.min(a, b, e, f);
        if (m === a) p.x = c.x0 - r; else if (m === b) p.x = c.x1 + r; else if (m === e) p.z = c.z0 - r; else p.z = c.z1 + r;
      }
      moved = hit = true;
    }
    if (p.x < -95.4 && country(p.x, p.z) && landKeep(p, r)) moved = hit = true;
    if (!moved) break;
  }
  return hit;
}
/** Is this point inside something the camera must stay out of? */
export function walled(x, y, z) { for (const c of gather(x, z, x, z)) if (c.cam && x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1 && y > c.y0 && y < c.y1) return true; return false; }
/** The first hedge a level line runs into: how far off, and how high it stands. */
export function veil(ox, oz, dx, dz, max) {
  let d = max, y = 0; const ex = ox + dx * max, ez = oz + dz * max;
  for (const c of gather(Math.min(ox, ex), Math.min(oz, ez), Math.max(ox, ex), Math.max(oz, ez))) { if (!c.veil) continue; let t0 = 0, t1 = d; for (const [o, v, lo, hi] of [[ox, dx, c.x0, c.x1], [oz, dz, c.z0, c.z1]]) { if (Math.abs(v) < 1e-6) { if (o < lo || o > hi) t1 = -1; continue; } const a = (lo - o) / v, b = (hi - o) / v; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b)); } if (t0 <= t1 && t0 < d) { d = t0; y = c.veil; } }
  return d < max ? { d, y } : null;
}
/** Distance along a unit ray to the first camera blocker, each box grown by pad. */
export function castCamera(ox, oy, oz, dx, dy, dz, max, pad) {
  let best = max;
  const ex = ox + dx * max, ez = oz + dz * max;
  for (const c of gather(Math.min(ox, ex) - pad, Math.min(oz, ez) - pad, Math.max(ox, ex) + pad, Math.max(oz, ez) + pad)) {
    if (!c.cam) continue;
    // starting inside the padding (hugging a wall): fall back to the bare box
    const inside = ox > c.x0 - pad && ox < c.x1 + pad && oz > c.z0 - pad && oz < c.z1 + pad && oy > c.y0 - pad && oy < c.y1 + pad, away = Math.max(c.x0 - ox, ox - c.x1, c.z0 - oz, oz - c.z1, c.y0 - oy, oy - c.y1), g = inside ? 0.04 : Math.min(pad, Math.max(0.04, away * 0.55)); // a wall one is brushing past closes in gradually, not all at once
    let t0 = 0, t1 = best;
    const slab = (o, d, lo, hi) => {
      if (Math.abs(d) < 1e-7) { if (o < lo || o > hi) t1 = -1; return; }
      let a = (lo - o) / d, b = (hi - o) / d; if (a > b) [a, b] = [b, a];
      if (a > t0) t0 = a; if (b < t1) t1 = b;
    };
    slab(ox, dx, c.x0 - g, c.x1 + g); slab(oy, dy, c.y0 - g, c.y1 + g); slab(oz, dz, c.z0 - g, c.z1 + g);
    if (t0 <= t1 && t0 < best && t0 > 0) best = t0;
  }
  // stairs and terrace floor
  for (let i = 1; i <= 12; i++) {
    const t = best * i / 12;
    if (oy + dy * t < heightAt(ox + dx * t, oz + dz * t, oy - 1.5) + pad) { best = best * (i - 1) / 12; break; }
  }
  return best;
}

// ---- frontages: wall lines that receive building facades --------------------
// a -> b runs left to right as seen from the street; n points into the street.
const F = (ax, az, bx, bz, y, kind) => ({ ax, az, bx, bz, y, kind });
export const FRONTAGES = [
  F(-6, 56, -6, 10, 0, 'market'), F(6, 10, 6, 25.5, 0, 'market'), F(6, 30, 6, 56, 0, 'market'),
  F(6, 56, -6, 56, 0, 'gate'),
  F(-6, 10, -16, 10, 0, 'court'), F(16, 10, 6, 10, 0, 'court'),
  F(16, -18, 16, -6, 0, 'court'), F(16, -1.5, 16, 10, 0, 'court'),
  F(-16, -18, -5, -18, 0, 'court'), F(5, -18, 16, -18, 0, 'court'),
  F(-16, 10, -16, 6, 0, 'narrow'), F(-16, -14, -16, -18, 0, 'narrow'),
  F(-30, -14, -16, -14, 0, 'quay'), F(-16, 6, -30, 6, 0, 'quay'),
  F(16, -6, 36, -6, 0, 'lane'), F(31.5, -1.5, 16, -1.5, 0, 'lane'),
  F(36, -6, 36, 30, 0, 'lane'), F(31.5, 25.5, 31.5, -1.5, 0, 'lane'),
  F(6, 25.5, 31.5, 25.5, 0, 'lane'), F(36, 30, 6, 30, 0, 'lane'),
  F(-12, -26, -12, -44, 3, 'terr'), F(12, -44, 12, -26, 3, 'terr'),
  F(-5, -26, -12, -26, 3, 'terr'), F(12, -26, 5, -26, 3, 'terr'),
  F(-12, -44, -4.5, -44, 3, 'terr'), F(4.5, -44, 12, -44, 3, 'terr'),
];

export function rng(seed) {
  let s = seed >>> 0;
  const f = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.range = (a, b) => a + f() * (b - a);
  f.int = (a, b) => Math.floor(a + f() * (b - a + 1));
  f.pick = a => a[Math.floor(f() * a.length)];
  f.chance = p => f() < p;
  return f;
}

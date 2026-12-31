// The places that are walked into so far: Bella's showroom, and the Flooring Studio down the street. Its shell, door and glass are measured from photographs of the building; how the inside is laid out is our own, from the goods the shop says it shows.
import { box, patch, ring } from './ground.js';
export const ROOMS = [], SPOTS = [], LOTS = [], FUEL = { pumps: [[-351, -64], [-341, -64], [-351, -58], [-341, -58]] }, TERRACE_SEATS = [], KEEPERS = [], STUFF = [];
/** half width, half depth, height, solid */
export const PIECES = { sofa: [1.0, .43, .8, 1], arm: [.45, .43, .8, 1], coffee: [.55, .3, .4, 1], plant: [.2, .2, 1.5, 1], tub: [.88, .42, .6, 1], basins: [1.5, .3, 2.1, 1], wcs: [1.5, .42, 1.3, 1], shower: [1.0, .95, 2.2, 1], taps: [1.25, .3, 1.9, 1], tiles: [.95, .5, 2.0, 1], reception: [1.35, .42, 1.1, 1], heater: [.8, .25, 1.9, 1], mirrors: [1.7, .3, 1.8, 1], planks: [.3, 2.6, 1.6, 1], desk: [1.1, .42, 1.1, 1], table: [.62, .62, .75, 1], balloons: [.35, .35, 2, 1] };
const Q = r => Math.abs(Math.sin(r)) > .7;
function furnish(R) { for (const f of R.items) { const p = PIECES[f.k]; if (!p || !p[3]) continue; const X = R.x0 + f.x, Z = R.z0 + f.z, [a, b] = Q(f.r || 0) ? [p[1], p[0]] : [p[0], p[1]]; box(X - a, X + a, Z - b, Z + b, p[2]); } }
/** the shell of a room as walls, floor and ceiling; its front, with the door, faces -z */
export function room(R) {
  const T = .22, H = R.h || 3.1, { x0, x1, z0, z1 } = R; ROOMS.push(R); let x = x0; for (const [a, b] of [...R.doors].sort((a, b) => a[0] - b[0])) { box(x - T, a, z0 - T, z0, 9); x = b; } box(x, x1 + T, z0 - T, z0, 9); for (const [a, b] of R.doors) box(a, b, z0 - T, z0, 9, 0, 2.35);
  box(x0 - T, x0, z0 - T, z1 + T, 9); box(x1, x1 + T, z0 - T, z1 + T, 9); box(x0 - T, x1 + T, z1, z1 + T, 9); box(x0 - T, x1 + T, z0 - T, z1 + T, 9, 0, H); patch({ x0: x0 - T, x1: x1 + T, z0: z0 - T, z1: z1 + T, y: 0, kind: 'tile' }); furnish(R);
  for (const s of R.spots) SPOTS.push({ ...s, x: x0 + s.x, z: z0 + s.z, room: R.id });
}
const N = Math.PI, E = N / 2;
export const BELLA = { id: 'bella', name: 'Bella Mabellah', kind: 'mart', x0: -9.78, x1: 9.78, z0: -10.18, z1: 4.5, h: 3.42, doors: [[-2.86, -.09]], wins: [[1.18, 3.59], [5.86, 9.55], [-9.45, -5.05]], side: [[-9.83, -5.93], [-5.13, -1.37], [1.71, 4.3]],
  items: [{ k: 'tub', x: 17.2, z: 1.35, r: 0 }, { k: 'tub', x: 14.0, z: 1.5, r: .001 }, { k: 'tub', x: 2.6, z: 1.55, r: 0, c: 1 }, { k: 'plant', x: 19.0, z: .5 }, { k: 'plant', x: 11.4, z: .5 },
    { k: 'basins', x: 19.22, z: 4.3, r: -E }, { k: 'basins', x: 19.22, z: 7.5, r: -E, v: 1 }, { k: 'basins', x: 19.22, z: 10.7, r: -E, v: 2 },
    { k: 'shower', x: 17.6, z: 13.7, r: N }, { k: 'shower', x: 15.3, z: 13.7, r: N, v: 1 }, { k: 'shower', x: 13.0, z: 13.7, r: N, v: 2 }, { k: 'tiles', x: 10.5, z: 14.05, r: N }, { k: 'heater', x: 4.0, z: 14.4, r: N },
    { k: 'wcs', x: 14.4, z: 4.9, r: N }, { k: 'wcs', x: 14.4, z: 6.0, r: 0, v: 1 }, { k: 'taps', x: 14.4, z: 9.0, r: N }, { k: 'taps', x: 14.4, z: 9.66, r: 0, v: 1 },
    { k: 'reception', x: 7.6, z: 11.2, r: N }, { k: 'taps', x: 4.6, z: 5.0, r: N, v: 2 }, { k: 'tiles', x: 4.6, z: 5.9, r: 0, v: 1 }, { k: 'sofa', x: 1.0, z: 9.2, r: E }, { k: 'coffee', x: 2.5, z: 9.2, r: E }, { k: 'arm', x: 2.4, z: 11.2, r: N }, { k: 'plant', x: .5, z: 7.6 }, { k: 'wcs', x: 1.9, z: 13.9, r: N, v: 2 }],
  spots: [{ do: 'sit', x: 1.0, z: 8.75, yaw: E, label: 'Sit down', h: .47 }, { do: 'sit', x: 1.0, z: 9.65, yaw: E, label: 'Sit down', h: .47 }] };
room(BELLA); ring([[-10, 4.7], [10, 4.7], [10, 10.4], [-10, 10.5]], 12.4); ring([[-10, -10.4], [10, -10.4], [10, 4.8], [-10, 4.8]], 12.4, undefined, 4.6);
/** the Flooring Studio: glass front, wooden floor, mirrors in the window and doors on the wall are in its photograph; where the rest stands is our own */
export const STUDIO = { id: 'studio', name: 'Flooring Studio', kind: 'mart', x0: -404.2, x1: -394, z0: -14.98, z1: -5.98, h: 3.7, doors: [[-400, -398.3]],
  items: [{ k: 'mirrors', x: 7.9, z: 1.05 }, { k: 'mirrors', x: 2.05, z: 1.05 }, { k: 'planks', x: .34, z: 5 }, { k: 'desk', x: 7.6, z: 7.6 }, { k: 'table', x: 3.4, z: 4.9 }, { k: 'balloons', x: 9.75, z: 2.1 }],
  spots: [{ do: 'sit', x: 3.4, z: 3.85, yaw: 0, label: 'Sit down', h: .45 }, { do: 'sit', x: 3.4, z: 5.95, yaw: N, label: 'Sit down', h: .45 }] };
room(STUDIO); { const R = STUDIO, q = (a, c, e, f) => ring([[a, e], [c, e], [c, f], [a, f]], 5.5); q(-418, R.x0 - .22, -15.2, -2.5); q(R.x1 + .22, -367.6, -15.2, -2.5); q(R.x0 - .22, R.x1 + .22, R.z1 + .22, -2.5); ring([[-418, -15.2], [-367.6, -15.2], [-367.6, -2.5], [-418, -2.5]], 5.5, undefined, 4); }
// the petrol station: four islands with a unit each, and the canopy's posts
for (const [x, z] of FUEL.pumps) box(x - 1.9, x + 1.9, z - .55, z + .55, 1.7); for (const x of [-354.6, -337.4]) for (const z of [-64, -58]) box(x - .27, x + .27, z - .27, z + .27, 6);

// What stands on the ground in front of the real shops: where it is and what is solid, as plain numbers, so cars, feet and walkers know of it before anything is drawn. Each was read off a customer's photograph of that front; depths are fitted to our street and are approximate.
import { byId } from './plan.js';
import { wallOf } from './real.js';
import { wall, ring, post, patch } from './ground.js';
import './inland.js';
import { DISPLAYS } from './halban.js';
const PI = Math.PI;
/** key: building, wall, a place along it, then the shop from x0 to x1 along that wall and how far out it reaches */
const T = { ola: [720, 'x-', 10, .2, 19.9, 2], long: [721, 'x-', 60, .1, 70.3, 1.6], shar: [722, 'x-', 48, 18, 25, 1.5], mans: [726, 'x-', 128, 17.6, 22.3, 2.1], lava: [700, 'z-', -624, 32.6, 51, 3.7], akg: [700, 'z-', -624, 22.8, 30, 5.6], singh: [705, 'x+', 11, .8, 8.6, 6.4], formula: [706, 'x+', 63, .5, 14.8, 5.4], alb: [703, 'x-', 8, 9.6, 14.9, 1.9], aws: [710, 'z+', -576, .7, 6.4, 6], gm: [629, 'z+', -604, 8.6, 16.8, 7.8], kaf: [711, 'z-', -604, 0, 8, 3.6], bril: [602, 'z+', -560, 4.6, 25.5, 4.6], maha: [502, 'z+', -345, 2.6, 21.4, 20], acme: [411, 'z-', -395, 8.2, 32.4, 1.9], tea: [437, 'z-', -454, 2.6, 18.6, 1.7], pro: [501, 'z-', -371, 44.2, 50.2, 2.4], safe: [501, 'z-', -386, 29.2, 34.8, .8], arauto: [38, 'x-', 59, 4.9, 17.1, 5.6], arkan: [38, 'x-', 68, 0, 4.6, 1.2], amer: [38, 'x-', 48, 20.1, 24.4, 5.6], awami: [101, 'z+', -251, 2, 7.9, 1.2], darbar: [70, 'x+', 143, 9.65, 20.9, 4.3], mezza: [70, 'x+', 132, .3, 7.6, 4.9], gala: [52, 'x-', 108, 13.4, 21.9, 4.6], syrian: [321, 'z-', 148, 12.3, 17.4, 3.9], hassan: [40, 'z+', 158, 9.2, 13.3, 3.2], rokn: [11, 'z+', 87, .3, 21.5, 2.75], natural: [2, 'z-', 16, 0, 3.35, 1.14],
  terrace: [1, 'x-', 29, 0, 10.8, 8.35],
  bassit: [8, 'x+', -42, 18.49, 25.05, 1.47], roknSteps: [11, 'x+', -49, 4.62, 18.83, 2.32],
  madina: [15, 'z-', 116, 0, 18.9, 2.6], nooraei: [26, 'z+', 130, 0, 11.2, 1.51],
  partsPosts: [26, 'x-', -60, 0, 21.9, 1.63], windscreens: [27, 'x-', -36, 5.28, 9.02, 1.25],
  golden: [2, 'z-', 19.2, 3.35, 6.7, 2.85], mawaleh: [2, 'z-', 22.6, 6.7, 10.05, 2.85],
  ceramic: [2, 'z-', 26, 10.05, 13.4, 1.85], sawafi: [2, 'z-', 32.6, 16.75, 20.1, 2.85],
  sama: [4, 'z-', 38.9, 0, 6.67, 2.4], interlock: [4, 'z-', 45.6, 6.67, 13.33, 2.1],
  topkapi: [4, 'z-', 52.3, 13.33, 20, 2.68], glass: [8, 'z+', 59, 5.2, 10.1, 1.3], citylock: [301, 'z+', 42, .1, 6.1, 1.5], omda: [301, 'z+', 32, 6.4, 16.9, 1.5], steel: [300, 'z+', 1, 15.2, 20.9, 1.6], tiles: [300, 'z+', 11, 4.7, 10.5, 1.3], alrahi: [15, 'z+', 121, 8.4, 16.55, 1.0], usedac: [55, 'z+', -152, 16.4, 20.6, 4.2], mamlkah: [308, 'x+', -5, 2.7, 16.95, 2.3], dynamic: [21, 'x+', 21, .1, 21.6, .42], bakery: [310, 'x+', 59, 11.9, 17.4, .8], amri: [14, 'z-', -68, .15, 5.1, 1.2], ghazal: [7, 'x+', 51, 10.2, 17.8, 1.8], ls: [311, 'z-', -20, 3.6, 8.5, 1.9], ultra: [23, 'z+', -37.7, 4.4, 12.5, 2.4], volt: [29, 'x-', 134, 9.6, 13.5, 2.4], itifaq: [55, 'z+', -138, 0, 8.1, 2.1], iron: [60, 'z-', -29, .1, 24.3, 2.4], mopar: [60, 'z-', -8, 24.4, 36.2, 7.2], redline: [316, 'z-', -52, .6, 18.4, 2.7], irfan: [66, 'x-', 226, 3.0, 14.6, 2.6], capital: [34, 'c-', -174, 0, 7.06, 8], afaq: [44, 'z+', -160, 4.6, 12.3, 7], murjan: [56, 'x+', 0, 6, 14.2, 7], namal: [56, 'x+', 14, 20, 28, 4], touch: [35, 'x-', 24, 3.9, 10.4, 4.4], khalid: [318, 'x-', -53, .05, 5.27, 4.7] };
export const FORE = {};
for (const [key, [id, dir, at, x0, x1, d]] of Object.entries(T)) { const L = byId.get(id), e = wallOf(L, dir, at), n = e.n, u = [-n[1], n[0]], s = (e.b[0] - e.a[0]) * u[0] + (e.b[1] - e.a[1]) * u[1] > 0 ? e.a : e.b, w = (x, z) => [s[0] + u[0] * x - n[0] * z, s[1] + u[1] * x - n[1] * z]; FORE[key] = { key, id, e, x0, x1, d, m: (x0 + x1) / 2, w }; }
/** is a point on some shop's terrace or steps? */
export const onFront = (X, Z) => Object.values(FORE).some(q => { const a = q.w(0, 0), n = q.e.n, x = (Z - a[1]) * n[0] - (X - a[0]) * n[1], z = (X - a[0]) * n[0] + (Z - a[1]) * n[1]; return z > 0 && z < (q.key === 'rokn' && Math.abs(x - 10.2) > 2.7 ? 1.5 : q.d + .15) && x > q.x0 - .15 && x < q.x1 + .15; });
const block = (q, x0, x1, z0, z1, h) => ring([q.w(x0, z0), q.w(x1, z0), q.w(x1, z1), q.w(x0, z1)], h), rail = (q, pts, h = 1) => { for (let i = 1; i < pts.length; i++) wall(q.w(...pts[i - 1]), q.w(...pts[i]), .08, h); };
/** tables of a terrace: [x, z, turn, chairs] */
export const TABLES = {}; const sit = (k, list) => { TABLES[k] = list; for (const [x, z] of list) post(...FORE[k].w(x, z), .62); };
{ let q = FORE.darbar, m = q.m; block(q, m - 1.9, m + 1.9, -.95, 0, .32); rail(q, [[q.x0, -.2], [q.x0, -q.d], [m - 1.35, -q.d]]); rail(q, [[m + 1.35, -q.d], [q.x1, -q.d], [q.x1, -.2]]); sit('darbar', [[m - 2.5, -3.2, .05, 2], [m + 2.45, -3.3, -.08, 2], [m - 4.3, -2.7, 1.5, 2], [m + 4.4, -2.5, 1.62, 2], [m - 3.3, -1.0, .1, 2]]);
  q = FORE.mezza; m = q.m; rail(q, [[q.x0, -.6], [q.x0, -q.d], [q.x1 - 1.75, -q.d]]); rail(q, [[q.x1 - .1, -q.d], [q.x1, -.6]]); sit('mezza', [[q.x0 + 1.4, -3.6, .3, 3], [m - .4, -3.5, -.2, 4], [q.x0 + 1.5, -1.5, .1, 3], [m + .8, -1.5, 1.4, 3]]);
  q = FORE.gala; m = q.m; rail(q, [[q.x0, -2.2], [q.x0, -q.d], [m - 1.15, -q.d]]); rail(q, [[m + 1.15, -q.d], [q.x1, -q.d], [q.x1, -2.2]]); sit('gala', [[m - 2.6, -2.6, .1, 3], [m + 2.7, -2.9, 1.5, 3]]);
  q = FORE.syrian; m = q.m; block(q, m - 1.9, m + 1.9, -1.15, 0, .45); rail(q, [[q.x0, -q.d], [m - .2, -q.d]], .8); rail(q, [[m + 1.4, -q.d], [q.x1, -q.d]], .8); sit('syrian', [[m - 1.5, -2.8, .3, 2], [q.x1 - .8, -2.3, 1.4, 2]]);
  q = FORE.rokn; m = q.m; block(q, 7.6, 12.8, -q.d, 0, .82); block(q, q.x0, 7.6, -1.38, 0, 1.6); block(q, 12.8, q.x1, -1.38, 0, 1.6);
  // Two risers from the cross street, with a clear centre aisle.
  const patio = FORE.terrace;
  patch({x0:-19.1,x1:-10.9,z0:24.45,z1:33.98,y:.36,kind:'pave'});
  patch({x0:-19.44,x1:-19.1,z0:29,z1:30.8,y:.18,kind:'pave'});
  for(const [a,e] of [[.12,3.3],[5.1,9.65]])block(patio,a,e,-8.2,-7.95,1.04);
  for(const x of [.14,9.42])block(patio,x,x+.2,-8.1,-.26,.88);
  for(const z of [-3.2,-6.15])block(patio,5.8,8.2,z-.42,z+.42,1.13);
  block(FORE.terrace, 9.69, 10.72, -2.07, -.5, 1.44);
  for (let i = 1; i < 7; i++) post(...FORE.partsPosts.w(i * 3.12, -1.52), .065);
  for (const [key, displays] of Object.entries(DISPLAYS)) {
    for (const dims of displays) block(FORE[key], ...dims);
  }
  q = FORE.glass; block(q, q.x0, q.x1, -q.d, 0, .45); for (const x of [q.x0 - .1, q.x1 + .1]) post(...q.w(x, -q.d - .25), .3);
  q = FORE.steel; block(q, 15.25, 17.0, -1.45, -.5, 1.8); block(q, 19.05, 20.85, -1.45, -.5, 1.8); q = FORE.tiles; block(q, 9.92, 10.55, -.9, 0, 1.5); block(q, 4.7, 6.2, -1.0, 0, .7);
  q = FORE.omda; for (const [a, e, d, h] of [[14.6, 16.9, 1.45, 1.1], [11.2, 13.2, .95, .8], [9.6, 11.3, 1.15, .9], [6.6, 8.0, .7, 1.2]]) block(q, a, e, -d, 0, h);
  for (const k of ['citylock', 'alrahi']) { q = FORE[k]; block(q, q.x0, q.x1, -q.d, 0, .42); }
  q = FORE.mamlkah; block(q, 3.3, 16.95, -.95, 0, .3); for (const x of [4.75, 5.3, 5.85, 6.55, 7.35]) post(...q.w(x, x > 6 ? -1.6 : -1.75), .36); post(...q.w(4.1, -1.5), .5); post(...q.w(3.1, -1.8), .45); q = FORE.dynamic; block(q, .1, 21.6, -.42, 0, .15);
  q = FORE.bakery; post(...q.w(17.0, -.35), .35); q = FORE.amri; block(q, .2, 4.2, -.36, 0, .15); for (const x of [.4, 1.05, 3.0, 3.6]) post(...q.w(x, -.82), .38); post(...q.w(4.8, -.85), .26); q = FORE.ghazal; for (const [x, z] of [[11.35, -1.25], [10.55, -1.45], [14.1, -1.0]]) post(...q.w(x, z), .34); block(q, 15.0, 16.5, -1.35, -.65, 1.2); for (const x of [15.75, 17.75]) post(...q.w(x, -.25), .12);
  q = FORE.ls; block(q, 3.6, 8.5, -.75, 0, .2); block(q, 4.1, 7.9, -.4, 0, .4); q = FORE.ultra; post(...q.w(8.5, -.42), .36); q = FORE.itifaq; for (const [x, z] of [[5.6, -1.7], [6.5, -1.5], [7.4, -1.25], [.95, -1.0], [.55, -1.75], [1.35, -1.75], [2.0, -1.4], [6.35, -.5], [2.6, -.6]]) post(...q.w(x, z), .36);
  q = FORE.iron; post(...q.w(17.75, -.95), .32); post(...q.w(13.35, -.75), .32); q = FORE.mopar; for (const x of [25.7, 35.1]) post(...q.w(x, -2.2), .12); post(...q.w(28.2, -3.35), .5); post(...q.w(28.45, -2.45), .5); post(...q.w(29.0, -1.4), .6); q = FORE.redline; post(...q.w(6.75, -.65), .45); post(...q.w(13.0, -.55), .38); q = FORE.irfan; post(...q.w(3.2, -.25), .15); block(q, 5.4, 6.3, -.75, -.3, .3); for (const x of [15.3, 18.4]) post(...q.w(x, -.34), .12);
  q = FORE.capital; block(q, .1, 1.7, -.95, 0, .9); block(q, 5.75, 6.9, -.45, 0, .5); block(q, 1.7, 5.75, -.42, 0, .07); q = FORE.murjan; block(q, 5.95, 14.2, -1.05, 0, .15); block(q, 8.85, 10.75, -.62, 0, 1.4); post(...q.w(12.9, -.42), .17); }
{ let q = FORE.acme; for (const x of [8.4, 13.9, 18.9, 23.9, 29.2]) post(...q.w(x, -1.73), .12); block(q, 30.2, 32.3, -1.0, 0, .8); post(...q.w(9.4, -.5), .36); q = FORE.tea; block(q, 2.6, 18.6, -1.6, 0, .1); post(...q.w(10.9, -1.0), .4); for (const x of [10.1, 11.75]) post(...q.w(x, -1.0), .3); q = FORE.pro; for (const x of [49.2, 47.6, 45.1]) block(q, x - .6, x + .6, -1.0, -.3, 1.5); q = FORE.safe; post(...q.w(34.05, -.38), .28); post(...q.w(29.95, -.44), .4); q = FORE.maha; for (const x of [22.9, 23.9]) post(...q.w(x, -17.5), .12); for (const z of [-9, -9.5, -10]) post(...q.w(25.6, z), .1); }
/** three cars left in the used-parts yard, [x, z, turn, kind, paint]: a pickup without its front, a saloon up on blocks, a white one with its door off; row4.js strips them */
export const WRECKS = [[34.4, -4.3, PI + .16, 'pickup', [.86, .87, .87]], [31.0, -5.0, PI - .05, 'sedan', [.028, .030, .034]], [26.5, -3.5, -.16, 'sedan', [.86, .87, .87]]].map(([x, z, a, k, c]) => [...FORE.mopar.w(x, z), a, k, c]);
/** Hassan's old machines and the used coolers, [kind, x, z, turn]: 0 tall fridge, 1 washer, 2 cooker, 3 office chair, 4 a stack of outdoor units */
export const JUNK = { hassan: [[0, 12.65, -1.7, .2, 0x63676a], [0, 9.85, -1.55, -.35, 0xe3e2dc], [1, 12.85, -.75, .05, 0xdfddd4], [1, 13.20, -1.35, .25, 0xc9c6bb], [1, 9.70, -.7, -.1, 0xe6e4dc], [2, 10.45, -.9, .12, 0xd8d6ce], [3, 10.80, -2.4, .5, 0x2a2c30], [3, 9.80, -2.85, -.4, 0x202225]], usedac: [] };
{ let k = 5; const f = () => (k = k * 16807 % 2147483647) / 2147483647; f(); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const n = f(); JUNK.usedac.push([4, 16.0 + i * .97 + (i > 1 ? 1.35 : 0) + f() * .2, -.9 - j * 1.0 - f() * .3, (f() - .5) * 1.1, n < .12 ? 1 : n < .4 ? 2 : n < .8 ? 3 : 4]); } }
for (const k of ['hassan', 'usedac']) for (const [t, x, z] of JUNK[k]) post(...FORE[k].w(x, z), t === 4 ? .48 : t === 3 ? .3 : .38);
/** the paved ramp up to AR's bays: along the wall from x0 to x1, d metres deep, h high at the doors */
export const RAMP = { x0: 5.0, x1: 12.95, d: 3.7, h: .2 };
{ let q = FORE.arauto; const n = q.e.n, a = q.w(0, 0), P = [q.w(RAMP.x0, 0), q.w(RAMP.x1, 0), q.w(RAMP.x1, -RAMP.d), q.w(RAMP.x0, -RAMP.d)], X = P.map(p => p[0]), Z = P.map(p => p[1]);
  patch({ x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Z), z1: Math.max(...Z), y: 0, kind: 'pave', f: (x, z) => { const d = (x - a[0]) * n[0] + (z - a[1]) * n[1]; return RAMP.h * Math.max(0, Math.min(1, 1 - d / RAMP.d)); } }, 'ramp');
  block(q, 13.0, 17.0, -.42, 0, .2); post(...q.w(4.95, -.15), .16); post(...q.w(12.3, -.12), .18); q = FORE.arkan; post(...q.w(4.25, -.65), .26); post(...q.w(3.7, -.8), .15); q = FORE.awami; block(q, .85, 7.9, -.55, 0, .1); }
/** Khalid's way up: green turf that slopes from the road, two steps, then a landing at the door. h: the landing; mid, top, d: where each part ends, out from the wall; low: the head of the slope */
export const GREEN = { h: .5, mid: 2.5, top: 3.05, d: 4.6, low: .2, f: d => d <= GREEN.mid ? GREEN.h : d <= GREEN.top ? GREEN.h - .16 : d <= GREEN.d ? .02 + (GREEN.low - .02) * (GREEN.d - d) / (GREEN.d - GREEN.top) : 0 };
{ let q = FORE.khalid; const a = q.w(0, 0), n = q.e.n, P = [q.w(.8, 0), q.w(4.5, 0), q.w(4.5, -GREEN.d), q.w(.8, -GREEN.d)], X = P.map(p => p[0]), Z = P.map(p => p[1]);
  patch({ x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Z), z1: Math.max(...Z), y: 0, kind: 'pave', f: (x, z) => GREEN.f((x - a[0]) * n[0] + (z - a[1]) * n[1]) }, 'green');
  block(q, 4.5, 5.27, -4.5, 0, 1.4); block(q, .4, .8, -4.5, 0, 1.4); post(...q.w(.68, -.5), .26); post(...q.w(4.66, -.5), .26); post(...q.w(4.2, -3.4), .22); post(...q.w(1.1, -3.35), .22);
  // Road 10: tile boxes at Ola's, the raised pavement of the long block with its rack and stacks, Sharah's step and bags, the tile racks at Al Mansoor's
  q = FORE.ola; block(q, 1.5, 4.5, -.8, -.34, .34); q = FORE.long; block(q, 66.1, 67.3, -.98, -.22, 1.7); block(q, 30.85, 31.85, -.88, -.32, .42); block(q, 29.95, 30.8, -.8, -.1, 1.0); block(q, 62.6, 65.6, -.85, -.2, .5); block(q, 51.0, 53.2, -.9, -.3, .5);
  { const a = q.w(0, 0), n = q.e.n, P = [q.w(0, 0), q.w(q.e.len, 0), q.w(q.e.len, -1.5), q.w(0, -1.5)], X = P.map(p => p[0]), Z = P.map(p => p[1]); patch({ x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Z), z1: Math.max(...Z), y: 0, kind: 'pave', f: (x, z) => { const d = (x - a[0]) * n[0] + (z - a[1]) * n[1]; return d > -.4 && d < 1.5 ? .12 : 0; } }, 'long'); }
  q = FORE.shar; block(q, 19.4, 20.9, -.52, -.24, .65); block(q, 23.2, 23.9, -.9, -.4, 1.0); q = FORE.mans; block(q, 18.9, 21.4, -.98, -.2, 1.0);
  q = FORE.touch; for (const [x, z] of [[9.42, -.78], [8.52, -.86], [7.72, -.84]]) post(...q.w(x, z), .38); }
/** the white car standing nose-in at the American Centre */
export const NOSEIN = [[...FORE.amer.w(22.3, 2.35), Math.atan2(-FORE.amer.e.n[0], -FORE.amer.e.n[1]), 'suv', [.97, .97, .96]]];

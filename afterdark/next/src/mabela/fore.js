// What stands on the ground in front of the real shops: where it is and what is solid, as plain numbers, so cars, feet and walkers know of it before anything is drawn. Each was read off a customer's photograph of that front; depths are fitted to our street and are approximate.
import { byId } from './plan.js';
import { wallOf } from './real.js';
import { wall, ring, post } from './ground.js';
/** key: building, wall, a place along it, then the shop from x0 to x1 along that wall and how far out it reaches */
const T = { darbar: [70, 'x+', 133, .3, 11.55, 4.3], mezza: [70, 'x+', 146, 13.6, 20.9, 4.9], gala: [52, 'x-', 108, 13.4, 21.9, 4.6], syrian: [26, 'z-', 148, 12.3, 17.4, 3.9], hassan: [40, 'z+', 167, .3, 4.4, 3.2], rokn: [11, 'z+', 87, .3, 21.5, 2.75], golden: [2, 'z-', 30, 12.95, 19.15, 2.85], mawaleh: [4, 'z-', 38, -.1, 5.2, 2.85], glass: [8, 'z+', 59, 5.2, 10.1, 1.3], citylock: [301, 'z+', 42, .1, 6.1, 1.5], omda: [301, 'z+', 32, 6.4, 16.9, 1.5], steel: [300, 'z+', 1, 15.2, 20.9, 1.6], tiles: [300, 'z+', 11, 4.7, 10.5, 1.3], alrahi: [15, 'z+', 121, 8.4, 16.55, 1.0], usedac: [55, 'z+', -152, 16.4, 20.6, 4.2] };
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
  q = FORE.rokn; m = q.m; block(q, 7.6, 12.8, -q.d, 0, .82); block(q, q.x0, 7.6, -1.38, 0, 1.6); block(q, 12.8, q.x1, -1.38, 0, 1.6); q = FORE.golden; block(q, 18.2, 19.15, -1.5, 0, 1.4); block(q, 12.95, 13.75, -.85, 0, 1.4); q = FORE.mawaleh; block(q, -.1, .8, -1.7, 0, 1.2); block(q, 3.95, 5.2, -2.2, -1.1, .6); block(q, 4.45, 5.2, -.95, 0, 1.2);
  q = FORE.glass; block(q, q.x0, q.x1, -q.d, 0, .45); for (const x of [q.x0 - .1, q.x1 + .1]) post(...q.w(x, -q.d - .25), .3);
  q = FORE.steel; block(q, 15.25, 17.0, -1.45, -.5, 1.8); block(q, 19.05, 20.85, -1.45, -.5, 1.8); q = FORE.tiles; block(q, 9.92, 10.55, -.9, 0, 1.5); block(q, 4.7, 6.2, -1.0, 0, .7);
  q = FORE.omda; for (const [a, e, d, h] of [[14.6, 16.9, 1.45, 1.1], [11.2, 13.2, .95, .8], [9.6, 11.3, 1.15, .9], [6.6, 8.0, .7, 1.2]]) block(q, a, e, -d, 0, h);
  for (const k of ['citylock', 'alrahi']) { q = FORE[k]; block(q, q.x0, q.x1, -q.d, 0, .42); } }
/** Hassan's old machines and the used coolers, [kind, x, z, turn]: 0 tall fridge, 1 washer, 2 cooker, 3 office chair, 4 a stack of outdoor units */
export const JUNK = { hassan: [[0, 3.75, -1.7, .2, 0x63676a], [0, .95, -1.55, -.35, 0xe3e2dc], [1, 3.95, -.75, .05, 0xdfddd4], [1, 4.3, -1.35, .25, 0xc9c6bb], [1, .8, -.7, -.1, 0xe6e4dc], [2, 1.55, -.9, .12, 0xd8d6ce], [3, 1.9, -2.4, .5, 0x2a2c30], [3, .9, -2.85, -.4, 0x202225]], usedac: [] };
{ let k = 5; const f = () => (k = k * 16807 % 2147483647) / 2147483647; f(); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const n = f(); JUNK.usedac.push([4, 16.0 + i * .97 + (i > 1 ? 1.35 : 0) + f() * .2, -.9 - j * 1.0 - f() * .3, (f() - .5) * 1.1, n < .12 ? 1 : n < .4 ? 2 : n < .8 ? 3 : 4]); } }
for (const k of ['hassan', 'usedac']) for (const [t, x, z] of JUNK[k]) post(...FORE[k].w(x, z), t === 4 ? .48 : t === 3 ? .3 : .38);

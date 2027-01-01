// Where the floors, the covered market, the rooms over the lanes, the stone seats and the lanterns of the old quarter are, and what of them you can bump into. No drawing here, so the checks and the crowd can read it on their own.
import { box } from './ground.js';
import { rng } from './build-rng.js';
import { PLOTS } from './map.js';
const XA = -386.25, XB = -332.25;
/** laid in stone: x0, x1, z0, z1, where the drain runs (metres off the middle). The other lanes keep their concrete. */
export const SETTS = [
  [-440.5, -404, 39.0, 42.6, .42], [-404, -366, 39.0, 42.6, .42], [-366, -318, 39.0, 42.6, -.35], [-318, -279.6, 39.0, 42.6, -.35],
  [-440.5, -402, 63.6, 67.2, -.5], [-402, -358, 63.6, 67.2, .3], [-358, -318, 63.6, 67.2, .3], [-318, -279.6, 63.6, 67.2, .55],
  [-384.4, -345, 88.2, 91.8, -.4], [-345, -305, 88.2, 91.8, .25], [-305, -279.6, 88.2, 91.8, .25],
  [-388.1, -384.4, 42.6, 63.6, .3], [-388.1, -384.4, 67.2, 88.2, .3], [-334.1, -330.4, 42.6, 63.6, -.45], [-334.1, -330.4, 67.2, 88.2, -.45], [-334.1, -330.4, 91.8, 102.4, .2], [-392, -384.4, 91.8, 137.4, 1.1]];
/** rooms built across a lane: x, z, length along the lane, underside, roof, colour, window (1 carved box, 0 plain) */
export const ROOMS_OVER = [[XA, 49.6, 4.3, 3.72, 6.35, 0xd9b98c, 1], [XA, 73.2, 3.1, 3.55, 6.1, 0xe9e0d0, 0], [XB, 33.4, 3.7, 3.85, 6.75, 0xeadfc9, 1], [XB, 98.6, 5.4, 3.6, 6.3, 0xcfa878, 1]];
/** an arch thrown from wall to wall to hold two old houses apart: x, z, foot, crown, thickness */
export const PROPS = [[XA, 60.6, 2.9, 3.95, .55], [XA, 85.2, 3.1, 4.05, .7], [XB, 58.9, 2.85, 3.9, .6], [XB, 56.1, 3.0, 4.0, .5], [XB, 85.6, 3.0, 4.0, .65], [XB, 122.9, 3.05, 4.0, .6]];
/** the covered part of the market: x0, x1, z, height of the poles */
export const SOUQ = { x0: -375.4, x1: -341.2, z: 65.4, y: 5.62 };
/** stone seats against the wall: x, z, half length, the way a sitter looks, somebody sits there */
export const DAKKA = [[-384.72, 56.55, .85, -Math.PI / 2, 1], [-387.72, 80.4, .95, Math.PI / 2, 0], [-330.78, 74.6, 1.2, -Math.PI / 2, 1], [-333.72, 105.6, 1.0, Math.PI / 2, 1], [-387.72, 25.0, .76, Math.PI / 2, 1]];
for (const [x, z, h] of DAKKA) box(x - .34, x + .34, z - h, z + h, .5);
for (const [x, z, l, y, t] of ROOMS_OVER) box(x - 1.84, x + 1.84, z - l / 2, z + l / 2, t, 0, y); for (const [x, z, , c, t] of PROPS) box(x - 1.84, x + 1.84, z - t / 2, z + t / 2, c + .7, 0, c); box(SOUQ.x0, SOUQ.x1, SOUQ.z - 1.8, SOUQ.z + 1.8, SOUQ.y + .3, 0, SOUQ.y - .1);
/** lanterns on brackets: x, z, the way the wall looks (nx, nz), height, strength. They hang where two houses meet, at no fixed step. */
export const LAMPS_OLD = (() => { const out = [[-391.98, 101.5, 1, 0, 3.5, .6], [-391.98, 124.8, 1, 0, 3.4, .5]], r = rng(907), old = PLOTS.filter(p => p.x1 < -279 && p.x0 > -441 && p.z0 > 17 && p.z1 < 138);
  for (const z of [40.8, 65.4, 90.0, 114.6]) { let last = -1e9; const E = old.flatMap(p => Math.abs(p.z1 + 1.8 - z) < .1 ? [[p.x0, z - 1.8, 1]] : Math.abs(p.z0 - 1.8 - z) < .1 ? [[p.x0, z + 1.8, -1]] : []).filter(e => e[0] > -440 && Math.abs(e[0] + 384.4) > 1 && Math.abs(e[0] + 330.4) > 1).sort((a, b) => a[0] - b[0]); for (const [x, w, n] of E) { if (x - last < 8.5 + r() * 8 || z === SOUQ.z && x > SOUQ.x0 - 3 && x < SOUQ.x1 + 3) continue; last = x; out.push([x, w, 0, n, r.r(2.75, 3.1), r.r(.34, .62)]); } }
  for (const x of [XA, XB]) for (let z = 20.5 + r() * 5; z < 137; z += r.r(8, 15)) { const s = r() < .5 ? -1 : 1; if ([40.8, 65.4, 90, 114.6].some(q => Math.abs(q - z) < 2.6)) z += 3.4; if ([...ROOMS_OVER.map(q => [q[0], q[1], q[2] / 2]), ...PROPS.map(q => [q[0], q[1], .5])].some(q => q[0] === x && Math.abs(q[1] - z) < q[2] + .3)) z += 2.2; if (x === XA && z > 91 && s < 0) { out.push([x + 1.83, z, -1, 0, 2.9, .5]); continue; } out.push([x - s * 1.83, z, s, 0, r.r(2.7, 3.05), r.r(.32, .58)]); }
  return out; })();
/** lanterns under the market roof: metres along it, across it, height, strength */
export const LAMPS_SOUQ = [[2.1, .5, 3.35, .5], [6.9, -.6, 3.1, .42], [9.4, .35, 3.6, .3], [14.8, -.2, 3.25, .55], [19.1, .7, 3.4, .36], [25.0, -.5, 3.15, .5], [27.2, .3, 3.55, .3], [32.4, -.1, 3.3, .48]];
export const lampsOld = () => [...LAMPS_OLD.map(([x, z, nx, nz, y, k]) => [x + nx * .55, y, z + nz * .55, 6.5, k]), ...LAMPS_SOUQ.map(([u, v, y, k]) => [SOUQ.x0 + u, y, SOUQ.z + v, 6, k * .72])];
/** does something built over the lane stand here? The washing lines and bulbs leave it room. */
export const over = (x, z) => ROOMS_OVER.some(q => Math.abs(q[0] - x) < 2 && Math.abs(q[1] - z) < q[2] / 2 + .7) || PROPS.some(q => Math.abs(q[0] - x) < 2 && Math.abs(q[1] - z) < 1) || Math.abs(z - SOUQ.z) < 2 && x > SOUQ.x0 - 1 && x < SOUQ.x1 + 1;

// Where the shelters, the coffee pot, the lanterns and the water channel of the Oman pieces stand, and what of them you can bump into. No drawing here, so the checks and the crowd can read it on their own.
import { box, post, patch } from './ground.js';
const TAU = Math.PI * 2;
export const SHELTERS = [[-206.5, 1.35, 0], [-97.6, 1.3, 1], [78.2, 1.4, 2], [221.8, 1.35, 1]], DALLAH = [-260.6, 1.1];
export const legs = k => k === 1 ? [[-1.62, -1.55], [1.62, -1.55], [1.62, 1.55], [-1.62, 1.55]] : Array.from({ length: k ? 6 : 8 }, (_, i) => { const n = k ? 6 : 8, t = (i + .5) / n * TAU, R = k ? 1.86 : 1.95; return [Math.sin(t) * R, Math.cos(t) * R]; });
export const SEAT = [[1, 3, 5], [0, 2], [1, 4]];
export const seats = () => SHELTERS.flatMap(([x, z, k]) => { const L = legs(k); return SEAT[k].map(i => { const p = L[i], q = L[(i + 1) % L.length], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], l = Math.hypot(...m); return [x + m[0] * (l - .16) / l, z + m[1] * (l - .16) / l, Math.atan2(-m[0], -m[1])]; }); });
for (const [x, z, k] of SHELTERS) for (const [u, v] of legs(k)) post(x + u, z + v, k === 1 ? .22 : .14); for (const [x, z] of seats()) post(x, z, .3); post(...DALLAH, 1.55); post(-94.5, 3.2, .3);
export const MAJMAR = [[-206.5, 1.35], [-316.6, 244.6], [40.2, 17.2]];
export const FZ = x => 232.9 + .55 * Math.sin(x * .11) + .3 * Math.sin(x * .31 + 1), F0 = -421.4, F1 = -313, SLAB = [-411, -395.5, -376, -357, -341, -322.5];
for (let x = F0; x < F1; x += 2) { if (SLAB.some(s => Math.abs(s - x - 1) < 1.6)) continue; const z = FZ(x + 1); box(x, x + 2, z - .5, z + .5, .3); } for (const s of SLAB) patch({ x0: s - .75, x1: s + .75, z0: FZ(s) - .75, z1: FZ(s) + .75, y: .17, kind: 'pave' });
box(-425.4, -421.4, 231, 235.2, .85);
export const GARDEN = [-416, -384, -352, -320];
export const LANTERN = [[-410.6, 235.0, .4], [-394.6, 235.1, -2.7], [-379.2, 230.9, .9], [-364.4, 235.3, 2.4], [-345.0, 230.6, -.6], [-327.0, 235.0, 1.6]]; for (const [x, z] of LANTERN) post(x, z, .10);

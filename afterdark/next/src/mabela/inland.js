// Road 10 on the way inland to the big junction: what stands on the open gravel, as plain numbers. Every place here was read off the college's own drone photograph, matched to the real map; the lorries stood there that day.
import { ring, post } from './ground.js';

/** [kind, x, z, heading, length, colour of the body, colour of the cab]; heading as for cars: forward is (sin, cos) */
export const LORRIES = [
  ['box', -771, 332.6, 1.5, 8.6, 0x1f6fae, 0x1d5f98], ['tank', -783.5, 339.4, 1.56, 15.5, 0xdfe6ea, 0xeef0f0], ['flat', -770.6, 351.6, 1.42, 15, 0x8f9695, 0xeceeed], ['flat', -770, 346.4, 1.5, 9, 0x9aa09e, 0xe9ebea],
  ['skip', -777, 364, 1.62, 8.4, 0xe9e6de, 0xd9762a], ['skip', -778, 359.4, 1.5, 8, 0xd9762a, 0xd9762a], ['tip', -785, 380.6, 1.56, 9.4, 0x3aa3ad, 0x3aa3ad], ['box', -790.6, 355.6, -1.2, 7, 0x4f7a6e, 0x4a6f64], ['skip', -796.8, 350.4, 1.3, 7, 0xd9762a, 0xd06a22], ['skip', -803, 360.6, 1.8, 8, 0xdc7d30, 0xd9762a], ['skip', -814, 361.6, 1.2, 7.4, 0xd06a22, 0xd9762a],
  ['load', -745, 405.4, 1.5, 7.4, 0xe0912a, 0xd9762a], ['tip', -744.6, 416.6, 1.5, 8.6, 0x9da3a2, 0xeef0f0], ['tank', -790, 408.4, 1.1, 12, 0x58b5bd, 0x4aa8b2], ['box', -779, 424.6, 1.55, 9.6, 0x3aa3ad, 0x3aa3ad], ['flat', -800, 418, .7, 9, 0x7a4a3a, 0x6a3f33], ['bus', -811, 414.4, 1.3, 9.4, 0xf0f1ee, 0], ['bus', -815.6, 419, 1.3, 7.6, 0xeceeea, 0],
  ['box', -791, 441.6, 1.5, 9, 0xc9cfc0, 0xeef0f0], ['bus', -777, 462, 1.45, 12, 0xf2f3f0, 0], ['tip', -832.5, 417.6, .2, 9, 0xe6e8e6, 0xeef0f0], ['tank', -845, 421.4, 1.6, 11, 0x5f9a72, 0xeef0f0], ['tank', -853, 409.6, .6, 9, 0xe2b32a, 0xe0a828]];
for (const [, x, z, a, l] of LORRIES) { const s = Math.sin(a), c = Math.cos(a), P = (u, v) => [x + s * v + c * u, z + c * v - s * u]; ring([P(-1.25, -l / 2), P(1.25, -l / 2), P(1.25, l / 2), P(-1.25, l / 2)], 3); }
const WHT = [1.3, 1.31, 1.3], INK = [.028, .030, .034], SIL = [.50, .52, .54], NAVY = [.05, .10, .20];
/** cars left on the gravel before the shops: [x, z, heading, kind, paint] */
/** trees standing among the sheds, and one before the shops on the cross road */
export const SHADE = [[-671.1, 458.8], [-673.2, 500], [-634.4, 524.3], [-656.6, 535.6], [-769.6, 548], [-769.9, 565.9], [-779, 566.9], [-701.5, 570.9]];
export const STANDING = [[-719.4, 345.2, .1, 'sedan', WHT], [-717, 369.6, 1.45, 'sedan', WHT], [-716.4, 391, .16, 'sedan', WHT], [-728.4, 384.6, .2, 'sedan', INK],
  [-722.4, 450.4, 1.5, 'suv', WHT], [-722.6, 456.2, 1.7, 'sedan', WHT], [-725.4, 459.8, 1.5, 'suv', INK], [-733.4, 458.6, 1.62, 'sedan', WHT], [-739, 462.4, 1.5, 'sedan', NAVY], [-744.6, 459, 1.55, 'suv', WHT], [-739.4, 451.6, 1.4, 'pickup', WHT], [-711, 449.6, 1.5, 'sedan', WHT], [-683, 452.6, 1.62, 'sedan', WHT], [-731.6, 465.2, 1.7, 'suv', SIL],
  [-707, 557.4, 1.55, 'sedan', WHT], [-713.4, 557, 1.5, 'sedan', SIL], [-720.4, 517.6, .1, 'sedan', WHT], [-729.4, 518.4, 1.5, 'suv', WHT], [-730.4, 527, 1.6, 'sedan', INK], [-723.6, 538, 1.4, 'sedan', WHT], [-722.8, 533, 1.5, 'pickup', WHT], [-719.6, 505, .1, 'sedan', WHT], [-738.6, 488.4, 1.5, 'sedan', WHT], [-726.6, 488.6, 1.6, 'suv', INK], [-735, 476, 1.5, 'sedan', SIL], [-738.4, 501, 1.55, 'sedan', WHT], [-733, 503.6, 1.6, 'sedan', NAVY],
  [-738.4, 611.6, 1.15, 'sedan', [.16, .22, .26]], [-733.6, 626.6, 1.3, 'sedan', INK], [-754.3, 648.2, 1.2, 'sedan', WHT], [-742.6, 688, 1.5, 'sedan', WHT], [-731, 675.6, 1.6, 'pickup', WHT], [-753, 704, 1.3, 'suv', INK]];
/** the watchman's hut by the gap, a planted bed kerbed with block, three yellow bollards, and wooden electricity poles that stand in pairs */
export const HUT = [-712.2, -704.6, 367.4, 372.2], BED = [-712.4, -707.6, 344.2, 348.8], BOLLARDS = [[-707.4, 342.2], [-713.4, 343.2], [-713.3, 349.6]], POLES = [[-691.9, 453.2], [-691.9, 450.8], [-721, 453], [-719.4, 451.2], [-727.4, 462.4], [-729.2, 463.4]];
ring([[HUT[0], HUT[2]], [HUT[1], HUT[2]], [HUT[1], HUT[3]], [HUT[0], HUT[3]]], 3); ring([[BED[0], BED[2]], [BED[1], BED[2]], [BED[1], BED[3]], [BED[0], BED[3]]], .5); for (const [x, z] of BOLLARDS) post(x, z, .16); for (const [x, z] of POLES) post(x, z, .17);
/** across the big junction: lorries, the poles along the shops there, the two cabins, the tan wall and the gate beside the long shed, and the mesh-sided shelter before it */
export const LORRIES2 = [['tank', -732, 581, 1.3, 9, 0xe9ecea, 0x2c5a40], ['tip', -733.4, 569.6, 1.5, 8.2, 0xeceeea, 0xeef0f0], ['tip', -771.4, 495, 1.5, 8.4, 0x9da3a2, 0xe6e8e6], ['flat', -752, 533.4, .3, 7.6, 0xeceeec, 0xf0f1ef]];
for (const [, x, z, a, l] of LORRIES2) { const s = Math.sin(a), c = Math.cos(a), P = (u, v) => [x + s * v + c * u, z + c * v - s * u]; ring([P(-1.25, -l / 2), P(1.25, -l / 2), P(1.25, l / 2), P(-1.25, l / 2)], 3); }
/** [x0, x1, z0, z1, top] */
export const CABINS = [[-732.6, -724.6, 602.4, 605.4, 2.7], [-730.6, -725.4, 610.6, 613.4, 2.6]], WALLS2 = [[-725, -698, 567.2, 567.42, 2], [-725.2, -725, 567.2, 574, 2], [-724.4, -716.4, 599.6, 599.85, 2.3]], POLES2 = [[-732, 534], [-742, 533.5], [-736, 485.8], [-742.6, 486.1], [-733, 622], [-744.6, 622.6]], POST2 = [[-733.2, 678.4], [-738.2, 677.7]];
for (const [a, e, p, q, h] of [...CABINS, ...WALLS2]) ring([[a, p], [e, p], [e, q], [a, q]], h); for (const [x, z] of [...POLES2]) post(x, z, .17); for (const [x, z] of POST2) post(x, z, .2);
/** Shrooq Al Shadi's yard on the lane: gate line, back, sides; the stacked ceiling boards, the crate of offcuts, the gate posts and the walls either side */
export const YARD5 = { x0: -628, x1: -609.6, z0: 323.7, z1: 332.8, gate: [-622.6, -613.4], stack: [-615.9, -613.6, 325.6, 328.6], crate: [-622.4, -620.6, 324.6, 326.2] };
{ const Y = YARD5, R = (a, c, e, f, h) => ring([[a, e], [c, e], [c, f], [a, f]], h); R(Y.x0, Y.gate[0], Y.z0, Y.z0 + .2, 2.2); R(Y.gate[1], Y.x1, Y.z0, Y.z0 + .2, 2.2); R(Y.x0 - .2, Y.x0, Y.z0, Y.z1, 2.2); R(Y.x1, Y.x1 + .2, Y.z0, Y.z1, 2.2); R(...Y.stack, 3.7); R(...Y.crate, 1.9); }


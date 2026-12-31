// The bodies of the cars people drive about in, each pressed on the skin in car-body.ts. They are nobody's
// real car, but each has what a real one has: a shoulder that runs from lamp to lamp, glass flush with its
// pillars, wheels that fill their arches, and lamps let into the corners.

import * as THREE from 'three';
import { cabin as cabinSize } from './car-seats';
import { Builder, LAMP, shade } from './builder';
import type { CarStyle } from './car-styles';
import { CarBody, CarCabin, GLOSS, door, eye, gaps, glaze, line, panel, roadWheels, stripe, tag, wingMirrors, type P2, type Shape } from './car-body';

const CHROME = 0xd8d1be, INK = 0x23252b, CREAM = 0xf6e7c6, WOOD = 0xa8703f, ASH = 0xe2bd83, OCHRE = 0xe78a34, AMBER = LAMP.turn, LIGHT = LAMP.head, BOWL = LAMP.bowl, BACK = LAMP.back, LEATHER = 0x99563c, RUBY = LAMP.stop, GLOW = LAMP.tail, IRON = 0x2b2e33;
const R: P2 = [0.15, 9], CUT = 0x0c0d10, flat = (v: number) => () => v, ramp = (a: number, b: number) => (t: number) => a + (b - a) * t, SHINE = { k: 'coat' as const, range: R };
export function rod(b: Builder, p: [number, number, number], q: [number, number, number], r: number, color: number) {
  const u = new THREE.Vector3(...p), d = new THREE.Vector3(...q).sub(u), l = d.length(), g = new THREE.CylinderGeometry(r, r, l, 8, 1); g.deleteAttribute('uv'); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); u.addScaledVector(d, l / 2); b.custom(g, color, u.x, u.y, u.z);
}
/** A dark or bright opening across the nose or the tail, `x` wide each way. */
const mouth = (b: Builder, car: CarBody, x: number, y0: number, y1: number, color = GLOSS, out = 0.006, end: 1 | -1 = 1, soft = 0.14) => end > 0 ? panel(b, car.skin, 0, car.nose(x), flat(y0), flat(y1), out, color, { k: color === CHROME ? 'chrome' : 'coat', nv: 3, soft, range: R }) : panel(b, car.skin, car.tail(x), 1, flat(y0), flat(y1), out, color, { k: color === CHROME ? 'chrome' : 'coat', nv: 3, soft, range: R });
const strip = (b: Builder, car: CarBody, x: number, y: number, wide: number, h: number, color: number, end: 1 | -1 = 1) => line(b, car.skin, end > 0 ? [[0, y], [car.nose(x), y]] : [[car.tail(x), y], [1, y]], wide, h, color, { range: R, step: 0.12 });
/** A bright frame round a mouth. */
const frame = (b: Builder, car: CarBody, x: number, y0: number, y1: number, wide: number, h: number, color = CHROME) => { const u = car.nose(x), c = 0.05; line(b, car.skin, [[0, y0], [car.nose(x - c), y0], [u, y0 + c], [u, y1 - c], [car.nose(x - c), y1], [0, y1]], wide, h, color, { range: R, step: 0.08 }); };
/** Headlamps or tail lamps wrapped round the corner, from `x` out on the end to `z` on the flank: a dark surround let into the wing, and in it the bowl or the red glass, and the indicator. */
export function lamps(b: Builder, car: CarBody, x: number, z: number, y0: P2, y1: P2, end: 1 | -1, soft = 0.16, amber = true) {
  const a = end > 0 ? car.nose(x) : car.z(z), c = end > 0 ? car.z(z) : car.tail(x), q = (t: number) => end > 0 ? t : 1 - t;
  const low = (t: number) => y0[0] + (y0[1] - y0[0]) * q(t), high = (t: number) => y1[0] + (y1[1] - y1[0]) * q(t), at = (t: number, k: number) => low(t) + (high(t) - low(t)) * k;
  const cell = (t0: number, t1: number, k0: number, k1: number, color: number, out = 0.01, round = soft) => panel(b, car.skin, a + (c - a) * t0, a + (c - a) * t1, t => at(t0 + (t1 - t0) * t, k0), t => at(t0 + (t1 - t0) * t, k1), out, color, { ...SHINE, nu: 6, nv: 3, soft: round, deep: 0.014 });
  panel(b, car.skin, a, c, low, high, 0.005, GLOSS, { ...SHINE, nu: 9, nv: 3, soft });
  const lit: P2 = end > 0 ? [0.05, amber ? 0.68 : 0.95] : [0.05, amber ? 0.68 : 0.95]; cell(lit[0], lit[1], 0.13, 0.87, end > 0 ? BOWL : RUBY);
  if (amber) { if (end > 0) cell(0.71, 0.945, 0.17, 0.83, AMBER, 0.01, 0.3); else { cell(0.71, 0.83, 0.13, 0.87, AMBER, 0.01, 0.12); cell(0.855, 0.95, 0.13, 0.87, BACK, 0.01, 0.2); } }
  const bar = (k: number, w: number) => line(b, car.skin, [0.03, 0.27, 0.5, 0.73, 0.97].map(t => { const g = lit[0] + (lit[1] - lit[0]) * t; return [a + (c - a) * g, at(g, 0.13 + 0.74 * k)] as P2; }), w, 0.016, end > 0 ? LIGHT : GLOW, { range: R });
  return { bar, cell, eye: (t: number, k: number, r: number, ring: number | null = CHROME) => { const g = lit[0] + (lit[1] - lit[0]) * Math.min(0.9, t * 1.25); eye(b, car.skin, a + (c - a) * g, at(g, k), r, R, LIGHT, ring); } };
}
/** The gaps round the bonnet, and round a boot lid if `boot` says where its front edge is. */
export function lids(b: Builder, car: CarBody, front: number, back: number, v = 0.13, boot?: number) {
  const L = { k: 'plain' as const, range: [0, 1] as P2 }; line(b, car.lid, [[car.z(front), v], [car.z((front + back) / 2), v * 0.9], [car.z(back), v]], 0.009, 0.003, CUT, L);
  if (boot !== undefined) line(b, car.lid, [[car.z(boot), v], [car.tail(car.o.plan.hw * 0.78), v]], 0.009, 0.003, CUT, L);
}
/** Dark mouldings round the arches of cars that leave the road. */
function cladding(b: Builder, car: CarBody, color: number, wide: number, h: number) {
  const { axles, arch, r, sill, square } = car.o, a = arch + wide / 2 - 0.012, sq = square ? 0.62 : 1;
  for (const z of axles) { const pts: P2[] = [[z + a, sill + 0.01]]; for (let i = 0; i <= 12; i++) { const t = i / 12 * Math.PI, c = Math.cos(t), s = Math.sin(t); const y = r + (a + (square ? -0.02 : 0)) * s ** sq; if (y > sill + 0.02) pts.push([z + a * Math.sign(c) * Math.abs(c) ** sq, y]); } pts.push([z - a, sill + 0.01]); line(b, car.skin, pts.map(([q, y]) => [car.z(q), y] as P2), wide, h, color, { range: R }); }
}
/** A strip along a flank from `z0` (front) to `z1`. */
const flank = (b: Builder, car: CarBody, y: number, z0: number, z1: number, wide: number, h: number, color: number, y1 = y) => line(b, car.skin, [[car.z(z0), y], [car.z((z0 + z1) / 2), (y + y1) / 2], [car.z(z1), y1]], wide, h, color, { range: R });
/** A chrome or painted bumper that follows the car round its corners. */
const girdle = (b: Builder, car: CarBody, y: number, back: number, wide: number, h: number, color: number, end: 1 | -1 = 1) => { const u = car.z(back); line(b, car.skin, end > 0 ? [[0, y], [u * 0.5, y], [u, y]] : [[u, y], [(1 + u) / 2, y], [1, y]], wide, h, color, { range: R, step: 0.1 }); };
/** A spare wheel hung on a tailgate. */
function spare(b: Builder, x: number, y: number, z: number, r: number, face: number, cover?: number) {
  b.cyl(r, r, 0.18, INK, x, y - 0.09, z, { rx: -Math.PI / 2, seg: 28 }); b.torus(r - 0.03, 0.035, INK, x, y, z - 0.085, { seg: 28, rings: 6 });
  if (cover !== undefined) { b.cyl(r + 0.012, r + 0.012, 0.1, CHROME, x, y - 0.05, z - 0.06, { rx: -Math.PI / 2, seg: 32 }); b.cyl(r - 0.05, r - 0.02, 0.03, cover, x, y - 0.015, z - 0.122, { rx: -Math.PI / 2, seg: 32 }); }
  else { b.cyl(r * 0.62, r * 0.62, 0.02, face, x, y - 0.01, z - 0.09, { rx: -Math.PI / 2, seg: 24 }); b.cyl(r * 0.2, r * 0.24, 0.05, IRON, x, y - 0.025, z - 0.11, { rx: -Math.PI / 2, seg: 14 }); }
}
/** Rails and bars along a roof. */
function rack(b: Builder, x: number, y: number, zs: number[], color: number, r = 0.016) { const a = zs[0], c = zs[zs.length - 1]; for (const s of [-1, 1]) { rod(b, [s * x, y, a - 0.06], [s * x, y, c + 0.06], r, color); for (const z of [a, c]) b.box(0.05, 0.17, 0.08, color, s * x, y - 0.165, z, { r: 0.018 }); } for (const z of zs) b.box(x * 2, 0.022, 0.05, color, 0, y - 0.011, z, { r: 0.01 }); }

/** The upright side, nose and tail of the square ones. */
const SLAB: Pick<Shape, 'side' | 'nose' | 'tail'> = { side: [[0.4, 0.03], [0.55, 0.008], [0.8, 0.0], [1.02, 0.004], [1.15, 0.015]], nose: [[0.4, 0.05], [0.52, 0.0], [0.8, 0.0], [1.02, 0.012]], tail: [[0.4, 0.05], [0.52, 0.0], [0.9, 0.0], [1.15, 0.01]] };

export const BODIES: Record<CarStyle, (b: Builder, c: number) => void> = {
  /** Short, tall and round, with a cream lid and wide-open eyes. */
  bubble(b, c) {
    const car = new CarBody(b, c, { plan: { hw: 0.83, front: 1.54, rear: -1.54, lf: 0.8, lr: 0.74, nf: 2.5, nr: 2.6 }, sill: 0.24, top: [[1.54, 0.6], [1.35, 0.69], [1.05, 0.79], [0.7, 0.86], [0, 0.88], [-0.8, 0.88], [-1.2, 0.84], [-1.54, 0.74]],
      side: [[0.2, 0.05], [0.32, 0.015], [0.5, 0], [0.72, 0.006], [0.9, 0.04]], nose: [[0.2, 0.08], [0.32, 0.01], [0.42, 0], [0.55, 0.03], [0.7, 0.1]], tail: [[0.2, 0.08], [0.34, 0.01], [0.45, 0], [0.62, 0.03], [0.8, 0.1]], round: 0.1, crown: [[1.54, 0], [1.2, 0.06], [0.8, 0.08], [-1, 0.07], [-1.54, 0]], axles: [-0.98, 0.99], r: 0.31, arch: 0.35, flare: 0.022, haunch: 0.03 });
    car.press(); const g = new CarCabin(b, c, { foot: [0.86, -1.27], roof: [0.3, -0.82], wb: 0.72, wr: 0.55, y: 1.4, round: 0.12, crown: 0.055, bow: [0.4, 0.42], corner: 2.7, bulge: 0.05 }, (x, z) => car.over(x, z)); g.press(CREAM);
    glaze(b, g, { side: [{ z: [0.64, -0.36] }, { z: [-0.42, -0.98], hi: [0.85, 0.66] }], hi: 0.8, frame: CREAM, backLo: 0.24 });
    roadWheels(b, 0.8, [-0.98, 0.99], 0.31, 0.18, 'cap', CREAM, c);
    for (const [x, r] of [[0.53, 0.105]]) eye(b, car.skin, car.nose(x), 0.585, r, R); for (const y of [0.42]) eye(b, car.skin, car.nose(0.5), y, 0.034, R, AMBER);
    mouth(b, car, 0.3, 0.33, 0.43); frame(b, car, 0.31, 0.325, 0.435, 0.018, 0.014); strip(b, car, 0.27, 0.38, 0.014, 0.012, CHROME); b.sphere(0.035, CHROME, 0, 0.6, 1.5, { sz: 0.5, seg: 12 });
    for (const y of [0.56, 0.46]) eye(b, car.skin, car.tail(0.56), y, 0.048, R, y > 0.5 ? GLOW : AMBER); girdle(b, car, 0.28, 1.1, 0.05, 0.03, CHROME); girdle(b, car, 0.3, -1.1, 0.05, 0.03, CHROME, -1); tag(b, 0.44, -1.555);
    flank(b, car, 0.6, 0.58, -0.6, 0.018, 0.012, CHROME); door(b, car, 0.55, -0.42, 0.31, { y: 0.71 }); lids(b, car, 1.34, 0.86, 0.14); wingMirrors(b, 0.72, 0.99, 0.55, CREAM, 0.85, CHROME);
    for (let i = 0; i < 4; i++) { const u = car.tail(0.26); line(b, car.skin, [[u, 0.58 + i * 0.032], [1, 0.58 + i * 0.032]], 0.012, 0.0032, CUT, { k: 'plain', range: R }); }
  },

  /** The long one for the whole family, its flanks framed in ash. */
  estate(b, c) {
    const car = new CarBody(b, c, { plan: { hw: 0.9, front: 1.94, rear: -1.94, lf: 0.5, lr: 0.26, nf: 3.2, nr: 4.2, tf: 0.03 }, sill: 0.26, top: [[1.94, 0.7], [1.7, 0.78], [1.2, 0.85], [0.6, 0.89], [-1.94, 0.92]],
      side: [[0.2, 0.05], [0.34, 0.014], [0.5, 0.004], [0.7, 0], [0.92, 0.03]], nose: [[0.2, 0.08], [0.32, 0.02], [0.45, 0], [0.62, 0.01], [0.78, 0.05]], tail: [[0.2, 0.08], [0.34, 0.01], [0.5, 0], [0.92, 0.02]], round: 0.07, crown: [[1.94, 0], [1.5, 0.05], [0.8, 0.055], [-1.94, 0.01]], axles: [-1.2, 1.22], r: 0.33, arch: 0.37, flare: 0.012, haunch: 0.012 });
    car.press(); const g = new CarCabin(b, c, { foot: [0.96, -1.88], roof: [0.3, -1.66], wb: 0.79, wr: 0.64, y: 1.45, round: 0.08, crown: 0.035, bow: [0.38, 0.2], corner: 3.6, fall: [0.05, 0.03] }, (x, z) => car.over(x, z)); g.press();
    glaze(b, g, { side: [{ z: [0.78, -0.32] }, { z: [-0.38, -1.02] }, { z: [-1.08, -1.68] }], frame: 0x17191d });
    roadWheels(b, 0.87, [-1.2, 1.22], 0.33, 0.21, 'split', 0xc9ced1, c);
    // Panels of varnished cherry in a pale frame.
    const wood = (z0: number, z1: number, y0: number, y1: number) => { panel(b, car.skin, car.z(z0), car.z(z1), flat(y0), flat(y1), 0.012, WOOD, { nu: 5, range: R }); }; const ash = (p: P2[]) => line(b, car.skin, p.map(([z, y]) => [car.z(z), y] as P2), 0.045, 0.022, ASH, { range: R });
    wood(0.6, -0.36, 0.4, 0.69); wood(-0.36, -0.78, 0.4, 0.69); wood(-0.78, -1.86, 0.71, 0.77); wood(-1.62, -1.86, 0.4, 0.7); ash([[0.62, 0.7], [-0.78, 0.7]]); ash([[0.62, 0.4], [-0.8, 0.4]]); ash([[0.62, 0.78], [-1.88, 0.78]]); for (const z of [0.61, -0.31, -0.42]) ash([[z, 0.4], [z, 0.78]]); ash([[-1.61, 0.5], [-1.61, 0.72]]); ash([[-1.6, 0.4], [-1.86, 0.4]]);
    panel(b, car.skin, car.tail(0.6), 1, flat(0.5), flat(0.8), 0.004, WOOD, { nu: 5, range: R }); for (const y of [0.49, 0.81]) strip(b, car, 0.62, y, 0.045, 0.016, ASH, -1); line(b, car.skin, [[car.tail(0.61), 0.49], [car.tail(0.61), 0.81]], 0.045, 0.016, ASH, { range: R });
    mouth(b, car, 0.46, 0.44, 0.66); frame(b, car, 0.47, 0.43, 0.67, 0.022, 0.018); for (let i = 0; i < 4; i++) strip(b, car, 0.44, 0.48 + i * 0.047, 0.012, 0.012, CHROME);
    const h = lamps(b, car, 0.51, 1.7, [0.5, 0.53], [0.67, 0.7], 1); h.eye(0.3, 0.5, 0.062, CHROME); h.eye(0.68, 0.5, 0.045, CHROME); const t = lamps(b, car, 0.68, -1.82, [0.5, 0.5], [0.86, 0.86], -1, 0.1); t.bar(0.7, 0.05); t.bar(0.3, 0.03);
    girdle(b, car, 0.34, 1.62, 0.075, 0.035, CHROME); girdle(b, car, 0.34, -1.7, 0.075, 0.035, CHROME, -1); tag(b, 0.63, -1.965);
    door(b, car, 0.56, -0.35, 0.33, { y: 0.82 }); door(b, car, -0.37, -0.8, 0.33, { y: 0.825 }); lids(b, car, 1.76, 0.98); wingMirrors(b, 0.8, 1.01, 0.64, c);
    // Off for the weekend.
    rack(b, 0.5, 1.525, [-1.35, -0.7, -0.05], CHROME); b.box(0.62, 0.2, 0.44, 0x8a4f34, -0.1, 1.538, -1.05, { r: 0.04 }); for (const x of [-0.28, 0.08]) b.box(0.05, 0.212, 0.452, 0xd9b27a, x, 1.536, -1.05, { r: 0.02 }); b.cyl(0.11, 0.11, 0.8, 0x4f7f86, 0, 1.248, -0.42, { rz: Math.PI / 2, seg: 14 }); for (const x of [-0.24, 0.24]) b.cyl(0.115, 0.115, 0.04, 0xd9b27a, x, 1.628, -0.42, { rz: Math.PI / 2, seg: 14 });
  },

  /** Long nose, short tail and two stripes down the middle. */
  coupe(b, c) {
    const pale = c === 0xf5ede0 || c === 0xf4b840 ? 0x2f4a5c : CREAM;
    const car = new CarBody(b, c, { plan: { hw: 0.935, front: 1.96, rear: -1.96, lf: 0.86, lr: 0.6, nf: 2.5, nr: 3, tf: 0.05, tr: 0.04 }, sill: 0.2, top: [[1.96, 0.5], [1.7, 0.6], [1.25, 0.72], [0.8, 0.76], [0.1, 0.77], [-0.6, 0.8], [-1.2, 0.855], [-1.7, 0.85], [-1.96, 0.8]],
      side: [[0.18, 0.06], [0.28, 0.02], [0.42, 0.028], [0.6, 0.004], [0.72, 0.012], [0.86, 0.05]], nose: [[0.18, 0.1], [0.26, 0.02], [0.36, 0], [0.5, 0.03], [0.62, 0.1]], tail: [[0.18, 0.1], [0.32, 0.02], [0.5, 0], [0.7, 0.03], [0.82, 0]], round: 0.09, crown: [[1.96, 0], [1.4, 0.04], [0.8, 0.07], [-1.3, 0.03], [-1.96, 0]], axles: [-1.2, 1.24], r: 0.335, arch: 0.37, flare: 0.018, haunch: 0.04 });
    car.press(); const g = new CarCabin(b, c, { foot: [0.8, -1.68], roof: [0.1, -0.68], wb: 0.76, wr: 0.54, y: 1.23, round: 0.09, crown: 0.03, bow: [0.44, 0.5], corner: 2.7, fall: [0.05, 0.05] }, (x, z) => car.over(x, z)); g.press();
    glaze(b, g, { side: [{ z: [0.52, -0.42] }, { z: [-0.48, -1.16], hi: [0.83, 0.42] }], trim: null, hi: 0.8 });
    // Stripes over the bonnet, the roof and the boot.
    stripe(b, car.lid, car.nose(0.24), car.z(0.8), 0.055, 0.205, pale); stripe(b, g.lid, g.nose(0.22), g.tail(0.22), 0.055, 0.205, pale);
    roadWheels(b, 0.905, [-1.2, 1.24], 0.335, 0.25, 'arms', 0xc9ced1, c);
    const h = lamps(b, car, 0.52, 1.44, [0.44, 0.53], [0.5, 0.625], 1, 0.3); h.eye(0.35, 0.5, 0.04, CHROME); h.bar(0.82, 0.014);
    mouth(b, car, 0.42, 0.29, 0.43, GLOSS, 0.006, 1, 0.3); frame(b, car, 0.43, 0.285, 0.435, 0.016, 0.014); for (const y of [0.33, 0.36, 0.39]) strip(b, car, 0.36, y, 0.008, 0.008, 0x8a8f94); panel(b, car.skin, car.nose(0.58), car.nose(0.78), flat(0.26), flat(0.36), 0.005, GLOSS, { ...SHINE, soft: 0.3, nu: 6 });
    mouth(b, car, 0.82, 0.62, 0.72, GLOSS, 0.004, -1); for (const [x, k] of [[0.68, GLOW], [0.5, GLOW]]) eye(b, car.skin, car.tail(x), 0.67, 0.045, R, k); mouth(b, car, 0.6, 0.21, 0.33, GLOSS, 0.005, -1); for (const s of [-1, 1]) for (const x of [0.3, 0.41]) b.cyl(0.042, 0.042, 0.14, CHROME, s * x, 0.19, -1.92, { rx: Math.PI / 2, seg: 14 });
    line(b, car.skin, [[car.z(-1.6), 0.838], [car.tail(0.6), 0.83], [1, 0.83]], 0.05, 0.03, c, { range: R }); for (let i = 0; i < 3; i++) gaps(b, car, [[[0.8 - i * 0.06, 0.6], [0.77 - i * 0.06, 0.45]]], CUT, 0.028);
    flank(b, car, 0.235, 0.84, -0.8, 0.05, 0.03, GLOSS); door(b, car, 0.56, -0.44, 0.28, { y: 0.655, c }); lids(b, car, 1.6, 0.84, 0.14, -1.66); tag(b, 0.47, -1.975); wingMirrors(b, 0.77, 0.875, 0.44, c, 0.9);
  },

  /** Square, tall and ready for the hills. */
  offroad(b, c) {
    const milk = 0xf5ede0;
    const car = new CarBody(b, c, { plan: { hw: 0.87, front: 1.78, rear: -1.74, lf: 0.14, lr: 0.12, nf: 3, nr: 3 }, sill: 0.5, top: [[1.78, 1.04], [1.6, 1.07], [0.7, 1.11], [-1.74, 1.12]], ...SLAB, round: 0.045, crown: [[1.78, 0.01], [1.4, 0.03], [0.7, 0.03], [-1.74, 0]], axles: [-1.1, 1.12], r: 0.42, arch: 0.48, square: true });
    car.press(); const g = new CarCabin(b, c, { foot: [0.7, -1.7], roof: [0.42, -1.62], wb: 0.835, wr: 0.76, y: 1.74, round: 0.05, crown: 0.03, bow: [0.12, 0.12], corner: 3, bulge: 0.012, fall: [0.01, 0.01] }, (x, z) => car.over(x, z)); g.press(milk);
    glaze(b, g, { side: [{ z: [0.6, -0.34] }, { z: [-0.42, -0.98] }, { z: [-1.06, -1.58] }], trim: null, frame: 0x1c1f24, lo: 0.09, hi: 0.86 });
    roadWheels(b, 0.93, [-1.1, 1.12], 0.42, 0.26, 'steel', milk); cladding(b, car, IRON, 0.075, 0.075); flank(b, car, 0.53, 0.56, -0.56, 0.07, 0.08, IRON); flank(b, car, 0.98, 1.7, -1.68, 0.04, 0.004, milk);
    mouth(b, car, 0.74, 0.7, 0.98, milk, 0.008, 1, 0.06); for (let i = 0; i < 4; i++) { const x = 0.045 + i * 0.09, u = car.nose(x); line(b, car.skin, [[u, 0.74], [u, 0.94]], 0.045, 0.0125, INK, { k: 'plain', range: R }); }
    eye(b, car.skin, car.nose(0.55), 0.85, 0.115, R); eye(b, car.skin, car.nose(0.55), 0.665, 0.035, R, AMBER); for (const [y, k] of [[0.93, GLOW], [0.82, AMBER], [0.71, LIGHT]]) eye(b, car.skin, car.tail(0.74), y, 0.046, R, k, INK);
    for (const [z, e] of [[1.84, 1], [-1.8, -1]]) { b.box(1.78, 0.17, 0.17, IRON, 0, 0.47, z, { r: 0.05 }); b.box(1.2, 0.05, 0.03, 0x8a8f94, 0, 0.53, z + e * 0.08, { r: 0.012 }); } for (const s of [-1, 1]) rod(b, [s * 0.36, 0.55, 1.93], [s * 0.36, 1.0, 1.9], 0.026, IRON); for (const y of [0.78, 1.0]) rod(b, [-0.36, y, 1.915], [0.36, y, 1.915], 0.026, IRON);
    rack(b, 0.62, 1.835, [-1.45, -1.0, -0.55, -0.1, 0.25], IRON); b.box(0.5, 0.22, 0.5, 0x6f7f4e, -0.2, 1.847, -0.95, { r: 0.05 }); b.box(0.24, 0.3, 0.12, 0xc2503a, 0.35, 1.847, -1.1, { r: 0.03 }); for (const x of [-0.42, -0.14, 0.14, 0.42]) { b.cyl(0.072, 0.072, 0.07, INK, x, 1.85, 0.33, { rx: Math.PI / 2, seg: 14 }); b.sphere(0.064, LIGHT, x, 1.885, 0.36, { sz: 0.35, seg: 12 }); }
    spare(b, 0.12, 0.95, -1.84, 0.36, milk); rod(b, [0.77, 1.06, 0.86], [0.77, 1.78, 0.62], 0.03, IRON); b.box(0.08, 0.1, 0.12, IRON, 0.77, 1.74, 0.63, { r: 0.03 }); b.box(0.36, 0.09, 0.02, 0xfff1cf, -0.52, 0.6, -1.755, { r: 0.006, k: 'plain' });
    door(b, car, 0.56, -0.38, 0.61, { y: 0.9, c: INK }); gaps(b, car, [[[-0.42, 1.08], [-0.42, 0.62]]]); lids(b, car, 1.72, 0.74, 0.1); wingMirrors(b, 0.84, 1.24, 0.56, IRON, 1.1);
  },

  /** Grand, upright and a little slow: two colours, whitewalls, and brightwork polished every Sunday. */
  limousine(b, c) {
    const deep = shade(c, -0.45);
    const car = new CarBody(b, c, { plan: { hw: 0.92, front: 1.99, rear: -1.99, lf: 0.42, lr: 0.5, nf: 3.2, nr: 2.8, tr: 0.06 }, sill: 0.3, top: [[1.99, 0.86], [1.7, 0.93], [1.0, 0.98], [0, 1.0], [-1.1, 1.0], [-1.6, 0.94], [-1.99, 0.8]],
      side: [[0.25, 0.05], [0.4, 0.014], [0.6, 0], [0.8, 0.012], [1.0, 0.05]], nose: [[0.25, 0.06], [0.4, 0.01], [0.6, 0], [0.8, 0.02], [0.95, 0.06]], tail: [[0.25, 0.08], [0.4, 0.01], [0.55, 0], [0.8, 0.06], [1, 0.12]], round: 0.12, crown: [[1.99, 0.03], [1.5, 0.09], [0.8, 0.1], [-1, 0.06], [-1.99, 0]], axles: [-1.3, 1.34], r: 0.37, arch: 0.4, flare: 0.012, haunch: 0.02 });
    car.press(); const g = new CarCabin(b, c, { foot: [0.74, -1.56], roof: [0.42, -1.2], wb: 0.76, wr: 0.62, y: 1.63, round: 0.12, crown: 0.045, bow: [0.26, 0.34], corner: 3, fall: [0.03, 0.06] }, (x, z) => car.over(x, z)); g.press(deep);
    glaze(b, g, { side: [{ z: [0.6, -0.34] }, { z: [-0.41, -0.98] }, { z: [-1.05, -1.32], hi: [0.82, 0.68] }], hi: 0.8, frame: deep });
    roadWheels(b, 0.885, [-1.3, 1.34], 0.37, 0.19, 'cap', CREAM, c);
    // Dark above the bright line that runs from lamp to lamp.
    panel(b, car.skin, car.z(1.78), car.z(-1.6), t => 0.79 - 0.02 * t, t => 0.875 - 0.02 * t, 0.003, deep, { ...SHINE, nu: 14, soft: 0.1 }); flank(b, car, 0.79, 1.72, -1.66, 0.022, 0.014, CHROME, 0.77); flank(b, car, 0.34, 0.9, -0.86, 0.05, 0.02, CHROME);
    // The tall front, its bars standing like a colonnade.
    b.box(0.62, 0.6, 0.12, CHROME, 0, 0.42, 1.965, { r: 0.05 }); b.box(0.53, 0.5, 0.06, INK, 0, 0.465, 2.005, { r: 0.03, k: 'plain' }); for (let i = -5; i <= 5; i++) b.box(0.014, 0.49, 0.02, CHROME, i * 0.046, 0.47, 2.03, { r: 0.005 }); b.box(0.64, 0.05, 0.16, CHROME, 0, 1.0, 1.95, { r: 0.024 }); b.cone(0.022, 0.12, CHROME, 0, 1.045, 1.95, { rx: -0.5, seg: 10 });
    eye(b, car.skin, car.nose(0.62), 0.73, 0.115, R); eye(b, car.skin, car.nose(0.5), 0.55, 0.055, R); eye(b, car.skin, car.nose(0.72), 0.56, 0.035, R, AMBER);
    const t = lamps(b, car, 0.72, -1.7, [0.56, 0.56], [0.74, 0.72], -1, 0.3); t.bar(0.5, 0.05); girdle(b, car, 0.385, 1.55, 0.1, 0.045, CHROME); girdle(b, car, 0.4, -1.55, 0.1, 0.045, CHROME, -1); for (const x of [-0.36, 0.36]) for (const z of [2.02, -2.03]) b.box(0.05, 0.19, 0.06, CHROME, x, 0.32, z, { r: 0.022 });
    door(b, car, 0.5, -0.38, 0.42, { y: 0.7 }); door(b, car, -0.4, -1.02, 0.42, { y: 0.695 }); lids(b, car, 1.8, 0.78, 0.2, -1.62); tag(b, 0.6, -2.0); wingMirrors(b, 0.78, 1.14, 0.5, CHROME, 0.85, CHROME);
  },

  /** A house on wheels for two, in two colours, with a board on the roof. */
  camper(b, c) {
    const car = new CarBody(b, c, { plan: { hw: 0.92, front: 1.96, rear: -1.95, lf: 0.34, lr: 0.3, nf: 3, nr: 3.2 }, sill: 0.27, top: [[1.96, 1.05], [-1.95, 1.05]], side: [[0.2, 0.05], [0.36, 0.01], [0.6, 0], [0.9, 0.01], [1.05, 0.02]], nose: [[0.2, 0.08], [0.36, 0.01], [0.55, 0], [0.8, 0.02], [1.05, 0.06]], tail: [[0.2, 0.08], [0.36, 0.01], [0.6, 0], [1.05, 0.03]], round: 0.035, crown: [[1.96, 0.005], [-1.95, 0.005]], axles: [-1.2, 1.2], r: 0.33, arch: 0.37, flare: 0.012 });
    car.press(); const g = new CarCabin(b, CREAM, { foot: [1.885, -1.9], roof: [1.42, -1.72], wb: 0.885, wr: 0.74, y: 1.82, round: 0.13, crown: 0.055, bow: [0.34, 0.3], corner: 3, fall: [0.03, 0.03], bulge: 0.03 }, (x, z) => car.over(x, z)); g.press();
    glaze(b, g, { side: [{ z: [1.52, 0.66] }, { z: [0.54, -0.3] }, { z: [-0.42, -0.98] }, { z: [-1.1, -1.62] }], hi: 0.74, lo: 0.1, trim: null, frame: 0x1c1f24, backLo: 0.2 });
    roadWheels(b, 0.89, [-1.2, 1.2], 0.33, 0.2, 'cap', CREAM, CREAM); flank(b, car, 1.03, 1.7, -1.72, 0.03, 0.016, CHROME); for (const e of [1, -1] as const) strip(b, car, 0.86, 1.03, 0.03, 0.016, CHROME, e);
    // The cream runs down to a point between the lamps.
    panel(b, car.skin, 0, car.nose(0.72), t => 0.56 + 0.44 * t ** 0.8, flat(1.012), 0.004, CREAM, { ...SHINE, nu: 10, nv: 3 }); eye(b, car.skin, car.nose(0.62), 0.66, 0.125, R); eye(b, car.skin, car.nose(0.7), 0.88, 0.036, R, AMBER); b.sphere(0.08, 0xf4b840, 0, 0.82, 1.945, { sz: 0.3, seg: 16 }); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; b.box(0.02, 0.05, 0.014, 0xf4b840, Math.sin(a) * 0.125, 0.795 + Math.cos(a) * 0.125, 1.95, { rz: -a, r: 0.006 }); }
    const t = lamps(b, car, 0.74, -1.84, [0.62, 0.62], [0.88, 0.88], -1, 0.2); t.bar(0.7, 0.05); t.bar(0.28, 0.03); girdle(b, car, 0.34, 1.68, 0.12, 0.05, CREAM); girdle(b, car, 0.34, -1.7, 0.12, 0.05, CREAM, -1); tag(b, 0.56, -1.97);
    for (let i = 0; i < 5; i++) gaps(b, car, [[[-1.42, 0.82 + i * 0.034], [-1.72, 0.82 + i * 0.034]]], CUT, 0.013);
    // Gingham curtains, half drawn.
    for (const [z, k] of [[0.46, 0xd9705a], [-0.2, 0xe58a72], [-0.5, 0xd9705a], [-0.9, 0xe58a72], [-1.18, 0xd9705a], [-1.54, 0xe58a72]]) panel(b, g.skin, g.z(z + 0.05), g.z(z - 0.05), flat(0.13), flat(0.71), 0.022, k, { k: 'plain', nu: 4, nv: 4, range: [0, 1] });
    door(b, car, 1.53, 0.62, 0.35, { y: 0.9 }); gaps(b, car, [[[0.5, 1.0], [0.5, 0.36], [-0.56, 0.36], [-0.56, 1.0]], [[-0.56, 0.93], [-1.7, 0.93]]]); wingMirrors(b, 0.86, 1.3, 1.52, CREAM, 1.1, CHROME);
    rack(b, 0.54, 1.925, [-1.1, -0.25, 0.6], CHROME); b.sphere(1, 0xf0b35a, 0.2, 1.99, -0.2, { sx: 0.27, sy: 0.045, sz: 1.35, seg: 20, rings: 8 }); b.box(0.035, 0.02, 2.3, 0x3a8f98, 0.2, 2.023, -0.2, { r: 0.008 }); b.fin([[0, 0], [0.18, 0], [0.02, 0.16]], 0.025, 0x3a8f98, 0.2, 2.01, -1.3, { ry: Math.PI / 2 }); b.box(0.5, 0.16, 0.7, 0x4f7f86, -0.3, 1.937, -0.4, { r: 0.06 });
  },

  /** Hardly a car at all: a tub, a hoop and four fat tyres. */
  buggy(b, c) {
    const cage = 0xf5ede0;
    const car = new CarBody(b, c, { plan: { hw: 0.9, front: 1.62, rear: -1.52, lf: 0.5, lr: 0.36, nf: 2.7, nr: 3 }, sill: 0.34, top: [[1.62, 0.66], [1.4, 0.76], [1.1, 0.83], [0.75, 0.84], [0.4, 0.79], [-0.5, 0.79], [-0.85, 0.86], [-1.2, 0.9], [-1.52, 0.8]],
      side: [[0.3, 0.06], [0.42, 0.02], [0.6, 0.01], [0.75, 0], [0.9, 0.03]], nose: [[0.3, 0.16], [0.42, 0.05], [0.56, 0], [0.7, 0.04]], tail: [[0.3, 0.14], [0.44, 0.03], [0.6, 0], [0.9, 0.03]], round: 0.09, crown: [[1.62, 0], [1.3, 0.05], [0.7, 0.08], [-0.6, 0.02], [-1.52, 0]], axles: [-1.12, 1.14], r: 0.39, arch: 0.43, flare: 0.035, haunch: 0.03, tub: { z: [0.6, -0.62], x: 0.74, floor: 0.4, color: INK } });
    car.press(); roadWheels(b, 0.93, [-1.12, 1.14], [0.4, 0.38], 0.3, 'steel', cage); cladding(b, car, shade(c, -0.12), 0.05, 0.03);
    for (const s of [-1, 1]) {
      const x = s * cabinSize.side, z = cabinSize.front;
      b.box(0.56, 0.2, 0.54, LEATHER, x, cabinSize.cushion - 0.2, z, { r: 0.07 }); b.box(0.45, 0.045, 0.45, 0xd49b69, x, cabinSize.cushion - 0.044, z + 0.018, { r: 0.021 }); b.box(0.54, 0.62, 0.13, LEATHER, x, 0.66, z - 0.23, { rx: -0.13, r: 0.06 }); b.box(0.42, 0.4, 0.05, 0xd49b69, x, 0.76, z - 0.166, { rx: -0.13, r: 0.02 });
      // The cage: two hoops, tied front to back.
      rod(b, [s * 0.7, 0.84, -0.7], [s * 0.6, 1.78, -0.56], 0.032, cage); rod(b, [s * 0.68, 0.84, 0.66], [s * 0.6, 1.7, 0.36], 0.028, cage); rod(b, [s * 0.6, 1.78, -0.56], [s * 0.6, 1.7, 0.36], 0.028, cage); rod(b, [s * 0.6, 1.76, -0.56], [s * 0.5, 0.88, -1.3], 0.028, cage); b.sphere(0.032, cage, s * 0.6, 1.78, -0.56, { seg: 10 }); b.sphere(0.028, cage, s * 0.6, 1.7, 0.36, { seg: 10 });
      b.cyl(0.1, 0.1, 0.05, INK, s * 0.34, 1.71, 0.39, { rx: Math.PI / 2, seg: 16 }); b.sphere(0.088, 0xffd37a, s * 0.34, 1.735, 0.418, { sz: 0.35, seg: 14 }); b.cyl(0.045, 0.05, 0.36, CHROME, s * 0.28, 0.3, -1.56, { rx: Math.PI / 2 - 0.35, seg: 14 });
    }
    for (const [y, z] of [[1.78, -0.56], [1.7, 0.36]]) rod(b, [-0.6, y, z], [0.6, y, z], 0.03, cage); rod(b, [-0.67, 0.9, 0.64], [0.67, 0.9, 0.64], 0.022, cage);
    // Half a roof of striped canvas, to sit under at noon.
    for (let i = 0; i < 6; i++) b.box(0.198, 0.02, 0.9, i % 2 ? c : cage, -0.495 + i * 0.198, 1.765, -0.1, { rx: 0.088, r: 0.006 });
    eye(b, car.skin, car.nose(0.52), 0.665, 0.1, R); eye(b, car.skin, car.nose(0.66), 0.53, 0.034, R, AMBER); for (const [x, k] of [[0.66, GLOW], [0.52, AMBER]]) eye(b, car.skin, car.tail(x), 0.72, 0.05, R, k); tag(b, 0.6, -1.545);
    rod(b, [-0.5, 0.44, 1.72], [0.5, 0.44, 1.72], 0.03, cage); rod(b, [-0.46, 0.6, 1.7], [0.46, 0.6, 1.7], 0.024, cage); for (const s of [-1, 1]) { rod(b, [s * 0.5, 0.44, 1.72], [s * 0.46, 0.6, 1.7], 0.026, cage); rod(b, [s * 0.5, 0.44, 1.72], [s * 0.44, 0.46, 1.4], 0.026, cage); }
    // The engine, out in the open.
    b.box(0.46, 0.16, 0.34, 0x6d747b, 0, 0.88, -1.2, { r: 0.04 }); for (let i = 0; i < 4; i++) b.box(0.54, 0.014, 0.28, 0xa9afb4, 0, 0.905 + i * 0.032, -1.2, { r: 0.005 }); b.cyl(0.12, 0.12, 0.08, CHROME, 0, 1.03, -1.2, { seg: 20 });
    b.box(1.36, 0.1, 0.18, INK, 0, 0.8, 0.57, { r: 0.04 }); b.box(0.06, 0.07, 0.36, INK, -cabinSize.side, 0.95, 0.44, { rx: 0.7, r: 0.02 }); lids(b, car, 1.4, 0.72, 0.16); flank(b, car, 0.6, 0.62, -0.6, 0.05, 0.004, cage); wingMirrors(b, 0.68, 1.02, 0.6, INK, 0.7, INK);
  },

  /** A box, and proud of it: every edge straight, every hinge on show. */
  baron(b, c) {
    const car = new CarBody(b, c, { plan: { hw: 0.885, front: 1.9, rear: -1.84, lf: 0.13, lr: 0.1, nf: 2.8, nr: 3 }, sill: 0.48, top: [[1.9, 1.075], [1.7, 1.09], [0.7, 1.13], [-1.84, 1.14]], ...SLAB, round: 0.035, crown: [[1.9, 0.012], [1.6, 0.045], [0.7, 0.045], [-1.84, 0]], axles: [-1.16, 1.17], r: 0.43, arch: 0.475, flare: 0.03 });
    car.press(); const g = new CarCabin(b, c, { foot: [0.68, -1.815], roof: [0.44, -1.77], wb: 0.855, wr: 0.775, y: 1.9, round: 0.045, crown: 0.02, bow: [0.1, 0.09], corner: 3, bulge: 0.008, fall: [0.008, 0.008] }, (x, z) => car.over(x, z)); g.press();
    glaze(b, g, { side: [{ z: [0.58, -0.32] }, { z: [-0.4, -0.96] }, { z: [-1.05, -1.7] }], trim: null, lo: 0.08, hi: 0.86, backLo: 0.12 });
    roadWheels(b, 0.945, [-1.16, 1.17], 0.43, 0.28, 'arms', 0xb8bec2, c); cladding(b, car, c, 0.075, 0.075);
    for (const [p, q] of [[1.86, 1.68], [0.62, -0.6], [-1.68, -1.8]]) { flank(b, car, 0.79, p, q, 0.075, 0.022, INK); flank(b, car, 0.79, p, q, 0.02, 0.03, CHROME); } flank(b, car, 0.5, 0.6, -0.6, 0.05, 0.03, INK);
    for (const s of [-1, 1]) {
      b.box(0.14, 0.05, 1.1, INK, s * 0.92, 0.42, 0.0, { r: 0.02 }); b.box(0.09, 0.01, 1.0, 0x8a8f94, s * 0.93, 0.468, 0.0, { r: 0.004 }); for (const x of [0.86]) b.cyl(0.04, 0.04, 0.16, CHROME, s * x, 0.24, -0.62, { rz: Math.PI / 2, seg: 14 });
      // A lamp sat on each wing, as flat as a shelf.
      b.box(0.12, 0.035, 0.19, INK, s * 0.735, 1.085, 1.66, { r: 0.016 }); b.box(0.1, 0.05, 0.155, AMBER, s * 0.735, 1.1, 1.66, { r: 0.024 });
      for (const z of [0.585, -0.34]) for (const y of [0.66, 1.0]) b.cyl(0.017, 0.017, 0.08, c, s * 0.893, y - 0.04 + 0.04, z, { seg: 10 });
    }
    // A face of broad bars between two round eyes, and a bumper you could sit on.
    mouth(b, car, 0.4, 0.71, 0.995); frame(b, car, 0.41, 0.7, 1.005, 0.026, 0.022); for (let i = 0; i < 3; i++) strip(b, car, 0.385, 0.775 + i * 0.075, 0.026, 0.02, 0xb8bec2); b.fin([[-0.06, 0], [0, -0.075], [0.06, 0], [0, 0.075]], 0.02, CHROME, 0, 0.852, 1.925); b.torus(0.085, 0.01, CHROME, 0, 0.852, 1.928, { seg: 24, rings: 6 });
    eye(b, car.skin, car.nose(0.62), 0.86, 0.12, R); b.torus(0.135, 0.012, LIGHT, 0.62, 0.86, 1.902, { seg: 28, rings: 6 }); b.torus(0.135, 0.012, LIGHT, -0.62, 0.86, 1.902, { seg: 28, rings: 6 });
    b.box(1.82, 0.2, 0.2, c, 0, 0.44, 1.9, { r: 0.05 }); b.box(0.96, 0.1, 0.03, GLOSS, 0, 0.48, 1.995, { r: 0.014, k: 'coat' }); b.box(1.0, 0.035, 0.05, 0xb8bec2, 0, 0.435, 1.985, { r: 0.014 }); for (const s of [-1, 1]) b.box(0.22, 0.04, 0.03, LIGHT, s * 0.68, 0.55, 1.992, { r: 0.014 });
    b.box(1.8, 0.18, 0.15, c, 0, 0.45, -1.84, { r: 0.045 }); for (const s of [-1, 1]) { b.box(0.17, 0.19, 0.03, RUBY, s * 0.755, 0.7, -1.845, { r: 0.022, k: 'coat' }); b.box(0.13, 0.04, 0.02, GLOW, s * 0.755, 0.8, -1.862, { r: 0.012, k: 'coat' }); b.box(0.13, 0.03, 0.02, AMBER, s * 0.755, 0.735, -1.862, { r: 0.01 }); }
    tag(b, 0.6, -1.86); spare(b, 0.08, 1.03, -1.93, 0.37, CHROME, c); b.box(0.3, 0.022, 0.03, GLOW, 0, 1.855, -1.785, { r: 0.008, k: 'coat' });
    door(b, car, 0.58, -0.36, 0.57, { y: 0.95 }); gaps(b, car, [[[-0.4, 1.12], [-0.4, 0.62], [-0.62, 0.57]], [[-1.02, 1.12], [-1.02, 0.96]]]); { const a = car.z(-0.53), e = car.z(-0.73); line(b, car.skin, [[a, 0.955], [e, 0.955]], 0.026, 0.026, CHROME, { range: R }); } lids(b, car, 1.84, 0.72, 0.2); wingMirrors(b, 0.86, 1.29, 0.55, c, 1.1);
  },

  /** Square shoulders with the corners rubbed off, a pale lid and everything needed for a month away. */
  fellrunner(b, c) {
    const pale = 0xf0ede4;
    const car = new CarBody(b, c, { plan: { hw: 0.915, front: 1.93, rear: -1.9, lf: 0.36, lr: 0.24, nf: 3.2, nr: 3.4 }, sill: 0.48, top: [[1.93, 1.0], [1.7, 1.07], [1.2, 1.12], [0.6, 1.14], [-1.9, 1.16]], side: [[0.4, 0.04], [0.55, 0.008], [0.8, 0], [1.05, 0.008], [1.16, 0.02]], nose: [[0.4, 0.05], [0.55, 0], [0.8, 0], [1.0, 0.03]], tail: [[0.4, 0.05], [0.55, 0], [0.9, 0], [1.16, 0.015]], round: 0.075, crown: [[1.93, 0], [1.5, 0.04], [0.7, 0.045], [-1.9, 0]], axles: [-1.17, 1.19], r: 0.44, arch: 0.495, square: true, haunch: 0.01 });
    car.press(); const g = new CarCabin(b, c, { foot: [0.8, -1.86], roof: [0.36, -1.76], wb: 0.85, wr: 0.76, y: 1.79, round: 0.07, crown: 0.03, bow: [0.24, 0.2], corner: 3.4, bulge: 0.02, fall: [0.025, 0.02] }, (x, z) => car.over(x, z)); g.press(pale);
    glaze(b, g, { side: [{ z: [0.68, -0.32] }, { z: [-0.39, -0.98] }, { z: [-1.42, -1.74] }], band: [0.68, -1.05], trim: null, lo: 0.09, hi: 0.86 }); panel(b, g.skin, g.z(-1.38), g.z(-1.78), flat(0.05), flat(0.9), 0.004, GLOSS, { k: 'coat', range: [0, 1], nv: 3 });
    roadWheels(b, 0.965, [-1.17, 1.19], 0.44, 0.27, 'split', 0xe4e0d6, c); cladding(b, car, IRON, 0.07, 0.045); flank(b, car, 0.53, 0.58, -0.6, 0.09, 0.04, IRON);
    // Eyes with a heavy brow, and a plain mouth between them.
    mouth(b, car, 0.84, 0.77, 0.955, GLOSS, 0.006, 1, 0.08); eye(b, car.skin, car.nose(0.62), 0.865, 0.082, R); for (const y of [0.825, 0.905]) { const u = car.nose(0.46); panel(b, car.skin, car.nose(0.44), car.nose(0.49), flat(y - 0.024), flat(y + 0.024), 0.014, LIGHT, { nu: 2, range: R }); void u; } for (const y of [0.83, 0.895]) strip(b, car, 0.36, y, 0.022, 0.016, c);
    girdle(b, car, 0.57, 1.72, 0.17, 0.06, IRON); mouth(b, car, 0.4, 0.44, 0.5, 0x8a8f94, 0.03); for (const s of [-1, 1]) b.box(0.05, 0.05, 0.09, 0xc2503a, s * 0.42, 0.46, 1.99, { r: 0.018 }); girdle(b, car, 0.57, -1.74, 0.17, 0.05, IRON, -1);
    for (const [y, k] of [[1.0, GLOW], [0.885, GLOW], [0.77, AMBER]]) panel(b, car.skin, car.tail(0.83), car.tail(0.72), flat(y - 0.043), flat(y + 0.043), 0.012, k, { ...SHINE, nu: 3, soft: 0.3 });
    // A chest on one side and a ladder on the other.
    b.box(0.11, 0.34, 0.36, IRON, -0.875, 1.24, -1.2, { r: 0.035 }); b.box(0.02, 0.035, 0.12, CHROME, -0.935, 1.41, -1.2, { r: 0.008 }); for (const z of [-1.32, -1.1]) rod(b, [0.915, 1.13, z], [0.83, 1.84, z], 0.015, IRON); for (let i = 0; i < 4; i++) rod(b, [0.905 - i * 0.02, 1.22 + i * 0.165, -1.32], [0.905 - i * 0.02, 1.22 + i * 0.165, -1.1], 0.012, IRON);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) b.box(0.24, 0.012, 0.026, IRON, s * 0.5, 1.118 + i * 0.006, 1.36 - i * 0.055, { r: 0.005, rx: 0.08 });
    rack(b, 0.62, 1.88, [-1.6, -1.15, -0.7, -0.25, 0.15], IRON); b.box(0.62, 0.24, 0.5, 0x6f5a3e, -0.24, 1.893, -1.2, { r: 0.04 }); for (const x of [-0.42, -0.06]) b.box(0.05, 0.25, 0.51, 0xc99a5e, x, 1.891, -1.2, { r: 0.02 }); b.cyl(0.12, 0.12, 0.9, 0xc2703a, 0.0, 1.565, -0.68, { rz: Math.PI / 2, seg: 16 }); b.box(0.24, 0.28, 0.13, 0x55694a, 0.4, 1.893, -1.2, { r: 0.03 });
    tag(b, 0.72, -1.93); spare(b, 0.12, 1.08, -1.99, 0.37, pale); door(b, car, 0.63, -0.34, 0.6, { y: 0.98, c: INK }); gaps(b, car, [[[-0.38, 1.13], [-0.38, 0.64], [-0.6, 0.6]], [[-1.04, 1.13], [-1.04, 1.0]]]); { line(b, car.skin, [[car.z(-0.52), 0.985], [car.z(-0.72), 0.985]], 0.026, 0.026, INK, { range: R }); } lids(b, car, 1.8, 0.82, 0.13); wingMirrors(b, 0.87, 1.28, 0.62, INK, 1.1);
  },

  /** A great deal of car, with a great deal of brightwork at the front of it. */
  grandee(b, c) {
    const car = new CarBody(b, c, { plan: { hw: 0.985, front: 2.28, rear: -2.26, lf: 0.46, lr: 0.3, nf: 3.2, nr: 3.6, tf: 0.03 }, sill: 0.4, top: [[2.28, 1.06], [2.0, 1.12], [1.5, 1.165], [0.9, 1.19], [-2.26, 1.21]], side: [[0.35, 0.05], [0.48, 0.01], [0.62, 0.018], [0.9, 0], [1.0, 0.008], [1.21, 0.035]], nose: [[0.35, 0.07], [0.46, 0], [0.8, 0], [0.98, 0.01], [1.1, 0.05]], tail: [[0.35, 0.07], [0.5, 0], [0.9, 0], [1.21, 0.02]], round: 0.075, crown: [[2.28, 0], [1.8, 0.05], [0.9, 0.055], [-2.26, 0]], axles: [-1.4, 1.42], r: 0.44, arch: 0.485, flare: 0.016, haunch: 0.012 });
    car.press(); const g = new CarCabin(b, c, { foot: [1.1, -2.2], roof: [0.46, -1.94], wb: 0.885, wr: 0.735, y: 1.87, round: 0.09, crown: 0.03, bow: [0.34, 0.24], corner: 3.6, bulge: 0.03, fall: [0.05, 0.045] }, (x, z) => car.over(x, z)); g.press();
    glaze(b, g, { side: [{ z: [0.92, -0.27] }, { z: [-0.33, -1.16] }, { z: [-1.23, -2.02] }], hi: 0.86 }); roadWheels(b, 0.965, [-1.4, 1.42], 0.44, 0.27, 'turbine', 0xc9ced1, c);
    // The shield: bright all round, with a lattice of fine bars inside.
    const top = 1.0, u = (y: number) => car.nose(0.52 - 0.16 * Math.max(0, (0.72 - y) / 0.24)); panel(b, car.skin, 0, car.nose(0.52), t => 0.5 + 0.2 * Math.max(0, (t - 0.68) / 0.32), flat(top), 0.006, GLOSS, { k: 'coat', nu: 10, nv: 3, range: R }); line(b, car.skin, [[0, 0.49], [u(0.49), 0.49], [car.nose(0.53), 0.72], [car.nose(0.53), 0.985], [car.nose(0.5), 1.01], [0, 1.01]], 0.032, 0.026, CHROME, { range: R, step: 0.08 });
    for (let i = 0; i < 7; i++) { const y = 0.555 + i * 0.064; line(b, car.skin, [[0, y], [u(y) * 0.95, y]], 0.013, 0.014, CHROME, { range: R, step: 0.12 }); } for (let i = 0; i < 6; i++) { const x = 0.045 + i * 0.09; line(b, car.skin, [[car.nose(x), x > 0.4 ? 0.66 : 0.53], [car.nose(x), 0.98]], 0.008, 0.01, 0x8a8f94, { range: R }); }
    b.box(0.2, 0.075, 0.03, CHROME, 0, 0.76, 2.295, { r: 0.03 }); b.box(0.155, 0.045, 0.03, c, 0, 0.775, 2.303, { r: 0.018, k: 'coat' });
    // Slim lamps over tall ones like candles down the corners, and taller ones at the back.
    const h = lamps(b, car, 0.57, 1.98, [0.9, 0.93], [0.985, 1.02], 1, 0.12); h.bar(0.7, 0.02); h.eye(0.25, 0.36, 0.026); h.eye(0.42, 0.36, 0.026); { const a = car.nose(0.78), e = car.nose(0.885); panel(b, car.skin, a, e, flat(0.5), flat(0.86), 0.006, GLOSS, { ...SHINE, nu: 3, nv: 3, soft: 0.2 }); line(b, car.skin, [[(a + e) / 2, 0.52], [(a + e) / 2, 0.84]], 0.024, 0.014, LIGHT, { range: R }); }
    { const a = car.z(-2.16), e = car.tail(0.8); panel(b, car.skin, a, e, flat(0.62), flat(1.17), 0.008, RUBY, { ...SHINE, nu: 4, nv: 4, soft: 0.2 }); line(b, car.skin, [[(a + e) / 2, 0.65], [(a + e) / 2, 1.14]], 0.03, 0.014, GLOW, SHINE); }
    mouth(b, car, 0.62, 0.41, 0.465, 0xb8bec2, 0.012); flank(b, car, 0.5, 0.86, -0.86, 0.026, 0.014, CHROME); strip(b, car, 0.72, 0.86, 0.03, 0.014, CHROME, -1); mouth(b, car, 0.7, 0.41, 0.5, GLOSS, 0.006, -1); for (const s of [-1, 1]) { b.box(0.2, 0.07, 0.07, CHROME, s * 0.56, 0.4, -2.25, { r: 0.028 }); b.box(0.14, 0.04, 1.75, INK, s * 0.93, 0.35, 0.01, { r: 0.018 }); b.box(0.1, 0.01, 1.6, 0x8a8f94, s * 0.94, 0.388, 0.01, { r: 0.004 }); }
    panel(b, car.skin, car.z(0.93), car.z(0.76), flat(0.86), flat(0.99), 0.004, GLOSS, { ...SHINE, soft: 0.2 }); for (let i = 0; i < 3; i++) flank(b, car, 0.89 + i * 0.035, 0.92, 0.775, 0.014, 0.012, CHROME); for (const s of [-1, 1]) { rod(b, [s * 0.65, 1.905, 0.16], [s * 0.65, 1.905, -1.7], 0.016, CHROME); for (const z of [0.16, -0.78, -1.7]) b.box(0.035, 0.12, 0.12, CHROME, s * 0.65, 1.8, z, { r: 0.015 }); }
    b.box(1.24, 0.03, 0.2, c, 0, 1.79, -1.99, { r: 0.014, rx: -0.1 }); b.box(0.36, 0.016, 0.02, GLOW, 0, 1.788, -2.09, { r: 0.006, k: 'coat' }); tag(b, 0.73, -2.275);
    door(b, car, 0.71, -0.29, 0.47, { y: 1.02 }); door(b, car, -0.31, -1.2, 0.47, { y: 1.025 }); lids(b, car, 2.12, 1.12, 0.12); wingMirrors(b, 0.9, 1.34, 0.86, c, 1.15);
  },

  /** Low, long and hushed: one line from the lamps to the tail. */
  solenne(b, c) {
    const car = new CarBody(b, c, {
      plan: { hw: 0.945, front: 2.2, rear: -2.2, lf: 0.74, lr: 0.66, nf: 2.9, nr: 3.2, tf: 0.05, tr: 0.05 }, sill: 0.235,
      top: [[2.2, 0.66], [1.95, 0.735], [1.5, 0.81], [0.95, 0.865], [0, 0.895], [-1, 0.915], [-1.7, 0.915], [-2.05, 0.9], [-2.2, 0.875]],
      side: [[0.2, 0.05], [0.3, 0.018], [0.4, 0.03], [0.5, 0.012], [0.655, 0.0], [0.69, 0.012], [0.8, 0.03], [0.95, 0.06]],
      nose: [[0.2, 0.1], [0.28, 0.02], [0.4, 0.0], [0.55, 0.02], [0.72, 0.09]], tail: [[0.2, 0.09], [0.34, 0.02], [0.5, 0.0], [0.62, 0.02], [0.7, 0.045], [0.84, 0.03], [0.92, 0.02]],
      round: 0.075, crown: [[2.2, 0.0], [1.7, 0.045], [1, 0.06], [-1.4, 0.05], [-2.2, 0.0]], axles: [-1.36, 1.38], r: 0.345, arch: 0.385, flare: 0.012, haunch: 0.018,
    });
    car.press();
    const g = new CarCabin(b, c, { foot: [1.02, -1.72], roof: [0.14, -0.86], wb: 0.8, wr: 0.585, y: 1.355, round: 0.09, crown: 0.035, bow: [0.42, 0.4], corner: 2.9, fall: [0.05, 0.07] }, (x, z) => car.over(x, z)); g.press();
    glaze(b, g, { side: [{ z: [0.8, -0.3] }, { z: [-0.36, -1.1] }, { z: [-1.15, -1.42], hi: [0.83, 0.5] }] });
    roadWheels(b, 0.915, [-1.36, 1.38], 0.345, 0.235, 'fan', 0xc9ced1, c);
    const N: P2 = [0.235, 9], L = 0xffebbb;
    // A broad, upright grille, its bars like organ pipes laid down; the lamps run from it round the corner.
    panel(b, car.skin, 0, car.nose(0.4), t => 0.42 + 0.02 * t, t => 0.665 - 0.012 * t, 0.006, GLOSS, { k: 'coat', nv: 3, soft: 0.12, range: N }); const e = car.nose(0.4);
    for (let i = 0; i < 6; i++) line(b, car.skin, [[0, 0.452 + i * 0.036], [e * 0.95, 0.455 + i * 0.035]], 0.012, 0.014, CHROME, { range: N });
    line(b, car.skin, [[0, 0.417], [e * 0.86, 0.421], [e, 0.46], [e * 1.02, 0.62], [e * 0.95, 0.662], [0, 0.67]], 0.022, 0.018, CHROME, { range: N, step: 0.05 });
    const h0 = car.nose(0.47), h1 = car.z(1.66); panel(b, car.skin, h0, h1, t => 0.565 + 0.075 * t, t => 0.665 + 0.06 * t - 0.015 * t * t, 0.006, GLOSS, { k: 'coat', nu: 9, nv: 3, soft: 0.16, range: N });
    line(b, car.skin, [0.05, 0.25, 0.5, 0.75, 0.95].map(t => [h0 + (h1 - h0) * t, 0.65 + 0.06 * t - 0.012 * t * t] as P2), 0.02, 0.012, L, { range: N }); for (const t of [0.2, 0.42]) eye(b, car.skin, h0 + (h1 - h0) * t, 0.614 + 0.035 * t, 0.03, N, L, null);
    panel(b, car.skin, 0, car.nose(0.62), flat(0.27), t => 0.365 - 0.02 * t, 0.005, GLOSS, { k: 'coat', nv: 3, soft: 0.1, range: N }); panel(b, car.skin, car.nose(0.68), car.nose(0.85), t => 0.3 + 0.02 * t, t => 0.42 + 0.03 * t, 0.005, GLOSS, { k: 'coat', nu: 6, soft: 0.2, range: N }); line(b, car.skin, [[0, 0.262], [car.nose(0.8), 0.27]], 0.018, 0.012, CHROME, { range: N });
    // One band of red from flank to flank.
    const t0 = car.z(-1.9), t1 = car.tail(0.36); panel(b, car.skin, t0, t1, t => 0.71 - 0.02 * t, t => 0.8 + 0.015 * t, 0.006, RUBY, { k: 'coat', nu: 9, nv: 3, soft: 0.14, range: N }); line(b, car.skin, [[t0 + 0.02, 0.775], [t1 - 0.006, 0.79]], 0.022, 0.011, GLOW, { k: 'coat', range: N }); line(b, car.skin, [[t0 + 0.02, 0.735], [t1 - 0.006, 0.722]], 0.014, 0.01, GLOW, { k: 'coat', range: N });
    line(b, car.skin, [[t1, 0.765], [1, 0.77]], 0.022, 0.011, CHROME, { range: N }); panel(b, car.skin, car.tail(0.72), 1, flat(0.25), flat(0.355), 0.005, GLOSS, { k: 'coat', nv: 3, soft: 0.1, range: N }); for (const s of [-1, 1]) b.box(0.2, 0.06, 0.07, CHROME, s * 0.52, 0.265, -2.13, { r: 0.022 });
    door(b, car, 0.62, -0.33, 0.3, { y: 0.745, c }); door(b, car, -0.33, -1.12, 0.3, { y: 0.755, c }); gaps(b, car, [[[1.62, 0.79], [1.1, 0.8]]]); line(b, car.lid, [[car.nose(0.72), 0.14], [car.z(1.6), 0.13], [car.z(1.08), 0.14]], 0.009, 0.003, 0x0c0d10, { k: 'plain', range: [0, 1] });
    line(b, car.lid, [[car.z(-1.72), 0.16], [car.tail(0.7), 0.13]], 0.009, 0.003, 0x0c0d10, { k: 'plain', range: [0, 1] }); gaps(b, car, [[[-2.17, 0.67], [-2.19, 0.66]]]);
    line(b, car.skin, [[car.z(0.92), 0.3], [car.z(-0.92), 0.3]], 0.022, 0.012, CHROME, { range: N }); tag(b, 0.56, -2.205); wingMirrors(b, 0.8, 1.0, 0.66, c);
  },
};

const TOWN_AXLES: P2 = [-1.17, 1.14];
/** What every town car is below the glass. `tail` says how high it stands at the back. */
function townHull(b: Builder, c: number, tail: number, tub?: Shape['tub']) {
  const car = new CarBody(b, c, {
    plan: { hw: 0.9, front: 1.88, rear: -1.86, lf: 0.66, lr: 0.56, nf: 2.8, nr: 3.2, tf: 0.03, tr: 0.03 }, sill: 0.24,
    top: [[1.88, 0.63], [1.66, 0.71], [1.3, 0.79], [0.85, 0.85], [0.4, 0.87], [-0.6, 0.88], [-1.2, 0.89], [-1.62, 0.88 + tail * 0.6], [-1.86, 0.83 + tail]],
    side: [[0.2, 0.05], [0.31, 0.016], [0.42, 0.022], [0.55, 0.006], [0.68, 0], [0.72, 0.01], [0.95, 0.05]], nose: [[0.2, 0.1], [0.3, 0.02], [0.42, 0], [0.56, 0.02], [0.7, 0.08]], tail: [[0.2, 0.09], [0.34, 0.015], [0.48, 0], [0.62, 0.02], [0.84, 0.05]],
    round: 0.075, crown: [[1.88, 0], [1.45, 0.045], [0.9, 0.06], [-1.2, 0.045], [-1.86, 0]], axles: TOWN_AXLES, r: 0.335, arch: 0.373, flare: 0.014, haunch: 0.016, tub,
  });
  car.press(); return car;
}
/** The face, the back and the trim they share. */
function townTrim(b: Builder, car: CarBody, c: number, tail: number) {
  mouth(b, car, 0.36, 0.5, 0.625); for (let i = 0; i < 4; i++) strip(b, car, 0.34, 0.525 + i * 0.026, 0.009, 0.011, CHROME); frame(b, car, 0.37, 0.49, 0.637, 0.016, 0.014);
  const h = lamps(b, car, 0.47, 1.5, [0.51, 0.585], [0.63, 0.7], 1); h.bar(0.14, 0.014); h.eye(0.24, 0.55, 0.043); h.eye(0.5, 0.55, 0.034);
  mouth(b, car, 0.56, 0.275, 0.37); strip(b, car, 0.72, 0.425, 0.02, 0.014, CHROME);
  const y = 0.64 + tail * 0.5, t = lamps(b, car, 0.42, -1.58, [y, y + 0.005], [y + 0.125, y + 0.14], -1); t.bar(0.72, 0.018); t.bar(0.28, 0.014);
  mouth(b, car, 0.62, 0.25, 0.34, GLOSS, 0.006, -1); strip(b, car, 0.74, 0.44, 0.02, 0.014, CHROME, -1); tag(b, 0.5, -1.875); for (const s of [-1, 1]) b.cyl(0.036, 0.036, 0.1, CHROME, s * 0.5, 0.235, -1.83, { rx: Math.PI / 2, seg: 14 });
  flank(b, car, 0.3, 0.7, -0.74, 0.03, 0.012, shade(c, -0.45)); lids(b, car, 1.5, 0.84, 0.14);
}
/** The cars in the street: a saloon with a boot, a wagon with a long roof, and a hatch with a short tail. */
export function townBody(b: Builder, c: number, shape: 'saloon' | 'wagon' | 'hatch') {
  const tail = shape === 'saloon' ? 0 : 0.03, car = townHull(b, c, tail), L = shape;
  const g = new CarCabin(b, c, { foot: [0.9, L === 'saloon' ? -1.36 : L === 'wagon' ? -1.78 : -1.72], roof: [0.18, L === 'saloon' ? -0.74 : L === 'wagon' ? -1.5 : -1.02], wb: 0.765, wr: 0.565, y: L === 'saloon' ? 1.33 : 1.38, round: 0.085, crown: 0.035, bow: [0.4, 0.4], corner: 2.8, fall: [0.05, L === 'wagon' ? 0.03 : 0.06] }, (x, z) => car.over(x, z)); g.press();
  glaze(b, g, { side: L === 'saloon' ? [{ z: [0.7, -0.33] }, { z: [-0.39, -1.02], hi: [0.88, 0.7] }] : L === 'wagon' ? [{ z: [0.7, -0.33] }, { z: [-0.39, -1.0] }, { z: [-1.06, -1.5], hi: [0.88, 0.8] }] : [{ z: [0.7, -0.33] }, { z: [-0.39, -1.18], hi: [0.88, 0.62] }] });
  roadWheels(b, 0.876, TOWN_AXLES, 0.335, 0.22, L === 'saloon' ? 'turbine' : L === 'wagon' ? 'fan' : 'split', 0xc9ced1, c); townTrim(b, car, c, tail);
  door(b, car, 0.58, -0.36, 0.3, { y: 0.74, c }); door(b, car, -0.36, L === 'saloon' ? -0.86 : -0.86, 0.3, { y: 0.745, c });
  if (L === 'saloon') line(b, car.lid, [[car.z(-1.42), 0.16], [car.tail(0.66), 0.13]], 0.009, 0.003, CUT, { k: 'plain', range: [0, 1] });
  if (L === 'wagon') rack(b, 0.5, 1.45, [-0.1, -1.2], CHROME, 0.013);
  wingMirrors(b, 0.77, 0.97, 0.58, c);
}
/** The same car with its roof down: everything below the seats. */
export function openBody(b: Builder, c: number, wheels: boolean, cab: boolean) {
  const car = townHull(b, c, 0, { z: [0.64, -1.3], x: 0.76, floor: 0.4, color: 0x2a2624 });
  if (wheels) roadWheels(b, 0.876, TOWN_AXLES, 0.335, 0.22, cab ? 'cap' : 'arms', 0xc9ced1, c);
  townTrim(b, car, c, 0); door(b, car, 0.5, -0.37, 0.3, { y: 0.74, c }); door(b, car, -0.37, -0.86, 0.3, { y: 0.745, c });
  for (const s of [-1, 1]) { rod(b, [s * 0.785, 0.9, 0.56], [s * 0.785, 0.905, -1.24], 0.02, 0x3a2f2a); b.box(0.05, 0.3, 1.7, 0x6d4a35, s * 0.735, 0.52, -0.33, { r: 0.02 }); }
  if (!cab) { b.box(1.4, 0.1, 0.26, 0x3c3530, 0, 0.88, -1.4, { r: 0.045 }); for (const s of [-1, 1]) rod(b, [s * 0.7, 0.87, 0.63], [s * 0.69, 1.55, 0.44], 0.022, c); rod(b, [-0.69, 1.55, 0.44], [0.69, 1.55, 0.44], 0.02, c); }
  wingMirrors(b, 0.78, 0.99, 0.55, c);
}

/** A pickup with a proper bed: slatted floor, a rolled edge and two varnished rails. */
export function pickupBody(b: Builder, c: number) {
  const A: P2 = [-1.38, 1.43], car = new CarBody(b, c, {
    plan: { hw: 0.93, front: 2.24, rear: -2.22, lf: 0.46, lr: 0.22, nf: 3, nr: 3.4, tf: 0.02 }, sill: 0.4, top: [[2.24, 0.95], [2.02, 1.02], [1.6, 1.07], [1.15, 1.1], [-0.1, 1.11], [-2.22, 1.13]],
    side: [[0.32, 0.05], [0.46, 0.012], [0.62, 0.02], [0.78, 0.004], [0.92, 0], [0.97, 0.012], [1.13, 0.035]], nose: [[0.32, 0.08], [0.46, 0.01], [0.6, 0], [0.85, 0.01], [1.0, 0.05]], tail: [[0.32, 0.05], [0.48, 0.005], [0.7, 0], [1.13, 0.015]],
    round: 0.075, crown: [[2.24, 0], [1.8, 0.05], [1.1, 0.06], [-0.2, 0], [-2.22, 0]], axles: A, r: 0.4, arch: 0.445, flare: 0.025, haunch: 0.018, tub: { z: [-0.24, -2.12], x: 0.76, floor: 0.92, color: 0x41484b },
  }); car.press();
  const g = new CarCabin(b, c, { foot: [1.3, -0.16], roof: [0.7, -0.08], wb: 0.835, wr: 0.68, y: 1.72, round: 0.09, crown: 0.035, bow: [0.32, 0.12], corner: 3.2, fall: [0.04, 0.02] }, (x, z) => car.over(x, z)); g.press();
  glaze(b, g, { side: [{ z: [1.1, 0.06] }], hi: 0.84, backLo: 0.12 }); roadWheels(b, 0.93, A, 0.4, 0.25, 'split', 0xc9ced1, c); cladding(b, car, IRON, 0.055, 0.028);
  mouth(b, car, 0.56, 0.69, 0.92, GLOSS, 0.006, 1, 0.1); frame(b, car, 0.575, 0.675, 0.935, 0.03, 0.022); for (let i = 0; i < 3; i++) strip(b, car, 0.54, 0.745 + i * 0.06, 0.02, 0.018, CHROME);
  const h = lamps(b, car, 0.61, 1.96, [0.75, 0.77], [0.93, 0.95], 1, 0.12); h.eye(0.26, 0.55, 0.062); h.eye(0.56, 0.55, 0.045); h.bar(0.1, 0.014);
  girdle(b, car, 0.53, 1.95, 0.15, 0.05, CHROME); mouth(b, car, 0.5, 0.4, 0.45); girdle(b, car, 0.53, -2.05, 0.15, 0.05, CHROME, -1);
  panel(b, car.skin, car.z(-2.08), car.tail(0.72), flat(0.66), flat(1.08), 0.005, GLOSS, { ...SHINE, nu: 5, soft: 0.12 });
  for (const [y, k] of [[1.0, GLOW], [0.87, GLOW], [0.74, AMBER]]) panel(b, car.skin, car.z(-2.12), car.tail(0.76), flat(y - 0.055), flat(y + 0.055), 0.01, k, { ...SHINE, nu: 5, soft: 0.2 });
  gaps(b, car, [[[-0.2, 1.02], [-0.2, 0.44]]]); line(b, car.skin, [[car.tail(0.7), 0.66], [1, 0.66]], 0.01, 0.0035, CUT, { k: 'plain', range: R }); strip(b, car, 0.13, 0.98, 0.05, 0.016, CHROME, -1); tag(b, 0.62, -2.235);
  door(b, car, 1.02, 0.0, 0.46, { y: 0.9 }); flank(b, car, 0.79, 0.94, -0.88, 0.018, 0.012, CHROME); flank(b, car, 0.47, 0.92, -0.86, 0.07, 0.03, IRON); lids(b, car, 1.98, 1.24, 0.14); wingMirrors(b, 0.84, 1.24, 1.02, c, 1.15);
  for (let i = 0; i < 7; i++) b.box(0.19, 0.02, 1.84, i % 2 ? 0x96683f : 0xa2744a, -0.6 + i * 0.2, 0.925, -1.18, { r: 0.006 });
  for (const s of [-1, 1]) {
    rod(b, [s * 0.8, 1.135, -0.26], [s * 0.8, 1.15, -2.12], 0.026, IRON);
    for (const z of [-2.0, -1.42, -0.84, -0.32]) b.box(0.05, 0.4, 0.06, shade(WOOD, -0.25), s * 0.8, 1.12, z, { r: 0.012 }); for (const y of [1.25, 1.41]) b.box(0.035, 0.09, 1.82, WOOD, s * 0.8, y, -1.16, { r: 0.012 });
  }
}

/** A tall van, one curve from its short nose to the roof. The ambulance is the same van in its own colours. */
export function vanBody(b: Builder, c: number, medical = false) {
  const A: P2 = [-1.5, 1.4], PALE = 0xf4efe2, car = new CarBody(b, c, {
    plan: { hw: 0.95, front: 2.14, rear: -2.14, lf: 0.46, lr: 0.2, nf: 2.9, nr: 3.6, tf: 0.03 }, sill: 0.3, top: [[2.14, 0.84], [1.98, 0.93], [1.75, 1.02], [1.4, 1.08], [-2.14, 1.1]],
    side: [[0.22, 0.05], [0.36, 0.01], [0.5, 0.018], [0.64, 0.004], [0.8, 0], [1.1, 0.02]], nose: [[0.22, 0.09], [0.34, 0.01], [0.5, 0], [0.7, 0.015], [0.9, 0.08]], tail: [[0.22, 0.05], [0.36, 0], [0.8, 0], [1.1, 0.01]],
    round: 0.055, crown: [[2.14, 0], [1.8, 0.04], [1.3, 0.03], [-2.14, 0]], axles: A, r: 0.36, arch: 0.4, flare: 0.014, haunch: 0.012,
  }); car.press();
  const g = new CarCabin(b, PALE, { foot: [1.8, -2.1], roof: [0.98, -2.03], wb: 0.905, wr: 0.775, y: 1.98, round: 0.12, crown: 0.04, bow: [0.38, 0.14], corner: 3.3, fall: [0.05, 0.02], bulge: 0.025 }, (x, z) => car.over(x, z)); g.press();
  glaze(b, g, { side: [{ z: [1.5, 0.56], hi: [0.74, 0.74] }], hi: 0.74, lo: 0.06, trim: null, backLo: 0.18 }); roadWheels(b, 0.93, A, 0.36, 0.22, 'steel', 0xc9ced1, c);
  mouth(b, car, 0.46, 0.6, 0.74); frame(b, car, 0.475, 0.587, 0.753, 0.018, 0.016); for (let i = 0; i < 3; i++) strip(b, car, 0.44, 0.636 + i * 0.036, 0.012, 0.013, CHROME);
  const h = lamps(b, car, 0.55, 1.78, [0.62, 0.7], [0.79, 0.9], 1, 0.14); h.eye(0.25, 0.5, 0.055); h.eye(0.52, 0.5, 0.042); h.bar(0.1, 0.014);
  girdle(b, car, 0.4, 1.86, 0.17, 0.035, IRON); mouth(b, car, 0.5, 0.36, 0.45, GLOSS, 0.04); girdle(b, car, 0.4, -1.98, 0.17, 0.035, IRON, -1);
  panel(b, car.skin, car.z(-2.02), car.tail(0.76), flat(0.6), flat(1.07), 0.005, GLOSS, { ...SHINE, nu: 5, soft: 0.12 });
  for (const [y, k] of [[0.98, GLOW], [0.83, GLOW], [0.69, AMBER]]) panel(b, car.skin, car.z(-2.06), car.tail(0.8), flat(y - 0.065), flat(y + 0.065), 0.01, k, { ...SHINE, nu: 5, soft: 0.2 }); tag(b, 0.62, -2.15);
  for (const [f, u] of [[car.skin, 1], [g.skin, 1]] as const) line(b, f, f === car.skin ? [[u, 0.5], [u, 1.06]] : [[u, 0.02], [u, 0.94]], 0.012, 0.0125, CUT, { k: 'plain', range: f === car.skin ? R : [0, 1] }); for (const s of [-1, 1]) b.box(0.03, 0.15, 0.03, CHROME, s * 0.07, 0.86, -2.15, { r: 0.01 });
  door(b, car, 1.36, 0.5, 0.34, { y: 0.92 }); gaps(b, car, [[[0.44, 1.02], [0.44, 0.36], [-0.94, 0.36]], [[-0.62, 1.02], [-0.62, 0.36]]]); lids(b, car, 1.96, 1.72, 0.13); wingMirrors(b, 0.9, 1.3, 1.48, INK, 1.3); flank(b, car, 0.47, 0.9, -1.02, 0.06, 0.025, IRON);
  for (const y of [0.05, 0.93]) line(b, g.skin, [[g.z(0.4), y], [g.z(-1.95), y]], 0.014, 0.006, y < 0.5 ? CHROME : shade(PALE, -0.18), { range: [0, 1] }); line(b, g.skin, [[g.z(0.46), 0.05], [g.z(0.46), 0.9]], 0.009, 0.003, CUT, { k: 'plain', range: [0, 1] });
  const Z = (z: number) => g.z(z), S = { k: 'coat' as const, range: [0, 1] as P2 };
  if (medical) {
    panel(b, car.skin, car.z(0.5), car.z(-0.98), flat(0.68), flat(0.84), 0.006, 0xf7bd43, SHINE); for (let i = 0; i < 6; i++) line(b, car.skin, [[car.z(0.4 - i * 0.23), 0.685], [car.z(0.3 - i * 0.23), 0.835]], 0.07, 0.016, c, SHINE);
    panel(b, g.skin, Z(0.4), Z(-1.9), flat(0.13), flat(0.24), 0.005, c, S);
    const m = -0.75, y = 0.56; for (const [w, k] of [[0.075, 0.225], [0.21, 0.08]]) panel(b, g.skin, Z(m + w), Z(m - w), flat(y - k), flat(y + k), 0.006, 0x0d6675, S);
    b.box(1.2, 0.06, 0.3, INK, 0, 2.015, 0.55, { r: 0.03 }); for (const [w, l] of [[0.7, 0.2], [0.2, 0.7]]) b.box(w, 0.012, l, 0x137790, 0, 2.017, -0.8);
  } else {
    // Two swept stripes and the maker's roundel.
    for (const [a, e, k] of [[0.34, -0.72, 1], [-1.38, -1.96, 0]]) { panel(b, g.skin, Z(a), Z(e), k ? t => 0.44 - 0.24 * Math.min(1, t * 1.7) : flat(0.2), flat(0.47), 0.005, c, S); panel(b, g.skin, Z(a), Z(e), flat(0.53), k ? t => 0.545 + 0.075 * Math.min(1, t * 1.7) : flat(0.62), 0.005, OCHRE, S); }
    const m = -1.05, r = 0.27, H = 0.89;
    const q: P2[] = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2; q.push([Z(m + Math.cos(a) * r * 0.86), 0.42 + Math.sin(a) * r * 0.86 / H]); } line(b, g.skin, q, 0.028, 0.014, c, S);
    panel(b, g.skin, Z(m + 0.085), Z(m - 0.085), flat(0.3), flat(0.45), 0.006, c, S); line(b, g.skin, [[Z(m + 0.14), 0.45], [Z(m), 0.56], [Z(m - 0.14), 0.45]], 0.035, 0.012, OCHRE, S);
    rack(b, 0.6, 2.1, [-1.55, -0.6, 0.35], 0x8b9398); for (const s of [-1, 1]) b.box(0.035, 0.05, 2.1, WOOD, s * 0.24, 2.115, -0.6, { r: 0.012 }); for (let i = 0; i < 6; i++) b.box(0.46, 0.03, 0.035, WOOD, 0, 2.125, -1.5 + i * 0.36);
  }
}

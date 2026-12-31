// The big names of the street: the square ones that climb hills, the grand ones, the family ones and the quick one.
// Every one is an original design under its own name, drawn to the lengths, heights and stances of real cars.

import { Builder, LAMP } from './builder';
import { CarBody, CarCabin, GLOSS, aboard, seated, door, eye, gaps, glaze, line, panel, roadWheels, tag, wingMirrors, type P2, type Skin } from './car-body';
import { press } from './cars/pack';
import { cladding, flank, frame, girdle, lamps, lids, mouth, rod, spare, strip } from './car-bodies';

const CHROME = 0xd8d1be, INK = 0x23252b, IRON = 0x2b2e33, SATIN = 0xb8bec2, STEEL = 0x8a8f94, CUT = 0x0c0d10, LIGHT = LAMP.head, HALF = Math.PI / 2;
const R: P2 = [0.15, 9], K: P2 = [0, 1], flat = (v: number) => () => v, GLOW = { k: 'coat' as const, range: R };

/** One lens let into the skin. */
const lens = (b: Builder, f: Skin, u0: number, u1: number, y0: number, y1: number, color: number, soft = 0.14, range = R) => panel(b, f, u0, u1, flat(y0), flat(y1), 0.012, color, { nu: 4, nv: 3, soft, deep: 0.014, range });
/** Tail lamps in a dark tray between `x0` (outer) and `x1`: each cell is [from, to, bottom, top, colour] in parts of the tray. */
function tray(b: Builder, f: Skin, u0: number, u1: number, y0: number, y1: number, cells: [number, number, number, number, number][], soft = 0.12) {
  panel(b, f, u0, u1, flat(y0), flat(y1), 0.006, GLOSS, { ...GLOW, nu: 5, nv: 3, soft }); const w = u1 - u0, h = y1 - y0; for (const [a, c, k0, k1, color] of cells) lens(b, f, u0 + w * a, u0 + w * c, y0 + h * k0, y0 + h * k1, color, soft);
}
/** A window in a rubber frame, with painted metal left between it and the next. */
function pane(b: Builder, g: CarCabin, z0: number, z1: number, lo = 0.1, hi = 0.86, soft = 0.07) {
  panel(b, g.skin, g.z(z0), g.z(z1), flat(lo - 0.03), flat(hi + 0.03), 0.005, GLOSS, { k: 'coat', nu: 5, nv: 3, soft, range: K }); panel(b, g.skin, g.z(z0) + 0.007, g.z(z1) - 0.007, flat(lo), flat(hi), 0.019, 0x2f414c, { to: 0x86a3af, nu: 4, nv: 3, soft, range: K }); seated(b, g, z0, z1, lo, hi, 0.0255);
}
/** The windscreen, and the window at the back when it has one. */
function screens(b: Builder, g: CarCabin, post = 0.06, hi = 0.88, back: [number, number] | null = [0.14, 0.86]) {
  const u = g.nose(g.c.wb - post); panel(b, g.skin, 0, u, flat(0.02), flat(hi + 0.045), 0.005, GLOSS, { k: 'coat', nu: 6, nv: 3, soft: 0.04, range: K }); panel(b, g.skin, 0, u - 0.01, flat(0.07), flat(hi), 0.019, 0x40555f, { to: 0x9ab6c0, nu: 6, nv: 3, soft: 0.05, range: K });
  aboard(b, g, 0.0265, hi, back);
  if (back) { const t = g.tail(g.c.wb - post - 0.05); panel(b, g.skin, t, 1, flat(back[0] - 0.04), flat(back[1] + 0.04), 0.005, GLOSS, { k: 'coat', nu: 6, nv: 3, soft: 0.05, range: K }); panel(b, g.skin, t + 0.01, 1, flat(back[0]), flat(back[1]), 0.019, 0x394c56, { to: 0x718c97, nu: 6, nv: 3, soft: 0.06, range: K }); }
}
/** The edges of a door behind another, with its foot cut short by the wheel. */
const rearDoor = (b: Builder, car: CarBody, z0: number, z1: number, low: number, y: number, c: number, rise = 0.34) => {
  const top = car.shoulder((z0 + z1) / 2) - 0.03; gaps(b, car, [[[z0, top], [z0, low + 0.04], [z0 - 0.04, low], [z1 + 0.36, low], [z1 + 0.16, low + rise * 0.62], [z1, low + rise], [z1, top]]]);
  const a = car.z(z1 + 0.27), e = car.z(z1 + 0.07); panel(b, car.skin, a + (e - a) * 0.12, e - (e - a) * 0.12, flat(y - 0.03), flat(y + 0.022), 0.002, 0x15171b, { k: 'plain', nu: 4, nv: 2, soft: 0.3, deep: 0.004, range: R }); line(b, car.skin, [[a, y + 0.004], [e, y + 0.004]], 0.026, 0.024, c, { range: R });
};
const boards = (b: Builder, x: number, y: number, z0: number, z1: number, wide = 0.15) => { for (const s of [-1, 1]) { b.box(wide, 0.045, z0 - z1, INK, s * x, y, (z0 + z1) / 2, { r: 0.018 }); b.box(wide * 0.66, 0.01, z0 - z1 - 0.12, STEEL, s * (x + 0.012), y + 0.043, (z0 + z1) / 2, { r: 0.004 }); } };

export const MARQUES = {
  /** A box, and proud of it: every edge straight, every hinge on show. */
  baron(b: Builder, c: number) {
    const car = new CarBody(b, c, { plan: { hw: 0.9, front: 2.1, rear: -2.02, lf: 0.11, lr: 0.08, nf: 3, nr: 3.2 }, sill: 0.5, top: [[2.1, 1.12], [1.9, 1.135], [0.75, 1.155], [-2.02, 1.165]], side: [[0.4, 0.03], [0.55, 0.006], [0.8, 0], [1.05, 0.002], [1.16, 0.008]], nose: [[0.4, 0.04], [0.52, 0], [1.02, 0], [1.12, 0.006]], tail: [[0.4, 0.04], [0.52, 0], [1.16, 0.004]], round: 0.025, crown: [[2.1, 0.01], [1.85, 0.035], [0.75, 0.04], [-2.02, 0]], axles: [-1.36, 1.4], r: 0.405, arch: 0.454, flare: 0.03 });
    car.press(); const g = new CarCabin(b, c, { foot: [0.76, -2.0], roof: [0.55, -1.965], wb: 0.875, wr: 0.805, y: 1.95, round: 0.035, crown: 0.016, bow: [0.07, 0.05], corner: 3.2, bulge: 0.004, fall: [0.006, 0.006], sink: 0.002 }, (x, z) => car.over(x, z)); g.press();
    screens(b, g, 0.055, 0.86, [0.2, 0.82]); pane(b, g, 0.64, -0.4); pane(b, g, -0.52, -1.18); pane(b, g, -1.32, -1.9); line(b, g.skin, [[g.z(0.5), 0.935], [g.z(-1.93), 0.935]], 0.022, 0.018, INK, { range: K });
    roadWheels(b, 0.935, [-1.36, 1.4], 0.405, 0.29, 'split', 0x2a2c30, c); cladding(b, car, c, 0.08, 0.085);
    // The rubbing strip with its bright insert, right round the car.
    for (const [p, q] of [[2.0, 1.9], [0.86, -0.84], [-1.88, -1.96]]) { flank(b, car, 0.815, p, q, 0.075, 0.022, INK); flank(b, car, 0.815, p, q, 0.022, 0.03, SATIN); }
    boards(b, 0.95, 0.42, 0.86, -0.8, 0.16);
    for (const s of [-1, 1]) {
      // An indicator on top of each wing, twin pipes ahead of each back wheel, and hinges outside the doors.
      b.box(0.1, 0.03, 0.2, INK, s * 0.79, 1.125, 1.82, { r: 0.014 }); b.box(0.082, 0.04, 0.17, LAMP.turn, s * 0.79, 1.135, 1.82, { r: 0.019 });
      for (const z of [-0.62, -0.74]) b.cyl(0.036, 0.036, 0.14, CHROME, s * 0.95 - (s < 0 ? 0 : 0.14) + (s < 0 ? 0 : 0.0), 0.37, z, { rz: -HALF, seg: 14 });
      for (const z of [0.66, -0.46]) for (const y of [0.68, 1.02]) { b.cyl(0.019, 0.019, 0.085, c, s * 0.908, y, z, { seg: 10 }); }
    }
    // The face: broad louvres in a bright frame between two round lamps, each with a ring of light.
    mouth(b, car, 0.43, 0.73, 1.035, GLOSS, 0.006, 1, 0.06); frame(b, car, 0.44, 0.72, 1.045, 0.022, 0.02, SATIN); for (let i = 0; i < 3; i++) strip(b, car, 0.415, 0.8 + i * 0.082, 0.034, 0.026, SATIN); b.torus(0.088, 0.012, CHROME, 0, 0.882, 2.13, { seg: 28, rings: 8 }); b.fin([[-0.05, 0], [0, -0.065], [0.05, 0], [0, 0.065]], 0.016, CHROME, 0, 0.882, 2.13);
    for (const s of [-1, 1]) { b.cyl(0.155, 0.155, 0.03, GLOSS, s * 0.655, 0.885, 2.062, { rx: HALF, seg: 36, k: 'coat' }); b.torus(0.133, 0.013, LIGHT, s * 0.655, 0.885, 2.094, { seg: 32, rings: 8 }); } eye(b, car.skin, car.nose(0.655), 0.885, 0.108, R);
    // Its bumper, with a grille and a lamp in each end.
    b.box(1.86, 0.25, 0.24, c, 0, 0.42, 2.1, { r: 0.045, k: 'coat' }); b.box(1.0, 0.1, 0.03, GLOSS, 0, 0.455, 2.212, { r: 0.014, k: 'coat' }); for (const y of [0.48, 0.515]) b.box(0.94, 0.012, 0.02, STEEL, 0, y, 2.224, { r: 0.005 }); b.box(1.12, 0.045, 0.06, SATIN, 0, 0.405, 2.2, { r: 0.018, k: 'chrome' }); tag(b, 0.6, 2.232);
    for (const s of [-1, 1]) { b.box(0.27, 0.11, 0.03, GLOSS, s * 0.72, 0.47, 2.212, { r: 0.016, k: 'coat' }); b.box(0.2, 0.05, 0.03, LAMP.bowl, s * 0.72, 0.5, 2.218, { r: 0.012 }); }
    b.box(1.84, 0.23, 0.17, c, 0, 0.42, -2.02, { r: 0.04, k: 'coat' }); b.box(1.0, 0.05, 0.05, SATIN, 0, 0.42, -2.08, { r: 0.016, k: 'chrome' });
    tray(b, car.skin, car.tail(0.87), car.tail(0.63), 0.675, 0.875, [[0.05, 0.62, 0.52, 0.94, LAMP.tail], [0.05, 0.62, 0.08, 0.46, LAMP.stop], [0.66, 0.95, 0.52, 0.94, LAMP.turn], [0.66, 0.95, 0.08, 0.46, LAMP.back]], 0.06);
    tag(b, 0.6, -2.112); spare(b, 0.06, 1.14, -2.11, 0.375, CHROME, c); b.box(0.34, 0.024, 0.03, LAMP.stop, 0, 1.895, -1.982, { r: 0.008 }); b.box(0.05, 0.13, 0.05, INK, -0.62, 1.0, -2.035, { r: 0.014 });
    door(b, car, 0.66, -0.44, 0.56, { y: 1.0 }); rearDoor(b, car, -0.48, -1.24, 0.56, 1.0, CHROME, 0.42); lids(b, car, 2.04, 0.78, 0.17); wingMirrors(b, 0.88, 1.32, 0.6, c, 1.2);
  },

  /** Square shoulders with the corners rubbed off, a pale lid, and light let in through the roof. */
  fellrunner(b: Builder, c: number) {
    const pale = 0xf0ede4, car = new CarBody(b, c, { plan: { hw: 0.935, front: 2.1, rear: -2.06, lf: 0.27, lr: 0.14, nf: 3, nr: 3.2 }, sill: 0.5, top: [[2.1, 1.09], [1.95, 1.13], [1.4, 1.165], [0.85, 1.175], [-2.06, 1.195]], side: [[0.4, 0.04], [0.55, 0.006], [0.8, 0], [1.08, 0.006], [1.2, 0.016]], nose: [[0.4, 0.05], [0.55, 0], [0.9, 0], [1.1, 0.02]], tail: [[0.4, 0.05], [0.55, 0], [1.2, 0.006]], round: 0.05, crown: [[2.1, 0], [1.7, 0.035], [0.85, 0.045], [-2.06, 0]], axles: [-1.34, 1.38], r: 0.41, arch: 0.463, square: true });
    car.press(); const g = new CarCabin(b, c, { foot: [0.9, -2.035], roof: [0.52, -1.96], wb: 0.885, wr: 0.8, y: 1.87, round: 0.055, crown: 0.022, bow: [0.2, 0.09], corner: 3.2, bulge: 0.01, fall: [0.015, 0.012], sink: 0.004 }, (x, z) => car.over(x, z)); g.press(pale);
    glaze(b, g, { side: [{ z: [0.76, -0.4] }, { z: [-0.48, -1.16] }], band: [0.78, -1.18], trim: null, lo: 0.09, hi: 0.86, backLo: 0.12 }); pane(b, g, -1.56, -1.92, 0.1, 0.85, 0.08); panel(b, g.skin, g.z(-1.2), g.z(-1.54), flat(0.04), flat(0.89), 0.012, c, { k: 'coat', nu: 3, nv: 3, soft: 0.05, range: K }); for (const [p, q] of [[-0.58, -1.0], [-1.32, -1.74]]) panel(b, g.skin, g.z(p), g.z(q), flat(0.925), flat(0.972), 0.006, 0x31434d, { k: 'coat', nu: 3, nv: 2, soft: 0.3, range: K });
    roadWheels(b, 0.955, [-1.34, 1.38], 0.41, 0.28, 'arms', 0x9da1a4, c); cladding(b, car, IRON, 0.065, 0.04); flank(b, car, 0.545, 0.78, -0.76, 0.09, 0.035, IRON);
    // Two round lamps in square recesses, each with a pair of small square ones beside it, and a plain dark band between.
    mouth(b, car, 0.865, 0.835, 1.045, GLOSS, 0.006, 1, 0.1); eye(b, car.skin, car.nose(0.66), 0.94, 0.09, R, LIGHT, null); for (const y of [0.895, 0.985]) lens(b, car.skin, car.nose(0.475), car.nose(0.53), y - 0.027, y + 0.027, LAMP.bowl, 0.12); for (const y of [0.895, 0.985]) lens(b, car.skin, car.nose(0.765), car.nose(0.8), y - 0.027, y + 0.027, LAMP.bowl, 0.12); lens(b, car.skin, car.nose(0.812), car.nose(0.835), 0.87, 1.01, LAMP.turn, 0.12);
    panel(b, car.skin, 0, car.nose(0.43), flat(0.915), flat(0.965), 0.014, c, { ...GLOW, nu: 6, nv: 2, soft: 0.15 }); for (const y of [0.87, 1.01]) strip(b, car, 0.41, y, 0.014, 0.014, STEEL);
    girdle(b, car, 0.6, 1.92, 0.2, 0.05, IRON); mouth(b, car, 0.5, 0.63, 0.75, GLOSS, 0.004, 1, 0.12); for (const y of [0.665, 0.715]) strip(b, car, 0.47, y, 0.014, 0.014, STEEL); b.box(1.0, 0.1, 0.07, STEEL, 0, 0.44, 2.09, { r: 0.03, k: 'chrome' }); for (const s of [-1, 1]) b.torus(0.036, 0.013, 0xb8492f, s * 0.36, 0.53, 2.175, { seg: 16, rings: 6 }); tag(b, 0.61, 2.17);
    girdle(b, car, 0.6, -1.9, 0.2, 0.045, IRON, -1); b.box(0.9, 0.08, 0.06, STEEL, 0, 0.45, -2.05, { r: 0.025, k: 'chrome' });
    // Small square tail lamps, one above the other.
    for (const [y, color] of [[1.09, LAMP.tail], [0.985, LAMP.stop], [0.88, LAMP.turn], [0.79, LAMP.back]] as P2[]) { const u0 = car.tail(0.89), u1 = car.tail(0.775), h = color === LAMP.back ? 0.03 : 0.043; panel(b, car.skin, u0, u1, flat(y - h - 0.007), flat(y + h + 0.007), 0.005, GLOSS, { ...GLOW, nu: 3, soft: 0.1 }); lens(b, car.skin, u0 + 0.0035, u1 - 0.0035, y - h, y + h, color, 0.1); }
    // Tread plates on the bonnet, and a slim rail along the roof.
    panel(b, car.lid, car.z(1.72), car.z(1.18), flat(0.16), flat(0.36), 0.008, IRON, { nu: 5, nv: 3, soft: 0.1, range: K }); for (let i = 0; i < 6; i++) line(b, car.lid, [[car.z(1.66 - i * 0.085), 0.19], [car.z(1.66 - i * 0.085), 0.33]], 0.014, 0.012, STEEL, { k: 'plain', range: K });
    for (const s of [-1, 1]) { rod(b, [s * 0.68, 1.915, 0.3], [s * 0.68, 1.915, -1.84], 0.017, INK); for (const z of [0.3, -0.77, -1.84]) b.box(0.036, 0.07, 0.1, INK, s * 0.68, 1.85, z, { r: 0.014 }); }
    tag(b, 0.76, -2.07); spare(b, 0.1, 1.22, -2.15, 0.385, 0xd9d8d2); b.box(0.3, 0.022, 0.03, LAMP.stop, 0, 1.84, -1.992, { r: 0.008 });
    door(b, car, 0.74, -0.42, 0.62, { y: 1.02, c: INK }); rearDoor(b, car, -0.46, -1.22, 0.62, 1.02, INK, 0.4); lids(b, car, 2.0, 0.9, 0.11); wingMirrors(b, 0.89, 1.34, 0.7, INK, 1.2);
  },

  /** A great deal of car, with a great deal of brightwork at the front of it. */
  grandee(b: Builder, c: number, near = false) {
    if (press(b, 'grandee', c, near ? 0 : 1, { x: 0.965, r: 0.42, axles: [-1.47, 1.56] })) { new CarCabin(b, c, { foot: [1.33, -2.44], roof: [0.47, -2.2], wb: 0.905, wr: 0.78, y: 1.915, round: 0.07, crown: 0.028, bow: [0.3, 0.13], corner: 3.4, bulge: 0.02, fall: [0.035, 0.03], upright: true }, () => 1.29); return; }
    const car = new CarBody(b, c, { plan: { hw: 1.0, front: 2.42, rear: -2.4, lf: 0.36, lr: 0.2, nf: 3.2, nr: 3.4, tf: 0.02 }, sill: 0.4, top: [[2.42, 1.12], [2.2, 1.17], [1.7, 1.2], [1.0, 1.215], [-2.4, 1.23]], side: [[0.35, 0.04], [0.48, 0.008], [0.6, 0.022], [0.62, 0.034], [0.9, 0.012], [0.945, 0.009], [0.98, 0], [1.06, 0.004], [1.23, 0.026]], nose: [[0.35, 0.06], [0.46, 0], [0.95, 0], [1.08, 0.012], [1.17, 0.04]], tail: [[0.35, 0.06], [0.5, 0], [1.0, 0], [1.23, 0.012]], round: 0.055, crown: [[2.42, 0], [2.0, 0.045], [1.0, 0.05], [-2.4, 0]], axles: [-1.47, 1.56], r: 0.42, arch: 0.463, flare: 0.012, haunch: 0.01 });
    car.press(); const g = new CarCabin(b, c, { foot: [1.16, -2.36], roof: [0.6, -2.2], wb: 0.915, wr: 0.785, y: 1.92, round: 0.07, crown: 0.028, bow: [0.3, 0.13], corner: 3.4, bulge: 0.02, fall: [0.035, 0.03] }, (x, z) => car.over(x, z)); g.press();
    glaze(b, g, { side: [{ z: [0.96, -0.32] }, { z: [-0.39, -1.28] }, { z: [-1.36, -2.08] }], hi: 0.86, backLo: 0.12 }); roadWheels(b, 0.955, [-1.47, 1.56], 0.42, 0.28, 'turbine', 0xd3d7da, c);
    // The shield, nearly as tall as the bonnet: bright all round, with a lattice of fine bars inside.
    const w = 0.57, foot = 0.4, n = (x: number) => car.nose(x), edge = (y: number) => y > 0.72 ? w : foot + (w - foot) * (y - 0.5) / 0.22; panel(b, car.skin, 0, n(w), t => 0.5 + 0.22 * Math.max(0, (t * w - foot) / (w - foot)), flat(1.075), 0.006, GLOSS, { k: 'coat', nu: 14, nv: 3, range: R });
    for (let i = 0; i < 13; i++) { const y = 0.535 + i * 0.042; line(b, car.skin, [[0, y], [n(edge(y) - 0.02), y]], 0.009, 0.014, CHROME, { range: R, step: 0.12 }); } for (let i = 0; i < 8; i++) { const x = 0.037 + i * 0.07; line(b, car.skin, [[n(x), x > foot ? 0.52 + 0.22 * (x - foot) / (w - foot) : 0.52], [n(x), 1.06]], 0.006, 0.008, IRON, { range: R }); }
    line(b, car.skin, [[0, 0.488], [n(foot - 0.02), 0.488], [n(foot + 0.02), 0.51], [n(w), 0.73], [n(w), 1.05], [n(w - 0.04), 1.085], [0, 1.085]], 0.036, 0.028, CHROME, { range: R, step: 0.08 }); b.box(0.24, 0.085, 0.03, CHROME, 0, 0.82, 2.432, { r: 0.03 }); b.box(0.19, 0.05, 0.03, c, 0, 0.8375, 2.441, { r: 0.02, k: 'coat' });
    // A thin line of light under the bonnet, and the lamps themselves in tall blades down the corners.
    const h = lamps(b, car, 0.6, 1.98, [1.005, 1.03], [1.085, 1.105], 1, 0.05); h.bar(0.8, 0.02); h.bar(0.12, 0.01);
    { const a = n(0.76), e = n(0.9); panel(b, car.skin, a, e, flat(0.52), flat(0.965), 0.006, GLOSS, { ...GLOW, nu: 4, nv: 4, soft: 0.14 }); for (let i = 0; i < 4; i++) lens(b, car.skin, a + (e - a) * 0.14, a + (e - a) * 0.6, 0.56 + i * 0.095, 0.635 + i * 0.095, LAMP.bowl, 0.12); line(b, car.skin, [[a + (e - a) * 0.8, 0.55], [a + (e - a) * 0.8, 0.935]], 0.022, 0.014, LIGHT, { range: R }); }
    mouth(b, car, 0.68, 0.405, 0.465, SATIN, 0.012); tag(b, 0.475, 2.45);
    // Tail lamps as tall as the car, from the bumper to the roof.
    { const a = car.tail(0.955), e = car.tail(0.85), m = (a + e) / 2, ga = g.tail(0.885), ge = g.tail(0.79), gm = (ga + ge) / 2; panel(b, car.skin, a, e, flat(0.6), flat(1.215), 0.008, LAMP.stop, { nu: 3, nv: 5, soft: 0.05, range: R }); line(b, car.skin, [[m, 0.79], [m, 1.2]], 0.03, 0.014, LAMP.tail, { range: R }); lens(b, car.skin, a + 0.003, e - 0.003, 0.69, 0.765, LAMP.turn, 0.1); lens(b, car.skin, a + 0.003, e - 0.003, 0.615, 0.68, LAMP.back, 0.1);
      panel(b, g.skin, ga, ge, flat(0.0), flat(0.86), 0.01, LAMP.stop, { nu: 3, nv: 5, soft: 0.05, range: K }); line(b, g.skin, [[gm, 0.02], [gm, 0.82]], 0.026, 0.016, LAMP.tail, { range: K }); }
    strip(b, car, 0.8, 0.92, 0.026, 0.014, CHROME, -1); mouth(b, car, 0.7, 0.41, 0.52, GLOSS, 0.006, -1); for (const s of [-1, 1]) b.box(0.22, 0.07, 0.07, CHROME, s * 0.58, 0.41, -2.39, { r: 0.028 }); boards(b, 0.95, 0.34, 0.96, -0.9); flank(b, car, 0.445, 1.0, -0.94, 0.075, 0.012, GLOSS); flank(b, car, 0.5, 1.0, -0.94, 0.018, 0.016, CHROME);
    panel(b, car.skin, car.z(1.06), car.z(0.86), flat(0.9), flat(1.0), 0.004, GLOSS, { ...GLOW, soft: 0.2 }); for (let i = 0; i < 3; i++) flank(b, car, 0.925 + i * 0.03, 1.045, 0.875, 0.012, 0.012, CHROME);
    for (const s of [-1, 1]) { rod(b, [s * 0.7, 1.955, 0.3], [s * 0.7, 1.955, -1.95], 0.017, CHROME); for (const z of [0.3, -0.82, -1.95]) b.box(0.036, 0.09, 0.13, CHROME, s * 0.7, 1.875, z, { r: 0.015 }); }
    b.box(1.3, 0.03, 0.2, c, 0, 1.86, -2.27, { r: 0.014, rx: -0.08, k: 'coat' }); b.box(0.4, 0.018, 0.02, LAMP.stop, 0, 1.853, -2.372, { r: 0.006 }); tag(b, 0.78, -2.41);
    door(b, car, 0.8, -0.34, 0.48, { y: 1.05 }); rearDoor(b, car, -0.38, -1.34, 0.48, 1.055, CHROME, 0.46); lids(b, car, 2.28, 1.2, 0.11); wingMirrors(b, 0.93, 1.4, 0.92, c, 1.2);
  },

  /** Flat wings, round lamps and a wheel on the back: it would rather be on the hill. */
  drover(b: Builder, c: number) {
    const top = 0x1d1f23, car = new CarBody(b, c, { plan: { hw: 0.8, front: 1.96, rear: -1.96, lf: 0.09, lr: 0.06, nf: 3, nr: 3, tf: 0.1 }, sill: 0.56, top: [[1.96, 1.13], [1.6, 1.16], [0.78, 1.2], [-1.96, 1.2]], side: [[0.5, 0.02], [0.6, 0], [1.2, 0.004]], nose: [[0.5, 0.0], [0.7, 0], [1.13, 0.04]], tail: [[0.5, 0.02], [0.6, 0], [1.2, 0.004]], round: 0.03, crown: [[1.96, 0], [1.6, 0.03], [0.78, 0.04], [-1.96, 0]], axles: [-1.26, 1.34], r: 0.46, arch: 0.52, skirt: 0.04 });
    car.press(); const g = new CarCabin(b, top, { foot: [0.76, -1.94], roof: [0.52, -1.92], wb: 0.785, wr: 0.74, y: 1.92, round: 0.04, crown: 0.014, bow: [0.04, 0.03], corner: 3.2, bulge: 0.002, fall: [0.004, 0.004], sink: 0 }, (x, z) => car.over(x, z)); g.press();
    // The frame of the screen is painted, and so are the tops of the doors.
    const u = g.nose(0.72); for (const [a, e, k0, k1] of [[0, 1, 0, 0.1], [0, 1, 0.86, 0.955]] as [number, number, number, number][]) panel(b, g.skin, 0, g.nose(0.782) * (a + e), flat(k0), flat(k1), 0.012, c, { k: 'coat', nu: 6, nv: 2, range: K }); panel(b, g.skin, u, g.nose(0.783), flat(0.0), flat(0.955), 0.012, c, { k: 'coat', nu: 2, nv: 3, range: K }); panel(b, g.skin, 0, u, flat(0.1), flat(0.86), 0.009, 0x40555f, { to: 0x9ab6c0, nu: 6, nv: 3, soft: 0.05, range: K }); aboard(b, g, 0.0165, 0.86);
    pane(b, g, 0.6, -0.4, 0.08, 0.86); pane(b, g, -0.5, -1.12, 0.08, 0.86); pane(b, g, -1.24, -1.86, 0.08, 0.86); { const t = g.tail(0.66); panel(b, g.skin, t, 1, flat(0.1), flat(0.88), 0.008, 0x394c56, { to: 0x718c97, nu: 6, nv: 3, soft: 0.06, range: K }); }
    for (const z of [0.5, -0.45, -1.18]) line(b, g.lid, [[g.z(z), 0.02], [g.z(z), 0.98]], 0.012, 0.004, CUT, { k: 'plain', range: K });
    roadWheels(b, 0.955, [-1.26, 1.34], 0.46, 0.3, 'split', 0x1f2124, c);
    // Wings as flat as shelves, standing clear of the body on both axles.
    for (const [z, front] of [[1.34, true], [-1.26, false]] as [number, boolean][]) for (const s of [-1, 1]) {
      const over: P2[] = front ? [[0.62, 0.7], [0.585, 0.9], [0.45, 1.0], [-0.36, 1.015], [-0.6, 0.72]] : [[0.62, 0.72], [0.4, 1.005], [-0.4, 1.015], [-0.585, 0.93], [-0.63, 0.7]], under = over.map(([p, q], i): P2 => [p * (i === 0 || i === 4 ? 0.965 : 0.955), q - (i === 0 || i === 4 ? 0 : 0.034)]).reverse();
      b.fin([...over, ...under], 0.225, INK, s * 0.9, 0, z, { ry: -HALF });
      if (front) { b.box(0.15, 0.045, 0.03, LAMP.turn, s * 0.9, 0.81, z + 0.592, { r: 0.018 }); b.box(0.15, 0.016, 0.03, LIGHT, s * 0.9, 0.862, z + 0.585, { r: 0.007 }); }
    }
    for (const s of [-1, 1]) { b.box(0.13, 0.1, 1.3, INK, s * 0.86, 0.47, 0.04, { r: 0.035 }); b.box(0.09, 0.012, 1.1, STEEL, s * 0.875, 0.565, 0.04, { r: 0.005 }); for (const y of [0.74, 1.06]) for (const z of [0.66, -0.46]) b.box(0.035, 0.05, 0.13, c, s * 0.806, y, z - 0.03, { r: 0.012, k: 'coat' }); b.box(0.03, 0.1, 0.06, INK, s * 0.755, 1.07, 1.62, { r: 0.012 }); }
    // An upright face with a row of slots, and a lamp at each end of it.
    for (let i = 0; i < 4; i++) { const x = 0.052 + i * 0.104, a = car.nose(x - 0.031), e = car.nose(x + 0.031); panel(b, car.skin, a, e, flat(0.73), flat(1.05), 0.008, INK, { nu: 3, nv: 4, soft: 0.4, range: R }); panel(b, car.skin, a + 0.0012, e - 0.0012, flat(0.745), flat(1.035), 0.012, 0x08090b, { k: 'plain', nu: 3, nv: 4, soft: 0.4, range: R }); }
    for (const s of [-1, 1]) b.cyl(0.133, 0.133, 0.03, INK, s * 0.565, 0.91, 1.912, { rx: HALF, seg: 32 }); eye(b, car.skin, car.nose(0.565), 0.91, 0.112, R, undefined, CHROME);
    b.box(1.72, 0.2, 0.2, INK, 0, 0.46, 2.06, { r: 0.045 }); b.box(0.9, 0.05, 0.16, IRON, 0, 0.65, 2.06, { r: 0.02 }); for (const s of [-1, 1]) { b.cyl(0.055, 0.055, 0.03, CHROME, s * 0.62, 0.56, 2.15, { rx: HALF, seg: 22 }); b.sphere(0.047, LAMP.bowl, s * 0.62, 0.56, 2.178, { sz: 0.35, seg: 16, rings: 8 }); b.torus(0.042, 0.014, 0xb8492f, s * 0.36, 0.66, 2.16, { seg: 16, rings: 6 }); } tag(b, 0.6, 2.165);
    b.box(1.6, 0.17, 0.16, INK, 0, 0.47, -2.02, { r: 0.04 });
    for (const s of [-1, 1]) { const x = s * 0.7; b.box(0.19, 0.27, 0.06, INK, x, 0.86, -1.975, { r: 0.022 }); b.box(0.15, 0.09, 0.03, LAMP.tail, x, 1.02, -2.0, { r: 0.014 }); b.box(0.15, 0.06, 0.03, LAMP.stop, x, 0.95, -2.0, { r: 0.012 }); b.box(0.07, 0.05, 0.03, LAMP.turn, x + 0.04, 0.89, -2.0, { r: 0.01 }); b.box(0.07, 0.05, 0.03, LAMP.back, x - 0.04, 0.89, -2.0, { r: 0.01 }); }
    spare(b, 0, 1.25, -2.1, 0.39, 0x3a3d42); tag(b, 0.72, -1.985); b.box(0.2, 0.024, 0.04, LAMP.stop, 0, 1.6, -2.03, { r: 0.008 }); b.box(0.04, 0.12, 0.04, INK, 0, 1.5, -1.99, { r: 0.01 });
    door(b, car, 0.66, -0.42, 0.63, { y: 1.04, c: INK }); rearDoor(b, car, -0.46, -1.16, 0.63, 1.04, INK, 0.36); lids(b, car, 1.9, 0.82, 0.06); wingMirrors(b, 0.79, 1.36, 0.62, INK, 1.2);
  },

  /** Low and round behind, with a pair of bright eyes on its wings: the quick one. */
  falchion(b: Builder, c: number) {
    const car = new CarBody(b, c, { plan: { hw: 0.925, front: 2.16, rear: -2.18, lf: 0.8, lr: 0.62, nf: 2.5, nr: 2.7, tf: 0.05, tr: 0 }, sill: 0.2, top: [[2.16, 0.5], [2.02, 0.605], [1.75, 0.725], [1.4, 0.79], [1.05, 0.795], [0.6, 0.79], [0, 0.805], [-0.6, 0.845], [-1.15, 0.88], [-1.65, 0.845], [-2.0, 0.755], [-2.18, 0.68]],
      side: [[0.15, 0.05], [0.24, 0.02], [0.34, 0.03], [0.46, 0.008], [0.6, 0], [0.72, 0.014], [0.88, 0.07]], nose: [[0.15, 0.07], [0.24, 0.0], [0.36, 0.0], [0.48, 0.03], [0.6, 0.09]], tail: [[0.15, 0.1], [0.28, 0.03], [0.42, 0.0], [0.58, 0.0], [0.74, 0.03]], round: 0.11, crown: [[2.16, 0], [1.75, -0.012], [1.2, -0.012], [0.8, 0.035], [-1, 0.05], [-1.7, 0.02], [-2.18, 0]], axles: [-1.18, 1.26], r: 0.345, arch: 0.38, flare: 0.012, haunch: 0.045 });
    car.press(); const g = new CarCabin(b, c, { foot: [0.96, -1.86], roof: [0.16, -0.72], wb: 0.765, wr: 0.555, y: 1.245, round: 0.09, crown: 0.008, bow: [0.3, 0.3], corner: 2.8, fall: [0.05, 0.07] }, (x, z) => car.over(x, z)); g.press();
    glaze(b, g, { side: [{ z: [0.72, -0.4] }, { z: [-0.46, -1.2], hi: [0.82, 0.4] }], hi: 0.82, trim: GLOSS, backLo: 0.2 }); roadWheels(b, 0.885, [-1.18, 1.26], 0.345, 0.25, 'arms', SATIN, c);
    // Upright oval lamps lying back on the wings, four small lights in each.
    { const x = 0.665, y = 0.62, oval = (w: number, h: number, out: number, color: number, k?: 'coat') => { const arc = (t: number) => h * Math.sqrt(Math.max(0.004, 1 - (2 * t - 1) ** 2)); panel(b, car.skin, car.nose(x - w), car.nose(x + w), t => y - arc(t), t => y + arc(t), out, color, { k, fine: 18, deep: 0.012, range: R }); };
      oval(0.128, 0.112, 0.004, GLOSS, 'coat'); oval(0.114, 0.099, 0.011, LAMP.bowl); for (const [dx, dy] of [[-0.044, 0.036], [0.044, 0.036], [-0.044, -0.036], [0.044, -0.036]]) eye(b, car.skin, car.nose(x + dx), y + dy, 0.033, R, LIGHT, null); }
    // Three intakes across the chin, with a slim light over the outer two.
    mouth(b, car, 0.42, 0.25, 0.345, GLOSS, 0.005, 1, 0.14); for (const y of [0.28, 0.315]) strip(b, car, 0.4, y, 0.01, 0.01, 0x4a4e54); panel(b, car.skin, car.nose(0.49), car.nose(0.8), flat(0.25), flat(0.37), 0.005, GLOSS, { ...GLOW, nu: 6, nv: 3, soft: 0.16 }); lens(b, car.skin, car.nose(0.5), car.nose(0.79), 0.392, 0.418, LAMP.turn, 0.3); strip(b, car, 0.78, 0.215, 0.022, 0.03, GLOSS); b.box(0.075, 0.02, 0.05, CHROME, 0, 0.535, 2.08, { r: 0.01, rx: 0.9 });
    lids(b, car, 1.96, 1.0, 0.32); tag(b, 0.33, 2.172);
    // One unbroken line of light across the tail, vents over it, and the pipes in a dark tray.
    const t0 = car.z(-1.98); panel(b, car.skin, t0, 1, t => 0.6 + 0.01 * t, t => 0.672 + 0.008 * t, 0.006, LAMP.stop, { nu: 16, nv: 3, soft: 0.05, range: R }); line(b, car.skin, [[t0 + 0.012, 0.642], [car.tail(0.45), 0.65], [1, 0.652]], 0.022, 0.014, LAMP.tail, { range: R, step: 0.1 }); lens(b, car.skin, car.tail(0.8), car.tail(0.66), 0.575, 0.597, LAMP.turn, 0.2); lens(b, car.skin, car.tail(0.64), car.tail(0.56), 0.575, 0.597, LAMP.back, 0.2);
    for (let i = 0; i < 9; i++) line(b, car.lid, [[car.z(-1.93), 0.36 + i * 0.075], [car.z(-2.07), 0.36 + i * 0.075]], 0.02, 0.006, GLOSS, { ...GLOW, range: K }); mouth(b, car, 0.6, 0.235, 0.36, GLOSS, 0.006, -1, 0.14); for (const s of [-1, 1]) for (const x of [0.2, 0.31]) { b.cyl(0.046, 0.046, 0.09, CHROME, s * x, 0.29, -2.12, { rx: -HALF, seg: 20 }); b.cyl(0.036, 0.036, 0.01, 0x0b0c0e, s * x, 0.29, -2.205, { rx: -HALF, seg: 18 }); } tag(b, 0.51, -2.195);
    for (let i = 0; i < 3; i++) panel(b, car.skin, car.tail(0.84) - 0.004, car.tail(0.75), flat(0.4 + i * 0.045), flat(0.425 + i * 0.045), 0.004, GLOSS, { ...GLOW, nu: 3, soft: 0.3 });
    door(b, car, 0.64, -0.5, 0.3, { y: 0.675, c, flush: true }); flank(b, car, 0.245, 0.82, -0.74, 0.05, 0.016, GLOSS); wingMirrors(b, 0.74, 0.925, 0.58, c, 0.95);
  },

  /** Seven seats and a wide, scaled grille: the big one for the whole family. */
  halcyon(b: Builder, c: number) {
    const car = new CarBody(b, c, { plan: { hw: 0.97, front: 2.33, rear: -2.31, lf: 0.46, lr: 0.32, nf: 3, nr: 3.2, tf: 0.03 }, sill: 0.33, top: [[2.33, 0.98], [2.12, 1.05], [1.6, 1.105], [1.0, 1.125], [-1.2, 1.145], [-2.31, 1.155]], side: [[0.28, 0.05], [0.42, 0.012], [0.52, 0.024], [0.545, 0.04], [0.8, 0.014], [0.845, 0.01], [0.885, 0.0], [0.94, 0.005], [1.15, 0.034]], nose: [[0.28, 0.08], [0.4, 0.01], [0.6, 0], [0.86, 0.01], [1.02, 0.06]], tail: [[0.28, 0.07], [0.42, 0], [0.8, 0], [0.98, 0.012], [1.15, 0.03]], round: 0.075, crown: [[2.33, 0], [1.9, 0.05], [1, 0.055], [-2.31, 0]], axles: [-1.38, 1.44], r: 0.38, arch: 0.418, flare: 0.012, haunch: 0.014 });
    car.press(); const g = new CarCabin(b, c, { foot: [1.14, -2.23], roof: [0.42, -1.9], wb: 0.875, wr: 0.735, y: 1.75, round: 0.08, crown: 0.03, bow: [0.36, 0.22], corner: 3.2, bulge: 0.026, fall: [0.045, 0.04] }, (x, z) => car.over(x, z)); g.press();
    glaze(b, g, { side: [{ z: [0.92, -0.33] }, { z: [-0.4, -1.22] }, { z: [-1.29, -1.96], hi: [0.85, 0.76] }], backLo: 0.12 }); roadWheels(b, 0.925, [-1.38, 1.44], 0.38, 0.26, 'fan', 0xc9ced1, c);
    // The grille widens as it rises, with rows of bright scales; a wing of chrome carries it out under the lamps.
    const n = (x: number) => car.nose(x), lo = 0.47, hi = 0.925, half = (y: number) => 0.46 + 0.17 * (y - lo) / (hi - lo); panel(b, car.skin, 0, n(0.63), t => lo + (hi - lo) * Math.max(0, (t * 0.63 - 0.46) / 0.17), flat(hi), 0.006, GLOSS, { k: 'coat', nu: 14, nv: 3, range: R });
    for (let i = 0; i < 6; i++) { const y = lo + 0.045 + i * 0.072, off = i % 2 ? 0.045 : 0; for (let x = off; x < half(y) - 0.045; x += 0.09) panel(b, car.skin, n(Math.max(0, x - 0.034)), n(x + 0.034), t => y - 0.004 + 0.016 * Math.abs((x < 0.01 ? t / 2 + 0.5 : t) - 0.5) * 2, t => y + 0.018 + 0.016 * Math.abs((x < 0.01 ? t / 2 + 0.5 : t) - 0.5) * 2, 0.014, i > 3 ? 0xd8dcde : SATIN, { k: 'chrome', nu: 4, nv: 2, range: R }); }
    line(b, car.skin, [[0, lo - 0.008], [n(0.455), lo - 0.008], [n(0.545), 0.69], [n(0.635), hi - 0.02], [n(0.6), hi + 0.012], [0, hi + 0.018]], 0.026, 0.022, CHROME, { range: R, step: 0.07 });
    const h = lamps(b, car, 0.655, 1.86, [0.862, 0.915], [0.93, 0.985], 1, 0.07); h.bar(0.8, 0.018); h.eye(0.2, 0.42, 0.022); h.eye(0.42, 0.42, 0.022); h.eye(0.64, 0.42, 0.022); { const a = n(0.7), e = n(0.89); panel(b, car.skin, a, e, flat(0.56), flat(0.8), 0.006, GLOSS, { ...GLOW, nu: 5, nv: 4, soft: 0.14 }); for (const y of [0.62, 0.74]) lens(b, car.skin, a + (e - a) * 0.14, a + (e - a) * 0.62, y - 0.042, y + 0.042, LAMP.bowl, 0.2); for (let i = 0; i < 3; i++) line(b, car.skin, [[a + (e - a) * 0.7, 0.6 + i * 0.07], [a + (e - a) * 0.92, 0.625 + i * 0.07]], 0.016, 0.014, LIGHT, { range: R }); }
    panel(b, car.skin, 0, n(0.7), flat(0.35), flat(0.42), 0.006, GLOSS, { ...GLOW, nu: 8, soft: 0.16 }); strip(b, car, 0.84, 0.335, 0.026, 0.02, SATIN); tag(b, 0.415, 2.345); b.fin([[-0.075, 0.03], [0, -0.05], [0.075, 0.03], [0.03, 0.03], [0, -0.004], [-0.03, 0.03]], 0.014, CHROME, 0, 0.71, 2.345);
    // Light from flank to flank at the back, with the lamps hooked down at each end.
    const t0 = car.z(-2.0), t1 = car.tail(0.52); panel(b, car.skin, t0, t1, t => 0.83 - 0.02 * t, t => 0.965, 0.007, LAMP.stop, { nu: 10, nv: 3, soft: 0.1, range: R }); line(b, car.skin, [[t0 + 0.012, 0.93], [t1 - 0.01, 0.935]], 0.024, 0.014, LAMP.tail, { range: R, step: 0.08 }); lens(b, car.skin, car.tail(0.8), car.tail(0.67), 0.832, 0.88, LAMP.turn, 0.12); lens(b, car.skin, car.tail(0.655), car.tail(0.55), 0.832, 0.88, LAMP.back, 0.12); panel(b, car.skin, t1, 1, flat(0.905), flat(0.96), 0.007, LAMP.tail, { nu: 8, nv: 2, range: R }); strip(b, car, 0.51, 0.875, 0.022, 0.014, CHROME, -1);
    mouth(b, car, 0.72, 0.34, 0.47, GLOSS, 0.006, -1); for (const s of [-1, 1]) { b.box(0.24, 0.065, 0.06, CHROME, s * 0.56, 0.355, -2.29, { r: 0.028 }); rod(b, [s * 0.64, 1.785, 0.14], [s * 0.64, 1.785, -1.68], 0.016, SATIN); for (const z of [0.14, -0.78, -1.68]) b.box(0.034, 0.08, 0.12, SATIN, s * 0.64, 1.71, z, { r: 0.014 }); } tag(b, 0.69, -2.325);
    flank(b, car, 0.372, 0.94, -0.88, 0.085, 0.012, GLOSS); flank(b, car, 0.43, 0.94, -0.88, 0.02, 0.016, CHROME); b.box(1.2, 0.028, 0.18, c, 0, 1.685, -1.96, { r: 0.013, rx: -0.1, k: 'coat' }); b.box(0.36, 0.016, 0.02, LAMP.stop, 0, 1.683, -2.052, { r: 0.006 });
    door(b, car, 0.78, -0.35, 0.4, { y: 0.985 }); rearDoor(b, car, -0.38, -1.28, 0.4, 0.99, CHROME, 0.46); lids(b, car, 2.16, 1.18, 0.12); wingMirrors(b, 0.88, 1.29, 0.84, c, 1.1);
  },

  /** A long bonnet, narrow eyes and a bright wing under the grille: small, and dressed for the evening. */
  larkspur(b: Builder, c: number) {
    const car = new CarBody(b, c, { plan: { hw: 0.92, front: 2.16, rear: -2.14, lf: 0.62, lr: 0.46, nf: 2.8, nr: 3, tf: 0.05, tr: 0.02 }, sill: 0.3, top: [[2.16, 0.83], [1.95, 0.915], [1.5, 0.99], [1.0, 1.02], [0, 1.045], [-1.2, 1.07], [-2.14, 1.075]], side: [[0.25, 0.05], [0.36, 0.014], [0.45, 0.03], [0.475, 0.048], [0.68, 0.026], [0.79, 0.011], [0.83, 0.0], [0.9, 0.006], [1.07, 0.045]], nose: [[0.25, 0.09], [0.36, 0.015], [0.5, 0], [0.7, 0.015], [0.88, 0.09]], tail: [[0.25, 0.09], [0.4, 0.01], [0.6, 0], [0.82, 0.012], [1.07, 0.05]], round: 0.085, crown: [[2.16, 0], [1.7, 0.05], [1, 0.06], [-2.14, 0.01]], axles: [-1.27, 1.34], r: 0.358, arch: 0.392, flare: 0.012, haunch: 0.022 });
    car.press(); const g = new CarCabin(b, c, { foot: [1.06, -2.0], roof: [0.2, -1.42], wb: 0.825, wr: 0.645, y: 1.6, round: 0.09, crown: 0.034, bow: [0.42, 0.32], corner: 2.9, bulge: 0.026, fall: [0.05, 0.05] }, (x, z) => car.over(x, z)); g.press();
    glaze(b, g, { side: [{ z: [0.84, -0.33] }, { z: [-0.4, -1.1] }, { z: [-1.17, -1.62], hi: [0.85, 0.6], lo: [0.07, 0.2] }], backLo: 0.14 }); roadWheels(b, 0.875, [-1.27, 1.34], 0.358, 0.24, 'arms', STEEL, c); cladding(b, car, IRON, 0.055, 0.022); flank(b, car, 0.34, 0.9, -0.83, 0.1, 0.02, IRON);
    // Five-sided grille of fine mesh; the bright wing beneath it sweeps up into the lamps.
    const n = (x: number) => car.nose(x), hi = 0.785; panel(b, car.skin, 0, n(0.52), t => 0.44 + 0.24 * Math.max(0, (t * 0.52 - 0.3) / 0.22) ** 0.9, t => hi - 0.012 * t, 0.006, GLOSS, { k: 'coat', nu: 14, nv: 4, range: R });
    for (let i = 0; i < 6; i++) { const y = 0.49 + i * 0.05, w = y < 0.68 ? 0.3 + 0.22 * ((y - 0.44) / 0.24) : 0.51; for (let x = (i % 2) * 0.03; x < w - 0.04; x += 0.06) panel(b, car.skin, n(Math.max(0, x - 0.017)), n(x + 0.017), flat(y - 0.007), flat(y + 0.007), 0.01, 0x7a8086, { k: 'chrome', nu: 2, nv: 2, range: R }); }
    line(b, car.skin, [[0, 0.428], [n(0.29), 0.432], [n(0.42), 0.56], [n(0.53), 0.688], [n(0.66), 0.7], [n(0.8), 0.715]], 0.034, 0.026, CHROME, { range: R, step: 0.05 }); b.fin([[-0.07, 0.03], [0, -0.035], [0.07, 0.03], [0, 0.004]], 0.014, CHROME, 0, 0.655, 2.155);
    const h = lamps(b, car, 0.535, 1.68, [0.715, 0.775], [0.78, 0.862], 1, 0.09); h.bar(0.1, 0.014); h.bar(0.92, 0.01); h.eye(0.24, 0.52, 0.026); h.eye(0.5, 0.52, 0.026);
    panel(b, car.skin, 0, n(0.66), flat(0.315), flat(0.385), 0.006, GLOSS, { ...GLOW, nu: 8, soft: 0.16 }); panel(b, car.skin, n(0.62), n(0.82), flat(0.43), flat(0.49), 0.005, GLOSS, { ...GLOW, nu: 5, soft: 0.2 }); girdle(b, car, 0.285, 1.8, 0.05, 0.02, IRON); tag(b, 0.415, 2.175);
    const q = lamps(b, car, 0.5, -1.88, [0.8, 0.83], [0.905, 0.925], -1, 0.16); q.bar(0.7, 0.018); for (const t of [0.3, 0.62]) { const a = car.z(-1.88), e = car.tail(0.5), at = a + (e - a) * (0.05 + 0.63 * t); eye(b, car.skin, at, 0.855, 0.03, R, LAMP.tail, null); }
    strip(b, car, 0.47, 0.865, 0.02, 0.012, CHROME, -1); panel(b, car.skin, car.tail(0.84), 1, flat(0.3), flat(0.46), 0.008, IRON, { nu: 8, nv: 3, soft: 0.12, range: R }); for (const s of [-1, 1]) { b.cyl(0.052, 0.052, 0.09, CHROME, s * 0.6, 0.35, -2.05, { rx: -HALF, seg: 20 }); b.cyl(0.041, 0.041, 0.01, 0x0b0c0e, s * 0.6, 0.35, -2.135, { rx: -HALF, seg: 18 }); } tag(b, 0.68, -2.155);
    b.box(1.06, 0.026, 0.18, c, 0, 1.525, -1.5, { r: 0.012, rx: -0.14, k: 'coat' }); b.box(0.32, 0.015, 0.02, LAMP.stop, 0, 1.517, -1.592, { r: 0.006 });
    door(b, car, 0.72, -0.35, 0.4, { y: 0.9, c }); rearDoor(b, car, -0.38, -1.18, 0.4, 0.915, c, 0.4); lids(b, car, 1.96, 1.1, 0.13); wingMirrors(b, 0.83, 1.17, 0.76, c, 1.0);
  },
};

// The big vehicles: lorries, buses and the fire engine. Each is pressed from the same kind of skin as the cars, so its
// glass, lamps, doors and trim are let into the bodywork and follow every curve of it.

import * as THREE from 'three';
import { Builder, LAMP, shade } from './builder';
import { CarBody, CarCabin, GLOSS, line, panel, roadWheels, tag, type P2, type Skin } from './car-body';
import { lamps, rod } from './car-bodies';

const CHROME = 0xd8d1be, INK = 0x23252b, IRON = 0x2b2e33, CREAM = 0xf6ecd6, ALLOY = 0xc3c8cb, TAN = 0x99563c, CUT = 0x0c0d10;
const R: P2 = [0.3, 9], K: P2 = [0, 1], HALF = Math.PI / 2, flat = (v: number) => () => v;
const COAT = { k: 'coat' as const };
type V3 = [number, number, number];

/** Clear or shaded glass in a polished surround, flush with the metal. */
function glass(b: Builder, f: Skin, a: number, c: number, k0: number, k1: number, o: { one?: true | -1; range?: P2; soft?: number; low?: number; high?: number } = {}) {
  const { one, range = K, soft = 0.08, low = 0x2c3c46, high = 0x7f9ba7 } = o;
  panel(b, f, a, c, flat(k0), flat(k1), 0.02, low, { to: high, nu: 5, nv: 3, soft, range, one });
}
const black = (b: Builder, f: Skin, a: number, c: number, k0: number, k1: number, range = K, one?: true | -1, soft = 0) => panel(b, f, a, c, flat(k0), flat(k1), 0.011, GLOSS, { ...COAT, nu: 14, nv: 5, soft, range, one });

/** Tail lamps one above the other in a dark surround: brake and tail, indicator, and white for going backwards. */
function tower(b: Builder, f: Skin, a: number, c: number, y0: number, y1: number) {
  panel(b, f, a, c, flat(y0), flat(y1), 0.009, GLOSS, { ...COAT, nu: 6, nv: 3, soft: 0.12, range: R }); const w = c - a, h = y1 - y0;
  for (const [k0, k1, color] of [[0.70, 0.95, LAMP.stop], [0.49, 0.67, LAMP.tail], [0.27, 0.46, LAMP.turn], [0.05, 0.24, LAMP.back]]) panel(b, f, a + w * 0.14, c - w * 0.14, flat(y0 + h * k0), flat(y0 + h * k1), 0.014, color, { nu: 3, nv: 3, soft: 0.16, range: R });
}
/** The same, lying in the bumper of a lorry. */
function bank(b: Builder, x: number, y: number, z: number, w = 0.46, h = 0.13) {
  for (const s of [-1, 1]) {
    b.box(w, h, 0.07, INK, s * x, y - h / 2, z, { r: 0.02 }); let at = -w / 2 + 0.02;
    for (const [part, color] of [[0.34, LAMP.stop], [0.27, LAMP.tail], [0.2, LAMP.turn], [0.19, LAMP.back]]) { const l = (w - 0.04) * part; b.box(l - 0.008, h - 0.036, 0.03, color, s * (x - at - l / 2), y - h / 2 + 0.018, z - 0.03, { r: 0.01 }); at += l; }
  }
}
/** A guard over a wheel: a band bent round it, with a flap behind. */
function guard(b: Builder, x: number, z: number, r: number, wide: number, a0 = 0.12, a1 = Math.PI - 0.12, color = INK) {
  const n = 14, out: P2[] = [], back: P2[] = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; out.push([Math.cos(a) * r, Math.sin(a) * r]); back.unshift([Math.cos(a) * (r - 0.025), Math.sin(a) * (r - 0.025)]); }
  for (const s of [-1, 1]) b.fin([...out, ...back], wide, color, s * x, 0.42, z, { ry: -HALF });
}
/** Mirrors for someone who has a long vehicle behind them: a tall glass over a wide one, on two arms. */
function arms(b: Builder, x: number, y: number, z: number, c: number) {
  for (const s of [-1, 1]) {
    for (const u of [0.06, 0.4]) rod(b, [s * (x - 0.05), y + u, z - 0.1], [s * (x + 0.12), y + u, z + 0.05], 0.015, INK);
    b.box(0.17, 0.5, 0.1, c, s * (x + 0.13), y - 0.02, z + 0.07, { r: 0.045 }); b.box(0.172, 0.13, 0.102, GLOSS, s * (x + 0.13), y - 0.022, z + 0.07, { r: 0.045, k: 'coat' });
    b.box(0.135, 0.28, 0.01, 0xbad5db, s * (x + 0.13), y + 0.17, z + 0.017, { r: 0.004, k: 'chrome' }); b.box(0.135, 0.12, 0.01, 0xbad5db, s * (x + 0.13), y + 0.02, z + 0.017, { r: 0.004, k: 'chrome' });
  }
}
/** Blades parked along the foot of the screen, lying on the glass. */
function wipers(b: Builder, f: Skin, a: number, c: number, k0: number, k1: number) {
  line(b, f, [[a, k0], [(a + c) / 2, (k0 + k1) / 2], [c, k1]], 0.022, 0.036, INK, { range: K }); line(b, f, [[a + 0.01, k0 + 0.035], [(a + c) / 2, (k0 + k1) / 2 + 0.025]], 0.012, 0.027, INK, { range: K });
}
const slats = (b: Builder, f: Skin, u: number, y0: number, y1: number, n: number, color: number, wide = 0.018) => { for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * (i + 0.5) / n; line(b, f, [[0, y], [u, y]], wide, 0.016, color, { range: R, step: 0.12 }); } };

/** The face of a cab-over: a tall dark grille with a bright brow, lamps let into the corners of the bumper and a step to climb by. */
function face(b: Builder, car: CarBody, c: number, y0: number, y1: number, brow: number, wrap: number, low = 0.36) {
  const n = (x: number) => car.nose(x), hw = car.o.plan.hw;
  panel(b, car.skin, 0, n(hw * 0.66), flat(y0), flat(y1), 0.006, GLOSS, { ...COAT, nu: 8, nv: 3, soft: 0.1, range: R }); slats(b, car.skin, n(hw * 0.61), y0 + 0.03, y1 - 0.03, 5, 0x5a6066, 0.026);
  line(b, car.skin, [[0, brow], [n(hw * 0.66), brow]], 0.045, 0.018, CHROME, { range: R, step: 0.1 }); 
  // A round badge on the brow, a clean number plate, and lamps with their running light along the top.
  const m = car.skin(0, brow, new THREE.Vector3()); b.cyl(0.075, 0.075, 0.03, CHROME, 0, brow, m.z + 0.005, { rx: HALF, seg: 26 }); b.cyl(0.056, 0.056, 0.036, c, 0, brow, m.z + 0.004, { rx: HALF, seg: 26 });
  const h = lamps(b, car, hw * 0.52, wrap, [low + 0.24, low + 0.26], [low + 0.45, low + 0.47], 1, 0.12); h.bar(0.86, 0.024); h.eye(0.24, 0.46, 0.062); h.eye(0.52, 0.46, 0.052);
}
const cut = (b: Builder, car: CarBody, pts: P2[][]) => { for (const l of pts) line(b, car.skin, l.map(([z, y]) => [car.z(z), y] as P2), 0.01, 0.0032, CUT, { k: 'plain', range: [car.o.sill, 9] }); };
const pull = (b: Builder, car: CarBody, z: number, y: number, c = CHROME) => { panel(b, car.skin, car.z(z + 0.12), car.z(z - 0.12), flat(y - 0.035), flat(y + 0.03), 0.002, 0x15171b, { k: 'plain', nu: 3, nv: 2, soft: 0.3, deep: 0.004, range: R }); line(b, car.skin, [[car.z(z + 0.13), y], [car.z(z - 0.13), y]], 0.03, 0.03, c, { range: R }); };

const REAR = [-2.79, -1.89], FRONT = 2.55;
/** The lorry's cab, frame and wheels. What it carries starts at z = 1.4. */
function tractor(b: Builder, c: number) {
  const car = new CarBody(b, c, { plan: { hw: 1.09, front: 3.3, rear: 1.5, lf: 0.34, lr: 0.08, nf: 3, nr: 4 }, sill: 0.46, top: [[3.3, 1.4], [1.5, 1.4]], side: [[0.46, 0.03], [0.6, 0], [1.4, 0.006]], nose: [[0.46, 0.05], [0.58, 0], [0.86, 0], [1.4, 0.05]], tail: [[0.46, 0], [1.4, 0]], round: 0.012, crown: [[3.3, 0], [1.5, 0]], axles: [FRONT], r: 0.42, arch: 0.5, flare: 0.012, skirt: 0.1 }); car.press(IRON);
  const g = new CarCabin(b, c, { foot: [3.25, 1.5], roof: [3.02, 1.56], wb: 1.084, wr: 1.0, y: 2.4, round: 0.1, crown: 0.07, bow: [0.34, 0.08], corner: 3, bulge: 0.016, fall: [0.05, 0.02], sink: 0.006 }, () => 1.4); g.press();
  // One deep curved screen, and a side window that dips towards the mirror.
  const e = g.nose(1.0); black(b, g.skin, 0, e, 0.01, 0.86); glass(b, g.skin, 0, e - 0.014, 0.05, 0.8, { soft: 0.05, low: 0x33454f, high: 0x9db8c2 });
  black(b, g.skin, g.z(2.98), g.z(1.9), 0.0, 0.83, K, undefined, 0.06); glass(b, g.skin, g.z(2.93), g.z(1.96), 0.05, 0.78, { soft: 0.1 }); wipers(b, g.skin, 0.02, g.nose(0.72), 0.03, 0.08);
  line(b, g.skin, [[0, 0.885], [g.nose(0.96), 0.885], [g.z(3.0), 0.87]], 0.1, 0.07, GLOSS, { ...COAT, range: K, step: 0.08 }); // the visor
  face(b, car, c, 0.88, 1.17, 1.265, 3.1); panel(b, car.skin, 0, car.nose(0.54), flat(0.5), flat(0.7), 0.004, IRON, { nu: 6, nv: 3, soft: 0.1, range: R }); slats(b, car.skin, car.nose(0.5), 0.72, 0.83, 2, c, 0.03); const p = car.skin(0, 0.6, new THREE.Vector3()); tag(b, 0.665, p.z + 0.018);
  panel(b, car.skin, 0, car.z(3.06), flat(0.46), flat(0.5), 0.01, IRON, { nu: 8, range: R });
  cut(b, car, [[[2.96, 1.39], [2.96, 1.05]], [[1.86, 1.39], [1.86, 0.98], [2.0, 0.9]]]); pull(b, car, 2.02, 1.27); arms(b, 1.06, 1.5, 2.96, c);
  roadWheels(b, 1.1, [REAR[0], REAR[1], FRONT], 0.42, 0.3, 'steel', 0xd3d6d6, c);
  for (const s of [-1, 1]) {
    for (const [y, x] of [[0.3, 1.0], [0.56, 1.03]]) { b.box(0.2, 0.045, 0.44, IRON, s * x, y, 1.74, { r: 0.016 }); b.box(0.15, 0.006, 0.38, ALLOY, s * x, y + 0.045, 1.74, { k: 'chrome' }); } b.box(0.12, 0.34, 0.5, IRON, s * 0.94, 0.3, 1.74, { r: 0.02 });
    // Tank and lockers between the axles, behind a guard of two rails.
    b.box(0.42, 0.44, 0.96, ALLOY, s * 0.82, 0.36, 0.66, { r: 0.09, k: 'chrome' }); for (const z of [0.36, 0.96]) b.box(0.43, 0.45, 0.045, INK, s * 0.82, 0.355, z, { r: 0.09 }); b.cyl(0.05, 0.05, 0.05, INK, s * 0.93, 0.79, 0.66, { seg: 14 }); b.box(0.42, 0.4, 0.62, IRON, s * 0.82, 0.38, -0.36, { r: 0.04 }); b.box(0.02, 0.03, 0.16, CHROME, s * 1.035, 0.62, -0.36, { r: 0.008 });
    for (const y of [0.42, 0.66]) b.box(0.035, 0.09, 2.2, ALLOY, s * 1.09, y, 0.16, { r: 0.014, k: 'chrome' }); for (const z of [-0.8, 1.1]) b.box(0.05, 0.5, 0.05, IRON, s * 1.06, 0.36, z, { r: 0.012 });
    for (const z of [0.9, -0.55]) b.box(0.018, 0.035, 0.1, LAMP.turn, s * 1.112, 0.688, z, { r: 0.008 });
    b.box(0.3, 0.36, 0.02, INK, s * 0.96, 0.16, -3.32);
  }
  guard(b, 0.96, REAR[0], 0.49, 0.32, 0.5, Math.PI - 0.05); guard(b, 0.96, REAR[1], 0.49, 0.32, 0.05, Math.PI - 0.5);
  for (const s of [-1, 1]) b.box(0.09, 0.2, 6.1, IRON, s * 0.42, 0.56, -0.4, { r: 0.01 }); for (const z of [1.2, 0.2, -1.0, -2.34, -3.3]) b.box(0.84, 0.14, 0.08, IRON, 0, 0.58, z); b.cyl(0.05, 0.05, 2.6, IRON, 0, 0.5, -0.6 - 1.3, { rx: HALF, seg: 10 });
  b.box(2.2, 0.17, 0.09, IRON, 0, 0.46, -3.38, { r: 0.03 }); bank(b, 0.8, 0.61, -3.43); tag(b, 0.62, -3.44);
  b.cyl(0.05, 0.05, 1.5, CHROME, -0.9, 0.9, 1.44, { seg: 14 }); b.cyl(0.075, 0.075, 0.8, ALLOY, -0.9, 1.1, 1.44, { seg: 14 }); return g;
}
/** A lorry with a smooth insulated box, framed in alloy, and a fairing that lifts the wind over it. */
export function truckBody(b: Builder, c: number) {
  tractor(b, c); const y0 = 0.86, y1 = 3.12, z0 = -3.38, z1 = 1.38, w = 1.13, dark = shade(c, -0.28), len = z1 - z0, zc = (z0 + z1) / 2, panelC = 0xf2efe6;
  b.box(2 * w - 0.03, y1 - y0 - 0.02, len - 0.03, panelC, 0, y0 + 0.01, zc, { r: 0.02 }); b.box(2 * w, 0.1, len, ALLOY, 0, y0 - 0.02, zc, { r: 0.016, k: 'chrome' });
  // Alloy corners and rails, riveted.
  for (const s of [-1, 1]) { b.box(0.07, 0.07, len, ALLOY, s * (w - 0.03), y1 - 0.06, zc, { r: 0.022, k: 'chrome' }); for (const z of [z0 + 0.03, z1 - 0.03]) b.box(0.07, y1 - y0, 0.07, ALLOY, s * (w - 0.03), y0, z, { r: 0.022, k: 'chrome' }); } for (const z of [z0 + 0.03, z1 - 0.03]) b.box(2 * w - 0.06, 0.07, 0.07, ALLOY, 0, y1 - 0.06, z, { r: 0.022, k: 'chrome' });
  // The fairing, in one piece with the cab.
  const d = new CarCabin(b, c, { foot: [2.92, 1.5], roof: [2.0, 1.5], wb: 0.93, wr: 0.9, y: 3.0, round: 0.09, crown: 0.04, bow: [0.4, 0.04], corner: 2.8, bulge: 0.05, fall: [0.05, 0], sink: 0 }, () => 2.4); d.press(); line(b, d.skin, [[0, 0.16], [d.nose(0.72), 0.16]], 0.16, 0.012, GLOSS, { ...COAT, range: K, step: 0.1 });
  for (const s of [-1, 1]) {
    // A sweep of the maker's colour with a slim second line, and a round mark.
    const X = s * (w - 0.004); b.fin([[z0 + 0.09, 0.06], [z1 - 0.09, 0.06], [z1 - 0.09, 1.02], [z1 - 0.9, 0.92], [z1 - 2.0, 0.66], [z1 - 3.1, 0.38], [z0 + 0.09, 0.26]], 0.016, c, X, y0 + 0.08, 0, { ry: -HALF, k: 'coat' }); b.fin([[z0 + 0.09, 0.32], [z1 - 3.1, 0.44], [z1 - 2.0, 0.72], [z1 - 0.9, 0.98], [z1 - 0.09, 1.08], [z1 - 0.09, 1.16], [z1 - 0.9, 1.05], [z1 - 2.0, 0.78], [z1 - 3.1, 0.485], [z0 + 0.09, 0.35]], 0.016, dark, X, y0 + 0.08, 0, { ry: -HALF, k: 'coat' });
    b.cyl(0.36, 0.36, 0.02, c, s * (w - 0.002), 2.32, -1.7, { rz: HALF, seg: 40, k: 'coat' }); b.cyl(0.3, 0.3, 0.026, panelC, s * (w - 0.002), 2.32, -1.7, { rz: HALF, seg: 40 }); for (const a of [0, 1, 2]) b.box(0.03, 0.4, 0.075, a ? c : dark, s * (w - 0.004), 2.12, -1.7, { rx: a * Math.PI / 3, r: 0.01, k: 'coat' });
    for (let i = 0; i < 5; i++) b.box(0.012, 0.045, 0.16, i % 2 ? 0xf3e2b0 : 0xe9c65a, s * (w + 0.002), y0 + 0.01, z0 + 0.4 + i * 0.95, { r: 0.004 });
    // Barn doors at the back: a seal round each, two bolts with their handles, and three hinges.
    b.box(0.98, y1 - y0 - 0.22, 0.03, INK, s * 0.515, y0 + 0.11, z0 - 0.002, { r: 0.012 }); b.box(0.94, y1 - y0 - 0.26, 0.03, panelC, s * 0.515, y0 + 0.13, z0 - 0.014, { r: 0.014 });
    for (const x of [0.22, 0.76]) { b.cyl(0.016, 0.016, y1 - y0 - 0.16, ALLOY, s * x, y0 + 0.08, z0 - 0.055, { seg: 10 }); for (const y of [y0 + 0.16, 2.0, y1 - 0.24]) b.box(0.06, 0.06, 0.05, ALLOY, s * x, y, z0 - 0.04, { r: 0.012, k: 'chrome' }); b.box(0.2, 0.035, 0.03, CHROME, s * (x + 0.07), 1.36, z0 - 0.07, { r: 0.012 }); }
    for (const y of [1.1, 1.95, 2.8]) b.box(0.13, 0.06, 0.03, ALLOY, s * 1.03, y, z0 - 0.02, { r: 0.012, k: 'chrome' });
    b.box(0.17, 0.05, 0.02, LAMP.stop, s * 0.98, y1 - 0.045, z0 - 0.002, { r: 0.012 });
  }
}
/** The same lorry with an open bed at y = 0.86, for a container. */
export function flatbedBody(b: Builder, c: number) {
  tractor(b, c); b.box(2.22, 0.12, 4.78, IRON, 0, 0.64, -0.99, { r: 0.02 }); for (let i = 0; i < 9; i++) b.box(0.232, 0.1, 4.76, i % 2 ? 0x7a6048 : 0x6e5642, -0.94 + i * 0.235, 0.76, -0.99, { r: 0.008 });
  for (const s of [-1, 1]) { b.box(0.05, 0.19, 4.82, c, s * 1.115, 0.68, -0.99, { r: 0.016, k: 'coat' }); b.box(0.056, 0.03, 4.8, ALLOY, s * 1.115, 0.84, -0.99, { r: 0.01, k: 'chrome' }); for (const z of [-3.1, -1.7, -0.3, 1.1]) b.box(0.03, 0.05, 0.1, ALLOY, s * 1.14, 0.75, z, { r: 0.01, k: 'chrome' }); for (const z of [-3.2, 1.24]) b.box(0.18, 0.1, 0.18, 0xe0b45a, s * 0.98, 0.8, z, { r: 0.02 }); }
  // A headboard between the load and the cab.
  b.box(2.2, 0.06, 0.06, c, 0, 1.72, 1.4, { r: 0.02, k: 'coat' }); for (const x of [-1.07, -0.54, 0, 0.54, 1.07]) b.box(0.06, 0.96, 0.06, c, x, 0.8, 1.4, { r: 0.018, k: 'coat' }); for (let i = 0; i < 5; i++) b.box(2.1, 0.02, 0.02, IRON, 0, 0.95 + i * 0.16, 1.4);
}

const WHEELS = [-1.65, 1.65], RIM = 0.41, BELT = 1.06, PLAN = { hw: 1.05, front: 2.72, rear: -2.68, lf: 0.36, lr: 0.2, nf: 3, nr: 3 };
const busBody = (b: Builder, c: number) => new CarBody(b, c, { plan: PLAN, sill: 0.3, top: [[2.72, BELT], [-2.68, BELT]], side: [[0.3, 0.022], [0.5, 0], [BELT, 0]], nose: [[0.3, 0.06], [0.48, 0], [BELT, 0.004]], tail: [[0.3, 0.05], [0.5, 0], [BELT, 0]], round: 0.004, crown: [[2.72, 0], [-2.68, 0]], axles: WHEELS, r: RIM, arch: 0.475, flare: 0.01, skirt: 0.05 });
const saloon = (b: Builder, c: number, y: number, top: P2, wr: number, round: number) => new CarCabin(b, c, { foot: [2.716, -2.68], roof: top, wb: 1.05, wr, y, round, crown: 0.05, bow: [0.36, 0.2], corner: 3, bulge: 0.012, fall: [0.03, 0.02], sink: 0.004 }, () => BELT);
const none = new Builder(), TOWN = saloon(none, 0, 2.5, [2.55, -2.62], 0.995, 0.12), OPEN = saloon(none, 0, 2.42, [2.6, -2.63], 1.03, 0.012);
/** Where a board stands on the glass at height `k`, and how far it leans. */
function board(g: CarCabin, k: number, end: 0 | 1, out: number) { const e = end || 0, a = g.skin(e, k - 0.04, new THREE.Vector3()), c = g.skin(e, k + 0.04, new THREE.Vector3()), m = g.skin(e, k, new THREE.Vector3()); return { y: m.y, z: m.z + (end ? -out : out), lean: end ? Math.atan2(a.z - c.z, c.y - a.y) : Math.atan2(c.z - a.z, c.y - a.y) }; }
export const BOARDS = { front: board(TOWN, 0.845, 0, 0.026), rear: board(TOWN, 0.845, 1, 0.026) };
export const OPEN_BOARDS = { front: board(OPEN, 0.79, 0, 0.012), rear: board(OPEN, 0.79, 1, 0.012), side: { x: OPEN.skin(0.5, 0.79, new THREE.Vector3()).x + 0.012, y: OPEN.skin(0.5, 0.79, new THREE.Vector3()).y } };
/** The windows, tail to nose, on the side with the door and on the other. */
const PANES: Record<string, P2[]> = { '1': [[-2.4, -1.62], [-1.56, -0.92], [-0.86, -0.29], [1.05, 1.62], [1.68, 2.3]], '-1': [[-2.4, -1.5], [-1.44, -0.58], [-0.52, 0.34], [0.4, 1.26], [1.32, 2.3]] };

/** Everything both buses share: the face, the doors, the glass up to `k`, the lamps, the tail and the wheels. */
function bus(b: Builder, car: CarBody, g: CarCabin, c: number, k0: number, k1: number, kb: number) {
  const dark = shade(c, -0.35), e = g.nose(0.985), r = g.tail(0.93), z = (v: number) => g.z(v), L = COAT;
  // A deep panoramic screen, dark glass from end to end, and a wide window at the back.
  black(b, g.skin, 0, 1, 0.012, kb); glass(b, g.skin, 0, e - 0.004, k0 - 0.02, k1, { soft: 0.05, low: 0x33454f, high: 0x9db8c2 }); glass(b, g.skin, r + 0.004, 1, k0 + 0.05, k1, { soft: 0.08 });
  for (const s of [1, -1] as const) for (const [a, d] of PANES[s]) { glass(b, g.skin, z(d), z(a), k0, k1, { one: s === 1 ? true : -1, soft: 0.07 }); if (d < 1.3) line(b, g.skin, [[z(d - 0.05), k0 + (k1 - k0) * 0.77], [z(a + 0.05), k0 + (k1 - k0) * 0.77]], 0.012, 0.016, INK, { range: K, one: s === 1 ? true : -1 }); }
  line(b, g.skin, [[0, kb + 0.006], [0.5, kb + 0.006], [1, kb + 0.006]], 0.014, 0.008, dark, { range: K });
  // Two glazed leaves that fold back beside the wheel, with a rubber edge between them.
  panel(b, car.skin, car.z(0.985), car.z(-0.225), flat(0.4), flat(BELT - 0.004), 0.006, GLOSS, { ...L, nu: 5, nv: 3, range: R, one: true });
  for (const [a, d] of [[0.955, 0.4], [0.36, -0.195]]) { glass(b, car.skin, car.z(a), car.z(d), 0.46, BELT - 0.02, { one: true, range: R, soft: 0.04 }); glass(b, g.skin, z(a), z(d), 0.02, k1, { one: true, soft: 0.04 }); }
  for (const q of [0.45, 0.31]) line(b, car.skin, [[car.z(q), 0.62], [car.z(q), 1.03]], 0.022, 0.034, CHROME, { range: R, one: true }); line(b, car.skin, [[car.z(0.38), 0.4], [car.z(0.38), BELT - 0.006]], 0.02, 0.01, INK, { range: R, one: true }); line(b, g.skin, [[z(0.38), 0.01], [z(0.38), kb]], 0.02, 0.012, INK, { range: K, one: true });
  // Bumpers, a slim mouth under the screen, and lamps let into the corners.
  panel(b, car.skin, 0, car.z(2.2), flat(0.3), flat(0.45), 0.014, IRON, { nu: 20, range: R }); panel(b, car.skin, car.z(-2.2), 1, flat(0.3), flat(0.45), 0.014, IRON, { nu: 20, range: R });
  panel(b, car.skin, 0, car.nose(0.5), flat(0.5), flat(0.62), 0.012, GLOSS, { ...L, nu: 14, nv: 3, soft: 0.12, range: R }); slats(b, car.skin, car.nose(0.46), 0.51, 0.61, 3, 0x5a6066, 0.02);
  const h = lamps(b, car, 0.54, 2.32, [0.56, 0.6], [0.77, 0.82], 1, 0.14); h.bar(0.88, 0.022); h.eye(0.24, 0.45, 0.066); h.eye(0.5, 0.45, 0.056);
  const m = car.skin(0, 0.86, new THREE.Vector3()); b.torus(0.075, 0.012, CHROME, 0, 0.86, m.z + 0.008, { seg: 28, rings: 8 }); b.cyl(0.066, 0.066, 0.02, dark, 0, 0.86, m.z - 0.002, { rx: HALF, seg: 28 }); b.cyl(0.03, 0.03, 0.03, CHROME, 0, 0.86, m.z - 0.004, { rx: HALF, seg: 20 }); tag(b, 0.43, m.z + 0.02);
  // The tail: the engine's flap with its louvres, and the lamps in tall banks at the corners.
  tower(b, car.skin, car.tail(1.005), car.tail(0.84), 0.52, 1.03); panel(b, car.skin, car.tail(0.72), 1, flat(0.52), flat(1.02), 0.004, shade(c, -0.14), { ...L, nu: 6, nv: 3, soft: 0.08, range: R }); for (let i = 0; i < 7; i++) line(b, car.skin, [[car.tail(0.6), 0.71 + i * 0.038], [1, 0.71 + i * 0.038]], 0.016, 0.012, INK, { range: R, step: 0.12 }); tag(b, 0.65, -2.695);
  // Flaps, fillers and side markers that lie in the flank.
  cut(b, car, [[[-0.42, 0.98], [-0.42, 0.5], [-1.02, 0.5], [-1.02, 0.98], [-0.42, 0.98]]]); for (const q of [-0.5, 0.42, -2.36]) panel(b, car.skin, car.z(q + 0.05), car.z(q - 0.05), flat(0.52), flat(0.55), 0.01, LAMP.turn, { nu: 2, soft: 0.2, range: R, one: q > 0 ? -1 : undefined });
  roadWheels(b, 1.045, WHEELS, RIM, 0.27, 'steel', 0xd6d8d6, c); wipers(b, g.skin, 0.02, g.nose(0.75), k0 - 0.01, k0 + 0.05);
  for (const s of [-1, 1]) { // Mirrors hang from the brow on curved arms.
    const q = g.skin(g.nose(0.99), kb - 0.02, new THREE.Vector3()), arm = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(([[-0.03, 0, -0.04], [0.06, 0.05, 0.1], [0.13, 0.02, 0.2], [0.15, -0.12, 0.22]] as V3[]).map(p => new THREE.Vector3(s * (q.x + p[0]), q.y + p[1], q.z + p[2]))), 14, 0.02, 8); arm.deleteAttribute('uv'); b.custom(arm, INK, 0, 0, 0);
    b.box(0.16, 0.34, 0.1, GLOSS, s * (q.x + 0.15), q.y - 0.44, q.z + 0.22, { r: 0.048, k: 'coat' }); b.box(0.125, 0.28, 0.01, 0xbad5db, s * (q.x + 0.15), q.y - 0.41, q.z + 0.168, { r: 0.004, k: 'chrome' });
  }
}
/** A city bus: low floor, one sweep of dark glass from end to end, and a cooler on the roof. */
export function cityBus(b: Builder, c: number) {
  const car = busBody(b, c); car.press(IRON); const g = saloon(b, c, 2.5, [2.55, -2.62], 0.995, 0.12); g.press(CREAM); bus(b, car, g, c, 0.05, 0.75, 0.925);
  // A pale stripe from nose to tail under the glass.
  for (const [p, q, one] of [[2.28, -2.6, -1], [2.28, 1.02, true], [-0.26, -2.6, true]] as [number, number, true | -1][]) panel(b, car.skin, car.z(p), car.z(q), flat(0.962), flat(0.995), 0.012, CREAM, { ...COAT, nu: 14, nv: 2, range: R, one });
  for (const s of [-1, 1]) b.box(0.15, 0.04, 0.02, LAMP.stop, s * 0.6, 2.36, g.skin(1, 0.95, new THREE.Vector3()).z + 0.012, { r: 0.012 });
  const d = new CarCabin(b, CREAM, { foot: [0.35, -2.05], roof: [0.12, -1.85], wb: 0.68, wr: 0.6, y: 2.73, round: 0.06, crown: 0.015, bow: [0.2, 0.2], corner: 3, sink: 0.02 }, () => 2.52); d.press(); for (const z of [-0.45, -1.3]) { b.cyl(0.25, 0.25, 0.02, INK, 0, 2.725, z, { seg: 28 }); for (const r of [0.08, 0.15, 0.22]) b.torus(r, 0.007, 0x7d858a, 0, 2.748, z, { rx: HALF, seg: 24, rings: 4 }); } b.box(0.62, 0.035, 0.62, shade(CREAM, -0.14), 0, 2.53, 1.35, { r: 0.015 });
}

const DECK = 1.95;
/** An open-topped sightseeing bus: glazed below, and above it a deck of padded seats behind a curved side. */
export function openDeckBus(b: Builder, c: number, seats: [number, number][]) {
  const dark = shade(c, -0.35), car = busBody(b, c); car.press(IRON); const g = saloon(b, c, 2.42, [2.6, -2.63], 1.03, 0.012), at = (y: number) => (y - BELT) / (2.42 - BELT); g.press(c, { from: at(DECK - 0.03), color: CREAM });
  bus(b, car, g, c, 0.05, 0.5, 0.575); panel(b, g.skin, 0, 1, flat(0.6), flat(0.635), 0.006, CREAM, { ...COAT, nu: 12, nv: 2, range: K });
  const y1 = 2.42, p = new THREE.Vector3();
  for (const s of [-1, 1]) for (const z of [-2.0, -0.95, 0.1, 1.15, 2.1]) { g.skin(g.z(z), 1, p); rod(b, [s * (p.x - 0.026), y1 - 0.02, z], [s * (p.x - 0.026), y1 + 0.24, z], 0.016, CHROME); }
  for (const s of [-1, 1]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 18; i++) { const u = g.z(2.1) + (0.985 - g.z(2.1)) * i / 18; g.skin(u, 1, p); pts.push(new THREE.Vector3(s * Math.max(0.02, p.x - 0.026), y1 + 0.24, p.z + (i > 14 ? 0.026 : 0))); } const t = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.02, 7); t.deleteAttribute('uv'); b.custom(t, CHROME, 0, 0, 0); }
  b.box(1.94, 0.05, 4.86, 0x8d8478, 0, DECK - 0.05, -0.05); for (let i = 0; i < 9; i++) b.box(0.012, 0.006, 4.5, 0x70695f, -0.16 + i * 0.04, DECK, 0.05);
  for (const [x, z] of seats) {
    b.box(0.8, 0.09, 0.44, dark, x, DECK + 0.27, z, { r: 0.035 }); b.box(0.76, 0.09, 0.42, TAN, x, DECK + 0.32, z + 0.005, { r: 0.042 });
    b.box(0.78, 0.44, 0.07, dark, x, DECK + 0.36, z - 0.265, { rx: -0.13, r: 0.034 }); b.box(0.72, 0.38, 0.06, TAN, x, DECK + 0.4, z - 0.225, { rx: -0.13, r: 0.03 }); b.box(0.72, 0.1, 0.064, CREAM, x, DECK + 0.68, z - 0.262, { rx: -0.13, r: 0.03 });
    rod(b, [x - 0.3, DECK + 0.84, z - 0.31], [x + 0.3, DECK + 0.84, z - 0.31], 0.016, CHROME); for (const u of [-0.3, 0.3]) { rod(b, [x + u, DECK + 0.77, z - 0.3], [x + u, DECK + 0.84, z - 0.31], 0.014, CHROME); rod(b, [x + u, DECK, z + 0.1], [x + u, DECK + 0.29, z + 0.1], 0.02, IRON); rod(b, [x + u, DECK, z - 0.18], [x + u, DECK + 0.29, z - 0.18], 0.02, IRON); }
  }
  // The stair down, behind the last seats, with a hoop of rail round its head.
  b.box(0.84, 0.014, 0.6, 0x1b1d21, -0.48, DECK + 0.002, -2.13); for (let i = 0; i < 4; i++) { b.box(0.76, 0.012, 0.115, 0x6a7076, -0.48, DECK + 0.014 - i * 0.002, -1.92 - i * 0.14); b.box(0.76, 0.006, 0.016, 0xe78a34, -0.48, DECK + 0.026 - i * 0.002, -1.87 - i * 0.14); }
  for (const [p, q] of [[[-0.03, 0, -1.84], [-0.03, 0.62, -1.84]], [[-0.03, 0, -2.42], [-0.03, 0.62, -2.42]], [[-0.03, 0.62, -1.84], [-0.03, 0.62, -2.42]], [[-0.03, 0.32, -1.84], [-0.03, 0.32, -2.42]]] as V3[][]) rod(b, [p[0], DECK + p[1], p[2]], [q[0], DECK + q[1], q[2]], 0.018, CHROME);
}
/** The clear screen that keeps the wind off the front seats, for a see-through material. */
export function windscreen(b: Builder) {
  const n = 13, end = OPEN.z(2.0), p = new THREE.Vector3(); for (const s of [-1, 1]) { const g = new THREE.BufferGeometry(), pos: number[] = [], idx: number[] = []; for (const h of [0, 0.3]) for (let i = 0; i < n; i++) { OPEN.skin(end * i / (n - 1), 1, p); pos.push(s * (p.x - 0.03 * (i / n)), 2.42 + h * (1 - 0.35 * (i / n) ** 4), p.z - 0.03 - h * 0.3); } for (let i = 0; i < n - 1; i++) { const q = [i, i + 1, i + n + 1, i, i + n + 1, i + n]; idx.push(...q, ...[...q].reverse()); } g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(2 * n).fill([0, 0.2, 1]).flat(), 3)); b.custom(g, 0xffffff, 0, 0, 0); }
}
/** After dark: the lit saloon in every lower window, the seats and a few heads against it. */
export function litSaloon(b: Builder, town = false) {
  const g = town ? TOWN : OPEN, top = town ? 0.735 : 0.485, low = town ? 0.6 : 1, z = (v: number) => g.z(v), glow = { to: 0xffdc9a, nu: 8, nv: 8, soft: 0.06, deep: 0.03, range: K }; let n = 0;
  for (const s of [1, -1] as const) { const one = s === 1 ? true as const : -1 as const; for (const [a, d] of PANES[s]) { panel(b, g.skin, z(d - 0.02), z(a + 0.02), flat(0.065), flat(top), 0.032, 0xc99a5c, { ...glow, one }); for (let k = a + 0.28; k < d - 0.1 && d < 2; k += 0.62) { panel(b, g.skin, z(k + 0.15), z(k - 0.15), flat(0.07), flat(0.25 * low + (town ? 0.12 : 0)), 0.037, 0x6d4a33, { nu: 3, soft: 0.3, range: K, one }); if (n++ % 2) panel(b, g.skin, z(k + 0.09), z(k - 0.09), flat(town ? 0.29 : 0.27), flat(town ? 0.41 : 0.4), 0.037, 0x6d4a33, { nu: 4, nv: 3, soft: 0.5, range: K, one }); } } }
  for (const [a, d] of [[0.955, 0.4], [0.36, -0.195]]) panel(b, g.skin, z(a - 0.02), z(d + 0.02), flat(0.035), flat(top), 0.032, 0xc99a5c, { ...glow, one: true });
  panel(b, g.skin, g.tail(0.9), 1, flat(0.12), flat(top), 0.032, 0xc99a5c, { ...glow, nu: 15 });
}

/** A rescue pump: a crew cab and a body of shuttered lockers in one, with its ladders along the roof. Faces +z, 6 m long. */
export function engineBody(b: Builder, c: number) {
  const W = 1.45, white = 0xf4f1e8, GOLD = 0xe9b93f, car = new CarBody(b, c, { plan: { hw: 1.1, front: 2.96, rear: -2.92, lf: 0.34, lr: 0.06, nf: 3, nr: 4 }, sill: 0.44, top: [[2.96, W], [-2.92, W]], side: [[0.44, 0.03], [0.58, 0], [W, 0.004]], nose: [[0.44, 0.05], [0.58, 0], [0.9, 0], [W, 0.045]], tail: [[0.44, 0.02], [0.6, 0], [W, 0]], round: 0.01, crown: [[2.96, 0], [-2.92, 0]], axles: [-1.72, 1.86], r: 0.45, arch: 0.53, flare: 0.014, skirt: 0.1 }); car.press(IRON);
  const g = new CarCabin(b, c, { foot: [2.915, 0.72], roof: [2.68, 0.76], wb: 1.096, wr: 1.02, y: 2.46, round: 0.1, crown: 0.06, bow: [0.34, 0.06], corner: 3, bulge: 0.014, fall: [0.04, 0.02], sink: 0.004 }, () => W); g.press(white);
  const e = g.nose(1.01), z = (v: number) => g.z(v); black(b, g.skin, 0, e, 0.01, 0.86); glass(b, g.skin, 0, e - 0.014, 0.05, 0.8, { soft: 0.05, low: 0x33454f, high: 0x9db8c2 }); wipers(b, g.skin, 0.02, g.nose(0.72), 0.03, 0.08);
  black(b, g.skin, z(2.62), z(0.86), 0, 0.84, K, undefined, 0.05); for (const [a, d] of [[2.56, 1.76], [1.66, 0.94]]) glass(b, g.skin, z(a), z(d), 0.06, 0.78, { soft: 0.09 });
  face(b, car, c, 0.92, 1.2, 1.3, 2.52, 0.34); const p = car.skin(0, 0.55, new THREE.Vector3()); panel(b, car.skin, 0, car.z(2.46), flat(0.44), flat(0.56), 0.012, white, { ...COAT, nu: 8, nv: 2, range: R }); tag(b, 0.72, p.z + 0.02);
  // Doors for the driver and the crew.
  cut(b, car, [[[2.55, 1.44], [2.55, 1.0], [2.44, 0.86]], [[1.71, 1.44], [1.71, 1.0]], [[1.67, 1.44], [1.67, 1.0]], [[0.9, 1.44], [0.9, 0.58], [1.28, 0.58]]]); pull(b, car, 1.87, 1.3, INK); pull(b, car, 1.08, 1.3, INK); arms(b, 1.07, 1.62, 2.6, c);
  // A bright band and chequers down the whole side.
  for (const [a, d] of [[2.6, 2.42], [1.3, -1.16], [-2.28, -2.9]]) { panel(b, car.skin, car.z(a), car.z(d), flat(0.62), flat(0.72), 0.004, GOLD, { ...COAT, nu: 6, range: R }); panel(b, car.skin, car.z(a), car.z(d), flat(0.74), flat(0.78), 0.004, white, { ...COAT, nu: 6, range: R }); }
  // The body behind the cab, with roller shutters over the lockers.
  const y1 = 2.2, z0 = -2.9, z1 = 0.66, w = 1.1, X = w + 0.009; b.box(2 * w, y1 - W + 0.02, z1 - z0, c, 0, W - 0.02, (z0 + z1) / 2, { r: 0.03, k: 'coat' }); b.box(2 * w + 0.02, 0.05, z1 - z0 + 0.02, ALLOY, 0, y1 - 0.03, (z0 + z1) / 2, { r: 0.018, k: 'chrome' });
  for (const s of [-1, 1]) {
    for (const [a, d, y] of [[0.58, -0.4, 0.84], [-0.48, -1.12, 0.84], [-1.2, -2.24, 1.1], [-2.32, -2.82, 0.84]]) {
      const l = a - d, zc = (a + d) / 2, h = 2.1 - y; b.box(0.03, h + 0.05, l + 0.03, ALLOY, s * X, y - 0.025, zc, { r: 0.012, k: 'chrome' }); b.box(0.036, h, l - 0.04, 0x9aa1a5, s * X, y, zc, { r: 0.01 }); const n = Math.round(h / 0.062); for (let i = 0; i < n; i++) b.box(0.05, h / n - 0.014, l - 0.05, 0xccd1d3, s * X, y + h * i / n + 0.007, zc, { r: 0.012, k: 'chrome' });
      b.box(0.03, 0.035, l * 0.5, INK, s * (w + 0.035), y + 0.05, zc, { r: 0.012 });
    }
    b.box(0.06, 0.02, 0.9, INK, s * 1.06, 0.4, 0.9, { r: 0.008 }); for (const zz of [0.3, -1.05, -2.6]) panel(b, car.skin, car.z(zz + 0.05), car.z(zz - 0.05), flat(0.5), flat(0.535), 0.01, LAMP.turn, { nu: 2, soft: 0.2, range: R, one: s === 1 ? true : -1 });
  }
  // Ladders on a rack, a deck gun, and lengths of rolled hose.
  for (const z of [0.4, -2.5]) { b.box(1.7, 0.06, 0.08, IRON, 0, 2.3, z, { r: 0.02 }); for (const s of [-1, 1]) b.box(0.06, 0.16, 0.08, IRON, s * 0.78, 2.18, z, { r: 0.015 }); }
  for (const x of [-0.5, 0.5]) { for (const s of [-1, 1]) b.box(0.05, 0.09, 3.5, ALLOY, x + s * 0.23, 2.36, -1.06, { r: 0.018, k: 'chrome' }); for (let i = 0; i < 11; i++) b.cyl(0.017, 0.017, 0.44, ALLOY, x, 2.4 - 0.22, -2.68 + i * 0.32, { rz: HALF, seg: 8 }); }
  b.cyl(0.09, 0.11, 0.12, IRON, 0, 2.2, 0.0, { seg: 18 }); rod(b, [0, 2.32, 0], [0, 2.5, 0.1], 0.05, c); rod(b, [0, 2.48, 0.06], [0, 2.58, 0.52], 0.045, IRON); b.cyl(0.05, 0.05, 0.08, CHROME, 0, 2.54, 0.52, { rx: 1.35, seg: 14 });
  // The back: chevrons, the pump behind its shutter, dials, couplings and the lamps.
  const zb = -2.925; b.box(2.1, 1.62, 0.02, c, 0, 0.56, zb, { r: 0.01, k: 'coat' }); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) b.fin([[0, 0], [0.32, 0.32], [0.32, 0.47], [0, 0.15]], 0.012, i % 2 ? white : GOLD, s > 0 ? 0.7 : -0.7, 0.61 + i * 0.27, zb - 0.012, { ry: s > 0 ? 0 : Math.PI, k: 'coat' });
  b.box(1.28, 1.24, 0.03, ALLOY, 0, 0.82, zb - 0.012, { r: 0.02, k: 'chrome' }); b.box(1.2, 0.62, 0.03, 0x33383d, 0, 0.86, zb - 0.02, { r: 0.015 }); for (let i = 0; i < 8; i++) b.box(1.2, 0.055, 0.03, 0xccd1d3, 0, 1.52 + i * 0.062, zb - 0.02, { r: 0.012, k: 'chrome' });
  for (const x of [-0.42, -0.14, 0.14, 0.42]) { b.cyl(0.085, 0.085, 0.03, CHROME, x, 1.33, zb - 0.02, { rx: -HALF, seg: 22 }); b.cyl(0.07, 0.07, 0.034, white, x, 1.33, zb - 0.02, { rx: -HALF, seg: 22 }); b.box(0.008, 0.05, 0.006, 0xb8402f, x, 1.335, zb - 0.056, { rz: x * 2 }); }
  for (const x of [-0.42, 0, 0.42]) { b.cyl(0.085, 0.1, 0.1, 0xd3a24c, x, 1.02, zb - 0.02, { rx: -HALF, seg: 20 }); b.cyl(0.05, 0.05, 0.03, INK, x, 1.02, zb - 0.1, { rx: -HALF, seg: 16 }); b.torus(0.06, 0.014, c, x, 1.16, zb - 0.05, { seg: 18, rings: 6 }); }
  b.box(2.18, 0.14, 0.12, IRON, 0, 0.44, -2.94, { r: 0.03 }); b.box(2.1, 0.012, 0.11, ALLOY, 0, 0.58, -2.94, { k: 'chrome' }); bank(b, 0.84, 0.6, -2.985, 0.42, 0.13); for (const s of [-1, 1]) b.box(0.15, 0.07, 0.03, LAMP.stop, s * 0.9, 2.05, zb - 0.01, { r: 0.016 });
  roadWheels(b, 1.1, [-1.72, 1.86], 0.45, 0.3, 'steel', 0xd3d6d6, c);
}

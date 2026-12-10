import { collectionDesk } from './northgate';
import { Builder, shade } from './builder';
import { setupDesk } from './volt-house';
import { wrappingDesk } from './thread-co';
import { flatLetters } from './shop-letters';
import { canopy } from './decor';
import type { ServiceDef, ThemeDef } from '../config/types';
import type { WorkLight } from './models';

const STEEL = 0xa9b6b7, BRASS = 0xc4a36a, INK = 0x303637, IVORY = 0xf2e5c9;

// Horizontal radii give a diner a rolled nose without rounding its vertical face or the pickup surface.
function worktop(b: Builder, width: number, depth: number, radius: number, y: number, height: number, color: number) {
  const points: [number, number][] = [];
  for (let corner = 0; corner < 4; corner++) {
    const cx = (corner === 0 || corner === 3 ? 1 : -1) * (width / 2 - radius);
    const cz = (corner < 2 ? 1 : -1) * (depth / 2 - radius);
    for (let i = 0; i <= 4; i++) {
      const angle = (corner + i / 4) * Math.PI / 2;
      points.push([cx + radius * Math.cos(angle), cz + radius * Math.sin(angle)]);
    }
  }
  b.slab(points, height, color, 0, y, 0);
}

function till(b: Builder, top: number) {
  // The large screen faces the cashier; the small customer display and card reader face the queue.
  b.box(0.47, 0.082, 0.33, 0x444c4d, 0, top, -0.045, { r: 0.03 });
  b.box(0.15, 0.16, 0.12, 0x747c79, 0, top + 0.065, -0.07, { rx: -0.13 });
  const y = top + 0.197;
  b.box(0.48, 0.29, 0.063, INK, 0, y, -0.088, { rx: 0.19, r: 0.027 });
  b.box(0.425, 0.229, 0.018, 0x68888a, 0, y + 0.035, -0.124, { rx: 0.19, r: 0.008 });
  b.box(0.25, 0.092, 0.016, 0x34504c, 0, y + 0.105, -0.05, { rx: 0.19 });
  b.box(0.137, 0.016, 0.012, 0xa6c2a4, 0.019, y + 0.147, -0.037, { rx: 0.19 });
  b.box(0.235, 0.075, 0.225, INK, 0.18, top, 0.237, { r: 0.023 });
  b.box(0.173, 0.016, 0.094, 0x80a49d, 0.18, top + 0.071, 0.211);
  for (const dx of [-0.05, 0, 0.05]) b.box(0.023, 0.013, 0.023, STEEL, 0.18 + dx, top + 0.074, 0.30);
  b.box(0.23, 0.018, 0.033, IVORY, -0.03, y + 0.022, -0.047);
}

function diner(b: Builder, t: ThemeDef) {
  worktop(b, 3.97, 0.94, 0.42, 0.105, 0.755, t.counter);
  worktop(b, 4.01, 0.967, 0.425, 0.233, 0.041, STEEL);
  worktop(b, 4.015, 0.97, 0.43, 0.755, 0.043, STEEL);
  worktop(b, 4.08, 1.00, 0.45, 0.844, 0.085, STEEL);
  worktop(b, 4.06, 0.984, 0.445, 0.927, 0.063, t.counterTop);
  // Winged enamel badge, with cast bun, filling and lower bun in relief.
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    const width = 0.59 - i * 0.105;
    b.box(width, 0.035, 0.029, IVORY, side * (0.24 + width / 2), 0.576 - i * 0.077, 0.474);
  }
  b.cyl(0.245, 0.245, 0.050, STEEL, 0, 0.48, 0.475, { rx: Math.PI / 2, seg: 20 });
  b.cyl(0.211, 0.211, 0.032, shade(t.counter, -0.48), 0, 0.490, 0.508, { rx: Math.PI / 2, seg: 20 });
  b.dome(0.148, t.accent2, 0, 0.527, 0.529, Math.PI / 2, { sy: 0.60, sz: 0.25, seg: 12 });
  b.box(0.29, 0.027, 0.040, IVORY, 0, 0.484, 0.528, { r: 0.012 });
  b.box(0.26, 0.047, 0.044, t.accent2, 0, 0.425, 0.530, { r: 0.020 });
  // Folded metal napkin dispenser at the end of the pass.
  b.box(0.21, 0.23, 0.20, STEEL, 1.64, 0.99, -0.15, { r: 0.03 });
  b.box(0.15, 0.09, 0.025, INK, 1.64, 1.09, -0.046, { r: 0.01 });
  b.box(0.135, 0.085, 0.020, IVORY, 1.64, 1.12, -0.031, { rx: -0.18 });
}

function coffeeBar(b: Builder, t: ThemeDef) {
  worktop(b, 3.96, 0.92, 0.20, 0.095, 0.78, shade(t.counter, -0.37));
  for (let i = 0; i < 18; i++) {
    b.box(0.105, 0.735, 0.066, i % 3 === 1 ? shade(t.counter, 0.075) : t.counter,
      -1.76 + i * 0.142, 0.12, 0.451, { r: 0.016 });
  }
  b.box(0.92, 0.735, 0.032, t.accent, 1.20, 0.12, 0.464);
  b.box(0.045, 0.735, 0.042, BRASS, 0.746, 0.12, 0.475);
  // Brass cup and saucer set into the enamel at the payment end.
  b.fin([[-0.17, 0.10], [0.13, 0.10], [0.11, -0.03], [0.04, -0.10], [-0.08, -0.10], [-0.15, -0.04]],
    0.020, IVORY, 1.19, 0.515, 0.491);
  b.torus(0.058, 0.017, IVORY, 1.33, 0.55, 0.492, { seg: 10, rings: 4 });
  b.box(0.40, 0.027, 0.025, BRASS, 1.19, 0.365, 0.493);
  worktop(b, 4.03, 0.975, 0.22, 0.853, 0.068, BRASS);
  worktop(b, 4.08, 1.01, 0.23, 0.92, 0.07, t.counterTop);
  worktop(b.push(1.32, 0, -0.01), 1.26, 0.85, 0.10, 0.989, 0.085, t.counter);
  b.pop();
  for (const x of [1.56, 1.76]) {
    b.lathe([[0.066, 0], [0.090, 0.13], [0.077, 0.13], [0.057, 0.025]], IVORY, x, 1.074, -0.07, { seg: 10 });
    b.torus(0.035, 0.010, IVORY, x + 0.086, 1.151, -0.07, { seg: 8, rings: 4 });
  }
}

function pastryCounter(b: Builder, glass: Builder, t: ThemeDef) {
  worktop(b, 3.98, 0.92, 0.105, 0.10, 0.76, t.counter);
  for (const x of [-1.30, 0, 1.30]) {
    b.box(1.15, 0.54, 0.025, shade(t.counter, -0.27), x, 0.201, 0.463, { r: 0.025 });
    b.box(1.07, 0.455, 0.020, shade(t.counter, 0.11), x, 0.242, 0.481, { r: 0.016 });
  }
  worktop(b, 4.06, 0.985, 0.12, 0.852, 0.138, t.counterTop);
  // These pieces sit in a closed sample case. The bakery's sellable pastries stay on its shelves.
  b.box(1.31, 0.057, 0.62, BRASS, -1.03, 0.99, -0.046, { r: 0.022 });
  b.box(1.23, 0.026, 0.55, 0x7b5442, -1.03, 1.047, -0.046);
  b.dome(0.14, 0xc87c39, -1.44, 1.073, -0.09, Math.PI / 2, { sy: 0.68, sz: 0.70, seg: 10 });
  for (const side of [-1, 1])
    b.dome(0.105, 0xd79853, -1.44 + side * 0.095, 1.074, -0.025, Math.PI / 2, { sx: 0.67, sy: 0.58, ry: side * 0.55, seg: 8 });
  b.dome(0.131, 0xd2a367, -1.02, 1.073, -0.04, Math.PI / 2, { sx: 0.79, sy: 0.73, sz: 1.50, seg: 12 });
  for (const dz of [-0.073, 0, 0.073])
    b.box(0.10, 0.012, 0.021, IVORY, -1.02, dz === 0 ? 1.163 : 1.155, -0.04 + dz, { ry: -0.33 });
  b.cyl(0.144, 0.114, 0.059, 0xc78648, -0.61, 1.073, -0.04, { seg: 12 });
  b.cyl(0.124, 0.129, 0.017, 0x984045, -0.61, 1.130, -0.04, { seg: 12 });
  for (const dx of [-0.048, 0.048]) b.dome(0.054, 0xb44446, -0.61 + dx, 1.147, -0.04, Math.PI / 2, { seg: 8 });
  for (const x of [-1.665, -0.395]) {
    for (const z of [-0.331, 0.238]) b.box(0.025, 0.365, 0.025, BRASS, x, 1.042, z);
    glass.box(0.012, 0.35, 0.56, IVORY, x, 1.047, -0.046);
  }
  b.box(1.31, 0.029, 0.038, BRASS, -1.03, 1.40, 0.238);
  glass.box(1.26, 0.344, 0.012, IVORY, -1.03, 1.049, 0.237);
  glass.box(1.30, 0.012, 0.598, IVORY, -1.03, 1.408, -0.046);
}

function pizzeria(b: Builder, t: ThemeDef) {
  b.box(3.98, 0.77, 0.92, 0xd6c4aa, 0, 0.10, 0, { r: 0.04 });
  const base = t.counter;
  for (let row = 0; row < 3; row++) {
    const count = row === 1 ? 9 : 8;
    let edge = -1.92;
    for (let i = 0; i < count; i++) {
      const width = row === 1 && (i === 0 || i === count - 1) ? 0.24 : 0.48;
      const tint = (row + i) % 3 === 0 ? shade(base, -0.12) : base;
      b.box(width - 0.018, 0.205, 0.028, tint, edge + width / 2, 0.15 + row * 0.23, 0.462);
      edge += width;
    }
  }
  worktop(b, 4.07, 1.00, 0.09, 0.858, 0.132, t.counterTop);
  // Pizza cartons with the scored fold and thumb notch on the front.
  for (let i = 0; i < 2; i++) {
    b.box(0.44, 0.044, 0.36, 0xb78c62, 1.61, 0.99 + i * 0.05, -0.13);
    b.box(0.45, 0.014, 0.37, 0xd4b58b, 1.61, 1.029 + i * 0.05, -0.13);
    b.box(0.066, 0.014, 0.014, 0x765e4c, 1.61, 1.018 + i * 0.05, 0.052);
  }
}

function scoopBar(b: Builder, glass: Builder, t: ThemeDef) {
  worktop(b, 3.96, 0.93, 0.34, 0.10, 0.767, t.counter);
  // Enamel scallops under the lip and three stainless gelato pans at the register end.
  for (let i = 0; i < 11; i++) {
    b.fin([[-0.145, 0], [-0.145, -0.061], [-0.10, -0.116], [0, -0.151], [0.10, -0.116], [0.145, -0.061], [0.145, 0]],
      0.030, i % 2 ? IVORY : t.accent, -1.51 + i * 0.30, 0.838, 0.464);
  }
  worktop(b, 4.025, 0.973, 0.35, 0.846, 0.064, STEEL);
  worktop(b, 4.07, 1.006, 0.35, 0.91, 0.08, t.counterTop);
  const flavors = [0xe39b9e, 0x9d6955, 0x93b897, 0xf2d69e];
  for (const [i, flavor] of flavors.entries()) {
    const x = 0.15 + i * 0.279;
    b.box(0.265, 0.043, 0.56, STEEL, x, 0.99, 0.015, { r: 0.020 });
    b.box(0.224, 0.014, 0.504, INK, x, 1.028, 0.015);
    for (const z of [-0.123, 0.056, 0.19])
      b.dome(0.10, flavor, x, 1.039, z, Math.PI / 2, { sy: 0.74, sz: 1.22, seg: 10 });
  }
  for (const x of [0.002, 1.139]) {
    b.box(0.032, 0.31, 0.038, STEEL, x, 1.001, 0.314, { rx: -0.25 });
    b.box(0.041, 0.032, 0.36, STEEL, x, 1.300, 0.105);
  }
  b.box(1.18, 0.034, 0.037, STEEL, 0.57, 1.304, 0.276);
  glass.box(1.12, 0.284, 0.013, IVORY, 0.57, 1.019, 0.314, { rx: -0.25 });
  glass.box(1.11, 0.011, 0.319, IVORY, 0.57, 1.315, 0.097);
  b.custom(flatLetters('POLAR SCOOP', 1.80, 0.225), IVORY, 0, 0.40, 0.478);
}

function lobbyDesk(b: Builder, t: ThemeDef, cinema: boolean) {
  worktop(b, 3.98, 0.93, cinema ? 0.33 : 0.12, 0.085, 0.79, t.counter);
  if (cinema) {
    for (let i = -4; i <= 4; i++) {
      const h = 0.61 - Math.abs(i) * 0.071;
      b.box(0.153, h, 0.055, i % 2 ? t.accent : shade(t.accent, -0.19), i * 0.163, 0.135, 0.474);
      b.box(0.026, h, 0.022, BRASS, i * 0.163, 0.135, 0.507);
    }
    for (const side of [-1, 1]) for (let i = 0; i < 3; i++)
      b.box(0.71 - i * 0.10, 0.035, 0.036, BRASS, side * 1.19, 0.42 - i * 0.093, 0.468);
    b.box(0.32, 0.13, 0.26, 0x4c4244, 1.64, 0.99, -0.12, { r: 0.025 });
    b.box(0.21, 0.019, 0.12, 0xe6bd74, 1.64, 1.06, 0.047, { rx: -0.18 });
  } else {
    for (const x of [-1.23, 0, 1.23]) {
      b.box(1.12, 0.62, 0.032, BRASS, x, 0.16, 0.457);
      b.box(1.06, 0.55, 0.025, shade(t.counter, 0.045), x, 0.195, 0.481);
    }
    b.custom(flatLetters('RECEPTION',0.96,0.18),IVORY,0,0.49,0.508);
    b.cyl(0.155, 0.168, 0.032, INK, 1.66, 0.99, -0.01, { seg: 16 });
    b.dome(0.137, BRASS, 1.66, 1.022, -0.01, Math.PI / 2, { sy: 0.68, seg: 14 });
    b.cyl(0.035, 0.023, 0.032, BRASS, 1.66, 1.11, -0.01, { seg: 8 });
  }
  worktop(b, 4.045, 0.978, cinema ? 0.34 : 0.13, 0.855, 0.042, BRASS);
  worktop(b, 4.09, 1.006, cinema ? 0.34 : 0.13, 0.895, 0.095, t.counterTop);
}

function utilityDesk(b: Builder, t: ThemeDef, shop: string) {
  const trade = shop === 'factory' || shop === 'warehouse';
  const streamlined = shop === 'gym' || shop === 'airport';
  const r = streamlined ? 0.29 : 0.09;
  worktop(b, 3.96, 0.93, r, 0.10, 0.76, t.counter);
  if (trade) {
    for (const x of [-1.76, 0, 1.76]) {
      b.box(0.105, 0.75, 0.039, STEEL, x, 0.11, 0.471);
      for (const y of [0.20, 0.72]) b.cyl(0.028, 0.028, 0.016, INK, x, y, 0.499, { rx: Math.PI / 2, seg: 6 });
    }
    for (const x of [-0.89, 0.89]) b.box(0.26, 0.043, 0.052, INK, x, 0.678, 0.469);
    worktop(b, 4.03, 0.97, r, 0.10, 0.10, 0x6a7477);
  } else {
    // The inlaid customer-facing panel follows the check-in desks down a bank of lanes.
    for (let i = 0; i < 3; i++)
      b.fin([[-0.23, 0], [0.02, 0], [0.28, 0.52], [0.03, 0.52]], 0.036,
        i === 1 ? t.accent2 : shade(t.accent, -0.12), -1.42 + i * 0.42, 0.20, 0.466);
  }
  worktop(b, 4.08, 1.0, r + 0.012, 0.85, 0.14, t.counterTop);
}

function shadedLamp(b: Builder, x: number, z: number, color: number): WorkLight {
  // A short shaded lamp sits at the rear edge, with its diffuser facing the worktop.
  b.cyl(0.078, 0.109, 0.035, BRASS, x, 0.99, z, { seg: 10 });
  b.cyl(0.023, 0.030, 0.25, BRASS, x, 1.024, z, { seg: 8 });
  b.lathe([[0.145, 0], [0.15, 0.03], [0.122, 0.094], [0.057, 0.127], [0, 0.127]],
    color, x, 1.258, z, { seg: 14 });
  b.cyl(0.131, 0.131, 0.018, IVORY, x, 1.245, z, { seg: 12 });
  return [x, 1.245, z];
}

function noodlePass(b: Builder, theme: ThemeDef) {
  worktop(b, 3.91, 0.92, 0.12, 0.11, 0.73, theme.counter);
  for (const side of [-1, 1]) {
    b.box(3.82, 0.077, 0.05, 0x56382c, 0, 0.22, side * 0.46);
    for (let i = 0; i < 15; i++) b.box(0.092, 0.44, 0.042, 0xab6448, -1.74 + i * 0.25, 0.34, side * 0.463);
    b.box(3.84, 0.04, 0.04, 0xe2b36b, 0, 0.78, side * 0.463);
  }
  worktop(b, 4.04, 1.01, 0.13, 0.842, 0.148, theme.counterTop);
  // Bowls are ready for the cook at the right-hand end of the timber pass.
  for (let i = 0; i < 4; i++)
    b.lathe(
      [
        [0.085, 0],
        [0.14, 0.042],
        [0.19, 0.13],
        [0.176, 0.132],
        [0.08, 0.04],
      ],
      i % 2 ? 0xf9e8c7 : 0x698e91,
      1.66,
      0.991 + i * 0.054,
      -0.09,
      { seg: 12 }
    );
}

function tokenBooth(b: Builder, theme: ThemeDef) {
  worktop(b, 3.93, 0.94, 0.2, 0.11, 0.74, theme.counter);
  for (const side of [-1, 1]) {
    b.push(0, 0, 0, side < 0 ? Math.PI : 0);
    for (let i = 0; i < 3; i++)
      for (const s of [-1, 1]) {
        b.fin(
          [
            [-0.56, 0],
            [0.37, 0],
            [0.55, 0.09],
            [-0.4, 0.09],
          ],
          0.025,
          [0x86c9c3, 0xb58aac, 0xf0ae79][i],
          s * 1.09,
          0.33 + i * 0.14,
          0.48
        );
      }
    b.cyl(0.24, 0.24, 0.064, 0xd39e61, 0, 0.45, 0.49, { rx: Math.PI / 2, seg: 16 });
    b.cyl(0.185, 0.185, 0.037, 0xf0c47c, 0, 0.462, 0.539, { rx: Math.PI / 2, seg: 16 });
    b.box(0.15, 0.15, 0.025, 0xa67450, 0, 0.414, 0.571, { rz: Math.PI / 4 });
    b.pop();
  }
  worktop(b, 4.03, 1.01, 0.21, 0.845, 0.058, 0xe0af78);
  worktop(b, 4.05, 1.015, 0.21, 0.904, 0.086, theme.counterTop);
  b.box(0.31, 0.24, 0.25, 0x45495b, 1.67, 0.99, 0.01, { r: 0.027 });
  b.box(0.21, 0.035, 0.018, 0x171d2d, 1.67, 1.12, 0.145);
  b.box(0.164, 0.023, 0.22, 0xf1b386, 1.67, 1.074, 0.23, { rx: 0.33 });
}

function teaCounter(b: Builder, theme: ThemeDef) {
  worktop(b, 3.91, 0.92, 0.35, 0.115, 0.73, theme.counter);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 18; i++) b.box(0.047, 0.6, 0.034, 0xa6bba3, -1.53 + i * 0.18, 0.194, side * 0.462);
    b.box(3.25, 0.045, 0.05, 0xd3ab78, 0, 0.77, side * 0.47);
  }
  worktop(b, 4.03, 1.02, 0.38, 0.845, 0.055, 0xc89b76);
  worktop(b, 4.02, 1.01, 0.38, 0.902, 0.088, theme.counterTop);
  for (let i = 0; i < 4; i++) b.cyl(0.095, 0.064, 0.145, 0xf5d6b0, 1.62, 0.99 + i * 0.043, -0.06, { seg: 12 });
  b.cyl(0.087, 0.075, 0.14, 0x799b8e, 1.63, 0.99, 0.19, { seg: 10 });
  for (const dx of [-0.03, 0.012, 0.04]) b.box(0.021, 0.21, 0.021, 0xb7766e, 1.63 + dx, 1.08, 0.19, { rz: dx * 3 });
}

export function serviceCounter(b: Builder, glass: Builder, shop: string, theme: ThemeDef, d: ServiceDef): WorkLight {
  worktop(b, 3.78, 0.78, 0.20, 0.006, 0.115, shade(theme.counter, -0.52));
  switch (shop) {
    case 'noodles': noodlePass(b, theme); break;
    case 'arcade': tokenBooth(b, theme); break;
    case 'boba': teaCounter(b, theme); break;
    case 'warehouse': collectionDesk(b); break;
    case 'burger': diner(b, theme); break;
    case 'coffee': coffeeBar(b, theme); break;
    case 'bakery': pastryCounter(b, glass, theme); break;
    case 'pizza': pizzeria(b, theme); break;
    case 'icecream': scoopBar(b, glass, theme); break;
    case 'cinema': case 'hotel': lobbyDesk(b, theme, shop === 'cinema'); break;
    default: utilityDesk(b, theme, shop);
  }
  if (shop === 'gym') {
    b.custom(flatLetters('CHECK IN', 1.37, 0.22), 0xeee5c8, 0.73, 0.52, 0.479);
    // Member card reader on the customer's side of the till.
    b.box(0.28, 0.068, 0.23, INK, 1.52, 0.991, 0.22, { r: 0.017 });
    b.box(0.19, 0.014, 0.12, 0x78b9aa, 1.52, 1.061, 0.21);
  }
  if (d.menu.length) {
    // Align the pass with the real rows of stock, including multi-product counters.
    const width = Math.min(3.25, 0.91 + (d.menu.length - 1) * 0.9);
    const center = Math.max(-1.91 + width / 2, Math.min(1.91 - width / 2, d.stock[0] - d.x));
    b.box(width, 0.018, 0.72, shade(theme.counterTop, -0.17), center, 0.99, d.stock[1] - d.z, { r: 0.009 });
  }
  const registerX = shop === 'icecream' ? 1.55 : 1.07;
  till(b.push(registerX, 0, -0.02), shop === 'coffee' ? 1.074 : 0.99); b.pop();
  if (shop === 'coffee' || shop === 'hotel') return shadedLamp(b, 0.46, -0.33, shop === 'coffee' ? theme.accent : IVORY);
  return [registerX, 1.207, -0.067];
}

/** Long axis follows the queue. The scanner sits between the infeed and the bagging well. */
export function checkoutLane(b: Builder, theme: ThemeDef, shop: string): WorkLight {
  const boutique = shop === 'fashion' || shop === 'furniture' || shop === 'mall';
  worktop(b, 0.78, 2.15, 0.12, 0.007, 0.13, shade(theme.counter, -0.48));
  worktop(b, 0.90, 2.26, boutique ? 0.14 : 0.075, 0.111, 0.72, theme.counter);
  for (const side of [-1, 1]) {
    if (boutique) {
      for (let i = 0; i < 11; i++)
        b.box(0.034, 0.64, 0.074, shade(theme.counter, 0.11), side * 0.448, 0.146, -0.89 + i * 0.175);
    } else {
      b.box(0.041, 0.11, 1.98, theme.accent2, side * 0.45, 0.57, 0.0);
    }
  }
  worktop(b, 0.99, 2.37, 0.13, 0.82, 0.09, theme.counterTop);
  if (shop === 'electronics') setupDesk(b);
  else {
    if (shop === 'fashion') wrappingDesk(b);
    else {
      b.box(0.65, 0.023, 1.13, boutique ? 0xa4886d : 0x323a3a, -0.081, 0.909, -0.54, { r: 0.011 });
      for (const x of [-0.408, 0.247]) b.box(0.028, 0.042, 1.14, STEEL, x, 0.907, -0.54);
    }
    b.box(0.60, 0.032, 0.22, STEEL, -0.09, 0.911, 0.132);
    b.box(0.37, 0.014, 0.153, 0x284340, -0.09, 0.941, 0.132);
    b.box(0.24, 0.006, 0.016, 0xb8c9b5, -0.09, 0.956, 0.132, { ry: 0.26 });
    b.box(0.65, 0.018, 0.71, boutique ? 0xba9c7d : 0x9ba8a7, -0.08, 0.91, 0.70);
    for (const x of [-0.40, 0.24]) b.box(0.026, 0.074, 0.73, STEEL, x, 0.917, 0.70);
    b.box(0.67, 0.074, 0.028, STEEL, -0.08, 0.917, 1.055);
  }
  till(b.push(0.33, 0.91, 0.32, -Math.PI / 2, 0.72), 0); b.pop();
  return [0.35, 1.066, 0.31];
}

/** Use the shop sign's existing typeface and batch the lettering into the counter mesh. */
function pickupPlaque(b: Builder, label: string, frame: number) {
  b.box(1.23, 0.29, 0.066, frame, 0, 0.45, 0.030, { r: 0.028 });
  b.custom(flatLetters(label, 1.06, 0.176), IVORY, 0, 0.526, 0.067);
}

/** Build the pass facing +z; on the west wall the same joinery turns toward the driver. */
export function pickupWindow(b: Builder, t: ThemeDef, d: ServiceDef, shop: string): WorkLight {
  const drive = d.kind === 'drive';
  const loading = d.vehicle === 'pickup' || d.vehicle === 'truck';
  const frame = loading ? 0x606c70 : shade(t.counter, -0.43);
  const trim = loading ? STEEL : t.accent2;
  const back = drive ? -0.85 : -0.80;
  b.push(0, 0, 0, drive ? -Math.PI / 2 : 0);
  b.box(1.91, 0.78, 0.70, t.counter, 0, 0.086, back, { r: 0.045 });
  b.box(1.78, 0.095, 0.57, frame, 0, 0, back);
  b.box(2.0, 0.081, 0.80, t.counterTop, 0, 0.86, back, { r: 0.027 });
  if (shop === 'boba') {
    // Cup stacks and syrup pumps sit at the two ends, clear of the actual pickup pile.
    for (let i=0; i<4; i++)
      b.cyl(.096,.064,.15,0xffddb5,-.73,.942+i*.046,back+.10,{seg:12});
    for (const [i,c] of [0xc28869,0xe1b994].entries()) {
      const x=.54+i*.24;
      b.lathe([[.07,0],[.089,.03],[.089,.21],[.06,.245],[.04,.25]],c,x,.943,back-.07,{seg:10});
      b.cyl(.028,.028,.10,0x6e7669,x,1.19,back-.07,{seg:8});
      b.box(.104,.034,.04,0x597266,x-.035,1.27,back-.07);
    }
    for(let i=0;i<12;i++) b.box(.038,.59,.025,0xa8c0a9,-.81+i*.147,.15,back-.36);
    b.box(1.76,.026,.042,0xddb68d,0,.79,back-.36);
  }
  // Service coordinates meet the inner face of the west wall and the outer face of the front wall.
  const wallFace = drive ? 0.30 : 0;
  b.push(0, 0, wallFace);
  for (const side of [-1, 1]) {
    b.box(0.115, 2.48, 0.16, frame, side * 0.95, 0, 0);
    b.box(0.035, 1.34, 0.04, trim, side * 0.952, 0.99, 0.087);
    // Triangular brackets support the outward-facing pickup ledge.
    b.fin([[0, 0], [0.26, 0.28], [0, 0.28]], 0.055, frame, side * 0.73, 0.61, 0.033, { ry: -Math.PI / 2 });
  }
  b.box(2.02, 0.075, 0.52, t.counterTop, 0, 0.891, 0.10, { r: 0.027 });
  b.box(1.94, 0.045, 0.036, trim, 0, 0.900, 0.365);
  b.box(1.85, 0.022, 0.26, loading ? STEEL : shade(t.counterTop, -0.14), 0, 0.965, 0.05, { r: 0.010 });
  b.box(2.03, 0.16, 0.20, frame, 0, 2.35, 0);
  b.box(1.60, 0.021, 0.08, IVORY, 0, 2.333, 0.038);
  if (shop === 'warehouse') {
    b.box(2.09, .09, .58, frame, 0, 2.512, .058);
    b.box(2.06, .15, .046, loading ? 0x3d5158 : 0x2b6e70, 0, 2.49, .36);
    for (const x of [-.88,-.74,.74,.88]) b.box(.069,.09,.016,0xe6b352,x,2.52,.39);
  } else if (shop !== 'boba') { canopy(b.push(0, 2.51, 0.02), 2.04, 0.42, drive ? t.accent2 : t.accent); b.pop(); }
  pickupPlaque(b, shop === 'warehouse' ? (loading ? 'FREIGHT' : 'COURIER') : loading ? 'DISPATCH' : shop === 'icecream' ? 'SCOOPS' : shop === 'gym' ? 'JUICE' : 'PICK UP', frame);
  b.pop();
  if (drive) {
    b.box(0.16, 1.47, 0.16, INK, 2.6, 0, 0.45);
    b.box(1.28, 0.93, 0.14, frame, 2.6, 1.28, 0.45, { r: 0.05 });
    b.box(1.13, 0.75, 0.027, IVORY, 2.6, 1.36, 0.528);
    for (let i = 0; i < 3; i++) {
      const x = 2.26 + i * 0.342;
      b.box(0.275, 0.30, 0.018, i === 1 ? trim : t.accent, x, 1.735, 0.548);
      b.box(0.245, 0.038, 0.015, frame, x, 1.61, 0.548);
      b.box(0.18, 0.032, 0.015, frame, x - 0.032, 1.52, 0.548);
    }
  }
  b.pop();
  return drive ? [-wallFace - 0.038, 2.332, 0] : [0, 2.332, 0.038];
}

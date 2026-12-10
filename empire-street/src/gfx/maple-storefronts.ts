import { Builder } from './builder';
import { NightBuilder } from './night';

const WALNUT = 0x583328,
  BRASS = 0xe7b66c;
const JADE = 0x285b53,
  OAT = 0xffe7c6;
const INK = 0x26263e,
  CYAN = 0x72d9d0,
  AMBER = 0xffb65e;

// All three fronts are cutaways. Keep the fittings within the line of the wall
// and leave the space over the pavement and through the door clear.
function noodleFront(b: Builder, night: NightBuilder, w: number, d: number, open: boolean) {
  const timber = open ? WALNUT : 0x7a6b5c,
    trim = open ? BRASS : 0xa5987e;
  for (const side of [-1, 1]) {
    const x = w / 2 + side * (w / 2 - 2.13);
    const roof: [number, number][] = [
      [-2.17, 0.23],
      [-1.73, 0.12],
      [-1.35, 0.09],
      [1.35, 0.09],
      [1.73, 0.12],
      [2.17, 0.23],
      [2.11, 0.01],
      [1.66, -0.12],
      [-1.66, -0.12],
      [-2.11, 0.01],
    ];
    b.fin(roof, 0.62, timber, x, 2.58, -0.25);
    b.fin(roof, 0.055, open ? 0x476963 : 0x898479, x, 2.65, -0.57);
    for (let j = -4; j <= 4; j++) {
      const bend = Math.max(0, Math.abs(j) - 2) ** 2 * 0.028;
      b.box(0.065, 0.05, 0.57, trim, x + j * 0.46, 2.687 + bend, -0.27);
    }
    if (!open) continue;
    for (const [offset, drop] of [
      [-0.85, 0.08],
      [0.85, 0],
    ]) {
      const px = x + offset,
        y = 1.74 - drop;
      b.box(0.04, 0.48, 0.04, timber, px, y + 0.43, -0.49);
      b.lathe(
        [
          [0.12, 0],
          [0.24, 0.08],
          [0.3, 0.21],
          [0.3, 0.36],
          [0.24, 0.48],
          [0.13, 0.55],
        ],
        0xe96345,
        px,
        y,
        -0.49,
        { seg: 14 }
      );
      for (const [height, radius] of [
        [0.025, 0.172],
        [0.13, 0.27],
        [0.4, 0.285],
        [0.52, 0.168],
      ]) {
        b.cyl(radius, radius, 0.026, height === 0.13 || height === 0.4 ? 0xbb4535 : trim, px, y + height, -0.49);
      }
      b.cyl(0.026, 0.04, 0.105, trim, px, y - 0.09, -0.49, { seg: 7 });
      night.tube(px, y + 0.255, -0.782, 0.14, 0.09, 0.018, 0xffb768);
    }
    night.fixture(x, 1.94, -0.59, 0.54, 0xffac67, 3.8, 0.45);
  }
  if (!open) return;
  // Indigo split curtains frame the opening. The lanterns pick out the two wok windows.
  for (const s of [-1, 1])
    for (let j = 0; j < 2; j++) {
      const x = w / 2 + s * (1.27 + j * 0.44);
      b.fin(
        [
          [-0.21, 0],
          [0.21, 0],
          [0.2, -0.5],
          [0, -0.54],
          [-0.2, -0.5],
        ],
        0.055,
        0x365450,
        x,
        2.32,
        -0.42
      );
      b.cyl(0.072, 0.072, 0.023, 0xe8c590, x, 2.008, -0.46, { rx: Math.PI / 2, seg: 12 });
    }
  for (const x of [0.012, w - 0.012]) {
    const face = x < 1 ? 1 : -1;
    b.box(0.054, 0.72, d - 0.2, timber, x, 0.09, -d / 2);
    b.box(0.066, 0.07, d - 0.2, trim, x + face * 0.024, 0.78, -d / 2);
    for (let z = -1; z > -d + 0.4; z -= 0.84) b.box(0.07, 0.59, 0.045, 0xa66d49, x + face * 0.034, 0.15, z);
    // A series of small shoji bays set between the timber uprights.
    for (const z of [-2.25, -5.0, -7.75]) {
      b.box(0.057, 0.72, 1.95, 0xefe1bb, x + face * 0.025, 0.91, z);
      for (const dz of [-0.93, -0.31, 0.31, 0.93]) b.box(0.065, 0.73, 0.053, timber, x + face * 0.048, 0.91, z + dz);
      b.box(0.068, 0.054, 1.92, timber, x + face * 0.05, 1.26, z);
      b.box(0.068, 0.055, 1.96, timber, x + face * 0.05, 1.62, z);
    }
  }
  // Shallow shelving along the side faces the cooks, clear of their stations.
  for (const z of [-3.2, -5.35]) {
    b.box(0.33, 0.065, 1.63, 0x985d3e, 0.14, 0.88, z);
    for (const dz of [-0.5, 0, 0.5])
      for (let i = 0; i < 3; i++) {
        b.lathe(
          [
            [0.065, 0],
            [0.125, 0.05],
            [0.15, 0.1],
            [0.135, 0.1],
            [0.07, 0.04],
          ],
          i === 1 ? 0x73959a : 0xffe7c8,
          0.15,
          0.949 + i * 0.043,
          z + dz,
          { seg: 10 }
        );
      }
  }
}

function arcadeFront(b: Builder, night: NightBuilder, w: number, d: number, open: boolean) {
  const trim = open ? CYAN : 0xaca99b;
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const width = 2.49 + i * 0.56,
        x = side === -1 ? width / 2 + 0.17 : w - width / 2 - 0.17;
      const y = 2.28 + i * 0.18;
      b.box(width, 0.14, 0.45, open ? INK : 0x746d72, x, y, -0.22);
      b.box(width - 0.08, 0.055, 0.04, i === 1 && open ? AMBER : trim, x, y + 0.046, -0.463);
      if (open && i === 1) night.tube(x, y + 0.073, -0.489, width - 0.1, 0.034, 0.012, AMBER);
    }
  }
  if (!open) return;
  for (const x of [2.55, w - 2.55]) {
    // The lit ticket panels frame the change machines, visible from either sidewalk approach.
    const ticket: [number, number][] = [
      [-1.53, 0.37],
      [1.53, 0.37],
      [1.53, 0.15],
      [1.38, 0.06],
      [1.38, -0.06],
      [1.53, -0.15],
      [1.53, -0.37],
      [-1.53, -0.37],
      [-1.53, -0.15],
      [-1.38, -0.06],
      [-1.38, 0.06],
      [-1.53, 0.15],
    ];
    b.fin(ticket, 0.07, 0x555066, x, 1.83, -0.25);
    for (const sign of [-1, 1]) {
      for (let j = 0; j < 3; j++) b.box(0.075, 0.1, 0.03, 0xe4aa78, x + sign * 1.04, 1.56 + j * 0.2, -0.3);
      for (const j of [0, 1]) b.box(0.4, 0.055, 0.035, j ? 0xde927e : CYAN, x + sign * 0.65, 1.69 + j * 0.2, -0.3);
    }
    b.fin(
      [
        [0, 0.27],
        [0.1, 0.09],
        [0.29, 0.06],
        [0.14, -0.065],
        [0.185, -0.25],
        [0, -0.15],
        [-0.185, -0.25],
        [-0.14, -0.065],
        [-0.29, 0.06],
        [-0.1, 0.09],
      ],
      0.045,
      0xe8b571,
      x,
      1.83,
      -0.31
    );
    night.fixture(x, 1.86, -0.35, 0.33, 0xffca93, 4.8, 0.56);
  }
  // A pair of pixel-art comets on the two long side walls. All the pixels batch with the wall.
  const colors: Record<string, number> = { c: CYAN, a: 0xe8897e, o: 0xf1ac66, w: 0xffe4ad };
  for (const x of [0.025, w - 0.025]) {
    const face = x < 1 ? 1 : -1;
    b.box(0.059, 0.83, d - 0.28, 0x49435e, x, 0.07, -d / 2);
    for (const [y, color] of [
      [0.57, 0xa8799d],
      [0.73, AMBER],
      [0.87, CYAN],
    ]) {
      b.box(0.066, 0.06, d - 0.32, color, x + face * 0.026, y, -d / 2);
    }
    const pattern = [
      '           oo   ',
      '    aa   ooooo  ',
      ' ccc  aaoowwooo ',
      '   ccc ooowwooo ',
      ' ccaac  oooooo  ',
      '   c      oo    ',
    ];
    const cell = 0.145;
    for (const z of [-2.25, -6.4])
      for (const [row, pixels] of pattern.entries()) {
        for (let col = 0; col < pixels.length; col++) {
          const color = colors[pixels[col]];
          if (color)
            b.box(0.045, cell, cell, color, x + face * 0.052, 1.77 - (row + 1) * cell, z - col * cell);
        }
      }
  }
  for (const x of [w / 2 - 1.21, w / 2 + 1.21]) {
    b.box(0.13, 1.42, 0.075, 0x4a787e, x, 0.77, -0.35);
    night.tube(x, 0.8, -0.399, 0.048, 1.35, 0.012, CYAN);
  }
  // Low, shielded wall washers brighten the carpet around the cabinet row.
  for (const x of [w * 0.22, w * 0.6, w * 0.84]) {
    b.box(0.92, 0.14, 0.1, INK, x, 0.47, -d + 0.035);
    b.box(0.75, 0.051, 0.032, 0xc8bea3, x, 0.508, -d + 0.097);
    night.tube(x, 0.508, -d + 0.117, 0.74, 0.04, 0.014, 0xffd8a3);
    night.fixture(x, 0.54, -d + 0.14, 0.27, 0xffd8a3, 4.85, 0.83);
  }
  night.fixture(w / 2, 2.19, -0.46, 0.51, 0xffcf95, 4.4, 0.54);
}

function teaFront(b: Builder, night: NightBuilder, w: number, d: number, open: boolean) {
  for (const [lo, hi] of [
    [0.18, 3.24],
    [w - 3.24, w - 0.18],
  ]) {
    const n = 7,
      unit = (hi - lo) / n;
    for (let i = 0; i < n; i++) {
      const x = lo + (i + 0.5) * unit;
      const linen = open ? (i % 2 ? 0xecc9a4 : OAT) : i % 2 ? 0xb4a99b : 0xc7bdb0;
      b.box(unit + 0.004, 0.074, 0.65, linen, x, 2.48, -0.26, { rx: -0.24 });
      b.fin(
        [
          [-unit / 2, 0.02],
          [unit / 2, 0.02],
          [unit / 2, -0.07],
          [unit * 0.3, -0.142],
          [0, -0.166],
          [-unit * 0.3, -0.142],
          [-unit / 2, -0.07],
        ],
        0.045,
        linen,
        x,
        2.472,
        -0.576
      );
    }
    if (open) night.fixture((lo + hi) / 2, 2.3, -0.53, 0.36, 0xffdeb0, 3.8, 0.41);
  }
  if (!open) return;
  // A cast cup on the far face of the wall reads above the urns from the play camera.
  const x = w - 0.98;
  b.fin(
    [
      [-0.41, 0.64],
      [0.41, 0.64],
      [0.3, -0.31],
      [0.18, -0.41],
      [-0.23, -0.41],
      [-0.33, -0.3],
    ],
    0.09,
    0xd59c75,
    x,
    1.41,
    -0.39
  );
  b.box(0.94, 0.095, 0.13, OAT, x, 2.05, -0.4, { r: 0.035 });
  b.box(0.103, 0.38, 0.085, 0xc97169, x + 0.13, 2.105, -0.49, { rz: -0.33 });
  for (const [dx, dy] of [
    [-0.17, 0],
    [0.07, -0.03],
    [0.21, 0.09],
    [-0.02, 0.15],
    [-0.22, 0.22],
  ]) {
    b.cyl(0.073, 0.073, 0.05, 0x564238, x + dx, 1.14 + dy, -0.46, { rx: Math.PI / 2, seg: 10 });
  }
  for (const sx of [0.014, w - 0.014]) {
    const face = sx < 1 ? 1 : -1;
    b.box(0.055, 0.79, d - 0.18, 0x83a695, sx, 0.035, -d / 2);
    for (let z = -0.28; z > -d + 0.12; z -= 0.35) b.box(0.078, 0.73, 0.043, 0xabc0a3, sx + face * 0.022, 0.06, z);
    b.box(0.09, 0.065, d - 0.17, JADE, sx + face * 0.023, 0.824, -d / 2);
    // Ceramic botanical medallions on plaster between the fluted lower wall and the cap.
    for (const z of [-1.8, -4, -6.2]) {
      b.box(0.043, 0.6, 0.9, OAT, sx + face * 0.019, 1.008, z);
      for (const dz of [-0.12, 0.12])
        b.sphere(0.16, dz < 0 ? 0x749787 : 0xbe8465, sx + face * 0.043, 1.33, z + dz, {
          sx: 0.18,
          sy: 1.12,
          sz: 0.61,
          rx: dz < 0 ? 0.6 : -0.6,
          seg: 8,
        });
    }
  }
  b.box(0.37, 0.074, 2.19, 0xaf7753, 0.16, 1.01, -4.35);
  for (const [i, color] of [0xdba77e, 0x7f9d86, 0xd6a49c, 0xcba95f].entries()) {
    const z = -5.12 + i * 0.5;
    b.cyl(0.125, 0.125, 0.28, color, 0.16, 1.084, z, { seg: 12 });
    b.cyl(0.137, 0.137, 0.045, 0xd5b27e, 0.16, 1.364, z, { seg: 12 });
    b.box(0.013, 0.094, 0.14, OAT, 0.286, 1.17, z);
  }
}

export function mapleStorefront(b: Builder, night: NightBuilder, id: string, w: number, d: number, open: boolean) {
  if (id === 'noodles') noodleFront(b, night, w, d, open);
  else if (id === 'arcade') arcadeFront(b, night, w, d, open);
  else if (id === 'boba') teaFront(b, night, w, d, open);
}

import type { Object3D } from 'three';
import { Builder, shade } from './builder';
import { flatLetters } from './shop-letters';
import type { ThemeDef } from '../config/types';

const birch = 0xcaa275,
  endGrain = 0x96734f,
  forest = 0x294b3e,
  cream = 0xffefd0;
const steel = 0xb0c0bc,
  cold = 0x86afb7,
  charcoal = 0x374648;

function plate(b: Builder, text: string, x: number, y: number, z: number, w: number, h: number, color = forest) {
  b.box(w, h, 0.047, color, x, y, z, { r: 0.014 });
  b.custom(flatLetters(text, w * 0.85, h * 0.56), cream, x, y + h * 0.24, z + 0.031);
}

/** A vented hand basket, with the interior open so the player's view shows the groceries. */
export function marketBasket(b: Builder, handles: boolean) {
  const body = 0x50856b,
    rim = 0x285547;
  b.box(0.51, 0.033, 0.32, body, 0, 0, 0);
  for (const side of [-1, 1]) {
    for (const y of [0.048, 0.116, 0.183]) {
      b.box(0.55, 0.039, 0.024, body, 0, y, side * (0.15 + y * 0.12));
      b.box(0.023, 0.039, 0.34, body, side * (0.245 + y * 0.13), y, 0);
    }
    for (const x of [-0.25, -0.125, 0, 0.125, 0.25]) b.box(0.025, 0.21, 0.021, body, x, 0.006, side * 0.162, { rx: side * 0.11 });
    b.box(0.59, 0.034, 0.032, rim, 0, 0.218, side * 0.18);
    b.box(0.031, 0.034, 0.36, rim, side * 0.28, 0.218, 0);
    if (handles) {
      // Both handles swung up until they meet, the way they lie in the hands.
      for (const x of [-0.205, 0.205]) b.box(0.024, 0.225, 0.024, charcoal, x, 0.218, side * 0.087, { rx: -side * 0.74 });
      b.box(0.432, 0.026, 0.026, charcoal, 0, 0.4, side * 0.014, { r: 0.009 });
    }
  }
}

function timberSkirt(b: Builder, width: number, h: number, depth: number) {
  b.box(width - 0.09, 0.09, depth - 0.09, forest, 0, 0, 0);
  b.box(width, h, depth, endGrain, 0, 0.09, 0);
  const n = Math.ceil(width / 0.22);
  for (let i = 0; i < n; i++)
    b.box(width / n - 0.014, h - 0.035, 0.025, i % 3 ? birch : 0xbe9469, width * ((i + 0.5) / n - 0.5), 0.107, depth / 2 + 0.006);
}

export function produceIsland(b: Builder) {
  timberSkirt(b, 2.12, 0.49, 0.71);
  b.box(2.18, 0.066, 0.79, forest, 0, 0.58, 0);
  // Three sloped fruit boxes, with a higher back row visible over the front row.
  for (const x of [-0.715, 0, 0.715]) {
    b.box(0.694, 0.055, 0.76, 0xad8057, x, 0.656, 0, { rx: 0.18 });
    for (const side of [-1, 1]) b.box(0.035, 0.13, 0.75, birch, x + side * 0.327, 0.673, 0, { rx: 0.18 });
    b.box(0.67, 0.115, 0.033, birch, x, 0.632, 0.368);
    b.box(0.67, 0.13, 0.038, birch, x, 0.766, -0.362);
  }
  for(const side of [-1,1]){
    b.box(.04,.54,.045,forest,side*.89,.78,-.367);
    b.box(.22,.092,.027,cream,side*.716,.644,.402);
  }
  plate(b,'FARM FRESH',0,1.221,-.354,1.98,.211);
  plate(b, 'PRODUCE', 0, 0.359, 0.375, 1.11, 0.189);
}

export function packShelf(b: Builder, dairy: boolean, t: ThemeDef) {
  const shell = dairy ? 0xd1deda : birch,
    interior = dairy ? 0xa3bdbe : 0xb49666;
  const trim = dairy ? 0x497b84 : shade(t.accent, -0.22);
  b.box(2.16, 0.19, 0.8, dairy ? charcoal : forest, 0, 0, 0);
  b.box(2.11, 1.56, 0.087, interior, 0, 0.18, -0.349);
  for (const side of [-1, 1]) {
    const x = side * 1.048;
    b.fin(
      dairy
        ? [
            [-0.397, 0.16],
            [0.39, 0.16],
            [0.39, 0.36],
            [0.1, 1.7],
            [-0.397, 1.7],
          ]
        : [
            [-0.39, 0.14],
            [0.38, 0.14],
            [0.38, 0.35],
            [-0.16, 1.64],
            [-0.39, 1.66],
          ],
      0.065,
      shell,
      x,
      0,
      0,
      { ry: -Math.PI / 2 },
    );
  }
  for (const y of [0.365, 0.805, 1.245]) {
    b.box(2.05, 0.048, 0.69, dairy ? 0xe0e8df : cream, 0, y - 0.048, 0.015);
    b.box(2.08, 0.067, 0.045, trim, 0, y - 0.062, 0.36);
    for(const x of [-.69,-.23,.23,.69]){
      b.box(.154,.055,.014,cream,x,y-.057,.387);
      b.box(.039,.045,.01,0xd3553a,x-.053,y-.052,.4);
      b.box(.071,.012,.01,charcoal,x+.02,y-.032,.4);
    }
    for(const x of [-.46,0,.46])b.box(.018,.058,.56,steel,x,y,.035);
  }
  if (dairy) {
    for (let i = 0; i < 15; i++) b.box(0.074, 0.043, 0.016, 0x899e9f, (i - 7) * 0.123, 0.076, 0.403);
    b.box(2.16, 0.077, 0.59, shell, 0, 1.708, -0.065);
    b.box(1.95, 0.028, 0.055, 0xdfefe7, 0, 1.685, 0.19);
  }
  plate(b, dairy ? 'DAIRY' : 'PANTRY SNACKS', 0, 1.587, dairy ? 0.195 : -0.262, 1.96, 0.176, trim);
}

export function marketGoods(kind: string) {
  const b = new Builder();
  if (kind === 'produce') {
    // Warm white fruit takes its variety from the colour of each instanced lot.
    for (const [x, z, r] of [
      [-0.065, 0.04, 0.084],
      [0.068, 0.035, 0.085],
      [0.001, -0.073, 0.081],
    ]) {
      b.sphere(r, 0xfff5cb, x, r * 0.83, z, { seg: 9, rings: 5, sy: 0.9 });
      b.cyl(0.009, 0.012, 0.037, 0x574b39, x, r * 1.65, z, { seg: 5, rz: 0.18 });
      b.sphere(0.038, 0x789452, x + 0.024, r * 1.82, z, { seg: 5, rings: 3, sy: 0.19, sz: 0.53, rz: 0.2 });
    }
  } else if (kind === 'milk') {
    b.box(0.242, 0.252, 0.215, 0xfff4d9, 0, 0, 0);
    b.fin(
      [
        [-0.108, 0.252],
        [0.108, 0.252],
        [0.012, 0.344],
        [-0.015, 0.344],
      ],
      0.242,
      0xe9e1cc,
      0,
      0,
      0,
      { ry: -Math.PI / 2 },
    );
    b.box(0.248, 0.026, 0.027, 0x4584a2, 0, 0.34, 0);
    b.cyl(0.032, 0.032, 0.023, 0x477e95, 0.047, 0.303, 0.044, { seg: 9, rx: 0.51 });
    b.box(0.244, 0.07, 0.219, 0x447c99, 0, 0.015, 0);
    b.fin(
      [
        [-0.045, 0],
        [0.044, 0],
        [0.052, 0.045],
        [0.019, 0.096],
        [-0.012, 0.063],
        [-0.05, 0.042],
      ],
      0.011,
      0x40738d,
      0,
      0.102,
      0.109,
    );
  } else {
    b.fin(
      [
        [-0.141, 0.009],
        [-0.163, 0.236],
        [-0.141, 0.32],
        [0.145, 0.32],
        [0.165, 0.236],
        [0.139, 0.009],
      ],
      0.118,
      0xffefc4,
      0,
      0,
      0,
    );
    for (const y of [0.012, 0.307]) b.box(0.3, 0.03, 0.108, 0x9e765b, 0, y, 0);
    b.sphere(0.074, 0xffefac, -0.026, 0.165, 0.061, { seg: 9, rings: 5, sy: 0.82, sz: 0.13, rz: -0.31 });
    b.sphere(0.057, 0xe7aa55, 0.046, 0.146, 0.065, { seg: 9, rings: 5, sy: 0.79, sz: 0.13, rz: 0.48 });
    b.custom(flatLetters('CRISP',.214,.049),0x623b22,0,.227,.065);
  }
  return b.geometry();
}

export function marketFacing(p: Object3D, kind: string, i: number) {
  if (kind === 'produce') {
    const bay = i % 3,
      slot = Math.floor(i / 3),
      z = slot < 2 ? 0.157 : -0.155;
    p.position.set((bay - 1) * 0.715 + (slot % 2 ? 0.151 : -0.151), 0.712 - z * 0.18, z);
    p.rotation.y = (i % 4) * 0.52;
    return [0xdd5847, 0xf7ac44, 0x97b94f][bay];
  }
  const level = i % 3,
    col = [1, 2, 0, 3][Math.floor(i / 3) % 4];
  p.position.set((col - 1.5) * 0.46, 0.365 + level * 0.44, 0.152);
  return kind === 'milk' ? 0xffffff : [0xff9c58, 0xb6cb88, 0xf6cd59, 0xe6a293][col];
}

const APPAREL_LABELS: Record<string, [string, number]> = { tee: ['TEES', 0xaa7168], jeans: ['DENIM', 0x52687b], sneakers: ['SHOES', 0x6b7b72] };

export function receivingPallet(b: Builder, kind: string) {
  const apparel = APPAREL_LABELS[kind];
  const tote = apparel ? apparel[1] : ['produce', 'fruit'].includes(kind) ? 0x498c65 : ['milk', 'water'].includes(kind) ? cold : 0xb98c5d;
  for (const x of [-0.79, 0, 0.79]) b.box(0.135, 0.12, 1.38, endGrain, x, 0, 0);
  for (let i = 0; i < 6; i++) b.box(1.92, 0.076, 0.198, birch, 0, 0.12, -0.56 + i * 0.225);
  // Deliveries wait behind the low sorting tray where the gameplay output pile lands.
  for (const x of [-0.52, 0.42])
    for (const y of [0.2, 0.51]) {
      b.box(0.86, 0.27, 0.48, tote, x, y, -0.42, { r: 0.021 });
      b.box(0.89, 0.041, 0.51, shade(tote, -0.14), x, y + 0.255, -0.42);
      if (apparel) {
        plate(b, apparel[0], x, y + 0.036, -0.166, 0.54, 0.16, 0x51423e);
      } else if (kind === 'snack') {
        b.box(0.084, 0.014, 0.51, cream, x, y + 0.293, -0.42);
        b.box(0.084, 0.24, 0.016, cream, x, y + 0.02, -0.174);
      } else for (let j = 0; j < 4; j++) b.box(0.1, 0.048, 0.019, shade(tote, -0.48), x + (j - 1.5) * 0.17, y + 0.118, -0.173);
    }
  b.box(1.38, 0.105, 0.83, 0x877047, 0.2, 0.208, 0.235);
  b.box(1.38, 0.045, 0.04, birch, 0.2, 0.304, 0.645);
}

export function marketEntrance(b: Builder, t: ThemeDef) {
  // Basket return against the left jamb, outside the doorway and interior walking lanes.
  b.push(8.3, 0, 0.26);
  b.box(0.66, 0.085, 0.49, steel, 0, 0, 0, { r: 0.023 });
  for (const y of [0.097, 0.16]) {
    for (const side of [-1, 1]) {
      b.box(0.59, 0.048, 0.044, forest, 0, y, side * 0.176);
      b.box(0.038, 0.048, 0.31, forest, side * 0.271, y, 0);
    }
  }
  marketBasket(b.push(0, 0.197, 0), false);
  b.pop();
  b.pop();
  for (const [x, label, color] of [
    [3, 'PRODUCE', forest],
    [7.6, 'DAIRY', 0x496e7c],
    [12.2, 'PANTRY', 0xaf6548],
  ] as const) {
    b.box(2.26, 0.38, 0.085, birch, x, 1.41, -12.876);
    plate(b, label, x, 1.445, -12.819, 2.16, 0.31, color);
  }
  // A louvred receiving shutter stands behind the delivery bays.
  b.box(2.02, 1.73, 0.118, forest, 16.8, 0, -12.875);
  for (let i = 0; i < 10; i++) b.box(1.86, 0.122, 0.053, i % 2 ? 0x799088 : 0x889d94, 16.8, 0.07 + i * 0.149, -12.79);
  plate(b, 'RECEIVING', 16.8, 1.72, -12.79, 2.0, 0.26, shade(t.accent, -0.22));
}

export function laneFurniture(b: Builder, number: number, t: ThemeDef) {
  const x = 0.34,
    z = -0.95;
  b.cyl(0.034, 0.039, 1.11, steel, x, 0.908, z, { seg: 8 });
  b.box(0.34, 0.35, 0.12, forest, x, 1.96, z, { r: 0.022 });
  plate(b, String(number), x, 1.997, z + 0.06, 0.275, 0.264, shade(t.accent, -0.18));
  for (let i = 0; i < 3; i++) {
    const z = 0.63 + i * 0.05;
    b.box(0.2, 0.21, 0.035, i % 2 ? 0xcdad75 : 0xb29460, 0.12, 0.93, z);
    for (const dx of [0.085, 0.15]) b.box(0.014, 0.061, 0.015, endGrain, dx, 1.138, z);
    b.box(0.078, 0.014, 0.015, endGrain, 0.118, 1.192, z);
  }
  // A rubber conveyor with contrasting dividers and a customer-facing card reader.
  b.box(0.44, 0.032, 0.047, 0x859999, -0.07, 0.935, -0.78, { ry: 0.11 });
  b.box(0.132, 0.066, 0.206, charcoal, -0.335, 0.946, 0.37, { rx: -0.21, r: 0.012 });
  b.box(0.088, 0.012, 0.077, cold, -0.335, 1.014, 0.34, { rx: -0.21 });
}

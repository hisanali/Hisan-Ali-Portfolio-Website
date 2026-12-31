import * as THREE from 'three';
import type { ThemeDef } from '../config/types';
import { Builder, shade } from './builder';
import { flatLetters } from './shop-letters';

const walnut = 0x604139,
  brass = 0xd0a15e,
  ivory = 0xf6eddc,
  ink = 0x352b36;
const sea = 0x417a76,
  wine = 0x89485c;
export type BedState = 'ready' | 'occupied' | 'used';

/** A single continuous textile surface. The hem and woven stripes follow every fold. */
function duvet(state: BedState, accent: number) {
  const xs = [-0.61, -0.49, -0.3, 0, 0.3, 0.49, 0.61];
  const rows = [0, 0.1, 0.15, 0.19, 0.48, 0.71, 0.75, 0.79, 0.95, 1];
  const pos: number[] = [],
    colors: number[] = [];
  const vertex = (xi: number, row: number) => {
    const x = xs[xi],
      t = rows[row],
      across = x / 0.61;
    let z = -0.32 + t * 1.29,
      y = 0.555;
    if (state === 'occupied') {
      z -= 0.18 * (1 - t);
      y += (0.405 - 0.16 * t) * Math.cos((across * Math.PI) / 2);
    } else if (state === 'used') {
      z += (0.34 + 0.21 * across) * (1 - t);
      y += 0.052 * (1 + Math.sin(17 * t + across * 3.6));
    }
    const edge = Math.max(0, (Math.abs(x) - 0.485) / 0.125);
    return [x, y - 0.14 * edge - (t > 0.95 ? (t - 0.95) * 1.65 : 0), z];
  };
  const tint = new THREE.Color();
  for (let j = 0; j < rows.length - 1; j++)
    for (let i = 0; i < xs.length - 1; i++) {
      const stripe = j === 6 || j === 8;
      tint.setHex(j <= 1 ? ivory : stripe ? brass : accent);
      for (const [dx, dy] of [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ]) {
        pos.push(...vertex(i + dx, j + dy));
        colors.push(tint.r, tint.g, tint.b);
      }
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

export class GuestSuite extends THREE.Group {
  private linen: Record<BedState, THREE.Mesh>;
  constructor(room: number, theme: ThemeDef) {
    super();
    const b = new Builder(),
      accent = [sea, wine, shade(theme.accent, -0.15), 0x49667d][(room - 1) % 4];
    b.box(2.5, 0.025, 2.37, 0xaa9080, 0, 0.013, -0.09);
    b.box(2.47, 0.014, 2.32, 0xcbbbaa, 0, 0.039, -0.09);
    b.box(2.57, 1.55, 0.12, 0xdfcdb5, 0, 0, -1.2);
    b.box(2.576, 0.055, 0.14, walnut, 0, 1.55, -1.2);
    for (const side of [-1, 1]) {
      b.box(0.058, 0.76, 1.03, 0xcfbba6, side * 1.257, 0, -0.68);
      b.box(0.065, 0.047, 1.035, walnut, side * 1.257, 0.76, -0.68);
    }
    // Walnut frame with a padded stepped crown behind the two pillows.
    b.box(1.25, 0.27, 2.01, walnut, 0, 0.05, -0.06, { r: 0.055 });
    b.box(1.18, 0.19, 1.94, ivory, 0, 0.317, -0.055, { r: 0.06 });
    b.box(1.44, 0.82, 0.115, walnut, 0, 0.33, -1.072, { r: 0.045 });
    for (let i = -2; i <= 2; i++) {
      const h = 0.61 - Math.abs(i) * 0.09;
      b.box(0.25, h, 0.113, shade(accent, 0.045 * Math.abs(i)), i * 0.262, 0.69, -1.008, { r: 0.045 });
    }
    for (const s of [-1, 1]) b.box(0.48, 0.117, 0.37, ivory, s * 0.255, 0.493, -0.765, { r: 0.057, ry: s * 0.032 });
    // The bedside table top and fixture stay aligned with the real tip and night light.
    b.box(0.42, 0.39, 0.41, walnut, -0.94, 0.067, -0.858, { r: 0.026 });
    b.box(0.43, 0.022, 0.43, 0xb78258, -0.94, 0.438, -0.858);
    b.box(0.11, 0.027, 0.022, brass, -0.94, 0.278, -0.643);
    b.cyl(0.079, 0.094, 0.035, brass, -0.94, 0.462, -0.965, { seg: 12 });
    b.cyl(0.023, 0.03, 0.18, brass, -0.94, 0.492, -0.965, { seg: 8 });
    b.cyl(0.114, 0.15, 0.17, 0xffe6b8, -0.94, 0.648, -0.965, { seg: 12 });
    b.box(0.43, 0.28, 0.045, walnut, 0.94, 1.0, -1.117, { r: 0.015 });
    b.custom(flatLetters(String(100 + room), 0.32, 0.15), ivory, 0.94, 1.14, -1.085);
    this.add(b.mesh());
    const textile = (state: BedState) => {
      const cover = new Builder();
      cover.custom(duvet(state, accent), null, 0, 0, 0);
      const mesh = cover.mesh();
      mesh.name = 'duvet-' + state;
      return mesh;
    };
    this.linen = { ready: textile('ready'), occupied: textile('occupied'), used: textile('used') };
    this.add(this.linen.ready, this.linen.occupied, this.linen.used);
    this.show('ready');
  }
  show(state: BedState) {
    this.linen.ready.visible = state === 'ready';
    this.linen.occupied.visible = state === 'occupied';
    this.linen.used.visible = state === 'used';
  }
}

export function lobbyBar(b: Builder) {
  b.box(1.96, 0.16, 0.8, ink, 0, 0, 0, { r: 0.035 });
  b.box(1.88, 0.59, 0.74, walnut, 0, 0.15, 0, { r: 0.03 });
  for (let i = -5; i <= 5; i++) b.box(0.065, 0.5, 0.036, 0x845948, i * 0.154, 0.19, 0.378);
  b.box(2.0, 0.069, 0.85, ivory, 0, 0.735, 0, { r: 0.025 });
  b.box(1.83, 0.94, 0.09, 0x365e5b, 0, 0.804, -0.321);
  for (const side of [-1, 1]) b.box(0.059, 0.99, 0.4, brass, side * 0.9, 0.804, -0.18);
  b.box(1.84, 0.054, 0.42, brass, 0, 1.26, -0.14);
  b.box(1.91, 0.082, 0.43, walnut, 0, 1.79, -0.145, { r: 0.018 });
  b.box(0.81, 0.23, 0.026, brass, 0, 0.37, 0.414);
  b.box(0.775, 0.2, 0.026, ink, 0, 0.385, 0.436);
  b.custom(flatLetters('LOBBY BAR', 0.69, 0.12), ivory, 0, 0.486, 0.455);
}

export function concierge(b: Builder, tier: number) {
  b.box(1.84, 0.89, 0.92, walnut, 0, 0, 0, { r: 0.04 });
  b.box(1.91, 0.08, 0.99, ivory, 0, 0.89, 0, { r: 0.022 });
  b.box(1.83, 0.83, 0.15, ink, 0, 0.969, -0.385);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) {
      const x = (i - 1.5) * 0.435,
        y = 1.0 + j * 0.39;
      b.box(0.39, 0.355, 0.078, walnut, x, y, -0.301);
      b.box(0.313, 0.26, 0.033, 0x382c2d, x, y + 0.046, -0.25);
      b.box(0.118, 0.14, 0.024, brass, x, y + 0.072, -0.221, { r: 0.014 });
    }
  b.box(1.89, 0.063, 0.21, brass, 0, 1.8, -0.357);
  b.box(0.48, 0.17, 0.34, ink, -0.51, 0.968, 0.045, { r: 0.034 });
  b.box(0.35, 0.06, 0.08, 0x76665c, -0.51, 1.119, 0.153, { r: 0.013 });
  b.box(0.25, 0.02, 0.027, 0x322c32, -0.51, 1.136, 0.199);
  // The tray a finished card slides out onto, held up by a bracket on the printer's front.
  b.box(0.27, 0.014, 0.25, ink, -0.51, 1.128, 0.31, { r: 0.004 });
  for (const s of [-1, 1]) b.box(0.012, 0.028, 0.25, ink, -0.51 + s * 0.132, 1.137, 0.31, { r: 0.004 });
  b.box(0.05, 0.1, 0.05, ink, -0.51, 1.075, 0.225, { r: 0.006 });
  for (let i = 0; i <= tier; i++) b.box(0.035, 0.018, 0.021, brass, -0.68 + i * 0.055, 1.073, 0.224);
}

export function breakfastKitchen(b: Builder) {
  b.box(2.05, 0.88, 0.95, 0x506366, 0, 0, 0, { r: 0.036 });
  b.box(2.15, 0.061, 1.02, ivory, 0, 0.889, 0, { r: 0.025 });
  for (const x of [-0.65, 0, 0.65]) {
    b.box(0.57, 0.54, 0.038, 0x6e8180, x, 0.16, 0.481);
    b.box(0.21, 0.033, 0.035, brass, x, 0.6, 0.51);
  }
  // Coffee urn and a breakfast toaster, with the right-hand tray free for cooked orders.
  b.cyl(0.176, 0.19, 0.034, ink, -0.78, 0.951, -0.12, { seg: 14 });
  b.cyl(0.177, 0.154, 0.42, 0xb18f66, -0.78, 0.992, -0.12, { seg: 14 });
  b.dome(0.179, brass, -0.78, 1.409, -0.12, Math.PI / 2, { sy: 0.38, seg: 14 });
  b.box(0.08, 0.045, 0.15, ink, -0.78, 1.064, 0.093);
  b.box(0.47, 0.22, 0.35, 0xc19b74, -0.14, 0.952, 0.025, { r: 0.037 });
  for (const z of [-0.05, 0.09]) b.box(0.31, 0.012, 0.046, ink, -0.14, 1.17, z);
  b.box(1.99, 0.32, 0.074, 0xb7b7a4, 0, 0.95, -0.438);
}

export class HotelServiceMotion extends THREE.Group {
  private part: THREE.Mesh;
  constructor(private station: 'keys' | 'grill') {
    super();
    const b = new Builder();
    if (station === 'keys') {
      b.box(0.214, 0.016, 0.168, 0xf1d9a6, 0, 0, 0, { r: 0.006 });
      b.box(0.143, 0.004, 0.027, ink, 0, 0.017, 0.038);
    } else {
      for (const z of [-0.05, 0.09]) {
        b.box(0.264, 0.13, 0.038, 0xba7740, 0, 0, z, { r: 0.018 });
        b.box(0.216, 0.084, 0.012, 0xf1c384, 0, 0.026, z + 0.023, { r: 0.006 });
      }
    }
    this.part = b.mesh();
    this.add(this.part);
    this.part.position.set(station === 'keys' ? -0.51 : -0.14, station === 'keys' ? 1.146 : 1.17, station === 'keys' ? 0.22 : 0);
    this.part.visible = false;
  }
  update(active: boolean, _time: number, phase: number) {
    this.part.visible = active;
    if (!active) return;
    if (this.station === 'keys') this.part.position.z = 0.211 + 0.128 * Math.sin(Math.PI * phase);
    else this.part.position.y = 1.053 + 0.153 * Math.pow(phase, 3);
  }
}

/** A brass bell cart in the lobby bay with a leather trunk and a carpet bag. */
export function luggageCart(b: Builder) {
  for (const x of [-0.47, 0.47])
    for (const z of [-0.21, 0.21]) {
      b.cyl(0.087, 0.087, 0.072, ink, x, 0.067, z, { rz: Math.PI / 2, seg: 12 });
    }
  b.box(1.22, 0.1, 0.65, walnut, 0, 0.165, 0, { r: 0.04 });
  b.box(1.17, 0.042, 0.6, wine, 0, 0.266, 0, { r: 0.019 });
  for (const x of [-0.54, 0.54]) {
    b.cyl(0.031, 0.031, 0.83, brass, x, 0.305, 0, { seg: 8 });
  }
  b.custom(new THREE.TorusGeometry(0.54, 0.032, 6, 24, Math.PI), brass, 0, 1.129, 0, { sy: 0.63 });
  b.sphere(0.061, brass, 0, 1.53, 0, { seg: 8 });
  b.box(0.72, 0.41, 0.47, 0x8c5c48, -0.13, 0.31, 0.03, { r: 0.051 });
  for (const x of [-0.34, 0.077]) b.box(0.053, 0.427, 0.496, 0xbd965e, x, 0.304, 0.03, { r: 0.019 });
  b.box(0.46, 0.27, 0.33, sea, -0.1, 0.724, 0.025, { r: 0.052, ry: -0.08 });
  b.torus(0.073, 0.017, walnut, -0.1, 0.996, 0.025, { sy: 0.62, seg: 10 });
}

export function lobbyWall(b: Builder, depth: number) {
  const z = -depth + 0.12;
  // A framed sunrise triptych above the concierge and breakfast stations.
  for (let i = 0; i < 3; i++) {
    const x = 3.02 + i * 1.03;
    b.box(0.97, 0.91, 0.075, walnut, x, 1.91, z);
    b.box(0.88, 0.82, 0.021, 0xc8ab86, x, 1.954, z + 0.05);
    if (i === 1) b.cyl(0.19, 0.19, 0.018, 0xefcf87, x, 2.46 - 0.009, z + 0.075, { rx: Math.PI / 2, seg: 20 });
    const hills = [
      [-0.435, 0],
      [-0.435, 0.19],
      [-0.18, 0.3 - 0.068 * i],
      [0.09, 0.21],
      [0.435, 0.29 + 0.038 * i],
      [0.435, 0],
    ];
    b.fin(hills as [number, number][], 0.018, 0x70837c, x, 2.01, z + 0.091);
    b.fin(
      [
        [-0.435, 0],
        [-0.435, 0.09],
        [0.02, 0.16 + 0.043 * i],
        [0.435, 0.095],
        [0.435, 0],
      ],
      0.018,
      0x486764,
      x,
      2.01,
      z + 0.116,
    );
  }
}

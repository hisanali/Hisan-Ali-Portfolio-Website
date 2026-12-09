import { CatmullRomCurve3, Group, Mesh, MeshLambertMaterial, TubeGeometry, Vector3 } from 'three';
import type { ThemeDef } from '../config/types';
import { Builder, MAT } from './builder';
import { flatLetters } from './shop-letters';

const cream = 0xffefd6, ink = 0x273b3b, metal = 0xb4beb8, gold = 0xf2b555;
const green = 0x6fbd81, rubber = new MeshLambertMaterial({ color: 0x263030 });

export interface PumpTicket { id: string; dispensing?: 'fuel' | 'oil'; units: number }

function letters(b: Builder, text: string, w: number, h: number, x: number, y: number, z: number, color = cream) {
  b.custom(flatLetters(text, w, h), color, x, y, z);
}

export function fuelPylon(b: Builder, x: number, t: ThemeDef) {
  b.box(0.55, 0.16, 0.5, ink, x, 0, -0.60, { r: 0.035 });
  for (const dx of [-0.17, 0.17]) b.box(0.095, 2.29, 0.13, metal, x + dx, 0.16, -0.60);
  b.fin([[-0.85,0], [0.55,0], [0.87,0.67], [-0.65,0.67]], 0.18, t.accent, x, 2.35, -0.60);
  letters(b, 'TURBO', 1.17, 0.30, x + 0.01, 2.54, -0.499);
  b.box(1.19, 0.41, 0.14, ink, x, 1.86, -0.60, { r: 0.04 });
  letters(b, 'FUEL + MART', 1.02, 0.16, x, 1.99, -0.517);
}

export function roadMartWall(b: Builder, depth: number, t: ThemeDef) {
  const z = -depth + 0.15;
  b.box(8.30, 0.50, 0.11, ink, 4.5, 2.41, z, { r: 0.04 });
  for (const x of [1.1, 7.9]) {
    b.box(0.98, 0.069, 0.027, t.accent, x, 2.66, z + 0.065);
    b.box(0.73, 0.04, 0.027, gold, x, 2.58, z + 0.065);
  }
  letters(b, 'ROAD MART', 3.55, 0.29, 4.5, 2.52, z + 0.064);
}

/** Three rows of stocked snacks face the queue, with a scale matching the existing shelf pick positions. */
export function roadSnacks(b: Builder, t: ThemeDef) {
  b.box(2.08, 0.12, 0.83, ink, 0, 0, 0, { r: 0.035 });
  b.box(2.03, 1.50, 0.12, cream, 0, 0.12, -0.30);
  for (const side of [-1, 1]) b.box(0.065, 1.51, 0.72, t.accent, side * 1.02, 0.12, 0, { r: 0.025 });
  for (const y of [0.365, 0.805, 1.245]) {
    b.box(2.05, 0.05, 0.68, cream, 0, y - 0.05, 0.03);
    b.box(2.04, 0.065, 0.046, ink, 0, y - 0.054, 0.38);
    for (const x of [-0.69, -0.23, 0.23, 0.69]) b.box(0.12, 0.032, 0.014, gold, x, y - 0.044, 0.408);
  }
  b.box(2.13, 0.24, 0.17, t.accent, 0, 1.49, -0.245, { r: 0.035 });
  letters(b, 'ROAD SNACKS', 1.51, 0.14, 0, 1.54, -0.151);
}

/** Stock stays accessible on the right-hand bench at the producer's collection position. */
export function motorStore(b: Builder, oil: boolean, tier: number, t: ThemeDef) {
  b.box(2.06, 0.11, 1.04, ink, 0, 0, 0, { r: 0.035 });
  if (oil) {
    for (const x of [-0.79, -0.29]) {
      b.cyl(0.227, 0.227, 0.85, ink, x, 0.11, -0.01, { seg: 16 });
      for (const y of [0.26, 0.72]) b.cyl(0.25, 0.25, 0.046, metal, x, y, -0.01, { seg: 16 });
      b.cyl(0.242, 0.242, 0.23, gold, x, 0.43, -0.01, { seg: 16 });
    }
    b.cyl(0.055, 0.055, 0.33, metal, -0.29, 0.96, -0.01, { seg: 8 });
    b.box(0.41, 0.056, 0.075, ink, -0.19, 1.28, -0.01);
  } else {
    b.box(0.95, 1.46, 0.76, t.accent, -0.51, 0.11, -0.05, { r: 0.055 });
    b.box(0.84, 1.26, 0.038, cream, -0.51, 0.18, 0.341, { r: 0.02 });
    for (let i = 0; i < 4; i++) b.box(0.48, 0.04, 0.024, ink, -0.51, 1.09 + i * 0.078, 0.369);
    b.box(0.05, 0.19, 0.06, metal, -0.22, 0.65, 0.38);
    letters(b, 'FUEL', 0.48, 0.17, -0.54, 0.69, 0.367, ink);
  }
  b.box(0.96, 0.58, 0.88, ink, 0.53, 0.11, 0.03, { r: 0.035 });
  b.box(0.98, 0.05, 0.93, metal, 0.53, 0.69, 0.03);
  letters(b, oil ? 'LUBE' : 'PICK UP', 0.68, 0.13, 0.53, 0.38, 0.481);
  if (tier > 0) b.box(0.70, 0.06, 0.028, tier === 2 ? gold : metal, 0.53, 0.23, 0.482);
}

export function pumpIsland(b: Builder, t: ThemeDef, number: number, cartX: number, cartZ: number) {
  const x = 1.60, z = -1.30;
  b.box(0.87, 0.085, 3.58, metal, x, 0.022, -0.15, { r: 0.04 });
  b.box(0.69, 0.14, 0.60, ink, x, 0.107, z, { r: 0.045 });
  b.box(0.64, 0.98, 0.50, t.accent, x, 0.247, z, { r: 0.055 });
  b.box(0.73, 0.63, 0.55, cream, x, 1.18, z, { r: 0.065 });
  b.box(0.56, 0.27, 0.04, ink, x, 1.365, z + 0.288, { r: 0.019 });
  letters(b, 'UNITS', 0.22, 0.072, x - 0.078, 1.46, z + 0.315);
  b.box(0.43, 0.20, 0.030, ink, x, 0.89, z + 0.267, { r: 0.02 });
  letters(b, 'TURBO', 0.36, 0.101, x, 0.938, z + 0.288);
  b.box(0.38, 0.026, 0.026, gold, x, 0.855, z + 0.263);
  b.box(0.22, 0.12, 0.037, cream, x + 0.13, 1.21, z + 0.279, { r: 0.013 });
  b.box(0.13, 0.018, 0.019, ink, x + 0.13, 1.277, z + 0.304);
  for (let i = 0; i < 3; i++) b.box(0.29, 0.023, 0.024, ink, x, 0.45 + i * 0.060, z + 0.259);
  b.box(0.095, 0.31, 0.12, ink, 1.27, 0.89, -1.04, { r: 0.025 });
  // The canopy cantilevers out from the dispenser. Its shallow leading edge keeps the car visible.
  b.box(0.20, 1.21, 0.18, metal, x, 1.81, z);
  b.fin([[-1.42,0.07], [0.91,0], [1.33,0.17], [1.43,0.35], [-1.52,0.35]], 1.13, cream, 0.86, 2.93, z);
  b.fin([[-1.53,0.2], [1.36,0.2], [1.50,0.39], [-1.60,0.39]], 1.17, t.accent, 0.86, 2.93, z);
  // Rally stripes run over the crown, where players see the canopy from the street camera.
  b.slab([[-1.36,-0.54], [-0.93,-0.54], [-0.26,0.54], [-0.69,0.54]], 0.008, cream, 0.86, 3.321, z);
  b.slab([[-0.83,-0.54], [-0.72,-0.54], [-0.05,0.54], [-0.16,0.54]], 0.008, gold, 0.86, 3.321, z);
  b.box(0.67, 0.41, 0.09, ink, 1.63, 2.96, -0.674, { r: 0.035 });
  letters(b, '0' + number, 0.46, 0.25, 1.63, 3.035, -0.619);
  b.box(1.82, 0.043, 0.12, ink, 0.78, 2.974, -1.19);
  // The footprint of the rack, the staff lane and both stock piles match the original service station.
  for (const dx of [-0.39, 0.39]) for (const dz of [-0.28, 0.28])
    b.box(0.055, 0.68, 0.055, metal, cartX + dx, 0.04, cartZ + dz);
  b.box(0.89, 0.075, 0.66, ink, cartX, 0.71, cartZ, { r: 0.025 });
  b.box(0.85, 0.21, 0.59, t.accent, cartX, 0.16, cartZ, { r: 0.025 });
}

const dock = new Vector3(1.22, 0.93, -1.02), filler = new Vector3(1.04, 0.515, 0.69);

function hose(end: Vector3, out: boolean) {
  const path = new CatmullRomCurve3([new Vector3(1.255, 1.46, -1.47),
    new Vector3(1.13, 0.85, -1.54), new Vector3(out ? 1.05 : 1.12, 0.26, out ? -0.58 : -1.36),
    new Vector3(out ? 1.06 : 1.13, out ? 0.26 : 0.47, out ? 0.39 : -1.06), end]);
  return new TubeGeometry(path, 16, 0.038, 6, false);
}

export class Dispenser extends Group {
  private line: Mesh;
  private handle: Mesh;
  private digits: Mesh[] = [];
  private greenLens: Mesh;
  private amberLens: Mesh;
  private extension = 0;
  private last = 0;

  constructor() {
    super();
    const parked = hose(dock, false), extended = hose(filler, true);
    for (const attr of ['position', 'normal'] as const) parked.morphAttributes[attr] = [extended.getAttribute(attr)];
    extended.dispose();
    this.line = new Mesh(parked, rubber);
    this.add(this.line);
    const nozzle = new Builder();
    nozzle.box(0.15, 0.16, 0.073, green, -0.053, 0.005, 0, { r: 0.025, rz: -0.36 });
    nozzle.box(0.067, 0.10, 0.049, ink, -0.065, -0.003, 0, { rz: -0.36 });
    nozzle.box(0.14, 0.047, 0.055, metal, -0.149, 0.139, 0, { rz: 0.43 });
    this.handle = nozzle.mesh();
    this.add(this.handle);
    // Only the current numeral draws. The display reports real units of fuel delivered to this car.
    for (let n = 0; n <= 9; n++) {
      const b = new Builder();
      letters(b, String(n), 0.12, 0.16, 1.79, 1.408, -0.981, 0xb6e7bf);
      const digit = b.mesh(MAT.glow, false); this.add(digit); this.digits.push(digit);
    }
    const lens = (color: number) => {
      const b = new Builder();
      b.box(0.15, 0.048, 0.012, color, 1.60, 1.675, -1.015, { r: 0.012 });
      const mesh = b.mesh(MAT.glow, false); this.add(mesh); return mesh;
    };
    this.greenLens = lens(green); this.amberLens = lens(gold);
    this.update(undefined, 0);
  }

  update(ticket: PumpTicket | undefined, time: number) {
    // Interpolate the two prebuilt hose poses without rebuilding vertices during play.
    const target = ticket?.dispensing === 'fuel' ? 1 : 0;
    const dt = Math.max(0, time - this.last);
    this.last = time;
    this.extension += (target - this.extension) * (1 - Math.exp(-16 * dt));
    this.line.morphTargetInfluences![0] = this.extension;
    this.handle.position.lerpVectors(dock, filler, this.extension);
    this.handle.rotation.z = (1 - this.extension) * -1.15;
    const units = ticket?.units ?? 0;
    this.digits.forEach((digit, i) => { digit.visible = i === units; });
    this.greenLens.visible = !ticket; this.amberLens.visible = !!ticket;
  }
}

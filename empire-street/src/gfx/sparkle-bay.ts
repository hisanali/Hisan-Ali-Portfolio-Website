import { BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial } from 'three';
import { Builder, MAT } from './builder';
import { flatLetters } from './shop-letters';

const enamel = 0xf4f6e9;
const navy = 0x193f50;
const lagoon = 0x148c99;
const mint = 0x83e3cf;
const steel = 0xaebfc2;
const amber = 0xffbd55;

export type WashPhase = 'hold' | 'soap' | 'wax' | 'rinse';

function lettering(b: Builder, text: string, w: number, h: number, x: number, y: number, z: number, ink = enamel) {
  b.custom(flatLetters(text, w, h), ink, x, y, z);
}

function droplet(b: Builder, x: number, y: number, z: number, scale: number) {
  b.push(x, y, z, 0, scale);
  b.fin([[0, 0.95], [-0.31, 0.48], [-0.33, 0.30], [-0.24, 0.10], [0, 0], [0.23, 0.08], [0.34, 0.29], [0.31, 0.49]], 0.06, mint, 0, 0, 0);
  b.pop();
}

/** Enamel direction sign on the existing central island, outside both swept paths. */
export function washPylon(b: Builder, x: number) {
  b.box(0.47, 0.12, 0.46, navy, x, 0, -0.6, { r: 0.06 });
  b.box(0.18, 1.53, 0.18, steel, x, 0.12, -0.6);
  b.box(1.38, 1.32, 0.20, navy, x, 1.55, -0.6, { r: 0.09 });
  droplet(b, x, 2.12, -0.464, 0.64);
  lettering(b, 'WASH', 1.06, 0.28, x, 1.76, -0.492);
}

export function washPlantWall(b: Builder, depth: number) {
  const z = -depth;
  b.box(5.92, 0.48, 0.10, navy, 3.5, 2.49, z + 0.08, { r: 0.04 });
  lettering(b, 'WATER TREATMENT', 3.25, 0.26, 3.5, 2.58, z + 0.14);
  // The overhead manifold feeds both dispensers, above the staff passage.
  b.box(5.75, 0.11, 0.12, lagoon, 3.50, 2.23, z + 0.19);
  for (const x of [1.37, 4.37]) {
    b.cyl(0.058, 0.058, 0.55, lagoon, x, 1.72, z + 0.20, { seg: 8 });
    b.box(0.23, 0.18, 0.19, steel, x, 2.18, z + 0.20);
  }
}

/** A ribbed chemical tote for detergent, a jacketed kettle for hot wax. */
export function chemicalStation(b: Builder, wax: boolean, tier: number) {
  const color = wax ? amber : lagoon;
  b.box(2.14, 0.13, 1.08, navy, 0, 0, 0, { r: 0.035 });
  b.box(1.04, 0.28, 0.91, steel, -0.51, 0.13, 0, { r: 0.04 });
  if (wax) {
    b.lathe([[0.31, 0], [0.47, 0.17], [0.47, 1.01], [0.40, 1.12], [0.17, 1.20]], enamel, -0.51, 0.41, 0, { seg: 16 });
    for (const y of [0.65, 1.22]) b.cyl(0.486, 0.486, 0.075, steel, -0.51, y, 0, { seg: 16 });
    b.cyl(0.14, 0.14, 0.23, navy, -0.51, 1.59, 0, { seg: 10 });
    b.torus(0.14, 0.035, amber, -0.51, 1.83, 0, { rx: Math.PI / 2, seg: 12, rings: 4 });
  } else {
    b.box(0.94, 1.03, 0.82, 0x9bd3cb, -0.51, 0.41, 0, { r: 0.10 });
    for (const x of [-0.86, -0.53, -0.19]) b.box(0.04, 0.96, 0.84, enamel, x, 0.45, 0);
    for (const y of [0.57, 0.91, 1.26]) b.box(0.97, 0.047, 0.86, steel, -0.51, y, 0);
    b.cyl(0.15, 0.15, 0.10, navy, -0.51, 1.43, 0, { seg: 10 });
  }
  // The filling head is at the back; collected stock rests on the perforated bench in front.
  b.box(0.94, 0.57, 0.92, navy, 0.54, 0.13, 0, { r: 0.05 });
  b.box(0.94, 0.040, 0.93, steel, 0.54, 0.700, 0.003);
  b.box(0.75, 0.68, 0.23, enamel, 0.54, 0.74, -0.37, { r: 0.04 });
  b.box(0.64, 0.18, 0.21, color, 0.54, 1.24, -0.19, { r: 0.026 });
  b.cyl(0.047, 0.065, 0.13, steel, 0.54, 1.13, -0.17, { seg: 8 });
  lettering(b, wax ? 'HOT WAX' : 'SOAP', 0.67, 0.13, 0.54, 0.38, 0.467);
  if (tier > 0) b.box(0.73, 0.06, 0.045, tier === 2 ? amber : mint, 0.54, 0.22, 0.467);
}

/** Rigid gantry and cart batch into the station mesh. The drive lane stays open overhead. */
export function washGantry(b: Builder, number: number, cartX: number, cartZ: number) {
  for (const side of [-1, 1]) {
    const x = side * 1.45;
    for (const z of [-1.50, 1.50]) {
      b.box(0.35, 0.16, 0.36, navy, x, 0, z, { r: 0.04 });
      b.box(0.25, 2.38, 0.28, enamel, x, 0.16, z, { r: 0.04 });
      b.box(0.28, 0.62, 0.30, lagoon, x, 0.37, z, { r: 0.035 });
    }
    b.box(0.19, 0.22, 3.23, navy, x, 2.53, 0, { r: 0.04 });
    b.box(0.11, 0.08, 3.22, mint, x + side * 0.076, 2.64, 0, { r: 0.02 });
    b.box(0.50, 0.19, 0.32, steel, side * 1.27, 2.36, -0.90, { r: 0.035 });
    b.cyl(0.065, 0.065, 0.56, steel, side * 1.18, 1.88, -0.90, { seg: 8 });
    b.box(0.12, 0.07, 3.98, amber, side * 1.10, 0.029, 0, { r: 0.025 });
  }
  // Chamfered bridge with a narrow fascia, leaving the windscreen and roof visible.
  b.fin([[-1.65,0],[-1.34,0],[-1.13,0.25],[1.13,0.25],[1.34,0],[1.65,0],[1.65,0.5],[1.36,0.7],[-1.36,0.7],[-1.65,0.5]], 0.34, lagoon, 0, 2.32, 1.50);
  lettering(b, 'BAY 0' + number, 1.30, 0.28, 0, 2.66, 1.678);
  b.box(2.82, 0.22, 0.24, steel, 0, 2.42, -1.50, { r: 0.045 });
  for (const x of [-0.76, 0, 0.76]) b.cyl(0.075, 0.045, 0.12, navy, x, 2.30, -1.50, { seg: 8 });
  b.box(0.21, 0.49, 0.12, navy, 1.45, 1.79, 1.68, { r: 0.045 });
  // A transverse trench drain collects runoff beyond the tyre guides.
  b.box(2.44, 0.02, 0.25, navy, 0, 0.026, -2.23);
  for (let i = -6; i <= 6; i++) b.box(0.075, 0.012, 0.23, steel, i * 0.18, 0.046, -2.23);
  for (const x of [-0.36, 0.36]) for (const z of [-0.24, 0.24]) {
    b.sphere(0.085, navy, cartX + x, 0.09, cartZ + z, { seg: 8, rings: 4, sx: 0.65 });
  }
  b.box(0.86, 0.51, 0.61, lagoon, cartX, 0.18, cartZ, { r: 0.055 });
  b.box(0.89, 0.075, 0.65, enamel, cartX, 0.70, cartZ, { r: 0.024 });
  b.box(0.40, 0.035, 0.035, mint, cartX, 0.56, cartZ + 0.32);
  b.box(0.76, 0.17, 0.055, navy, cartX, 0.77, cartZ - 0.30, { r: 0.025 });
}

// The sheet leaves the nozzle almost opaque and breaks into thin, translucent fingers at the bonnet.
const rinseMaterial = new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: DoubleSide });

function rinseSpray() {
  const points: number[] = [], colors: number[] = [], indices: number[] = [];
  for (const x of [-0.76, 0, 0.76]) {
    for (let strip = -2; strip <= 2; strip++) {
      const top = strip * 0.006, end = strip * 0.125;
      const len = 1.40 - (Math.abs(strip) % 2) * 0.14;
      const first = points.length / 3;
      points.push(x + top - 0.005, 0, -1.5, x + top + 0.005, 0, -1.5,
        x + end - 0.046, -len, -1.21, x + end + 0.052, -len - 0.04, -1.20);
      colors.push(0.69, 0.91, 0.96, 0.77, 0.69, 0.91, 0.96, 0.77,
        0.64, 0.86, 0.94, 0.15, 0.77, 0.94, 0.99, 0.24);
      indices.push(first, first + 1, first + 2, first + 1, first + 3, first + 2);
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(points, 3));
  geo.setAttribute('color', new Float32BufferAttribute(colors, 4));
  geo.setIndex(indices);
  return new Mesh(geo, rinseMaterial);
}

export class WashEquipment extends Group {
  private brushes: Mesh[] = [];
  private water: Mesh;
  private foam: Mesh;
  private ready: Mesh;
  private occupied: Mesh;

  constructor() {
    super();
    for (const side of [-1, 1]) {
      const brush = new Builder();
      brush.cyl(0.12, 0.12, 1.76, navy, 0, 0.16, 0, { seg: 9 });
      // Staggered soft cloth paddles leave a spiral readable even at street-camera scale.
      for (let row = 0; row < 6; row++) {
        const color = [lagoon, mint, 0x57b9be][row % 3];
        brush.cyl(0.23, 0.25, 0.265, color, 0, 0.22 + row * 0.274, 0, { seg: 10 });
        for (let blade = 0; blade < 8; blade++) {
          const angle = (blade * Math.PI / 4 + row * 0.29) * side;
          brush.push(0.23 * Math.sin(angle), 0.22 + row * 0.274, 0.23 * Math.cos(angle), angle);
          // Flared fabric vanes hang down from the hub and lap over the next layer.
          brush.fin([[-0.10, 0.24], [0.083, 0.24], [0.13, -0.033], [0.045, -0.09], [-0.09, -0.055]],
            0.055, color, 0, 0.035, 0.045, { rx: -0.49, rz: 0.16 });
          brush.pop();
        }
      }
      const mesh = brush.mesh(); mesh.position.set(side * 1.18, 0, -0.90);
      this.add(mesh); this.brushes.push(mesh);
    }
    const suds = new Builder();
    for (const side of [-1, 1]) for (let i = 0; i < 8; i++) {
      const z = -1.33 + i * 0.13;
      suds.sphere(0.075 + (i % 3) * 0.025, i % 2 ? 0xf3fff5 : 0xb9e6df,
        side * (0.82 + 0.04 * Math.sin(i)), 0.82 + 0.09 * Math.sin(i * 1.9), z,
        { sx: 0.90, sy: 0.68, sz: 1.4, seg: 7, rings: 4 });
    }
    this.foam = suds.mesh(MAT.solid, false);
    this.add(this.foam);
    this.water = rinseSpray();
    this.water.position.y = 2.29;
    this.add(this.water);
    const lamp = (color: number, y: number) => {
      const b = new Builder(); b.box(0.14, 0.14, 0.026, color, 1.45, y, 1.753, { r: 0.03 });
      const lens = b.mesh(MAT.glow, false); this.add(lens); return lens;
    };
    this.ready = lamp(0x8de6ab, 1.85); this.occupied = lamp(amber, 2.05);
    this.update(undefined, 0);
  }

  update(phase: WashPhase | undefined, time: number) {
    this.ready.visible = !phase;
    this.occupied.visible = !!phase;
    this.foam.visible = phase === 'soap';
    if (this.foam.visible) this.foam.position.y = 0.035 * Math.sin(time * 6);
    this.water.visible = phase === 'rinse';
    if (this.water.visible) this.water.scale.y = 1 + 0.050 * Math.sin(time * 12);
    if (phase === 'soap' || phase === 'wax') {
      const spin = time * (phase === 'wax' ? 4.5 : 7);
      this.brushes[0].rotation.y = spin;
      this.brushes[1].rotation.y = -spin;
    }
  }
}

import * as THREE from 'three';
import { Builder, MAT, shade } from './builder';
import type { ThemeDef } from '../config/types';

const cream = 0xffefd5,
  berry = 0xba5262,
  mint = 0x78b9ad,
  deep = 0x385b5a;
const chrome = 0xbcc8c4,
  stainless = 0x899d9c,
  rubber = 0x454b4b;

export function waferCone(b: Builder) {
  b.cyl(0.094, 0.016, 0.176, 0xcf8c4b, 0, 0, 0, { seg: 12 });
  b.cyl(0.1, 0.087, 0.027, 0xe6af6c, 0, 0.154, 0, { seg: 12 });
}

/** A continuous spiral ridge tapers and curls over at the top of the cone. */
export function softTwist() {
  const pos: number[] = [],
    rgb: number[] = [],
    indices: number[] = [];
  const vanilla = new THREE.Color(0xffefd2),
    strawberry = new THREE.Color(0xeb9ca2),
    tint = new THREE.Color();
  const sides = 14,
    levels = 16;
  for (let j = 0; j <= levels; j++) {
    const h = j / levels;
    for (let i = 0; i < sides; i++) {
      const a = (i * Math.PI * 2) / sides,
        swirl = Math.cos(a - h * Math.PI * 4.4);
      const r = (0.101 + 0.021 * swirl) * Math.pow(1 - h, 0.67);
      pos.push(Math.cos(a) * r + 0.027 * h ** 4, 0.177 * h, Math.sin(a) * r);
      tint.copy(vanilla).lerp(strawberry, Math.max(0, -swirl));
      rgb.push(tint.r, tint.g, tint.b);
      if (j < levels) {
        const lo = j * sides + i,
          next = j * sides + ((i + 1) % sides);
        indices.push(lo, lo + sides, next);
        if (j + 1 < levels) indices.push(next, lo + sides, next + sides);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

function coldBench(b: Builder, w: number, t: ThemeDef) {
  b.box(w - 0.1, 0.115, 0.84, rubber, 0, 0, 0);
  b.box(w, 0.735, 0.94, t.counter, 0, 0.105, 0, { r: 0.035 });
  for (const side of [-1, 1]) {
    const x = side * w * 0.237;
    b.box(w * 0.45, 0.586, 0.03, shade(t.counter, 0.12), x, 0.18, 0.472, { r: 0.012 });
    b.box(0.164, 0.038, 0.055, chrome, x - side * 0.27, 0.656, 0.5, { r: 0.012 });
  }
  b.box(w + 0.03, 0.09, 1, chrome, 0, 0.837, 0, { r: 0.032 });
  b.box(w + 0.015, 0.029, 0.98, cream, 0, 0.927, 0, { r: 0.012 });
}

// The cone holder, nozzle and moving twist share the same centreline.
const spoutX = -0.48,
  spoutZ = 0.235;
export function twistFreezer(b: Builder, t: ThemeDef, tier: number) {
  coldBench(b, 2.1, t);
  const trim = tier >= 2 ? 0xc5a16a : chrome;
  b.box(0.96, 0.918, 0.5, trim, spoutX, 0.965, -0.18, { r: 0.058 });
  b.box(0.82, 0.51, 0.031, deep, spoutX, 1.015, 0.083, { r: 0.013 });
  b.box(0.99, 0.42, 0.71, t.accent, spoutX, 1.469, -0.067, { r: 0.052 });
  b.box(0.87, 0.24, 0.028, cream, spoutX, 1.57, 0.292, { r: 0.013 });
  for (const [i, color] of [cream, berry].entries()) {
    const x = spoutX + (i ? 0.205 : -0.205);
    b.cyl(0.171, 0.183, 0.054, rubber, x, 1.884, -0.135, { seg: 14 });
    b.dome(0.163, color, x, 1.939, -0.135, Math.PI / 2, { sy: 0.36, seg: 14 });
    b.box(0.041, 0.17, 0.042, rubber, x, 1.637, 0.35, { rx: 0.28 });
    b.sphere(0.06, i ? berry : mint, x, 1.806, 0.375, { seg: 10, rings: 5 });
  }
  b.cyl(0.092, 0.059, 0.11, stainless, spoutX, 1.374, spoutZ, { seg: 10 });
  b.box(0.78, 0.047, 0.46, stainless, spoutX, 0.957, 0.237, { r: 0.018 });
  for (const x of [-0.28, -0.19, 0.19, 0.28]) b.box(0.022, 0.012, 0.27, rubber, spoutX + x, 1.001, 0.238);
  b.torus(0.084, 0.014, chrome, spoutX, 1.127, spoutZ, { rx: Math.PI / 2, seg: 12, rings: 4 });
  b.box(0.03, 0.13, 0.035, chrome, spoutX, 1.004, spoutZ - 0.08);
  // Cup rails straddle the four actual output slots so a finished cone stays upright.
  for (const x of [0.43, 0.81]) {
    b.box(0.024, 0.108, 0.57, trim, x - 0.061, 0.956, 0.05);
    for (const z of [-0.14, 0.24]) b.torus(0.062, 0.012, trim, x, 1.063, z, { rx: Math.PI / 2, seg: 12, rings: 4 });
  }
  for (let i = 0; i < 5; i++) b.box(0.02, 0.029, 0.24, rubber, spoutX - 0.482, 1.09 + i * 0.063, -0.17);
  b.box(0.174, 0.084, 0.022, deep, spoutX, 1.652, 0.312, { r: 0.008 });
  b.box(0.11, 0.014, 0.013, 0xa9c5ae, spoutX, 1.699, 0.329);
  if (tier >= 1) b.box(0.35, 0.074, 0.018, trim, spoutX, 1.85, -0.29, { r: 0.008 });
  return [spoutX, 1.47, spoutZ] as [number, number, number];
}

const mixerX = -0.027,
  mixerZ = 0.09;
export function shakeMixer(b: Builder, t: ThemeDef, tier: number) {
  coldBench(b, 2.3, t);
  const trim = tier >= 2 ? 0xc5a16a : chrome;
  b.box(0.65, 0.073, 0.66, deep, mixerX, 0.96, -0.04, { r: 0.034 });
  b.box(0.23, 0.71, 0.17, trim, mixerX, 1.027, -0.245, { r: 0.052 });
  b.box(0.32, 0.25, 0.58, t.accent, mixerX, 1.635, -0.052, { r: 0.085 });
  b.cyl(0.105, 0.078, 0.048, rubber, mixerX, 1.591, mixerZ, { seg: 12 });
  b.cyl(0.015, 0.018, 0.28, stainless, mixerX, 1.314, mixerZ, { seg: 8 });
  b.lathe(
    [
      [0.079, 0],
      [0.112, 0.024],
      [0.159, 0.334],
      [0.149, 0.334],
      [0.132, 0.236],
    ],
    trim,
    mixerX,
    1.033,
    mixerZ,
    { seg: 16 },
  );
  b.cyl(0.142, 0.13, 0.025, 0xe9aaad, mixerX, 1.321, mixerZ, { seg: 14 });
  b.box(0.081, 0.05, 0.036, deep, mixerX, 1.712, 0.242, { r: 0.012 });
  b.cyl(0.132, 0.113, 0.035, trim, mixerX, 1.862, -0.14, { seg: 14 });
  for (const side of [-1, 1]) for (let i = 0; i < 4; i++) b.box(0.023, 0.074, 0.018, deep, mixerX + side * 0.155, 1.723, -0.178 + i * 0.057);
  b.cyl(0.151, 0.146, 0.019, cream, mixerX, 1.299, mixerZ, { seg: 16 });
  // Syrup pumps live against the splashback, away from the milk and finished shakes.
  for (const [i, color] of [0xb46068, 0xa57b56].entries()) {
    const x = 0.64 + i * 0.23;
    b.lathe(
      [
        [0.063, 0],
        [0.078, 0.03],
        [0.076, 0.218],
        [0.038, 0.244],
      ],
      color,
      x,
      0.959,
      -0.37,
      { seg: 10 },
    );
    b.cyl(0.031, 0.031, 0.072, chrome, x, 1.201, -0.37, { seg: 8 });
    b.box(0.035, 0.021, 0.092, cream, x, 1.27, -0.346);
  }
  if (tier >= 1) b.box(0.164, 0.047, 0.017, cream, mixerX, 1.816, 0.218);
  return [mixerX, 1.615, mixerZ] as [number, number, number];
}

export class ParlourMotion extends THREE.Group {
  private moving: THREE.Mesh;
  private stream?: THREE.Mesh;
  constructor(private kind: 'softserve' | 'blender') {
    super();
    this.name = kind === 'softserve' ? 'twist-dispensing' : 'shake-mixing';
    this.visible = false;
    const b = new Builder();
    if (kind === 'softserve') {
      waferCone(b);
      const cone = b.mesh(MAT.solid, false);
      cone.position.set(spoutX, 1.006, spoutZ);
      this.add(cone);
      const strand = new Builder();
      strand.cyl(0.027, 0.032, 1, cream, 0, 0, 0, { seg: 8 });
      this.stream = strand.mesh(MAT.solid, false);
      this.add(this.stream);
      this.moving = new THREE.Mesh(softTwist(), MAT.solid);
      this.moving.position.set(spoutX, 1.182, spoutZ);
    } else {
      // Highlights in the liquid revolve around the fixed spindle inside the metal cup.
      for (let i = 0; i < 3; i++) {
        const a = i * 2.094;
        b.sphere(0.038, cream, Math.sin(a) * 0.084, 0, Math.cos(a) * 0.084, { sy: 0.16, sz: 0.49, ry: a, seg: 8, rings: 4 });
      }
      this.moving = b.mesh(MAT.solid, false);
      this.moving.position.set(mixerX, 1.349, mixerZ);
    }
    this.add(this.moving);
  }

  update(active: boolean, time: number, phase: number) {
    this.visible = active;
    if (!active) return;
    if (this.kind === 'softserve') {
      this.moving.scale.y = 0.16 + 0.91 * Math.min(1, phase * 1.38);
      this.moving.rotation.y = phase * Math.PI * 2;
      const top = this.moving.position.y + 0.17 * this.moving.scale.y;
      this.stream!.position.set(spoutX, top, spoutZ);
      this.stream!.scale.y = 1.38 - top;
    } else this.moving.rotation.y = time * 8;
  }
}

/** Wall-mounted menu, printed directly into the existing wall canvas. Coordinates run up the wall. */
export function parlourMenu(c: CanvasRenderingContext2D, w: number, h: number) {
  c.save();
  c.scale(w / 660, -h / 120);
  c.translate(0, -120);
  c.fillStyle = '#f9ebd7';
  c.fillRect(0, 0, 660, 120);
  const path = (color: string, shape: string) => {
    c.fillStyle = color;
    c.fill(new Path2D(shape));
  };
  path('#cf7b7e', 'M0 8Q60 23 118 8T238 8T358 8T478 8T598 8T718 8V0H0Z');
  path('#9bbdb1', 'M0 99Q70 85 138 100T280 100T425 99T567 97T700 96V120H0Z');
  c.fillStyle = '#743f45';
  c.font = 'italic bold 29px Georgia';
  c.textAlign = 'left';
  c.fillText('Soft Serve', 95, 61);
  c.fillText('Hand-spun Shakes', 387, 61);
  c.fillStyle = '#40645d';
  c.font = 'bold 11px Arial';
  c.fillText('VANILLA  &  BERRY', 99, 79);
  c.fillText('FROM THE MIXER', 391, 79);
  path('#c99058', 'M41 65L68 65L55 97Z');
  path('#d38583', 'M32 64Q28 54 38 48Q34 40 46 34Q50 30 51 20Q68 26 66 38Q80 42 74 51Q84 62 70 67Z');
  path('#fff3dc', 'M36 51Q60 55 70 44Q75 54 65 57Q53 62 34 58Z M45 38Q58 38 62 31Q65 41 47 44Z');
  path('#c58081', 'M330 48H360L355 91H337Z');
  path('#fff4df', 'M328 47Q325 40 334 39Q337 28 345 36Q360 33 359 43L362 47Z');
  path('#527d75', 'M349 38L355 18L359 19L353 39Z M332 59H358V65H333Z');
  c.restore();
}

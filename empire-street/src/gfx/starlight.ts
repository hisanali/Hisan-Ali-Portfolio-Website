import * as THREE from 'three';
import { Builder, shade } from './builder';
import { flatLetters } from './shop-letters';
import { FEATURE_TITLES, type CinemaFeature } from './cinema-film';
import type { ThemeDef } from '../config/types';
import type { WorkLight } from './models';

const plum = 0x493249,
  ink = 0x292531,
  velvet = 0x94364b,
  brass = 0xc99c61,
  cream = 0xffeac5,
  steel = 0x91999d,
  walnut = 0x6b4942,
  graphite = 0x3a3942;
type Concession = 'printer' | 'popper' | 'fountain';

function letters(b: Builder, label: string, x: number, y: number, z: number, w: number, h: number, color = cream) {
  b.custom(flatLetters(label, w, h), color, x, y, z);
}

function poster(b: Builder, feature: CinemaFeature, x: number) {
  const train = feature === 'express';
  b.push(x, 0.04, 0.105);
  b.box(1.84, 1.27, 0.078, brass, 0, 0, 0, { r: 0.029 });
  b.box(1.75, 1.18, 0.03, train ? 0x294653 : 0xc47c5b, 0, 0.044, 0.049);
  b.sphere(0.12, train ? 0xf2d29c : 0xffdd9e, 0.49, 0.999, 0.071, { seg: 12, rings: 6, sz: 0.08 });
  b.fin(
    [
      [-0.83, 0.42],
      [-0.83, 0.63],
      [-0.5, 0.83],
      [-0.22, 0.7],
      [0.12, 0.9],
      [0.57, 0.67],
      [0.83, 0.85],
      [0.83, 0.42],
    ],
    0.012,
    train ? 0x547780 : 0x875f68,
    0,
    0,
    0.076,
  );
  if (train) {
    b.box(1.14, 0.194, 0.018, 0xc98261, -0.178, 0.452, 0.094);
    b.fin(
      [
        [-0.2, 0],
        [0.24, 0],
        [0.23, 0.07],
        [0.04, 0.2],
        [-0.2, 0.2],
      ],
      0.018,
      0xe0a16f,
      0.53,
      0.45,
      0.097,
    );
    for (let i = 0; i < 6; i++) b.box(0.091, 0.064, 0.009, cream, -0.64 + i * 0.19, 0.548, 0.108);
    b.box(1.6, 0.027, 0.012, ink, 0, 0.416, 0.093);
  } else {
    b.fin(
      [
        [-0.55, 0],
        [-0.6, 0.16],
        [-0.52, 0.18],
        [-0.43, 0.07],
        [-0.05, 0.09],
        [0.26, 0.18],
        [0.35, 0.17],
        [0.16, 0.066],
        [0.48, 0.059],
        [0.56, 0.009],
        [0.42, -0.019],
        [-0.18, -0.02],
        [-0.54, -0.005],
      ],
      0.022,
      cream,
      0,
      0.635,
      0.099,
      { rz: 0.1 },
    );
    b.box(1.6, 0.031, 0.011, 0xb6c5b1, 0, 0.421, 0.091);
  }
  letters(b, FEATURE_TITLES[feature].toUpperCase(), 0, 0.167, 0.083, 1.52, 0.205);
  b.pop();
}

export class CinemaProgramme extends THREE.Group {
  private readonly titles: Record<CinemaFeature, THREE.Mesh>;
  private readonly admitting: THREE.Mesh;
  private readonly screening: THREE.Mesh;
  constructor() {
    super();
    this.name = 'cinema-programme';
    const b = new Builder();
    b.box(7.42, 1.48, 0.16, plum, 0, 0, 0, { r: 0.053 });
    b.box(7.28, 0.047, 0.043, brass, 0, 1.381, 0.091);
    poster(b, 'coast', -2.48);
    poster(b, 'express', -0.46);
    letters(b, 'SCREEN ONE', 1.97, 1.08, 0.091, 2.0, 0.18, brass);
    b.box(2.99, 0.91, 0.063, ink, 1.97, 0.126, 0.098, { r: 0.025 });
    this.add(b.mesh());
    const title = (feature: CinemaFeature) => {
      const face = new Builder();
      letters(face, FEATURE_TITLES[feature].toUpperCase(), 1.97, 0.69, 0.135, 2.77, 0.233);
      const mesh = face.mesh();
      mesh.name = 'title-' + feature;
      return mesh;
    };
    this.titles = { coast: title('coast'), express: title('express') };
    const caption = (label: string) => {
      const face = new Builder();
      letters(face, label, 1.97, 0.284, 0.135, 2.22, 0.209);
      return face.mesh();
    };
    this.admitting = caption('DOORS OPEN');
    this.screening = caption('IN SESSION');
    this.admitting.name = 'doors-open';
    this.screening.name = 'in-session';
    this.add(this.titles.coast, this.titles.express, this.admitting, this.screening);
    this.update('coast', true, true);
  }
  update(feature: CinemaFeature, doors: boolean, powered: boolean) {
    this.titles.coast.visible = powered && feature === 'coast';
    this.titles.express.visible = powered && feature === 'express';
    this.admitting.visible = powered && doors;
    this.screening.visible = powered && !doors;
  }
}

export function auditoriumRow(b: Builder, theme: ThemeDef, rowLetter: string) {
  const cloth = theme.accent,
    panel = shade(cloth, -0.18);
  b.box(2.47, 0.055, 0.63, ink, 0, 0.015, 0.03, { r: 0.022 });
  b.box(2.26, 0.092, 0.09, steel, 0, 0.17, 0.07);
  for (const x of [-0.8, 0, 0.8]) {
    b.box(0.2, 0.245, 0.29, ink, x, 0.06, 0.095, { r: 0.024 });
    b.box(0.625, 0.105, 0.485, plum, x, 0.225, -0.01, { r: 0.045 });
    b.box(0.62, 0.112, 0.472, cloth, x, 0.3, -0.02, { r: 0.053 });
    b.box(0.657, 0.59, 0.145, panel, x, 0.345, 0.251, { r: 0.069, rx: 0.1 });
    b.box(0.587, 0.37, 0.114, cloth, x, 0.439, 0.185, { r: 0.048, rx: 0.1 });
    b.box(0.55, 0.18, 0.16, shade(cloth, 0.08), x, 0.754, 0.23, { r: 0.067, rx: 0.1 });
    // The sculpted rear shell is the side players see from the street.
    b.box(0.535, 0.331, 0.033, walnut, x, 0.447, 0.325, { r: 0.016, rx: 0.1 });
    b.box(0.415, 0.022, 0.019, brass, x, 0.696, 0.349, { r: 0.008 });
  }
  for (let j = 0; j < 4; j++) {
    const x = (j - 1.5) * 0.8;
    b.fin(
      [
        [-0.18, 0.1],
        [0.21, 0.1],
        [0.23, 0.55],
        [0.12, 0.61],
        [-0.19, 0.53],
      ],
      0.082,
      plum,
      x,
      0,
      0.016,
      { ry: Math.PI / 2 },
    );
    b.box(0.123, 0.067, 0.456, walnut, x, 0.511, 0.018, { r: 0.033 });
    b.cyl(0.046, 0.042, 0.012, ink, x, 0.578, -0.117, { seg: 10 });
    b.torus(0.045, 0.008, brass, x, 0.592, -0.117, { rx: -Math.PI / 2, seg: 10, rings: 4 });
  }
  b.box(0.255, 0.144, 0.047, ink, -0.8, 0.409, 0.347, { r: 0.015 });
  letters(b, rowLetter, -0.8, 0.433, 0.374, 0.165, 0.096);
}

export function screenSurround(b: Builder, w: number, theme: ThemeDef) {
  b.box(w + 0.38, 2.36, 0.13, ink, 0, 0.965, -0.012);
  b.box(w + 0.54, 0.07, 0.16, brass, 0, 3.316, -0.003);
  b.box(w + 1.16, 0.17, 0.24, plum, 0, 3.389, 0.02, { r: 0.03 });
  b.box(w + 1.07, 0.037, 0.047, brass, 0, 3.486, 0.153);
  b.box(w + 1.12, 0.25, 0.42, ink, 0, 0.085, 0.105, { r: 0.035 });
  b.box(w + 0.91, 0.091, 0.354, walnut, 0, 0.34, 0.11, { r: 0.025 });
  for (const side of [-1, 1]) {
    b.box(0.41, 2.9, 0.22, plum, side * (w / 2 + 0.3), 0.471, 0.02);
    for (let i = 0; i < 4; i++) {
      const x = side * (w / 2 + 0.085 + i * 0.109);
      b.cyl(0.088, 0.079, 2.88 + i * 0.010, i % 2 ? shade(theme.accent, -0.16) : theme.accent, x, 0.476, 0.105, { seg: 10, sz: 1.18 });
    }
    b.box(0.51, 0.063, 0.236, brass, side * (w / 2 + 0.245), 1.13, 0.1, { r: 0.018 });
    b.box(0.49, 0.48, 0.24, ink, side * (w / 2 - 0.32), 0.477, 0.005, { r: 0.023 });
    for (let j = 0; j < 5; j++) b.box(0.361, 0.02, 0.017, 0x53505a, side * (w / 2 - 0.32), 0.573 + j * 0.064, 0.132);
  }
}

function cabinet(b: Builder, w: number, tier: number) {
  b.box(w - 0.16, 0.095, 0.81, ink, 0, 0.008, 0, { r: 0.034 });
  b.box(w - 0.07, 0.735, 0.91, plum, 0, 0.108, 0, { r: 0.042 });
  for (const side of [-1, 1]) {
    const x = side * w * 0.236;
    b.box(w * 0.445, 0.564, 0.03, walnut, x, 0.172, 0.463, { r: 0.014 });
    b.box(0.19, 0.028, 0.036, brass, x, 0.61, 0.491);
  }
  b.box(w, 0.1, 1.01, steel, 0, 0.842, 0, { r: 0.034 });
  b.box(w - 0.07, 0.024, 0.02, tier >= 2 ? cream : brass, 0, 0.809, 0.464);
}

export function concessionMachine(b: Builder, kind: Concession, tier: number): WorkLight | undefined {
  const x = -0.46;
  cabinet(b, kind === 'printer' ? 1.7 : 2.12, tier);
  if (kind === 'printer') {
    b.box(0.71, 0.343, 0.6, ink, x, 0.943, -0.06, { r: 0.061 });
    b.box(0.62, 0.16, 0.4, velvet, x, 1.274, -0.1, { r: 0.049 });
    for (const side of [-1, 1]) b.box(0.042, 0.2, 0.054, brass, x + side * 0.202, 1.366, -0.16);
    b.cyl(0.123, 0.123, 0.326, cream, x, 1.515 - 0.163, -0.16, { rz: Math.PI / 2, seg: 16 });
    b.cyl(0.047, 0.047, 0.42, walnut, x, 1.515 - 0.21, -0.16, { rz: Math.PI / 2, seg: 10 });
    b.box(0.422, 0.072, 0.03, brass, x, 1.075, 0.248, { r: 0.013 });
    b.box(0.347, 0.036, 0.019, ink, x, 1.088, 0.269);
    b.box(0.54, 0.032, 0.35, walnut, x, 0.949, 0.299, { rx: 0.07, r: 0.01 });
    return;
  }
  if (kind === 'popper') {
    b.box(1.09, 0.083, 0.78, brass, x, 0.946, -0.042, { r: 0.025 });
    for (const off of [-0.48, 0.48]) for (const z of [-0.37, 0.291]) b.box(0.042, 0.92, 0.045, brass, x + off, 1.023, z);
    b.box(0.96, 0.75, 0.035, 0xcd9d74, x, 1.077, -0.38);
    b.box(1.13, 0.145, 0.84, velvet, x, 1.924, -0.044, { r: 0.033 });
    b.box(1.0, 0.032, 0.67, cream, x, 1.889, -0.041, { r: 0.012 });
    letters(b, 'POPCORN', x, 1.96, 0.383, 0.88, 0.09);
    b.box(0.058, 0.32, 0.058, steel, x, 1.578, -0.17);
    for (let i = 0; i < 25; i++) {
      const a = i * 2.4,
        rad = 0.386 * Math.sqrt(i / 25);
      b.sphere(
        0.082,
        i % 4 ? 0xf7d389 : 0xffeab6,
        x + Math.cos(a) * rad,
        1.058 + 0.13 * (1 - i / 25),
        -0.033 + Math.sin(a) * rad * 0.78,
        { seg: 6, rings: 4 },
      );
    }
    return [x, 1.889, -0.041];
  }
  b.box(1.03, 0.74, 0.36, ink, x, 0.945, -0.256, { r: 0.04 });
  b.box(1.12, 0.31, 0.51, velvet, x, 1.56, -0.16, { r: 0.047 });
  for (const [i, color] of [0xca7459, 0xcbac54, 0x63998b].entries()) {
    const cx = x + (i - 1) * 0.328;
    b.box(0.279, 0.201, 0.041, color, cx, 1.62, 0.105, { r: 0.019 });
    b.box(0.11, 0.029, 0.009, cream, cx, 1.716, 0.13);
    b.cyl(0.05, 0.037, 0.102, graphite, cx, 1.46, 0.078, { seg: 10 });
    b.box(0.04, 0.19, 0.026, steel, cx, 1.288, 0.017, { rx: 0.11 });
  }
  b.box(1.06, 0.051, 0.398, steel, x, 0.946, 0.117, { r: 0.019 });
  for (let i = 0; i < 8; i++) b.box(0.015, 0.009, 0.29, graphite, x + (i - 3.5) * 0.113, 0.998, 0.132);
  b.cyl(0.078, 0.052, 0.221, velvet, x, 1.008, 0.084, { seg: 12 });
  b.cyl(0.08, 0.077, 0.023, cream, x, 1.215, 0.084, { seg: 12 });
  return [x, 1.557, 0.079];
}

/** Each moving part is driven by the producer's actual work signal on both clients. */
export class ConcessionMotion extends THREE.Group {
  private readonly moving: THREE.Mesh;
  private kernels?: THREE.Mesh;
  constructor(private kind: Concession) {
    super();
    this.name = 'concession-' + kind;
    const b = new Builder();
    if (kind === 'printer') {
      b.box(0.316, 0.012, 0.216, cream, 0, 0.005, 0.108, { r: 0.005 });
      b.box(0.047, 0.006, 0.2, velvet, -0.101, 0.017, 0.106);
      for (let j = 0; j < 3; j++) b.box(0.108 - j * 0.018, 0.005, 0.008, ink, 0.035, 0.018, 0.043 + j * 0.04);
    } else if (kind === 'popper') {
      b.lathe(
        [
          [0.05, -0.24],
          [0.145, -0.195],
          [0.208, -0.092],
          [0.212, -0.017],
          [0.202, 0],
          [0.186, -0.025],
          [0.178, -0.09],
        ],
        steel,
        0,
        0,
        0,
        { seg: 14 },
      );
      b.cyl(0.205, 0.195, 0.023, brass, 0, -0.022, 0, { seg: 14 });
      b.box(0.091, 0.039, 0.042, ink, 0, -0.001, 0, { r: 0.009 });
      const fall = new Builder();
      for (const [dx, dy, dz] of [
        [-0.05, 0.02, 0.013],
        [0.035, 0.07, -0.023],
        [0.005, 0, 0.033],
      ])
        fall.sphere(0.038, cream, dx, dy, dz, { seg: 6, rings: 4 });
      this.kernels = fall.mesh();
      this.kernels.name = 'falling-kernels';
      this.add(this.kernels);
    } else b.cyl(0.012, 0.011, 0.234, 0x9b684b, 0, -0.234, 0, { seg: 7 });
    this.moving = b.mesh();
    this.moving.name = kind === 'printer' ? 'ticket-strip' : kind === 'popper' ? 'kettle' : 'soda-stream';
    this.add(this.moving);
    this.update(false, 0, 0);
  }
  update(active: boolean, _time: number, phase: number) {
    const p = active ? Math.max(0, Math.min(1, phase)) : 0;
    if (this.kind === 'printer') {
      this.moving.position.set(-0.46, 1.098, 0.277);
      this.moving.rotation.x = 0.4;
      this.moving.scale.z = active ? 0.22 + 0.78 * p : 0.18;
    } else if (this.kind === 'popper') {
      const tip = Math.sin(Math.PI * Math.max(0, Math.min(1, (p - 0.42) / 0.52)));
      this.moving.position.set(-0.46, 1.606, -0.133);
      this.moving.rotation.x = tip * 0.98;
      this.kernels!.visible = active && p > 0.54 && p < 0.81;
      if (this.kernels!.visible) this.kernels!.position.set(-0.46, 1.44 - (p - 0.54) * 0.93, 0.012 + (p - 0.54) * 0.36);
    } else {
      this.moving.position.set(-0.46, 1.464, 0.078);
      this.moving.visible = active && p > 0.18 && p < 0.83;
    }
  }
}

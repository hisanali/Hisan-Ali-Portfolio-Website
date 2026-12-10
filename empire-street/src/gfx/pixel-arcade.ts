import * as THREE from 'three';
import { Builder, disposeObject, MAT, shade } from './builder';
import { CABINET_GAMES } from './arcade-screens';
import { flatLetters } from './shop-letters';

// Pixel Arcade: the token machine, the game cabinets, and the claw machine the player plays
// themselves, with the plush toys it gives out and the shelf that shows the ones won so far.

const PURPLE = 0x2b2340, PURPLE_L = 0x3d3359, INK = 0x15161c, CHROME = 0xc9d1d9;

/** A freestanding brass change wheel feeds the real token tray on the right. */
export function tokenMachine(b: Builder, tier: number) {
  const trim = tier >= 2 ? 0xffce74 : 0xc99256;
  b.box(2.1, 0.86, 1.0, PURPLE, 0, 0, 0, { r: 0.06 });
  b.box(2.16, 0.08, 1.06, PURPLE_L, 0, 0.86, 0, { r: 0.03 });
  b.box(2.12, 0.1, 0.04, trim, 0, 0.62, 0.5);
  // the changer
  b.box(0.92, 1.22, 0.72, 0x3a2f5c, -0.48, 0.94, -0.1, { r: 0.06 });
  b.cyl(0.455, 0.455, 0.2, trim, -0.48, 1.86, 0.12, { rx: Math.PI / 2, seg: 18 });
  b.cyl(0.376, 0.376, 0.055, 0x724f42, -0.48, 1.94, 0.237, { rx: Math.PI / 2, seg: 18 });
  b.cyl(0.303, 0.303, 0.065, 0xeac07c, -0.48, 1.936, 0.277, { rx: Math.PI / 2, seg: 18 });
  b.fin(
    [
      [0, 0.19],
      [0.064, 0.06],
      [0.19, 0],
      [0.064, -0.06],
      [0, -0.19],
      [-0.064, -0.06],
      [-0.19, 0],
      [-0.064, 0.06],
    ],
    0.037,
    0x916446,
    -0.48,
    1.97,
    0.327
  );
  b.box(0.66, 0.23, 0.08, INK, -0.48, 1.47, 0.285);
  b.custom(flatLetters('TOKENS', 0.53, 0.135), 0xa6e2cc, -0.48, 1.516, 0.335);
  b.box(0.45, 0.13, 0.1, 0x827688, -0.48, 1.15, 0.3);
  b.box(0.32, 0.054, 0.018, INK, -0.48, 1.19, 0.36);
  b.box(0.52, 0.064, 0.28, trim, -0.48, 1.03, 0.33);
  // the tray
  b.box(0.72, 0.035, 0.74, 0xfdfdf8, 0.62, 0.94, 0.05, { r: 0.015 });
  if (tier >= 1) for (const x of [0.32, 0.92]) b.cyl(0.03, 0.03, 0.34, CHROME, x, 0.94, -0.36, { seg: 6 });
  if (tier >= 1) b.box(0.74, 0.12, 0.05, trim, 0.62, 1.28, -0.36, { r: 0.02 });
}

/** Side panels wrap around a tilted CRT, control shelf and overhanging marquee. */
export function arcadeCabinet(b: Builder, game: number) {
  const { body, trim, title } = CABINET_GAMES[game];
  b.box(1.04, 0.1, 0.84, INK, 0, 0, -0.005);
  b.box(0.9, 0.87, 0.64, body, 0, 0.1, -0.055);
  b.box(0.87, 1.04, 0.46, INK, 0, 0.969, -0.13);
  const cheek: [number, number][] = [
    [-0.43, 0.07],
    [0.35, 0.07],
    [0.29, 0.77],
    [0.53, 0.93],
    [0.53, 1.07],
    [0.31, 1.16],
    [0.07, 1.82],
    [0.41, 1.9],
    [0.41, 2.14],
    [-0.37, 2.14],
    [-0.43, 1.97],
  ];
  for (const sign of [-1, 1]) {
    b.fin(cheek, 0.066, body, sign * 0.479, 0, 0, { ry: -Math.PI / 2 });
    b.fin(
      [
        [-0.37, 0.28],
        [-0.08, 0.43],
        [0.22, 0.71],
        [0.21, 0.81],
        [-0.1, 0.56],
        [-0.37, 0.42],
      ],
      0.016,
      trim,
      sign * 0.52,
      0,
      0,
      { ry: -Math.PI / 2 }
    );
  }
  b.box(0.91, 0.68, 0.072, 0x111823, 0, 1.14, 0.23, { rx: -0.4 });
  b.box(0.95, 0.13, 0.49, 0x37384a, 0, 0.975, 0.283, { rx: 0.1 });
  b.box(0.94, 0.04, 0.042, trim, 0, 0.988, 0.515);
  b.cyl(0.034, 0.044, 0.12, CHROME, -0.23, 1.1, 0.38, { seg: 8 });
  b.sphere(0.074, trim, -0.23, 1.235, 0.38, { seg: 9 });
  for (let i = 0; i < 3; i++)
    b.cyl(0.047, 0.052, 0.036, i === 1 ? 0xffdf96 : trim, 0.045 + i * 0.106, 1.095, 0.36 + (i % 2) * 0.082, { seg: 9 });
  b.box(0.32, 0.35, 0.06, 0x292d3a, 0, 0.25, 0.283);
  b.box(0.15, 0.035, 0.025, 0xa0a3a1, 0, 0.49, 0.323);
  b.box(0.92, 0.225, 0.35, INK, 0, 1.884, 0.22);
  b.box(0.926, 0.054, 0.69, shade(body, -0.13), 0, 2.075, -0.031);
  b.box(0.93, 0.044, 0.38, trim, 0, 2.101, 0.22);
  b.custom(flatLetters(title, 0.8, 0.132), 0xffe7ac, 0, 1.935, 0.406);
}

/** The eight plush toys the claw machine gives out, from the commonest to the rarest. */
export const PLUSHIES: { name: string; color: number; belly: number; ears: 'round' | 'long' | 'point' | 'none' | 'fins' | 'horns'; weight: number }[] = [
  { name: 'Bear', color: 0xb07a4f, belly: 0xe9c9a1, ears: 'round', weight: 16 },
  { name: 'Bunny', color: 0xf3f0ea, belly: 0xf7c6d4, ears: 'long', weight: 16 },
  { name: 'Cat', color: 0xf2a65a, belly: 0xfff1de, ears: 'point', weight: 14 },
  { name: 'Frog', color: 0x6cc47a, belly: 0xe6f5c9, ears: 'none', weight: 14 },
  { name: 'Penguin', color: 0x2f3542, belly: 0xfdfdf8, ears: 'fins', weight: 12 },
  { name: 'Duck', color: 0xffd34d, belly: 0xfff3b8, ears: 'none', weight: 12 },
  { name: 'Octopus', color: 0xb36bd6, belly: 0xe7c6f2, ears: 'none', weight: 10 },
  { name: 'Dragon', color: 0x2fa66a, belly: 0xf7d774, ears: 'horns', weight: 6 },
];

/** A plush toy about 0.3 tall, sitting at the origin facing +z. */
export function plush(b: Builder, i: number, s = 1) {
  const p = PLUSHIES[i];
  b.push(0, 0, 0, 0, s);
  b.sphere(0.11, p.color, 0, 0.1, 0, { seg: 10 });
  b.sphere(0.075, p.belly, 0, 0.09, 0.055, { seg: 8 });
  b.sphere(0.095, p.color, 0, 0.25, 0.01, { seg: 10 });
  for (const x of [-0.034, 0.034]) b.sphere(0.014, INK, x, 0.27, 0.09, { seg: 6 });
  if (p.name === 'Duck') b.box(0.07, 0.025, 0.06, 0xf28c28, 0, 0.235, 0.1, { r: 0.01 });
  else b.sphere(0.022, shade(p.belly, -0.15), 0, 0.235, 0.092, { seg: 6 });
  for (const side of [-1, 1]) {
    const x = side * 0.06;
    if (p.ears === 'round') b.sphere(0.035, p.color, side * 0.07, 0.33, 0, { seg: 6 });
    else if (p.ears === 'long') b.box(0.04, 0.15, 0.03, p.color, side * 0.035, 0.31, 0, { r: 0.015, rz: -side * 0.15 });
    else if (p.ears === 'point') b.cone(0.035, 0.07, p.color, side * 0.055, 0.31, 0, { seg: 4, rz: -side * 0.3 });
    else if (p.ears === 'horns') b.cone(0.02, 0.07, 0xfff3d6, side * 0.045, 0.32, 0, { seg: 5, rz: -side * 0.25 });
    else if (p.ears === 'fins') b.box(0.03, 0.11, 0.05, p.color, side * 0.115, 0.06, 0, { r: 0.012, rz: side * 0.35 });
    // little feet, or tentacles for the octopus
    if (p.name === 'Octopus') for (const z of [-0.05, 0.05]) b.cyl(0.02, 0.02, 0.06, p.color, x, -0.01, z, { seg: 5 });
    else b.sphere(0.035, p.color, x, 0.02, 0.06, { seg: 6 });
  }
  if (p.name === 'Dragon') for (let k = 0; k < 3; k++) b.cone(0.018, 0.04, 0xf7d774, 0, 0.2 - k * 0.06, -0.1 + k * 0.01, { seg: 4, rx: -0.6 });
  b.pop();
}

/**
 * Where the claw machine stands in the arcade's own frame, turned to face the back of the shop
 * (the camera, across the road), and the spot in front of it where the player plays.
 */
/** The prize shelf stands against the arcade's right-hand wall, facing into the room. */
export const PRIZE_SHELF = { x: 15.72, z: -4.8 };

export const CLAW = { x: 13.7, z: -7.9, spot: [13.7, -9.2] as [number, number], w: 1.24, d: 1.14 };

/**
 * The claw machine: a glass case of plushies with a claw on a gantry. It faces +z: the player
 * stands in front, the claw swings over the pile, drops, closes on a toy and carries it to the
 * chute at the front left.
 */
export class ClawMachine extends THREE.Group {
  private gantry = new THREE.Group();
  private cable: THREE.Mesh;
  private claw = new THREE.Group();
  private fingers: THREE.Object3D[] = [];
  private prize: THREE.Object3D | null = null;
  private t = -1;
  private aim = new THREE.Vector2();
  private won = 0;
  private done: (() => void) | null = null;
  private readonly top = 2.02;

  constructor() {
    super();
    const b = new Builder(), glass = new Builder(), glow = new Builder();
    // cabinet, prize chute, coin slot and stick
    b.box(1.2, 0.86, 1.1, 0xf472b6, 0, 0, 0, { r: 0.05 });
    b.box(1.24, 0.06, 1.14, 0xfdf2f8, 0, 0.86, 0, { r: 0.02 });
    b.box(0.36, 0.3, 0.04, INK, -0.36, 0.3, 0.56);
    b.box(0.34, 0.1, 0.3, 0x3a2f5c, -0.36, 0.92, 0.39);
    b.box(0.5, 0.09, 0.2, 0x2b2d33, 0.22, 0.88, 0.48, { r: 0.02 });
    b.cyl(0.016, 0.016, 0.09, INK, 0.12, 0.96, 0.5, { seg: 6 });
    b.sphere(0.035, 0xfacc15, 0.12, 1.06, 0.5, { seg: 8 });
    b.cyl(0.035, 0.035, 0.02, 0x4ade80, 0.32, 0.97, 0.5, { seg: 8 });
    // corner posts, the lit canopy and its sign
    for (const x of [-0.58, 0.58]) for (const z of [-0.53, 0.53]) b.box(0.05, 1.12, 0.05, CHROME, x, 0.92, z);
    b.box(1.24, 0.24, 1.14, 0xf472b6, 0, 2.04, 0, { r: 0.04 });
    glow.box(0.9, 0.15, 0.02, 0xfff4c2, 0, 2.085, 0.575);
    // glass on four sides (the front one stops above the chute)
    glass.box(1.1, 1.1, 0.02, 0xffffff, 0, 0.93, 0.55);
    glass.box(1.1, 1.1, 0.02, 0xffffff, 0, 0.93, -0.55);
    for (const x of [-0.585, 0.585]) glass.box(0.02, 1.1, 1.04, 0xffffff, x, 0.93, 0);
    // the pile of toys inside
    for (let k = 0; k < 14; k++) {
      const a = k * 2.399, r = 0.12 + (k % 4) * 0.08;
      b.push(0.08 + Math.cos(a) * r * 0.9, 0.92 + (k > 8 ? 0.11 : 0), -0.05 + Math.sin(a) * r * 0.8, a, 0.9);
      plush(b, (k * 3) % PLUSHIES.length);
      b.pop();
    }
    this.add(b.mesh(), glass.mesh(MAT.glass, false), glow.mesh(MAT.glow, false));
    // the gantry rail, the carriage, the cable and a three-fingered claw
    const rail = new Builder();
    rail.box(1.1, 0.04, 0.06, CHROME, 0, 0, 0);
    rail.box(0.12, 0.08, 0.12, 0x3a3e4a, 0, -0.06, 0);
    this.gantry.add(rail.mesh());
    this.gantry.position.y = this.top - 0.06;
    this.add(this.gantry);
    this.cable = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 5).translate(0, -0.5, 0), new THREE.MeshLambertMaterial({ color: 0x3a3e4a }));
    this.add(this.cable);
    const hub = new Builder();
    hub.cyl(0.05, 0.06, 0.07, CHROME, 0, -0.03, 0, { seg: 10 });
    this.claw.add(hub.mesh());
    for (let k = 0; k < 3; k++) {
      const pivot = new THREE.Group();
      pivot.rotation.y = (k * Math.PI * 2) / 3;
      const f = new Builder();
      f.box(0.02, 0.16, 0.02, CHROME, 0.05, -0.17, 0, { rz: 0.15 });
      f.box(0.02, 0.06, 0.02, CHROME, 0.06, -0.2, 0, { rz: -0.7 });
      const m = f.mesh();
      pivot.add(m);
      this.fingers.push(m);
      this.claw.add(pivot);
    }
    this.add(this.claw);
    this.place(0.25, -0.1, 0, 0.35);
  }

  get busy() { return this.t >= 0; }

  /** Plays one go: the claw picks up toy `prize`, drops it down the chute, then calls `done`. */
  play(prize: number, done: () => void) {
    this.t = 0;
    this.won = prize;
    this.done = done;
    this.aim.set(-0.1 + Math.random() * 0.4, -0.25 + Math.random() * 0.35);
  }

  /** Puts the claw at (x, z) over the floor of the case, `drop` metres down, fingers `open` (0 to 1). */
  private place(x: number, z: number, drop: number, open: number) {
    this.gantry.position.z = z;
    const y = this.top - 0.12 - drop;
    this.claw.position.set(x, y, z);
    this.cable.position.set(x, this.top - 0.08, z);
    this.cable.scale.y = Math.max(0.02, this.top - 0.08 - y);
    for (const f of this.fingers) f.rotation.z = 0.15 + open * 0.55;
  }

  update(dt: number) {
    if (this.t < 0) return;
    this.t += dt;
    const t = this.t;
    const ease = (a: number, b: number) => { const k = THREE.MathUtils.clamp((t - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
    const home = { x: -0.36, z: 0.3 };
    // out to the aim, down, close, up, back to the chute, open
    const go = ease(0, 0.8), down = ease(0.9, 1.5) - ease(1.9, 2.5), back = ease(2.6, 3.4);
    const x = THREE.MathUtils.lerp(THREE.MathUtils.lerp(0.25, this.aim.x, go), home.x, back);
    const z = THREE.MathUtils.lerp(THREE.MathUtils.lerp(-0.1, this.aim.y, go), home.z, back);
    const open = t < 1.5 ? 1 : t < 1.8 ? 1 - ease(1.5, 1.8) : t > 3.5 ? ease(3.5, 3.7) : 0;
    this.place(x, z, down * 0.72, open);
    if (t > 1.8 && t < 3.6 && !this.prize) {
      const pb = new Builder();
      plush(pb, this.won, 0.9);
      this.prize = pb.mesh();
      this.add(this.prize);
    }
    if (this.prize) {
      if (t < 3.6) this.prize.position.set(this.claw.position.x, this.claw.position.y - 0.34, this.claw.position.z);
      else this.prize.position.y -= dt * 2.5;
      if (this.prize.position.y < 0.3) { this.remove(this.prize); disposeObject(this.prize); this.prize = null; }
    }
    if (t >= 4.1) {
      this.t = -1;
      if (this.prize) { this.remove(this.prize); disposeObject(this.prize); this.prize = null; }
      this.place(0.25, -0.1, 0, 0.35);
      const done = this.done;
      this.done = null;
      done?.();
    }
  }
}

/**
 * The prize shelf: two rows of four cubbies, each holding its toy once one has been won, and a
 * small tag where one is still missing. Faces +z, standing on the floor against a wall.
 */
export function prizeShelf(counts: number[], frame: number): THREE.Group {
  const g = new THREE.Group();
  const b = new Builder();
  const inner = 0xfdf2f8;
  b.box(2.3, 1.16, 0.04, frame, 0, 1.06, -0.16);
  for (const y of [1.0, 2.22]) b.box(2.3, 0.06, 0.36, frame, 0, y, 0);
  for (const x of [-1.13, 1.13]) b.box(0.04, 1.28, 0.36, frame, x, 1.0, 0);
  b.box(2.22, 0.04, 0.32, inner, 0, 1.6, 0);
  for (let c = 1; c < 4; c++) b.box(0.03, 1.16, 0.32, inner, -1.11 + c * 0.555, 1.06, 0);
  // legs down to the floor
  for (const x of [-1.05, 1.05]) b.box(0.08, 1.0, 0.08, shade(frame, -0.2), x, 0, -0.08);
  for (let i = 0; i < PLUSHIES.length; i++) {
    const x = -1.11 + 0.555 * ((i % 4) + 0.5), y = i < 4 ? 1.64 : 1.06;
    if ((counts[i] ?? 0) > 0) { b.push(x, y, -0.02); plush(b, i, 1.05); b.pop(); }
    else b.box(0.1, 0.1, 0.02, 0x8b7fb0, x, y + 0.18, -0.125, { r: 0.03 });
  }
  g.add(b.mesh());
  return g;
}

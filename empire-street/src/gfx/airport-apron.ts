import * as THREE from 'three';
import { SKYLINE, SKYLINE_DOCK } from '../config/airfield';
import { Builder } from './builder';
import { PLAYER_LOOK, staffLook, type CharacterRenderer, type Pose } from './characters';

const dark = 0x35424a,
  rubber = 0x283139,
  steel = 0x98a6a5,
  yellow = 0xd5a84d,
  blue = 0x4c757d,
  ivory = 0xe5e2cf;
function wheel(b: Builder, x: number, z: number, r: number) {
  b.cyl(r, r, 0.12, rubber, x, r - 0.045, z, { rx: Math.PI / 2, seg: 12 });
  b.cyl(r * 0.51, r * 0.51, 0.131, steel, x, r - 0.0505, z, { rx: Math.PI / 2, seg: 10 });
}
function wheels(b: Builder, w: number, d: number, r: number) {
  for (const side of [-1, 1]) for (const axle of [-1, 1]) wheel(b, (axle * w) / 2, (side * d) / 2, r);
}
function caseMesh(b: Builder, x: number, y: number, z: number, color: number) {
  b.box(0.44, 0.3, 0.31, color, x, y, z, { r: 0.055 });
  b.box(0.055, 0.31, 0.32, ivory, x + 0.105, y, z, { r: 0.018 });
  b.box(0.14, 0.04, 0.055, dark, x - 0.045, y + 0.305, z, { r: 0.015 });
}
function tugModel() {
  const b = new Builder();
  wheels(b, 1.3, 0.83, 0.245);
  b.box(2.07, 0.25, 0.89, yellow, 0, 0.23, 0, { r: 0.1 });
  b.box(0.71, 0.4, 0.8, yellow, 0.59, 0.47, 0, { r: 0.075 });
  b.box(0.7, 0.07, 0.76, blue, 0.59, 0.848, 0, { r: 0.025 });
  b.box(0.09, 0.43, 0.54, 0x2c4351, -0.53, 0.47, 0, { rx: 0.1 });
  b.box(0.51, 0.085, 0.54, dark, -0.37, 0.47, 0, { r: 0.04 });
  b.box(0.062, 0.31, 0.052, steel, 0.08, 0.5, 0, { rz: -0.37 });
  b.torus(0.13, 0.024, dark, 0.14, 0.815, 0, { ry: Math.PI / 2 - 0.65, seg: 11 });
  for (const side of [-1, 1]) {
    b.box(0.063, 0.12, 0.16, 0xffe7be, 1.003, 0.61, side * 0.25, { r: 0.015 });
    b.box(1.12, 0.09, 0.018, ivory, -0.12, 0.37, side * 0.448);
  }
  b.cyl(0.061, 0.075, 0.57, dark, -0.76, 0.41, -0.3, { seg: 8 });
  b.sphere(0.088, 0xffb04b, -0.76, 1.01, -0.3, { seg: 9 });
  return b.mesh();
}
function trailerModel(second: boolean) {
  const b = new Builder();
  wheels(b, 1.17, 0.85, 0.172);
  b.box(1.66, 0.13, 0.92, steel, 0, 0.25, 0, { r: 0.04 });
  b.box(0.5, 0.065, 0.09, dark, 0.98, 0.24, 0);
  for (const x of [-0.77, 0.77]) {
    for (const z of [-0.41, 0.41]) b.box(0.045, 0.6, 0.045, blue, x, 0.32, z);
    b.box(0.055, 0.055, 0.88, blue, x, 0.89, 0);
  }
  b.box(1.61, 0.18, 0.045, blue, 0, 0.39, -0.41);
  for (let i = 0; i < 3; i++)
    caseMesh(
      b,
      -0.5 + 0.49 * i,
      0.39,
      0.05,
      (second ? [0xa35e56, 0x526a91, 0x9d8f69] : [0x647e72, 0xb88053, 0x715c70])[i],
    );
  caseMesh(b, -0.2, 0.7, 0.02, second ? 0xae8a66 : 0x476b83);
  return b.mesh();
}
const cargoX = SKYLINE_DOCK.cargoX;
const drive = new THREE.CatmullRomCurve3(
  [
    [5, -17], [5.1, -21.5], [7.3, -24.8],
    [cargoX - 2, -24.9], [cargoX + 2.5, -24.9],
    [cargoX + 4.5, -22], [cargoX + 3, -18.5],
    [cargoX - 1.2, -16.4], [8, -16.1],
  ].map(([x, z]) => new THREE.Vector3(x, 0, z)),
  true,
  'centripetal',
);
const tugDistances = drive.getLengths(drive.points.length * 24);
const cargoStop = tugDistances[4 * 24] / tugDistances[tugDistances.length - 1];
const beltLift = SKYLINE_DOCK.cargoY - (1.46 + Math.tan(.38) * 1.48 - .1);
const v = new THREE.Vector3(),
  dir = new THREE.Vector3();
function locateVehicle(object: THREE.Object3D, distance: number) {
  const u = THREE.MathUtils.euclideanModulo(distance / drive.getLength(), 1);
  drive.getPointAt(u, v);
  drive.getTangentAt(u, dir);
  object.position.set(v.x, -0.1, v.z);
  object.rotation.y = Math.atan2(-dir.z, dir.x);
}

export class ApronService {
  readonly group = new THREE.Group();
  readonly tug = tugModel();
  private carts = [trailerModel(false), trailerModel(true)];
  readonly loader = new THREE.Group();
  private bags: THREE.Mesh[] = [];
  private batons: THREE.Mesh[] = [];
  private hands = [new THREE.Vector3(), new THREE.Vector3()];
  private marshaller = staffLook({ shirt: 0xf3ad42, pants: 0x354f60, hat: 'cap', hatColor: 0xead05c }, 8);
  private driver = staffLook({ shirt: 0xb8cb66, pants: 0x31444b, hat: 'cap', hatColor: 0x51646a }, 12);
  private spotter = {
    ...PLAYER_LOOK,
    shirt: 0xb17b56,
    pants: 0x425963,
    bag: 0,
    hat: 'none' as const,
    hairStyle: 3,
    attire: 'knit' as const,
  };
  private child = {
    ...PLAYER_LOOK,
    scale: 0.72,
    shirt: 0x71a29a,
    pants: 0xa17052,
    shorts: true,
    hatColor: 0xd6a250,
    bag: 0,
  };
  private pose: Pose = { sitting: false, carrying: false, stride: 0, hop: 0, phase: 0 };
  private time = 0;
  constructor() {
    const b = new Builder();
    wheels(b, 1.69, 0.82, 0.2);
    b.box(2.31, 0.25, 0.89, steel, 0, 0.25, 0, { r: 0.06 });
    b.box(0.55, 0.41, 0.83, blue, -0.83, 0.46, 0, { r: 0.045 });
    for (const z of [-0.36, 0.36]) {
      b.box(0.075, 1.45, 0.08, steel, 0.83, 0.45, z, { rz: 0.34 });
      b.box(0.075, 0.7, 0.08, steel, -0.85, 0.44, z, { rz: -0.27 });
    }
    b.box(3.25, 0.14, 0.73, yellow, 0, 1.27 + beltLift, 0, { rz: 0.38 });
    b.box(3.22, 0.08, 0.62, dark, 0, 1.38 + beltLift, 0, { rz: 0.38 });
    for (const z of [-0.36, 0.36]) b.box(3.27, 0.09, 0.06, ivory, 0, 1.43 + beltLift, z, { rz: 0.38 });
    for (let i = 0; i < 3; i++) {
      const part = new Builder();
      caseMesh(part, 0, 0, 0, [0xc47b58, 0x457b85, 0xc29b4d][i]);
      const bag = part.mesh();
      this.loader.add(bag);
      this.bags.push(bag);
    }
    this.loader.add(b.mesh());
    this.loader.rotation.y = Math.PI / 2;
    for (let i = 0; i < 2; i++) {
      const p = new Builder();
      p.cyl(0.032, 0.029, 0.15, dark, 0, 0, 0, { seg: 7 });
      p.cyl(0.042, 0.034, 0.29, 0xff9350, 0, 0.125, 0, { seg: 8 });
      const wand = p.mesh();
      this.group.add(wand);
      this.batons.push(wand);
    }
    this.group.add(this.tug, ...this.carts, this.loader);
  }
  update(t: number) {
    this.time = t;
    // The baggage train stops beside the loader during the turnaround and then completes the loop.
    const travel = t < 39 ? (t / 39) * cargoStop : t < 45 ? cargoStop : cargoStop + ((t - 45) / 5) * (1-cargoStop);
    const distance = travel * drive.getLength();
    locateVehicle(this.tug, distance);
    this.carts.forEach((c, i) => locateVehicle(c, distance - 2.02 * (i + 1)));
    const approach = THREE.MathUtils.smoothstep(t, 32, 38) * (1 - THREE.MathUtils.smoothstep(t, 46, 49.5));
    this.loader.position.set(cargoX, -.1, THREE.MathUtils.lerp(-20.2, SKYLINE_DOCK.cargoZ + 1.48, approach));
    for (let i = 0; i < this.bags.length; i++) {
      const bag = this.bags[i],
        u = (t * 0.46 + i / 3) % 1,
        x = 2.8 * (u - 0.5);
      bag.visible = t >= 38 && t < 46 && u > 0.05 && u < 0.95;
      bag.rotation.z = 0.38;
      bag.position.set(x, 1.46 + beltLift + Math.tan(0.38) * x, 0);
    }
  }
  drawCrew(chars: CharacterRenderer) {
    const t = this.time,
      pose = this.pose,
      signalling = (t >= 28.7 && t < 36.7) || t < 3;
    const step = THREE.MathUtils.smoothstep(t, 24, 30) * (1 - THREE.MathUtils.smoothstep(t, 36.5, 42));
    const walking = (t > 24 && t < 30) || (t > 36.5 && t < 42);
    const x = SKYLINE.lotX + 33.3 + step * 4.6,
      z = -18.8 - 2.8 * step;
    pose.phase = t * (walking ? 8.7 : 4);
    pose.stride = walking ? 0.72 : 0;
    pose.sitting = false;
    pose.wave = undefined;
    pose.gesture = signalling ? 'marshal' : undefined;
    const facing = walking ? (t < 30 ? 2.12 : -1.02) : signalling ? -2.7 : Math.PI;
    chars.draw(x, -0.1, z, facing, this.marshaller, pose, this.hands[0], this.hands[1]);
    for (let i = 0; i < 2; i++) {
      const wand = this.batons[i],
        hand = this.hands[i],
        sign = i === 0 ? 1 : -1;
      wand.position.set(hand.x - SKYLINE.lotX, hand.y, hand.z);
      wand.rotation.set(
        signalling ? 0.35 : 0.14,
        facing,
        sign * (signalling ? 0.46 + 0.22 * Math.sin(pose.phase) : 2.77),
        'YXZ',
      );
    }
    const ry = this.tug.rotation.y;
    pose.gesture = undefined;
    pose.sitting = true;
    pose.stride = 0;
    pose.phase = t * 1.7;
    chars.draw(
      SKYLINE.lotX + this.tug.position.x - 0.38 * Math.cos(ry),
      0.13,
      this.tug.position.z + 0.38 * Math.sin(ry),
      ry + Math.PI / 2,
      this.driver,
      pose,
    );
    const deck = SKYLINE.terrace;
    pose.sitting = false;
    pose.gesture = 'watch';
    pose.phase = t * 1.2;
    chars.draw(deck.x + 2.29, 0.055, deck.z - 0.49, Math.PI, this.spotter, pose);
    pose.gesture = undefined;
    pose.wave = (t > 10 && t < 16) || (t > 22 && t < 27) ? 1 : undefined;
    pose.phase = t * 5;
    chars.draw(deck.x + 1.28, 0.055, deck.z - 1.64, t < 18 ? -2.63 : 2.74, this.child, pose);
  }
}

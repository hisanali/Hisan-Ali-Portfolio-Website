import { COAST_OFFSET } from '../config/coast';
import { PicnicBlanket } from '../gfx/beach-picnic';
import * as THREE from 'three';
import { BeachTyreTracks } from '../gfx/beach-tyre-tracks';
import { Builder } from '../gfx/builder';
import { PLAYER_LOOK, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import { ballCourt, beachFamilies, buildBeachfront, lookout, sandcastle } from '../gfx/beachfront';
import type { AABB } from './nav';
import { beachBenches, beachBenchZ } from '../config/rest';

const { sin, cos, PI } = Math,
  tau = 2 * PI;
const base: Look = {
  ...PLAYER_LOOK,
  hat: 'none',
  bag: 0,
  shorts: true,
  pants: 0x416b7c,
  shoes: 0xd6b08a,
  scale: 1,
};
const adult: Look = { ...base, skin: 0xb47a52, shirt: 0x609e97, hairStyle: 4 };
const straw: Look = {
  ...base,
  skin: 0xc38c61,
  shirt: 0xd99868,
  hairStyle: 2,
  hat: 'sunhat',
  hatColor: 0xeac393,
  scale: 0.97,
};
const rose: Look = { ...base, skin: 0x916749, shirt: 0xc77d84, hairStyle: 3, scale: 0.95 };
const child: Look = { ...base, skin: 0xc38963, shirt: 0xe9a733, hairStyle: 4, scale: 0.66 };
const younger: Look = { ...child, skin: 0xb48058, shirt: 0x6996b3, hairStyle: 2, scale: 0.63 };
const guard: Look = { ...base, shirt: 0xdb6e59, pants: 0x4c7075, hat: 'cap', hatColor: 0xf3ddb7 };
const swimmers: Look[] = [0xf0b75d, 0xda8272, 0x5a9aab].map((color, i) => ({
  ...base,
  skin: [0x9d6a48, 0xe4b084, 0xbe8b67][i],
  shirt: [0x427f84, 0xc86c79, 0x5787a3][i],
  hat: 'swimcap',
  hatColor: color,
  scale: 1 - i * 0.025,
}));
const smallSwimmer: Look = { ...younger, hat: 'swimcap', hatColor: 0xe8916e };
const circuits = [
  { x: 264.7, z: -29.55-COAST_OFFSET, width: 7.05, depth: 0.96, period: 30, phase: 0.55 },
  { x: 277.7, z: -33.8-COAST_OFFSET, width: 6.6, depth: 1.14, period: 40, phase: 2.49 },
  { x: 264.4, z: -38.3-COAST_OFFSET, width: 6.55, depth: 0.87, period: 48, phase: 4.19 },
];
const familyLooks = [
  [straw, adult, younger, rose],
  [rose, straw, child],
];
const seated: Pose = { phase: 0, stride: 0, carrying: false, sitting: true, groundSit: true, hop: 0 };

function object(scene: THREE.Scene, name: string, b: Builder) {
  const mesh = b.mesh();
  mesh.name = name;
  scene.add(mesh);
  return mesh;
}

export const beachFurnitureObstacles: AABB[] = [
  { x0: lookout.x - 0.61, x1: lookout.x + 0.61, z0: lookout.z - 0.56, z1: lookout.z + 0.81 },
  { x0: 251.62, x1: 253.56, z0: -20.44-COAST_OFFSET, z1: -19.95-COAST_OFFSET },
  ...beachFamilies.map((f) => ({ x0: f.x - 1.3, x1: f.x - 1.14, z0: f.z - 1.06, z1: f.z - 0.9 })),
];

// Cars can pass along the sand around the benches, families and sandcastle.
export const beachCarObstacles: AABB[] = [
  ...beachFamilies.map(f => ({x0:f.x-1.55, x1:f.x+1.55, z0:f.z-1.18, z1:f.z+1.18})),
  ...beachBenches.map(x => ({x0:x-.88, x1:x+.88, z0:beachBenchZ-.33, z1:beachBenchZ+.33})),
  {x0:sandcastle.x-.86, x1:sandcastle.x+.86, z0:sandcastle.z-.65, z1:sandcastle.z+.65},
];

export class BeachLife {
  readonly tyreTracks: BeachTyreTracks;
  readonly picnic: PicnicBlanket;
  readonly bathers = Array.from({ length: 4 }, () => ({ x: 0, z: 0, rot: 0, stride: 0, waterPose: 'swim' }));
  private picnicCups: THREE.Mesh[];
  private ball: THREE.Mesh;
  private bucket: THREE.Mesh;
  private newTower: THREE.Mesh;
  private float: THREE.Mesh;
  private spade: THREE.Mesh;
  private pouringSand: THREE.Mesh;
  private hand = new THREE.Vector3();
  private handA = new THREE.Vector3();
  private handB = new THREE.Vector3();

  constructor(scene: THREE.Scene) {
    this.tyreTracks = new BeachTyreTracks(scene);
    this.picnic = new PicnicBlanket(scene);
    buildBeachfront(scene);
    this.picnicCups = beachFamilies.map((f) => {
      const cup = new Builder();
      cup.lathe(
        [
          [0, 0],
          [0.049, 0],
          [0.071, 0.11],
          [0.071, 0.14],
          [0.059, 0.14],
          [0.054, 0.105],
          [0, 0.105],
        ],
        f.dye,
        0,
        0,
        0,
        { seg: 10 },
      );
      cup.cyl(0.059, 0.058, 0.01, 0xb8794e, 0, 0.106, 0, { seg: 10 });
      return object(scene, 'Family picnic cup', cup);
    });
    const ball = new Builder();
    for (let i = 0; i < 6; i++)
      ball.custom(
        new THREE.SphereGeometry(0.254, 4, 9, (i * tau) / 6, tau / 6),
        [0xf1c05e, 0xffeac3, 0x72abb0, 0xffedc9, 0xe58373, 0xffe6bd][i],
        0,
        0,
        0,
      );
    ball.cyl(0.058, 0.071, 0.013, 0xffe7b9, 0, 0.243, 0, { seg: 12 });
    this.ball = object(scene, 'Beach ball in play', ball);
    const bucket = new Builder();
    bucket.lathe(
      [
        [0, -0.115],
        [0.118, -0.115],
        [0.148, 0.102],
        [0.152, 0.129],
        [0.13, 0.13],
        [0.12, 0.1],
        [0.102, -0.094],
        [0, -0.094],
      ],
      0xe68c65,
      0,
      0,
      0,
      { seg: 12 },
    );
    bucket.torus(0.14, 0.014, 0xf1d8a6, 0, 0.113, 0, { seg: 14 });
    this.bucket = object(scene, 'Sandcastle pail', bucket);
    const sand = new Builder();
    sand.cyl(0.139, 0.175, 0.32, 0xe0bb83, 0, 0, 0, { seg: 9 });
    this.newTower = object(scene, 'Sandcastle being built', sand);
    this.newTower.position.set(sandcastle.x + 0.49, -0.028, sandcastle.z + 0.62);
    const spade = new Builder();
    spade.cyl(0.019, 0.021, 0.28, 0xd3a065, 0, -0.23, 0, { seg: 6 });
    spade.fin(
      [
        [-0.069, 0],
        [0.069, 0],
        [0.078, -0.102],
        [0.019, -0.17],
        [-0.05, -0.141],
      ],
      0.024,
      0x5e91a1,
      0,
      -0.215,
      0,
    );
    this.spade = object(scene, 'Sandcastle spade', spade);
    const stream = new Builder();
    for (let i = 0; i < 5; i++)
      stream.sphere(0.02 + i * 0.002, 0xdcb981, 0.025 * sin(i), -i * 0.063, 0.018 * cos(i), { seg: 5, rings: 3 });
    this.pouringSand = object(scene, 'Sand falling from the pail', stream);
    const ring = new Builder();
    for (let i = 0; i < 8; i++)
      ring.custom(
        new THREE.TorusGeometry(0.29, 0.084, 7, 5, tau / 8).rotateZ((i * tau) / 8).rotateX(-PI / 2),
        i % 2 ? 0xf7e7b7 : 0xe69062,
        0,
        0,
        0,
      );
    this.float = object(scene, 'Child swimming float', ring);
  }

  draw(chars: CharacterRenderer, px: number, pz: number, t: number) {
    const near = px > 229 && px < 316 && pz < -3;
    const at = (x: number) => near && Math.abs(x - px) < 25;
    this.bucket.visible = this.spade.visible = this.newTower.visible = at(sandcastle.x);
    this.pouringSand.visible = false;
    this.ball.visible = at(ballCourt.x);
    this.float.visible = at(281.5);
    this.picnicCups.forEach((cup, i) => (cup.visible = at(beachFamilies[i].x)));
    if (!near) return;
    this.swimming(chars, t);
    if (this.bucket.visible) this.makeCastle(chars, t % 20);
    if (this.ball.visible) this.playBall(chars, t % 8);
    beachFamilies.forEach((f, i) => {
      if (!at(f.x)) return;
      const family = familyLooks[i];
      family.forEach((look, j) => {
        const a = (j / family.length) * tau + (i ? 0.45 : 0.26);
        const x = f.x + 1.0 * sin(a),
          z = f.z + 0.77 * cos(a);
        chars.draw(
          x,
          -0.16 * look.scale - 0.05,
          z,
          a + PI,
          look,
          {
            ...seated,
            phase: t * (1.34 + j * 0.12) + j,
            gesture: j === 0 && t % 9 < 4 ? 'pour' : undefined,
          },
          j === 1 ? this.hand : undefined,
        );
        if (j === 1) {
          const cup = this.picnicCups[i];
          cup.position.copy(this.hand);
          cup.rotation.set(
            -0.2 * Math.max(0, sin((t * (1.34 + j * 0.12) + j) * 0.7 + look.scale * 61.7)),
            a + PI,
            0,
            'YXZ',
          );
        }
      });
    });
    if (at(lookout.x))
      chars.draw(lookout.x, 1.09, lookout.z - 0.06, PI - 0.2, guard, {
        phase: t * 1.2,
        stride: 0,
        carrying: false,
        sitting: true,
        hop: 0,
        gesture: t % 16 < 5 ? 'watch' : undefined,
      });
    const turn = (t * tau) / 60,
      x = 270 + 19.8 * sin(turn),
      z = -23.43-COAST_OFFSET + 0.16 * cos(turn * 3);
    if (at(x))
      chars.draw(x, -0.06, z, cos(turn) > 0 ? PI / 2 : -PI / 2, rose, {
        phase: t * 5.5,
        stride: 0.69 * Math.abs(cos(turn)),
        carrying: false,
        sitting: false,
        hop: 0,
      });
    return this.bathers;
  }

  private swimming(chars: CharacterRenderer, t: number) {
    circuits.forEach((lane, i) => {
      const ang = (t * tau) / lane.period + lane.phase,
        b = this.bathers[i];
      b.x = lane.x + lane.width * sin(ang);
      b.z = lane.z + lane.depth * cos(ang);
      b.rot = Math.atan2(lane.width * cos(ang), -lane.depth * sin(ang));
      b.stride = 0.59 + 0.32 * Math.abs(cos(ang));
      const phase = t * (4.9 - i * 0.32) + i * 2;
      chars.draw(b.x, -0.72 + 0.24 * b.stride + 0.032 * sin(phase), b.z, b.rot, swimmers[i], {
        phase,
        stride: b.stride,
        carrying: false,
        sitting: false,
        hop: 0,
        water: 'swim',
      });
    });
    const b = this.bathers[3],
      ang = (t * tau) / 24;
    b.x = 281.2 + 1.2 * sin(ang);
    b.z = -26.1-COAST_OFFSET + 0.39 * cos(ang);
    b.stride = 0.2;
    b.rot = Math.atan2(1.2 * cos(ang), -0.39 * sin(ang));
    chars.draw(b.x, -0.47 + 0.022 * sin(t * 2), b.z, b.rot, smallSwimmer, {
      phase: t * 3,
      stride: 0.16,
      carrying: false,
      sitting: false,
      hop: 0,
      water: 'swim',
    });
    this.float.position.set(b.x, 0.01 + 0.029 * sin(t * 2), b.z);
    this.float.rotation.set(0.04 * cos(t), b.rot, 0.045 * sin(t * 1.9));
    chars.draw(281.2, -0.77, -27.1-COAST_OFFSET, Math.atan2(b.x - 281.2, b.z + 27.1+COAST_OFFSET), adult, {
      phase: t * 2,
      stride: 0.12,
      carrying: false,
      sitting: false,
      hop: 0,
      water: 'swim',
    });
  }

  private makeCastle(chars: CharacterRenderer, t: number) {
    const { x, z } = sandcastle;
    const smooth = THREE.MathUtils.smoothstep;
    const atWater = smooth(t, 8, 12) * (1 - smooth(t, 15, 19));
    const px = x + 0.77 + 0.38 * atWater,
      pz = z + 0.83 - 2.72 * atWater;
    const walking = (t > 8 && t < 12) || (t > 15 && t < 19);
    const heading = t < 8 || t > 19 ? -2.42 : t < 12 ? 3.0 : t < 15 ? PI : -0.16;
    const tilt = smooth(t, 1.2, 2.7) * (1 - smooth(t, 4.4, 6));
    chars.draw(
      px,
      -0.07,
      pz,
      heading,
      younger,
      {
        phase: t * 5.8,
        stride: walking ? 0.74 : 0,
        sitting: false,
        carrying: true,
        hop: 0,
        reach: tilt * 0.85 + atWater * 0.13,
      },
      this.hand,
    );
    this.bucket.position.copy(this.hand);
    this.bucket.position.y -= 0.1;
    this.bucket.rotation.set(tilt * 1.64, heading, -0.1, 'YXZ');
    const digging = 0.5 + 0.5 * sin(t * 4);
    chars.draw(
      x - 0.73,
      -0.12,
      z + 0.49,
      2.15,
      child,
      { phase: t * 3, stride: 0, carrying: false, sitting: true, groundSit: true, hop: 0, gesture: 'pour' },
      this.hand,
    );
    this.spade.position.copy(this.hand);
    this.spade.rotation.set(-0.26 - 0.76 * digging, 2.15, 0.17, 'YXZ');
    this.newTower.scale.y = 0.14 + 0.86 * smooth(t, 1.7, 4.2) * (1 - smooth(t, 12.7, 17.8));
    this.pouringSand.visible = t > 2 && t < 4.15;
    if (this.pouringSand.visible)
      this.pouringSand.position.copy(this.bucket.position).addScaledVector(dropDirection, (t * 2) % 0.065);
  }

  private playBall(chars: CharacterRenderer, t: number) {
    const { x, z } = ballCourt,
      angle = 1.48,
      right = t >= 4;
    const f = THREE.MathUtils.clamp(((t % 4) - 0.7) / 2.05, 0, 1),
      up = sin(PI * f);
    const p: Pose = { phase: t * 3, stride: 0, sitting: false, carrying: false, hop: 0 };
    for (let i = 0; i < 2; i++) {
      const throwing = (i === 0) !== right;
      const reach = throwing
        ? 1 - THREE.MathUtils.smoothstep(t % 4, 0.87, 1.7)
        : THREE.MathUtils.smoothstep(t % 4, 2.04, 2.78);
      chars.draw(
        x + (i ? 0.99 : -1.05),
        -0.065,
        z + (i ? 0.07 : -0.07),
        angle + i * PI,
        i ? child : younger,
        {
          ...p,
          reach: 0.28 + reach * 0.65,
          hop: throwing ? 0 : 0.48 * sin(PI * THREE.MathUtils.smoothstep(t % 4, 1.96, 3.35)),
        },
        i ? this.handB : this.handA,
      );
    }
    this.ball.position.lerpVectors(right ? this.handB : this.handA, right ? this.handA : this.handB, f);
    this.ball.position.y += 0.15 + 1.3 * up;
    this.ball.rotation.set(t * 0.75, t * 1.36, 0.28);
  }
}
const dropDirection = new THREE.Vector3(0, -1, 0);

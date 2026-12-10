import type { GardenPaving } from '../gfx/garden-paving';
import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import { PLAYER_LOOK, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import {
  buildPromenade,
  bouquet,
  guitar,
  wateringCan,
  FLOWERS,
  PICNIC,
  MUSIC,
  HERBS,
  walkZ,
} from '../gfx/garden-promenade';
export { lawnObstacles } from '../gfx/garden-promenade';

const base: Look = { ...PLAYER_LOOK, hat: 'none', bag: 0, shoes: 0xe4d3b3, scale: 1 };
const florist: Look = { ...base, shirt: 0xf7ddad, skin: 0xba805a, apron: 0x4a8979, hairStyle: 3 };
const buyer: Look = { ...base, shirt: 0xc97868, pants: 0x576a75, hairStyle: 2, scale: 0.98 };
const reader: Look = { ...base, shirt: 0x748a9a, hair: 0xbbac92, attire: 'knit', scale: 0.98 };
const picnicParent: Look = { ...base, shirt: 0x688e8e, skin: 0x9c6c4f, hairStyle: 4, attire: 'overshirt' };
const picnicGuest: Look = { ...base, shirt: 0xe4ae63, skin: 0xb57d58, hairStyle: 3, pants: 0x536b72, scale: 0.95 };
const small: Look = { ...base, shirt: 0xe98968, skin: 0xb78664, shorts: true, hairStyle: 4, scale: 0.67 };
const little: Look = { ...small, shirt: 0x7ba4b2, hairStyle: 2, skin: 0x996344, scale: 0.73 };
const busker: Look = {
  ...base,
  shirt: 0xa56449,
  pants: 0x475c68,
  attire: 'overshirt',
  hat: 'beanie',
  hatColor: 0x43675d,
  skin: 0xa77855,
};
const listener: Look = { ...base, shirt: 0xab8096, pants: 0x465c5d, hairStyle: 1, scale: 0.96 };
const gardener: Look = {
  ...base,
  shirt: 0xb6955d,
  hat: 'cap',
  hatColor: 0x68826b,
  apron: 0x4d7061,
  skin: 0xaf7954,
};
const tau = Math.PI * 2;
const clamp = THREE.MathUtils.clamp;
const smooth = (v: number) => THREE.MathUtils.smoothstep(v, 0, 1);

function prop(scene: THREE.Scene, name: string, build: (b: Builder) => void) {
  const b = new Builder();
  build(b);
  const mesh = b.mesh();
  mesh.name = name;
  mesh.visible = false;
  scene.add(mesh);
  return mesh;
}

type Stop = [time: number, x: number, z: number, facing: number];

// Paths include the pauses; a walker turns towards the next stop before moving away.
function follow(stops: Stop[], t: number) {
  let i = 1;
  while (i < stops.length - 1 && t > stops[i][0]) i++;
  const [start, x, z, from] = stops[i - 1],
    [end, tx, tz, to] = stops[i];
  const f = clamp((t - start) / (end - start), 0, 1),
    dx = tx - x,
    dz = tz - z;
  const walk = Math.hypot(dx, dz) > 0.035;
  const heading = walk ? Math.atan2(dx, dz) : to;
  const turn = Math.atan2(Math.sin(heading - from), Math.cos(heading - from));
  const arrival = walk ? Math.atan2(Math.sin(to - heading), Math.cos(to - heading)) : 0;
  return {
    x: x + dx * f,
    z: z + dz * f,
    rot: from + turn * smooth(f * 5) + arrival * smooth((f - 0.77) / 0.23),
    stride: walk ? 0.72 * Math.min(1, f * 12, (1 - f) * 12) : 0,
  };
}

const flowersTrip: Stop[] = [
  [0, -3.05, 37.55, -1.02],
  [3, -3.05, 37.55, -1.02],
  [6.5, -1.35, 36.72, 1.68],
  [9.2, 0.15, 36.27, 2.79],
  [14.6, 0.15, 36.27, 2.79],
  [18.2, -1.1, 37.48, -1.11],
  [21.8, -3.05, 37.55, -1.02],
  [30, -3.05, 37.55, -1.02],
];
const herbRound: Stop[] = [
  [0, -1.95, 35.29, 0],
  [6, -1.95, 35.29, 0],
  [10, 1.7, 35.29, 0],
  [17, 1.7, 35.29, 0],
  [22, -1.95, 35.29, 0],
  [24, -1.95, 35.29, 0],
];
const walks = [
  [-16, 5, 0],
  [8, 39, 17],
  [39, 65, 33],
  [60, 85, 49],
];
const ballA = new THREE.Vector3(PICNIC + 2.3, 0.17, 36.57);
const ballB = new THREE.Vector3(PICNIC + 4.65, 0.17, 37.56);

export class GardenLawn {
  private flowers: THREE.Mesh;
  private instrument: THREE.Mesh;
  private ball: THREE.Mesh;
  private can: THREE.Mesh;
  private drops: THREE.Mesh;
  private book: THREE.Mesh;
  private birds: THREE.InstancedMesh;
  private sellerHand = new THREE.Vector3();
  private buyerHand = new THREE.Vector3();
  private readerHand = new THREE.Vector3();
  private canHand = new THREE.Vector3();
  private birdTransform = new THREE.Object3D();

  constructor(scene: THREE.Scene, paving: GardenPaving) {
    buildPromenade(scene, paving);
    this.flowers = prop(scene, 'Wrapped garden bouquet', bouquet);
    this.instrument = prop(scene, 'Busker acoustic guitar', guitar);
    this.instrument.scale.set(-1.16, 1.14, 1.05);
    this.instrument.rotation.x = -0.34;
    this.ball = prop(scene, 'Picnic ball', (b) => {
      b.sphere(0.166, 0xe9ae57, 0, 0, 0, { seg: 12 });
      b.torus(0.158, 0.012, 0xffe2ae, 0, 0, 0, { seg: 16 });
      b.torus(0.158, 0.012, 0x537e85, 0, 0, 0, { seg: 16, ry: Math.PI / 2 });
    });
    this.can = prop(scene, 'Kitchen garden watering can', wateringCan);
    this.drops = prop(scene, 'Water falling onto the herbs', (b) => {
      for (let i = 0; i < 5; i++)
        b.sphere(0.018, 0xa2c9c0, 0.035 * Math.sin(i), -0.035 - i * 0.072, 0.014 * i, {
          seg: 5,
          rings: 3,
          sy: 1.8,
        });
    });
    this.book = prop(scene, 'Birdwatcher field guide', (b) => {
      for (const side of [-1, 1]) {
        b.box(0.19, 0.031, 0.23, 0x527d79, side * 0.09, 0, 0, { rz: side * 0.2 });
        b.box(0.177, 0.023, 0.216, 0xf6dfb2, side * 0.09, 0.025, 0, { rz: side * 0.2 });
      }
    });
    const bird = new Builder();
    bird.sphere(0.103, 0x9a7760, 0, 0, 0, { sx: 0.8, sz: 1.25, seg: 7, rings: 4 });
    bird.sphere(0.069, 0x665846, 0, 0.08, 0.07, { seg: 7, rings: 4 });
    bird.cone(0.032, 0.075, 0xd69a51, 0, 0.048, 0.14, { rx: Math.PI / 2, seg: 5 });
    bird.box(0.055, 0.028, 0.16, 0x6e6355, 0, -0.003, -0.14, { rx: -0.3 });
    const mesh = bird.mesh();
    this.birds = new THREE.InstancedMesh(mesh.geometry, mesh.material, 4);
    this.birds.name = 'Sparrows at the feeding table';
    this.birds.frustumCulled = false;
    this.birds.visible = false;
    this.birds.castShadow = true;
    scene.add(this.birds);
  }

  // The host clock keeps the same walkers and handoffs in view on every device.
  draw(chars: CharacterRenderer, px: number, pz: number, seconds: number) {
    const inStrip = pz > 9 && px > -43 && px < 117;
    const nearby = (x: number) => inStrip && Math.abs(px - x) < 25;
    this.flowers.visible = nearby(FLOWERS);
    this.ball.visible = nearby(PICNIC);
    this.instrument.visible = nearby(MUSIC);
    this.can.visible = nearby(HERBS);
    this.book.visible = this.birds.visible = nearby(-10);
    this.drops.visible = this.can.visible;
    if (!inStrip) return;
    if (this.flowers.visible) this.flowerMarket(chars, seconds % 30);
    if (this.ball.visible) this.picnic(chars, seconds % 24);
    if (this.instrument.visible) this.concert(chars, seconds % 60);
    if (this.can.visible) this.kitchenBeds(chars, seconds % 24);
    if (this.birds.visible) this.orchard(chars, seconds % 30);
    for (let i = 0; i < walks.length; i++) {
      const [a, b, offset] = walks[i];
      const t = (seconds + offset) % 60,
        backwards = t >= 30;
      const f = clamp((backwards ? 60 - t : t) / 28, 0, 1);
      const x = a + (b - a) * f;
      if (!nearby(x)) continue;
      const z = walkZ(x) + (i % 2 ? -0.33 : 0.28);
      const rot = Math.atan2(1, (walkZ(x + 0.1) - walkZ(x - 0.1)) / 0.2) + (backwards ? Math.PI : 0);
      const pose = { phase: t * 5.9, stride: f > 0 && f < 1 ? 0.66 : 0, carrying: false, sitting: false, hop: 0 };
      chars.draw(x, 0, z, rot, i % 2 ? picnicGuest : reader, pose);
      if (i === 0 || i === 2)
        chars.draw(x - 0.18, 0, z + 0.53, rot, i === 2 ? little : listener, { ...pose, phase: t * 6.65 + 0.7 });
    }
  }

  private flowerMarket(chars: CharacterRenderer, t: number) {
    const p = follow(flowersTrip, t),
      reach = (time: number, start: number, end: number) =>
        smooth((time - start) * 1.8) * smooth((end - time) * 1.8);
    const give = reach(t, 10, 13.8),
      share = reach(t, 21.5, 26.3);
    const pose: Pose = { phase: t * 3.1, stride: 0, carrying: false, sitting: false, hop: 0 };
    chars.draw(FLOWERS + 0.67, 0, 35.03, -0.33, florist, { ...pose, reach: 0.18 + 0.81 * give }, this.sellerHand);
    chars.draw(
      FLOWERS + p.x,
      0,
      p.z,
      p.rot,
      buyer,
      {
        ...pose,
        phase: t * 6,
        stride: p.stride,
        carrying: t >= 12 && t < 23.5,
        reach: Math.max(give, share * 0.84),
      },
      this.buyerHand,
    );
    chars.draw(
      FLOWERS - 3.84,
      0,
      38.1,
      2.17,
      reader,
      { ...pose, sitting: true, gesture: t > 24 ? 'pour' : undefined },
      this.readerHand,
    );
    const bundle = this.flowers;
    if (t < 10 || t >= 27) {
      const rewrap = t >= 27 ? smooth((t - 27) / 1.3) : 1;
      bundle.position.copy(this.sellerHand);
      bundle.scale.setScalar(rewrap);
    } else if (t < 14) {
      bundle.position.lerpVectors(this.sellerHand, this.buyerHand, smooth((t - 11.4) / 1.4));
    } else if (t < 23) {
      bundle.position.copy(this.buyerHand);
    } else {
      bundle.position.lerpVectors(this.buyerHand, this.readerHand, smooth((t - 23) / 1.15));
      bundle.scale.setScalar(1 - smooth((t - 26.2) / 0.8));
    }
    if (t >= 10 && t < 26.2) bundle.scale.setScalar(1);
    bundle.rotation.z = -0.27 + 0.09 * Math.sin(t * 2);
  }

  private picnic(chars: CharacterRenderer, t: number) {
    const pose: Pose = { phase: t * 2.2, stride: 0, carrying: false, sitting: true, hop: 0 };
    chars.draw(PICNIC - 1.05, -0.22, 35.45, 0.48, picnicParent, pose);
    chars.draw(PICNIC + 0.3, -0.22, 36.35, -1.8, picnicGuest, { ...pose, phase: t * 1.7 + 1.8 });
    const turn = t % 6,
      outbound = turn < 3,
      f = smooth(((turn % 3) - 0.35) / 2);
    this.ball.position.lerpVectors(outbound ? ballA : ballB, outbound ? ballB : ballA, f);
    this.ball.position.y += 0.07 * Math.sin(f * Math.PI);
    this.ball.rotation.x = (outbound ? f : 1 - f) * 14.8;
    const bearing = Math.atan2(ballB.x - ballA.x, ballB.z - ballA.z);
    for (let i = 0; i < 2; i++) {
      const end = i ? ballB : ballA,
        angle = bearing + i * Math.PI;
      const toss = clamp(1 - Math.abs(((turn + (i ? 3 : 0) + 0.2) % 6) - 0.55), 0, 1);
      chars.draw(end.x - 0.28 * Math.sin(angle), 0, end.z - 0.28 * Math.cos(angle), angle, i ? little : small, {
        ...pose,
        sitting: false,
        reach: toss * 0.9,
        hop: 0.37 * toss,
      });
    }
  }

  private concert(chars: CharacterRenderer, t: number) {
    const phase = t * Math.PI * 3.2,
      pose: Pose = { phase, stride: 0, carrying: false, sitting: false, hop: 0 };
    chars.draw(MUSIC, 0.215, 35.45, 0, busker, { ...pose, gesture: 'strum' });
    this.instrument.position.set(MUSIC + 0.005, 0.975 + 0.015 * Math.cos(phase), 35.77);
    this.instrument.rotation.z = 0.2 + 0.023 * Math.cos(phase);
    chars.draw(MUSIC - 1.17, 0, 37.38, 2.78, listener, { ...pose, gesture: 'clap', phase: phase * 0.5 });
    chars.draw(MUSIC + 1.8, 0, 37.88, -2.57, picnicParent, { ...pose, phase: t * 1.67 });
    chars.draw(MUSIC + 2.36, 0, 37.4, -2.28, little, {
      ...pose,
      phase: phase * 0.5,
      hop: 0.35 * Math.max(0, Math.sin(phase * 0.5)),
    });
  }

  private kitchenBeds(chars: CharacterRenderer, t: number) {
    const p = follow(herbRound, t);
    const watering = (t > 1 && t < 5.7) || (t > 10.8 && t < 16.5);
    chars.draw(
      HERBS + p.x,
      0,
      p.z,
      p.rot,
      gardener,
      {
        phase: t * (p.stride ? 6 : 2),
        stride: p.stride,
        carrying: !watering,
        sitting: false,
        hop: 0,
        gesture: watering ? 'pour' : undefined,
      },
      this.canHand,
    );
    this.can.position.copy(this.canHand);
    this.can.rotation.set(watering ? 0.77 : -0.1, p.rot, 0, 'YXZ');
    this.drops.visible = watering;
    if (watering) {
      this.drops.position.set(0, 0.045, 0.3).applyEuler(this.can.rotation).add(this.canHand);
      this.drops.position.y -= (t * 1.6) % 0.074;
    }
  }

  private orchard(chars: CharacterRenderer, t: number) {
    const watching = t % 12 > 7;
    chars.draw(
      -8.15,
      0,
      36.7,
      -1.3,
      reader,
      { phase: t * 1.8, stride: 0, carrying: false, sitting: true, hop: 0, gesture: watching ? 'watch' : 'pour' },
      this.readerHand,
    );
    this.book.position.copy(this.readerHand);
    this.book.rotation.set(watching ? -0.8 : -0.27, -1.3, 0, 'YXZ');
    for (let i = 0; i < 4; i++) {
      const angle = t * 0.53 + i * 2.1,
        hop = Math.max(0, Math.sin(t * 3 + i)) ** 4,
        o = this.birdTransform;
      if (i === 0) o.position.set(-10.55 + 0.15 * Math.sin(angle), 1.23 + 0.07 * hop, 37.31);
      else
        o.position.set(
          -10.55 + 0.7 * Math.sin(angle) + i * 0.33,
          0.13 + 0.1 * hop,
          36.6 + 0.39 * Math.cos(angle + i),
        );
      o.rotation.set(0.35 * Math.sin(t * 3.8 + i), angle + Math.PI / 2, 0);
      o.updateMatrix();
      this.birds.setMatrixAt(i, o.matrix);
    }
    this.birds.instanceMatrix.needsUpdate = true;
  }
}

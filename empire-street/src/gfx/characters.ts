import * as THREE from 'three';
import { Builder, MAT } from './builder';

// All people in the game are drawn with eight instanced meshes (one per body part),
// regardless of how many characters are on screen.

export interface Look {
  skin: number;
  hair: number;
  shirt: number;
  pants: number;
  hat: 'none' | 'cap' | 'chef' | 'tie';
  hatColor: number;
  scale: number;
}

const SKINS = [0xffd9b5, 0xf5c49a, 0xe0a877, 0xc68a5c, 0x9c6a43, 0x7a4f31];
const HAIRS = [0x2a1d14, 0x4b2e1a, 0x7a4a22, 0xc98c3e, 0xe5c06a, 0x1c1c22, 0x8a3324, 0x9aa0a8];
const SHIRTS = [0x4c8df6, 0xf2706a, 0x57c785, 0xf7b84b, 0xa97bf0, 0x38bdc8, 0xf58fb5, 0xffffff, 0x6d7b8d, 0xff8c42, 0x2fa66a, 0xd64f6f];
const PANTS = [0x34495e, 0x4a5568, 0x2d3748, 0x6b4f3a, 0x41506b, 0x8a6f4e, 0x2f3542];

function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

export function randomLook(): Look {
  return {
    skin: pick(SKINS), hair: pick(HAIRS), shirt: pick(SHIRTS), pants: pick(PANTS),
    hat: 'none', hatColor: 0xffffff, scale: 0.94 + Math.random() * 0.12,
  };
}

export function vipLook(): Look {
  return { skin: pick(SKINS), hair: pick(HAIRS), shirt: 0xffc933, pants: 0x2b2440, hat: 'cap', hatColor: 0x6b3fd1, scale: 1.08 };
}

export function staffLook(outfit: { shirt: number; pants: number; hat: Look['hat']; hatColor?: number }, seed: number): Look {
  return {
    skin: SKINS[seed % SKINS.length], hair: HAIRS[(seed * 3) % HAIRS.length],
    shirt: outfit.shirt, pants: outfit.pants, hat: outfit.hat, hatColor: outfit.hatColor ?? 0xffffff, scale: 1,
  };
}

export const PLAYER_LOOK: Look = {
  skin: 0xf5c49a, hair: 0x4b2e1a, shirt: 0x3d7bf5, pants: 0x2f3542, hat: 'cap', hatColor: 0xffc23d, scale: 1.08,
};

type PartName = 'torso' | 'head' | 'hair' | 'arm' | 'leg' | 'cap' | 'chef' | 'tie';

function partGeometry(name: PartName): THREE.BufferGeometry {
  const b = new Builder();
  const W = 0xffffff;
  switch (name) {
    case 'torso':
      b.box(0.52, 0.5, 0.36, W, 0, 0, 0, { r: 0.15 });
      break;
    case 'head':
      b.sphere(0.3, W, 0, 0.27, 0, { seg: 16 });
      b.sphere(0.042, 0x1d1d22, -0.105, 0.3, 0.262, { seg: 6 });
      b.sphere(0.042, 0x1d1d22, 0.105, 0.3, 0.262, { seg: 6 });
      b.sphere(0.05, 0xf2a0a0, -0.19, 0.2, 0.21, { seg: 6, sz: 0.4 });
      b.sphere(0.05, 0xf2a0a0, 0.19, 0.2, 0.21, { seg: 6, sz: 0.4 });
      break;
    case 'hair':
      b.dome(0.322, W, 0, 0.27, -0.01, 1.72, { seg: 14 });
      break;
    case 'arm':
      b.box(0.15, 0.4, 0.16, W, 0, -0.4, 0, { r: 0.07 });
      break;
    case 'leg':
      b.box(0.18, 0.36, 0.2, W, 0, -0.36, 0, { r: 0.07 });
      break;
    case 'cap':
      b.cyl(0.29, 0.315, 0.16, W, 0, 0.44, -0.01, { seg: 14 });
      b.box(0.36, 0.035, 0.24, W, 0, 0.44, 0.27, { r: 0.015 });
      break;
    case 'chef':
      b.cyl(0.26, 0.27, 0.16, W, 0, 0.47, 0, { seg: 14 });
      b.sphere(0.3, W, 0, 0.72, 0, { seg: 12, sy: 0.6 });
      break;
    case 'tie':
      b.box(0.09, 0.26, 0.03, W, 0, 0.16, 0.185);
      b.box(0.3, 0.07, 0.03, 0xf4f4f4, 0, 0.42, 0.175);
      break;
  }
  return b.geometry();
}

const root = new THREE.Matrix4();
const local = new THREE.Matrix4();
const out = new THREE.Matrix4();
const q = new THREE.Quaternion();
const e = new THREE.Euler();
const p = new THREE.Vector3();
const s = new THREE.Vector3();
const col = new THREE.Color();

export interface Pose {
  /** Walk cycle phase in radians. */
  phase: number;
  /** 0 = standing still, 1 = full stride. */
  stride: number;
  carrying: boolean;
  sitting: boolean;
  /** Extra squash for a quick "hop" when reacting. */
  hop: number;
}

export class CharacterRenderer {
  private meshes = {} as Record<PartName, THREE.InstancedMesh>;
  private counts = {} as Record<PartName, number>;

  constructor(scene: THREE.Scene, private capacity = 96) {
    const names: PartName[] = ['torso', 'head', 'hair', 'arm', 'leg', 'cap', 'chef', 'tie'];
    for (const name of names) {
      const cap = name === 'arm' || name === 'leg' ? capacity * 2 : capacity;
      const mesh = new THREE.InstancedMesh(partGeometry(name), MAT.instancedVC, cap);
      mesh.castShadow = true;
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.setColorAt(0, col.set(0xffffff));
      mesh.instanceColor!.setUsage(THREE.DynamicDrawUsage);
      mesh.count = 0;
      this.meshes[name] = mesh;
      this.counts[name] = 0;
      scene.add(mesh);
    }
  }

  begin() {
    for (const k of Object.keys(this.counts) as PartName[]) this.counts[k] = 0;
  }

  private put(name: PartName, color: number, px: number, py: number, pz: number, rx: number, rz = 0) {
    const mesh = this.meshes[name];
    const i = this.counts[name];
    if (i >= mesh.instanceMatrix.count) return;
    local.compose(p.set(px, py, pz), q.setFromEuler(e.set(rx, 0, rz)), s.set(1, 1, 1));
    out.multiplyMatrices(root, local);
    mesh.setMatrixAt(i, out);
    mesh.setColorAt(i, col.set(color));
    this.counts[name] = i + 1;
  }

  draw(x: number, y: number, z: number, ry: number, look: Look, pose: Pose) {
    const sc = look.scale;
    const bob = Math.abs(Math.sin(pose.phase)) * 0.06 * pose.stride + pose.hop * 0.25;
    const sit = pose.sitting ? -0.18 : 0;
    root.compose(p.set(x, y + (bob + sit) * sc, z), q.setFromEuler(e.set(0, ry, 0)), s.set(sc, sc * (1 - pose.hop * 0.12), sc));

    const swing = Math.sin(pose.phase) * 0.75 * pose.stride;
    const lean = pose.stride * 0.08;

    this.put('torso', look.shirt, 0, 0.36, 0, lean);
    this.put('head', look.skin, 0, 0.84, lean * 0.3, 0);
    if (look.hat !== 'chef') this.put('hair', look.hair, 0, 0.84, lean * 0.3, -0.5);
    if (look.hat === 'cap') this.put('cap', look.hatColor, 0, 0.84, lean * 0.3, -0.08);
    else if (look.hat === 'chef') this.put('chef', look.hatColor, 0, 0.84, lean * 0.3, -0.05);
    else if (look.hat === 'tie') this.put('tie', look.hatColor, 0, 0.36, 0, lean);

    if (pose.sitting) {
      this.put('leg', look.pants, -0.13, 0.38, 0.05, -1.45);
      this.put('leg', look.pants, 0.13, 0.38, 0.05, -1.45);
      this.put('arm', look.shirt, -0.32, 0.8, 0, -0.9, -0.1);
      this.put('arm', look.shirt, 0.32, 0.8, 0, -0.9, 0.1);
    } else {
      this.put('leg', look.pants, -0.13, 0.38, 0, swing);
      this.put('leg', look.pants, 0.13, 0.38, 0, -swing);
      if (pose.carrying) {
        this.put('arm', look.shirt, -0.3, 0.8, 0.02, -1.2, -0.12);
        this.put('arm', look.shirt, 0.3, 0.8, 0.02, -1.2, 0.12);
      } else {
        this.put('arm', look.shirt, -0.33, 0.82, 0, -swing * 0.9, -0.1);
        this.put('arm', look.shirt, 0.33, 0.82, 0, swing * 0.9, 0.1);
      }
    }
  }

  end() {
    for (const k of Object.keys(this.meshes) as PartName[]) {
      const mesh = this.meshes[k];
      mesh.count = this.counts[k];
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }
}

import { pickupBody } from './work-vehicles';
import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { carGroundShadow } from './car-shadow';

export type FurniturePiece = 'chair' | 'sidetable' | 'sofa';
export const LOAD_SECONDS = 4.0;
export interface LoadState {
  kind: FurniturePiece;
  progress: number;
}
export function isFurniture(kind: string): kind is FurniturePiece {
  return kind === 'chair' || kind === 'sidetable' || kind === 'sofa';
}

/** The showroom and the truck use precisely the same furniture, in metres. */
export function furniture(b: Builder, kind: FurniturePiece) {
  if (kind === 'sofa') {
    for (const x of [-0.68, 0.68]) for (const z of [-0.29, 0.29]) b.box(0.065, 0.14, 0.065, 0x694b36, x, 0, z);
    b.box(1.58, 0.27, 0.74, 0x476d6e, 0, 0.13, 0, { r: 0.06 });
    b.box(1.53, 0.46, 0.17, 0x476d6e, 0, 0.38, -0.3, { r: 0.065, rx: -0.07 });
    for (const side of [-1, 1]) {
      b.box(0.6, 0.105, 0.52, 0x709996, side * 0.32, 0.39, 0.08, { r: 0.045 });
      b.box(0.59, 0.31, 0.12, 0x648b89, side * 0.32, 0.49, -0.18, { r: 0.055, rx: -0.11 });
      b.box(0.15, 0.25, 0.74, 0x557e7b, side * 0.72, 0.36, 0, { r: 0.055 });
    }
    b.box(0.27, 0.24, 0.095, 0xd7a664, -0.46, 0.51, -0.09, { r: 0.04, rz: 0.21 });
  } else if (kind === 'chair') {
    for (const x of [-0.205, 0.205])
      for (const z of [-0.19, 0.19]) b.box(0.055, z < 0 ? 0.86 : 0.42, 0.055, 0x946b44, x, 0, z);
    b.box(0.5, 0.07, 0.46, 0x9c7148, 0, 0.405, 0, { r: 0.024 });
    b.box(0.45, 0.045, 0.41, 0xb95f48, 0, 0.47, 0.02, { r: 0.02 });
    b.box(0.49, 0.15, 0.052, 0xb78c60, 0, 0.72, -0.2, { r: 0.018 });
    for (const x of [-0.1, 0.1]) b.box(0.032, 0.19, 0.032, 0xab8055, x, 0.54, -0.19);
  } else {
    for (const x of [-0.38, 0.38]) for (const z of [-0.23, 0.23]) b.box(0.057, 0.55, 0.057, 0x865d3c, x, 0, z);
    b.box(0.89, 0.065, 0.61, 0xb98c62, 0, 0.55, 0, { r: 0.022 });
    b.box(0.78, 0.04, 0.46, 0x98714f, 0, 0.19, 0);
    b.box(0.8, 0.1, 0.045, 0xa37b52, 0, 0.45, 0.24);
    b.box(0.11, 0.02, 0.025, 0xc6a26a, 0, 0.49, 0.273);
  }
}

const pickupBodies = new Map<number, THREE.BufferGeometry>();
const pieces = new Map<FurniturePiece, THREE.BufferGeometry>();
let scissors: THREE.BufferGeometry | undefined;
let trolleyBody: THREE.BufferGeometry | undefined,
  liftBed: THREE.BufferGeometry | undefined,
  tailgates = new Map<number, THREE.BufferGeometry>();
function piece(kind: FurniturePiece) {
  let geo = pieces.get(kind);
  if (!geo) {
    const b = new Builder();
    furniture(b, kind);
    geo = b.geometry();
    pieces.set(kind, geo);
  }
  const m = new THREE.Mesh(geo, MAT.solid);
  m.castShadow = true;
  return m;
}
export function pickupMesh(color: number) {
  let geo = pickupBodies.get(color);
  if (!geo) {
    const b = new Builder();
    pickupBody(b, color);
    geo = b.geometry();
    pickupBodies.set(color, geo);
  }
  const body = new THREE.Mesh(geo, MAT.solid);
  const shadow = carGroundShadow();
  shadow.scale.set(1.04, 1, 1.19);
  body.add(shadow);
  let tailgate = tailgates.get(color);
  if (!tailgate) {
    const b = new Builder();
    b.box(1.5, 0.25, 0.125, color, 0, 0, 0, { r: 0.03 });
    b.box(1.44, 0.016, 0.06, 0x2b2e33, 0, 0.246, 0, { r: 0.006 });
    tailgate = b.geometry(); tailgates.set(color, tailgate);
  }
  const gate = new THREE.Mesh(tailgate, MAT.solid);
  gate.position.set(0, 0.935, -2.166);
  gate.name = 'pickup-tailgate';
  body.add(gate);
  return body;
}

function trolley() {
  if (!trolleyBody || !liftBed || !scissors) {
    const base = new Builder(),
      lift = new Builder();
    for (const x of [-0.27, 0.27])
      for (const z of [-0.29, 0.29]) base.cyl(0.075, 0.075, 0.065, 0x354047, x, 0.077, z, { seg: 8, rz: Math.PI / 2 });
    base.box(0.62, 0.075, 0.75, 0x41555b, 0, 0.115, 0, { r: 0.023 });
    for (const z of [-0.26, 0.26]) {
      base.box(0.54, 0.055, 0.045, 0x41555b, 0.57, 0.15, z);
      base.box(0.035, 0.79, 0.035, 0xceb05f, 0.83, 0.2, z);
    }
    base.box(0.048, 0.046, 0.56, 0x3c484b, 0.83, 0.97, 0);
    lift.box(0.74, 0.065, 0.8, 0xc49b43, 0, 0, 0, { r: 0.024 });
    const links = new Builder(),
      length = Math.hypot(1, 0.52);
    for (const x of [-0.23, 0.23])
      for (const side of [-1, 1]) {
        links.box(0.042, length, 0.045, 0x768785, x + side * 0.024, 0.5 - length / 2, 0, {
          rx: side * Math.atan(0.52),
        });
      }
    scissors = links.geometry();
    trolleyBody = base.geometry();
    liftBed = lift.geometry();
  }
  const base = new THREE.Mesh(trolleyBody, MAT.solid),
    platform = new THREE.Mesh(liftBed, MAT.solid);
  const links = new THREE.Mesh(scissors, MAT.solid);
  links.position.y = 0.17;
  base.add(links, platform);
  return { base, platform, links };
}
const smooth = (v: number) => {
  const x = Math.max(0, Math.min(1, v));
  return x * x * (3 - 2 * x);
};
type PickupRig = {
  trolley: ReturnType<typeof trolley>;
  cargo: THREE.Mesh[];
  moving?: THREE.Mesh;
  mark: THREE.Object3D;
};
/** Synchronise only the visual rig. Inventory and payment are owned by Site. */
export function showPickup(mesh: THREE.Mesh, cargo: FurniturePiece[], job?: LoadState) {
  let rig = mesh.userData.pickupRig as PickupRig | undefined;
  if (!rig && !cargo.length && !job) return;
  if (!rig) {
    rig = { trolley: trolley(), cargo: [], mark: new THREE.Object3D() };
    mesh.userData.pickupRig = rig;
    mesh.add(rig.trolley.base, rig.mark);
    rig.mark.name = 'pickup-loader';
  }
  while (rig.cargo.length > cargo.length) rig.cargo.pop()!.removeFromParent();
  while (rig.cargo.length < cargo.length) {
    const index = rig.cargo.length,
      m = piece(cargo[index]);
    m.position.set(0, 0.965, -0.66 - index * 0.88);
    mesh.add(m);
    rig.cargo.push(m);
  }
  const t = job?.progress ?? 0;
  const gate = mesh.getObjectByName('pickup-tailgate')!;
  gate.rotation.x = job ? -1.5 * Math.min(smooth(t / 0.12), smooth((1 - t) / 0.12)) : 0;
  rig.trolley.base.visible = !!job;
  rig.mark.visible = !!job;
  if (!job) {
    rig.moving?.removeFromParent();
    rig.moving = undefined;
    return;
  }
  if (rig.moving?.name !== job.kind) {
    rig.moving?.removeFromParent();
    rig.moving = piece(job.kind);
    rig.moving.name = job.kind;
    mesh.add(rig.moving);
  }
  // Approach from the loading window, turn behind the tailgate, lift to bed height,
  // slide the piece on, then return with the empty trolley.
  const outward = smooth(t / 0.42),
    backward = smooth((t - 0.76) / 0.24),
    move = outward - backward;
  const lift = smooth((t - 0.4) / 0.17) - smooth((t - 0.73) / 0.1),
    slide = smooth((t - 0.56) / 0.17);
  const x = (1 - move) * 2.98,
    z = -2.97 + 0.52 * (1 - move);
  const floor = 0.12 * smooth((x - 1.0) / 0.45);
  rig.trolley.base.position.set(x, floor, z);
  rig.trolley.platform.position.y = 0.185 + lift * 0.715;
  rig.trolley.links.scale.y = 0.02 + lift * 0.715;
  rig.mark.position.set(x + 1.1, floor, z - 0.02);
  rig.mark.rotation.y = -Math.PI / 2;
  rig.moving.position.set(
    x * (1 - slide),
    (floor + 0.25 + lift * 0.715) * (1 - slide) + 0.965 * slide,
    z * (1 - slide) + (-0.66 - cargo.length * 0.88) * slide,
  );
}

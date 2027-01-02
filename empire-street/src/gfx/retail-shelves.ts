import {flatLetters} from './shop-letters';
import {boutiqueCase,boutiqueFacing,isBoutique} from './boutique';
import * as THREE from 'three';
import { Builder, MAT, shade } from './builder';
import { lobbyBar } from './gilded-key';
import { waterCooler } from './iron-tide';
import { showroomTable, deviceStock, deviceFacing } from './volt-house';
import { teeRail, hangingTee, denimBench, sneakerGallery, FashionWindow } from './thread-co';
import { roadSnacks } from './turbo-fuel';
import { marketFacing, marketGoods, packShelf, produceIsland } from './fresh-basket';
import { itemGeometry } from './items';
import type { ItemKind, ShelfDef, ThemeDef } from '../config/types';

const OAK = 0xb98556;
const DARK_OAK = 0x795338;
const BRASS = 0xc09a61;
const LINEN = 0xf4e8d1;
const INK = 0x3d4547;

function baguette() {
  const b = new Builder();
  const profile: [number, number][] = [
    [0, 0],
    [0.06, 0.035],
    [0.091, 0.13],
    [0.097, 0.5],
    [0.078, 0.63],
    [0.04, 0.7],
    [0, 0.72],
  ];
  b.lathe(profile, 0xd09048, 0, 0, 0, { seg: 14, sz: 0.86 });
  // Slashes follow the curved crust, opening wide in the middle and closing at the ends.
  for (const centre of [0.26, 0.4, 0.54]) {
    const pos: number[] = [],
      faces: number[] = [];
    for (let j = 0; j <= 8; j++) {
      const t = j / 8,
        a = -1.05 + t * 2.25,
        mid = centre + (t - 0.5) * 0.062;
      const half = 0.002 + 0.014 * Math.sin(Math.PI * t);
      for (const h of [mid - half, mid + half]) {
        const upper = profile.findIndex(([, y]) => y >= h),
          [r0, y0] = profile[upper - 1],
          [r1, y1] = profile[upper];
        const r = r0 + ((r1 - r0) * (h - y0)) / (y1 - y0) + 0.0015;
        pos.push(r * Math.sin(a), h, r * Math.cos(a) * 0.86);
      }
      if (j) {
        const v = j * 2;
        faces.push(v - 2, v, v - 1, v - 1, v, v + 1);
      }
    }
    const score = new THREE.BufferGeometry();
    score.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    score.setIndex(faces);
    score.computeVertexNormals();
    b.custom(score, 0xf4d59d, 0, 0, 0);
  }
  return b.geometry();
}

function butterCroissant() {
  const points: number[] = [],
    faces: number[] = [],
    colors: number[] = [];
  const crust = new THREE.Color(0xbd7433),
    golden = new THREE.Color(0xf0bb70),
    tint = new THREE.Color();
  const rings = 24,
    sides = 9;
  for (let i = 0; i <= rings; i++) {
    const t = (2 * i) / rings - 1,
      dx = 0.213,
      dz = 0.375 * t,
      len = Math.hypot(dx, dz);
    const fold = 0.5 + 0.5 * Math.cos((i * Math.PI) / 2);
    const radius = (0.005 + 0.103 * (1 - Math.abs(t) ** 1.6)) * (0.84 + 0.19 * fold);
    for (let j = 0; j < sides; j++) {
      const a = (j * 2 * Math.PI) / sides,
        offset = radius * Math.cos(a);
      points.push(
        dx * t - (dz / len) * offset,
        0.021 + 0.077 * (1 - t * t) + Math.sin(a) * radius * 0.88,
        -0.068 + 0.1875 * t * t + (dx / len) * offset,
      );
      tint.copy(crust).lerp(golden, 0.2 + 0.39 * fold + 0.25 * Math.max(0, Math.sin(a)));
      colors.push(tint.r, tint.g, tint.b);
      if (i < rings) {
        const v = i * sides + j,
          n = i * sides + ((j + 1) % sides);
        faces.push(v, v + sides, n, n, v + sides, n + sides);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return geometry;
}

function basketLiner(b: Builder, start: number) {
  const points: number[] = [],
    faces: number[] = [],
    colors: number[] = [];
  const cream = new THREE.Color(0xf6e5c5),
    stripe = new THREE.Color(0xb77c6a);
  for (let i = 0; i <= 7; i++) {
    const angle = start + i * 0.17,
      fold = Math.sin(i * 2.4);
    for (const [r, y] of [
      [0.78, 0.13],
      [0.925, 0.308],
      [1.015, 0.345],
      [1.033, 0.27],
      [1.026, 0.21 + 0.038 * fold],
    ]) {
      points.push(Math.sin(angle) * 0.51 * r, y + 0.005 * fold, Math.cos(angle) * 0.36 * r);
      const c = i === 1 || i === 6 ? stripe : cream;
      colors.push(c.r, c.g, c.b);
    }
    if (i)
      for (let j = 0; j < 4; j++) {
        const v = i * 5 + j;
        faces.push(v - 5, v - 4, v, v, v - 4, v + 1);
      }
  }
  const cloth = new THREE.BufferGeometry();
  cloth.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  cloth.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  cloth.setIndex(faces);
  cloth.computeVertexNormals();
  b.custom(cloth, null, 0, 0, 0);
}

function foldedGarment(denim: boolean) {
  const b = new Builder();
  const fabric = 0xf3f1e9,
    edge = 0xb9b9b4;
  b.box(0.48, 0.054, 0.32, edge, 0, 0, 0, { r: 0.018 });
  b.box(0.47, 0.047, 0.32, fabric, 0, 0.047, -0.006, { r: 0.018 });
  if (denim) {
    b.box(0.46, 0.011, 0.069, edge, 0, 0.094, -0.121);
    b.box(0.085, 0.009, 0.052, 0xe1ceaa, 0.13, 0.105, -0.12);
    b.slab(
      [
        [-0.08, -0.058],
        [0.02, -0.058],
        [0.02, 0.026],
        [-0.028, 0.053],
        [-0.08, 0.024],
      ],
      0.009,
      0xcacac6,
      0.04,
      0.095,
      0.015,
    );
  } else {
    // A visible collar and a seam at each folded sleeve still read from the shop doorway.
    b.slab(
      [
        [-0.083, -0.034],
        [-0.065, 0.008],
        [0, 0.042],
        [0.065, 0.008],
        [0.083, -0.034],
        [0.057, -0.024],
        [0.045, -0.002],
        [0, 0.018],
        [-0.045, -0.002],
        [-0.057, -0.024],
      ],
      0.009,
      0x93938d,
      0,
      0.095,
      -0.08,
    );
    for (const side of [-1, 1]) b.box(0.011, 0.006, 0.12, 0xd4d3cc, side * 0.185, 0.094, 0.018, { ry: side * 0.22 });
  }
  return b.geometry();
}

function displaySneaker() {
  const b = new Builder();
  const sole: [number, number][] = [
    [-0.2, -0.055],
    [-0.17, -0.086],
    [-0.045, -0.078],
    [0.086, -0.103],
    [0.18, -0.086],
    [0.212, -0.042],
    [0.216, 0.036],
    [0.18, 0.083],
    [0.085, 0.094],
    [-0.054, 0.065],
    [-0.175, 0.073],
    [-0.2, 0.045],
  ];
  b.slab(sole, 0.023, 0xa17853, 0, 0, 0);
  b.slab(sole, 0.033, 0xf3ebd8, 0, 0.023, 0);
  b.sphere(0.12, 0xe3dbca, 0.073, 0.074, 0, { sx: 1.08, sy: 0.43, sz: 0.74, seg: 10, rings: 4 });
  b.fin(
    [
      [-0.18, 0.057],
      [-0.18, 0.178],
      [-0.145, 0.188],
      [-0.076, 0.158],
      [-0.03, 0.187],
      [0.047, 0.128],
      [0.125, 0.088],
      [0.136, 0.057],
    ],
    0.14,
    0xf2e9d5,
    0,
    0,
    0,
  );
  b.box(0.055, 0.064, 0.126, 0x668d82, -0.16, 0.113, 0, { r: 0.012 });
  for (const side of [-1, 1])
    b.fin(
      [
        [-0.13, 0.094],
        [-0.063, 0.133],
        [0.06, 0.098],
        [0.034, 0.087],
        [-0.058, 0.11],
      ],
      0.007,
      0x497970,
      0,
      0,
      side * 0.072,
    );
  b.cyl(0.057, 0.05, 0.012, 0x526563, -0.105, 0.176, 0, { seg: 10, sz: 0.81 });
  b.torus(0.052, 0.008, 0xe4d8bf, -0.105, 0.189, 0, { rx: -Math.PI / 2, sy: 0.83, seg: 10, rings: 4 });
  b.box(0.07, 0.016, 0.085, 0x9baea2, -0.02, 0.151, 0, { rz: -0.59 });
  for (let j = 0; j < 3; j++)
    b.box(0.014, 0.012, 0.097, 0xfff9e9, -0.037 + j * 0.024, 0.178 - j * 0.016, 0, { ry: -0.12 });
  return b.geometry();
}

export function fashionWindow() {
  return new FashionWindow(foldedGarment(true), displaySneaker());
}

function bakeryTrim(b:Builder,kind:ItemKind){
  const bread=kind==='bread',label=bread?'OVEN FRESH':kind==='donut'?'DONUTS':'CROISSANTS';
  const y=bread?.32:.37,z=bread?.36:.395;
  b.box(1.43,.239,.052,BRASS,0,y,z);
  b.box(1.38,.204,.032,INK,0,y+.017,z+.032);
  b.custom(flatLetters(label,1.27,.126),LINEN,0,y+.055,z+.052);
  if(bread)return;
  // Narrow glass guards stop short of the open trays so stock is readable from overhead.
  for(const x of [-1.06,1.06]){
    b.box(.038,.63,.043,BRASS,x,.78,.403);
    b.box(.04,.044,.79,BRASS,x,1.37,.027,{rx:.08});
  }
  b.box(2.16,.039,.047,BRASS,0,1.35,.406);
}

function breadBaskets(b: Builder, theme: ThemeDef) {
  b.box(2.04, 0.1, 0.7, DARK_OAK, 0, 0.07, 0);
  b.box(1.98, 0.47, 0.64, theme.accent, 0, 0.17, 0);
  for (const x of [-0.7, -0.35, 0, 0.35, 0.7]) b.box(0.022, 0.44, 0.018, shade(theme.accent, -0.13), x, 0.18, 0.324);
  b.box(2.2, 0.083, 0.8, OAK, 0, 0.63, 0, { r: 0.025 });
  for (const x of [-0.53, 0.53]) {
    b.push(x, 0.713, 0);
    b.lathe(
      [
        [0.75, 0],
        [0.81, 0.045],
        [0.99, 0.28],
        [1, 0.33],
        [0.9, 0.33],
        [0.72, 0.05],
      ],
      0xc1975f,
      0,
      0,
      0,
      { seg: 16, sx: 0.51, sz: 0.36 },
    );
    b.cyl(0.76, 0.76, 0.012, LINEN, 0, 0.05, 0, { seg: 16, sx: 0.51, sz: 0.36 });
    basketLiner(b, x < 0 ? 0.09 : -1.04);
    for (const y of [0.09, 0.16, 0.232, 0.303]) {
      const r = 0.8 + y * 0.66;
      b.lathe(
        [
          [r, y],
          [r + 0.023, y + 0.012],
          [r + 0.018, y + 0.03],
        ],
        y > 0.29 ? 0xe4be83 : 0xaa804e,
        0,
        0,
        0,
        { seg: 16, sx: 0.51, sz: 0.36 },
      );
    }
    for (let i = 0; i < 14; i++) {
      const a = (i * 2 * Math.PI) / 14;
      b.box(0.03, 0.245, 0.017, 0xd4ab70, Math.sin(a) * 0.46, 0.043, Math.cos(a) * 0.324, { ry: a, rx: 0.23 });
    }
    b.pop();
  }
}

function pastryTrays(b: Builder, theme: ThemeDef, cafe: boolean) {
  const metal = cafe ? BRASS : 0x697674;
  b.box(1.98, 0.09, 0.68, INK, 0, 0.04, 0);
  b.box(2.1, 0.6, 0.71, cafe ? theme.counter : DARK_OAK, 0, 0.13, 0, { r: 0.035 });
  for (let i = 0; i < 11; i++)
    b.box(0.073, 0.43, 0.022, cafe ? shade(theme.counter, 0.065) : OAK, -0.86 + i * 0.172, 0.21, 0.356);
  b.box(2.22, 0.055, 0.82, metal, 0, 0.7, 0);
  for (const [row, z] of [
    [0, 0.201],
    [1, -0.193],
  ]) {
    const top = row ? 1.024 : 0.801;
    if (row) b.box(2.07, 0.242, 0.32, cafe ? theme.counter : DARK_OAK, 0, 0.751, z);
    b.box(2.16, 0.047, 0.365, cafe ? LINEN : 0xe0d4b5, 0, top - 0.047, z, { r: 0.018 });
    b.box(2.16, 0.026, 0.015, metal, 0, top - 0.014, z + 0.179);
  }
  // The open top exposes both rows to the isometric camera. The rail protects the rear tray.
  for (const x of [-1.025, 1.025]) b.cyl(0.022, 0.028, 0.26, metal, x, 1.005, -0.35, { seg: 7 });
  b.cyl(0.024, 0.024, 2.05, metal, 0, 1.252 - 1.025, -0.35, { rz: Math.PI / 2, seg: 7 });
}

function clothingTable(b: Builder, theme: ThemeDef) {
  for (const x of [-0.87, 0.87]) {
    b.box(0.11, 0.8, 0.67, DARK_OAK, x, 0.04, 0);
    b.box(0.15, 0.05, 0.7, BRASS, x, 0, 0);
  }
  b.box(2.06, 0.06, 0.64, OAK, 0, 0.3, 0);
  b.box(2.2, 0.077, 0.8, OAK, 0, 0.77, 0, { r: 0.024 });
  b.box(2.17, 0.026, 0.77, LINEN, 0, 0.847, 0, { r: 0.012 });
  for (const x of [-0.67, 0, 0.67]) {
    b.box(0.545, 0.021, 0.48, 0xe3d8bf, x, 0.873, 0.014, { r: 0.01 });
    b.box(0.124, 0.064, 0.018, theme.accent, x, 0.773, 0.401);
  }
}

function shoeSteps(b: Builder, theme: ThemeDef) {
  b.box(2.11, 0.12, 0.72, INK, 0, 0.06, 0);
  b.box(2.12, 0.44, 0.75, theme.counter, 0, 0.18, 0, { r: 0.035 });
  b.box(2.22, 0.068, 0.79, LINEN, 0, 0.62, 0, { r: 0.021 });
  b.box(2.06, 0.29, 0.32, OAK, 0, 0.688, -0.196);
  b.box(2.16, 0.047, 0.37, LINEN, 0, 0.978, -0.193, { r: 0.018 });
  b.box(1.96, 0.027, 0.02, BRASS, 0, 0.54, 0.377);
}

function setStockPosition(pose: THREE.Object3D, kind: ItemKind, i: number, capacity: number) {
  if (kind === 'bread') {
    const basket = i % 2,
      slot = Math.floor(i / 2);
    const offsets = [
      [-0.21, -0.1],
      [0.19, -0.1],
      [-0.22, 0.08],
      [0.21, 0.08],
      [0, -0.012],
    ];
    const [x, z] = offsets[slot % offsets.length];
    pose.position.set((basket ? 0.53 : -0.53) + x, 0.791 - z * 0.23, z);
    pose.rotation.set(-0.22 - z * 0.78, 0.24 + ((slot % 3) - 1) * 0.39, -x * 1.26, 'YXZ');
    pose.scale.setScalar(0.95 + 0.035 * (slot % 3));
  } else if (kind === 'tee' || kind === 'jeans') {
    const column = i % 3,
      layer = Math.floor(i / 3);
    pose.position.set((column - 1) * 0.67, 0.895 + layer * 0.101, 0.014);
    pose.rotation.y = (((layer + column) % 3) - 1) * 0.034;
  } else {
    const columns = Math.ceil(capacity / 2),
      row = Math.floor(i / columns);
    const spacing = 2.04 / columns;
    const shoe = kind === 'sneakers';
    pose.position.set(
      ((i % columns) - (columns - 1) / 2) * spacing,
      row ? 1.025 : shoe ? 0.688 : 0.802,
      row ? -0.193 : 0.201,
    );
    pose.rotation.y = shoe ? (row ? 0.43 : -0.37) : ((i % 3) - 1) * 0.09;
    pose.scale.setScalar(kind === 'croissant' ? 0.89 : kind === 'donut' ? 0.85 : 1);
  }
}

/** One stock draw per fixture; the pile reveals its occupied positions as stock changes. */
export function retailDisplay(shelf: ShelfDef, theme: ThemeDef, kind: ItemKind, shop: string) {
  const market = shop === 'supermarket';
  const fashion = shop === 'fashion';
  const volt = shop === 'electronics' && shelf.model === 'display';
  const hotelBar = shop === 'hotel' && shelf.model === 'bar' && kind === 'bottle';
  const gymWater = shop === 'gym' && kind === 'water' && shelf.model === 'fridge';
  const kiosk = shop === 'petrol' && kind === 'snack';
  const boutique=(shop==='mall'||shop==='airport')&&isBoutique(kind);
  if (!boutique && !market && !kiosk && !volt && !gymWater && !hotelBar && shelf.model && !['case', 'rack', 'rail'].includes(shelf.model)) return null;
  const b = new Builder();
  let goods: THREE.BufferGeometry;
  if(boutique)goods=boutiqueCase(b,kind);
  else switch (kind) {
    case 'bottle':
      if (!hotelBar) return null;
      lobbyBar(b);
      goods = itemGeometry(kind);
      break;
    case 'water':
      if (!gymWater) return null;
      waterCooler(b);
      goods = itemGeometry(kind);
      break;
    case 'phone':
    case 'laptop':
      if (!volt) return null;
      showroomTable(b, kind === 'laptop');
      goods = deviceStock(kind === 'laptop');
      break;
    case 'produce': case 'milk': case 'snack':
      if (!market && !kiosk) return null;
      if (kiosk) roadSnacks(b, theme);
      else if (kind === 'produce') produceIsland(b);
      else packShelf(b, kind === 'milk', theme);
      goods = marketGoods(kind);
      break;
    case 'bread':
      breadBaskets(b, theme);
      goods = baguette();
      break;
    case 'croissant':
    case 'donut':
      pastryTrays(b, theme, !shelf.model || shelf.model === 'case');
      goods = kind === 'croissant' ? butterCroissant() : itemGeometry(kind);
      break;
    case 'tee':
    case 'jeans':
      if (fashion && kind === 'tee') {
        teeRail(b);
        goods = hangingTee();
      } else {
        if (fashion) denimBench(b);
        else clothingTable(b, theme);
        goods = foldedGarment(kind === 'jeans');
      }
      break;
    case 'sneakers':
      if (fashion) sneakerGallery(b);
      else shoeSteps(b, theme);
      goods = displaySneaker();
      break;
    default:
      return null;
  }
  if(kind==='bread'||kind==='donut'||kind==='croissant')b.box(1.9,.1,.56,DARK_OAK,0,0,0);
  const bakery=kind==='bread'||kind==='donut'||kind==='croissant';
  if(bakery)bakeryTrim(b,kind);
  const stock = new THREE.InstancedMesh(goods, MAT.instancedVC, shelf.cap);
  stock.name = 'shelf-stock-' + kind;
  stock.castShadow = true;
  const pose = new THREE.Object3D(),
    tint = new THREE.Color();
  const fabrics = kind === 'jeans' ? [0x7896ae, 0x435d80, 0x313840] : [shelf.tint ?? 0x328e83, 0xe6be79, 0xa25d72];
  for (let i = 0; i < shelf.cap; i++) {
    if(boutique)stock.setColorAt(i,tint.setHex(boutiqueFacing(pose,kind,i)));
    else if (market || kiosk) stock.setColorAt(i, tint.setHex(marketFacing(pose, kind, i)));
    else if (hotelBar) {
      const upper = i >= 4;
      pose.scale.setScalar(1.25);
      pose.position.set((i % 4 - 1.5) * 0.37, upper ? 1.314 : 0.805, upper ? -0.12 : 0.18);
    }
    else if (gymWater) {
      pose.position.set((i % 5 - 2) * 0.305, 0.42 + Math.floor(i / 5) * 0.53, 0.15);
      pose.scale.setScalar(1.42);
    }
    else if (volt) deviceFacing(pose, kind === 'laptop', i);
    else if (fashion && kind === 'tee') {
      pose.position.set(((i + 0.5) / shelf.cap - 0.5) * 1.85, 1.095, 0);
      pose.rotation.y = 1.13;
    } else setStockPosition(pose, kind, i, shelf.cap);
    pose.updateMatrix();
    stock.setMatrixAt(i, pose.matrix);
    if (kind === 'tee' || kind === 'jeans') stock.setColorAt(i, tint.setHex(fabrics[i % 3]));
  }
  stock.computeBoundingSphere();
  const group = new THREE.Group();
  group.add(b.mesh(), stock);
  if(bakery&&kind!=='bread'){
    const guard=new THREE.Mesh(new THREE.BoxGeometry(2.08,.55,.012),MAT.glass);
    guard.position.set(0,1.075,.405);
    group.add(guard);
  }
  return { group, stock };
}

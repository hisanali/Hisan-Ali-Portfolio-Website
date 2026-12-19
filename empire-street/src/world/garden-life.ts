import {stalls,atMarket} from '../config/night-market';
import {lodges} from '../config/ridge';
import {tables} from '../config/marina';
import type { GardenPaving } from '../gfx/garden-paving';
import * as THREE from 'three';
import type { AABB } from './nav';
import { Builder } from '../gfx/builder';
import { rng } from '../gfx/decor';
import { PLAYER_LOOK, type CharacterRenderer } from '../gfx/characters';
import { NightBuilder, nightIntensity } from '../gfx/night';
import { fountainShow } from './fountain-show';
import { musicBench, picnicBench } from '../gfx/garden-promenade';
import * as M from '../gfx/models';

type Seat = { x: number; z: number; rot: number; label: string; swing?: number };
export const gardenSeats: Seat[] = [];
const wood = 0x97613e,
  teal = 0x327575,
  cream = 0xf4dfb3,
  rose = 0xd58476;
const noodle = [20, 23],
  tea = [50.5, 53.5, 56.5];
for (const [centers, z, label] of [
  [noodle, 22.5, 'Sit at noodle table'],
  [tea, 25, 'Sit at tea table'],
] as const)
  for (const x of centers)
    for (const side of [-1, 1])
      gardenSeats.push({ x: x + side * 0.77, z, rot: (-side * Math.PI) / 2, label });
for (const [i, x] of [-9.4, -7.6].entries())
  gardenSeats.push({ x, z: 22.4, rot: Math.PI, label: 'Use swing', swing: i });
for (const x of [-6.4, -5.6]) gardenSeats.push({ x, z: 24.9, rot: Math.PI, label: 'Sit by the playground' });
for (const x of [80.6, 81.4, 84.6, 85.4])
  gardenSeats.push({ x, z: 25.6, rot: Math.PI, label: 'Sit by the fountain' });

for (const bench of [picnicBench, musicBench])
  for (const side of [-1, 1])
    gardenSeats.push({ x: bench.x + side * .41, z: bench.z, rot: Math.PI, label: bench.label });

for(const [x,z] of tables)for(const s of [-1,1])
  gardenSeats.push({x:x+s*.95,z,rot:-s*Math.PI/2,label:'Dine by the water'});
for(const s of [-1,1]){
  for(const dz of [-.5,.5])gardenSeats.push({x:-550+s*2.24,z:-20+dz,rot:-s*Math.PI/2,label:'Sit by the fire'});
  for(const c of lodges)gardenSeats.push({x:c.x+s*2.17,z:c.z-2.65,rot:0,label:'Sit in cabin'});
}
for(const stall of stalls)for(const side of [-1,1])
  gardenSeats.push({x:stall.x+side*.91,z:132.4,rot:-side*Math.PI/2,label:'Enjoy '+stall.meal});
export function seatedInGarden(x: number, z: number) {
  if (!atMarket(x,z) && x> -490 && (z < 21 || (z > 40 && x<866))) return;
  return gardenSeats.find((s) => Math.abs(s.x - x) < 0.035 && Math.abs(s.z - z) < 0.035);
}
export function swingAngle(index: number) {
  return Math.sin(Date.now() * 0.0025 + index * 0.7) * 0.24;
}

const child = { ...PLAYER_LOOK, scale: 0.66, shirt: 0xe6a34f, hatColor: 0x52938a, bag: 0 };
const parent = { ...PLAYER_LOOK, scale: 1.04, shirt: 0x66867a, pants: 0x4b4945, bag: 0 };
const sandChild = { ...child, shirt: 0xb77573, hatColor: 0xad8662, scale: 0.58 };
// A family at the playground, using the same instanced character parts as shoppers.
export function drawPlayground(chars: CharacterRenderer, clock: number) {
  const t = (Date.now() / 1000) % 18;
  let x = -14.2,
    z = 18.6,
    y = 0,
    rot = 0,
    stride = 0,
    sitting = false;
  if (t < 3) {
    y = (t / 3) * 1.42;
    stride = 0.45;
  } else if (t < 5) {
    y = 1.42;
    z += (0.6 * (t - 3)) / 2;
    sitting = t > 4;
  } else if (t < 7) {
    const f = (t - 5) / 2;
    y = 1.42 * (1 - f * f);
    z = 19.2 + 2.2 * f * f;
    sitting = true;
  } else if (t < 10) {
    z = 21.4;
    x += (1.55 * (t - 7)) / 3;
    rot = Math.PI / 2;
    stride = 0.75;
  } else if (t < 14) {
    x += 1.55;
    z = 21.4 - (3.15 * (t - 10)) / 4;
    rot = Math.PI;
    stride = 0.8;
  } else {
    x += 1.55 * (1 - (t - 14) / 4);
    z = 18.25 + (0.35 * (t - 14)) / 4;
    rot = -Math.PI / 2;
    stride = 0.6;
  }
  const pose = { phase: t * 6, stride, sitting, carrying: false, hop: 0 };
  chars.draw(x, y, z, rot, child, pose);
  chars.draw(-14.6, 0.16, 23.25, 1.3, sandChild, {
    ...pose,
    stride: 0,
    sitting: true,
    reach: 0.4 + 0.35 * Math.sin(t * 2),
  });
  chars.draw(-12.1, 0, 23.9, -2.2, parent, { ...pose, phase: clock, stride: 0, sitting: false });
}

function chair(b: Builder, x: number, z: number, rot: number, color: number) {
  b.push(x, 0, z, rot);
  b.box(0.52, 0.08, 0.49, color, 0, 0.36, 0, { r: 0.035 });
  b.box(0.51, 0.31, 0.06, color, 0, 0.56, -0.22, { r: 0.03 });
  for (const dx of [-0.2, 0.2]) for (const dz of [-0.18, 0.18]) b.box(0.055, 0.36, 0.055, wood, dx, 0, dz);
  b.pop();
}

const gardenTrees = [
  { x: 88.7, z: 19.6, kind: 'willow' }, { x: -16.8, z: 19.2, kind: 'shade' },
  { x: 47.5, z: 25.2, kind: 'flower' }, { x: 58.8, z: 25.1, kind: 'flower' },
] as const;

export function gardenFurnitureObstacles(): AABB[] {
  const boxes: AABB[] = [];
  const box = (x: number, z: number, w: number, d: number) =>
    boxes.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 });
  for (const x of noodle) box(x, 22.5, 0.94, 1.18);
  for (const x of tea) box(x, 25, 0.82, 0.82);
  for (const x of [49.3, 57.7]) for (const z of [24.2, 25.85]) box(x, z, 0.11, 0.11);
  box(-14.2, 20, 1.05, 2.95);
  for (const x of [-10.6, -6.4]) box(x, 22.4, 0.14, 1.1);
  for (const tree of gardenTrees) box(tree.x, tree.z, 0.45, 0.45);
  return boxes;
}

// A single point cloud keeps the two flowerbeds alive after dusk.
function fountainFireflies(scene: THREE.Scene) {
  const positions = [];
  for (let i = 0; i < 18; i++) {
    const angle = -1 + Math.floor(i / 2) * 0.25;
    positions.push((i % 2 ? 1 : -1) * 3 * Math.cos(angle), 0.8 + 0.3 * Math.sin(i * 2), 2.4 * Math.sin(angle));
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const time = { value: 0 };
  const material = new THREE.ShaderMaterial({
    uniforms: { time, night: nightIntensity },
    transparent: true, depthWrite: false,
    vertexShader: `
      uniform float time;
      varying float glow;
      void main() {
        float phase = position.x * 3.7 + position.z * 2.3;
        vec3 p = position + vec3(0.42 * sin(time * 0.6 + phase),
          0.21 * sin(time + phase), 0.34 * cos(time * 0.8 + phase));
        glow = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(time * 0.8 + phase), 2.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(projectionMatrix[1][1] * 110.0 / gl_Position.w, 4.0, 11.0);
      }`,
    fragmentShader: `
      uniform float night;
      varying float glow;
      void main() {
        float radius = length(gl_PointCoord - 0.5) * 2.0;
        float light = 1.0 - smoothstep(0.0, 1.0, radius);
        gl_FragColor = vec4(1.0, 0.92, 0.48, light * light * glow * night);
      }`,
  });
  const swarm = new THREE.Points(geometry, material);
  swarm.name = 'Fountain fireflies';
  swarm.position.set(83, 0, 22.25);
  scene.add(swarm);
  return (seconds: number, playerX: number) => {
    swarm.visible = nightIntensity.value > 0.01 && Math.abs(playerX - swarm.position.x) < 35;
    time.value = seconds;
  };
}

/** Wind ripples and a little gravel are baked once, so the sand needs no animated shader. */
function playSand(outline: [number,number][]) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!, random = rng(8231);
  ctx.fillStyle = '#ecd5a9';
  ctx.fillRect(0, 0, 128, 128);
  for (let i=0; i<1800; i++) {
    ctx.fillStyle = i%3 ? 'rgba(152,114,72,.17)' : 'rgba(255,246,209,.58)';
    ctx.fillRect(random()*128, random()*128, 1+random()*1.8, .7+random());
  }
  ctx.strokeStyle = 'rgba(185,145,93,.22)';
  for (let y=0; y<128; y+=16) {
    ctx.beginPath();
    for (let x=0;x<=128;x+=2) {
      const z = y + 2.8 * Math.sin(x*Math.PI/32 + y*Math.PI/32);
      if (x===0) ctx.moveTo(x,z); else ctx.lineTo(x,z);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(.48,.48);
  const shape = new THREE.Shape(outline.map(([x,z]) => new THREE.Vector2(x,-z)));
  const geo = new THREE.ShapeGeometry(shape).rotateX(-Math.PI/2);
  const mesh = new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tex}));
  mesh.position.y = -.024;
  mesh.receiveShadow = true;
  mesh.name = 'Playground sand';
  return mesh;
}

// Merge stationary furniture by area so off-screen parts can be culled together.
export function gardenLife(scene: THREE.Scene, paving: GardenPaving) {
  const b = new Builder(),
    night = new NightBuilder();
  paving.rect(-10, 27.25, 19, 1.62);
  paving.rect(80, 27.25, 18, 1.62);
  paving.rect(-11.8, 26.1, 1.25, 2.3);
  paving.rect(83, 25.82, 1.35, 2.9);
  b.box(7, 0.045, 8, 0xc58d63, 21.4, -0.075, 20.8);
  b.box(9, 0.046, 2.12, 0xd5af82, 53.5, -0.07, 25.05);
  for (const x of noodle) {
    for (let i = 0; i < 4; i++) b.box(0.95, 0.1, 0.26, i % 2 ? 0xa66e41 : wood, x, 0.69, 22.05 + i * 0.3);
    for (const dz of [-0.35, 0.35]) b.box(0.72, 0.69, 0.14, wood, x, 0, 22.5 + dz);
  }
  for (const x of tea) {
    b.cyl(0.51, 0.5, 0.07, cream, x, 0.7, 25, { seg: 16 });
    b.cyl(0.09, 0.22, 0.7, teal, x, 0, 25, { seg: 10 });
  }
  for (const s of gardenSeats.slice(0, 10)) chair(b, s.x, s.z, s.rot, s.label.includes('tea') ? teal : wood);
  for (const x of [49.3, 57.7]) for (const z of [24.2, 25.85]) b.box(0.11, 2.64, 0.11, teal, x, 0, z);
  for (const z of [24.2, 25.85]) b.box(8.7, 0.16, 0.13, wood, 53.5, 2.59, z);
  for (let x = 49.2; x < 58; x += 0.76) b.box(0.16, 0.1, 2.05, cream, x, 2.75, 25.05);
  // Creeping vines follow the back beam and leave the front open to the camera.
  for (let i = 0; i < 26; i++) {
    const x = 49.3 + i * 0.326,
      y = 2.68 - 0.12 * Math.cos(i * 0.8);
    b.sphere(0.17, i % 3 === 0 ? 0x73965d : 0x467c65, x, y, 24.2, { sx: 1.4, sy: 0.65 });
    if (i % 4 === 0) b.sphere(0.084, 0xdb9b98, x + 0.06, y - 0.11, 24.25);
  }
  for (const x of [50.5, 53.5, 56.5]) {
    b.sphere(0.14, 0xffdc94, x, 2.46, 25);
    night.fixture(x, 2.38, 25, 0.3, 0xffdc94, 3, 0.52);
  }
  for (const x of [18.6, 24.15]) b.box(0.1, 2.7, 0.1, wood, x, 0, 19.7);
  b.box(5.65, 0.07, 0.07, wood, 21.38, 2.66, 19.7);
  for (let x = 19; x < 24; x += 1.15) {
    b.cyl(0.21, 0.18, 0.4, rose, x, 2.18, 19.7, { seg: 10 });
    for (const y of [2.22, 2.4, 2.55]) b.cyl(0.2, 0.2, 0.025, cream, x, y, 19.7, { seg: 10 });
    night.fixture(x, 2.33, 19.7, 0.28, 0xffbe78, 2.6, 0.46);
  }
  // Play area opens on the garden side. The low roadside fence keeps its entrance legible.
  // A loose sand bed runs continuously beneath the slide, both swings and the children's loop.
  const bed: [number, number][] = [[-16.4,18.15],[-15.9,17.65],[-5.2,17.65],[-4.3,18.25],
    [-4.15,21.9],[-4.7,23.75],[-7,24.25],[-12.55,24.6],[-15.85,24.75],[-16.45,23.95]];
  b.slab(bed, .09, 0xc8ae7b, 0, -.145, 0);
  scene.add(playSand(bed.map(([x,z]) => [-10+(x+10)*.992,21.2+(z-21.2)*.985])));
  // Low sand at the slide exit, heel marks beneath the swings and scattered pebbles at the edge.
  for (const [x,z,sx,sz] of [[-14.2,21.3,.66,.44],[-9.4,21,.32,.73],[-7.6,21,.32,.73]]) {
    b.cyl(1,1,.012,0xd9be8e,x,-.019,z,{sx,sz,seg:14});
  }
  for (let i=0;i<9;i++) {
    const t=i/8, x=-14+1.38*t, z=21.6-2.68*t;
    b.sphere(.075,0xcdb488,x+(i%2?.095:-.095),-.017,z,{sx:.64,sy:.13,sz:1.18,seg:6,rings:3});
  }
  M.fence(b.push(-10, 0, 17.3), 13, cream);
  b.pop();
  b.box(3.3, 0.12, 2.7, wood, -14.2, 0.015, 23, { r: 0.12 });
  b.box(3.05, 0.08, 2.46, 0xefce86, -14.2, 0.13, 23, { r: 0.1 });
  for (const [dx, dz] of [
    [-0.4, -0.35],
    [0.3, 0.2],
    [0.5, -0.3],
  ])
    b.cyl(0.15, 0.25, 0.28, 0xe0b675, -14.2 + dx, 0.21, 23 + dz);
  for (const x of [-10.6, -6.4])
    for (const side of [-1, 1]) b.box(0.14, 2.72, 0.14, teal, x, 0, 22.4 + side * 0.43, { rx: -side * 0.2 });
  b.box(4.65, 0.18, 0.18, wood, -8.5, 2.65, 22.4);
  const swings = [-9.4, -7.6].map((x) => {
    const arm = new THREE.Group(),
      parts = new Builder();
    for (const dx of [-0.27, 0.27]) parts.cyl(0.022, 0.022, 2.25, 0x585d59, dx, -2.25, 0);
    parts.box(0.65, 0.09, 0.43, rose, 0, -2.29, 0, { r: 0.045 });
    arm.add(parts.mesh());
    arm.position.set(x, 2.67, 22.4);
    scene.add(arm);
    return arm;
  });
  M.bench(b.push(-6, 0, 24.9, Math.PI));
  b.pop();
  // A low slide with a ladder and raised side rails.
  for (const x of [-14.65, -13.75]) for (const z of [18.7, 19.4]) b.box(0.09, 1.4, 0.09, wood, x, 0, z);
  b.box(1.1, 0.14, 0.95, teal, -14.2, 1.33, 19);
  for (let y = 0.24; y < 1.4; y += 0.27) b.box(0.75, 0.075, 0.09, cream, -14.2, y, 18.65);
  b.box(0.82, 0.09, 2.45, 0xe9ac55, -14.2, 0.77, 20.28, { rx: 0.57 });
  for (const x of [-14.66, -13.74]) b.box(0.08, 0.17, 2.45, rose, x, 0.83, 20.28, { rx: 0.57 });
  // Rear arcade courtyard connects across the cycle strip.
  paving.rect(38, 33.4, 1.35, 3.4);
  for (const x of [34, 42]) b.box(2.7, 0.14, 1.75, x === 34 ? teal : wood, x, 0.72, 35, { r: 0.09 });
  for (const x of [34, 42]) for (const dx of [-1, 1]) b.box(0.14, 0.72, 0.8, wood, x + dx, 0, 35);
  for (const dx of [-0.65, 0, 0.65]) b.cyl(0.055, 0.09, 0.51, cream, 34 + dx, 0.86, 35, { seg: 10 });
  b.torus(0.2, 0.045, rose, 33.3, 0.91, 35.48, { rx: Math.PI / 2 });
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 6; c++)
      b.box(0.21, 0.012, 0.21, (r + c) % 2 ? teal : cream, 41.475 + c * 0.21, 0.867, 34.475 + r * 0.21);
  const water = new Builder();
  b.cyl(1.38, 1.5, 0.39, 0xb4aa94, 83, 0, 22.8, { seg: 24 });
  b.cyl(1.26, 1.26, 0.05, 0x76bbc0, 83, 0.38, 22.8, { seg: 24 });
  b.cyl(0.35, 0.52, 0.49, 0xd0baa2, 83, 0.42, 22.8);
  b.cyl(0.68, 0.3, 0.19, cream, 83, 0.9, 22.8);
  water.cyl(0.59, 0.57, 0.04, 0x91d7d4, 0, 1.075, 0, { seg: 20 });
  // Curved streams break away from the bowl and splash into the shallow pool.
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    for (let j = 0; j < 6; j++) {
      const t = j / 6,
        r = 0.51 + 0.41 * t,
        h = 1.07 + 0.18 * t - 0.76 * t * t;
      water.sphere(0.062, j % 2 ? 0xa8e3db : 0x82cfcf, Math.cos(a) * r, h, Math.sin(a) * r, { sy: 1.25 + t });
    }
    water.torus(0.11, 0.017, 0xb7e2d9, Math.cos(a) * 0.94, 0.435, Math.sin(a) * 0.94, { rx: Math.PI / 2 });
  }
  for (const dx of [-0.75, 0.75]) night.fixture(83 + dx, 0.57, 22.65, 0.22, 0x9cece5, 2.2, 0.48);
  const spill = water.mesh();
  spill.position.set(83, 0, 22.8);
  scene.add(spill);
  for (const x of [81, 85]) {
    M.bench(b.push(x, 0, 25.6, Math.PI));
    b.pop();
  }
  for (const [x, z] of [
    [-14, 25.3],
    [-6, 25.3],
    [20, 24.9],
    [33, 32.8],
    [43, 36.9],
    [78, 21],
    [87.8, 24],
  ]) {
    b.box(0.13, 0.83, 0.13, teal, x, 0, z);
    b.box(0.24, 0.16, 0.24, cream, x, 0.79, z, { r: 0.035 });
    night.fixture(x, 0.88, z, 0.28, 0xffcf90, 3.6, 0.62);
  }
  for (const x of [77.8, 88.2])
    for (let z = 20.6; z < 26; z += 1.05) {
      M.bush(b.push(x, 0, z), 0.55);
      b.pop();
      for (const dx of [-0.22, 0.12]) b.sphere(0.085, dx < 0 ? rose : cream, x + dx, 0.45, z + 0.12);
    }
  // Low beds curl around the water; the central approach and both benches stay open.
  for (const side of [-1, 1])
    for (let i = 0; i < 8; i++) {
      const angle = -1.06 + i * 0.26,
        x = 83 + side * (2.95 * Math.cos(angle)),
        z = 22.25 + 2.33 * Math.sin(angle);
      b.cyl(0.56, 0.61, 0.12, 0xa88e70, x, 0, z, { seg: 10 });
      b.sphere(0.42, i % 2 ? 0x71936d : 0x56836b, x, 0.24, z, { sy: 0.56 });
      for (let k = 0; k < 3; k++)
        b.sphere(
          0.085,
          i % 3 ? 0xe3bfa6 : 0xcb8086,
          x + 0.21 * Math.cos(k * 2),
          0.42,
          z + 0.2 * Math.sin(k * 2),
        );
    }
  for (const [x, z] of [
    [-16.8, 24.9],
    [-3, 19.2],
    [24, 24.15],
    [32, 36.9],
    [44, 33.2],
    [78, 23.1],
    [88, 20.6],
  ]) {
    b.cyl(0.52, 0.4, 0.34, 0xc49074, x, 0, z, { seg: 10 });
    M.bush(b.push(x, 0.24, z), 0.69);
    b.pop();
  }
  for (const x of [32.2, 43.8]) b.box(0.12, 2.8, 0.12, teal, x, 0, 36.7);
  for (let i = 0; i < 12; i++) {
    const x = 32.2 + i * 0.965,
      t = i / 12,
      y = 2.78 - 0.42 * Math.sin(t * Math.PI);
    b.box(0.98, 0.035, 0.035, wood, x + 0.48, y, 36.7, { rz: -0.11 * Math.cos(t * Math.PI) });
    if (i % 2 === 0) {
      b.sphere(0.09, cream, x + 0.26, y - 0.13, 36.7);
      night.fixture(x + 0.26, y - 0.13, 36.7, 0.24, 0xffcc80, 3, 0.39);
    }
  }
  // World-anchored leaf shade also reads on phones with sun shadows disabled.
  const shadeGeometry = new THREE.PlaneGeometry(3.4, 2.7).rotateX(-Math.PI / 2);
  const leafShade = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { night: nightIntensity },
    vertexShader: `varying vec2 leafUv; void main() {leafUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader: `varying vec2 leafUv; uniform float night;
      void main() {
        vec2 p=leafUv*2.0-1.0;
        float lobes=0.065*cos(5.0*atan(p.y,p.x));
        float cover=1.0-smoothstep(0.40,0.95,length(p)+lobes);
        gl_FragColor=vec4(0.12,0.17,0.13,cover*0.24*(1.0-night));
      }`,
  });
  for (const { x, z, kind } of gardenTrees) {
    const shade = new THREE.Mesh(shadeGeometry, leafShade);
    shade.position.set(x + 0.32, 0.012, z + 0.19);
    shade.rotation.y = x;
    scene.add(shade);
    b.push(x, 0, z);
    if (kind === 'flower') M.floweringTree(b, 0.87, Math.round(x));
    else M.tree(b, kind === 'willow' ? 1.33 : 1.22, 4, 'park');
    if (kind === 'willow') {
      for (let i = 0; i < 14; i++) {
        const a = i * Math.PI / 7;
        const dx = Math.cos(a), dz = Math.sin(a);
        b.sphere(0.5, i % 2 ? 0x749963 : 0x63885b, dx * 1.12, 2.85 + 0.15 * dz, dz * 0.83,
          { sx: 0.62, sy: 1.8 + 0.35 * dx, sz: 0.61 });
      }
    }
    b.pop();
  }
  b.addSpatialMeshes(scene, 14);
  scene.add(night.build());
  return { swings, spill, updateShow: fountainShow(scene), updateFireflies: fountainFireflies(scene) };
}

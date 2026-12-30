import * as THREE from 'three';
import { AIRLINER, SKYLINE } from '../config/airfield';
import { Builder } from './builder';
import { NightBuilder } from './night';

function pavement(points: [number, number][]) {
  return new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)));
}

// Both flights use the strip in front of the terminal windows. The departing aircraft
// taxis east first to build up speed, and the arriving one rolls out to the western exit.
const strip = SKYLINE.runwayZ - SKYLINE.standZ;
const takeoffStart = 36;
const touchdown = -4;
const approachSpeed = 9.3;
const taxiSpeed = 2.1;
const rollSeconds = 5;
function landingRoll(seconds: number) {
  const u = seconds / rollSeconds;
  // The brakes take off most speed early, with a gentle roll into the taxi lane.
  return seconds * (taxiSpeed + (approachSpeed - taxiSpeed) * (1 - u + u * u / 3));
}
const exit = touchdown - landingRoll(rollSeconds);
const outLane = pavement([
  [0, 0],
  [14, -3],
  [33, -5.5],
  [46, -6.8],
  [51.5, -12.4],
  [52.3, strip + 7.8],
  [49.2, strip + 2.55],
  [43, strip],
  [takeoffStart, strip],
]);
const inLane = pavement([
  [exit, strip],
  [exit - 5.6, strip],
  [exit - 10.1, strip + 3.2],
  [exit - 11.7, strip + 9],
  [exit - 9, -4.2],
  [exit - 2.3, -0.85],
  [-24, 0],
  [-13, 0],
  [0, 0],
]);
const taxiOutEndSpeed = 5.5 * 8 / outLane.getLength();
const taxiInStartSpeed = taxiSpeed * 6 / inLane.getLength();
const pos = new THREE.Vector3(),
  tangent = new THREE.Vector3();
export interface PlaneFrame {
  x: number;
  z: number;
  y: number;
  yaw: number;
  pitch: number;
  bridge: number;
}

export function locateAirliner(t: number, f: PlaneFrame) {
  let x = 0,
    z = 0,
    y = 0,
    yaw = 0,
    pitch = 0,
    bridge = 0;
  if (t < 2) bridge = 1 - THREE.MathUtils.smoothstep(t, 0, 2);
  else if (t < 10 || (t >= 29 && t < 35)) {
    const leaving = t < 10;
    const u = leaving ? (t - 2) / 8 : (t - 29) / 6;
    // Hermite distance preserves speed at the joins with the two runway rolls.
    const smooth = u * u * (3 - 2 * u);
    const k = leaving
      ? smooth - taxiOutEndSpeed * u * u * (1 - u)
      : smooth + taxiInStartSpeed * u * (1 - u) * (1 - u);
    const lane = leaving ? outLane : inLane;
    lane.getPointAt(k, pos);
    lane.getTangentAt(k, tangent);
    x = pos.x;
    z = pos.z;
    yaw = Math.atan2(-tangent.z, tangent.x);
    // The nose comes round as it starts to roll, not all at once.
    if (leaving) yaw *= THREE.MathUtils.smoothstep(t, 2, 3.4);
  } else if (t < 29) {
    z = SKYLINE.runwayZ - SKYLINE.standZ;
    yaw = Math.PI;
    if (t < 18) {
      const u = t - 10;
      x = takeoffStart - 5.5 * u - 1.14 * u * u;
      const airborne = Math.max(0, u - 3.8);
      y = airborne * airborne * 0.94;
      pitch = 0.155 * THREE.MathUtils.smoothstep(u, 3.1, 4.6);
    } else if (t < 24) {
      const left = 24 - t;
      x = touchdown + approachSpeed * left + 2.45 * left * left;
      y = (4.3 * left * left) / (left + 1.32);
      pitch = 0.045 + 0.056 * (1 - THREE.MathUtils.smoothstep(left, 0.16, 1.5));
    } else {
      const u = t - 24;
      x = touchdown - landingRoll(u);
      pitch = 0.101 * (1 - THREE.MathUtils.smoothstep(u, 0, 1.25));
    }
  } else if (t >= 35) bridge = THREE.MathUtils.smoothstep(t, 35, 37.5);
  f.x = SKYLINE.standX + x;
  f.z = SKYLINE.standZ + z;
  // Rotate about the main wheels at liftoff and touchdown. The nose wheel settles a moment later.
  f.y = y - AIRLINER.mainWheelX * AIRLINER.lengthScale * Math.sin(pitch);
  f.yaw = yaw;
  f.pitch = pitch;
  f.bridge = bridge;
}

function ribbon(b: Builder, lane: THREE.CatmullRomCurve3, width: number, lift: number, tint: number) {
  const a: [number, number][] = [],
    c: [number, number][] = [];
  for (let i = 0; i <= 34; i++) {
    lane.getPointAt(i / 34, pos);
    lane.getTangentAt(i / 34, tangent);
    const dx = (-tangent.z * width) / 2,
      dz = (tangent.x * width) / 2;
    a.push([pos.x + dx, pos.z + dz]);
    c.push([pos.x - dx, pos.z - dz]);
  }
  b.slab([...a, ...c.reverse()], 0.006, tint, SKYLINE.lotX + SKYLINE.standX, lift, SKYLINE.standZ);
}

export function taxiways(b: Builder, night: NightBuilder) {
  // The painted curves guide the aircraft from the ramp to the runway.
  for (const lane of [outLane, inLane]) {
    ribbon(b, lane, 8.5, -0.144, 0x757d87);
    for (const side of [-1, 1])
      for (let i = 7; i <= 27; i += 5) {
        lane.getPointAt(i / 34, pos);
        lane.getTangentAt(i / 34, tangent);
        const x = SKYLINE.lotX + SKYLINE.standX + pos.x - side * tangent.z * 4.46;
        const z = SKYLINE.standZ + pos.z + side * tangent.x * 4.46;
        if (z < SKYLINE.runwayZ + SKYLINE.runwayWidth / 2 + 0.75 || z > -33) continue;
        b.cyl(0.085, 0.13, 0.11, 0x555e69, x, -0.13, z, { seg: 7 });
        b.sphere(0.071, 0x69b6d8, x, 0.007, z, { seg: 7 });
        night.halo(x, 0.04, z, 0.42, 0x70aef1, 0.64);
      }
    ribbon(b, lane, 0.115, -0.088, 0xe7be55);
  }
}

const digitBars: Record<string, number[]> = {
  '0': [0, 1, 2, 3, 4, 5],
  '9': [0, 1, 2, 3, 5, 6],
  '2': [0, 1, 3, 4, 6],
  '7': [0, 1, 2],
};
function designation(b: Builder, text: string, x: number, z: number, yaw: number) {
  b.push(x, 0, z, yaw);
  for (let i = 0; i < text.length; i++) {
    const dx = (i - 0.5) * 1.18;
    for (const n of digitBars[text[i]]) {
      const horizontal = n === 0 || n === 6 || n === 3;
      const px = horizontal ? 0 : n === 1 || n === 2 ? 0.425 : -0.425;
      const pz = n === 0 ? -0.92 : n === 6 ? 0 : n === 3 ? 0.92 : n === 1 || n === 5 ? -0.46 : 0.46;
      b.box(horizontal ? 0.94 : 0.135, 0.006, horizontal ? 0.14 : 0.93, 0xf2eee3, dx + px, -0.092, pz);
    }
  }
  b.pop();
}

export function runwayMarkings(b: Builder, night: NightBuilder, west: number, east: number) {
  const z = SKYLINE.runwayZ;
  for (const end of [-1, 1]) {
    const x = end < 0 ? west + 2.2 : east - 2.2;
    for (const side of [-1, 1])
      for (let j = 0; j < 5; j++)
        b.box(4.15, 0.007, 0.29, 0xe9e6da, x - end * 2.2, -0.098, z + side * (1.35 + j * 1.02));
    for (const dz of [-5.75, -4.45, 4.45, 5.75]) {
      b.cyl(0.1, 0.15, 0.09, 0x687272, x, -0.105, z + dz, { seg: 7 });
      night.halo(x - end * 0.1, 0.04, z + dz, 0.45, 0xe06856, 0.85);
      night.halo(x + end * 0.1, 0.04, z + dz, 0.4, 0x89d5ae, 0.75);
    }
    designation(b, end < 0 ? '09' : '27', x - end * 8, z, end < 0 ? Math.PI / 2 : -Math.PI / 2);
    for (const side of [-1, 1])
      for (const dx of [13, 17, 23]) b.box(2.1, 0.006, 0.34, 0xdddccf, x - end * dx, -0.093, z + side * 4.18);
  }
  // A service bay along the terminal wall and a stand stop bar across the nose-wheel centreline.
  for (let i = 0; i < 12; i++) b.box(0.78, 0.007, 0.085, 0xc9b475, SKYLINE.lotX + 8 + i * 2, -0.09, -16.1);
  for (let i = 0; i < 6; i++)
    b.box(0.07, 0.006, 0.85, 0xf0e9d4, SKYLINE.lotX + 3 + i * 0.36, -0.096, -17.0, { ry: -0.52 });
}

export function airfieldWindsock() {
  const group = new THREE.Group(),
    b = new Builder(),
    post = new Builder();
  group.position.set(SKYLINE.lotX + 13, -0.1, SKYLINE.runwayZ - 19);
  post.cyl(0.32, 0.41, 0.14, 0xa6a49b, 0, 0, 0);
  post.cyl(0.045, 0.085, 3.66, 0xb2b5aa, 0, 0.13, 0);
  post.cyl(0.055, 0.055, 0.47, 0xc97856, 0, 2.81, 0);
  const sock = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const r = 0.32 - i * 0.038;
    b.custom(
      new THREE.CylinderGeometry(r - 0.038, r, 0.31, 10, 1, true).rotateZ(-Math.PI / 2),
      i % 2 ? 0xf4ebe0 : 0xcb7652,
      0.15 + 0.3 * i,
      -0.027 * i * i,
      0,
      { rz: -0.09 * i },
    );
  }
  sock.add(b.mesh());
  sock.position.y = 3.66;
  group.add(post.mesh(), sock);
  return { group, sock };
}

/** The concrete, equipment bays and floodlights beside the stand. */
let lanes: { x: number; z: number }[] | undefined;
/** Is this spot of the airfield (in the terminal's own frame) under asphalt or concrete? `by` widens every edge. */
export function onTarmac(x: number, z: number, west: number, east: number, by = 0) {
  const X = SKYLINE.lotX, slab = (cx: number, cz: number, w: number, d: number) => Math.abs(x - cx) < w / 2 + by && Math.abs(z - cz) < d / 2 + by;
  if (slab(X + 13, -27.2, 82, 26) || slab(X - 47, -24, 38, 12) || slab(X - 32.5, -41, 9, 34) || slab((west + east) / 2, SKYLINE.runwayZ, east - west, SKYLINE.runwayWidth) || slab(X + SKYLINE.standX, SKYLINE.standZ + 1.9, 42, 20)) return true;
  lanes ??= [outLane, inLane].flatMap(lane => Array.from({ length: 100 }, (_, i) => { lane.getPointAt(i / 99, pos); return { x: X + SKYLINE.standX + pos.x, z: SKYLINE.standZ + pos.z }; }));
  return lanes.some(p => Math.hypot(p.x - x, p.z - z) < 4.3 + by);
}

export function apron(b: Builder, lamps: NightBuilder) {
  const cx = SKYLINE.lotX + SKYLINE.standX,
    cz = SKYLINE.standZ;
  const concrete = [0x9c9e9b, 0xa0a19c, 0x999d9a, 0x9fa19e];
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 7; col++) {
      b.box(
        5.976,
        0.009,
        4.975,
        concrete[(col * 3 + row * 7 + col * row) % 4],
        cx + (col - 3) * 6,
        -0.106,
        cz + 1.9 + (row - 1.5) * 5,
      );
    }
  // A clear equipment lane, with marked bays outside the wing sweep.
  for (const x of [cx - 13, cx + 7]) {
    for (const side of [-1, 1]) {
      b.box(5.2, 0.006, 0.08, 0xe9dfc6, x, -0.084, -16.8 + side * 1.3);
      b.box(0.08, 0.006, 2.67, 0xe9dfc6, x + side * 2.56, -0.083, -16.8);
    }
  }
  // Low, shielded apron floodlights. Their spill is baked with the town lamps.
  for (const [x, z, arm] of [
    [cx - 19, -18, 1],
    [cx + 22, -22, -1],
  ]) {
    b.cyl(0.29, 0.42, 0.45, 0x828888, x, -0.1, z, { seg: 10 });
    b.cyl(0.062, 0.115, 4.78, 0x7b8588, x, 0.34, z, { seg: 8 });
    b.box(0.98, 0.08, 0.1, 0x52616b, x + arm * 0.4, 5.03, z);
    for (const dx of [-0.27, 0.27]) {
      const xx = x + arm * 0.4 + dx;
      b.box(0.47, 0.14, 0.38, 0x495760, xx, 4.97, z, { rx: 0.25, r: 0.035 });
      b.box(0.41, 0.032, 0.28, 0xf4e8c8, xx, 4.956, z - 0.03, { rx: 0.25 });
      lamps.halo(xx, 4.96, z - 0.03, 0.32, 0xffe2b4, 0.7);
    }
    lamps.fixture(x + arm * 0.4, 4.95, z - 0.2, 0.22, 0xffddab, 8.8, 0.72);
  }
}

export function apronLandscape(b: Builder, lamps: NightBuilder) {
  apron(b, lamps);
  // A grass perimeter and a distant tree line continue beyond the airfield when viewed through the scope.
  b.box(395, 0.15, 177, 0x7d9f70, 539, -0.36, -80.5);
  for (let i = 0; i < 45; i++) {
    const x = 405 + i * 5.64,
      z = -149 - 5 * Math.sin(i * 0.73) - 4.5 * Math.sin(i * 1.8);
    const h = 2.1 + 0.77 * (1 + Math.sin(i * 2.4));
    b.cyl(0.12, 0.22, h, 0x827960, x, -0.21, z, { seg: 6 });
    b.sphere(h * 0.87, i % 3 === 0 ? 0x66876e : i % 3 === 1 ? 0x779374 : 0x587d6a, x, h * 0.86, z, {
      sx: 1.15,
      sy: 0.92,
      seg: 8,
      rings: 5,
    });
  }
  for (let i = 0; i < 6; i++)
    b.sphere(10 + 3 * Math.sin(i * 1.6), i % 2 ? 0x8ea185 : 0x9aa98a, 440 + i * 36, 0.6, -161 - (i % 3) * 5, {
      sx: 2.7,
      sy: 0.63,
      sz: 1.0,
      seg: 12,
      rings: 6,
    });
}

import * as THREE from 'three';
import { HOME } from '../config/home';
import { Builder, MAT } from './builder';
import { homeWindowLight } from './night';

// Shared finishes tie the original starter house, its extension and the detached garage together.
export const plaster = 0xe7e1d4, limestone = 0xcabda4, bronze = 0x363d3a, cedar = 0xa06e49;
const oak = 0xc1946f, zinc = 0x596766;
const centreX = (HOME.hx0 + HOME.hx1) / 2, centreZ = (HOME.hz0 + HOME.hz1) / 2;

export function windowWash(w: number, h: number, tint: number) {
  const geo = new THREE.PlaneGeometry(w, h);
  const c = new THREE.Color(tint), color = [];
  for (let i = 0; i < 4; i++) color.push(c.r, c.g, c.b);
  geo.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  return geo;
}

export function frontDoor() {
  const b = new Builder(), width = 1.18;
  b.box(width, 2.27, 0.075, 0x715138, width / 2, 0.025, 0);
  for (let i = 0; i < 7; i++) {
    const x = width * (i + 0.5) / 7;
    for (const side of [-1, 1]) b.box(width / 7 - 0.012, 2.23, 0.013, i % 3 === 1 ? oak : cedar, x, 0.045, side * 0.042);
  }
  for (const side of [-1, 1]) {
    for (const y of [0.85, 1.42]) b.box(0.042, 0.04, 0.085, bronze, width - 0.15, y, side * 0.081);
    b.box(0.045, 0.65, 0.042, bronze, width - 0.15, 0.83, side * 0.127);
  }
  const mesh = b.mesh();
  mesh.name = 'front-door';
  mesh.position.set(HOME.door - width / 2, 0, HOME.hz1 - 0.12);
  return mesh;
}

export function balconySlider() {
  const frame = new Builder(), w = 1.28, h = 2.23;
  for (const x of [-w / 2, w / 2]) frame.box(0.046, h, 0.065, bronze, x, 0, 0);
  for (const y of [0, h - 0.045]) frame.box(w - 0.046, 0.045, 0.065, bronze, 0, y, 0);
  frame.box(0.035, 0.25, 0.066, bronze, -w / 2 + 0.08, 1, 0.04);
  const mesh = frame.mesh();
  const glass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.046, h - 0.09, 0.015), MAT.glass);
  glass.position.y = h / 2;
  const wash = new THREE.Mesh(windowWash(w - 0.06, h - 0.1, 0xd9b386), homeWindowLight);
  wash.position.set(0, h / 2, -0.028);
  mesh.add(glass, wash);
  mesh.name = 'balcony-slider';
  mesh.position.set(HOME.door, HOME.storey, HOME.hz1 - 0.055);
  return mesh;
}

/** A broad limestone eave on both stages; a raised, folded metal roof over the bedroom wing. */
export function villaRoof(b: Builder, top: number, upstairs: boolean) {
  const { hx0, hx1, hz0, hz1 } = HOME;
  const width = hx1 - hx0, depth = hz1 - hz0;
  const skylightX = hx0 + 3.45, skylightZ = centreZ - 0.65, sw = 3.48, sd = 1.53;
  const layer = (w: number, d: number, base: number, h: number, color: number, dz: number) => {
    if (upstairs) { b.box(w, h, d, color, centreX, base, centreZ + dz); return; }
    const left = centreX - w / 2, right = centreX + w / 2;
    const back = centreZ + dz - d / 2, front = back + d;
    for (const [x0, x1] of [[left, skylightX - sw / 2], [skylightX + sw / 2, right]]) {
      b.box(x1 - x0, h, d, color, (x0 + x1) / 2, base, centreZ + dz);
    }
    for (const [z0, z1] of [[back, skylightZ - sd / 2], [skylightZ + sd / 2, front]]) {
      b.box(sw, h, z1 - z0, color, skylightX, base, (z0 + z1) / 2);
    }
  };
  layer(width + 0.58, depth + 0.68, top - 0.025, 0.11, cedar, 0.07);
  layer(width + 0.66, depth + 0.75, top + 0.085, 0.18, plaster, 0.07);
  layer(width + 0.32, depth + 0.40, top + 0.265, 0.048, 0x959b91, 0.06);
  for (const z of [hz0 - 0.15, hz1 + 0.27]) b.box(width + 0.40, 0.15, 0.105, plaster, centreX, top + 0.27, z);
  for (const x of [hx0 - 0.15, hx1 + 0.15]) b.box(0.105, 0.15, depth + 0.30, plaster, x, top + 0.27, centreZ + 0.06);
  if (!upstairs) {
    const curb = top + 0.32;
    for (const z of [skylightZ - sd / 2, skylightZ + sd / 2]) b.box(sw + 0.13, 0.20, 0.13, bronze, skylightX, curb, z);
    for (const x of [skylightX - sw / 2, skylightX + sw / 2]) b.box(0.13, 0.20, sd - 0.13, bronze, x, curb, skylightZ);
    for (const dx of [-sw / 6, sw / 6]) b.box(0.06, 0.078, sd, bronze, skylightX + dx, curb + 0.139, skylightZ);
    const pane = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.021, sd), MAT.glass);
    pane.position.set(skylightX, curb + 0.158, skylightZ);
    return pane;
  }

  // Tall, south-facing clerestory under a single sloping roof. Both its ends close against the slope.
  const x = hx0 + 3.08, z = centreZ + 0.02, w = 6.14, d = depth - 0.02;
  const base = top + 0.32, low = 0.30, high = 1.00, slope = Math.atan2(high - low, d);
  b.box(w, high, 0.13, 0x697b78, x, base, z + d / 2 - 0.08);
  b.box(w, low, 0.13, plaster, x, base, z - d / 2 + 0.08);
  for (const side of [-1, 1]) {
    b.fin([[-d / 2, 0], [d / 2, 0], [d / 2, high], [-d / 2, low]], 0.13, plaster, x + side * (w / 2 - 0.06), base, z, { ry: -Math.PI / 2 });
  }
  const front = z + d / 2;
  b.box(w + 0.04, 0.12, 0.16, bronze, x, base + 0.08, front - 0.035);
  for (let i = 0; i <= 4; i++) b.box(0.075, 0.81, 0.14, bronze, x - w / 2 + 0.06 + (w - 0.12) * i / 4, base + 0.17, front - 0.038);
  const middle = base + (high + low) / 2;
  const length = d / Math.cos(slope) + 0.54;
  b.box(w + 0.48, 0.15, length, bronze, x, middle - 0.025, z, { rx: -slope });
  b.box(w + 0.52, 0.055, length + 0.05, zinc, x, middle + 0.125, z, { rx: -slope });
  for (let dx = -2.86; dx <= 2.9; dx += 0.82) b.box(0.037, 0.044, length, 0x798482, x + dx, middle + 0.18, z, { rx: -slope });

  // Panels sit on low rails behind the lower parapet, set back from the street elevation.
  const panelX = hx1 - 3.16, panelZ = hz0 + 2.45;
  for (const dx of [-1.38, 1.38]) b.box(0.08, 0.22, 2.5, bronze, panelX + dx, base, panelZ);
  for (let i = 0; i < 3; i++) {
    const px = panelX + (i - 1) * 1.12;
    b.push(px, base + 0.24, panelZ);
    b.box(1.09, 0.07, 2.45, 0x9baba9, 0, 0, 0, { rx: -0.11 });
    b.box(1.015, 0.028, 2.36, 0x384d59, 0, 0.073, -0.007, { rx: -0.11 });
    for (const dz of [-0.55, 0, 0.55]) b.box(1.015, 0.012, 0.018, 0x788d94, 0, 0.101 + dz * 0.11, dz);
    b.pop();
  }
}

/** Room-sized architectural details live on the same cutaway as the wall they belong to. */
export function frontElevation(b: Builder, upper: boolean, balcony: boolean) {
  const z = HOME.hz1, y = upper ? HOME.storey : 0;
  if (upper) {
    // The eastern window bay projects out of the plaster, with a sun screen on just one side.
    const x = -15.53, w = 4.78;
    for (const h of [0.47, 2.48]) b.box(w, 0.14, 0.61, limestone, x, y + h, z + 0.18);
    for (const dx of [-1, 1]) b.box(0.15, 1.89, 0.61, limestone, x + dx * (w / 2 - 0.075), y + 0.6, z + 0.18);
    for (let i = 0; i < 5; i++) b.box(0.095, 1.88, 0.35, i % 2 ? oak : cedar, x + 0.82 + i * 0.29, y + 0.605, z + 0.24, { ry: -0.22 });
    return;
  }
  // A stone reveal and a timber soffit mark the entry in both construction stages.
  for (const dx of [-1.45, 1.45]) b.box(0.22, 2.65, 0.42, limestone, HOME.door + dx, y + 0.04, z + 0.09);
  b.box(3.14, 0.17, balcony ? 0.60 : 1.38, plaster, HOME.door, 2.60, z + (balcony ? 0.17 : 0.56));
  b.box(2.94, 0.052, balcony ? 0.53 : 1.28, cedar, HOME.door, 2.548, z + (balcony ? 0.17 : 0.56));
  for (let i = 0; i < 4; i++) b.box(0.095, 2.42, 0.07, i % 2 ? oak : cedar, HOME.door - 1.23 + i * 0.16, 0.08, z + 0.035);
  // A shallow cedar head and stone sill give the living-room picture window a reveal.
  b.box(3.94, 0.105, 0.31, cedar, -24.45, 2.49, z + 0.072);
  b.box(3.89, 0.085, 0.29, limestone, -24.45, 0.43, z + 0.066);
  // Wall lamp, intercom and mat line up with the door pull.
  b.box(0.15, 0.39, 0.12, bronze, HOME.door + 1.38, 1.72, z + 0.33);
  b.box(0.1, 0.16, 0.024, 0xffdeb2, HOME.door + 1.38, 1.83, z + 0.40);
  b.box(0.10, 0.18, 0.035, bronze, HOME.door + 0.79, 1.18, z + 0.045);
}

export function boundary(b: Builder, length: number) {
  const end = length / 2;
  b.box(length, 0.30, 0.23, limestone, 0, 0.035, 0);
  const spans = Math.max(1, Math.ceil(length / 3.1));
  for (let i = 0; i <= spans; i++) {
    const x = -end + 0.10 + (length - 0.2) * i / spans;
    b.box(0.19, 0.76, 0.22, plaster, x, 0.335, 0);
  }
  for (const y of [0.49, 0.69, 0.89]) b.box(length - 0.12, 0.09, 0.09, cedar, 0, y, 0);
}

/** An upholstered oak sling chair. The open base keeps sightlines through the balcony. */
export function loungeChair(b: Builder, x: number, y: number, z: number, turn: number) {
  b.push(x, y, z, turn);
  for (const side of [-1, 1]) {
    b.box(0.065, 0.44, 0.07, cedar, side * 0.31, 0.03, 0.23, { rx: -0.12 });
    b.box(0.065, 0.72, 0.07, cedar, side * 0.31, 0.03, -0.24, { rx: -0.12 });
    b.box(0.075, 0.06, 0.62, cedar, side * 0.31, 0.54, -0.01);
  }
  b.box(0.65, 0.10, 0.62, 0xd3c1a2, 0, 0.38, 0, { r: 0.035 });
  b.box(0.64, 0.41, 0.12, 0xa9b4a0, 0, 0.46, -0.25, { r: 0.045, rx: -0.15 });
  b.pop();
}

export function mediaWall(b: Builder, x: number, z: number) {
  // Recessed TV and a cantilevered walnut cabinet against a fluted oak panel.
  b.box(3.28, 2.49, 0.08, 0x88674e, x, 0.12, z + 0.055);
  for (let i = 0; i < 17; i++) b.box(0.10, 2.44, 0.067, i % 3 === 0 ? oak : cedar, x - 1.53 + i * 0.19, 0.145, z + 0.118);
  b.box(2.23, 1.24, 0.095, bronze, x, 1.02, z + 0.204, { r: 0.028 });
  b.box(2.15, 1.16, 0.014, 0x293c42, x, 1.06, z + 0.256);
  b.fin([[-1.063,0], [1.063,0], [1.063,0.33], [0.63,0.56], [0.12,0.29], [-0.44,0.48], [-1.063,0.20]], 0.008, 0x445854, x, 1.075, z + 0.269);
  b.box(2.26, 0.29, 0.45, cedar, x, 0.26, z + 0.29, { r: 0.023 });
  for (const offset of [-0.56, 0.56]) b.box(1.07, 0.22, 0.025, oak, x + offset, 0.30, z + 0.52);
  b.box(0.73, 0.065, 0.11, bronze, x, 0.55, z + 0.32, { r: 0.017 });
}

export function loungeTable(b: Builder, x: number, z: number) {
  b.cyl(0.40, 0.32, 0.36, cedar, x, 0.06, z, { seg: 14, sx: 1.28, sz: 0.68 });
  b.cyl(0.59, 0.58, 0.075, limestone, x, 0.42, z, { seg: 18, sx: 1.13, sz: 0.66 });
  b.box(0.30, 0.038, 0.20, 0x925849, x - 0.24, 0.496, z + 0.05, { ry: 0.16 });
  b.lathe([[0.07,0], [0.11,0.05], [0.12,0.12], [0.057,0.18], [0.052,0.22]], 0xe3d4b9, x + 0.17, 0.496, z, { seg: 12 });
}

const poolClock = { value: 0 };
const swimmers = { value: Array.from({length: 6}, () => new THREE.Vector4(-20,-20,0,0)) };
const water = new THREE.MeshLambertMaterial({ color: 0x58aaa9 });
water.onBeforeCompile = shader => {
  shader.uniforms.poolClock = poolClock;
  shader.uniforms.swimmers = swimmers;
  shader.vertexShader = 'varying vec2 poolUV;\n' + shader.vertexShader.replace(
    '#include <begin_vertex>', '#include <begin_vertex>\n poolUV = uv;',
  );
  shader.fragmentShader = 'uniform vec4 swimmers[6]; uniform float poolClock; varying vec2 poolUV;\n' + shader.fragmentShader.replace('#include <color_fragment>', `
    #include <color_fragment>
    vec2 p = poolUV * vec2(7.2, 4.8);
    float waves = sin(p.x * 3.7 + sin(p.y * 2.8 + poolClock * .55) + poolClock * .42)
                + sin(p.y * 3.9 - p.x * .8 - poolClock * .37);
    float caustic = 1.0 - smoothstep(.035, .22, abs(waves));
    float shelf = smoothstep(.69, .71, poolUV.x) + .55 * smoothstep(.82, .84, poolUV.x);
    diffuseColor.rgb *= .78 + .22 * shelf + .16 * caustic;
    diffuseColor.rgb += vec3(.015,.044,.035) * caustic;
    for (int i=0; i<6; i++) {
      vec4 swimmer = swimmers[i];
      if (swimmer.z <= 0.0) continue;
      vec2 offset = p - swimmer.xy;
      vec2 direction = vec2(sin(swimmer.w), -cos(swimmer.w));
      float along = dot(offset, direction);
      float across = dot(offset, vec2(-direction.y, direction.x));
      float pace = smoothstep(.5,1.0,swimmer.z);
      // The water darkens over the submerged torso. The bow ripple stretches into a trailing wake.
      float body = length(vec2(across/.22, (along+.05)/(.26+.32*pace)));
      diffuseColor.rgb *= 1.0-.20*(1.0-smoothstep(.55,1.15,body));
      float d = length(vec2(across, along * (1.0 - .38*pace*step(along,0.0))));

      float crest = .5+.5*cos(17.0*d - poolClock*5.8);
      float ring = smoothstep(.64,.98,crest)*smoothstep(.14,.32,d)*(1.0-smoothstep(.36,1.15,d));
      diffuseColor.rgb += vec3(.10,.25,.22)*ring*swimmer.z;
    }
  `);
};

export function poolSurface() {
  const w = HOME.water;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w.x1 - w.x0, w.z1 - w.z0), water);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set((w.x0 + w.x1) / 2, 0.145, (w.z0 + w.z1) / 2);
  mesh.receiveShadow = true;
  mesh.name = 'home-pool-water';
  return mesh;
}
export function setPoolTime(seconds: number, player: {x:number; z:number; rot:number; waterPose?: string; stride:number}, friends: readonly typeof player[]) {
  poolClock.value = seconds;
  let i = 0;
  function wake(p: typeof player) {
    if (p.waterPose && i < swimmers.value.length) swimmers.value[i++].set(p.x-HOME.water.x0,HOME.water.z1-p.z,.48+.52*p.stride,p.rot);
  }
  wake(player);
  for (const friend of friends) wake(friend);
  while (i < swimmers.value.length) swimmers.value[i++].set(-20,-20,0,0);
}

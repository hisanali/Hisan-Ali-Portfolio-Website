import * as THREE from 'three';
import { Builder, MAT } from './builder';

// Night lighting without real lights. Every lamp, headlight, candle and machine pilot light is
// faked with two cheap pieces that cost nothing by day:
//   - a pool: a soft disc of light laid on the floor or the road (additive, no depth write);
//   - a halo: a soft glowing dot around the bulb itself (one point sprite, sized in metres).
// A NightBuilder collects many of them into one mesh and one set of points, so a whole street
// of lamps is two draw calls. All of them share a handful of materials whose strength follows
// setNight(), and which are switched off entirely while it is light.

function radial(size: number, stops: [number, number][]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [at, a] of stops) grad.addColorStop(at, `rgba(255,255,255,${a})`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

let poolTex: THREE.Texture | null = null;
let haloTex: THREE.Texture | null = null;
const textures = () => {
  poolTex ??= radial(64, [[0, 1], [0.22, 0.72], [0.5, 0.24], [0.78, 0.05], [1, 0]]);
  haloTex ??= radial(64, [[0, 1], [0.07, 0.8], [0.18, 0.32], [0.42, 0.07], [1, 0]]);
  return { poolTex, haloTex };
};

function poolMaterial(): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    map: textures().poolTex, vertexColors: true, transparent: true, opacity: 0, depthWrite: false,
    blending: THREE.AdditiveBlending, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
}

function haloMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: textures().haloTex }, opacity: { value: 0 }, scale: { value: 400 } },
    vertexShader: /* glsl */ `
      attribute float size;
      varying vec3 vColor;
      uniform float scale;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * scale / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D map;
      uniform float opacity;
      varying vec3 vColor;
      void main() {
        float a = texture2D(map, gl_PointCoord).r * opacity;
        gl_FragColor = vec4(vColor * a, a);
      }`,
    vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
}

/**
 * Steady lights (street lamps, windows, machines); candles, which flicker; and neon shop signs,
 * which stutter on one after another at dusk (three groups, so that the street does not light up
 * as one).
 */
export type Kind = 'steady' | 'candle' | 'neon0' | 'neon1' | 'neon2';
const MATS: Record<Kind, { pool: THREE.MeshBasicMaterial; halo: THREE.ShaderMaterial; tube: THREE.MeshBasicMaterial }> = {
  steady: { pool: null!, halo: null!, tube: null! },
  candle: { pool: null!, halo: null!, tube: null! },
  neon0: { pool: null!, halo: null!, tube: null! },
  neon1: { pool: null!, halo: null!, tube: null! },
  neon2: { pool: null!, halo: null!, tube: null! },
};
const NEON_DELAY: Partial<Record<Kind, number>> = { neon0: 0.2, neon1: 0.85, neon2: 1.5 };

/** A neon tube coming on: a couple of stutters, then steady with the faintest hum. */
function neonOn(u: number, time: number): number {
  if (u < 0) return 0;
  // Each step lasts long enough to be seen even at a low frame rate on a slow phone.
  if (u < 0.2) return 1;
  if (u < 0.5) return 0.08;
  if (u < 0.65) return 0.9;
  if (u < 0.95) return 0.12;
  if (u < 1.1) return 0.75;
  return 0.97 + 0.03 * Math.sin(time * 31);
}

/** The neon group for something with this name, so neighbouring shops do not light up together. */
export function neonKind(name: string): Kind {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return (['neon0', 'neon1', 'neon2'] as Kind[])[h % 3];
}

/** When the signs came on this evening (time), or -1 while it is light. */
let neonSince = -1;
const mats = (kind: Kind) => {
  const m = MATS[kind];
  if (!m.pool) {
    m.pool = poolMaterial();
    m.halo = haloMaterial();
    m.tube = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false, fog: false });
  }
  return m;
};

// Each fixture lights only its own counter or equipment. Its direction is stored in
// mesh-local space so moving a shop or upgrading a machine needs no per-frame light search.
const taskLevel = { value: 0 };
const taskMaterial = new THREE.MeshLambertMaterial({ vertexColors: true });
taskMaterial.onBeforeCompile = (shader, renderer) => {
  MAT.solid.onBeforeCompile(shader, renderer);
  shader.uniforms.uTaskLevel = taskLevel;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute vec4 taskLight; varying vec4 vTaskLight; varying vec3 vTaskNormal;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTaskLight = taskLight; vTaskNormal = normal;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nuniform float uTaskLevel; varying vec4 vTaskLight; varying vec3 vTaskNormal;')
    .replace('#include <opaque_fragment>', `
      float reach = length(vTaskLight.xyz);
      float fade = max(0.0, 1.0 - reach / vTaskLight.w);
      float facing = max(0.0, dot(normalize(vTaskNormal), vTaskLight.xyz / max(0.01, reach)));
      outgoingLight += uTaskLevel * diffuseColor.rgb * vec3(1.0, 0.80, 0.53) * (0.24 + facing) * fade * fade * 1.35;
      #include <opaque_fragment>`);
};
taskMaterial.customProgramCacheKey = () => 'task-light-' + MAT.solid.customProgramCacheKey();

export function lightWorkSurface(mesh: THREE.Mesh, x: number, y: number, z: number, radius: number) {
  const position = mesh.geometry.getAttribute('position');
  const light = new Float32Array(position.count * 4);
  for (let i = 0; i < position.count; i++) {
    light[i * 4] = x - position.getX(i);
    light[i * 4 + 1] = y - position.getY(i);
    light[i * 4 + 2] = z - position.getZ(i);
    light[i * 4 + 3] = radius;
  }
  mesh.geometry.setAttribute('taskLight', new THREE.BufferAttribute(light, 4));
  mesh.material = taskMaterial;
}

// People and carried items share instanced meshes. Bake the spill from fixtures
// into one small street map when the shop layout changes, then sample it at each instance.
const spillSources = new Map<THREE.BufferGeometry, [number, number]>();
const spillMap = { value: new THREE.DataTexture(new Uint8Array(1), 1, 1, THREE.RedFormat) };
const spillBounds = { value: new THREE.Vector4(0, 0, 1, 1) };
let spillDirty = true;
export function registerWorkLamp(body: THREE.Mesh, x: number, z: number) {
  const geometry = body.geometry;
  spillSources.set(geometry, [x, z]);
  spillDirty = true;
  geometry.addEventListener('dispose', () => { spillSources.delete(geometry); spillDirty = true; });
}

function bakeSpill() {
  const lamps = [...spillSources.values()];
  const x0 = Math.floor(Math.min(0, ...lamps.map(([x]) => x))) - 5;
  const z0 = Math.floor(Math.min(0, ...lamps.map(([, z]) => z))) - 5;
  const width = Math.ceil(Math.max(0, ...lamps.map(([x]) => x))) - x0 + 5;
  const depth = Math.ceil(Math.max(0, ...lamps.map(([, z]) => z))) - z0 + 5;
  const data = new Uint8Array(width * depth);
  for (const [x, z] of lamps) {
    const lx = x - x0, lz = z - z0;
    for (let j = Math.floor(lz - 4); j <= Math.ceil(lz + 4); j++)
      for (let i = Math.floor(lx - 4); i <= Math.ceil(lx + 4); i++) {
        const strength = Math.max(0, 1 - Math.hypot(i + 0.5 - lx, j + 0.5 - lz) / 4);
        data[j * width + i] = Math.max(data[j * width + i], 255 * strength * strength);
      }
  }
  spillMap.value.dispose();
  const map = new THREE.DataTexture(data, width, depth, THREE.RedFormat);
  map.minFilter = map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  spillMap.value = map;
  spillBounds.value.set(x0, z0, 1 / width, 1 / depth);
  spillDirty = false;
}

MAT.instancedVC.onBeforeCompile = (shader) => {
  Object.assign(shader.uniforms, { uSpill: spillMap, uBounds: spillBounds, uNightSpill: taskLevel });
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nuniform sampler2D uSpill; uniform vec4 uBounds; uniform float uNightSpill; varying float vSpill;')
    .replace('#include <project_vertex>', `#include <project_vertex>
      vSpill = 0.0;
      if (uNightSpill > 0.0) vSpill = uNightSpill * texture2D(uSpill, (instanceMatrix[3].xz - uBounds.xy) * uBounds.zw).r;`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vSpill;')
    .replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * vec3(1.0, 0.80, 0.53) * vSpill;\n#include <opaque_fragment>');
};

/** How dark it is (0 by day, 1 at midnight), as last given to setNight. */
export let nightLevel = 0;

/**
 * Called once a frame. `night` is the stage's darkness, `time` any running clock in seconds,
 * `scale` turns a halo's size in metres into pixels: drawing-buffer height / (2 tan(fov / 2)).
 */
export function setNight(night: number, time: number, scale: number) {
  // Lamps come on in the evening, a little before it is fully dark, and go off at dawn.
  const k = Math.max(0, Math.min(1, (night - 0.25) / 0.45));
  nightLevel = k;
  taskLevel.value = k;
  if (k > 0 && spillDirty) bakeSpill();
  if (k > 0.15 && neonSince < 0) neonSince = time;
  if (k < 0.05) neonSince = -1;
  for (const kind of Object.keys(MATS) as Kind[]) {
    const m = mats(kind);
    let f = k;
    if (kind === 'candle') f *= 0.82 + 0.1 * Math.sin(time * 13.1) + 0.06 * Math.sin(time * 29.7 + 1.3) + 0.04 * Math.sin(time * 7.3);
    const delay = NEON_DELAY[kind];
    if (delay !== undefined) f = neonSince < 0 ? 0 : Math.min(1, k * 2) * neonOn(time - neonSince - delay, time);
    m.pool.opacity = f;
    m.pool.visible = k > 0.01;
    m.halo.uniforms.opacity.value = f;
    m.halo.uniforms.scale.value = scale;
    m.halo.visible = k > 0.01;
    m.tube.opacity = Math.min(1, f * 1.1);
    m.tube.visible = f > 0.02;
  }
}

const tmpC = new THREE.Color();

export class NightBuilder {
  private pos: number[] = [];
  private uv: number[] = [];
  private col: number[] = [];
  private idx: number[] = [];
  private hPos: number[] = [];
  private hCol: number[] = [];
  private hSize: number[] = [];
  private tubes = new Builder();

  get empty() { return this.pos.length === 0 && this.hPos.length === 0 && this.tubes.empty; }

  /** A glowing tube (a neon outline), a thin box from one corner to the other. */
  tube(x: number, y: number, z: number, w: number, h: number, d: number, color: number) {
    this.tubes.box(w, h, d, color, x, y, z);
  }

  /**
   * A disc of light on a surface at height `y`, `r` metres across its radius. `sx`/`sz` stretch it
   * (a headlight beam is a long, narrow pool) and `ry` turns it. `strength` scales the colour.
   */
  pool(x: number, z: number, r: number, color: number, o: { y?: number; sx?: number; sz?: number; ry?: number; strength?: number } = {}) {
    const y = o.y ?? 0.03;
    const hx = r * (o.sx ?? 1);
    const hz = r * (o.sz ?? 1);
    const c = Math.cos(o.ry ?? 0);
    const s = Math.sin(o.ry ?? 0);
    tmpC.setHex(color).multiplyScalar(o.strength ?? 1);
    const base = this.pos.length / 3;
    for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      const lx = (u * 2 - 1) * hx;
      const lz = (v * 2 - 1) * hz;
      this.pos.push(x + lx * c + lz * s, y, z - lx * s + lz * c);
      this.uv.push(u, v);
      this.col.push(tmpC.r, tmpC.g, tmpC.b);
    }
    this.idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
  }

  /** A glow around a bulb, `size` metres across. */
  halo(x: number, y: number, z: number, size: number, color: number, strength = 1) {
    tmpC.setHex(color).multiplyScalar(strength);
    this.hPos.push(x, y, z);
    this.hCol.push(tmpC.r, tmpC.g, tmpC.b);
    this.hSize.push(size);
  }

  build(kind: Kind = 'steady'): THREE.Group {
    const g = new THREE.Group();
    const m = mats(kind);
    if (this.pos.length) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
      geo.setIndex(this.idx);
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, m.pool);
      mesh.renderOrder = 2;
      g.add(mesh);
    }
    if (!this.tubes.empty) {
      const mesh = new THREE.Mesh(this.tubes.geometry(), m.tube);
      mesh.name = 'night-tube';
      mesh.renderOrder = 2;
      g.add(mesh);
    }
    if (this.hPos.length) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(this.hPos, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(this.hCol, 3));
      geo.setAttribute('size', new THREE.Float32BufferAttribute(this.hSize, 1));
      geo.computeBoundingSphere();
      if (geo.boundingSphere) geo.boundingSphere.radius += Math.max(...this.hSize);
      const pts = new THREE.Points(geo, m.halo);
      pts.renderOrder = 3;
      g.add(pts);
    }
    return g;
  }
}

// ---- vehicles ----------------------------------------------------------------------------

export interface LampLayout {
  /** Half the distance between the two headlamps (0 for a single lamp), their height and how far forward. */
  hx: number; y: number; front: number;
  /** The same for the tail lamps. */
  tx: number; ty: number; back: number;
  /** How long the beam on the road is. */
  beam: number;
}

export const LAMPS: Record<'car' | 'van' | 'truck' | 'scooter', LampLayout> = {
  car: { hx: 0.58, y: 0.56, front: 1.88, tx: 0.58, ty: 0.58, back: -1.88, beam: 3.2 },
  van: { hx: 0.6, y: 0.56, front: 2.14, tx: 0.6, ty: 0.6, back: -2.2, beam: 3.4 },
  truck: { hx: 0.75, y: 0.95, front: 3.26, tx: 0.9, ty: 0.9, back: -3.41, beam: 4.0 },
  scooter: { hx: 0, y: 0.96, front: 0.66, tx: 0, ty: 0.8, back: -0.7, beam: 2.2 },
};

const lampCache = new Map<string, THREE.Group>();

/**
 * Headlamps, their beam on the road and red tail lamps, for a vehicle that faces +z and sits
 * with its wheels at y = 0. `ground` is where the road is in the vehicle's own frame.
 * Returns a group to add as a child of the vehicle; the geometry is shared between vehicles.
 */
export function vehicleLamps(kind: keyof typeof LAMPS, ground = 0.02): THREE.Group {
  const key = kind + ground;
  const hit = lampCache.get(key);
  if (hit) {
    const g = new THREE.Group();
    for (const c of hit.children) g.add((c as THREE.Mesh).clone());
    return g;
  }
  const L = LAMPS[kind];
  const n = new NightBuilder();
  const heads = L.hx > 0 ? [-L.hx, L.hx] : [0];
  const tails = L.tx > 0 ? [-L.tx, L.tx] : [0];
  for (const x of heads) n.halo(x, L.y, L.front, 0.5, 0xffe7b0, 0.9);
  for (const x of tails) n.halo(x, L.ty, L.back, 0.36, 0xff3b30, 0.75);
  n.pool(0, L.front + L.beam * 0.42, L.beam * 0.42, 0xffe2a8, { y: ground, sx: L.hx > 0 ? 0.7 : 0.5, sz: 1, strength: 0.4 });
  n.pool(0, L.back - 0.4, 0.7, 0xff4030, { y: ground, sx: L.tx > 0 ? 1.1 : 0.6, sz: 0.6, strength: 0.22 });
  const g = n.build();
  lampCache.set(key, g);
  const out = new THREE.Group();
  for (const c of g.children) out.add((c as THREE.Mesh).clone());
  return out;
}

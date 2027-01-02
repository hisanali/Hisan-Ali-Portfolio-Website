import type { CarStyle } from './car-styles';
import * as THREE from 'three';
import { Builder, MAT, type Lamps } from './builder';

// Fixed lamps share a baked street light map. Small point sprites soften the emitters,
// while moving headlamps and raised surfaces use a feathered projection.
function poolTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (let i = 0; i <= 16; i++) {
    const r = i / 16;
    const a = (1 - r * r) ** 3;
    grad.addColorStop(r, `rgba(255,255,255,${a})`);
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

function poolMaterial(): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    map: poolTexture(), vertexColors: true, transparent: true, opacity: 0, depthWrite: false,
    blending: THREE.AdditiveBlending, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
}

function haloMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { opacity: { value: 0 }, scale: { value: 400 } },
    vertexShader: /* glsl */ `
      attribute float size;
      varying vec3 vColor;
      uniform float scale;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        // Centre the sprite on the near face of the emitting lens to avoid depth fighting.
        mv.z += size * 0.20;
        gl_PointSize = max(3.0, size * 2.4 * scale / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float opacity;
      varying vec3 vColor;
      void main() {
        vec2 d = gl_PointCoord * 2.0 - 1.0;
        float r2 = dot(d, d);
        float glow = exp(-5.5 * r2) * (1.0 - smoothstep(0.55, 1.0, r2));
        gl_FragColor = vec4(vColor, glow * opacity * 0.72);
      }`,
    vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
}

export const nightLens = new THREE.MeshBasicMaterial({
  vertexColors: true, transparent: true, opacity: 0, depthWrite: false, fog: true,
  polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4,
});

export const apartmentLights = [nightLens.clone(), nightLens.clone()];

// A low, uneven wash suggests light coming from within the room. The glass
// remains transparent enough to see furniture and the silhouette of its curtains.
function homeWindowWash() {
  const canvas = document.createElement('canvas');
  canvas.width = 64; canvas.height = 32;
  const g = canvas.getContext('2d')!;
  g.fillStyle = 'rgba(255,255,255,0.17)';
  g.fillRect(0, 0, 64, 32);
  const spread = g.createRadialGradient(19, 20, 2, 19, 20, 41);
  spread.addColorStop(0, 'rgba(255,255,255,0.91)');
  spread.addColorStop(0.47, 'rgba(255,255,255,0.62)');
  spread.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = spread;
  g.fillRect(0, 0, 64, 32);
  return new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(canvas), transparent: true, opacity: 0,
    vertexColors: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
  });
}
export const homeWindowLight = homeWindowWash();

const litSigns = new Set<THREE.MeshBasicMaterial>();

export function signBacklight(width: number, height: number, map: THREE.Texture) {
  const mat = new THREE.MeshBasicMaterial({
    map, transparent: true, opacity: nightLens.opacity, depthWrite: false,
    blending: THREE.AdditiveBlending, fog: false,
  });
  mat.userData.ownTexture = true;
  mat.visible = mat.opacity > 0;
  litSigns.add(mat);
  mat.addEventListener('dispose', () => litSigns.delete(mat));
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  mesh.name = 'sign-backlight';
  mesh.renderOrder = 2;
  return mesh;
}

const lights = {
  pool: poolMaterial(),
  halo: haloMaterial(),
  tube: nightLens,
};

// Each fixture lights only its own counter or equipment. Its direction is stored in
// mesh-local space so moving a shop or upgrading a machine needs no per-frame light search.
export const nightIntensity = { value: 0 };
const taskMaterial = new THREE.MeshLambertMaterial({ vertexColors: true });
taskMaterial.onBeforeCompile = (shader, renderer) => {
  MAT.solid.onBeforeCompile(shader, renderer);
  shader.uniforms.uTaskLevel = nightIntensity;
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

interface LampSpill { x: number; z: number; radius: number; power: number; crossStreetRadius?: number }

const spillSources = new Map<THREE.BufferGeometry, LampSpill[]>();
const spillMap = { value: new THREE.DataTexture(new Uint8Array(1), 1, 1, THREE.RedFormat) };
const spillBounds = { value: new THREE.Vector4(0, 0, 1, 1) };
let spillDirty = true;

function registerLamp(geometry: THREE.BufferGeometry, lamp: LampSpill) {
  if (!spillSources.has(geometry)) {
    spillSources.set(geometry, []);
    geometry.addEventListener('dispose', () => { spillSources.delete(geometry); spillDirty = true; });
  }
  spillSources.get(geometry)!.push(lamp);
  spillDirty = true;
}

export function registerWorkLamp(body: THREE.Mesh, x: number, z: number, radius = 5, power = 0.85) {
  registerLamp(body.geometry, { x, z, radius, power });
}

function bakeSpill() {
  const lamps = Array.from(spillSources.values()).flat();
  const x0 = Math.floor(Math.min(0, ...lamps.map(l => l.x - l.radius))) - 1;
  const z0 = Math.floor(Math.min(0, ...lamps.map(l => l.z - l.radius))) - 1;
  const width = Math.ceil(Math.max(0, ...lamps.map(l => l.x + l.radius))) - x0 + 2;
  const depth = Math.ceil(Math.max(0, ...lamps.map(l => l.z + l.radius))) - z0 + 2;
  const data = new Uint8Array(width * depth);
  for (const { x, z, radius, power, crossStreetRadius = radius } of lamps) {
    const lx = x - x0, lz = z - z0;
    for (let j = Math.floor(lz - crossStreetRadius); j <= Math.ceil(lz + crossStreetRadius); j++) {
      for (let i = Math.floor(lx - radius); i <= Math.ceil(lx + radius); i++) {
        const r2 = ((i + 0.5 - lx) / radius) ** 2 + ((j + 0.5 - lz) / crossStreetRadius) ** 2;
        if (r2 >= 1) continue;
        const index = j * width + i;
        // Blend overlapping glow smoothly, keeping some headroom at clustered fixtures.
        data[index] += Math.round((255 - data[index]) * power * (1 - r2) ** 3);
      }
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

/** Lamplight fades out by this height above sea level. A hilly map raises it. */
export const spillCeiling = { value: 5 };

// Static world meshes already provide their world position and normal for snow shading.
export function lightStreetSurfaces(shader: THREE.WebGLProgramParametersWithUniforms) {
  Object.assign(shader.uniforms, { uSpill: spillMap, uBounds: spillBounds, uNightSpill: nightIntensity, uSpillTop: spillCeiling });
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nuniform sampler2D uSpill; uniform vec4 uBounds; uniform float uNightSpill; uniform float uSpillTop;')
    .replace('#include <opaque_fragment>', `
      if (uNightSpill > 0.0 && vSnowW.y < uSpillTop) {
        float spill = texture2D(uSpill, (vSnowW.xz - uBounds.xy) * uBounds.zw).r;
        float heightFade = 1.0 - smoothstep(uSpillTop - 2.5, uSpillTop, vSnowW.y);
        float facing = smoothstep(-0.85, 0.25, normalize(vSnowN).y);
        outgoingLight += diffuseColor.rgb * vec3(1.06, 0.71, 0.41) * spill * uNightSpill * heightFade * facing;
      }
      #include <opaque_fragment>`);
}

/** The light of the lamps on the ground, for shaders that place their own points. */
export const lampSpill = { uSpill: spillMap, uBounds: spillBounds, uNightSpill: nightIntensity };
MAT.instancedVC.onBeforeCompile = (shader) => {
  Object.assign(shader.uniforms, { uSpill: spillMap, uBounds: spillBounds, uNightSpill: nightIntensity });
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nuniform sampler2D uSpill; uniform vec4 uBounds; uniform float uNightSpill; varying float vSpill;')
    .replace('#include <project_vertex>', `#include <project_vertex>
      vSpill = 0.0;
      if (uNightSpill > 0.0) {
        vec2 worldXZ = (modelMatrix * instanceMatrix[3]).xz;
        vSpill = uNightSpill * texture2D(uSpill, (worldXZ - uBounds.xy) * uBounds.zw).r;
      }`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vSpill;')
    .replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * vec3(1.0, 0.80, 0.53) * vSpill;\n#include <opaque_fragment>');
};

/** Fade every emitter and its reflected light together through sunset and sunrise. */
export function setNight(night: number, scale: number) {
  const k = THREE.MathUtils.smoothstep(night, 0.25, 0.7);
  homeWindowLight.opacity = 0.56 * k;
  homeWindowLight.visible = k > 0;
  apartmentLights.forEach((material, i) => {
    material.opacity = THREE.MathUtils.smoothstep(night, 0.24 + i * 0.25, 0.52 + i * 0.25);
    material.visible = material.opacity > 0;
  });
  nightIntensity.value = k;
  if (k > 0 && spillDirty) bakeSpill();
  if (k !== lights.tube.opacity) {
    for (const mat of litSigns) { mat.opacity = k; mat.visible = k > 0; }
  }
  lights.pool.opacity = lights.tube.opacity = lights.halo.uniforms.opacity.value = k;
  lights.halo.uniforms.scale.value = scale;
  lights.pool.visible = lights.halo.visible = lights.tube.visible = k > 0;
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
  private spill: LampSpill[] = [];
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
  pool(x: number, z: number, r: number, color: number, o: { y?: number; sx?: number; sz?: number; ry?: number; strength?: number; taper?: number } = {}) {
    const y = o.y ?? 0.03;
    const hx = r * (o.sx ?? 1);
    const hz = r * (o.sz ?? 1);
    const c = Math.cos(o.ry ?? 0);
    const s = Math.sin(o.ry ?? 0);
    tmpC.setHex(color).multiplyScalar(o.strength ?? 1);
    const base = this.pos.length / 3;
    for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      const lx = (u * 2 - 1) * hx * (1 - (o.taper ?? 0) * (1 - v));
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

  /** Register reflected light relative to this group's origin. */
  fixture(x: number, y: number, z: number, size: number, color: number, radius: number, power: number) {
    this.halo(x, y, z, size, color, 0.8);
    this.spill.push({ x, z, radius, power });
  }

  /** Road optics spread the light along the street, with the brightest area just beyond the lens. */
  streetFixture(x: number, y: number, z: number, side: 1 | -1) {
    this.halo(x, y, z, 0.40, 0xffe1ae, 0.67);
    this.spill.push({ x, z: z + side * 0.32, radius: 7.45, crossStreetRadius: 5.45, power: 0.93 });
  }

  build(worldX = 0, worldZ = 0, yaw = 0): THREE.Group {
    const g = new THREE.Group();
    if (this.pos.length) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
      geo.setIndex(this.idx);
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, lights.pool);
      mesh.renderOrder = 2;
      g.add(mesh);
    }
    if (!this.tubes.empty) {
      const mesh = new THREE.Mesh(this.tubes.geometry(), lights.tube);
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
      for (const lamp of this.spill) {
        registerLamp(geo, { ...lamp, x: worldX + lamp.x * Math.cos(yaw) + lamp.z * Math.sin(yaw),
          z: worldZ - lamp.x * Math.sin(yaw) + lamp.z * Math.cos(yaw) });
      }
      const pts = new THREE.Points(geo, lights.halo);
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
  beam: number; /** The amber lamps at the back, where they are apart from the red ones. */ ax?: number; ay?: number }

export const LAMPS: Record<'bus' | 'car' | 'van' | 'truck' | 'engine' | 'scooter' | 'pickup' | CarStyle, LampLayout> = {
  engine: { hx: 0.78, y: 0.98, front: 2.96, tx: 0.92, ty: 0.86, back: -2.96, beam: 4 },
  bus: { hx: 0.74, y: 0.78, front: 2.73, tx: 0.84, ty: 0.88, back: -2.7, beam: 4, ax: 0.84, ay: 0.73 },
  car: { hx: 0.58, y: 0.635, front: 2.01, tx: 0.6, ty: 0.71, back: -2.04, beam: 3.2 },
  pickup: { hx: 0.7, y: 0.85, front: 2.1, tx: 0.83, ty: 0.94, back: -2.2, beam: 3.4, ax: 0.83, ay: 0.74 },
  van: { hx: 0.68, y: 0.73, front: 2.0, tx: 0.87, ty: 0.9, back: -2.13, beam: 3.4, ax: 0.87, ay: 0.69 },
  truck: { hx: 0.78, y: 1.0, front: 3.29, tx: 0.92, ty: 0.9, back: -3.4, beam: 4, ax: 0.92, ay: 0.79 },
  scooter: { hx: 0, y: 1.08, front: 0.62, tx: 0, ty: 0.605, back: -1.005, beam: 2.2 },
  bubble: { hx: 0.53, y: 0.585, front: 1.4, tx: 0.56, ty: 0.56, back: -1.42, beam: 3 },
  estate: { hx: 0.62, y: 0.6, front: 1.86, tx: 0.79, ty: 0.68, back: -1.9, beam: 3.2 },
  coupe: { hx: 0.68, y: 0.55, front: 1.72, tx: 0.6, ty: 0.67, back: -1.92, beam: 3.8 },
  offroad: { hx: 0.55, y: 0.85, front: 1.8, tx: 0.74, ty: 0.93, back: -1.76, beam: 3.4 },
  limousine: { hx: 0.62, y: 0.73, front: 1.94, tx: 0.78, ty: 0.645, back: -1.86, beam: 3 },
  camper: { hx: 0.62, y: 0.66, front: 1.95, tx: 0.8, ty: 0.75, back: -1.9, beam: 3.2 },
  buggy: { hx: 0.52, y: 0.665, front: 1.5, tx: 0.66, ty: 0.72, back: -1.4, beam: 3 },
  baron: { hx: 0.62, y: 0.86, front: 2.1, tx: 0.755, ty: 0.82, back: -2.02, beam: 3.6 },
  fellrunner: { hx: 0.62, y: 0.865, front: 2.1, tx: 0.775, ty: 0.94, back: -2.06, beam: 3.6 },
  grandee: { hx: 0.8, y: 0.8, front: 2.4, tx: 0.88, ty: 1.0, back: -2.5, beam: 3.8 },
  drover: { hx: 0.565, y: 0.91, front: 1.98, tx: 0.7, ty: 1.0, back: -2.0, beam: 3.4 },
  falchion: { hx: 0.665, y: 0.625, front: 1.95, tx: 0.7, ty: 0.64, back: -2.16, beam: 3.8 },
  halcyon: { hx: 0.75, y: 0.93, front: 2.25, tx: 0.75, ty: 0.9, back: -2.28, beam: 3.8 },
  larkspur: { hx: 0.68, y: 0.8, front: 2.0, tx: 0.72, ty: 0.86, back: -2.08, beam: 3.6 },
  solenne: { hx: 0.64, y: 0.62, front: 2.12, tx: 0.62, ty: 0.755, back: -2.18, beam: 3.8 },
};

/** The lamps a vehicle was built with, as shapes of their own that share every corner with the body: what lights up is the lamp itself. */
interface Lit { glow: THREE.BufferGeometry; stop: THREE.BufferGeometry; left: THREE.BufferGeometry; right: THREE.BufferGeometry; from: Lamps }
const built = new WeakMap<Lamps, Lit>(), worn = new WeakMap<THREE.Mesh, Lit>();
function litOf(mesh?: THREE.Mesh): Lit | undefined {
  if (!mesh) return undefined; const had = worn.get(mesh); if (had) return had;
  const from = mesh.geometry.userData.lamps as Lamps | undefined; if (!from || !from.front && !from.rear) return undefined;
  let l = built.get(from);
  if (!l) {
    const { position, color } = mesh.geometry.attributes, cut = (list: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', position); g.setAttribute('color', color); g.setIndex(list); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 5); return g; };
    built.set(from, l = { glow: cut([...from.head, ...from.tail]), stop: cut(from.stop), left: cut(from.left), right: cut(from.right), from });
  }
  worn.set(mesh, l); return l;
}
const lampCache = new Map<string, THREE.Group>(), haloCache = new WeakMap<Lamps, Map<number, THREE.Group>>();
const copy = (g: THREE.Group) => { const out = new THREE.Group(); for (const c of g.children) out.add((c as THREE.Mesh).clone()); return out; };

/**
 * Headlamps, their beam on the road and red tail lamps, for a vehicle that faces +z and sits
 * with its wheels at y = 0. `ground` is where the road is in the vehicle's own frame, and `mesh` the
 * vehicle itself, whose own lamps then shine. Returns a group to add as a child of the vehicle; the
 * geometry is shared between vehicles.
 */
export function vehicleLamps(kind: keyof typeof LAMPS, ground = 0.02, mesh?: THREE.Mesh): THREE.Group {
  const lit = litOf(mesh), key = kind + ground; let hits = lit && haloCache.get(lit.from); if (lit && !hits) haloCache.set(lit.from, hits = new Map());
  const hit = lit ? hits!.get(ground) : lampCache.get(key); if (hit) return copy(hit);
  const L = LAMPS[kind], f = lit?.from.front ?? [L.hx, L.y, L.front], r = lit?.from.rear ?? [L.tx, L.ty, L.back];
  const n = new NightBuilder(), pair = (x: number) => x > 0.09 ? [-x, x] : [0], heads = pair(f[0]), tails = pair(r[0]);
  for (const x of heads) n.halo(x, f[1], f[2] + 0.05, 0.5, 0xffe7b0, 0.9);
  for (const x of tails) n.halo(x, r[1], r[2] - 0.05, 0.36, 0xff3b30, 0.75);
  for (const x of heads) {
    n.pool(x, f[2] + L.beam * 0.50, L.beam * 0.55, 0xffe2a8,
      { y: ground, sx: 0.72, taper: 0.68, strength: 0.18 });
  }
  const g = n.build(); if (lit) { const m = new THREE.Mesh(lit.glow, nightLens); m.name = 'lamp-glass'; m.renderOrder = 2; g.add(m); hits!.set(ground, g); } else lampCache.set(key, g);
  return copy(g);
}

// Day-visible lenses. Geometry and brightness levels are shared by every drive-through car.
const indicators = new Builder();
for (const z of [-1.84, 1.84]) indicators.box(0.15, 0.135, 0.13, 0xffffff, 0.75, 0.56, z);
const indicatorLens = indicators.geometry();
const amber = new THREE.MeshBasicMaterial({ color: 0xffb327 });
const stops = new Builder();
for (const x of [-0.55, 0.55]) stops.box(0.32, 0.125, 0.085, 0xffffff, x, 0.55, -1.86);
stops.box(0.28, 0.055, 0.045, 0xffffff, 0, 0.825, -1.57);
const stopLens = stops.geometry();
const brakeLevels = Array.from({ length: 9 }, (_, i) => new THREE.MeshBasicMaterial({
  color: new THREE.Color(0x9f3830).lerp(new THREE.Color(0xff5140), i / 8),
}));

const lenses = new Map<keyof typeof LAMPS, { turn: THREE.BufferGeometry; stop: THREE.BufferGeometry }>();
/** Every other shape of car, and the vans, lorries, buses and scooters, carry their lenses where their own lamps are. */
function styleLenses(style: keyof typeof LAMPS) {
  let l = lenses.get(style); if (l) return l;
  const L = LAMPS[style], turn = new Builder(), stop = new Builder();
  if (style === 'scooter') {
    // One small tail lamp under the saddle, and little lamps out at the sides.
    stop.box(0.17, 0.06, 0.02, 0xffffff, 0, L.ty - 0.03, L.back); turn.sphere(0.04, 0xffffff, 0.2, 0.62, -0.93, { seg: 10 }); turn.sphere(0.04, 0xffffff, 0.17, 0.95, 0.575, { seg: 10 });
    lenses.set(style, l = { turn: turn.geometry(), stop: stop.geometry() }); return l;
  }
  turn.sphere(0.085, 0xffffff, L.hx + 0.16, L.y - 0.03, L.front - 0.1, { sz: 0.6, seg: 8 }); turn.sphere(0.075, 0xffffff, L.ax ?? Math.max(0.3, L.tx - 0.16), L.ay ?? L.ty, L.back + 0.02, { sz: 0.5, seg: 8 });
  for (const s of [-1, 1]) stop.sphere(0.095, 0xffffff, s * L.tx, L.ty, L.back + 0.03, { sz: 0.5, seg: 10 });
  lenses.set(style, l = { turn: turn.geometry(), stop: stop.geometry() }); return l;
}
const over = { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }, shown = new WeakMap<THREE.Mesh, { turn: THREE.Mesh; stop: THREE.Mesh }>();
const amberGlass = new THREE.MeshBasicMaterial({ color: 0xffae22, ...over }), brakeGlass = brakeLevels.map(m => new THREE.MeshBasicMaterial({ color: m.color, ...over }));
/** `side` is the one that blinks: 1 for the left, -1 for the right. */
/** Brake lamps answer a foot, not every touch of the sums: a tenth of a second to come on, and lit for half a second at least. */
export function brakeLamp(down: boolean, press: number, glow: number, dt: number): [press: number, glow: number] {
  press = down ? press + dt : 0;
  // A lamp that is still lit when the brake goes down again stays lit.
  return [press, press > 0.1 || (down && glow > 0) ? 0.5 : Math.max(0, glow - dt)];
}
export function setCarSignals(car: THREE.Mesh, blink: boolean, braking: number, side = 1) {
  const lit = litOf(car);
  if (lit) {
    let own = shown.get(car);
    if (!own) { if (!blink && braking <= 0) return; own = { turn: new THREE.Mesh(lit.left, amberGlass), stop: new THREE.Mesh(lit.stop, brakeGlass[0]) }; own.turn.name = own.stop.name = 'lamp-glass'; car.add(own.turn, own.stop); shown.set(car, own); }
    own.turn.visible = blink; own.turn.geometry = side < 0 ? lit.right : lit.left; own.stop.visible = braking > 0.03; own.stop.material = brakeGlass[Math.round(THREE.MathUtils.clamp(braking, 0, 1) * 8)]; return;
  }
  let lamps = car.userData.signals as { turn: THREE.Mesh; stop: THREE.Mesh } | undefined;
  if (!lamps) {
    if (!blink && braking <= 0) return;
    const own = car.userData.style ?? car.userData.lampKind ? styleLenses((car.userData.style ?? car.userData.lampKind) as keyof typeof LAMPS) : { turn: indicatorLens, stop: stopLens };
    lamps = { turn: new THREE.Mesh(own.turn, amber), stop: new THREE.Mesh(own.stop, brakeLevels[0]) };
    car.add(lamps.turn, lamps.stop);
    car.userData.signals = lamps;
  }
  lamps.turn.visible = blink; lamps.turn.scale.x = side;
  lamps.stop.visible = braking > 0.03;
  lamps.stop.material = brakeLevels[Math.round(THREE.MathUtils.clamp(braking, 0, 1) * 8)];
}

import { ROAD } from '../config/road';
import * as THREE from 'three';
import { MAT } from './builder';
import { lightStreetSurfaces } from './night';

// Winter's snow, drawn by the material every street mesh already shares (MAT.solid): any surface
// that faces up turns white as the snow settles, so roofs, pavements, the road, tree tops, café
// tables and the roofs of passing cars are all covered without building anything twice.
// Strips of texture along the street tell the shader where snow cannot lie (inside the shops on
// either side of the road, the house and on the sea) and where the ploughs and the sweeper have
// cleared it.

/** The strips cover the street from X0 to X0 + SPAN metres, a texel every STEP metres. */
const X0 = -80;
const STEP = 0.25;
const SPAN = 720;
const N = Math.round(SPAN / STEP);

/** Bands of the road and pavement, across the street (z). */
export const SNOW_BANDS = {
  /** The near driving lane, cleared by the plough heading east. */
  near: [ROAD.parkingEdge, ROAD.centre] as [number, number],
  /** The far driving lane and the cycle lane, cleared by the plough heading west with the traffic. */
  far: [ROAD.centre, ROAD.far] as [number, number],
  /** The strip of the near pavement the sweeper brushes. */
  walk: [0.7, 2.05] as [number, number],
};

/** Somewhere snow does not settle: inside a building (below `top`) or on water. */
export interface SnowShelter { x0: number; x1: number; z0: number; z1: number; top: number }

/** Where the second row of shelters starts counting: the middle of the road. */
const FAR_FROM = 8;

const enc = (v: number, lo: number, step: number) => Math.max(0, Math.min(255, Math.round((v - lo) / step)));

export class Snow {
  readonly uniforms = {
    uSkyField: { value: null as THREE.DataTexture | null },
    uSkyDrift: { value: new THREE.Vector4() },
    uSnow: { value: 0 },
    uSnowColor: { value: new THREE.Color(0xeef3fa) },
    uShelter: { value: null as THREE.DataTexture | null },
    uClear: { value: null as THREE.DataTexture | null },
    uStrip: { value: new THREE.Vector2(X0, 1 / SPAN) },
  };
  /** Two rows: the near side of the road (and the sea) first, then the shops across the road. */
  private shelter = new Uint8Array(N * 4 * 2);
  private clearData = new Uint8Array(N * 4);
  private shelterTex: THREE.DataTexture;
  private clearTex: THREE.DataTexture;
  private dirty = false;
  private decayAcc = 0;

  constructor() {
    this.shelterTex = new THREE.DataTexture(this.shelter, N, 2, THREE.RGBAFormat, THREE.UnsignedByteType);
    this.shelterTex.magFilter = THREE.NearestFilter;
    this.shelterTex.minFilter = THREE.NearestFilter;
    this.shelterTex.needsUpdate = true;
    this.clearTex = new THREE.DataTexture(this.clearData, N, 1, THREE.RGBAFormat, THREE.UnsignedByteType);
    this.clearTex.magFilter = THREE.LinearFilter;
    this.clearTex.minFilter = THREE.LinearFilter;
    this.clearTex.needsUpdate = true;
    this.uniforms.uShelter.value = this.shelterTex;
    this.uniforms.uClear.value = this.clearTex;
    patch(MAT.solid, this.uniforms);
  }

  // Rain uses the same roof heights as the snow shader.
  roofAt(x:number,z:number) {
    const i=Math.floor((x-X0)/STEP);
    if(i<0 || i>=N)return 0;
    const far=z>FAR_FROM, j=(i+(far?N:0))*4;
    const cross=z-(far?FAR_FROM:-40);
    return cross>=this.shelter[j+1]*.25 && cross<=this.shelter[j]*.25 ? this.shelter[j+2]*.1 : 0;
  }

  /** How much snow lies, 0 to 1. */
  get cover() { return this.uniforms.uSnow.value; }
  set cover(v: number) { this.uniforms.uSnow.value = v; }

  /**
   * Where snow does not settle. Each texel along the street holds one stretch across it on each
   * side of the road (the building there), plus how far out the sea starts at the Beachfront.
   */
  setShelters(list: SnowShelter[], seaFrom?: { x0: number; x1: number; z: number }) {
    this.shelter.fill(0);
    for (const s of list) {
      const i0 = Math.max(0, Math.floor((s.x0 - X0) / STEP));
      const i1 = Math.min(N - 1, Math.ceil((s.x1 - X0) / STEP));
      // Across the road the second row holds it, counted from the middle of the road.
      const far = s.z0 > FAR_FROM;
      const lo = far ? FAR_FROM : -40;
      for (let i = i0; i <= i1; i++) {
        const j = (far ? N + i : i) * 4;
        this.shelter[j] = enc(s.z1, lo, 0.25);
        this.shelter[j + 1] = enc(s.z0, lo, 0.25);
        this.shelter[j + 2] = enc(s.top, 0, 0.1);
      }
    }
    if (seaFrom) {
      const i0 = Math.max(0, Math.floor((seaFrom.x0 - X0) / STEP));
      const i1 = Math.min(N - 1, Math.ceil((seaFrom.x1 - X0) / STEP));
      for (let i = i0; i <= i1; i++) this.shelter[i * 4 + 3] = Math.max(1, enc(seaFrom.z, -100, 0.5)); // a coarser scale: the beach is wide
    }
    this.shelterTex.needsUpdate = true;
  }

  /** Marks a stretch of one band as cleared: 0 = near lane, 1 = far lane, 2 = the pavement. */
  clear(band: 0 | 1 | 2, x0: number, x1: number) {
    const i0 = Math.max(0, Math.floor((Math.min(x0, x1) - X0) / STEP));
    const i1 = Math.min(N - 1, Math.ceil((Math.max(x0, x1) - X0) / STEP));
    for (let i = i0; i <= i1; i++) this.clearData[i * 4 + band] = 255;
    this.dirty = true;
  }

  /** How cleared a band is at x, 0 to 1. */
  cleared(band: 0 | 1 | 2, x: number): number {
    const i = Math.round((x - X0) / STEP);
    return i < 0 || i >= N ? 0 : this.clearData[i * 4 + band] / 255;
  }

  /**
   * Called every frame. While it snows the cleared road slowly fills in again (`refill` seconds
   * from bare to covered); once the snow has gone the record of what was cleared is wiped.
   */
  update(dt: number, refill: number | null) {
    if (this.cover <= 0.001) {
      if (this.clearData.some((v) => v > 0)) { this.clearData.fill(0); this.dirty = true; }
    } else if (refill) {
      this.decayAcc += dt * (255 / refill);
      const step = Math.floor(this.decayAcc);
      if (step >= 1) {
        this.decayAcc -= step;
        const a = this.clearData;
        for (let i = 0; i < a.length; i++) if (a[i] > 0) a[i] = Math.max(0, a[i] - step);
        this.dirty = true;
      }
    }
    if (this.dirty) { this.clearTex.needsUpdate = true; this.dirty = false; }
  }
}

function patch(mat: THREE.Material, uniforms: Snow['uniforms']) {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSnowW;\nvarying vec3 vSnowN;')
      .replace('#include <project_vertex>', `#include <project_vertex>
  vSnowW = (modelMatrix * vec4(transformed, 1.0)).xyz;
  vSnowN = mat3(modelMatrix) * objectNormal;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vSnowW;
varying vec3 vSnowN;
uniform sampler2D uSkyField;
uniform vec4 uSkyDrift;
uniform float uSnow;
uniform vec3 uSnowColor;
uniform sampler2D uShelter;
uniform sampler2D uClear;
uniform vec2 uStrip;
float snowHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float snowNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(snowHash(i), snowHash(i + vec2(1.0, 0.0)), f.x), mix(snowHash(i + vec2(0.0, 1.0)), snowHash(i + vec2(1.0, 1.0)), f.x), f.y);
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
  // Project the sky texture in world space so the same bank of shade
  // crosses the road, the trees and the shop walls without camera motion.
  if (uSkyDrift.w > .001) {
    vec2 shadeUV = (vSnowW.xz - uSkyDrift.xy*vSnowW.y)/155.0
                 + vec2(1.0,.36)*uSkyDrift.z;
    float shadeMask = smoothstep(.42,.67,texture2D(uSkyField,shadeUV).r);
    diffuseColor.rgb *= 1.0 - vec3(1.,.90,.73)*uSkyDrift.w*shadeMask;
  }
  if (uSnow > 0.001) {
    vec3 n = normalize(vSnowN);
    float up = smoothstep(0.42, 0.8, n.y);
    vec3 w = vSnowW;
    float u = (w.x - uStrip.x) * uStrip.y;
    vec4 sh = texture2D(uShelter, vec2(u, 0.25));
    float zFront = sh.r * 255.0 * 0.25 - 40.0;
    float zBack = sh.g * 255.0 * 0.25 - 40.0;
    float top = sh.b * 255.0 * 0.1;
    float lie = uSnow;
    if (w.z < zFront && w.z > zBack && w.y < top) lie = 0.0;
    vec4 far = texture2D(uShelter, vec2(u, 0.75));
    if (far.b > 0.0 && w.z < far.r * 255.0 * 0.25 + ${FAR_FROM.toFixed(1)} && w.z > far.g * 255.0 * 0.25 + ${FAR_FROM.toFixed(1)} && w.y < far.b * 255.0 * 0.1) lie = 0.0;
    if (sh.a > 0.5 / 255.0 && w.z < sh.a * 255.0 * 0.5 - 100.0) lie = 0.0;
    float wet = 0.0;
    if (w.y < 0.06 && lie > 0.0) {
      vec4 cl = texture2D(uClear, vec2(u, 0.5));
      float z = w.z;
      if (z > ${SNOW_BANDS.near[0].toFixed(2)} && z < ${SNOW_BANDS.near[1].toFixed(2)}) {
        // the plough pushes what it clears into a ridge along the parking lane
        float ridge = 1.0 - smoothstep(0.0, 0.45, z - ${SNOW_BANDS.near[0].toFixed(2)});
        lie *= mix(1.0, ridge, cl.r);
        wet = cl.r * (1.0 - ridge);
      } else if (z >= ${SNOW_BANDS.far[0].toFixed(2)} && z < ${SNOW_BANDS.far[1].toFixed(2)}) {
        // traffic wears two dark ruts into the lane until the plough comes
        float rut = 1.0 - 0.6 * (1.0 - smoothstep(0.12, 0.3, abs(abs(z - ${ROAD.westbound.toFixed(2)}) - 0.82)));
        float ridge = 1.0 - smoothstep(0.0, 0.4, ${SNOW_BANDS.far[1].toFixed(2)} - z);
        lie *= mix(rut, ridge, cl.g);
        wet = max(cl.g * (1.0 - ridge), 1.0 - rut);
      } else if (z > ${SNOW_BANDS.walk[0].toFixed(2)} && z < ${SNOW_BANDS.walk[1].toFixed(2)}) {
        lie *= 1.0 - 0.85 * cl.b;
        wet = 0.9 * cl.b;
      } else if (z > 1.7 && z < ${ROAD.near.toFixed(2)}) {
        lie *= 0.72; // the trodden path where people walk
        wet = 0.35;
      } else if (z > ${(ROAD.far + .15).toFixed(2)} && z < ${(ROAD.far + 1.55).toFixed(2)}) {
        lie *= 0.75;
      }
    }
    float grain = snowNoise(w.xz * 0.9) * 0.6 + snowNoise(w.xz * 3.7) * 0.4;
    float f = clamp(lie * 1.35 - grain * 0.35, 0.0, 1.0) * up;
    diffuseColor.rgb *= 1.0 - 0.28 * wet * uSnow * up;
    diffuseColor.rgb = mix(diffuseColor.rgb, uSnowColor * (0.94 + 0.06 * grain), f);
  }`);
    lightStreetSurfaces(shader);
  };
  mat.customProgramCacheKey = () => 'snow-and-lamp-spill';
  mat.needsUpdate = true;
}

/** A round, soft flake for the falling snow. */
function flakeTexture(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0.9)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Falling snowflakes in a box that follows the camera. */
export class Snowfall {
  readonly points: THREE.Points;
  private seed: Float32Array;
  private t = 0;
  private count: number;

  constructor(scene: THREE.Scene, count: number) {
    this.count = count;
    this.seed = new Float32Array(count * 4);
    for (let i = 0; i < this.seed.length; i++) this.seed[i] = Math.random();
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    this.points = new THREE.Points(geo, new THREE.PointsMaterial({
      color: 0xffffff, size: 0.27, map: flakeTexture(), transparent: true, opacity: 0, depthWrite: false, fog: false,
    }));
    this.points.frustumCulled = false;
    this.points.visible = false;
    this.points.renderOrder = 3;
    scene.add(this.points);
  }

  /** `amount` 0..1 is how hard it snows; `day` 0..1 dims the flakes at night. */
  update(dt: number, amount: number, cx: number, cz: number, span: number, day: number) {
    const on = amount > 0.02;
    this.points.visible = on;
    if (!on) return;
    const mat = this.points.material as THREE.PointsMaterial;
    mat.opacity = Math.min(1, amount * 1.1);
    mat.color.setScalar(0.62 + 0.38 * day);
    this.t += dt;
    const pos = this.points.geometry.getAttribute('position') as THREE.BufferAttribute;
    const a = pos.array as Float32Array;
    const shown = Math.round(this.count * Math.min(1, 0.25 + amount * 0.75));
    const s = this.seed;
    for (let i = 0; i < this.count; i++) {
      const j = i * 3;
      if (i >= shown) { a[j + 1] = -50; continue; }
      const k = i * 4;
      const fall = 0.9 + s[k + 3] * 0.8;
      const y = 15 - ((this.t * fall + s[k + 2] * 15) % 15);
      const sway = Math.sin(this.t * (0.7 + s[k + 3]) + s[k] * 40) * 0.5;
      a[j] = cx + (s[k] * 2 - 1) * span + sway;
      a[j + 1] = y;
      a[j + 2] = cz + (s[k + 1] * 2 - 1) * span * 0.8 - 3 + Math.cos(this.t * 0.6 + s[k + 1] * 30) * 0.3;
    }
    pos.needsUpdate = true;
  }
}

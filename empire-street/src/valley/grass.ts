// Grass that stands up from the ground: little brushed tufts round the player, laid patch by patch as they go.
// Everything is one draw. A tuft takes the colour of the painted ground it grows from, so the lawn, the
// meadow and the far hills stay one picture, and it shrinks into that ground with distance instead of popping.

import { AJAR_GROUND, ajar } from './ajar';
import { HOLLOW_GLSL, hollow } from './bore';
import * as THREE from 'three';
import { waterClock } from '../gfx/open-water';
import { lightStreetSurfaces } from '../gfx/night';
import { AIR_PARS, AIR_UNIFORMS, CLOUD_SHADE, GUST, snowOn } from './air';
import { deckAt, sandAt } from './parkland';
import type { Flock } from './flock';
import { sight } from './flock';
import { landColour } from './ground';
import type { Solids } from './solids';
import { coastZ, type Terrain } from './terrain';

const PATCH = 4, BLADES = 15;
/** Things laid flat on a garden, that no grass grows through. */
const LAID = /^(path-|yard-|tread|deck|garage|parked|bench|lounger)/;

const hash = (x: number, z: number, n: number) => { const s = Math.sin(x * 127.1 + z * 311.7 + n * 74.7) * 43758.5453; return s - Math.floor(s); };

/** One tuft: single bent blades scattered over a hand's breadth. `position.y` is how far up the blade, 0 to 1. */
function tuft() {
  const pos: number[] = [], idx: number[] = [];
  for (let i = 0; i < BLADES; i++) {
    const a = i * 2.4, r = 0.36 * Math.sqrt((i + 0.5) / BLADES), x = Math.sin(a) * r, z = Math.cos(a) * r, b = hash(i, 3, 1) * 6.28, out = 0.05 + 0.13 * hash(i, 3, 4), tall = 0.55 + 0.45 * hash(i, 7, 2), w = 0.019 + 0.012 * hash(i, 5, 3);
    const sx = Math.sin(b), cz = Math.cos(b), at = pos.length / 3;
    pos.push(x + cz * w, 0, z - sx * w, x - cz * w, 0, z + sx * w, x + sx * out, tall, z + cz * out);
    idx.push(at, at + 1, at + 2);
  }
  return { pos, idx };
}

function grassMaterial(range: { value: number }) {
  const mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  mat.customProgramCacheKey = () => 'valley-grass';
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, { uWho: sight.who, uRange: range, uBreeze: waterClock.seconds, uGust: waterClock.wind, ...hollow, ...ajar, ...AIR_UNIFORMS });
    const vary = 'varying vec3 vSnowW; varying vec3 vSnowN; varying vec4 vBlade; varying float vTint;\n';
    shader.vertexShader = vary + 'attribute vec4 aRoot, aTone; attribute vec3 aGrow; uniform vec3 uWho; uniform float uRange, uBreeze, uGust;\n' + GUST + shader.vertexShader
      // Lit like the ground it stands on.
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(vec3(-aGrow.x, 1., -aGrow.y));')
      .replace('#include <begin_vertex>', `
        float awayG = distance(aRoot.xz, uWho.xz), grown = aTone.a * (1. - smoothstep(uRange * .55, uRange, awayG));
        float up = position.y, c = cos(aRoot.w), s = sin(aRoot.w), wide = .85 + .5 * min(aTone.a, .6);
        vec2 flat2 = vec2(position.x * c + position.z * s, position.z * c - position.x * s) * wide * min(1., grown * 9.);
        float phase = uBreeze * 1.7 + aRoot.x * .5 + aRoot.z * .4, gust = gustAt(aRoot.xz, uBreeze);
        float lean = (.10 + .10 * sin(phase) + (.25 + .5 * uGust) * gust) * up * up * grown;
        flat2 += vec2(lean, lean * .6);
        // Feet and wheels part it.
        vec2 from = aRoot.xz - uWho.xz; float near = 1. - smoothstep(.15, .75, length(from));
        flat2 += normalize(from + .001) * near * up * .22;
        vec3 transformed = vec3(aRoot.x + flat2.x, aRoot.y - .03 + up * grown * (1. - .55 * near) + dot(flat2, aGrow.xy), aRoot.z + flat2.y);
        vTint = .86 + .28 * fract(aRoot.w * 7.31); vSnowW = transformed; vSnowN = vec3(0., 1., 0.); vBlade = vec4(aTone.rgb, up); vBlade.w = up + (aGrow.z > .5 ? 2. * aGrow.z : 0.);`);
    shader.fragmentShader = vary + HOLLOW_GLSL + AJAR_GROUND + AIR_PARS + `
      float tHash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float tNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(tHash(i), tHash(i+vec2(1,0)), f.x), mix(tHash(i+vec2(0,1)), tHash(i+vec2(1,1)), f.x), f.y); }
      ` + shader.fragmentShader
      .replace('#include <normal_fragment_begin>', 'if (hollowed(vSnowW) || underRoof(vSnowW)) discard; float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <color_fragment>', `
        float bloom = floor(vBlade.w * .5), up = vBlade.w - 2. * bloom;
        diffuseColor.rgb = vBlade.rgb * mix(vec3(.62, .7, .62), vec3(1.3, 1.26, .94), up) * vTint;
        if (bloom > .5 && up > .8) diffuseColor.rgb = bloom < 1.5 ? vec3(.93, .9, .8) : bloom < 2.5 ? vec3(.93, .74, .3) : vec3(.72, .62, .86);
        ${CLOUD_SHADE}${snowOn('.8', 'tNoise')}`);
    lightStreetSurfaces(shader);
  };
  return mat;
}

export class Grass {
  readonly mesh: THREE.Mesh;
  private range = { value: 0 };
  private across: number; private each: number; private slots: { x: number; z: number }[];
  private root: THREE.InstancedBufferAttribute; private tone: THREE.InstancedBufferAttribute; private grow: THREE.InstancedBufferAttribute;
  private laid = new Map<number, { x: number; z: number; r: number }[]>();
  private at = { x: NaN, z: NaN };

  constructor(private terrain: Terrain, private solids: Solids, flock: Flock, private lawn: (x: number, z: number) => boolean, private hard: (x: number, z: number) => boolean, phone: boolean) {
    this.across = phone ? 11 : 15; this.each = phone ? 64 : 72; this.range.value = (this.across - 1) / 2 * PATCH;
    const n = this.across ** 2, geo = new THREE.InstancedBufferGeometry(), { pos, idx } = tuft();
    this.slots = Array.from({ length: n }, () => ({ x: NaN, z: NaN }));
    const own = (size: number) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * this.each * size), size); a.setUsage(THREE.DynamicDrawUsage); return a; };
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx);
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(pos.length), 3));
    geo.setAttribute('aRoot', this.root = own(4)); geo.setAttribute('aTone', this.tone = own(4)); geo.setAttribute('aGrow', this.grow = own(3));
    geo.instanceCount = n * this.each;
    this.mesh = new THREE.Mesh(geo, grassMaterial(this.range)); this.mesh.name = 'grass';
    this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; this.mesh.matrixAutoUpdate = false;
    for (const [name, kind] of flock.kinds) if (LAID.test(name)) for (const i of kind.items) {
      const e = i.m.elements, o = { x: i.x, z: i.z, r: Math.min(2.6, kind.radius * Math.hypot(e[0], e[2]) * (name.startsWith('path-') ? 0.72 : 0.9)) };
      for (let cx = Math.floor((o.x - o.r) / PATCH); cx <= Math.floor((o.x + o.r) / PATCH); cx++) for (let cz = Math.floor((o.z - o.r) / PATCH); cz <= Math.floor((o.z + o.r) / PATCH); cz++) {
        const k = cx * 4096 + cz, list = this.laid.get(k); if (list) list.push(o); else this.laid.set(k, [o]);
      }
    }
  }

  /** How tall the grass may stand here; nothing on roads, paving, plots, decks, sand, scree, snow or water. */
  height(x: number, z: number) {
    const { terrain: t } = this, hit = t.net.query(x, z);
    if (hit && (hit.span ? hit.d < 1 : hit.d < 0.12) || z > coastZ(x) - 27 || deckAt(x, z, 0.3) || t.lots.distance(x, z) < 0.12 || t.paving?.covers(x, z, 0.15) || sandAt(x, z) < 0.15 || this.hard(x, z)) return 0;
    const y = t.ground(x, z); if (y > 64 || t.water(x, z) > -0.12) return 0;
    for (const o of this.laid.get(Math.floor(x / PATCH) * 4096 + Math.floor(z / PATCH)) ?? []) if (Math.hypot(o.x - x, o.z - z) < o.r) return 0;
    if (this.solids.push({ x, z }, 0.02)) return 0;
    const wild = 0.5 + 0.5 * Math.sin(x * 0.19 + 1.7 * Math.sin(z * 0.11)) * Math.sin(z * 0.17 + 1.3 * Math.sin(x * 0.13)), near = hit ? Math.min(1, 0.45 + hit.d * 0.25) : 1;
    return (this.lawn(x, z) ? 0.21 : (0.24 + 0.22 * wild * wild) * near) * Math.min(1, (74 - y) / 14);
  }

  private lay(slot: number, cx: number, cz: number) {
    const { terrain: t, each } = this, c = new THREE.Color(), r = this.root.array as Float32Array, k = this.tone.array as Float32Array, g = this.grow.array as Float32Array;
    const side = Math.ceil(Math.sqrt(each));
    for (let i = 0; i < each; i++) {
      const n = slot * each + i, x = (cx + ((i % side) + 0.1 + 0.8 * hash(cx, cz, i)) / side) * PATCH, z = (cz + (Math.floor(i / side) + 0.1 + 0.8 * hash(cz, cx, i + 50)) / Math.ceil(each / side)) * PATCH;
      const tall = this.height(x, z), y = tall ? t.ground(x, z) : 0, sx = tall ? t.slope(x, z, 1, 0, 0.4) : 0, sz = tall ? t.slope(x, z, 0, 1, 0.4) : 0, steep = Math.hypot(sx, sz);
      if (tall) landColour(x, z, y, Math.min(steep, 0.6), c);
      const pick = hash(cx, cz, i + 90), h = tall * Math.min(1, Math.max(0, (1.15 - steep) * 2.6)) * (0.75 + 0.5 * hash(cz, cx, i + 9));
      r[n * 4] = x; r[n * 4 + 1] = y; r[n * 4 + 2] = z; r[n * 4 + 3] = pick * 40;
      k[n * 4] = c.r; k[n * 4 + 1] = c.g; k[n * 4 + 2] = c.b; k[n * 4 + 3] = h;
      g[n * 3] = sx; g[n * 3 + 1] = sz; g[n * 3 + 2] = pick < 0.035 ? 1 + Math.floor(pick / 0.0118) : 0;
    }
    for (const [a, size] of [[this.root, 4], [this.tone, 4], [this.grow, 3]] as const) { a.addUpdateRange(slot * each * size, each * size); a.needsUpdate = true; }
  }

  /** Lay whatever has come into range, nearest first and only a few patches at a time once the player is under way. */
  update(x: number, z: number) {
    const m = this.across, half = (m - 1) / 2, px = Math.floor(x / PATCH), pz = Math.floor(z / PATCH), far = !(Math.hypot(x - this.at.x, z - this.at.z) < 12);
    this.at.x = x; this.at.z = z;
    let left = far ? Infinity : 3;
    for (let ring = 0; ring <= half; ring++) for (let i = -ring; i <= ring; i++) for (let j = -ring; j <= ring; j += Math.abs(i) === ring ? 1 : Math.max(1, 2 * ring)) {
      const cx = px + i, cz = pz + j, slot = ((cx % m) + m) % m * m + ((cz % m) + m) % m, s = this.slots[slot];
      if (s.x === cx && s.z === cz) continue;
      if (!left--) return;
      s.x = cx; s.z = cz; this.lay(slot, cx, cz);
    }
  }
}

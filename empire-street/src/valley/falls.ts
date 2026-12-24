// The waterfalls. The river's own sheet runs under them; here are the curtains that leap clear of the
// rock, the foam where they land, the spray that drifts off, and a faint rainbow on bright days.

import * as THREE from 'three';
import { horizon, waterClock } from '../gfx/open-water';
import { river } from './network';

export interface Fall { lip: { x: number; y: number; z: number }; foot: { x: number; y: number; z: number }; tx: number; tz: number; hw: number; i0: number; i1: number }

/** Every stretch where the river drops faster than it runs, from the shape of the river itself. */
export const FALLS: Fall[] = (() => {
  const out: Fall[] = [], at = (i: number) => ({ x: river.x[i], y: river.level[i], z: river.z[i] });
  for (let i = 1; i < river.n; i++) {
    if ((river.level[i - 1] - river.level[i]) / river.step < 0.9) continue;
    let j = i; while (j < river.n - 1 && (river.level[j] - river.level[j + 1]) / river.step >= 0.9) j++;
    const a = i - 1, lip = at(a), foot = at(j), l = Math.hypot(foot.x - lip.x, foot.z - lip.z) || 1;
    if (lip.y - foot.y > 3) out.push({ lip, foot, tx: (foot.x - lip.x) / l, tz: (foot.z - lip.z) / l, hw: river.hw[a] * 0.92, i0: a, i1: j });
    i = j + 1;
  }
  return out;
})();
/** How far a spot is from the foot of the nearest fall. */
export const fallDistance = (x: number, z: number) => FALLS.reduce((d, f) => Math.min(d, Math.hypot(x - f.foot.x, z - f.foot.z)), Infinity);

function waterfallMaterial(foam: boolean) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: foam, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.customProgramCacheKey = () => 'valley-fall' + foam;
  m.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, { waveTime: waterClock.seconds, skyTint: horizon });
    shader.vertexShader = 'attribute vec4 fall; varying vec4 vFall;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvFall = fall;');
    shader.fragmentShader = `varying vec4 vFall; uniform float waveTime; uniform vec3 skyTint;
      float fHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float fNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(fHash(i), fHash(i+vec2(1,0)), f.x), mix(fHash(i+vec2(0,1)), fHash(i+vec2(1,1)), f.x), f.y); }
      ` + shader.fragmentShader.replace('#include <color_fragment>', foam ? `#include <color_fragment>
      { float r = vFall.x, t = waveTime; vec2 p = vFall.yz; float ring = fNoise(vec2(r * 2.2 - t * 1.5, atan(p.y, p.x) * 3.)) * .6 + fNoise(p * 1.7 + t * .5) * .5;
        diffuseColor.rgb = mix(skyTint, vec3(.94, .985, .98), .8); diffuseColor.a = smoothstep(.2, .62, ring + .55 - r * .19) * (1. - smoothstep(3.2, 5.6, r)) * .9; }`
      : `#include <color_fragment>
      { float t = waveTime, across = vFall.x, down = vFall.y, edge = vFall.z, layer = vFall.w;
        // Threads of water that hold together at the lip and tear apart on the way down.
        float thread = fNoise(vec2(across * 2.3 + layer * 7., down * .16 - t * (1.05 + layer * .2))) * .6 + fNoise(vec2(across * 6.1 + 3., down * .42 - t * 2.3)) * .4;
        float body = smoothstep(.22 + layer * .16, .58 + layer * .12, thread + .3 * exp(-down * .35));
        float sides = smoothstep(0., .22, edge + (thread - .5) * .25);
        diffuseColor.rgb = mix(mix(vec3(.42, .66, .68), skyTint, .3), vec3(.95, .985, .985), .35 + .65 * smoothstep(.35, .75, thread));
        diffuseColor.a = body * sides * mix(.94, .62, layer * .5); }`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * .1;');
  };
  return m;
}

export class Waterfalls {
  readonly group = new THREE.Group();
  private spray: { mesh: THREE.Points; seeds: number[]; f: Fall }[] = [];
  private bow: THREE.Mesh;

  constructor() {
    const pos: number[] = [], fall: number[] = [], idx: number[] = [], fpos: number[] = [], ffall: number[] = [], fidx: number[] = [];
    for (const f of FALLS) {
      const h = f.lip.y - f.foot.y, run = Math.hypot(f.foot.x - f.lip.x, f.foot.z - f.lip.z), nx = -f.tz, nz = f.tx;
      for (let layer = 0; layer < 3; layer++) {
        // Each layer leaps a little further; the outer ones are narrower and more broken.
        const w = f.hw * [1, 0.86, 0.66][layer], reach = run + [0.3, 0.75, 1.25][layer], U = 10, V = 12, o = pos.length / 3;
        for (let v = 0; v <= V; v++) for (let u = 0; u <= U; u++) {
          const t = v / V, k = u / U * 2 - 1, bulge = 0.35 * Math.sin(u * 1.9 + layer * 2.1) * t, d = -0.7 * (1 - t) ** 3 + reach * t + bulge, lat = k * w * (1 + 0.1 * t) + (layer ? 0.3 * Math.sin(layer * 4) : 0);
          pos.push(f.lip.x + f.tx * d + nx * lat, f.lip.y + 0.1 + layer * 0.05 - (h + 0.1) * t ** 1.75, f.lip.z + f.tz * d + nz * lat);
          fall.push(lat, h * t, 1 - Math.abs(k), layer);
          if (u && v) { const p = o + v * (U + 1) + u, q = p - U - 1; idx.push(q - 1, p - 1, p, q - 1, p, q); }
        }
      }
      const o = fpos.length / 3, R = 6, A = 26, cx = f.foot.x + f.tx * 1.2, cz = f.foot.z + f.tz * 1.2;
      for (let r = 0; r <= R; r++) for (let a = 0; a <= A; a++) {
        const q = r / R * 5.6, x = Math.sin(a / A * Math.PI * 2) * q, z = Math.cos(a / A * Math.PI * 2) * q; fpos.push(cx + x, f.foot.y + 0.07, cz + z); ffall.push(q, x, z, 0);
        if (r && a) { const p = o + r * (A + 1) + a, s = p - A - 1; fidx.push(s - 1, p - 1, p, s - 1, p, s); }
      }
      const n = 16, seeds = Array.from({ length: n }, (_, i) => (i * 0.618) % 1), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
      const c = document.createElement('canvas'); c.width = c.height = 64; const p = c.getContext('2d')!, soft = p.createRadialGradient(32, 32, 0, 32, 32, 32); soft.addColorStop(0, 'rgba(255,255,255,.8)'); soft.addColorStop(0.45, 'rgba(255,255,255,.32)'); soft.addColorStop(1, 'rgba(255,255,255,0)'); p.fillStyle = soft; p.fillRect(0, 0, 64, 64);
      const mesh = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xeef6f4, size: 6.4, map: new THREE.CanvasTexture(c), transparent: true, opacity: 0.2, depthWrite: false })); mesh.frustumCulled = false; mesh.renderOrder = 3; mesh.name = 'spray';
      this.spray.push({ mesh, seeds, f }); this.group.add(mesh);
    }
    const add = (name: string, p: number[], q: number[], i: number[], foam: boolean, order: number) => {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('fall', new THREE.Float32BufferAttribute(q, 4)); g.setIndex(i); g.computeVertexNormals();
      const m = new THREE.Mesh(g, waterfallMaterial(foam)); m.name = name; m.receiveShadow = true; m.renderOrder = order; this.group.add(m);
    };
    add('fall foam', fpos, ffall, fidx, true, 1); add('fall', pos, fall, idx, false, 2);

    const last = FALLS[FALLS.length - 1], bands = [0xe07a6a, 0xeab068, 0xe8dc86, 0x8fc48a, 0x78a8d0, 0x9a88c4], bp: number[] = [], bc: number[] = [], bi: number[] = [], S = 28, col = new THREE.Color();
    for (let i = 0; i <= S; i++) for (let k = 0; k <= 7; k++) { const a = Math.PI * (0.06 + 0.88 * i / S), r = 7.4 - k * 0.17; bp.push(Math.cos(a) * r, Math.sin(a) * r, 0); col.setHex(bands[Math.min(5, Math.max(0, k - 1))]).multiplyScalar(k === 0 || k === 7 ? 0 : Math.sin(Math.PI * i / S) ** 0.7); bc.push(col.r, col.g, col.b); if (i && k) { const p = i * 8 + k; bi.push(p - 9, p - 1, p, p - 9, p, p - 8); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(bc, 3)); g.setIndex(bi);
    this.bow = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    this.bow.position.set(last.foot.x + last.tx * 7, last.foot.y - 0.6, last.foot.z + last.tz * 7); this.bow.rotation.y = Math.atan2(last.tx, last.tz) - 0.35; this.bow.name = 'rainbow'; this.bow.renderOrder = 4; this.group.add(this.bow);
  }

  update(t: number, x: number, z: number, night: number, wet: boolean) {
    const near = fallDistance(x, z) < 190; this.group.visible = near; if (!near) return;
    for (const { mesh, seeds, f } of this.spray) {
      const p = mesh.geometry.getAttribute('position') as THREE.BufferAttribute, h = f.lip.y - f.foot.y;
      seeds.forEach((s, i) => { const k = (t * 0.09 + s * 7) % 1, side = Math.sin(i * 2.4) * f.hw, out = 0.6 + k * 5 + Math.cos(i * 1.7) * 1.2; p.setXYZ(i, f.foot.x + f.tx * out - f.tz * side * (1 + k), f.foot.y + 0.4 + k * h * 0.55 * (0.5 + s), f.foot.z + f.tz * out + f.tx * side * (1 + k)); });
      p.needsUpdate = true; (mesh.material as THREE.PointsMaterial).opacity = 0.2 * (1 - 0.72 * night);
    }
    this.bow.visible = !wet && night < 0.12; (this.bow.material as THREE.MeshBasicMaterial).opacity = 0.17 + 0.05 * Math.sin(t * 0.3);
  }
}

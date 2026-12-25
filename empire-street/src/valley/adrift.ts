// What the air carries: chimney smoke over the houses, leaves and petals let go by the trees, fireflies along
// the river and the park at dusk, sunbeams standing in the forest, and a rainbow when the rain has gone.

import * as THREE from 'three';
import { air, gustAt, type Air } from './air';
import { POND, pondAt } from './parkland';
import { riverAt } from './network';
import { coastZ, type Terrain } from './terrain';
import type { Solids } from './solids';

export interface Flue { x: number; y: number; z: number }
const PUFFS = 11, LEAVES = [0xc98a3c, 0xb8602f, 0xd9b04c, 0x8f9a45, 0xf2c3cf, 0xf6dfe4];

const dot = (inner: string, outer: string) => {
  const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d')!, r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  r.addColorStop(0, inner); r.addColorStop(0.35, outer); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c);
};
const beamTexture = () => {
  const c = document.createElement('canvas'); c.width = 32; c.height = 64; const g = c.getContext('2d')!, d = g.createImageData(32, 64);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 32; x++) { const u = Math.sin((x + 0.5) / 32 * Math.PI), v = y / 63, i = (y * 32 + x) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = 255; d.data[i + 3] = 255 * u * u * Math.min(1, v * 4) * Math.min(1, (1 - v) * 3.2); }
  g.putImageData(d, 0, 0); return new THREE.CanvasTexture(c);
};

export class Adrift {
  readonly group = new THREE.Group();
  private smoke: THREE.Points; private flies: THREE.Points; private leaves: THREE.InstancedMesh; private beams: THREE.InstancedMesh; private bow: THREE.Mesh;
  private near: Flue[] = []; private glades: { x: number; y: number; z: number }[] = []; private shade: { x: number; y: number; z: number; w: number }[] = [];
  private fall: { x: number; y: number; z: number; ground: number; spin: number; s: number; rest: number }[] = [];
  private at = { x: 1e9, z: 1e9 }; private o = new THREE.Object3D(); private m = new THREE.Matrix4(); private a = new THREE.Vector3(); private b = new THREE.Vector3(); private c = new THREE.Vector3();

  constructor(private readonly terrain: Terrain, private readonly solids: Solids, private readonly flues: Flue[], private readonly count: { leaves: number; flues: number; flies: number; beams: number }) {
    const points = (n: number, p: THREE.PointsMaterialParameters, name: string) => {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
      const o = new THREE.Points(g, new THREE.PointsMaterial({ transparent: true, depthWrite: false, ...p })); o.frustumCulled = false; o.visible = false; o.name = name; this.group.add(o); return o;
    };
    this.smoke = points(count.flues * PUFFS, { color: 0xf1ece4, size: 2.3, opacity: 0.62, alphaTest: 0.004, map: dot('rgba(255,255,255,.8)', 'rgba(255,255,255,.45)') }, 'city smoke');
    this.flies = points(count.flies, { color: 0xf3f08a, size: 0.3, map: dot('rgba(255,255,255,1)', 'rgba(255,255,255,.5)'), blending: THREE.AdditiveBlending }, 'river fireflies');
    // One leaf, folded a little along its rib so that it catches the light as it turns.
    const leaf = new THREE.BufferGeometry(); leaf.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.1, 0.055, 0.02, 0, 0, 0, 0.1, 0, 0, -0.1, 0, 0, 0.1, -0.055, 0.02, 0], 3)); leaf.computeVertexNormals();
    this.leaves = new THREE.InstancedMesh(leaf, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), count.leaves); this.leaves.frustumCulled = false; this.leaves.name = 'leaves on the wind';
    const tint = new THREE.Color(); for (let i = 0; i < count.leaves; i++) { this.leaves.setColorAt(i, tint.set(LEAVES[i % LEAVES.length])); this.fall.push({ x: 0, y: -1e3, z: 0, ground: 0, spin: i * 2.4, s: 0.8 + 0.5 * ((i * 0.618) % 1), rest: 0 }); }
    this.beams = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: 0xffe2a8, map: beamTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }), count.beams); this.beams.frustumCulled = false; this.beams.visible = false; this.beams.name = 'sunbeams';
    this.bow = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.1), new THREE.ShaderMaterial({
      uniforms: { much: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 at; void main() { at = position.xy; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position + vec3(modelViewMatrix[3].xyz), 1.); gl_Position.z = gl_Position.w * .99998; }',
      fragmentShader: `uniform float much; varying vec2 at;
        vec3 band(float t) { return clamp(vec3(1.5 - abs(t - .95) * 4.2, 1.35 - abs(t - .55) * 3.6, 1.4 - abs(t - .16) * 4.4), 0., 1.) * smoothstep(0., .14, t) * smoothstep(1.15, .92, t); }
        void main() { float r = length(at); vec3 c = band((r - .845) / .062) + .26 * band((1.055 - r) / .075) + vec3(.10) * smoothstep(.86, .5, r) * .35; gl_FragColor = vec4(c * much, 1.); }`,
    })); this.bow.frustumCulled = false; this.bow.renderOrder = -5; this.bow.visible = false; this.bow.name = 'rainbow';
    this.group.add(this.leaves, this.beams, this.bow);
  }

  /** Looks round again once the player has moved on: which chimneys, which banks, which gaps between trees. */
  private look(x: number, z: number) {
    this.at = { x, z };
    this.near = this.flues.filter(f => Math.hypot(f.x - x, f.z - z) < 125).sort((p, q) => Math.hypot(p.x - x, p.z - z) - Math.hypot(q.x - x, q.z - z)).slice(0, this.count.flues);
    const hash = (i: number, j: number, k: number) => { const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
    this.glades = []; this.shade = [];
    for (let i = Math.floor((x - 44) / 5); i * 5 < x + 44; i++) for (let j = Math.floor((z - 44) / 5); j * 5 < z + 44; j++) {
      const px = (i + hash(i, j, 1)) * 5, pz = (j + hash(i, j, 2)) * 5, pond = pondAt(px, pz);
      if (z > -150 && (riverAt(px, pz).d < 9 && riverAt(px, pz).d > -2 || Math.abs(pond) < 7 && Math.hypot(px - POND.x, pz - POND.z) < 60) && pz < coastZ(px) - 20) this.glades.push({ x: px, y: Math.max(this.terrain.ground(px, pz), this.terrain.water(px, pz)) + 0.5 + 1.2 * hash(i, j, 3), z: pz });
      if (hash(i, j, 4) < 0.42 && (pz < -72 || px > -60 && px < 60 && pz < 34) && Math.hypot(px - x, pz - z) > 11) {
        // A beam wants trunks round it and a clear floor to fall on.
        const round = this.solids.near(px, pz, 7), walls = round.some(o => Math.max(o.hw, o.hd) > 1.6);
        const trunks = walls ? 0 : round.filter(o => o.hw < 0.9 && Math.abs(o.hw - o.hd) < 0.05 && Math.hypot(o.x - px, o.z - pz) < 7).length;
        if (trunks >= 3) this.shade.push({ x: px, y: this.terrain.ground(px, pz), z: pz, w: 0.8 + 1.6 * hash(i, j, 5) });
      }
    }
    const nearest = <T extends { x: number; z: number }>(l: T[], n: number) => l.sort((p, q) => Math.hypot(p.x - x, p.z - z) - Math.hypot(q.x - x, q.z - z)).slice(0, n);
    this.glades = nearest(this.glades, this.count.flies); this.shade = nearest(this.shade, this.count.beams);
  }

  update(t: number, dt: number, p: { x: number; y: number; z: number }, a: Air, s: { hour: number; night: number; wet: boolean; outside: boolean; winter: boolean; sun: THREE.Vector3; camera: THREE.Camera }) {
    if (Math.hypot(p.x - this.at.x, p.z - this.at.z) > 9) this.look(p.x, p.z);
    const wind = air.wind.value;
    // Fires are lit for breakfast and for supper, and all day long in winter.
    const h = s.hour, lit = s.winter ? 1 : Math.max(THREE.MathUtils.smoothstep(h, 5.5, 7) * (1 - THREE.MathUtils.smoothstep(h, 9, 11)), THREE.MathUtils.smoothstep(h, 16.5, 18.5) * (1 - THREE.MathUtils.smoothstep(h, 22.5, 24)));
    this.smoke.visible = lit > 0.05 && this.near.length > 0 && s.outside;
    if (this.smoke.visible) {
      const q = this.smoke.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < q.count; i++) { const f = this.near[Math.floor(i / PUFFS)], k = (t * 0.085 + (i % PUFFS) / PUFFS + (f ? Math.abs(f.x) * 0.37 : 0)) % 1; if (f && Math.floor(i / PUFFS) < this.near.length * lit + 0.5) q.setXYZ(i, f.x + k * k * (1 + 8 * wind) + 0.2 * Math.sin(t * 0.8 + i) * k, f.y + k * (6.4 - 4 * wind), f.z - k * (0.4 + 2 * wind)); else q.setXYZ(i, 0, -60, 0); }
      q.needsUpdate = true; (this.smoke.material as THREE.PointsMaterial).opacity = (0.62 - 0.3 * s.night) * Math.min(1, lit * 1.6);
    }
    this.flies.visible = !s.winter && !s.wet && s.outside && s.night > 0.35 && (h > 17 && h < 23.8 || h < 1) && this.glades.length > 0;
    if (this.flies.visible) {
      const q = this.flies.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < q.count; i++) { const g = this.glades[i], on = Math.sin(t * 1.15 + i * 1.9) > -0.1; if (g && on) q.setXYZ(i, g.x + 1.1 * Math.sin(t * 0.5 + i), g.y + 0.35 * Math.sin(t * 0.8 + i * 3), g.z + 1.1 * Math.cos(t * 0.41 + i * 2)); else q.setXYZ(i, 0, -60, 0); }
      q.needsUpdate = true; (this.flies.material as THREE.PointsMaterial).opacity = Math.min(1, (s.night - 0.35) * 3);
    }
    this.drop(t, dt, p, s, wind);
    // Sunbeams lean the way the light comes from, and always turn their broad side to the eye.
    this.beams.visible = a.shafts > 0.05 && s.outside && this.shade.length > 0;
    if (this.beams.visible) {
      const up = this.a.copy(s.sun); up.y = Math.max(up.y, 0.45); up.normalize();
      for (const [i, g] of this.shade.entries()) {
        const out = this.b.set(s.camera.position.x - g.x, s.camera.position.y - g.y - 4, s.camera.position.z - g.z), side = this.c.crossVectors(up, out).normalize(), face = out.crossVectors(side, up), long = 13, w = g.w * (0.8 + 0.2 * Math.sin(t * 0.3 + i * 2));
        this.m.set(side.x * w, up.x * long, face.x, g.x, side.y * w, up.y * long, face.y, g.y - 0.3, side.z * w, up.z * long, face.z, g.z, 0, 0, 0, 1); this.beams.setMatrixAt(i, this.m);
      }
      this.beams.count = this.shade.length; this.beams.instanceMatrix.needsUpdate = true; (this.beams.material as THREE.MeshBasicMaterial).opacity = 0.21 * a.shafts;
    }
    this.bow.visible = a.bow > 0.02 && s.outside;
    if (this.bow.visible) { this.bow.position.copy(s.camera.position).addScaledVector(s.sun, -1); this.bow.lookAt(s.camera.position); (this.bow.material as THREE.ShaderMaterial).uniforms.much.value = 0.3 * a.bow; this.bow.updateMatrixWorld(); }
  }

  private drop(t: number, dt: number, p: { x: number; y: number; z: number }, s: { wet: boolean; outside: boolean; winter: boolean; camera: THREE.Camera }, wind: number) {
    const eye = s.camera.position;
    const shore = p.z - coastZ(p.x) > -34, many = !s.outside || shore || s.winter ? 0 : Math.round(this.count.leaves * Math.min(1, 0.18 + wind * 1.25)), step = Math.min(dt, 0.1), o = this.o;
    this.leaves.visible = s.outside && !shore;
    if (!this.leaves.visible) return;
    for (const [i, l] of this.fall.entries()) {
      const far = Math.hypot(l.x - p.x, l.z - p.z) > 19;
      if (l.y < -500 || far || l.rest > 5) {
        if (i < many) {
          const a = (Math.sin(t * 3.1 + i * 12.9) * 43758.5) % Math.PI * 2, r = 4 + 13 * Math.abs(Math.sin(i * 7.7 + t)); l.x = p.x + Math.cos(a) * r - 5 * wind; l.z = p.z + Math.sin(a) * r;
          l.ground = this.terrain.ground(l.x, l.z); l.y = l.ground + 2 + 5 * Math.abs(Math.sin(i * 3.3 + t * 1.7)); l.rest = 0;
          // Not out of a roof, and not on the water.
          if (riverAt(l.x, l.z).d < 0.3 || pondAt(l.x, l.z) < 0.3 || this.solids.near(l.x, l.z, 0.2).some(q => q.hw > 1.2 && q.hd > 1.2 && Math.abs((l.x - q.x) * q.c - (l.z - q.z) * q.s) < q.hw && Math.abs((l.x - q.x) * q.s + (l.z - q.z) * q.c) < q.hd)) l.y = -1e3;
        } else l.y = -1e3;
      }
      if (l.y > -500) {
        const g = wind * (0.4 + gustAt(l.x, l.z, t));
        if (l.y > l.ground + 0.04) { l.x += (0.25 + 4.6 * g) * step + 0.5 * Math.sin(t * 2.1 + i) * step; l.z -= (0.1 + 1.6 * g) * step - 0.5 * Math.cos(t * 1.7 + i * 2) * step; l.y = Math.max(l.ground + 0.03, l.y - (0.75 + 0.3 * Math.sin(t * 2.6 + i)) * step); l.spin += (2 + 5 * g) * step; }
        // On the ground a gust sends it skipping along again.
        else { l.rest += step; l.y = l.ground + 0.03; if (g > 0.42) { l.x += 2.4 * g * step; l.z -= 0.8 * g * step; l.spin += 6 * g * step; const y = this.terrain.ground(l.x, l.z); if (Math.abs(y - l.ground) < 0.4) l.ground = y; } }
      }
      const flat = l.y <= l.ground + 0.05; o.position.set(l.x, l.y, l.z); o.rotation.set(flat ? 0 : l.spin * 1.3, l.spin, flat ? 0 : Math.sin(l.spin) * 0.8); o.scale.setScalar(Math.hypot(l.x - eye.x, l.y - eye.y, l.z - eye.z) < 3.4 ? 0 : l.s); o.updateMatrix(); this.leaves.setMatrixAt(i, o.matrix);
    }
    this.leaves.instanceMatrix.needsUpdate = true;
  }
  /** For tests: what is showing. */
  get shown() { return { smoke: this.smoke.visible ? this.near.length : 0, flies: this.flies.visible ? this.glades.length : 0, leaves: this.leaves.visible ? this.fall.filter(l => l.y > -500).length : 0, beams: this.beams.visible ? this.shade.length : 0, bow: this.bow.visible }; }
}

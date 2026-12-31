// What moves along the coast: boats at their moorings, sails far out, buoys, gulls, crabs, the volleyball,
// the campfire and the lighthouse's beam. Like the park's wildlife, nothing is worked out beyond where it shows.

import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import { BERTHS, BUOYS, LIGHT, MOLE } from './coast';
import * as K from './coast-kit';
import { wallMaterial } from './flock';
import { playtime, volleyAt } from './motion';
import { SEA_LEVEL } from './plan';
import type { Seaside } from './seaside';
import { coastZ, type Terrain } from './terrain';

const TAU = Math.PI * 2;
interface Gull { hx: number; hz: number; x: number; z: number; y: number; ry: number; up: number; turn: number }

export class Sealife {
  readonly group = new THREE.Group();
  private o = new THREE.Object3D(); private sets = new Map<string, { mesh: THREE.InstancedMesh; range: number }>(); private n = new Map<string, number>();
  private x = 0; private z = 0; private ball = { x: 0, y: 0, z: 0, from: 0, to: 0, u: 0, low: false, was: false };
  private gulls: Gull[]; private crabs: { x: number; z: number; hide: number }[]; private buoys: { x: number; z: number }[] = []; private moored: { name: string; x: number; z: number; ry: number }[];
  private beam: THREE.Mesh; private flames: THREE.Mesh[] = []; private ring: THREE.Mesh;

  constructor(private coast: Seaside, private terrain: Terrain) {
    const set = (name: string, most: number, range: number, f: (b: Builder, lit: Builder) => void, shadow = false) => {
      const b = new Builder(), lit = new Builder(); f(b, lit);
      const mesh = new THREE.InstancedMesh(b.geometry(), wallMaterial, most); mesh.frustumCulled = false; mesh.castShadow = shadow; mesh.receiveShadow = true; mesh.count = 0; mesh.visible = false; mesh.name = name;
      this.sets.set(name, { mesh, range }); this.group.add(mesh);
    };
    const looks = { sail: 3, cruiser: 2, skiff: 2 }, make = { sail: K.yacht, cruiser: K.cruiser, skiff: K.skiff };
    this.moored = BERTHS.map(b => ({ name: b.kind + b.look % looks[b.kind], x: b.x, z: b.z, ry: b.ry }));
    for (const kind of ['sail', 'cruiser', 'skiff'] as const) for (let i = 0; i < looks[kind]; i++) { const name = kind + i, n = this.moored.filter(m => m.name === name).length; if (n) set(name, n, 230, b => make[kind](b, i), true); }
    for (let i = 0; i < 2; i++) set('away' + i, 3, 420, b => K.yacht(b, i * 2, true));
    set('buoy', 24, 150, b => K.buoy(b)); set('mark', 2, 200, (b, lit) => { K.channelMark(b, lit, true); }); set('mark2', 2, 200, (b, lit) => { K.channelMark(b, lit, false); });
    set('gull', 24, 70, b => K.gull(b)); set('gullfly', 24, 150, b => K.gullFlying(b)); set('crab', 9, 22, b => K.crab(b)); set('ball', 1, 60, b => K.ball(b), true);
    for (let x = BUOYS.x0; x <= BUOYS.x1; x += BUOYS.step) this.buoys.push({ x, z: Math.min(coastZ(x) + BUOYS.out, 266) });
    this.gulls = coast.gulls.flatMap((g, i) => Array.from({ length: g.y > 0.6 && i < 4 ? 3 : 1 }, (_, k) => ({ hx: g.x + (k ? Math.sin(k * 2.2 + i) * 1.5 : 0), hz: g.z + (k ? Math.cos(k * 2.2 + i) * 0.9 : 0), x: 0, z: 0, y: 0, ry: g.ry + k * 1.7, up: 0, turn: 0 })));
    for (const g of this.gulls) { g.x = g.hx; g.z = g.hz; }
    this.crabs = coast.crabs.map(c => ({ ...c, hide: 0 }));

    // The beam is a long, faint wedge that brightens towards the lamp.
    const far = 95, wide = 9, g = new THREE.BufferGeometry(), pos: number[] = [], col: number[] = [];
    for (const s of [-1, 1]) for (const [a, b] of [[[0, wide], [0, -wide]], [[wide * 0.45, 0], [-wide * 0.45, 0]]]) { const [x0, y0] = a, [x1, y1] = b; pos.push(0, 0, 0, y0, x0 * 0.5, s * far, y1, x1 * 0.5, s * far); col.push(1, 1, 1, 0, 0, 0, 0, 0, 0); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    this.beam = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xffe2a8, vertexColors: true, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    this.beam.position.set(LIGHT.x, LIGHT.y + 11.3, LIGHT.z); this.beam.visible = false; this.beam.name = 'lighthouse beam'; this.group.add(this.beam);
    for (const f of coast.fires) for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry([0.24, 0.16, 0.11][i], [0.8, 0.95, 0.6][i], 6).translate(0, 0.42, 0), new THREE.MeshBasicMaterial({ color: [0xe8622c, 0xffa23e, 0xffe08a][i] })); m.position.set(f.x + [0, 0.05, -0.04][i], f.y + 0.12, f.z + [0, 0.03, 0.05][i]); m.visible = false; this.flames.push(m); this.group.add(m); }
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.52, 0.62, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf6fbf6, transparent: true, opacity: 0.4, depthWrite: false })); this.ring.visible = false; this.group.add(this.ring);
  }

  private put(name: string, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, s = 1, sx = s) {
    const g = this.sets.get(name)!, i = this.n.get(name) ?? 0;
    if (Math.hypot(x - this.x, z - this.z) > g.range || i >= g.mesh.instanceMatrix.count) return false;
    const o = this.o; o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); o.scale.set(sx, s, s); o.updateMatrix(); g.mesh.setMatrixAt(i, o.matrix); this.n.set(name, i + 1);
    return true;
  }

  update(t: number, dt: number, x: number, z: number, evening: number, wet: boolean, swimmer?: { x: number; z: number; stride: number }) {
    this.x = x; this.z = z; this.n.clear();
    const near = z > 60, sea = (px: number, pz: number) => SEA_LEVEL + 0.05 * Math.sin(t * 0.8 + px * 0.21 + pz * 0.13), day = evening < 0.45;
    if (near) {
      for (const [i, m] of this.moored.entries()) this.put(m.name, m.x + 0.03 * Math.sin(t * 0.5 + i), sea(m.x, m.z), m.z, 0.014 * Math.sin(t * 0.85 + i * 1.3), m.ry + 0.012 * Math.sin(t * 0.33 + i), 0.03 * Math.sin(t * 1.15 + i * 2.1));
      // Sails that cross and recross far beyond the buoys.
      for (let i = 0; i < 5; i++) { const u = t * (0.011 + 0.002 * i) + i * 1.37, ex = -60 + (130 + i * 22) * Math.cos(u), ez = 316 + i * 11 + 14 * Math.sin(u), away = Math.atan2(-Math.sin(u) * (130 + i * 22), 14 * Math.cos(u)); if (!wet) this.put('away' + i % 2, ex, SEA_LEVEL + 0.12 * Math.sin(t * 0.7 + i), ez, 0.03 * Math.sin(t * 0.9 + i), away, 0.14 + 0.04 * Math.sin(t * 0.6 + i), 1.7); }
      for (const [i, b] of this.buoys.entries()) this.put('buoy', b.x, sea(b.x, b.z) + 0.03 * Math.sin(t * 1.6 + i), b.z, 0.12 * Math.sin(t * 1.2 + i), i, 0.12 * Math.cos(t * 1.05 + i * 2));
      const end = MOLE[MOLE.length - 1]; this.put('mark', end[0] - 24, sea(0, 0), 262, 0.06 * Math.sin(t * 0.9), 0.3, 0.05 * Math.sin(t * 0.7)); this.put('mark2', end[0] - 38, sea(8, 0), 262, 0.05 * Math.sin(t * 0.8 + 2), 0.8, 0.06 * Math.sin(t * 0.75 + 1));
      this.birds(t, dt, day, wet);
      if (playtime(evening, wet)) { const c = this.coast.court; volleyAt(t, this.ball); this.put('ball', c.x + this.ball.x, c.y + this.ball.y, c.z + this.ball.z, t * 5, 0, t * 2); }
    }
    for (const [name, g] of this.sets) { const n = this.n.get(name) ?? 0; g.mesh.count = n; g.mesh.visible = n > 0; if (n) g.mesh.instanceMatrix.needsUpdate = true; }
    this.beam.visible = near && evening > 0.35;
    if (this.beam.visible) { this.beam.rotation.y = t * 0.42; (this.beam.material as THREE.MeshBasicMaterial).opacity = 0.24 * Math.min(1, (evening - 0.35) * 2.5); }
    const burning = near && evening > 0.2 && !wet && Math.hypot(this.coast.fires[0].x - x, this.coast.fires[0].z - z) < 120;
    for (const [i, m] of this.flames.entries()) { m.visible = burning; if (burning) { const k = 1 + 0.2 * Math.sin(t * (9 + i * 2.3) + i) + 0.1 * Math.sin(t * 17 + i); m.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); m.rotation.y = t * (i % 2 ? 0.8 : -0.6); } }
    this.ring.visible = !!swimmer;
    if (swimmer) { const u = (t * 0.9) % 1; this.ring.position.set(swimmer.x, sea(swimmer.x, swimmer.z) + 0.05, swimmer.z); this.ring.scale.setScalar(0.8 + u * (1 + swimmer.stride)); (this.ring.material as THREE.MeshBasicMaterial).opacity = 0.42 * (1 - u); }
  }

  private birds(t: number, dt: number, day: boolean, wet: boolean) {
    for (const [i, g] of this.gulls.entries()) {
      if (Math.hypot(g.hx - this.x, g.hz - this.z) > 90) continue;
      const d = Math.hypot(g.x - this.x, g.z - this.z);
      // Too close, and it takes off, sails round in a ring and comes back to where it stood.
      if (g.up <= 0 && d < 3.4) { g.up = 1; g.turn = Math.atan2(g.x - this.x, g.z - this.z); }
      if (g.up > 0) {
        g.up = Math.max(0, g.up - dt / 11); const u = 1 - g.up, a = g.turn + u * TAU, r = 9 * Math.sin(Math.PI * u);
        g.x = g.hx + r * Math.sin(a); g.z = g.hz + r * Math.cos(a); g.y = 6 * Math.sin(Math.PI * u) ** 0.8; g.ry = a + Math.PI / 2 * (u < 0.5 ? 0.6 : 1.4);
        if (g.up <= 0 && Math.hypot(g.hx - this.x, g.hz - this.z) < 4.5) g.up = 1;
        this.put('gullfly', g.x, this.home(g.hx, g.hz) + 0.2 + g.y, g.z, 0, g.ry, 0.25, 1, 0.75 + 0.35 * Math.abs(Math.sin(t * 7 + i)));
      } else {
        const peck = Math.sin(t * 1.3 + i * 2.1) > 0.8 ? 0.55 : 0; this.put('gull', g.x, this.home(g.x, g.z), g.z, peck, g.ry + 0.4 * Math.sin(t * 0.31 + i), 0, 1.15);
      }
    }
    if (day && !wet) {
      for (let i = 0; i < 10; i++) {
        const [cx, cz, r, h] = [[-118, 236, 24, 13], [74, 232, 27, 15], [-14, 214, 21, 12]][i % 3], a = t * (0.13 + 0.012 * (i % 4)) * (i % 2 ? 1 : -1) + i * 1.9, w = i % 2 ? 1 : -1, glide = Math.sin(t * 0.4 + i) > 0.1;
        this.put('gullfly', cx + (r + i) * Math.cos(a), h + 2.5 * Math.sin(t * 0.33 + i * 1.7), cz + (r + i) * 0.7 * Math.sin(a), 0, Math.atan2(-Math.sin(a) * w, 0.7 * Math.cos(a) * w), -0.28 * w, 1.25, 1.25 * (glide ? 1 : 0.72 + 0.4 * Math.abs(Math.sin(t * 6 + i))));
      }
      for (const [i, c] of this.crabs.entries()) {
        const px = c.x + 1.4 * Math.sin(t * 0.32 + i * 2) + 0.3 * Math.sin(t * 1.9 + i), d = Math.hypot(px - this.x, c.z - this.z); if (d > 22) continue;
        c.hide += ((d < 2.2 ? 1 : 0) - c.hide) * Math.min(1, dt * 5); if (c.hide < 0.95) this.put('crab', px, this.terrain.ground(px, c.z) - 0.16 * c.hide, c.z, 0, 0.3 * Math.sin(i * 3), 0);
      }
    }
  }
  private home(x: number, z: number) { return this.terrain.ground(x, z); }
}

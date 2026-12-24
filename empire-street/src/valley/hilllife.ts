// What lives and moves on the mountain: deer, goats and rabbits that graze and slip away when somebody
// comes close, an owl, butterflies, fireflies after dark, chimney smoke, the camp fire and the waterfalls.
// As in the park and on the beach, nothing is worked out beyond where it can be made out.

import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import { Waterfalls, fallDistance } from './falls';
import { wallMaterial } from './flock';
import { riverAt, type Network } from './network';
import * as P from './park-kit';
import type { Solids } from './solids';
import type { Terrain } from './terrain';
import { GLADE, GREEN } from './upland';
import * as K from './upland-kit';
import type { Graze, Uplands } from './uplands';

const TAU = Math.PI * 2;
interface Beast { herd: Graze; x: number; z: number; ry: number; tx: number; tz: number; wait: number; fled: number; look: number; stride: number }
const SHY = { deer: 9, goat: 2.4, rabbit: 4.5 }, WALK = { deer: 0.7, goat: 0.55, rabbit: 1.1 }, RUN = { deer: 5.6, goat: 2.4, rabbit: 4.4 };

export class Hilllife {
  readonly group = new THREE.Group();
  readonly beasts: Beast[] = []; readonly falls = new Waterfalls();
  private o = new THREE.Object3D(); private sets = new Map<string, { mesh: THREE.InstancedMesh; range: number }>(); private n = new Map<string, number>();
  private flames: THREE.Mesh[] = []; private flies: THREE.Points; private smoke: THREE.Points; private x = 0; private z = 0;

  constructor(private up: Uplands, private terrain: Terrain, private net: Network, private solids: Solids) {
    const set = (name: string, most: number, range: number, f: (b: Builder) => void, shadow = true) => {
      const b = new Builder(); f(b);
      const mesh = new THREE.InstancedMesh(b.geometry(), wallMaterial, most); mesh.frustumCulled = false; mesh.castShadow = shadow; mesh.receiveShadow = true; mesh.count = 0; mesh.visible = false; mesh.name = name;
      this.sets.set(name, { mesh, range }); this.group.add(mesh);
    };
    for (const [i, down] of [false, true].entries()) { set('deer' + i, 8, 95, b => K.deer(b, down, false)); set('stag' + i, 4, 95, b => K.deer(b, down, true)); for (const [k, c] of [0xe9dfca, 0x9a7a5c].entries()) set(`goat${k}${i}`, 7, 80, b => K.goat(b, down, c)); }
    set('rabbit', 10, 42, b => K.rabbit(b)); set('owl', 2, 50, b => K.owl(b)); for (const [i, c] of [0xe8a24c, 0xf0e6d2, 0x9a8ec4].entries()) set('fly' + i, 8, 26, b => P.butterfly(b, c), false);
    for (const [k, h] of up.herds.entries()) for (let i = 0; i < h.n; i++) { const a = i * TAU / h.n + k, q = this.spot(h, a, 0.55) ?? h; this.beasts.push({ herd: h, x: q.x, z: q.z, ry: a, tx: q.x, tz: q.z, wait: 2 + i * 3, fled: 0, look: 0, stride: i }); }
    for (const f of up.fires) for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry([0.24, 0.16, 0.11][i], [0.8, 0.95, 0.6][i], 6).translate(0, 0.42, 0), new THREE.MeshBasicMaterial({ color: [0xe8622c, 0xffa23e, 0xffe08a][i] })); m.position.set(f.x + [0, 0.05, -0.04][i], f.y + 0.12, f.z + [0, 0.03, 0.05][i]); m.visible = false; this.flames.push(m); this.group.add(m); }
    const dot = (inner: string, outer: string) => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d')!, r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, inner); r.addColorStop(0.35, outer); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); };
    const points = (n: number, m: THREE.PointsMaterialParameters, name: string) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ transparent: true, depthWrite: false, ...m })); p.frustumCulled = false; p.visible = false; p.name = name; p.renderOrder = 3; this.group.add(p); return p; };
    this.flies = points(46, { color: 0xf3f08a, size: 0.24, map: dot('rgba(255,255,255,1)', 'rgba(255,255,255,.5)'), blending: THREE.AdditiveBlending }, 'fireflies');
    this.smoke = points(9 * (up.smoke.length + up.fires.length), { color: 0xd9d6cf, size: 1.5, opacity: 0.22, map: dot('rgba(255,255,255,.7)', 'rgba(255,255,255,.35)') }, 'smoke');
    this.group.add(this.falls.group);
  }
  /** Can an animal stand here: on dry open ground, off the roads, and not inside a trunk? */
  private open(x: number, z: number) { const hit = this.net.query(x, z); return (!hit || hit.d > 1.3) && riverAt(x, z).d > 1.4 && !this.solids.near(x, z, 0.6).some(o => { const dx = x - o.x, dz = z - o.z; return Math.abs(dx * o.c - dz * o.s) < o.hw + 0.5 && Math.abs(dx * o.s + dz * o.c) < o.hd + 0.5; }); }
  private spot(h: Graze, a: number, k: number) { for (let i = 0; i < 9; i++) { const b = a + i * 0.7, x = h.x + Math.sin(b) * h.r * k, z = h.z + Math.cos(b) * h.r * k; if (this.open(x, z)) return { x, z }; } return undefined; }
  private put(name: string, x: number, y: number, z: number, rx: number, ry: number, rz = 0, s = 1, sx = s) {
    const g = this.sets.get(name)!, i = this.n.get(name) ?? 0; if (Math.hypot(x - this.x, z - this.z) > g.range || i >= g.mesh.instanceMatrix.count) return;
    const o = this.o; o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); o.scale.set(sx, s, s); o.updateMatrix(); g.mesh.setMatrixAt(i, o.matrix); this.n.set(name, i + 1);
  }

  update(t: number, dt: number, x: number, z: number, night: number, wet: boolean) {
    const near = z < -70; this.group.visible = near; if (!near) return;
    this.x = x; this.z = z; this.n.clear(); this.falls.update(t, x, z, night, wet);
    for (const [i, b] of this.beasts.entries()) this.graze(b, i, t, dt);
    for (const o of this.up.owls) this.put('owl', o.x, o.y, o.z, 0, o.ry + (night > 0.4 ? 1.1 * Math.sin(t * 0.4) : 0));
    if (night < 0.3 && !wet) for (let i = 0; i < 14; i++) { const h = i % 2 ? GLADE : GREEN, a = t * (0.2 + 0.03 * (i % 4)) + i * 2.1, r = 3 + (i % 5) * 1.5, px = h.x + r * Math.cos(a) + Math.sin(t * 0.9 + i), pz = h.z + r * 0.7 * Math.sin(a * 1.3); if (Math.hypot(px - x, pz - z) < 26) this.put('fly' + i % 3, px, this.terrain.ground(px, pz) + 0.7 + 0.4 * Math.sin(t * 1.7 + i), pz, 0, a + 2, 0, 1, 0.35 + 0.75 * Math.abs(Math.sin(t * 9 + i))); }
    for (const [name, g] of this.sets) { const n = this.n.get(name) ?? 0; g.mesh.count = n; g.mesh.visible = n > 0; if (n) g.mesh.instanceMatrix.needsUpdate = true; }

    const fire = this.up.fires[0], burning = !!fire && night > 0.2 && !wet && Math.hypot(fire.x - x, fire.z - z) < 120;
    for (const [i, m] of this.flames.entries()) { m.visible = burning; if (burning) { const k = 1 + 0.2 * Math.sin(t * (9 + i * 2.3) + i) + 0.1 * Math.sin(t * 17 + i); m.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); m.rotation.y = t * (i % 2 ? 0.8 : -0.6); } }
    this.flies.visible = night > 0.45 && !wet && Math.hypot(GLADE.x - x, GLADE.z - z) < 60;
    if (this.flies.visible) {
      const p = this.flies.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { const a = i * 2.4 + t * 0.07 * (i % 2 ? 1 : -1), r = 3 + (i * 0.618 % 1) * 13, px = GLADE.x + Math.sin(a) * r + Math.sin(t * 0.5 + i), pz = GLADE.z + Math.cos(a) * r + Math.cos(t * 0.41 + i * 2), lit = Math.sin(t * 1.2 + i * 1.9) > -0.2; p.setXYZ(i, px, lit ? 16.6 + (i % 7) * 0.32 + 0.3 * Math.sin(t * 0.8 + i) : -50, pz); }
      p.needsUpdate = true; (this.flies.material as THREE.PointsMaterial).opacity = Math.min(1, (night - 0.45) * 3);
    }
    const all = [...this.up.smoke, ...(burning ? this.up.fires.map(f => ({ x: f.x, y: f.y + 1.2, z: f.z })) : [])], q = this.smoke.geometry.getAttribute('position') as THREE.BufferAttribute;
    this.smoke.visible = all.some(s => Math.hypot(s.x - x, s.z - z) < 130);
    if (this.smoke.visible) { for (let i = 0; i < q.count; i++) { const s = all[Math.floor(i / 9)], k = (t * 0.075 + (i % 9) / 9) % 1; if (s) q.setXYZ(i, s.x + k * k * 3.4 + 0.2 * Math.sin(t * 0.8 + i) * k, s.y + k * 4.6, s.z - k * 0.8); else q.setXYZ(i, 0, -60, 0); } q.needsUpdate = true; }
  }

  private graze(b: Beast, i: number, t: number, dt: number) {
    const h = b.herd, far = Math.hypot(h.x - this.x, h.z - this.z); if (far > 100) return;
    const d = Math.hypot(b.x - this.x, b.z - this.z), step = Math.min(dt, 0.1);
    if (d < SHY[h.kind]) { b.fled = 1.6; const away = Math.atan2(b.x - this.x, b.z - this.z); for (const o of [0, 0.7, -0.7, 1.4, -1.4]) { const x = b.x + Math.sin(away + o) * 5, z = b.z + Math.cos(away + o) * 5; if (this.open(x, z)) { b.tx = x; b.tz = z; break; } } }
    b.fled = Math.max(0, b.fled - step); b.wait -= step;
    if (b.wait < 0 && !b.fled) { b.wait = 5 + 7 * ((Math.sin(t * 13 + i * 7) + 1) / 2); const q = this.spot(h, t * 3 + i * 2.4, 0.3 + 0.65 * ((Math.sin(t * 7 + i) + 1) / 2)); if (q) { b.tx = q.x; b.tz = q.z; } }
    const dx = b.tx - b.x, dz = b.tz - b.z, l = Math.hypot(dx, dz), going = l > 0.15; let moved = 0;
    if (going) {
      const v = (b.fled ? RUN : WALK)[h.kind] * step, k = Math.min(1, v / l), nx = b.x + dx * k, nz = b.z + dz * k;
      if (this.open(nx, nz)) { b.x = nx; b.z = nz; moved = v; } else { b.tx = b.x; b.tz = b.z; }
      const want = Math.atan2(dx, dz); b.ry += Math.atan2(Math.sin(want - b.ry), Math.cos(want - b.ry)) * Math.min(1, step * (b.fled ? 12 : 4));
    }
    b.stride += moved; b.look += ((d < SHY[h.kind] * 2.2 ? 1 : 0) - b.look) * Math.min(1, step * 6);
    const y = this.terrain.landHeight(b.x, b.z), sx = Math.sin(b.ry), sz = Math.cos(b.ry), tilt = -Math.atan((this.terrain.landHeight(b.x + sx * 0.5, b.z + sz * 0.5) - this.terrain.landHeight(b.x - sx * 0.5, b.z - sz * 0.5)));
    // The head goes down to graze, and comes up when it walks or hears somebody.
    const down = !going && b.look < 0.4 && Math.sin(t * 0.45 + i * 1.9) > -0.35 ? 1 : 0;
    if (h.kind === 'rabbit') this.put('rabbit', b.x, y + Math.abs(Math.sin(b.stride * 4.5)) * (going ? 0.16 : 0), b.z, tilt, b.ry, 0, 1.15);
    else if (h.kind === 'deer') this.put((i % 3 === 0 ? 'stag' : 'deer') + down, b.x, y - 0.04 + (b.fled && going ? 0.28 * Math.abs(Math.sin(b.stride * 1.3)) : 0.02 * Math.abs(Math.sin(b.stride * 3))), b.z, tilt * 0.7, b.ry, 0, i % 3 === 0 ? 1.08 : i % 3 === 1 ? 0.94 : 0.72);
    else this.put(`goat${i % 2}${down}`, b.x, y - 0.03 + 0.03 * Math.abs(Math.sin(b.stride * 5)), b.z, tilt * 0.7, b.ry, 0, i % 4 === 3 ? 0.66 : 1);
  }
  /** How loudly the falls are heard, from 0 to 1. */
  roar() { return Math.max(0, 1 - Math.max(0, fallDistance(this.x, this.z) - 8) / 58); }
}

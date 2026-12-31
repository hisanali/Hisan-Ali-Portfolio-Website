// Everything in the park and along the river that moves by itself: ducks, swans, butterflies, robins,
// birds overhead, boats at their moorings, the rowing boat, the swings, the see-saw and a kite.
// Nothing is drawn, or worked out, beyond the distance at which it can be made out.

import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import { wallMaterial } from './flock';
import { stir } from './stir';
import * as K from './park-kit';
import type { Moving } from './park';
import { POND, ROSES, bankAt, pondAt } from './parkland';
import { riverAt } from './network';
import type { Terrain } from './terrain';
import { kiteAt, playtime, rowing, seesawTilt, swingAngle, type Spot, oars, OARLOCK } from './motion';

const TAU = Math.PI * 2;
interface Floater { home: { x: number; z: number; level: number }; r: number; a: number; pace: number; swan: boolean; tint: number }
interface Hopper { x: number; z: number; hx: number; hz: number; up: number; turn: number; wait: number }

export class Wildlife {
  private paddling = 0; private turn = 0;
  readonly group = new THREE.Group();
  private o = new THREE.Object3D(); private sets = new Map<string, { mesh: THREE.InstancedMesh; range: number }>(); private n = new Map<string, number>();
  private floaters: Floater[] = []; private robins: Hopper[] = []; private flowers: { x: number; z: number; r: number }[] = [];
  private line: THREE.Mesh; private boat: Spot = { x: 0, y: 0, z: 0, ry: 0 }; private tip = { x: 0, y: 0, z: 0 };
  /** The swing the player is sitting on, which goes on moving after everybody has left. */
  taken = -1;

  constructor(private moving: Moving, private terrain: Terrain) {
    const set = (name: string, most: number, range: number, f: (b: Builder) => void, shadow = false) => {
      const b = new Builder(); f(b);
      const mesh = new THREE.InstancedMesh(b.geometry(), wallMaterial, most); mesh.frustumCulled = false; mesh.castShadow = shadow; mesh.receiveShadow = true; mesh.count = 0; mesh.name = name;
      this.sets.set(name, { mesh, range }); this.group.add(mesh);
    };
    set('duck', 9, 48, b => K.duck(b, 0x8d7a62, 0x3f6b55)); set('duck2', 9, 48, b => K.duck(b, 0xb39a78, 0x8a6f52)); set('swan', 4, 70, b => K.swan(b));
    for (const [i, c] of [0xe8a24c, 0xf0e6d2, 0x7fa6c4].entries()) set('fly' + i, 10, 26, b => K.butterfly(b, c));
    set('robin', 6, 34, b => K.robin(b)); set('bird', 9, 150, b => K.bird(b));
    moving.boats.forEach((m, i) => set('boat' + i, 1, 90, b => K.rowboat(b, m.tint), true));
    set('rowed', 1, 80, b => K.rowboat(b, 0x5f8d97, false), true); set('oar', 2, 60, b => K.oar(b));
    set('swing', 2, 70, b => K.swingSeat(b), true); set('seesaw', 1, 70, b => K.seesawPlank(b), true); set('kite', 1, 110, b => K.kite(b, 0xb24d3e));
    this.line = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 3).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: 0xf4efe2 })); this.line.visible = false; this.group.add(this.line);
    // Three ducks and a pair of swans on the pond; families of ducks up and down the river.
    const pond = { x: POND.x + 1, z: POND.z - 0.5, level: POND.level };
    for (let i = 0; i < 4; i++) this.floaters.push({ home: pond, r: 1.4 + i * 0.35, a: i * 0.55, pace: 0.05, swan: false, tint: i % 2 });
    for (let i = 0; i < 2; i++) this.floaters.push({ home: pond, r: 6.1 + i * 0.5, a: 3.4 + i * 0.16, pace: 0.035, swan: true, tint: 0 });
    for (const [k, z] of [-50, -8, 63, 122].entries()) {
      const a = bankAt(z, 1), b = bankAt(z, -1), home = { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, level: a.level };
      for (let i = 0; i < 3; i++) this.floaters.push({ home, r: 1.5 + i * 0.3, a: k + i * 0.42, pace: k % 2 ? 0.06 : -0.06, swan: false, tint: i ? 1 : 0 });
    }
    for (const [x, z] of [[-3, -13], [3, 4.5], [9, -6], [-9, -2], [-16.4, -52], [5, -57]]) this.robins.push({ x, z, hx: x, hz: z, up: 0, turn: x, wait: Math.abs(x) % 3 });
    for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { const a = (i + 0.3 + k * 0.2) * Math.PI / 2; this.flowers.push({ x: ROSES.x + Math.sin(a) * (4 + k * 0.8), z: ROSES.z + Math.cos(a) * (4 + k * 0.8), r: 0.7 + k * 0.3 }); }
    for (const [x, z] of [[-9, 6], [9.5, -11], [16, -38], [-6, -46], [-28, 20], [-29, -16]]) this.flowers.push({ x, z, r: 1.4 });
  }

  private put(name: string, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, s = 1, sx = s) {
    const g = this.sets.get(name)!, d = Math.hypot(x - this.x, z - this.z), i = this.n.get(name) ?? 0;
    if (d > g.range || i >= g.mesh.instanceMatrix.count) return false;
    const o = this.o; o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); o.scale.set(sx, s, s); o.updateMatrix(); g.mesh.setMatrixAt(i, o.matrix); this.n.set(name, i + 1);
    return true;
  }
  private x = 0; private z = 0;

  private oar = { pull: 0, yaw: 0, dip: 0 };
  update(t: number, dt: number, x: number, z: number, evening: number, wet: boolean) {
    this.x = x; this.z = z; this.n.clear();
    const games = playtime(evening, wet), { moving: m } = this;
    for (const [i, b] of m.boats.entries()) this.put('boat' + i, b.x, b.y + 0.02 * Math.sin(t * 1.1 + i * 2), b.z, 0.012 * Math.sin(t * 0.9 + i), b.ry + 0.03 * Math.sin(t * 0.4 + i), 0.03 * Math.sin(t * 1.3 + i));
    if (games) {
      const b = rowing(t, this.boat), o = oars(t, this.oar), c = Math.cos(b.ry), q = Math.sin(b.ry);
      if (this.put('rowed', b.x, b.y, b.z, 0, b.ry, 0.02 * Math.sin(t * 1.7)))
        for (const s of [-1, 1]) this.put('oar', b.x + OARLOCK.x * s * c + OARLOCK.z * q, b.y + OARLOCK.y, b.z - OARLOCK.x * s * q + OARLOCK.z * c, 0, b.ry + (s < 0 ? Math.PI : 0) + s * o.yaw, -o.dip);
    }
    for (const [i, w] of m.swings.entries()) this.put('swing', w.x, w.y, w.z, games || this.taken === i ? swingAngle(t, i) : 0.02 * Math.sin(t + i), w.ry);
    if (m.seesaw) this.put('seesaw', m.seesaw.x, m.seesaw.y, m.seesaw.z, games ? -seesawTilt(t) : -0.19, m.seesaw.ry);
    this.line.visible = false;
    if (m.kite && games) {
      const c = Math.cos(-0.7), s = Math.sin(-0.7), hand = { x: m.kite.x + 0.24 * s, y: m.kite.y + 0.78, z: m.kite.z + 0.24 * c }, p = kiteAt(t, hand, this.tip);
      if (this.put('kite', p.x, p.y, p.z, -0.5, Math.atan2(hand.x - p.x, hand.z - p.z), 0.25 * Math.sin(t * 0.8), 1.25)) {
        const v = new THREE.Vector3(p.x - hand.x, p.y - 0.2 - hand.y, p.z - hand.z), l = v.length();
        this.line.visible = true; this.line.position.set(hand.x, hand.y, hand.z); this.line.scale.set(1, l, 1); this.line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.divideScalar(l));
      }
    }
    // One of the birds nearby at a time leaves a ring on the water.
    const paddle = (this.paddling += dt) > 0.4; if (paddle) { this.paddling = 0; this.turn++; }
    for (const [i, f] of this.floaters.entries()) {
      if (Math.hypot(f.home.x - x, f.home.z - z) > 90) continue;
      const a = f.a + t * f.pace * (f.swan ? 1 : 1.4) + 0.15 * Math.sin(t * 0.21 + i), long = f.home.level === POND.level ? 0.62 : 1.5;
      const px = f.home.x + f.r * Math.cos(a), pz = f.home.z + f.r * long * Math.sin(a);
      if ((f.home.level === POND.level ? pondAt(px, pz) : riverAt(px, pz).d) > -0.4) continue;
      if (paddle && (i + this.turn) % 3 === 0 && Math.hypot(px - x, pz - z) < 32) stir(px, pz, f.swan ? 0.45 : 0.3);
      const w = Math.sign(f.pace), dip = !f.swan && Math.sin(t * 0.37 + i * 2.3) > 0.93 ? 1.1 : 0;
      this.put(f.swan ? 'swan' : f.tint ? 'duck2' : 'duck', px, (f.home.level === POND.level ? f.home.level : riverAt(px, pz).level) + 0.012 * Math.sin(t * 2 + i), pz, dip, Math.atan2(-Math.sin(a) * w, long * Math.cos(a) * w), 0);
    }
    const day = evening < 0.45 && !wet;
    if (day) for (const [i, f] of this.flowers.entries()) {
      if (Math.hypot(f.x - x, f.z - z) > 26) continue;
      const u = t * 0.55 + i * 1.7, px = f.x + f.r * Math.sin(u) * Math.cos(u * 0.37), pz = f.z + f.r * Math.sin(u * 0.83 + 1), flap = Math.abs(Math.sin(t * 11 + i * 2));
      this.put('fly' + i % 3, px, this.terrain.ground(px, pz) + 0.85 + 0.3 * Math.sin(u * 1.9), pz, -0.2, u * 0.9, 0.2 * Math.sin(u * 3), 1, 0.25 + 0.75 * flap);
    }
    if (day) for (let i = 0; i < 9; i++) { const g = i < 5 ? 0 : 1, a = t * (g ? -0.07 : 0.09) + i * 0.13, r = (g ? 30 : 22) + (i % 3) * 1.6, cx = g ? -30 : 12; this.put('bird', cx + r * Math.cos(a), 24 + g * 6 + 1.2 * Math.sin(t * 0.5 + i), (g ? 60 : -20) + r * Math.sin(a), 0, Math.atan2(-Math.sin(a), Math.cos(a)) + (g ? Math.PI : 0), 0.25 * (g ? -1 : 1), 1, 1 - 0.35 * Math.max(0, Math.sin(t * 7 + i)) * (Math.sin(t * 0.4 + i) > 0 ? 1 : 0)); }
    if (day) for (const [i, r] of this.robins.entries()) {
      if (Math.hypot(r.hx - x, r.hz - z) > 40) continue;
      // They let you come close, but not too close.
      const near = Math.hypot(r.x - x, r.z - z); r.wait -= dt;
      if (near < 2.4 && r.up <= 0) { r.up = 1; r.turn = Math.atan2(r.x - x, r.z - z); }
      if (r.up > 0) { r.up = Math.max(0, r.up - dt * 0.6); r.x += Math.sin(r.turn) * dt * 3.4; r.z += Math.cos(r.turn) * dt * 3.4; }
      else if (r.wait < 0) { r.wait = 0.5 + Math.random() * 2.6; const home = Math.hypot(r.x - r.hx, r.z - r.hz) > 2.4; r.turn = home ? Math.atan2(r.hx - r.x, r.hz - r.z) : Math.random() * TAU; r.x += Math.sin(r.turn) * 0.16; r.z += Math.cos(r.turn) * 0.16; }
      const peck = r.up <= 0 && Math.sin(t * 5 + i * 2) > 0.75 ? 0.7 : 0;
      this.put('robin', r.x, this.terrain.ground(r.x, r.z) + 1.5 * Math.sin(Math.PI * r.up), r.z, peck, r.turn, 0, 1, r.up > 0 ? 1.7 + 0.8 * Math.sin(t * 40) : 1);
    }
    for (const [name, g] of this.sets) { const n = this.n.get(name) ?? 0; g.mesh.count = n; g.mesh.visible = n > 0; if (n) g.mesh.instanceMatrix.needsUpdate = true; }
  }
}

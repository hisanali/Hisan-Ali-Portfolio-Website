// Wheels that turn, and a body that rides on springs above them. Every vehicle is made in one piece; here the
// wheels its makers marked are taken out of it and hung on hubs of their own. The points stay shared.

import * as THREE from 'three';
import type { WheelPart } from '../gfx/builder';
import { underCar } from '../gfx/car-shadow';

interface Axle { z: number; r: number; hub: THREE.Group[] }
interface Taken { body: THREE.BufferGeometry; wheels: { x: number; z: number; r: number; geo: THREE.BufferGeometry }[] }
const known = new WeakMap<THREE.BufferGeometry, Map<boolean | 'front', Taken | null>>();

function part(geo: THREE.BufferGeometry, index: number[]) { const g = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(geo.attributes)) g.setAttribute(k, a); g.setIndex(index); return g; }

/** The makers of a vehicle say which pieces are its wheels. Nothing else ever turns with them. */
function take(geo: THREE.BufferGeometry, apart: boolean | 'front') {
  let ways = known.get(geo); if (!ways) known.set(geo, ways = new Map()); const was = ways.get(apart); if (was !== undefined) return was;
  const marks = geo.userData.wheels as WheelPart[] | undefined, ix = geo.index; if (!marks?.length || !ix) { ways.set(apart, null); return null; }
  const body: number[] = [], own: { x: number; z: number; r: number; list: number[] }[] = [], cuts = [...marks].sort((a, b) => a.from - b.from); let at = 0;
  for (const m of cuts) {
    while (at < m.from) body.push(ix.getX(at++));
    // Wheels that only roll share an axle; one that also steers has its own hub to turn about.
    const x = apart === true || apart && m.z > 0.3 ? m.x : 0; let w = own.find(q => q.z === m.z && q.x === x); if (!w) own.push(w = { x, z: m.z, r: m.r, list: [] });
    while (at < m.to) w.list.push(ix.getX(at++));
  }
  while (at < ix.count) body.push(ix.getX(at++));
  const taken: Taken = { body: part(geo, body), wheels: own.map(w => ({ x: w.x, z: w.z, r: w.r, geo: part(geo, w.list) })) }; taken.body.userData.lamps = geo.userData.lamps; ways.set(apart, taken); return taken;
}

export class Rolling {
  private axles: Axle[] = []; private under = new THREE.Group(); private turned = 0;
  private nod = 0; private nodding = 0; private bank = 0; private banking = 0; private was = 0; private heading = NaN; private lean = new THREE.Quaternion(); private angles = new THREE.Euler();
  /** How far the body has tipped on its springs: nose up, and left side up. */
  get pitch() { return this.nod; } get roll() { return this.bank; }

  /** Where the front wheels were last pointed. */
  get aim() { return this.axles.find(a => a.z > 0.3)?.hub[0]?.rotation.y ?? 0; }
  /** `apart` hangs the left and right wheels separately, so that the front ones can steer. */
  constructor(private mesh: THREE.Mesh, private apart: boolean | 'front' = false) {
    const got = take(mesh.geometry, apart); if (!got) return;
    mesh.geometry = got.body; this.under.name = 'wheels'; mesh.add(this.under);
    for (const w of got.wheels) {
      const hub = new THREE.Group(), m = new THREE.Mesh(w.geo, mesh.material); m.position.set(-w.x, -w.r, -w.z); m.castShadow = true; m.receiveShadow = true;
      hub.rotation.order = 'YXZ'; hub.position.set(w.x, w.r, w.z);
      hub.add(m); this.under.add(hub); let a = this.axles.find(q => q.z === w.z); if (!a) this.axles.push(a = { z: w.z, r: w.r, hub: [] }); a.hub.push(hub);
    }
    // The dark on the road beneath it stays flat on the road with the wheels.
    if (this.axles.length === 0) return; const old = mesh.getObjectByName('car-ground-shadow'); if (old) mesh.remove(old);
    got.body.computeBoundingBox(); const box = got.body.boundingBox!, z = this.axles.map(a => a.z), wide = Math.min(box.max.x, Math.max(...got.wheels.map(w => Math.abs(w.x))) + 0.16);
    if (wide > 0.5) { const dark = underCar(wide, (box.max.z - box.min.z) / 2 - 0.08, Math.max(...z), Math.min(...z)); this.under.add(dark); }
  }

  /** The body of the vehicle was made anew, with the same wheels. */
  recast(geo: THREE.BufferGeometry) { this.mesh.geometry = take(geo, this.apart)?.body ?? geo; }

  /** `far` is how much road went by, `v` how fast that is, and `steer` where the front wheels point. */
  turn(far: number, steer = 0) { this.turned += far; for (const a of this.axles) for (const h of a.hub) h.rotation.set(this.turned / a.r % (Math.PI * 2), this.apart && a.z > 0.3 ? steer : 0, 0); }

  /** The body squats as it pulls away, dips as it brakes and leans out of a bend; then the springs bring it back. */
  spring(dt: number, v: number, rot: number) {
    if (Number.isNaN(this.heading) || dt <= 0) { this.heading = rot; this.was = v; return; }
    const step = Math.min(dt, 0.05), pull = THREE.MathUtils.clamp((v - this.was) / dt, -14, 14), yaw = THREE.MathUtils.clamp(Math.atan2(Math.sin(rot - this.heading), Math.cos(rot - this.heading)) / dt, -3, 3); this.was = v; this.heading = rot;
    this.nodding += (THREE.MathUtils.clamp(pull * 0.0032, -0.032, 0.026) - this.nod) * 95 * step; this.nodding *= Math.exp(-step * 11); this.nod += this.nodding * step;
    this.banking += (THREE.MathUtils.clamp(v * yaw * 0.0026, -0.036, 0.036) - this.bank) * 80 * step; this.banking *= Math.exp(-step * 10); this.bank += this.banking * step;
    if (Math.abs(this.nod) + Math.abs(this.bank) + Math.abs(this.nodding) + Math.abs(this.banking) < 1e-5) this.nod = this.bank = this.nodding = this.banking = 0;
  }
  /** Tip the body, once the mesh stands where it should. The wheels stay on the road. */
  tip() { if (!this.axles.length) return; this.lean.setFromEuler(this.angles.set(-this.nod, 0, this.bank)); this.mesh.quaternion.multiply(this.lean); this.under.quaternion.copy(this.lean).invert(); }

  private px = NaN; private pz = 0; private yaw = 0; private point = 0;
  /** Turn the wheels by however far the mesh was moved since the last time, and point them where it bends. */
  follow() {
    const p = this.mesh.position, rot = this.mesh.rotation.y, dx = p.x - this.px, dz = p.z - this.pz, bend = Math.atan2(Math.sin(rot - this.yaw), Math.cos(rot - this.yaw)), fresh = !(Math.hypot(dx, dz) < 2);
    this.px = p.x; this.pz = p.z; this.yaw = rot; if (fresh || !this.axles.length) return;
    const far = dx * Math.sin(rot) + dz * Math.cos(rot); if (Math.abs(far) < 0.002) return;
    const apart = Math.abs(this.axles[this.axles.length - 1].z - this.axles[0].z);
    this.point += (THREE.MathUtils.clamp(Math.atan(apart * bend / far), -0.6, 0.6) - this.point) * Math.min(1, Math.abs(far) * 2.5); this.turn(far, this.point);
  }
}

const owned = new WeakMap<THREE.Mesh, Rolling>();
/** Give a vehicle another body, whether or not its wheels have been taken out yet. */
export function recast(mesh: THREE.Mesh, geo: THREE.BufferGeometry) { const r = owned.get(mesh); if (r) r.recast(geo); else mesh.geometry = geo; }
/** The wheels of a vehicle that changes hands, from a shop's yard to the road and back: taken apart once. A scooter's fork is part of its body, so its front wheel only rolls. */
export function rollingOf(mesh: THREE.Mesh) { let r = owned.get(mesh); if (!r) owned.set(mesh, r = new Rolling(mesh, mesh.userData.lampKind === 'scooter' ? false : 'front')); return r; }

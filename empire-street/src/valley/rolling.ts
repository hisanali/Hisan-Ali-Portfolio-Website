// Wheels that turn, and a body that rides on springs above them. Every vehicle is made in one piece; here its
// wheels are found by the tyres that touch the ground, and hung on axles of their own. The points stay shared.

import * as THREE from 'three';

interface Axle { z: number; r: number; hub: THREE.Group[] }
const known = new WeakMap<THREE.BufferGeometry, { body: THREE.BufferGeometry; wheels: { z: number; r: number; side: number; geo: THREE.BufferGeometry }[] } | null>();

function part(geo: THREE.BufferGeometry, index: number[]) { const g = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(geo.attributes)) g.setAttribute(k, a); g.setIndex(index); return g; }

function take(geo: THREE.BufferGeometry, apart: boolean | 'front') {
  const was = known.get(geo); if (was !== undefined) return was;
  const p = geo.getAttribute('position'), tone = geo.getAttribute('color'), ix = geo.index; known.set(geo, null); if (!ix) return null;
  // Every point that rests on the ground belongs to a tyre.
  const low: number[] = []; for (let i = 0; i < p.count; i++) if (p.getY(i) < 0.03 && p.getY(i) > -0.03 && Math.abs(p.getX(i)) > 0.3) low.push(p.getZ(i));
  low.sort((a, b) => a - b); const axles: { z: number; r: number; x0: number; x1: number }[] = [];
  for (let i = 0; i < low.length;) { let j = i; while (j + 1 < low.length && low[j + 1] - low[j] < 0.12) j++; if (low[j] - low[i] < 0.4) axles.push({ z: (low[i] + low[j]) / 2, r: 0, x0: 9, x1: 0 }); i = j + 1; }
  if (axles.length < 2) return null;
  for (const a of axles) {
    // The tyre's own points stand on one circle that touches the ground: find how big it is.
    const votes = new Map<number, number>(); for (let i = 0; i < p.count; i++) { const y = p.getY(i), dz = p.getZ(i) - a.z, x = Math.abs(p.getX(i)); if (x < 0.3 || y < 0.05 || Math.abs(dz) < 0.05 || Math.abs(dz) > 0.6) continue; const r = (y * y + dz * dz) / (2 * y); if (r > 0.18 && r < 0.62) { const k = Math.round(r * 200); votes.set(k, (votes.get(k) ?? 0) + 1); } }
    let best = 0; for (const [k, n] of votes) { const all = n + (votes.get(k - 1) ?? 0) + (votes.get(k + 1) ?? 0); if (all > best) { best = all; a.r = k / 200; } }
    if (best < 16) return null;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), dz = p.getZ(i) - a.z; if (y < 0.03 && Math.abs(dz) < 0.2) { const x = Math.abs(p.getX(i)); if (x < 0.3) continue; a.x0 = Math.min(a.x0, x); a.x1 = Math.max(a.x1, x); } }
  }
  // Only the tyre itself reaches the rim of its circle: paint or chrome out there is mudguard, and stays.
  const body: number[] = [], own = axles.map(() => [[], []] as number[][]);
  for (let f = 0; f < ix.count; f += 3) {
    let to: number[] = body;
    for (let n = 0; n < axles.length && to === body; n++) {
      const a = axles[n]; let all = true, side = 0;
      for (let k = 0; k < 3 && all; k++) { const v = ix.getX(f + k), x = p.getX(v), at = Math.abs(x); side = x > 0 ? 1 : 0; if (at < a.x0 - 0.02 || at > a.x1 + 0.09 || Math.hypot(p.getY(v) - a.r, p.getZ(v) - a.z) > (tone && tone.getX(v) + tone.getY(v) + tone.getZ(v) < 0.12 ? a.r + 0.045 : a.r * 0.93)) all = false; }
      if (all) to = own[n][apart === true || apart && a.z > 0.3 ? side : 0];
    }
    to.push(ix.getX(f), ix.getX(f + 1), ix.getX(f + 2));
  }
  const made = { body: part(geo, body), wheels: axles.flatMap((a, n) => own[n].flatMap((list, side) => list.length ? [{ z: a.z, r: a.r, side, geo: part(geo, list) }] : [])) };
  known.set(geo, made); return made;
}

export class Rolling {
  private axles: Axle[] = []; private under = new THREE.Group(); private turned = 0;
  private nod = 0; private nodding = 0; private bank = 0; private banking = 0; private was = 0; private heading = NaN; private lean = new THREE.Quaternion(); private angles = new THREE.Euler();
  /** How far the body has tipped on its springs: nose up, and left side up. */
  get pitch() { return this.nod; } get roll() { return this.bank; }

  /** `apart` hangs the left and right wheels separately, so that the front ones can steer. */
  constructor(private mesh: THREE.Mesh, private apart: boolean | 'front' = false) {
    const got = take(mesh.geometry, apart); if (!got) return;
    mesh.geometry = got.body; this.under.name = 'wheels'; mesh.add(this.under);
    for (const w of got.wheels) {
      const hub = new THREE.Group(), m = new THREE.Mesh(w.geo, mesh.material); m.position.set(0, -w.r, -w.z); m.castShadow = apart === true; m.receiveShadow = true;
      hub.rotation.order = 'YXZ'; hub.position.set(0, w.r, w.z);
      if (apart === true || apart && w.z > 0.3) { w.geo.computeBoundingBox(); const x = w.geo.boundingBox!.getCenter(new THREE.Vector3()).x; hub.position.x = x; m.position.x = -x; }
      hub.add(m); this.under.add(hub); let a = this.axles.find(q => q.z === w.z); if (!a) this.axles.push(a = { z: w.z, r: w.r, hub: [] }); a.hub.push(hub);
    }
  }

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
}

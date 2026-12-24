// Turn-by-turn directions over the shared road graph, with a trail of arrows on the ground.

import * as THREE from 'three';
import type { Network } from './network';
import type { Terrain } from './terrain';

export interface Advice { text: string; far: number; left: number; turn: 'left' | 'right' | 'on' | 'there' }
const COUNT = 14, GAP = 4.2;

export class Guide {
  goal?: { x: number; z: number; name: string };
  /** Somebody to follow: where they are now. Undefined once they have gone. */
  private off = 0; private fresh = false;
  private whom?: () => { x: number; z: number } | undefined;
  get following() { return !!this.whom; }
  line?: number[];
  private legs: { name: string; at: number; bend: number }[] = [];
  private total = 0;
  private drive = false;
  private wait = 0;
  arrows: THREE.InstancedMesh;

  constructor(private net: Network, private terrain: Terrain) {
    const shape = new THREE.Shape([[0, 0.62], [0.62, -0.1], [0.62, -0.52], [0, 0.16], [-0.62, -0.52], [-0.62, -0.1]].map(p => new THREE.Vector2(...p as [number, number])));
    const geo = new THREE.ShapeGeometry(shape); geo.rotateX(-Math.PI / 2); geo.rotateY(Math.PI);
    this.arrows = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xff8a5c, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, side: THREE.DoubleSide, fog: true }), COUNT);
    this.arrows.frustumCulled = false; this.arrows.visible = false; this.arrows.renderOrder = 3; this.arrows.name = 'directions';
  }

  to(x: number, z: number, name: string, whom?: () => { x: number; z: number } | undefined) { this.goal = { x, z, name }; this.whom = whom; this.line = undefined; this.wait = 0; }
  clear() { this.goal = this.line = this.whom = undefined; this.arrows.visible = false; }

  private plan(x: number, z: number, drive: boolean) {
    const r = this.net.route(x, z, this.goal!.x, this.goal!.z, drive);
    this.drive = drive;
    if (!r || r.line.length < 6) { this.line = undefined; return; }
    this.line = r.line; this.total = r.length; this.legs = [];
    let at = 0, prev: { name: string; tx: number; tz: number } | undefined;
    for (const { edge, s0, s1 } of r.legs) {
      const dir = s1 >= s0 ? 1 : -1, a = this.net.frame(edge, s0 + dir * Math.min(7, Math.abs(s1 - s0) / 2), 0), tx = a.tx * dir, tz = a.tz * dir;
      const bend = prev ? Math.atan2(prev.tx * tz - prev.tz * tx, prev.tx * tx + prev.tz * tz) : 0;
      if (prev && (Math.abs(bend) > 0.62 || prev.name !== edge.name)) this.legs.push({ name: edge.name, at, bend });
      at += Math.abs(s1 - s0);
      const b = this.net.frame(edge, s1 - dir * Math.min(7, Math.abs(s1 - s0) / 2), 0);
      prev = { name: edge.name, tx: b.tx * dir, tz: b.tz * dir };
    }
  }

  /** Follow the player along the line and say what comes next. Undefined without a goal or a way. */
  update(dt: number, x: number, z: number, drive: boolean, side: number, time: number): Advice | undefined {
    if (!this.goal) return undefined;
    this.wait -= dt;
    if (this.whom) {
      const w = this.whom(); if (!w) { this.clear(); return undefined; }
      // The way is worked out afresh once they have moved on some distance.
      if (this.wait <= 0 && Math.hypot(w.x - this.goal.x, w.z - this.goal.z) > 12) { this.goal.x = w.x; this.goal.z = w.z; this.line = undefined; }
    }
    if (!this.line || drive !== this.drive) { if (this.wait > 0) return undefined; this.wait = 1; this.fresh = true; this.plan(x, z, drive); if (!this.line) return { text: `No road to ${this.goal.name}. Try on foot.`, far: 0, left: 0, turn: 'on' }; }
    const l = this.line, n = l.length / 3;
    let best = Infinity, at = 0, run = 0, here = 0, seg = 0;
    for (let i = 0; i < n - 1; i++) {
      const ax = l[i * 3], az = l[i * 3 + 2], bx = l[i * 3 + 3] - ax, bz = l[i * 3 + 5] - az, len = Math.hypot(bx, bz) || 1e-6, t = Math.min(1, Math.max(0, ((x - ax) * bx + (z - az) * bz) / (len * len))), d = Math.hypot(x - ax - bx * t, z - az - bz * t);
      if (d < best - 0.01) { best = d; here = run + len * t; seg = i; at = t; }
      run += len;
    }
    const near = this.whom?.() ?? { x: l[l.length - 3], z: l[l.length - 1] }, end = Math.hypot(x - near.x, z - near.z);
    if (end < (drive ? 11 : 6.5)) { const name = this.goal.name, friend = this.whom; this.clear(); return { text: friend ? `You have found ${name}` : `You have arrived: ${name}`, far: 0, left: 0, turn: 'there' }; }
    if (this.fresh) { this.fresh = false; this.off = best; }
    // Off the way: plan again. In the middle of a wide square the start of a new way is just as far, so that does not count.
    if (best > Math.max(15, this.off + 9) && this.wait <= 0) { this.wait = 1.5; this.line = undefined; return undefined; }
    this.off = Math.min(this.off, Math.max(best, 6));
    // Lay the arrows just ahead, sliding gently forward, on the side of the road the player uses.
    const start = here + (drive ? 6 : 3) + (time * 1.3) % GAP, m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), nrm = new THREE.Vector3(), dirv = new THREE.Vector3(), right = new THREE.Vector3();
    let i = seg, walked = here - Math.hypot(l[seg * 3 + 3] - l[seg * 3], l[seg * 3 + 5] - l[seg * 3 + 2]) * at, shown = 0;
    for (let k = 0; k < COUNT; k++) {
      const want = start + k * GAP;
      while (i < n - 1) { const len = Math.hypot(l[i * 3 + 3] - l[i * 3], l[i * 3 + 5] - l[i * 3 + 2]); if (walked + len >= want) break; walked += len; i++; }
      if (i >= n - 1) break;
      const bx = l[i * 3 + 3] - l[i * 3], bz = l[i * 3 + 5] - l[i * 3 + 2], len = Math.hypot(bx, bz) || 1, t = (want - walked) / len;
      const px = l[i * 3] + bx * t + bz / len * side, pz = l[i * 3 + 2] + bz * t - bx / len * side, ux = bx / len, uz = bz / len;
      const y = this.terrain.ground(px, pz);
      dirv.set(ux, this.terrain.slope(px, pz, ux, uz, 0.7), uz).normalize(); right.crossVectors(up, dirv).normalize(); nrm.crossVectors(dirv, right);
      const s = Math.min(1, k * 0.35 + 0.3, (COUNT - k) * 0.25);
      q.setFromRotationMatrix(m.makeBasis(right, nrm, dirv));
      this.arrows.setMatrixAt(shown++, m.compose(new THREE.Vector3(px, y + 0.07, pz), q, new THREE.Vector3(s, s, s)));
    }
    this.arrows.count = shown; this.arrows.visible = shown > 0; this.arrows.instanceMatrix.needsUpdate = true;
    const next = this.legs.find(g => g.at > here + 2), left = Math.max(0, this.total - here), far = next ? next.at - here : left;
    const turn = !next || Math.abs(next.bend) < 0.42 ? 'on' : next.bend < 0 ? 'left' : 'right';
    const text = !next ? `Straight on to ${this.goal.name}` : turn === 'on' ? `Continue onto ${next.name}` : `Turn ${turn} onto ${next.name}`;
    return { text, far, left, turn };
  }
}

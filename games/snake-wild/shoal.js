import * as THREE from 'three';
import { POOL, jungle } from './shading.js';
import { WATER, poolDistance } from './terrain.js';
import { TAU, clamp, damp, lerp, noise, smooth, wrap } from './util.js';

const COUNT = 9;

// One small barb, nose along +z and a unit long: a deep, flattened body, forked tail and clear fins.
function fishGeometry() {
  const pos = [], col = [], index = [], rings = 18, sides = 12, half = (t) => Math.pow(Math.sin(Math.PI * Math.pow(t, .72)), .8), put = (p, c) => { pos.push(...p); col.push(...c); return pos.length / 3 - 1; };
  for (let i = 0; i <= rings; i++) { const t = i / rings, z = .5 - t * .78, h = Math.max(.004, .165 * half(t * .93) + .028 * smooth(.55, 1, t)), w = Math.max(.004, .082 * half(t * .96) + .008 * smooth(.6, 1, t));
    for (let k = 0; k <= sides; k++) { const a = k / sides * TAU, y = Math.cos(a), x = Math.sin(a), scale = .90 + .10 * Math.sin(t * 60 + (k % 2) * 3), back = smooth(.15, .85, y), belly = smooth(-.1, -.9, y); let c = [lerp(.62, .16, back), lerp(.58, .20, back), lerp(.36, .08, back)].map((v, q) => lerp(v, [.86, .84, .74][q], belly) * scale); const bar = Math.max(smooth(.045, .02, Math.abs(t - .27)), smooth(.05, .02, Math.abs(t - .60)) * .9, smooth(.04, .015, Math.abs(t - .93)) * .7) * (1 - belly * .7); c = c.map((v) => v * (1 - .84 * bar)); put([x * w, y * h + .006 * Math.sin(t * 3), z], c); } }
  for (let i = 0; i < rings; i++) for (let k = 0; k < sides; k++) { const a = i * (sides + 1) + k; index.push(a, a + 1, a + sides + 1, a + 1, a + sides + 2, a + sides + 1); }
  const fin = (points, root, tip) => { const n = points.map(([x, y, z], i) => put([x, y, z], i === 0 ? root : tip)); for (let i = 1; i < n.length - 1; i++) index.push(n[0], n[i], n[i + 1]); }, red = [.62, .15, .06], pale = [.86, .42, .16];
  fin([[0, 0, -.24], [0, .16, -.50], [0, .10, -.43], [0, 0, -.36], [0, -.10, -.43], [0, -.16, -.50]], red, pale); fin([[0, .13, .03], [0, .14, .12], [0, .27, -.02], [0, .20, -.09], [0, .12, -.12]], red, pale); fin([[0, -.10, -.08], [0, -.13, -.01], [0, -.23, -.11], [0, -.15, -.17], [0, -.08, -.18]], red, pale);
  for (const e of [-1, 1]) { fin([[e * .07, -.05, .20], [e * .11, -.04, .16], [e * .155, -.10, .08], [e * .10, -.11, .09]], red, pale); fin([[e * .03, -.13, .06], [e * .05, -.15, .05], [e * .06, -.22, -.04], [e * .03, -.17, -.02]], red, pale); }
  for (const e of [-1, 1]) for (const [r, out, c] of [[.030, .052, [.92, .72, .22]], [.018, .0555, [.01, .01, .01]]]) { const m = put([e * (out + .004), .035, .385], c), first = pos.length / 3; for (let k = 0; k <= 10; k++) put([e * (out - .010), .035 + Math.sin(k / 10 * TAU) * r, .385 + Math.cos(k / 10 * TAU) * r], c); for (let k = 0; k < 10; k++) index.push(m, first + k, first + k + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(index); g.computeVertexNormals(); return g;
}
let kit;

// Small fish of the clear pool. They drift in loose company, keep off the banks, and scatter from the python.
export class Shoal {
  constructor(scene, terrain) {
    this.scene = scene; this.terrain = terrain; kit ||= { g: fishGeometry(), m: jungle(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .34, metalness: .15 }), { tag: 'fish', vertexHead: 'attribute vec3 aSwim;', vertex: 'float back = .5 - transformed.z; transformed.x += (sin(aSwim.x - back * 4.6) * aSwim.y * (.12 + back * back * 1.15) + aSwim.z * back * back) * .5;' }) };
    const g = kit.g.clone(); this.swim = new THREE.InstancedBufferAttribute(new Float32Array(COUNT * 3), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('aSwim', this.swim); this.mesh = new THREE.InstancedMesh(g, kit.m, COUNT); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; scene.add(this.mesh); this.o = new THREE.Object3D(); this.o.rotation.order = 'YXZ'; this.t = 0;
    this.fish = Array.from({ length: COUNT }, (_, i) => { const f = { kind: 'fish', i, size: .50 + (i * .37 % 1) * .2, phase: i * 2, away: 0, remove: () => { f.gone = true; f.away = 14 + Math.random() * 8; } }; this.settle(f); return f; });
  }
  settle(f, from) { for (let k = 0; k < 30; k++) { const a = Math.random() * TAU, d = Math.sqrt(Math.random()) * (POOL.r - 2.2); f.x = POOL.x + Math.cos(a) * d; f.z = POOL.z + Math.sin(a) * d; if (!from || Math.hypot(f.x - from.x, f.z - from.z) > 5) break; } f.gone = false; f.away = 0; f.yaw = Math.random() * TAU; f.pitch = f.bend = f.fear = 0; f.speed = .5; f.y = WATER - lerp(.6, 1.2, Math.random()); }
  dispose() { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.dispose(); }
  // threat: { x, y, z, noise }
  update(dt, python, other) {
    let threat = python; const far = Math.hypot(threat.x - POOL.x, threat.z - POOL.z); this.mesh.visible = far < 48; if (far > 48) return; this.t += dt; const o = this.o, t = this.t;
    for (const f of this.fish) {
      if (f.gone) { f.away -= dt; if (f.away <= 0 && far > 4) this.settle(f, python); o.scale.setScalar(0); o.updateMatrix(); this.mesh.setMatrixAt(f.i, o.matrix); continue; }
      threat = other && Math.hypot(f.x - other.x, f.z - other.z, f.y - other.y) - other.noise * 2 < Math.hypot(f.x - python.x, f.z - python.z, f.y - python.y) - python.noise * 2 ? other : python; const dx = f.x - threat.x, dz = f.z - threat.z, d = Math.hypot(dx, dz, (f.y - threat.y) * 1.4), sense = 1.7 + threat.noise * 2.9; f.fear = d < sense ? Math.min(1, f.fear + dt * 5) : Math.max(0, f.fear - dt * .7);
      const edge = poolDistance(f.x + Math.cos(f.yaw) * .7, f.z + Math.sin(f.yaw) * .7), mates = this.fish[(f.i + 3) % COUNT]; let want = f.yaw + noise(t * .32 + f.i * 7.7, f.i * 3.1) * 1.5; if (!mates.gone && f.i % 3) want += clamp(wrap(Math.atan2(mates.z - f.z, mates.x - f.x) - f.yaw), -.6, .6) * smooth(1.2, 3, Math.hypot(mates.x - f.x, mates.z - f.z)) * .7;
      if (f.fear > .2) want = Math.atan2(dz, dx) + noise(t * 1.3, f.i * 5) * .9; const home = Math.atan2(POOL.z - f.z, POOL.x - f.x); if (edge > -1.9) want += wrap(home + (f.i % 2 ? .9 : -.9) - want) * smooth(-1.9, -1.1, edge);
      const turn = clamp(wrap(want - f.yaw) * 3, -1, 1) * (1.5 + f.fear * 5.5); f.yaw = wrap(f.yaw + turn * dt); f.bend = damp(f.bend, clamp(-turn * .13, -.5, .5), 9, dt);
      const glide = .45 + .55 * smooth(-.2, .4, noise(t * .7, f.i * 9)); f.speed = damp(f.speed, f.fear > .2 ? 4.1 : .55 * glide + .12, f.fear > .2 ? 9 : 2, dt); f.x += Math.cos(f.yaw) * f.speed * dt; f.z += Math.sin(f.yaw) * f.speed * dt; const over = poolDistance(f.x, f.z) + .95; if (over > 0) { f.x += Math.cos(home) * over; f.z += Math.sin(home) * over; }
      const bed = this.terrain.groundHeight(f.x, f.z), level = clamp(lerp(bed + .45, WATER - .35, .5 + .5 * noise(t * .13 + f.i * 4, f.i)), bed + .28, WATER - .22), was = f.y; f.y = damp(f.y, level, 1.1, dt); f.pitch = damp(f.pitch, clamp((f.y - was) / Math.max(dt, .001) * .8, -.5, .5), 4, dt);
      f.phase += (4 + f.speed * 9) * dt; this.swim.setXYZ(f.i, f.phase, .16 + .13 * smooth(.3, 2.5, f.speed), f.bend);
      o.position.set(f.x, f.y, f.z); o.rotation.set(-f.pitch, Math.PI / 2 - f.yaw, f.bend * .3); o.scale.setScalar(f.size); o.updateMatrix(); this.mesh.setMatrixAt(f.i, o.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = this.swim.needsUpdate = true;
  }
}

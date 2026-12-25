import * as THREE from 'three';
import { POOL, jungle } from './shading.js';
import { WATER, poolDistance } from './terrain.js';
import { TAU, clamp, damp, lerp, noise, smooth, wrap } from './util.js';

const COUNT = 9, SILVER = 16;

// One small fish, nose along +z and a unit long: a deep barb with dark bars, or a slim silver one with a bright line along its side.
function fishGeometry(slim) {
  const pos = [], col = [], index = [], rings = 18, sides = 12, half = (t) => Math.pow(Math.sin(Math.PI * Math.pow(t, .72)), .8), put = (p, c) => { pos.push(...p); col.push(...c); return pos.length / 3 - 1; };
  for (let i = 0; i <= rings; i++) { const t = i / rings, z = .5 - t * .78, h = Math.max(.004, (slim ? .118 : .165) * half(t * .93) + .028 * smooth(.55, 1, t)), w = Math.max(.004, (slim ? .062 : .082) * half(t * .96) + .008 * smooth(.6, 1, t));
    for (let k = 0; k <= sides; k++) { const a = k / sides * TAU, y = Math.cos(a), x = Math.sin(a), scale = .90 + .10 * Math.sin(t * 60 + (k % 2) * 3), back = smooth(.15, .85, y), belly = smooth(-.1, -.9, y); let c = [lerp(.62, .16, back), lerp(.58, .20, back), lerp(.36, .08, back)].map((v, q) => lerp(v, [.86, .84, .74][q], belly) * scale); const bar = Math.max(smooth(.045, .02, Math.abs(t - .27)), smooth(.05, .02, Math.abs(t - .60)) * .9, smooth(.04, .015, Math.abs(t - .93)) * .7) * (1 - belly * .7); c = c.map((v) => v * (1 - .84 * bar)); if (slim) { const line = smooth(.16, .06, Math.abs(y - .22)) * smooth(.12, .3, t), low = smooth(.14, .05, Math.abs(y + .02)) * smooth(.35, .6, t); c = [lerp(.62, .09, back), lerp(.68, .13, back), lerp(.70, .08, back)].map((v, q) => lerp(lerp(lerp(v, [.9, .92, .9][q], belly), [.30, .86, .92][q], line * .85), [.62, .07, .05][q], low * .7) * scale); } put([x * w, y * h + .006 * Math.sin(t * 3), z], c); } }
  for (let i = 0; i < rings; i++) for (let k = 0; k < sides; k++) { const a = i * (sides + 1) + k; index.push(a, a + 1, a + sides + 1, a + 1, a + sides + 2, a + sides + 1); }
  const fin = (points, root, tip) => { const n = points.map(([x, y, z], i) => put([x * (slim ? .8 : 1), y * Y, z], i === 0 ? root : tip)); for (let i = 1; i < n.length - 1; i++) index.push(n[0], n[i], n[i + 1]); }, red = slim ? [.40, .42, .30] : [.62, .15, .06], pale = slim ? [.70, .74, .66] : [.86, .42, .16], Y = slim ? .74 : 1;
  fin([[0, 0, -.24], [0, .16, -.50], [0, .10, -.43], [0, 0, -.36], [0, -.10, -.43], [0, -.16, -.50]], red, pale); fin([[0, .13, .03], [0, .14, .12], [0, .27, -.02], [0, .20, -.09], [0, .12, -.12]], red, pale); fin([[0, -.10, -.08], [0, -.13, -.01], [0, -.23, -.11], [0, -.15, -.17], [0, -.08, -.18]], red, pale);
  for (const e of [-1, 1]) { fin([[e * .07, -.05, .20], [e * .11, -.04, .16], [e * .155, -.10, .08], [e * .10, -.11, .09]], red, pale); fin([[e * .03, -.13, .06], [e * .05, -.15, .05], [e * .06, -.22, -.04], [e * .03, -.17, -.02]], red, pale); }
  for (const e of [-1, 1]) for (const [r, out, c] of [[.030, .052, [.92, .72, .22]], [.018, .0555, [.01, .01, .01]]]) { const m = put([e * (out * (slim ? .82 : 1) + .004), .035 * Y, .385], c), first = pos.length / 3; for (let k = 0; k <= 10; k++) put([e * (out * (slim ? .82 : 1) - .010), .035 * Y + Math.sin(k / 10 * TAU) * r, .385 + Math.cos(k / 10 * TAU) * r], c); for (let k = 0; k < 10; k++) index.push(m, first + k, first + k + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(index); g.computeVertexNormals(); return g;
}
let kit;
const kits = () => kit ||= { g: [fishGeometry(false), fishGeometry(true)], m: [[.34, .15], [.2, .5]].map(([roughness, metalness], i) => jungle(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness, metalness }), { tag: `fish${i}`, gulp: true, vertexHead: 'attribute vec3 aSwim;', vertex: 'float back = .5 - transformed.z; transformed.x += (sin(aSwim.x - back * 4.6) * aSwim.y * (.12 + back * back * 1.15) + aSwim.z * back * back) * .5;' })) };

// One caught: held by the head, its tail still beating.
export class HeldFish {
  constructor(scene, f) {
    this.kind = 'fish'; this.slim = f.band; this.size = f.size; this.scene = scene; this.x = f.x; this.z = f.z; const k = kits(), g = this.g = k.g[f.band].clone(), n = g.attributes.position.count; g.setAttribute('aSwim', this.swim = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    this.body = new THREE.Mesh(g, k.m[f.band]); this.body.castShadow = this.body.receiveShadow = true; this.body.frustumCulled = false; this.group = new THREE.Group(); this.group.add(this.body); this.group.position.set(f.x, f.y, f.z); this.group.rotation.set(-f.pitch, Math.PI / 2 - f.yaw, 0, 'YXZ'); this.group.scale.setScalar(f.size); scene.add(this.group); this.wag(0, 0, 0);
  }
  wag(phase, wide, bend) { const a = this.swim.array; for (let i = 0; i < a.length; i += 3) { a[i] = phase; a[i + 1] = wide; a[i + 2] = bend; } this.swim.needsUpdate = true; }
  mouthed(t, kick, k) { const burst = kick * (.45 + .55 * Math.max(0, Math.sin(t * 7.5))); this.wag(t * 58, .16 + .62 * burst, Math.sin(t * 13) * .7 * kick); this.body.rotation.set(0, Math.sin(t * 29) * .16 * burst, Math.PI / 2 * k + Math.sin(t * 17) * .3 * burst); }
  remove() { this.scene.remove(this.group); this.g.dispose(); }
}

// Small fish of the clear pool: barbs that drift in loose company, and a tight silver school that turns as one. Both keep off the banks and scatter from the python.
export class Shoal {
  constructor(scene, terrain) {
    this.scene = scene; this.terrain = terrain; const k = kits(); this.o = new THREE.Object3D(); this.o.rotation.order = 'YXZ'; this.t = 0; this.school = { x: POOL.x, z: POOL.z, yaw: 1, dash: 0, fear: 0 };
    this.bands = [COUNT, SILVER].map((count, band) => { const g = k.g[band].clone(), swim = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('aSwim', swim); const mesh = new THREE.InstancedMesh(g, k.m[band], count); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh); return { mesh, swim }; });
    this.fish = Array.from({ length: COUNT + SILVER }, (_, n) => { const band = n < COUNT ? 0 : 1, i = band ? n - COUNT : n, f = { kind: 'fish', n, i, band, size: band ? .30 + (i * .37 % 1) * .09 : .50 + (i * .37 % 1) * .2, phase: i * 2, away: 0, grow: 1, remove: () => { f.gone = true; f.away = 100 + Math.random() * 80; } }; if (band) { const a = i * 2.4, r = .28 * Math.sqrt(i + .6); f.home = [Math.cos(a) * r * 1.5, Math.sin(a * 1.7) * .34, Math.sin(a) * r]; } this.settle(f); return f; });
  }
  settle(f, from) { if (f.band) { f.x = this.school.x + f.home[0]; f.z = this.school.z + f.home[2]; } else for (let k = 0; k < 30; k++) { const a = Math.random() * TAU, d = Math.sqrt(Math.random()) * (POOL.r - 2.2); f.x = POOL.x + Math.cos(a) * d; f.z = POOL.z + Math.sin(a) * d; if (!from || Math.hypot(f.x - from.x, f.z - from.z) > 5) break; } f.grow = from ? 0 : 1; f.gone = false; f.away = 0; f.yaw = f.band ? this.school.yaw : Math.random() * TAU; f.pitch = f.bend = f.fear = 0; f.speed = .5; f.y = WATER - lerp(.6, 1.2, Math.random()); }
  // The rush of a strike: every fish near it bolts, and one that was already wary flicks aside.
  startle(at, sharp) { for (const f of this.fish) { if (f.gone) continue; const d = Math.hypot(f.x - at.x, f.z - at.z); if (f === sharp) { f.fear = 1; f.yaw = wrap(Math.atan2(f.z - at.z, f.x - at.x) + (f.n % 2 ? 1.35 : -1.35)); f.speed = 5.6; } else if (d < 3.6) f.fear = Math.max(f.fear, .7); } this.flash = true; }
  dispose() { for (const { mesh } of this.bands) { this.scene.remove(mesh); mesh.geometry.dispose(); mesh.dispose(); } }
  // The school goes round the pool on a wandering line, and shies off to the far side.
  lead(dt, python, bodies) {
    const s = this.school, t = this.t, dx = s.x - python.x, dz = s.z - python.z, d = Math.hypot(dx, dz), shy = python.y < WATER + .2 && d < 4.2 + python.noise * 1.6, home = Math.atan2(POOL.z - s.z, POOL.x - s.x); if (shy && s.dash <= 0) this.flash = true; s.dash = shy ? 1.1 : Math.max(0, s.dash - dt);
    let want = s.yaw + noise(t * .21, 31) * 1.4; if (s.dash > 0) want = Math.atan2(dz, dx) + (d < 3 ? .8 : 0); const edge = poolDistance(s.x + Math.cos(s.yaw) * 1.2, s.z + Math.sin(s.yaw) * 1.2); if (edge > -3.4) want += wrap(home + .9 - want) * smooth(-3.4, -2.2, edge);
    { let near = 1e9, b = null; for (const q of bodies) { const e = Math.hypot(q.x - s.x, q.z - s.z) - q.r; if (e < near) { near = e; b = q; } } if (near < 2) { const off = wrap(Math.atan2(s.z - b.z, s.x - b.x) - want); want += off * smooth(2, .9, near); if (near < 1.1) { const a = Math.atan2(s.z - b.z, s.x - b.x), k = (1.1 - near) * Math.min(1, dt * 3); s.x += Math.cos(a) * k; s.z += Math.sin(a) * k; } } }
    s.yaw = wrap(s.yaw + clamp(wrap(want - s.yaw) * 2, -1, 1) * (s.dash > 0 ? 4 : .9) * dt); s.speed = damp(s.speed || .5, s.dash > 0 ? 3.4 : .5 + .3 * noise(t * .4, 12), s.dash > 0 ? 6 : 1.2, dt); s.x += Math.cos(s.yaw) * s.speed * dt; s.z += Math.sin(s.yaw) * s.speed * dt; const over = poolDistance(s.x, s.z) + 1.9; if (over > 0) { s.x += Math.cos(home) * over; s.z += Math.sin(home) * over; } s.y = WATER - .75 - .3 * noise(t * .17, 5);
  }
  // threat: { x, y, z, noise }
  update(dt, python, other, bodies = []) {
    let threat = python; const far = Math.hypot(threat.x - POOL.x, threat.z - POOL.z); for (const b of this.bands) b.mesh.visible = far < 48; if (far > 48) return; this.t += dt; const o = this.o, t = this.t, S = this.school; this.flash = false; this.lead(dt, python, bodies); const cy = Math.cos(S.yaw), sy = Math.sin(S.yaw);
    for (const f of this.fish) {
      const { mesh, swim } = this.bands[f.band]; if (f.gone) { f.away -= dt; if (f.away <= 0 && far > 4 && (!f.band || Math.hypot(S.x - python.x, S.z - python.z) > 5)) this.settle(f, python); o.scale.setScalar(0); o.updateMatrix(); mesh.setMatrixAt(f.i, o.matrix); continue; }
      threat = other && Math.hypot(f.x - other.x, f.z - other.z, f.y - other.y) - other.noise * 2 < Math.hypot(f.x - python.x, f.z - python.z, f.y - python.y) - python.noise * 2 ? other : python; const dx = f.x - threat.x, dz = f.z - threat.z, d = Math.hypot(dx, dz, (f.y - threat.y) * 1.4), sense = 1.7 + threat.noise * 2.9 - f.band * .5; f.fear = d < sense ? Math.min(1, f.fear + dt * 5) : Math.max(0, f.fear - dt * (f.band ? 1.3 : .7)); f.grow = Math.min(1, f.grow + dt * .8);
      const edge = poolDistance(f.x + Math.cos(f.yaw) * .7, f.z + Math.sin(f.yaw) * .7), afraid = f.fear > .2; let want, pace, level; const bed = this.terrain.groundHeight(f.x, f.z);
      if (f.band) { // each holds its own place in the school and heads the way the school heads
        const gx = S.x + cy * f.home[0] - sy * f.home[2] + .12 * noise(t * .8, f.i * 3), gz = S.z + sy * f.home[0] + cy * f.home[2] + .12 * noise(t * .8, f.i * 3 + 50), ex = gx - f.x, ez = gz - f.z, e = Math.hypot(ex, ez), behind = ex * cy + ez * sy; want = S.yaw + clamp(wrap(Math.atan2(ez, ex) - S.yaw), -1.5, 1.5) * smooth(.08, 1.1, e); if (e > 1.6) want = Math.atan2(ez, ex); pace = clamp(S.speed + behind * 1.3 + (e > 1.6 ? 1.2 : 0), .12, 4); level = clamp(S.y + f.home[1], bed + .28, WATER - .2);
      } else { const mates = this.fish[(f.i + 3) % COUNT]; want = f.yaw + noise(t * .32 + f.i * 7.7, f.i * 3.1) * 1.5; if (!mates.gone && f.i % 3) want += clamp(wrap(Math.atan2(mates.z - f.z, mates.x - f.x) - f.yaw), -.6, .6) * smooth(1.2, 3, Math.hypot(mates.x - f.x, mates.z - f.z)) * .7; pace = .55 * (.45 + .55 * smooth(-.2, .4, noise(t * .7, f.i * 9))) + .12; level = clamp(lerp(bed + .45, WATER - .35, .5 + .5 * noise(t * .13 + f.i * 4, f.i)), bed + .28, WATER - .22); }
      if (afraid) { want = Math.atan2(dz, dx) + noise(t * 1.3, f.n * 5) * .9; pace = 4.1; } const home = Math.atan2(POOL.z - f.z, POOL.x - f.x); if (edge > -1.9) want += wrap(home + (f.i % 2 ? .9 : -.9) - want) * smooth(-1.9, -1.1, edge);
      let shove = 0, sx = 0, sz = 0; for (const q of bodies) { const ex = f.x - q.x, ez = f.z - q.z, ey = f.y - q.y, e = Math.hypot(ex, ez, ey), room = q.r + f.size * .3, k = 1 - (e - room) / .55; if (k > shove) { shove = k; const l = Math.hypot(ex, ez) || 1; sx = ex / l; sz = ez / l; f.push = Math.max(0, room - e); } } if (shove > 0) { want += wrap(Math.atan2(sz, sx) - want) * Math.min(1, shove) * .8; pace = Math.max(pace, .9 * Math.min(1, shove)); if (shove > 1) { f.x += sx * f.push * Math.min(1, dt * 14); f.z += sz * f.push * Math.min(1, dt * 14); } }
      const turn = clamp(wrap(want - f.yaw) * 3, -1, 1) * (1.5 + f.band + f.fear * 5.5); f.yaw = wrap(f.yaw + turn * dt); f.bend = damp(f.bend, clamp(-turn * .13, -.5, .5), 9, dt);
      f.speed = damp(f.speed, pace, afraid ? 9 : f.band ? 4 : 2, dt); f.x += Math.cos(f.yaw) * f.speed * dt; f.z += Math.sin(f.yaw) * f.speed * dt; const over = poolDistance(f.x, f.z) + .95; if (over > 0) { f.x += Math.cos(home) * over; f.z += Math.sin(home) * over; }
      const was = f.y; f.y = damp(f.y, level, 1.1, dt); f.pitch = damp(f.pitch, clamp((f.y - was) / Math.max(dt, .001) * .8, -.5, .5), 4, dt);
      f.phase += (4 + f.speed * 9) * dt; swim.setXYZ(f.i, f.phase, .16 + .13 * smooth(.3, 2.5, f.speed), f.bend);
      // Now and then a silver one tips on its side and catches the light.
      const tip = f.band ? .8 * smooth(.42, .62, noise(t * .9, f.i * 17)) : 0; o.position.set(f.x, f.y, f.z); o.rotation.set(-f.pitch, Math.PI / 2 - f.yaw, f.bend * .3 + tip); o.scale.setScalar(f.size * f.grow); o.updateMatrix(); mesh.setMatrixAt(f.i, o.matrix);
    }
    for (const b of this.bands) b.mesh.instanceMatrix.needsUpdate = b.swim.needsUpdate = true;
  }
}

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { jungle } from './shading.js';
import { TAU, clamp, damp, lerp, noise, random, smooth, wrap } from './util.js';

const capsule = (a, b, ra, rb = ra) => (x, y, z) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz)); return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - lerp(ra, rb, t); };
const blob = (c, r, tilt = 0) => (x, y, z) => { y -= c[1]; z -= c[2]; const cs = Math.cos(tilt), sn = Math.sin(tilt), yy = cs * y - sn * z, zz = sn * y + cs * z; x -= c[0]; const k = Math.hypot(x / r[0], yy / r[1], zz / r[2]), g = Math.hypot(x / r[0] ** 2, yy / r[1] ** 2, zz / r[2] ** 2); return g > 1e-6 ? k * (k - 1) / g : -Math.min(...r); };
const blend = (a, b, k) => { const h = clamp(.5 + .5 * (b - a) / k); return lerp(b, a, h) - k * h * (1 - h); };
const both = (f) => [f(1), f(-1)];

// Sculpts a smooth creature from a distance field (surface nets) with colours painted from position.
function sculpt(sdf, paint, lo, hi, cell) {
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / cell) + 1), at = (i, j, k) => (k * n[1] + j) * n[0] + i, f = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) f[at(i, j, k)] = sdf(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
  const id = new Int32Array(f.length).fill(-1), pos = [], col = [], nor = [], index = [];
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let sx = 0, sy = 0, sz = 0, c = 0;
    const edge = (a, b) => { const u = f[at(i + a[0], j + a[1], k + a[2])], v = f[at(i + b[0], j + b[1], k + b[2])]; if ((u < 0) === (v < 0)) return; const t = u / (u - v); sx += lerp(a[0], b[0], t); sy += lerp(a[1], b[1], t); sz += lerp(a[2], b[2], t); c++; };
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { edge([0, a, b], [1, a, b]); edge([a, 0, b], [a, 1, b]); edge([a, b, 0], [a, b, 1]); }
    if (!c) continue;
    const x = lo[0] + (i + sx / c) * cell, y = lo[1] + (j + sy / c) * cell, z = lo[2] + (k + sz / c) * cell, e = cell * .6;
    id[at(i, j, k)] = pos.length / 3; pos.push(x, y, z); col.push(...paint(x, y, z));
    const g = new THREE.Vector3(sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)).normalize(); nor.push(g.x, g.y, g.z);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? index.push(a, c, b, a, d, c) : index.push(a, b, c, a, c, d); };
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const s = f[at(i, j, k)] < 0;
    if (s !== f[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !s);
    if (s !== f[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !s);
    if (s !== f[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !s);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(index); return g;
}

function frog(leap) {
  const body = leap ? [blob([0, .3, -.02], [.17, .145, .32], -.18), blob([0, .36, .28], [.165, .105, .17], -.1)] : [blob([0, .235, -.05], [.2, .165, .29], -.42), blob([0, .33, .2], [.178, .115, .175], -.1)];
  const eyes = both((s) => leap ? [s * .115, .445, .31] : [s * .125, .425, .23]);
  const limbs = both((s) => leap
    ? [capsule([s * .12, .25, -.2], [s * .2, .24, -.46], .082, .055), capsule([s * .2, .24, -.46], [s * .13, .19, -.78], .05, .03), capsule([s * .13, .19, -.78], [s * .17, .15, -1.02], .028, .02), capsule([s * .14, .24, .14], [s * .2, .13, -.03], .042, .028), capsule([s * .2, .13, -.03], [s * .17, .1, -.13], .026)]
    : [capsule([s * .13, .17, -.2], [s * .33, .19, .02], .092, .058), capsule([s * .33, .19, .02], [s * .25, .07, -.27], .05, .032), capsule([s * .25, .06, -.27], [s * .37, .03, .0], .03, .022), capsule([s * .37, .03, 0], [s * .42, .02, .11], .018), capsule([s * .37, .03, 0], [s * .34, .02, .13], .018), capsule([s * .15, .22, .1], [s * .25, .13, .15], .048, .034), capsule([s * .25, .13, .15], [s * .23, .03, .25], .03, .022), capsule([s * .23, .025, .25], [s * .29, .02, .33], .017), capsule([s * .23, .025, .25], [s * .19, .02, .35], .017)]).flat();
  const sdf = (x, y, z) => { let d = blend(body[0](x, y, z), body[1](x, y, z), .09); for (const e of eyes) d = blend(d, Math.hypot(x - e[0], y - e[1], z - e[2]) - .058, .035); for (const l of limbs) d = blend(d, l(x, y, z), .035); return d; };
  const paint = (x, y, z) => {
    const top = smooth(.1, .4, y), n = noise(x * 13 + 5, z * 13) * .1; return [lerp(.42, .60, top) * (1 + n), lerp(.20, .115, top) * (1 + n * 1.6), .004];
  };
  return sculpt(sdf, paint, [-.5, -.03, leap ? -1.1 : -.4], [.5, .53, .5], .0215);
}

function mouseBody() {
  const parts = [blob([0, .25, -.14], [.2, .205, .33], .06), blob([0, .27, .18], [.145, .14, .2]), capsule([0, .25, .28], [0, .205, .5], .095, .028)], ears = both((s) => blob([s * .125, .42, .14], [.082, .092, .026], -.25)), sockets = both((s) => blob([s * .13, .43, .165], [.058, .066, .022], -.25));
  const sdf = (x, y, z) => { let d = blend(blend(parts[0](x, y, z), parts[1](x, y, z), .1), parts[2](x, y, z), .07); for (const e of ears) d = blend(d, e(x, y, z), .025); return d + noise(x * 46, z * 38 + y * 40) * .0035; };
  const paint = (x, y, z) => {
    if (Math.hypot(x, y - .212, z - .53) < .028) return [.5, .2, .18];
    if (sockets.some((e) => e(x, y, z) < .012)) return [.36, .17, .13];
    const t = smooth(.1, .24, y + noise(x * 20, z * 20) * .02), n = 1 + noise(x * 40, z * 26 + y * 34) * .22, back = 1 - .25 * smooth(.3, .44, y); return [lerp(.42, .185 * back, t) * n, lerp(.34, .098 * back, t) * n, lerp(.25, .044 * back, t) * n];
  };
  return sculpt(sdf, paint, [-.27, -.0, -.54], [.27, .56, .58], .0205);
}

function paw(front) { const g = new THREE.CapsuleGeometry(front ? .026 : .034, front ? .12 : .13, 3, 7), f = new THREE.SphereGeometry(1, 8, 6); g.translate(0, -.07, 0); f.scale(.032, .018, front ? .05 : .075); f.translate(0, -.15, .035); return mergeGeometries([g, f]); }

const skin = { frog: null, mouse: null };
function models() {
  if (skin.frog) return skin;
  const wet = jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .24, envMapIntensity: 1.25 }), { tag: 'frog' }), fur = jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .88 }), { tag: 'mouse', end: 'reflectedLight.indirectDiffuse += diffuseColor.rgb * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.5) * .5;' });
  const pink = jungle(new THREE.MeshStandardMaterial({ color: 0xc58373, roughness: .6 }), { tag: 'paw' });
  const eye = new THREE.SphereGeometry(1, 14, 10), black = jungle(new THREE.MeshStandardMaterial({ color: 0x050403, roughness: .05, envMapIntensity: 2 }), { tag: 'bead' });
  return Object.assign(skin, { frog: { eye, black, sit: frog(false), leap: frog(true), mat: wet }, mouse: { eye, black, body: mouseBody(), mat: fur, pink, front: paw(true), back: paw(false) } });
}

export class Prey {
  constructor(scene, terrain, kind) {
    const m = models()[kind]; this.kind = kind; this.scene = scene; this.terrain = terrain; this.group = new THREE.Group(); this.body = new THREE.Group(); this.group.add(this.body); this.x = this.z = 0; this.y = 0; this.yaw = Math.random() * TAU; this.t = Math.random() * 9; this.fear = 0; this.wait = 1 + Math.random() * 3; this.hop = null; this.flee = 0; this.speed = 0; this.gone = false; this.size = kind === 'frog' ? .92 : 1;
    const add = (g, mat, to = this.body) => { const o = new THREE.Mesh(g, mat); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
    if (kind === 'frog') { this.sit = add(m.sit, m.mat); this.leap = add(m.leap, m.mat); this.leap.visible = false; this.eyes = both((s) => { const e = add(m.eye, m.black); e.scale.setScalar(.053); return e; }); this.seat(false); }
    else {
      add(m.body, m.mat); both((s) => { const e = add(m.eye, m.black); e.scale.setScalar(.031); e.position.set(s * .108, .292, .318); }); this.legs = [[.1, .17, .16, 1], [-.1, .17, .16, 1], [.13, .16, -.26, 0], [-.13, .16, -.26, 0]].map(([x, y, z, f]) => { const o = add(f ? m.front : m.back, m.pink); o.position.set(x, y, z); return o; });
      const g = new THREE.BufferGeometry(), n = 14, ix = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 5 * 3), 3)); for (let i = 0; i < n - 1; i++) for (let k = 0; k < 5; k++) { const a = i * 5 + k, b = i * 5 + (k + 1) % 5; ix.push(a, b, a + 5, b, b + 5, a + 5); } g.setIndex(ix); this.tail = add(g, m.pink); this.tail.frustumCulled = false;
    }
    this.group.scale.setScalar(this.size); scene.add(this.group);
  }
  seat(leap) { this.eyes.forEach((e, i) => e.position.set((i ? -1 : 1) * (leap ? .132 : .142), leap ? .452 : .434, leap ? .325 : .247)); }
  place(x, z) { this.x = x; this.z = z; this.y = this.terrain.height(x, z); this.hop = null; this.fear = this.flee = 0; this.gone = false; this.group.visible = true; this.group.position.set(x, this.y, z); }
  remove() { this.scene.remove(this.group); this.gone = true; this.tail?.geometry.dispose(); }
  jump(angle, distance, time) { this.hop = { t: 0, time, x0: this.x, z0: this.z, x1: this.x + Math.cos(angle) * distance, z1: this.z + Math.sin(angle) * distance, y0: this.y, high: distance * .32 }; this.yaw = angle; const p = { x: this.hop.x1, z: this.hop.z1 }; this.terrain.resolve(p, .5); this.hop.x1 = p.x; this.hop.z1 = p.z; }
  // threat: { x, z, noise } – noise comes from the python's speed and is muffled by cover.
  update(dt, threat, allowed, calm) {
    this.t += dt; const dx = this.x - (threat?.x ?? 1e6), dz = this.z - (threat?.z ?? 1e6), d = Math.hypot(dx, dz), away = Math.atan2(dz, dx);
    if (threat && !this.flee) { const facing = Math.cos(wrap(this.yaw - (away + Math.PI))), sense = (this.kind === 'mouse' ? 8.4 : 6.6) * threat.noise * lerp(.72, 1.12, facing * .5 + .5); this.fear = clamp(this.fear + dt * (d < sense ? 1.1 + (1 - d / sense) * 2.4 : -.5)); if (d < 1.1) this.fear = 1; if (this.fear >= 1) { this.flee = this.kind === 'mouse' ? 2.6 : 2.2; this.wait = 0; } }
    this.flee = Math.max(0, this.flee - dt); if (!this.flee && this.fear >= 1) this.fear = .35;
    const fleeing = this.flee > 0, ok = (a, r) => !allowed || allowed(this.x + Math.cos(a) * r, this.z + Math.sin(a) * r);
    const choose = (r) => { const base = fleeing ? away + (Math.random() - .5) * .9 : Math.random() * TAU; for (let i = 0; i < 9; i++) { const a = base + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .5; if (ok(a, r)) return a; } return null; };
    if (this.kind === 'frog') {
      if (this.hop) {
        const h = this.hop; h.t += dt / h.time; const q = clamp(h.t); this.x = lerp(h.x0, h.x1, q); this.z = lerp(h.z0, h.z1, q); const g = this.terrain.height(h.x1, h.z1); this.y = Math.max(lerp(h.y0, g, q) + Math.sin(q * Math.PI) * h.high, this.terrain.height(this.x, this.z)); this.body.rotation.x = -Math.cos(q * Math.PI) * .5;
        this.sit.visible = q > .88 || q < .06; this.leap.visible = !this.sit.visible; this.seat(this.leap.visible); if (h.t >= 1) { this.hop = null; this.landed = .22; this.wait = fleeing ? .1 : calm ? 3 + Math.random() * 4 : 1.8 + Math.random() * 3.4; }
      } else { this.sit.visible = true; this.leap.visible = false; this.seat(false); this.body.rotation.x = damp(this.body.rotation.x, -this.fear * .16, 12, dt); this.wait -= dt; this.y = damp(this.y, this.terrain.height(this.x, this.z), 14, dt); if (this.wait <= 0) { const r = fleeing ? 2.9 : calm ? 1 : 1.5, a = choose(r); if (a != null) this.jump(a, r, fleeing ? .33 : .36); else this.wait = .5; } }
      this.landed = Math.max(0, (this.landed || 0) - dt); const squash = Math.sin(this.landed / .22 * Math.PI) * .2, throat = Math.sin(this.t * 7) * .012; this.body.scale.set(1 + squash * .6 + throat, 1 - squash - throat, 1 + squash * .3);
      if (!this.hop && !this.flee) this.body.rotation.y = damp(this.body.rotation.y, noise(this.t * .35, 5) > .25 ? .28 : noise(this.t * .35, 5) < -.25 ? -.28 : 0, 7, dt); else this.body.rotation.y = damp(this.body.rotation.y, 0, 14, dt);
      this.blink = (this.blink ?? 2) - dt; if (this.blink < -.16) this.blink = 2 + Math.random() * 4; const lid = this.blink < 0 ? 1 - .85 * Math.sin(-this.blink / .16 * Math.PI) : 1; this.eyes.forEach((e) => { e.scale.y = .053 * lid; if (lid < 1) e.position.y -= .02 * (1 - lid); });
    } else {
      this.wait -= dt; let want = 0;
      if (fleeing) { want = 6.1; if (this.wait <= 0) { this.goal = choose(3) ?? away + Math.PI; this.wait = .35 + Math.random() * .3; } }
      else if (this.wait <= 0) { this.run = this.run ? 0 : 1; this.goal = choose(2.5) ?? this.yaw + Math.PI; this.wait = this.run ? .5 + Math.random() * 1.1 : 1.4 + Math.random() * 2.8; }
      if (!fleeing) want = this.run ? 1.9 : 0; if (calm && want) want = 2.6; if (want && !ok(this.goal ?? this.yaw, 1.2)) this.goal = choose(2) ?? this.yaw + Math.PI;
      this.speed = damp(this.speed, want, 9, dt); if (want) this.yaw += wrap((this.goal ?? this.yaw) - this.yaw) * (1 - Math.exp(-9 * dt)); this.x += Math.cos(this.yaw) * this.speed * dt; this.z += Math.sin(this.yaw) * this.speed * dt; this.terrain.resolve(this, .35); this.stride = (this.stride || 0) + this.speed * dt * 7.5;
      const run = smooth(.2, 2.5, this.speed), up = !run && Math.sin(this.t * .7) > .55 ? 1 : 0; this.upright = damp(this.upright || 0, Math.max(up, this.fear * .6) * (1 - run), 6, dt); this.y = damp(this.y, this.terrain.height(this.x, this.z), 18, dt);
      const calmly = (1 - run) * (1 - this.fear); this.body.rotation.y = damp(this.body.rotation.y, noise(this.t * .6, 8) * .5 * calmly, 9, dt); const sniff = Math.sin(this.t * 26) * .018 * smooth(-.1, .3, noise(this.t * .9, 2)) * calmly, wash = this.upright * smooth(.05, .3, noise(this.t * .5, 4)) * calmly;
      this.body.rotation.x = -this.upright * .45 + Math.sin(this.stride) * .09 * run + sniff; this.body.position.y = this.upright * .08 + Math.abs(Math.sin(this.stride)) * .05 * run; this.legs.forEach((l, i) => { l.rotation.x = Math.sin(this.stride + (i > 1 ? 2.2 : 0) + (i % 2) * .5) * .95 * run + this.upright * (i < 2 ? -.5 : .45) - (i < 2 ? wash * (1.1 + .35 * Math.sin(this.t * 17 + i * .6)) : 0); });
      const p = this.tail.geometry.attributes.position; for (let i = 0; i < 14; i++) { const q = i / 13, x = Math.sin(q * 4.2 - this.t * 3 - this.stride * .2) * q * .11, y = .17 - smooth(0, .4, q) * .13 + .02, z = -.42 - q * .72, r = lerp(.026, .006, q); for (let k = 0; k < 5; k++) p.setXYZ(i * 5 + k, x + Math.cos(k / 5 * TAU) * r, y + Math.sin(k / 5 * TAU) * r, z); } p.needsUpdate = true; this.tail.geometry.computeVertexNormals();
    }
    this.group.position.set(this.x, this.y, this.z); this.group.rotation.y = Math.PI / 2 - this.yaw;
  }
}

// Feathers are painted once: barred flight feathers fanned at the tip, with rows of coverts over their roots.
function plumage(tail) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 512; const g = c.getContext('2d'), rnd = random(tail ? 9 : 4);
  const feather = (x, y, angle, length, width, tone, bars) => {
    g.save(); g.translate(x, y); g.rotate(angle); const shape = new Path2D(`M${-width * .3} 0 C${-width * .62} ${length * .3} ${-width * .6} ${length * .8} 0 ${length} C${width * .6} ${length * .86} ${width * .56} ${length * .3} ${width * .3} 0Z`); const f = g.createLinearGradient(-width / 2, 0, width / 2, 0); f.addColorStop(0, `rgb(${tone.map((v) => v * .62 | 0)})`); f.addColorStop(.45, `rgb(${tone})`); f.addColorStop(1, `rgb(${tone.map((v) => v * .74 | 0)})`); g.fillStyle = f; g.fill(shape);
    g.save(); g.clip(shape); g.fillStyle = 'rgba(18,10,5,.62)'; for (let k = 0; k < bars; k++) g.fillRect(-width, length * (.34 + k / bars * .62), width * 2, length * .055); g.fillStyle = 'rgba(14,8,4,.75)'; if (bars) g.fillRect(-width, length * .93, width * 2, length * .1); g.restore();
    g.strokeStyle = 'rgba(10,6,3,.55)'; g.lineWidth = 1.6; g.stroke(shape); g.strokeStyle = 'rgba(190,160,120,.4)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, length * .94); g.stroke(); g.restore();
  };
  const tone = (b) => { const k = b * (.86 + rnd() * .28); return [88 * k | 0, 66 * k | 0, 47 * k | 0]; };
  if (tail) { for (const k of [0, 11, 1, 10, 2, 9, 3, 8, 4, 7, 5, 6]) feather(384, 20, (k - 5.5) * -.085, 470, 92, tone(1.1), 5); for (let k = 0; k < 8; k++) feather(330 + k * 15, 0, (k - 3.5) * -.1, 170, 48, tone(.8), 0); }
  else {
    for (let k = 0; k < 9; k++) feather(530 - k * 11, 140 + k * 8, -1.42 + k * .175, 236 - Math.abs(k - 3) * 9, 34, tone(.9), 5);
    for (let k = 0; k < 13; k++) feather(462 - k * 36, 178 - k * 2, -.1 + k * .012, 250 - k * 4, 50, tone(1), 5);
    for (let row = 0; row < 5; row++) for (let k = 0; k < 24; k++) { const x = 566 - k * 24 + row * 7; feather(x, 128 - row * 21 + Math.max(0, x - 430) * .10 + Math.abs(x - 300) * .05, -.42 * smooth(300, 560, x), 112 - row * 13, 34, tone(.74 + row * .05), 0); }
  }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4; return map;
}

export class Hawk {
  constructor(scene) {
    const feathers = (map) => jungle(new THREE.MeshStandardMaterial({ map, alphaTest: .5, side: THREE.DoubleSide, roughness: .85, color: 0xa79a8c }), { tag: 'feather' }), pos = [], uv = [], index = [], rows = 20, cols = 8;
    for (const s of [1, -1]) { const base = pos.length / 3; for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) { const u = i / rows, v = j / cols; pos.push(s * (.02 + u * 2.75), .09 * Math.sin(Math.min(1, v * 1.7) * Math.PI) * (1 - u * .6), .62 - v * 1.75); uv.push(u, 1 - v); if (i < rows && j < cols) { const a = base + i * (cols + 1) + j; index.push(a, a + 1, a + cols + 1, a + 1, a + cols + 2, a + cols + 1); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals(); this.rest = Float32Array.from(pos); this.wings = new THREE.Mesh(g, feathers(plumage(false)));
    const parts = [blob([0, 0, -.05], [.21, .18, .62]), blob([0, .07, .6], [.135, .13, .19])], beak = capsule([0, .05, .74], [0, -.03, .86], .05, .012), legs = both((s) => capsule([s * .1, -.12, -.05], [s * .15, -.38, .24], .05, .028)), claws = both((s) => capsule([s * .15, -.38, .24], [s * .16, -.44, .40], .035, .008));
    const body = sculpt((x, y, z) => { let d = blend(blend(parts[0](x, y, z), parts[1](x, y, z), .13), beak(x, y, z), .03); for (const l of [...legs, ...claws]) d = blend(d, l(x, y, z), .03); return d; }, (x, y, z) => { const n = 1 + noise(x * 34, z * 40) * .5; return z > .82 ? [.03, .025, .02] : z > .74 ? [.26, .18, .03] : y < -.2 && z > 0 ? [.40, .27, .03] : Math.hypot(Math.abs(x) - .112, y - .1, z - .68) < .034 ? [.01, .006, 0] : y < -.02 ? [.30 * n, .235 * n, .15 * n].map((q) => Math.sin(z * 46 + x * 9) > .55 ? q * .3 : q) : [.115 * n, .062 * n, .028 * n]; }, [-.32, -.5, -.72], [.32, .3, .95], .034);
    this.group = new THREE.Group(); const b = new THREE.Mesh(body, jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 }), { tag: 'hawk' })), t = new THREE.PlaneGeometry(1.5, 1); t.rotateX(-Math.PI / 2); t.rotateY(Math.PI); t.translate(0, .02, -.95); t.setAttribute('uv', new THREE.Float32BufferAttribute([1, 0, 0, 0, 1, 1, 0, 1], 2)); this.tail = new THREE.Mesh(t, feathers(plumage(true)));
    this.group.add(b, this.wings, this.tail); this.group.scale.setScalar(1.35); this.group.visible = false; scene.add(this.group);
  }
  pose(x, y, z, yaw, pitch, flap, fold = 0, roll = 0, beat = 1) {
    this.group.position.set(x, y, z); this.group.rotation.set(-pitch, Math.PI / 2 - yaw, roll, 'YXZ'); const p = this.wings.geometry.attributes.position, r = this.rest;
    for (let i = 0; i < p.count; i++) { const w = Math.abs(r[i * 3]); p.setXYZ(i, r[i * 3] * (1 - fold * .35), r[i * 3 + 1] + Math.sin(flap - w * .5) * w * w * .16 * beat + w * w * .035 * (1 - beat) + w * .06, r[i * 3 + 2] - fold * w * .28); } p.needsUpdate = true; this.wings.geometry.computeVertexNormals();
  }
}

import * as THREE from 'three';
import { Frog, Rat, blend, blob, both, capsule, sculpt } from './animals.js';
import { jungle } from './shading.js';
import { TAU, clamp, damp, lerp, noise, random, smooth, wrap } from './util.js';

export class Prey {
  constructor(scene, terrain, kind) {
    this.kind = kind; this.scene = scene; this.terrain = terrain; this.group = new THREE.Group(); this.body = new THREE.Group(); this.group.add(this.body); this.x = this.z = 0; this.y = 0; this.yaw = Math.random() * TAU; this.t = Math.random() * 9; this.fear = 0; this.wait = 1 + Math.random() * 3; this.hop = null; this.flee = 0; this.speed = 0; this.gone = false; this.size = kind === 'frog' ? 1.08 : 1.1;
    this.model = kind === 'frog' ? new Frog() : new Rat(); this.body.add(this.model.root); this.gait = {};
    this.group.scale.setScalar(this.size); scene.add(this.group);
  }
  place(x, z) { this.x = x; this.z = z; this.y = this.terrain.height(x, z); this.hop = null; this.fear = this.flee = 0; this.gone = false; this.group.visible = true; this.group.position.set(x, this.y, z); }
  grow(size) { this.size = size; this.group.scale.setScalar(size); }
  remove() { this.scene.remove(this.group); this.gone = true; this.model.dispose(); }
  jump(angle, distance, time) { this.hop = { t: 0, time, x0: this.x, z0: this.z, x1: this.x + Math.cos(angle) * distance, z1: this.z + Math.sin(angle) * distance, y0: this.y, high: distance * .32 }; this.yaw = angle; const p = { x: this.hop.x1, z: this.hop.z1 }; this.terrain.resolve(p, .5); this.hop.x1 = p.x; this.hop.z1 = p.z; }
  // threat: { x, z, noise } – noise comes from the python's speed and is muffled by cover.
  update(dt, threat, allowed, calm) {
    this.t += dt; const dx = this.x - (threat?.x ?? 1e6), dz = this.z - (threat?.z ?? 1e6), d = Math.hypot(dx, dz), away = Math.atan2(dz, dx);
    if (threat && !this.flee) { const facing = Math.cos(wrap(this.yaw - (away + Math.PI))), sense = (this.kind === 'mouse' ? 8.4 : 6.6) * threat.noise * lerp(.72, 1.12, facing * .5 + .5); this.fear = clamp(this.fear + dt * (d < sense ? 1.1 + (1 - d / sense) * 2.4 : -.5)); if (d < 1.1) this.fear = 1; if (this.fear >= 1) { this.flee = this.kind === 'mouse' ? 2.6 : 2.2; this.wait = 0; } }
    this.flee = Math.max(0, this.flee - dt); if (!this.flee && this.fear >= 1) this.fear = .35;
    const fleeing = this.flee > 0, ok = (a, r) => !allowed || allowed(this.x + Math.cos(a) * r, this.z + Math.sin(a) * r);
    const choose = (r) => { const base = fleeing ? away + (Math.random() - .5) * .9 : this.lure && Math.random() < .75 ? Math.atan2(this.lure.z - this.z, this.lure.x - this.x) + (Math.random() - .5) * .7 : Math.random() * TAU; for (let i = 0; i < 9; i++) { const a = base + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .5; if (ok(a, r)) return a; } return null; };
    if (this.kind === 'frog') {
      if (this.hop) {
        const h = this.hop; h.t += dt / h.time; const q = clamp(h.t); this.x = lerp(h.x0, h.x1, q); this.z = lerp(h.z0, h.z1, q); const g = this.terrain.height(h.x1, h.z1); this.y = Math.max(lerp(h.y0, g, q) + Math.sin(q * Math.PI) * h.high, this.terrain.height(this.x, this.z)); this.body.rotation.x = -Math.cos(q * Math.PI) * .5 * smooth(0, .12, q) * smooth(1, .85, q); if (h.t >= 1) { this.hop = null; this.landed = .22; this.wait = fleeing ? .1 : calm ? 3 + Math.random() * 4 : 1.8 + Math.random() * 3.4; }
      } else { this.body.rotation.x = damp(this.body.rotation.x, 0, 20, dt); this.wait -= dt; this.y = damp(this.y, this.terrain.height(this.x, this.z), 14, dt); if (this.wait <= 0) { const r = fleeing ? 2.9 : calm ? 1 : 1.5, a = choose(r); if (a != null) this.jump(a, r, fleeing ? .33 : .36); else this.wait = .5; } }
      // Folds deep to land and just before it goes; between hops the throat flutters, the eyes blink and it shifts its gaze.
      this.landed = Math.max(0, (this.landed || 0) - dt); const still = !this.hop && !this.flee, ready = still && this.wait < .18 ? 1 - this.wait / .18 : 0, glance = noise(this.t * .35, 5);
      this.crouch = damp(this.crouch || 0, Math.max(Math.sin(this.landed / .22 * Math.PI) * 1.2, ready * .9, this.fear * .7), 22, dt); this.look = damp(this.look || 0, still ? (glance > .25 ? .16 : glance < -.25 ? -.16 : 0) : 0, 6, dt);
      this.blink = (this.blink ?? 2) - dt; if (this.blink < -.2) this.blink = 2 + Math.random() * 4;
      this.model.pose({ air: this.hop ? clamp(this.hop.t) : null, crouch: this.crouch, throat: .5 + .5 * Math.sin(this.t * (13 + this.fear * 6)) * smooth(-.4, .2, noise(this.t * .5, 9)), blink: this.blink < 0 ? Math.sin(-this.blink / .2 * Math.PI) : 0, look: this.look });
    } else {
      this.wait -= dt; let want = 0;
      if (fleeing) { want = 6.1; if (this.wait <= 0) { this.goal = choose(3) ?? away + Math.PI; this.wait = .35 + Math.random() * .3; } }
      else if (this.wait <= 0) { this.run = this.run ? 0 : 1; this.goal = choose(2.5) ?? this.yaw + Math.PI; this.wait = this.run ? .5 + Math.random() * 1.1 : 1.4 + Math.random() * 2.8; }
      if (!fleeing) want = this.run ? 1.9 : 0; if (calm && want) want = 2.6; if (want && !ok(this.goal ?? this.yaw, 1.2)) this.goal = choose(2) ?? this.yaw + Math.PI;
      this.speed = damp(this.speed, want, 9, dt); if (want) this.yaw += wrap((this.goal ?? this.yaw) - this.yaw) * (1 - Math.exp(-9 * dt)); this.x += Math.cos(this.yaw) * this.speed * dt; this.z += Math.sin(this.yaw) * this.speed * dt; this.terrain.resolve(this, .35); this.stride = (this.stride || 0) + this.speed * dt * 12;
      const run = smooth(.2, 2.5, this.speed), up = !run && Math.sin(this.t * .7) > .55 ? 1 : 0; this.upright = damp(this.upright || 0, Math.max(up, this.fear * .6) * (1 - run), 6, dt); this.y = damp(this.y, this.terrain.height(this.x, this.z), 18, dt);
      const calmly = (1 - run) * (1 - this.fear), spin = wrap(this.yaw - (this.faced ?? this.yaw)) / Math.max(dt, .001); this.faced = this.yaw; this.bent = damp(this.bent || 0, clamp(-spin * .07, -.5, .5), 8, dt); this.wash = damp(this.wash || 0, this.upright > .5 && noise(this.t * .5, 4) > .1 ? calmly : 0, 6, dt); this.gazed = damp(this.gazed || 0, noise(this.t * .6, 8) * .7 * calmly, 9, dt);
      this.model.pose({ t: this.t, stride: this.stride, run: smooth(.1, .9, this.speed), gallop: smooth(2.6, 4.6, this.speed), upright: this.upright, wash: this.wash, lookY: this.gazed, sniff: Math.sin(this.t * 26) * .022 * smooth(-.1, .3, noise(this.t * .9, 2)) * (.3 + calmly), turn: this.bent, breath: Math.sin(this.t * 9) * .008 });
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

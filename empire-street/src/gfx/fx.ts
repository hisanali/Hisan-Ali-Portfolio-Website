import * as THREE from 'three';
import { MAT } from './builder';

const dummy = new THREE.Object3D();
const col = new THREE.Color();

interface Particle {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  life: number; max: number; size: number; gravity: number; spin: number; color: number;
}

/** Pooled, instanced particles: confetti, sparkles, steam. */
export class Particles {
  private mesh: THREE.InstancedMesh;
  /** Steam and smoke: soft round wisps that fade away. */
  private wisps: THREE.InstancedMesh;
  private list: Particle[] = [];
  private capacity = 320;

  constructor(scene: THREE.Scene) {
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), MAT.instanced, this.capacity);
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.setColorAt(0, col.set(0xffffff));
    this.mesh.count = 0;
    scene.add(this.mesh);
    this.wisps = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 10, 7), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.2, depthWrite: false }), 48);
    this.wisps.frustumCulled = false; this.wisps.setColorAt(0, col.set(0xffffff)); this.wisps.count = 0; this.wisps.visible = false;
    scene.add(this.wisps);
  }

  spawn(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, color: number, gravity = 9) {
    if (this.list.length >= this.capacity) return;
    this.list.push({ x, y, z, vx, vy, vz, life, max: life, size, gravity, spin: Math.random() * 6, color });
  }

  burst(x: number, y: number, z: number, colors: number[], n: number, speed = 3.2, size = 0.11) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = speed * (0.4 + Math.random() * 0.6);
      this.spawn(x, y, z, Math.cos(a) * r, 2.5 + Math.random() * 3.5, Math.sin(a) * r, 0.6 + Math.random() * 0.5,
        size * (0.7 + Math.random() * 0.6), colors[i % colors.length]);
    }
  }

  puff(x: number, y: number, z: number, color = 0xffffff) {
    this.spawn(x + (Math.random() - 0.5) * 0.3, y, z + (Math.random() - 0.5) * 0.3,
      (Math.random() - 0.5) * 0.3, 0.7 + Math.random() * 0.4, (Math.random() - 0.5) * 0.3, 0.9, 0.14, color, -0.4);
  }

  update(dt: number) {
    let n = 0, soft = 0;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i];
      p.life -= dt;
      if (p.life <= 0) { this.list[i] = this.list[this.list.length - 1]; this.list.pop(); continue; }
      p.vy -= p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (p.y < 0.05 && p.gravity > 0) { p.y = 0.05; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6; }
    }
    for (const p of this.list) {
      const k = p.life / p.max;
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.spin + p.life * 5, p.spin * 2 + p.life * 4, 0);
      if (p.gravity < 0) {
        if (soft >= 48) continue;
        dummy.scale.setScalar(p.size * (0.5 + (1 - k) * 1.3) * Math.min(1, k * 3)); dummy.updateMatrix();
        this.wisps.setMatrixAt(soft, dummy.matrix); this.wisps.setColorAt(soft++, col.set(p.color)); continue;
      }
      dummy.scale.setScalar(p.size * Math.min(1, k * 2.5));
      dummy.updateMatrix();
      this.mesh.setMatrixAt(n, dummy.matrix);
      this.mesh.setColorAt(n, col.set(p.color));
      n++;
    }
    this.wisps.count = soft; this.wisps.visible = soft > 0;
    if (soft) this.wisps.instanceMatrix.needsUpdate = this.wisps.instanceColor!.needsUpdate = true;
    this.mesh.count = n;
    this.mesh.visible = n > 0;
    if (n) {
      for (const attribute of [this.mesh.instanceMatrix, this.mesh.instanceColor!]) {
        attribute.clearUpdateRanges();
        attribute.addUpdateRange(0, n * attribute.itemSize);
        attribute.needsUpdate = true;
      }
    }
  }
}

interface FloatItem { el: HTMLElement; pos: THREE.Vector3; t: number; dur: number; active: boolean }

/** "+$24" style popups: DOM nodes pinned to world positions (crisp at any resolution). */
export class FloatText {
  private items: FloatItem[] = [];
  private v = new THREE.Vector3();

  constructor(private layer: HTMLElement) {}

  show(x: number, y: number, z: number, text: string, cls = '') {
    let it = this.items.find((i) => !i.active);
    if (!it) {
      if (this.items.length > 24) return;
      const el = document.createElement('div');
      this.layer.appendChild(el);
      it = { el, pos: new THREE.Vector3(), t: 0, dur: 1, active: false };
      this.items.push(it);
    }
    it.el.className = 'float-text ' + cls;
    it.el.textContent = text;
    it.pos.set(x, y, z);
    it.t = 0;
    it.dur = 1.1;
    it.active = true;
    it.el.style.display = 'block';
  }

  update(dt: number, camera: THREE.Camera, w: number, h: number) {
    for (const it of this.items) {
      if (!it.active) continue;
      it.t += dt;
      if (it.t >= it.dur) { it.active = false; it.el.style.display = 'none'; continue; }
      const k = it.t / it.dur;
      this.v.copy(it.pos);
      this.v.y += k * 1.3;
      this.v.project(camera);
      const sx = (this.v.x * 0.5 + 0.5) * w;
      const sy = (-this.v.y * 0.5 + 0.5) * h;
      const scale = k < 0.15 ? 0.6 + (k / 0.15) * 0.5 : 1.1 - Math.min(0.1, (k - 0.15) * 0.4);
      it.el.style.transform = `translate(-50%, -50%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      it.el.style.opacity = k > 0.7 ? String(1 - (k - 0.7) / 0.3) : '1';
    }
  }
}

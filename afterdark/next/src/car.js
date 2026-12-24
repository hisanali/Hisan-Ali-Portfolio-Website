// The visible SUV: panels, cabin, hinged driver's door, steering wheel, four turning wheels, live instruments. Arrives after control.
import * as THREE from 'three';
import { open } from './unpack.js';

export const HINGE = [.935, 0, 1.105], WHEEL = { c: [.45, 1.295, .624], r: .182, tilt: .4153 }; // metres in the car's own frame, +x is its left
export function meshes(p, mats) { // shared by every vehicle pack
  const out = []; for (const e of p.head.parts) {
    const n = e.v, P = p.i16(n, 3), N = p.i8(n, 3), C = p.i8(n, 5), code = p.raw(e.i * 2), pos = new Float32Array(n * 3), nor = new Int8Array(n * 3), col = new Float32Array(n * 3), rm = new Uint8Array(n * 2), ix = n > 65535 ? new Uint32Array(e.i) : new Uint16Array(e.i);
    for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) { pos[i * 3 + c] = e.lo[c] + (P[i * 3 + c] & 65535) / 65535 * (e.hi[c] - e.lo[c]); nor[i * 3 + c] = N[i * 3 + c]; const q = (C[i * 5 + c] & 255) / 255; col[i * 3 + c] = q * q; } rm[i * 2] = C[i * 5 + 3]; rm[i * 2 + 1] = C[i * 5 + 4]; }
    for (let i = 0, hw = 0; i < e.i; i++) { const c = code[i] | code[e.i + i] << 8; ix[i] = hw - c; if (!c) hw++; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3, true)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('rm', new THREE.BufferAttribute(rm, 2, true)); if (e.k >= 6) { const u = new Float32Array(n * 2); for (let i = 0; i < n; i++) { u[i * 2] = col[i * 3]; u[i * 2 + 1] = col[i * 3 + 1]; } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); }
    g.setIndex(new THREE.BufferAttribute(ix, 1)); const m = new THREE.Mesh(g, mats[e.k]); m.castShadow = e.k < 2; m.receiveShadow = e.k !== 2; if (e.k === 2) m.renderOrder = 3; m.userData.g = e.g; m.userData.k = e.k; out.push(m);
  } return out;
}
export function carMaterials(color, tier) {
  const rm = m => { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 rm; varying vec2 vRm;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRm = rm;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRm;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vRm.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vRm.y;'); }; m.customProgramCacheKey = () => 'rm'; return m; };
  const lamp = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .18 }); const L = lamp.userData.on = { value: new THREE.Vector4(0, .25, 0, 0) };
  lamp.onBeforeCompile = s => { s.uniforms.on = L; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 rm; varying float vK, vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = rm.y; vS = position.x;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK, vS; uniform vec4 on;').replace('#include <emissivemap_fragment>', 'if ( vK < .4 ) totalEmissiveRadiance = vec3( 1., .95, .86 ) * on.x * 7.; else if ( vK < .8 ) totalEmissiveRadiance = vec3( 1., .03, .02 ) * on.y * 4.; else totalEmissiveRadiance = vec3( 1., .36, .02 ) * ( vS > 0. ? on.z : on.w ) * 5.;'); };
  const paint = tier ? new THREE.MeshPhysicalMaterial({ color, metalness: .55, roughness: .38, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.35 }) : new THREE.MeshStandardMaterial({ color, metalness: .5, roughness: .22, envMapIntensity: 1.35 });
  return { 0: paint, 1: rm(new THREE.MeshStandardMaterial({ vertexColors: true })), 2: new THREE.MeshStandardMaterial({ color: 0x0b1114, transparent: true, opacity: .40, roughness: .03, metalness: .1, envMapIntensity: 1.6, depthWrite: false }), 3: lamp };
}
export class Car {
  constructor(tier, color = 0x101a2c) { this.tier = tier; this.root = new THREE.Group(); this.frame = new THREE.Group(); this.root.add(this.frame); this.mats = carMaterials(color, tier); this.open = 0; this.wheels = []; this.shown = -1; }
  async far() { this.low = this.build(meshes(await open('assets/suv-far.bin'), this.mats), 1); }
  async near() {
    const c = this.dial = document.createElement('canvas'); c.width = 512; c.height = 160; const t = this.dialT = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = document.createElement('canvas'); s.width = 512; s.height = 128; this.mapC = s; const u = this.mapT = new THREE.CanvasTexture(s); u.colorSpace = THREE.SRGBColorSpace;
    const scr = m => new THREE.MeshBasicMaterial({ map: m, color: 0xcccccc }); this.mats[6] = scr(t); this.mats[7] = scr(u); const p = await open('assets/suv.bin'); this.high = this.build(meshes(p, this.mats), 0); if (this.low) { this.frame.remove(this.low.body); this.low.wheels.forEach(w => this.frame.remove(w)); } this.instruments({ kmh: 0, gear: 'P', rpm: 700 }, 9);
  }
  build(list, low) {
    const o = { body: new THREE.Group(), door: new THREE.Group(), steer: new THREE.Group(), wheels: [] }; o.door.position.set(...HINGE); o.steer.position.set(...WHEEL.c); o.body.add(o.door, o.steer); const inv = new THREE.Matrix4().makeTranslation(-WHEEL.c[0], -WHEEL.c[1], -WHEEL.c[2]);
    for (const m of list) { const g = m.userData.g; if (g === 'door') { m.geometry.translate(-HINGE[0], -HINGE[1], -HINGE[2]); o.door.add(m); } else if (g === 'steer') { m.geometry.applyMatrix4(inv); o.steer.add(m); } else if (g === 'wheel') { m.geometry.translate(-.86, -.42, -1.70); for (const [x, z] of [[.86, 1.70], [-.86, 1.70], [.86, -1.36], [-.86, -1.36]]) { const w = new THREE.Group(), s = new THREE.Group(), k = new THREE.Mesh(m.geometry, m.material); k.castShadow = true; k.receiveShadow = true; if (x < 0) k.rotation.y = Math.PI; s.add(k); w.add(s); w.position.set(x, .42, z); w.userData = { s, x, z }; this.frame.add(w); o.wheels.push(w); } } else o.body.add(m); }
    this.frame.add(o.body); if (!this.high) { this.parts = o; } if (!low) this.parts = o; return o;
  }
  setDoor(a) { this.open = a; if (this.parts) this.parts.door.rotation.y = -a; }
  /** d: the Drive. body moves on its springs, wheels stay on the road */
  update(d) {
    this.root.position.set(d.x, 0, d.z); this.root.rotation.y = d.yaw; const P = this.parts; if (!P) return; const b = P.body; b.position.y = d.y; b.rotation.set(-d.pitch, 0, d.roll); b.updateMatrix();
    P.wheels.forEach((w, i) => { const q = d.w[i]; w.position.y = Math.min(q.g + .42 + Math.max(0, -q.c - .09), d.y + .60); w.rotation.y = i < 2 ? d.steer : 0; w.userData.s.rotation.x = q.spin; }); if (P.steer) { P.steer.rotation.set(-WHEEL.tilt * 0, 0, 0); P.steer.quaternion.setFromAxisAngle(AX, -d.steer * 8.2); }
    const L = this.mats[3].userData.on.value; L.y = d.brk > .05 || d.lights === 0 ? (d.brk > .05 ? 1 : 0) : .28; L.x = d.lights || 0; this.inst = (this.inst || 0) + 1;
  }
  instruments(d, force) {
    const v = Math.round(d.kmh); if (!this.dial || !force && v === this.shown && d.gear === this.gearShown) return; this.shown = v; this.gearShown = d.gear;
    const g = this.dial.getContext('2d'), W = 512, H = 160; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#04070c'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.fillStyle = '#eef4ff'; g.font = '700 74px system-ui,sans-serif'; g.fillText(v, W / 2, 92); g.font = '600 20px system-ui,sans-serif'; g.fillStyle = '#8fa3bd'; g.fillText('km/h', W / 2, 118); g.lineWidth = 9; g.strokeStyle = '#1b2738'; g.beginPath(); g.arc(W / 2, 84, 74, 2.5, 6.92); g.stroke(); g.strokeStyle = v > 120 ? '#ff6b4a' : '#59c7ff'; g.beginPath(); g.arc(W / 2, 84, 74, 2.5, 2.5 + 4.42 * Math.min(1, v / 200)); g.stroke(); g.fillStyle = '#eef4ff'; g.font = '700 40px system-ui,sans-serif'; g.fillText(d.gear, 420, 96); g.font = '600 24px system-ui,sans-serif'; g.fillStyle = '#8fa3bd'; g.fillText(d.clock || '17:42', 92, 82); g.fillText(d.fuel || '', 92, 114); this.dialT.needsUpdate = true;
    if (force) { const m = this.mapC.getContext('2d'); m.setTransform(1, 0, 0, 1, 0, 0); m.fillStyle = '#08101a'; m.fillRect(0, 0, 512, 128); m.fillStyle = '#dfe8f5'; m.font = '600 24px system-ui,sans-serif'; m.fillText('Muttrah Corniche', 24, 48); m.fillStyle = '#8fa3bd'; m.font = '500 19px system-ui,sans-serif'; m.fillText('31°', 24, 88); this.mapT.needsUpdate = true; }
  }
}
const AX = new THREE.Vector3(0, -Math.sin(WHEEL.tilt), Math.cos(WHEEL.tilt)).normalize();

// What a motor car leaves in the air: blue smoke behind it, and two long beams in the mist ahead.
import * as THREE from '../vendor/three.module.js';
import { volU } from './fx.js';
import { U, VOL_GLSL } from './gfx.js';

const V = THREE.Vector3, { damp, lerp } = THREE.MathUtils, a = new V(), b = new V(), R = Math.random, LAMP = [0.335, 0.842, 2.29], TAIL = [-0.262, 0.402, -0.72];
export class Exhaust {
  constructor(scene, n = 40) {
    this.n = n; this.i = 0; this.p = Array.from({ length: n }, () => ({ t: 9, life: 1, p: new V(), v: new V(), s: 0, k: 0 })); const q = new THREE.PlaneGeometry(2, 2), g = this.g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('iP', new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4)); g.setAttribute('iS', new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3)); g.instanceCount = 0;
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: volU(),
      vertexShader: `${VOL_GLSL} attribute vec4 iP; attribute vec3 iS; varying vec2 vQ; varying float vA, vR; varying vec3 vL; void main(){ vec4 irr=volIrr(iP.xyz+vec3(0.0,0.3,0.0)); vL=irr.rgb*0.15+vec3(0.052,0.062,0.084)*(0.45+0.75*uMoon)*(0.35+irr.a); vec4 v=viewMatrix*vec4(iP.xyz,1.0); vA=iS.x*smoothstep(0.35,1.6,-v.z); vR=iS.z*40.0; vQ=position.xy; float a=iS.y; v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*iP.w; gl_Position=projectionMatrix*v; }`,
      fragmentShader: 'varying vec2 vQ; varying float vA,vR; varying vec3 vL; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ float r=length(vQ); if(r>1.0) discard; float d=n(vQ*1.8+vR)*0.6+n(vQ*4.2+vR)*0.4; gl_FragColor=vec4(vL,vA*pow(max(1.0-r,0.0),1.4)*smoothstep(0.15,0.75,d)*2.0); }' })); this.m.frustumCulled = false; this.m.renderOrder = 6; this.m.layers.enable(2); scene.add(this.m);
  }
  clear() { for (const p of this.p) p.t = 9; this.g.instanceCount = 0; }
  puff(C, n, k) { for (let j = 0; j < n; j++) { const p = this.p[this.i++ % this.n], s = Math.sin(C.yaw), c = Math.cos(C.yaw); C.at(TAIL, p.p); const o = 0.55 + R() * 0.45, side = (R() - 0.5) * 0.25; p.v.set(-s * o + c * side + s * C.v * 0.35, -0.04 + R() * 0.12, -c * o - s * side + c * C.v * 0.35); p.t = -j * 0.02; p.life = 1.5 + R() * 1.1; p.k = k; p.a = R() * 6.28; p.w = (R() - 0.5) * 1.4; p.r = R(); } }
  update(dt) {
    const P = this.g.attributes.iP, S = this.g.attributes.iS; let n = 0; for (const p of this.p) { if (p.t >= p.life) continue; p.t += dt; if (p.t < 0) continue; const u = p.t / p.life; if (u >= 1) continue; const f = Math.exp(-2.6 * dt); p.v.x = lerp(0.16, p.v.x, f); p.v.z = lerp(0.05, p.v.z, f); p.v.y = lerp(0.24, p.v.y, f); p.p.addScaledVector(p.v, dt); p.a += p.w * dt; P.setXYZW(n, p.p.x, p.p.y, p.p.z, 0.035 + 0.52 * u ** 0.72 * (0.8 + 0.4 * p.r)); S.setXYZ(n++, 0.42 * p.k * Math.min(1, u * 12) * (1 - u) ** 1.7, p.a, p.r); }
    this.g.instanceCount = n; this.m.visible = n > 0; if (n) P.needsUpdate = S.needsUpdate = true;
  }
}

/** The light of the lamps on the mist, and on whatever they are turned to. */
export class Beam {
  constructor(scene) {
    const L = 11, g = new THREE.CylinderGeometry(1, 0.045, L, 40, 14, true); g.translate(0, L / 2, 0); g.rotateX(Math.PI / 2); const P = g.attributes.position; /* narrow at the lamp, 1.7 m wide at the end */ for (let i = 0; i < P.count; i++) { const z = P.getZ(i), r = Math.hypot(P.getX(i), P.getY(i)) || 1, w = lerp(0.075, 1.7, z / L); P.setX(i, P.getX(i) / r * w); P.setY(i, P.getY(i) / r * w); } g.computeVertexNormals();
    this.k = { value: 0 }; const cone = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { k: this.k, uTime: U.uTime, uWild: U.uWild }, vertexShader: 'varying vec3 vN,vV,vP; varying float vZ; void main(){ vec4 v=modelViewMatrix*vec4(position,1.0); vV=-v.xyz; vN=normalMatrix*normal; vZ=position.z/11.0; vP=(modelMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*v; }',
      fragmentShader: 'uniform float k,uTime,uWild; varying vec3 vN,vV,vP; varying float vZ; void main(){ float f=min(1.0,abs(dot(normalize(vN),normalize(vV)))), a=pow(f,2.4)*pow(max(1.0-vZ,0.0),1.7)*smoothstep(0.0,0.02,vZ)*smoothstep(0.4,2.2,length(vV)); a*=0.82+0.18*sin(vP.x*0.9+vP.z*1.3+uTime*0.5)*sin(vP.y*3.0+uTime*0.3); gl_FragColor=vec4(vec3(1.0,0.74,0.42)*a*k*(0.13+0.07*uWild),1.0); }' });
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), G = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [t, v] of [[0, 1], [0.06, 0.62], [0.14, 0.27], [0.3, 0.095], [0.55, 0.026], [0.8, 0.005], [1, 0]]) G.addColorStop(t, `rgba(255,${200 - 40 * t | 0},${130 - 50 * t | 0},${v})`); x.fillStyle = G; x.fillRect(0, 0, 128, 128); const T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace;
    this.l = [1, -1].map(s => { const m = new THREE.Mesh(g, cone); m.matrixAutoUpdate = false; m.renderOrder = 6; const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: T, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); h.renderOrder = 7; scene.add(m, h); return { s, m, h }; });
  }
  set(C, cam) {
    const k = C.group.visible ? C.glow || 0 : 0; this.k.value = k; for (const { s, m, h } of this.l) { m.visible = h.visible = k > 0.01; if (!m.visible) continue; m.matrix.makeRotationX(0.035).setPosition(s * LAMP[0], LAMP[1], LAMP[2]).premultiply(C.box.matrixWorld); m.matrixWorldNeedsUpdate = true; C.at([s * LAMP[0], LAMP[1], LAMP[2] + 0.02], h.position); if (cam) { a.set(0, 0, 1).transformDirection(C.box.matrixWorld); b.copy(cam.position).sub(h.position); const d = b.length(), f = Math.max(0, a.dot(b.divideScalar(d))); h.scale.setScalar(0.30 + 0.75 * f ** 3 + 0.012 * d); h.material.opacity = k * Math.min(1, f * 6) * (0.35 + 0.65 * f ** 4); } }
    const B = U.uBeam.value, D = U.uBeamD.value; if (k > 0.01) { C.at([0, LAMP[1], LAMP[2]], a); a.y += 0.05; B.set(a.x, a.y, a.z, k); D.set(0, -0.085, 1).transformDirection(C.box.matrixWorld); } else B.w = 0;
  }
}

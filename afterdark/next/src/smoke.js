// Smoke off the charcoal and steam off the tea: soft puffs that rise, lean with the wind and thin out. All of it moves on the graphics chip.
import * as THREE from 'three';
import { spotAt } from './venues.js';
import { MAJMAR } from './omanplan.js';
import { OLD } from './oldplan.js';
const FROM = [['market', -11.0, 6.52, 1.15, 1, 34], ['market', -16.0, -2.6, 2.9, .5, 12], ['karak', -1.5, 5.6, 1.45, .42, 14], ['karak', 1.9, 5.7, 1.45, .35, 10]];
const FAR = 80, AT = [[-245, 70], [-190, 326], ...MAJMAR];
for (const [i, x, z, y, s, n] of [[0, .68, 3.0, .9, .16, 16], [0, .68, 4.5, .9, .1, 9], [1, 7.2, 3.02, 1.02, .02, 7]]) FROM.push([null, OLD[i].x0 + x, OLD[i].z0 + z, y, s, n]); for (const R of OLD) AT.push([R.x0, R.z0]);
for (const [x, z] of MAJMAR) FROM.push([null, x, z, .46, .22, 14]);
export class Smoke {
  constructor(scene, time) {
    const p = [], a = [], T = document.createElement('canvas'); T.width = T.height = 64; const c = T.getContext('2d'); for (let i = 0; i < 26; i++) { const t = i * 2.4, r = 4 + (i * 7 % 13), x = 32 + Math.cos(t) * r, y = 32 + Math.sin(t) * r, s = 9 + i % 6, g = c.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }
    for (const [k, x, z, y, s, n] of FROM) for (let i = 0; i < n; i++) { const [X, Z] = (k ? spotAt : (_, u, v) => [u, v])(k, x + (Math.random() - .5) * (s > .9 ? 1.3 : .2), z + (Math.random() - .5) * .2); p.push(X, y, Z); a.push(i / n, s, Math.random()); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('a', new THREE.Float32BufferAttribute(a, 3)); g.computeBoundingSphere(); g.boundingSphere.radius += 6;
    this.u = { t: time, map: { value: new THREE.CanvasTexture(T) }, lit: { value: 1 }, h: { value: 600 } }; this.mesh = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, vertexShader: `attribute vec3 a; uniform float t, h; varying float k; varying float r; void main(){ float g=fract(a.x+t*(.10+.03*a.z)); vec3 p=position; float up=pow(g,.8)*3.4*mix(.45,1.,a.y); p.y+=up; p.x+=(.55+.35*sin(t*.31))*g*g*3.*a.y+sin(g*9.+a.z*20.)*.10; p.z+=.5*g*g*a.y+cos(g*8.+a.z*30.)*.10; k=smoothstep(0.,.10,g)*pow(1.-g,1.4)*mix(.30,.52,a.y); r=a.z*6.28+g*1.5; vec4 v=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; k*=smoothstep(.5,2.2,-v.z); gl_PointSize=min(420.,h*projectionMatrix[1][1]*(.10+.85*g)*mix(.6,1.,a.y)/max(.3,-v.z)); }`, fragmentShader: `uniform sampler2D map; uniform float lit; varying float k, r; void main(){ vec2 q=gl_PointCoord-.5; q=mat2(cos(r),sin(r),-sin(r),cos(r))*q+.5; float m=texture2D(map,q).a*k; if(m<.004) discard; gl_FragColor=vec4(vec3(.78,.76,.73)*lit,m); #include <colorspace_fragment>\n }`.replace('#include', '\n#include') })); this.mesh.renderOrder = 6; scene.add(this.mesh);
  }
  update(cam, day, hour, height) { const p = cam.position; this.mesh.visible = hour > 6 && AT.some(([x, z]) => Math.hypot(p.x - x, p.z - z) < FAR + 15); this.u.lit.value = .10 + .62 * day; this.u.h.value = height * .5; }
}

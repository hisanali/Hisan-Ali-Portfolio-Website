// The small loose things on the ground round the player: gravel, dry leaves, grass tufts, shells on the sand.
// Every spot has its own dice, so the same leaf lies in the same place each time you walk past, and nothing repeats.
// They gather against walls and kerbs, thin out on swept paving, and grow out of nothing at the edge of sight.
import * as THREE from 'three';
import { height, surface, solid } from './ground.js';
import { ROOMS as LOTROOMS } from './lots.js';
import { OLD } from './oldplan.js';
const ROOMS = [...LOTROOMS, ...OLD];
import { GROUND, ROADS } from './map.js';
const V = THREE.Vector3, h1 = (x, z, k) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(z | 0, 668265263) ^ Math.imul(k, 1274126177); h = Math.imul(h ^ h >>> 13, 1103515245); h = Math.imul(h ^ h >>> 16, 2246822519); return ((h ^ h >>> 15) >>> 0) / 4294967296; };
const soft = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), a = (p, q) => h1(i + p, j + q, 9); return (a(0, 0) * (1 - s) + a(1, 0) * s) * (1 - t) + (a(0, 1) * (1 - s) + a(1, 1) * s) * t; };
const geo = (p, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(i); g.computeVertexNormals(); return g; };
/** a chipped stone, a leaf that has dried and curled, a tuft of thin blades */
const chip = k => { const g = new THREE.OctahedronGeometry(1, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = .72 + .5 * h1(Math.round(x * 9) + k * 7, Math.round(z * 9) + Math.round(y * 9) * 31, 3); p.setXYZ(i, x * q, y * q * .62 + .28, z * q); } g.computeVertexNormals(); return g; };
const leaf = () => { const p = [], i = [], n = 4; for (let k = 0; k <= n; k++) { const t = k / n, w = Math.sin(Math.PI * Math.min(1, t * .92 + .06)) * .34, y = .05 + .34 * (t - .45) ** 2 * 2; p.push(-w, y + w * .45, t * 2 - 1, 0, y, t * 2 - 1, w, y + w * .7, t * 2 - 1); if (k < n) { const a = k * 3; i.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a + 1, a + 4, a + 2, a + 2, a + 4, a + 5); } } return geo(p, i); };
const tuft = () => { const p = [], i = []; for (let k = 0; k < 11; k++) { const a = h1(k, 1, 5) * 6.283, l = .5 + h1(k, 2, 5) * .7, o = .16 + h1(k, 3, 5) * .55, c = Math.cos(a), s = Math.sin(a), w = .022, b = p.length / 3, r = .1 * h1(k, 4, 5); p.push(c * r - s * w, 0, s * r + c * w, c * r + s * w, 0, s * r - c * w, c * (r + o * .4) - s * w * .7, l * .62, s * (r + o * .4) + c * w * .7, c * (r + o * .4) + s * w * .7, l * .62, s * (r + o * .4) - c * w * .7, c * (r + o), l * .9, s * (r + o)); i.push(b, b + 2, b + 1, b + 1, b + 2, b + 3, b + 2, b + 4, b + 3); } return geo(p, i); };
export class Scatter {
  constructor(scene, tier) {
    this.R = tier ? 17 : 9; this.n = tier ? [2600, 520, 420] : [420, 160, 110]; this.at = [1e9, 1e9]; this.u = { t: { value: 0 }, R: { value: this.R }, me: { value: new V() } };
    this.sets = [chip(1), leaf(), tuft()].map((g, k) => { const m = new THREE.MeshStandardMaterial({ roughness: .95, side: k ? THREE.DoubleSide : THREE.FrontSide }); m.onBeforeCompile = s => { Object.assign(s.uniforms, { sct: this.u.t, scR: this.u.R, scM: this.u.me }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float sct, scR; uniform vec3 scM;').replace('#include <begin_vertex>', `#include <begin_vertex>\n{ vec3 o=instanceMatrix[3].xyz; transformed*=smoothstep(scR,scR*.72,distance(o.xz,scM.xz)); ${k === 2 ? 'float s=sin(sct*1.9+o.x*1.3+o.z*.7)+.5*sin(sct*4.3+o.x*3.1); transformed.x+=s*.05*position.y*position.y;' : ''} }`); }; m.customProgramCacheKey = () => 'sc' + (k === 2);
      const o = new THREE.InstancedMesh(g, m, this.n[k]); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.setColorAt(0, new THREE.Color(1, 1, 1)); o.count = 0; o.frustumCulled = false; o.receiveShadow = true; o.castShadow = tier && k === 2; scene.add(o); return o; });
  }
  fill(px, pz) {
    const R = Math.ceil(this.R), X = Math.floor(px), Z = Math.floor(pz), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new V(), S = new V(), C = new THREE.Color(), c = [0, 0, 0];
    const put = (k, x, z, y, s, sy, col, seed) => { const o = this.sets[k]; if (c[k] >= this.n[k]) return; E.set((h1(seed, 1, 7) - .5) * (k ? .5 : 1.2), h1(seed, 2, 7) * 6.283, (h1(seed, 3, 7) - .5) * (k === 1 ? .9 : .4)); M.compose(P.set(x, y, z), Q.setFromEuler(E), S.set(s, s * sy, s * (.75 + .5 * h1(seed, 4, 7)))); o.setMatrixAt(c[k], M); o.setColorAt(c[k]++, C.setHex(col).multiplyScalar(.72 + .5 * h1(seed, 5, 7))); };
    const q = this.R + 1, bare = GROUND.filter(g => g.mat === 'sand' && g.x0 < X + q && g.x1 > X - q && g.z0 < Z + q && g.z1 > Z - q), ways = ROADS.filter(r => r.span), earth = (x, z) => bare.some(g => x > g.x0 && x < g.x1 && z > g.z0 && z < g.z1) && !ways.some(r => { const h = r.w + r.pv + .3, [u, v] = r.ew ? [x, z] : [z, x]; return u > r.span[0] - .3 && u < r.span[1] + .3 && Math.abs(v - r.c) < h; });
    // nearest rings first, so if there is ever too much it is the far edge that goes without
    const spots = []; for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) { const d = i * i + j * j; if (d < this.R * this.R) spots.push([d, X + i, Z + j]); } spots.sort((a, b) => a[0] - b[0]);
    for (const [, i, j] of spots) {
      let on = surface(i + .5, j + .5); if (on === 'pave' && bare.length && earth(i + .5, j + .5)) on = 'earth'; if (ROOMS.some(r => i > r.x0 - 1.2 && i < r.x1 + .2 && j > r.z0 - 1.2 && j < r.z1 + .2)) continue; const lush = soft(i * .13, j * .13), wall = on === 'pave' && (solid(i + 1.3, .4, j + .5) || solid(i - .3, .4, j + .5) || solid(i + .5, .4, j + 1.3) || solid(i + .5, .4, j - .3));
      const n = on === 'earth' ? 2.5 + 7 * lush : on === 'sand' ? .5 + 1.6 * lush * lush : on === 'road' ? .16 : (wall ? 1.5 : .22) * (.25 + 1.5 * lush * lush); let k = Math.floor(n + h1(i, j, 1)); if (this.R < 12) k = Math.min(k, 3);
      for (let q = 0; q < k; q++) { const s = q * 11 + 20, x = i + h1(i, j, s), z = j + h1(i, j, s + 1), y = height(x, z), a = h1(i, j, s + 2), b = h1(i, j, s + 3), seed = (i * 7919 + j * 104729 + q * 31) | 0; if (y < -1.2 || solid(x, y + .1, z) || Math.abs(height(x + .12, z) - y) > .06 || Math.abs(height(x, z + .12) - y) > .06) continue;
        if (on === 'earth') { if (a < .20 * lush * lush + .015) put(2, x, z, y - .01, .14 + .22 * b, .8 + .5 * lush, b < .6 ? 0x8f8a4e : 0x6f7a3c, seed); else if (a > .93) put(1, x, z, y + .006, .035 + .03 * b, 1, 0x8a6a3e, seed); else put(0, x, z, y, .009 + .045 * b * b * b, 1, b < .4 ? 0xa39079 : 0x8b7a66, seed); }
        else if (on === 'sand') put(a > .97 ? 1 : 0, x, z, y, a > .97 ? .04 : .006 + .018 * b * b, .7, b > .75 ? 0xe6dccb : b > .4 ? 0xb59f86 : 0x8a7560, seed);
        else if (on === 'road') put(0, x, z, y + .002, .004 + .008 * b * b, 1, 0x77726a, seed);
        else if (a < (wall ? .55 : .7)) put(1, x, z, y + .006, .02 + .032 * b, 1, [0x8c6a35, 0xa08243, 0x6e5230, 0x7d7f45][b * 3.99 | 0], seed); else if (wall && a > .95 && lush > .6) put(2, x, z, y - .01, .05 + .08 * b, .9, 0x6f7f3e, seed); else put(0, x, z, y + .002, .003 + .009 * b * b, 1, 0x9c9184, seed); }
    }
    this.sets.forEach((o, k) => { o.count = c[k]; o.visible = !!c[k]; o.instanceMatrix.needsUpdate = true; o.instanceColor.needsUpdate = true; });
  }
  update(dt, p, off) {
    this.u.t.value += dt; this.u.me.value.set(p.x, p.y, p.z); if (off) { for (const o of this.sets) o.visible = false; this.at[0] = 1e9; return; }
    if (Math.hypot(p.x - this.at[0], p.z - this.at[1]) > (this.R < 12 ? 1.5 : 2.5)) { this.at = [p.x, p.z]; this.fill(p.x, p.z); }
  }
}
/** dust hanging in the air close by, only seen where the sun strikes it */
export class Motes {
  constructor(scene) {
    const n = 260, p = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) p[i] = Math.random() * 9; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); this.u = { t: { value: 0 }, c: { value: new V() }, col: { value: new THREE.Color() }, a: { value: 0 }, h: { value: 700 }, sun: { value: new V(0, 1, 0) } };
    const o = this.o = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: this.u, vertexShader: 'uniform float t, h, a; uniform vec3 c, sun; varying float v; void main(){ vec3 p=position; float q=fract(position.x*7.3+position.y*3.1); p+=vec3(t*(.10+.08*q)+.25*sin(t*.31+p.y*2.),.12*sin(t*.23+p.x*3.)-t*.012,t*.05+.25*cos(t*.27+p.x)); p=mod(p-c,9.)-4.5; vec4 m=viewMatrix*vec4(c+p,1.); gl_Position=projectionMatrix*m; float d=-m.z, mu=dot(normalize(p),sun); v=a*smoothstep(.5,1.3,d)*smoothstep(4.5,3.,d)*(.10+.9*pow(max(mu,0.),5.))*(.4+.6*q)*(.6+.4*sin(t*(1.+q*2.)+q*40.)); gl_PointSize=max(1.2,h*.0042*(.5+q)/max(d,.4)); if(c.y+p.y<.1||v<.004) gl_Position=vec4(2.); }', fragmentShader: 'uniform vec3 col; varying float v; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(col*v*max(0.,1.-r*r),1.); }' })); o.frustumCulled = false; o.renderOrder = 8; scene.add(o);
  }
  update(dt, cam, world, off, h) { const u = this.u; u.t.value += dt; u.c.value.copy(cam); u.sun.value.copy(world.dir); u.col.value.copy(world.sun.color); u.h.value = h; u.a.value = off ? 0 : (.14 + .3 * world.w.dust) * Math.min(1, world.sun.intensity / 2) * (1 - world.w.rain) * (1 - world.night); this.o.visible = u.a.value > .01; }
}

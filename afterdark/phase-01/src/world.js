// Corniche at the end of the day: everything here is built from numbers and small painted canvases, so it costs no download.
import * as THREE from 'three';
import { STAIR, TERRACE, RAMP, CURB, PALMS, POSTS, height } from './ground.js';

let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, V = THREE.Vector3;
export const SUN = new V(-.62, .44, -.52).normalize();
const canvas = (s, f, srgb = true, rep = true) => { const c = document.createElement('canvas'); c.width = c.height = s; f(c.getContext('2d'), s); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
const speck = (g, s, n, a) => { for (let i = 0; i < n; i++) { const v = rnd() < .5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},${a * rnd()})`; const r = 1 + rnd() * 2; g.fillRect(rnd() * s, rnd() * s, r, r); } };

/** gathers flat faces into one mesh per material */
class Build {
  constructor() { this.b = {}; }
  quad(m, a, b, c, d, col = 0xffffff, uv) {
    const B = this.b[m] ||= { p: [], n: [], u: [], c: [], i: [] }, k = B.p.length / 3, n = new V().subVectors(b, a).cross(new V().subVectors(d, a)).normalize(), C = new THREE.Color(col), w = uv || [[0, 0], [1, 0], [1, 1], [0, 1]];
    [a, b, c, d].forEach((v, i) => { B.p.push(v.x, v.y, v.z); B.n.push(n.x, n.y, n.z); B.c.push(C.r, C.g, C.b); if (uv) B.u.push(...w[i]); else { const ax = Math.abs(n.x), ay = Math.abs(n.y); B.u.push(...(ay > .7 ? [v.x, -v.z] : ax > .7 ? [v.z, v.y] : [v.x, v.y])); } });
    B.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  box(m, x0, x1, y0, y1, z0, z1, col, skip = '') {
    const v = (x, y, z) => new V(x, y, z), q = (s, a, b, c, d) => { if (!skip.includes(s)) this.quad(m, a, b, c, d, col); };
    q('t', v(x0, y1, z1), v(x1, y1, z1), v(x1, y1, z0), v(x0, y1, z0)); q('b', v(x0, y0, z0), v(x1, y0, z0), v(x1, y0, z1), v(x0, y0, z1)); q('s', v(x0, y0, z1), v(x1, y0, z1), v(x1, y1, z1), v(x0, y1, z1)); q('n', v(x1, y0, z0), v(x0, y0, z0), v(x0, y1, z0), v(x1, y1, z0)); q('e', v(x1, y0, z1), v(x1, y0, z0), v(x1, y1, z0), v(x1, y1, z1)); q('w', v(x0, y0, z0), v(x0, y0, z1), v(x0, y1, z1), v(x0, y1, z0));
  }
  geo(m, g, col = 0xffffff, mat) { // any three geometry
    if (mat) g.applyMatrix4(mat); const B = this.b[m] ||= { p: [], n: [], u: [], c: [], i: [] }, k = B.p.length / 3, C = new THREE.Color(col), P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
    for (let i = 0; i < P.count; i++) { B.p.push(P.getX(i), P.getY(i), P.getZ(i)); B.n.push(N.getX(i), N.getY(i), N.getZ(i)); B.u.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0); B.c.push(C.r, C.g, C.b); }
    if (g.index) for (const i of g.index.array) B.i.push(k + i); else for (let i = 0; i < P.count; i++) B.i.push(k + i);
  }
  done(parent, mats, cast = true) { for (const [m, B] of Object.entries(this.b)) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(B.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(B.c, 3)); g.setIndex(B.i); const o = new THREE.Mesh(g, mats[m]); o.receiveShadow = true; o.castShadow = cast && !mats[m].userData.noCast; parent.add(o); } this.b = {}; }
}

const SKY = `vec3 sky(vec3 d){ float y=max(d.y,0.), s=max(dot(d,sun),0.); vec3 lo=mix(vec3(.62,.46,.42),vec3(1.0,.60,.30),pow(max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(sun.x,0.,sun.z)))*.5+.5,0.),2.5)); vec3 c=mix(lo,vec3(.34,.42,.60),smoothstep(0.,.32,y)); c=mix(c,vec3(.10,.17,.36),smoothstep(.22,.95,y)); c+=vec3(1.,.55,.22)*pow(s,10.)*.28+vec3(1.,.72,.42)*pow(s,180.)*1.2; return c; }`;
export class World {
  constructor(scene, renderer, tier) {
    this.scene = scene; this.t = 0; scene.fog = new THREE.Fog(0xb58f7c, 45, 330);
    const sky = this.sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SUN } }, vertexShader: 'varying vec3 d; void main(){ d=normalize(position); gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww; }', fragmentShader: `varying vec3 d; uniform vec3 sun; ${SKY}
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec3 v=normalize(d); vec3 c=sky(v); if(v.y>.015){ vec2 p=v.xz/(v.y+.12)*vec2(.9,2.2); float q=n(p)*.55+n(p*2.3)*.28+n(p*5.1)*.17; float k=smoothstep(.52,.82,q)*smoothstep(.015,.16,v.y)*.55; c=mix(c,vec3(1.,.62,.44)*(.75+.5*max(dot(v,sun),0.)),k); } gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` }));
    sky.renderOrder = 5; sky.frustumCulled = false;
    { const s = new THREE.Scene(), m = sky.clone(); m.material = sky.material; s.add(m); const gr = new THREE.Mesh(new THREE.CircleGeometry(60, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x6b5644 })); gr.position.y = -3; s.add(gr); const p = new THREE.PMREMGenerator(renderer); scene.environment = p.fromScene(s, .02, .1, 1000).texture; scene.environmentIntensity = .62; p.dispose(); }
    scene.add(sky);
    const sun = this.sun = new THREE.DirectionalLight(0xffc48a, 3.5); sun.castShadow = true; const S = sun.shadow, r = 7.5; Object.assign(S.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 60 }); S.mapSize.setScalar(tier ? 2048 : 1024); S.bias = -.0004; S.normalBias = .018; S.radius = 2.2; scene.add(sun, sun.target);
    scene.add(new THREE.HemisphereLight(0x8fa6d8, 0x8a6a4c, .75)); this.tier = tier; this.materials(); this.core(); this.sea(sun);
  }
  materials() {
    const pave = canvas(512, (g, s) => { g.fillStyle = '#b8a68c'; g.fillRect(0, 0, s, s); const u = s / 8; for (let y = 0; y < 8; y++) for (let x = -1; x < 8; x++) { const X = x * u + (y % 2) * u / 2, t = rnd() * 26 - 13; g.fillStyle = `rgb(${190 + t},${172 + t},${146 + t})`; g.fillRect(X + 1.6, y * u + 1.6, u - 3.2, u - 3.2); g.fillStyle = 'rgba(255,240,214,.16)'; g.fillRect(X + 1.6, y * u + 1.6, u - 3.2, 2); g.fillStyle = 'rgba(40,26,16,.18)'; g.fillRect(X + 1.6, y * u + u - 3.6, u - 3.2, 2); } speck(g, s, 5000, .13); });
    const wall = canvas(256, (g, s) => { g.fillStyle = '#e9e2d6'; g.fillRect(0, 0, s, s); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '120,96,70' : '255,255,255'},.05)`; g.beginPath(); g.ellipse(rnd() * s, rnd() * s, 10 + rnd() * 44, 6 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); } speck(g, s, 2600, .10); });
    const road = canvas(256, (g, s) => { g.fillStyle = '#4a4744'; g.fillRect(0, 0, s, s); speck(g, s, 9000, .22); });
    const rock = canvas(256, (g, s) => { g.fillStyle = '#a58a72'; g.fillRect(0, 0, s, s); for (let i = 0; i < 130; i++) { g.strokeStyle = `rgba(${rnd() < .5 ? '50,34,24' : '230,200,170'},.16)`; g.lineWidth = 1 + rnd() * 4; g.beginPath(); const x = rnd() * s, y = rnd() * s; g.moveTo(x, y); g.lineTo(x + rnd() * 50 - 25, y + rnd() * 60); g.stroke(); } });
    pave.repeat.setScalar(1 / 3.2); wall.repeat.setScalar(1 / 3); road.repeat.setScalar(1 / 2.4); rock.repeat.setScalar(1 / 26);
    const M = (o, u) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0, roughness: .9, ...o }); Object.assign(m.userData, u); return m; };
    this.m = { pave: M({ map: pave, bumpMap: pave, bumpScale: 1.4, roughness: .82 }), wall: M({ map: wall }), road: M({ map: road, roughness: .93 }), stone: M({ map: wall, roughness: .86 }), rock: M({ map: rock, roughness: 1 }, { noCast: 1 }), plain: M({}), metal: M({ roughness: .42, metalness: .75 }), leaf: M({ side: THREE.DoubleSide, roughness: .7 }), glow: M({ emissive: 0xffa040, emissiveIntensity: 2.4, vertexColors: false, color: 0x2a1808 }, { noCast: 1 }), dark: M({ roughness: .5, color: 0x777777 }) };
  }
  core() {
    const b = new Build(), v = (x, y, z) => new V(x, y, z), L = -60, R = 72, flat = (m, x0, x1, z0, z1, y, c) => b.quad(m, v(x0, y, z1), v(x1, y, z1), v(x1, y, z0), v(x0, y, z0), c);
    flat('pave', L, STAIR.x0, -5.4, CURB.z0 - .28, 0); flat('pave', STAIR.x0, RAMP.x1, STAIR.z1, CURB.z0 - .28, 0); flat('pave', STAIR.x0, RAMP.x1, -5.4, STAIR.z0, 0); flat('pave', RAMP.x1, R, -5.4, CURB.z0 - .28, 0); flat('road', L, R, CURB.z0, CURB.z1, CURB.y); flat('pave', L, R, CURB.z1 + .28, 14.2, 0);
    for (let x = L; x < R; x += 1) { const c = (x & 1) ? 0xd9d2c4 : 0x8d8578; b.box('stone', x + .006, x + .994, CURB.y - .05, 0, CURB.z0 - .28, CURB.z0, c, 'bnew'); b.box('stone', x + .006, x + .994, CURB.y - .05, 0, CURB.z1, CURB.z1 + .28, c, 'bsew'); }
    for (let x = L; x < R; x += 4) flat('plain', x, x + 2, 7.93, 8.07, CURB.y + .006, 0xcfc8b8);
    // steps, terrace, slope
    const s = STAIR; for (let i = 0; i < s.n; i++) { const x = s.x0 + i * s.run, y = i * s.rise; b.box('stone', x, x + s.run + .001, y - .02, y + s.rise, s.z0, s.z1, i % 2 ? 0xe2d3ba : 0xdccbb0, 'bens'); b.box('stone', x - .012, x + .05, y + s.rise - .03, y + s.rise + .002, s.z0, s.z1, 0xb39a78, 'bens'); }
    flat('pave', TERRACE.x0, TERRACE.x1, TERRACE.z0, TERRACE.z1, TERRACE.y); b.quad('pave', v(RAMP.x0, 1.5, RAMP.z1), v(RAMP.x1, 0, RAMP.z1), v(RAMP.x1, 0, RAMP.z0), v(RAMP.x0, 1.5, RAMP.z0), 0xf0e6d6);
    b.box('wall', 14, 24, -.1, 2.35, 2.75, 3.4); b.box('wall', 14, 24, -.1, 2.35, -5.6, -4.75);
    for (const [z0, z1] of [[-3.75, -3.4], [1.4, 1.75]]) { // sloped side walls
      for (const [xa, ya, xb, yb] of [[10.2, .62, 14, 2.2], [24, 2.2, 36.2, .62]]) { const f = [v(xa, 0, z1), v(xb, 0, z1), v(xb, yb, z1), v(xa, ya, z1)], k = f.map(p => v(p.x, p.y, z0)); b.quad('wall', ...f); b.quad('wall', k[1], k[0], k[3], k[2]); b.quad('stone', f[3], f[2], k[2], k[3], 0xd8c6a6); b.quad('wall', k[0], f[0], f[3], k[3]); b.quad('wall', f[1], k[1], k[2], f[2]); }
    }
    for (const x of [14, 23.75]) for (const [a, c] of [[-4.75, -3.4], [1.4, 2.75]]) b.box('wall', x, x + .25, -.1, 2.35, a, c);
    for (const z of [-5.18, 3.07]) for (let x = 14.35; x < 24; x += .93) b.geo('wall', new THREE.ConeGeometry(.26, .42, 4).rotateY(Math.PI / 4), 0xffffff, new THREE.Matrix4().makeTranslation(x, 2.55, z));
    // sea wall and rail
    b.box('stone', L, R, -2.6, .46, -5.95, -5.4, 0xd9c8a9); this.rails = []; for (let x = L; x < R; x += 2) b.geo('metal', new THREE.CylinderGeometry(.024, .03, .62, 7), 0x39424a, new THREE.Matrix4().makeTranslation(x, .77, -5.68));
    for (const y of [.78, 1.08]) b.geo('metal', new THREE.CylinderGeometry(.022, .022, R - L, 6).rotateZ(Math.PI / 2), 0x39424a, new THREE.Matrix4().makeTranslation((L + R) / 2, y, -5.68));
    b.done(this.scene, this.m);
  }
  sea(sun) {
    const n = canvas(256, (g, s) => { const d = g.createImageData(s, s), W = []; for (let i = 0; i < 26; i++) W.push([Math.round(rnd() * 14 - 7), Math.round(rnd() * 18 - 9), rnd() * 6.28, .3 + rnd()]); for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { let a = 0, b = 0; for (const [p, q, f, m] of W) { const c = Math.cos((p * x + q * y) / s * 6.2832 + f) * m; a += c * p; b += c * q; } const i = (y * s + x) * 4; d.data[i] = 128 + a * 1.5; d.data[i + 1] = 128 + b * 1.5; d.data[i + 2] = 255; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }, false);
    const m = this.water = new THREE.ShaderMaterial({ fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { t: { value: 0 }, sun: { value: SUN }, n: { value: null } }]), vertexShader: `varying vec3 w; #include <fog_pars_vertex>
      void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; vec4 mvPosition=viewMatrix*p; gl_Position=projectionMatrix*mvPosition; #include <fog_vertex>
      }`.replace(/ #include/g, '\n#include').replace(/> *\n?/g, m => m), fragmentShader: `varying vec3 w; uniform float t; uniform vec3 sun; uniform sampler2D n;
      #include <fog_pars_fragment>
      ${SKY} void main(){ vec3 V=normalize(cameraPosition-w); float D=length(cameraPosition-w); vec2 a=texture2D(n,w.xz*.045+vec2(t*.010,t*.014)).xy-.5, b=texture2D(n,w.zx*.13+vec2(-t*.021,t*.012)).xy-.5; float f=1./(1.+D*.012); vec3 N=normalize(vec3((a.x+b.x*.7)*1.1*f,1.,(a.y+b.y*.7)*1.1*f)); vec3 R=reflect(-V,N); R.y=abs(R.y); float F=.03+.97*pow(1.-max(dot(N,V),0.),5.); vec3 c=mix(vec3(.018,.075,.095),sky(R)*.9,F); c+=vec3(1.,.66,.34)*pow(max(dot(R,sun),0.),260.)*5.; gl_FragColor=vec4(c,1.);
      #include <fog_fragment>
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` }); m.uniforms.n.value = n; m.uniforms.sun.value = SUN;
    const o = new THREE.Mesh(new THREE.PlaneGeometry(1600, 800).rotateX(-Math.PI / 2), m); o.position.set(0, -1.5, -405.6); this.scene.add(o);
  }
  /** everything that can wait until the player already has the controls */
  *dressing() {
    const b = new Build(), T = (x, y, z, ry = 0, s = 1) => new THREE.Matrix4().compose(new V(x, y, z), new THREE.Quaternion().setFromAxisAngle(new V(0, 1, 0), ry), new V(s, s, s));
    const arch = (x, y, z, w, h, mat, col, depth = .06) => { const s = new THREE.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h - r * 1.15); s.quadraticCurveTo(r * .96, h - r * .3, 0, h); s.quadraticCurveTo(-r * .96, h - r * .3, -r, h - r * 1.15); b.geo(mat, new THREE.ShapeGeometry(s, 5).rotateY(Math.PI), col, T(x, y, z - depth)); };
    // old town front
    let x = -58; while (x < 70) {
      const w = 6 + rnd() * 5, h = 6 + Math.floor(rnd() * 3) * 1.7 + rnd(), z = 14.2 + rnd() * .5, tint = [0xffffff, 0xfaf0df, 0xf3e4cc, 0xfdf6ea][Math.floor(rnd() * 4)], floors = Math.floor(h / 3); b.box('wall', x, x + w, 0, h, z, z + 9, tint, 'bs'); b.box('wall', x - .06, x + w + .06, h - .12, h + .14, z - .1, z + 9, tint, 's');
      if (rnd() < .65) for (let q = x + .3; q < x + w - .2; q += .62) b.box('wall', q, q + .34, h + .14, h + .56, z - .06, z + .2, tint, 'bs'); b.box('stone', x, x + w, 0, .5, z - .05, z, 0xb7a184, 'bsew');
      const n = Math.max(2, Math.floor(w / 2.3)); for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) {
        const X = x + w * (i + .5) / n, Y = f * 3 + (f ? .9 : 0), door = !f && i === Math.floor(n / 2), W = door ? 1.35 : .95, H = door ? 2.6 : f ? 1.75 : 2.35, lit = rnd() < .42; if (!f && !door) { arch(X, 1, z, W + .24, 1.62, 'stone', 0xcdb896, .02); arch(X, 1.1, z, W, 1.4, lit ? 'glow' : 'dark', 0x2a2a30, .035); continue; }
        arch(X, Y, z, W + .3, H + .16, 'stone', 0xd8c7a8, .02); arch(X, Y, z, W, H, door ? 'plain' : lit ? 'glow' : 'dark', door ? 0x4b2c18 : 0x24262e, .035);
        if (door) for (let k = -2; k <= 2; k++) b.box('plain', X + k * .23 - .02, X + k * .23 + .02, .05, 2.0, z - .06, z - .036, 0x7a4c2a, 'bs');
        else if (f && rnd() < .45) { b.box('plain', X - .75, X + .75, Y - .12, Y, z - .6, z, 0x5a3820); for (let k = -6; k <= 6; k++) b.box('plain', X + k * .115 - .018, X + k * .115 + .018, Y, Y + .85, z - .6, z - .565, 0x6b4427, 'bt'); b.box('plain', X - .75, X + .75, Y + .85, Y + .92, z - .62, z - .54, 0x5a3820); }
      } x += w + (rnd() < .25 ? 1.6 : .02);
    } yield b.done(this.scene, this.m);
    // Hajar ridge, with a watchtower above the harbour
    const ridge = (cx, cz, w, d, h, col, sd) => { const nx = 110, nz = 26, g = new THREE.PlaneGeometry(w, d, nx, nz).rotateX(-Math.PI / 2), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const u = P.getX(i) / w * 2, v = P.getZ(i) / d * 2, k = P.getX(i) * .045 + sd, e = Math.max(0, 1 - Math.abs(v) ** 1.6) * Math.max(0, 1 - u * u * u * u); let y = .5 + .28 * Math.sin(k) + .2 * Math.sin(k * 2.3 + 1.7) + .13 * Math.sin(k * 5.1 + sd) + .07 * Math.sin(k * 11.3); y += .16 * Math.sin(P.getZ(i) * .21 + k * 3.1) + .10 * Math.sin(P.getZ(i) * .5 - k * 6.); P.setY(i, Math.max(0, y + .035 * Math.sin(P.getX(i) * .9 + P.getZ(i) * .7) + .03 * Math.sin(P.getX(i) * 1.7 - P.getZ(i) * 1.1)) * e * h - 3); } const f = g.toNonIndexed(); f.computeVertexNormals(); b.geo('rock', f, col, T(cx, 0, cz)); const U = b.b.rock; for (let i = U.u.length / 2 - f.attributes.position.count; i < U.u.length / 2; i++) { U.u[i * 2] = U.p[i * 3] + U.p[i * 3 + 2] * .4; U.u[i * 2 + 1] = U.p[i * 3 + 1] * 1.4; } };
    ridge(10, 88, 260, 76, 34, 0xb9a08c, 1); ridge(-160, -40, 200, 90, 44, 0xa8988f, 4); ridge(190, -20, 170, 100, 40, 0xab9788, 7.5); ridge(-20, -420, 520, 60, 34, 0x9a94a6, 2.2);
    b.geo('stone', new THREE.CylinderGeometry(4.6, 5.4, 11, 20), 0xe0c49c, T(27, 25, 62)); b.geo('stone', new THREE.CylinderGeometry(5.1, 4.8, 1.2, 20), 0xe0c49c, T(27, 31, 62)); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; b.geo('stone', new THREE.BoxGeometry(1.1, 1.3, .7), 0xe0c49c, T(27 + Math.sin(a) * 4.8, 32.2, 62 + Math.cos(a) * 4.8, a)); }
    yield b.done(this.scene, this.m, false);
    // palms, lamps, benches, kiosk, dhow
    for (const [px, pz] of PALMS) { const H = 5.2 + rnd() * 2, bend = rnd() * .9 - .45, seg = 9; for (let i = 0; i < seg; i++) { const y = i / seg * H, r = .19 - .07 * i / seg; b.geo('plain', new THREE.CylinderGeometry(r * .86, r * 1.12, H / seg * 1.04, 9), i % 2 ? 0x8a6f52 : 0x776048, T(px + bend * (y / H) ** 2, y + H / seg / 2, pz)); } b.box('stone', px - .62, px + .62, 0, .13, pz - .62, pz + .62, 0xcbb792, 'b'); b.box('plain', px - .5, px + .5, .13, .15, pz - .5, pz + .5, 0x4e3b2a, 'b');
      const top = new V(px + bend, H, pz); for (let k = 0; k < 20; k++) { const a = k * 2.4, up = .95 - k / 20 * 1.15, len = 2.3 + rnd() * .5, dir = new V(Math.cos(a), 0, Math.sin(a)), side = new V(-dir.z, 0, dir.x), at = t => top.clone().addScaledVector(dir, t * len).add(new V(0, up * t * 1.5 - t * t * 1.75, 0)), col = k > 15 ? 0x8a7b3c : [0x5d7a35, 0x6b8a3e, 0x4f6b30][k % 3]; for (let j = 1; j < 30; j++) { const t = j / 30, p = at(t), q = at(t + .013), l = .56 * Math.sin(Math.PI * Math.min(1, t * .86 + .12)); for (const s of [-1, 1]) { const e = p.clone().addScaledVector(side, s * l).addScaledVector(dir, l * .55).add(new V(0, -.18 * l - .05, 0)); e.y -= .10 * rnd(); const e2 = e.clone().addScaledVector(dir, .012); b.quad('leaf', p, q, e2, e, col); } } const A = at(0), M = at(.5), E = at(1), w = side.clone().multiplyScalar(.02); b.quad('leaf', A.clone().sub(w), M.clone().sub(w), M.clone().add(w), A.clone().add(w), 0x7d8a45); b.quad('leaf', M.clone().sub(w), E, E, M.clone().add(w), 0x7d8a45); } }
    for (const [lx, lz, r] of POSTS) if (r < .2) { b.geo('metal', new THREE.CylinderGeometry(.05, .085, 3.5, 10), 0x2c3338, T(lx, 1.75, lz)); b.geo('metal', new THREE.CylinderGeometry(.13, .16, .34, 10), 0x2c3338, T(lx, .17, lz)); b.geo('glow', new THREE.CylinderGeometry(.13, .09, .34, 6), 0, T(lx, 3.72, lz)); b.geo('metal', new THREE.ConeGeometry(.21, .22, 6), 0x2c3338, T(lx, 4.0, lz)); }
    for (const [bx, bz] of [[-6, -4.05], [3, -4.05], [-16, -4.05]]) { b.box('stone', bx - .95, bx + .95, .40, .48, bz - .3, bz + .3, 0xe6d8bf); for (const k of [-.7, .55]) b.box('stone', bx + k, bx + k + .16, 0, .40, bz - .24, bz + .24, 0xcab590, 'bt'); }
    { b.box('wall', -24.2, -21.8, 0, 1.05, 1.6, 3.4, 0xe4cfa8, 'b'); b.box('plain', -24.35, -21.65, 1.05, 1.13, 1.45, 3.5, 0x5a3820); for (const X of [-24.15, -21.91]) for (const Z of [1.65, 3.28]) b.box('plain', X, X + .08, 1.1, 2.5, Z, Z + .08, 0x5a3820, 'bt'); for (let i = 0; i < 6; i++) b.quad('plain', new V(-24.6 + i * .533, 2.4, 1.2), new V(-24.6 + i * .533, 2.62, 3.6), new V(-24.067 + i * .533, 2.62, 3.6), new V(-24.067 + i * .533, 2.4, 1.2), i % 2 ? 0xe8dcc4 : 0x8c2f22), b.quad('plain', new V(-24.067 + i * .533, 2.38, 1.2), new V(-24.067 + i * .533, 2.60, 3.6), new V(-24.6 + i * .533, 2.60, 3.6), new V(-24.6 + i * .533, 2.38, 1.2), 0x8a7a66); b.box('glow', -23.1, -22.9, 2.1, 2.3, 2.4, 2.6); }
    // open shade on the terrace
    for (const px of [16.6, 21.4]) for (const pz of [-4.45, 2.45]) { b.geo('wall', new THREE.CylinderGeometry(.13, .16, 3.3, 12), 0xffffff, T(px, 3.6, pz)); } b.box('wall', 16.3, 21.7, 5.2, 5.5, -4.75, 2.75); for (let i = 0; i < 9; i++) b.box('plain', 16.05 + i * .68, 16.2 + i * .68, 5.02, 5.2, -5.05, 3.05, 0x5a3820);
    const dhow = (dx, dz, s, ry) => { const g = new THREE.CylinderGeometry(1, .25, 1.5, 14, 6).toNonIndexed(), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const X = P.getX(i) * 7, y = P.getY(i); P.setXYZ(i, X, y + (X / 7) ** 2 * (X > 0 ? 1.7 : 1.1), P.getZ(i) * 1.8 * (1 - Math.abs(X / 7) ** 3 * .75)); } g.computeVertexNormals(); b.geo('plain', g, 0x6b4327, T(dx, -.8, dz, ry, s)); b.geo('plain', new THREE.CylinderGeometry(.09, .13, 10, 7), 0x7a5230, T(dx, 4 * s, dz, ry, s)); const A = new THREE.Shape(); A.moveTo(-4.5, 0); A.quadraticCurveTo(1, 1.2, 4.6, 1.2); A.quadraticCurveTo(2.4, 5.4, .4, 8.6); A.quadraticCurveTo(-2.4, 4.4, -4.5, 0); b.geo('leaf', new THREE.ShapeGeometry(A, 8), 0xe9d9bc, T(dx, 1.7 * s, dz + .2, ry, s)); };
    dhow(-24, -46, 1, .35); dhow(40, -78, 1.15, -.5); dhow(4, -150, 1.3, .2);
    yield b.done(this.scene, this.m);
  }
  update(dt, p) {
    this.t += dt; this.water.uniforms.t.value = this.t; this.sky.position.set(p.x, 0, p.z);
    const S = this.sun, q = 15 / S.shadow.mapSize.x; S.target.position.set(Math.round(p.x / q) * q, p.y + .6, Math.round(p.z / q) * q); S.position.copy(S.target.position).addScaledVector(SUN, 26);
  }
}
/** soft darkening right under each shoe, where a shadow map is too coarse to help */
export class Contact {
  constructor(scene) { const t = canvas(64, (g, s) => { const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); r.addColorStop(0, 'rgba(0,0,0,.95)'); r.addColorStop(.45, 'rgba(0,0,0,.5)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, s, s); }, false, false); this.o = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, toneMapped: false })); m.scale.set(...(i < 2 ? [.17, 1, .40] : [.62, 1, .62])); m.renderOrder = 1; scene.add(m); return m; }); }
  update(mv) { mv.legs.forEach((L, j) => { const a = mv.wp[L.ft], b = mv.wp[L.to], x = (a[0] + b[0]) / 2 + Math.sin(mv.yaw) * .02, z = (a[2] + b[2]) / 2 + Math.cos(mv.yaw) * .02, g = height(x, z), h = Math.max(0, Math.min(b[1] - .01, a[1] - .105) - g), o = this.o[j]; o.position.set(x, g + .004, z); o.rotation.y = Math.atan2(b[0] - a[0], b[2] - a[2]); o.material.opacity = .62 * Math.max(0, 1 - h / .16); }); const g = height(mv.x, mv.z); this.o[2].position.set(mv.x, g + .003, mv.z); this.o[2].material.opacity = .22; }
}

// Training ground: turf, markings, goal and net, rebound boards, ball, sky and light.
import * as T from '../../evermile/vendor/three.module.js';
import { HDRLoader } from '../media/HDRLoader.js';
import { GOAL, R } from './ball.js';
import { TARGETS } from './sim.js';
const DEG = Math.PI / 180;
// Shared by the ground and the grass blades: soft contact shadows under both boots, the body and the ball.
export const CONTACT = { feet: { value: [0, 1, 2, 3].map(() => new T.Vector4(0, 0, 0, 9)) }, ballS: { value: new T.Vector4(0, 0, 0, 9) }, bodyS: { value: new T.Vector4(0, 0, 0, 0) }, time: { value: 0 }, focus: { value: new T.Vector2() } };
const CONTACT_GLSL = `uniform vec4 feet[4];uniform vec4 ballS;uniform vec4 bodyS;
float contactAO(vec3 p){float o=1.;for(int i=0;i<4;i++){float d=length(p.xz-feet[i].xz),h=max(0.,feet[i].y);float r=.075+h*.55;o*=1.-.62*exp(-d*d/(r*r))*exp(-h*7.);}
float d=length(p.xz-ballS.xz),h=max(0.,ballS.y-${R});float r=.085+h*.5;o*=1.-.72*exp(-d*d/(r*r))*exp(-h*5.);d=length(p.xz-bodyS.xz);o*=1.-.16*exp(-d*d/.3);return o;}`;
const SEG = `float seg(float v,float c){float w=.06,a=max(fwidth(v),.004);return smoothstep(w+a,w-a*.2,abs(v-c));}float box(float v,float a,float b){return step(a-.06,v)*step(v,b+.06);}`;
const MARKS = `float marks(vec2 p){float x=p.x,z=p.y,ax=abs(x),m=0.;m=max(m,seg(z,${GOAL.z.toFixed(1)})*step(ax,23.06));m=max(m,seg(ax,23.)*box(z,-19.,26.));m=max(m,seg(z,-19.)*step(ax,23.06));m=max(m,seg(z,9.5)*step(ax,20.22));m=max(m,seg(ax,20.16)*box(z,9.5,26.));m=max(m,seg(z,20.5)*step(ax,9.22));m=max(m,seg(ax,9.16)*box(z,20.5,26.));
vec2 s=p-vec2(0.,15.);float r=length(s);m=max(m,smoothstep(.12,.1,r));m=max(m,seg(r,9.15)*step(z,9.5));return m;}`;
const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float mow(vec2 p){float s=sin(p.y*3.14159/5.5);return smoothstep(-.06,.06,s);}`;
const at = p => new URL(p, import.meta.url).href;
// Sky, image light and a sun with shadows that follow whatever is being watched.
export async function daylight(S, low, span = 4) {
  const sky = await new HDRLoader().loadAsync(at('../media/clouds.bin'));
  sky.mapping = T.EquirectangularReflectionMapping; S.background = sky; S.environment = sky; S.environmentIntensity = 0.62; S.backgroundIntensity = 0.72; S.fog = new T.Fog('#a9b9c2', 70, 260);
  // light from where the sky's sun actually is
  const { width: w, height: h, data } = sky.image; let bi = 0, bv = 0; for (let i = 0; i < w * h; i += 3) { const v = T.DataUtils.fromHalfFloat(data[i * 4]); if (v > bv) { bv = v; bi = i; } }
  const u = (bi % w) / w, v = Math.floor(bi / w) / h, phi = (u - 0.5) * 2 * Math.PI, flip = sky.flipY ? v : 1 - v, el = Math.max(24 * DEG, Math.min(50 * DEG, Math.abs(flip - 0.5) * Math.PI)); const base = new T.Vector3(Math.cos(phi) * Math.cos(el), Math.sin(el), Math.sin(phi) * Math.cos(el));
  // turn the sky so the sun lights the player from the broadcast side
  const turn = Math.atan2(base.x, base.z) - (-98 * DEG); S.backgroundRotation.y = S.environmentRotation.y = turn; const sunDir = new T.Vector3(Math.sin(-98 * DEG) * Math.cos(el), Math.sin(el), Math.cos(-98 * DEG) * Math.cos(el));
  const sun = new T.DirectionalLight('#fff0d8', 3.1); sun.castShadow = true; sun.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048); sun.shadow.normalBias = 0.012; sun.shadow.bias = -0.0002; sun.shadow.radius = 2.2; const frame = r => { span = r; Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 60 + r * 2 }); sun.shadow.camera.updateProjectionMatrix(); }; frame(span); S.add(sun, sun.target);
  S.add(new T.HemisphereLight('#cfe0ee', '#6f8a4c', 1.15));
  const setSun = p => { const q = span * 2 / sun.shadow.mapSize.x, x = Math.round(p.x / q) * q, z = Math.round(p.z / q) * q; sun.target.position.set(x, 0.8, z); sun.position.copy(sun.target.position).addScaledVector(sunDir, 24 + span); };
  return { sun, setSun, frame, sunDir };
}
// Mown turf with painted lines, and real blades around the focus point.
export async function turf(S, renderer, low, o) {
  const tl = new T.TextureLoader(), [dif, nor] = await Promise.all([tl.loadAsync(at('../media/Diffuse.jpg')), tl.loadAsync(at('../media/nor_gl.jpg'))]), LINES = SEG + o.marks;
  const an = renderer.capabilities.getMaxAnisotropy(); for (const t of [dif, nor]) { t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = Math.min(an, 12); } dif.colorSpace = T.SRGBColorSpace;
  const gm = new T.MeshStandardMaterial({ map: dif, normalMap: nor, roughness: 0.95, normalScale: new T.Vector2(0.7, 0.7), envMapIntensity: 0.55 });
  gm.onBeforeCompile = s => {
    Object.assign(s.uniforms, { feet: CONTACT.feet, ballS: CONTACT.ballS, bodyS: CONTACT.bodyS }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nwp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 wp;${NOISE}${LINES}${CONTACT_GLSL}`).replace('#include <map_fragment>', `vec2 g=wp.xz;vec3 t1=texture2D(map,g*.42).rgb,t2=texture2D(map,mat2(.8,.6,-.6,.8)*g*.13).rgb;float l=dot(mix(t1,t2,.45),vec3(.33));float far=smoothstep(14.,60.,length(cameraPosition-wp));
      float inside=${o.inside};vec3 a=mix(vec3(.040,.108,.020),vec3(.056,.140,.028),mow(g));a=mix(vec3(.048,.112,.026),a,inside);
      float patchy=vn(g*.35)*.5+vn(g*1.7)*.3+vn(g*7.)*.2;a*=.74+.52*patchy;a=mix(a,vec3(.115,.105,.045),smoothstep(.62,.95,vn(g*.55+9.))*.16);float wear=${o.wear};a=mix(a,vec3(.11,.085,.045),wear*.38*(.5+vn(g*5.)));
      a*=mix(.45+l*2.6,1.05,far*.8);float mk=marks(g)*(.80+.2*vn(g*38.));a=mix(a,vec3(.70,.72,.68),mk*.9);diffuseColor.rgb=a*contactAO(wp);`).replace('#include <normal_fragment_maps>', `vec3 mapN=texture2D(normalMap,wp.xz*.42).xyz*2.-1.;mapN.xy*=normalScale*(1.-far*.85);normal=normalize(normal+mat3(viewMatrix)*vec3(mapN.x,0.,-mapN.y)*.6);`);
  };
  const ground = new T.Mesh(new T.PlaneGeometry(260, 260).rotateX(-Math.PI / 2), gm); ground.receiveShadow = true; ground.position.y = 0.012; S.add(ground);
  // ---- real blades around the player, wrapped so they never run out
  const N = low ? 26000 : 90000, SIZE = low ? 5 : 7, bl = new T.BufferGeometry(), P = [], C = []; for (const [x, y] of [[-1, 0], [1, 0], [-0.62, 0.55], [0.62, 0.55], [0, 1]]) P.push(x, y, 0); bl.setAttribute('position', new T.Float32BufferAttribute(P, 3)); bl.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4]);
  const ib = new T.InstancedBufferGeometry(); ib.index = bl.index; ib.attributes.position = bl.attributes.position; ib.setAttribute('normal', new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); const of = new Float32Array(N * 4); let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (let i = 0; i < N; i++) of.set([rnd() * SIZE, rnd() * SIZE, rnd(), rnd()], i * 4); ib.setAttribute('ofs', new T.InstancedBufferAttribute(of, 4)); ib.instanceCount = N;
  const bm = new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.8, envMapIntensity: 0.5 });
  bm.onBeforeCompile = s => {
    Object.assign(s.uniforms, { feet: CONTACT.feet, ballS: CONTACT.ballS, bodyS: CONTACT.bodyS, time: CONTACT.time, focus: CONTACT.focus });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 ofs;uniform vec2 focus;uniform float time;uniform vec4 feet[4];uniform vec4 ballS;varying vec3 wp;varying float ht;varying float tint;varying float edge;${NOISE}`).replace('#include <beginnormal_vertex>', 'vec3 objectNormal=normalize(vec3(sin(ofs.z*40.)*.35,1.,cos(ofs.z*40.)*.35));').replace('#include <begin_vertex>', `
      vec2 base=mod(ofs.xy-focus,${SIZE.toFixed(1)})-${(SIZE / 2).toFixed(1)}+focus;float e=1.-smoothstep(${(SIZE * 0.12).toFixed(2)},${(SIZE * 0.5).toFixed(2)},length(base-focus));float hgt=.012*e+(.016+.017*ofs.w)*e,an=ofs.z*6.283;vec2 side=vec2(cos(an),sin(an)),lean=vec2(sin(an*3.1),cos(an*2.3))*.55+vec2(0.,mow(base)*.9-.45)+vec2(sin(time*1.7+base.x*2.+base.y),0.)*.10;
      float press=1.;for(int i=0;i<4;i++){vec2 d=base-feet[i].xz;float k=exp(-dot(d,d)/.0042)*exp(-max(0.,feet[i].y)*30.);press-=k*.45;lean+=d*k*14.;}vec2 bd=base-ballS.xz;float bk=exp(-dot(bd,bd)/.0022)*step(ballS.y,.16);press-=bk*.8;lean+=bd*bk*16.;press=max(press,.1);
      ht=position.y;tint=ofs.w;edge=e;float wd=.0019+.0011*ofs.z;vec3 transformed=vec3(base.x+side.x*position.x*wd+lean.x*hgt*ht*ht,hgt*ht*press,base.y+side.y*position.x*wd+lean.y*hgt*ht*ht);wp=transformed;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 wp;varying float ht;varying float tint;varying float edge;${NOISE}${LINES}${CONTACT_GLSL}`).replace('#include <map_fragment>', `vec3 a=mix(vec3(.050,.135,.022),vec3(.078,.185,.036),mow(wp.xz));a*=(.42+.85*ht)*(.72+.6*tint)*mix(.62,.94,edge);a=mix(a,vec3(.20,.19,.07),step(.93,tint)*.5);a=mix(a,vec3(.72,.74,.70)*(.6+.5*ht),marks(wp.xz)*.88);diffuseColor.rgb=a*contactAO(wp);`).replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');
  };
  const blades = new T.Mesh(ib, bm); blades.frustumCulled = false; blades.receiveShadow = true; S.add(blades);
  return { gm, blades };
}
export const white = new T.MeshStandardMaterial({ color: '#f1f3f1', roughness: 0.32, metalness: 0.05 }), stay = new T.MeshStandardMaterial({ color: '#c8cdcb', roughness: 0.4, metalness: 0.5 });
// Posts, stanchions and a net that gives where the ball hits it. The mouth faces -z.
export function makeGoal(GOAL) {
  const goal = new T.Group(), W = GOAL.w / 2 + GOAL.post, H = GOAL.h + GOAL.post, D = GOAL.depth, tube = (a, b, r, m = white) => { const d = new T.Vector3().subVectors(b, a), g = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 18), m); g.position.copy(a).addScaledVector(d, 0.5); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); g.castShadow = g.receiveShadow = true; goal.add(g); return g; }, V = (x, y, z) => new T.Vector3(x, y, z), top = D * 0.58;
  tube(V(-W, 0, 0), V(-W, H + GOAL.post, 0), GOAL.post); tube(V(W, 0, 0), V(W, H + GOAL.post, 0), GOAL.post); tube(V(-W, H, 0), V(W, H, 0), GOAL.post);
  for (const x of [-W, W]) { tube(V(x, H, 0), V(x, H, top), 0.022, stay); tube(V(x, H, top), V(x, 0.03, D), 0.022, stay); tube(V(x, 0.03, 0), V(x, 0.03, D), 0.026, stay); } tube(V(-W, 0.03, D), V(W, 0.03, D), 0.026, stay); tube(V(-W, H, top), V(W, H, top), 0.018, stay);
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const cx = cv.getContext('2d'); cx.strokeStyle = '#fff'; cx.lineWidth = 7; cx.strokeRect(0, 0, 128, 128); const nt = new T.CanvasTexture(cv); nt.wrapS = nt.wrapT = T.RepeatWrapping; nt.anisotropy = 8; const NETU = { hit: { value: new T.Vector4(0, 0, 0, 0) } };
  const nm = new T.MeshStandardMaterial({ alphaMap: nt, transparent: true, side: T.DoubleSide, color: '#eef1ee', roughness: 0.9, depthWrite: false, opacity: 0.8 }); nm.onBeforeCompile = s => { s.uniforms.hit = NETU.hit; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 hit;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 nd=position-hit.xyz;transformed.z+=hit.w*exp(-dot(nd.xy,nd.xy)/.55)*smoothstep(0.,.5,position.y);'); };
  const sheet = (a, b, c, d, nu, nv, w, h) => { const g = new T.PlaneGeometry(1, 1, nu, nv), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const s = uv.getX(i), t = uv.getY(i), q = a.clone().multiplyScalar((1 - s) * (1 - t)).addScaledVector(b, s * (1 - t)).addScaledVector(c, (1 - s) * t).addScaledVector(d, s * t), sag = Math.sin(Math.PI * s) * Math.sin(Math.PI * t) * 0.05; p.setXYZ(i, q.x, q.y - sag, q.z + sag); uv.setXY(i, s * w / 0.11, t * h / 0.11); } g.computeVertexNormals(); const m = new T.Mesh(g, nm); goal.add(m); };
  const sl = Math.hypot(H, D - top); sheet(V(-W, 0, D), V(W, 0, D), V(-W, H, top), V(W, H, top), 40, 16, 2 * W, sl); sheet(V(-W, H, top), V(W, H, top), V(-W, H, 0), V(W, H, 0), 30, 6, 2 * W, top); for (const x of [-W, W]) sheet(V(x, 0, 0), V(x, 0, D), V(x, H, 0), V(x, H, top), 8, 12, D * 0.8, H);
  return { goal, hit: NETU.hit };
}
export async function buildScene(renderer, low) {
  const S = new T.Scene(), [{ sun, setSun }, { gm, blades }] = await Promise.all([daylight(S, low), turf(S, renderer, low, { marks: MARKS, inside: 'step(abs(g.x),23.8)*step(-19.8,g.y)*step(g.y,29.)', wear: 'exp(-dot((g-vec2(0.,24.4))*vec2(.42,.9),(g-vec2(0.,24.4))*vec2(.42,.9)))' })]), { goal, hit } = makeGoal(GOAL);
  goal.position.z = GOAL.z; S.add(goal);
  // ---- rebound boards
  const hits = [], face = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#e9ece8'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#0c5f63'; g.fillRect(0, 0, 512, 26); g.fillRect(0, 230, 512, 26); for (const [r, col] of [[84, '#ef6a4c'], [58, '#e9ece8'], [32, '#ef6a4c']]) { g.fillStyle = col; g.beginPath(); g.arc(256, 128, r, 0, 7); g.fill(); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; })();
  for (const t of TARGETS) { const g = new T.Group(), m = new T.MeshStandardMaterial({ map: face, roughness: 0.55, emissive: '#ff8a5c', emissiveIntensity: 0 }), b = new T.Mesh(new T.BoxGeometry(t.w, t.h, 0.07), [white, white, white, white, m, stay]); b.position.set(0, t.h / 2 + 0.03, -0.035); b.castShadow = b.receiveShadow = true; g.add(b); for (const x of [-0.6, 0.6]) { const l = new T.Mesh(new T.BoxGeometry(0.05, 0.05, 0.6), stay); l.position.set(x, 0.03, -0.33); l.castShadow = true; const k = new T.Mesh(new T.BoxGeometry(0.04, 0.72, 0.04), stay); k.position.set(x, 0.32, -0.32); k.rotation.x = 0.72; k.castShadow = true; g.add(l, k); } g.position.set(t.x, 0, t.z); g.rotation.y = Math.atan2(t.nx, t.nz); S.add(g); hits.push(m); }
  // ---- cones
  const pts = [[0.03, 0.055], [0.075, 0.03], [0.1, 0.004], [0.094, 0], [0.07, 0.024], [0.028, 0.048]].map(p => new T.Vector2(...p)), cg = new T.LatheGeometry(pts, 28), cone = [[-4, 4], [4, 4], [-4, -4], [4, -4], [-6.5, 13], [6.5, 13]]; const cm = new T.InstancedMesh(cg, new T.MeshStandardMaterial({ color: '#f0642f', roughness: 0.55, side: T.DoubleSide }), cone.length); cone.forEach(([x, z], i) => cm.setMatrixAt(i, new T.Matrix4().makeTranslation(x, 0.012, z))); cm.castShadow = true; S.add(cm);
  surroundings(S);
  const ball = makeBall(); S.add(ball);
  return { S, sun, setSun, ball, hits, net: hit, blades, gm };
}
export function trees(S, k = 1) {
  // a hedge line, tree belt and mesh fence: enough to ground the horizon without competing with the player
  const tree = (seed, w, h, base, dark, soft) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, W = 6.2832, ph = [r() * 6, r() * 6, r() * 6, r() * 6];
    const top = x => { const u = x / w * W; return h * (base + 0.09 * Math.sin(u * 5 + ph[0]) + 0.06 * Math.sin(u * 11 + ph[1]) + 0.05 * Math.sin(u * 23 + ph[2]) + 0.03 * Math.sin(u * 47 + ph[3])); };
    g.fillStyle = `rgb(${dark})`; g.beginPath(); g.moveTo(-20, h + 40); for (let x = -20; x <= w + 20; x += 4) g.lineTo(x, top(x) + 6); g.lineTo(w + 20, h + 40); g.fill();
    for (let k = 0; k < 15000; k++) { const x = r() * w, t = top(x), y = t + Math.pow(r(), 1.7) * (h - t) * 1.1 - 3, li = Math.max(0, 1 - (y - t) / (h * 0.42)) * (0.35 + 0.65 * r()) * (0.6 + 0.4 * Math.sin(x * 0.07 + y * 0.09)); g.fillStyle = `rgb(${(dark[0] + 34 * li) | 0},${(dark[1] + 38 * li) | 0},${(dark[2] + 16 * li) | 0})`; g.beginPath(); g.ellipse(x, y, 1.5 + r() * 5, 1 + r() * 3.2, r() * 3, 0, 7); g.fill(); }
    const o = document.createElement('canvas'); o.width = w; o.height = h; const og = o.getContext('2d'); og.filter = `blur(${soft}px)`; for (const x of [-w, 0, w]) og.drawImage(c, x, 0);
    const t = new T.CanvasTexture(o); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.anisotropy = 4; return t;
  };
  for (const [rad, hh, seed, base, dark, rep, soft] of [[96 * k, 17 * k, 11, 0.36, [52, 62, 50], 2, 1.6], [72 * k, 10.5 * k, 5, 0.4, [32, 42, 28], 3, 0.8]]) { const t = tree(seed, 2048, 256, base, dark, soft); t.repeat.x = rep; const m = new T.Mesh(new T.CylinderGeometry(rad, rad, hh, 72, 1, true), new T.MeshStandardMaterial({ map: t, transparent: true, side: T.BackSide, roughness: 1, envMapIntensity: 0.5, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.55, depthWrite: false })); m.position.y = hh / 2 - 0.6; m.renderOrder = rad > 80 * k ? -2 : -1; S.add(m); }
}
function surroundings(S) {
  trees(S);
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(0, 0, 64, 64); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; const steel = new T.MeshStandardMaterial({ color: '#24382f', roughness: 0.6, metalness: 0.3 }), box = [[-27, -23, -27, 32], [27, -23, 27, 32], [-27, 32, 27, 32], [-27, -23, 27, -23]], posts = [];
  for (const [x0, z0, x1, z1] of box) { const L = Math.hypot(x1 - x0, z1 - z0), a = t.clone(); a.repeat.set(L / 0.22, 3 / 0.22); const m = new T.Mesh(new T.PlaneGeometry(L, 3), new T.MeshStandardMaterial({ alphaMap: a, transparent: true, opacity: 0.6, color: '#1f3029', side: T.DoubleSide, depthWrite: false })); m.position.set((x0 + x1) / 2, 1.5, (z0 + z1) / 2); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); S.add(m); const k = new T.Mesh(new T.BoxGeometry(L, 0.24, 0.05), new T.MeshStandardMaterial({ color: '#163c3e', roughness: 0.7 })); k.position.set(m.position.x, 0.12, m.position.z); k.rotation.y = m.rotation.y; S.add(k); for (let i = 0; i <= L; i += 3) posts.push([x0 + (x1 - x0) * i / L, z0 + (z1 - z0) * i / L]); }
  const pm = new T.InstancedMesh(new T.CylinderGeometry(0.035, 0.035, 3.05, 8), steel, posts.length); posts.forEach(([x, z], i) => pm.setMatrixAt(i, new T.Matrix4().makeTranslation(x, 1.5, z))); S.add(pm);
}
// Truncated-icosahedron panel ball drawn analytically, so the spin reads clearly.
export function makeBall() {
  const f = (1 + Math.sqrt(5)) / 2, ico = []; for (const a of [-1, 1]) for (const b of [-f, f]) ico.push([0, a, b], [a, b, 0], [b, 0, a]); const dod = []; for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) dod.push([a, b, c]); for (const a of [-1 / f, 1 / f]) for (const b of [-f, f]) dod.push([0, a, b], [a, b, 0], [b, 0, a]);
  const W = 1024, H = 512, c = document.createElement('canvas'), bc = document.createElement('canvas'); c.width = bc.width = W; c.height = bc.height = H; const g = c.getContext('2d'), bg = bc.getContext('2d'), im = g.createImageData(W, H), bi = bg.createImageData(W, H), n = v => { const l = Math.hypot(...v); return v.map(x => x / l); }, I = ico.map(n), D = dod.map(n), co = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ph = x / W * 2 * Math.PI, th = (y + 0.5) / H * Math.PI, d = [-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th)]; let b1 = -9, b2 = -9, pent = 0;
    const put = (v, w, p) => { const s = (d[0] * v[0] + d[1] * v[1] + d[2] * v[2] - w) / (p ? 1 : 1); if (s > b1) { b2 = b1; b1 = s; pent = p; } else if (s > b2) b2 = s; }; for (const v of I) put(v, 0.9393, 1); for (const v of D) put(v, 0.915, 0);
    const e = b1 - b2, seam = Math.min(1, e / 0.012), k = (y * W + x) * 4, gr = 1 - 0.03 * Math.random(); const col = pent ? [22, 30, 38] : [240, 241, 236], ring = !pent && e > 0.03 && e < 0.047; const cc = ring ? [233, 96, 60] : col; for (let i = 0; i < 3; i++) im.data[k + i] = cc[i] * gr * (0.45 + 0.55 * seam); im.data[k + 3] = 255; const bb = 255 * Math.min(1, Math.sqrt(Math.min(1, e / 0.03))) * (0.97 + 0.03 * Math.random()); bi.data[k] = bi.data[k + 1] = bi.data[k + 2] = bb; bi.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0); bg.putImageData(bi, 0, 0); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const m = new T.Mesh(new T.SphereGeometry(R, 48, 32), new T.MeshStandardMaterial({ map: t, bumpMap: new T.CanvasTexture(bc), bumpScale: 1.5, roughness: 0.38 })); m.castShadow = m.receiveShadow = true; return m;
}

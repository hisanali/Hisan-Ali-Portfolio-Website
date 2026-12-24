// The desk and what lies on it. Every mesh is cut from the same numbers the physics uses.
import { BufferAttribute, BufferGeometry, CanvasTexture, Color, DataTexture, Group, LinearFilter, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, RedFormat, SRGBColorSpace } from 'three';
import { Bin, cyl, merge, plate, rbox, rod, tube } from './kit.js';
import { bake, PHONE, surface, U } from './gfx.js';
import { BOOK, CABLE_R, cable, capTop, DESK, distTo, MAT, mouse, mouseF, props, still } from './world.js';

const { cos, sin, PI, abs, sign, min, max } = Math;
// Three oak boards per tile, 63 x 38.5 cm. rgb is colour, a is height.
const WOOD = /* glsl */`
float tn(vec2 p,vec2 per){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 a=mod(i,per),b=mod(i+1.,per);return mix(mix(h21(a+.37),h21(vec2(b.x,a.y)+.37),f.x),mix(h21(vec2(a.x,b.y)+.37),h21(b+.37),f.x),f.y);}
void main(){vec2 p=v*vec2(63.,38.5);float B=3.,k=floor(v.y*B),y=fract(v.y*B),id=h21(vec2(k,7.3));
vec2 q=vec2(v.x,v.y);float wob=tn(q*vec2(5.,9.)+k*3.,vec2(5.,9.))*1.0+tn(q*vec2(11.,24.),vec2(11.,24.))*.34;
float c0=(y-.5+(id-.5)*.7)*12.8;float arch=c0*c0*.05+wob*1.5;float g=fract(arch*1.35+id*5.);float late=smoothstep(.35,.92,g)*smoothstep(1.,.95,g);
float fine=tn(q*vec2(34.,620.),vec2(34.,620.))*.6+tn(q*vec2(90.,1400.),vec2(90.,1400.))*.4;float broad=tn(q*vec2(4.,30.),vec2(4.,30.));
float pore=smoothstep(.70,.86,tn(q*vec2(74.,760.),vec2(74.,760.)))*(.35+.65*late);float fleck=smoothstep(.82,.95,tn(q*vec2(120.,130.),vec2(120.,130.)))*.25;
vec3 a=vec3(.41,.225,.122),b=vec3(.215,.105,.052);vec3 c=mix(a,b,late*.40+fine*.42+broad*.16);c*=.84+.32*id;c=mix(c,vec3(.10,.045,.02),pore*.62);c+=fleck*vec3(.05,.03,.012);
float e=min(y,1.-y)*12.83,gap=smoothstep(.035,.012,e);c*=1.-gap*.82;float h=.72-late*.12-fine*.10-pore*.35;h*=1.-gap;gl_FragColor=vec4(sqrt(c),h);}`;

const COL = { bone: 0xe2d8c5, slate: 0x3c434a, orange: 0xe8621b };
export function capGeo(s, hollow, N = 40) { // lofted from the same profile the physics touches; hollow underneath if it is lying down
  const rings = [], rc = 0.26, r = 0.13, out = (hx, hz, k) => { const c = []; for (let i = 0; i < N; i++) { const a = (i + 0.5) / N * PI * 2, sx = sign(cos(a)), sz = sign(sin(a)); const q = (i + 0.5) % (N / 4) / (N / 4) * PI / 2, u = Math.floor((i + 0.5) / (N / 4)), t = [q, PI / 2 - q, q, PI / 2 - q][u]; c.push([sx * max(0, hx - rc + rc * cos(t) + k), sz * max(0, hz - rc + rc * sin(t) + k)]); } return c; };
  const at = y => { const t = min(1, y / s.h); return [s.bx + (s.tx - s.bx) * t, s.bz + (s.tz - s.bz) * t]; };
  for (const y of [0, 0.03, s.h * 0.35, s.h * 0.7]) rings.push(out(...at(y), y ? 0 : -0.03).map(([x, z]) => [x, y, z]));
  for (const a of [0, 0.5, 1, PI / 2]) rings.push(out(...at(s.h - 0.1), -r * (1 - cos(a))).map(([x, z]) => [x, capTop(s, x, z) - r * (1 - sin(a)), z]));
  for (const f of [0.86, 0.6, 0.3, 0]) rings.push(out(...at(s.h), -r).map(([x, z]) => [x * f, capTop(s, x * f, z * f), z * f]));
  const P = [], I = []; for (const g of rings) for (const p of g) P.push(...p); for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + (i + 1) % N, c = a + N, d = b + N; I.push(a, c, b, b, c, d); }
  if (hollow) { const o = P.length / 3, w = 0.16; const inn = [[0.002, 0], [s.h * 0.5, 0], [s.h - 0.3, 0]].map(([y]) => out(...at(y), -w).map(([x, z]) => [x, y, z])); inn.push(inn[2].map(([x, , z]) => [x * 0.02, s.h - 0.3, z * 0.02])); for (const g of [rings[0], ...inn]) for (const p of g) P.push(...p); for (let j = 0; j < 4; j++) for (let i = 0; i < N; i++) { const a = o + j * N + i, b = o + j * N + (i + 1) % N, c = a + N, d = b + N; I.push(a, b, c, b, d, c); } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); g.computeVertexNormals(); return hollow ? merge([g, cyl(0.28, 1.0, 20).translate(0, s.h - 0.62, 0)]) : g;
}
const mouseTop = (x, z) => { let a = 0, b = 4.4; if (mouseF(mouse.s, x, 0, z) > 0) return 0; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; mouseF(mouse.s, x, m, z) < 0 ? a = m : b = m; } return a; };
function mouseGeo() {
  const A = 72, B = 30, P = [], I = []; for (let j = 0; j <= B; j++) for (let i = 0; i < A; i++) { const a = i / A * PI * 2, e = Math.pow(j / B, 1.15) * PI / 2, d = [cos(a) * cos(e) * 5.9, sin(e) * 3.7, sin(a) * cos(e) * 3.2]; let lo = 0, hi = 1.6; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; mouseF(mouse.s, d[0] * m, d[1] * m, d[2] * m) < 0 ? lo = m : hi = m; } P.push(d[0] * lo, d[1] * lo, d[2] * lo); }
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = j * A + i, b = j * A + (i + 1) % A; I.push(a, a + A, b, b, a + A, b + A); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
export function seat(o, p) { const m = p.m; o.matrixAutoUpdate = false; o.matrix.set(m[0], m[1], m[2], p.x, m[3], m[4], m[5], p.y, m[6], m[7], m[8], p.z, 0, 0, 0, 1); o.matrixWorldNeedsUpdate = true; return o; }
export function canvasTex(w, h, draw, aniso = 8) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = aniso; return t; }

export function buildDesk(scene, renderer) {
  const root = new Group(), moving = []; scene.add(root); const add = (g, m, p) => { const o = new Mesh(g, m); o.castShadow = o.receiveShadow = true; if (p) seat(o, p); root.add(o); return o; };
  // ---- desk top: a coarse board picture first; the crisp one follows once you are driving
  const uWood = { value: bake(renderer, 512, 1024, WOOD) };
  const wood = surface({ roughness: 0.5, name: 'desk' }, { uniforms: { uWood }, pars: 'uniform sampler2D uWood;', bump: 'texture2D(uWood,w.xz/vec2(63.,38.5)+.21).a*.016', color: 'vec4 T=texture2D(uWood,w.xz/vec2(63.,38.5)+.21);col=T.rgb*T.rgb;float f=vn(w.xz*vec2(9.,150.)),g=vn(w.xz*vec2(2.6,34.)),po=smoothstep(.74,.9,vn(w.xz*vec2(5.5,66.)+3.));col*=(.84+.16*f+.16*g)*(1.-.34*po);rough=.62-.16*T.a+.08*f;' });
  const W = DESK.x1 - DESK.x0, D = DESK.z1 - DESK.z0; const top = add(rbox(W, DESK.thick, D, 0.3, 5), wood); top.position.set((DESK.x0 + DESK.x1) / 2, -DESK.thick / 2, (DESK.z0 + DESK.z1) / 2); top.castShadow = false;
  // ---- keycaps
  const pbt = {}; for (const k in COL) pbt[k] = surface({ color: COL[k], roughness: 0.56, name: 'keycap' }, { bump: '(vn(q.xz*95.+q.y*70.)*.6+vn(q.xy*140.+q.z*90.)*.4)*.0016', color: 'rough=.52+.1*vn(q.xz*60.);' });
  for (const p of props) if (p.kind === 'cap') moving.push([add(capGeo(p.s, true), pbt[p.s.col], p), p]);
  // ---- mouse mat: woven cloth with a stitched edge
  const cloth = surface({ color: 0x23262a, roughness: 0.96, name: 'mat' }, { bump: '(sin(w.x*62.)*sin(w.z*62.)*.5+.5)*.006*smoothstep(-.4,.4,sin(w.x*31.)*sin(w.z*31.)+.6)', color: 'float e=max(abs(w.x-58.5)-14.45,abs(w.z)-13.45);float st=smoothstep(.0,.05,e);float th=step(.35,fract((abs(abs(w.x-58.5)-15.)<.6?w.z:w.x)*5.5+e*1.2));col=mix(col*(.86+.28*vn(w.xz*24.)),mix(vec3(.05),vec3(.62,.19,.03),th),st);' });
  const mat = props.find(p => p.name === 'mouse mat'); add(rbox(MAT.a * 2, MAT.h * 2, MAT.c * 2, 0.12, 5), cloth, mat);
  // ---- mouse
  const shell = surface({ color: 0x1b1d20, roughness: 0.42, name: 'mouse' }, { bump: 'vn(q.xz*70.+q.y*50.)*.0011', color: 'float s=smoothstep(1.02,.96,q.y)*smoothstep(-4.4,-3.9,-abs(q.x+.4));float g=step(.5,fract((q.x+q.y*.7)*3.2));col=mix(col,vec3(.028)+.02*g,s);rough=mix(.40,.8,s);' }), dark = surface({ color: 0x08090a, roughness: 0.7, name: 'mouse seams' }), og = surface({ color: 0xe8621b, roughness: 0.4, name: 'mouse accent' });
  add(mouseGeo(), shell, mouse);
  { const b = new Bin(), on = (x, z, k = 0) => [x, mouseTop(x, z) + k, z], line = (a, r = 0.035, m = dark) => b.add(m, tube(a, r, 6, 3)); const run = (f, n) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
    line(run(t => on(5.55 - t * 1.55, 0), 7)); line(run(t => on(2.05 - t * 1.75, 0), 7)); line(run(t => on(0.3 - 0.35 * cos(t * PI * 2 - PI) * 0.5, -2.62 + t * 5.24), 19)); // buttons split at the wheel, then a cross seam
    b.add(dark, rbox(2.1, 0.5, 0.78, 0.2), 3.0, mouseTop(3, 0) - 0.16, 0); b.add(og, rbox(0.5, 0.05, 0.26, 0.02), 1.25, mouseTop(1.25, 0) + 0.0, 0, 0, 0, -0.1);
    const wy = mouseTop(3, 0) - 0.42; b.add(dark, cyl(0.86, 0.5, 40), 3.0, wy, 0, PI / 2); for (let i = 0; i < 30; i++) { const a = i / 30 * PI * 2; b.add(shell, rbox(0.1, 0.09, 0.46, 0.03, 1), 3 + cos(a) * 0.87, wy + sin(a) * 0.87, 0, 0, 0, a); }
    for (const [x, l] of [[0.9, 1.5], [-0.95, 1.6]]) { const pts = run(t => { const X = x - l / 2 + t * l; let z = 3.3; while (mouseF(mouse.s, X, 1.72, z) > 0) z -= 0.02; return [X, 1.72, z - 0.03]; }, 6); b.add(dark, tube(pts, 0.17, 10, 3)); }
    b.add(dark, cyl(0.3, 0.9, 16, 0.24), 5.75, 0.72, 0, 0, 0, -PI / 2); const g = new Group(); seat(g, mouse); b.build(g); root.add(g); }
  // ---- cable, braided
  const braid = surface({ color: 0x24272b, roughness: 0.8, name: 'cable' }, { bump: '(sin(t.x*900.+t.y*25.13)*sin(t.x*900.-t.y*25.13))*.008', color: 'float k=sin(t.x*900.+t.y*25.13)*sin(t.x*900.-t.y*25.13);col*=.75+.6*k;col=mix(col,vec3(.62,.2,.04),step(.86,sin(t.x*450.+t.y*12.566))*.75);' });
  add(tube(cable, CABLE_R, 14, 2), braid);
  // ---- book: cloth boards around a block of pages
  const cover = surface({ color: 0x1f4a4c, roughness: 0.85, name: 'book' }, { bump: '(sin(w.x*88.)*.5+sin(w.z*88.+w.y*60.)*.5)*.0022+vn(w.xz*30.)*.002', color: 'col*=.84+.3*vn(w.xz*40.+w.y*31.);' }), page = surface({ color: 0xe9dcc0, roughness: 0.95, name: 'pages' }, { bump: 'sin(w.y*170.)*.0015', color: 'col*=.74+.3*vn(vec2(w.y*60.,(w.x+w.z)*.25));' });
  { const b = new Bin(), { a, c, h } = BOOK; b.add(cover, rbox(a * 2, 0.26, c * 2, 0.1), 0, h - 0.13, 0).add(cover, rbox(a * 2, 0.26, c * 2, 0.1), 0, 0.13, 0).add(cover, rbox(a * 2, h, 0.4, 0.14), 0, h / 2, c - 0.2).add(page, rbox(a * 2 - 0.5, h - 0.5, c * 2 - 0.6, 0.02, 1), 0, h / 2, -0.05); const g = new Group(); g.position.set(BOOK.x, 0, BOOK.z); b.build(g); root.add(g); }
  // ---- rulers, printed to the millimetre
  const scale = steel => canvasTex(2048, 332, (x, w, h) => { x.fillStyle = steel ? '#b9bcbd' : '#d8a45f'; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { x.fillStyle = steel ? `rgba(${i % 2 ? 255 : 60},${i % 2 ? 255 : 60},60,.045)` : `rgba(96,48,12,${0.03 + (i % 5) * 0.016})`; x.fillRect((i * 733) % w, (i * 97.3) % h, 150 + (i * 37) % 600, steel ? 1 : 1 + (i % 3)); } x.fillStyle = steel ? '#1b1d1f' : '#3b1d0a'; x.textAlign = 'center'; x.font = '600 44px system-ui,sans-serif'; const P = w / 20; for (let i = 1; i < 200; i++) { const l = i % 10 ? i % 5 ? 34 : 50 : 72; x.fillRect(i * P / 10 - 1.5, 0, i % 10 ? 2.4 : 3.6, l); if (i % 10 === 0) { x.fillText(i / 10, i * P / 10, 118); x.fillRect(i * P / 10 - 1.5, h - 26, 3, 26); } } x.font = '500 28px system-ui,sans-serif'; x.fillText(steel ? 'STAINLESS  20 cm' : 'BEECH  20 cm', w * 0.86, h - 60); });
  for (const p of props) if (/ruler/.test(p.name)) { const st = /steel/.test(p.name), g = rbox(p.s.a * 2, p.s.b * 2, p.s.c * 2, 0.05), q = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < q.count; i++) uv.setXY(i, 0.5 - q.getX(i) / (p.s.a * 2), 0.5 + q.getZ(i) / (p.s.c * 2)); const m = surface({ map: scale(st), roughness: st ? 0.34 : 0.55, metalness: st ? 0.85 : 0, name: p.name }, { bump: st ? 'vn(q.xz*vec2(4.,160.))*.0012' : 'vn(q.xz*vec2(7.,90.))*.003' }); add(g, m, p); }

  return { root, add, moving, pbt, uWood, follow() { for (const [o, p] of moving) seat(o, p); }, // optional detail, added after you can already drive
    refine(step) {
      if (step === 0) { const old = uWood.value; uWood.value = bake(renderer, PHONE ? 1024 : 2048, 2048, WOOD); old.dispose(); }
      if (step === 1) return (async () => { // soft shade under everything that stays put, from the same distance functions, a strip at a time
        const list = still();
        const n = 0.36, w = Math.ceil(W / n), h = Math.ceil(D / n), d = new Uint8Array(w * h); for (let j = 0; j < h; j++) { if (j % 40 === 39) await new Promise(r => setTimeout(r, 12)); for (let i = 0; i < w; i++) { const x = DESK.x0 + (i + 0.5) * W / w, z = DESK.z0 + (j + 0.5) * D / h; let a = 1; const near = distTo(list, x, 1.4, z); if (near < 1.38) { const inMat = abs(x - MAT.x) < MAT.a - 0.1 && abs(z - MAT.z) < MAT.c - 0.1, y0 = inMat ? MAT.h : 0; for (const [y, k] of [[0.35, 0.62], [0.9, 0.42], [2, 0.26]]) a *= 1 - k * max(0, min(1, 1 - distTo(list, x, y0 + y, z) / y)); } d[j * w + i] = a * 255; } }
        const t = new DataTexture(d, w, h, RedFormat); t.minFilter = t.magFilter = LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; U.uAo.value = t; })();
      if (step === 2) { // printed legends, following each cap's dish
        for (const p of props) if (p.kind === 'cap' && p.s.key) { const s = p.s, k = s.key, word = k.length > 1, light = s.col !== 'bone', t = canvasTex(256, 256, (x, w) => { x.fillStyle = light ? '#f6ead6' : '#33302b'; x.textBaseline = 'middle'; x.font = word ? '600 74px system-ui,sans-serif' : '700 132px system-ui,sans-serif'; x.textAlign = 'center'; x.fillText(k, w / 2, w / 2 + 6); }); const g = new PlaneGeometry(1.15, 1.15, 8, 8).rotateX(-PI / 2), q = g.attributes.position; g.rotateY(-PI / 2); for (let i = 0; i < q.count; i++) q.setY(i, capTop(s, q.getX(i), q.getZ(i)) + 0.004); const m = new Mesh(g, new MeshStandardMaterial({ map: t, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.receiveShadow = true; seat(m, p); root.add(m); moving.push([m, p]); }
        const t = canvasTex(1024, 512, (x, w, h) => { x.strokeStyle = x.fillStyle = '#e8b25c'; x.lineWidth = 5; x.strokeRect(28, 28, w - 56, h - 56); x.textAlign = 'center'; x.font = '700 92px Georgia,serif'; x.fillText('SMALL MACHINES', w / 2, 236); x.font = '400 44px Georgia,serif'; x.fillText('a workshop companion', w / 2, 316); }); const m = new Mesh(new PlaneGeometry(15, 7.5).rotateX(-PI / 2).rotateY(PI / 2), new MeshStandardMaterial({ map: t, transparent: true, roughness: 0.42, metalness: 0.3, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.position.set(BOOK.x - 1, BOOK.h + 0.006, BOOK.z); m.receiveShadow = true; root.add(m); }
    } };
}

// Draws every footballer from one shared model: kits, numbers, skin, hair and gloves are painted in the shader, detail follows size on screen.
import * as T from '../../evermile/vendor/three.module.js';
const at = p => new URL(p, import.meta.url).href, C = h => new T.Color(h), TYPES = { Float32Array, Uint16Array, Int16Array, Uint8Array, Int8Array };
export const POSE = 22 * 7; // position and rotation of the 22 moving bones
export const SKINS = [[1.12, 1.16, 1.2], [1, 1, 1], [0.86, 0.76, 0.68], [0.64, 0.52, 0.44], [0.42, 0.33, 0.28], [0.27, 0.205, 0.18]], HAIRS = ['#15110f', '#2a1b13', '#4a2f1d', '#7a5330', '#b98f55', '#6d6a68'];
const BODY_V = `attribute vec4 inf;varying vec3 vb;varying float vz;flat varying float vp;uniform float keeper;uniform float girth;`;
const BODY_F = `varying vec3 vb;varying float vz;flat varying float vp;uniform sampler2D aux;uniform sampler2D dig;uniform vec3 cShirt,cSecond,cTrim,cShorts,cSocks,cNum,cBoot,cBoot2,cSkin,cHair,cEye,cGlove;uniform float patt,num,nameRow,keeper,scalp,beard;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float glyph(float n,vec2 q){if(abs(q.x)>.5||abs(q.y)>.5)return 0.;float r=floor(n/5.),c=n-5.*r;return texture2D(dig,vec2((c+.5+q.x)/5.,1.-(r+.5-q.y)*.332)).r;}
float number(vec2 q,float h){q/=h;q.x*=1.72;if(num<10.)return glyph(num,q);float a=floor(num/10.),b=num-10.*a;return max(glyph(a,q+vec2(.47,0.)),glyph(b,q-vec2(.47,0.)));}
float label(vec2 q){if(abs(q.x)>.5||abs(q.y)>.5)return 0.;float c=step(11.,nameRow),r=nameRow-11.*c;return texture2D(dig,vec2((c+.5+q.x)*.5,1.-(.668+(r+.5-q.y)*.03))).r;}`;
const BODY_MAP = `vec4 tx=texture2D(map,vMapUv);vec3 ax=texture2D(aux,vMapUv).rgb;vec3 k=vec3(.5);float rg=.8;int part=int(vp+.5);bool back=vb.z<.05;
if(part==0){ if(keeper>.5&&vz>.02){ if(vz>.70){k=mix(cGlove,vec3(.9),smoothstep(.03,.0,abs(vz-.725))*.8);k*=.72+.28*smoothstep(.2,.5,ax.r);rg=.6;} else {k=cShirt*(.86+.14*sin(vz*260.));rg=.85;} }
 else {k=lin(tx.rgb)*cSkin;k=mix(k,cHair*.22+cSkin*.012,clamp(ax.g*scalp,0.,1.)*.92);k=mix(k,cHair*.30+cSkin*.05,clamp(ax.b*beard,0.,1.));rg=.56;} }
else if(part==1){ float sh=tx.r*1.275,slv=smoothstep(.0,.03,vz);k=cShirt;float s=0.;
 if(patt>.5&&patt<1.5)s=smoothstep(-.06,.06,cos(vb.x*5.2))*(1.-slv);else if(patt>1.5&&patt<2.5)s=smoothstep(-.06,.06,sin(vb.y*5.6))*(1.-slv);else if(patt>2.5&&patt<3.5)s=smoothstep(.36,.33,abs((vb.x*(back?-1.:1.)*.85+vb.y-3.)*.72))*(1.-slv);else if(patt>3.5&&patt<4.5)s=smoothstep(-.01,.01,vb.x);else if(patt>4.5)s=smoothstep(.42,.40,abs(vb.y-3.62))*(1.-slv);else s=.55*smoothstep(.45,.6,sin((vb.y+abs(vb.x)*.55)*7.2)*.5+.5);
 if(back&&patt>.5&&patt<2.5)s*=1.-smoothstep(1.2,1.15,abs(vb.x))*smoothstep(1.55,1.6,vb.y);if(back&&patt>4.5)s=0.;
 k=mix(k,cSecond,s);k=mix(k,cTrim,max(tx.g,tx.b*step(patt,.5)*.9*step(.6,vb.y)));
 float n=back?max(number(vec2(-vb.x,vb.y-2.85),2.4),label(vec2(-vb.x/3.1,(vb.y-4.52)/.52))):number(vec2(vb.x+(patt>2.5&&patt<3.5?.8:.02),vb.y-(patt>4.5?2.55:patt>2.5&&patt<3.5?2.15:3.25)),.95);n*=1.-slv;k=mix(k,cNum,n);
 vec2 e=vec2(vb.x-.78,vb.y-4.55);if(!back){float cr=smoothstep(.215,.2,length(e*vec2(1.,.86)));k=mix(k,cNum,cr);k=mix(k,mix(cTrim,cSecond,step(e.y,.03*sin(e.x*22.))),smoothstep(.16,.15,length(e*vec2(1.,.86))));}
 k*=sh;rg=.82; }
else if(part==2){k=mix(cShorts,cTrim,max(tx.b,tx.g*.9)*step(.06,distance(cShorts,cTrim)));if(!back)k=mix(k,cNum==cShirt?cTrim:mix(cTrim,cShirt,step(distance(cShorts,cTrim),.12)),number(vec2(vb.x-1.45,vb.y+.75),.62));k*=tx.r*1.275;rg=.85;}
else if(part==3){k=mix(cSocks,cTrim,tx.g)*tx.r*1.275;rg=.9;}
else if(part==4){k=mix(cBoot*(.55+tx.r*4.),vec3(.78),smoothstep(.32,.7,tx.r));k=mix(k,cBoot2,max(tx.g,tx.b*.95));rg=.36;}
else if(part==5){k=vec3(.52);rg=.4;}
else if(part==6){k=lin(tx.rgb);k=mix(k,cEye*(.4+tx.r*1.6),smoothstep(.2,.7,ax.g)*step(.12,tx.r));rg=.09;}
else {k=lin(tx.rgb);rg=.3;}
diffuseColor.rgb=k;`;
export async function loadSquad(renderer, low) {
  const tl = new T.TextureLoader(), an = Math.min(8, renderer.capabilities.getMaxAnisotropy()), sz = low ? 2048 : 4096;
  const [buf, col, aux, hair] = await Promise.all([fetch(at('./assets/squad.bin')).then(r => r.arrayBuffer()), tl.loadAsync(at(`./assets/squad_c${sz}.jpg`)), tl.loadAsync(at(`./assets/squad_x${sz}.jpg`)), tl.loadAsync(at('./assets/squad_hair.webp'))]);
  for (const t of [col, aux, hair]) { t.flipY = false; t.anisotropy = an; t.colorSpace = T.NoColorSpace; }
  const hl = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), base = 4 + hl, get = n => { const [o, t, s] = H.arrays[n]; return new TYPES[t](buf, base + o, s.reduce((a, b) => a * b, 1)); };
  const N = H.names.length, idx = Object.fromEntries(H.names.map((n, i) => [n, i])), bone = i => new T.Vector3().fromArray(H.bones, i * 3), geos = {};
  // one set of buffers per face; every level of detail shares them
  function geometry(kind, face, lod) {
    const key = `${kind}${face}`, G = geos[key] ||= (() => { const pos = new Float32Array(get(kind + '_pos')), nor = get(kind + '_nor'), uv = get(kind + '_uv'), a = {}; if (face) { const fi = get(kind + '_fi'), fd = get(kind + '_fd'), n = fi.length, o = (face - 1) * n * 3; for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) pos[fi[i] * 3 + c] += fd[o + i * 3 + c] * 1e-5; }
      a.position = new T.BufferAttribute(pos, 3); const s = geos[kind] ||= { normal: new T.BufferAttribute(nor, 4, true), uv: new T.BufferAttribute(uv, 2, true), skinIndex: new T.BufferAttribute(get(kind + '_ji'), 4), skinWeight: new T.BufferAttribute(get(kind + '_jw'), 4, true), ...(kind === 'b' && { inf: new T.BufferAttribute(get('b_inf'), 4) }), idx: [0, 1, 2].map(l => new T.BufferAttribute(get(`${kind}_lod${l}`), 1)) }; return { a, s, l: [] }; })();
    return G.l[lod] ||= (() => { const g = new T.BufferGeometry(); g.setAttribute('position', G.a.position); for (const k of ['normal', 'uv', 'skinIndex', 'skinWeight', 'inf']) if (G.s[k]) g.setAttribute(k, G.s[k]); g.setIndex(G.s.idx[lod]); return g; })();
  }
  // ---- skeleton: matrices are written straight from the simulated pose
  const I4 = new T.Matrix4(); class Rig extends T.Skeleton { constructor() { super(Array.from({ length: N }, () => new T.Bone()), Array.from({ length: N }, () => I4)); } update() { if (this.boneTexture) this.boneTexture.needsUpdate = true; } }
  const fingers = amount => { // fixed finger curl, relative to the hand
    const out = []; for (const s of 'lr') { const hand = idx['hand_' + s], hp = bone(hand), P = n => bone(idx[n + '_' + s]).sub(bone(H.parent[idx[n + '_' + s]])), across = new T.Vector3().subVectors(P('pinky_01'), P('index_01')), along = P('middle_01'), palm = new T.Vector3().crossVectors(across, along).normalize(); if (palm.x * (s === 'l' ? 1 : -1) > 0) palm.negate(); const rel = { [hand]: { q: new T.Quaternion(), p: new T.Vector3() } };
      for (let i = 0; i < N; i++) { const n = H.names[i]; if (!n.endsWith('_' + s) || !/^(index|middle|ring|pinky|thumb)_/.test(n)) continue; const [f, k] = n.split('_'), up = rel[H.parent[i]], q = new T.Quaternion(), c = { index: 0.62, middle: 0.74, ring: 0.8, pinky: 0.84, thumb: 0 }[f]; if (c) { const kid = idx[`${f}_0${+k + 1}_${s}`], d = (kid ? bone(kid).sub(bone(i)) : bone(i).sub(bone(H.parent[i]))).normalize(), ax = new T.Vector3().crossVectors(d, palm).normalize(); q.setFromAxisAngle(ax, amount * c * (+k === 1 ? 0.7 : 1)); } const r = { q: up.q.clone().multiply(q), p: bone(i).sub(bone(H.parent[i])).applyQuaternion(up.q).add(up.p) }; rel[i] = r; out.push({ i, hand, q: r.q, t: r.p.clone().sub(bone(i).applyQuaternion(r.q)) }); } }
    return out; }, CURL = fingers(1), OPEN = fingers(0.38), rest = H.names.map((_, i) => bone(i));
  const p = new T.Vector3(), q = new T.Quaternion(), q2 = new T.Quaternion(), t = new T.Vector3(), one = new T.Vector3(1, 1, 1), M = new T.Matrix4(), gaze = new T.Vector3();
  function material(kind, u, lod) {
    if (kind === 'b') { const m = new T.MeshStandardMaterial({ map: col, side: T.DoubleSide, envMapIntensity: 0.9, ...(lod === 0 && { bumpMap: aux, bumpScale: 1.1 }) }); m.onBeforeCompile = s => { Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + BODY_V).replace('#include <begin_vertex>', `#include <begin_vertex>\nvb=position/${H.SC.toFixed(4)};vp=inf.x;vz=inf.y/255.;if(inf.x>.5&&inf.x<2.5)transformed+=objectNormal*girth*smoothstep(5.1,4.4,vb.y);if(keeper>.5&&inf.x<.5&&vz>.02)transformed+=objectNormal*(vz>.70?.0065:.0045);`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + BODY_F).replace('#include <map_fragment>', BODY_MAP).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rg;'); }; m.customProgramCacheKey = () => 'body' + (lod === 0); return m; }
    const soft = kind === 'soft', trim = kind === 't' || kind === 'tsoft', m = new T.MeshStandardMaterial({ map: hair, side: T.DoubleSide, roughness: 0.62, envMapIntensity: 0.8, alphaTest: soft || kind === 'tsoft' ? 0.04 : lod === 0 ? 0.8 : lod === 1 ? 0.4 : 0.25, alphaToCoverage: !soft, transparent: soft || kind === 'tsoft', depthWrite: !(soft || kind === 'tsoft'), shadowSide: T.DoubleSide });
    m.onBeforeCompile = s => { s.uniforms.cHair = u.cHair; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 cHair;').replace('#include <map_fragment>', `vec4 tx=texture2D(map,vMapUv);diffuseColor=vec4(cHair*${trim ? '.45' : '(.25+tx.r*1.6)'},tx.a);`); }; m.customProgramCacheKey = () => 'hair' + trim; return m;
  }
  function make(look) { // look: face, hair (-1 none), skin, hairColor, beard, scalp, kit, number, row, keeper, dig
    const u = {}, set = (k, v) => { (u[k] ||= { value: null }).value = v; }, rig = new Rig(), g = new T.Group(), eye = { x: 0, y: 0 };
    const dress = o => { const K = o.kit; for (const [k, v] of [['cShirt', K.shirt], ['cSecond', K.second], ['cTrim', K.trim], ['cShorts', K.shorts], ['cSocks', K.socks], ['cNum', K.num], ['cBoot', o.boots[0]], ['cBoot2', o.boots[1]], ['cHair', o.hairColor], ['cEye', o.eye || '#4a3020'], ['cGlove', o.glove || '#e9efe9']]) set(k, C(v)); set('cSkin', new T.Vector3(...SKINS[o.skin])); set('patt', K.pattern); set('num', o.number); set('nameRow', o.row); set('keeper', o.keeper ? 1 : 0); set('scalp', o.scalp); set('beard', o.beard); set('girth', o.girth || 0); set('aux', aux); set('dig', o.dig); };
    dress(look); const mats = { b: [material('b', u, 0), material('b', u, 1)], h: [0, 1, 2].map(l => material('h', u, l)), soft: material('soft', u, 0), t: material('t', u, 0), ts: material('tsoft', u, 0) };
    const mesh = (geo, mat) => { const m = new T.SkinnedMesh(geo, mat); m.bind(rig, I4); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; g.add(m); return m; }, hk = look.hair >= 0 ? `h${look.hair}` : null, f = look.face;
    const body = mesh(geometry('b', f, 1), mats.b[1]), hr = hk && mesh(geometry(hk, f, 1), mats.h[1]), trims = []; let lod = -1;
    const setLod = l => { if (l === lod) return; lod = l; body.geometry = geometry('b', f, l); body.material = mats.b[l ? 1 : 0]; if (hr) { hr.geometry = geometry(hk, f, l); hr.material = mats.h[l]; } if (l === 0 && !trims.length) { const t1 = mesh(geometry('t', f, 0), mats.t), t2 = mesh(geometry('t', f, 0), mats.ts); trims.push(t1, t2); if (hr) trims.push(mesh(geometry(hk, f, 0), mats.soft)); for (const m of trims) { m.castShadow = false; m.renderOrder = 2; } } for (const m of trims) m.visible = l === 0; };
    setLod(1); const flex = look.keeper ? OPEN : CURL;
    return { g, look, dress, setLod, get lod() { return lod; }, shadow(on) { body.castShadow = on; if (hr) hr.castShadow = on; }, dispose() { for (const m of Object.values(mats).flat()) m.dispose(); rig.dispose(); },
      // a: Float32Array of 22 × (position, rotation); o: offset; map: which skeleton bone each entry drives
      pose(a, o, map, look3) { const B = rig.boneMatrices; const put = (i, r, v) => { M.compose(v, r, one); M.toArray(B, i * 16); };
        for (let k = 0; k < 22; k++) { const j = o + k * 7, i = map[k]; q.set(a[j + 3], a[j + 4], a[j + 5], a[j + 6]); t.copy(rest[i]).applyQuaternion(q); p.set(a[j] - t.x, a[j + 1] - t.y, a[j + 2] - t.z); put(i, q, p); if (i === idx.hand_l || i === idx.hand_r) for (const c of flex) if (c.hand === i) { q2.copy(q).multiply(c.q); p.copy(c.t).applyQuaternion(q); p.x += a[j]; p.y += a[j + 1]; p.z += a[j + 2]; put(c.i, q2, p); }
          if (i === idx.head) for (const e of [idx.eye_l, idx.eye_r]) { if (look3 && lod === 0) { gaze.copy(rest[e]).sub(rest[i]).applyQuaternion(q); gaze.set(look3.x - a[j] - gaze.x, look3.y - a[j + 1] - gaze.y, look3.z - a[j + 2] - gaze.z).applyQuaternion(q2.copy(q).invert()); const y = T.MathUtils.clamp(Math.atan2(gaze.x, Math.max(0.01, gaze.z)), -0.42, 0.42), x = T.MathUtils.clamp(-Math.atan2(gaze.y, Math.hypot(gaze.x, gaze.z)), -0.25, 0.3); eye.x += (x - eye.x) * 0.25; eye.y += (y - eye.y) * 0.25; q2.setFromEuler(E.set(eye.x, eye.y, 0, 'YXZ')).premultiply(q); } else q2.copy(q); p.copy(rest[e]).sub(rest[i]).applyQuaternion(q); t.copy(rest[e]).applyQuaternion(q2); p.sub(t); p.x += a[j]; p.y += a[j + 1]; p.z += a[j + 2]; put(e, q2, p); } }
      } };
  }
  const E = new T.Euler(); return { make, names: H.names, mapFor: names => names.map(n => idx[n]), styles: H.styles };
}
// Digits and shirt names for one match, on one small sheet.
export function lettering(names) {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; const F = '"Arial Narrow","Roboto Condensed","Liberation Sans Narrow",Arial,sans-serif';
  const fit = (s, x, y, w, h, wt) => { g.save(); g.font = `${wt} 200px ${F}`; const m = g.measureText(s), tw = m.width, th = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent; g.translate(x, y); const sy = h / th; g.scale(Math.min(sy * 1.05, w / tw), sy); g.fillText(s, 0, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); g.restore(); };
  for (let i = 0; i < 10; i++) fit(String(i), (i % 5 + 0.5) * 204.8, (Math.floor(i / 5) + 0.5) * 340, 178, 318, 900);
  names.forEach((n, i) => fit(n.toUpperCase(), (i < 11 ? 0.5 : 1.5) * 512, (0.668 + (i % 11 + 0.5) * 0.03) * 1024, 480, 25, 800));
  const t = new T.CanvasTexture(c); t.colorSpace = T.NoColorSpace; t.anisotropy = 8; return t;
}
// A stable appearance for each squad member.
export function appearance(club, i) {
  let h = 2166136261; for (const c of club.id + i) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const r = () => (h = Math.imul(h ^ h >>> 15, 2246822519) >>> 0, h ^= h << 13, (h >>>= 0) / 4294967296); r(); r();
  const skin = Math.floor(r() * 6), face = [[1, 4, 5, 0], [0, 1, 4, 5], [3, 5, 0, 1], [3, 2, 0, 4], [2, 2, 4, 1], [2, 2, 5, 4]][skin][Math.floor(r() * 4)], dark = skin > 2, x = r(), hair = dark ? (x < 0.3 ? 3 : x < 0.55 ? 0 : -1) : (x < 0.24 ? 0 : x < 0.46 ? 1 : x < 0.68 ? 2 : x < 0.88 ? 4 : -1), hc = dark ? (r() < 0.8 ? 0 : 1) : face === 3 ? 0 : Math.floor(r() * 5.4), bald = hair < 0 && r() < 0.25, b = r();
  const boots = [['#15161a', '#f05c46'], ['#e9ecec', '#1b1c22'], ['#e8f04a', '#17181c'], ['#2458d6', '#f2f4f4'], ['#f2622e', '#ffffff'], ['#15161a', '#e9ecec'], ['#e24b7a', '#1b1c22']][Math.floor(r() * 7)];
  return { skin, face, hair, hairColor: HAIRS[hc], scalp: bald ? 0.12 : hair < 0 ? 0.95 : 0.85, beard: b < 0.35 ? 0.15 : b < 0.7 ? 0.5 : 1.0, boots, girth: r() * 0.007, eye: ['#4a3020', '#4a3020', '#6b4a2a', '#4f6b7d', '#56704c'][dark || face === 3 ? 0 : Math.floor(r() * 5)] };
}

// Draws the penalty taker and the goalkeeper. One shared body; kit, number, skin, hair and gloves are painted in the shader.
import * as T from 'three';
const C = h => new T.Color(h);
import { POSE } from './pose.js'; export { POSE };
const SKINS = [[1.12, 1.16, 1.2], [1, 1, 1], [0.86, 0.76, 0.68], [0.64, 0.52, 0.44], [0.42, 0.33, 0.28], [0.27, 0.205, 0.18]], HAIR = { crop: 'h0', side: 'h2', curl: 'h3' };
const BODY_V = `attribute vec2 inf;varying vec3 vb;varying float vz;flat varying float vp;uniform float keeper;uniform float girth;`;
const BODY_F = `varying vec3 vb;varying float vz;flat varying float vp;uniform sampler2D aux;uniform sampler2D dig;uniform vec3 cShirt,cSecond,cTrim,cShorts,cSocks,cNum,cBoot,cBoot2,cSkin,cHair,cEye,cGlove;uniform float patt,num,keeper,scalp,beard;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float glyph(float n,vec2 q){if(abs(q.x)>.5||abs(q.y)>.5)return 0.;float r=floor(n/5.),c=n-5.*r;return texture2D(dig,vec2((c+.5+q.x)/5.,1.-(r+.5-q.y)*.4)).r;}
float number(vec2 q,float h){q/=h;q.x*=1.86;if(num<10.)return glyph(num,q);float a=floor(num/10.),b=num-10.*a;return max(glyph(a,q+vec2(.47,0.)),glyph(b,q-vec2(.47,0.)));}
float label(vec2 q){if(abs(q.x)>.5||abs(q.y)>.5)return 0.;return texture2D(dig,vec2(.5+q.x,1.-(.9-q.y*.2))).r;}`;
const BODY_MAP = `vec4 tx=texture2D(map,vMapUv);vec3 ax=texture2D(aux,vMapUv).rgb;vec3 k=vec3(.5);float rg=.8;int part=int(vp+.5);bool back=vb.z<.05;
if(part==0){ if(keeper>.5&&vz>.02){ if(vz>.70){float cuff=smoothstep(.03,.0,abs(vz-.725));k=mix(cGlove,cTrim,cuff*.9);float palm=smoothstep(.80,.84,vz)*(1.-smoothstep(.0,.03,abs(fract(vb.y*3.1)-.5)-.44));k=mix(k,k*.9,palm);k*=.72+.28*smoothstep(.2,.5,ax.r);rg=.55;} else {k=vec3(.017,.021,.028);rg=.8;} }
 else {k=lin(tx.rgb)*cSkin;k=mix(k,cHair*.22+cSkin*.012,clamp(ax.g*scalp,0.,1.)*.92);k=mix(k,cHair*.30+cSkin*.05,clamp(ax.b*beard,0.,1.));rg=.6;} }
else if(part==1){ float sh=tx.r*1.275,slv=smoothstep(.0,.03,vz);k=cShirt;float s=0.;
 if(patt>.5&&patt<1.5)s=smoothstep(-.06,.06,cos(vb.x*5.2))*(1.-slv);else if(patt>1.5&&patt<2.5)s=smoothstep(-.06,.06,sin(vb.y*5.6))*(1.-slv);else s=.3*smoothstep(.4,.65,sin((vb.y+abs(vb.x)*.55)*7.2)*.5+.5);
 if(back&&patt>.5&&patt<2.5)s*=1.-smoothstep(1.2,1.15,abs(vb.x))*smoothstep(1.55,1.6,vb.y);
 k=mix(k,cSecond,s);k=mix(k,cTrim,smoothstep(.25,.6,tx.g)*step(.6,vb.y));
 float n=back?max(number(vec2(-vb.x,vb.y-2.85),2.4),label(vec2(-vb.x/3.1,(vb.y-4.52)/.56))):number(vec2(vb.x+.02,vb.y-3.25),.95);n*=gl_FrontFacing?1.-slv:0.;k=mix(k,cNum,n);
 vec2 e=vec2(vb.x-.78,vb.y-4.55);if(!back){float cr=smoothstep(.215,.2,length(e*vec2(1.,.86)));k=mix(k,cNum,cr);k=mix(k,mix(cTrim,cSecond,step(e.y,.03*sin(e.x*22.))),smoothstep(.16,.15,length(e*vec2(1.,.86))));}
 k*=sh;rg=.92; }
else if(part==2){k=mix(cShorts,cTrim,max(tx.b,tx.g*.9)*step(.06,distance(cShorts,cTrim)));if(!back)k=mix(k,mix(cTrim,cShirt,step(distance(cShorts,cTrim),.12)),number(vec2(vb.x-1.45,vb.y+.75),.62));k*=tx.r*1.275;rg=.9;}
else if(part==3){k=mix(cSocks,cTrim,tx.g)*tx.r*1.275;rg=.9;}
else if(part==4){k=mix(cBoot*(.55+tx.r*4.),vec3(.78),smoothstep(.32,.7,tx.r));k=mix(k,cBoot2,max(tx.g,tx.b*.95));rg=.34;}
else if(part==5){k=vec3(.52);rg=.4;}
else if(part==6){k=lin(tx.rgb);k=mix(k,cEye*(.4+tx.r*1.6),smoothstep(.2,.7,ax.g)*step(.12,tx.r));rg=.09;}
else {k=lin(tx.rgb);rg=.3;}
if(!gl_FrontFacing&&part>0&&part<4)k*=part==2?.5:part==1?mix(.34,.8,smoothstep(.9,1.8,vb.y)):.8;diffuseColor.rgb=k;`;
export function makeFigures({ H, ints, index }, tex, renderer) {
  const an = Math.min(8, renderer.capabilities.getMaxAnisotropy()); for (const t of Object.values(tex)) { t.flipY = false; t.anisotropy = an; t.colorSpace = T.NoColorSpace; }
  const N = H.names.length, idx = Object.fromEntries(H.names.map((n, i) => [n, i])), bone = i => new T.Vector3().fromArray(H.bones, i * 3), shared = {}, geos = {};
  const geometry = (kind, face, lod) => geos[kind + face + lod] ||= (() => {
    const s = shared[kind] ||= { pos: ints(kind + '_pos'), a: { normal: new T.BufferAttribute(Int8Array.from(ints(kind + '_nor')), 3, true), uv: new T.BufferAttribute(Uint16Array.from(ints(kind + '_uv')), 2, true), skinIndex: new T.BufferAttribute(Uint8Array.from(ints(kind + '_ji')), 4), skinWeight: new T.BufferAttribute(Uint8Array.from(ints(kind + '_jw')), 4, true), ...(kind === 'b' && { inf: new T.BufferAttribute(Uint8Array.from(ints('b_inf')), 2) }) }, i: {}, p: {} };
    const p = s.p[face] ||= new T.BufferAttribute((() => { const d = face && ints(`${kind}_f${face}`); return Float32Array.from(s.pos, (v, i) => (v + (d ? d[i] : 0)) / 2e4); })(), 3), g = new T.BufferGeometry(); g.setAttribute('position', p); for (const [k, v] of Object.entries(s.a)) g.setAttribute(k, v); g.setIndex(s.i[lod] ||= new T.BufferAttribute(index(`${kind}_l${lod}`), 1)); return g; })();
  const I4 = new T.Matrix4(); class Rig extends T.Skeleton { constructor() { super(Array.from({ length: N }, () => new T.Bone()), Array.from({ length: N }, () => I4)); } update() { if (this.boneTexture) this.boneTexture.needsUpdate = true; } }
  // Finger curl relative to the hand, from flat (0) through relaxed (1) to a closed fist (2.4).
  const fingers = amount => { const out = []; for (const s of 'lr') { const hand = idx['hand_' + s], P = n => bone(idx[n + '_' + s]).sub(bone(H.parent[idx[n + '_' + s]])), across = new T.Vector3().subVectors(P('pinky_01'), P('index_01')), along = P('middle_01'), palm = new T.Vector3().crossVectors(across, along).normalize(); if (palm.x * (s === 'l' ? 1 : -1) > 0) palm.negate(); const rel = { [hand]: { q: new T.Quaternion(), p: new T.Vector3() } };
    for (let i = 0; i < N; i++) { const n = H.names[i]; if (!n.endsWith('_' + s) || !/^(index|middle|ring|pinky|thumb)_/.test(n)) continue; const [f, k] = n.split('_'), up = rel[H.parent[i]], q = new T.Quaternion(), c = { index: 0.62, middle: 0.74, ring: 0.8, pinky: 0.84 }[f]; if (c) { const kid = idx[`${f}_0${+k + 1}_${s}`], d = (kid ? bone(kid).sub(bone(i)) : bone(i).sub(bone(H.parent[i]))).normalize(), axis = new T.Vector3().crossVectors(d, palm).normalize(); q.setFromAxisAngle(axis, amount * c * (+k === 1 ? 0.7 + 0.25 * Math.max(0, Math.min(1, amount - 1)) : 1)); } if (f === 'thumb' && amount > 1) q.setFromAxisAngle(new T.Vector3().crossVectors(palm, across).normalize(), Math.min(1, amount - 1) * [0.7, 0.95, 0.8][k - 1]); // the thumb closes over the fingers
      const r = { q: up.q.clone().multiply(q), p: bone(i).sub(bone(H.parent[i])).applyQuaternion(up.q).add(up.p) }; rel[i] = r; out.push({ i, hand, q: r.q, t: r.p.clone().sub(bone(i).applyQuaternion(r.q)) }); } } return out; };
  const CURLS = Array.from({ length: 25 }, (_, i) => fingers(i / 10)), CURL = 9, OPEN = 3, GRIP = 7, FIST = 23, rest = H.names.map((_, i) => bone(i)), p = new T.Vector3(), q = new T.Quaternion(), q2 = new T.Quaternion(), t = new T.Vector3(), one = new T.Vector3(1, 1, 1), M = new T.Matrix4(), gaze = new T.Vector3(), E = new T.Euler();
  function material(kind, u, fine) {
    if (kind === 'b') { const m = new T.MeshStandardMaterial({ map: tex.skin, side: T.DoubleSide, envMapIntensity: 1, ...(fine && { bumpMap: tex.cloth, bumpScale: 1.1 }) }); m.onBeforeCompile = s => { Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + BODY_V).replace('#include <begin_vertex>', `#include <begin_vertex>\nvb=position/${H.SC.toFixed(4)};vp=inf.x;vz=inf.y/255.;if(inf.x>.5&&inf.x<2.5)transformed+=objectNormal*girth*smoothstep(5.1,4.4,vb.y);if(keeper>.5){if(inf.x<.5&&vz>.02)transformed+=objectNormal*(vz>.70?.006:.0035);}`).replace('#include <project_vertex>', `#include <project_vertex>\nfloat under=inf.x>1.5&&inf.x<2.5?.05*smoothstep(-.35,.1,vb.y):inf.x<.5?.03*smoothstep(-3.72,-3.86,vb.y):0.;if(under>0.){vec4 far=projectionMatrix*vec4(mvPosition.xyz+normalize(mvPosition.xyz)*under,1.);gl_Position.z=far.z/far.w*gl_Position.w;} // what is worn underneath always loses to what is worn over it: shorts to the shirt, the leg to the sock`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + BODY_F).replace('#include <map_fragment>', BODY_MAP).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rg;').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{vec3 toEye=normalize(vViewPosition);float nv=dot(normal,toEye);if(nv<0.){if(!gl_FrontFacing)normal=-normal;else normal=normalize(normal-toEye*(nv-.02));}} // a fold that turns inside out is lit as cloth, not as a mirror`); }; m.customProgramCacheKey = () => 'pbody' + fine; return m; }
    // strands sit in the top half of the sheet, their coverage in the bottom half
    const soft = kind.endsWith('soft'), trim = kind[0] === 't', m = new T.MeshStandardMaterial({ map: tex.hair, side: T.DoubleSide, roughness: 0.55, envMapIntensity: 0.9, alphaTest: soft ? 0.04 : 0.62, alphaToCoverage: !soft, transparent: soft, depthWrite: !soft, shadowSide: T.DoubleSide });
    m.onBeforeCompile = s => { s.uniforms.cHair = u.cHair; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 cHair;').replace('#include <map_fragment>', `vec2 hu=vMapUv*vec2(1.,.5);float hl=texture2D(map,hu).r,ha=texture2D(map,hu+vec2(0.,.5)).r;diffuseColor=vec4(cHair*${trim ? '.45' : '(.25+hl*1.6)'},ha);`); }; m.customProgramCacheKey = () => 'phair' + trim; return m;
  }
  function make(look, fine) {
    const u = {}, set = (k, v) => { (u[k] ||= { value: null }).value = v; }, rig = new Rig(), g = new T.Group(), eye = { x: 0, y: 0 }, meshes = {};
    const mats = { b: material('b', u, fine), h: material('h', u), hs: material('hsoft', u), t: material('t', u), ts: material('tsoft', u) };
    const mesh = (k, mat) => { const m = new T.SkinnedMesh(new T.BufferGeometry(), mat); m.bind(rig, I4); m.frustumCulled = false; m.castShadow = m.receiveShadow = k === 'b' || k === 'h'; if (k !== 'b' && k !== 'h') m.renderOrder = 2; g.add(m); return meshes[k] = m; }; for (const k of ['b', 'h', 'hs', 't', 'ts']) mesh(k, mats[k]);
    let flex = CURL, now = CURL, L = look;
    const dress = o => { L = o; const K = o.kit; for (const [k, v] of [['cShirt', K.shirt], ['cSecond', K.second], ['cTrim', K.trim], ['cShorts', K.shorts], ['cSocks', K.socks], ['cNum', K.num], ['cBoot', o.boots[0]], ['cBoot2', o.boots[1]], ['cHair', o.hairColor], ['cEye', o.eye || '#4a3020'], ['cGlove', o.glove || '#e9efe9']]) set(k, C(v)); set('cSkin', new T.Vector3(...SKINS[o.skin])); set('patt', K.pattern); set('num', o.number); set('keeper', o.keeper ? 1 : 0); set('scalp', o.scalp); set('beard', o.beard); set('girth', o.girth || 0); set('aux', tex.cloth); set('dig', o.dig);
      flex = o.keeper ? OPEN : CURL; const hk = HAIR[o.hair]; meshes.b.geometry = geometry('b', o.face, fine ? 0 : 1); meshes.t.geometry = meshes.ts.geometry = geometry('t', o.face, 0); meshes.h.visible = meshes.hs.visible = !!hk; if (hk) meshes.h.geometry = meshes.hs.geometry = geometry(hk, o.face, 0); };
    dress(look);
    return { g, dress, get look() { return L; }, grip(on) { flex = on ? GRIP : L.keeper ? OPEN : CURL; }, fist() { flex = L.keeper ? 19 : FIST; }, dispose() { for (const m of Object.values(mats)) m.dispose(); rig.dispose(); },
      // a: 22 × (position, rotation); map: which skeleton bone each entry drives; look3: where the eyes rest
      pose(a, map, look3) { now += (flex - now) * 0.18; const B = rig.boneMatrices, hand = CURLS[Math.round(now)], put = (i, r, v) => { M.compose(v, r, one); M.toArray(B, i * 16); };
        for (let k = 0; k < 22; k++) { const j = k * 7, i = map[k]; q.set(a[j + 3], a[j + 4], a[j + 5], a[j + 6]); t.copy(rest[i]).applyQuaternion(q); p.set(a[j] - t.x, a[j + 1] - t.y, a[j + 2] - t.z); put(i, q, p); if (i === idx.hand_l || i === idx.hand_r) for (const c of hand) if (c.hand === i) { q2.copy(q).multiply(c.q); p.copy(c.t).applyQuaternion(q); p.x += a[j]; p.y += a[j + 1]; p.z += a[j + 2]; put(c.i, q2, p); }
          if (i === idx.head) for (const e of [idx.eye_l, idx.eye_r]) { if (look3) { gaze.copy(rest[e]).sub(rest[i]).applyQuaternion(q); gaze.set(look3.x - a[j] - gaze.x, look3.y - a[j + 1] - gaze.y, look3.z - a[j + 2] - gaze.z).applyQuaternion(q2.copy(q).invert()); const y = T.MathUtils.clamp(Math.atan2(gaze.x, Math.max(0.01, gaze.z)), -0.42, 0.42), x = T.MathUtils.clamp(-Math.atan2(gaze.y, Math.hypot(gaze.x, gaze.z)), -0.25, 0.3); eye.x += (x - eye.x) * 0.25; eye.y += (y - eye.y) * 0.25; q2.setFromEuler(E.set(eye.x, eye.y, 0, 'YXZ')).premultiply(q); } else q2.copy(q); p.copy(rest[e]).sub(rest[i]).applyQuaternion(q); t.copy(rest[e]).applyQuaternion(q2); p.sub(t); p.x += a[j]; p.y += a[j + 1]; p.z += a[j + 2]; put(e, q2, p); } } } };
  }
  return { make, mapFor: names => names.map(n => idx[n]) };
}
// Digits 0-9 and the player's name on one small sheet.
export function lettering(name) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  const fit = (s, x, y, w, h) => { g.save(); g.font = '800 200px Terrace, "Arial Narrow", Arial, sans-serif'; const m = g.measureText(s), tw = m.width, th = m.actualBoundingBoxAscent; g.translate(x, y); const sy = h / th; g.scale(Math.min(sy * 1.15, w / tw), sy); g.fillText(s, 0, th / 2); g.restore(); };
  for (let i = 0; i < 10; i++) fit(String(i), (i % 5 + 0.5) * 102.4, (Math.floor(i / 5) + 0.5) * 204.8, 92, 190); fit(name.toUpperCase(), 256, 0.9 * 512, 480, 78);
  const t = new T.CanvasTexture(c); t.colorSpace = T.NoColorSpace; t.anisotropy = 8; return t;
}

// People: skinned characters, motion-captured clips blended by speed, coats that swing, tints that vary.
import { strapped } from './apron.js';
import { holdHandle } from './doors.js';
import * as THREE from '../vendor/three.module.js';
import { GLTFLoader } from '../vendor/GLTFLoader.js';
import { patch, U } from './gfx.js';
import { Cloth, clothe, readCloth } from './cloth.js';
import { Idle, Feet, flex } from './motion.js';
import { clearArm } from './body.js';
import { closeCollar, Gear } from './gear.js';
import { CAP, crowned, evened, HEADS, hung, LOOKS, unhat } from './looks.js';
import { bareUnder, scarf, tuckNeck } from './lining.js';
import { capLine, cutCloth, drape, farScarf, fitBelt, hatFor, keepNeck, layCoat, lineCuffs, longHair, over, refine, scarfEnds, settleCap, setUnder, sewPockets, sewYoke, takeInSleeves, tuckIn, tunic, turnButtons, under, underHat } from './tailor.js';
import { evenShade, liftBrim, pressCrown, dropStraps, layStraps, setSleeves } from './fit.js';
import { skirted, apronOver, SKIRTED, WOOLS } from './skirt.js';
import { gansey } from './gansey.js';
import { hood } from './hood.js';
import { basket, carry } from './basket.js';

const damp = THREE.MathUtils.damp, clamp = THREE.MathUtils.clamp, smooth = THREE.MathUtils.smoothstep, Q = THREE.Quaternion, V = THREE.Vector3;
export const MALE = ['bram', 'otto', 'milo', 'hugo', 'karl', 'emil', 'finn'], FEMALE = ['vera', 'nadia', 'tess', 'iris', 'june', 'lena'];
const COATABLE = new Set(['milo', 'hugo', 'emil', 'vera', 'tess', 'june', 'lena', 'iris']), sexOf = n => FEMALE.includes(n) ? 'f' : 'm';
export const APRON = ['bram', 'otto', 'emil', 'hugo', 'milo', 'iris', 'june', 'lena', 'vera', 'tess'];
const lib = { m: null, f: null, who: {} };

// alpha in the character sheets marks what may be dyed: 1 cloth, about 0.78 skin and hair, below 0.5 cut away
const DYE = {
  key: 'person', wrap: '0.42', vpars: 'varying vec2 vBind;', vmain: 'vBind = vec2(abs(position.x), position.y);', pars: 'uniform vec3 uTint, uSkin; uniform float uMouth, uSock, uBare, uGlove; uniform vec2 uHand; varying vec2 vBind;',
  lit: `if (uMouth > 0.5 && sampledDiffuseColor.a < 0.9 && vMapUv.x > 0.667 && vMapUv.x < 0.734 && vMapUv.y > 0.30 && vMapUv.y < 0.5 && (vMapUv.x < 0.698 && vMapUv.y > 0.37 || sampledDiffuseColor.r > sampledDiffuseColor.g * 3.0)) { vec3 in_ = vec3(1.0,0.5,0.42); reflectedLight.directDiffuse *= in_; reflectedLight.indirectDiffuse *= in_; reflectedLight.directSpecular *= 0.15; reflectedLight.indirectSpecular *= 0.05; } { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); reflectedLight.directDiffuse *= l > 0.32 ? (0.32+(l-0.32)/(1.0+(l-0.32)*2.2))/l : 1.0; reflectedLight.directSpecular = min(reflectedLight.directSpecular, vec3(0.6)); } { vec3 q = reflectedLight.directDiffuse; float m = max(q.r, max(q.g, q.b)), k = 0.16; if (m > k) reflectedLight.directDiffuse *= mix(1.0, (k + (m - k) / (1.0 + (m - k) * 3.2)) / m, uNight); reflectedLight.directDiffuse = mix(reflectedLight.directDiffuse, vec3(1.16,0.98,0.80) * dot(reflectedLight.directDiffuse, vec3(0.36,0.54,0.10)), 0.38 * uNight); } /* bare skin close to a lamp in the dark: an eye opened for the night would not see it burn */`, // right beside a lamp a face warms but keeps its features
  color: `{ float cl = smoothstep(0.86,0.96,diffuseColor.a); if (vMapUv.x < 0.66 && (vMapUv.y < uHand.x || vMapUv.y > uHand.y || uHand.x < 0.1 && uHand.y < 0.5 && abs(vMapUv.x - 0.333) < 0.2 || uHand.x > 0.5 && vMapUv.y < 0.88 && !(diffuseColor.r > 0.12 && diffuseColor.r > diffuseColor.b * 1.6))) cl = 1.0; /* only hands and faces are skin: the sheets mark cuffs and linings as such, and those missed the dye */ if (uBare > 0.5 && vBind.x < 0.1 && vBind.y > 1.18 && vBind.y < 1.5) cl *= 1.0 - smoothstep(0.16,0.26,diffuseColor.r) * (1.0 - smoothstep(0.64,0.74,diffuseColor.g/max(diffuseColor.r,1e-3))); /* the skin in a neckline is painted among the clothes */ float bare = max(1.0-cl, smoothstep(0.26,0.40,(diffuseColor.r-diffuseColor.b)/max(diffuseColor.r,1e-3))*smoothstep(0.02,0.05,diffuseColor.r)); diffuseColor.rgb *= mix(uSkin, uTint, cl); if (uGlove > 0.5 && vMapUv.x < 0.66 && vMapUv.y > 0.79 && (diffuseColor.g > diffuseColor.r * 0.72)) { float gl = dot(diffuseColor.rgb, vec3(0.35,0.55,0.1)); diffuseColor.rgb = vec3(0.088,0.046,0.025) * (0.30 + 1.9 * min(gl, 0.45)) * (1.0 - 0.62 * uNight); } /* his gloves were painted as green rubber: leather, worn paler on the knuckles */ if (uSock > 0.5 && vBind.y < 0.86 && vBind.x < 0.27) diffuseColor.rgb = mix(vec3(0.030,0.026,0.031)*(0.86+0.28*smoothstep(0.2,0.8,abs(fract(vBind.x*160.0)-0.5)*2.0)), diffuseColor.rgb, 1.0-bare); } { float hi = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), lo = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b)), pale = smoothstep(0.24, 0.34, hi) * (1.0 - smoothstep(0.16, 0.30, 1.0 - lo / max(hi, 1e-3))); diffuseColor.rgb *= mix(vec3(1.0), vec3(1.0, 0.935, 0.83) * (0.24 + (hi - 0.24) / (1.0 + max(0.0, hi - 0.24) * 3.4)) / max(hi, 1e-3), pale); } /* worn, washed cotton: no cloth is as white as paper */`,
};
const SKIN = { karl: new THREE.Color(1.22, 1.62, 1.72) }; // his sheet is painted a dark brick red: under a cap at dusk that goes nearly black
const ALL = new THREE.Vector2(0, 1); // where on a sheet the hands are, top to bottom
const FINE = [new WeakMap(), new WeakMap()], bare = p => Math.max(smooth(Math.abs(p.x), 0.17, 0.22), smooth(p.y, 1.50, 1.54)), fine = (g, apron) => { const F = FINE[+apron]; if (!F.has(g)) F.set(g, refine(g, apron && bare)); return F.get(g); }; // under an apron the clothes keep the shape it was fitted to
/**
 * Wool. The folds painted on the sheets never moved, whatever the wearer did, and that is what makes a coat look cast in one piece: only the seams and stitches are kept
 * of them. In their place: the weave, a nap that catches light at the edge, the soft irregular creasing of cloth that has been worn, and shadow in the hollows the cloth really has just now.
 */
const FELT = {
  key: 'worn', vpars: DYE.vpars + ' varying float vFold; varying vec3 vRest;', vmain: DYE.vmain + ` vRest = position;
    #ifdef CLOTHED
      vFold = clF*clW;
    #else
      vFold = 0.0;
    #endif`,
  pars: DYE.pars + ` varying float vFold; varying vec3 vRest; uniform vec2 uBend; uniform vec3 uElbow, uUpper, uFore; float gCrease = 0.0;
    float wh(vec2 p){ p = fract(p*vec2(0.1031,0.1030)); p += dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
    vec3 wn(vec2 p){ vec2 i = floor(p), f = p-i, u = f*f*f*(f*(f*6.0-15.0)+10.0), g = 30.0*f*f*(f*(f-2.0)+1.0); float a = wh(i), b = wh(i+vec2(1,0)), c = wh(i+vec2(0,1)), d = wh(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y, g*(vec2(b-a,c-a)+(a-b-c+d)*u.yx)); }`,
  color: DYE.color + ` { vec2 w = vMapUv*vec2(1.30,1.75); float d = length(fwidth(w)), near = 1.0-smoothstep(0.0006,0.0022,d), nap = wn(w*420.0).x*0.6+wn(w*vec2(90.0,150.0)).x*0.4, tw = sin((w.x+w.y)*2100.0);
      diffuseColor.rgb *= 0.90+0.20*wn(w*7.0).x; diffuseColor.rgb *= 1.0+near*((nap-0.5)*0.34+tw*0.07*(1.0-smoothstep(0.0003,0.0010,d)));
      float h = smoothstep(0.02,0.42,vFold); diffuseColor.rgb *= 1.0-0.62*h; diffuseColor.rgb *= 1.0+0.10*smoothstep(0.02,0.30,-vFold); if (!gl_FrontFacing) diffuseColor.rgb *= 0.38; }`,
  nmap: `#ifdef USE_NORMALMAP_TANGENTSPACE
    { vec3 mapN = texture2D(normalMap, vNormalMapUv).xyz*2.0-1.0, lo = textureLod(normalMap, vNormalMapUv, 2.4).xyz*2.0-1.0; vec2 w = vMapUv*vec2(1.30,1.75);
      mapN.xy = (mapN.xy-lo.xy)*0.8; float d = length(fwidth(w)), near = 1.0-smoothstep(0.0006,0.0022,d);
      vec3 a = wn(w*vec2(9.0,6.0)+3.0), b = wn(w*vec2(21.0,16.0)+a.x*1.4), c = wn(w*420.0); mapN.xy -= a.yz*0.075+b.yz*0.05*(0.4+a.x)+c.yz*0.10*near; mapN.z = max(mapN.z,0.4);
      mapN.xy *= normalScale; normal = normalize(tbn*mapN); }
    #endif
    { vec3 q = vec3(abs(vRest.x), vRest.yz)-uElbow; float on = smoothstep(-0.10,-0.05,q.x)*step(0.30,abs(vRest.x)), s = dot(q, normalize(uUpper+uFore)); if (on > 0.0) { // a sleeve creases where the arm bends, and only as far as it bends; above the cuff it always sits in a few soft rings
        float k = vRest.x > 0.0 ? uBend.x : uBend.y, side = clamp(q.z*16.0+0.35,0.0,1.0), wav = wn(vec2(q.z*17.0+vRest.x*3.0, s*7.0)).x; vec2 a = vec2(s*30.0+wav*2.6+q.z*5.0, q.z*9.0+step(0.0,vRest.x)*7.0), b = vec2(s*17.0-q.z*9.0+wav*2.0, 4.0+q.z*6.0);
        float h = (wn(a).x-0.5)*0.034*k*mix(0.35,1.0,side)*exp(-pow(s/0.075,2.0))+(wn(b).x-0.5)*(0.009+0.016*k)*(1.0-smoothstep(0.10,0.19,abs(s)))+(wn(vec2(s*44.0+wav*3.0+q.z*8.0,q.z*27.0)).x-0.5)*0.008*smoothstep(0.08,0.14,s)*(1.0-smoothstep(0.19,0.22,s)); h *= on; gCrease = clamp(-h*70.0,0.0,1.0);
        vec3 vx = -dFdx(vViewPosition), vy = -dFdy(vViewPosition), r1 = cross(vy,normal), r2 = cross(normal,vx); float d = dot(vx,r1)*faceDirection; normal = normalize(abs(d)*normal-sign(d)*(dFdx(h)*r1+dFdy(h)*r2)); } }`,
  end: `outgoingLight *= 1.0-0.38*gCrease; { float rim = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0),3.0); outgoingLight += reflectedLight.directDiffuse*rim*0.30; } /* the nap stands up at the edge */`,
};
/** Round the armhole the cloth is shared out between chest, collar bone and arm, so that a lifted arm draws the shoulder up with it and no corner sticks out under the arm. */
function easeArmhole(geo, R, near = 0.10, far = 0.20, wide = 0.030, rounds = 7) {
  const P = geo.attributes.position, I = geo.attributes.skinIndex, G = geo.attributes.skinWeight, S = ['L', 'R'].map(s => new V().setFromMatrixPosition(R.restW[R.at[s + 'UpperArm']])), p = new V(), at = new Map(), list = [], bones = [], cell = new Map(), key = (x, y, z) => (x + 64) * 16384 + (y + 64) * 128 + z + 64, grid = v => Math.floor(v / wide);
  for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i); const d = Math.min(p.distanceTo(S[0]), p.distanceTo(S[1])); if (d > far + wide * 2) continue; const k = Math.round(p.x * 4000) + '_' + Math.round(p.y * 4000) + '_' + Math.round(p.z * 4000); let o = at.get(k); if (!o) { at.set(k, o = { x: p.x, y: p.y, z: p.z, m: (1 - smooth(d, near, far)) * (1 - smooth(p.y - S[0].y, -0.045, 0.01)) * smooth(Math.abs(p.x), 0.10, 0.14) /* the top of the shoulder, seamed and doubled, stays as it was cut */, v: [], n: [] }); const c = key(grid(p.x), grid(p.y), grid(p.z)); if (!cell.has(c)) cell.set(c, []); cell.get(c).push(list.length); list.push(o); } o.v.push(i); for (let n = 0; n < 4; n++) if (G.getComponent(i, n) > 0 && !bones.includes(I.getComponent(i, n))) bones.push(I.getComponent(i, n)); }
  const B = bones.length, N = list.length; let A = new Float32Array(N * B), C = new Float32Array(N * B); list.forEach((o, i) => { for (let n = 0; n < 4; n++) { const w = G.getComponent(o.v[0], n); if (w > 0) A[i * B + bones.indexOf(I.getComponent(o.v[0], n))] += w; } }); const first = A.slice();
  for (const o of list) { if (o.m <= 0) continue; const X = grid(o.x), Y = grid(o.y), Z = grid(o.z); let s = 0; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) for (const j of cell.get(key(X + x, Y + y, Z + z)) || []) { const q = list[j], d = ((q.x - o.x) ** 2 + (q.y - o.y) ** 2 + (q.z - o.z) ** 2) / wide ** 2; if (d < 1) { const w = (1 - d) ** 2; o.n.push(j, w); s += w; } } for (let k = 1; k < o.n.length; k += 2) o.n[k] /= s; } // by nearness, not by seam: every layer of the cloth goes the same way
  for (let r = 0; r < rounds; r++) { C.set(A); list.forEach((o, i) => { if (o.m <= 0) return; for (let b = 0; b < B; b++) { let t = 0; for (let k = 0; k < o.n.length; k += 2) t += A[o.n[k] * B + b] * o.n[k + 1]; C[i * B + b] = t; } }); [A, C] = [C, A]; }
  list.forEach((o, i) => { if (o.m <= 0) return; const top = bones.map((b, k) => [b, first[i * B + k] * (1 - o.m) + A[i * B + k] * o.m]).sort((x, y) => y[1] - x[1]).slice(0, 4), s = top.reduce((x, y) => x + y[1], 0); for (const v of o.v) for (let n = 0; n < 4; n++) { I.setComponent(v, n, top[n]?.[0] ?? 0); G.setComponent(v, n, top[n] ? top[n][1] / s : 0); } }); I.needsUpdate = G.needsUpdate = true;
}
function dyed(src, tint = 0xffffff, skin = 0xffffff, inside) {
  const arm = inside && { uBend: { value: new THREE.Vector2() }, uElbow: { value: new V() }, uUpper: { value: new V() }, uFore: { value: new V() } }; const m = new THREE.MeshStandardMaterial({ map: src.map, normalMap: src.normalMap, roughness: Math.max(0.95, src.roughness), metalness: 0, alphaTest: 0.5 }); m.normalScale.copy(src.normalScale);
  if (inside) { m.userData.arm = arm; m.side = THREE.DoubleSide; m.roughness = 1; }
  return patch(m, { ...DYE, edge: true, ...(inside ? FELT : {}), uniforms: { ...arm, uTint: { value: new THREE.Color(tint) }, uSkin: { value: new THREE.Color(skin) }, uMouth: { value: src.userData.mouth ? 1 : 0 }, uSock: { value: src.userData.sock ? 1 : 0 }, uBare: { value: src.userData.bare ? 1 : 0 }, uGlove: { value: src.userData.glove ? 1 : 0 }, uHand: { value: src.userData.hand ?? ALL } } });
}

// ---------------------------------------------------------------- loading
/** His other clothes come after everybody else: nothing in the street waits for them. */
export const loadLooks = () => lib.looks ??= (async () => {
  const L = new GLTFLoader(); L.register(p => { p.textureLoader = new THREE.TextureLoader(p.options.manager); return { name: 'plain-images' }; });
  for (const [k, g] of await Promise.all(['jacket', 'suit', 'wool'].map(async k => [k, await L.loadAsync(new URL(`../assets/${k}.glb`, import.meta.url).href)]))) {
    let m = null; g.scene.traverse(o => { if (o.isSkinnedMesh) m = o; }); for (const x of [m.material.map, m.material.normalMap]) x.anisotropy = 4; const u = m.material.userData; if (k !== 'jacket') { /* that one's sheet is laid out as the long coat's is */ u.mouth = true; u.hand = new THREE.Vector2(k === 'wool' ? 0.68 : 0.81, 1); } evened(m.geometry); if (k === 'wool') gansey(m.geometry, lib.m, 144, 36); lib.who[k] = { lod0: m, lod1: m };
  }
})();
export async function loadPeople(step) {
  const L = new GLTFLoader(), url = n => new URL(`../assets/${n}.glb`, import.meta.url).href, all = ['clips-m', 'clips-f', 'wardrobe-m', 'wardrobe-f', 'courier', ...MALE, ...FEMALE]; let n = 0;
  L.register(p => { p.textureLoader = new THREE.TextureLoader(p.options.manager); return { name: 'plain-images' }; }); // image elements, since strict pages refuse fetch() on blob: links
  const get = async k => { const g = await L.loadAsync(url(k)); step?.(++n / all.length); return g; }, G = Object.fromEntries(await Promise.all(all.map(async k => [k, await get(k)])));
  const meshes = g => { const o = {}; g.scene.traverse(m => { if (m.isSkinnedMesh) { const t = m.material.map; for (const x of [t, m.material.normalMap]) if (x) x.anisotropy = 4; o[m.name] = m; } }); return o; };
  for (const s of ['m', 'f']) {
    const w = meshes(G['wardrobe-' + s]), sk = w.coat0.skeleton, names = sk.bones.map(b => b.name), par = sk.bones.map(b => sk.bones.indexOf(b.parent));
    const rig = { names, par, inv: sk.boneInverses, at: Object.fromEntries(names.map((k, i) => [k, i])), rp: sk.bones.map(b => b.position.clone()), rq: new Float32Array(names.length * 4), core: names.findIndex(k => k.startsWith('Skirt')), wardrobe: w };
    sk.bones.forEach((b, i) => b.quaternion.toArray(rig.rq, i * 4)); rig.restW = sk.boneInverses.map(m => m.clone().invert()); rig.clips = {};
    for (const a of G['clips-' + s].animations) rig.clips[a.name] = readClip(a, rig);
    for (const k of ['stroll', 'walk', 'run']) rig.clips[k].off = footPhase(rig, rig.clips[k]);
    rig.leg = rig.rp[rig.at.Pelvis].y; rig.sole = ['LToe0', 'RToe0'].map(k => rig.restW[rig.at[k]].elements[13]); lib[s] = rig;
    cutCloth(w.coat0.geometry, w.coat0.material.map); turnButtons(w.coat0.geometry);
    { const c = s === 'm' ? [0.074, 0.52] : [0.086, 0.42]; closeCollar(w.coat0.geometry, rig, ...c); closeCollar(w.coat1.geometry, rig, ...c); }
    pressCrown(w.hat.geometry); liftBrim(w.hat.geometry); dropStraps(w.coat0.geometry); dropStraps(w.coat1.geometry); sewYoke(w.coat0.geometry); layCoat(w.coat0.geometry); fitBelt(w.coat0.geometry, s === 'f' ? 0.8 : 1); setSleeves(w.coat0.geometry); setSleeves(w.coat1.geometry);
    settleCap(w.cap.geometry); if (s === 'f') { takeInSleeves(w.coat0.geometry, rig); takeInSleeves(w.coat1.geometry, rig); }
    evenShade(w.coat0.geometry); evenShade(w.coat1.geometry); sewPockets(w.coat0.geometry, rig.core); sewPockets(w.coat1.geometry, rig.core); rig.coat = readCloth(w.coat0.geometry, rig.core, 24, 7, null, 0.07); readCloth(w.coat1.geometry, rig.core, 24, 7, rig.coat); rig.apron = readCloth(w.apron.geometry, rig.core, 9, 6, null, -0.055);
  }
  for (const k of [...MALE, ...FEMALE]) lib.who[k] = meshes(G[k]);
  lib.courier = meshes(G.courier); for (const o of Object.values(lib.who)) for (const m of Object.values(o)) m.material.userData.mouth = true; for (const m of Object.values(lib.who.otto)) m.material.userData.glove = true; for (const k of ['lena', 'june']) for (const m of Object.values(lib.who[k])) m.material.userData.sock = true; /* wool stockings under a knee-length skirt: nobody sells fish at dusk with bare knees */ for (const k of ['lena', 'june', 'tess', 'iris']) for (const m of Object.values(lib.who[k])) m.material.userData.bare = true; for (const k in lib.who) for (const m of Object.values(lib.who[k])) m.material.userData.hand = new THREE.Vector2(...FEMALE.includes(k) ? [0, 0.29] : [k === 'finn' ? 0.7 : 0.82, 1]); tuckIn(lib.who.lena.lod0.geometry); tuckIn(lib.who.lena.lod1.geometry); blendStrip(lib.who.june.lod0.geometry); blendStrip(lib.who.june.lod1.geometry); for (const m of [lib.who.karl.lod0, lib.who.karl.lod1]) setUnder(m.geometry, lib.m); for (const m of [lib.who.finn.lod0, lib.who.finn.lod1]) gansey(m.geometry, lib.m); for (const m of [lib.who.nadia.lod0, lib.who.nadia.lod1]) lineCuffs(m.geometry, lib.f); // only a head has a mouth to shade: the same corner of a coat's sheet is cloth
  cutCloth(lib.courier.coat.geometry, lib.courier.coat.material.map); closeCollar(lib.courier.coat.geometry, lib.m); dropStraps(lib.courier.coat.geometry); sewYoke(lib.courier.coat.geometry); layCoat(lib.courier.coat.geometry); fitBelt(lib.courier.coat.geometry); setSleeves(lib.courier.coat.geometry); pressCrown(lib.courier.coat.geometry); evenShade(lib.courier.coat.geometry); layStraps(lib.courier.coat.geometry); sewPockets(lib.courier.coat.geometry, lib.m.core); easeArmhole(lib.courier.coat.geometry, lib.m); lib.heroCoat = readCloth(lib.courier.coat.geometry, lib.m.core, 60, 16, null, 0.095); lib.courier.body.geometry.attributes.position = slim(lib.courier.body.geometry, lib.m, lib.heroCoat.y0); under(lib.courier.body.geometry, lib.courier.coat.geometry, lib.m, 0.007, 0.016);
}
const GOWN = new WeakMap(), gown = (a, b, rig) => { if (!GOWN.has(a)) { GOWN.set(a, readCloth(a, rig.core, 27, 9, null, 0.02, tunic(a))); readCloth(b, rig.core, 27, 9, GOWN.get(a), 0, tunic(b)); } return GOWN.get(a); }; // the tunic hangs as cloth, so the trousers walk about inside it
const HL = new V(), LIMBS = [['LThigh', 'LCalf'], ['LCalf', 'LFoot'], ['LFoot', 'LToe0'], ['RThigh', 'RCalf'], ['RCalf', 'RFoot'], ['RFoot', 'RToe0']];
/** How thick each leg segment is at either end, clothes included, from the vertices it carries. */
function girths(geo, rig) {
  if (geo.girths) return geo.girths; const P = geo.attributes.position, J = geo.attributes.skinIndex, Wt = geo.attributes.skinWeight, bag = LIMBS.map(() => [[], []]), a = new V(), d = new V(), p = new V(), own = LIMBS.map(l => rig.at[l[0]]);
  for (let i = 0; i < P.count; i++) { let k = 0; for (let j = 1; j < 4; j++) if (Wt.getComponent(i, j) > Wt.getComponent(i, k)) k = j; const l = own.indexOf(J.getComponent(i, k)); if (l < 0) continue; a.setFromMatrixPosition(rig.restW[own[l]]); d.setFromMatrixPosition(rig.restW[rig.at[LIMBS[l][1]]]).sub(a); p.fromBufferAttribute(P, i).sub(a); const t = p.dot(d) / d.lengthSq(); if (t < 0.02 || t > 1) continue; bag[l][t < 0.5 ? 0 : 1].push(p.addScaledVector(d, -t).length()); }
  return geo.girths = Float32Array.from(bag.flatMap((b, l) => b.map(v => { v.sort((x, y) => x - y); return clamp(v[v.length * 0.88 | 0] || 0.05, 0.045, l % 3 ? 0.08 : 0.105) + 0.022; })));
}
/** A strip of pale undershirt closes the point of June's neckline. It takes its colour and its light from the skin just above it, so no patch shows when somebody bends. */
function blendStrip(g) {
  const P = g.attributes.position, U = g.attributes.uv, M = g.attributes.normal, I = g.index, near = i => Math.abs(P.getX(i)) < 0.075 && P.getY(i) > 1.27 && P.getY(i) < 1.38 && P.getZ(i) > 0.02 && U.getX(i) > 0.30 && U.getX(i) < 0.37, strip = new Set(), skin = new Set();
  for (let t = 0; t < I.count; t++) { const i = I.getX(t); if (!near(i)) continue; const v = U.getY(i); if (v > 0.5 && v < 0.535) strip.add(i); else if (v > 0.545 && v < 0.592) skin.add(i); }
  const set = [...strip].map(i => { let b = -1, d = 9; for (const k of skin) { const q = (P.getX(i) - P.getX(k)) ** 2 + (P.getY(i) - P.getY(k)) ** 2 + (P.getZ(i) - P.getZ(k)) ** 2; if (q < d) { d = q; b = k; } } return [i, U.getX(b), U.getY(b), M.getX(b), M.getY(b), M.getZ(b)]; }); for (const [i, u, v, x, y, z] of set) { U.setXY(i, u, v); M.setXYZ(i, x, y, z); }
}
/** Draw the legs in a little where a coat covers them, so trouser cloth never competes with the lining. */
function slim(geo, rig, hem) {
  const P = geo.attributes.position, J = geo.attributes.skinIndex, Wt = geo.attributes.skinWeight, o = new Float32Array(P.count * 3), a = new V(), d = new V(), p = new V();
  for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i); const y = p.y; let k = 0; for (let j = 1; j < 4; j++) if (Wt.getComponent(i, j) > Wt.getComponent(i, k)) k = j; const l = LIMBS.findIndex(x => rig.at[x[0]] === J.getComponent(i, k)); if (l >= 0 && l % 3 < 2) { const f = smooth(y, hem - 0.16, hem + 0.03) * (1 - smooth(y, 0.80, 0.92)); if (f > 0) { a.setFromMatrixPosition(rig.restW[rig.at[LIMBS[l][0]]]); d.setFromMatrixPosition(rig.restW[rig.at[LIMBS[l][1]]]).sub(a); a.addScaledVector(d, clamp(d.dot(p.clone().sub(a)) / d.lengthSq(), 0, 1)); const r = p.distanceTo(a), lim = l % 3 ? 0.068 : 0.066 + 0.03 * smooth(y, 0.6, 0.85); if (r > lim) p.lerp(a, f * (1 - lim / r)); } } p.toArray(o, i * 3); }
  return new THREE.BufferAttribute(o, 3);
}
function readClip(a, rig) {
  const T = a.tracks[0].times, n = T.length, B = rig.core, q = new Float32Array(n * B * 4), p = new Float32Array(n * 3);
  for (let f = 0; f < n; f++) q.set(rig.rq.subarray(0, B * 4), f * B * 4);
  for (const t of a.tracks) { const [bone, prop] = t.name.split('.'), i = rig.at[bone]; if (i === undefined) continue; if (prop === 'position') p.set(t.values); else for (let f = 0; f < n; f++) for (let c = 0; c < 4; c++) q[(f * B + i) * 4 + c] = t.values[f * 4 + c]; }
  return { n, B, q, p, dur: T[n - 1], off: 0, name: a.name };
}
/** Where in the cycle the left foot reaches furthest forward, and how far a stride carries the body. */
function footPhase(rig, c) {
  const best = { at: 0 }, m = new THREE.Matrix4(), w = new THREE.Matrix4(), one = new V(1, 1, 1), chain = ['Pelvis', 'Spine', 'LThigh', 'LCalf', 'LFoot'].map(k => rig.at[k]); let lo = 9, hi = -9;
  for (let f = 0; f < c.n; f++) { w.identity(); for (const i of chain) w.multiply(m.compose(i === rig.at.Pelvis ? new V().fromArray(c.p, f * 3) : rig.rp[i], new Q().fromArray(c.q, (f * c.B + i) * 4), one)); const z = w.elements[14]; if (z > hi) { hi = z; best.at = f / (c.n - 1); } lo = Math.min(lo, z); }
  c.reach = hi - lo; return best.at;
}
/** Metres travelled in one full cycle, measured from the captured root motion. */
const STRIDE = { m: { stroll: 1.09, walk: 1.50, run: 2.36 }, f: { stroll: 1.30, walk: 1.60, run: 2.63 } };

// ---------------------------------------------------------------- one person
const tq = new Q(), tv = new V(), Z = new V(), acc = new Float32Array(80 * 4), accP = new V();
const SHARE = new Map(); // geometry variants with hidden triangles left out
/** Hair flattens inside the crown of a hat, so none pokes through and no gap opens under the brim. */
function press(P, rig, cap) { /* a flat cap sits lower and closer than a felt hat */
  const f = rig === lib.f, zc = f ? -0.057 : 0.018, brim = f ? 1.648 : 1.708, top = (f ? 1.728 : 1.79) - (cap ? 0.012 : 0), snug = cap ? 0.93 : 1, o = new Float32Array(P.count * 3);
  for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i) - zc; const dip = cap ? capLine(z + zc) : 0, brimZ = brim + dip, w = smooth(y, brimZ - 0.02, brimZ + 0.012); if (w > 0) { const t = clamp((y - brimZ) / (top - brimZ), 0, 1), r = Math.hypot(x / 0.080, z / 0.100), lim = snug * Math.sqrt(1 - t * t * 0.55); if (r > lim) { const k = 1 + (lim / r - 1) * w; x *= k; z *= k; } y = Math.min(y, top); } o[i * 3] = x; o[i * 3 + 1] = y; o[i * 3 + 2] = z + zc; }
  return new THREE.BufferAttribute(o, 3);
}
/** A tail of hair does not stand out behind under a hat: it is pinned up in a coil against the back of the head. */
const NAPE = [[1.44, -0.110], [1.52, -0.118], [1.56, -0.136], [1.62, -0.150], [1.70, -0.140]];
function coil(P) { for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (y < 1.45 || z > -0.10 || Math.abs(x) > 0.12) continue; let k = 1; while (k < NAPE.length - 1 && y > NAPE[k][0]) k++; const [a, b] = [NAPE[k - 1], NAPE[k]], back = b[1] + (a[1] - b[1]) * clamp((b[0] - y) / (b[0] - a[0]), 0, 1), skull = -0.057 + (back + 0.057) * Math.sqrt(Math.max(0.2, 1 - (x / 0.095) ** 2)), d = skull - z; if (d > 0) P.setZ(i, skull - d * 0.42); } P.needsUpdate = true; }
function cut(m, coat, hat, rig) { // triangles are ordered: hidden by a coat, then the rest
  const k = m.uuid + (coat ? 'c' : '') + (hat || ''); if (SHARE.has(k)) return SHARE.get(k); const g = m.geometry, o = new THREE.BufferGeometry(); for (const a in g.attributes) o.setAttribute(a, g.attributes[a]); o.setIndex(g.index); if (coat) o.setAttribute('position', slim(g, rig, rig.coat.y0)); if (coat) o.setAttribute('position', tuckNeck(o.attributes.position, rig, g)); if (hat) o.setAttribute('position', press(o.attributes.position, rig, hat === 'cap')); if (hat && ['june', 'tess'].some(w => Object.values(lib.who[w]).includes(m))) coil(o.attributes.position); if (coat) { const hair = longHair(g, rig), was = hat ? press(g.attributes.position, rig, hat === 'cap') : g.attributes.position; keepNeck(o, m.userData.coat * 3, rig, hair); under(o, rig.wardrobe.coat0.geometry, rig, 0.007, 0.012, hair); if (hair) over(o, rig.wardrobe.coat0.geometry, rig, hair, was); } else { const hair = longHair(g, rig); if (hair) drape(o, rig, hair); } SHARE.set(k, o); return o;
}
const LINED = new Map();
const WOOL = [0x8a3a2c, 0x9a7a3c, 0x40586a, 0x6a6a4a, 0x7c5a6a, 0xa89c84]; // scarves
const lined = (k, body, coat, rig) => { if (!LINED.has(k)) { const g = scarfEnds(scarf(body, coat, rig), coat, rig, body.outer); LINED.set(k, [g, farScarf(g)]); } return LINED.get(k); };
export class Person {
  constructor(o) {
    const hero = o.who === 'courier', sex = hero ? 'm' : sexOf(o.who), R = this.rig = lib[sex], swing = hero || o.coat || o.apron; this.o = o; this.sex = sex; this.swing = !!swing;
    const n = R.core, bones = this.bones = []; for (let i = 0; i < n; i++) { const b = new THREE.Bone(); b.name = R.names[i]; b.position.copy(R.rp[i]); b.quaternion.fromArray(R.rq, i * 4); bones.push(b); if (R.par[i] >= 0) bones[R.par[i]].add(b); }
    this.mesh = new THREE.Group(); this.mesh.add(bones[0]); this.skeleton = new THREE.Skeleton(bones, R.inv.slice(0, n)); this.wear(o); this.lod(0); const h = o.height || 1; this.h = h; this.mesh.scale.set(h * (o.girth || 1), h, h * (o.girth || 1));
    this.b = { hips: this.mount('Pelvis'), chest: this.mount('Spine2'), head: this.mount('Head') }; this.act = o.act || 'free'; this.t = Math.random() * 40; this.phase = Math.random(); this.speed = 0; this.turn = 0; this.look = 0; this._look = 0; this.reach = 0; this.lean = 0; this.stepped = false; this.wloc = 0; this.blink = 2; this.talking = 0; this.fade = 1; this.clip = null; this.prev = null;
    if (o.basket) { this.prop = basket(o.basket); this.mesh.add(this.prop); }
    this.life = new Idle(); this.feet = new Feet(); this.d = 0; this.W = R.names.slice(0, n).map(() => ({ p: new V(), q: new Q() }));
  }
  /** The courier in other clothes. What he has worn once is kept, so changing back costs nothing. */
  dress(id, hat) {
    const k = id + '/' + hat, now = this.worn; if (k === now) return; const F = Person.SET; this.stock(id, hat); for (const f of ['near', 'far', 'both']) for (const m of this[f]) m.visible = false;
    this.worn = k; const had = this.rack.get(k); F.forEach((f, i) => { this[f] = had[i]; }); for (const f of ['near', 'far', 'both']) for (const m of this[f]) { m.visible = f === 'both' || (f === 'far') === !!this.isFar; m.castShadow = this.sh !== false; }
    for (const c of this.cloths) c.fresh = true; this.swing = this.cloths.length > 0; this.gear?.fit(...clothOf(id));
  }
  /** Has another set of clothes ready without putting it on. */
  stock(id, hat) {
    const k = id + '/' + hat, F = Person.SET, l = LOOKS.find(q => q.id === id); this.worn ??= 'coat/felt'; this.rack ??= new Map([[this.worn, F.map(f => this[f])]]); if (this.rack.has(k)) return; const was = F.map(f => this[f]);
    this.wear(l.body === 'courier' ? { who: 'courier', look: l, hat } : { who: l.body, hat, self: true, hatColor: CAP }); this.rack.set(k, F.map(f => this[f])); for (const f of ['near', 'far', 'both']) for (const m of this[f]) m.visible = false; F.forEach((f, i) => { this[f] = was[i]; });
  }
  wear(o) {
    const hero = o.who === 'courier', R = this.rig; this.near = []; this.far = []; this.both = []; const sphere = new THREE.Sphere(new V(0, 0.95, 0), 1.3);
    this.cloths = []; this.arms = []; const body = hero ? lib.courier.body.geometry : lib.who[o.who].lod0.geometry, hang = (D, drag) => { const c = new Cloth(D, 6); c.lr.set(girths(body, R)); c.drag = drag; if (hero) c.sub = 6; else c.sub = 4; this.cloths.push(c); return c; };
    const wear = (geo, mat, list, cl) => { if (cl && mat.userData.sheet !== cl) { clothe(mat, cl.tex, mat.onBeforeCompile); mat.userData.sheet = cl; } const s = new THREE.SkinnedMesh(geo, mat); s.bind(this.skeleton, new THREE.Matrix4()); s.boundingSphere = sphere; s.castShadow = s.receiveShadow = true; if (cl) s.customDepthMaterial = clothe(new THREE.MeshDepthMaterial(), cl.tex); this.mesh.add(s); list.push(s); const arm = mat.userData.arm; if (arm) { const at = k => tv.setFromMatrixPosition(R.restW[R.at[k]]).clone(), a = at('LUpperArm'), b = at('LForearm'), e = at('LHand'); arm.uElbow.value.copy(b); arm.uFore.value.copy(e).sub(b).normalize(); arm.uUpper.value.copy(b).sub(a).normalize(); this.arms.push(arm.uBend.value); } return s; };
    if (hero) {
      const c = lib.courier, l = o.look || LOOKS[0], own = (o.hat ?? 'felt') === 'felt'; if (!LINED.has('courier')) bareUnder(c.body.geometry, lined('courier', c.body.geometry, c.coat.geometry, R)[0], R);
      let skin = c.body.geometry, cap = null; if (!own) { skin = crowned(skin, lib.who.jacket.lod0.geometry); if (o.hat === 'cap') { const p = new THREE.BufferGeometry(); for (const k in skin.attributes) p.setAttribute(k, skin.attributes[k]); p.setIndex(skin.index); p.setAttribute('position', press(skin.attributes.position, R, true)); cap = hatFor('courier', 'cap', R.wardrobe.cap.geometry, p, R); skin = underHat(p, cap); } }
      wear(skin, dyed(c.body.material), this.both); const whole = own && l.dye === 0xffffff; wear(whole ? c.coat.geometry : unhat(c.coat.geometry, R).coat, dyed(c.coat.material, l.dye, l.dye, true), this.both, hang(lib.heroCoat, 1.3)); if (own && !whole) wear(unhat(c.coat.geometry, R).hat, dyed(c.coat.material, 0xffffff, 0xffffff, true), this.both); /* whatever he wears, it is the same old hat */ wear(lined('courier', c.body.geometry, c.coat.geometry, R)[0], dyed(R.wardrobe.coat0.material, l.scarf, l.scarf, true), this.both); if (cap) wear(cap, dyed(R.wardrobe.hat.material, ...[1, 1].map(() => new THREE.Color(CAP).multiplyScalar(5))), this.both);
    }
    else {
      const w = lib.who[o.who], coat = !!o.coat, hat = o.hat || '', m = dyed(w.lod0.material, o.tint ?? 0xffffff, o.skin ?? SKIN[o.who] ?? 0xffffff); const W = R.wardrobe, hatG = hat && (o.self && hat === 'felt') ? unhat(lib.courier.coat.geometry, R).hat : hat && hatFor(o.who, hat, W[hat === 'cap' ? 'cap' : 'hat'].geometry, cut(w.lod0, coat, hat, R), R), worn = l => { const g = cut(l, coat, hat, R); return hat ? underHat(g, hatG) : g; }, own = fine(worn(w.lod0), !!o.apron), off = worn(longHair(w.lod0.geometry, R) ? w.lod0 : w.lod1), hd = o.hood && coat ? hood(o.who, own, off, W.coat0.geometry, R, [W.coat0.geometry, W.coat1.geometry]) : null, sk = !coat && SKIRTED.has(o.who) ? skirted(o.who, w.lod0.geometry, own, off, R, W.coat0.geometry) : null, [close, away] = hd ? hd.body : sk ? sk.body : [own, off], long = o.who === 'nadia' && !coat ? hang(gown(close, away, R), 1.4) : null, full = sk ? hang(sk.sheet, 0.32) : null; if (full) { full.rub = 0.12; for (let i = 0; i < 12; i++) full.lr[i] *= 0.88; } /* heavy wool: a breeze hardly stirs it */ if (long) for (const i of [0, 6]) long.lr[i] *= 0.86; /* the girth was measured round the tunic itself */ wear(close, m, this.near, long); wear(away, m, this.far, long); /* the coarse models' long hair and shawl are patchwork */
      if (sk) { const t = o.skirt ?? WOOLS[(o.who.charCodeAt(0) + ((o.apron || o.tint || 0) >> 4)) % WOOLS.length]; [sk.near, sk.far].forEach((g, i) => wear(g, dyed(W.coat0.material, t, t, true), i ? this.far : this.near, full)); }
      if (coat) { const c = dyed(W.coat0.material, o.coat, o.coat, true), l = hang(R.coat, 1.1); wear(hd ? hd.coat[0] : W.coat0.geometry, c, this.near, l); wear(hd ? hd.coat[1] : W.coat1.geometry, dyed(W.coat0.material, o.coat, o.coat, true), this.far, l); if (hd) hd.cloth.forEach((g, i) => wear(g, dyed(W.coat0.material, o.hood, o.hood, true), i ? this.far : this.near)); else { const t = WOOL[(o.who.charCodeAt(1) + (o.coat >> 3)) % WOOL.length]; lined(o.who, cut(w.lod0, coat, hat, R), W.coat0.geometry, R).forEach((g, i) => wear(g, dyed(W.coat0.material, t, t, true), i ? this.far : this.near)); } }
      if (o.apron && sk) wear(apronOver(o.who, strapped(o.who, sk.worn, W.apron.geometry, R), R), dyed(W.apron.material, o.apron, o.apron, true), this.both, full); else if (o.apron) wear(strapped(o.who, w.lod0.geometry, W.apron.geometry, R), dyed(W.apron.material, o.apron, o.apron, true), this.both, hang(R.apron, 1.5)); if (o.self && hat === 'felt') wear(hatG, dyed(lib.courier.coat.material, 0xffffff, 0xffffff, true), this.both); /* the same old hat, lined inside */ else if (hat) wear(hatG, dyed(W.hat.material, ...[1, 1].map(() => new THREE.Color(o.hatColor ?? 0x6a5a4a).multiplyScalar(5))), this.both);
    }
  }
  /** A group whose axes are the character's own (x left, y up, z forward), carried by a bone. */
  mount(bone) { const i = this.rig.at[bone], g = new THREE.Group(); g.quaternion.setFromRotationMatrix(this.rig.restW[i]).invert(); this.bones[i].add(g); return g; }
  lod(d) { this.d = d; const f = d > (this.isFar ? 8 : 9); if (f === this.isFar) return; this.isFar = f; for (const m of this.near) m.visible = !f; for (const m of this.far) m.visible = f; }
  shadow(on) { if (on === this.sh) return; this.sh = on; this.mesh.traverse(m => { if (m.isMesh) m.castShadow = on; }); }
  add(c, u, w) { // accumulate a sampled clip
    if (w < 1e-3) return; const f = clamp(u, 0, 1) * (c.n - 1), a = Math.min(c.n - 2, f | 0), k = f - a, B = c.B, q = c.q; let i = a * B * 4, j = i + B * 4; const e = B * 4;
    for (let o = 0; o < e; o += 4, i += 4, j += 4) { const x = q[i] + (q[j] - q[i]) * k, y = q[i + 1] + (q[j + 1] - q[i + 1]) * k, z = q[i + 2] + (q[j + 2] - q[i + 2]) * k, v = q[i + 3] + (q[j + 3] - q[i + 3]) * k, s = acc[o] * x + acc[o + 1] * y + acc[o + 2] * z + acc[o + 3] * v < 0 ? -w : w; acc[o] += x * s; acc[o + 1] += y * s; acc[o + 2] += z * s; acc[o + 3] += v * s; }
    const p = c.p; i = a * 3; accP.x += (p[i] + (p[i + 3] - p[i]) * k) * w; accP.y += (p[i + 1] + (p[i + 4] - p[i + 1]) * k) * w; accP.z += (p[i + 2] + (p[i + 5] - p[i + 2]) * k) * w;
  }
  idleClip() {
    const c = this.rig.clips, r = Math.random(); switch (this.act) { case 'work': return c.table; case 'talk': return r < 0.4 ? c.talk : r < 0.75 ? c.talk2 : c.listen; case 'listen': return r < 0.6 ? c.listen : c.idle; case 'browse': return r < 0.4 ? c.think : r < 0.8 ? c.lookabout : c.idle; case 'sit': return c.sit; default: return r < 0.7 ? c.idle : c.lookabout; }
  }
  /** speed m/s; turn rad/s; advances and writes the pose. */
  pose(dt, speed, turn = 0, grade = 0) {
    const R = this.rig, c = R.clips, S = STRIDE[this.sex], sp = this.speed = damp(this.speed, speed, 12, dt), v = sp / this.h; this.t += dt; this.turn = damp(this.turn, turn, 8, dt); acc.fill(0); accP.set(0, 0, 0);
    // ---- standing: pick clips and crossfade between takes
    if (!this.clip || this.lastAct !== this.act || this.ct > this.clip.dur * this.loops) { const nx = this.idleClip(); this.prev = this.clip; this.pt = this.ct || 0; this.clip = nx; this.ct = this.prev ? 0 : Math.random() * nx.dur; this.loops = nx.dur < 5 ? 2 : 1; this.fade = this.prev ? 0 : 1; this.lastAct = this.act; }
    this.ct += dt * (this.o.pace || 1); this.pt += dt; this.fade = Math.min(1, this.fade + dt / (this.slow || 0.55)); const wl = this.wloc = smooth(v, 0.05, 0.62), ws = 1 - wl, k = this.fade * this.fade * (3 - 2 * this.fade);
    if (ws > 0) { const r = Math.min(1, this.reach); this.add(this.clip, (this.ct % this.clip.dur) / this.clip.dur, ws * k * (1 - r)); if (k < 1 && this.prev) this.add(this.prev, (this.pt % this.prev.dur) / this.prev.dur, ws * (1 - k) * (1 - r)); if (r > 0) this.add(c.take, 0.5 * r, ws * r); }
    // ---- moving: neighbours in speed, feet in phase
    if (wl > 0) {
      const a = S.stroll / c.stroll.dur, b = S.walk / c.walk.dur, d = S.run / c.run.dur, run = smooth(v, b * 1.25, d * 0.92), wk = smooth(v, a, b) * (1 - run), st = (1 - run) - wk, cyc = (S.stroll * st + S.walk * wk + S.run * run) * clamp(v / (a * st + b * wk + d * run), 0.62, 1.34) ** 0.55; // longer strides before faster ones
      const p0 = this.phase; this.phase = (this.phase + dt * v / cyc) % 1; const ph = this.phase; this.add(c.stroll, (ph + c.stroll.off) % 1, wl * st); this.add(c.walk, (ph + c.walk.off) % 1, wl * wk); this.add(c.run, (ph + c.run.off) % 1, wl * run); this.run = run;
      const hit = x => (p0 <= x && ph > x) || (ph < p0 && (x >= p0 || x < ph)); this.stepped = v > 0.4 && (hit(0.03) || hit(0.53));
    } else { this.stepped = false; this.run = 0; }
    const bn = this.bones, B = R.core; for (let i = 0; i < B; i++) { const o = i * 4, l = 1 / (Math.hypot(acc[o], acc[o + 1], acc[o + 2], acc[o + 3]) || 1); bn[i].quaternion.set(acc[o] * l, acc[o + 1] * l, acc[o + 2] * l, acc[o + 3] * l); }
    bn[0].position.copy(accP); bn[R.at.LThigh].position.copy(R.rp[R.at.LThigh]); bn[R.at.RThigh].position.copy(R.rp[R.at.RThigh]); if (grade > 0) bn[0].position.y -= grade * 0.05 * wl;
    // ---- life on top of the clip: lean, breath, weight, glances; then feet on the ground; then cloth
    this.lean = damp(this.lean, wl * (0.02 + grade * 0.16) + (this.run || 0) * 0.05, 6, dt); const I = this.life, A = R.at, close = this.d < 15; I.think(this, dt, wl); if (close && this.act !== 'sit') { bn[0].position.x += I.hip * 0.034; bn[0].position.y -= Math.abs(I.hip) * 0.006; } flex(this, I, I.bend(this, wl, close), close);
    if (!this.isFar) { const l = Math.max(I.lid, this.drowse || 0, 0.14); for (const n of ['LEyeBlinkTop', 'REyeBlinkTop']) { const i = A[n]; if (i !== undefined) { const d = this.lid ??= new V(0, -1, 0).applyQuaternion(tq.setFromRotationMatrix(R.restW[A.Head]).invert()); bn[i].position.copy(R.rp[i]).addScaledVector(d, l * 0.0128 - I.eyeY * 0.006); } } if (this.gape > 0.01) { const j = bn[A.MJaw]; if (j) j.quaternion.multiply(tq.setFromAxisAngle(Z.set(0, 0, 1), this.gape * 0.27)); } this.talking = damp(this.talking, this.speak ? 1 : 0, 8, dt); if (this.talking > 0.02) { const j = bn[A.MJaw]; if (j) j.quaternion.multiply(tq.setFromAxisAngle(Z.set(0, 0, 1), this.talking * 0.045 * (1 + Math.sin(this.t * 13) * Math.sin(this.t * 5.1)))); } }
    const cl = this.cloths.length > 0; if (!cl && !this.prop && !close && !this.grasp) return; if (this.gear && !this.gear.hook) this.gear.grip(this); this.fk(); if (this.ride) { this.feet.reset(); this.ride(this, dt); } else if (close && (this.act !== 'sit' || this.slow && this.fade < 1)) this.feet.solve(this, dt, wl); else this.feet.reset(); if (close && !this.isFar && !this.grasp) { clearArm(this, 'L'); clearArm(this, 'R'); } if (this.prop) carry(this, wl, dt); if (this.hold) holdHandle(this, this.hold); if (this.grasp) this.grasp(this);
    if (cl) { const W = this.W, L = LIMBS; if (this.arms.length && !(this.d > 16)) { const k = ['L', 'R'].map(s => { const e = W[A[s + 'Forearm']].p; return clamp((0.94 - tv.copy(e).sub(W[A[s + 'UpperArm']].p).normalize().dot(Z.copy(W[A[s + 'Hand']].p).sub(e).normalize())) / 0.85, 0, 1); }); for (const v of this.arms) v.set(...k); } PEL.compose(W[A.Pelvis].p, W[A.Pelvis].q, ONE).multiply(R.inv[A.Pelvis]); for (const c of this.cloths) { c.load = this.gear ? this.gear.hook ? 0 : 0.076 : this.prop ? 0.122 : this.fist && this.goods ? 0.082 : 0; c.ease = this.back ? 0.3 : this.gear || this.d < 9 ? 1 : this.d < 16 ? 0.7 : 0.45; /* fewer, longer steps for cloth nobody can see the weave of */ c.step(dt, U.uTime.value, this.mesh, PEL, (i, a, b) => { if (i === L.length) { if (!this.gear && !this.prop) { a.copy(W[A.RFinger2].p).add(W[A.RFinger3].p).multiplyScalar(0.5); b.copy(a); a.y -= 0.09; b.y -= 0.11; a.z -= 0.02; b.z += 0.02; return; } a.copy(W[A.LFinger2].p).add(W[A.LFinger3].p).multiplyScalar(0.5); b.copy(a); if (this.gear) { a.y -= 0.07; b.y -= 0.25; } else { a.y -= 0.2; b.y -= 0.2; a.z -= 0.07; b.z += 0.07; } return; } a.copy(W[A[L[i][0]]].p); b.copy(W[A[L[i][1]]].p); if (i % 3 === 2) { const h = R.heels ||= {}; h[i] ||= new V(0, -0.044, -0.038).applyQuaternion(new Q().setFromRotationMatrix(R.restW[A[L[i][0]]]).invert()); a.add(HL.copy(h[i]).applyQuaternion(W[A[L[i][0]]].q)); } /* a boot has a heel behind the ankle */ }); } }
  }
  fk() { const R = this.rig, W = this.W, bn = this.bones; for (let i = 0; i < R.core; i++) { const p = R.par[i], w = W[i]; if (p < 0) { w.p.copy(bn[i].position); w.q.copy(bn[i].quaternion); } else { w.q.multiplyQuaternions(W[p].q, bn[i].quaternion); w.p.copy(bn[i].position).applyQuaternion(W[p].q).add(W[p].p); } } }
}
const PEL = new THREE.Matrix4(), ONE = new V(1, 1, 1);
export const PLAYER = { who: 'courier' };
Person.SET = ['near', 'far', 'both', 'cloths', 'arms'];
const clothOf = id => { const b = LOOKS.find(q => q.id === id).body; return [b, b === 'courier' ? lib.courier.coat.geometry : lib.who[b].lod0.geometry]; };
export const outfit = (hero, mats) => new Gear(hero, lib.courier.coat.geometry, mats);
export { LOOKS, HEADS };
/** What hangs on a peg when he is not in it: the very clothes, empty. */
export function garment(id) {
  const R = lib.m, l = LOOKS.find(q => q.id === id), c = lib.courier, G = new THREE.Group(), add = (g, m) => { m.side = THREE.DoubleSide; const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; G.add(o); return o; };
  if (l.body === 'courier') { const [coat, tie] = lib.hung ??= [hung(unhat(c.coat.geometry, R).coat, R, true), hung(lined('courier', c.body.geometry, c.coat.geometry, R)[0], R, true, 0.011)]; add(coat, dyed(c.coat.material, l.dye, l.dye, true)); add(tie, dyed(R.wardrobe.coat0.material, l.scarf, l.scarf, true)); }
  else add(hung(lib.who[id].lod0.geometry, R, false, 0, id === 'wool' ? -0.692 : -9), dyed(lib.who[id].lod0.material)); return G;
}
/** The same long coat, newly made, in any cloth. */
export function newCoat(dye) { const R = lib.m, c = lib.courier, [coat] = lib.hung ??= [hung(unhat(c.coat.geometry, R).coat, R, true), hung(lined('courier', c.body.geometry, c.coat.geometry, R)[0], R, true, 0.011)], m = dyed(c.coat.material, dye, dye, true); m.side = THREE.DoubleSide; const o = new THREE.Mesh(coat, m); o.castShadow = o.receiveShadow = true; return o; }
/** The two hats, each about the middle of its own head, and the place on the rim where he takes hold of it. */
export function hats() {
  const R = lib.m, h = unhat(lib.courier.coat.geometry, R).hat, body = lib.who.jacket.lod0, cap = hatFor('jacket', 'cap', R.wardrobe.cap.geometry, cut(body, false, 'cap', R), R), of = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  return { felt: of(h, dyed(lib.courier.coat.material, 0xffffff, 0xffffff, true)), cap: of(cap, Object.assign(dyed(R.wardrobe.hat.material, ...[1, 1].map(() => new THREE.Color(CAP).multiplyScalar(5))), { side: THREE.DoubleSide })) }; // carried in the hand, both can be looked into
}

// ---------------------------------------------------------------- casting
const TINTS = [0xffffff, 0xd8c8b0, 0xb8c4c8, 0xe0b098, 0xb4b89a, 0xc8b0bc, 0xa8a49c, 0xf0d8b0], COATS = [0x4a4e54, 0x5e4a3a, 0x3c4a5c, 0x6a3e34, 0x5a5c44, 0x8a7050, 0x3e3c3a, 0x74685a, 0x4c5a56], FELTS = [0x2c2622, 0x3e342a, 0x2a2e34, 0x4a3a2c, 0x35302e], SKINS = [0xffffff, 0xffffff, 0xf2e2d6, 0xd2beb0, 0xa8978a, 0x847468];
let deck = [];
export function randomLook(r, pool) {
  if (!deck.length) { deck = [...MALE, ...FEMALE, ...MALE.slice(0, 5), 'nadia', 'tess', 'iris']; for (let i = deck.length - 1; i > 0; i--) { const j = r.int(0, i); [deck[i], deck[j]] = [deck[j], deck[i]]; } }
  if (pool) { const i = deck.findIndex(n => pool.includes(n)); if (i >= 0) deck.push(...deck.splice(i, 1)); else deck.push(r.pick(pool)); }
  const who = deck.pop(), m = sexOf(who) === 'm', o = { who, tint: r.pick(TINTS), skin: r.pick(SKINS), height: r.range(0.95, 1.04), girth: r.range(0.97, 1.08), pace: r.range(0.9, 1.1) };
  if (COATABLE.has(who) && r.chance(0.62)) { const c = r.pick(COATS); if (who !== 'milo') o.coat = c; } if (m ? r.chance(0.6) : who !== 'nadia' && who !== 'lena' && r.chance(0.22)) { o.hat = m && r.chance(0.45) ? 'cap' : 'felt'; o.hatColor = r.pick(FELTS); }
  return o;
}

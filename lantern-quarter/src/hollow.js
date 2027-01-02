import * as THREE from '../vendor/three.module.js';
import { U } from './gfx.js';
import { rng } from './layout.js';
import { landY, road, wood } from './land.js';

/** Hollow Wood: what is in it besides trees. Road metres are counted from the parting of the roads. */
export const LEAN = [[50, 106], [140, 184]]; // where the old trees close over the road
export const arched = p => p.L.id === 'wood' && LEAN.some(([a, b]) => p.s > a - 3 && p.s < b + 3);
export const way = road.filter(p => p.L.id === 'wood'), step = (s, e = 0) => { const p = way.reduce((a, b) => Math.abs(b.s - s) < Math.abs(a.s - s) ? b : a); return { x: p.x - p.tz * e, z: p.z + p.tx * e, tx: p.tx, tz: p.tz, p }; };

/** Moonlight coming down between the crowns, seen in the damp air: long soft bars that lean the way the moon does. */
export function shafts(scene, dir) {
  const q = rng(311), P = [], S = [], put = (s, e, w, k) => { const a = step(s, e); P.push(a.x, landY(a.x, a.z) - 0.4, a.z, w); S.push(q() * 40, 22 + q() * 7, k); };
  for (const [s, e] of [[44, 1.5], [71, -1.0], [73.5, 1.8], [110, 0.6], [113, -2.6], [116, 2.4], [128, -1.2], [131, 3.2], [158, 0.9], [161, -2.2], [190, 1.2], [194, -2.4], [198, 0.2], [214, 2.2]]) put(s, e, 0.40 + q() * 0.60, 0.6 + q() * 0.4);
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iP', new THREE.InstancedBufferAttribute(new Float32Array(P), 4)); g.setAttribute('iS', new THREE.InstancedBufferAttribute(new Float32Array(S), 3)); g.instanceCount = P.length / 4;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { uTime: U.uTime, uWild: U.uWild, uDir: { value: dir } },
    vertexShader: `attribute vec4 iP; attribute vec3 iS; uniform vec3 uDir; varying vec2 vQ; varying float vD; varying vec3 vS;
      void main(){ vQ=position.xy; vS=iS; vec3 a=iP.xyz+uDir*iS.y*position.y; vec3 s=normalize(cross(uDir,a-cameraPosition)); vec3 p=a+s*position.x*iP.w*(1.0-0.25*position.y); vec4 v=viewMatrix*vec4(p,1.0); vD=-v.z; float f=max(dot(normalize(p-cameraPosition),uDir),0.0); vS.z*=f*f*f*1.35; /* damp air throws light onward, not back: the bars are there when one looks towards the moon */ gl_Position=projectionMatrix*v; }`,
    fragmentShader: `uniform float uTime,uWild; varying vec2 vQ; varying float vD; varying vec3 vS; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float e=1.0-vQ.x*vQ.x, bars=0.45+0.55*n(vec2(vQ.x*3.2+vS.x,vS.x)), air=0.35+0.65*n(vec2(vQ.x*1.3+vS.x-uTime*0.05,vQ.y*3.0+uTime*0.035)); float a=e*e*bars*air*smoothstep(0.03,0.36,vQ.y)*(1.0-smoothstep(0.45,1.0,vQ.y))*smoothstep(1.2,6.0,vD)*exp(-vD*0.028)*vS.z*uWild; gl_FragColor=vec4(vec3(0.62,0.74,1.0)*a*0.085,1.0); }` }));
  m.frustumCulled = false; m.renderOrder = 6; m.name = 'shafts'; scene.add(m); return m;
}

/** Mist lying among the trunks: a few dozen slow banks that are always the ones round the eye, set down again as one walks. It takes the moon's grey, and a little of the lantern when that comes near. */
export function banks(scene, lamp) {
  const q = rng(97), N = 54, o = []; for (let i = 0; i < N; i++) o.push(q(), q(), q(), q());
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iO', new THREE.InstancedBufferAttribute(new Float32Array(o), 4));
  const at = { value: new THREE.Vector3() }, m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { uTime: U.uTime, uWild: U.uWild, uAt: at, uLampAt: { value: lamp } },
    vertexShader: `attribute vec4 iO; uniform float uTime,uWild; uniform vec3 uAt,uLampAt; varying vec2 vQ; varying float vA,vR; varying vec3 vL;
      void main(){ const float S=64.0; vec2 w=mod(iO.xy*S+vec2(uTime*0.16,uTime*0.07)-uAt.xz+S*0.5,S)-S*0.5; float d=length(w); vec3 p=vec3(uAt.x+w.x,uAt.y+0.25+iO.z*0.75+0.12*sin(uTime*0.21+iO.w*30.0),uAt.z+w.y); float sz=3.4+3.2*iO.w; vec4 v=viewMatrix*vec4(p,1.0);
        vA=0.17*uWild*smoothstep(3.0,10.0,-v.z)*(1.0-smoothstep(21.0,31.0,d))*(0.55+0.45*sin(uTime*0.09+iO.w*50.0)); float l=length(p-uLampAt); vL=vec3(0.036,0.046,0.066)+vec3(1.0,0.52,0.20)*0.16*exp(-l*0.42); vQ=position.xy; vR=iO.w*40.0; v.xy+=position.xy*sz*vec2(1.0,0.26); gl_Position=projectionMatrix*v; }`,
    fragmentShader: `uniform float uTime; varying vec2 vQ; varying float vA,vR; varying vec3 vL; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float r=length(vQ); if(r>1.0||vA<0.002) discard; vec2 u=vQ*vec2(2.6,1.1)+vR; float d=n(u+vec2(uTime*0.03,0.0))*0.6+n(u*2.3-vec2(uTime*0.05,0.0))*0.4; gl_FragColor=vec4(vL,vA*pow(1.0-r*r,1.6)*smoothstep(0.15,0.8,d)*2.2); }` }));
  m.frustumCulled = false; m.renderOrder = 6; m.name = 'banks'; m.visible = false; m.set = (p, wild, tier) => { m.visible = wild > 0; if (!m.visible) return; at.value.set(p.x, landY(p.x, p.z), p.z); g.instanceCount = tier === 'low' ? 18 : tier === 'medium' ? 32 : N; }; scene.add(m); return m;
}

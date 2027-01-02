import * as THREE from '../vendor/three.module.js';
import { lamps, U, VOL_GLSL } from './gfx.js';

const quadGeo = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
export const volU = () => Object.fromEntries(['uVolIrr', 'uVolDir', 'uVolMin', 'uVolInv', 'uLamp', 'uTime', 'uGard', 'uNight', 'uFog', 'uMoon', 'uWild'].map(k => [k, U[k]]));

/** Rooms with walls round them, [x0, z0, x1, z1]: a lamp's glow hangs in front of what is near it, but never comes through the wall of a room. */
export const INDOORS = [], HERE = { value: 0 };
export const roomAt = (x, z) => INDOORS.findIndex(r => x > r[0] && x < r[2] && z > r[1] && z < r[3]) + 1;
/** Soft halo in the damp air around every lamp. */
export function makeHalos(scene, all = lamps) {
  const L = all.filter(l => l.halo > 0), g = quadGeo(), p = [], c = [], w = [];
  for (const l of L) { w.push(all.length > 1 && l.y < (l.x < -400 ? 8.1 : 6) ? roomAt(l.x, l.z) : -1); p.push(l.x, l.y, l.z, 0.75 * l.halo + 0.25); const k = Math.min(1.3, l.power) * 0.105; c.push(l.c.r * k, l.c.g * k, l.c.b * k); }
  g.setAttribute('iP', new THREE.InstancedBufferAttribute(new Float32Array(p), 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(new Float32Array(c), 3)); g.setAttribute('iR', new THREE.InstancedBufferAttribute(new Float32Array(w), 1)); g.instanceCount = L.length;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { uHere: HERE, uTime: U.uTime, uLamp: U.uLamp, uFog: U.uFog, uPull: { value: L.length === 1 ? L[0].pull ?? 1 : 1 } },
    vertexShader: `uniform float uPull, uHere; attribute float iR; attribute vec4 iP; attribute vec3 iC; varying vec2 vQ; varying vec3 vC; uniform float uTime,uLamp,uFog;
      void main(){ vQ=position.xy; float own=iR<-0.5||abs(iR-uHere)<0.5?1.0:0.0; vec4 v=viewMatrix*vec4(iP.xyz,1.0); float d=-v.z; v.xyz*=max(0.15,(d-0.35*uPull*own)/max(d,0.01)); /* nearer, but still straight before the flame */ v.xy+=position.xy*iP.w*(1.0+min(d,80.0)*0.012); vec4 near=projectionMatrix*vec4(v.xy,v.z+iP.w*0.9*uPull*own,1.0);
      float fl=0.93+0.07*sin(uTime*7.0+iP.x*9.0+iP.z*5.0)*sin(uTime*3.1+iP.z*7.0); vC=iC*uLamp*fl*smoothstep(0.6,2.2,d)/(1.0+pow(max(d-70.0,0.0)/300.0,2.0))*exp(-pow(d*uFog*1.1,1.45)); gl_Position=projectionMatrix*v; if(near.w>0.05) gl_Position.z=near.z/near.w*gl_Position.w; /* the glow hangs in the air before whatever is behind or beside the lamp, so an awning never bites into it */ }`,
    fragmentShader: `varying vec2 vQ; varying vec3 vC; void main(){ float r=length(vQ); if(r>1.0) discard; float a=0.75*pow(max(1.0-r,0.0),3.4)+0.95*exp(-r*r*46.0); gl_FragColor=vec4(vC*a,1.0); }` }));
  m.frustumCulled = false; m.renderOrder = 5; scene.add(m); return m;
}

/** Cooking steam, chimney smoke, and low mist, lit by the light volume. */
export function makeSmoke(scene, src, own = false) {
  const g = quadGeo(), p = [], s = [];
  for (const e of src) for (let i = 0; i < (e.k ? 9 : 12); i++) { p.push(e.p.x, e.p.y, e.p.z, e.k); s.push(Math.random(), Math.random(), Math.random()); }
  if (!own) for (let i = 0; i < 46; i++) { const row = i < 18; p.push(row ? (Math.random() - 0.5) * 9 : -28 + Math.random() * 42, 0.5 + Math.random() * 0.8, row ? 12 + Math.random() * 42 : -14 + Math.random() * 20, 2); s.push(Math.random(), Math.random(), Math.random()); }
  if (!own) for (let i = 0; i < 44; i++) { const wharf = i < 14; p.push(wharf ? -87 + Math.random() * 14 : -76 + Math.random() * 42, wharf ? 0.35 + Math.random() * 0.6 : -0.35 + Math.random() * 0.6, wharf ? -16 + Math.random() * 30 : -26 + Math.random() * 48, 2); s.push(Math.random(), Math.random(), Math.random()); } // lying on the river and along the far bank
  g.setAttribute('iP', new THREE.InstancedBufferAttribute(new Float32Array(p), 4)); g.setAttribute('iS', new THREE.InstancedBufferAttribute(new Float32Array(s), 3)); g.instanceCount = p.length / 4;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: volU(),
    vertexShader: `${VOL_GLSL} attribute vec4 iP; attribute vec3 iS; varying vec2 vQ; varying float vA; varying vec3 vL; varying float vR;
      void main(){ float k=iP.w; float life = k<0.5 ? 2.6 : k<1.5 ? 8.0 : 26.0; float t=fract(uTime/life+iS.x); vec3 p=iP.xyz; float sz;
        if(k<0.5){ p+=vec3((iS.y-0.5)*0.25+sin(t*5.0+iS.z*6.0)*0.10*t, t*1.35, (iS.z-0.5)*0.25+0.1*t); sz=0.13+t*0.42; vA=0.17*smoothstep(0.0,0.15,t)*(1.0-t); }
        else if(k<1.5){ p+=vec3(t*3.4+sin(t*4.0+iS.y*6.0)*0.4, t*5.0, t*1.2+(iS.z-0.5)*0.5); sz=0.3+t*1.9; vA=0.30*smoothstep(0.0,0.1,t)*(1.0-t); }
        else { p+=vec3((t-0.5)*5.0, 0.25*sin(t*6.0), (t-0.5)*(iS.y-0.5)*6.0); sz=2.4+iS.z*1.8; vA=(k>2.5?0.036:0.055)*sin(t*3.1416); }
        vec4 irr=volIrr(p+vec3(0.0,0.3,0.0)); vL=irr.rgb*0.17+mix(vec3(0.055,0.060,0.080),vec3(0.018,0.024,0.030),uNight)*(0.35+irr.a); vec4 v=viewMatrix*vec4(p,1.0); vA*=smoothstep(0.7,2.8,-v.z);
        float a=iS.y*6.28+t*(iS.z-0.5)*3.0; vQ=position.xy; vR=iS.x*40.0; v.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*sz*(k>1.5?vec2(1.0,0.5):vec2(1.0)); gl_Position=projectionMatrix*v; }`,
    fragmentShader: `varying vec2 vQ; varying float vA,vR; varying vec3 vL; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float r=length(vQ); if(r>1.0) discard; float d=n(vQ*2.2+vR)*0.65+n(vQ*5.0+vR)*0.35; float a=vA*pow(max(1.0-r,0.0),1.3)*smoothstep(0.18,0.75,d)*2.0; gl_FragColor=vec4(vL,a); }` }));
  m.frustumCulled = false; m.renderOrder = 6; scene.add(m); return m;
}

/** A soft pool of lantern light where the errand leads. */
export function makeMarker(scene) {
  const g = new THREE.Group(), mk = (geo, f) => { const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false, uniforms: { uTime: U.uTime, uNight: U.uNight }, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }', fragmentShader: f })); g.add(m); return m; };
  const r = mk(new THREE.CircleGeometry(1.25, 40), 'varying vec2 vUv; uniform float uTime,uNight; void main(){ float r=min(1.0,length(vUv-0.5)*2.0), a=pow(max(1.0-r*r,0.0),2.0); gl_FragColor=vec4(vec3(1.0,0.58,0.22)*a*(1.0-0.80*uNight)*(0.15+0.03*sin(uTime*1.7)),1.0); }'); r.rotation.x = -Math.PI / 2; r.position.y = 0.04;
  g.renderOrder = 7; scene.add(g); return g;
}

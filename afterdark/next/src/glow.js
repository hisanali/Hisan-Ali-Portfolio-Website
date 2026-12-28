// Street light for everything. One small picture of the whole city from above says how much lamplight reaches each spot, from which side, and how high the ground is there. Walls, people and cars all read it, so every lamp lights its own piece of street at no extra cost.
import * as THREE from 'three';
import { height, LIMIT } from './ground.js';
import { ROOMS } from './lots.js';
import { OLD } from './oldplan.js';
import { AIR } from './grade.js';

const Q = 2, X0 = LIMIT.x0 - 12, Z0 = LIMIT.z0 - 12, W = Math.ceil((LIMIT.x1 + 12 - X0) / Q), H = Math.ceil((LIMIT.z1 + 12 - Z0) / Q), D = new Uint8Array(W * H * 4), map = new THREE.DataTexture(D, W, H);
for (let i = 0; i < D.length; i += 4) { D[i + 1] = D[i + 2] = 128; } map.magFilter = map.minFilter = THREE.LinearFilter; map.needsUpdate = true;
const box = { value: new THREE.Vector4(X0, Z0, 1 / (W * Q), 1 / (H * Q)) }, tex = { value: map };
/** strength of all the street light: 0 by day, 1 at night */
export const LAMP = { value: 0 };
const C = THREE.ShaderChunk;
// bumpy surfaces seen edge-on far away divide nought by nought: one such dot, spread through the reflections, once turned a whole cabin black
C.bumpmap_pars_fragment = C.bumpmap_pars_fragment.replace('return normalize( abs( fDet ) * surf_norm - vGrad );', 'vec3 nB = abs( fDet ) * surf_norm - vGrad; float lB = dot( nB, nB ); return lB > 0. ? nB * inversesqrt( lB ) : surf_norm;');
C.lights_pars_begin += `
#ifdef STANDARD
float lensK = 0.; uniform sampler2D lgMap; uniform vec4 lgBox; uniform float lgOn;
#endif`;
C.lights_fragment_begin = C.lights_fragment_begin.replace('vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );', `vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#ifdef STANDARD
	if( lgOn > .01 ){ vec3 lgP = cameraPosition - ( vec4( vViewPosition, 0. ) * viewMatrix ).xyz, lgN = ( vec4( normal, 0. ) * viewMatrix ).xyz; vec4 lg = texture2D( lgMap, ( lgP.xz - lgBox.xy ) * lgBox.zw ); float up = lgP.y - lg.a * 102. + 2.; vec3 dir = normalize( vec3( ( lg.g - .5 ) * 2.6, max( .25, .9 - up * .12 ), ( lg.b - .5 ) * 2.6 ) );
		irradiance += vec3( 1., .60, .29 ) * ( lg.r * lg.r * lgOn * 11. * ( .16 + .84 * max( 0., dot( lgN, dir ) ) ) * smoothstep( 8.2, 4.2, up ) * smoothstep( -4., -.6, up ) ); }
	#endif`);
// smooth level ground says how mirror-like it is in the picture's fourth channel; the lens reads it
C.opaque_fragment += `\n#if defined( STANDARD ) && defined( OPAQUE )\nif( lensK > 0. ) gl_FragColor.a = 1. - lensK * ( .05 + .95 * pow( 1. - clamp( dot( normal, normalize( vViewPosition ) ), 0., 1. ), 4. ) );\n#endif`;
// rough plaster, paving and leaves do not turn to mirrors when the sun is low
C.lights_physical_fragment = C.lights_physical_fragment.replace(/material\.specularF90 = 1\.0;/g, 'material.specularF90 = mix( 1., .12, roughnessFactor * roughnessFactor );');
const bind = s => { s.uniforms.lgMap = tex; s.uniforms.lgBox = box; s.uniforms.lgOn = LAMP; Object.assign(s.uniforms, AIR); };
// every lit material passes through here, whatever else it does to its program
Object.defineProperty(THREE.MeshStandardMaterial.prototype, 'onBeforeCompile', { configurable: true, get() { return this._pre || bind; }, set(f) { const g = function (s, r) { bind(s); f.call(this, s, r); }; g.toString = () => f.toString(); this._pre = g; } });
const all = [];
/** [x, y, z, reach, strength] for each lamp; more can be added as the city arrives */
export function shine(list) {
  all.push(...list); const L = new Float32Array(W * H), A = new Float32Array(W * H), B = new Float32Array(W * H), inside = (x, z) => [...ROOMS, ...OLD].some(r => x > r.x0 - .4 && x < r.x1 + .4 && z > r.z0 + .3 && z < r.z1 + .4);
  for (const [x, , z, r, k = 1] of all) { const i0 = Math.max(0, Math.floor((x - r - X0) / Q)), i1 = Math.min(W - 1, Math.ceil((x + r - X0) / Q)), j0 = Math.max(0, Math.floor((z - r - Z0) / Q)), j1 = Math.min(H - 1, Math.ceil((z + r - Z0) / Q)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const X = X0 + (i + .5) * Q, Z = Z0 + (j + .5) * Q, d = Math.hypot(X - x, Z - z); if (d >= r || inside(X, Z)) continue; const f = (1 - (d / r) ** 2) ** 2 * k / (1 + (d / 6) ** 2), n = j * W + i, m = Math.max(d, 1.5); L[n] += f; A[n] += (x - X) / m * f; B[n] += (z - Z) / m * f; } }
  for (let n = 0; n < L.length; n++) if (L[n]) { const X = X0 + (n % W + .5) * Q, Z = Z0 + ((n / W | 0) + .5) * Q; D[n * 4] = Math.min(255, Math.sqrt(Math.min(1, L[n])) * 255); D[n * 4 + 1] = 128 + A[n] / L[n] * 127; D[n * 4 + 2] = 128 + B[n] / L[n] * 127; D[n * 4 + 3] = Math.max(0, Math.min(255, (height(X, Z) + 2) / 102 * 255)); }
  map.needsUpdate = true; glare();
}

/** the soft bloom round every lamp after dark: one set of points for the whole city, sized and faded on the graphics chip */
const HALO = new THREE.BufferGeometry(), size = { value: 600 }; export const haloSize = size;
function glare() { const l = all.filter(v => v[1] > 1.6 && v[1] < 30); HALO.setAttribute('position', new THREE.Float32BufferAttribute(l.flatMap(v => [v[0], v[1] - .12, v[2]]), 3)); HALO.setAttribute('k', new THREE.Float32BufferAttribute(l.map(v => Math.min(1.2, (v[4] || 1) * (v[3] / 13))), 1)); }
glare();
export const halos = () => { const o = new THREE.Points(HALO, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { on: LAMP, h: size }, vertexShader: 'attribute float k; uniform float on, h; varying float a; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); float d=-p.z; p.xyz*=1.-min(.5,.55/max(d,.6)); gl_Position=projectionMatrix*p; a=on*k*smoothstep(1.5,6.,d)*(1.-smoothstep(260.,420.,d)); gl_PointSize=min(h*.5,h*(2.6*k+d*.010)/max(d,1.)); if(a<.01) gl_Position=vec4(2.,2.,2.,1.); }', fragmentShader: 'varying float a; void main(){ float r=length(gl_PointCoord-.5)*2.; float g=max(0.,1.-r); gl_FragColor=vec4(vec3(1.,.62,.28)*(pow(g,2.4)*.42+pow(g,9.)*1.1)*a,1.); }' })); o.frustumCulled = false; o.renderOrder = 7; return o; };

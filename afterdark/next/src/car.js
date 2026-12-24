// The visible SUV: panels, cabin, hinged driver's door, steering wheel, four turning wheels, live instruments. Arrives after control.
import * as THREE from 'three';
import { open } from './unpack.js';

export const HINGE = [.935, 0, 1.105], WHEEL = { c: [.45, 1.295, .624], r: .182, tilt: .4153 }; // metres in the car's own frame, +x is its left
export function meshes(p, mats) { // shared by every vehicle pack
  const out = []; for (const e of p.head.parts) {
    const n = e.v, P = p.i16(n, 3), N = p.i8(n, 3), C = p.i8(n, 5), code = p.raw(e.i * 2), pos = new Float32Array(n * 3), nor = new Int8Array(n * 3), col = new Float32Array(n * 3), rm = new Uint8Array(n * 2), ix = n > 65535 ? new Uint32Array(e.i) : new Uint16Array(e.i);
    for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) { pos[i * 3 + c] = e.lo[c] + (P[i * 3 + c] & 65535) / 65535 * (e.hi[c] - e.lo[c]); nor[i * 3 + c] = N[i * 3 + c]; const q = (C[i * 5 + c] & 255) / 255; col[i * 3 + c] = q * q; } rm[i * 2] = C[i * 5 + 3]; rm[i * 2 + 1] = C[i * 5 + 4]; }
    for (let i = 0, hw = 0; i < e.i; i++) { const c = code[i] | code[e.i + i] << 8; ix[i] = hw - c; if (!c) hw++; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3, true)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('rm', new THREE.BufferAttribute(rm, 2, true)); if (e.k >= 6) { const u = new Float32Array(n * 2); for (let i = 0; i < n; i++) { u[i * 2] = col[i * 3]; u[i * 2 + 1] = col[i * 3 + 1]; } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); }
    g.setIndex(new THREE.BufferAttribute(ix, 1)); const m = new THREE.Mesh(g, mats[e.k]); m.castShadow = e.k < 2; m.receiveShadow = e.k !== 2; if (e.k === 2) m.renderOrder = 3; m.userData.g = e.g; m.userData.k = e.k; out.push(m);
  } return out;
}
export function carMaterials(color, tier) {
  const rm = m => { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 rm; varying vec2 vRm;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRm = rm;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRm;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vRm.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vRm.y;'); }; m.customProgramCacheKey = () => 'rm'; return m; };
  // rubber: ribs and lettering on the sidewall, four grooves and slanted sipes in the tread, road dust in the shoulders
  const tyre = new THREE.MeshStandardMaterial({ vertexColors: true }); tyre.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 rm; varying vec2 vRm; varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRm = rm; vW = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec2 vRm; varying vec3 vW; float hT = 0., isT = 0.;
float line( float x, float w ) { float f = fwidth( x ) + 1e-5; return 1. - smoothstep( w - f, w + f, abs( x ) ); }
float tyreH( float r, float a, float x ) { float tr = smoothstep( .396, .404, r ), n = a * 11.4592, h = 0.; float g = 0.; for ( int i = 0; i < 4; i ++ ) g = max( g, line( x - ( float( i ) - 1.5 ) * .055, .0055 ) ); float sp = fract( n * 6. + abs( x ) * 9. ) - .5; g = max( g, line( sp, .07 ) * step( .03, abs( x ) ) ); float sh = fract( n * 6. ) - .5; float sw = line( r - .392, .0016 ) + line( r - .384, .0012 ) + line( r - .306, .0016 ) + line( r - .312, .001 ); sw += line( sh, .10 ) * smoothstep( .385, .39, r ) * .8; float L = fract( n / 5. ) * 5.; float cell = floor( L * 5. ), q = fract( L * 5. ) - .5, v = ( r - .345 ) / .013; float on = step( L, 1.7 ) * step( abs( v ), 1. ) * step( abs( q ), .36 ); float cut = step( .18, abs( abs( q ) - .09 ) + abs( abs( v ) - .5 ) * .25 * step( .5, fract( cell * .37 ) ) ); sw += on * cut * .4; return mix( sw, - g, tr ); }`)
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat rr = length( vW.yz ); isT = step( .285, rr ) * step( max( diffuseColor.r, diffuseColor.g ), .06 ); if ( isT > .5 ) { hT = tyreH( rr, atan( vW.y, vW.z ), vW.x ) * ( 1. - smoothstep( 6., 14., length( vViewPosition ) ) ); diffuseColor.rgb = mix( vec3( .016, .0155, .015 ), vec3( .060, .052, .042 ), .35 * smoothstep( .36, .41, rr ) ) * ( 1. + clamp( hT, -.75, .6 ) ); }')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = isT > .5 ? .82 : vRm.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = isT > .5 ? 0. : vRm.y;')
      .replace('#include <normal_fragment_maps>', 'if ( isT > .5 ) { vec3 dx = dFdx( - vViewPosition ), dy = dFdy( - vViewPosition ), a1 = cross( dy, normal ), a2 = cross( normal, dx ); float dt = dot( dx, a1 ); vec3 gr = sign( dt ) * ( dFdx( hT ) * a1 + dFdy( hT ) * a2 ) * .0022; normal = normalize( abs( dt ) * normal - gr ); }'); }; tyre.customProgramCacheKey = () => 'tyre';
  const lamp = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .18 }); const L = lamp.userData.on = { value: new THREE.Vector4(0, .25, 0, 0) };
  lamp.onBeforeCompile = s => { s.uniforms.on = L; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 rm; varying float vK, vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = rm.y; vS = position.x;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK, vS; uniform vec4 on;').replace('#include <emissivemap_fragment>', 'if ( vK < .4 ) totalEmissiveRadiance = vec3( 1., .95, .86 ) * on.x * 7.; else if ( vK < .8 ) totalEmissiveRadiance = vec3( 1., .03, .02 ) * on.y * 4.; else totalEmissiveRadiance = vec3( 1., .36, .02 ) * ( vS > 0. ? on.z : on.w ) * 5.;'); };
  const paint = tier ? new THREE.MeshPhysicalMaterial({ color, metalness: .55, roughness: .38, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.35 }) : new THREE.MeshStandardMaterial({ color, metalness: .5, roughness: .22, envMapIntensity: 1.35 });
  return { 0: paint, 1: rm(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide })), 2: new THREE.MeshStandardMaterial({ color: 0x0b1114, transparent: true, opacity: .40, roughness: .03, metalness: .1, envMapIntensity: 1.6, depthWrite: false }), 3: lamp, tyre };
}
export class Car {
  constructor(tier, color = 0x101a2c) { this.tier = tier; this.root = new THREE.Group(); this.frame = new THREE.Group(); this.root.add(this.frame); this.mats = carMaterials(color, tier); this.open = 0; this.wheels = []; this.shown = -1; }
  async far() { this.low = this.build(meshes(await open('assets/suv-far.bin'), this.mats), 1); }
  async near() {
    const c = this.dial = document.createElement('canvas'); c.width = 512; c.height = 160; const t = this.dialT = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = document.createElement('canvas'); s.width = 1024; s.height = 256; this.mapC = s; const u = this.mapT = new THREE.CanvasTexture(s); u.colorSpace = THREE.SRGBColorSpace;
    const scr = m => new THREE.MeshBasicMaterial({ map: m, color: 0xcccccc }); this.mats[6] = scr(t); this.mats[7] = scr(u); const p = await open('assets/suv.bin'); this.high = this.build(meshes(p, this.mats), 0); this.pad(this.high.body); this.lod(0); this.instruments({ kmh: 0, gear: 'P', rpm: 700 }, 9);
  }
  build(list, low) {
    const o = { body: new THREE.Group(), door: new THREE.Group(), steer: new THREE.Group(), wheels: [] }; o.door.position.set(...HINGE); o.steer.position.set(...WHEEL.c); o.body.add(o.door, o.steer); const inv = new THREE.Matrix4().makeTranslation(-WHEEL.c[0], -WHEEL.c[1], -WHEEL.c[2]);
    for (const m of list) { const g = m.userData.g; if (g === 'door') { m.geometry.translate(-HINGE[0], -HINGE[1], -HINGE[2]); o.door.add(m); } else if (g === 'steer') { m.geometry.applyMatrix4(inv); o.steer.add(m); } else if (g === 'wheel') { m.geometry.translate(-.86, -.42, -1.70); for (const [x, z] of [[.86, 1.70], [-.86, 1.70], [.86, -1.36], [-.86, -1.36]]) { const w = new THREE.Group(), s = new THREE.Group(), k = new THREE.Mesh(m.geometry, m.userData.k === 1 ? this.mats.tyre : m.material); k.castShadow = true; k.receiveShadow = true; if (x < 0) k.rotation.y = Math.PI; s.add(k); w.add(s); w.position.set(x, .42, z); w.userData = { s, x, z }; this.frame.add(w); o.wheels.push(w); } } else o.body.add(m); }
    this.frame.add(o.body); if (!this.high) { this.parts = o; } if (!low) this.parts = o; return o;
  }
  /** foam under the leather, so the panel joints of the front seats never show through to the floor */
  pad(body) {
    const m = new THREE.MeshStandardMaterial({ roughness: .62 }); m.color.setRGB(.24, .118, .056); const put = (x, y, z, a, b, c, tilt) => { const g = new THREE.SphereGeometry(1, 20, 14), p = g.attributes.position, q = v => Math.sign(v) * Math.abs(v) ** .45; for (let i = 0; i < p.count; i++) p.setXYZ(i, q(p.getX(i)) * a, q(p.getY(i)) * b, q(p.getZ(i)) * c); g.computeVertexNormals(); const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.x = tilt; body.add(o); };
    for (const x of [.47, -.47]) { put(x, 1.27, -.055, .19, .27, .045, -.30); put(x, .965, .24, .2, .05, .24, -.06); }
  }
  setDoor(a) { this.open = a; for (const o of [this.low, this.high]) if (o) o.door.rotation.y = -a; }
  /** the light copy stands in when the car is far from the eye */
  lod(d) { if (!this.high || !this.low) return; const f = d > (this.wide ? 30 : 36); this.wide = f; for (const [o, on] of [[this.low, f], [this.high, !f]]) { o.body.visible = on; for (const w of o.wheels) w.visible = on; } this.parts = f ? this.low : this.high; }
  /** d: the Drive. body moves on its springs, wheels stay on the road */
  update(d) {
    this.root.position.set(d.x, 0, d.z); this.root.rotation.y = d.yaw; const P = this.parts; if (!P) return; const b = P.body; b.position.y = d.y; b.rotation.set(-d.pitch, 0, d.roll); b.updateMatrix();
    P.wheels.forEach((w, i) => { const q = d.w[i]; w.position.y = Math.min(q.g + .42 + Math.max(0, -q.c - .09), d.y + .60); w.rotation.y = i < 2 ? d.steer : 0; w.userData.s.rotation.x = q.spin; }); if (P.steer) { P.steer.rotation.set(-WHEEL.tilt * 0, 0, 0); P.steer.quaternion.setFromAxisAngle(AX, -d.steer * 8.2); }
    const L = this.mats[3].userData.on.value; L.y = d.brk > .05 || d.lights === 0 ? (d.brk > .05 ? 1 : 0) : .28; L.x = d.lights || 0; this.inst = (this.inst || 0) + 1;
  }
  instruments(d, force) {
    const v = Math.round(d.kmh); if (!this.dial || !force && v === this.shown && d.gear === this.gearShown && (d.clock || this.clockShown) === this.clockShown) return; this.shown = v; this.gearShown = d.gear;
    const g = this.dial.getContext('2d'), W = 512, H = 160; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#04070c'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.fillStyle = '#eef4ff'; g.font = '700 74px system-ui,sans-serif'; g.fillText(v, W / 2, 92); g.font = '600 20px system-ui,sans-serif'; g.fillStyle = '#8fa3bd'; g.fillText('km/h', W / 2, 118); g.lineWidth = 9; g.strokeStyle = '#1b2738'; g.beginPath(); g.arc(W / 2, 84, 74, 2.5, 6.92); g.stroke(); g.strokeStyle = v > 120 ? '#ff6b4a' : '#59c7ff'; g.beginPath(); g.arc(W / 2, 84, 74, 2.5, 2.5 + 4.42 * Math.min(1, v / 200)); g.stroke(); g.fillStyle = '#eef4ff'; g.font = '700 40px system-ui,sans-serif'; g.fillText(d.gear, 420, 96); g.font = '600 24px system-ui,sans-serif'; g.fillStyle = '#8fa3bd'; g.fillText(d.clock || '17:42', 92, 82); g.fillText(d.fuel || '', 92, 114); this.dialT.needsUpdate = true;
    if (force || d.clock !== this.clockShown) { // centre screen: 570..960 is what the wheel and dials leave in view
      this.clockShown = d.clock; const m = this.mapC.getContext('2d'), F = (w, s, c, x, y, t, al = 'left') => { m.font = `${w} ${s}px system-ui,sans-serif`; m.fillStyle = c; m.textAlign = al; m.fillText(t, x, y); }, A = '#eef4ff', B = '#8fa3bd'; m.fillStyle = '#070d16'; m.fillRect(0, 0, 1024, 256);
      for (const [x, w] of [[590, 116], [716, 116], [842, 92]]) { m.fillStyle = '#101b2a'; m.beginPath(); m.roundRect(x, 60, w, 118, 12); m.fill(); } F(600, 26, A, 592, 44, d.clock || '17:42'); F(500, 20, B, 884, 44, 'Outside 31°', 'right');
      F(500, 17, B, 604, 86, 'Driver'); F(600, 44, A, 604, 132, '22°'); F(500, 17, B, 730, 86, 'Passenger'); F(600, 44, A, 730, 132, '22°'); F(500, 17, B, 856, 86, 'Fan'); for (let i = 0; i < 5; i++) { m.fillStyle = i < 3 ? '#59c7ff' : '#22344b'; m.fillRect(856 + i * 13, 132 - i * 7, 9, 12 + i * 7); }
      for (const x of [604, 730]) { m.fillStyle = '#22344b'; m.fillRect(x, 152, 88, 6); m.fillStyle = '#59c7ff'; m.fillRect(x, 152, 48, 6); } ['A/C', 'Auto', 'Rear', 'Seat'].forEach((t, i) => { F(600, 19, i < 2 ? '#59c7ff' : B, 628 + i * 88, 212, t, 'center'); }); m.fillStyle = '#59c7ff'; m.fillRect(606, 222, 44, 3); m.fillRect(694, 222, 44, 3);
      F(600, 26, A, 66, 120, '31°'); F(500, 17, B, 66, 146, 'out'); this.mapT.needsUpdate = true; }
  }
}
const AX = new THREE.Vector3(0, -Math.sin(WHEEL.tilt), Math.cos(WHEEL.tilt)).normalize();

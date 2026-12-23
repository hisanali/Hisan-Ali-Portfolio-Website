// Three small things to do off the errand: float a wish, light the garden, level the Great Balance.
import * as THREE from '../vendor/three.module.js';
import { LAMPS, SCALE } from './places.js';
import { BRIDGE } from './layout.js';
import { U } from './gfx.js';
import { store } from './store.js';

const damp = THREE.MathUtils.damp, TABLE = [-21.5, 14.0], REACH = 1.75;
export const KEEPS = {
  wish: { name: 'Paper wish', at: 'Heron Bridge', how: 'Float a wish lantern under Heron Bridge' },
  flame: { name: 'Garden flame', at: 'Halfmoon Garden', how: 'Light all six lamps in Halfmoon Garden' },
  weight: { name: 'True weight', at: 'Weighhouse Market', how: 'Level the Great Balance three times running' },
};
const near = (p, x, z, r = REACH) => Math.hypot(p.x - x, p.z - z) < r;

export class Pastimes {
  constructor(scene, city, sound, say) {
    this.pl = city.places; this.sound = sound; this.say = say; this.t = 0; this.lit = LAMPS.map(() => false); this.gard = 0.3; this.swing = 0; this.phase = 0; this.rest = 0; this.run = 0; this.angle = 0.05; this.bob = 0;
    try { this.got = new Set(JSON.parse(store.get('lq.keep') || '[]').filter(k => KEEPS[k])); } catch { this.got = new Set(); }
    // wish lanterns: a folded boat with a flame, and its light laid on the water
    const tri = [], F = (...v) => tri.push(...v), L = 0.21, w = 0.085, h = 0.08; for (const s of [1, -1]) { F(-L, h, 0, 0, 0, 0, 0, h * .9, s * w); F(0, 0, 0, L, h, 0, 0, h * .9, s * w); F(-L * .55, h * .5, s * .002, L * .55, h * .5, s * .002, 0, h * 2.3, 0); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(tri, 3)); const paper = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 0.82, 0.38), side: THREE.DoubleSide });
    const glow = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: U.uTime }, vertexShader: 'varying vec2 q; varying vec3 w; void main(){ q=position.xy; vec4 a=modelMatrix*vec4(position,1.0); w=a.xyz; gl_Position=projectionMatrix*viewMatrix*a; }', fragmentShader: 'varying vec2 q; varying vec3 w; uniform float uTime; void main(){ float r=length(q); float f=pow(max(0.0,1.0-r),2.2); f*=0.7+0.5*sin(w.x*13.0+uTime*2.1+sin(w.z*9.0-uTime*1.4)*2.0); gl_FragColor=vec4(vec3(1.0,0.50,0.17)*max(0.0,f)*0.9,1.0); }' });
    this.boats = Array.from({ length: 8 }, () => { const o = new THREE.Group(), b = new THREE.Mesh(geo, paper), s = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), glow); s.rotation.x = -Math.PI / 2; s.scale.set(0.95, 0.62, 1); s.position.y = 0.012; o.add(b, s); o.visible = false; o.age = -1; o.boat = b; scene.add(o); return o; }); this.next = 0;
    this.spots = [
      { key: 'wish', at: TABLE, r: 1.7, verb: 'Float', text: () => 'Float a wish lantern', use: () => this.float() },
      ...LAMPS.map(([x, z], i) => ({ key: 'flame', at: [x, z], r: 1.55, verb: 'Light', text: () => 'Light the lamp', off: () => this.lit[i], use: () => this.light(i) })),
      { key: 'weight', at: [SCALE.x, SCALE.z], r: 2.75, verb: 'Steady', text: () => this.rest > 0 ? (this.good ? 'Dead level' : 'Not level') : 'Steady the beam when it is level', use: () => this.steady() },
    ];
    this.pl.setBeam(this.angle); U.uGard.value = this.gard;
  }
  near(p) { let best = null, bd = 9; for (const s of this.spots) { if (s.off?.()) continue; const d = Math.hypot(p.x - s.at[0], p.z - s.at[1]); if (d < s.r && d < bd) { bd = d; best = s; } } return best; }
  keep(k) { if (this.got.has(k)) return false; this.got.add(k); store.set('lq.keep', JSON.stringify([...this.got])); this.sound.chime(); this.say(`Keepsake found: ${KEEPS[k].name}`, this.got.size === 3 ? 'All three are yours. The quarter knows you now.' : `${this.got.size} of 3`); return true; }
  float() { const b = this.boats[this.next++ % 8]; b.age = 0; b.visible = true; b.under = false; b.position.set(TABLE[0] + (Math.random() - 0.5) * 0.7, -0.735, 15.15); b.z1 = 16.3 + Math.random() * 1.4; b.s = Math.random() * 6; this.sound.tone(523, 0.5, 0.05, 'triangle'); this.sound.tone(784, 0.8, 0.04, 'sine', 0.09); this.say('It takes the slow current.', 'Walk up the bridge and watch it go under.'); }
  light(i) { if (this.lit[i]) return; this.lit[i] = true; const n = this.lit.filter(Boolean).length; this.sound.tone(392 * 2 ** ([0, 2, 4, 7, 9, 12][n - 1] / 12), 0.9, 0.07, 'triangle'); if (n < 6) this.say(`${n} of 6 lamps lit`); else if (!this.keep('flame')) this.say('The garden is awake'); else this.pl.flies.visible = true; }
  steady() {
    if (this.rest > 0) return; const e = Math.abs(this.angle); this.good = e < 0.032; this.rest = this.good ? 1.1 : 0.9;
    if (this.good) { this.run++; this.sound.tone([587, 698, 880][Math.min(2, this.run - 1)], 1.4, 0.10); this.sound.tone([1174, 1396, 1760][Math.min(2, this.run - 1)], 1.0, 0.03); if (this.run >= 3) { this.run = 0; this.rest = 3; if (!this.keep('weight')) this.say('Three in a row. True as ever.'); } else this.say(`Level. ${this.run} of 3`); }
    else { this.run = 0; this.sound.tone(150, 0.35, 0.09, 'triangle'); this.say(this.angle > 0 ? 'The weights are high. Start again.' : 'The grain is high. Start again.'); }
  }
  update(dt, p, zone) {
    this.t += dt; const P = this.pl;
    // the balance: it swings wider while someone is trying it
    if (zone.hall) { const here = near(p, SCALE.x, SCALE.z, 3.6), want = here ? 0.24 : 0.07; this.swing = damp(this.swing, want, 2, dt); if (this.rest > 0) { this.rest -= dt; if (this.good) this.angle = damp(this.angle, 0, 14, dt); } else { this.phase += dt * (1.25 + this.run * 0.42); this.angle = Math.sin(this.phase) * this.swing; } P.setBeam(this.angle); }
    if (zone.garden) {
      const n = this.lit.filter(Boolean).length; this.gard = damp(this.gard, 0.3 + n / 6 * 0.7, 1.6, dt); U.uGard.value = this.gard; P.flies.visible = n === 6;
      P.flames.forEach((m, i) => { const on = this.lit[i], f = 1 + Math.sin(this.t * 11 + i * 2) * 0.06 + Math.sin(this.t * 17 + i) * 0.05; on ? m.material.color.setRGB(5.2 * f, 2.9 * f, 1.15 * f) : m.material.color.setHex(0x14120f); m.scale.set(on ? 1 : 0.4, on ? 1.35 * f : 0.4, on ? 1 : 0.4); });
    }
    for (const b of this.boats) { if (b.age < 0) continue; b.age += dt; const o = b.position; o.z = damp(o.z, b.z1, 0.35, dt); o.x -= dt * (0.55 + 0.12 * Math.sin(b.age * 0.7 + b.s)) * Math.min(1, b.age * 0.6); o.y = -0.735 + Math.sin(b.age * 1.7 + b.s) * 0.012; b.rotation.y = Math.sin(b.age * 0.5 + b.s) * 0.35; b.boat.rotation.x = Math.sin(b.age * 1.3 + b.s) * 0.07;
      if (!b.under && o.x < BRIDGE.x0 - 0.4) { b.under = true; if (!this.keep('wish') && near(p, -26, 16, 10)) this.say('Out to the river with it'); } if (o.x < -58) { b.age = -1; b.visible = false; } }
  }
}

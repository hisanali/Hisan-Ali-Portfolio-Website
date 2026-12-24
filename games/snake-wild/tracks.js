import * as THREE from 'three';
import { shared } from './shading.js';
import { WATER } from './terrain.js';
import { TAU } from './util.js';

// Marks left in the ground. Each one is a small stamp kept in world space; the ones near the snake are drawn into a map (dug, pushed up, wet)
// which the ground turns into dents with soft rims and darker, shining earth. They fade by themselves, sooner in rain.
const MAX = 2600, SIZES = [[512, 22], [768, 30], [1024, 34]], KIND = { groove: 0, fore: 1, hind: 2, tail: 3, wet: 4, splash: 5 };
export class Tracks {
  constructor(world) {
    this.world = world; this.at = this.count = 0; this.tier = -1; this.wait = 0; this.dirty = false;
    const g = this.geometry = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.place = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage); this.look = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage); this.size = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 2), 2).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aPlace', this.place); g.setAttribute('aLook', this.look); g.setAttribute('aSize', this.size); g.instanceCount = 0;
    const material = this.material = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { uTime: shared.uTime, uAt: shared.uTracksAt },
      vertexShader: /* glsl */`attribute vec4 aPlace, aLook; attribute vec2 aSize; uniform float uTime; uniform vec4 uAt; varying vec2 vP; varying vec3 vL; varying float vSide;
        void main() { float age = uTime - aLook.x, life = aLook.y; vL = vec3(floor(aPlace.w + .5), aLook.z * smoothstep(1., .35, age / life), aLook.w * smoothstep(1., .15, age / life)); vSide = aSize.x < 0. ? -1. : 1.; vP = position.xy; vec2 q = position.xy * vec2(abs(aSize.x), aSize.y), f = vec2(cos(aPlace.z), sin(aPlace.z)); // y runs forward, x to the right
          vec2 w = aPlace.xy + f * q.y + vec2(-f.y, f.x) * q.x; gl_Position = age > life || age < 0. ? vec4(2., 2., 2., 1.) : vec4((w - uAt.xy) / uAt.z * 2., 0., 1.); }`,
      fragmentShader: /* glsl */`varying vec2 vP; varying vec3 vL; varying float vSide;
        float seg(vec2 p, vec2 a, vec2 b, float r0, float r1) { vec2 d = b - a; float t = clamp(dot(p - a, d) / dot(d, d), 0., 1.); return length(p - a - d * t) - mix(r0, r1, t); }
        void main() { float k = vL.x, dig = 0., rim = 0., wet = 0.; vec2 p = vP;
          if (k < .5) { float x = abs(p.x) / .72, end = smoothstep(1., .7, abs(p.y)); dig = smoothstep(1.02, .55, x) * end; rim = smoothstep(.84, 1.08, x) * smoothstep(1.38, 1.10, x) * end; wet = smoothstep(1.1, .7, x) * end; }
          else if (k < 2.5) { // a hand of five spread toes; a foot of four longer ones with skin between
            p.x *= vSide; bool fore = k < 1.5; float d = fore ? length((p - vec2(0., -.28)) * vec2(1., 1.1)) - .30 : seg(p, vec2(.03, -.72), vec2(0., -.12), .17, .27), web = 9.; int n = fore ? 5 : 4;
            for (int i = 0; i < 5; i++) { if (i >= n) break; float a = fore ? (float(i) - 2.) * .56 + .06 : (float(i) - 1.5) * .36 + .04, l = fore ? .80 - abs(float(i) - 1.8) * .07 : .98 - abs(float(i) - 1.4) * .11; vec2 o = vec2(0., fore ? -.30 : -.20), t = o + vec2(sin(a), cos(a)) * l; d = min(d, seg(p, o, t, .13, .075)); if (fore ? i < 3 : i < 3) d = min(d, seg(p, t, t + vec2(sin(a), cos(a)) * .15, .05, .012)); }
            if (!fore) web = max(length((p - vec2(.02, -.2)) * vec2(1.25, 1.)) - .66, -.4 - p.y); dig = smoothstep(.035, -.06, d); dig = max(dig, .38 * smoothstep(.05, -.12, web)); rim = smoothstep(.02, .08, d) * smoothstep(.24, .10, d) * step(.05, web); wet = smoothstep(.22, -.05, d); }
          else if (k < 3.5) { float x = abs(p.x) / .6, end = smoothstep(1., .6, abs(p.y)); dig = smoothstep(1., .2, x) * end; rim = smoothstep(.8, 1.1, x) * smoothstep(1.6, 1.15, x) * end * .7; wet = smoothstep(1.2, .5, x) * end; }
          else wet = smoothstep(1., k < 4.5 ? .45 : .2, length(p));
          gl_FragColor = vec4(dig * vL.y, rim * vL.y, wet * vL.z, 1.); }` });
    this.mesh = new THREE.Mesh(g, material); this.mesh.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.mesh); this.camera = new THREE.Camera(); this.snake = { x: null, d: 0 }; this.feet = new Map(); shared.uTracksAt.value.w = 0;
  }
  dispose() { shared.uTracksAt.value.w = 0; shared.uTracks.value = null; this.target?.dispose(); this.geometry.dispose(); this.material.dispose(); }
  stamp(kind, x, z, dir, w, l, deep, wet) {
    const rain = this.world.weather.now.rain || 0, i = this.at; this.at = (i + 1) % MAX; this.count = Math.min(MAX, this.count + 1); this.geometry.instanceCount = this.count; this.place.setXYZW(i, x, z, dir, KIND[kind]); this.look.setXYZW(i, shared.uTime.value, (deep ? 85 : 30) * (1 - .6 * rain), deep * (1 + .2 * rain), wet); this.size.setXY(i, w, l); this.place.needsUpdate = this.look.needsUpdate = this.size.needsUpdate = true; this.dirty = true;
  }
  // The python presses a smooth trough where its heaviest part has passed; fresh from the water it leaves a wet one.
  python(p, T) {
    const N = p.rings, s = this.snake; let i = Math.round(N * .5); while (i < N && p.s[i] < p.length * .6) i++; const x = p.c[i * 3], z = p.c[i * 3 + 2], g = T.height(x, z); if (s.x == null || Math.hypot(x - s.x, z - s.z) > 2) { s.x = x; s.z = z; return; }
    const dx = x - s.x, dz = z - s.z, d = Math.hypot(dx, dz), r = p.r[i], step = Math.max(.16, r * .55); if (d < step) return; const mx = (x + s.x) / 2, mz = (z + s.z) / 2, dir = Math.atan2(dz, dx); s.x = x; s.z = z;
    if (g < WATER - .05 || p.c[i * 3 + 1] - r - g > .14) return; const wet = Math.min(1, (p.wetness || 0) * 1.7); this.stamp('groove', mx, mz, dir, r * 1.02, d * 1.5 + .06, .82, wet); if (wet > .15 && Math.random() < wet) { const a = Math.random() * TAU, q = r * (1.1 + Math.random() * 1.2); this.stamp('splash', mx + Math.cos(a) * q, mz + Math.sin(a) * q, a, .05 + Math.random() * .12, .05 + Math.random() * .12, 0, wet * .8); }
  }
  crocodile(c, T) {
    let m = this.feet.get(c); if (!m) this.feet.set(c, m = { q: c.legs.map((l) => l.q), x: null }); const dry = 1 - c.dry.value;
    c.legs.forEach((l, i) => { const down = l.q >= 1 && m.q[i] < 1; m.q[i] = l.q; if (!down || c.swim > .5 || T.height(l.at.x, l.at.z) < WATER - .04) return; const a = c.yaw - l.side * (l.hind ? .42 : .30), k = c.K * (l.hind ? .235 : .185), e = k * .55; this.stamp(l.hind ? 'hind' : 'fore', l.at.x + Math.cos(a) * e, l.at.z + Math.sin(a) * e, a, k * l.side, k * (l.hind ? 1.25 : 1), 1, dry); });
    const q = c.p[c.p.length - 5], x = q.x, z = q.z; if (m.x == null || Math.hypot(x - m.x, z - m.z) > 2) { m.x = x; m.z = z; return; } const dx = x - m.x, dz = z - m.z, d = Math.hypot(dx, dz); if (d < .16) return; const mx = (x + m.x) / 2, mz = (z + m.z) / 2; m.x = x; m.z = z; if (c.swim > .5 || T.height(mx, mz) < WATER - .04) return; const dir = Math.atan2(dz, dx); this.stamp('tail', mx, mz, dir, .10 * c.K, d * 1.5 + .08, .75, dry); if (dry > .15) this.stamp('wet', mx, mz, dir, .34 * c.K, .3 * c.K, 0, dry * .8);
  }
  update(dt, x, z) {
    if (!this.count) return; const t = this.world.tier, at = shared.uTracksAt.value, r = this.world.renderer; if (t !== this.tier) { this.tier = t; this.target?.dispose(); const n = SIZES[t][0]; this.half ??= !!(r.extensions.has('EXT_color_buffer_half_float') || r.extensions.has('EXT_color_buffer_float')); this.target = new THREE.WebGLRenderTarget(n, n, { type: this.half ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer: false, generateMipmaps: false }); shared.uTracks.value = this.target.texture; this.wait = 0; }
    this.wait -= dt; if (this.wait > 0) return; this.wait = this.dirty ? .09 : .4; this.dirty = false; const [n, size] = SIZES[t], k = size / n; at.set(Math.round(x / k) * k, Math.round(z / k) * k, size, k); // whole steps, so nothing shimmers
    const before = r.getRenderTarget(), clear = r.getClearAlpha(), tint = r.getClearColor(this.tint ||= new THREE.Color()), auto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(this.target); r.setClearColor(0, 0); r.clear(); r.render(this.scene, this.camera); r.setRenderTarget(before); r.setClearColor(tint, clear); r.shadowMap.autoUpdate = auto;
  }
}

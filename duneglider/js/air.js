// Things you can see in the air: sand thrown up on contact, spindrift off the crests, dust turning in the thermals.
import * as THREE from '/templates/lib/three.module.min.js';
import { WIND, random, clamp } from './terrain.js?v=1';
import { thermals } from './course.js?v=1';
import { ATMOSPHERE } from './sky.js?v=1';

const frag = `varying float vA; varying vec3 vW; uniform vec3 uCol; ${ATMOSPHERE}
  void main(){ vec2 p = gl_PointCoord - .5; float r = dot(p, p) * 4.; if (r > 1.) discard; float a = vA * pow(1. - r, 1.6); if (a < .004) discard;
    gl_FragColor = vec4(applyHaze(uCol, vW, cameraPosition), a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;
const material = (vertexShader, uniforms) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uPx: { value: 500 }, uTime: { value: 0 }, uCol: { value: new THREE.Color(1.05, 0.68, 0.38) }, ...uniforms }, vertexShader, fragmentShader: frag });

export function makeAirborne(scene, terrain, quality) {
  // Pool for spray and spindrift
  const N = quality.high ? 1100 : 600, pos = new Float32Array(N * 3), look = new Float32Array(N * 2), pool = Array.from({ length: N }, () => ({ life: 0 })), geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('aLook', new THREE.BufferAttribute(look, 2));
  const mat = material('attribute vec2 aLook; varying float vA; varying vec3 vW; uniform float uPx; void main(){ vW = position; vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = min(aLook.x * uPx / -v.z, 220.); vA = aLook.y * smoothstep(1.5, 6., -v.z); }');
  const points = new THREE.Points(geo, mat); points.frustumCulled = false; scene.add(points);
  let at = 0; const rnd = random(4), s = {};
  const emit = (x, y, z, vx, vy, vz, life, size, alpha, grow, fall) => Object.assign(pool[at = (at + 1) % N], { x, y, z, vx, vy, vz, life, age: 0, size, alpha, grow, fall });

  // Thermal dust, animated entirely on the card
  const dust = thermals.map(t => {
    const n = 150, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = rnd(); a[i * 3 + 1] = rnd(); a[i * 3 + 2] = rnd(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
    const m = material(`varying float vA; varying vec3 vW; uniform float uPx, uTime; uniform vec3 uBase;
      void main(){ float k = fract(position.x + uTime * (.028 + position.y * .02)), h = k * 95., w = position.z * 6.283 + uTime * (1.9 - k * 1.1) + h * .05, r = 2.2 + k * 15. * (.35 + position.y);
        vW = uBase + vec3(cos(w) * r + h * ${(WIND.x * 0.12).toFixed(4)}, h, sin(w) * r + h * ${(WIND.z * 0.12).toFixed(4)});
        vec4 v = viewMatrix * vec4(vW, 1.); gl_Position = projectionMatrix * v; gl_PointSize = min((2.4 + k * 8.) * uPx / -v.z, 260.); vA = .13 * smoothstep(0., .04, k) * pow(1. - k, 1.4) * smoothstep(4., 24., -v.z); }`, { uBase: { value: new THREE.Vector3(t.x, t.y, t.z) } });
    const p = new THREE.Points(g, m); p.frustumCulled = false; scene.add(p); return p;
  });

  return {
    spray(f, power) { // rooster tail from wheels and harness
      const c = Math.cos(f.psi), k = Math.sin(f.psi), n = Math.ceil(power * 5);
      for (let i = 0; i < n; i++) { const side = (rnd() - 0.5) * 1.9, sp = f.ground * (0.25 + rnd() * 0.45); emit(f.x - c * rnd() * 1.4 - k * side, f.y - 1.6 + rnd() * 0.2, f.z - k * rnd() * 1.4 + c * side, c * sp + (rnd() - 0.5) * 3, 0.8 + rnd() * 2.6 * power, k * sp + (rnd() - 0.5) * 3, 0.7 + rnd() * 1.1, 0.35 + rnd() * 0.5, 0.3, 2.1, 5); }
    },
    burst(f, power) { for (let i = 0; i < 90 * power; i++) { const a = rnd() * 6.283, v = 2 + rnd() * 7 * power; emit(f.x, f.y - 1.4, f.z, Math.cos(a) * v + f.vx * 0.25, 1 + rnd() * 5 * power, Math.sin(a) * v + f.vz * 0.25, 1 + rnd() * 1.7, 0.6 + rnd() * 0.9, 0.34, 2.6, 5.5); } },
    clear() { for (const p of pool) p.life = 0; },
    update(dt, time, eye, dir, px) {
      // Look for a brink near the flight path and let the wind lift a little sand off it.
      for (let i = 0; i < 14; i++) {
        const d = 15 + rnd() * 190, a = Math.atan2(dir.z, dir.x) + (rnd() - 0.5) * 1.7, x = eye.x + Math.cos(a) * d, z = eye.z + Math.sin(a) * d, h = terrain.height(x, z);
        terrain.slope(x + WIND.x * 5, z + WIND.z * 5, 3, s); const drop = -(s.x * WIND.x + s.z * WIND.z); terrain.slope(x - WIND.x * 6, z - WIND.z * 6, 3, s); if (drop < 0.34 || s.x * WIND.x + s.z * WIND.z < 0) continue;
        for (let q = 0; q < 2; q++) emit(x + rnd() * 2, h + 0.3, z + rnd() * 2, WIND.x * (5 + rnd() * 4), 0.5 + rnd() * 0.9, WIND.z * (5 + rnd() * 4), 1.5 + rnd() * 1.6, 0.9 + rnd() * 1.4, 0.085, 1.5, 1.1);
      }
      for (let i = 0; i < N; i++) { const p = pool[i]; if (p.life <= 0) { look[i * 2 + 1] = 0; continue; }
        p.age += dt; if (p.age > p.life) { p.life = 0; look[i * 2 + 1] = 0; continue; }
        const k = p.age / p.life, drag = Math.exp(-dt * 1.5); p.vx = p.vx * drag + WIND.x * 3 * (1 - drag); p.vz = p.vz * drag + WIND.z * 3 * (1 - drag); p.vy -= p.fall * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        if (p.fall > 3) { const g = terrain.height(p.x, p.z) + 0.05; if (p.y < g) { p.y = g; p.vy = 0; } }
        pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z; look[i * 2] = p.size * (1 + p.grow * k); look[i * 2 + 1] = p.alpha * clamp(k * 9, 0, 1) * (1 - k); }
      geo.attributes.position.needsUpdate = geo.attributes.aLook.needsUpdate = true;
      mat.uniforms.uPx.value = px; for (const d of dust) { d.material.uniforms.uTime.value = time; d.material.uniforms.uPx.value = px; }
    },
  };
}

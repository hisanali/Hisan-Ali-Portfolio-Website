// The river, the falls and the ocean. One material: each vertex carries flow coordinates, its
// distance from the bank and how steeply the water drops there.

import * as THREE from 'three';
import { lightStreetSurfaces } from '../gfx/night';
import { horizon, rippleLight, waterClock } from '../gfx/open-water';
import { SEA_LEVEL } from './plan';
import { river } from './network';
import { Terrain, coastZ } from './terrain';
import { POND, pondAt } from './parkland';

const material = new THREE.MeshLambertMaterial({ color: 0x2b7f86 });
material.customProgramCacheKey = () => 'valley-water';
material.onBeforeCompile = (shader) => {
  Object.assign(shader.uniforms, { waveTime: waterClock.seconds, skyTint: horizon, storm: waterClock.wind });
  const vary = 'varying vec3 surfacePos; varying vec4 vFlow;\n';
  shader.vertexShader = 'attribute vec4 flow;\n' + vary + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    surfacePos = (modelMatrix * vec4(transformed, 1.)).xyz; vFlow = flow;`);
  shader.fragmentShader = vary + '#define vSnowW surfacePos\n#define vSnowN vec3(0., 1., 0.)\nuniform float waveTime, storm; uniform vec3 skyTint;\n' + rippleLight + `
    float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float wNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
      return mix(mix(wHash(i), wHash(i+vec2(1,0)), f.x), mix(wHash(i+vec2(0,1)), wHash(i+vec2(1,1)), f.x), f.y); }
    ` + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    {
      float t = waveTime, run = max(0., vFlow.w), sea = step(vFlow.w, -.5), shore = vFlow.z;
      vec2 p = vFlow.xy;
      float swell = sin(p.x * .21 + p.y * .37 + t * .7) + .5 * sin(p.y * .9 - t * .9 + p.x * .17);
      float reach = shore + sea * (.55 * sin(t * .55 + p.x * .06) + .16 * swell);
      float shallow = 1. - smoothstep(.05, mix(2.6, 7.5, sea), reach);
      vec3 deep = mix(vec3(.052, .205, .225), vec3(.024, .17, .245), sea);
      vec3 bed = mix(deep, mix(vec3(.20, .36, .27), vec3(.13, .50, .47), sea), shallow * .9);
      vec2 q = p; q.y -= t * (.7 + 2.6 * run);
      // Long, soft streaks pull downstream; quick water breaks white.
      float streak = wNoise(q * vec2(1.5, .34)) * .65 + wNoise(q * vec2(4.2, .9) + 9.) * .35;
      float rush = clamp(run * 3.2, 0., 1.);
      float froth = smoothstep(.74 - .52 * rush, .93 - .34 * rush, streak) * (.10 + .9 * rush);
      float edge = (1. - smoothstep(.0, mix(.42, .9, sea), abs(reach - mix(.12, .55, sea)))) * smoothstep(.32, .7, wNoise(p * 1.4 + vec2(t * .2, 0.)));
      froth = max(froth * (1. - sea), edge * mix(.42, .72, sea));
      float roll = smoothstep(.86, 1., sin(reach * 1.05 + t * .8 + swell * .7)) * (1. - smoothstep(3., 15., reach)) * smoothstep(.3, .65, wNoise(p * .33 + 4.));
      froth = max(froth, roll * .62 * sea);
      vec2 rp = mix(q, p, sea);
      diffuseColor.rgb = rippleLight(bed, rp, t, mix(.55 + rush * .5, 1.05, sea) + .42 * storm, skyTint, cameraPosition - surfacePos);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .93, .92), clamp(froth, 0., .92));
    }`);
  lightStreetSurfaces(shader);
  shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
    {
      // A low sun lays a broken path of light across the water, and lamps on the bank reach out over it at night.
      vec3 look = normalize(cameraPosition - surfacePos); vec2 away = -look.xz / max(.05, length(look.xz)), w = surfacePos.xz;
      float near = 1. - smoothstep(20., 160., length(cameraPosition - surfacePos)), flat1 = .5 + .5 * vFlow.w * step(vFlow.w, -.5) * -1.;
      vec2 chop = vec2(wNoise(w * vec2(1.3, 2.6) + waveTime * .7) - .5, wNoise(w * vec2(2.4, 1.2) - waveTime * .6) - .5) * (.20 + .12 * storm);
      #ifdef USE_FOG
        float path = pow(max(0., dot(reflect(-look, normalize(vec3(chop.x, 1., chop.y))), uRay)), mix(120., 420., near));
        outgoingLight += (uGlow * 5. + vec3(.12, .08, .04) * min(1., uGlow.r * 6.)) * path * (.6 + .4 * flat1);
      #endif
      if (uNightSpill > .01) {
        float s = 0.; for (int i = 1; i < 6; i++) { float f = float(i); s += texture2D(uSpill, (w + chop * 5. + away * f * f * .7 - uBounds.xy) * uBounds.zw).r * (.40 - .055 * f); }
        outgoingLight += vec3(1.06, .71, .41) * s * uNightSpill * .55 * (.55 + chop.x * 3.);
      }
    }
    #include <opaque_fragment>`);
};

export function buildWater(terrain: Terrain) {
  const group = new THREE.Group();
  const pos: number[] = [], flow: number[] = [], idx: number[] = [];
  const finish = (name: string) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('flow', new THREE.Float32BufferAttribute(flow, 4));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, material);
    m.name = name; m.receiveShadow = true;
    group.add(m);
    pos.length = flow.length = idx.length = 0;
  };

  const across = [-1, -0.55, 0, 0.55, 1];
  // The visible river ends where it meets the level of the sea.
  let end = river.n - 1;
  while (end > 2 && (river.level[end] < SEA_LEVEL + 0.012 || river.z[end] > coastZ(river.x[end]) + 14)) end--;
  for (let part = 0; part < end;) {
    const stop = Math.min(end, part + 36);
    for (let i = part; i <= stop; i++) {
      const a = Math.max(0, i - 1), b = Math.min(river.n - 1, i + 1);
      const drop = Math.max(0, (river.level[a] - river.level[b]) / ((b - a) * river.step));
      for (const u of across) {
        const w = river.hw[i] + 0.8, lat = u * w;
        pos.push(river.x[i] - river.tz[i] * lat, river.level[i], river.z[i] + river.tx[i] * lat);
        flow.push(lat, i * river.step, (1 - Math.abs(u)) * w - 0.5, drop);
      }
      if (i > part) for (let k = 0; k < across.length - 1; k++) {
        const p = (i - part) * across.length + k, o = p - across.length;
        // Lateral runs to the right of the flow, so this order faces up.
        idx.push(o, o + 1, p + 1, o, p + 1, p);
      }
    }
    finish('river');
    part = stop;
  }

  // The pond is a flat sheet a little larger than itself; the land cuts its shoreline.
  {
    const { x, z, rx, rz, level } = POND, nx = 14, nz = 12, w = rx + 2.6, h = rz + 2.6;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const px = x + (2 * i / nx - 1) * w, pz = z + (2 * j / nz - 1) * h;
      pos.push(px, level, pz); flow.push(px, pz * 0.4, -pondAt(px, pz), 0);
      if (i && j) { const d = j * (nx + 1) + i, a = d - nx - 2; if (Math.min(pondAt(px, pz), pondAt(px - 2 * w / nx, pz - 2 * h / nz)) < 1.5) idx.push(a, d, a + 1, a, d - 1, d); }
    }
    finish('pond');
  }

  // The sea is fine near the shore, where depth colours it, and coarse out to the horizon.
  const sheet = (x0: number, z0: number, x1: number, z1: number, step: number) => {
    const nx = Math.round((x1 - x0) / step), nz = Math.round((z1 - z0) / step);
    for (let iz = 0; iz <= nz; iz++) for (let ix = 0; ix <= nx; ix++) {
      const x = x0 + ix * step, z = z0 + iz * step;
      pos.push(x, SEA_LEVEL, z);
      flow.push(x, z, (SEA_LEVEL - terrain.landHeight(x, z)) * 6, -1);
    }
    for (let iz = 0; iz < nz; iz++) for (let ix = 0; ix < nx; ix++) {
      const a = iz * (nx + 1) + ix, b = a + 1, c = a + nx + 1, d = c + 1;
      const dry = [a, b, c, d].every(k => flow[k * 4 + 2] < -9);
      if (!dry) idx.push(a, d, b, a, c, d);
    }
    finish('sea');
  };
  for (let x = -340; x < 380; x += 90) sheet(x, 130, x + 90, 274, 4.5);
  sheet(-940, 34, -340, 274, 24);
  sheet(380, 34, 980, 274, 24);
  sheet(-940, 274, 980, 1114, 60);
  return group;
}

// The river, the falls and the ocean. One material: each vertex carries flow coordinates, its
// distance from the bank and how steeply the water drops there.

import * as THREE from 'three';
import { lightStreetSurfaces } from '../gfx/night';
import { LOOKS, surround } from '../gfx/finish';
import { waterClock } from '../gfx/open-water';
import { STIR, STIR_GLSL } from './stir';
import { SEA_LEVEL } from './plan';
import { river } from './network';
import { Terrain, coastZ } from './terrain';
import { POND, pondAt } from './parkland';

const material = new THREE.MeshLambertMaterial({ color: 0x2b7f86 });
material.customProgramCacheKey = () => 'valley-water';
material.onBeforeCompile = (shader) => {
  Object.assign(shader.uniforms, { waveTime: waterClock.seconds, storm: waterClock.wind }, STIR); surround(shader);
  const vary = 'varying vec3 surfacePos; varying vec4 vFlow;\n';
  shader.vertexShader = 'attribute vec4 flow; uniform float waveTime, storm;\n' + vary + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    if (flow.w < -.5) {
      // The open sea rises and falls. It is still where it meets the land, and where the coarse sheets begin.
      vec2 e = min(position.xz - vec2(-340., 130.), vec2(380., 274.) - position.xz); float room = smoothstep(0., 18., min(e.x, e.y)) * smoothstep(1.5, 12., flow.z);
      transformed.y += room * (.05 + .05 * storm) * (sin(position.x * .16 + position.z * .23 - waveTime * .9) + .6 * sin(position.z * .41 - position.x * .12 + waveTime * 1.2));
    }
    surfacePos = (modelMatrix * vec4(transformed, 1.)).xyz; vFlow = flow;`);
  shader.fragmentShader = vary + '#define vSnowW surfacePos\n#define vSnowN vec3(0., 1., 0.)\nuniform float waveTime, storm; \nvec3 lie = vec3(0., 1., 0.); float foam = 0.;\n' + STIR_GLSL + `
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
      // Waves over waves: long ones that roll, short ones that cross them, and a fine shiver of wind on top.
      vec2 rp = mix(q, p, sea); float px = max(fwidth(p.x), fwidth(p.y)), wind = mix(.5 + rush, 1., sea) + .6 * storm; vec2 slope = vec2(0.);
      for (int i = 0; i < 5; i++) { float f = float(i), k = mix(1.1, .42, sea) * pow(1.72, f), turn = 1.1 + f * 2.4; vec2 way = vec2(cos(turn), sin(turn)); if (px * k > 1.2) break; slope += way * cos(dot(p, way) * k + t * sqrt(k * 5.) * (.55 + .1 * f) + 1.5 * sin(dot(p, way.yx) * k * .31)) * .036 * (1. - smoothstep(.5, 1.2, px * k)); }
      vec4 fineA = texture2D(uNap, rp * .13 + vec2(t * .011, -t * .017)), fineB = texture2D(uNap, rp.yx * .31 - vec2(t * .023, t * .013)), fineC = texture2D(uNap, rp * .29 + vec2(-t * .019, t * .021) + .37);
      slope = (slope + vec2(fineA.r - .5, fineB.r - .5) * .13 + vec2(fineC.r - .5, fineC.g - .5) * .06) * wind;
      float close = 1. - smoothstep(16., 45., length(cameraPosition - surfacePos));
      if (close > 0.) { slope += stirred(surfacePos.xz) * .5 * close; if (uDrops > .01) slope += dropRings(surfacePos.xz) * .3 * close; }
      lie = normalize(vec3(-slope.x, 1., -slope.y));
      // Where it is shallow the bed shows, bent by the surface, with the sun drawing nets of light over it.
      vec2 bent = p + lie.xz * 1.6; vec4 stones = texture2D(uNap, bent * .42); float net = 1. - abs(texture2D(uNap, bent * .19 + t * .012).r - texture2D(uNap, bent.yx * .17 - t * .014).r) * 5.;
      bed *= 1. + shallow * ((stones.r - .5) * .7 + (stones.g - .5) * .35) + shallow * .55 * uLookSun.w * uLookAir.z * pow(max(0., net), 5.) * close;
      foam = clamp(froth, 0., .92); foam *= .7 + .5 * wNoise(rp * 7.);
      diffuseColor.rgb = mix(bed * (.92 + .9 * (slope.x + slope.y)), vec3(.80, .92, .92), clamp(foam, 0., .95));
    }`);
  shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${LOOKS}`);
  lightStreetSurfaces(shader);
  shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
    {
      // A low sun lays a broken path of light across the water, and lamps on the bank reach out over it at night.
      vec3 look = normalize(cameraPosition - surfacePos); vec2 away = -look.xz / max(.05, length(look.xz)), w = surfacePos.xz;
      float near = 1. - smoothstep(20., 160., length(cameraPosition - surfacePos)), flat1 = .5 + .5 * vFlow.w * step(vFlow.w, -.5) * -1.;
      vec2 chop = vec2(wNoise(w * vec2(1.3, 2.6) + waveTime * .7) - .5, wNoise(w * vec2(2.4, 1.2) - waveTime * .6) - .5) * (.20 + .12 * storm);
      float nv = max(dot(lie, look), 0.), far = smoothstep(30., 260., length(cameraPosition - surfacePos)), back = (.025 + .975 * pow(1. - nv, 5.)) * mix(1., .62, far) * (1. - .85 * foam);
      vec3 r = reflect(-look, normalize(mix(lie, vec3(0., 1., 0.), .35 * far))); r.y = abs(r.y) + .01; vec3 mirror = skyLook(r, .05 + .15 * far); vec4 seen = back > .05 ? lastLook(surfacePos, r, 40.) : vec4(0.);
      outgoingLight = mix(outgoingLight, mix(mirror, seen.rgb, seen.a), back);
      outgoingLight += uLookGlow * uLookSun.w * (1. - foam) * pow(max(0., dot(r, uLookSun.xyz)), 420.) * .9 * (1. - far);
      #ifdef USE_FOG
        float path = pow(max(0., dot(reflect(-look, normalize(vec3(chop.x, 1., chop.y))), uRay)), mix(120., 420., near));
        outgoingLight += (uGlow * 1.7 + vec3(.06, .04, .02) * min(1., uGlow.r * 6.)) * path * (.6 + .4 * flat1);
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

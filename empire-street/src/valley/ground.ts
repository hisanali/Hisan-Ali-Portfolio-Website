// Draws the land and every road, pavement and path as one family of meshes with one material.
// Each vertex says which surface it belongs to; the shader lays the asphalt, setts, slabs, planks
// and paint. Because markings are part of the surface there is nothing to flicker against it.

import { AJAR_GROUND, ajar } from './ajar';
import { HOLLOW_GLSL, hollow } from './bore';
import * as THREE from 'three';
import { LOOKS, surround } from '../gfx/finish';
import { STIR, STIR_GLSL } from './stir';
import { lightStreetSurfaces } from '../gfx/night';
import { AIR_PARS, AIR_UNIFORMS, CLOUD_SHADE, air, snowOn } from './air';
import { PLAZAS, SEA_LEVEL, type TownPlan } from './plan';
import { LODGE } from '../config/home-city';
import { HomePlot, SPLAY, type Plot } from './lots';
import { plazaAt, polyDistance } from './paving';
import { KERB, type Edge, type Junction, type Network } from './network';
import { BANK, BANK_FALL, GRID, NX, NZ, VERGE, VERGE_DROP, X0, Z0, clamp01, coastZ, fbm, noise, smooth, type Terrain } from './terrain';

export const enum Surf { Asphalt, Slabs, Setts, Dirt, Land, Kerb, Planks, Resin, Rings }

const CELL = 72;
const colour = new THREE.Color(), other = new THREE.Color();

class Sheet {
  pos: number[] = []; nor: number[] = []; col: number[] = []; lane: number[] = []; road: number[] = []; idx: number[] = [];
  vertex(x: number, y: number, z: number, nx: number, ny: number, nz: number, c: THREE.Color, lat: number, s: number, extra: number, surf: Surf, hw: number, s0: number, s1: number) {
    this.pos.push(x, y, z); this.nor.push(nx, ny, nz); this.col.push(c.r, c.g, c.b);
    this.lane.push(lat, s, extra); this.road.push(surf, hw, s0, s1);
    return this.pos.length / 3 - 1;
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    const f = (a: number[], n: number) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute('position', f(this.pos, 3)); g.setAttribute('normal', f(this.nor, 3)); g.setAttribute('color', f(this.col, 3));
    g.setAttribute('lane', f(this.lane, 3)); g.setAttribute('road', f(this.road, 4));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

/** Painted earth: meadow, forest floor, sand, rock and high snow, mixed by height, slope and shore. */
export function landColour(x: number, z: number, y: number, slope: number, out = new THREE.Color()) {
  const inland = coastZ(x) - z, mottled = fbm(x / 21 + 40, z / 21), patch = noise(x / 7.3, z / 7.3 + 90);
  out.setHex(0x86a356).lerp(other.setHex(0xb3ad5c), clamp01(0.32 + mottled * 0.9));
  out.lerp(other.setHex(0x5f8449), clamp01(patch * 0.8 - 0.2));
  // Under the northern woods the ground is moss and needles.
  out.lerp(other.setHex(0x6d7546), 0.75 * smooth(-90, -170, z + mottled * 60));
  out.lerp(other.setHex(0x8f8c74), smooth(38, 66, y + mottled * 18) * 0.85);
  out.lerp(other.setHex(0x84796b), smooth(0.55, 1.05, slope));
  out.lerp(other.setHex(0xeef2f1), smooth(88, 118, y + mottled * 26) * (1 - 0.7 * smooth(0.7, 1.4, slope)));
  const sand = 1 - smooth(18, 31, inland + mottled * 9);
  out.lerp(other.setHex(0xe8cf9b), sand);
  if (inland < 5) out.lerp(other.setHex(0xc3a878), smooth(5, 0, inland));
  if (y < SEA_LEVEL) out.lerp(other.setHex(0x6f8f83), clamp01((SEA_LEVEL - y) / 3));
  return out;
}

/** The stone each neighbourhood paves with. */
function paving(x: number, z: number) {
  if (z > 140) return 0xdcc8a4;
  if (x < -50) return 0xc49a79;
  if (z < -50) return 0xb9b09a;
  return x > 150 ? 0xb8b4aa : 0xd0b996;
}

const uniforms = { uWet: air.wet, uAirSky: air.sky, ...AIR_UNIFORMS };

/** `laid` is a floor somebody built rather than the ground itself: no cellar is dug through it. Under a roof it stays dry. */
function material(laid?: 'open' | 'dry') {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  mat.customProgramCacheKey = () => 'valley-ground' + (laid ? '-laid' : '');
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms, STIR, hollow, ajar, laid === 'dry' ? { uWet: { value: 0 }, uSnowLie: { value: 0 } } : undefined); surround(shader);
    const vary = 'varying vec3 vSnowW; varying vec3 vSnowN; varying vec3 vLane; varying vec4 vRoad;\n';
    shader.vertexShader = 'attribute vec3 lane; attribute vec4 road;\n' + vary + shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vSnowW = transformed; vSnowN = objectNormal; vLane = lane; vRoad = road;`);
    shader.fragmentShader = vary + HOLLOW_GLSL + AJAR_GROUND + AIR_PARS + STIR_GLSL + `uniform float uWet; uniform vec3 uAirSky; float shiny = 0., pool = 0.;
      float gHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float gNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(gHash(i), gHash(i+vec2(1,0)), f.x), mix(gHash(i+vec2(0,1)), gHash(i+vec2(1,1)), f.x), f.y); }
      float band(float d, float w, float aa) { return 1. - smoothstep(w - aa, w + aa, abs(d)); }
      ` + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      ${laid ? "if (underRoof(vSnowW)) discard;" : "if (hollowed(vSnowW) || underRoof(vSnowW)) discard;"}
      {
        int surf = int(vRoad.x + .5);
        vec2 p = vLane.xy, w = vSnowW.xz;
        float px = max(fwidth(w.x), fwidth(w.y)) + max(fwidth(p.x), fwidth(p.y)) * .5;
        float fine = 1. - smoothstep(.02, .16, px), mid = 1. - smoothstep(.1, .7, px);
        float grain = gNoise(w * 9.) - .5, cloud = gNoise(w * .55) - .5, blot = gNoise(w * 2.3 + 11.) - .5;
        vec3 c = diffuseColor.rgb;
        float gloss = 0.;
        if (surf == 0) {
          c *= 1. + .13 * cloud + .10 * blot * mid + .17 * grain * fine;
          float hw = vRoad.y;
          if (hw < 50.) {
            float e = min(vRoad.z, vRoad.w), flags = floor(vLane.z / 4. + .001), bike = vLane.z - flags * 4.;
            float a = abs(p.x), aa = px * .8 + .008;
            // Two paler tracks where the wheels run.
            c *= 1. + .05 * band(abs(a - (hw - bike) * .5) - .72, .2, .16);
            if (bike > .1) {
              float inside = smoothstep(hw - bike - aa, hw - bike + aa, a);
              c = mix(c, vec3(.45, .23, .155) * (1. + .16 * cloud + .14 * grain * fine), inside * .88);
            }
            float paint = 0.;
            float open = smoothstep(6., 6.4, e);
            paint = max(paint, band(a, .06, aa) * open * step(mod(p.y, 7.), 3.4));
            if (bike > .1) paint = max(paint, band(a - (hw - bike), .055, aa) * step(5.4, e));
            else paint = max(paint, band(a - (hw - .28), .045, aa) * open * .75);
            bool za = mod(flags, 2.) > .5, zb = flags > 1.5;
            float near = vRoad.z < vRoad.w ? (za ? vRoad.z : 99.) : (zb ? vRoad.w : 99.);
            float cross = band(near - 2.6, 1.35, aa) * (1. - smoothstep(.27 - aa, .27 + aa, abs(mod(p.x + 20., 1.08) - .54))) * step(a, hw - .25);
            paint = max(paint, cross);
            bool approach = vRoad.z < vRoad.w ? p.x > .12 : p.x < -.12;
            if (approach) paint = max(paint, band(near - 4.75, .15, aa) * step(a, hw - bike - .1));
            float worn = smoothstep(-.34, .05, blot * .8 + grain * .5 * fine + .18);
            c = mix(c, vec3(.83, .77, .62), paint * mix(.8, .93, worn) * mix(.62, 1., worn));
          }
          gloss = 1.;
        } else if (surf == 1) {
          vec2 q = p * vec2(1.25, 1.);
          q.y += .5 * mod(floor(q.x), 2.);
          vec2 cell = floor(q), f = abs(fract(q) - .5);
          float joint = smoothstep(.47 - px, .485, max(f.x, f.y)) * mid;
          c *= (1. + (gHash(cell) - .5) * .17 * mid + .08 * cloud + .09 * grain * fine) * (1. - .24 * joint);
          gloss = .5;
        } else if (surf == 2) {
          vec2 q = p * vec2(3.1, 3.4);
          q.x += .5 * mod(floor(q.y), 2.);
          vec2 cell = floor(q), f = fract(q) - .5;
          float dome = 1. - smoothstep(.24, .54, length(f * vec2(1., 1.06)) + .07 * (gHash(cell + 3.) - .5));
          float tone = (gHash(cell) - .5) * .34;
          c *= mix(1. + .1 * blot, (.72 + .36 * dome) * (1. + tone) , fine * .9 + .1 * mid) * (1. + .12 * cloud);
          gloss = .7;
        } else if (surf == 3) {
          c *= 1. + .26 * blot * mid + .2 * cloud + .22 * grain * fine;
          c = mix(c, c * vec3(.74, .69, .6), .5 * smoothstep(.1, .3, gNoise(w * 5.2) - .55) * fine);
        } else if (surf == 4) {
          // Brushed, felted earth: short strokes that lean with the wind.
          vec2 b = vec2(w.x * .8 + w.y * .6, w.y * .8 - w.x * .6);
          float stroke = gNoise(b * vec2(2.2, 9.)) - .5, tuft = gNoise(b * vec2(.9, 2.7) + 30.) - .5;
          c *= 1. + .20 * tuft * mid + .22 * stroke * fine + .13 * cloud;
          // Thick and springy close by: darker down between the tufts.
          float deep = smoothstep(.62, .25, gNoise(w * 3.4) * .6 + gNoise(w * 8.7) * .4) * smoothstep(.02, .3, c.g - c.b * .95);
          c *= 1. - .3 * deep * fine;
          c = mix(c, c * vec3(1.16, 1.08, .78), .55 * smoothstep(.12, .38, gNoise(w * .23) - .42));
        } else if (surf == 5) {
          c *= 1. + .12 * blot * mid - .22 * band(mod(p.y, 1.1) - .55, .02, px * .5 + .008) * fine;
        } else if (surf == 6) {
          float q = p.y / .24, id = floor(q);
          c *= (1. + (gHash(vec2(id, 4.)) - .5) * .27 * mid) * (1. - .42 * smoothstep(.41, .49, abs(fract(q) - .5)) * mid);
          c *= 1. + .15 * (gNoise(vec2(p.x * 1.3, p.y * 15.)) - .5) * fine;
        } else if (surf == 8) {
          // Small stones laid in circles about the middle of a square, with paler bands and spokes.
          float r = length(p), ring = floor(r / .44), n = max(6., floor(6.2832 * (ring + .5) * .44 / .4));
          float turn = atan(p.y, p.x) / 6.2832 + .5, a = turn * n + .5 * mod(ring, 2.);
          vec2 f = vec2(fract(a) - .5, fract(r / .44) - .5), cell = vec2(mod(floor(a), n), ring);
          float dome = 1. - smoothstep(.3, .56, length(f * vec2(1., 1.05)) + .06 * (gHash(cell + 7.) - .5));
          float belt = max(1. - smoothstep(.9, 1.1, abs(mod(ring, 11.) - 9.5)), band(abs(fract(turn * 12.) - .5) * 6.2832 * r / 12., .3, px + .02) * step(3.5, r));
          c = mix(c, c * vec3(.62, .55, .52), .72 * belt * (.35 + .65 * mid));
          c *= mix(1., (.75 + .31 * dome) * (1. + (gHash(cell) - .5) * .28), fine * .9 + .1 * mid) * (1. + .12 * cloud);
          gloss = .7;
        } else {
          c *= 1. + .12 * cloud + .13 * grain * fine;
          float a = abs(p.x);
          c = mix(c, vec3(.85, .78, .62), .82 * band(a, .04, px * .8 + .008) * step(mod(p.y, 5.), 2.) * step(vRoad.y, 50.));
          c *= 1. - .13 * smoothstep(vRoad.y - .22, vRoad.y - .06, a);
          gloss = .7;
        }
        // Rain finds the low places first and leaves them last.
        if (uWet > .01 && gloss > .3) { shiny = gloss * uWet * (1. - .8 * uSnowLie); pool = smoothstep(.55 - .15 * uWet, .73 - .13 * uWet, gNoise(w * .37 + 5.) * .5 + gNoise(w * 1.15 + 3.) * .28 + gNoise(w * 3.9) * .14 + gNoise(w * 11.) * .08) * shiny; }
        diffuseColor.rgb = c * (1. - uWet * (.12 + .22 * gloss) - .30 * pool);
        ${CLOUD_SHADE}
        ${snowOn('gloss > .9 ? .42 : gloss > .3 ? .74 : 1.', 'gNoise')}
      }`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${LOOKS}`);
    lightStreetSurfaces(shader);
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
      if (shiny > .01) {
        // Wet ground gives back the sky at a shallow angle, and draws every lamp out towards whoever is looking.
        vec3 look = normalize(cameraPosition - vSnowW); vec2 away = -look.xz / max(.05, length(look.xz));
        float graze = pow(1. - clamp(look.y, 0., 1.), 3.), shiver = gNoise(vSnowW.xz * 6.) - .5, near = 1. - smoothstep(14., 34., length(cameraPosition - vSnowW));
        vec2 ring = near > 0. && uDrops > .01 ? dropRings(vSnowW.xz) * near : vec2(0.);
        // Wet stone is rough and gives back a blur; standing water is a mirror until the next drop falls in it.
        vec3 tilt = normalize(vec3(ring.x * (.10 + .26 * pool) + shiver * .05 * (1. - pool), 1., ring.y * (.10 + .26 * pool))), r = reflect(-look, tilt); r.y = abs(r.y);
        float mirror = mix(.10 + .42 * graze, .18 + .82 * graze, pool) * shiny; vec3 seenSky = skyLook(r, mix(.5, .03, pool));
        vec4 seen = mirror > .04 ? lastLook(vSnowW + vec3(0., .04, 0.), reflect(-look, normalize(vec3(tilt.x * .22, tilt.y, tilt.z * .22))), 22.) : vec4(0.); seenSky = mix(seenSky, seen.rgb, seen.a * mix(.65, 1., pool));
        outgoingLight = mix(outgoingLight, seenSky, mirror) + seenSky * dot(ring, ring) * .5 * shiny;
        if (uNightSpill > .01) {
          vec2 at = vSnowW.xz + shiver * .5; float s = 0.;
          for (int i = 1; i < 5; i++) { float f = float(i); s += texture2D(uSpill, (at + away * f * f * .55 - uBounds.xy) * uBounds.zw).r * (.42 - .07 * f); }
          outgoingLight += vec3(1.06, .71, .41) * s * s * uNightSpill * (.10 + .62 * pool) * shiny * (.35 + .65 * graze);
        }
      }
      #include <opaque_fragment>`);
  };
  return mat;
}
export const groundMaterial = material(), floorMaterial = material('open'), cellarMaterial = material('dry');
/** Says what a built floor is made of, for the two materials above. */
export function paved(g: THREE.BufferGeometry, surf: Surf) {
  const p = g.getAttribute('position'), lane = new Float32Array(p.count * 3), road = new Float32Array(p.count * 4).fill(99);
  for (let i = 0; i < p.count; i++) { lane[i * 3] = p.getX(i); lane[i * 3 + 1] = p.getZ(i); road[i * 4] = surf; }
  g.setAttribute('lane', new THREE.BufferAttribute(lane, 3)); g.setAttribute('road', new THREE.BufferAttribute(road, 4)); return g;
}

/** How far down a bank its rows of points lie. */
const FALLS = [0, 0.3, 0.65, 1];

export class Ground {
  readonly group = new THREE.Group();
  private sheets = new Map<string, Sheet>();
  constructor(private net: Network, private terrain: Terrain, slow = false) { if (!slow) for (const _ of this.build()); }
  /** Draw it a piece at a time. */
  *build(): Generator<void> {
    const { net, terrain } = this;
    this.land(); yield;
    let n = 0;
    for (const e of net.edges) { this.ribbon(e); if (n++ % 12 === 0) yield; }
    for (const j of net.junctions.values()) { this.junction(j); if (n++ % 24 === 0) yield; }
    yield* this.pave();
    for (const l of terrain.lots.plots) { this.plot(l); if (n++ % 8 === 0) yield; }
    for (const [key, sheet] of this.sheets) {
      if (n++ % 6 === 0) yield;
      const mesh = new THREE.Mesh(sheet.geometry(), groundMaterial);
      mesh.name = 'ground:' + key;
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      this.group.add(mesh);
    }
    this.sheets.clear();
    this.group.add(this.backdrop());
  }

  private sheet(x: number, z: number) {
    const key = `${Math.floor(x / CELL)},${Math.floor(z / CELL)}`;
    let s = this.sheets.get(key);
    if (!s) this.sheets.set(key, s = new Sheet());
    return s;
  }

  private land() {
    const { land, mesh } = this.terrain, per = CELL / GRID;
    const c = new THREE.Color();
    // Quads are grouped by the sheet their north-west corner lies in; edges share exact positions.
    for (let cz = 0; cz < NZ - 1; cz += per) for (let cx = 0; cx < NX - 1; cx += per) {
      const w = Math.min(per, NX - 1 - cx), h = Math.min(per, NZ - 1 - cz);
      const s = this.sheet(X0 + (cx + w / 2) * GRID, Z0 + (cz + h / 2) * GRID), base = s.pos.length / 3;
      for (let iz = 0; iz <= h; iz++) for (let ix = 0; ix <= w; ix++) {
        const gx = cx + ix, gz = cz + iz, i = gz * NX + gx;
        const l = land[gz * NX + Math.max(0, gx - 1)], r = land[gz * NX + Math.min(NX - 1, gx + 1)];
        const u = land[Math.max(0, gz - 1) * NX + gx], d = land[Math.min(NZ - 1, gz + 1) * NX + gx];
        const nx = (l - r) / (2 * GRID), nz = (u - d) / (2 * GRID), q = Math.hypot(nx, 1, nz);
        const x = X0 + gx * GRID, z = Z0 + gz * GRID;
        landColour(x, z, land[i], Math.hypot(nx, nz), c);
        s.vertex(x, mesh[i], z, nx / q, 1 / q, nz / q, c, x, z, 0, Surf.Land, 99, 99, 99);
      }
      for (let iz = 0; iz < h; iz++) for (let ix = 0; ix < w; ix++) {
        const a = base + iz * (w + 1) + ix, b = a + 1, e = a + w + 1, f = e + 1;
        s.idx.push(a, f, b, a, e, f);
      }
    }
  }

  /** Passages through the paved quarters are laid in stone; paths through the grass are earth. */
  private inTown(e: Edge) { const m = this.net.frame(e, (e.t0 + e.t1) / 2, e.hw + 1.2); return !!this.terrain.paving?.covers(m.x, m.z, 0); }

  /** Is the ground here paved or part of a plot, so that no grass verge runs beside the pavement? */
  private built(x: number, z: number) { return !!this.terrain.paving?.covers(x, z, 0.05) || this.terrain.lots.distance(x, z) < 0; }

  /** Does the land fall away below these points of a bank, with no other road, square or plot in the way? */
  private banked(at: { x: number; y: number; z: number }[]) {
    return at.some(p => this.terrain.meshHeight(p.x, p.z) < p.y - 0.02) && at.every(p => {
      const hit = this.net.query(p.x, p.z);
      return !this.built(p.x, p.z) && (!hit || hit.d > VERGE - 0.1 || hit.y - VERGE_DROP * Math.max(0, hit.d) / VERGE > p.y - 0.02);
    });
  }

  private *pave(): Generator<void> {
    const c = new THREE.Color(), dark = new THREE.Color(0x6f7350);
    type Tile = { x: number; y: number; z: number };
    // Tiles are cut along the edge of a square and along the inside of its border course, so both run clean.
    const split = (tile: Tile[], level: (q: Tile) => number): Tile[][] => {
      const v = tile.map(level);
      if (v.every(n => n >= 0) || v.every(n => n <= 0)) return [tile];
      const halves: Tile[][] = [[], []];
      tile.forEach((q, i) => {
        const n = tile[(i + 1) % tile.length], a = v[i], b = v[(i + 1) % tile.length];
        if (a <= 0) halves[0].push(q); if (a >= 0) halves[1].push(q);
        if (a * b < 0) { const u = a / (a - b), m = { x: q.x + (n.x - q.x) * u, y: q.y + (n.y - q.y) * u, z: q.z + (n.z - q.z) * u }; halves[0].push(m); halves[1].push(m); }
      });
      return halves.filter(h => h.length > 2);
    };
    const lay = (town: TownPlan, tile: Tile[], [a, b, d]: Tile[]) => {
      const mx = tile.reduce((n, q) => n + q.x, 0) / tile.length, mz = tile.reduce((n, q) => n + q.z, 0) / tile.length;
      const plaza = plazaAt(mx, mz), sheet = this.sheet(mx, mz), border = !!plaza && polyDistance(plaza.poly, mx, mz) > -0.45;
      const surf = border ? Surf.Slabs : plaza?.laid === 'rings' ? Surf.Rings : plaza?.laid === 'slabs' ? Surf.Slabs : Surf.Setts;
      const cs = Math.cos(town.turn), sn = Math.sin(town.turn), ox = plaza?.cx ?? 0, oz = plaza?.cz ?? 0;
      const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z, vx = d.x - a.x, vy = d.y - a.y, vz = d.z - a.z;
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz) || 1;
      if (l < 1e-7) return;
      const ids = tile.map(q => {
        const worn = noise(q.x * 0.17 + 5, q.z * 0.17), moss = plaza ? 0 : 0.42 * smooth(0.55, 0.85, noise(q.x * 0.23, q.z * 0.23 + 40));
        c.setHex(plaza?.tone ?? town.tone).multiplyScalar(0.9 + 0.2 * worn).lerp(dark, moss);
        if (border) c.multiplyScalar(0.74);
        const x = q.x - ox, z = q.z - oz;
        return sheet.vertex(q.x, q.y, q.z, nx / l, ny / l, nz / l, c, x * cs - z * sn, x * sn + z * cs, 0, surf, 99, 99, 99);
      });
      for (let i = 1; i < ids.length - 1; i++) sheet.idx.push(ids[0], ids[i], ids[i + 1]);
    };
    let n = 0;
    for (const [town, ...tile] of this.terrain.paving?.tiles() ?? []) {
      if (n++ % 1500 === 0) yield;
      let pieces: Tile[][] = [tile];
      for (const p of PLAZAS) {
        if (!plazaAt(tile[0].x, tile[0].z, 3) || Math.abs(polyDistance(p.poly, tile[0].x, tile[0].z)) > 3) continue;
        for (const at of [0, 0.45]) pieces = pieces.flatMap(q => split(q, n => polyDistance(p.poly, n.x, n.z) + at));
      }
      for (const q of pieces) lay(town, q, tile);
    }
  }

  /** A business's own ground: paving or tarmac at its floor level, coming down to meet the pavement, with a stone edge. */
  private plot(l: Plot) {
    const { x0, x1, z0 } = l.rect, X = l.a, end = l.b, deep = l.depth, sheet = this.sheet(l.x, l.z), c = new THREE.Color();
    const yard = l.kind !== 'walk', tar = 0x5f5d63, stone = paving(l.x, l.z);
    const out = (x: number, y: number, z: number, nx: number, ny: number, nz: number, hex: number, surf: Surf) => {
      const w = l.place.toWorld({ x, z }), cs = Math.cos(l.place.turn), sn = Math.sin(l.place.turn);
      c.setHex(hex).multiplyScalar(0.93 + 0.14 * noise(w.x * 0.2, w.z * 0.2 + 7));
      return sheet.vertex(w.x, y, w.z, nx * cs + nz * sn, ny, nz * cs - nx * sn, c, x, z, 0, surf, 99, 99, 99);
    };
    // Columns meet the edges of the building and its driveways exactly; rows follow the pavement's curve.
    const home = l instanceof HomePlot, d = LODGE.driveway;
    const xs = [x0, x1, X - 0.4, end + 0.4]; for (let x = Math.ceil(x0) + 0.5; x < x1; x++) xs.push(x);
    const cols = [...new Set(xs.filter(x => x >= x0 && x <= x1))].sort((a, b) => a - b).filter((x, i, all) => !i || x - all[i - 1] > 0.05);
    if (home) { const keep = cols.filter(x => [d.x0, d.x1].every(e => Math.abs(x - e) > 0.2)); cols.splice(0, cols.length, ...[...keep, d.x0 - SPLAY, d.x0 - 0.06, d.x0, d.x1, d.x1 + 0.06].sort((a, b) => a - b)); }
    const front = (x: number) => l.edgeAt(x).z + (l.edge ? 0.06 : 0.5), rows = home ? [z0, -deep / 2, d.back, d.back + 0.05, -2, -0.4, 0] : [z0, -deep - 0.4, -deep / 2, 0];
    const tops = l.setback > 2 ? [0.35, 0.7, 0.8, 0.87, 0.94, 1] : [0.33, 0.66, 1];
    const at = (x: number, k: number) => k < rows.length ? rows[k] : front(x) * tops[k - rows.length];
    const n = rows.length + tops.length;
    for (let i = 0; i < cols.length - 1; i++) for (let k = 0; k < n - 1; k++) {
      const a = cols[i], b = cols[i + 1], mid = (a + b) / 2, beside = mid < X - 0.4 || mid > end + 0.4, behind = rows[k + 1] <= -deep;
      const face = yard && (beside || behind || (l.kind === 'yard' && k >= 3)) ? Surf.Asphalt : l.kind === 'yard' || k < 3 ? Surf.Slabs : l.x < -50 ? Surf.Setts : Surf.Slabs;
      const hex = face === Surf.Asphalt ? tar : stone;
      const p = [[a, at(a, k)], [b, at(b, k)], [b, at(b, k + 1)], [a, at(a, k + 1)]].map(([x, z]) => out(x, k + 1 < rows.length && !home ? l.floor - 0.012 : l.surface(x, z) - (l.edge ? 0.012 : 0), z, 0, 1, 0, hex, face));
      sheet.idx.push(p[0], p[2], p[1], p[0], p[3], p[2]);
    }
    // A stone edge down to the earth at the back and sides.
    const side = (ax: number, az: number, bx: number, bz: number, nx: number, nz: number) => {
      const n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 2));
      for (let i = 0; i < n; i++) {
        const pt = (t: number) => [ax + (bx - ax) * t, az + (bz - az) * t], [x, z] = pt(i / n), [u, v] = pt((i + 1) / n);
        const yp = l.surface(x, z) + 0.05, yq = l.surface(u, v) + 0.05, w = 0.22;
        const lip = [out(x, yp, z, 0, 1, 0, 0xb7ab98, Surf.Kerb), out(u, yq, v, 0, 1, 0, 0xb7ab98, Surf.Kerb), out(u - nx * w, yq, v - nz * w, 0, 1, 0, 0xb7ab98, Surf.Kerb), out(x - nx * w, yp, z - nz * w, 0, 1, 0, 0xb7ab98, Surf.Kerb)];
        const face = [out(x, yp, z, nx, 0.3, nz, 0xa99c88, Surf.Kerb), out(u, yq, v, nx, 0.3, nz, 0xa99c88, Surf.Kerb), out(u, yq - 0.9, v, nx, 0.3, nz, 0xa99c88, Surf.Kerb), out(x, yp - 0.9, z, nx, 0.3, nz, 0xa99c88, Surf.Kerb)];
        const inner = [out(x - nx * w, yp, z - nz * w, -nx, 0.3, -nz, 0xa99c88, Surf.Kerb), out(u - nx * w, yq, v - nz * w, -nx, 0.3, -nz, 0xa99c88, Surf.Kerb), out(u - nx * w, yq - 0.09, v - nz * w, -nx, 0.3, -nz, 0xa99c88, Surf.Kerb), out(x - nx * w, yp - 0.09, z - nz * w, -nx, 0.3, -nz, 0xa99c88, Surf.Kerb)];
        sheet.idx.push(lip[0], lip[1], lip[2], lip[0], lip[2], lip[3], face[0], face[2], face[1], face[0], face[3], face[2], inner[0], inner[1], inner[2], inner[0], inner[2], inner[3]);
      }
    };
    side(x1, z0, x0, z0, 0, -1);
    side(x0, z0, x0, Math.max(z0 + 1, l.edgeAt(x0).z - 0.1), -1, 0);
    side(x1, Math.max(z0 + 1, l.edgeAt(x1).z - 0.1), x1, z0, 1, 0);
  }

  /** Mountains and sea floor beyond the playable land, drawn coarsely. */
  private backdrop() {
    const s = new Sheet(), step = 24, c = new THREE.Color();
    const x0 = -900, z0 = -900, nx = 75, nz = 50;
    const ex0 = X0 + 10, ez0 = Z0 + 10, ex1 = X0 + (NX - 1) * GRID - 10, ez1 = Z0 + (NZ - 1) * GRID - 10;
    const inside = (x: number, z: number) => x > ex0 && x < ex1 && z > ez0 && z < ez1;
    const at = (x: number, z: number) => this.terrain.landHeight(x, z) - (inside(x, z) ? 3 : 0);
    for (let iz = 0; iz <= nz; iz++) for (let ix = 0; ix <= nx; ix++) {
      const x = x0 + ix * step, z = z0 + iz * step, y = at(x, z);
      const gx = (at(x - 12, z) - at(x + 12, z)) / 24, gz = (at(x, z - 12) - at(x, z + 12)) / 24, q = Math.hypot(gx, 1, gz);
      landColour(x, z, y, Math.hypot(gx, gz), c);
      s.vertex(x, y, z, gx / q, 1 / q, gz / q, c, x, z, 0, Surf.Land, 99, 99, 99);
    }
    for (let iz = 0; iz < nz; iz++) for (let ix = 0; ix < nx; ix++) {
      const x = x0 + ix * step, z = z0 + iz * step;
      if (inside(x, z) && inside(x + step, z) && inside(x, z + step) && inside(x + step, z + step)) continue;
      const a = iz * (nx + 1) + ix, b = a + 1, e = a + nx + 1, f = e + 1;
      s.idx.push(a, f, b, a, e, f);
    }
    const mesh = new THREE.Mesh(s.geometry(), groundMaterial);
    mesh.name = 'ground:backdrop';
    return mesh;
  }

  private carriageway(e: Edge): [Surf, number] {
    switch (e.kind) {
      case 'lane': return [Surf.Setts, 0x9b8673];
      case 'trail': return [Surf.Dirt, 0x9c7a52];
      case 'path': return e.span ? [Surf.Planks, 0x9a6b43] : this.inTown(e) ? [Surf.Setts, 0xc4a583] : [Surf.Dirt, 0xc9a877];
      case 'bikeway': return [Surf.Resin, 0xb4785a];
      case 'yard': return [Surf.Setts, 0x8c857c];
      default: return [Surf.Asphalt, e.kind === 'road' ? 0x67646a : 0x5b5a63];
    }
  }

  private ribbon(e: Edge) {
    const net = this.net, [surf, tone] = this.carriageway(e);
    const cuts: number[] = [e.t0];
    for (let i = Math.ceil((e.t0 + 0.3) / e.step); i * e.step < e.t1 - 0.3; i++) cuts.push(i * e.step);
    for (const t of e.span ? [e.span.s0, e.span.s1] : []) if (!cuts.some(c => Math.abs(c - t) < 0.02) && t > e.t0 && t < e.t1) cuts.push(t);
    cuts.push(e.t1);
    cuts.sort((a, b) => a - b);
    const busy = (id: string) => !e.foot && e.kind !== 'lane' && e.kind !== 'road' && (net.junctions.get(id)?.arms.length ?? 0) > 2;
    const extra = e.spec.bike + (busy(e.a) ? 4 : 0) + (busy(e.b) ? 8 : 0);
    type Strip = { a: number; b: number; ya: number; yb: number; surf: Surf; c: (x: number, z: number, y: number) => number | THREE.Color; side?: number; verge?: boolean; bank?: number };
    const strips: Strip[] = [];
    const earth = (x: number, z: number, y: number) => landColour(x, z, y, 0.1, colour);
    const kerb = 0xb7ab98;
    const shared = e.kind === 'road' ? 0xb99a72 : 0;
    const side = (sign: 1 | -1, out: number) => {
      const wide = out - e.hw;
      const list: Strip[] = [];
      if (!e.foot) {
        list.push({ a: e.hw, b: e.hw, ya: 0, yb: KERB, surf: Surf.Kerb, c: () => kerb, side: -sign });
        list.push({ a: e.hw, b: e.hw + 0.2, ya: KERB, yb: KERB, surf: Surf.Kerb, c: () => kerb });
        list.push({ a: e.hw + 0.2, b: out, ya: KERB, yb: KERB, surf: wide < 1 ? Surf.Dirt : e.kind === 'road' ? Surf.Resin : Surf.Slabs, c: (x, z) => wide < 1 ? 0xa3966f : shared || paving(x, z) });
      }
      list.push({ a: out, b: out + VERGE, ya: e.foot ? 0 : KERB, yb: (e.foot ? 0 : KERB) - VERGE_DROP, surf: Surf.Land, c: earth, verge: true });
      const foot = (e.foot ? 0 : KERB) - VERGE_DROP;
      for (let i = 1; i < FALLS.length; i++) { const [u, w] = [FALLS[i - 1], FALLS[i]]; list.push({ a: out + VERGE + BANK * u, b: out + VERGE + BANK * w, ya: foot - BANK * BANK_FALL * u, yb: foot - BANK * BANK_FALL * w, surf: Surf.Land, c: earth, verge: true, bank: out + VERGE }); }
      // Strips run left to right so that every quad faces up.
      for (const q of list) strips.push(sign > 0 ? q : { ...q, a: -q.b, b: -q.a, ya: q.yb, yb: q.ya });
    };
    side(-1, e.left);
    // Enough divisions across the road for lamplight and slopes to read smoothly.
    strips.push({ a: -e.hw, b: 0, ya: 0, yb: 0.035 * (e.foot ? 0 : 1), surf, c: () => tone }, { a: 0, b: e.hw, ya: 0.035 * (e.foot ? 0 : 1), yb: 0, surf, c: () => tone });
    side(1, e.right);
    for (let k = 0; k < cuts.length - 1; k++) {
      const s0 = cuts[k], s1 = cuts[k + 1], f0 = net.frame(e, s0), f1 = net.frame(e, s1);
      const spanned = !!e.span && s0 >= e.span.s0 - 0.01 && s1 <= e.span.s1 + 0.01;
      const sheet = this.sheet((f0.x + f1.x) / 2, (f0.z + f1.z) / 2);
      const g = (f1.y - f0.y) / Math.max(0.1, s1 - s0);
      const bare = (side: number) => [f0, f1].every(f => { const lat = side > 0 ? e.right + 0.5 : -e.left - 0.5; return this.built(f.x - f.tz * lat, f.z + f.tx * lat); });
      for (const q of strips) {
        if (q.verge && (spanned || bare(q.a + q.b))) continue;
        if (q.bank) {
          const out = q.a + q.b > 0 ? 1 : -1, near = out * q.bank, y = (e.foot ? 0 : KERB) - VERGE_DROP;
          if (!this.banked([f0, f1].flatMap(f => [0, 0.5, 1].map(u => { const lat = near + out * BANK * u; const x = f.x - f.tz * lat, z = f.z + f.tx * lat; return { x, z, y: f.y + y - BANK * BANK_FALL * u - this.terrain.washed(x, z) }; })))) continue;
        }
        const planks = spanned && (e.span!.style === 'timber' || e.span!.style === 'foot') && q.surf !== Surf.Kerb;
        const face = planks ? Surf.Planks : q.surf;
        const put = (f: typeof f0, s: number, lat: number, dy: number) => {
          const x = f.x - f.tz * lat, z = f.z + f.tx * lat, y = q.bank ? this.terrain.bank(x, z, f.y + dy, (Math.abs(lat) - q.bank) / BANK) : f.y + dy;
          // A bank keeps the turf of the verge it hangs from, down to the bottom.
          const top = q.bank ? (q.a + q.b > 0 ? q.bank : -q.bank) : 0, c = q.bank ? landColour(f.x - f.tz * top, f.z + f.tx * top, f.y, 0.1, colour) : q.c(x, z, y);
          const tint = planks ? colour.setHex(Math.abs(lat) > e.hw ? 0xa77549 : 0x8f6644) : typeof c === 'number' ? colour.setHex(c) : c;
          const nx = q.side ? -f.tz * q.side : -g * f.tx, nz = q.side ? f.tx * q.side : -g * f.tz, ny = q.side ? 0.35 : 1, l = Math.hypot(nx, ny, nz);
          return sheet.vertex(x, y, z, nx / l, ny / l, nz / l, tint, lat, s, extra, face, e.hw, s - e.t0, e.t1 - s);
        };
        const a = put(f0, s0, q.a, q.ya), b = put(f0, s0, q.b, q.yb), c = put(f1, s1, q.a, q.ya), d = put(f1, s1, q.b, q.yb);
        sheet.idx.push(a, b, d, a, d, c);
      }
    }
  }

  private junction(j: Junction) {
    if (j.arms.length < 1) return;
    const sheet = this.sheet(j.x, j.z);
    // The busiest arm decides what the crossing is paved with.
    const main = [...j.arms].sort((a, b) => b.edge.hw - a.edge.hw)[0].edge;
    const [surf, tone] = this.carriageway(main);
    const up = (x: number, y: number, z: number, c: THREE.Color, s: Surf) => sheet.vertex(x, y, z, 0, 1, 0, c, x, z, 0, s, 99, 99, 99);
    const tint = colour.setHex(tone).clone();
    const mid = up(j.x, j.y + (j.foot ? 0 : 0.035), j.z, tint, surf);
    const rim: number[] = [];
    // The crown of each arm meets the junction along its mouth.
    j.corners.forEach((c, i) => {
      for (let k = 0; k < c.kerb.length; k += 2) rim.push(up(c.kerb[k], j.y, c.kerb[k + 1], tint, surf));
      if (!j.foot) {
        const m = this.net.mouth(j.arms[(i + 1) % j.arms.length]);
        rim.push(up(m.x, j.y + 0.035, m.z, tint, surf));
      }
    });
    for (let i = 0; i < rim.length; i++) sheet.idx.push(mid, rim[(i + 1) % rim.length], rim[i]);
    for (const { kerb, outer } of j.corners) {
      const n = kerb.length / 2, lift = j.foot ? 0 : KERB;
      const ids: number[][] = [], falls: { x: number; y: number; z: number }[][] = [];
      for (let k = 0; k < n; k++) {
        const kx = kerb[2 * k], kz = kerb[2 * k + 1], ox = outer[2 * k], oz = outer[2 * k + 1];
        // Away from the carriageway, for the kerb's lip and the verge.
        const p = Math.max(0, k - 1), q = Math.min(n - 1, k + 1);
        let ax = kerb[2 * q + 1] - kerb[2 * p + 1], az = -(kerb[2 * q] - kerb[2 * p]);
        let l = Math.hypot(ax, az) || 1; ax /= l; az /= l;
        if (ax * (kx - j.x) + az * (kz - j.z) < 0) { ax = -ax; az = -az; }
        let bx = outer[2 * q + 1] - outer[2 * p + 1], bz = -(outer[2 * q] - outer[2 * p]);
        l = Math.hypot(bx, bz) || 1; bx /= l; bz /= l;
        if (bx * ax + bz * az < 0) { bx = -bx; bz = -bz; }
        const row: number[] = [];
        if (!j.foot) {
          const kc = colour.setHex(0xb7ab98).clone(), wide = Math.hypot(ox - kx, oz - kz);
          const lip = Math.min(0.2, wide * 0.5);
          row.push(sheet.vertex(kx, j.y, kz, -ax * 0.94, 0.35, -az * 0.94, kc, 0, k, 0, Surf.Kerb, 99, 99, 99));
          row.push(sheet.vertex(kx, j.y + lift, kz, -ax * 0.94, 0.35, -az * 0.94, kc, 0.1, k, 0, Surf.Kerb, 99, 99, 99));
          row.push(up(kx, j.y + lift, kz, kc, Surf.Kerb), up(kx + ax * lip, j.y + lift, kz + az * lip, kc, Surf.Kerb));
          const slab = wide > 1 && main.kind !== 'road';
          const sc = colour.setHex(slab ? paving(ox, oz) : 0xb99a72).clone(), ss = slab ? Surf.Slabs : Surf.Resin;
          row.push(up(kx + ax * lip, j.y + lift, kz + az * lip, sc, ss), up(ox, j.y + lift, oz, sc, ss));
        }
        const gc = landColour(ox, oz, j.y, 0.1, colour).clone();
        row.push(up(ox, j.y + lift, oz, gc, Surf.Land), up(ox + bx * VERGE, j.y + lift - VERGE_DROP, oz + bz * VERGE, gc, Surf.Land));
        const foot = j.y + lift - VERGE_DROP, fall = (u: number) => { const x = ox + bx * (VERGE + BANK * u), z = oz + bz * (VERGE + BANK * u); return up(x, this.terrain.bank(x, z, foot - BANK * BANK_FALL * u, u), z, gc, Surf.Land); };
        for (let i = 1; i < FALLS.length; i++) row.push(fall(FALLS[i - 1]), fall(FALLS[i]));
        falls.push([0, 0.5, 1].map(u => { const x = ox + bx * (VERGE + BANK * u), z = oz + bz * (VERGE + BANK * u); return { x, z, y: foot - BANK * BANK_FALL * u - this.terrain.washed(x, z) }; }));
        ids.push(row);
      }
      const bare = (k: number) => { const x = outer[2 * k], z = outer[2 * k + 1], l = Math.hypot(x - j.x, z - j.z) || 1; return this.built(x + (x - j.x) / l * 0.5, z + (z - j.z) / l * 0.5); };
      for (let k = 0; k < n - 1; k++) for (let c = 0; c + 1 < ids[k].length; c += 2) {
        const bank = ids[k].length - 2 * (FALLS.length - 1);
        if (c >= bank - 2 && bare(k) && bare(k + 1)) continue;
        if (c >= bank && !this.banked([...falls[k], ...falls[k + 1]])) continue;
        const a = ids[k][c], b = ids[k][c + 1], d = ids[k + 1][c], f = ids[k + 1][c + 1];
        // Corner curves run clockwise from above, so inner to outer turns left.
        sheet.idx.push(a, d, f, a, f, b);
      }
    }
  }
}


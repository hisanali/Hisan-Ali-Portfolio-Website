// Everything a crossing needs beyond its road surface: fascias, arches, piers, parapets and rails.
// Each piece follows the same samples as the road, so a curved or sloping bridge stays joined up.

import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import type { NightBuilder } from '../gfx/night';
import type { Edge, Network } from './network';
import { KERB, riverAt } from './network';
import type { Terrain } from './terrain';

type Row = (s: number, side: number) => { lat: number; y: number };

/** A band drawn between two rows of points that run along the bridge. `out` is which side it faces. */
function band(b: Builder, net: Network, e: Edge, cuts: number[], p: Row, q: Row, color: number, side: number, face: 'side' | 'up' | 'down', sign = 1) {
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  for (const s of cuts) {
    const f = net.frame(e, s);
    for (const row of [p, q]) {
      const v = row(s, side);
      pos.push(f.x - f.tz * v.lat, v.y, f.z + f.tx * v.lat);
      if (face === 'side') nor.push(-f.tz * side * sign, 0.05, f.tx * side * sign);
      else nor.push(0, face === 'up' ? 1 : -1, 0);
    }
  }
  const v = (i: number) => new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
  for (let i = 0; i + 1 < cuts.length; i++) {
    const a = i * 2, c = a + 1, d = a + 2, g = a + 3;
    // Choose the winding that agrees with the normal, whichever way the rows run.
    const n = v(c).sub(v(a)).cross(v(d).sub(v(a)));
    if (n.x * nor[a * 3] + n.y * nor[a * 3 + 1] + n.z * nor[a * 3 + 2] < 0) idx.push(a, d, c, c, d, g);
    else idx.push(a, c, d, c, g, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  b.custom(g, color, 0, 0, 0);
}

const every = (from: number, to: number, step: number) => {
  const n = Math.max(1, Math.round((to - from) / step));
  return Array.from({ length: n + 1 }, (_, i) => from + (to - from) * i / n);
};

/** A wall with a flat top standing on the deck's edge. */
function parapet(b: Builder, net: Network, e: Edge, cuts: number[], side: number, height: number, color: number, cap: number) {
  const out = side > 0 ? e.right : e.left;
  const row = (lat: number, dy: number): Row => (s) => ({ lat: side * (out + lat), y: net.frame(e, s).y + KERB + dy });
  band(b, net, e, cuts, row(-0.30, -0.02), row(-0.30, height), color, side, 'side', -1);
  band(b, net, e, cuts, row(0.05, -0.02), row(0.05, height), color, side, 'side');
  band(b, net, e, cuts, row(-0.37, height), row(0.12, height), cap, side, 'down');
  band(b, net, e, cuts, row(-0.37, height), row(-0.37, height + 0.11), cap, side, 'side', -1);
  band(b, net, e, cuts, row(0.12, height), row(0.12, height + 0.11), cap, side, 'side');
  band(b, net, e, cuts, row(-0.37, height + 0.11), row(0.12, height + 0.11), cap, side, 'up');
}

function rail(b: Builder, net: Network, e: Edge, cuts: number[], side: number, y: number, h: number, w: number, color: number) {
  const out = side > 0 ? e.right : e.left, base = e.foot ? 0 : KERB;
  const row = (lat: number, dy: number): Row => (s) => ({ lat: side * (out - 0.12 + lat), y: net.frame(e, s).y + base + dy });
  band(b, net, e, cuts, row(-w / 2, y), row(-w / 2, y + h), color, side, 'side', -1);
  band(b, net, e, cuts, row(w / 2, y), row(w / 2, y + h), color, side, 'side');
  band(b, net, e, cuts, row(-w / 2, y + h), row(w / 2, y + h), color, side, 'up');
  band(b, net, e, cuts, row(-w / 2, y), row(w / 2, y), color, side, 'down');
}

function lantern(b: Builder, glow: Builder, night: NightBuilder, x: number, y: number, z: number, ry: number) {
  b.push(x, y, z, ry);
  b.lathe([[0.15, 0], [0.13, 0.12], [0.06, 0.2], [0.045, 1.5]], 0x3b4a48, 0, 0, 0, { seg: 7 });
  b.box(0.3, 0.05, 0.3, 0x3b4a48, 0, 1.5, 0);
  b.box(0.21, 0.36, 0.21, 0xf0dcae, 0, 1.55, 0);
  b.cone(0.24, 0.2, 0x3b4a48, 0, 1.92, 0, { seg: 4, ry: Math.PI / 4 });
  b.pop();
  glow.push(x, y, z, ry).box(0.24, 0.37, 0.24, 0xffdf9f, 0, 1.55, 0).pop();
  night.fixture(x, y + 1.74, z, 0.36, 0xffd79a, 7.2, 0.86);
}

export function buildBridge(e: Edge, net: Network, terrain: Terrain, b: Builder, glow: Builder, night: NightBuilder) {
  const span = e.span!, { s0, s1, style } = span, lift = e.foot ? 0 : KERB;
  const cuts = every(s0, s1, 0.6), coarse = every(s0, s1, 2);
  const out = (side: number) => side > 0 ? e.right : e.left;
  const top = (s: number) => net.frame(e, s).y;
  const at = (s: number, lat: number) => { const f = net.frame(e, s, lat); return { x: f.x, z: f.z, y: f.y, ry: Math.atan2(f.tx, f.tz) }; };
  const wide = e.left + e.right, middle = (e.right - e.left) / 2;

  if (style === 'stone' || style === 'market') {
    // Segmental arches spring from piers that stand in the river bed.
    const length = s1 - s0, bays = Math.max(2, Math.round(length / (style === 'stone' ? 11.5 : 9)));
    const wall = style === 'stone' ? 0xc2ab88 : 0xb98468, trim = style === 'stone' ? 0xdcc9a3 : 0xd9bd93, pier = 1.5;
    const bay = length / bays;
    const soffit = (s: number) => {
      const u = (s - s0) / bay, k = Math.floor(Math.min(u, bays - 1e-6)), t = (u - k) * bay;
      const open = bay - pier, v = (t - pier / 2) / open;
      const f = net.frame(e, s), water = riverAt(f.x, f.z).level;
      if (v <= 0 || v >= 1) return water - 3.2;
      const crown = top(s) - 0.62, spring = Math.min(water + 0.15, crown - 0.5);
      return spring + (crown - spring) * Math.sqrt(Math.max(0, 1 - (2 * v - 1) ** 2));
    };
    const fine = [...new Set([...cuts, ...Array.from({ length: bays }, (_, k) => [k * bay + pier / 2, (k + 1) * bay - pier / 2]).flat().flatMap(d => [d - 0.01, d + 0.02, d + 0.25]).map(d => s0 + d)])]
      .filter(s => s >= s0 && s <= s1).sort((p, q) => p - q);
    const under: Row = (s, side) => ({ lat: side * (out(side) + 0.02), y: soffit(s) });
    for (const side of [-1, 1]) {
      band(b, net, e, fine, under, (s) => ({ lat: side * (out(side) + 0.02), y: top(s) + KERB }), wall, side, 'side');
      // A pale ring of arch stones and a string course under the parapet.
      band(b, net, e, fine.filter(s => soffit(s) > top(s) - 60 && soffit(s) > riverAt(at(s, 0).x, at(s, 0).z).level), under, (s, d) => ({ lat: d * (out(d) + 0.05), y: soffit(s) + 0.36 }), trim, side, 'side');
      band(b, net, e, coarse, (s) => ({ lat: side * (out(side) + 0.16), y: top(s) - 0.12 }), (s) => ({ lat: side * (out(side) + 0.16), y: top(s) + 0.1 }), trim, side, 'side');
      band(b, net, e, coarse, (s) => ({ lat: side * out(side), y: top(s) + 0.1 }), (s) => ({ lat: side * (out(side) + 0.16), y: top(s) + 0.1 }), trim, side, 'up');
      parapet(b, net, e, coarse, side, 0.82, wall, trim);
      for (let k = 0; k <= bays; k++) {
        const s = Math.min(s1 - 0.4, Math.max(s0 + 0.4, s0 + k * bay)), p = at(s, side * (out(side) + 0.24));
        const water = riverAt(p.x, p.z).level;
        // Cutwaters rise into little refuges, each with a lantern on every other pier.
        b.push(p.x, water - 2.6, p.z, p.ry);
        b.cyl(0.62, 0.86, p.y - water + 2.5, shadeOf(wall), 0, 0, 0, { seg: 7 });
        b.pop();
        b.push(p.x - 0, p.y, p.z, p.ry).box(0.62, 1.14, 0.9, trim, -side * 0.24, 0, 0, { r: 0.05 }).pop();
        if (k % 2 === (side > 0 ? 0 : 1) || k === 0 || k === bays) {
          const q = at(s, side * (out(side) - 0.02));
          lantern(b, glow, night, q.x, q.y + 1.14, q.z, q.ry);
        }
      }
    }
    band(b, net, e, fine, (s) => ({ lat: -e.left, y: soffit(s) }), (s) => ({ lat: e.right, y: soffit(s) }), shadeOf(wall), 1, 'down');
    if (style === 'market') {
      // Flower stalls' planters along the parapet give the old bridge its colour.
      for (let s = s0 + 4; s < s1 - 3; s += 5.6) for (const side of [-1, 1]) {
        const p = at(s + (side > 0 ? 2.4 : 0), side * (out(side) - 0.52));
        b.push(p.x, p.y + KERB, p.z, p.ry);
        b.box(0.34, 0.34, 1.3, 0x8a5a3c, 0, 0, 0, { r: 0.04 });
        for (let i = 0; i < 6; i++) b.sphere(0.15 + (i % 3) * 0.02, [0xe0694f, 0x5c8a4a, 0xf0b85a, 0x6f9b55, 0xd98aa0, 0x547f47][i], (i % 2 ? 0.05 : -0.05), 0.4 + (i % 2) * 0.05, -0.52 + i * 0.21, { seg: 6, rings: 4 });
        b.pop();
      }
    }
    return;
  }

  if (style === 'pass') {
    // A single great timber-and-iron arch leaps the gorge below the falls.
    const iron = 0x7a4a3a, wood = 0x9b7048, mid = (s0 + s1) / 2, half = (s1 - s0) / 2;
    const arch = (s: number) => top(s) - 1.5 - 12.5 * ((s - mid) / half) ** 2;
    for (const side of [-1, 1]) {
      band(b, net, e, coarse, (s) => ({ lat: side * (out(side) + 0.03), y: top(s) - 0.75 }), (s) => ({ lat: side * (out(side) + 0.03), y: top(s) + KERB }), wood, side, 'side');
      const rib = side * (Math.min(e.left, e.right) - 0.3);
      for (const [lo, hi] of [[0, 0.75]]) {
        band(b, net, e, cuts, (s) => ({ lat: rib + side * 0.25, y: arch(s) + lo }), (s) => ({ lat: rib + side * 0.25, y: arch(s) + hi }), iron, side, 'side');
        band(b, net, e, cuts, (s) => ({ lat: rib - side * 0.25, y: arch(s) + lo }), (s) => ({ lat: rib - side * 0.25, y: arch(s) + hi }), iron, side, 'side', -1);
        band(b, net, e, cuts, (s) => ({ lat: rib - side * 0.25, y: arch(s) + hi }), (s) => ({ lat: rib + side * 0.25, y: arch(s) + hi }), iron, side, 'up');
        band(b, net, e, cuts, (s) => ({ lat: rib - side * 0.25, y: arch(s) + lo }), (s) => ({ lat: rib + side * 0.25, y: arch(s) + lo }), iron, side, 'down');
      }
      for (const s of every(s0 + 1, s1 - 1, 4)) {
        const p = at(s, rib), h = p.y - 0.7 - (arch(s) + 0.6);
        if (h > 0.4) b.push(p.x, arch(s) + 0.6, p.z, p.ry).box(0.3, h, 0.3, iron, 0, 0, 0).pop();
      }
      for (const s of every(s0 + 0.2, s1 - 0.2, 2.4)) {
        const p = at(s, side * (out(side) - 0.12));
        b.push(p.x, p.y + KERB, p.z, p.ry).box(0.16, 1.16, 0.16, wood, 0, 0, 0, { r: 0.02 }).pop();
      }
      rail(b, net, e, coarse, side, 1.0, 0.13, 0.2, wood);
      rail(b, net, e, coarse, side, 0.6, 0.08, 0.08, iron);
      rail(b, net, e, coarse, side, 0.28, 0.08, 0.08, iron);
      for (const s of every(s0 + 0.6, s1 - 0.6, 14)) { const p = at(s, side * (out(side) - 0.12)); lantern(b, glow, night, p.x, p.y + KERB + 1.1, p.z, p.ry); }
    }
    band(b, net, e, coarse, (s) => ({ lat: -e.left, y: top(s) - 0.75 }), (s) => ({ lat: e.right, y: top(s) - 0.75 }), shadeOf(wood), 1, 'down');
    return;
  }

  // Timber trestles: the road bridge by the mill and the two footbridges.
  const beam = e.foot ? 0x84573a : 0x8a6242, light = e.foot ? 0xa8794d : 0xa67b52, deep = e.foot ? 0.34 : 0.62;
  for (const side of [-1, 1]) {
    band(b, net, e, coarse, (s) => ({ lat: side * (out(side) + 0.02), y: top(s) - deep }), (s) => ({ lat: side * (out(side) + 0.02), y: top(s) + lift }), beam, side, 'side');
    for (const s of every(s0 + 0.12, s1 - 0.12, e.foot ? 1.7 : 2.1)) {
      const p = at(s, side * (out(side) - 0.12));
      b.push(p.x, p.y + lift, p.z, p.ry).box(0.13, 1.03, 0.13, beam, 0, 0, 0, { r: 0.02 }).pop();
    }
    rail(b, net, e, coarse, side, 0.98, 0.09, 0.2, light);
    rail(b, net, e, coarse, side, 0.62, 0.07, 0.06, light);
    rail(b, net, e, coarse, side, 0.3, 0.07, 0.06, light);
    for (const s of every(s0 + 0.12, s1 - 0.12, e.foot ? 9 : 12)) { const p = at(s, side * (out(side) - 0.12)); if (side > 0 || !e.foot) lantern(b, glow, night, p.x, p.y + lift + 1.03, p.z, p.ry); }
  }
  band(b, net, e, coarse, (s) => ({ lat: -e.left, y: top(s) - deep }), (s) => ({ lat: e.right, y: top(s) - deep }), shadeOf(beam), 1, 'down');
  for (const s of every(s0 + 2.5, s1 - 2.5, e.foot ? 5 : 6)) {
    const c = at(s, middle), bed = Math.min(terrain.landHeight(c.x, c.z), riverAt(c.x, c.z).level) - 1.2, h = c.y - deep - bed;
    if (h < 0.8) continue;
    b.push(c.x, bed, c.z, c.ry);
    for (const side of [-1, 1]) b.cyl(0.15, 0.2, h, beam, side * (wide / 2 - 0.35), 0, 0, { seg: 7 });
    if (!e.foot) b.cyl(0.15, 0.2, h, beam, 0, 0, 0, { seg: 7 });
    b.box(wide + 0.1, 0.26, 0.3, beam, 0, h - 0.27, 0, { r: 0.03 });
    b.pop();
  }
}

const shadeOf = (c: number) => { const k = new THREE.Color(c).multiplyScalar(0.72); return k.getHex(); };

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

  // The wooden crossings share a deck, but each has its own way of standing up.
  const kind = !e.foot ? 'truss' : e.key.includes('willow') ? 'moon' : 'logs', mid = (s0 + s1) / 2, half = (s1 - s0) / 2;
  const [beam, light, deep] = kind === 'truss' ? [0x8a6242, 0xa67b52, 0.62] : kind === 'moon' ? [0x9c4034, 0xc05a45, 0.24] : [0x6f523c, 0x8f6d4e, 0.3];
  /** A straight member between two points of the bridge's side, given by distance along it and height. */
  const strut = (sa: number, ya: number, sb: number, yb: number, lat: number, w: number, d: number, color: number, round = false) => {
    const p = at(sa, lat), q = at(sb, lat), run = Math.hypot(q.x - p.x, q.z - p.z), long = Math.hypot(run, yb - ya);
    b.push((p.x + q.x) / 2, (ya + yb) / 2, (p.z + q.z) / 2, Math.atan2(q.x - p.x, q.z - p.z));
    if (round) b.cyl(w / 2, w / 2, long, color, 0, -long / 2, 0, { seg: 6, rx: Math.PI / 2 - Math.atan2(yb - ya, run) });
    else b.box(w, d, long, color, 0, -d / 2, 0, { rx: -Math.atan2(yb - ya, run), r: 0.02 });
    b.pop();
  };
  const post = (s: number, lat: number, w: number, y: number, h: number, color: number) => { const p = at(s, lat); b.push(p.x, y, p.z, p.ry).box(w, h, w, color, 0, 0, 0, { r: 0.02 }).pop(); };
  for (const side of [-1, 1]) {
    const edge = side * (out(side) - 0.12), outer = side * (out(side) + 0.2);
    band(b, net, e, coarse, (s) => ({ lat: side * (out(side) + 0.02), y: top(s) - deep }), (s) => ({ lat: side * (out(side) + 0.02), y: top(s) + lift }), beam, side, 'side');
    if (kind === 'truss') {
      // Low king-post trusses carry the road, close enough to the parapet to leave the view open.
      const bays = Math.max(1, Math.round((s1 - s0) / 14.5)), bay = (s1 - s0) / bays;
      for (let k = 0; k < bays; k++) {
        const a = s0 + k * bay + 0.35, c = a + bay - 0.7, m = (a + c) / 2, y = top(m) + lift, peak = y + 2.35;
        strut(a, top(a) + 0.02, m, peak, outer, 0.24, 0.3, beam); strut(c, top(c) + 0.02, m, peak, outer, 0.24, 0.3, beam);
        post(m, outer, 0.3, top(m) - deep, 2.35 + lift + deep + 0.32, shadeOf(beam));
        for (const t of [-1, 1]) { const u = m + t * bay * 0.25; strut(m, y - 0.1, u, y + 1.12, outer, 0.16, 0.2, beam); post(u, outer, 0.07, top(u) - 0.3, lift + 1.45, 0x3b4a48); }
      }
      for (let k = 0; k <= bays; k++) { const s = Math.min(s1 - 0.35, Math.max(s0 + 0.35, s0 + k * bay)); post(s, outer, 0.42, top(s) - deep, deep + lift + 0.55, shadeOf(beam)); }
    }
    if (kind === 'logs') {
      // Rope sags from post to post along a pair of felled trunks.
      const posts = every(s0 + 0.2, s1 - 0.2, 2.75);
      for (const [i, s] of posts.entries()) {
        const p = at(s, edge); b.push(p.x, p.y, p.z, p.ry); b.cyl(0.085, 0.1, 1.06, beam, 0, -0.2, 0, { seg: 7 }); b.cyl(0.1, 0.1, 0.07, 0xc9ab77, 0, 0.74, 0, { seg: 7 }); b.cyl(0.075, 0.085, 0.03, 0xc79f6b, 0, 0.86, 0, { seg: 7 }); b.pop();
        const n = posts[i + 1]; if (n === undefined) continue;
        for (const [h, sag] of [[0.78, 0.17], [0.42, 0.11]]) for (let k = 0; k < 4; k++) { const y = (t: number) => top(s + (n - s) * t) + h - sag * 4 * t * (1 - t); strut(s + (n - s) * k / 4, y(k / 4), s + (n - s) * (k + 1) / 4, y((k + 1) / 4), edge, 0.05, 0.05, 0xc9ab77, true); }
      }
      for (let k = 0; k < coarse.length - 1; k++) strut(coarse[k], top(coarse[k]) - 0.36, coarse[k + 1], top(coarse[k + 1]) - 0.36, side * (out(side) - 0.22), 0.5, 0.5, shadeOf(beam), true);
      for (const s of [s0 + 0.2, s1 - 0.2]) if (side > 0) { const p = at(s, edge); lantern(b, glow, night, p.x, p.y + 0.87, p.z, p.ry); }
      continue;
    }
    // The painted footbridge's handrail climbs to the middle and comes down again, over a curved rib.
    const hump = (s: number) => kind === 'moon' ? 0.62 * Math.cos(Math.min(1, Math.abs(s - mid) / half) * Math.PI / 2) ** 1.4 : 0;
    const bar = (y: number, h: number, w: number, k: number) => {
      const row = (lat: number, dy: number): Row => (s) => ({ lat: side * (out(side) - 0.12 + lat), y: top(s) + lift + dy + hump(s) * k });
      band(b, net, e, cuts, row(-w / 2, y), row(-w / 2, y + h), light, side, 'side', -1); band(b, net, e, cuts, row(w / 2, y), row(w / 2, y + h), light, side, 'side');
      band(b, net, e, cuts, row(-w / 2, y + h), row(w / 2, y + h), light, side, 'up'); band(b, net, e, cuts, row(-w / 2, y), row(w / 2, y), light, side, 'down');
    };
    bar(0.9, 0.1, 0.2, 1); bar(kind === 'moon' ? 0.7 : 0.6, 0.06, 0.06, kind === 'moon' ? 1 : 0); bar(0.2, 0.06, 0.06, 0);
    const posts = every(s0 + 0.12, s1 - 0.12, kind === 'moon' ? 1.65 : 2.4);
    for (const [i, s] of posts.entries()) {
      post(s, edge, 0.12, top(s) + lift - 0.02, 0.94 + hump(s), beam);
      const n = posts[i + 1];
      if (kind === 'moon' && n !== undefined) { strut(s, top(s) + 0.24, n, top(n) + 0.7 + hump(n), edge, 0.045, 0.045, light); strut(s, top(s) + 0.7 + hump(s), n, top(n) + 0.24, edge - side * 0.05, 0.045, 0.045, light); }
    }
    if (kind === 'moon') {
      const rib = side * (out(side) + 0.1), y = (s: number) => top(s) - 0.18 - 1.5 * ((s - mid) / half) ** 2;
      for (let k = 0; k < coarse.length - 1; k++) strut(coarse[k], y(coarse[k]), coarse[k + 1], y(coarse[k + 1]), rib, 0.16, 0.3, light);
      for (const s of [s0 + 0.12, s1 - 0.12]) { const p = at(s, edge); b.push(p.x, p.y, p.z, p.ry).box(0.26, 1.16, 0.26, beam, 0, 0, 0, { r: 0.03 }).pop(); lantern(b, glow, night, p.x, p.y + 1.14, p.z, p.ry); }
    } else for (const s of every(s0 + 0.12, s1 - 0.12, 12)) { const p = at(s, edge); lantern(b, glow, night, p.x, p.y + lift + 1.0, p.z, p.ry); }
  }
  band(b, net, e, coarse, (s) => ({ lat: -e.left, y: top(s) - deep }), (s) => ({ lat: e.right, y: top(s) - deep }), shadeOf(beam), 1, 'down');
  for (const s of kind === 'moon' ? [mid - half * 0.36, mid + half * 0.36] : every(s0 + 2.5, s1 - 2.5, e.foot ? 5.5 : 7)) {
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

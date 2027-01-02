// Dresses the two towns: a round building on the main corners, houses facing the squares, tables
// and stalls in them, and everything people leave outside their doors.

import { terminalTrees } from './terminal';
import type { Racks } from './racks';
import { Builder } from '../gfx/builder';
import type { NightBuilder } from '../gfx/night';
import { KERB, type Edge, type Network } from './network';
import { PLAZAS } from './plan';
import type { Terrain } from './terrain';
import { solid, type Solid, type Solids } from './solids';
import { doorway, type House } from './buildings';
import { CORNERS, CORNER_R } from './corner';
import { festoon } from './details';
import { polyDistance } from './paving';
import type { Flock } from './flock';
import type { Signs } from './signs';
import type { Place } from './folk';
import * as F from './furniture';

export interface Lot { o: Solid; y: number; ry: number; h: House; kind: number }
export interface Town {
  net: Network; terrain: Terrain; solids: Solids; lots: Solid[]; flock: Flock; night: NightBuilder; clutter: F.Clutter; signs: Signs; places: Place[]; bikes: Racks; rand: () => number;
  /** Can a building stand here, and between what heights is its ground? */
  clear(o: Solid, gap: number, inPlaza?: boolean): { lo: number; hi: number } | undefined;
}
const CANVAS = [0xb24d3e, 0x3f6b62, 0xd39a3f, 0x4c6687, 0x7c4a5e, 0x5f7f4c];
const inTown = (t: Town, x: number, z: number) => !!t.terrain.paving?.covers(x, z, -0.4);

/** Which junctions get a round building, in which gap between their streets, and which design. */
const DRUMS: { at: string; to: [number, number]; look: number }[] = [
  { at: 'evening', to: [54, 62], look: 0 }, { at: 'quay', to: [20, 96], look: 1 }, { at: 'lantern', to: [58, 98], look: 2 }, { at: 'bridge', to: [18, 58], look: 3 },
  { at: 'lantern', to: [84, 122], look: 1 }, { at: 'evening', to: [80, 64], look: 2 }, { at: 'oldtown', to: [-128, 68], look: 3 }, { at: 'harbour', to: [100, 152], look: 0 },
];
export function corners(t: Town, nodes: Map<string, { x: number; z: number; y: number }>) {
  let built = 0;
  for (const d of DRUMS) {
    const n = nodes.get(d.at); if (!n) continue;
    const aim = Math.atan2(d.to[0] - n.x, d.to[1] - n.z), R = CORNER_R;
    let best: { x: number; z: number; a: number; score: number } | undefined;
    for (let r = 6; r < 21; r += 0.5) for (let q = -8; q <= 8; q++) {
      const a = aim + q * 0.07, x = n.x + Math.sin(a) * r, z = n.z + Math.cos(a) * r, score = r + Math.abs(q) * 0.35;
      if (best && score >= best.score) continue;
      // The drum is round, so it's tried as two squares laid across each other.
      const fits = [0, Math.PI / 4].every(turn => { const o = solid(x, z, R * 0.77, R * 0.77, a + turn, true), lot = t.clear(o, 0.3); return lot && lot.hi - lot.lo < 2.4 && !t.solids.hits(o, 0.3); });
      if (fits) best = { x, z, a, score };
    }
    if (!best) continue;
    const { x, z } = best, ux = Math.sin(best.a), uz = Math.cos(best.a), ry = best.a + Math.PI, c = CORNERS[d.look];
    const y = t.terrain.ground(x - ux * (R + 0.5), z - uz * (R + 0.5)) - 0.02;
    for (const turn of [0, Math.PI / 4]) t.solids.add(solid(x, z, R * 0.76, R * 0.76, ry + turn, true));
    t.lots.push(solid(x, z, R * 0.86, R * 0.86, ry, true)); t.flock.add('corner' + d.look, x, y, z, ry); built++;
    const flat = R * Math.cos(Math.PI / 12);
    t.signs.add(c.trade, t.signs.next(c.trade), x - ux * (flat + 0.17), y + 2.84, z - uz * (flat + 0.17), ry, 2, 0.34, true);
  }
  return built;
}

/** Things that stand against a shopfront: never in the pavement, never across the door. */
export function doorstep(t: Town, lot: Lot) {
  const { o, h, y, ry } = lot, door = doorway(h).x, v = h.d / 2 + 0.42, seed = Math.floor(t.rand() * 97);
  if (h.trade) {
    const arcade = h.ground === 'arcade', z = arcade ? h.d / 2 + 1.84 : h.d / 2 + 0.2, up = y + (arcade ? 3.07 : 2.85), w = h.w - (arcade ? 1.4 : 0.5);
    t.signs.add(h.trade, t.signs.next(h.trade), o.x + z * o.s, up, o.z + z * o.c, ry, w, arcade ? 0.3 : 0.4, true);
  }
  if (h.style === 'works' || h.style === 'flat' || !inTown(t, o.x + (h.d / 2 + 0.5) * o.s, o.z + (h.d / 2 + 0.5) * o.c)) return;
  const put = (u: number, half: number, f: (b: Builder, lit: Builder) => void, deep = 0.24, turn = 0) => {
    const x = o.x + u * o.c + v * o.s, z = o.z - u * o.s + v * o.c, hit = t.net.query(x, z);
    if (Math.abs(u - door) < half + 0.95 || Math.abs(u) + half > h.w / 2 - 0.1 || (hit && hit.d < deep + 0.06)) return false;
    // Nothing with legs goes where the street falls away along the front.
    for (const e of [-half, 0, half]) if (Math.abs(t.terrain.ground(x + e * o.c, z - e * o.s) - y) > 0.12) return false;
    const s = solid(x, z, half, deep, ry);
    if (t.solids.near(x, z, 1).some(q => q !== o && Math.hypot(q.x - x, q.z - z) < half + 0.5 && !q.tall)) return false;
    t.clutter.put(x, y, z, ry + turn, f); t.solids.add(s); return true;
  };
  const free = -Math.sign(door || 1), wide = h.w / 2;
  if (h.ground === 'arcade') return;
  if (h.ground === 'home') { put(free * wide * 0.45, 0.55, b => F.planterBox(b, 1.1, seed), 0.26); if (seed % 4 === 0) put(door + free * 1.3, 0.2, b => F.cat(b, seed), 0.18); return; }
  switch (h.trade) {
    case 'bread': case 'tea': case 'cheese': case 'book': case 'music':
      if (put(free * wide * 0.42, 0.98, (b, lit) => { b.push(0, 0, -0.02); F.cafe(b, lit, CANVAS[seed % 6], 2, false); b.pop(); }, 0.4)) {
        const x = o.x + free * wide * 0.42 * o.c + (v - 0.02) * o.s, z = o.z - free * wide * 0.42 * o.s + (v - 0.02) * o.c;
        for (const s of [-1, 1]) t.places.push({ x: x + s * 0.72 * o.c, y, z: z - s * 0.72 * o.s, ry: ry - s * Math.PI / 2, doing: 'sit', seat: F.CAFE });
      } break;
    case 'flower': case 'pot': put(free * wide * 0.5, 0.86, b => { F.planterBox(b, 0.8, seed); b.push(0.62, 0, 0); F.barrel(b, seed + 2); b.pop(); }, 0.3); break;
    case 'fish': case 'bottle': put(free * wide * 0.45, 0.82, b => F.fruitCrates(b, seed), 0.26); break;
    default: put(free * wide * 0.4, 0.6, b => F.planterBox(b, 1.2, seed), 0.26);
  }
  if (seed % 2) put(door + free * 1.42, 0.3, b => F.aBoard(b, h.accent), 0.24, 0.12);
  else put(free * (wide - 0.42), 0.28, b => F.barrel(b, seed), 0.28);
}

/** Kerbside furniture, and lines strung from house to house across the narrow lanes. */
export function along(t: Town, e: Edge) {
  const { net, solids, clutter, rand } = t, road = !e.foot;
  if (road && e.kind !== 'lane') for (const u of [-1, 1] as const) for (let s = e.t0 + 7 + rand() * 6, n = 0; s < e.t1 - 6; s += 8.5 + rand() * 7, n++) {
    if (e.span && s > e.span.s0 - 3 && s < e.span.s1 + 3) continue;
    const w = u > 0 ? e.right : e.left, p = net.frame(e, s, u * (e.hw + 0.52)), ry = Math.atan2(-u * p.tz, u * p.tx) + Math.PI, room = w - e.hw;
    if (room < 2 || !inTown(t, net.frame(e, s, u * (w + 1)).x, net.frame(e, s, u * (w + 1)).z)) continue;
    const kind = Math.floor(rand() * 6), half = [0.86, 0.28, 0.6, 0.12, 0.86, 0.3][kind], o = solid(p.x, p.z, half, 0.28, ry);
    const over = net.query(p.x, p.z); if (solids.hits(o, 0.75) || (over && over.kerb < 0.3)) continue;
    const y = p.y + KERB; solids.add(o);
    clutter.put(p.x, y, p.z, ry, b => { const seed = Math.floor(s * 3); if (kind === 0) F.bikes(b); else if (kind === 1) F.postbox(b); else if (kind === 2) F.planterBox(b, 1.2, seed); else if (kind === 3) F.bollard(b); else if (kind === 4) F.seat(b); else F.barrel(b, seed); });
    if (kind === 0) t.bikes.stand(p.x, y, p.z, ry, Math.floor(s * 3));
    if (kind === 4) t.places.push({ x: p.x - 0.35 * o.c, y, z: p.z + 0.35 * o.s, ry, doing: 'sit', seat: F.BENCH });
  }
  if (!(e.kind === 'lane' || e.kind === 'path')) return;
  const reach = (s: number, u: 1 | -1) => { for (let lat = (u > 0 ? e.right : e.left); lat < 6.4; lat += 0.12) { const p = net.frame(e, s, u * lat); if (solids.near(p.x, p.z, 0.1).some(o => { const dx = p.x - o.x, dz = p.z - o.z; return o.tall && Math.abs(dx * o.c - dz * o.s) < o.hw - 0.3 && Math.abs(dx * o.s + dz * o.c) < o.hd; })) return p; } return undefined; };
  for (let s = e.t0 + 6, n = 0; s < e.t1 - 5; s += 1.5) {
    const a = reach(s, -1), c = reach(s, 1); if (!a || !c) continue;
    const l = Math.hypot(c.x - a.x, c.z - a.z), y = net.frame(e, s).y, mx = (a.x + c.x) / 2, mz = (a.z + c.z) / 2, ry = -Math.atan2(c.z - a.z, c.x - a.x);
    if (n++ % 3 === 2) t.flock.lay('washing' + (n / 3 | 0) % 3, mx, y + 5.1, mz, ry, l / 5.5); else { clutter.put(mx, y, mz, ry, (b, lit) => { festoon(b, lit, -l / 2, 4.7, 0, l / 2, 4.7, 0, 0.45, 0.62); for (const q of [-1, 1]) b.cyl(0.035, 0.05, 4.76, 0x3a3f3e, q * l / 2, 0, 0, { seg: 6 }); }); t.night.fixture(mx, y + 4.2, mz, 0.12, 0xffcf8c, 5.2, 0.5); }
    s += 7.5;
  }
}

/** Fill the squares. Positions are measured from each square's own middle. */
export function squares(t: Town) {
  const { clutter, solids, places, night, flock } = t, land = (x: number, z: number) => t.terrain.ground(x, z);
  const put = (x: number, z: number, ry: number, hw: number, hd: number, f: (b: Builder, lit: Builder) => void, tall = false) => {
    const o = solid(x, z, hw, hd, ry, tall), hit = t.net.query(x, z);
    if (hw && (solids.hits(o, 0.25) || (hit && hit.d < Math.min(hw, hd)))) return false;
    clutter.put(x, land(x, z), z, ry, f); if (hw) solids.add(o); last = { x, z, y: land(x, z) }; return true;
  };
  let last = { x: 0, z: 0, y: 0 };
  const sit = (x: number, z: number, ry: number, seat = F.BENCH) => places.push({ x, y: land(x, z), z, ry, doing: 'sit', seat: Math.hypot(x - last.x, z - last.z) < 2.6 ? seat + Math.max(-0.2, Math.min(0.2, last.y - land(x, z))) : seat });
  const table = (x: number, z: number, turn: number, seats: number, color: number, shade: boolean) => {
    if (!put(x, z, turn, 0.42, 0.42, (b, lit) => F.cafe(b, lit, color, seats, shade))) return;
    for (let i = 0; i < seats; i++) { const a = Math.PI / 2 + i * Math.PI * 2 / seats + turn; sit(x + Math.sin(a) * 0.67, z + Math.cos(a) * 0.67, a + Math.PI, F.CAFE); solids.add(solid(x + Math.sin(a) * 0.72, z + Math.cos(a) * 0.72, 0.2, 0.2, turn)); }
    if (!shade) night.fixture(x, land(x, z) + 0.9, z, 0.16, 0xffc060, 1.7, 0.45);
  };
  const seat = (x: number, z: number, ry: number) => { if (put(x, z, ry, 0.82, 0.28, F.seat)) for (const s of [-0.36, 0.36]) sit(x + s * Math.cos(ry), z - s * Math.sin(ry), ry); };
  const planted = (x: number, z: number, name: string, size: number) => { if (put(x, z, 0, 0.9, 0.9, b => { b.cyl(1.0, 1.06, 0.44, 0xb9a98c, 0, 0, 0, { seg: 12 }); b.torus(0.96, 0.08, 0xd6c6a4, 0, 0.45, 0, { rx: Math.PI / 2, seg: 14, rings: 5 }); b.cyl(0.9, 0.9, 0.03, 0x5b4636, 0, 0.42, 0, { seg: 12 }); for (let i = 0; i < 9; i++) b.sphere(0.17, [0x5c8a4b, 0xd9798a, 0x76a058, 0xf2c25e][i % 4], Math.sin(i * 0.7) * 0.66, 0.5, Math.cos(i * 0.7) * 0.66, { seg: 6, rings: 4 }); })) flock.add(name, x, land(x, z) + 0.4, z, x * 3, size); };
  const post = (x: number, z: number, h = 4.4) => put(x, z, 0, 0.1, 0.1, b => { b.box(0.13, h, 0.13, 0x5f4231, 0, 0, 0); b.box(0.42, 0.5, 0.42, 0x9c8f80, 0, 0, 0, { r: 0.04 }); });
  const string = (ax: number, az: number, bx: number, bz: number, h = 4.3, sag = 0.7) => { const l = Math.hypot(bx - ax, bz - az), mx = (ax + bx) / 2, mz = (az + bz) / 2, y = land(mx, mz); clutter.put(mx, y, mz, -Math.atan2(bz - az, bx - ax), (b, lit) => festoon(b, lit, -l / 2, h + land(ax, az) - y, 0, l / 2, h + land(bx, bz) - y, 0, sag, 0.72)); night.fixture(mx, y + h - sag, mz, 0.12, 0xffcf8c, 7.5, 0.95); };
  const talk = (x: number, z: number, a: number, n = 2) => { for (let i = 0; i < n; i++) { const q = a + i * Math.PI * 2 / n; places.push({ x: x + Math.sin(q) * 0.52, y: land(x, z), z: z + Math.cos(q) * 0.52, ry: q + Math.PI, doing: 'talk' }); } };
  for (const p of PLAZAS) {
    const { cx, cz } = p;
    if (p.key === 'evening') {
      put(cx, cz, 0.3, 2.5, 2.5, F.grandFountain); solids.add(solid(cx, cz, 2.5, 2.5, 0.3 + Math.PI / 4));
      const R = 9.4, posts: [number, number][] = [];
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3, x = cx + Math.sin(a) * R, z = cz + Math.cos(a) * R; if (polyDistance(p.poly, x, z) < -0.8 && post(x, z)) posts.push([x, z]); }
      posts.forEach(([x, z], i) => { const [bx, bz] = posts[(i + 1) % posts.length]; string(x, z, bx, bz, 4.25, 0.75); });
      for (const [i, [dx, dz]] of ([[-12.5, -8.2], [-9.8, -10.4], [-13.4, -5], [-6.6, -11], [11.6, -8.8], [14.4, -6.2], [9.2, -11]] as const).entries()) table(cx + dx, cz + dz, i * 0.7, 2 + (i % 2), CANVAS[i % 2 ? 0 : 1], i % 3 !== 1);
      for (const a of [0.8, 2.2, 3.9, 5.4]) seat(cx + Math.sin(a) * 5.9, cz + Math.cos(a) * 5.9, a + Math.PI);
      for (const [i, [dx, dz]] of ([[-15.6, 7.6], [15.6, 6.4], [-15.4, -11], [17.4, -11]] as const).entries()) planted(cx + dx, cz + dz, i % 2 ? 'blossom' : 'street' + i, 1.05);
      put(cx + 13, cz + 11, Math.PI + 0.4, 1.15, 1.15, F.kiosk); places.push({ x: cx + 12.3, y: land(cx + 12.3, cz + 9.2), z: cz + 9.2, ry: 0.4, doing: 'browse', deed: 'news' });
      put(cx - 12.6, cz + 11.6, 0.35, 0.95, 0.55, F.flowerCart);
      const bx = cx - 6.8, bz = cz + 7.6; places.push({ x: bx, y: land(bx, bz), z: bz, ry: -2.4, doing: 'play' });
      for (const [dx, dz] of [[-2.2, -1.6], [-1.3, -2.6], [-2.8, -0.4]]) places.push({ x: bx + dx, y: land(bx + dx, bz + dz), z: bz + dz, ry: Math.atan2(-dx, -dz), doing: 'listen' });
      talk(cx + 7.6, cz + 4.4, 0.6); talk(cx + 5, cz - 7.2, 2, 3); talk(cx - 15.6, cz + 1.4, 1.2);
    } else if (p.key === 'oldtown') {
      put(cx, cz, 0.4, 1.05, 1.05, F.well);
      for (const [i, [dx, dz, a]] of ([[-8.6, -5.6, 0.7], [-9.2, 0.4, 1.5], [-8.2, 6.2, 2.3], [8.6, -5, -0.8], [9, 1.2, -1.6]] as const).entries()) if (put(cx + dx, cz + dz, a, 1.2, 0.72, (b, lit) => F.stall(b, lit, CANVAS[i], i))) {
        for (const [px, pz, turn, doing] of [[-Math.sin(a) * 0.84, -Math.cos(a) * 0.84, a, 'sell'], [Math.sin(a) * 1.18 + 0.3, Math.cos(a) * 1.18, a + Math.PI, 'browse']] as const) places.push({ x: cx + dx + px, y: land(cx + dx + px, cz + dz + pz), z: cz + dz + pz, ry: turn, doing });
        night.fixture(cx + dx + Math.sin(a) * 0.3, land(cx + dx, cz + dz) + 1.8, cz + dz + Math.cos(a) * 0.3, 0.3, 0xffd08a, 3.4, 0.6);
      }
      put(cx + 5.8, cz + 8.4, 0.5, 0.95, 0.55, F.flowerCart); planted(cx - 1.4, cz - 7.2, 'oak1', 1.25); planted(cx + 1.6, cz + 9.4, 'blossom', 1.1);
      for (const [x, z, a] of [[-3.4, -4.4, 2.4], [3.6, -4.2, -2.4], [-3.8, 4.6, 0.7]]) seat(cx + x, cz + z, Math.atan2(-x, -z) + a * 0);
      talk(cx + 4, cz + 3, 1); talk(cx - 4.6, cz + 1.4, 2.4, 3);
      if (post(cx - 5.6, cz - 8.6) && post(cx + 6.2, cz - 8.8) && post(cx + 6.6, cz + 6) && post(cx - 5.6, cz + 8.8)) { string(cx - 5.6, cz - 8.6, cx + 6.6, cz + 6, 4.3, 1); string(cx + 6.2, cz - 8.8, cx - 5.6, cz + 8.8, 4.05, 1); }
    } else if (p.key === 'clock') {
      put(cx, cz, 0.35, 1.7, 1.7, F.clockTower, true); t.lots.push(solid(cx, cz, 1.6, 1.6, 0.35));
      for (const a of [0.9, 2.3, 5.2]) seat(cx + Math.sin(a) * 4.2, cz + Math.cos(a) * 4.2, a); planted(cx - 5.6, cz + 6, 'street2', 1); planted(cx + 5.6, cz - 6.6, 'blossom', 1); talk(cx + 3, cz + 5.6, 0.4);
    } else if (p.key === 'skyline') {
      // In front of the terminal: trees in tubs, seats to wait on, a clock, and people meeting off the train.
      put(252.4, 24.6, Math.PI / 4, 0.3, 0.3, (b, lit) => F.streetClock(b, lit), true);
      planted(256.6, 27.4, 'blossom', 1); planted(249.4, 22.2, 'street2', 0.95); planted(243.2, 72, 'street3', 0.95);
      for (const z of [36.6, 44.6, 60.2, 66]) seat(z < 50 ? 241.6 : 241.9, z, Math.PI / 2);
      put(254.6, 22.4, -2.3, 0.95, 0.55, F.flowerCart); seat(253.6, 28.2, 0); seat(247, 26.4, -Math.PI / 2 + 0.4);
      put(244.9, 76.2, -Math.PI / 2, 1.15, 0.5, b => F.luggage(b, 6)); put(243, 55.4, 0.4, 0.6, 0.4, b => F.luggage(b, 3)); put(256.9, 23.8, 0.2, 0.6, 0.4, b => F.luggage(b, 2));
      talk(243.6, 48, 0.7, 3); talk(243.4, 63.2, 1.9); talk(250.8, 27.2, 2.6);
      // The steel trees that carry the roof over the drop-off.
      for (const q of terminalTrees(40)) solids.add(solid(248 - q.z, 52 + q.x - 20, 0.42, 0.42));
      // Lit bollards between the pavement and the forecourt, open in front of the doors.
      for (let z = 34.4; z < 71; z += 2.2) if (Math.abs(z - 52) > 3) for (let x = 234; x < 243.5; x += 0.1) if ((t.net.query(x, z)?.d ?? 9) > 0.25) {
        put(x, z, 0, 0.1, 0.1, (b, lit) => { b.cyl(0.09, 0.1, 0.86, 0x33444e, 0, 0, 0, { seg: 12 }); b.cyl(0.1, 0.1, 0.05, 0xf3f1ea, 0, 0.86, 0, { seg: 12 }); lit.cyl(0.112, 0.112, 0.12, 0xffe2ae, 0, 0.7, 0, { seg: 12 }); }); break;
      }
    } else {
      put(cx, cz - 6.4, 0, 0, 0, (b, lit) => F.pergola(b, lit, 6, 3)); for (const x of [-3, 0, 3]) for (const s of [-1, 1]) solids.add(solid(cx + x, cz - 6.4 + s * 1.5, 0.18, 0.18));
      for (const x of [-1.5, 1.5]) table(cx + x, cz - 6.4, x, 2, CANVAS[2], false);
      planted(cx + 1, cz + 1, 'oak2', 1.35); for (const a of [0.6, 2.6, 4.6]) seat(cx + 1 + Math.sin(a) * 2.1, cz + 1 + Math.cos(a) * 2.1, a);
      table(cx - 6.4, cz + 5.6, 0.4, 3, CANVAS[0], true); table(cx - 4.4, cz + 8.6, 1.4, 2, CANVAS[4], true); put(cx + 5.6, cz + 6.4, -2.2, 1.2, 0.72, (b, lit) => F.stall(b, lit, CANVAS[3], 3));
      // Three poles, each set at the nearest clear spot, with bulbs strung between them.
      const poles = ([[-8.6, -3], [6.6, -2], [4, 10]] as const).flatMap(([x, z]) => {
        for (let i = 0; i < 40; i++) { const r = 0.35 * Math.ceil(i / 8), a = i * Math.PI / 4, px = cx + x + Math.sin(a) * r, pz = cz + z + Math.cos(a) * r; if (post(px, pz)) return [[px, pz]]; }
        return [];
      });
      poles.forEach(([x, z], i) => { const n = poles[(i + 1) % poles.length]; if (poles.length > 2 || i < poles.length - 1) string(x, z, n[0], n[1], 4.2, 0.7); });
      talk(cx - 3.2, cz + 1.8, 0.7); put(cx - 2.2, cz - 3.6, 1.1, 0.15, 0.2, b => F.cat(b, 2));
    }
  }
}

// Central Park and the riverside: what stands where. Every piece is tried against the paths, the
// water and its neighbours before it is placed; anything that has to stand somewhere and cannot is
// named in `missed`, so a test can insist that the list is empty.

import * as THREE from 'three';
import { Builder, MAT } from '../gfx/builder';
import * as F from './furniture';
import * as K from './park-kit';
import { festoon } from './details';
import { solid } from './solids';
import { DECKS, POND, ROSES, SAND, bankAt, deckAt, pondAt, rosesAt, sandAt, sandEdge, shore, type Deck } from './parkland';
import { riverAt } from './network';
import type { Town } from './town';
import type { Doing, Place } from './folk';

/** Somewhere the player can sit down. `y` is the ground under the seat. */
export interface Perch { x: number; y: number; z: number; ry: number; label: string; kind: 'beach' | 'dining' | 'picnic' | 'fishing'; outX: number; outZ: number; swing?: number }
/** What moves: the drawing of it lives in wildlife.ts. */
export interface Moving {
  boats: { x: number; y: number; z: number; ry: number; tint: number }[];
  swings: { x: number; y: number; z: number; ry: number }[];
  seesaw?: { x: number; y: number; z: number; ry: number };
  kite?: { x: number; y: number; z: number };
}
export interface Park { perches: Perch[]; moving: Moving; missed: string[]; stage: { x: number; z: number }; ground: THREE.Mesh; mown(x: number, z: number, r: number): boolean }

const CLOTH = [0xb24d3e, 0x3f6b62, 0xd39a3f, 0x4c6687], TAU = Math.PI * 2;

export function parkKinds(t: Pick<Town, 'flock'>) {
  const make = (f: (b: Builder) => void) => { const b = new Builder(); f(b); return b.geometry(); };
  const pair = (f: (b: Builder, lit: Builder) => void) => { const b = new Builder(), lit = new Builder(); f(b, lit); return { near: b.geometry(), lit: lit.geometry() }; };
  t.flock.kind('boathouse', { ...pair(K.boathouse), far: make(b => K.boathouseFar(b, b)), nearRange: 74, farRange: 320, radius: 7 });
  t.flock.kind('bandstand', { ...pair(K.bandstand), far: make(b => K.bandstandFar(b, b)), nearRange: 74, farRange: 320, radius: 6 });
  for (let i = 0; i < 2; i++) t.flock.kind('willow' + i, { near: make(b => K.willow(b, i * 2.2 + 1)), far: make(b => K.willowFar(b, b)), nearRange: 58, farRange: 340, radius: 4, leaf: true });
  for (let i = 0; i < 3; i++) t.flock.kind('reeds' + i, { near: make(b => K.reeds(b, i * 1.7 + 1)), nearRange: 44, farRange: 0, radius: 1, leaf: true, shadow: false });
  for (let i = 0; i < 2; i++) t.flock.kind('lily' + i, { near: make(b => K.lily(b, i * 2 + 1)), nearRange: 40, farRange: 0, radius: 1, shadow: false });
}

/** A sheet of sand or gravel that follows the land and stops exactly at the edge of its shape. */
class Drape {
  private pos: number[] = []; private col: number[] = [];
  constructor(private land: (x: number, z: number) => number) {}
  lay(shape: (x: number, z: number) => number, x0: number, z0: number, x1: number, z1: number, colors: number[], lift = 0.045, cell = 0.5) {
    const c = new THREE.Color(), a = new THREE.Color(colors[0]), b = new THREE.Color(colors[1]);
    const at = (x: number, z: number) => {
      for (let k = 0; k < 3; k++) { const d = shape(x, z); if (d <= 0.001) break; const gx = (shape(x + 0.05, z) - d) / 0.05, gz = (shape(x, z + 0.05) - d) / 0.05, l = gx * gx + gz * gz || 1; x -= d * gx / l; z -= d * gz / l; }
      return [x, this.land(x, z) + lift, z] as const;
    };
    for (let x = x0; x < x1; x += cell) for (let z = z0; z < z1; z += cell) {
      if (Math.min(shape(x, z), shape(x + cell, z), shape(x, z + cell), shape(x + cell, z + cell)) >= 0) continue;
      const p = [at(x, z), at(x, z + cell), at(x + cell, z + cell), at(x + cell, z)];
      for (const i of [0, 1, 2, 0, 2, 3]) {
        const [px, py, pz] = p[i], w = 0.5 + 0.5 * Math.sin(px * 1.7 + 1.3 * Math.sin(pz * 1.1)) * Math.cos(pz * 1.4);
        this.pos.push(px, py, pz); c.lerpColors(a, b, w).multiplyScalar(shape(px, pz) > -0.12 ? 0.86 : 1); this.col.push(c.r, c.g, c.b);
      }
    }
  }
  mesh() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, MAT.solid); m.receiveShadow = true; m.name = 'park ground'; return m;
  }
}

export function park(t: Town, free: (x: number, z: number, r: number, gap?: number) => boolean): Park {
  const { clutter, solids, places, night, flock, net, terrain, rand } = t, land = (x: number, z: number) => terrain.ground(x, z);
  const missed: string[] = [], perches: Perch[] = [], moving: Moving = { boats: [], swings: [] }, drape = new Drape((x, z) => terrain.meshHeight(x, z)), kept: [number, number, number][] = [];
  type Make = (b: Builder, lit: Builder) => void;
  /** Place something with a footprint, unless it would stand on a path or in something else. */
  const put = (name: string, x: number, z: number, ry: number, hw: number, hd: number, f: Make, o: { must?: boolean; tall?: boolean; y?: number; gap?: number } = {}) => {
    const s = solid(x, z, hw, hd, ry, !!o.tall), hit = net.query(x, z);
    if (hw && (solids.hits(s, o.gap ?? 0.2) || (hit && hit.d < Math.min(hw, hd) + 0.05))) { if (o.must !== false) missed.push(name); return false; }
    clutter.put(x, o.y ?? land(x, z), z, ry, f); if (hw) solids.add(s); return true;
  };
  const who = (x: number, z: number, ry: number, doing: Doing, more: Partial<Place> = {}) => places.push({ x, y: land(x, z), z, ry, doing, ...more });
  const perch = (x: number, z: number, ry: number, label: string, kind: Perch['kind'] = 'beach', out = 0.75, y = land(x, z)) => perches.push({ x, y, z, ry, label, kind, outX: x + Math.sin(ry) * out, outZ: z + Math.cos(ry) * out });
  const local = (o: { x: number; z: number }, ry: number, u: number, v: number) => ({ x: o.x + u * Math.cos(ry) + v * Math.sin(ry), z: o.z - u * Math.sin(ry) + v * Math.cos(ry) });
  /** A bench with room for two. One end is often taken; the other is free for the player. */
  const bench = (name: string, x: number, z: number, ry: number, taken = rand() < 0.5) => {
    if (!put(name, x, z, ry, 0.82, 0.28, F.seat, { must: false })) return false;
    const a = local({ x, z }, ry, -0.36, 0.02), b = local({ x, z }, ry, 0.36, 0.02);
    if (taken) who(a.x, a.z, ry, 'sit'); else perch(a.x, a.z, ry, 'Sit down'); perch(b.x, b.z, ry, 'Sit down'); return true;
  };
  /** A café table; `guests` of its chairs are for people, the rest for the player. */
  const table = (name: string, x: number, z: number, turn: number, seats: number, color: number, shadeOver: boolean, guests: number) => {
    if (!put(name, x, z, turn, 0.4, 0.4, (b, lit) => F.cafe(b, lit, color, seats, shadeOver))) return;
    for (let i = 0; i < seats; i++) {
      const a = Math.PI / 2 + i * TAU / seats + turn, sx = x + Math.sin(a) * 0.72, sz = z + Math.cos(a) * 0.72;
      if (i < guests) who(sx, sz, a + Math.PI, 'sit'); else perches.push({ x: sx, y: land(sx, sz), z: sz, ry: a + Math.PI, label: 'Take a table', kind: 'dining', outX: x + Math.sin(a) * 1.5, outZ: z + Math.cos(a) * 1.5 });
      solids.add(solid(sx, sz, 0.2, 0.2, turn));
    }
    if (!shadeOver) night.fixture(x, land(x, z) + 0.9, z, 0.16, 0xffc060, 1.7, 0.45);
  };
  /** A rail across part of a deck, from u0 to u1 along one of its edges, that also keeps people in. */
  const rail = (d: Deck, edge: 'front' | 'left' | 'right', u0: number, u1: number, color?: number) => {
    const turn = edge === 'front' ? 0 : edge === 'right' ? Math.PI / 2 : -Math.PI / 2, off = (edge === 'front' ? d.hd : d.hw) - 0.1;
    clutter.put(d.x, d.y, d.z, d.ry + turn, b => K.railing(b, u0, u1, off, color));
    const p = local(d, d.ry + turn, (u0 + u1) / 2, off); solids.add(solid(p.x, p.z, (u1 - u0) / 2, 0.08, d.ry + turn));
  };
  const decks = new Map(DECKS.map(d => [d.key, d]));

  // ---- the timber floors -------------------------------------------------------------------------
  for (const d of DECKS) {
    if (d.kind === 'jetty') { clutter.put(d.x, d.y, d.z, d.ry, (b, lit) => K.jetty(b, lit, d.hw, d.hd)); const l = local(d, d.ry, -d.hw - 0.02, -d.hd + 0.9); night.fixture(l.x, d.y + 1.2, l.z, 0.22, 0xffcf8c, 5, 0.8); }
    else if (d.kind === 'terrace') clutter.put(d.x, d.y, d.z, d.ry, b => K.terrace(b, d.hw, d.hd));
  }

  // ---- the boathouse café --------------------------------------------------------------------------
  const boat = decks.get('boathouse')!, hut = { x: boat.x - boat.hd - 2.62, z: boat.z };
  flock.add('boathouse', hut.x, boat.y - 0.13, hut.z, Math.PI / 2);
  { const o = solid(hut.x, hut.z, 4.6, 2.6, Math.PI / 2, true); if (solids.hits(o, 0.1) || (net.query(hut.x, hut.z)?.d ?? 9) < 2.7) missed.push('boathouse'); solids.add(o); t.lots.push(o); }
  solids.add(solid(hut.x + 2.85, hut.z + 1.4, 2.4, 0.4, Math.PI / 2));
  rail(boat, 'front', -4.55, 4.55); rail(boat, 'left', -0.3, 2.6); rail(boat, 'right', -2.6, 0.3);
  clutter.put(boat.x, boat.y, boat.z, boat.ry, (b, lit) => K.deckLights(b, lit, 4.4, boat.hd - 0.22));
  for (const u of [-3.4, 0, 3.4]) night.fixture(boat.x + 2.2, boat.y + 2.6, boat.z - u, 0.12, 0xffcf8c, 5.5, 0.8);
  night.fixture(hut.x + 3, boat.y + 1.7, hut.z + 1.4, 0.7, 0xffc070, 4.6, 0.7);
  for (const [i, dz] of [-3.2, 0.1, 3.3].entries()) table('boathouse table ' + i, boat.x + 0.9, boat.z + dz, 0.3 + i, 2 + (i % 2), CLOTH[(i * 2) % 4], true, i === 1 ? 1 : 2);
  who(hut.x + 3.65, hut.z + 2.5, -Math.PI / 2, 'browse'); who(boat.x - 1.1, boat.z - 1.7, 0.9, 'stand');
  for (const [x, z, ry, w] of [[hut.x - 2.5, hut.z, -Math.PI / 2, 3.4], [hut.x, hut.z + 4.5, 0, 2.9]] as const) {
    clutter.put(x, boat.y - 0.13, z, ry, b => { b.box(w, 0.5, 0.09, 0x33544c, 0, 2.16, 0.07, { r: 0.03 }); });
    t.signs.add('place', 0, x + 0.13 * Math.sin(ry), boat.y + 2.28, z + 0.13 * Math.cos(ry), ry, w - 0.2, 0.38, true);
  }
  put('boathouse board', hut.x + 3.1, hut.z + 5.5, 1.1, 0.3, 0.26, b => F.aBoard(b, 0x3f6b62), { must: false });

  // ---- the pond ------------------------------------------------------------------------------------
  for (let i = 0; i < 30; i++) {
    const a = i * TAU / 30 + 0.05 * Math.sin(i * 9), p = shore(a, 0.12), q = shore(a, 0.75);
    if (deckAt(p.x, p.z, 1.2) || (net.query(p.x, p.z)?.d ?? 9) < 0.8) continue;
    if (i % 5 < 3) flock.add('reeds' + i % 3, p.x, Math.max(land(p.x, p.z), POND.level - 0.2), p.z, a * 3, 0.8 + rand() * 0.45);
    else if (free(q.x, q.z, 0.5, 0.7)) flock.add('rock', q.x, land(q.x, q.z) - 0.1, q.z, a * 5, 0.34 + rand() * 0.3);
    if (i % 5 === 4) { const l = shore(a + 0.08, -1.35 - rand() * 0.5); if (!deckAt(l.x, l.z, 1.6)) flock.add('lily' + i % 2, l.x, POND.level, l.z, a, 0.95 + rand() * 0.3); }
  }
  for (const [i, a] of [0.95, 2.15, -0.72].entries()) { const p = shore(a, 2.1); if (free(p.x, p.z, 0.6, 1.3)) { flock.add('willow' + i % 2, p.x, land(p.x, p.z) - 0.1, p.z, -a + Math.PI, 0.94 + 0.1 * i); solids.add(solid(p.x, p.z, 0.3, 0.3)); } else missed.push('pond willow ' + i); }
  let seats = 0; for (const a of [0.3, 0.62, 1.42, 1.75, -1.75, -0.35]) { const p = shore(a, 1.8); if (bench('pond bench', p.x, p.z, Math.atan2(POND.x - p.x, POND.z - p.z))) seats++; }
  if (seats < 3) missed.push('pond benches');
  const landing = decks.get('pond-jetty')!;
  for (const [i, s] of [-1, 1].entries()) { const p = local(landing, landing.ry, s * 1.72, 0.7 + i * 0.35); moving.boats.push({ x: p.x, y: POND.level, z: p.z, ry: landing.ry + i * Math.PI, tint: CLOTH[i] }); }
  const end = local(landing, landing.ry, 0.35, landing.hd - 0.12); perch(end.x, end.z, landing.ry, 'Sit by the water', 'fishing', -0.9, landing.y - 0.43);
  who(POND.x, POND.z, 0, 'row', { y: POND.level, from: 0 }); who(POND.x, POND.z, 0, 'ride', { y: POND.level, from: 0 });

  // ---- the bandstand -------------------------------------------------------------------------------
  const band = decks.get('bandstand')!; flock.add('bandstand', band.x, band.y - K.BAND_FLOOR, band.z);
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * Math.PI / 4, m = i * Math.PI / 4, col = solid(band.x + Math.sin(a) * K.BAND_R, band.z + Math.cos(a) * K.BAND_R, 0.14, 0.14);
    if (solids.hits(col, 0.1)) missed.push('bandstand'); solids.add(col);
    if (i) solids.add(solid(band.x + Math.sin(m) * K.BAND_R * 0.924, band.z + Math.cos(m) * K.BAND_R * 0.924, 1.15, 0.12, m));
  }
  if ((net.query(band.x, band.z)?.d ?? 99) < 4) missed.push('bandstand path');
  night.fixture(band.x, band.y + 2.9, band.z, 0.6, 0xffd592, 9, 1); for (const s of [-1, 1]) night.fixture(band.x + s * 2, band.y + 2.8, band.z + 2.9, 0.12, 0xffcf8c, 6, 0.6);
  who(band.x - 1.15, band.z - 0.1, 0.1, 'play'); who(band.x + 1.1, band.z - 0.15, -0.15, 'play'); who(band.x, band.z + 0.75, 0, 'sing');
  for (const [i, [x, z]] of ([[-2.5, 6.6], [2.5, 6.6], [-2.5, 8.7], [2.5, 8.7]] as const).entries()) if (!bench('band bench', band.x + x, band.z + z, Math.PI, i % 3 !== 1)) missed.push('band bench ' + i);
  for (const [x, z] of [[-4.6, 5], [4.7, 5.3], [0.2, 9.9]]) who(band.x + x, band.z + z, Math.atan2(-x, -z), 'listen');
  put('programme', band.x + 4.6, band.z + 3.2, 0.5, 0.8, 0.12, (b, lit) => { K.board(b, lit); b.box(0.62, 0.78, 0.02, 0xf4ead2, -0.36, 0.95, 0.045); b.box(0.62, 0.78, 0.02, 0xe3a3ab, 0.4, 0.95, 0.045); b.torus(0.15, 0.03, 0xb24d3e, 0.4, 1.4, 0.06, { seg: 12, rings: 5 }); b.box(0.04, 0.4, 0.02, 0xb24d3e, 0.54, 1.42, 0.06); for (let i = 0; i < 5; i++) b.box(0.44 - 0.1 * (i % 2), 0.04, 0.01, 0x5f4231, -0.36, 1.58 - i * 0.12, 0.06); });

  // ---- the rose garden -----------------------------------------------------------------------------
  drape.lay(rosesAt, ROSES.x - 9, ROSES.z - 9, ROSES.x + 9, ROSES.z + 9, [0xcdb88e, 0xbda67c]);
  put('basin', ROSES.x, ROSES.z, 0, 1.4, 1.4, K.basin);
  for (let i = 0; i < 4; i++) {
    const a = (i + 0.5) * Math.PI / 2, m = { x: ROSES.x + Math.sin(a) * 4.7, z: ROSES.z + Math.cos(a) * 4.7 }, y = terrain.meshHeight(m.x, m.z) + 0.03;
    clutter.put(ROSES.x, y, ROSES.z, a, b => K.roseBed(b, 2.95, 5.95, Math.PI / 4 - 0.22, i));
    for (const k of [-0.38, 0, 0.38]) for (const [r, w] of [[3.4, 0.62], [4.45, 0.84], [5.5, 1.05]]) solids.add(solid(ROSES.x + Math.sin(a + k) * r, ROSES.z + Math.cos(a + k) * r, w, 0.56, a + k));
    const g = i * Math.PI / 2, ax = ROSES.x + Math.sin(g) * 7.3, az = ROSES.z + Math.cos(g) * 7.3;
    clutter.put(ax, land(ax, az), az, g, b => K.roseArch(b, i)); for (const s of [-1, 1]) { const q = local({ x: ax, z: az }, g, s * 0.98, 0); solids.add(solid(q.x, q.z, 0.12, 0.4, g)); }
    for (const s of [-1, 1]) if (!bench('rose bench', ROSES.x + Math.sin(a + s * 0.17) * 7.62, ROSES.z + Math.cos(a + s * 0.17) * 7.62, a + s * 0.17 + Math.PI, (i + s) % 3 === 0)) missed.push('rose bench ' + i);
  }
  who(ROSES.x + 1.9, ROSES.z + 0.6, -1.4, 'tend'); who(ROSES.x + 0.9, ROSES.z + 2.05, 0.75, 'water');

  // ---- the playground ------------------------------------------------------------------------------
  drape.lay(sandAt, SAND.x - 7, SAND.z - 6, SAND.x + 7, SAND.z + 6, [0xe6cb94, 0xd8b87d]);
  for (let i = 0, n = 34; i < n; i++) { const p = sandEdge(i / n * TAU), q = sandEdge((i + 1) / n * TAU), l = Math.hypot(q.x - p.x, q.z - p.z), x = (p.x + q.x) / 2, z = (p.z + q.z) / 2; clutter.put(x, terrain.meshHeight(x, z), z, -Math.atan2(q.z - p.z, q.x - p.x), b => b.cyl(0.13, 0.13, l + 0.05, i % 2 ? 0x8f6242 : 0xa3764f, 0, 0.06 - (l + 0.05) / 2, 0, { rz: Math.PI / 2, seg: 7 })); }
  const sand = (x: number, z: number) => ({ x: SAND.x + x, z: SAND.z + z, y: terrain.meshHeight(SAND.x + x, SAND.z + z) + 0.045 });
  { const o = sand(1.5, -0.7); put('play tower', o.x, o.z, 0, 1.0, 1.0, K.playTower, { y: o.y }); solids.add(solid(o.x + 2.2, o.z, 1.25, 0.38)); solids.add(solid(o.x - 1.35, o.z, 0.35, 0.75)); solids.add(solid(o.x, o.z - 1.4, 0.45, 0.45)); who(o.x, o.z, 0, 'slide', { y: o.y, child: true, from: 0 }); }
  { const o = sand(-3.5, -1.4); put('swings', o.x, o.z, 0, 1.75, 0.06, K.swingFrame, { y: o.y }); for (const s of [-1, 1]) solids.add(solid(o.x + s * 1.75, o.z, 0.1, 0.9)); for (const [i, u] of [-0.8, 0.8].entries()) { const w = { x: o.x + u, y: o.y + K.SWING_TOP, z: o.z, ry: 0 }; moving.swings.push(w);
      // One swing is always being used; the other is for the player.
      if (i) perches.push({ x: w.x, y: w.y - K.SWING_LONG - 0.44, z: w.z, ry: 0, label: 'Have a swing', kind: 'fishing', outX: w.x, outZ: w.z + 1.5, swing: i }); else who(w.x, w.z, 0, 'swing', { y: w.y, child: true, index: i, from: 0 }); } }
  { const o = sand(-2.6, 2.1), ry = Math.PI / 2; put('see-saw', o.x, o.z, ry, 0.3, 1.6, K.seesawBase, { y: o.y }); moving.seesaw = { ...o, y: o.y + K.SEESAW_H, ry }; for (const i of [0, 1]) who(o.x, o.z, ry, 'seesaw', { y: o.y + K.SEESAW_H, child: true, index: i, from: 0 }); }
  for (const [i, [x, z, a]] of ([[0.9, 3.0, 0.5], [2.6, 3.1, -0.4]] as const).entries()) { const o = sand(x, z); put('spring horse', o.x, o.z, a, 0.25, 0.45, b => K.springHorse(b, [0xb24d3e, 0x5f8d97][i]), { y: o.y }); }
  { const o = sand(4.5, 1.9); put('sandcastle', o.x, o.z, 0.4, 0.45, 0.4, K.sandcastle, { y: o.y }); who(o.x - 0.9, o.z + 0.35, 1.2, 'dig', { y: o.y, child: true, from: 0 }); who(o.x + 0.5, o.z - 0.95, -0.4, 'dig', { y: o.y, child: true }); }
  for (const [i, [x, z]] of ([[-3, 6], [0.6, 6.2], [7.2, 1.6], [-7.3, 0.8]] as const).entries()) if (!bench('play bench', SAND.x + x, SAND.z + z, Math.atan2(-x, -z), i !== 1) && i < 3) missed.push('play bench ' + i);
  who(SAND.x - 5, SAND.z + 5.1, 2.3, 'talk'); who(SAND.x - 4.3, SAND.z + 5.6, 2.3 + Math.PI, 'talk');

  // ---- the great lawn --------------------------------------------------------------------------------
  const picnic = (x: number, z: number, a: number, n: number, kids: number, i: number) => {
    if (!put('picnic ' + i, x, z, a, 0.95, 0.95, b => K.picnic(b, i), { gap: 0.5, y: terrain.meshHeight(x, z) + 0.03 })) return;
    for (let k = 0; k < 4; k++) {
      const q = a + (k + 0.5) * Math.PI / 2, px = x + Math.sin(q) * 1.22, pz = z + Math.cos(q) * 1.22;
      if (k < n) who(px, pz, q + Math.PI, 'picnic', { child: k >= n - kids });
      else perches.push({ x: px, y: land(px, pz), z: pz, ry: q + Math.PI, label: 'Join the picnic', kind: 'picnic', outX: x + Math.sin(q) * 2.1, outZ: z + Math.cos(q) * 2.1 });
    }
  };
  picnic(-7.4, -8.6, 0.4, 3, 1, 0); picnic(4.6, -10.4, 1.1, 2, 0, 1); picnic(7.4, 2.2, 0.2, 3, 1, 2); picnic(-7, 3.4, 0.9, 2, 1, 3); picnic(-16, 14, 0.5, 2, 0, 4);
  for (const [i, [x, z, s]] of ([[-10.2, -11.4, 1.75], [8.4, -13.2, 1.6], [11.4, 6.8, 1.7], [-3.6, 8.8, 1.5]] as const).entries()) if (free(x, z, 0.6, 1.4)) { flock.add('oak' + i, x, land(x, z) - 0.1, z, i * 2, s); solids.add(solid(x, z, 0.32, 0.32)); } else missed.push('lawn oak ' + i);
  { const x = 0.4, z = -4.4; who(x, z, -0.7, 'kite', { child: true, from: 0 }); moving.kite = { x, y: land(x, z), z }; who(x + 1.5, z + 1, -1.2, 'stand'); }
  { const p = shore(1.95, 3.3); if (put('easel', p.x, p.z, Math.atan2(POND.x - p.x, POND.z - p.z) + Math.PI, 0.4, 0.3, b => K.easel(b, 0))) { const ry = Math.atan2(POND.x - p.x, POND.z - p.z), q = local(p, ry + Math.PI, 0.1, 0.85); who(q.x, q.z, ry, 'paint', { from: 0 }); } }
  for (const [i, [x, z]] of ([[13.6, 3.4], [15.2, 7.4]] as const).entries()) if (put('chess table ' + i, x, z, 0.5, 0.42, 1.0, K.chessTable)) for (const s of [-1, 1]) { const q = local({ x, z }, 0.5, 0, s * 0.78), ry = 0.5 + (s > 0 ? Math.PI : 0); if (i === 0 || s > 0) who(q.x, q.z, ry, 'sit'); else perch(q.x, q.z, ry, 'Play chess', 'dining', -0.7); }
  { const x = 3.6, z = 11.4; if (put('ice cream cart', x, z, 0.3, 0.85, 0.45, K.iceCart)) { const a = local({ x, z }, 0.3, 0, -0.85), b = local({ x, z }, 0.3, 0.3, 1.05); who(a.x, a.z, 0.3, 'sell'); who(b.x, b.z, 0.3 + Math.PI, 'browse', { child: true }); night.fixture(x, land(x, z) + 2.2, z, 0.2, 0xffd592, 4, 0.7); } }
  who(-1.5, -9.8, 0.8, 'talk'); who(-0.75, -9.05, 0.8 + Math.PI, 'talk');

  // ---- Willow Tables, on posts over the river --------------------------------------------------------
  const quay = decks.get('willow')!;
  rail(quay, 'front', -quay.hw, quay.hw, 0x8f6242); rail(quay, 'left', 0.6 - quay.hd, quay.hd, 0x8f6242); rail(quay, 'right', -quay.hd, quay.hd - 0.6, 0x8f6242);
  clutter.put(quay.x, quay.y, quay.z, quay.ry, (b, lit) => {
    const w = quay.hw - 0.22, d = quay.hd - 0.22;
    for (const u of [-1, 0, 1]) for (const v of [-1, 1]) if (u || v > 0) b.box(0.11, 3.1, 0.11, 0x5f4231, u * w, 0, v * d);
    b.box(2 * w + 0.3, 0.13, 0.13, 0x5f4231, 0, 3.02, -d); b.box(3.0, 0.46, 0.07, 0x3f6b62, 0, 2.5, -d, { r: 0.03 }); for (const s of [-1, 1]) b.box(0.03, 0.12, 0.03, 0xc9ab77, s * 1.2, 2.94, -d);
    for (const v of [-1, 1]) for (const s of [-1, 0]) festoon(b, lit, s * w, 3.05, v * d, (s + 1) * w, 3.05, v * d, 0.4, 0.5);
    for (const u of [-1, 0, 1]) festoon(b, lit, u * w, 3.05, -d, u * w, 3.05, d, 0.75, 0.5);
  });
  for (const u of [-1, 0, 1]) for (const v of [-1, 1]) { const q = local(quay, quay.ry, u * (quay.hw - 0.22), v * (quay.hd - 0.22)); if (u || v > 0) solids.add(solid(q.x, q.z, 0.08, 0.08)); }
  { const q = local(quay, quay.ry, 0, -(quay.hd - 0.22) - 0.045); t.signs.add('place', 1, q.x, quay.y + 2.73, q.z, quay.ry + Math.PI, 2.8, 0.35, true); }
  for (const u of [-1, 0, 1]) night.fixture(quay.x, quay.y + 2.4, quay.z + u * 3, 0.14, 0xffcf8c, 6.6, 0.9);
  for (const [i, [u, v]] of ([[-3, 2.3], [0, 2.4], [3, 2.3], [-3, -1.3], [3, -1.3]] as const).entries()) { const q = local(quay, quay.ry, u, v); table('willow table ' + i, q.x, q.z, i * 1.1, 2 + (i % 2), CLOTH[(i + 1) % 4], false, i === 1 || i === 4 ? 1 : 2); }
  who(quay.x + 1.2, quay.z + 0.2, 2.2, 'stand');
  { // A little kitchen on the bank, and the sign that brings people over from the path.
    let done = false; for (const [x, z] of [[-35.4, 11.6], [-34.6, -1.2], [-35.6, 13], [-34.4, -2.6]]) if (!done && put('willow kitchen', x, z, 0, 1.2, 1.2, F.kiosk, { must: false, tall: true })) { done = true; night.fixture(x, land(x, z) + 1.7, z, 0.6, 0xffc070, 5, 0.7); }
    if (!done) missed.push('willow kitchen');
    const near = net.nearest(-34, 5.4, false), e = near.edge, a = local(quay, quay.ry, 0, -quay.hd), b = net.frame(e, near.s, 0), l = Math.hypot(b.x - a.x, b.z - a.z), ry = Math.atan2(b.x - a.x, b.z - a.z), n = Math.max(1, Math.round(l / 0.95));
    for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, x = a.x + (b.x - a.x) * k, z = a.z + (b.z - a.z) * k; if ((net.query(x, z)?.d ?? 9) < 0.3) continue; flock.lay('path-flags', x, terrain.meshHeight(x, z), z, ry, 1.3, 1, 0, (terrain.meshHeight(x + Math.sin(ry) * 0.4, z + Math.cos(ry) * 0.4) - terrain.meshHeight(x - Math.sin(ry) * 0.4, z - Math.cos(ry) * 0.4)) / 0.8); kept.push([x, z, 1.3]); }
    const s = local(quay, quay.ry, 2.1, -quay.hd - 0.9); put('willow sign', s.x, s.z, Math.PI / 2, 0.85, 0.12, (g, lit) => { K.board(g, lit); g.box(1.5, 0.8, 0.02, 0x3f6b62, 0, 0.95, 0.04); K.chalkMenu(g, 0.055); });
  }
  for (const [z, out] of [[-5.5, 1.9], [20.5, 2.6]] as const) { const p = bankAt(z, -1, out); if (free(p.x, p.z, 0.5, 1)) { flock.add('willow' + (z > 0 ? 0 : 1), p.x, land(p.x, p.z) - 0.15, p.z, p.ry - Math.PI / 2, 1.1); solids.add(solid(p.x, p.z, 0.3, 0.3)); } else missed.push('river willow ' + z); }

  banks();
  function banks() {
    // ---- the river's edge from the mill to the sea -----------------------------------------------------
    for (const [i, key] of ['mill-jetty', 'print-jetty', 'quay-jetty', 'old-jetty'].entries()) {
      const d = decks.get(key)!, side = i % 2 ? 1 : -1, b = local(d, d.ry, side * 1.72, 0.5), level = d.y - 0.36;
      moving.boats.push({ x: b.x, y: level, z: b.z, ry: d.ry + (i > 1 ? Math.PI : 0), tint: [0x5f8d97, 0xb24d3e, 0xd39a3f, 0x5f7f4c][i] });
      const f = local(d, d.ry, -0.42, d.hd - 0.12), g = local(d, d.ry, 0.42, d.hd - 0.12);
      places.push({ x: f.x, y: d.y - 0.43, z: f.z, ry: d.ry, doing: 'fish', from: 0.1 * i }); clutter.put(f.x, d.y - 0.43, f.z, d.ry, b => { b.push(0.16, 0.1, 0.1); K.rod(b); b.pop(); });
      perch(g.x, g.z, d.ry, 'Sit by the water', 'fishing', -0.9, d.y - 0.43);
    }
    let shores = 0;
    for (let z = -62; z < 152; z += 2.1) for (const side of [1, -1] as const) {
      const jitter = rand() * 1.4, kind = rand(), p = bankAt(z + jitter, side, 0.05), hit = net.query(p.x, p.z);
      if ((hit && hit.d < 1.1) || deckAt(p.x, p.z, 1.5) || solids.near(p.x, p.z, 0.8).some(o => o.tall)) continue;
      const clump = Math.sin(z * 0.21 + side) + 0.6 * Math.sin(z * 0.53);
      if (clump > 0.15 && kind < 0.72) for (let k = 0; k < 2; k++) { const q = bankAt(z + jitter + k * 0.8, side, 0.25 - k * 0.5); flock.add('reeds' + (k + shores) % 3, q.x, Math.max(land(q.x, q.z), q.level - 0.2), q.z, z + k, 0.8 + rand() * 0.5); }
      else if (clump < -0.7 && kind < 0.6) { const q = bankAt(z + jitter, side, 0.5); flock.add('rock', q.x, land(q.x, q.z) - 0.12, q.z, z, 0.45 + rand() * 0.5); }
      if (clump > 0.9 && kind > 0.6) { const q = bankAt(z + jitter, side, -1.6); if (!deckAt(q.x, q.z, 1.8)) flock.add('lily' + shores % 2, q.x, q.level + 0.01, q.z, z, 1 + rand() * 0.3); }
      shores++;
    }
    // Weeping willows, each with its own stretch of bank.
    let willows = 0; for (const [z, side] of [[-56, -1], [-38, -1], [-27, -1], [34, -1], [60, 1], [73, 1], [81, -1], [101, -1], [118, 1], [135, 1], [139, -1]] as const) for (const out of [2, 2.6, 3.3]) { const p = bankAt(z, side, out); if (!free(p.x, p.z, 0.8, 1.2) || deckAt(p.x, p.z, 1.6)) continue; flock.add('willow' + willows % 2, p.x, land(p.x, p.z) - 0.15, p.z, p.ry - Math.PI / 2, 0.95 + rand() * 0.25); solids.add(solid(p.x, p.z, 0.3, 0.3)); willows++; break; }
    if (willows < 7) missed.push('riverside willows');
    // Two gravel beaches where the current slackens.
    for (const [z, side, long] of [[-33, -1, 5.2], [121, 1, 5]] as const) {
      const m = bankAt(z, side, 0), shape = (x: number, q: number) => { const r = riverAt(x, q).d, along = Math.abs(q - m.z) / long; return Math.max(-0.6 - r, r - 2.6 * Math.sqrt(Math.max(0, 1 - along * along)) + (along > 1 ? 1 : 0)); };
      drape.lay(shape, m.x - 7, m.z - 7, m.x + 7, m.z + 7, [0xc9b28a, 0xa89878], 0.05); kept.push([m.x, m.z, 3.4]);
      const s = bankAt(z + 1.5, side, 2.2); bench('beach bench', s.x, s.z, s.ry, false);
    }
    // Benches that look out over the water, wherever the bank has room.
    let looking = 0; for (const [z, side] of [[-48, -1], [-20, -1], [26, -1], [40, -1], [64, 1], [70, 1], [90, -1], [112, -1], [126, 1], [133, 1]] as const) for (const out of [1.9, 2.7, 3.5]) { const p = bankAt(z, side, out); if (bench('river bench', p.x, p.z, p.ry)) { looking++; break; } }
    if (looking < 6) missed.push('river benches');
  }

  const ground = drape.mesh();
  // Somebody getting up must land on clear ground, not in a flower bed.
  for (const p of perches) { const q = { x: p.outX, z: p.outZ }; for (let i = 0; i < 4 && solids.push(q, 0.42); i++); p.outX = q.x; p.outZ = q.z; }
  return { perches, moving, missed, stage: band, ground, mown: (x, z, r) => pondAt(x, z) < r + 0.4 || Math.hypot(x - 3.6, z - 11.4) < r + 1.8 || rosesAt(x, z) < r || sandAt(x, z) < r + 0.2 || !!deckAt(x, z, r + 0.2) || (Math.abs(x) < 9.5 && Math.abs(z + 3) < 9 && r > 0.7) || Math.hypot(x - band.x, z - band.z - 5) < r + 5 || kept.some(([a, b, q]) => Math.hypot(x - a, z - b) < r + q) };
}

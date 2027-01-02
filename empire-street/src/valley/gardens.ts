// Gives every house its own piece of ground. The plot is measured on the land as it lies: it grows
// from the walls until it meets a road, water, a neighbour or a steep bank, and only then is fenced,
// planted and furnished. The first thing each garden keeps clear is the way from the gate to the door.

import { underParked } from '../gfx/car-shadow';
import * as THREE from 'three';
import type { NightBuilder } from '../gfx/night';
import type { Network } from './network';
import type { Terrain } from './terrain';
import type { Flock } from './flock';
import { Solids, low, overlap, pushOut, solid, type Solid } from './solids';
import { GROUND, STOREY, doorway, type House } from './buildings';
import type { Place } from './folk';
import { CAR_KINDS, FEATURES, FENCES, PATHS, type Feature, type FeatureKind, type FenceKind, type GateKind, type PathKind } from './garden-kit';

export interface Homestead { road: string; o: Solid; h: House; x: number; y: number; z: number; ry: number; back: number }
/** What was laid out round one house, in its own metres: used by the map, and to check every gate can be walked through. */
export interface Garden { road: string; o: Solid; y: number; h2: number; u0: number; u1: number; v0: number; v1: number; gate?: { x: number; z: number; ix: number; iz: number }; drive?: Solid; garage?: Solid; car?: Solid; /** Which of the parked cars it is, and the way it faces. */ parked?: number; facing?: number; /** The dark on the drive beneath it, and how to take that away. */ under?: THREE.Matrix4; unshade?: () => void; round: boolean; things: FeatureKind[]; deck: boolean }
interface World { net: Network; terrain: Terrain; solids: Solids; flock: Flock; night: NightBuilder; places: Place[]; open(x: number, z: number): boolean }

interface Manner { front: FenceKind[]; side: FenceKind[]; path: PathKind[]; drive: PathKind[]; gate: GateKind[]; yard: FeatureKind[]; depth: number }
const MANNERS: Record<string, Manner> = {
  // Westway: painted pickets, roses and washing on the line.
  west: { front: ['picket', 'picket', 'hedge'], side: ['picket', 'boards'], path: ['setts', 'flags'], drive: ['tracks', 'brickdrive'], gate: ['gate-white', 'gate-roses'], yard: ['trampoline', 'veg', 'washing', 'kennel', 'patio', 'shed', 'swings'], depth: 9 },
  // West Hill: dry-stone walls, decks over the view, hens and hives.
  hill: { front: ['drystone', 'drystone', 'rail'], side: ['drystone', 'rail'], path: ['flags'], drive: ['gravel', 'tracks'], gate: ['gate-wood', 'gate-iron'], yard: ['treehouse', 'hives', 'firepit', 'pool', 'coop', 'greenhouse', 'patio'], depth: 10 },
  // Park Road: railings, clipped hedges and brick.
  park: { front: ['railings', 'hedge', 'brickwall'], side: ['hedge', 'boards'], path: ['setts', 'flags'], drive: ['brickdrive', 'gravel'], gate: ['gate-iron', 'gate-roses'], yard: ['patio', 'greenhouse', 'pond', 'pool', 'swings', 'treehouse'], depth: 9 },
  // Orchard: split rails, apple trees, vegetables and bees.
  orchard: { front: ['rail', 'picket', 'rail'], side: ['rail', 'hedge'], path: ['flags', 'boardwalk'], drive: ['gravel', 'tracks'], gate: ['gate-wood', 'gate-roses'], yard: ['veg', 'hives', 'coop', 'treehouse', 'washing', 'greenhouse', 'firepit'], depth: 11 },
  // Hillfoot: brick fronts and walled terraces.
  terrace: { front: ['brickwall', 'drystone'], side: ['drystone', 'boards'], path: ['flags', 'setts'], drive: ['tracks', 'gravel'], gate: ['gate-iron', 'gate-wood'], yard: ['patio', 'veg', 'firepit', 'washing', 'shed', 'kennel'], depth: 8 },
  // The Cape: rope and driftwood, boardwalks and the sea at the end of the garden.
  cape: { front: ['rope', 'rope', 'picket'], side: ['rope', 'rail'], path: ['boardwalk'], drive: ['gravel', 'tracks'], gate: ['gate-white', 'gate-wood'], yard: ['firepit', 'patio', 'pool', 'swings', 'washing', 'treehouse'], depth: 11 },
  // Behind the apartments: one garden for everybody.
  flats: { front: ['railings', 'hedge'], side: ['railings', 'hedge'], path: ['setts'], drive: ['brickdrive'], gate: ['gate-iron'], yard: ['patio', 'veg', 'swings', 'washing', 'pond', 'greenhouse'], depth: 10 },
};
const ROAD: Record<string, keyof typeof MANNERS> = { westway: 'west', hill: 'hill', 'west-low': 'hill', cape: 'cape', orchard: 'orchard', 'park-w': 'park', 'park-m': 'park', 'park-o': 'park', 'park-e': 'park', terrace: 'terrace', 'east-low': 'terrace', 'east-mid': 'terrace', well: 'terrace', 'terrace-n': 'terrace', airfield: 'west' };

export function gardens(w: World, homes: Homestead[], seed: (key: string) => () => number) {
  const { terrain, flock, solids, night } = w, plots = new Solids(), out: Garden[] = [], turns: Record<string, number> = {};
  const land = (x: number, z: number) => terrain.ground(x, z);
  const inside = (list: Solid[], x: number, z: number, r: number, not?: Solid) => list.some(o => { if (o === not) return false; const dx = x - o.x, dz = z - o.z; return Math.abs(dx * o.c - dz * o.s) < o.hw + r && Math.abs(dx * o.s + dz * o.c) < o.hd + r; });

  for (const [n, home] of homes.entries()) {
    const { o, h, y, ry } = home, flat = h.style === 'flat', key = flat ? 'flats' : ROAD[home.road] ?? 'west', m = MANNERS[key], rand = seed(home.road + n);
    const pick = <T,>(a: readonly T[]) => a[Math.floor(rand() * a.length)];
    const at = (u: number, v: number) => ({ x: o.x + u * o.c + v * o.s, z: o.z - u * o.s + v * o.c });
    const open = (u: number, v: number, r = 0.2) => { const p = at(u, v); return w.open(p.x, p.z) && !inside(solids.near(p.x, p.z, r + 0.5), p.x, p.z, r, o) && !inside(plots.near(p.x, p.z, r), p.x, p.z, 0.05); };
    const hu = h.w / 2, hv = h.d / 2;

    if (h.balconies) for (let f = 1; f < h.floors; f++) for (const i of h.balconies) if (rand() < 0.3) {
      const bays = Math.max(2, Math.round((h.w - 0.6) / 2.05)), p = at(-h.w / 2 + 0.3 + (i + 0.5) * (h.w - 0.6) / bays, hv + 0.62);
      w.places.push({ x: p.x, y: y + GROUND + (f - 1) * STOREY + 0.02, z: p.z, ry: ry + (rand() - 0.5) * 0.3, doing: 'stand', raised: true, deed: 'rail', at: [0.18, 0.90, 0.38] });
    }

    // ---- how much ground there is -----------------------------------------------------------------
    let v1 = hv + home.back - 0.3;
    for (; v1 > hv + 0.9; v1 -= 0.2) { let ok = true; for (let u = -hu; u <= hu; u += 0.8) if (!open(u, v1)) ok = false; if (ok) break; }
    if (v1 <= hv + 0.9) continue;
    const reach = (s: 1 | -1, most: number) => {
      let u = hu;
      for (; u + 0.3 < hu + most; u += 0.3) { let ok = true; for (let v = -hv; v <= v1 + 0.01; v += (v1 + hv) / 9) if (!open(s * (u + 0.3), v)) ok = false; if (!ok) break; }
      return u - hu < 0.8 ? hu : u - 0.1;
    };
    // The drive goes on the side with room for it; the other side is a narrow way round the back.
    let lead: 1 | -1 = 1, wide = reach(1, 4.3), other = reach(-1, 4.3);
    if (other > wide + 0.4) { lead = -1; [wide, other] = [other, wide]; }
    other = Math.min(other, hu + 1.3 + rand() * 1.4);
    const u0 = lead > 0 ? -other : -wide, u1 = lead > 0 ? wide : other;
    let v0 = -hv;
    for (; v0 > -hv - m.depth; v0 -= 0.4) {
      let ok = true, drop = 0;
      for (let u = u0; u <= u1 + 0.01; u += (u1 - u0) / 8) { if (!open(u, v0 - 0.4)) ok = false; const p = at(u, v0 - 0.4); drop = Math.max(drop, Math.abs(land(p.x, p.z) - y)); }
      if (!ok || drop > 4.4) break;
    }
    const depth = -hv - v0;
    // Where the narrow side is too tight to walk down, the drive has to stay open as the way round the back.
    const tight = other - hu < 1.4;
    plots.add(solid(at((u0 + u1) / 2, (v0 + v1) / 2).x, at((u0 + u1) / 2, (v0 + v1) / 2).z, (u1 - u0) / 2, (v1 - v0) / 2, ry));
    const g: Garden = { road: home.road, o, y, h2: hv, u0, u1, v0, v1, round: Math.max(wide, other) - hu > 1.3, things: [], deck: false };
    out.push(g);

    // ---- laying things along the ground -------------------------------------------------------------
    /** Lay pieces end to end from one point to another, each following the fall of the land. */
    const run = (name: string, l: number, a: [number, number], b: [number, number], block = 0) => {
      const du = b[0] - a[0], dv = b[1] - a[1], long = Math.hypot(du, dv); if (long < l * 0.35) return;
      const parts = Math.max(1, Math.round(long / l)), p0 = at(a[0], a[1]), p1 = at(b[0], b[1]), dx = (p1.x - p0.x) / long, dz = (p1.z - p0.z) / long, turn = Math.atan2(-dz, dx), step = long / parts;
      for (let i = 0; i < parts; i++) {
        const q0 = i * step, q1 = q0 + step, ya = land(p0.x + dx * q0, p0.z + dz * q0), yb = land(p0.x + dx * q1, p0.z + dz * q1), x = p0.x + dx * (q0 + step / 2), z = p0.z + dz * (q0 + step / 2);
        flock.lay(name, x, (ya + yb) / 2, z, turn, step / l, 1, (yb - ya) / step);
      }
      if (block) solids.add(low(solid((p0.x + p1.x) / 2, (p0.z + p1.z) / 2, long / 2, block, turn)));
    };
    const surface = (kind: PathKind, a: [number, number], b: [number, number]) => {
      const { l, w: across } = PATHS[kind], du = b[0] - a[0], dv = b[1] - a[1], long = Math.hypot(du, dv), parts = Math.max(1, Math.round(long / l)), p0 = at(a[0], a[1]), p1 = at(b[0], b[1]), dx = (p1.x - p0.x) / long, dz = (p1.z - p0.z) / long, turn = Math.atan2(-dz, dx), step = long / parts;
      for (let i = 0; i < parts; i++) {
        const x = p0.x + dx * (i + 0.5) * step, z = p0.z + dz * (i + 0.5) * step, e = step * 0.5, k = across * 0.42;
        const ahead = land(x + dx * e, z + dz * e), behind = land(x - dx * e, z - dz * e), right = land(x - dz * k, z + dx * k), left = land(x + dz * k, z - dx * k);
        flock.lay('path-' + kind, x, Math.max(land(x, z), (ahead + behind) / 2, (left + right) / 2) + 0.01, z, turn, step / l, 1, (ahead - behind) / step, (right - left) / (2 * k));
      }
    };
    const fence = (kind: FenceKind, a: [number, number], b: [number, number]) => run(kind === 'hedge' ? 'hedge' : 'fence-' + kind, FENCES[kind].l, a, b, FENCES[kind].thick);
    const taken: Solid[] = [], here = (u: number, v: number, a: number, b: number) => solid(u, v, a, b);
    const keep = (u: number, v: number, a: number, b: number) => { const s = here(u, v, a, b); taken.push(s); return s; };
    const vacant = (u: number, v: number, a: number, b: number, gap = 0.2) => u - a > u0 + 0.15 && u + a < u1 - 0.15 && v - b > v0 + 0.25 && v + b < v1 - 0.15 && !overlap(here(u, v, a, b), here(0, 0, hu + 0.15, hv + 0.15), 0.1) && !taken.some(q => overlap(here(u, v, a, b), q, gap));
    const levels = (u: number, v: number, a: number, b: number) => { let lo = Infinity, hi = -Infinity; for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { const p = at(u + i * a, v + j * b), q = land(p.x, p.z); lo = Math.min(lo, q); hi = Math.max(hi, q); } return { lo, hi }; };

    // ---- the way in ---------------------------------------------------------------------------------
    const door = Math.max(u0 + 1.2, Math.min(u1 - 1.2, doorway(h).x));
    let tread = hv + 0.7;
    // Steps down from the door where the house stands above its garden.
    for (let top = y - 0.16; top > land(at(door, tread + 0.15).x, at(door, tread + 0.15).z) + 0.07 && tread < v1 - 0.4; top -= 0.165, tread += 0.31) { const p = at(door, tread + 0.16); flock.lay('tread', p.x, top, p.z, ry - Math.PI / 2, 1, 1); }
    // The bottom step is left open where the front garden is short, so there is always standing room inside the gate.
    const foot = Math.min(tread, v1 - 1.2); home.o.porch = { end: tread, step: tread > hv + 0.9 && foot > hv + 0.3 ? solids.add(solid(at(door, (hv + foot) / 2).x, at(door, (hv + foot) / 2).z, 0.62, (foot - hv) / 2, ry)) : undefined };
    const way = pick(m.path), gate = at(door, v1);
    if (v1 - tread > 0.5) surface(way, [door, tread], [door, v1 + 0.25]);
    keep(door, (tread + v1) / 2, 0.75, (v1 - hv) / 2);
    const leaf = pick(m.gate);
    flock.add(leaf, gate.x, land(gate.x, gate.z), gate.z, ry);
    for (const s of [-1, 1]) solids.add(solid(at(door + s * 0.82, v1).x, at(door + s * 0.82, v1).z, 0.14, 0.12, ry));
    const outside = at(door, v1 + 0.7), within = at(door, Math.min(v1 - 0.75, tread + 0.45));
    g.gate = { x: outside.x, z: outside.z, ix: within.x, iz: within.z };

    // ---- the drive ----------------------------------------------------------------------------------
    const room = wide - hu, mid = lead * (hu + room / 2 + 0.05);
    let driveEnd = 0, gap: [number, number] | undefined;
    const slope = Math.abs(land(at(mid, v1).x, at(mid, v1).z) - land(at(mid, 0).x, at(mid, 0).z)) / v1;
    if (room > 2.75 && slope < 0.24 && (rand() < 0.92 || flat)) {
      const kind = pick(m.drive), garage = room > 3.5 && !flat && !tight && rand() < 0.8 && levels(mid, hv - 4.4, 1.55, 2.6), k = Math.floor(rand() * 3);
      driveEnd = garage ? hv - 1.8 : hv - 3.8;
      if (garage && garage.hi - garage.lo < 1.6) {
        const c = at(mid, hv - 4.4), s = solid(c.x, c.z, 1.6, 2.68, ry, true), sill = land(at(mid, hv - 1.7).x, at(mid, hv - 1.7).z) + 0.03;
        flock.add('garage' + k, c.x, sill, c.z, ry); solids.add(s); keep(mid, hv - 4.4, 1.7, 2.8); g.garage = s;
      }
      surface(kind, [mid, driveEnd], [mid, v1 + 0.28]);
      keep(mid, (driveEnd + v1) / 2, 1.35, (v1 - driveEnd) / 2);
      g.drive = solid(at(mid, (driveEnd + v1) / 2).x, at(mid, (driveEnd + v1) / 2).z, 1.25, (v1 - driveEnd) / 2, ry);
      gap = [mid - 1.38, mid + 1.38];
      if (v1 - driveEnd > 4.6 && !tight && rand() < 0.62) {
        // Nose in or nose out, as people do.
        const v = driveEnd + 2.5 + rand() * (v1 - driveEnd - 4.7), c = at(mid, v), away = rand() < 0.5 ? 0 : Math.PI, f = (a: number) => land(at(mid, v + a).x, at(mid, v + a).z), e = (a: number) => land(at(mid + a, v).x, at(mid + a, v).z);
        const pitch = (f(1.4) - f(-1.4)) / 2.8, roll = (e(0.8) - e(-0.8)) / 1.6, dir = away ? -1 : 1, s = solid(c.x, c.z, 0.95, 2.05, ry);
        const k = Math.floor(rand() * CAR_KINDS); flock.lay('parked' + k, c.x, (f(1.4) + f(-1.4)) / 2 + 0.05, c.z, ry + away, 1, 1, roll * dir, pitch * dir); solids.add(s); g.car = s; g.parked = k; g.facing = ry + away; g.under = flock.placed('parked' + k).clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.02, 0));
      }
    }

    // ---- fences -------------------------------------------------------------------------------------
    const front = pick(m.front), side = pick(m.side), rear = rand() < 0.5 ? side : pick(m.side);
    const holes = [[door - 0.96, door + 0.96] as [number, number], ...(gap ? [gap] : [])].sort((a, b) => a[0] - b[0]);
    let from = u0;
    for (const [a, b] of [...holes, [u1, u1] as [number, number]]) { if (a - from > 0.5) fence(front, [from, v1], [a, v1]); from = Math.max(from, b); }
    const lane = (u: number, room: number) => room > 0.7 && fence(side === 'boards' ? pick(['hedge', side] as FenceKind[]) : side, [u, v0], [u, v1 - (front === 'hedge' ? 0.5 : 0.1)]);
    lane(u0, -u0 - hu); lane(u1, u1 - hu);
    if (depth > 1.4) { fence(rear, [u0, v0], [u1, v0]); for (const [u, r] of [[u0, -u0 - hu], [u1, u1 - hu]]) if (r <= 0.7) fence(side, [u, v0], [u, -hv - 0.1]); }

    // ---- behind the house ---------------------------------------------------------------------------
    const behind = at(0, -hv - 2), below = y - land(behind.x, behind.z);
    if (below > 0.9 && depth > 3 && h.w > 6.6) {
      // The land falls away: a deck on posts, level with the back door.
      flock.add('deck', at(0, -hv).x, y + 0.06, at(0, -hv).z, ry); g.deck = true; keep(0, -hv - 1.3, 2.4, 1.35);
      const d = at(0, -hv - 1.25); solids.add(solid(d.x, d.z, 2.3, 1.25, ry));
      if (rand() < 0.75) { const s = at(-1.1, -hv - 1.5); w.places.push({ x: s.x, y: y + 0.06, z: s.z, ry: ry + Math.PI + 0.5, doing: 'sit', raised: true }); }
    }
    // A bank across the garden is held by a low wall with flowers along the top.
    const lift = land(at(0, v0 + 0.3).x, at(0, v0 + 0.3).z) - land(at(0, -hv - 0.6).x, at(0, -hv - 0.6).z);
    if (Math.abs(lift) > 1.1 && depth > 5.5 && !g.deck) {
      const v = -hv - depth * 0.52, a = u0 + 0.3, b = u1 - 1.6;
      run('fence-drystone', 1.8, [a, v], [b, v], 0.24); keep((a + b) / 2, v, (b - a) / 2, 0.35);
      for (let u = a + 0.5; u < b; u += 1.3) { const p = at(u, v + (lift > 0 ? -0.6 : 0.6)); flock.add('drift-garden', p.x, land(p.x, p.z), p.z, rand() * 6, 0.7 + rand() * 0.3); }
    }
    // Leave the corners clear, so the way round the side always comes out into the garden.
    for (const e of [-1, 1]) keep(e * (hu + 0.55), -hv - 0.55, 0.7, 0.6);
    const turn = turns[key] = (turns[key] ?? 0) + 1, want = depth > 6 ? (rand() < 0.7 ? 2 : 3) : depth > 3.2 ? 1 : 0;
    for (let k = 0, tried = 0; g.things.length < want && tried < m.yard.length; tried++, k++) {
      const name = m.yard[(turn * 3 + k) % m.yard.length], f: Feature = FEATURES[name], spin = rand() < 0.25 && f.hw < depth / 2 - 0.4 ? 1 : 0, a = spin ? f.hd : f.hw, b = spin ? f.hw : f.hd;
      let placed = false;
      for (let q = 0; q < 26 && !placed; q++) {
        const u = u0 + 0.3 + a + rand() * Math.max(0, u1 - u0 - 0.6 - 2 * a), v = v0 + 0.4 + b + rand() * Math.max(0, depth - 0.7 - 2 * b);
        if (!vacant(u, v, a, b)) continue;
        const { lo, hi } = levels(u, v, a, b); if (hi - lo > f.fall || hi - y > 2.2) continue;
        const face = ry + (spin ? (u > 0 ? -1 : 1) * Math.PI / 2 : 0), base = f.deck ? hi + 0.1 : (lo + hi) / 2, c = at(u, v), cs = Math.cos(face), sn = Math.sin(face), to = (a: number, b: number) => ({ x: c.x + a * cs + b * sn, z: c.z - a * sn + b * cs });
        flock.add('yard-' + name, c.x, base, c.z, face);
        for (const [x, z, p, r] of f.solid && !f.deck ? f.solid : [[0, 0, f.hw - 0.05, f.hd - 0.05]]) { const e = to(x, z); solids.add(solid(e.x, e.z, p, r, face)); }
        if (f.light) { const e = to(f.light[0], f.light[2]); night.fixture(e.x, base + f.light[1], e.z, 0.35, 0xffc885, 4.4, 0.7); }
        // Someone is usually out here, though never everybody at once.
        for (const r of f.roles ?? []) if (rand() < 0.62) { const e = to(r.u, r.v); w.places.push({ x: e.x, y: base + (r.y ?? 0), z: e.z, ry: face + r.ry, doing: r.doing, seat: r.seat, recline: r.recline, deed: r.deed, at: r.at, raised: true }); }
        keep(u, v, a, b); g.things.push(name); placed = true;
      }
    }

    // ---- planting and the small things ----------------------------------------------------------------
    const put = (kind: string, u: number, v: number, r: number, scale = 1, block = 0, spin = rand() * 6) => {
      if (!vacant(u, v, r, r, 0.05)) return false;
      const p = at(u, v); flock.add(kind, p.x, land(p.x, p.z) - (block > 0.15 ? 0.05 : 0), p.z, spin, scale); if (block) solids.add(solid(p.x, p.z, block, block)); keep(u, v, r, r); return true;
    };
    for (let i = 0; i < 6; i++) { const u = u0 + 0.6 + (i + rand() * 0.6) * (u1 - u0 - 1.2) / 6; put('drift-garden', u, i % 2 ? hv + 0.5 : v1 - 0.55, 0.3, 0.6 + rand() * 0.4); }
    if (!put('letterbox', door + (door > 0 ? -1.35 : 1.35), v1 - 0.32, 0.12, 1, 0.12, ry)) put('letterbox', door + (door > 0 ? 1.35 : -1.35), v1 - 0.32, 0.12, 1, 0.12, ry);
    const lawn = () => [u0 + 0.9 + rand() * (u1 - u0 - 1.8), hv + 1 + rand() * Math.max(0, v1 - hv - 2)] as const;
    if (v1 - hv > 2.6) for (let q = 0, done = false; q < 7 && !done; q++) { const [u, v] = lawn(), what = [key === 'orchard' ? 'apple' : 'blossom', 'birdbath', 'barrow', 'bush'][(turn + (q >> 2)) % 4]; done = put(what, u, v, what === 'apple' || what === 'blossom' ? 0.8 : 0.45, what === 'blossom' ? 0.8 : 1, 0.2); }
    const trees = depth > 4 ? 1 + Math.floor(rand() * (key === 'orchard' ? 3 : 2)) : 0;
    for (let i = 0, q = 0; i < trees && q < 14; q++) if (put(key === 'orchard' || rand() < 0.3 ? 'apple' : rand() < 0.35 ? 'blossom' : 'oak' + Math.floor(rand() * 4), u0 + 1 + rand() * (u1 - u0 - 2), v0 + 0.9 + rand() * (depth - 1.6), 0.7, 0.85 + rand() * 0.3, 0.2)) i++;
    for (let i = 0; i < 4 && depth > 2; i++) put(rand() < 0.5 ? 'bush' : 'drift-garden', u0 + 0.6 + rand() * (u1 - u0 - 1.2), v0 + 0.6 + rand() * 0.5, 0.35, 0.6 + rand() * 0.35);
    // Neighbours talk at the gate; others see to the beds by the door. Only where there is room to stand.
    const free = (p: { x: number; z: number }) => !solids.near(p.x, p.z, 0.6).some(o => pushOut({ x: p.x, z: p.z }, 0.3, o));
    const chat = rand() < 0.3 && [0, 0.5, -0.5].map(d => [at(door + 0.25 + d, v1 + 0.55), at(door - 0.2 + d, v1 - 0.75)]).find(q => q.every(free));
    if (chat) { const [a, b] = chat; w.places.push({ x: a.x, y: land(a.x, a.z), z: a.z, ry: ry + Math.PI, doing: 'talk' }, { x: b.x, y: land(b.x, b.z), z: b.z, ry, doing: 'talk' }); }
    else if (rand() < 0.4 && v1 - hv > 2.4) { const p = [1.7, 2.1, 1.3].map(d => at(door + (door > 0 ? -d : d), hv + 1.3)).find(free); if (p) w.places.push({ x: p.x, y: land(p.x, p.z), z: p.z, ry: ry + Math.PI, doing: 'water' }); }
  }
  const stood = out.filter(g => g.under), dark = stood.length ? underParked(stood.map(g => g.under!)) : undefined;
  stood.forEach((g, i) => { g.unshade = () => { dark!.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); dark!.instanceMatrix.needsUpdate = true; }; });
  // Next door's tree may have been planted since: whoever waters there takes a step aside.
  for (const p of w.places) if (p.doing === 'water') { let i = 0; while (i++ < 3 && solids.push(p, 0.42)); p.y = land(p.x, p.z); }
  return { gardens: out, plots, dark };
}

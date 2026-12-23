// District plan: x = east, z = south, metres. Everything else (collision, facades,
// light occlusion, crowd routes) derives from these rectangles.
export const WALK = [
  { id: 'row',    x0: -6,  z0: 10,   x1: 6,   z1: 56 },    // Tallow Row, the market street
  { id: 'court',  x0: -16, z0: -18,  x1: 16,  z1: 10 },    // Lamp Court
  { id: 'quay',   x0: -30, z0: -14,  x1: -16, z1: 6 },     // Slackwater Quay
  { id: 'stair',  x0: -5,  z0: -26,  x1: 5,   z1: -18 },   // Bellstair
  { id: 'terr',   x0: -12, z0: -44,  x1: 12,  z1: -26 },   // upper terrace
  { id: 'laneN',  x0: 16,  z0: -6,   x1: 36,  z1: -1.5 },  // Needle Lane, three legs
  { id: 'laneE',  x0: 31.5, z0: -6,  x1: 36,  z1: 30 },
  { id: 'laneS',  x0: 6,   z0: 25.5, x1: 36,  z1: 30 },
  // west loop: quay, towpath arch, landing, Heron Bridge, Halfmoon Garden, Dyer's Arch, Tallow Row
  { id: 'tow',    x0: -29.5, z0: 6,    x1: -27, z1: 13, own: true },
  { id: 'landing', x0: -30,  z0: 13,   x1: -16, z1: 14.5, own: true },
  { id: 'bridge', x0: -29.5, z0: 14.5, x1: -27, z1: 19.5, own: true },
  { id: 'garden', x0: -30,   z0: 19.5, x1: -13, z1: 40, own: true },
  { id: 'cutW',   x0: -13,   z0: 19.5, x1: -6,  z1: 22.5, own: true },
  // east loop: Tallow Row, Cooper's Cut, Weighhouse Market, Ropewalk, Needle Lane
  { id: 'cutE',   x0: 6,     z0: 31.5, x1: 15,  z1: 34.5, own: true },
  { id: 'cutE2',  x0: 13,    z0: 34.5, x1: 15,  z1: 37, own: true },
  { id: 'cutS',   x0: 19.5,  z0: 30,   x1: 22,  z1: 37, own: true },
  { id: 'hall',   x0: 13,    z0: 37,   x1: 31,  z1: 55, own: true },
];
export const CANAL = { x0: -30, z0: 14.5, x1: -16, z1: 19.5 };
export const BRIDGE = { x0: -29.5, x1: -27, z: 17, half: 4.2, rise: 1.1 };
export const TERRACE_Y = 3;
export const STEPS = 18;

/** Three districts that cannot see into each other except through their gateways. */
export function zoneOf(x, z) { return x >= 12.5 && z >= 36.5 ? 'hall' : x <= -13 && z >= 13 ? 'garden' : 'main'; }
export function placeName(x, z) {
  if (x >= 13 && z >= 37) return 'Weighhouse Market';
  if (z > 30 && x > 15.5) return 'The Ropewalk';
  if (z > 31 && x > 6) return 'Cooper’s Cut';
  if (z > 6 && x < -26.5 && z < 12.8) return 'Slackwater Towpath';
  if (x < -13 && z > 12.5 && z < 21.2 && (x < -26.5 || z < 15)) return 'Heron Bridge';
  if (x < -13 && z > 19) return 'Halfmoon Garden';
  if (x < -6 && z > 19) return 'Dyer’s Arch';
  if (z < -26) return 'Bellstair Terrace';
  if (z < -18) return 'The Bellstair';
  if (x < -16) return 'Slackwater Quay';
  if (x > 16 || (x > 6 && z > 12)) return 'Needle Lane';
  if (z > 10) return 'Tallow Row';
  return 'Lamp Court';
}

export function heightAt(x, z) {
  if (z >= -18) { const d = Math.abs(z - BRIDGE.z) / BRIDGE.half; return d < 1 && x >= BRIDGE.x0 - 0.01 && x <= BRIDGE.x1 + 0.01 ? BRIDGE.rise * 0.5 * (1 + Math.cos(Math.PI * d)) : 0; }
  if (z <= -26) return TERRACE_Y;
  return ((-18 - z) / 8) * TERRACE_Y;
}

/** The surface a sole meets: real treads on the Bellstair, the same as heightAt elsewhere. */
export function floorAt(x, z) {
  if (z < -18 && z > -26) return Math.min(STEPS, Math.floor((-18 - z) / 8 * STEPS) + 1) * TERRACE_Y / STEPS;
  return heightAt(x, z);
}

// ---- walk grid ------------------------------------------------------------
export const CELL = 0.5, GX0 = -44, GZ0 = -60, GW = 192, GH = 256;
export const open = new Uint8Array(GW * GH);
for (const r of WALK) {
  for (let z = r.z0; z < r.z1; z += CELL) for (let x = r.x0; x < r.x1; x += CELL)
    open[((z - GZ0) / CELL | 0) * GW + ((x - GX0) / CELL | 0)] = 1;
}
export function isOpen(x, z) {
  const i = Math.floor((x - GX0) / CELL), j = Math.floor((z - GZ0) / CELL);
  return i >= 0 && j >= 0 && i < GW && j < GH && open[j * GW + i] === 1;
}
// open water is not walkable but does not block light
export function isWater(x, z) { return (x < -30 && z > -30 && z < 44) || (x < CANAL.x1 && x > CANAL.x0 && z > CANAL.z0 && z < CANAL.z1); }
export function blocksLight(x, z) { return !isOpen(x, z) && !isWater(x, z); }

// ---- colliders ------------------------------------------------------------
// {x0,z0,x1,z1,y0,y1, body: stops people, cam: stops the camera}
export const colliders = [];
const HASH = 4, hash = new Map();
const key = (i, j) => i * 4096 + j;
export function addCollider(c) {
  const o = { y0: -5, y1: 50, body: true, cam: true, ...c };
  colliders.push(o);
  for (let i = Math.floor(o.x0 / HASH); i <= Math.floor(o.x1 / HASH); i++)
    for (let j = Math.floor(o.z0 / HASH); j <= Math.floor(o.z1 / HASH); j++) {
      const k = key(i + 100, j + 100);
      if (!hash.has(k)) hash.set(k, []);
      hash.get(k).push(o);
    }
  return o;
}
// Solid mass = everything not walkable, greedily merged into boxes near the walkable edge.
{
  const solid = new Uint8Array(GW * GH);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) solid[j * GW + i] = open[j * GW + i] ? 0 : isWater(GX0 + (i + 0.5) * CELL, GZ0 + (j + 0.5) * CELL) ? 2 : 1;
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    const kind = solid[j * GW + i]; if (!kind) continue;
    let w = 1; while (i + w < GW && solid[j * GW + i + w] === kind) w++;
    let h = 1;
    outer: while (j + h < GH) { for (let k = 0; k < w; k++) if (solid[(j + h) * GW + i + k] !== kind) break outer; h++; }
    for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) solid[(j + b) * GW + i + a] = 0;
    const x0 = GX0 + i * CELL, z0 = GZ0 + j * CELL, x1 = x0 + w * CELL, z1 = z0 + h * CELL;
    if (kind === 2) { addCollider({ x0, z0, x1, z1, cam: false }); continue; }   // water: camera may drift over it
    addCollider({ x0, z0, x1, z1 });
  }
}
const _near = [], _seen = new Set();
function gather(x0, z0, x1, z1) {
  _near.length = 0; _seen.clear();
  for (let i = Math.floor(x0 / HASH); i <= Math.floor(x1 / HASH); i++)
    for (let j = Math.floor(z0 / HASH); j <= Math.floor(z1 / HASH); j++) {
      const l = hash.get(key(i + 100, j + 100));
      if (l) for (const c of l) if (!_seen.has(c)) { _seen.add(c); _near.push(c); }
    }
  return _near;
}
/** Push a circle out of all solid bodies. Mutates p, returns true when it touched something. */
export function resolve(p, r) {
  let hit = false;
  for (let it = 0; it < 3; it++) {
    let moved = false;
    for (const c of gather(p.x - r, p.z - r, p.x + r, p.z + r)) {
      if (!c.body) continue;
      const nx = Math.max(c.x0, Math.min(p.x, c.x1)), nz = Math.max(c.z0, Math.min(p.z, c.z1));
      let dx = p.x - nx, dz = p.z - nz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 > 1e-9) { const d = Math.sqrt(d2), k = (r - d) / d; p.x += dx * k; p.z += dz * k; }
      else { // centre is inside: leave by the shallowest side
        const a = p.x - c.x0, b = c.x1 - p.x, e = p.z - c.z0, f = c.z1 - p.z, m = Math.min(a, b, e, f);
        if (m === a) p.x = c.x0 - r; else if (m === b) p.x = c.x1 + r; else if (m === e) p.z = c.z0 - r; else p.z = c.z1 + r;
      }
      moved = hit = true;
    }
    if (!moved) break;
  }
  return hit;
}
/** Distance along a unit ray to the first camera blocker, each box grown by pad. */
export function castCamera(ox, oy, oz, dx, dy, dz, max, pad) {
  let best = max;
  const ex = ox + dx * max, ez = oz + dz * max;
  for (const c of gather(Math.min(ox, ex) - pad, Math.min(oz, ez) - pad, Math.max(ox, ex) + pad, Math.max(oz, ez) + pad)) {
    if (!c.cam) continue;
    // starting inside the padding (hugging a wall): fall back to the bare box
    const inside = ox > c.x0 - pad && ox < c.x1 + pad && oz > c.z0 - pad && oz < c.z1 + pad && oy > c.y0 - pad && oy < c.y1 + pad, g = inside ? 0.04 : pad;
    let t0 = 0, t1 = best;
    const slab = (o, d, lo, hi) => {
      if (Math.abs(d) < 1e-7) { if (o < lo || o > hi) t1 = -1; return; }
      let a = (lo - o) / d, b = (hi - o) / d; if (a > b) [a, b] = [b, a];
      if (a > t0) t0 = a; if (b < t1) t1 = b;
    };
    slab(ox, dx, c.x0 - g, c.x1 + g); slab(oy, dy, c.y0 - g, c.y1 + g); slab(oz, dz, c.z0 - g, c.z1 + g);
    if (t0 <= t1 && t0 < best && t0 > 0) best = t0;
  }
  // stairs and terrace floor
  for (let i = 1; i <= 12; i++) {
    const t = best * i / 12;
    if (oy + dy * t < heightAt(ox + dx * t, oz + dz * t) + pad) { best = best * (i - 1) / 12; break; }
  }
  return best;
}

// ---- frontages: wall lines that receive building facades --------------------
// a -> b runs left to right as seen from the street; n points into the street.
const F = (ax, az, bx, bz, y, kind) => ({ ax, az, bx, bz, y, kind });
export const FRONTAGES = [
  F(-6, 56, -6, 10, 0, 'market'), F(6, 10, 6, 25.5, 0, 'market'), F(6, 30, 6, 56, 0, 'market'),
  F(6, 56, -6, 56, 0, 'gate'),
  F(-6, 10, -16, 10, 0, 'court'), F(16, 10, 6, 10, 0, 'court'),
  F(16, -18, 16, -6, 0, 'court'), F(16, -1.5, 16, 10, 0, 'court'),
  F(-16, -18, -5, -18, 0, 'court'), F(5, -18, 16, -18, 0, 'court'),
  F(-16, 10, -16, 6, 0, 'narrow'), F(-16, -14, -16, -18, 0, 'narrow'),
  F(-30, -14, -16, -14, 0, 'quay'), F(-16, 6, -30, 6, 0, 'quay'),
  F(16, -6, 36, -6, 0, 'lane'), F(31.5, -1.5, 16, -1.5, 0, 'lane'),
  F(36, -6, 36, 30, 0, 'lane'), F(31.5, 25.5, 31.5, -1.5, 0, 'lane'),
  F(6, 25.5, 31.5, 25.5, 0, 'lane'), F(36, 30, 6, 30, 0, 'lane'),
  F(-12, -26, -12, -44, 3, 'terr'), F(12, -44, 12, -26, 3, 'terr'),
  F(-5, -26, -12, -26, 3, 'terr'), F(12, -26, 5, -26, 3, 'terr'),
  F(-12, -44, -4.5, -44, 3, 'terr'), F(4.5, -44, 12, -44, 3, 'terr'),
];

export function rng(seed) {
  let s = seed >>> 0;
  const f = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.range = (a, b) => a + f() * (b - a);
  f.int = (a, b) => Math.floor(a + f() * (b - a + 1));
  f.pick = a => a[Math.floor(f() * a.length)];
  f.chance = p => f() < p;
  return f;
}

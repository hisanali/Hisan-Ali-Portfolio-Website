import type * as THREE from 'three';

/**
 * Two faces of different colours in one plane fight for the same dots, and shimmer as the camera moves.
 * Before a model is put together, every part that shares a plane with another is eased out by a few
 * millimetres. The whole side of the part moves, so nothing opens up behind it. Of two parts that lie
 * exactly level the smaller face comes out in front: it is the trim, and the larger one the wall.
 */
const NEAR = 0.0036, REACH = 0.012, WIDE = 0.06, SMALL = 0.0008;

interface Face { part: number; nx: number; ny: number; nz: number; d: number; px: number; pz: number; qx: number; qy: number; qz: number; area: number; tris: number[]; x0: number; x1: number; y0: number; y1: number; out: number }

/** The area two triangles share, both wound the same way round. */
const poly = new Float64Array(24), next = new Float64Array(24);
function shared(p: number[], i: number, q: number[], j: number) {
  let n = 3; for (let k = 0; k < 6; k++) poly[k] = p[i + k];
  for (let e = 0; e < 3; e++) {
    const ax = q[j + e * 2], ay = q[j + e * 2 + 1], f = (e + 1) % 3 * 2, bx = q[j + f] - ax, by = q[j + f + 1] - ay; let m = 0;
    for (let k = 0; k < n; k++) {
      const l = (k + 1) % n, cx = poly[k * 2], cy = poly[k * 2 + 1], dx = poly[l * 2], dy = poly[l * 2 + 1], c = bx * (cy - ay) - by * (cx - ax), d = bx * (dy - ay) - by * (dx - ax);
      if (c >= 0) { next[m * 2] = cx; next[m * 2 + 1] = cy; m++; }
      if ((c > 0 && d < 0) || (c < 0 && d > 0)) { const t = c / (c - d); next[m * 2] = cx + (dx - cx) * t; next[m * 2 + 1] = cy + (dy - cy) * t; m++; }
    }
    n = m; if (n < 3) return 0; for (let k = 0; k < n * 2; k++) poly[k] = next[k];
  }
  let s = 0; for (let k = 0; k < n; k++) { const l = (k + 1) % n; s += poly[k * 2] * poly[l * 2 + 1] - poly[k * 2 + 1] * poly[l * 2]; } return s / 2;
}

/** Whether two faces in one plane really cover each other, and not only touch along an edge. */
function covers(a: Face, b: Face) {
  if (a.x1 - b.x0 < 0.004 || b.x1 - a.x0 < 0.004 || a.y1 - b.y0 < 0.004 || b.y1 - a.y0 < 0.004) return false;
  let sum = 0; const enough = Math.min(0.001, Math.min(a.area, b.area) * 0.2);
  for (let i = 0; i < a.tris.length; i += 6) for (let j = 0; j < b.tris.length; j += 6) if ((sum += shared(a.tris, i, b.tris, j)) > enough) return true;
  return false;
}

/** The flat sides of one part, those big enough to be seen. Undersides are left alone: hardly anyone looks up at them. */
function sides(g: THREE.BufferGeometry, part: number) {
  const pos = g.getAttribute('position').array, ix = g.index!.array, own: Face[] = [];
  for (let i = 0; i < ix.length; i += 3) {
    const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3, ax = pos[a], ay = pos[a + 1], az = pos[a + 2];
    const ux = pos[b] - ax, uy = pos[b + 1] - ay, uz = pos[b + 2] - az, vx = pos[c] - ax, vy = pos[c + 1] - ay, vz = pos[c + 2] - az;
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.sqrt(nx * nx + ny * ny + nz * nz); if (l < SMALL * 2 || ny < -0.98 * l) continue;
    nx /= l; ny /= l; nz /= l; const d = nx * ax + ny * ay + nz * az; let f: Face | undefined;
    for (const o of own) if (Math.abs(o.d - d) < 0.0004 && o.nx * nx + o.ny * ny + o.nz * nz > 0.99998) { f = o; break; }
    if (!f) {
      // Two directions within the plane, chosen from the normal so that every face in it agrees.
      const flat = Math.abs(ny) > 0.7, hx = flat ? 1 : nz, hz = flat ? 0 : -nx, h = 1 / Math.sqrt(hx * hx + hz * hz), px = hx * h, pz = hz * h;
      f = { part, nx, ny, nz, d, px, pz, qx: ny * pz, qy: nz * px - nx * pz, qz: -ny * px, area: 0, tris: [], x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, out: 0 }; own.push(f);
    }
    f.area += l / 2;
    for (let k = 0; k < 3; k++) { const v = k === 0 ? a : k === 1 ? b : c, s = pos[v] * f.px + pos[v + 2] * f.pz, t = pos[v] * f.qx + pos[v + 1] * f.qy + pos[v + 2] * f.qz; f.tris.push(s, t); if (s < f.x0) f.x0 = s; if (s > f.x1) f.x1 = s; if (t < f.y0) f.y0 = t; if (t > f.y1) f.y1 = t; }
  }
  return own.filter(f => f.area > 0.002);
}

export function settle(parts: THREE.BufferGeometry[]) {
  if (parts.length < 2) return;
  // A car that was drawn with every gap in its place is left as it is.
  let faces = parts.map((p, i) => p.userData.still ? [] : sides(p, i));
  // Parts that only touched can overlap by a hair once one of them has moved, so look again.
  let moved: Set<number> | undefined;
  for (let round = 0; round < 3; round++) { moved = ease(parts, faces, moved); if (!moved.size) return; faces = faces.map((f, i) => moved!.has(i) ? sides(parts[i], i) : f); for (const f of faces.flat()) f.out = 0; }
}

/** The shelf a face belongs on: its direction and its distance from the middle, mixed into one whole number. Two shelves that share a number only cost a look. */
const shelf = (f: Face, at: number) => Math.imul((Math.round(f.nx * 40) + 41) * 6889 + (Math.round(f.ny * 40) + 41) * 83 + Math.round(f.nz * 40) + 41, 73856093) ^ Math.imul(at, 19349663);

/** Moves faces apart. After the first time only the shelves of those that `last` moved are looked at. */
function ease(parts: THREE.BufferGeometry[], faces: Face[][], last?: Set<number>) {
  const bins = new Map<number, Face[]>(), moved = new Set<number>(), want = last && new Set<number>();
  if (last && want) for (const i of last) for (const f of faces[i]) for (let o = -1; o <= 1; o++) want.add(shelf(f, Math.floor(f.d / WIDE) + o));
  for (const own of faces) for (const f of own) {
    const w = f.d / WIDE, at = Math.floor(w), two = w - at > 1 - REACH / WIDE;
    // A plane close under the next shelf is also put on it, so that neighbours always meet somewhere.
    for (let o = 0; o <= (two ? 1 : 0); o++) { const key = shelf(f, at + o); if (want && !want.has(key)) continue; const bin = bins.get(key); if (bin) bin.push(f); else bins.set(key, [f]); }
  }
  const meets = new Map<Face, Face[]>(); let any = false;
  for (const bin of bins.values()) {
    if (bin.length < 2 || (bin.length === 2 && bin[0].part === bin[1].part)) continue; bin.sort((a, b) => a.x0 - b.x0);
    for (let i = 0; i < bin.length; i++) for (let j = i + 1; j < bin.length && bin[j].x0 < bin[i].x1; j++) {
      const a = bin[i], b = bin[j]; if (a.part === b.part || a.y1 <= b.y0 || b.y1 <= a.y0 || Math.abs(a.d - b.d) > REACH || a.nx * b.nx + a.ny * b.ny + a.nz * b.nz < 0.9999 || same(parts[a.part], parts[b.part]) || meets.get(a)?.includes(b) || !covers(a, b)) continue;
      if (Math.abs(a.d - b.d) < NEAR) any = true;
      for (const [f, o] of [[a, b], [b, a]]) { const list = meets.get(f); if (list) list.push(o); else meets.set(f, [o]); }
    }
  }
  if (!any) return moved;
  // From the back to the front, each clear of those it covers.
  const order = [...meets.keys()].sort((a, b) => Math.abs(a.d - b.d) > 0.0003 ? a.d - b.d : b.area - a.area || a.part - b.part), done = new Set<Face>();
  for (const f of order) {
    let to = f.d; for (const o of meets.get(f)!.filter(o => done.has(o)).sort((a, b) => a.d + a.out - b.d - b.out)) if (to - o.d - o.out < NEAR) to = o.d + o.out + (Math.min(f.area, o.area) > 0.4 ? 0.007 : 0.004);
    f.out = to - f.d; done.add(f);
  }
  for (const f of order) {
    if (f.out < 0.0002) continue; const p = parts[f.part].getAttribute('position').array; moved.add(f.part);
    for (let i = 0; i < p.length; i += 3) if (Math.abs(p[i] * f.nx + p[i + 1] * f.ny + p[i + 2] * f.nz - f.d) < 0.0005) { p[i] += f.nx * f.out; p[i + 1] += f.ny * f.out; p[i + 2] += f.nz * f.out; }
  }
  return moved;
}

/** Plain parts of one colour look the same whichever wins. Finished parts have their own edges and grain, and do not. */
function same(a: THREE.BufferGeometry, b: THREE.BufferGeometry) {
  if (a.getAttribute('aPart') || b.getAttribute('aPart')) return false;
  const p = a.getAttribute('color')?.array, q = b.getAttribute('color')?.array; return !!p && !!q && Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) < 0.02;
}

// Grid navigation with A* and line-of-sight smoothing. Each business owns one grid
// that is rebuilt whenever equipment is added or the building expands.

export interface AABB { x0: number; z0: number; x1: number; z1: number }

const CELL = 0.5;
const SQRT2 = Math.SQRT2;

export class NavGrid {
  private cols: number;
  private rows: number;
  private blocked: Uint8Array;
  private g: Float32Array;
  private f: Float32Array;
  private from: Int32Array;
  private state: Uint8Array; // 0 = unseen, 1 = open, 2 = closed
  private heap: number[] = [];

  constructor(private x0: number, private z0: number, x1: number, z1: number) {
    this.cols = Math.ceil((x1 - x0) / CELL);
    this.rows = Math.ceil((z1 - z0) / CELL);
    const n = this.cols * this.rows;
    this.blocked = new Uint8Array(n);
    this.g = new Float32Array(n);
    this.f = new Float32Array(n);
    this.from = new Int32Array(n);
    this.state = new Uint8Array(n);
  }

  rebuild(obstacles: AABB[], pad = 0.3) {
    this.blocked.fill(0);
    for (const o of obstacles) {
      const c0 = Math.max(0, Math.floor((o.x0 - pad - this.x0) / CELL));
      const c1 = Math.min(this.cols - 1, Math.floor((o.x1 + pad - this.x0) / CELL));
      const r0 = Math.max(0, Math.floor((o.z0 - pad - this.z0) / CELL));
      const r1 = Math.min(this.rows - 1, Math.floor((o.z1 + pad - this.z0) / CELL));
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          // Only block cells whose centre is actually inside the padded box.
          const cx = this.x0 + (c + 0.5) * CELL;
          const cz = this.z0 + (r + 0.5) * CELL;
          if (cx > o.x0 - pad && cx < o.x1 + pad && cz > o.z0 - pad && cz < o.z1 + pad) this.blocked[r * this.cols + c] = 1;
        }
      }
    }
  }

  private cellOf(x: number, z: number): number {
    const c = Math.min(this.cols - 1, Math.max(0, Math.floor((x - this.x0) / CELL)));
    const r = Math.min(this.rows - 1, Math.max(0, Math.floor((z - this.z0) / CELL)));
    return r * this.cols + c;
  }

  /** Nearest walkable cell to a point (spiral search). */
  private nearestFree(cell: number): number {
    if (!this.blocked[cell]) return cell;
    const c0 = cell % this.cols;
    const r0 = Math.floor(cell / this.cols);
    for (let d = 1; d < 12; d++) {
      let best = -1;
      let bestDist = Infinity;
      for (let r = r0 - d; r <= r0 + d; r++) {
        for (let c = c0 - d; c <= c0 + d; c++) {
          if (r < 0 || c < 0 || r >= this.rows || c >= this.cols) continue;
          if (Math.max(Math.abs(r - r0), Math.abs(c - c0)) !== d) continue;
          const i = r * this.cols + c;
          if (this.blocked[i]) continue;
          const dist = (r - r0) * (r - r0) + (c - c0) * (c - c0);
          if (dist < bestDist) { bestDist = dist; best = i; }
        }
      }
      if (best >= 0) return best;
    }
    return cell;
  }

  private walkable(x: number, z: number): boolean {
    if (x < this.x0 || z < this.z0) return false;
    const c = Math.floor((x - this.x0) / CELL);
    const r = Math.floor((z - this.z0) / CELL);
    if (c >= this.cols || r >= this.rows) return false;
    return !this.blocked[r * this.cols + c];
  }

  private clear(ax: number, az: number, bx: number, bz: number): boolean {
    const dist = Math.hypot(bx - ax, bz - az);
    const steps = Math.ceil(dist / (CELL * 0.45));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (!this.walkable(ax + (bx - ax) * t, az + (bz - az) * t)) return false;
    }
    return true;
  }

  private push(i: number) {
    const h = this.heap;
    h.push(i);
    let k = h.length - 1;
    while (k > 0) {
      const p = (k - 1) >> 1;
      if (this.f[h[p]] <= this.f[h[k]]) break;
      [h[p], h[k]] = [h[k], h[p]];
      k = p;
    }
  }

  private pop(): number {
    const h = this.heap;
    const top = h[0];
    const last = h.pop()!;
    if (h.length > 0) {
      h[0] = last;
      let k = 0;
      for (;;) {
        const l = k * 2 + 1;
        const r = l + 1;
        let m = k;
        if (l < h.length && this.f[h[l]] < this.f[h[m]]) m = l;
        if (r < h.length && this.f[h[r]] < this.f[h[m]]) m = r;
        if (m === k) break;
        [h[m], h[k]] = [h[k], h[m]];
        k = m;
      }
    }
    return top;
  }

  /** Returns waypoints from (ax, az) to (bx, bz), ending exactly at the goal. */
  findPath(ax: number, az: number, bx: number, bz: number): number[] {
    const start = this.nearestFree(this.cellOf(ax, az));
    const goal = this.nearestFree(this.cellOf(bx, bz));
    if (start === goal) return [bx, bz];
    const cols = this.cols;
    const gc = goal % cols;
    const gr = Math.floor(goal / cols);
    this.state.fill(0);
    this.heap.length = 0;
    this.g[start] = 0;
    this.f[start] = 0;
    this.from[start] = -1;
    this.state[start] = 1;
    this.push(start);
    let found = false;
    while (this.heap.length > 0) {
      const cur = this.pop();
      if (cur === goal) { found = true; break; }
      if (this.state[cur] === 2) continue;
      this.state[cur] = 2;
      const c = cur % cols;
      const r = Math.floor(cur / cols);
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr < 0 || nc < 0 || nr >= this.rows || nc >= cols) continue;
          const ni = nr * cols + nc;
          if (this.blocked[ni] || this.state[ni] === 2) continue;
          // No cutting corners around obstacles.
          if (dr !== 0 && dc !== 0 && (this.blocked[r * cols + nc] || this.blocked[nr * cols + c])) continue;
          const ng = this.g[cur] + (dr !== 0 && dc !== 0 ? SQRT2 : 1);
          if (this.state[ni] === 1 && ng >= this.g[ni]) continue;
          this.g[ni] = ng;
          const hx = Math.abs(nc - gc);
          const hz = Math.abs(nr - gr);
          this.f[ni] = ng + Math.max(hx, hz) + (SQRT2 - 1) * Math.min(hx, hz);
          this.from[ni] = cur;
          this.state[ni] = 1;
          this.push(ni);
        }
      }
    }
    if (!found) return [bx, bz];

    const cells: number[] = [];
    for (let i = goal; i !== -1; i = this.from[i]) cells.push(i);
    cells.reverse();
    const pts: number[] = [ax, az];
    for (let i = 1; i < cells.length - 1; i++) {
      pts.push(this.x0 + ((cells[i] % cols) + 0.5) * CELL, this.z0 + (Math.floor(cells[i] / cols) + 0.5) * CELL);
    }
    pts.push(bx, bz);

    // String pulling: drop waypoints that can be skipped in a straight line.
    const out: number[] = [];
    let i = 0;
    const n = pts.length / 2;
    while (i < n - 1) {
      let j = n - 1;
      while (j > i + 1 && !this.clear(pts[i * 2], pts[i * 2 + 1], pts[j * 2], pts[j * 2 + 1])) j--;
      out.push(pts[j * 2], pts[j * 2 + 1]);
      i = j;
    }
    return out;
  }
}

/** Push a circle out of a set of boxes (player collision). Returns true if it moved. */
export function resolveCircle(pos: { x: number; z: number }, radius: number, boxes: AABB[]): boolean {
  let hit = false;
  for (let pass = 0; pass < 2; pass++) {
    for (const b of boxes) {
      const nx = Math.max(b.x0, Math.min(pos.x, b.x1));
      const nz = Math.max(b.z0, Math.min(pos.z, b.z1));
      const dx = pos.x - nx;
      const dz = pos.z - nz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= radius * radius) continue;
      hit = true;
      if (d2 > 1e-8) {
        const d = Math.sqrt(d2);
        pos.x = nx + (dx / d) * radius;
        pos.z = nz + (dz / d) * radius;
      } else {
        // Centre is inside the box: leave through the nearest face.
        const l = pos.x - b.x0;
        const r = b.x1 - pos.x;
        const t = pos.z - b.z0;
        const bt = b.z1 - pos.z;
        const m = Math.min(l, r, t, bt);
        if (m === l) pos.x = b.x0 - radius;
        else if (m === r) pos.x = b.x1 + radius;
        else if (m === t) pos.z = b.z0 - radius;
        else pos.z = b.z1 + radius;
      }
    }
  }
  return hit;
}

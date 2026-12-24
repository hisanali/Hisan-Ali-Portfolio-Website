// Keeps the last few seconds of every bone and the ball, so any moment can be shown again from another camera.
import { POSE } from './squad.js';
export class Recorder {
  constructor(n, sec = 12, rate = 30) { this.n = n; this.rate = rate; this.len = sec * rate; this.size = n * POSE + 7; this.buf = new Float32Array(this.size * this.len); this.cuts = new Uint8Array(this.len); this.clear(); }
  clear() { this.head = 0; this.count = 0; this.acc = 0; this.cut = false; }
  get seconds() { return Math.max(0, this.count - 1) / this.rate; }
  push(dt, bodies, ball, cut) { if (cut) this.cut = true; this.acc += dt; if (this.acc < 1 / this.rate) return; this.acc %= 1 / this.rate; const o = this.head * this.size; this.buf.set(bodies, o); this.buf.set(ball, o + this.n * POSE); this.cuts[this.head] = this.cut ? 1 : 0; this.cut = false; this.head = (this.head + 1) % this.len; this.count = Math.min(this.len, this.count + 1); }
  // ago: seconds before the newest frame
  read(ago, bodies, ball) {
    const f = Math.min(this.count - 1, Math.max(0, this.count - 1 - ago * this.rate)), i = Math.floor(f), u0 = f - i, first = (this.head - this.count + this.len) % this.len, a = (first + i) % this.len, b = (first + Math.min(this.count - 1, i + 1)) % this.len, u = this.cuts[b] ? 0 : u0, A = this.buf, oa = a * this.size, ob = b * this.size;
    const mix = (out, w, j, e) => { for (; j < e; j += 7, w += 7) { const p = oa + j, q = ob + j; for (let k = 0; k < 3; k++) out[w + k] = A[p + k] + (A[q + k] - A[p + k]) * u; const s = A[p + 3] * A[q + 3] + A[p + 4] * A[q + 4] + A[p + 5] * A[q + 5] + A[p + 6] * A[q + 6] < 0 ? -1 : 1; let l = 0; for (let k = 3; k < 7; k++) { const v = A[p + k] * (1 - u) + A[q + k] * u * s; out[w + k] = v; l += v * v; } l = 1 / Math.sqrt(l || 1); for (let k = 3; k < 7; k++) out[w + k] *= l; } }; mix(bodies, 0, 0, this.n * POSE); mix(ball, 0, this.n * POSE, this.size);
  }
}

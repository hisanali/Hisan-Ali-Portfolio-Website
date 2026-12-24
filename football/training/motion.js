// Motion-capture library: decodes the retargeted clips, samples and blends them, and mirrors the kicks.
import { Quaternion, Vector3 } from '../../evermile/vendor/three.module.js';
const i16 = s => { const b = typeof atob === 'function' ? Uint8Array.from(atob(s), c => c.charCodeAt(0)) : Buffer.from(s, 'base64'); return new Int16Array(b.buffer, b.byteOffset, b.byteLength >> 1); };
export class Motion {
  constructor(data) {
    this.bones = data.bones; this.ball = data.ball; this.ankle = data.ankle; this.skeleton = data.skeleton; this.clips = {};
    const flip = this.bones.map(n => this.bones.indexOf(n.endsWith('_l') ? n.slice(0, -1) + 'r' : n.endsWith('_r') ? n.slice(0, -1) + 'l' : n));
    for (const [k, c] of Object.entries(data.clips)) this.clips[k] = { ...c, q: Float32Array.from(i16(c.q), v => v / 32767), r: Float32Array.from(i16(c.r), v => v / 8000) };
    for (const k of ['shot', 'pass']) { // left-footed versions
      const c = this.clips[k], B = this.bones.length, q = new Float32Array(c.q.length), r = Float32Array.from(c.r, (v, i) => i % 3 ? v : -v);
      for (let f = 0; f < c.n; f++) for (let b = 0; b < B; b++) { const d = (f * B + b) * 4, s = (f * B + flip[b]) * 4; q[d] = c.q[s]; q[d + 1] = -c.q[s + 1]; q[d + 2] = -c.q[s + 2]; q[d + 3] = c.q[s + 3]; }
      this.clips[k + '_l'] = { ...c, q, r, contact: { l: c.contact.r, r: c.contact.l }, foot: [-c.foot[0], c.foot[1], c.foot[2]] };
    }
    for (const c of Object.values(this.clips)) if (c.speed) { const s = c.contact.l[0]; c.shift = s; const w = v => ((v % 1) + 1) % 1; c.win = { l: [0, c.contact.l[1] - s], r: [w(c.contact.r[0] - s), w(c.contact.r[0] - s) + c.contact.r[1] - c.contact.r[0]] }; }
  }
  pose() { return { q: this.bones.map(() => new Quaternion()), r: new Vector3() }; }
  // frame position f (float). Loops wrap, one-shot clips clamp.
  sample(clip, f, loop, out) {
    const c = this.clips[clip], B = this.bones.length, n = c.n; let i, j;
    if (loop) { f = ((f % n) + n) % n; i = Math.floor(f) % n; j = (i + 1) % n; } else { f = Math.max(0, Math.min(n - 1.001, f)); i = Math.floor(f); j = i + 1; }
    const t = f - Math.floor(f);
    for (let b = 0; b < B; b++) {
      const p = (i * B + b) * 4, q = (j * B + b) * 4, Q = c.q, s = Q[p] * Q[q] + Q[p + 1] * Q[q + 1] + Q[p + 2] * Q[q + 2] + Q[p + 3] * Q[q + 3] < 0 ? -t : t, u = 1 - t;
      out.q[b].set(Q[p] * u + Q[q] * s, Q[p + 1] * u + Q[q + 1] * s, Q[p + 2] * u + Q[q + 2] * s, Q[p + 3] * u + Q[q + 3] * s).normalize();
    }
    out.r.set(c.r[i * 3] * (1 - t) + c.r[j * 3] * t, c.r[i * 3 + 1] * (1 - t) + c.r[j * 3 + 1] * t, c.r[i * 3 + 2] * (1 - t) + c.r[j * 3 + 2] * t);
    return out;
  }
  phase(clip, ph, out) { const c = this.clips[clip]; return this.sample(clip, (ph + c.shift) * c.n, true, out); }
  mix(a, b, t) { for (let i = 0; i < a.q.length; i++) a.q[i].slerp(b.q[i], t); a.r.lerp(b.r, t); return a; }
}

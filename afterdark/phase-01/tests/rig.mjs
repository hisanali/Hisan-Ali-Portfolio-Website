import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { read } from '../src/unpack.js';
import { decodeMotion, Mover, PACE } from '../src/motion.js';
import { height } from '../src/ground.js';
const at = f => new Uint8Array(gunzipSync(readFileSync(new URL('../assets/' + f, import.meta.url))));
export const motion = decodeMotion(read(at('motion.bin'))), rig = read(at('hero.bin')).head;
export { PACE, height };
export const make = (x = 0, z = 0, yaw = 0) => { const m = new Mover(motion, rig); m.reset(x, z, yaw); return m; };
/** Runs a script of [seconds, dir|null, pace] and measures what an eye would catch. */
export function run(m, script, { dt = 1 / 60, each } = {}) {
  const r = { slip: 0, slipAt: '', sink: 0, sinkAt: '', float: 0, pop: 0, popAt: '', jerk: 0, stretch: 0, modes: new Set(), t: 0, dist: 0 }; let last = null, lastV = null;
  for (const [sec, dir, pace] of script) for (let i = 0; i < Math.round(sec / dt); i++) {
    const was = m.feet.map((f, j) => [f.lock, ...m.wp[m.legs[j].to]]), px = m.x, pz = m.z;
    m.update(dt, dir == null ? null : { dir, mag: 1, pace }); r.t += dt; r.modes.add(m.mode + ':' + (m.clip?.name || '')); r.dist += Math.hypot(m.x - px, m.z - pz);
    const tag = `${r.t.toFixed(2)}s ${m.mode}:${m.clip?.name || ''} f${m.f.toFixed(1)} ph${(m.phase % 1).toFixed(2)} v${m.speed.toFixed(2)} x${m.x.toFixed(2)}`;
    m.legs.forEach((L, j) => {
      const b = m.wp[L.to]; if (was[j][0] && m.feet[j].lock) { const s = Math.hypot(b[0] - was[j][1], b[2] - was[j][3]) * 1000; if (s > r.slip) { r.slip = s; r.slipAt = tag; } }
      const low = (b[1] - .0 - height(b[0], b[2])) * 100; if (-low > r.sink) { r.sink = -low; r.sinkAt = tag; } if (m.feet[j].lock) r.float = Math.max(r.float, low);
      r.stretch = Math.max(r.stretch, Math.hypot(...m.wp[L.th].map((v, k) => v - m.wp[L.ft][k])) / (L.l1 + L.l2));
    });
    const now = m.wp.map(p => [p[0] - m.x, p[1], p[2] - m.z]);
    if (last) { const v = now.map((p, k) => p.map((a, c) => (a - last[k][c]) / dt)); if (lastV) v.forEach((a, k) => { const d = Math.hypot(...a.map((q, c) => q - lastV[k][c])); if (d > r.pop) { r.pop = d; r.popAt = m.B[k] + ' ' + tag; } }); lastV = v; } last = now;
    each?.(m, r);
  }
  return r;
}

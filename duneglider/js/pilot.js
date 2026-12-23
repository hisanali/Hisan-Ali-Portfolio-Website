// A calm autopilot: flies the title-screen demo, and lets the tests prove the course can be finished.
import { clamp } from './terrain.js?v=1';
import { gates, target } from './course.js?v=1';

export function autopilot(f, next, stick) {
  const g = gates[next], tx = g ? g.x : target.x, tz = g ? g.z : target.z;
  const ty = g ? g.y : f.terrain.height(tx, tz);
  // Cancel drift: aim where the wind will not have carried us.
  const dx = tx - f.x, dz = tz - f.z, d = Math.hypot(dx, dz), t = d / Math.max(8, f.ground);
  let e = Math.atan2(dz - f.wind.z * t, dx - f.wind.x * t) - f.psi; e = Math.atan2(Math.sin(e), Math.cos(e));
  stick.x = clamp(e * 2.6 - f.phi * 0.35, -1, 1);
  // Keep above the sand ahead.
  const c = f.vx / f.ground, k = f.vz / f.ground; let need = -9;
  for (let s = 8; s < 110; s += 8) { const clear = f.terrain.height(f.x + c * s, f.z + k * s) + 5.5 + Math.min(3, s * 0.05); if (g || s < d - 30) need = Math.max(need, (clear - f.y) / s); }
  let path = (ty - f.y) / Math.max(d, 14);
  if (!g) { path = clamp((ty + 1.7 - f.y) / Math.max(d - 25, 10), -0.4, 0.1); if (f.agl < 7) path = f.agl > 1.5 ? -0.09 : -0.03; }
  path = Math.max(path, need);
  if (f.v < 15 && f.agl > 6) path = Math.min(path, -0.06 - (15 - f.v) * 0.04);
  else if (path > 0) path = Math.min(path, (f.v - 14) * 0.06);
  if (!g && f.agl < 2.5) { stick.y = clamp(0.35 + (f.vy + 0.7) * -0.5, -0.2, 1); return; }
  const climb = Math.atan2(f.vy, f.ground);
  stick.y = clamp((path - climb) * 2.2 + path * 1.1, -1, 1);
}

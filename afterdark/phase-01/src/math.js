export const clamp = (x, a, b) => x < a ? a : x > b ? b : x, smooth = t => t * t * (3 - 2 * t);
export const wrap = a => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));
export const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const qconj = q => [-q[0], -q[1], -q[2], q[3]];
export const qyaw = a => [0, Math.sin(a / 2), 0, Math.cos(a / 2)];
export const qaxis = (x, a) => { const s = Math.sin(a / 2); return [x[0] * s, x[1] * s, x[2] * s, Math.cos(a / 2)]; };
export const qrot = (q, v) => { const [x, y, z, w] = q, a = 2 * (y * v[2] - z * v[1]), b = 2 * (z * v[0] - x * v[2]), c = 2 * (x * v[1] - y * v[0]); return [v[0] + w * a + y * c - z * b, v[1] + w * b + z * a - x * c, v[2] + w * c + x * b - y * a]; };
/** shortest turn from direction a to direction b */
export const qto = (a, b) => { const la = Math.hypot(...a), lb = Math.hypot(...b), w = la * lb + a[0] * b[0] + a[1] * b[1] + a[2] * b[2], q = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0], w], l = Math.hypot(...q) || 1; return q.map(v => v / l); };
export const qlog = q => { const s = q[3] < 0 ? -1 : 1, n = Math.hypot(q[0], q[1], q[2]), k = n < 1e-7 ? 2 * s : 2 * Math.atan2(n, s * q[3]) / n * s; return [q[0] * k, q[1] * k, q[2] * k]; };
export const qexp = v => { const a = Math.hypot(...v); if (a < 1e-7) return [v[0] / 2, v[1] / 2, v[2] / 2, 1]; const s = Math.sin(a / 2) / a; return [v[0] * s, v[1] * s, v[2] * s, Math.cos(a / 2)]; };
export const qnlerp = (o, k, a, i, b, j, t) => { const d = a[i] * b[j] + a[i + 1] * b[j + 1] + a[i + 2] * b[j + 2] + a[i + 3] * b[j + 3], s = d < 0 ? -t : t, r = 1 - t, x = a[i] * r + b[j] * s, y = a[i + 1] * r + b[j + 1] * s, z = a[i + 2] * r + b[j + 2] * s, w = a[i + 3] * r + b[j + 3] * s, l = 1 / Math.hypot(x, y, z, w); o[k] = x * l; o[k + 1] = y * l; o[k + 2] = z * l; o[k + 3] = w * l; };

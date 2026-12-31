// Ball flight and contact. Metres, seconds, radians. x right, y away from the player, z up; the net stands at y = 0.
// Drag and Magnus figures: arXiv 2606.28805. Table bounce is tuned to the laws' own test instead (30 cm drop, about 23 cm rebound).
export const R = 0.02, MASS = 0.0027, G = 9.81, DT = 1 / 240
export const TABLE = { top: 0.76, halfW: 0.7625, halfL: 1.37, thick: 0.025, edge: 0.0015 }
export const NET = { h: 0.1525, halfW: 0.915, band: 0.015 }
export const HALL = { x0: -3.5, x1: 4.5, y0: -7, y1: 7, h: 5.4 }
const RHO = 1.204, AREA = Math.PI * R * R, VOL = 4 / 3 * Math.PI * R ** 3

const lerpTable = (x, xs, ys) => {
  if (x <= xs[0]) return ys[0]
  for (let i = 1; i < xs.length; i++) if (x < xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1])
  return ys[ys.length - 1]
}
const DV = [2.5, 7.5, 12.5], DC = [0.55, 0.49, 0.47]
const MV = [2, 3.5, 7.5, 10.5, 13.5, 17], MA = [0, -1.1e-3, -8e-4, -6.58e-4, -5.6e-4, -4.48e-4], MB = [0.08, 0.31, 0.37, 0.375, 0.383, 0.371]

export function accel(v, w, out) {
  const s = Math.hypot(v[0], v[1], v[2]), W = Math.hypot(w[0], w[1], w[2])
  const d = 0.5 * lerpTable(s, DV, DC) * RHO * AREA * s / MASS
  const m = Math.max(0, lerpTable(s, MV, MA) * W + lerpTable(s, MV, MB)) * RHO * VOL / MASS
  out[0] = -d * v[0] - m * (v[1] * w[2] - v[2] * w[1])
  out[1] = -d * v[1] - m * (v[2] * w[0] - v[0] * w[2])
  out[2] = -d * v[2] - m * (v[0] * w[1] - v[1] * w[0]) - G
  return out
}

// How each surface answers. e: bounce by impact speed. mu: friction. grip: share of the slip removed when it holds (0.4 rolls, more kicks back).
export const SURF = {
  table: { e: v => Math.max(0.6, 0.952 - 0.02 * v), mu: 0.25, grip: 0.4 },
  side: { e: () => 0.6, mu: 0.25, grip: 0.4 },
  tape: { e: () => 0.34, mu: 0.5, grip: 0.42 },
  net: { e: () => 0.1, mu: 0.9, grip: 0.36 },
  post: { e: () => 0.6, mu: 0.2, grip: 0.4 },
  floor: { e: v => Math.max(0.45, 0.8 - 0.025 * v), mu: 0.4, grip: 0.4 },
  wall: { e: () => 0.62, mu: 0.3, grip: 0.4 },
  cloth: { e: () => 0.25, mu: 0.6, grip: 0.4 },
  paddle: { e: v => Math.max(0.5, 0.84 - 0.013 * v), mu: 1.2, grip: 0.56 },
}

const box = (surf, cx, cy, cz, hx, hy, hz, r = 0) => ({ surf, cx, cy, cz, hx: hx - r, hy: hy - r, hz: hz - r, r })
const T = TABLE.top
export const COURT = [
  box('table', 0, 0, T - TABLE.thick / 2, TABLE.halfW, TABLE.halfL, TABLE.thick / 2, TABLE.edge),
  box('net', 0, 0, T + NET.h / 2, NET.halfW - 0.014, 0.0012, NET.h / 2),
  ...[-1, 1].flatMap(s => [
    box('post', s * (NET.halfW - 0.007), 0, T + NET.h / 2, 0.007, 0.01, NET.h / 2, 0.002),
    box('post', s * (TABLE.halfW + 0.055), 0, T + 0.006, 0.0875, 0.017, 0.004, 0.001),
  ]),
]
export const SOLIDS = [
  ...COURT,
  ...[-1, 1].flatMap(s => [-0.6, 0.6].map(x => box('post', x, s * 1.12, 0.38, 0.025, 0.025, 0.35))),
  ...[0, 1, 2, 3].map(i => box('cloth', -2.55 + i * 1.45, 6.35, 0.375, 0.7, 0.015, 0.36)),
  box('wall', 4.08, 1.2, 0.44, 0.21, 1.3, 0.025),
  box('cloth', 3, -1.6, 0.62, 0.21, 0.21, 0.16),
  box('cloth', 0, 1.98, 0.55, 0.13, 0.13, 0.55, 0.02), // feeding machine
]

const q = [0, 0, 0]
// distance from p to the surface of a rounded box; q gets the outward direction
function boxDist(b, p) {
  const x = p[0] - b.cx, y = p[1] - b.cy, z = p[2] - b.cz
  const dx = Math.abs(x) - b.hx, dy = Math.abs(y) - b.hy, dz = Math.abs(z) - b.hz
  const ox = Math.max(dx, 0), oy = Math.max(dy, 0), oz = Math.max(dz, 0), o = Math.hypot(ox, oy, oz)
  if (o > 0) { q[0] = Math.sign(x) * ox / o; q[1] = Math.sign(y) * oy / o; q[2] = Math.sign(z) * oz / o; return o - b.r }
  q[0] = q[1] = q[2] = 0
  if (dx > dy && dx > dz) { q[0] = Math.sign(x) || 1; return dx - b.r }
  if (dy > dz) { q[1] = Math.sign(y) || 1; return dy - b.r }
  q[2] = Math.sign(z) || 1; return dz - b.r
}

const hit = { d: 0, n: [0, 0, 0], surf: '' }
function nearest(p, solids, hall) {
  hit.d = Infinity
  for (const b of solids) {
    // cheap reject before the exact distance
    if (Math.abs(p[0] - b.cx) - b.hx > hit.d + 0.1 || Math.abs(p[1] - b.cy) - b.hy > hit.d + 0.1 || Math.abs(p[2] - b.cz) - b.hz > hit.d + 0.1) continue
    const d = boxDist(b, p)
    if (d < hit.d) { hit.d = d; hit.n[0] = q[0]; hit.n[1] = q[1]; hit.n[2] = q[2]; hit.surf = b.surf }
  }
  if (hall) {
    const plane = (d, x, y, z, s) => { if (d < hit.d) { hit.d = d; hit.n[0] = x; hit.n[1] = y; hit.n[2] = z; hit.surf = s } }
    plane(p[2], 0, 0, 1, 'floor'); plane(HALL.h - p[2], 0, 0, -1, 'wall')
    plane(p[0] - HALL.x0, 1, 0, 0, 'wall'); plane(HALL.x1 - p[0], -1, 0, 0, 'wall')
    plane(p[1] - HALL.y0, 0, 1, 0, 'wall'); plane(HALL.y1 - p[1], 0, -1, 0, 'wall')
  }
  return hit
}

// One contact. n points from the surface to the ball, sv is the surface's own velocity. Returns impact speed.
export function strike(v, w, n, s, sv, quality = 1) {
  let x = v[0] - (sv ? sv[0] : 0), y = v[1] - (sv ? sv[1] : 0), z = v[2] - (sv ? sv[2] : 0)
  const vn = x * n[0] + y * n[1] + z * n[2]
  if (vn >= 0) return 0
  // slip of the ball's skin against the surface: v - w x (R n)
  x += -R * (w[1] * n[2] - w[2] * n[1]) - vn * n[0]
  y += -R * (w[2] * n[0] - w[0] * n[2]) - vn * n[1]
  z += -R * (w[0] * n[1] - w[1] * n[0]) - vn * n[2]
  const slip = Math.hypot(x, y, z), e = s.e(-vn) * quality
  const a = slip > 1e-9 ? Math.min(s.grip, s.mu * (1 + e) * -vn / slip) : 0, k = 1.5 * a / R
  v[0] += -a * x - (1 + e) * vn * n[0]; v[1] += -a * y - (1 + e) * vn * n[1]; v[2] += -a * z - (1 + e) * vn * n[2]
  w[0] += k * (n[1] * z - n[2] * y); w[1] += k * (n[2] * x - n[0] * z); w[2] += k * (n[0] * y - n[1] * x)
  return -vn
}

export const makeBall = (p = [0, 0, 1], v = [0, 0, 0], w = [0, 0, 0]) => ({ p: [...p], v: [...v], w: [...w], still: false })

const k1 = [0, 0, 0], k2 = [0, 0, 0], mid = [0, 0, 0], trial = [0, 0, 0]
// Moves the ball by dt, checking the whole path. onHit(surface, normal, speed, ball) runs at each contact.
export function step(b, dt, solids = SOLIDS, hall = true, onHit) {
  if (b.still) return
  const { p, v, w } = b
  accel(v, w, k1)
  for (let i = 0; i < 3; i++) mid[i] = v[i] + k1[i] * dt / 2
  accel(mid, w, k2)
  const mx = v[0] + k1[0] * dt / 2, my = v[1] + k1[1] * dt / 2, mz = v[2] + k1[2] * dt / 2
  v[0] += k2[0] * dt; v[1] += k2[1] * dt; v[2] += k2[2] * dt
  const air = Math.exp(-0.05 * dt); w[0] *= air; w[1] *= air; w[2] *= air
  let left = dt, dx = mx, dy = my, dz = mz
  for (let bounce = 0; bounce < 5 && left > 1e-9; bounce++) {
    const sp = Math.hypot(dx, dy, dz)
    if (sp < 1e-9) break
    // sphere tracing: never advance further than the free distance, so nothing can be skipped at any speed
    let t = 0, touch = false
    for (let i = 0; i < 64; i++) {
      trial[0] = p[0] + dx * t; trial[1] = p[1] + dy * t; trial[2] = p[2] + dz * t
      const h = nearest(trial, solids, hall), gap = h.d - R
      if (gap < 1e-5) {
        if (dx * h.n[0] + dy * h.n[1] + dz * h.n[2] < 0) { touch = true; break }
        t += Math.max(2e-4, -gap) / sp // already leaving
      } else t += gap / sp
      if (t >= left) break
    }
    t = Math.min(t, left)
    p[0] += dx * t; p[1] += dy * t; p[2] += dz * t; left -= t
    if (!touch) break
    const n = [hit.n[0], hit.n[1], hit.n[2]]; let name = hit.surf
    const push = R - hit.d + 2e-5
    if (push > 0) { p[0] += n[0] * push; p[1] += n[1] * push; p[2] += n[2] * push }
    if (name === 'net' && (n[2] > 0.25 || p[2] > T + NET.h - NET.band)) name = 'tape'
    if (name === 'table' && n[2] <= 0.15) name = 'side'
    const s = SURF[name], vn = -(v[0] * n[0] + v[1] * n[1] + v[2] * n[2])
    if (vn < 0.12 && n[2] > 0.9) { // rolling, no more bounces
      const add = v[2] < 0 ? -v[2] : 0; v[2] += add
      const f = Math.exp(-0.9 * dt); v[0] *= f; v[1] *= f; w[0] = -v[1] / R; w[1] = v[0] / R; w[2] *= f
      if (Math.hypot(v[0], v[1]) < 0.02) { b.still = true; v[0] = v[1] = v[2] = 0; w[0] = w[1] = w[2] = 0 }
    } else {
      strike(v, w, n, s)
      if (name === 'net' || name === 'tape') { const f = name === 'net' ? 0.55 : 0.8; v[0] *= f; v[2] *= name === 'net' ? 0.6 : 1; w[0] *= f; w[1] *= f; w[2] *= f }
      if (onHit) onHit(name, n, vn, b)
    }
    dx = v[0]; dy = v[1]; dz = v[2]
  }
}

// Flies a copy until the first contact (or past yStop) with the court only. Used for aiming and prediction.
export function flight(p, v, w, { dt = 1 / 120, yStop = null, bounces = 0, tMax = 2.5 } = {}) {
  const b = makeBall(p, v, w); let t = 0, first = null, left = bounces, net = null
  const s0 = Math.sign(b.p[1])
  while (t < tMax) {
    const y = b.p[1], z = b.p[2]; let stop = false
    step(b, dt, COURT, false, (name, n) => { if (!first) first = { name, n, p: [...b.p], t }; if (left-- <= 0 || name !== 'table') stop = true })
    t += dt
    if (net === null && Math.sign(b.p[1]) !== s0) net = z + (b.p[2] - z) * (0 - y) / (b.p[1] - y || 1e-9) - T - NET.h - R
    if (stop || b.p[2] < 0.3) break
    if (yStop !== null && (b.p[1] - yStop) * (y - yStop) <= 0) { const f = (yStop - y) / (b.p[1] - y || 1e-9); t += (f - 1) * dt; b.p[2] = z + (b.p[2] - z) * f; b.p[1] = yStop; return { b, t, first, net, reached: true } }
  }
  return { b, t, first, net, reached: false }
}

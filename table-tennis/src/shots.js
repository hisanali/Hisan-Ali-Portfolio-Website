// Turns a hand movement into a paddle angle and speed, and works out how much help to add.
import { R, SURF, strike, flight, TABLE } from './physics.js'

export const HELP = {
  // reach: share of the gap closed for you, up to max metres. size: contact size against the real blade. aim: share of the angle corrected.
  casual: { reach: 1, max: 0.42, size: 1.8, aim: 1, minTime: 0.75, zone: [-1.12, -2.0], early: 0.24, block: -1.74 },
  professional: { reach: 0.33, max: 0.2, size: 1.25, aim: 0.5, minTime: 0.45, zone: [-1.25, -1.88], early: 0.13, block: -1.66 },
  simulation: { reach: 0, max: 0, size: 1, aim: 0, minTime: 0, zone: [-1.3, -1.8], early: 0.1, block: -1.6 },
}
export const BLADE = 0.076
const D = Math.PI / 180, clamp = (x, a, b) => Math.min(b, Math.max(a, x))

export const face = (pitch, yaw) => [Math.sin(yaw) * Math.cos(pitch), Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch)]

// The stroke behind a hand speed (metres a second across the hitting plane). Up brushes over the ball, down cuts under it.
export function swing(ux, uz) {
  const s = Math.hypot(ux, uz)
  return { fwd: 0.8 + Math.min(5.2, 0.85 * s), up: clamp(uz * 1.5, -5, 8), side: clamp(ux * 0.9, -4, 4), power: s }
}

export function contact(ball, sw, pitch, yaw, off = 0) {
  const v = [...ball.v], w = [...ball.w], n = face(pitch, yaw)
  const c = Math.cos(yaw), s = Math.sin(yaw)
  const pv = [sw.fwd * s + sw.side, sw.fwd * c, sw.up]
  const speed = strike(v, w, n, SURF.paddle, pv, 1 - 0.35 * Math.min(1, off) ** 2)
  return { v, w, n, speed }
}

const lands = (ball, sw, pitch, yaw, off) => {
  const c = contact(ball, sw, pitch, yaw, off); if (c.v[1] < 0.3) return null
  const f = flight(ball.p, c.v, c.w)
  return { ...c, f, ok: f.first?.name === 'table' && f.first.p[1] > 0, x: f.first ? f.first.p[0] : f.b.p[0], y: f.first ? f.first.p[1] : f.b.p[1] }
}

// Finds the paddle angle that lands the ball at (tx, ty) with this stroke, easing the stroke if it cannot.
export function solve(ball, sw0, tx, ty, off = 0, clear = 0.035) {
  let spare = null
  for (const [k, add] of [[1, 0], [0.82, 0], [1, 0.5], [0.66, 0], [1, 1], [0.5, 0], [1, 1.7], [1, 2.5], [1, 3.5]]) {
    const sw = { ...sw0, fwd: Math.max(0.3, sw0.fwd * k + add), up: sw0.up * (0.4 + 0.6 * k) }
    let yaw = clamp(Math.atan2(tx - ball.p[0], ty - ball.p[1]) * 0.6 - sw.side * 0.02, -0.7, 0.7), prev = null
    for (let deg = -62; deg <= 60; deg += 4) {
      const g = lands(ball, sw, deg * D, yaw, off)
      if (g && prev && prev.g.y < ty && g.y >= ty) {
        let a = prev.deg, b = deg, best = null
        for (let i = 0; i < 9; i++) {
          const m = (a + b) / 2, h = lands(ball, sw, m * D, yaw, off)
          if (!h) { a = m; continue }
          yaw = clamp(yaw + (tx - h.x) * 0.22, -0.9, 0.9)
          if (h.y < ty) a = m; else b = m
          if (h.ok) best = { ...h, sw, pitch: m * D, yaw }
        }
        if (best && best.f.net !== null) {
          if (best.f.net >= clear && Math.abs(best.x) < TABLE.halfW - 0.03) return best
          if (!spare || best.f.net > spare.f.net) spare = best
        }
      }
      prev = g ? { g, deg } : prev
    }
  }
  return spare
}

// The angle a sensible player would hold for this stroke, before any help.
export const naturalPitch = sw => clamp(0.2 - 0.075 * sw.up - 0.028 * sw.fwd, -1, 0.75)

export function play(ball, ux, uz, off, help) {
  const h = HELP[help], sw = swing(ux, uz)
  const tx = clamp(ball.p[0] * 0.15 + ux * 0.16, -0.56, 0.56), ty = clamp(0.72 + 0.07 * sw.power, 0.6, 1.08)
  const rawP = naturalPitch(sw), rawY = clamp(ux * 0.05 - ball.p[0] * 0.18, -0.5, 0.5)
  let pitch = rawP, yaw = rawY, use = sw
  if (h.aim) {
    const s = solve(ball, sw, tx, ty, off)
    if (s) {
      pitch += (s.pitch - rawP) * h.aim; yaw += (s.yaw - rawY) * h.aim
      use = { ...sw, fwd: sw.fwd + (s.sw.fwd - sw.fwd) * h.aim, up: sw.up + (s.sw.up - sw.up) * h.aim }
    }
  }
  return { ...contact(ball, use, pitch, yaw, off), pitch, yaw, sw: use }
}

// Machine feed: from mouth m to a first bounce at (tx, ty) on the player's side.
export function feed(m, tx, ty, speed, spin) {
  let best = null
  for (const sp of [1, 1.08, 1.17, 1.27, 1.4, 0.93].map(k => speed * k)) {
    let az = Math.atan2(tx - m[0], m[1] - ty), prev = null
    for (let el = -20; el <= 40; el += 1.5) {
      const shoot = e => { const c = Math.cos(e * D); const v = [sp * c * Math.sin(az), -sp * c * Math.cos(az), sp * Math.sin(e * D)]; return { v, f: flight(m, v, spin) } }
      const g = shoot(el), y = g.f.first?.name === 'table' ? g.f.first.p[1] : (g.f.net !== null && g.f.net > 0 ? -9 : 9)
      if (prev !== null && prev > ty && y <= ty) {
        let a = el - 1.5, b = el, r = null
        for (let i = 0; i < 10; i++) {
          const k = (a + b) / 2, h = shoot(k), hy = h.f.first?.name === 'table' ? h.f.first.p[1] : (h.f.net !== null && h.f.net > 0 ? -9 : 9)
          if (h.f.first) az += clamp((tx - h.f.first.p[0]) * 0.3, -0.1, 0.1)
          if (hy > ty) a = k; else b = k
          if (h.f.first?.name === 'table' && hy < 0) r = h
        }
        if (r && r.f.net > 0.02) return { v: r.v, w: [...spin] }
        if (r && !best) best = { v: r.v, w: [...spin] }
      }
      prev = y
    }
  }
  return best
}

// A serve: struck down on to your own half, over the net, and on to the other half. Up brushes topspin, down cuts under it.
export function serve(p, ux, uz) {
  const pow = Math.min(1, Math.hypot(ux, uz) / 5), spin = [clamp(-uz * 9, -32, 26) * 2 * Math.PI, 0, clamp(-ux * 5, -18, 18) * 2 * Math.PI]
  const want = 4.1 + pow * 1.9, ty = 0.72 + pow * 0.3, tx = clamp(p[0] * 0.1 + ux * 0.16, -0.55, 0.55); let best = null, az = Math.atan2(tx - p[0], ty - p[1])
  for (let pass = 0; pass < 2; pass++) {
    best = null
    for (const sp of pass ? [want, want - 0.7, want + 0.7, want - 1.2, want + 1.4] : [want]) for (let el = -34; el <= 6; el += pass ? 2 : 4) {
      if (best && pass && sp !== best.sp && best.cost < 0.5) break // good enough already
      const c = Math.cos(el * D), v = [sp * c * Math.sin(az), sp * c * Math.cos(az), sp * Math.sin(el * D)], f = flight(p, v, spin, { bounces: 1 }), q = f.b.p
      if (f.first?.name !== 'table' || f.first.p[1] > -0.1 || f.net === null || f.net < 0.025 || Math.abs(q[2] - TABLE.top - R) > 0.03 || q[1] < 0.25 || q[1] > TABLE.halfL - 0.1 || Math.abs(q[0]) > TABLE.halfW - 0.06) continue
      const cost = Math.abs(q[1] - ty) + Math.abs(sp - want) * 0.25 + f.net * 0.8; if (!best || cost < best.cost) best = { cost, sp, v, x: q[0] }
    }
    if (best) az += clamp((tx - best.x) * 0.4, -0.2, 0.2); else az *= 0.5
  }
  return best ? { v: best.v, w: spin, pitch: clamp(-0.1 - uz * 0.08, -0.6, 0.5) } : serve([p[0] * 0.5, p[1], p[2]], 0, 0.5)
}

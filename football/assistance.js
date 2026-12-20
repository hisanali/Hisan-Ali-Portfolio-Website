import { Vector3 as V, MathUtils as M } from '../evermile/vendor/three.module.js'
const { clamp } = M
const gap = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const axis = (a, b) => b.clone().sub(a).setY(0).normalize()
export function offsideLine(game, p) {
  const depths = game.teams[1 - p.side].map((q) => q.pos.z * p.dir).sort((a, b) => b - a)
  return Math.max(0, depths[1], game.ball.pos.z * p.dir)
}
// Score the whole passing corridor. Opponents can reach further into the
// lane towards its far end because the ball takes time to get there.
export function findPass(game, p, input, through = false, power = 0.3, lob = false) {
  const explicit = input.lengthSq() > 0.045,
    forward = explicit ? input.clone().normalize() : new V(0, 0, p.dir)
  const line = offsideLine(game, p)
  let chosen,
    best = -Infinity
  for (const q of game.teams[p.side]) {
    if (q === p || q.keeper || q.action?.clip === 'tackle') continue
    const dist = gap(p.pos, q.pos),
      dir = axis(p.pos, q.pos)
    const align = dir.dot(forward)
    const wanted = (through ? 16 : lob ? 21 : 8) + power * 18
    let score =
      (explicit ? 9 : 3) * align + dir.z * p.dir * (through ? 2.5 : 1.3) - Math.abs(dist - wanted) * 0.23
    if (q.pos.z * p.dir > line - 0.12) score -= 35
    if (q.action) score -= 2
    if (dist < 2.3) score -= 12
    if (q.runUntil > game.time) score += through ? 4 : 1.5
    for (const r of game.teams[1 - p.side]) {
      const relative = r.pos.clone().sub(p.pos)
      const along = relative.dot(dir)
      const eta = clamp(along / 17, 0, 0.55)
      const lateral = relative
        .addScaledVector(dir, -along)
        .addScaledVector(r.vel, eta * 0.48)
        .length()
      const width = 1.25 + eta * 1.5
      if (along > 0.25 && along < dist - 0.3 && (!lob || along / dist > 0.82))
        score -= Math.max(0, 1 - lateral / width) * 9
      score -= Math.max(0, 4 - gap(q.pos, r.pos)) * 0.88
    }
    if (score > best) {
      best = score
      chosen = q
    }
  }
  return chosen || game.closest(p.side, p.pos, p)
}
export function delivery(p, q, through, high, power) {
  const distance = gap(p.pos, q.pos)
  const point = q.pos
    .clone()
    .addScaledVector(q.vel, clamp(distance / 24, 0.16, 0.76) * (through ? 0.53 : 0.28))
  if (through) {
    const run = q.vel.clone().setY(0)
    run.z += p.dir * 5.2
    point.addScaledVector(run.normalize(), 3.6 + power * 4.5)
  }
  point.x = clamp(point.x, -32.9, 32.9)
  point.z = clamp(point.z, -51, 51)
  const d = gap(p.pos, point)
  // Estimate arrival against turf drag. Give the runner enough time to get
  // to a through ball without slowing a regular pass to a walk.
  const speed = clamp(10.3 + 0.45 * d + power * 5, 11, 32)
  const sprint = gap(q.pos, point)
  const travel = Math.max(
    (d / speed) * (1 + 0.009 * d),
    through ? 0.32 + sprint / 6.8 : 0,
    high ? 0.87 : 0.18,
  )
  return { point, travel, speed: Math.min(speed, (d / travel) * (1 + 0.009 * d) + 0.53 * travel) }
}
export function defendChoice(game, input, skip) {
  const b = game.ball,
    runner = game.owner?.vel || b.vel
  const intercept = b.pos.clone().addScaledVector(runner, 0.38).setY(0)
  let best = Infinity,
    pick
  for (const p of game.teams[0]) {
    if (p.keeper || p === skip || p.action?.clip === 'tackle') continue
    const away = (p.pos.z - intercept.z) * p.dir
    const direction = input.lengthSq() > 0.09 ? input.dot(axis(game.selected.pos, p.pos)) : 0
    const cost = gap(p.pos, intercept) + clamp(away * 0.44, -1.2, 4) - direction * 6 + (p.action ? 1.8 : 0)
    if (cost < best) {
      pick = p
      best = cost
    }
  }
  return pick || game.closest(0, intercept, skip)
}
export function approach(game, p, input, press, sprint) {
  const b = game.ball
  if (game.target === p && !game.owner) {
    // Maintain the receiving run even while the stick is held for the next kick.
    const target = game.destination.clone()
    if (b.pos.y < 0.85 && gap(p.pos, b.pos) < 4) {
      const delta = p.pos.clone().sub(b.pos).setY(0)
      const tau = clamp(delta.dot(b.vel) / Math.max(1, b.vel.lengthSq()), 0, 0.24)
      target.copy(b.pos).addScaledVector(b.vel, tau).setY(0)
    }
    return target.sub(p.pos).multiplyScalar(3.9).clampLength(0, 8.25)
  }
  const threat = game.owner?.side === 1
  const loose = !game.owner && game.last?.side === 1
  if (press && (threat || loose)) {
    const dist = gap(p.pos, b.pos)
    const point = b.pos
      .clone()
      .addScaledVector(game.owner?.vel || b.vel, clamp(dist * 0.045, 0.025, 0.42))
      .setY(0)
    point.z -= p.dir * 0.35
    p.jockey = dist < 3.3
    if (threat && dist < 0.99 && p.cool <= 0) game.challenge(p, false)
    return point.sub(p.pos).multiplyScalar(4).addScaledVector(input, 1.45).clampLength(0, 7.8)
  }
  if (loose && input.lengthSq() < 0.03 && gap(p.pos, b.pos) < 5)
    return b.pos.clone().addScaledVector(b.vel, 0.13).setY(0).sub(p.pos).multiplyScalar(3).clampLength(0, 6)
  const speed = sprint ? 6.55 + 1.85 * p.energy : game.owner === p ? 5.25 : 5.95
  return input.clone().multiplyScalar(speed)
}
export function support(game, p, carrier) {
  const relative = carrier.pos,
    side = p.base.x < 0 ? -1 : 1
  const runner = p.runUntil > game.time
  const depth = runner ? 17 : p.base.z >= -8 ? 10 : p.base.z >= -22 ? -3 : -16
  const width = runner ? 5 : p.base.z >= -8 ? 12 : 8.5
  const offset = p.base.x === 0 ? -Math.sign(relative.x || 1) * 6 : side * width
  const x = clamp(relative.x * 0.79 + offset + p.base.x * 0.16, -31, 31)
  const z = Math.min(relative.z * p.dir + depth, offsideLine(game, p) - 1.25)
  return new V(x, 0, clamp(p.dir * z, -47, 47))
}

import { Vector3 as V, MathUtils as M } from '../evermile/vendor/three.module.js'
import { flight, end, radius } from '../football/play.js?v=3'
export const mark = -end + 11,
  rate = 120
export function winner(a, b) {
  const score = (x) => x.filter(Boolean).length,
    lead = score(a) - score(b)
  if (a.length <= 5 && b.length <= 5) {
    if (lead > 5 - b.length) return 1
    if (-lead > 5 - a.length) return -1
  }
  return a.length >= 5 && a.length === b.length ? Math.sign(lead) : 0
}
export function aimShot(attack, selection, level, random = Math.random) {
  const side = () => Math.floor(random() * 3) - 1
  let target = selection,
    dive
  if (attack) {
    const read = random() < [0.03, 0.23, 0.48][level]
    dive = read ? (Math.abs(target.x) < 0.92 ? 0 : Math.sign(target.x)) : side()
  } else {
    dive = selection.dir
    const lane = side()
    target = { x: lane * (1.55 + random() * 1.62) + (random() - 0.5) * 0.6, y: 0.35 + random() * 1.62 }
    if (random() < 0.095) target.y = 2.38 + random() * 0.55
  }
  const time = 0.54 - 0.12 * (target.power ?? 0.36)
  return {
    ...target,
    time,
    dive,
    bend: target.bend ?? (random() - 0.5) * 16,
    reach: attack ? [2.57, 2.78, 3.15][level] : 2.92,
  }
}
// Precompute a fixed-step flight so a replay has the same kick, spin and rebound.
export function trajectory(shot) {
  const start = new V(0, radius, mark),
    target = new V(shot.x, shot.y, -end)
  const steps = Math.round(shot.time * rate),
    duration = steps / rate
  const velocity = target.clone().sub(start).divideScalar(duration)
  velocity.y += 4.905 * duration
  const newBall = () => ({ pos: start.clone(), vel: velocity.clone(), spin: new V(8, shot.bend, 0) })
  for (let i = 0; i < 3; i++) {
    const test = newBall()
    for (let j = 0; j < steps; j++) flight(test, 1 / rate)
    velocity.addScaledVector(target.clone().sub(test.pos), 1 / duration)
  }
  const b = newBall(),
    frames = [start],
    speed = Math.round(velocity.length() * 3.6)
  let result, impact
  for (let j = 1; j <= rate * 2; j++) {
    flight(b, 1 / rate)
    const { x, y, z } = b.pos
    if (!result && z <= -end + 0.73) {
      const across = x * shot.dive
      const save =
        shot.dive === 0
          ? Math.abs(x) < 0.74 && y < 2.16
          : across > 0.64 &&
            across < shot.reach &&
            y < 2.02 &&
            y > 0.12 &&
            Math.hypot((across - 1.85) * 0.65, y - 1.03) < 1.22
      if (save) {
        result = 'Saved'
        b.vel.set(x * 2.3, 2.5, 5.4)
      } else if (z <= -end) {
        if (
          (Math.abs(Math.abs(x) - 3.72) < 0.17 && y < 2.62) ||
          (Math.abs(y - 2.5) < 0.17 && Math.abs(x) < 3.8)
        ) {
          result = 'Woodwork'
          b.vel.set(-x, 2, 9)
        } else result = Math.abs(x) < 3.55 && y < 2.33 ? 'Goal' : 'Miss'
      }
      if (result) impact = j / rate
    }
    if (result === 'Goal') {
      if (z < -end - 1.68 && b.vel.z < 0) b.vel.multiplyScalar(0.14).setZ(1.06)
      if (Math.abs(x) > 3.52 && x * b.vel.x > 0) b.vel.x *= -0.28
      if (y > 2.27 && b.vel.y > 0) b.vel.y *= -0.2
    }
    frames.push(b.pos.clone())
  }
  return { result, frames, impact, speed }
}

import assert from 'node:assert/strict'
import { Vector3 as V } from '../../evermile/vendor/three.module.js'
import { Match, flight, steer, radius, end, edge } from '../play.js'
const dt = 1 / 120,
  zero = new V()
function step(g, t, input = zero) {
  for (let i = 0; i < Math.round(t / dt); i++) g.step(dt, input, false)
}
function game(size = 11) {
  const g = new Match(
    size,
    4,
    () => {},
    () => {},
  )
  step(g, 0.9)
  assert.equal(g.state, 'live')
  return g
}
const b = { pos: new V(0, 2, 0), vel: new V(), spin: new V() }
flight(b, dt)
assert(Math.abs(b.vel.y + 9.81 * dt) < 1e-6)
let rebound = false
for (let i = 0; i < 360; i++) {
  const hit = flight(b, dt)
  if (hit > 4) {
    assert(b.vel.y > 2 && b.vel.y < hit)
    rebound = true
  }
  assert(b.pos.y >= radius)
}
assert(rebound)
assert.equal(b.pos.y, radius)
for (const sign of [-1, 1]) {
  b.pos.set(0, 1, 0)
  b.vel.set(0, 6, 24)
  b.spin.set(0, sign * 36, 0)
  for (let i = 0; i < 100; i++) flight(b, dt)
  assert(b.pos.x * sign > 0.5)
}
b.vel.set(0, 0, 7)
b.spin.set(7 / radius, 0, 0)
b.pos.set(0, radius, 0)
for (let i = 0; i < 1200; i++) flight(b, dt)
assert(b.vel.length() < 0.01)
const runner = { vel: new V(0, 0, 7) }
for (let i = 0; i < 240; i++) {
  steer(runner, new V(0, 0, -7), dt)
  if (i === 0) assert(runner.vel.z > 6)
}
assert(runner.vel.z < -6)
for (const kind of ['pass', 'through', 'lob', 'shoot', 'curl', 'chip']) {
  const g = game()
  const taker = g.selected
  g.button(kind, new V(0.3, 0, 1), 0.7)
  step(g, 0.1)
  assert.equal(g.owner, taker)
  // Measure launch speed before a nearby teammate can trap the pass.
  for (let i = 0; i < 54 && g.owner === taker; i++) step(g, dt)
  assert.equal(g.owner, null)
  assert(g.ball.vel.length() > 4)
  if (kind === 'curl') assert(Math.abs(g.ball.spin.y) > 10)
}
for (const size of [5, 7, 11]) {
  const g = game(size)
  assert.equal(g.players.length, size * 2)
  step(g, 0.8, new V(0, 0, 1))
  assert.equal(g.owner, g.selected)
  assert(g.selected.pos.z > 1)
  g.owner = null
  g.ball.pos.set(edge + 0.2, 0.11, 7)
  g.out()
  assert(g.throwIn)
  assert.equal(g.owner.side, 1)
  step(g, 1.35)
  assert.equal(g.owner.action.clip, 'line')
  step(g, 1.05)
  assert(!g.throwIn)
  assert(g.ball.vel.length() > 3)
  g.owner = null
  g.ball.pos.set(1, 0.55, end + 0.2)
  g.out()
  assert.equal(g.score[0], 1)
  step(g, 3.6)
  assert.equal(g.owner.side, 1)
  g.elapsed = 119.99
  g.state = 'live'
  step(g, 0.1)
  assert.equal(g.half, 2)
  assert.equal(g.selected.dir, -1)
  step(g, 3.2)
  g.elapsed = 239.99
  step(g, 0.1)
  assert.equal(g.state, 'end')
  const full = game(size)
  for (let i = 0; i < 120 * 390 && full.state !== 'end'; i++) {
    if (i % 280 === 0) full.button('pass', new V(0, 0, 1))
    full.step(dt, zero, false)
    if (i % 60 === 0)
      assert([full.ball, ...full.players].every((p) => Number.isFinite(p.pos.length() + p.vel.length())))
  }
  assert.equal(full.state, 'end')
  console.log(size + ' v ' + size + ': full simulation passed')
}
console.log('Physics, kick timing, possession, restarts, score and halves passed.')

// A backward pass must turn the carrier into position without an instant yaw jump.
{
  const g = game()
  const p = g.owner
  let previous = p.yaw
  g.button('pass', new V(0, 0, -1))
  assert.equal(p.yaw, previous)
  assert.ok(Math.abs(p.action.rotation) > 1)
  for (let i = 0; i < 50 && g.owner === p; ++i) {
    g.step(dt, zero, false)
    assert.ok(Math.abs(p.yaw - previous) <= 12 * dt + 1e-6)
    previous = p.yaw
  }
  assert.notEqual(g.owner, p)
}

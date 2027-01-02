import test from 'node:test'
import assert from 'node:assert/strict'
import { FreeHit, PLANE } from '../src/game.js'
import { DT } from '../src/physics.js'

// A stand-in for a person: reacts late, points a little off, swings a little early or late.
export function bot({ help, pace = 'easy', spin = 'none', seed = 3, balls = 40, aim = 0.1, timing = 0.06, react = 0.3, power = 2.2, swings = true }) {
  let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, g = () => (rnd() + rnd() + rnd() - 1.5) * 1.6
  const why = {}, game = new FreeHit({ help, pace, spin }, (n, e) => { if (n === 'result') why[e.why] = (why[e.why] || 0) + 1 }, rnd); game.start()
  let x = 0.2, z = 1, plan = null
  while (game.fed < balls || game.state !== 'wait') {
    if (game.state === 'incoming' && game.pred && !plan) plan = { ball: game.live, see: game.live.born + react, ex: g() * aim, ez: g() * aim, dt: g() * timing }
    if (plan && plan.ball !== game.live || game.state === 'wait') plan = null
    let vx = 0, vz = 0
    if (plan && game.pred && game.t > plan.see) {
      const left = game.pred.at - game.t + plan.dt
      if (swings && left < 0.06 && left > -0.08) vz = power
      else { const k = 9; vx = Math.max(-2, Math.min(2, (game.pred.x + plan.ex - x) * k)); vz = Math.max(-2, Math.min(2, (game.pred.z + plan.ez - 0.08 - z) * k)); if (Math.hypot(vx, vz) < 0.15) vx = vz = 0 }
    }
    x += vx * DT; z = Math.max(0.7, Math.min(1.6, z + vz * DT)); game.point(x, z, vx, vz); game.tick()
    if (game.t > balls * 8) throw new Error('stuck in ' + game.state)
  }
  return { rate: game.good / game.fed, why, game }
}

test('a beginner returns well over half of the easy feed on Casual', () => {
  const r = bot({ help: 'casual' }); console.log('casual', r.rate, JSON.stringify(r.why)); assert.ok(r.rate >= 0.75)
})
test('someone who only holds the paddle in the way still returns balls on Casual', () => {
  const r = bot({ help: 'casual', swings: false }); console.log('hold', r.rate, JSON.stringify(r.why)); assert.ok(r.rate >= 0.6)
})
test('a very clumsy first try still reaches 5 in 10', () => {
  const r = bot({ help: 'casual', aim: 0.22, timing: 0.12, react: 0.42, balls: 60 }); console.log('clumsy', r.rate, JSON.stringify(r.why)); assert.ok(r.rate >= 0.5)
})
test('each help level is harder than the one before, on every feed', () => {
  for (const spin of ['none', 'mixed']) { const r = ['casual', 'professional', 'simulation'].map(help => bot({ help, spin, pace: 'medium', balls: 60, aim: 0.05, timing: 0.03 })); console.log(spin, r.map(x => x.rate.toFixed(2) + ' ' + JSON.stringify(x.why)).join('  ')); assert.ok(r[0].rate > r[1].rate && r[1].rate > r[2].rate && r[2].rate > 0.1) }
})
test('every contact starts on the ball, never beside it', () => {
  const g = new FreeHit({}, (n, e) => { if (n === 'hit' && e.name === 'paddle') assert.ok(Math.abs(g.help.x + g.hand.x - e.p[0]) < 0.2) }); g.start()
  for (let i = 0; i < 240 * 40; i++) { g.point(0.1, 1.05, 0, 0); g.tick() } assert.ok(g.fed > 8)
})
test('early and late swings still count as swings on Casual', () => {
  for (const timing of [-0.16, 0.05]) { // seconds from the ideal moment
    const game = new FreeHit({ help: 'casual' }, () => {}, () => 0.5); game.start(); let swung = 0, n = 0, z = 1, seen = null
    for (let i = 0; i < 240 * 60; i++) {
      const q = game.pred, left = q && game.bounced ? q.at - game.t + timing : 9, on = left < 0.04 && left > -0.06
      z = on ? z + 2.5 * DT : 1; game.point(q ? q.x : 0, z, 0, on ? 2.5 : 0); game.tick()
      if (game.last && game.last !== seen) { seen = game.last; n++; if (seen.swung) swung++ }
    }
    console.log('swing offset', timing, swung, 'of', n); assert.ok(n > 10 && swung / n > 0.9)
  }
})
test('sliding sideways to reach the ball is not taken for a stroke', () => {
  const game = new FreeHit({ help: 'casual' }); game.point(0, 1, 1.8, 0.2); assert.equal(game.peak.s, 0); game.point(0, 1, 0.3, 1.8); assert.ok(game.peak.s > 1)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { Match, server, winner, flip } from '../src/match.js'
import { DT, TABLE, flight } from '../src/physics.js'
import { serve } from '../src/shots.js'

test('two serves each, one each from 10-10, and a game is 11 with two clear', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map(n => server([n, 0], 0)), [0, 0, 1, 1, 0]); assert.equal(server([10, 10], 0), 0); assert.equal(server([11, 10], 0), 1)
  assert.equal(winner([10, 3]), -1); assert.equal(winner([11, 9]), 0); assert.equal(winner([10, 11]), -1); assert.equal(winner([12, 14]), 1)
})

test('every serve is legal, whatever the swipe', () => {
  let n = 0, slow = 0
  for (const x of [-1, -0.5, 0, 0.5, 1]) for (const ux of [-4, -1, 0, 1, 4]) for (const uz of [-4, -1, 0.3, 2, 5]) {
    const p = [x, -1.5, 1.01], t = performance.now(), c = serve(p, ux, uz); slow = Math.max(slow, performance.now() - t)
    const f = flight(p, c.v, c.w, { bounces: 1 }); n++
    assert.ok(f.first.name === 'table' && f.first.p[1] < 0 && f.net > 0 && f.b.p[1] > 0 && Math.abs(f.b.p[2] - TABLE.top - 0.02) < 0.04 && Math.abs(f.b.p[0]) < TABLE.halfW, JSON.stringify({ x, ux, uz, p: f.b.p, net: f.net }))
  }
  console.log(n, 'serves, slowest', slow.toFixed(1), 'ms')
})

// two devices joined by a slow line that loses messages
function pair({ delay = 0.08, loss = 0, skill = [1, 1], help = 'casual', seed = 5 } = {}) {
  let s = seed, now = 0; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, wire = [], log = []
  const P = [0, 1].map(me => new Match({ help }, (n, e) => { if (n === 'point') log.push([me, e]) }, me, ev => { if (rnd() >= loss) wire.push({ to: 1 - me, at: now + delay * (0.8 + rnd() * 0.5), ev: JSON.parse(JSON.stringify(ev)) }) }, rnd))
  P.forEach(p => { p.rtt = delay * 2 }); P[0].open(); let swing = [null, null]
  const run = secs => {
    for (let i = 0; i < secs / DT; i++) {
      now += DT; for (let k = wire.length - 1; k >= 0; k--) if (wire[k].at <= now) { const m = wire.splice(k, 1)[0]; P[m.to].receive(m.ev) }
      if (i % 20 === 0) P.forEach((p, k) => P[1 - k].look(p.pose()))
      P.forEach((g, k) => {
        if (g.state === 'serve') { if (g.t - g.since > 0.8 && !g.tossed) g.stroke(['top', 'back', 'push'][Math.floor(rnd() * 3)]); else g.point(0.2, 1, 0, 0) }
        else if (g.state === 'incoming' && g.pred) {
          const id = g.seq; if (swing[k]?.id !== id) swing[k] = { id, ok: rnd() < skill[k], uz: 1 + rnd() * 2.5, ux: rnd() * 3 - 1.5 }
          const w = swing[k], left = g.pred.at - g.t, x = g.pred.x + (w.ok ? 0 : 0.9 * (g.pred.x > 0 ? -1 : 1)), on = w.ok && left < 0.08 && left > -0.05; g.point(x, g.pred.z, on ? w.ux : 0, on ? w.uz : 0)
        } else g.point(0.15, 1, 0, 0)
        g.tick()
      })
      if (P[0].state === 'over' && P[1].state === 'over') return true
    }
  }
  return { P, run, log }
}

test('a whole game is played, both ends agree on every point', () => {
  const g = pair({ skill: [0.85, 0.75] }); assert.ok(g.run(900), 'game finished'); const [a, b] = g.P
  assert.deepEqual(a.score, b.score); assert.ok(winner(a.score) >= 0); assert.equal(a.seq, b.seq)
  const won = g.log.filter(([m]) => m === 0), why = {}; for (const [, e] of won) why[e.why] = (why[e.why] || 0) + 1
  console.log('score', a.score, 'events', a.seq, JSON.stringify(why)); assert.equal(g.log.length, won.length * 2); assert.ok(!why.serve)
  a.again(); g.run(0.01); assert.equal(a.first, 1)
})

test('a slow line that loses one message in five still finishes with both ends agreeing', () => {
  const g = pair({ delay: 0.18, loss: 0.2, skill: [0.7, 0.7], seed: 11 }); assert.ok(g.run(1500)); assert.deepEqual(g.P[0].score, g.P[1].score); console.log('lossy score', g.P[0].score)
})

test('someone who reloads the page picks the game up where it was', () => {
  const g = pair({ skill: [0.8, 0.8], seed: 21 }); g.run(40); const old = g.P[1], fresh = new Match({ help: 'casual' }, () => {}, 1, old.send); g.P[1] = fresh
  fresh.receive(g.P[0].ev); assert.deepEqual(fresh.score, g.P[0].score); assert.ok(g.run(900)); assert.deepEqual(g.P[0].score, g.P[1].score)
})

test('long rallies are possible', () => {
  const g = pair({ skill: [1, 1], seed: 8 }); let best = 0, n = 0, seq = 0
  for (let i = 0; i < 90; i++) { g.run(0.25) ; const e = g.P[0].ev; if (e.seq !== seq) { seq = e.seq } }
  let hits = 0; const send = g.P[0].send; console.log('events in 22 s', g.P[0].seq, g.P[0].score, g.log.filter(l => !l[0]).map(l => l[1].why).join()); assert.ok(g.P[0].seq > 12)
})

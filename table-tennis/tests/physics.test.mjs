import test from 'node:test'
import assert from 'node:assert/strict'
import * as P from '../src/physics.js'
import { HELP, feed, play, solve, swing, naturalPitch } from '../src/shots.js'

const T = P.TABLE.top
let seed = 7; const rnd = (a = 0, b = 1) => { seed = (seed * 1664525 + 1013904223) >>> 0; return a + (b - a) * seed / 4294967296 }

test('a 30 cm drop rebounds 23 cm, within 1 cm', () => {
  const b = P.makeBall([0.3, 0.6, T + P.R + 0.3]); let up = false, top = 0
  for (let i = 0; i < 400; i++) { P.step(b, P.DT, P.SOLIDS, true, () => { if (up) i = 999; up = true }); if (up) top = Math.max(top, b.p[2] - T - P.R) }
  assert.ok(Math.abs(top - 0.23) < 0.01, `rebound ${top}`)
})

test('topspin dips, backspin floats, sidespin curves', () => {
  const at = w => P.flight([0, -1.5, 1.1], [0, 9, 1], w, { yStop: 1 }).b.p
  const flat = at([0, 0, 0]), top = at([-300, 0, 0]), back = at([300, 0, 0]), side = at([0, 0, 300])
  assert.ok(flat[2] - top[2] > 0.08 && back[2] - flat[2] > 0.08, `${top[2]} ${flat[2]} ${back[2]}`)
  assert.ok(Math.abs(side[0]) > 0.08, `${side[0]}`)
})

test('topspin kicks forward and heavy backspin slows on the bounce', () => {
  const after = w => { const v = [0, 6, -3], s = [w, 0, 0]; P.strike(v, s, [0, 0, 1], P.SURF.table); return v[1] }
  assert.ok(after(-500) > 6 && after(0) < 6 && after(500) < 6 && after(150) < after(-150))
})

test('contact never adds energy to the ball on a still surface', () => {
  const E = (v, w) => v.reduce((a, x) => a + x * x, 0) + 2 / 3 * P.R ** 2 * w.reduce((a, x) => a + x * x, 0)
  for (let i = 0; i < 4000; i++) for (const s of Object.values(P.SURF)) {
    const v = [rnd(-15, 15), rnd(-15, 15), -rnd(0.2, 15)], w = [rnd(-800, 800), rnd(-800, 800), rnd(-800, 800)], e = E(v, w)
    P.strike(v, w, [0, 0, 1], s); assert.ok(E(v, w) <= e * 1.0001 && v[2] >= 0)
  }
})

test('10,000 shots up to 20 m/s never pass through the table, net, posts or hall', () => {
  const inside = (p, b, m) => Math.abs(p[0] - b.cx) < b.hx + b.r - m && Math.abs(p[1] - b.cy) < b.hy + b.r - m && Math.abs(p[2] - b.cz) < b.hz + b.r - m
  for (let i = 0; i < 10000; i++) {
    const p = [rnd(-1.2, 1.2), rnd(-2, 2), rnd(0.8, 1.6)], t = [rnd(-0.9, 0.9), rnd(-1.4, 1.4), rnd(0.6, 0.95)]
    if (P.SOLIDS.some(b => inside(p, b, -0.03))) continue
    const d = Math.hypot(t[0] - p[0], t[1] - p[1], t[2] - p[2]) || 1, s = rnd(1, 20)
    const b = P.makeBall(p, t.map((x, k) => (x - p[k]) / d * s), [rnd(-800, 800), rnd(-800, 800), rnd(-300, 300)])
    let net = false, table = false
    for (let k = 0; k < 90; k++) {
      const a = [...b.p]; let touched = false
      P.step(b, P.DT, P.SOLIDS, true, () => { touched = true })
      assert.ok(b.p.every(Number.isFinite))
      assert.ok(b.p[2] > P.R - 1e-3 && b.p[0] > P.HALL.x0 && b.p[0] < P.HALL.x1 && Math.abs(b.p[1]) < 7, `left hall ${b.p}`)
      for (const q of P.SOLIDS) assert.ok(!inside(b.p, q, 0.0002), `inside ${q.surf} ${b.p}`)
      if (!touched) {
        const f = (x, i) => a[i] + (b.p[i] - a[i]) * x
        if (a[1] * b.p[1] < 0) { const x = a[1] / (a[1] - b.p[1]); if (Math.abs(f(x, 0)) < 0.9 && f(x, 2) > T && f(x, 2) < T + P.NET.h) net = true }
        if ((a[2] - T) * (b.p[2] - T) < 0) { const x = (a[2] - T) / (a[2] - b.p[2]); if (Math.abs(f(x, 0)) < P.TABLE.halfW && Math.abs(f(x, 1)) < P.TABLE.halfL) table = true }
      }
    }
    assert.ok(!net && !table, `shot ${i} passed through ${net ? 'net' : 'table'}`)
  }
})

test('edge, side, net tape, mesh and post each answer differently', () => {
  const first = (p, v) => { let r; const b = P.makeBall(p, v); for (let i = 0; i < 200 && !r; i++) P.step(b, P.DT, P.SOLIDS, true, (s, n) => { r ??= { s, n: [...n], v: [...b.v] } }); return r }
  assert.equal(first([0, 0.8, 1], [0, 0, -2]).s, 'table')
  const edge = first([0, 1.383, 1], [0, 0, -2]); assert.equal(edge.s, 'table'); assert.ok(edge.v[1] > 0.5, 'edge kicks outward')
  assert.equal(first([0, 1.6, 0.75], [0, -6, 0.2]).s, 'side')
  assert.equal(first([0.2, -0.6, 0.93], [0, 6, 0.4]).s, 'tape')
  const net = first([0.2, -0.6, 0.85], [0, 8, 0.3]); assert.equal(net.s, 'net'); assert.ok(Math.abs(net.v[1]) < 1.2, 'mesh swallows the ball')
  assert.equal(first([0.908, -0.6, 0.86], [0, 8, 0.3]).s, 'post')
})

test('the machine lands every feed setting on the player side, over the net', () => {
  for (const sp of [5, 6, 7.5, 9]) for (const s of [[0, 0, 0], [180, 0, 0], [-160, 0, 0], [40, 0, 160], [40, 0, -160]]) for (const x of [-0.45, 0, 0.45]) {
    const m = [0, 1.75, 1.08], f = feed(m, x, -0.85, sp, s); assert.ok(f, `no feed ${sp} ${s} ${x}`)
    const r = P.flight(m, f.v, f.w); assert.equal(r.first.name, 'table'); assert.ok(r.first.p[1] < -0.4 && Math.abs(r.first.p[0]) < 0.72 && r.net > 0, `${sp} ${s} ${x} -> ${r.first.p}`)
  }
})

const shots = (help, u, err = 0) => {
  let ok = 0, n = 0
  for (const sp of [5.2, 6, 7]) for (const s of [[30, 0, 0], [200, 0, 0], [-150, 0, 0], [30, 0, 140]]) for (const x of [-0.4, 0, 0.4]) {
    const f = feed([0, 1.75, 1.08], x, -0.85, sp, s), r = P.flight([0, 1.75, 1.08], f.v, f.w, { yStop: -1.55, bounces: 1 })
    if (!r.reached || r.b.p[2] < 0.85) continue
    const c = play(r.b, u[0], u[1], err, help), g = P.flight(r.b.p, c.v, c.w); n++
    if (g.first?.name === 'table' && g.first.p[1] > 0) ok++
  }
  return ok / n
}
test('help levels: casual lands nearly everything, simulation asks for skill', () => {
  const strokes = { still: [0, 0], drive: [0.3, 1.5], loop: [0, 3.5], cut: [0, -1.8], wide: [2, 1] }, out = {}
  for (const h in HELP) { out[h] = {}; for (const k in strokes) out[h][k] = +shots(h, strokes[k]).toFixed(2) }
  console.log(JSON.stringify(out))
  for (const k in strokes) assert.ok(out.casual[k] >= 0.9, `casual ${k} ${out.casual[k]}`)
  const mean = h => Object.values(out[h]).reduce((a, b) => a + b) / 5
  assert.ok(mean('casual') > mean('professional') && mean('professional') > mean('simulation') && mean('simulation') > 0.2)
})
test('aiming is quick enough to run inside one frame', () => {
  const f = feed([0, 1.75, 1.08], 0, -0.85, 6, [30, 0, 0]), r = P.flight([0, 1.75, 1.08], f.v, f.w, { yStop: -1.55, bounces: 1 })
  const t = performance.now(); for (let i = 0; i < 50; i++) play(r.b, 0.3, 1 + i * 0.05, 0, 'casual')
  const ms = (performance.now() - t) / 50; console.log('ms per shot', ms.toFixed(2)); assert.ok(ms < 8)
})

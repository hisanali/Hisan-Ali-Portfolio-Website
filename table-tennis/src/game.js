// Free hit: the machine feeds, you return. No drawing here, so tests can play it too.
import { DT, R, TABLE, NET, SOLIDS, COURT, makeBall, step, flight } from './physics.js'
import { HELP, BLADE, feed, play, swing, naturalPitch } from './shots.js'

export const MOUTH = [0, 1.76, 1.08]
export const PLANE = -1.6 // the paddle's resting distance from the net
export const REACH = { x: 1.15, z0: 0.68, z1: 1.62 }
const TAU = Math.PI * 2, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t
const PACE = { easy: 5.9, medium: 7.2, fast: 9 }
// turns a second about (x, y, z): +x is topspin for a ball coming towards you
const SPIN = { none: [[4, 0, 0]], top: [[45, 0, 0]], back: [[-32, 0, 0]], side: [[8, 0, 32], [8, 0, -32]] }
SPIN.mixed = [...SPIN.none, ...SPIN.top, ...SPIN.back, ...SPIN.side]

export class FreeHit {
  constructor(set = {}, on = () => {}, random = Math.random) {
    this.set = { help: 'casual', pace: 'easy', spin: 'none', ...set }; this.on = on; this.random = random
    this.solids = SOLIDS; this.balls = []; this.t = 0; this.acc = 0; this.live = null; this.state = 'idle'; this.next = Infinity
    this.hand = { x: 0.25, z: 1.0, ux: 0, uz: 0, soft: false } // where the player points, and how fast
    this.pad = { x: 0.25, y: PLANE, z: 1.0, pitch: 0.1, yaw: 0, hitAt: -9, ux: 0, uz: 0 }
    this.trail = []; this.peak = { s: 0, ux: 0, uz: 0, t: -9 }; this.help = { x: 0, z: 0 }; this.queued = null
    this.fed = 0; this.good = 0; this.streak = 0; this.best = 0; this.pred = null; this.last = null
  }

  start() { this.state = 'wait'; this.next = this.t + 1.1 }
  reset() { this.balls.length = 0; this.fed = this.good = this.streak = 0; this.live = null; this.start() }

  // newest hand position from any input; velocity in metres a second across the hitting plane
  point(x, z, ux, uz) {
    const h = this.hand; h.x = clamp(x, -REACH.x, REACH.x); h.z = clamp(z, REACH.z0, REACH.z1); h.ux = ux; h.uz = uz
    const k = h.soft ? 0.3 : 1, s = Math.hypot(ux, uz) * k
    // moving sideways to reach the ball is not a stroke; a brush up, down, or a hard swipe across is
    if (Math.abs(uz) < Math.abs(ux) * 0.5 && s < 2.6) return
    if (s >= this.peak.s || this.t - this.peak.t > HELP[this.set.help].early) this.peak = { s, ux: ux * k, uz: uz * k, t: this.t }
  }
  // keyboard strokes: remembered briefly, so a slightly early press still counts
  stroke(kind) { this.queued = { ux: clamp(-this.hand.x * 0.6, -0.6, 0.6), uz: { top: 2.6, back: -1.7, push: 0.2 }[kind], t: this.t } }

  launch() {
    const pick = SPIN[this.set.spin], s = pick[Math.floor(this.random() * pick.length)].map(x => x * TAU)
    const wide = this.set.help === 'casual' ? 0.34 : 0.52, tx = mix(-wide, wide, this.random()), ty = -mix(0.78, 1.02, this.random())
    let sp = PACE[this.set.pace], f, arrive
    for (let i = 0; i < 8; i++, sp *= 0.93) { // honour the help level's time to react
      f = feed(MOUTH, tx, ty, sp, s); if (!f) continue
      arrive = flight(MOUTH, f.v, f.w, { yStop: PLANE, bounces: 1 }); if (arrive.t >= HELP[this.set.help].minTime) break
    }
    if (!f) f = feed(MOUTH, 0, -0.85, 6.4, [25, 0, 0])
    const b = makeBall(MOUTH, f.v, f.w); b.prev = [...b.p]; b.q = [0, 0, 0, 1]; b.born = this.t
    this.balls.push(b); if (this.balls.length > 12) this.balls.shift()
    this.live = b; this.state = 'incoming'; this.bounced = 0; this.over = false; this.fed++; this.last = null; this.missAt = null
    this.on('feed', { b }); this.predict()
  }

  // where the ball will meet the hitting plane
  predict() {
    const b = this.live, left = this.bounced ? 0 : 1
    const f = flight(b.p, b.v, b.w, { yStop: PLANE + 0.05, bounces: left })
    this.pred = f.reached ? { x: f.b.p[0], z: f.b.p[2], at: this.t + f.t } : null
  }

  finish(why, good) {
    if (this.state === 'wait' || this.state === 'idle') return
    if (good) { this.good++; this.streak++; this.best = Math.max(this.best, this.streak) } else this.streak = 0
    this.state = 'wait'; this.next = this.t + (good ? 0.8 : 1.15); this.pred = null
    this.on('result', { why, good, shot: this.last })
  }

  tick() {
    this.t += DT
    const { set, hand, pad, live } = this, H = HELP[set.help]
    if (this.state === 'wait' && this.t >= this.next - 0.55 && !this.wound) { this.wound = true; this.on('windup') }
    if (this.state === 'wait' && this.t >= this.next) { this.wound = false; this.launch() }

    if (this.state === 'incoming' && this.pred && this.bounced === 1 && live.p[1] < PLANE + 0.06) { this.pred.x = live.p[0]; this.pred.z = live.p[2] } // stay with a ball that comes deep
    // help with reaching: closes part of the gap as the ball arrives, then lets go
    let hx = 0, hz = 0
    if (this.state === 'incoming' && this.pred) {
      const left = this.pred.at - this.t, w = clamp(1 - (left - 0.06) / 0.42, 0, 1), dx = this.pred.x - hand.x, dz = this.pred.z - hand.z
      const d = Math.hypot(dx, dz), k = Math.min(1, H.max / (d || 1)) * H.reach * w * w * (3 - 2 * w)
      hx = dx * k; hz = dz * k
    }
    const ease = 1 - Math.exp(-DT * (this.state === 'incoming' ? 40 : 11))
    this.help.x += (hx - this.help.x) * ease; this.help.z += (hz - this.help.z) * ease
    const since = this.t - pad.hitAt, k = Math.min(1, since / 0.5), through = since < 0.5 ? Math.sin(Math.sqrt(k) * Math.PI) * (1 - k * 0.35) : 0, pow = Math.min(1, Math.hypot(pad.ux, pad.uz) / 4)
    pad.x = hand.x + this.help.x; pad.z = hand.z + this.help.z + through * clamp(pad.uz, -2, 3) * 0.035
    // the hand gives a little when the ball comes deep, and drives through it after a hit
    const back = this.state === 'incoming' && this.bounced === 1 && live.p[1] < PLANE + 0.1 ? Math.max(H.block, live.p[1] - 0.03) - PLANE : 0
    this.give = (this.give || 0) + (Math.min(0, back) - (this.give || 0)) * (1 - Math.exp(-DT * 60))
    pad.y = PLANE + this.give + (pad.reach || 0) * Math.max(0, 1 - since / 0.4) + through * (0.1 + 0.24 * pow)
    this.trail.push(pad.x, pad.z); if (this.trail.length > 48) this.trail.splice(0, 2)
    if (since > 0.12) { // follow the hand's own angle between hits
      const sw = swing(hand.ux, hand.uz), e = 1 - Math.exp(-DT * 14)
      pad.pitch += (naturalPitch(sw) * 0.7 - pad.pitch) * e; pad.yaw += (-pad.x * 0.25 - pad.yaw) * e
    }

    for (const b of this.balls) {
      b.prev[0] = b.p[0]; b.prev[1] = b.p[1]; b.prev[2] = b.p[2]
      if (b.still) continue
      step(b, DT * (b.rate || 1), this.solids, true, (name, n, speed) => { if (speed > 0.25) this.on('hit', { name, speed, p: b.p, b }); if (b === live) this.touch(name, b) })
      turn(b.q, b.w, DT * (b.rate || 1))
    }
    if (this.live && this.state === 'incoming' && this.bounced === 1) this.tryHit(H)
    if (this.live && this.state === 'returned' && this.t - this.last.t > 3) this.expire()
  }

  expire() { this.finish('long', false) }

  // distance from the ball to the path the paddle has just swept
  gap(b) {
    const q = this.trail; let best = Infinity
    for (let i = q.length - 4; i >= 0; i -= 4) {
      const ax = q[i], az = q[i + 1], dx = q[i + 2] - ax, dz = q[i + 3] - az, l = dx * dx + dz * dz
      const t = l ? clamp(((b.p[0] - ax) * dx + (b.p[2] - az) * dz) / l, 0, 1) : 0
      best = Math.min(best, Math.hypot(ax + dx * t - b.p[0], az + dz * t - b.p[2]))
    }
    return best
  }

  tryHit(H) {
    const b = this.live, y = b.p[1]
    if (b.v[1] >= 0 || y > H.zone[0]) return
    const size = BLADE * H.size + R * 0.5, d = this.gap(b)
    const key = this.queued && this.t - this.queued.t < 0.4 ? this.queued : null
    const pk = this.peak, age = this.t - pk.t, fresh = age < H.early && pk.s > 0.7, slowing = Math.hypot(this.hand.ux, this.hand.uz) < pk.s * 0.92 || this.t - pk.t > 0.03
    const swingNow = fresh && slowing && (age < 0.1 || y <= PLANE + 0.15), block = y <= H.block
    if (d <= size && (swingNow || block)) {
      const u = key || (fresh ? pk : { ux: this.hand.ux * 0.3, uz: this.hand.uz * 0.3 })
      const off = set01(d / size) * (this.set.help === 'casual' ? 0.35 : 1), inSpeed = Math.hypot(...b.v)
      const c = play(b, u.ux, u.uz, off, this.set.help)
      b.v = [...c.v]; b.w = [...c.w]; this.queued = null
      Object.assign(this.pad, { hitAt: this.t, pitch: c.pitch, yaw: c.yaw, reach: y - PLANE, ux: u.ux, uz: u.uz })
      this.help.x += b.p[0] - this.pad.x; this.help.z += b.p[2] - this.pad.z
      this.give = 0; this.peak = { s: 0, ux: 0, uz: 0, t: -9 }
      this.last = { swung: !!key || fresh, t: this.t, speed: Math.hypot(...b.v), spin: Math.hypot(...b.w) / TAU, kind: kindOf(b), off, inSpeed }
      this.state = 'returned'; this.cleared = false; this.clip = false; this.pred = null
      this.on('hit', { name: 'paddle', speed: c.speed, p: b.p, b, off }); this.on('return', this.last)
    } else if (y < H.zone[1] - 0.1) this.finish('missed', false)
  }

  touch(name, b) {
    if (this.state === 'incoming') {
      if (name === 'table' && b.p[1] < 0) { if (++this.bounced > 1) this.finish('missed', false); else this.predict() }
      else if (name === 'floor' || name === 'wall') this.finish('missed', false)
    } else if (this.state === 'returned') {
      if (name === 'net' || name === 'tape' || name === 'post') this.clip = true
      else if (name === 'table') this.finish(b.p[1] > 0 ? (this.clip ? 'clip' : isEdge(b) ? 'edge' : 'in') : (this.clip ? 'net' : 'short'), b.p[1] > 0)
      else this.finish(this.clip ? 'net' : Math.abs(b.p[0]) > TABLE.halfW && b.p[1] < TABLE.halfL + 0.6 ? 'wide' : 'long', false)
    }
  }

  update(dt) {
    this.acc += Math.min(dt, 0.1); while (this.acc >= DT) { this.tick(); this.acc -= DT }
    return this.acc / DT // how far between two steps the picture is
  }
}
const set01 = x => clamp(x, 0, 1)
const isEdge = b => Math.abs(b.p[0]) > TABLE.halfW - 0.001 || Math.abs(b.p[1]) > TABLE.halfL - 0.001
const kindOf = b => { const [x, , z] = b.w.map(v => v / TAU); return Math.abs(z) > 12 && Math.abs(z) > Math.abs(x) ? 'side' : x < -8 ? 'top' : x > 8 ? 'back' : 'flat' }

function turn(q, w, dt) {
  const a = Math.hypot(w[0], w[1], w[2]) * dt; if (a < 1e-7) return
  const s = Math.sin(a / 2) / (a / dt), x = w[0] * s, y = w[1] * s, z = w[2] * s, c = Math.cos(a / 2), [X, Y, Z, W] = q
  q[0] = c * X + x * W + y * Z - z * Y; q[1] = c * Y + y * W + z * X - x * Z; q[2] = c * Z + z * W + x * Y - y * X; q[3] = c * W - x * X - y * Y - z * Z
  const l = Math.hypot(...q); for (let i = 0; i < 4; i++) q[i] /= l
}

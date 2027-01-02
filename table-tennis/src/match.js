// Two people, one at each end. Each device sees itself at the near end and decides everything that happens on its own half,
// so your own shots are never delayed. What travels between them is a numbered list of events; only the player whose turn it is may add one.
import { DT, R, TABLE, SOLIDS, makeBall, flight } from './physics.js'
import { HELP, serve } from './shots.js'
import { FreeHit, PLANE } from './game.js'

export const flip = v => [-v[0], -v[1], v[2]] // the same point, speed or spin seen from the other end
const ROOM = SOLIDS.filter(b => !(b.cy === 1.98 && b.cx === 0)) // no feeding machine in a match
const clamp = (x, a, b) => Math.min(b, Math.max(a, x))

// who serves: two each, then one each from 10-10
export const server = (score, first) => { const n = score[0] + score[1]; return n < 20 ? (first + (n >> 1)) % 2 : (first + n) % 2 }
export const winner = s => Math.max(...s) >= 11 && Math.abs(s[0] - s[1]) >= 2 ? (s[0] > s[1] ? 0 : 1) : -1

export class Match extends FreeHit {
  // me: 0 for the player who opened the room, 1 for the friend. send(event) delivers to the other device.
  constructor(set, on, me, send, random) {
    super(set, on, random); this.solids = ROOM; this.me = me; this.send = send; this.seq = 0; this.ev = null; this.score = [0, 0]; this.first = 0
    this.far = { x: 0.25, y: 1.6, z: 1, pitch: 0.1, yaw: 0, tx: 0.25, tz: 1, tp: 0.1, tw: 0, hitAt: -9, left: false }; this.rtt = 0.1; this.rate = 1; this.sentAt = 0; this.moved = false
  }
  get myServe() { return server(this.score, this.first) === this.me }
  get over() { return this._over ?? false } set over(v) { this._over = v }

  // ---- events
  emit(kind, more = {}) {
    const ev = { seq: this.seq + 1, by: this.me, kind, score: [...this.score], first: this.first, ...more }
    this.seq = ev.seq; this.ev = ev; this.sentAt = this.t; this.send(ev); return ev
  }
  open() { if (this.seq) return; this.apply(this.emit('start')) }
  again() { if (winner(this.score) < 0) return; this.first = 1 - this.first; this.score = [0, 0]; this.apply(this.emit('start')) }
  receive(ev) { // repeats and late arrivals are ignored
    if (!ev || !(ev.seq > this.seq) || !Array.isArray(ev.score)) return false
    this.seq = ev.seq; this.ev = ev; this.score = [+ev.score[0] || 0, +ev.score[1] || 0]; this.first = ev.first ? 1 : 0; this.apply(ev); return true
  }
  apply(ev) {
    if (ev.kind === 'hit') return ev.by === this.me ? this.hold('watch') : this.arrive(ev)
    if (this.live) this.live.v = this.live.v.map(v => v) // the old ball keeps rolling
    this.pred = null; this.queued = null; this.rate = 1; this.state = 'wait'; this.next = this.t + (ev.kind === 'start' ? 1 : 1.5)
    const w = winner(this.score); if (w >= 0) { this.state = 'over'; this.next = Infinity }
    this.on(ev.kind === 'start' ? 'begin' : 'point', { won: ev.win === this.me, why: ev.why, let: ev.kind === 'let', over: w >= 0, champion: w === this.me })
  }
  hold(s) { this.state = s; this.pred = null }

  arrive({ ball, serve: srv }) {
    const p = flip(ball.p), old = this.live && !this.live.held && this.state !== 'wait' ? this.live : null
    if (this.live?.held) this.drop()
    const b = old || this.put(p); b.off = old ? old.p.map((v, i) => v - p[i] + (old.off ? old.off[i] : 0)) : null // the picture glides to the true path
    b.p = [...p]; b.prev = [...p]; b.v = flip(ball.v); b.w = flip(ball.w); b.still = false; b.rate = 1
    Object.assign(this.far, { hitAt: this.t, tx: p[0], tz: p[2], x: p[0], z: p[2], tp: ball.pitch || 0.1, pow: Math.min(1, Math.hypot(...ball.v) / 9) })
    this.live = b; this.state = 'incoming'; this.serving = !!srv; this.crossed = !srv; this.bounced = 0; this.clip = false; this.last = null; this.predict()
    this.on('hit', { name: 'paddle', speed: Math.hypot(...ball.v) * 0.7, p: b.p, b, off: 0, far: true })
  }

  // ---- balls
  put(p) { const b = makeBall(p); b.prev = [...p]; b.q = [0, 0, 0, 1]; b.born = this.t; this.balls.push(b); if (this.balls.length > 6) this.balls.shift(); return b }
  drop() { this.balls.splice(this.balls.indexOf(this.live), 1); this.live = null }

  // the next point: take the ball, or get ready to receive
  launch() {
    this.bounced = 0; this.serving = false; this.tossed = 0; this.queued = null; this.peak = { s: 0, ux: 0, uz: 0, t: -9 }
    this.live = this.put([0, this.myServe ? PLANE + 0.1 : 1.5, 0.96]); this.live.held = true; this.live.still = true
    this.state = this.myServe ? 'serve' : 'watch'; this.since = this.t; this.on('ready', { mine: this.myServe })
  }

  predict() {
    const b = this.live; if (!b) return
    const f = flight(b.p, b.v, b.w, { yStop: PLANE + 0.05, bounces: (this.crossed ? 0 : 1) + (this.bounced ? 0 : 1) })
    this.pred = f.reached ? { x: f.b.p[0], z: f.b.p[2], at: this.t + f.t } : null
  }

  // the receiving player's device is the umpire
  finish(why, good) { if (this.state === 'incoming') this.award(good ? this.me : 1 - this.me, why) }
  award(win, why) { const s = [...this.score]; s[win]++; this.score = s; this.apply(this.emit('point', { win, why })) }
  expire() {} // silence means the friend's device is slow, never that the ball was long

  touch(name, b) {
    if (this.state !== 'incoming') return
    const near = b.p[1] < 0
    if (name === 'net' || name === 'tape' || name === 'post') { if (!this.bounced) this.clip = true; return }
    if (name === 'table') {
      if (!this.crossed) { if (near) this.finish('serve', true); else { this.crossed = true; this.predict() } return }
      if (!near) return this.bounced ? this.finish('missed', false) : this.finish(this.clip ? 'net' : 'short', true)
      if (++this.bounced > 1) return this.finish('missed', false)
      if (this.serving && this.clip) return this.apply(this.emit('let', { why: 'let' }))
      return this.predict()
    }
    if (this.bounced) this.finish('missed', false)
    else this.finish(this.clip ? 'net' : Math.abs(b.p[0]) > TABLE.halfW && b.p[1] > -TABLE.halfL - 0.6 ? 'wide' : 'long', true)
  }

  tryHit(H) { if (this.crossed) { super.tryHit(H); if (this.state === 'returned') this.away(false) } }

  // my ball has left: tell the friend, and let it travel a touch slower here so it arrives when their answer does
  away(srv) {
    const b = this.live, f = flight(b.p, b.v, b.w, { yStop: 1.6, bounces: srv ? 2 : 1 })
    b.rate = f.reached ? clamp(f.t / (f.t + this.rtt), 0.5, 1) : 1; this.out = f.reached ? { x: f.b.p[0], z: f.b.p[2], at: this.t + f.t / b.rate } : null
    this.emit('hit', { serve: srv, ball: { p: [...b.p], v: [...b.v], w: [...b.w], pitch: this.pad.pitch } })
  }

  stroke(kind) { super.stroke(kind); if (this.state === 'serve') this.toss({ ...this.queued }) }
  toss(u) {
    if (this.tossed || this.t - this.since < 0.35) return
    const b = this.live; this.tossed = this.t; this.use = u; this.queued = null; b.still = false; b.v = [0, 0, 1.95]; b.w = [3, 0, 0]
  }
  serveTick() {
    const b = this.live, pk = this.peak
    if (!this.tossed) {
      const k = 1 - Math.exp(-DT * 18); b.prev = [...b.p]; b.p[0] += (this.pad.x - (this.set.hand === 'left' ? -0.17 : 0.17) - b.p[0]) * k; b.p[1] = PLANE + 0.1; b.p[2] += (clamp(this.pad.z, 0.9, 1.15) - 0.04 - b.p[2]) * k
      if (pk.s > 1.1 && this.t - pk.t < 0.1 && pk.t > this.since + 0.35) this.toss({ ux: pk.ux, uz: pk.uz })
      return
    }
    b.v[0] = clamp((this.pad.x - b.p[0]) / Math.max(0.05, 0.38 - (this.t - this.tossed)), -2, 2) // the toss drifts to the paddle
    if (pk.s > Math.hypot(this.use.ux, this.use.uz) && this.t - this.tossed < 0.2) this.use = { ux: pk.ux, uz: pk.uz } // the strongest part of the swipe counts
    if (b.v[2] < 0 && b.p[2] < 1.02) {
      const c = serve(b.p, this.use.ux, this.use.uz); b.held = false; b.v = [...c.v]; b.w = [...c.w]; b.prev = [...b.p]
      Object.assign(this.pad, { hitAt: this.t, pitch: c.pitch, yaw: 0, reach: b.p[1] - PLANE, ux: this.use.ux, uz: this.use.uz }); this.help.x += b.p[0] - this.pad.x; this.help.z += b.p[2] - this.pad.z
      this.peak = { s: 0, ux: 0, uz: 0, t: -9 }; this.state = 'returned'; this.last = { t: this.t, speed: Math.hypot(...b.v), swung: true }
      this.on('hit', { name: 'paddle', speed: Math.hypot(...b.v) * 0.8, p: b.p, b, off: 0 }); this.away(true)
    }
  }

  // the friend's paddle, sent several times a second and smoothed here
  pose() { const b = this.live?.held && this.state === 'serve' ? this.live.p.map(v => +v.toFixed(3)) : 0, p = this.pad; return { x: +p.x.toFixed(3), z: +p.z.toFixed(3), p: +p.pitch.toFixed(2), w: +p.yaw.toFixed(2), b, l: this.set.hand === 'left' ? 1 : 0 } }
  look(m) {
    const f = this.far, n = (v, d, a) => Number.isFinite(v) ? clamp(v, -a, a) : d
    f.tx = -n(m.x, 0, 1.6); f.tz = n(m.z, 1, 2); f.tp = n(m.p, 0, 1.2); f.tw = n(m.w, 0, 1.2); f.left = !!m.l
    if (m.b && this.state === 'watch' && this.live?.held) this.carry = flip(m.b.map(v => n(v, 0, 3)))
  }

  tick() {
    if (this.state === 'serve') this.serveTick()
    if (this.state === 'watch' && this.live?.held && this.carry) { const b = this.live, k = 1 - Math.exp(-DT * 16); b.prev = [...b.p]; for (let i = 0; i < 3; i++) b.p[i] += (this.carry[i] - b.p[i]) * k }
    super.tick()
    const f = this.far, a = this.state === 'returned' && this.out ? clamp(1 - (this.out.at - this.t) / 0.35, 0, 1) * 0.6 : 0, k = 1 - Math.exp(-DT * 15), s = this.t - f.hitAt
    const gx = f.tx + (a ? (this.out.x - f.tx) * a : 0), gz = f.tz + (a ? (this.out.z - f.tz) * a : 0)
    f.x += (gx - f.x) * k; f.z += (gz - f.z) * k; f.pitch += (f.tp - f.pitch) * k; f.yaw += (f.tw - f.yaw) * k; f.y = 1.6 - (s < 0.5 ? Math.sin(Math.sqrt(s / 0.5) * Math.PI) * (0.12 + 0.2 * (f.pow || 0)) : 0)
    for (const b of this.balls) if (b.off) { const e = Math.exp(-DT * 11); b.off = b.off.map(v => v * e); if (Math.hypot(...b.off) < 0.002) b.off = null }
    if (this.ev?.by === this.me && this.t - this.sentAt > 1.5 && this.state !== 'serve') { this.sentAt = this.t; this.send(this.ev) } // in case it was lost
  }
}

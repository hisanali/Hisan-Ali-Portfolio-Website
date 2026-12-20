import { approach, delivery, findPass, defendChoice, support } from './assistance.js'
import { Vector3 as V, MathUtils as M } from '../evermile/vendor/three.module.js'
export const radius = 0.11,
  end = 52.5,
  edge = 34
const { clamp, damp } = M
const home = ['Ortiz', 'Ali', 'Nash', 'Dias', 'Issa', 'Milo', 'Nouri', 'Cruz', 'Sato', 'Zaid', 'Tariq']
const away = ['Yusuf', 'Nico', 'Amir', 'Bello', 'Tan', 'Mensah', 'Samir', 'Noah', 'Jules', 'Rami', 'Musa']
const systems = {
  11: [
    [0, -50],
    [-25, -30],
    [-9, -32],
    [9, -32],
    [25, -30],
    [0, -22],
    [-15, -15],
    [15, -15],
    [-24, -4],
    [24, -4],
    [0, 0],
  ],
  7: [
    [0, -50],
    [-16, -30],
    [16, -30],
    [0, -20],
    [-22, -7],
    [22, -7],
    [0, 0],
  ],
  5: [
    [0, -50],
    [-17, -25],
    [17, -25],
    [0, -14],
    [0, 0],
  ],
}
const dir = (a) => new V(Math.sin(a), 0, Math.cos(a))
const yaw = (v) => Math.atan2(v.x, v.z)
const angle = (a) => Math.atan2(Math.sin(a), Math.cos(a))
const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const aim = (a, b) => b.clone().sub(a).setY(0).normalize()
function action(p, clip, rate, duration, contact, execute) {
  p.action = { clip, rate, duration, time: 0, contact, execute }
}
export function flight(b, dt) {
  const { pos: x, vel: v, spin: w } = b
  const speed = v.length(),
    air = 0.054,
    drag = air * (0.205 + 0.19 / (1 + Math.exp((speed - 13) * 0.39)))
  const a = v.clone().multiplyScalar(-speed * drag)
  const lift = new V().crossVectors(w, v)
  a.addScaledVector(lift, (air * 0.099) / (1 + (0.27 * lift.length()) / Math.max(0.1, speed * speed)))
  a.y -= 9.81
  x.addScaledVector(v, dt).addScaledVector(a, 0.5 * dt * dt)
  v.addScaledVector(a, dt)
  w.multiplyScalar(Math.exp(-dt * 0.085))
  if (x.y <= radius && v.y < 0) {
    x.y = radius
    const impact = -v.y
    v.y = impact < 0.72 ? 0 : impact * (0.51 + 0.17 * Math.exp(-impact * 0.21))
    const dx = v.x + radius * w.z,
      dz = v.z - radius * w.x,
      friction = Math.min(0.4, (0.46 * (impact + v.y)) / Math.max(0.0001, Math.hypot(dx, dz)))
    v.x -= dx * friction
    v.z -= dz * friction
    w.x += (1.5 * dz * friction) / radius
    w.z -= (1.5 * dx * friction) / radius
    if (v.y === 0) {
      const f = Math.max(0, 1 - dt * (0.055 + 0.87 / Math.max(0.001, v.length())))
      v.multiplyScalar(f)
      w.x *= f
      w.z *= f
      w.y *= Math.exp(-2 * dt)
    }
    return impact
  }
  return 0
}
export function steer(p, target, dt) {
  const speed = p.vel.length(),
    want = target.length()
  const old = speed > 0.15 ? yaw(p.vel) : yaw(target),
    diff = want ? angle(yaw(target) - old) : 0
  const accel = clamp((want * Math.max(0, Math.cos(diff)) - speed) * 9, -9.5, 8.5 - 0.66 * speed)
  const maxAngle = Math.min(11, Math.sqrt(140 - accel * accel) / Math.max(0.1, speed)) * dt
  const change = clamp(diff, -maxAngle, maxAngle)
  p.turn = change / dt
  p.accel = accel
  p.vel.copy(dir(old + change)).multiplyScalar(Math.max(0, speed + dt * accel))
  if (!want && speed < 0.055) p.vel.setScalar(0)
}
export class Match {
  constructor(size, minutes, notify, sound) {
    this.notify = notify
    this.sound = sound
    this.minutes = minutes
    this.score = [0, 0]
    this.time = 0
    this.elapsed = 0
    this.half = 1
    this.ball = { pos: new V(0, radius, 0), vel: new V(), spin: new V() }
    this.players = []
    this.teams = [0, 1].map((side) =>
      systems[size].map(([x, z], index) => {
        const p = {
          index,
          side,
          name: (side ? away : home)[index],
          number: index + 1,
          keeper: !index,
          base: new V(x, 0, z),
          pos: new V(),
          vel: new V(),
          yaw: 0,
          turn: 0,
          accel: 0,
          dir: side ? -1 : 1,
          energy: 1,
          cool: 0,
          think: 0,
        }
        this.players.push(p)
        return p
      }),
    )
    this.kickoff(0)
  }
  kickoff(side) {
    for (const p of this.players) {
      p.pos.copy(p.base).multiplyScalar(p.dir)
      if (!p.base.z) p.pos.z = -13 * p.dir
      p.vel.setScalar(0)
      p.action = null
      p.yaw = p.dir === 1 ? 0 : Math.PI
      p.cool = 0
      p.jockey = false
    }
    const taker = this.teams[side].at(-1)
    // Give the ball carrier two short options on their own side of halfway.
    this.teams[side].at(-2).pos.set(-6 * taker.dir, 0, -3 * taker.dir)
    this.teams[side].at(-3).pos.set(7 * taker.dir, 0, -4 * taker.dir)
    this.reset(taker, new V(0, 0, 0), 'Kick off', 0.85)
  }
  reset(p, pos, text, hold) {
    this.ball.pos.copy(pos).setY(radius)
    this.ball.spin.setScalar(0)
    this.ball.vel.setScalar(0)
    this.last = p
    this.target = null
    this.owner = null
    this.throwIn = false
    this.pressUntil = 0
    this.pending = null
    this.switchLock = 0
    this.recoverUntil = 0
    for (const q of this.players) q.runUntil = 0
    this.restartType = text
    p.pos.copy(pos).setY(0)
    p.yaw = Math.atan2(-pos.x * 0.7, p.dir * end - pos.z || p.dir)
    p.pos.addScaledVector(dir(p.yaw), -0.48)
    p.action = null
    p.vel.setScalar(0)
    this.take(p)
    this.state = 'set'
    this.delay = hold
    if (p.side) this.select(this.closest(0, pos))
    this.notify(text)
  }
  closest(side, at, skip) {
    let best,
      d = Infinity
    for (const p of this.teams[side]) {
      if (p.keeper || p === skip || p.action?.clip === 'tackle') continue
      const s = flat(p.pos, at)
      if (s < d) {
        best = p
        d = s
      }
    }
    return best || this.teams[side][1]
  }
  select(p) {
    this.selected = p
  }
  take(p) {
    this.owner = p
    this.acquired = this.time
    if (this.pending?.player !== p) this.pending = null
    if (p.side === 0) this.pressUntil = 0
    this.last = p
    this.target = null
    p.next = 0
    p.foot = 1
    p.think = 0.24
    p.caught = false
    p.touchCount = 0
    p.touch = undefined
    if (!p.side && !p.keeper) this.select(p)
  }
  get attacking() {
    return this.owner === this.selected || (!this.owner && this.target === this.selected)
  }
  button(kind, input, power = 0.28) {
    if (this.state !== 'live' && this.state !== 'set') return
    const p = this.selected
    if (!this.attacking) {
      if (this.state !== 'live') return
      if (kind === 'switch' || kind === 'pass') {
        this.select(defendChoice(this, input, p))
        this.switchLock = this.time + 1.35
      } else if (kind === 'press') {
        this.pressUntil = this.time + 2.6
      } else if (kind === 'lob') this.challenge(p, true)
      else if (kind === 'shoot') {
        this.recoverUntil = this.time + 0.65
        if (flat(p.pos, this.ball.pos) < 1.05) this.challenge(p, false)
      }
      return
    }
    if (kind === 'switch' || kind === 'press') return
    // Capture intent during the incoming pass, including the desired exit angle.
    if (this.state === 'set' || !this.owner || p.action) {
      if (!p.action?.execute)
        this.pending = {
          player: p,
          kind,
          input: input.clone(),
          power,
          until: this.time + (this.state === 'set' ? this.delay + 0.45 : this.owner ? 0.45 : 3.2),
        }
      return
    }
    this.kick(p, kind, input, power)
  }
  receiver(p, input, through, power = 0.28, high = false) {
    return findPass(this, p, input, through, power, high)
  }
  kick(p, kind, input, power) {
    if (p.action || this.owner !== p) return
    const hand = this.throwIn || p.caught
    if (hand) kind = 'lob'
    const shot = kind === 'shoot' || kind === 'curl' || kind === 'chip',
      through = kind === 'through',
      high = kind === 'lob' || p.keeper
    const receiver = shot ? null : this.receiver(p, input, through, power, high)
    const from = this.ball.pos
    const keeper = this.teams[1 - p.side][0]
    const open = keeper.pos.x > 0 ? -1 : 1
    const corner = Math.abs(input.x) > 0.2 ? Math.sign(input.x) : open
    const target = shot
      ? new V(corner * (2.18 + 0.69 * Math.abs(input.x)), 0, p.dir * end)
      : delivery(p, receiver, through, high, power).point
    const length = flat(from, target)
    const axis = aim(from, target)
    const rotation = angle(yaw(axis) - p.yaw)
    p.vel.clampLength(0, 1.8)
    const quick = !shot && !hand && !high && length < 21
    const rate = hand ? 1.32 : quick ? 1.14 : shot ? 1.52 : 1.76
    const clip = hand ? (p.caught ? 'throw' : 'line') : quick ? 'kick' : 'passball'
    action(
      p,
      clip,
      rate,
      (hand ? 2.26 : quick ? 0.47 : 0.89) / rate,
      (hand ? 1.52 : quick ? 0.134 : 0.47) / rate,
      () => {
        if (this.owner !== p) return
        p.caught = false
        this.throwIn = false
        if (hand) this.ball.pos.copy(p.pos).addScaledVector(axis, 0.44).setY(1.72)
        const exempt = ['Throw-in', 'Corner', 'Goal kick'].includes(this.restartType)
        this.restartType = null
        if (receiver && !exempt) {
          const line = this.teams[1 - p.side].map((q) => q.pos.z * p.dir).sort((a, b) => b - a)[1]
          if (receiver.pos.z * p.dir > Math.max(0, line, this.ball.pos.z * p.dir) + 0.08) {
            const point = receiver.pos.clone()
            this.reset(this.closest(1 - p.side, point), point, 'Offside', 1.35)
            this.sound('whistle', 0.4)
            return
          }
        }
        const serve = receiver && !hand ? delivery(p, receiver, through, high, power) : null
        if (serve) target.copy(serve.point)
        if (kind === 'oneTwo') p.runUntil = this.time + 3.6
        const b = this.ball,
          d = flat(b.pos, target),
          way = aim(b.pos, target)
        this.owner = null
        this.last = p
        this.target = receiver
        this.destination = target
        this.until = this.time + 3.2
        p.cool = 0.38
        this.sound('boot', 0.45 + 0.5 * power)
        const speed = hand
          ? clamp(7 + d * 0.34, 7, 19)
          : shot
            ? kind === 'chip'
              ? 16 + power * 4
              : 19 + power * 13
            : serve.speed
        const t = (d / speed) * (1 + 0.007 * d)
        b.vel.copy(way).multiplyScalar(speed)
        if (shot || high) {
          b.vel.y = shot
            ? clamp(4.65 * t + 0.74 / Math.max(t, 0.25) + (power - 0.53) * 2.2, 1, kind === 'chip' ? 12 : 9)
            : clamp(t * 4.95 - (hand ? 1.25 : 0), 3, 13)
          if (kind === 'chip') b.vel.y = Math.max(7.7, b.vel.y)
          b.spin.set(-p.dir * (high ? 23 : 8), kind === 'curl' ? (input.x >= 0 ? -31 : 31) * p.dir : 0, 0)
        } else b.spin.set(b.vel.z / radius, 0, -b.vel.x / radius)
        if (serve && high) {
          b.vel.copy(way).multiplyScalar((d / serve.travel) * (1 + 0.008 * d))
          b.vel.y = 4.86 * serve.travel
          b.spin.multiplyScalar(0.25)
        }
        if (shot && !p.side && d < 32) {
          const goal = target.clone().setY(kind === 'chip' ? 1.62 : 0.37 + power * 1.08)
          const duration = kind === 'chip' ? Math.max(1.05, t) : t
          b.vel.copy(goal).sub(b.pos).divideScalar(duration)
          b.vel.y += 4.905 * duration
          // Correct for aerodynamic drop and spin with the actual free-flight integrator.
          for (let i = 0; i < 4; i++) {
            const probe = { pos: b.pos.clone(), vel: b.vel.clone(), spin: b.spin.clone() }
            const n = Math.ceil(duration * 80)
            for (let k = 0; k < n; k++) flight(probe, duration / n)
            b.vel.addScaledVector(goal.clone().sub(probe.pos), 1 / duration)
          }
          b.vel.clampLength(0, 35)
        }
        if (receiver && !p.side) this.select(receiver)
      },
    )
    // Allow a plant step before playing across the body or back toward goal.
    p.action.turnFrom = p.yaw
    p.action.rotation = rotation
    p.action.time = -Math.max(0, Math.abs(rotation) / 12 - p.action.contact)
  }
  challenge(p, slide) {
    if (p.cool > 0 || p.action) return
    p.yaw = yaw(aim(p.pos, this.ball.pos))
    if (slide) p.vel.copy(dir(p.yaw)).multiplyScalar(7)
    action(p, slide ? 'tackle' : 'kick', slide ? 1.28 : 1, slide ? 1.38 : 0.49, slide ? 0.33 : 0.17, () => {
      const b = this.ball
      if (this.throwIn || this.owner?.caught) return
      if (flat(p.pos, b.pos) > (slide ? 1.52 : 1.02) || b.pos.y > 0.6 || this.owner?.side === p.side) return
      if (this.owner) {
        this.owner.cool = 0.37
        this.owner.action = null
      }
      this.owner = null
      this.last = p
      this.target = null
      this.restartType = null
      b.vel.copy(dir(p.yaw)).multiplyScalar(slide ? 6 : 2.3)
      b.vel.y = slide ? 0.9 : 0.23
      b.spin.set(b.vel.z / radius, 0, -b.vel.x / radius)
      this.sound('boot', 0.42)
      p.cool = 0.18
    })
  }
  keeper(p) {
    const b = this.ball,
      d = p.dir,
      gz = -end * d,
      dist = (b.pos.z - gz) * d
    if (p === this.owner) {
      p.think -= this.dt
      if (p.think <= 0) this.kick(p, 'lob', new V(0, 0, d), 0.52)
      return new V()
    }
    const closing = -b.vel.z * d,
      eta = (dist - 1.6) / Math.max(0.01, closing)
    const x = b.pos.x + b.vel.x * eta
    if (
      !this.owner &&
      closing > 8 &&
      eta > 0 &&
      eta < 0.55 &&
      Math.abs(x) < 4.5 &&
      Math.abs(x - p.pos.x) > 0.78
    ) {
      const sign = Math.sign(x - p.pos.x)
      p.yaw = d > 0 ? 0 : Math.PI
      p.vel.set(sign * clamp(Math.abs(x - p.pos.x) * 2.3, 2, 6.7), 0, 0)
      action(p, sign * d > 0 ? 'right' : 'left', 1.55, 2.08)
      return p.vel.clone()
    }
    const mark = new V(clamp(b.pos.x * 0.28, -3, 3), 0, gz + d * clamp(6 - dist * 0.17, 1.3, 4.4))
    return mark.sub(p.pos).clampLength(0, 4.5).multiplyScalar(1.35)
  }
  plan(p) {
    const b = this.ball,
      t = p.side,
      d = p.dir,
      o = this.owner
    p.jockey = false
    if (p.keeper) return this.keeper(p)
    if (p === o) {
      p.think -= this.dt
      const opp = this.chase[1 - t],
        gap = flat(p.pos, opp.pos)
      if (p.think <= 0) {
        p.think = 0.36 + Math.random() * 0.35
        if (end - p.pos.z * d < 20 && Math.abs(p.pos.x) < 18)
          this.kick(p, 'shoot', new V(Math.random() < 0.5 ? 0.84 : -0.84, 0, d), 0.56)
        else if (gap < 4 || Math.random() < 0.24) this.kick(p, 'pass', new V(0, 0, d), 0.45)
      }
      return new V(
        -p.pos.x * 0.18 + (gap < 5 ? (p.pos.x > opp.pos.x ? 2.7 : -2.7) : 0),
        0,
        d * 5.65,
      ).clampLength(0, 6.8)
    }
    const supporting = !t && this.time < this.pressUntil && p === this.closest(0, b.pos, this.selected)
    const chase = this.chase[t] === p || supporting
    let mark,
      speed = 5.1
    if (!o && p === this.target) {
      mark = this.destination.clone()
      speed = 7.6
    } else if (chase && (!o || t !== o.side) && this.target?.side !== t) {
      if (o) {
        const gap = flat(p.pos, o.pos)
        p.jockey = gap < 3.4
        mark = o.pos.clone().addScaledVector(o.vel, 0.2)
        // Shade one lane while the carrier settles, then close the gap.
        if (t && !o.side) {
          const settle = clamp((3.3 - (this.time - this.acquired)) / 1.2, 0, 1)
          mark.x += (p.index % 2 ? 1 : -1) * 1.65 * settle
        }
        mark.z -= d * (gap < 4 ? 1.75 : 2.5)
        if (
          flat(p.pos, b.pos) < (t ? 0.83 : 1.03) &&
          p.cool <= 0 &&
          (!t || this.time - this.acquired > 0.75)
        ) {
          this.challenge(p, false)
          return new V()
        }
        speed = t ? (p.jockey ? 2.82 : 4.98) : p.jockey ? 3.6 : 6.35
      } else {
        mark = b.pos.clone().addScaledVector(b.vel, 0.28).setY(0)
        speed = 7.25
      }
    } else {
      const attack = (o || this.target)?.side === t,
        front = p.base.z >= -8
      const depth = clamp(p.base.z + (attack ? 16 : 1) + b.pos.z * d * 0.69, -46, 48)
      mark = new V(clamp(p.base.x * 0.91 + b.pos.x * 0.32, -32, 32), 0, d * depth)
      if (front && attack) mark.z = clamp(b.pos.z + d * (11 + 3 * Math.sin(this.time + p.index)), -48, 48)
      if (attack) {
        const line = this.teams[1 - t].map((q) => q.pos.z * d).sort((a, b) => b - a)[1]
        mark.z = d * Math.min(mark.z * d, Math.max(0, line, b.pos.z * d) - 0.69)
      }
      if (attack && !t && o && !o.keeper && (p.runUntil > this.time || p.index >= this.teams[t].length - 4)) {
        mark.lerp(support(this, p, o), p.runUntil > this.time ? 1 : 0.81)
        if (p.runUntil > this.time) speed = 7.65
      }
      if (!attack && !front) {
        const foe = this.closest(1 - t, mark)
        if (flat(foe.pos, mark) < 8) mark.lerp(foe.pos, 0.61)
      }
      for (const q of this.teams[t])
        if (q !== p && flat(q.pos, p.pos) < 3) mark.addScaledVector(aim(q.pos, p.pos), 2)
    }
    return mark.sub(p.pos).multiplyScalar(1.8).clampLength(0, speed)
  }
  step(dt, input, sprint) {
    this.dt = dt
    this.time += dt
    if (this.state !== 'live') {
      if (this.state === 'end') return
      if (this.state === 'goal') {
        this.free(dt, true)
        for (const p of this.players) if (p.action) p.action.time += dt
      }
      if ((this.delay -= dt) <= 0) {
        if (this.state === 'goal') this.kickoff(this.restart)
        else {
          this.state = 'live'
          this.notify('')
          this.sound('whistle', 0.38)
          if (this.throwIn)
            this.kick(this.owner, 'lob', new V(-Math.sign(this.ball.pos.x), 0, this.owner.dir * 0.52), 0.34)
        }
      }
      return
    }
    this.elapsed += dt
    if (this.elapsed >= this.minutes * 30 * this.half) {
      if (this.half === 1) {
        this.half = 2
        for (const p of this.players) p.dir *= -1
        this.kickoff(1)
        this.notify('Half time · Switch ends')
        this.delay = 3
      } else {
        this.state = 'end'
        this.notify('Full time')
        this.sound('whistle', 0.75)
      }
      return
    }
    const b = this.ball
    if (this.owner && this.owner.vel.length() > 1.5) this.restartType = null
    if (this.pressUntil && this.time >= this.pressUntil) {
      this.pressUntil = 0
      this.notify('')
    }
    if (this.target && this.time > this.until) this.target = null
    this.chase = [this.closest(0, b.pos), this.closest(1, b.pos)]
    if (this.owner?.side === 1 && this.time > this.switchLock) {
      const next = defendChoice(this, new V())
      if (next !== this.selected && flat(this.selected.pos, b.pos) > flat(next.pos, b.pos) + 3.3) {
        this.select(next)
        this.switchLock = this.time + 0.58
      }
    }
    if (this.pending) {
      const q = this.pending
      if (q.until < this.time || q.player !== this.selected) this.pending = null
      else if (this.owner === q.player && !q.player.action) {
        this.pending = null
        this.kick(q.player, q.kind, q.input, q.power)
      }
    }
    for (const p of this.players) {
      p.cool = Math.max(0, p.cool - dt)
      if (p.action) {
        const a = p.action
        a.time += dt
        if (a.rotation !== undefined) {
          const remaining = Math.max(a.contact - a.time, 0)
          p.yaw =
            a.turnFrom + a.rotation - Math.sign(a.rotation) * Math.min(Math.abs(a.rotation), remaining * 12)
        }
        if (a.execute && a.time >= a.contact) {
          a.execute()
          a.execute = null
          if (this.state !== 'live') return
        }
        if (a.time > a.duration) p.action = null
        p.vel.multiplyScalar(
          Math.exp(-dt * (a.clip === 'tackle' ? 2.9 : ['left', 'right'].includes(a.clip) ? 1.65 : 9)),
        )
        p.turn = p.accel = 0
      } else {
        const control = p === this.selected
        if (control) p.jockey = false
        const v = control
          ? approach(this, p, input, this.pressHeld || this.time < this.recoverUntil, sprint)
          : this.plan(p)
        if (!p.action) {
          if (control) {
            const before = p.vel.length(),
              old = yaw(p.vel)
            const delta = v.clone().sub(p.vel)
            const rate = v.length() < before || v.dot(p.vel) < 0 ? 19 : 13.8
            p.vel.add(delta.clampLength(0, rate * dt))
            p.accel = (p.vel.length() - before) / dt
            p.turn = before < 0.5 ? 0 : clamp(angle(yaw(p.vel) - old) / dt, -6, 6)
          } else steer(p, v, dt)
        }
        const look =
          p.jockey || p.keeper || (this.owner !== p && p.vel.length() < 0.34) ? aim(p.pos, b.pos) : p.vel
        if (!p.action && look.lengthSq() > 0.01)
          p.yaw += clamp(angle(yaw(look) - p.yaw), -dt * (control ? 13 : 8), dt * (control ? 13 : 8))
      }
      p.energy = clamp(p.energy + dt * (p.vel.length() > 6.5 ? -0.045 : 0.02), 0, 1)
      p.pos.addScaledVector(p.vel, dt)
      p.pos.x = clamp(p.pos.x, -edge, edge)
      p.pos.z = clamp(p.pos.z, -end, end)
    }
    for (let i = 0; i < this.players.length; i++)
      for (let j = 0; j < i; j++) {
        const a = this.players[i],
          c = this.players[j],
          dist = flat(a.pos, c.pos)
        if (dist > 0.64) continue
        const n = dist > 0.001 ? aim(c.pos, a.pos) : new V(1, 0, 0)
        const impulse = Math.max(0, c.vel.dot(n) - a.vel.dot(n)) * 0.54
        a.pos.addScaledVector(n, (0.64 - dist) * 0.5)
        c.pos.addScaledVector(n, (dist - 0.64) * 0.5)
        a.vel.addScaledVector(n, impulse)
        c.vel.addScaledVector(n, -impulse)
      }
    if (this.owner) this.dribble(dt)
    else this.free(dt, false)
    if (this.state !== 'live' || this.throwIn || this.owner?.caught) return
    if (Math.abs(b.pos.z) > end + radius || Math.abs(b.pos.x) > edge + radius) this.out()
  }
  dribble(dt) {
    const p = this.owner,
      b = this.ball,
      s = p.vel.length(),
      gap = flat(p.pos, b.pos)
    if (this.throwIn || p.caught) {
      b.vel.setScalar(0)
      b.spin.setScalar(0)
      b.pos.copy(p.pos).addScaledVector(dir(p.yaw), 0.31).setY(1.08)
      return
    }
    if (p.action?.clip === 'passball' || p.action?.clip === 'kick') {
      const foot = dir(p.yaw).multiplyScalar(0.45).add(p.pos)
      foot.x -= 0.1 * Math.cos(p.yaw)
      foot.z += 0.1 * Math.sin(p.yaw)
      foot.y = radius
      b.pos.lerp(foot, 1 - Math.exp(-dt * 12))
      b.vel.setScalar(0)
      b.spin.setScalar(0)
      return
    }
    if (gap > (p.side ? 1.54 : 1.72)) {
      this.owner = null
      p.cool = 0.18
      return
    }
    if (
      !p.side &&
      s > 0.33 &&
      b.vel.dot(p.vel) < 0.72 * b.vel.length() * s &&
      this.time - (p.touch ?? -1) > 0.085
    )
      p.next = 0
    if (s < 0.33 && gap < 0.77) {
      b.vel.multiplyScalar(Math.exp(-dt * 30))
      b.spin.multiplyScalar(Math.exp(-dt * 30))
    } else if (
      this.time >= p.next ||
      (this.time - (p.touch ?? -1) > 0.14 && (gap < 0.18 || b.vel.length() > s + 1.45))
    ) {
      const stride = clamp(
          (p.side ? 1.18 : 1.02) / Math.max(1, s),
          p.side ? 0.207 : 0.169,
          p.side ? 0.41 : 0.31,
        ),
        axis = s > 0.4 ? p.vel.clone().normalize() : dir(p.yaw)
      p.foot *= -1
      const offset = new V(axis.z, 0, -axis.x).multiplyScalar(0.095 * p.foot)
      const point = p.pos
        .clone()
        .addScaledVector(axis, 0.31 + s * (p.side ? 0.039 : 0.026))
        .add(offset)
        .addScaledVector(p.vel, stride)
      b.vel
        .copy(point)
        .sub(b.pos)
        .setY(0)
        .multiplyScalar(1 / stride + 0.15)
        .clampLength(0, s + 2.15)
      p.next = this.time + stride
      p.touch = this.time
      p.touchCount++
      p.interval = stride
      b.spin.set(b.vel.z / radius, 0, -b.vel.x / radius)
      if (s > 1.3) this.sound('tap', 0.07)
    }
    flight(b, dt)
  }
  free(dt, goal) {
    const b = this.ball,
      impact = flight(b, dt)
    if (impact > 1) this.sound('tap', Math.min(0.46, impact * 0.04))
    if (goal) {
      if (Math.abs(b.pos.z) > end + 1.6) {
        b.pos.z = Math.sign(b.pos.z) * (end + 1.6)
        b.vel.z *= -0.13
      }
      if (Math.abs(b.pos.x) > 3.5) {
        b.pos.x = Math.sign(b.pos.x) * 3.5
        b.vel.x *= -0.24
      }
      b.vel.multiplyScalar(Math.exp(-dt * 2))
      return
    }
    for (const z of [-end, end]) {
      if (Math.abs(b.pos.z - z) > 0.25) continue
      const nearest = new V(Math.sign(b.pos.x) * 3.66, clamp(b.pos.y, 0, 2.44), z)
      if (Math.abs(b.pos.x) < 3.66 && 2.44 - b.pos.y < 3.66 - Math.abs(b.pos.x)) nearest.set(b.pos.x, 2.44, z)
      const normal = b.pos.clone().sub(nearest)
      if (normal.length() < 0.17 && normal.dot(b.vel) < 0) {
        normal.normalize()
        b.vel.addScaledVector(normal, -1.71 * normal.dot(b.vel))
        b.pos.copy(nearest).addScaledVector(normal, 0.171)
        this.sound('boot', 0.68)
      }
    }
    if (Math.abs(b.pos.z) > end + radius) return
    for (const p of this.players) {
      if (p.cool > 0 || (p.action && !p.keeper)) continue
      const d = flat(b.pos, p.pos),
        speed = b.vel.length()
      const dive = ['left', 'right'].includes(p.action?.clip)
      if (d > (p.keeper ? (dive ? 1.25 : 0.92) : this.target === p ? 1.02 : 0.74)) continue
      if (p.keeper && b.pos.y < (dive ? 1.65 : 2.03)) {
        if (speed > 19 || dive) {
          b.vel.set(Math.sign(b.pos.x - p.pos.x || 1) * 8, 2.9, p.dir * 6)
          this.target = null
          this.last = p
          p.cool = 0.55
          this.sound('boot', 0.65)
          return
        }
        this.take(p)
        p.think = 0.81
        p.caught = true
        p.yaw = p.dir > 0 ? 0 : Math.PI
        b.pos.y = 1.1
        b.vel.setScalar(0)
        return
      }
      if (p.keeper) continue
      if (b.pos.y > 1.4 && b.pos.y < 2.05 && d < 0.48 && p === this.target) {
        action(p, 'head', 1.3, 0.82)
        p.action.time = 0.79
        p.cool = 0.55
        b.vel.copy(dir(p.yaw)).multiplyScalar(9)
        b.vel.y = 2
        this.target = null
        this.last = p
        this.sound('tap', 0.35)
        return
      }
      if (b.pos.y > 0.93) continue
      if (speed > 16 && this.target !== p) {
        if (d < 0.38) {
          b.vel.reflect(aim(p.pos, b.pos)).multiplyScalar(0.55)
          p.cool = 0.24
          this.last = p
          this.target = null
          return
        }
        continue
      }
      this.take(p)
      b.pos.y = radius
      b.vel.multiplyScalar(0.18)
      b.vel.y = 0
      this.sound('tap', 0.25)
      return
    }
  }
  out() {
    const b = this.ball,
      x = b.pos.x,
      z = b.pos.z,
      sign = Math.sign(z)
    if (Math.abs(z) > end + radius && Math.abs(x) < 3.55 && b.pos.y < 2.33) {
      const side = this.teams[0][0].dir === sign ? 0 : 1
      this.score[side]++
      this.restart = 1 - side
      this.state = 'goal'
      this.delay = 3.4
      this.owner = null
      this.notify('GOAL  ·  ' + (side ? 'Sol' : 'North'))
      this.sound('goal', 1)
      if (this.last?.side === side) action(this.last, 'celebrate', 1, 3.4)
      return
    }
    const team = 1 - this.last.side
    const line = Math.abs(x) > edge + radius
    const corner = !line && this.teams[team][0].dir === sign
    const pos = line
      ? new V(Math.sign(x) * (edge - 0.4), 0, clamp(z, -51, 51))
      : new V(corner ? Math.sign(x) * (edge - 0.3) : 0, 0, sign * (end - (corner ? 0.32 : 5.5)))
    const p = line || corner ? this.closest(team, pos) : this.teams[team][0]
    this.reset(p, pos, line ? 'Throw-in' : corner ? 'Corner' : 'Goal kick', 1.1)
    if (line) {
      this.throwIn = true
      p.pos.x = Math.sign(x) * edge
      p.yaw = Math.atan2(-Math.sign(x), p.dir * 0.43)
      b.pos.copy(p.pos).addScaledVector(dir(p.yaw), 0.35).setY(1.04)
    }
  }
}

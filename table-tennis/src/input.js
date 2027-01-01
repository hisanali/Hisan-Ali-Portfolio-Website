// Mouse, touch, pen and keyboard, all turned into a point and a speed on the hitting plane.
import * as THREE from 'three'
import { PLANE, REACH } from './game.js'

export class Input {
  constructor(el, hall, game, opts) {
    this.el = el; this.hall = hall; this.game = game; this.opts = opts; this.keys = new Set(); this.log = []; this.k = { x: 0.25, z: 1.02 }; this.active = false; this.id = null; this.seen = 0
    this.ray = new THREE.Raycaster(); this.plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), PLANE); this.v = new THREE.Vector3(); this.m = new THREE.Vector2()
    const pt = e => {
      if (!this.active) return
      const touch = e.pointerType === 'touch'
      if (touch && this.id !== null && e.pointerId !== this.id) return
      const list = e.getCoalescedEvents?.() || []; for (const c of list.length ? list : [e]) this.move(c.clientX, c.clientY, c.timeStamp || e.timeStamp, touch)
    }
    el.addEventListener('pointerdown', e => {
      if (!this.active) return; e.preventDefault()
      if (e.pointerType === 'touch') { if (this.id !== null) { this.game.hand.soft = true; return } this.id = e.pointerId; this.log.length = 0; pt(e) } else this.game.hand.soft = true
      try { el.setPointerCapture(e.pointerId) } catch {}
    })
    addEventListener('pointermove', pt, { passive: true })
    const up = e => { this.game.hand.soft = false; if (e.pointerId === this.id) { this.id = null; this.rest() } }
    addEventListener('pointerup', up); addEventListener('pointercancel', up)
    el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('touchmove', e => e.preventDefault(), { passive: false })
    const strokes = { KeyA: 'top', KeyS: 'push', KeyD: 'back', Space: 'top' }
    addEventListener('keydown', e => {
      if (!this.active || e.metaKey || e.ctrlKey) return
      if (e.code.startsWith('Arrow')) { this.keys.add(e.code); e.preventDefault() } else if (strokes[e.code] && !e.repeat) { this.game.stroke(strokes[e.code]); e.preventDefault() }
    })
    addEventListener('keyup', e => this.keys.delete(e.code)); addEventListener('blur', () => { this.keys.clear(); this.game.hand.soft = false })
  }

  // screen position to the hitting plane
  place(px, py, touch) {
    const b = this.el.getBoundingClientRect(), w = b.width, h = b.height, s = this.opts.speed()
    if (touch) {
      // the paddle stays straight above the thumb, a little faster than it so the sides are easy to reach
      py -= Math.min(104, h * 0.22); px = b.left + w / 2 + (px - b.left - w / 2) * 1.14
    }
    this.m.set(((px - b.left) / w * 2 - 1) * s, 1 - (py - b.top) / h * 2); this.ray.setFromCamera(this.m, this.hall.cam)
    if (!this.ray.ray.intersectPlane(this.plane, this.v)) return null
    return [this.v.x, this.v.y]
  }

  move(px, py, t, touch) {
    const q = this.place(px, py, touch); if (!q) return
    const L = this.log; L.push([t, q[0], q[1]]); while (L.length > 2 && t - L[0][0] > 45) L.shift()
    const a = L[0], dt = (t - a[0]) / 1000; let vx = dt > 0.004 ? (q[0] - a[1]) / dt : 0, vz = dt > 0.004 ? (q[1] - a[2]) / dt : 0
    // a thumb covers more court for the same effort than a mouse, so its speed counts for less
    const g = touch ? 0.62 : 1; vx *= g; vz *= g
    this.k.x = q[0]; this.k.z = q[1]; this.seen = performance.now(); this.moving = true; this.game.point(q[0], q[1], vx, vz)
  }
  rest() { this.log.length = 0; this.moving = false; const h = this.game.hand; h.ux = h.uz = 0 }

  frame(dt) {
    const x = this.keys.has('ArrowRight') - this.keys.has('ArrowLeft'), z = this.keys.has('ArrowUp') - this.keys.has('ArrowDown')
    if (x || z) { const s = 1.9 * this.opts.speed(); this.k.x = Math.max(-REACH.x, Math.min(REACH.x, this.k.x + x * s * dt)); this.k.z = Math.max(REACH.z0, Math.min(REACH.z1, this.k.z + z * s * 0.7 * dt)); this.game.point(this.k.x, this.k.z, 0, 0) }
    else if (this.moving && performance.now() - this.seen > 45) this.rest() // the hand stopped, and browsers send nothing for that
  }
}

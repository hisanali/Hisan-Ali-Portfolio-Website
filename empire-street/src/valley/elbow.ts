import type { Look, Pose } from '../gfx/characters';
import { kitStep } from '../world/kit-motion';

/** How close two people get to each other, middle to middle, and to somebody on a seat. */
const ROOM = 0.64, SEATED = 0.5, MOST = 1, LOOK = 1.5, BRUSH = 0.5, CELL = 2.5;
interface Body { x: number; y: number; z: number; /** Where their own errand puts them, without the step aside. */ bx: number; bz: number; ox: number; oz: number; ry: number; walking: boolean; fixed: boolean; seated: boolean; seen: number; side: number; stepped: number; id: number; led?: Body; guest?: boolean; /** Seconds left of having been brushed past, and whom by. */ nudge?: number; /** Steps taken more or fewer than their errand counts. */ beat: number }
type At = { x: number; y: number; z: number };

/**
 * Elbow room. Residents, shoppers, passengers, park visitors and staff each have errands of their own and know nothing of each other, so their
 * ways cross. Here everybody who is drawn steps aside for everybody else: two who walk towards each other pass at the side, somebody who stands
 * about makes room, and nobody ends up inside another person, in a wall or off a ledge by it. Whoever has their hands on something stays put.
 */
export class Elbow {
  private bodies = new Map<object, Body>();
  private cells = new Map<number, Body[]>();
  private frame = 0; private dt = 0.016; private ids = 0; private led: Body | undefined;
  private pair = { x: 0, z: 0 };
  /** While friends and the player are drawn: others walk round them, they go exactly where they are steered. */
  steady = false;
  /** Whoever brushed past somebody last, at the height of their eyes. */
  private passer = { x: 0, y: 0, z: 0 };
  constructor(private clear: (x: number, z: number, x1: number, z1: number, y: number) => boolean, private rise: (x: number, z: number, x1: number, z1: number, y: number) => number) {}

  private key(x: number, z: number) { return Math.floor(x / CELL) * 4099 + Math.floor(z / CELL); }
  /** A new picture: everybody is where the last one left them. */
  begin(dt: number) {
    this.frame++; this.dt = Math.min(0.1, dt); this.cells.clear(); this.led = undefined;
    for (const [look, b] of this.bodies) {
      if (b.nudge) b.nudge = Math.max(0, b.nudge - this.dt);
      if (b.seen < this.frame - 1) { if (b.seen < this.frame - 90) this.bodies.delete(look); continue; }
      const k = this.key(b.x, b.z), list = this.cells.get(k); if (list) list.push(b); else this.cells.set(k, [b]);
    }
  }

  /** Moves `at` a step aside where it has to, and hands back the pose to draw there. */
  step(at: At, ry: number, look: object, pose: Pose): Pose {
    // A child goes wherever the hand it holds goes.
    if (pose.link === 1 && this.led) {
      // Just taken: from where they were themselves, in a step or two, and not at a bound.
      const l = this.led, old = this.bodies.get(look), was = old && old.seen >= this.frame - 1 ? { ox: old.ox, oz: old.oz, bx: old.bx, bz: old.bz } : undefined; let x = l.ox, z = l.oz;
      if (was && Math.hypot(at.x - was.bx, at.z - was.bz) < 1.2) { const dx = x - was.ox, dz = z - was.oz, d = Math.hypot(dx, dz), most = 2 * this.dt; if (d > most) { x = was.ox + dx * most / d; z = was.oz + dz * most / d; } }
      this.shift(at, x, z); this.note(look, at, ry, pose, x, z, true).led = l;
      return pose.stride > 0.12 ? this.pace(this.bodies.get(look)!, pose, look, was) : l.stepped > 0.15 && !pose.stride ? { ...pose, stride: 0.4 } : pose; }
    const seated = !!(pose.sitting || pose.groundSit), aboard = !!(pose.carSeat || pose.riding || pose.passenger || pose.pedal !== undefined || pose.water || pose.lying);
    if (aboard) return pose;
    // Hands on something in its own place: these do not move.
    const fixed = this.steady || seated || !!(pose.grip?.length || pose.handsBusy || pose.hug || pose.sitIn || pose.forklift || pose.deedAt && !pose.link || pose.row !== undefined || pose.link && pose.link !== -1);
    let b = this.bodies.get(look); const fresh = !b || b.seen < this.frame - 1 || Math.hypot(at.x - b.bx, at.z - b.bz) > 1.2;
    const ox = fresh || this.steady || seated ? 0 : b!.ox, oz = fresh || this.steady || seated ? 0 : b!.oz;
    const walking = pose.stride > 0.12; let gx = 0, gz = 0;
    if (!fixed) {
      const s = Math.sin(ry), c = Math.cos(ry); let left = 0, right = 0, px = 0, pz = 0, hold = 0;
      // With a child by the hand, on their right, they are wider on that side.
      const wide = pose.link === -1 ? 0.28 : 0;
      const X = Math.floor(at.x / CELL), Z = Math.floor(at.z / CELL);
      for (let i = X - 1; i <= X + 1; i++) for (let j = Z - 1; j <= Z + 1; j++) for (const o of this.cells.get(i * 4099 + j) ?? []) {
        if (o === b || o.led === b && b || Math.abs(o.y - at.y) > 1) continue;
        const room = (o.seated ? SEATED : ROOM) + wide;
        if (walking) {
          // Seen from the walker: how far on, and how far to the side.
          const dx = o.x - at.x, dz = o.z - at.z, on = dx * s + dz * c, off = dx * c - dz * s + wide, along = o.walking ? Math.sin(o.ry) * s + Math.cos(o.ry) * c : 0;
          const far = along > 0.5 ? 0.75 : LOOK; if (on < -0.5 || on > far || Math.abs(off) >= room) continue;
          const k = on < 0.45 ? 1 : Math.max(0, 1 - (on - 0.45) / (far - 0.45)) ** 0.7, need = (room - Math.abs(off)) * k;
          // Dead ahead, everybody keeps to the same hand, so that two who meet do not both step the same way.
          const way = Math.abs(off) > 0.07 ? -Math.sign(off) : b?.side || -1;
          if (way > 0) left = Math.max(left, need); else right = Math.max(right, need);
          // Somebody right in front, going the same way or across: fall back a little as well, and let them go on.
          if (on > 0 && on < room && along > -0.5 && (along < 0.5 || !o.walking)) hold = Math.max(hold, Math.min(0.5, Math.sqrt(Math.max(0, room * room - off * off)) - on)); else if (on > 0 && on < room) hold = Math.max(hold, 0.001);
        } else {
          let dx = at.x + ox - o.x, dz = at.z + oz - o.z, d = Math.hypot(dx, dz); if (d >= room) { const kx = at.x - o.x, kz = at.z - o.z, kd = Math.hypot(kx, kz); if (kd >= room) continue; }
          if (d < 0.03) { const a = (b?.id ?? this.ids) * 2.4; dx = Math.sin(a); dz = Math.cos(a); d = 1; if (o.fixed === false && b && o.id > b.id) { dx = Math.cos(o.id * 2.4); dz = -Math.sin(o.id * 2.4); } }
          // Just as far as it takes, from where they would be standing.
          const ux = dx / d, uz = dz / d, lx = at.x - o.x, lz = at.z - o.z, along = lx * ux + lz * uz, across = Math.abs(lx * uz - lz * ux), need = Math.sqrt(Math.max(0, room * room - across * across)) - along;
          if (need > 0) { px += ux * need; pz += uz * need; }
        }
      }
      if (walking && (left || right)) { const w = left && right ? (left > right ? left : -right) * 0.6 : left || -right; if (b) b.side = Math.sign(w); gx = c * w - s * hold; gz = -s * w - c * hold; }
      else if (walking) { if (b) b.side = 0; } else { gx = px; gz = pz; }
      const l = Math.hypot(gx, gz); if (l > MOST) { gx *= MOST / l; gz *= MOST / l; }
      if (l > 0.02 && !this.free(at, gx, gz)) {
        // A wall there: the other side, or as much as there is.
        if (walking && this.free(at, -gx, -gz) && Math.hypot(ox, oz) < 0.1) { const r = ROOM / Math.max(l, 0.01); gx *= -Math.min(1, r); gz *= -Math.min(1, r); }
        // Standing, whichever way is open.
        else if (!walking && [0.8, -0.8, 1.6, -1.6, 2.4, -2.4].some(a => { const u = gx * Math.cos(a) + gz * Math.sin(a), w = gz * Math.cos(a) - gx * Math.sin(a), k = Math.max(1, 0.3 / l); if (!this.free(at, u * k, w * k)) return false; gx = u * k; gz = w * k; return true; })) { /* there */ }
        else if (this.free(at, gx * 0.5, gz * 0.5)) { gx *= 0.5; gz *= 0.5; }
        // No room on either side, in a doorway or an aisle: wait a step behind.
        else if (walking && hold && this.free(at, -s * 0.5, -c * 0.5)) { gx = -s * 0.5; gz = -c * 0.5; } else gx = gz = 0;
      }
    }
    // Aside briskly, back again at leisure.
    let nx = gx, nz = gz;
    if (!fresh) { const dx = gx - ox, dz = gz - oz, d = Math.hypot(dx, dz), back = Math.hypot(gx, gz) < Math.hypot(ox, oz), most = (fixed ? 2 : back ? 0.45 : walking ? 1.15 : 0.7) * this.dt, k = d > most ? most / d : 1; nx = ox + dx * k; nz = oz + dz * k; if (d < 0.004) { nx = ox; nz = oz; } }
    if (seated || this.steady) nx = nz = 0;
    const was = fresh ? undefined : { ox, oz, bx: b!.bx, bz: b!.bz };
    const gone = Math.hypot(nx - ox, nz - oz) / Math.max(0.001, this.dt), moved = fresh ? 0 : gone;
    this.shift(at, nx, nz); b = this.note(look, at, ry, pose, nx, nz, fixed, seated); b.led = undefined; b.walking = walking; b.stepped += (moved - b.stepped) * 0.25;
    b.guest = this.steady; if (pose.link === -1) this.led = b;
    // Brushed past: a start and a glance at whoever it was, and then a smile.
    if (b.nudge && !this.steady) { const start = b.nudge > 1.5; pose = { ...pose, lookAt: this.passer, mood: start ? 'surprise' : 'happiness', moodK: start ? 0.8 : 0.6 * Math.min(1, b.nudge) }; }
    // The feet go with it: a shuffle, and not a slide.
    if (!walking && b.stepped > 0.12) return { ...pose, stride: Math.min(0.5, b.stepped), phase: pose.phase + this.frame * this.dt * 5 };
    return walking ? this.pace(b, pose, look, was) : pose;
  }
  /** As many steps as the body goes, when it holds back or catches up as well. */
  private pace(b: Body, pose: Pose, look: object, was?: { ox: number; oz: number; bx: number; bz: number }): Pose {
    if (was) {
      // Counted along the way they really go, askew as well.
      const mx = b.bx - was.bx, mz = b.bz - was.bz, far = Math.hypot(mx, mz), on = Math.hypot(mx + b.ox - was.ox, mz + b.oz - was.oz) - far;
      b.beat += Math.min(on, 0.1) * Math.PI / (kitStep(pose.run ?? 0) * (look as Look).scale);
    }
    return b.beat ? { ...pose, phase: pose.phase + b.beat } : pose;
  }
  /** The player brushes past people as well, and not through them: a soft shoulder, never a wall. Returns how far to shift, or nothing. */
  brush(x: number, y: number, z: number, vx: number, vz: number): { x: number; z: number } | undefined {
    const out = this.pair; out.x = out.z = 0; const v = Math.hypot(vx, vz), X = Math.floor(x / CELL), Z = Math.floor(z / CELL);
    for (let i = X - 1; i <= X + 1; i++) for (let j = Z - 1; j <= Z + 1; j++) for (const o of this.cells.get(i * 4099 + j) ?? []) {
      if (o.guest || Math.abs(o.y - y) > 0.8) continue;
      const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz); if (d >= BRUSH || d < 0.001) continue;
      if (v > 0.001) { o.nudge = o.nudge ? Math.max(o.nudge, Math.min(1.5, o.nudge + 0.1)) : 2.3; this.passer.x = x; this.passer.y = y + 1.35; this.passer.z = z; }
      const k = (BRUSH - d) * 0.5; out.x += dx / d * k; out.z += dz / d * k;
      // Walking right at somebody, they slip by on the side that is nearer.
      const on = v > 0.001 ? -(dx * vx + dz * vz) / (d * v) : 0; if (on > 0.2) { const side = (dx * vz - dz * vx) >= 0 ? 1 : -1, t = Math.min(v, 0.06) * on * 0.8; out.x += vz / v * side * t; out.z -= vx / v * side * t; }
    }
    return out.x || out.z ? out : undefined;
  }
  private free(at: At, x: number, z: number) { return this.clear(at.x, at.z, at.x + x, at.z + z, at.y); }
  private shift(at: At, x: number, z: number) { if (!x && !z) return; at.y += this.rise(at.x, at.z, at.x + x, at.z + z, at.y); at.x += x; at.z += z; }
  private note(look: object, at: At, ry: number, pose: Pose, ox: number, oz: number, fixed: boolean, seated = false) {
    let b = this.bodies.get(look); if (!b) this.bodies.set(look, b = { x: 0, y: 0, z: 0, bx: 0, bz: 0, ox: 0, oz: 0, ry: 0, walking: false, fixed, seated, seen: 0, side: 0, stepped: 0, id: this.ids++, beat: 0 });
    b.x = at.x; b.y = at.y; b.z = at.z; b.ox = ox; b.oz = oz; b.bx = at.x - ox; b.bz = at.z - oz; b.ry = ry; b.fixed = fixed; b.seated = seated; b.walking = pose.stride > 0.12; b.seen = this.frame;
    return b;
  }
}

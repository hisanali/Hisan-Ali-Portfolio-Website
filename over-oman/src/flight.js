// How the aircraft moves: hand flying with a little help near the ground, and an autopilot
// that follows a guided route.

import * as THREE from '/evermile/vendor/three.module.js';
import { lonToX, latToZ, xToLon, zToLat } from './geo.js?v=1';

const G = 9.81;
export const V_MIN = 55, V_MAX = 300, CEILING = 12000;
// Soft edge of the map, in degrees: the aircraft is turned back before the terrain runs out.
const EDGE = { w: 52.15, e: 59.95, s: 16.45, n: 26.62 };

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

export class Flight {
  constructor(terrain) {
    this.terrain = terrain;
    this.pos = new THREE.Vector3();
    this.heading = 0;      // radians clockwise from north
    this.pitch = 0;        // flight-path angle, up positive
    this.roll = 0;         // right wing down positive
    this.speed = 140;
    this.throttle = 0.42;
    this.rollRate = 0;
    this.pitchRate = 0;
    this.agl = 1000;
    this.ground = 0;
    this.assist = true;
    this.route = null;
    this.edge = 0;         // 0..1 how hard the map edge is turning us
    this.warn = false;
    this.onCrash = null;
    this.onCaption = null;
    this.onRouteEnd = null;
    this.forward = new THREE.Vector3(0, 0, -1);
  }

  get lat() { return zToLat(this.pos.z); }
  get lon() { return xToLon(this.pos.x); }

  place(lat, lon, agl, headingDeg, speed) {
    this.pos.x = lonToX(lon); this.pos.z = latToZ(lat);
    this.ground = this.terrain.heightAt(this.pos.x, this.pos.z);
    this.pos.y = this.ground + agl;
    this.heading = headingDeg * Math.PI / 180;
    this.pitch = 0; this.roll = 0; this.rollRate = 0; this.pitchRate = 0;
    if (speed) { this.speed = speed; this.throttle = Math.pow(clamp((speed - V_MIN) / (V_MAX - V_MIN), 0, 1), 1 / 1.3); }
    this.agl = agl;
  }

  targetSpeed() { return V_MIN + Math.pow(this.throttle, 1.3) * (V_MAX - V_MIN); }

  // Highest ground along the path ahead, out to `seconds` of flight.
  _groundAhead(seconds, steps) {
    let hi = -1e9;
    const sx = Math.sin(this.heading), sz = -Math.cos(this.heading);
    for (let i = 1; i <= steps; i++) {
      const d = this.speed * seconds * i / steps;
      hi = Math.max(hi, this.terrain.heightAt(this.pos.x + sx * d, this.pos.z + sz * d));
    }
    return hi;
  }

  // ---------- guided routes ----------
  fly(route) {
    // route: { legs: [[lat, lon, agl, placeId?]], speed }
    const pts = route.legs.map(([lat, lon, agl, id]) => ({ x: lonToX(lon), z: latToZ(lat), agl, id }));
    const path = [];
    const cr = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      const n = Math.max(4, Math.round(Math.hypot(p2.x - p1.x, p2.z - p1.z) / 400));
      for (let k = 0; k < n; k++) { const t = k / n; path.push({ x: cr(p0.x, p1.x, p2.x, p3.x, t), z: cr(p0.z, p1.z, p2.z, p3.z, t), agl: p1.agl + (p2.agl - p1.agl) * (t * t * (3 - 2 * t)), leg: i }); }
    }
    const last = pts[pts.length - 1];
    path.push({ x: last.x, z: last.z, agl: last.agl, leg: pts.length - 1 });
    let d = 0;
    path.forEach((p, i) => { if (i) d += Math.hypot(p.x - path[i - 1].x, p.z - path[i - 1].z); p.d = d; });
    this.route = { path, pts, i: 0, said: -1, length: d, speed: route.speed || 150, done: false };
    const h = Math.atan2(path[3].x - path[0].x, -(path[3].z - path[0].z));
    this.pos.x = path[0].x; this.pos.z = path[0].z;
    this.ground = this.terrain.heightAt(this.pos.x, this.pos.z);
    this.pos.y = this.ground + path[0].agl;
    this.heading = h; this.pitch = 0; this.roll = 0; this.rollRate = 0; this.pitchRate = 0;
    this.speed = this.route.speed;
    this.throttle = Math.pow(clamp((this.speed - V_MIN) / (V_MAX - V_MIN), 0, 1), 1 / 1.3);
  }

  cancelRoute() { this.route = null; }

  routeProgress() { const r = this.route; return r ? r.path[r.i].d / r.length : 0; }

  _autopilot(dt) {
    const r = this.route, path = r.path;
    // Advance to the nearest point ahead on the path.
    while (r.i < path.length - 1) {
      const a = path[r.i], b = path[r.i + 1];
      if (Math.hypot(b.x - this.pos.x, b.z - this.pos.z) <= Math.hypot(a.x - this.pos.x, a.z - this.pos.z)) r.i++; else break;
    }
    const here = path[r.i];
    if (here.leg > r.said) {
      for (let k = r.said + 1; k <= here.leg; k++) if (r.pts[k].id && this.onCaption) this.onCaption(r.pts[k].id);
      r.said = here.leg;
    }
    if (r.i >= path.length - 2) {
      this.route = null;
      if (this.onRouteEnd) this.onRouteEnd();
      return { x: 0, y: 0 };
    }
    // Steer for a point a few seconds ahead.
    const look = here.d + this.speed * 5.5;
    let j = r.i; while (j < path.length - 1 && path[j].d < look) j++;
    const aim = path[j];
    const want = Math.atan2(aim.x - this.pos.x, -(aim.z - this.pos.z));
    const err = wrap(want - this.heading);
    const rollWant = clamp(err * 1.5, -0.62, 0.62);
    const x = clamp((rollWant - this.roll) * 2.2 - this.rollRate * 0.6, -1, 1);
    // Hold the leg's height above the highest ground coming up.
    const ahead = Math.max(this.ground, this._groundAhead(9, 6));
    const altWant = ahead + here.agl;
    const climb = clamp((altWant - this.pos.y) / (this.speed * 7), -0.2, 0.3);
    const y = clamp((climb - this.pitch) * 3.2, -1, 1);
    this.throttle += (Math.pow(clamp((r.speed - V_MIN) / (V_MAX - V_MIN), 0, 1), 1 / 1.3) - this.throttle) * Math.min(1, dt);
    return { x, y, auto: true };
  }

  update(dt, input) {
    let x = input.x || 0, y = input.y || 0;
    let auto = false;
    if (this.route) { const a = this._autopilot(dt); x = a.x; y = a.y; auto = !!a.auto; }
    else this.throttle = clamp(this.throttle + (input.throttle || 0) * dt * 0.45, 0, 1);

    // Turn back from the edge of the map.
    const lat = this.lat, lon = this.lon;
    const out = Math.max((EDGE.w - lon) / 0.35, (lon - EDGE.e) / 0.35, (EDGE.s - lat) / 0.3, (lat - EDGE.n) / 0.3);
    this.edge = clamp(out + 1, 0, 1);
    if (this.edge > 0 && !auto) {
      const home = Math.atan2(lonToX(56.8) - this.pos.x, -(latToZ(21.8) - this.pos.z));
      const err = wrap(home - this.heading);
      if (Math.abs(err) > 0.5) { const push = clamp(err * 1.4, -1, 1) * this.edge; x = x * (1 - this.edge) + clamp((push * 0.7 - this.roll) * 2, -1, 1) * this.edge; }
    }

    // Roll: the stick asks for a rate; let go and the wings ease level.
    const idle = Math.abs(x) < 0.05;
    const rateWant = idle && !auto ? clamp(-this.roll * 1.3, -0.7, 0.7) : x * 1.5;
    this.rollRate += (rateWant - this.rollRate) * Math.min(1, dt * 5);
    this.roll = clamp(this.roll + this.rollRate * dt, -1.35, 1.35);

    // Pitch, with less authority near the ceiling and at the pitch limits.
    let pitchWant = y * 0.62;
    if (this.pos.y > CEILING - 1500 && pitchWant > 0) pitchWant *= clamp((CEILING - this.pos.y) / 1500, 0, 1);
    if (this.pos.y > CEILING) pitchWant = Math.min(pitchWant, -0.05);

    // A hand on the stick near the ground: if the path ahead runs into terrain, ease the nose up.
    this.warn = false;
    if (this.assist && !auto) {
      const ahead = this._groundAhead(4.5, 6);
      const clear = 55 + this.speed * 0.25;
      const needed = Math.atan2(ahead + clear - this.pos.y, this.speed * 4.5);
      const floor = Math.max(this.ground, ahead * 0.4 + this.ground * 0.6) + 30;
      if (needed > this.pitch || this.pos.y < floor) {
        const push = clamp((needed - this.pitch) * 2.6 + (this.pos.y < floor ? 0.5 : 0), 0, 1.1);
        if (push > pitchWant) { pitchWant = push; this.warn = needed - this.pitch > 0.12; }
      }
    }
    this.pitchRate += (pitchWant - this.pitchRate) * Math.min(1, dt * 4.5);
    this.pitch = clamp(this.pitch + this.pitchRate * Math.cos(this.roll) * dt, -0.95, 0.95);
    if (Math.abs(this.pitch) > 0.8) this.pitchRate *= 0.9;

    // Banking turns the aircraft; pulling while banked tightens the turn.
    const turn = 2.6 * G * Math.tan(this.roll) / Math.max(this.speed, 60) + this.pitchRate * Math.sin(this.roll) * 0.9;
    this.heading = wrap(this.heading + turn * dt);

    // Speed follows the throttle; diving gains a little, climbing costs a little.
    const vt = this.targetSpeed() * (input.boost ? 1.6 : 1);
    this.speed += ((vt - this.speed) * 0.45 - G * Math.sin(this.pitch) * 0.55) * dt;
    this.speed = clamp(this.speed, V_MIN * 0.8, V_MAX * 1.7);

    const cp = Math.cos(this.pitch);
    this.forward.set(Math.sin(this.heading) * cp, Math.sin(this.pitch), -Math.cos(this.heading) * cp);
    this.pos.addScaledVector(this.forward, this.speed * dt);

    this.ground = this.terrain.heightAt(this.pos.x, this.pos.z);
    this.agl = this.pos.y - this.ground;
    if (this.agl < 6) {
      if (auto) { this.pos.y = this.ground + 6; this.pitch = Math.max(this.pitch, 0.1); }
      else if (this.onCrash) this.onCrash();
    }
  }

  // After touching the ground: back up to a safe height, wings level, same course.
  recover() {
    const hi = Math.max(this.ground, this._groundAhead(12, 10));
    this.pos.y = hi + 450;
    this.pitch = 0.04; this.roll = 0; this.rollRate = 0; this.pitchRate = 0;
    this.speed = Math.max(this.speed, 120);
    this.agl = this.pos.y - this.ground;
  }
}

// The chase camera. It trails the aircraft, leans a little into turns and can be swung round by hand.
export class ChaseCamera {
  constructor(camera) {
    this.camera = camera;
    this.mode = 0;                         // 0 chase, 1 close, 2 nose, 3 circling
    this.yaw = 0; this.tilt = 0;           // hand-swung offsets
    this.heldAt = -10;
    this.h = 0; this.p = 0; this.r = 0;    // smoothed heading, pitch, roll
    this.orbit = 0;
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.first = true;
  }
  cycle() { this.mode = (this.mode + 1) % 4; this.first = true; return ['Chase', 'Close', 'Nose', 'Circling'][this.mode]; }
  swing(dx, dy, now) { this.yaw = clamp(this.yaw - dx * 0.005, -Math.PI, Math.PI); this.tilt = clamp(this.tilt + dy * 0.004, -0.5, 1.2); this.heldAt = now; }
  update(dt, flight, terrain, now, dragging) {
    const k = this.first ? 1 : Math.min(1, dt * 3.2);
    this.h += wrap(flight.heading - this.h) * k;
    this.p += (flight.pitch - this.p) * k;
    this.r += (flight.roll - this.r) * (this.first ? 1 : Math.min(1, dt * 2.2));
    this.first = false;
    if (!dragging && now - this.heldAt > 1.6) { const e = Math.min(1, dt * 1.8); this.yaw -= this.yaw * e; this.tilt -= this.tilt * e; }
    this.orbit += dt * 0.16;
    const cam = this.camera, m = this.mode;
    const speedK = clamp((flight.speed - V_MIN) / (V_MAX - V_MIN), 0, 1.6);
    let dist = [44, 26, 0, 70][m] + speedK * [10, 5, 0, 0][m];
    let up = [0.2, 0.14, 0, 0.22][m];
    let az = this.h + Math.PI + this.yaw + (m === 3 ? this.orbit : 0);
    let el = up + this.tilt - this.p * 0.55;
    if (m === 2) {
      // From the nose: no aircraft in view, the horizon rolls with the wings.
      cam.position.copy(flight.pos).addScaledVector(flight.forward, 9);
      cam.position.y += 0.6;
      const yaw = this.h + this.yaw;
      cam.rotation.set(flight.pitch - this.tilt * 0.6, -yaw, -flight.roll * 0.85, 'YXZ');
      cam.fov += (68 + speedK * 8 - cam.fov) * Math.min(1, dt * 3);
    } else {
      const ce = Math.cos(el);
      this.pos.set(flight.pos.x + Math.sin(az) * ce * dist, flight.pos.y + Math.sin(el) * dist, flight.pos.z - Math.cos(az) * ce * dist);
      const floor = terrain.heightAt(this.pos.x, this.pos.z) + 7;
      if (this.pos.y < floor) this.pos.y = floor;
      cam.position.copy(this.pos);
      this.look.copy(flight.pos).addScaledVector(flight.forward, m === 3 ? 0 : 26);
      this.look.y += m === 3 ? 0 : 4;
      cam.up.set(0, 1, 0);
      cam.lookAt(this.look);
      cam.rotateZ(-this.r * (m === 3 ? 0 : 0.32));
      cam.fov += (56 + speedK * 9 - cam.fov) * Math.min(1, dt * 3);
    }
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  }
}

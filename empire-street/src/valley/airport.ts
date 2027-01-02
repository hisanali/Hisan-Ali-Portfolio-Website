// Skyline International in the valley: the airfield behind the terminal, the scheduled airliner on the ground
// and in the air, the little red biplane on its round of the valley, and the player's own holiday flights.

import * as THREE from 'three';
import { AIRLINER, SKYLINE, fleet, securityFootprints, skylineFlight } from '../config/airfield';
import { ApronService } from '../gfx/airport-apron';
import { controlTower } from './terminal';
import { airfieldBuildings } from '../gfx/airport-architecture';
import { airfieldWindsock, apron, locateAirliner, onTarmac, runwayMarkings, taxiways, type PlaneFrame } from '../gfx/airport-route';
import { DepartureBoard, terraceModel, terminalFitout } from '../gfx/airport-terminal';
import { Builder, MAT, shade } from '../gfx/builder';
import type { CharacterRenderer } from '../gfx/characters';
import { NightBuilder } from '../gfx/night';
import { fitAirliner, planeMesh } from '../gfx/skyline-airliner';
import type { Stage } from '../gfx/stage';
import type { Input } from '../core/input';
import type { Player } from '../world/actors';
import { AirportSecurity } from '../world/airport-security';
import { HolidayFlight, type FlightHost } from '../world/flight';
import type { Site } from '../world/site';
import type { Lot } from './lots';
import type { Perch } from './park';
import type { Shops } from './shops';
import { solid, type Solids } from './solids';
import type { Terrain } from './terrain';

const X = SKYLINE.lotX;
/** The runway in the terminal's own frame, from its northern end to the sea. */
const RUNWAY = { x0: X - 114, x1: X + 131 };
/** Tower and hangar stand on the quiet northern side, between the terminal's road and the runway. */
const TOWER = { x: X - 79, z: -37 };
/** The islands lie far out past the edge of the valley. */
export const OVERSEAS = { x: 4000, z: 4000 };
/** The airfield's fence, in world coordinates. It meets the terminal at both of its back corners. */
export const AIRFIELD_FENCE: [number, number][][] = [
  [[262.4, 32], [262.4, 31.6]],
  [[267.4, 23.6], [267.4, -12], [275.6, -14], [275.6, -84], [324.6, -84], [324.6, 164], [275.6, 164], [275.6, 81], [262.4, 81], [262.4, 72]],
];
const FENCE = 0x8b9994, PANEL = 3.6;

interface Company {
  stage: Stage; input: Input; player: Player; chars: CharacterRenderer; shops: Shops; terrain: Terrain; solids: Solids;
  floats: FlightHost['floats']; relocated(x: number, z: number): void;
}

/** Where the airliner is once it has left the runway, second by second, until the haze has it. */
function climbOut() {
  const a = { x: 0, z: 0, y: 0, yaw: 0, pitch: 0, bridge: 0 }, b = { ...a }, out: number[][] = [];
  locateAirliner(17.9, a); locateAirliner(17.99, b);
  let { x, y, z } = b, speed = Math.hypot(b.x - a.x, b.z - a.z) / 0.09, rise = (b.y - a.y) / 0.09, yaw = Math.PI, bank = 0;
  for (let i = 0; i <= 260; i++) {
    out.push([x, y, z, yaw, bank, Math.atan2(rise, speed)]);
    const t = i * 0.1, turn = 0.085 * THREE.MathUtils.smoothstep(t, 2, 6) * (1 - THREE.MathUtils.smoothstep(t, 17, 21));
    bank = -turn * 3.4; yaw -= turn * 0.1;
    speed = Math.min(36, speed + 0.09); rise = Math.min(10.5, rise + 0.05);
    x += Math.cos(yaw) * speed * 0.1; z -= Math.sin(yaw) * speed * 0.1; y += rise * 0.1;
  }
  return out;
}

function biplane() {
  const b = new Builder(), red = 0xb8443a, cream = 0xf3e3bf, wood = 0x9b6a43;
  b.box(3.3, 0.72, 0.74, red, 0.1, -0.36, 0, { r: 0.24 });
  b.box(1.8, 0.46, 0.46, red, -2.2, -0.14, 0, { r: 0.18 });
  b.cyl(0.42, 0.38, 0.6, shade(red, -0.15), 1.95, -0.3, 0, { rz: -Math.PI / 2, seg: 12 });
  b.cyl(0.12, 0.16, 0.26, 0xd9b45c, 2.36, -0.13, 0, { rz: -Math.PI / 2, seg: 10 });
  for (const y of [-0.34, 1.02]) { b.box(1.16, 0.09, 6.6, y > 0 ? red : shade(red, -0.05), 0.55, y, 0, { r: 0.04 }); for (const s of [-1, 1]) b.box(1.18, 0.1, 0.5, cream, 0.55, y - 0.004, s * 2.5, { r: 0.04 }); }
  for (const s of [-1, 1]) for (const x of [0.2, 0.92]) { b.cyl(0.035, 0.035, 1.3, wood, x, -0.27, s * 2.2, { seg: 6 }); b.cyl(0.03, 0.03, 0.76, wood, x, 0.3, s * 0.34, { seg: 6 }); }
  b.box(0.7, 0.07, 2.2, red, -2.85, 0.1, 0, { r: 0.03 }); b.box(0.68, 0.86, 0.07, cream, -2.9, 0.14, 0, { r: 0.03 });
  for (const s of [-1, 1]) { b.cyl(0.3, 0.3, 0.12, 0x3b3f44, 1, -1.1, s * 0.62, { rx: Math.PI / 2, seg: 12 }); b.box(0.08, 0.76, 0.08, wood, 1, -0.98, s * 0.5, { rx: s * 0.2 }); }
  // Somebody in a flying cap, with a scarf.
  b.sphere(0.24, 0x6d4a34, -0.55, 0.62, 0, { seg: 10 }); b.sphere(0.17, 0xe8b48e, -0.44, 0.58, 0, { seg: 8 }); b.box(0.1, 0.1, 0.36, 0xe3b04b, -0.6, 0.36, 0, { r: 0.04 });
  b.box(0.62, 0.05, 0.1, 0xe3b04b, -1.02, 0.4, 0.05, { ry: 0.2 }); b.box(0.05, 0.24, 0.5, 0xbfd4d6, -0.12, 0.36, 0, { rz: 0.3 });
  const g = new THREE.Group(), spin = new Builder();
  spin.box(0.05, 1.7, 0.15, wood, 0, -0.85, 0, { r: 0.02 }); spin.box(0.05, 0.15, 1.7, wood, 0, -0.075, 0, { r: 0.02 });
  const prop = spin.mesh(); prop.position.set(2.5, 0, 0); g.add(b.mesh(MAT.solid, false), prop);
  return { group: g, prop };
}

export class Airport {
  /** The plane at the gate or on the runway, in the terminal's frame. */
  readonly frame: PlaneFrame = { x: SKYLINE.standX, z: SKYLINE.standZ, y: 0, yaw: 0, pitch: 0, bridge: 1 };
  readonly holiday: HolidayFlight;
  readonly group = new THREE.Group();
  readonly perches: Perch[] = [];
  flight = skylineFlight(0);
  watching = false;
  readonly focus = new THREE.Vector3();
  readonly site: Site; private lot: Lot;
  /** Same frame as the shop's own group, but drawn from much further off. */
  private ramp: THREE.Group; private yard: THREE.Group;
  private sock: THREE.Group; private beacon: THREE.Mesh;
  private crew = new ApronService(); private board = new DepartureBoard();
  private gate = new AirportSecurity(SKYLINE.visitorSecurity, false); private post?: AirportSecurity; private rooms?: THREE.Group;
  private sky: THREE.Group; private skyPlane: THREE.Mesh; private skyParts: ReturnType<typeof fitAirliner>; private path = climbOut();
  private red = biplane(); private round: THREE.Vector3[] = []; private redUp = true;
  private seen: Player; private cast: CharacterRenderer;
  private panel = document.createElement('div'); private status = document.createElement('span'); private look = document.createElement('button');
  private watchingShown = false; private indoors = false;

  constructor(private on: Company, layer: HTMLElement) {
    const site = this.site = on.shops.site('airport')!, lot = this.lot = site.lot as Lot, { place } = lot;
    this.group.name = 'airport';
    const lift = Math.max(-0.02, on.terrain.ground(300, 0) + 0.16 - place.floor);
    const yard = this.yard = place.frame(); yard.position.y += lift; this.group.add(yard);
    const corner = place.toWorld({ x: X, z: 0 });
    this.ramp = new THREE.Group(); this.ramp.position.set(corner.x, place.floor + lift, corner.z); this.ramp.rotation.y = place.turn; this.group.add(this.ramp);
    const windsock = airfieldWindsock(); this.sock = windsock.sock; windsock.group.position.set(X - 38, -0.1, -50); yard.add(windsock.group);
    this.beacon = this.lay(yard);
    const scope = terraceModel(this.board); yard.add(scope, this.gate.group);
    this.fence();
    this.ramp.add(this.crew.group);
    this.skyPlane = planeMesh(fleet['Seabrook Bay'].color); this.skyPlane.castShadow = false; this.skyParts = fitAirliner(this.skyPlane);
    // Every airline's paint is prepared while the city opens, not in the middle of somebody's walk.
    for (const line of Object.values(fleet)) planeMesh(line.color);
    this.sky = place.frame(); this.sky.position.y += lift; this.sky.add(this.skyPlane); this.group.add(this.sky);
    this.group.add(this.red.group); this.plot();
    this.seen = place.actor(on.player);
    this.cast = Object.create(on.chars) as CharacterRenderer;
    const base = place.floor + lift;
    this.cast.draw = (x, y, z, ry, look, pose) => { const p = place.toWorld({ x, z }); on.chars.draw(p.x, base + y, p.z, ry + place.turn, look, pose); };
    this.solids(on.solids);
    for (const offset of SKYLINE.seats) {
      const at = place.toWorld({ x: SKYLINE.terrace.x + offset, z: SKYLINE.terrace.z }), out = place.toWorld({ x: SKYLINE.terrace.x + offset, z: SKYLINE.terrace.z + 1.15 });
      this.perches.push({ x: at.x, y: base + 0.055, z: at.z, ry: Math.PI + place.turn, label: 'Watch the planes', kind: 'terrace', seat: 0.43, outX: out.x, outZ: out.z });
    }
    on.stage.scene.add(this.group);

    this.panel.className = 'airport-view'; this.panel.hidden = true; this.look.type = 'button';
    this.look.onclick = () => { if (on.input.enabled) this.watching = !this.watching; };
    this.status.setAttribute('role', 'status'); this.panel.append(this.look, this.status); layer.append(this.panel);
    const { shops, stage, player, input } = on, airport = this;
    this.holiday = new HolidayFlight({
      input, player, stage, floats: on.floats, relocated: on.relocated, overseas: OVERSEAS, airport,
      audio: { tap: () => shops.audio.tap() }, get save() { return shops.save; },
      spend: n => shops.spend(n), addCash: (n, x, z) => shops.addCash(n, x, z),
    }, site, layer);
  }

  /** No grass grows here: the apron, the taxiways and the runway. */
  tarmac(x: number, z: number) { const p = this.lot.place.toLocal({ x, z }); return onTarmac(p.x, p.z, RUNWAY.x0, RUNWAY.x1, 0.12); }
  /** Apron, taxiways, runway, tower and hangar: everything that stays put. */
  private lay(yard: THREE.Group) {
    const b = new Builder(), glow = new Builder(), night = new NightBuilder(), { runwayZ: rz, runwayWidth: rw } = SKYLINE, { x0, x1 } = RUNWAY, mid = (x0 + x1) / 2;
    // Tarmac behind the terminal, and in front of the hangar.
    b.box(82, 0.04, 26, 0x6d7580, X + 13, -0.15, -27.2);
    b.box(38, 0.04, 12, 0x747c85, X - 47, -0.152, -24);
    b.box(9, 0.04, 34, 0x747c85, X - 32.5, -0.154, -41);
    apron(b, night); taxiways(b, night); runwayMarkings(b, night, x0, x1);
    for (let x = X + 2; x < X + 52; x += 3) b.box(1.6, 0.006, 0.14, 0xfdfdf8, x, -0.105, -19.2);
    b.box(0.135, 0.006, 2.8, 0xe3ba68, X + SKYLINE.standX + AIRLINER.noseWheelX * AIRLINER.lengthScale, -0.092, SKYLINE.standZ);
    // The runway is laid in lengths, with slightly different batches of asphalt.
    for (let i = 0, n = 14, w = (x1 - x0) / n; i < n; i++) b.box(w, 0.04, rw, [0x5a6070, 0x5c6271, 0x585e6d][i % 3], x0 + w * (i + 0.5), -0.15, rz);
    for (let x = x0 + 15; x < x1 - 14; x += 8) b.box(4.4, 0.006, 0.3, 0xfdfdf8, x, -0.105, rz);
    for (const side of [-1, 1]) b.box(x1 - x0, 0.006, 0.2, 0xfdfdf8, mid, -0.105, rz + side * (rw / 2 - 0.4));
    for (let x = x0; x < x1; x += 7) for (const side of [-1, 1]) {
      const z = rz + side * (rw / 2 + 0.2);
      b.cyl(0.1, 0.1, 0.12, 0xfdfdf8, x, -0.12, z, { seg: 6 }); glow.sphere(0.085, 0xfff0cd, x, 0.055, z, { seg: 6 });
      night.halo(x, 0.09, z, 0.56, 0xffefd6, 0.77); night.pool(x, z, 0.67, 0xf3deb5, { y: -0.085, strength: 0.13 });
    }
    airfieldBuildings(yard as unknown as THREE.Scene, b, glow, TOWER.x, TOWER.z, false); const top = controlTower(b, glow, TOWER.x, TOWER.z);
    night.halo(top.x, top.y, top.z, 1.4, 0xff5a4a, 1);
    b.addSpatialMeshes(yard, 40); yard.add(glow.mesh(MAT.glow, false), night.build());
    const lamp = new Builder(); lamp.sphere(0.2, 0xff5a4a, 0, 0, 0, { seg: 8 });
    const beacon = lamp.mesh(MAT.glow, false); beacon.position.set(top.x, top.y, top.z); yard.add(beacon);
    return beacon;
  }

  private fence() {
    const { terrain, solids } = this.on, b = new Builder();
    for (const line of AIRFIELD_FENCE) for (let i = 1; i < line.length; i++) {
      const [ax, az] = line[i - 1], [bx, bz] = line[i], long = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(long / PANEL)), ry = Math.atan2(-(bz - az), bx - ax);
      for (let k = 0; k <= n; k++) { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n; b.cyl(0.045, 0.055, 1.6, shade(FENCE, -0.12), x, terrain.ground(x, z) - 0.1, z, { seg: 6 }); }
      for (let k = 0; k < n; k++) {
        const u = (k + 0.5) / n, x = ax + (bx - ax) * u, z = az + (bz - az) * u, y = terrain.ground(x, z);
        for (const h of [0.35, 0.72, 1.09, 1.42]) b.box(long / n, 0.028, 0.028, FENCE, x, y + h, z, { ry });
      }
      solids.add(solid((ax + bx) / 2, (az + bz) / 2, long / 2 + 0.05, 0.12, ry));
    }
    b.addSpatialMeshes(this.group, 60);
  }

  private solids(solids: Solids) {
    const { place } = this.lot, put = (x: number, z: number, hw: number, hd: number, tall = 1.1) => { const w = place.toWorld({ x, z }); solids.add(solid(w.x, w.z, hw, hd, place.turn, tall < 1)); };
    const { x, z } = SKYLINE.terrace;
    for (const o of securityFootprints(SKYLINE.visitorSecurity)) put((o.x0 + o.x1) / 2, (o.z0 + o.z1) / 2, (o.x1 - o.x0) / 2, (o.z1 - o.z0) / 2);
    put(x, z - 2.34, 3.4, 0.14); put(x - 3.28, z + 0.1, 0.14, 2.5); put(x + 3.28, z + 0.1, 0.14, 2.5);
    put(x, z - 0.05, 2.05, 0.28, 0.5); put(x + 2.29, z - 1.02, 0.34, 0.34); for (const s of [-1, 1]) put(x + s * 2.82, z + 2.35, 0.34, 0.34, 0.6);
  }

  /** The biplane's round of the valley, always well clear of the ground under it. */
  private plot() {
    const n = 72, ys: number[] = [], { terrain } = this.on;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, x = 60 + 205 * Math.cos(a), z = 12 + 128 * Math.sin(a) + 26 * Math.sin(2 * a);
      let high = 0; for (let k = 0; k < 9; k++) high = Math.max(high, terrain.ground(x + (k % 3 - 1) * 20, z + (Math.floor(k / 3) - 1) * 20));
      ys.push(Math.max(40, high + 26)); this.round.push(new THREE.Vector3(x, 0, z));
    }
    for (let i = 0; i < n; i++) { let y = 0; for (let k = -6; k <= 6; k++) y = Math.max(y, ys[(i + k + n) % n] - Math.abs(k) * 1.4); this.round[i].y = y + 2.5 * Math.sin(i / n * Math.PI * 6); }
  }

  get away() { return this.holiday.away; }

  update(dt: number, time: number) {
    const { player: p, stage, shops, input } = this.on, { site, frame: f } = this, seconds = shops.seconds, away = this.holiday.ashore;
    this.flight = skylineFlight(seconds);
    const t = this.flight.t, near = Math.hypot(p.x - 280, p.z - 50) < 300;
    this.group.visible = !away;
    if (near) {
      locateAirliner(t, f);
      // The shop only draws its rooms from close by, so the aircraft and its bridge move out to the apron.
      for (const o of site.apronParts()) if (o.parent !== this.ramp) this.ramp.add(o);
      site.placePlane(f, t, this.flight.destination);
      this.crew.update(t); this.board.show(this.flight);
      this.sock.rotation.y = 0.5 + 0.22 * Math.sin(time * 0.4) + 0.07 * Math.sin(time * 2.1); this.sock.rotation.z = -0.1 + 0.05 * Math.sin(time * 1.7);
      this.beacon.visible = stage.night < 0.3 || time % 1.6 < 0.9;
    }
    this.fly(t, seconds, time, stage.night, p);
    if (site.owned && !this.rooms) {
      this.rooms = new THREE.Group(); terminalFitout(this.rooms, this.board, site.def.theme, false); site.group.add(this.rooms);
      this.post = new AirportSecurity(SKYLINE.terminalSecurity, true); this.post.group.position.y += this.lot.place.floor - this.yard.position.y; this.yard.add(this.post.group);
    }
    if (near && Math.hypot(p.x - 260, p.z - 45) < 70) {
      let cleared = this.gate.update(dt, this.seen, []);
      if (this.post) cleared = this.post.update(dt, this.seen, [], site.screeningProgress) || cleared;
      if (cleared) { this.on.floats.show(p.x, p.y + 1.85, p.z, 'Security cleared', 'good'); shops.audio.tap(); }
    }
    const l = this.lot.place.toLocal(p), inside = site.owned && !this.away && l.x >= site.x0 && l.x <= site.x1 && l.z < 0 && l.z >= -site.depth;
    if (inside !== this.indoors) { this.indoors = inside; document.body.classList.toggle('airport-terminal', inside); }
    this.watch(t, input);
    this.holiday.update(seconds, dt);
  }

  /** The airliner beyond the airfield, and the biplane. */
  private fly(t: number, seconds: number, time: number, night: number, p: Player) {
    const m = this.skyPlane, out = t >= 18 && t < 43.9, inbound = t >= 5 && t < 18;
    m.visible = out || inbound;
    if (out) {
      const u = (t - 18) * 10, i = Math.min(this.path.length - 2, Math.floor(u)), k = u - i, a = this.path[i], b = this.path[i + 1], at = (n: number) => a[n] + (b[n] - a[n]) * k;
      m.position.set(at(0), at(1), at(2)); m.rotation.set(at(4), at(3), at(5), 'YXZ');
      this.skyParts(17.95, night, skylineFlight(seconds - (t - 17.5)).destination);
    } else if (inbound) {
      const f = this.skyFrame, u = 18 - t; locateAirliner(18, f);
      m.position.set(f.x + 38.7 * u + 0.4 * u * u, f.y + 4.16 * u + 0.1 * u * u, f.z); m.rotation.set(0, Math.PI, f.pitch, 'YXZ');
      this.skyParts(18, night, skylineFlight(seconds + u + 0.1).destination);
    }
    m.position.x += X;
    const { group, prop } = this.red, n = this.round.length, w = (time / 92 % 1) * n, i = Math.floor(w), k = w - i;
    const a = this.round[i], b = this.round[(i + 1) % n], c = this.round[(i + 2) % n], before = this.round[(i + n - 1) % n];
    const spline = (q: 'x' | 'y' | 'z') => 0.5 * (2 * a[q] + (b[q] - before[q]) * k + (2 * before[q] - 5 * a[q] + 4 * b[q] - c[q]) * k * k + (3 * a[q] - before[q] - 3 * b[q] + c[q]) * k * k * k);
    const x = spline('x'), y = spline('y'), z = spline('z'), h0 = Math.atan2(b.z - a.z, b.x - a.x), h1 = Math.atan2(c.z - b.z, c.x - b.x), bend = Math.atan2(Math.sin(h1 - h0), Math.cos(h1 - h0));
    // It is a fair-weather plane: it goes home at dusk and comes back in the morning, out of sight each time.
    const wanted = night < 0.4; if (wanted !== this.redUp && Math.hypot(x - p.x, z - p.z) > 170) this.redUp = wanted;
    group.visible = this.redUp; group.position.set(x, y, z);
    group.rotation.set(THREE.MathUtils.clamp(bend * 4.2, -0.55, 0.55), -(h0 + bend * (k - 0.5)), Math.atan2(b.y - a.y, Math.hypot(b.x - a.x, b.z - a.z)), 'YXZ');
    prop.rotation.x = time * 23;
  }
  private skyFrame: PlaneFrame = { x: 0, z: 0, y: 0, yaw: 0, pitch: 0, bridge: 0 };
  /** The biplane's place in the sky, for its sound. */
  get buzz() { return this.redUp ? this.red.group.position : undefined; }
  /** How loud the airliner is where the player stands, 0 to 1. */
  roar() {
    const t = this.flight.t, power = t >= 10 && t < 24 ? t < 13 ? (t - 10) / 3 : 1 : t >= 24 && t < 28 ? 0.6 : t > 2 && t < 10 || t >= 28 && t < 34 ? 0.25 : 0, p = this.on.player;
    if (!power) return 0;
    const m = t >= 18 && t < 30 || t < 18 ? this.lot.place.toWorld({ x: X + this.frame.x, z: this.frame.z }) : p;
    return power * Math.max(0, 1 - Math.hypot(m.x - p.x, m.z - p.z) / 190);
  }

  /** From a bench on the terrace the view can follow the plane. */
  private watch(t: number, input: Input) {
    const { player: p } = this.on, seated = p.restSpot?.kind === 'terrace';
    if (!seated) this.watching = false;
    if (this.watchingShown !== this.watching) { this.watchingShown = this.watching; document.body.classList.toggle('airport-watching', this.watching); this.look.setAttribute('aria-pressed', String(this.watching)); }
    const hidden = !seated || !input.enabled; if (this.panel.hidden !== hidden) this.panel.hidden = hidden;
    if (hidden) return;
    const label = this.watching ? 'Back to terrace' : 'Follow the plane', { code, aircraft, destination, status } = this.flight, msg = `${code} ${aircraft} · ${destination} · ${status}`;
    if (this.look.textContent !== label) this.look.textContent = label;
    this.status.hidden = !this.watching; if (this.watching && this.status.textContent !== msg) this.status.textContent = msg;
    if (!this.watching) return;
    // Let a plane that is leaving go out of the picture before turning to the one coming in.
    const x = X + this.frame.x, track = THREE.MathUtils.smoothstep(x, 420, 446) * (1 - THREE.MathUtils.smoothstep(x, 592, 635)), at = this.lot.place.toWorld({ x: THREE.MathUtils.lerp(514, x, track), z: THREE.MathUtils.lerp(SKYLINE.runwayZ, this.frame.z, track) });
    this.focus.set(at.x, this.ramp.position.y + THREE.MathUtils.lerp(0.4, this.frame.y + 1.2, track), at.z);
  }

  draw(time: number) {
    const { player: p, chars } = this.on;
    if (this.away) this.holiday.drawVisitors(chars, time);
    if (Math.hypot(p.x - 270, p.z - 45) > 90) return;
    this.crew.drawCrew(this.cast); this.gate.draw(this.cast, this.flight.t); this.post?.draw(this.cast, this.flight.t);
  }
}

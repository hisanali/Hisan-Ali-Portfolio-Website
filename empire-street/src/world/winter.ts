import {ridgeHeight,ridgeSlope,westEdge} from '../config/ridge';
import { ROAD } from '../config/road';
import * as THREE from 'three';
import { Builder, MAT } from '../gfx/builder';
import { vehicleLamps } from '../gfx/night';
import type { Particles } from '../gfx/fx';
import type { Snow } from '../gfx/snow';
import { GATES } from './street';

// Winter on the street: two snowploughs that clear and salt the road (one each way, the westbound
// one with the traffic queueing behind it), a little sweeper that brushes the near pavement, and
// snowmen along the far pavement. None of it exists outside winter.

const ORANGE = 0xf28c28;
const AMBER = 0xffb020;
const DARK = 0x30333d;
const STEEL = 0x8b939e;
const GLASS = 0x2a3a4c;
const SNOWY = 0xf7f9fc;

/** Steady amber marker lamps on the cab roofs. */
const BEACON = new THREE.MeshBasicMaterial({ color: 0xffa21a });

/** The lanes, speeds and where each vehicle clears. */
export const WINTER = {
  plough: { speed: 4.2, nearZ: ROAD.eastbound, farZ: ROAD.westbound, gap: [8, 22] as [number, number], reach: 48 },
  sweeper: { speed: 1.8, z: 1.5, gap: [6, 16] as [number, number], reach: 34, wait: 3 },
  /** Snow refills a cleared lane in this many seconds while it is still snowing. */
  refill: 150,
};

let ploughGeo: THREE.BufferGeometry | null = null;

/** Municipal snowplough: an orange cab, a yellow salt hopper, a spinner at the back and an angled blade. Faces +z. */
function ploughMesh(): THREE.Mesh {
  if (!ploughGeo) {
    const b = new Builder();
    b.box(2.1, 0.32, 6.0, DARK, 0, 0.5, -0.5);
    // cab
    b.box(2.3, 1.7, 1.55, ORANGE, 0, 0.82, 2.0, { r: 0.16 });
    b.box(2.04, 0.66, 0.08, GLASS, 0, 1.72, 2.78, { r: 0.03 });
    b.box(2.34, 0.58, 1.0, GLASS, 0, 1.78, 2.06, { r: 0.04 });
    b.box(1.9, 0.36, 0.08, DARK, 0, 0.92, 2.79, { r: 0.04 });
    for (const x of [-0.75, 0.75]) b.box(0.36, 0.16, 0.06, 0xfff4c2, x, 1.32, 2.8, { r: 0.03 });
    for (const x of [-1.24, 1.24]) b.box(0.08, 0.32, 0.2, DARK, x, 1.9, 2.7);
    b.box(1.5, 0.1, 0.34, DARK, 0, 2.52, 1.95);
    // the salt hopper, with white and red hazard stripes
    b.box(2.26, 1.2, 3.9, AMBER, 0, 0.82, -1.15, { r: 0.06 });
    b.box(2.32, 0.12, 3.96, DARK, 0, 2.0, -1.15);
    b.box(2.1, 0.16, 3.7, 0xdfe4ea, 0, 1.96, -1.15, { r: 0.05 });
    for (const x of [-1.14, 1.14]) for (const z of [-2.6, -1.6, -0.6, 0.3]) b.box(0.04, 1.0, 0.12, shadeOrange(z), x, 0.92, z);
    for (let i = 0; i < 5; i++) b.box(0.32, 0.2, 0.04, i % 2 ? 0xe5484d : 0xffffff, -0.8 + i * 0.4, 0.9, -3.12);
    for (const x of [-0.9, 0.9]) b.box(0.3, 0.16, 0.06, 0xe5484d, x, 1.25, -3.13, { r: 0.03 });
    // the spinner that spreads salt
    b.cyl(0.05, 0.05, 0.4, STEEL, 0, 0.3, -3.35, { seg: 6 });
    b.cyl(0.4, 0.4, 0.05, DARK, 0, 0.28, -3.35, { seg: 12 });
    // wheels
    for (const z of [2.0, -1.7, -2.65]) for (const x of [-1.0, 1.0]) {
      b.cyl(0.45, 0.45, 0.34, 0x24262e, x, 0.45, z, { rz: Math.PI / 2, seg: 12 });
      b.cyl(0.2, 0.2, 0.36, 0xc9ced6, x, 0.45, z, { rz: Math.PI / 2, seg: 8 });
    }
    // the blade, angled to throw snow off to the vehicle's right (+x)
    for (const x of [-0.55, 0.55]) b.box(0.12, 0.12, 0.8, STEEL, x, 0.5, 3.05);
    b.push(0, 0, 3.6, 0.3);
    b.box(3.3, 1.0, 0.22, 0xf05a28, 0, 0.06, 0, { r: 0.05 });
    b.box(3.32, 0.14, 0.36, 0xf05a28, 0, 0.98, 0.07, { r: 0.04 });
    for (let i = 0; i < 7; i++) b.box(0.2, 0.56, 0.02, i % 2 ? DARK : 0xffd15c, -1.35 + i * 0.45, 0.28, 0.12, { rz: 0.5 });
    b.box(3.34, 0.12, 0.3, DARK, 0, 0.0, 0.02);
    for (const x of [-1.62, 1.62]) {
      b.box(0.05, 0.9, 0.05, DARK, x, 1.06, -0.04);
      b.box(0.08, 0.16, 0.08, 0xe5484d, x, 1.9, -0.04);
    }
    b.pop();
    ploughGeo = b.geometry();
  }
  const m = new THREE.Mesh(ploughGeo, MAT.solid);
  m.castShadow = true;
  for (const x of [-0.5, 0.5]) {
    const lamp = new THREE.Mesh(BEACON_GEO, BEACON);
    lamp.position.set(x, 2.68, 1.95);
    m.add(lamp);
  }
  m.add(vehicleLamps('truck', 0.13, m));
  return m;
}

function shadeOrange(z: number) { return z > 0 ? 0xffd15c : 0xe89a1c; }

const BEACON_GEO = new THREE.CylinderGeometry(0.11, 0.13, 0.2, 10);

let sweeperGeo: THREE.BufferGeometry | null = null;
const BRUSH_GEO = (() => {
  const b = new Builder();
  b.cyl(0.3, 0.3, 1.36, 0x3b3f4a, 0, -0.68, 0, { seg: 12 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    b.box(0.08, 1.34, 0.12, 0xe6b34a, Math.cos(a) * 0.3, -0.67, Math.sin(a) * 0.3, { ry: -a });
  }
  const g = b.geometry();
  g.rotateZ(Math.PI / 2);
  return g;
})();

/** A compact pavement sweeper: a glass cab on a short orange body and a spinning brush in front. Faces +z. */
function sweeperMesh(): { mesh: THREE.Mesh; brush: THREE.Mesh } {
  if (!sweeperGeo) {
    const b = new Builder();
    b.box(1.0, 0.5, 2.0, ORANGE, 0, 0.22, -0.15, { r: 0.12 });
    b.box(1.04, 0.1, 2.04, DARK, 0, 0.2, -0.15);
    b.box(0.96, 0.95, 0.95, GLASS, 0, 0.72, -0.2, { r: 0.08 });
    b.box(1.0, 0.1, 1.0, ORANGE, 0, 1.66, -0.2, { r: 0.04 });
    for (const x of [-0.47, 0.47]) for (const z of [-0.66, 0.26]) b.box(0.06, 0.95, 0.06, DARK, x, 0.72, z);
    b.box(0.9, 0.5, 0.5, 0xffffff, 0, 0.62, -0.95, { r: 0.06 });
    for (const x of [-0.5, 0.5]) for (const z of [-0.75, 0.55]) {
      b.cyl(0.22, 0.22, 0.16, 0x24262e, x, 0.22, z, { rz: Math.PI / 2, seg: 10 });
      b.cyl(0.1, 0.1, 0.18, 0xc9ced6, x, 0.22, z, { rz: Math.PI / 2, seg: 6 });
    }
    for (const x of [-0.36, 0.36]) b.box(0.08, 0.08, 0.5, STEEL, x, 0.36, 0.95);
    b.box(1.5, 0.08, 0.5, DARK, 0, 0.62, 1.2, { r: 0.03 });
    sweeperGeo = b.geometry();
  }
  const mesh = new THREE.Mesh(sweeperGeo, MAT.solid);
  mesh.castShadow = true;
  const brush = new THREE.Mesh(BRUSH_GEO, MAT.solid);
  brush.position.set(0, 0.3, 1.3);
  mesh.add(brush);
  const lamp = new THREE.Mesh(BEACON_GEO, BEACON);
  lamp.position.set(0, 1.82, -0.2);
  lamp.scale.setScalar(0.8);
  mesh.add(lamp);
  return { mesh, brush };
}

/** A snowman with a scarf, a carrot nose, coal eyes and buttons, stick arms and a hat or bobble hat. */
export function snowman(b: Builder, seed: number) {
  const scarf = [0xe5484d, 0x4c8df6, 0x57c785, 0xa97bf0, 0xffc23d][seed % 5];
  b.sphere(0.46, SNOWY, 0, 0.4, 0, { seg: 10 });
  b.sphere(0.34, SNOWY, 0, 0.98, 0, { seg: 10 });
  b.sphere(0.25, SNOWY, 0, 1.44, 0, { seg: 10 });
  b.torus(0.24, 0.07, scarf, 0, 1.22, 0, { rx: Math.PI / 2, seg: 12, rings: 5 });
  b.box(0.12, 0.34, 0.06, scarf, 0.14, 0.98, 0.26, { rz: 0.2 });
  b.cone(0.05, 0.3, 0xf28c28, 0, 1.43, 0.36, { rx: Math.PI / 2, seg: 6 });
  for (const x of [-0.09, 0.09]) b.sphere(0.035, 0x1d1f24, x, 1.52, 0.21, { seg: 5, rings: 4 });
  for (const y of [0.9, 1.04]) b.sphere(0.04, 0x1d1f24, 0, y, 0.33, { seg: 5, rings: 4 });
  for (const s of [-1, 1]) {
    b.box(0.6, 0.04, 0.04, 0x6b4a2b, s * 0.55, 1.08, 0, { rz: s * 0.45 });
    b.box(0.16, 0.03, 0.03, 0x6b4a2b, s * 0.78, 1.25, 0, { rz: s * 1.2 });
  }
  if (seed % 2) {
    b.cyl(0.22, 0.22, 0.04, 0x24262e, 0, 1.64, 0, { seg: 12 });
    b.cyl(0.15, 0.15, 0.3, 0x24262e, 0, 1.66, 0, { seg: 12 });
    b.cyl(0.155, 0.155, 0.06, 0xe5484d, 0, 1.7, 0, { seg: 12 });
  } else {
    b.dome(0.2, scarf, 0, 1.58, 0, Math.PI / 2, { seg: 12 });
    b.sphere(0.07, 0xffffff, 0, 1.8, 0, { seg: 6, rings: 4 });
  }
}

interface Plough {
  mesh: THREE.Mesh;
  /** +1 heads east in the near lane, -1 heads west in the far lane with the traffic. */
  dir: 1 | -1;
  x: number;
  z: number;
  band: 0 | 1;
  /** Seconds until it next sets out; it is off the street while this is above zero. */
  wait: number;
  active: boolean;
}

interface Sweeper {
  mesh: THREE.Mesh;
  brush: THREE.Mesh;
  x: number;
  wait: number;
  active: boolean;
  /** How long it has been held up by someone in its way. */
  held: number;
}

export interface WinterCtx {
  trafficEntry(x: number, side: number): number;
  ploughBlocked(mesh: THREE.Mesh, x: number, z: number, spawning: boolean): boolean;
  /** True when a car stands in the box (world coordinates). */
  roadBusy(x0: number, x1: number, z0: number, z1: number): boolean;
  /** True when someone stands in the box on the pavement. */
  walkBusy(x0: number, x1: number, z0: number, z1: number): boolean;
  /** Keeps following westbound traffic queued behind the plough. */
  convoy(x: number | null): void;
  /** How far east the pavement is open. */
  eastLimit(): number;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export class Winter {
  ploughs: Plough[] = [];
  sweeper: Sweeper;
  private snowmen = new THREE.Group();
  private snowmenBuilt = false;
  private sprayAcc = 0;

  constructor(private scene: THREE.Scene, private snow: Snow, private particles: Particles, private ctx: WinterCtx) {
    for (const dir of [1, -1] as const) {
      const mesh = ploughMesh();
      mesh.rotation.y = dir * Math.PI / 2;
      mesh.visible = false;
      scene.add(mesh);
      this.ploughs.push({ mesh, dir, x: 0, z: dir > 0 ? WINTER.plough.nearZ : WINTER.plough.farZ, band: dir > 0 ? 0 : 1, wait: dir > 0 ? 1 : 6, active: false });
    }
    const sw = sweeperMesh();
    sw.mesh.rotation.y = Math.PI / 2;
    sw.mesh.visible = false;
    scene.add(sw.mesh);
    this.sweeper = { mesh: sw.mesh, brush: sw.brush, x: 0, wait: 3, active: false, held: 0 };
    this.snowmen.visible = false;
    scene.add(this.snowmen);
  }

  /** Snowmen along the far pavement, between the benches and bus shelters, in 40 m pieces. */
  private buildSnowmen() {
    this.snowmenBuilt = true;
    const chunks = new Map<number, Builder>();
    // the benches and bus shelters stand at 13 m past every 24 m; the snowmen stand between them
    for (let x = -48 + 20.4; x < 600; x += 24) {
      if ([26, ...GATES.map((g) => g.x)].some((c) => Math.abs(c - x) < 3)) continue;
      const k = Math.floor((x + 80) / 40);
      let b = chunks.get(k);
      if (!b) { b = new Builder(); chunks.set(k, b); }
      const seed = Math.abs(Math.round(x));
      snowman(b.push(x, 0, 15.25, Math.PI + (seed % 5 - 2) * 0.2, 0.9 + (seed % 3) * 0.08), seed);
      b.pop();
    }
    // and one in the little plaza between the burger wing and the coffee shop
    const p = chunks.get(Math.floor((22.9 + 80) / 40))!;
    snowman(p.push(22.9, 0, -4.2, 0.3, 1.05), 3); p.pop();
    for (const b of chunks.values()) {
      const m = b.mesh(MAT.solid, true);
      this.snowmen.add(m);
    }
  }

  /** True while any winter vehicle is out on the street. */
  get busy() { return this.ploughs.some((p) => p.active) || this.sweeper.active; }

  update(dt: number, cover: number, snowing: boolean, playerX: number, winter: boolean) {
    // Once spring starts, vehicles already on screen finish their pass and no new ones set out.
    const on = winter && cover > 0.25;
    const showMen = cover > 0.55;
    if (showMen && !this.snowmenBuilt) this.buildSnowmen();
    this.snowmen.visible = showMen;
    this.sprayAcc += dt;
    const spray = this.sprayAcc > 0.05;
    if (spray) this.sprayAcc = 0;
    for (const p of this.ploughs) this.drive(p, dt, on, snowing, playerX, spray);
    this.sweep(dt, on, playerX, spray);
  }

  private drive(p: Plough, dt: number, on: boolean, snowing: boolean, playerX: number, spray: boolean) {
    const P = WINTER.plough;
    if (!p.active) {
      if (p.dir < 0) this.ctx.convoy(null);
      if (!on) return;
      p.wait -= dt;
      if (p.wait > 0) return;
      const upstream = -p.dir;
      let start = this.ctx.trafficEntry(playerX + upstream*P.reach,upstream);
      // Choose a gap with room for the blade and the following car's stopping distance.
      const blocked = (x: number) => [x-3,x,x+3].some(cx => this.ctx.ploughBlocked(p.mesh,cx,p.z,true));
      for (let i=0; i<8 && blocked(start); i++) start = this.ctx.trafficEntry(start+upstream*9,upstream);
      if (blocked(start)) { p.wait = 1; return; }
      p.active = true;
      p.x = start;

      p.mesh.visible = true;
    }
    // once the snow has gone a plough out of sight simply goes home
    if (!on && this.ctx.trafficEntry(p.x,p.dir) === p.x) { this.retire(p); return; }
    // stop behind a customer's car turning in or out of a shop
    const ahead0 = p.x + p.dir * 3.9;
    const ahead1 = p.x + p.dir * 7.5;
    const blocked = this.ctx.roadBusy(Math.min(ahead0, ahead1), Math.max(ahead0, ahead1), p.z - 1.4, p.z + 1.4)
      || this.ctx.ploughBlocked(p.mesh,p.x+p.dir*P.speed*dt,p.z,false);
    const prev = p.x;
    if (!blocked) p.x += p.dir * P.speed * dt;
    if (p.dir < 0) this.ctx.convoy(p.x);
    p.mesh.position.set(p.x,ridgeHeight(p.x)-(p.x<westEdge+20?.03:.12),p.z);
    p.mesh.rotation.set(0,p.dir*Math.PI/2,ridgeSlope(p.x),'ZXY');
    // the blade clears the lane in front of it
    if (on) this.snow.clear(p.band, prev + p.dir * 3.4, p.x + p.dir * 3.4);
    if (spray && !blocked && Math.abs(p.x - playerX) < 30 && this.snow.cover > 0.3) {
      // the side the blade throws to: towards the shops heading east, towards the park heading west
      const side = p.dir > 0 ? -1 : 1;
      const bx = p.x + p.dir * 3.6;
      this.particles.spawn(bx + p.dir * rand(-0.6, 0.6), ridgeHeight(bx)+0.35, p.z + side * 1.5, p.dir * rand(0.5, 1.5), rand(1.6, 2.8), side * rand(1.5, 3), 0.55, rand(0.12, 0.2), 0xf4f8fc);
      // salt from the spinner at the back
      const sx = p.x - p.dir * 3.4;
      const a = Math.random() * Math.PI * 2;
      this.particles.spawn(sx, ridgeHeight(sx)+0.3, p.z, Math.cos(a) * 2.4, rand(0.4, 1.2), Math.sin(a) * 2.4, 0.4, 0.05, 0xd9dde3);
    }
    const gone = p.dir > 0 ? p.x > playerX + P.reach + 4 : p.x < playerX - P.reach - 4;
    if (gone && this.ctx.trafficEntry(p.x,p.dir) === p.x) {
      this.retire(p);
      p.wait = rand(P.gap[0], P.gap[1]) * (snowing ? 1 : 1.8);
    }
  }

  private retire(p: Plough) {
    p.active = false;
    p.mesh.visible = false;
    if (p.dir < 0) this.ctx.convoy(null);
  }

  private sweep(dt: number, on: boolean, playerX: number, spray: boolean) {
    const S = WINTER.sweeper;
    const s = this.sweeper;
    const east = this.ctx.eastLimit() - 2;
    if (!s.active) {
      if (!on) return;
      s.wait -= dt;
      if (s.wait > 0) return;
      const start = Math.max(-38, playerX - S.reach);
      if (start > east - 6) { s.wait = 4; return; }
      s.active = true;
      s.x = start;
      s.held = 0;
      s.mesh.visible = true;
    }
    if (!on && Math.abs(s.x - playerX) > 18) { s.active = false; s.mesh.visible = false; return; }
    const busy = this.ctx.walkBusy(s.x + 1.0, s.x + 2.4, S.z - 0.8, S.z + 0.8);
    s.held = busy ? s.held + dt : 0;
    // it waits for people to pass, and after a moment edges on past anyone who stays put
    const go = !busy || s.held > S.wait;
    const prev = s.x;
    if (go) {
      s.x += S.speed * dt;
      s.brush.rotation.x -= dt * 14;
    }
    s.mesh.position.set(s.x,ridgeHeight(s.x),S.z);
    s.mesh.rotation.set(0,Math.PI/2,ridgeSlope(s.x),'ZXY');
    if (on) this.snow.clear(2, prev + 1.2, s.x + 1.2);
    if (spray && go && Math.abs(s.x - playerX) < 25 && this.snow.cover > 0.3) {
      this.particles.spawn(s.x + 1.4, ridgeHeight(s.x)+0.25, S.z + rand(-0.5, 0.5), rand(0.3, 1.2), rand(0.8, 1.6), rand(-1.6, -0.6), 0.4, rand(0.08, 0.14), 0xf4f8fc);
    }
    if (s.x > Math.min(playerX + S.reach + 2, east)) {
      s.active = false;
      s.mesh.visible = false;
      s.wait = rand(S.gap[0], S.gap[1]);
    }
  }

  /** Puts everything away at once (a new game, or a reload out of winter). */
  reset() {
    for (const p of this.ploughs) { p.active = false; p.mesh.visible = false; p.wait = p.dir > 0 ? 1 : 6; }
    this.ctx.convoy(null);
    this.sweeper.active = false;
    this.sweeper.mesh.visible = false;
    this.sweeper.wait = 3;
  }
}


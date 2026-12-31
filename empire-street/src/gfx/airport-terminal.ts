import {wingBadge} from './airport-architecture';
import * as THREE from 'three';
import { SKYLINE, type skylineFlight } from '../config/airfield';
import type { ThemeDef } from '../config/types';
import { Builder } from './builder';
import { signMesh } from './labels';
import { grasses } from './garden-planting';
import { NightBuilder } from './night';

const navy = 0x273e50,
  alloy = 0x98a6a9,
  ivory = 0xeee5d2,
  brass = 0xc09a57,
  teal = 0x437b80;
type Flight = ReturnType<typeof skylineFlight>;

export function airportBench(b: Builder, seats: readonly number[], slats = false) {
  const width = seats[seats.length - 1] - seats[0] + 0.7;
  for (const x of [-width * 0.32, width * 0.32]) {
    b.box(0.54, 0.06, 0.53, alloy, x, 0, 0.01, { r: 0.024 });
    b.box(0.12, 0.31, 0.25, navy, x, 0.06, 0.03, { rx: -0.16 });
  }
  b.box(width, 0.1, 0.135, alloy, 0, 0.26, 0.035);
  for (const x of seats) {
    if (slats) {
      for (let k = 0; k < 5; k++)
        b.box(0.82, 0.066, 0.09, k % 2 ? 0xb88050 : 0xc8915c, x, 0.365, -0.2 + k * 0.1, { r: 0.017 });
      for (let k = 0; k < 3; k++)
        b.box(0.82, 0.11, 0.058, 0xb47b4d, x, 0.49 + 0.13 * k, 0.25 + 0.025 * k, { rx: 0.13, r: 0.017 });
    } else {
      b.box(0.68, 0.11, 0.56, alloy, x, 0.32, -0.02, { r: 0.045 });
      b.box(0.635, 0.095, 0.52, teal, x, 0.385, -0.038, { r: 0.048 });
      b.box(0.66, 0.57, 0.086, alloy, x, 0.43, 0.23, { rx: 0.14, r: 0.048 });
      b.box(0.62, 0.54, 0.078, teal, x, 0.445, 0.183, { rx: 0.14, r: 0.044 });
      b.box(0.3, 0.018, 0.025, 0x82aaa7, x, 0.83, 0.167);
    }
    for (const side of [-1, 1]) {
      b.box(0.032, 0.23, 0.044, alloy, x + side * 0.345, 0.39, 0.11);
      b.box(0.043, 0.04, 0.34, navy, x + side * 0.345, 0.62, -0.02, { r: 0.016 });
    }
  }
}

/** A backlit two-line gate display. Its shared texture updates only on a change of flight or status. */
export class DepartureBoard {
  private canvas = document.createElement('canvas');
  private ctx: CanvasRenderingContext2D;
  private texture: THREE.CanvasTexture;
  private face: THREE.MeshBasicMaterial;
  private last = '';
  constructor() {
    this.canvas.width = 768;
    this.canvas.height = 240;
    this.ctx = this.canvas.getContext('2d')!;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;
    this.face = new THREE.MeshBasicMaterial({ map: this.texture });
  }
  mount(parent: THREE.Object3D, x: number, y: number, z: number, width: number) {
    const height = (width * 240) / 768,
      body = new Builder();
    body.box(width + 0.12, height + 0.13, 0.15, navy, 0, -height / 2 - 0.065, 0, { r: 0.045 });
    const group = new THREE.Group(),
      face = new THREE.Mesh(new THREE.PlaneGeometry(width, height), this.face);
    face.position.z = 0.081;
    group.add(body.mesh(), face);
    group.position.set(x, y, z);
    parent.add(group);
  }
  show(f: Flight) {
    const key = f.code + f.status;
    if (key === this.last) return;
    this.last = key;
    const c = this.ctx;
    c.fillStyle = '#122632';
    c.fillRect(0, 0, 768, 240);
    c.fillStyle = '#edb86a';
    c.fillRect(0, 0, 9, 240);
    c.font = '600 29px system-ui';
    c.fillText('DEPARTURES', 31, 46);
    c.fillStyle = '#cce4e3';
    c.textAlign = 'right';
    c.fillText(f.aircraft.toUpperCase()+'   /   GATE 01', 738, 46);
    c.textAlign = 'left';
    c.fillStyle = '#41616a';
    c.fillRect(30, 63, 708, 2);
    c.font = 'bold 56px system-ui';
    c.fillStyle = '#fff5df';
    c.fillText(f.destination, 28, 133, 707);
    c.font = '600 34px system-ui';
    c.fillStyle = '#b4c9cf';
    c.fillText(f.code, 30, 205);
    c.fillStyle = f.status === 'Boarding' ? '#9be1c1' : '#edbc73';
    c.textAlign = 'right';
    c.fillText(f.status.toUpperCase(), 736, 205);
    c.textAlign = 'left';
    this.texture.needsUpdate = true;
  }
}

function terminalFrontage(group: THREE.Group, b: Builder, lights: NightBuilder, glow: Builder) {
  // Folded enamel marquees flank the central departures sign. Keep the apron sightline open.
  for(const side of [-1,1]){
    for(let i=0;i<4;i++){
      const cx=20+side*(5.32+i*4.13);
      b.box(4.08,.51,1.04,i%2?teal:0x36636b,cx,3.14,.29,{r:.085});
      b.box(4.08,.076,.12,brass,cx,3.2,.81,{r:.022});
      b.box(4.08,.085,.16,ivory,cx,3.54,.79,{r:.025});
      const u=cx-side*1.99;
      b.box(.14,2.98,.24,navy,u,.18,.24);
      b.box(.23,.56,.31,brass,u,2.98,.7,{r:.045});
      b.box(.095,2.79,.08,brass,u,.24,.386);
      b.box(.32,.52,.42,teal,u,0,.24,{r:.055});
      glow.box(1.52,.055,.11,0xffdf9e,cx,3.09,.55);
    }
    for(let j=0;j<3;j++){
      const u=20+side*(3.65+j*.34);
      b.box(.29,1.12-j*.22,.34,navy,u,3.39,.33,{r:.05});
      b.box(.16,.96-j*.22,.08,brass,u,3.46,.52);
    }
  }
  wingBadge(b,20,4.81,.38,1.03);
  b.cyl(.59,.59,.1,navy,20,4.76,.29,{rx:Math.PI/2,seg:24});
  // A shallow cantilever over the street doors keeps the opening and its aisle visible.
  for (const side of [-1, 1]) {
    const x = 20 + side * 2.38;
    b.box(0.21, 2.82, 0.24, navy, x, 0, 0.12, { r: 0.025 });
    b.fin(
      [
        [-0.34, 2.67],
        [1.23, 2.75],
        [1.23, 2.88],
        [-0.34, 2.97],
      ],
      0.095,
      brass,
      x,
      0,
      0,
      { ry: -Math.PI / 2 },
    );
    b.box(2.53, 0.1, 1.49, ivory, 20 + side * 1.265, 2.94, 0.54, { rz: side * 0.072 });
    b.box(2.53, 0.075, 0.085, navy, 20 + side * 1.265, 2.925, 1.255, { rz: side * 0.072 });
    glow.box(1.5, 0.027, 0.06, 0xffe1ac, 20 + side * 1.24, 2.889, 0.99);
    lights.fixture(20 + side * 1.24, 2.88, 0.99, 0.21, 0xffddac, 3, 0.62);
  }
  const label = signMesh('DEPARTURES', '#233948', '#fff1cf', 2.45, 0.33);
  label.position.set(20, 2.68, 0.94);
  b.box(2.61, 0.43, 0.095, navy, 20, 2.465, 0.885, { r: 0.04 });
  for (const side of [-1, 1]) b.box(0.04, 0.29, 0.05, brass, 20 + side * 0.96, 2.77, 0.86);
  group.add(label);
}

/** The rooms of the terminal. `frontage` adds the signs and canopies that hang on its street front. */
export function terminalFitout(group: THREE.Group, board: DepartureBoard, theme: ThemeDef, frontage = true) {
  const b = new Builder(),
    lights = new NightBuilder(),
    glow = new Builder();
  if (frontage) terminalFrontage(group, b, lights, glow);
  // A narrow brass and teal inlay guides passengers through the centre aisle towards Gate 01.
  b.box(0.18, 0.009, 7.46, teal, 20, 0.026, -4.31);
  b.box(5.93, 0.009, 0.18, teal, 22.89, 0.026, -7.95);
  for (const z of [-1.7, -4.9, -7.0])
    for (const side of [-1, 1]) b.box(0.065, 0.009, 0.37, brass, 20 + side * 0.085, 0.038, z, { ry: side * -0.48 });
  board.mount(group, 25.0, 2.66, -13.7, 3.95);
  for (const x of [23.46, 26.54]) b.box(0.12, 1.95, 0.15, navy, x, 0, -13.77);
  const gate = signMesh('01   GATE', '#234754', '#ffdeb0', 1.72, 0.44);
  gate.position.set(37.5, 2.84, -13.63);
  group.add(gate);
  for (const x of [27.4, 32.1, 36.5]) {
    b.box(.055, .38, .055, alloy, x, 2.76, -13.64); b.box(.05, .05, .3, alloy, x, 3.0, -13.76);
    b.box(1.03, 0.09, 0.22, navy, x, 2.68, -13.61);
    glow.box(0.84, 0.025, 0.08, 0xffdcad, x, 2.659, -13.52);
    lights.fixture(x, 2.65, -13.51, 0.23, 0xffdcad, 3.22, 0.61);
  }
  b.box(0.78, 0.78, 0.63, theme.counter, 36.18, 0, -12.79, { r: 0.1 });
  b.box(0.89, 0.08, 0.7, ivory, 36.18, 0.78, -12.79, { r: 0.06 });
  b.box(0.38, 0.22, 0.07, navy, 36.18, 0.86, -12.73, { rx: -0.22 });
  b.box(0.25, 0.032, 0.085, 0x8bc6bd, 36.18, 0.866, -12.54);
  group.add(b.mesh(), glow.mesh(undefined, false), lights.build(SKYLINE.lotX, 0));
}

/** Each staffed counter gets an overhead number and a small luggage scale beside the desk. */
export function checkinDetails(group: THREE.Group, b: Builder, number: number) {
  const x = -1.63;
  b.box(0.65, 0.085, 0.65, alloy, x, 0.045, -0.02, { r: 0.045 });
  for (let i = 0; i < 6; i++) b.box(0.48, 0.015, 0.03, navy, x, 0.135, -0.235 + 0.087 * i);
  b.box(0.07, 0.83, 0.07, navy, x, 0.14, -0.27);
  b.box(0.42, 0.27, 0.075, navy, x, 0.86, -0.26, { rx: -0.15, r: 0.02 });
  b.box(0.31, 0.13, 0.023, 0x93c5ae, x, 0.928, -0.209, { rx: -0.15 });
  b.box(0.08, 2.48, 0.08, alloy, 0.99, 0, -0.39);
  b.box(1.22, 0.48, 0.1, navy, 0.75, 2.17, -0.35, { r: 0.05 });
  const sign = signMesh('CHECK-IN   0' + number, '#214858', '#fff0c9', 1.15, 0.37);
  sign.position.set(0.75, 2.41, -0.292);
  group.add(sign);
}

export function terraceModel(board: DepartureBoard) {
  const { x, z } = SKYLINE.terrace,
    g = new THREE.Group(),
    b = new Builder(),
    night = new NightBuilder();
  g.position.set(x, 0, z);
  g.name = 'Skyline observation terrace';
  b.box(6.8, 0.16, 5.7, 0x929895, 0, -0.15, 0.34, { r: 0.12 });
  for (let i = 0; i < 21; i++)
    b.box(
      0.313,
      0.037,
      5.48,
      i % 3 === 0 ? 0xad875f : i % 3 === 1 ? 0xb38f68 : 0xbd9970,
      (i - 10) * 0.32,
      0.012,
      0.34,
      { r: 0.012 },
    );
  b.push(0, 0.05, 0);
  airportBench(b, SKYLINE.seats, true);
  b.pop();
  for (const side of [-1, 1]) {
    b.cyl(0.36, 0.29, 0.42, teal, side * 2.82, 0.055, 2.35, { seg: 12 });
    b.cyl(0.35, 0.35, 0.03, 0x62533c, side * 2.82, 0.478, 2.35, { seg: 12 });
    b.push(side * 2.82, 0.45, 2.35, 0, 0.67);
    grasses(b, 0, 0, side + 57);
    b.pop();
    for (const dz of [-2.28, -0.18, 2.49]) b.box(0.075, 0.98, 0.075, navy, side * 3.22, 0.04, dz);
    for (const h of [0.49, 0.97]) b.box(0.075, 0.065, 4.82, h > 0.5 ? brass : alloy, side * 3.22, h, 0.09);
    b.box(1.46, 0.07, 0.075, brass, side * 2.52, 0.97, -2.28);
  }
  for (const dx of [-2.15, 0, 2.15]) {
    b.box(0.065, 0.95, 0.065, navy, dx, 0.04, -2.28);
    b.box(0.3, 0.042, 0.105, 0xf0ce8b, dx, 0.93, -2.276);
    night.fixture(dx, 0.95, -2.28, 0.16, 0xffd29b, 2.8, 0.46);
  }
  b.box(6.44, 0.06, 0.075, alloy, 0, 0.48, -2.28);
  b.box(6.44, 0.055, 0.065, brass, 0, 0.97, -2.28);
  // A cast-metal viewing scope to one side leaves the boarding path and the benches clear.
  b.cyl(0.28, 0.4, 0.09, navy, 2.29, 0.056, -1.02, { seg: 12 });
  b.cyl(0.085, 0.14, 1.04, alloy, 2.29, 0.14, -1.02, { seg: 10 });
  b.box(0.38, 0.31, 0.18, brass, 2.29, 1.13, -1.02, { r: 0.06 });
  for (const side of [-1, 1]) {
    b.cyl(0.126, 0.1, 0.58, navy, 2.29 + side * 0.105, 1.12, -1.08, { rx: 1.37, seg: 12 });
    b.cyl(0.126, 0.13, 0.045, teal, 2.29 + side * 0.105, 1.4, -1.37, { rx: Math.PI / 2, seg: 12 });
  }
  b.box(0.12, 1.67, 0.14, navy, -2.72, 0.06, 1.48);
  board.mount(g, -2.72, 1.98, 1.5, 1.59);
  night.fixture(-2.72, 2.02, 1.56, 0.19, 0xffd7a2, 2.5, 0.6);
  // Paving joins the west sidewalk to the deck with a flush threshold.
  for (let i = 0; i < 7; i++) {
    b.box(2.06, 0.025, 1.42, i % 2 ? 0xbab5a6 : 0xc5beac, 0, 0.022, 4.05 + 1.45 * i, { r: 0.02 });
    for (const side of [-1, 1]) b.box(0.085, 0.03, 1.43, brass, side * 1.09, 0.015, 4.05 + 1.45 * i);
  }
  b.box(0.13, 1.61, 0.13, navy, -1.36, 0.017, 12.53);
  b.box(1.62, 0.46, 0.12, navy, -1.36, 1.49, 12.55, { r: 0.045 });
  const arrow = signMesh('↑  VIEWING DECK', '#2b4651', '#ffde9a', 1.53, 0.37);
  arrow.position.set(-1.36, 1.72, 12.619);
  g.add(arrow);
  g.add(b.mesh(), night.build(x, z));
  return g;
}

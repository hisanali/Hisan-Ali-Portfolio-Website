import * as THREE from 'three';
import { HOME } from '../config/home';
import { Builder } from '../gfx/builder';
import { bronze, cedar, limestone, plaster } from '../gfx/home-design';
import { NightBuilder } from '../gfx/night';
import type { AABB } from './nav';

const g = HOME.garage;
const cx = (g.x0 + g.x1) / 2;
const front = g.z1 + 0.03;
const opening = 3.78;
const panelHeight = 0.38;
const leafCount = 6;

export class HomeGarage {
  private roof: THREE.Mesh;
  private panels: THREE.Mesh[] = [];
  private lift = 0;
  private blocked = true;
  private barrier: AABB = { x0: cx - opening / 2, x1: cx + opening / 2, z0: front - 0.08, z1: front + 0.08 };

  constructor(
    group: THREE.Group,
    private walls: AABB[],
    dip = 0,
  ) {
    const b = new Builder();
    const width = g.x1 - g.x0,
      depth = g.z1 - g.z0,
      cz = (g.z0 + g.z1) / 2;
    b.box(width - 0.38, 0.09, depth - 0.19, 0x868d87, cx, 0, cz + 0.095);
    b.box(width - 0.4, g.h, 0.2, plaster, cx, 0, g.z0 + 0.1);
    walls.push({ x0: g.x0, x1: g.x1, z0: g.z0, z1: g.z0 + 0.2 });
    for (const side of [-1, 1]) {
      const edge = cx + side * (width / 2 - 0.1);
      b.box(0.2, g.h, depth - 0.125, plaster, edge, 0, cz - 0.0625);
      walls.push({ x0: edge - 0.1, x1: edge + 0.1, z0: g.z0, z1: g.z1 });
      const jamb = (width - opening) / 2;
      const x = cx + (side * (opening + jamb)) / 2;
      b.box(jamb + 0.024, g.h, 0.25, limestone, x + side * 0.012, 0, g.z1);
      walls.push({ x0: x - jamb / 2, x1: x + jamb / 2, z0: g.z1 - 0.13, z1: g.z1 + 0.13 });
      b.box(0.07, 2.4, 0.12, bronze, cx + side * (opening / 2 + 0.02), 0, front + 0.06);
      b.box(0.065, 0.1, 2.4, bronze, cx + side * (opening / 2 + 0.02), 2.4, front - 1.18);
      b.box(0.075, 0.012, 4.4, 0xd9d5ac, cx + side * 1.15, 0.095, cz);
    }
    b.box(opening, 0.38, 0.25, plaster, cx, g.h - 0.38, g.z1);
    b.box(width + 0.26, 0.09, 0.14, 0xf2efe4, cx, g.h - 0.02, g.z1 + 0.14);
    // Bench and pegboard sit against the rear wall, beyond the parked car.
    b.box(2.45, 0.67, 0.4, 0x526a63, cx, 0, g.z0 + 0.43);
    b.box(2.55, 0.09, 0.52, cedar, cx, 0.67, g.z0 + 0.46);
    b.box(2.2, 0.87, 0.055, 0xa49d86, cx, 1.03, g.z0 + 0.23);
    for (let i = 0; i < 5; i++) {
      b.box(0.06, 0.32, 0.07, 0x576363, cx - 0.74 + i * 0.34, 1.29, g.z0 + 0.28);
      b.box(0.12, 0.08, 0.09, i % 2 ? cedar : bronze, cx - 0.74 + i * 0.34, 1.26, g.z0 + 0.29);
    }
    const drive = HOME.driveway;
    const run = -drive.back;
    // Where the street lies lower than the plot, the drive slopes down to it between two low walls.
    const paved = dip ? new Builder() : b, set = dip ? -drive.back : 0;
    paved.box(drive.x1 - drive.x0, 0.034, run, 0x85877d, (drive.x0 + drive.x1) / 2, 0.04, drive.back / 2 + set);
    for (let col = 0; col < 5; col++)
      for (let row = 0; row < 4; row++) {
        const w = (drive.x1 - drive.x0) / 5,
          d = run / 4;
        paved.box(
          w - 0.035,
          0.024,
          d - 0.035,
          (row + col) % 3 ? limestone : 0xd2cec1,
          drive.x0 + (col + 0.5) * w,
          0.077,
          drive.back + (row + 0.5) * d + set,
        );
      }
    if (dip) { const slope = paved.mesh(); slope.name = 'Sloping drive'; slope.position.z = drive.back; slope.rotation.x = Math.atan2(dip, run); group.add(slope); }
    b.box(opening, 0.09, drive.back - g.z1, 0xb7b5a9, cx, 0.005, (g.z1 + drive.back) / 2);
    group.add(b.mesh());
    const roof = new Builder();
    roof.box(width + 0.3, 0.2, depth + 0.3, 0x596766, cx, g.h, cz);
    this.roof = roof.mesh();
    this.roof.name = 'Garage cutaway roof';
    group.add(this.roof);
    for (let i = 0; i < leafCount; i++) {
      const slat = new Builder();
      slat.box(
        opening - 0.04,
        panelHeight - 0.012,
        0.085,
        i % 3 === 0 ? 0x9f7857 : cedar,
        0,
        -panelHeight / 2,
        0,
        { r: 0.015 },
      );
      if (i === 5)
        for (const x of [-1.07, 0, 1.07]) slat.box(0.73, 0.115, 0.023, 0x536b6b, x, -0.02, 0.05, { r: 0.016 });
      if (i === 0) slat.box(0.46, 0.036, 0.06, bronze, 0, 0.01, 0.06);
      const panel = slat.mesh();
      panel.name = 'Garage shutter section';
      group.add(panel);
      this.panels.push(panel);
    }
    this.placePanels();
    walls.push(this.barrier);
    const lamps = new NightBuilder();
    lamps.fixture(cx, 2.36, g.z0 + 0.32, 0.4, 0xffdfae, 4, 0.48);
    lamps.fixture(g.x1 - 0.25, 2.05, front + 0.16, 0.32, 0xffdbac, 3, 0.45);
    group.add(lamps.build());
  }

  get revealed() {
    return !this.roof.visible;
  }

  nearby(p: { x: number; y: number; z: number }) {
    return (
      Math.abs(p.y) < 1.5 && Math.abs(p.x - cx) < opening / 2 + 0.75 && p.z > g.z0 - 0.15 && p.z < front + 3.05
    );
  }

  update(dt: number, open: boolean, reveal: boolean) {
    const viewChanged = this.roof.visible === reveal;
    this.roof.visible = !reveal;
    const target = open ? leafCount * panelHeight + 0.16 : 0;
    if (this.lift !== target) {
      this.lift = THREE.MathUtils.lerp(this.lift, target, 1 - Math.exp(-5 * dt));
      if (Math.abs(this.lift - target) < 0.003) this.lift = target;
      this.placePanels();
    } else if (viewChanged) this.placePanels();
    const blocked = this.lift < 1.75;
    if (blocked === this.blocked) return false;
    this.blocked = blocked;
    if (blocked) this.walls.push(this.barrier);
    else this.walls.splice(this.walls.indexOf(this.barrier), 1);
    return true;
  }

  private placePanels() {
    // The vertical track bends overhead. Sections keep their full size as they roll in.
    for (const [i, panel] of this.panels.entries()) {
      const travel = this.lift + (i + 0.5) * panelHeight;
      const bend = Math.max(0, travel - 2.1);
      const angle = Math.min(Math.PI / 2, bend / 0.36);
      // Sections parked under the roof share its cutaway when the driver steps inside.
      panel.visible = this.roof.visible || angle < Math.PI / 2;
      panel.rotation.x = -angle;
      panel.position.set(
        cx,
        Math.min(travel, 2.1) + 0.36 * Math.sin(angle) + 0.05,
        front - 0.36 * (1 - Math.cos(angle)) - Math.max(0, bend - (0.36 * Math.PI) / 2),
      );
    }
  }
}

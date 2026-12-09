import { CanvasTexture, Group, Mesh, MeshLambertMaterial, PlaneGeometry, SRGBColorSpace } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Builder } from './builder';
import type { NightBuilder } from './night';
import { windowGlass } from './shop-windows';

interface Stop {
  name: string;
  roof: number;
}

export const airportShuttle: Stop = { name: 'Airport Shuttle', roof: 0x9ba9af };
export const streetStops = new Map<number, Stop>([
  [-11, { name: 'Maple West', roof: 0x527d70 }],
  [61, { name: 'Golden Crumb', roof: 0x527d70 }],
  [133, { name: 'Commercial Street', roof: 0x567482 }],
  [205, { name: 'Downtown', roof: 0x485f78 }],
  [277, { name: 'Beachfront', roof: 0x74a8aa }],
  [493, { name: 'Skyline International', roof: 0x566a77 }],
]);
const route = [...streetStops.values(), airportShuttle];
const ink = '#233d43', paper = '#fff2d4', amber = '#ffc45e';

const flagHeight = (stop: Stop) => stop === airportShuttle ? 2.96 : 2.63;

// The map, canopy name and two faces of the bus flag share one small printed sheet.
function printedSigns(stop: Stop) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const p = c.getContext('2d')!;
  p.fillStyle = paper; p.fillRect(0, 0, c.width, c.height);
  p.fillStyle = ink; p.fillRect(0, 0, 176, 49);
  p.fillStyle = paper; p.font = 'bold 14px sans-serif';
  p.fillText('EMPIRE STREET', 13, 21);
  p.font = '12px sans-serif'; p.fillText('Route map', 13, 38);
  p.strokeStyle = '#498479'; p.lineWidth = 5;
  p.beginPath(); p.moveTo(22, 67); p.lineTo(22, 223); p.stroke();
  for (const [i, station] of route.entries()) {
    const y = 67 + i * 26, selected = station === stop;
    p.beginPath(); p.arc(22, y, selected ? 7 : 4, 0, Math.PI * 2);
    p.fillStyle = selected ? amber : paper; p.fill();
    p.strokeStyle = ink; p.lineWidth = 2; p.stroke();
    p.fillStyle = ink; p.font = (selected ? 'bold ' : '') + '13px sans-serif';
    p.fillText(station.name, 36, y + 4, 132);
  }
  p.fillStyle = ink; p.fillRect(180, 0, 332, 52);
  p.font = 'bold 32px sans-serif';
  const nameWidth = Math.min(298, p.measureText(stop.name).width);
  const labelX = 346 - (nameWidth + 15) / 2;
  p.fillStyle = amber; p.fillRect(labelX, 11, 5, 30);
  p.fillStyle = paper; p.fillText(stop.name, labelX + 15, 36, 298);
  // A head-on bus pictogram, broad enough to recognise from overhead.
  p.fillStyle = ink; p.fillRect(184, 64, 80, 80);
  p.fillStyle = paper;
  p.fill(new Path2D('M209 76H239Q247 76 247 84V116Q247 124 239 124H209Q201 124 201 116V84Q201 76 209 76Z'));
  p.fillRect(204, 119, 7, 11); p.fillRect(237, 119, 7, 11);
  p.fillStyle = ink; p.fillRect(206, 84, 36, 17);
  for (const x of [209, 239]) { p.beginPath(); p.arc(x, 115, 3, 0, 2 * Math.PI); p.fill(); }

  const parts: PlaneGeometry[] = [];
  function print(width: number, height: number, x: number, y: number, z: number,
    rect: [number, number, number, number], rear = false) {
    const g = new PlaneGeometry(width, height), uv = g.getAttribute('uv');
    const [left, top, w, h] = rect;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (left + uv.getX(i) * w) / c.width, 1 - (top + (1 - uv.getY(i)) * h) / c.height);
    }
    if (rear) g.rotateY(Math.PI);
    parts.push(g.translate(x, y, z));
  }
  const map: [number, number, number, number] = [2, 2, 171, 250];
  const header: [number, number, number, number] = [182, 2, 328, 48];
  const flag: [number, number, number, number] = [186, 66, 76, 76];
  for (const rear of [false, true]) {
    print(0.75, 1.10, -1.08, 1.30, rear ? -0.373 : -0.243, map, rear);
    print(1.86, 0.27, 0, 2.20, rear ? -0.485 : 0.681, header, rear);
    print(0.45, 0.45, -2.12, flagHeight(stop), rear ? -0.006 : 0.086, flag, rear);
  }
  const geometry = mergeGeometries(parts)!;
  for (const part of parts) part.dispose();
  const texture = new CanvasTexture(c);
  texture.colorSpace = SRGBColorSpace;
  const material = new MeshLambertMaterial({ map: texture, emissiveMap: texture, emissive: 0xffe4be, emissiveIntensity: 0.24 });
  material.userData.ownTexture = true;
  const mesh = new Mesh(geometry, material);
  mesh.name = 'transit-signs';
  return mesh;
}

function canopy(b: Builder, stop: Stop, frame: number) {
  if (stop === airportShuttle) {
    // Two tapered wings meet at the centre spine. The amber seam picks out the lift at each tip.
    for (const side of [-1, 1]) {
      const deck: [number, number][] = [[0, -0.56], [side * 1.96, -0.44], [side * 2.01, 0.74], [0, 0.67]];
      b.slab(deck, 0.09, stop.roof, 0, 2.44, 0, { rz: side * 0.12 });
      const trim: [number, number][] = [[0, 0.659], [side * 2.01, 0.729], [side * 2.01, 0.752], [0, 0.682]];
      b.slab(trim, 0.052, 0xd79a42, 0, 2.449, 0, { rz: side * 0.12 });
    }
  } else {
    // A shallow barrel vault with a rolled edge and four standing seams.
    const top: [number, number][] = [[-0.53, 2.39], [-0.29, 2.49], [0.10, 2.55], [0.42, 2.51], [0.72, 2.40]];
    const roof = [...top, ...top.slice().reverse().map(([z, y]): [number, number] => [z, y - 0.075])];
    b.fin(roof, 3.74, stop.roof, 0, 0, 0, { ry: -Math.PI / 2 });
    const seam: [number, number][] = roof.map(([z, y]) => [z * 1.016, y]);
    for (const x of [-1.84, -0.63, 0.63, 1.84]) {
      b.fin(seam, 0.035, frame, x, 0.021, 0, { ry: -Math.PI / 2 });
    }
  }
  for (const z of [-0.45, 0.646]) {
    b.box(3.66, 0.12, 0.064, frame, 0, 2.285, z);
    b.box(1.90, 0.29, 0.06, frame, 0, 2.055, z);
  }
}

export function busShelter(b: Builder, glow: Builder, night: NightBuilder, stop: Stop, x: number, y: number, z: number, yaw: number) {
  const frame = stop === airportShuttle ? 0x596777 : 0x375551;
  b.push(x, y, z, yaw);
  for (const dx of [-1.74, 0, 1.74]) {
    b.box(0.17, 0.055, 0.17, 0x657573, dx, 0, -0.32);
    const bearing = stop === airportShuttle ? 2.46 + Math.abs(dx) * 0.12 : 2.40;
    b.box(0.078, bearing - 0.055, 0.078, frame, dx, 0.055, -0.32);
    b.fin([[-0.47, 2.20], [-0.47, bearing], [0.67, bearing], [0.67, 2.32], [-0.23, 2.26]], 0.062, frame, dx, 0, 0, { ry: -Math.PI / 2 });
  }
  canopy(b, stop, frame);
  const glass = new Builder();
  for (const dx of [-0.87, 0.87]) {
    glass.custom(new PlaneGeometry(1.66, 1.82), 0xafcdca, dx, 1.26, -0.32);
    b.box(1.68, 0.036, 0.046, frame, dx, 0.34, -0.32);
    for (let i = 0; i < 7; i++) b.box(0.084, 0.031, 0.018, 0xe5dfc9, dx - 0.66 + 0.22 * i, 1.04, -0.319);
  }
  glass.custom(new PlaneGeometry(0.49, 1.82), 0xafcdca, 1.74, 1.26, -0.042, { ry: Math.PI / 2 });
  b.box(0.04, 1.85, 0.04, frame, 1.74, 0.34, 0.20);
  b.box(0.79, 1.14, 0.122, frame, -1.08, 0.73, -0.308);
  // Keep the seats and the signpost behind the far pavement's walking lanes.
  for (const dx of [-0.34, 1.21]) {
    b.box(0.13, 0.44, 0.3, frame, dx, 0, -0.04);
    b.box(0.18, 0.04, 0.36, frame, dx, 0.002, -0.04);
    b.box(0.055, 0.47, 0.055, frame, dx, 0.46, -0.20, { rx: -0.12 });
    b.box(0.05, 0.19, 0.05, frame, dx, 0.49, 0.09);
    b.box(0.055, 0.045, 0.33, frame, dx, 0.67, -0.045);
  }
  for (let i = 0; i < 4; i++) b.box(2.06, 0.055, 0.084, i % 2 ? 0xb87f57 : 0xd29869, 0.44, 0.44, -0.19 + i * 0.104);
  for (const h of [0.70, 0.84]) b.box(2.06, 0.104, 0.044, 0xbc865d, 0.44, h, -0.16 - (h - 0.70) * 0.12, { rx: -0.12 });
  b.cyl(0.039, 0.049, flagHeight(stop) - 0.04, frame, -2.12, 0, 0.04, { seg: 8 });
  b.box(0.51, 0.51, 0.082, 0xe6b159, -2.12, flagHeight(stop) - 0.255, 0.04, { r: 0.035 });
  b.pop();
  glow.push(x, y, z, yaw);
  for (const dx of [-1.35, 1.35]) glow.box(0.62, 0.032, 0.052, 0xffe5b4, dx, 2.279, 0.664);
  glow.pop();
  night.pool(x, z + Math.cos(yaw) * 0.22, 1.55, 0xffd8a0, { sx: 1.18, sz: 0.57, strength: 0.33, y: y + 0.027 });

  const group = new Group();
  group.name = 'bus-stop-' + stop.name;
  group.position.set(x, y, z); group.rotation.y = yaw;
  group.add(glass.mesh(windowGlass, false), printedSigns(stop));
  return group;
}

import * as THREE from 'three';
import { SKYLINE } from '../config/airfield';
import { Builder } from '../gfx/builder';
import { staffLook, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import { signMesh } from '../gfx/labels';
import type { Player } from './actors';

type Post = typeof SKYLINE.visitorSecurity;
type Signal = 'Ready' | 'Checking' | 'Cleared';
const navy = 0x344a59,
  silver = 0xb0babc,
  offWhite = 0xe7e6dc,
  rubber = 0x343b3e,
  brass = 0xc7a466;
function uniform(seed: number, shirt: number): Look {
  return {
    ...staffLook({ shirt, pants: 0x454d3e, hat: 'cap', hatColor: 0x465440 }, seed),
    attire: 'security',
    apron: 0,
    sleeves: true,
    shoes: 0x3b352f,
  };
}

export class AirportSecurity {
  readonly group = new THREE.Group();
  state: Signal = 'Ready';
  private interiorSigns = new Map<Signal, THREE.Object3D>();
  private signal = new THREE.MeshBasicMaterial({ color: 0xafd5df });
  private tray: THREE.Mesh;
  private pass: THREE.Mesh;
  private inspector: Look;
  private beltOfficer: Look;
  private palm = new THREE.Vector3();
  private pose: Pose = { sitting: false, carrying: false, phase: 0, hop: 0, stride: 0 };
  private entries = new Map<Player, number>();
  private wasScanning = false;
  private clearTime = 0;
  private bagTravel = 0;
  private playerElapsed = Infinity;
  constructor(
    private at: Post,
    terminal: boolean,
  ) {
    this.inspector = uniform(terminal ? 2 : 4, 0x788363);
    this.inspector.hat = 'beret';
    this.beltOfficer = uniform(terminal ? 11 : 6, 0x667357);
    this.group.position.set(at.x, 0, at.z);
    this.group.rotation.y = at.yaw;
    const b = new Builder(),
      lens = new Builder();
    for (const s of [-1, 1]) {
      const x = s * 0.98;
      b.box(0.26, 0.095, 0.85, navy, x, 0.055, 0, { r: 0.05 });
      b.box(0.18, 2.22, 0.5, silver, x, 0.145, 0, { r: 0.045 });
      b.box(0.055, 1.88, 0.375, offWhite, x - s * 0.089, 0.27, 0, { r: 0.02 });
      lens.box(0.053, 0.37, 0.055, 0xffffff, x, 1.83, 0.266, { r: 0.014 });
    }
    b.box(2.2, 0.39, 0.51, navy, 0, 2.27, 0, { r: 0.06 });
    for (const s of [-1, 1]) {
      const label = signMesh('SECURITY', '#263a46', '#fff2d4', 1.98, 0.355);
      label.position.set(0, 2.47, s * 0.299);
      label.rotation.order = 'YXZ';
      label.rotation.x = -0.16;
      label.rotation.y = s < 0 ? Math.PI : 0;
      this.group.add(label);
    }
    for (let i = 0; i < 3; i++)
      for (const side of [-1, 1])
        b.box(0.055, 0.009, 0.26, brass, side * 0.07, 0.063, 1.14 - i * 0.46, { ry: side * -0.55 });
    // The belt is open at both ends so the tray actually passes through the inspection hood.
    for (const x of [-1.98, -1.33]) for (const z of [-0.93, 0.98]) b.box(0.09, 0.59, 0.12, navy, x, 0.048, z);
    b.box(0.88, 0.16, 2.65, silver, -1.65, 0.55, 0.02, { r: 0.055 });
    b.box(0.71, 0.035, 2.54, rubber, -1.65, 0.711, 0.02);
    for (let i = 0; i < 14; i++) b.box(0.69, 0.016, 0.026, 0x647072, -1.65, 0.748, -1.16 + i * 0.18);
    for (const x of [-2.09, -1.21]) b.box(0.14, 0.73, 0.81, offWhite, x, 0.72, -0.04, { r: 0.035 });
    b.box(1.02, 0.15, 0.86, navy, -1.65, 1.38, -0.04, { r: 0.04 });
    const monitor = signMesh('BAG SCAN', '#253b43', '#abdfc9', 0.49, 0.17);
    monitor.position.set(-1.64, 1.46, 0.398);
    this.group.add(monitor);
    const suitcase = new Builder();
    suitcase.box(0.62, 0.057, 0.68, 0x637985, 0, 0, 0, { r: 0.035 });
    suitcase.box(0.44, 0.29, 0.4, terminal ? 0xbb7d55 : 0x558d92, 0, 0.056, 0.02, { r: 0.06 });
    suitcase.box(0.045, 0.29, 0.41, 0xddc28e, 0.055, 0.059, 0.02, { r: 0.014 });
    suitcase.box(0.13, 0.044, 0.06, rubber, -0.046, 0.345, 0.02, { r: 0.015 });
    this.tray = suitcase.mesh();
    this.group.add(this.tray);
    // The pass reader faces the soldier. Its small passenger-facing sign follows the live check.
    b.box(0.53, 0.9, 0.46, navy, 1.32, 0.049, 0.59, { r: 0.04 });
    b.box(0.61, 0.079, 0.55, silver, 1.32, 0.94, 0.59, { r: 0.034 });
    b.box(0.29, 0.045, 0.23, rubber, 1.3, 1.02, 0.61, { rx: -0.12, r: 0.022 });
    b.box(0.88, 0.27, 0.11, navy, 1.33, 1.07, 0.77, { r: 0.035 });
    for (const [state, bg, fg] of [
      ['Ready', '#304a53', '#d8e9e8'],
      ['Checking', '#564633', '#ffdaa0'],
      ['Cleared', '#275143', '#c9f4d7'],
    ] as const) {
      const sign = signMesh(state.toUpperCase(), bg, fg, 0.78, 0.195);
      sign.position.set(1.33, 1.205, 0.83);
      sign.visible = state === 'Ready';
      this.interiorSigns.set(state, sign);
      this.group.add(sign);
    }
    const card = new Builder();
    card.box(0.17, 0.02, 0.105, offWhite, 0, 0, 0, { r: 0.01 });
    card.box(0.04, 0.004, 0.094, brass, -0.048, 0.021, 0);
    this.pass = card.mesh();
    this.group.add(this.pass);
    this.group.add(b.mesh(), lens.mesh(this.signal, false));
    this.tray.visible = this.pass.visible = false;
  }

  private observe(p: Player) {
    const dx = p.x - this.at.x,
      dz = p.z - this.at.z;
    const side = dx * Math.cos(this.at.yaw) - dz * Math.sin(this.at.yaw);
    const along = dz * Math.cos(this.at.yaw) + dx * Math.sin(this.at.yaw);
    const eligible = !p.unavailable && !p.cycling && Math.abs(p.y) < 0.65;
    if (eligible && Math.abs(side) < 0.77 && Math.abs(along) < 0.89 && !this.entries.has(p)) {
      this.entries.set(p, 0);
      this.playerElapsed = 0;
    } else if (!eligible || Math.abs(side) > 1.12 || Math.abs(along) > 1.24) {
      // Preserve a short check when a visitor walks through without stopping.
      if ((this.entries.get(p) ?? 0) >= SKYLINE.checkSeconds) this.entries.delete(p);
    }
  }

  update(dt: number, player: Player, friends: Player[], passenger?: number) {
    this.playerElapsed += dt;
    let clearedPlayer = false;
    for (const [p, t] of this.entries) {
      if (p !== player && !friends.includes(p)) this.entries.delete(p);
      else {
        this.entries.set(p, t + dt);
        if (p === player && t < SKYLINE.checkSeconds && t + dt >= SKYLINE.checkSeconds)
          clearedPlayer = Math.hypot(p.x - this.at.x, p.z - this.at.z) < 9;
      }
    }
    this.observe(player);
    for (const friend of friends) this.observe(friend);
    const progress = passenger ?? this.playerElapsed / SKYLINE.checkSeconds;
    const scanning = progress < 1;
    if (!scanning && this.wasScanning) this.clearTime = 1.55;
    else this.clearTime = Math.max(0, this.clearTime - dt);
    this.wasScanning = scanning;
    this.bagTravel = scanning ? progress : 1;
    const next = scanning ? 'Checking' : this.clearTime > 0 ? 'Cleared' : 'Ready';
    if (next !== this.state) {
      this.state = next;
      this.signal.color.setHex(next === 'Checking' ? 0xffc474 : next === 'Cleared' ? 0x75dfae : 0xb0d5dc);
      for (const [status, sign] of this.interiorSigns) sign.visible = status === next;
    }
    this.tray.visible = next !== 'Ready';
    this.tray.position.set(-1.65, 0.77, 1.0 - 2.02 * this.bagTravel);
    this.pass.visible = scanning;
    return clearedPlayer;
  }

  draw(chars: CharacterRenderer, t: number) {
    const a = this.at,
      pose = this.pose,
      cs = Math.cos(a.yaw),
      sn = Math.sin(a.yaw);
    const scan = this.state === 'Checking';
    pose.phase = t * 3.4;
    pose.gesture = scan ? 'inspect' : undefined;
    pose.wave = this.state === 'Cleared' ? -1 : undefined;
    // The inspector stands beside the reader, facing the visitor instead of obstructing the arch.
    chars.draw(
      a.x + cs * 1.24 + sn * 1.21,
      0.05,
      a.z - sn * 1.24 + cs * 1.21,
      a.yaw - 2.42,
      this.inspector,
      pose,
      this.palm,
    );
    if (this.pass.visible) {
      const dx = this.palm.x - a.x,
        dz = this.palm.z - a.z;
      this.pass.position.set(dx * cs - dz * sn, this.palm.y + 0.015, dx * sn + dz * cs);
      this.pass.rotation.set(0.35, -2.42, 0.15);
    }
    pose.wave = undefined;
    pose.gesture = scan ? 'inspect' : undefined;
    pose.phase = t * 3.4 + 1.45;
    chars.draw(
      a.x - 2.44 * cs + sn * 0.58,
      0.05,
      a.z + 2.44 * sn + cs * 0.58,
      a.yaw + 1.91,
      this.beltOfficer,
      pose,
    );
  }
}

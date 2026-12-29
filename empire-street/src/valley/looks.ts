// What shines and what is seen in it: once a frame, the sky, the sun and the room the player is in are
// handed to every material, so steel, glass and polished floors show the place they are really in.

import * as THREE from 'three';
import { around, Lamplight, nap } from '../gfx/finish';
import type { Stage } from '../gfx/stage';

export interface RoomLook { lamps: { x: number; y: number; z: number; k: number }[]; wall: number; floor: number }
export interface Inside { key: unknown; x: number; z: number; ry: number; hw: number; hd: number; floor: number; high: number; look?: RoomLook; toWorld: (p: { x: number; z: number }) => { x: number; z: number } }
const tint = new THREE.Color();

export class Looks {
  private lamplight = new Lamplight(); private key: unknown; private storey = -1; private lamps: RoomLook['lamps'] = []; private none: RoomLook['lamps'] = [];
  constructor(private stage: Stage) { around.uNap.value = nap(); }
  update(dt: number, room: Inside | undefined, eye: { x: number; y: number; z: number }) {
    const { stage } = this, sky = stage.look, night = stage.night;
    around.uLookZenith.value.copy(sky.zenith); around.uLookRim.value.copy(sky.horizon); around.uLookSky.value = sky.clouds;
    around.uLookEarth.value.copy(stage.hemiGround).multiplyScalar(0.2 * stage.hemiPower * (1 - 0.45 * night));
    const s = sky.sunDir, up = THREE.MathUtils.smoothstep(s.y, -0.05, 0.12) * (1 - sky.cover * 0.9); around.uLookSun.value.set(s.x, s.y, s.z, up);
    around.uLookGlow.value.copy(stage.sunColor); around.uLookAir.value.set(sky.wind, sky.cover, 1 - 0.86 * night, night);
    if (!room) { around.uRoomBox.value.set(0, 0, 0, 0); this.key = undefined; this.lamplight.update(dt, eye.x, eye.y, eye.z, 0); return; }
    around.uRoomAt.value.set(room.x, room.z, Math.cos(room.ry), Math.sin(room.ry)); around.uRoomBox.value.set(room.hw, room.hd, room.floor, room.high);
    const { look } = room, storey = Math.round(room.floor * 10); around.uRoomWall.value.set(look?.wall ?? 0xd8c7a6).multiplyScalar(0.62); around.uRoomFloor.value.set(look?.floor ?? 0x7a5638);
    around.uRoomLit.value.setRGB(1, 0.95, 0.87).multiplyScalar(0.74 - 0.22 * night); around.uRoomDay.value.copy(sky.horizon).lerp(tint.set(0xffffff), 0.35 * (1 - night)).multiplyScalar(1.15 - 0.85 * night);
    if (this.key !== room.key || this.storey !== storey) {
      this.key = room.key; this.storey = storey;
      this.lamps = look ? look.lamps.map(l => { const p = room.toWorld(l); return { x: p.x, y: room.floor + l.y, z: p.z, k: l.k }; }) : this.none;
    }
    this.lamplight.set(this.lamps); this.lamplight.update(dt, eye.x, room.floor, eye.z, stage.power * (1.15 + 0.6 * night));
  }
}

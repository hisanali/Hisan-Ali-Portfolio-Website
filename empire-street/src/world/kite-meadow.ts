import * as THREE from 'three';
import {
  atKiteCart,
  KITE_CART,
  kiteStyles,
  nextKite,
  onKiteLawn,
  REEL_IN_MS,
  type BorrowedKite,
} from '../config/kites';
import type { Game } from '../core/game';
import { bus } from '../core/state';
import { PLAYER_LOOK, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import { kiteMeadowModel } from '../gfx/kite-meadow';
import type { Player } from './actors';

const keeper: Look = {
  ...PLAYER_LOOK,
  shirt: 0xe5b47d,
  apron: 0x46746c,
  pants: 0x50646a,
  skin: 0xad7a59,
  hairStyle: 3,
  hat: 'none',
  bag: 0,
};
const child: Look = {
  ...PLAYER_LOOK,
  shirt: 0xefad58,
  pants: 0x557a84,
  shorts: true,
  skin: 0xa87c62,
  hairStyle: 4,
  scale: 0.7,
  hat: 'none',
  bag: 0,
};
const poses: Pose = { phase: 0, stride: 0, sitting: false, carrying: false, hop: 0 };

export class KiteMeadow {
  private button = document.createElement('button');
  private model?: ReturnType<typeof kiteMeadowModel>;
  private childHand = new THREE.Vector3();
  private childDetour = 0;
  private pending = false;
  constructor(
    private game: Game,
    layer: HTMLElement,
  ) {
    this.button.type = 'button';
    this.button.className = 'bike-hop-off';
    this.button.hidden = true;
    this.button.onclick = () => this.act(this.game.player.kite ? 'return' : 'borrow');
    layer.append(this.button);
  }
  get available() {
    return !this.game.room || this.game.room.kitesAvailable;
  }
  private canHold(p: Player) {
    return !p.unavailable && !p.cycling && !p.sitting && !p.stack.count && onKiteLawn(p);
  }
  private act(action: 'borrow' | 'return') {
    const { player, room } = this.game;
    if (this.pending || !this.available) return;
    if (action === 'borrow' && (!atKiteCart(player) || !this.canHold(player))) return;
    if (room) {
      this.pending = true;
      room.kiteAction(action);
    } else {
      const style = action === 'borrow' && nextKite([], player.x);
      this.receive(player, style ? { style, launched: Date.now() } : undefined);
    }
  }
  receive(actor: Player, kite?: BorrowedKite, note?: string) {
    const borrowed = !actor.kite && !!kite;
    if (kite) actor.kiteLanding = undefined;
    else if (actor.kite && this.canHold(actor))
      actor.kiteLanding = { kite: actor.kite, until: Date.now() + REEL_IN_MS };
    actor.kite = kite;
    if (actor !== this.game.player) return;
    this.pending = false;
    if (note) bus.emit('toast', { text: note, kind: 'blue' });
    if (kite && borrowed) {
      actor.bikeSelected = false;
      bus.emit('toast', { text: 'Walk across the grass to lift your kite.', kind: 'blue' });
    }
  }
  draw(chars: CharacterRenderer, dt: number) {
    const { player, room, input } = this.game;
    if (player.kite && !this.canHold(player)) this.act('return');
    const visible =
      this.available && Math.abs(player.x - (KITE_CART.x + 5)) < 43 && Math.abs(player.z - KITE_CART.z) < 33;
    if (this.model) this.model.group.visible = visible;
    const byCart = visible && atKiteCart(player) && this.canHold(player);
    this.button.hidden = !visible || !input.enabled || !(byCart || player.kite);
    if (!visible) return;
    if (!this.model) {
      this.model = kiteMeadowModel();
      this.game.stage.scene.add(this.model.group);
    }
    const actors = [player, ...(room?.friends ?? [])],
      m = this.model,
      now = Date.now(),
      t = now / 1000;
    if (!this.button.hidden) {
      const spare = nextKite(
        actors.map((p) => p.kite),
        player.x,
      );
      const label = player.kite
        ? 'Reel in kite'
        : spare === 'teal'
          ? 'Fly teal swallow'
          : spare === 'coral'
            ? 'Fly coral diamond'
            : 'Both kites are out';
      if (this.button.textContent !== label) this.button.textContent = label;
      this.button.disabled = this.pending || (!player.kite && !spare);
    }
    for (const style of kiteStyles) {
      const owner =
        actors.find((p) => p.kite?.style === style) ?? actors.find((p) => p.kiteLanding?.kite.style === style);
      const kite = owner?.kite ?? owner?.kiteLanding?.kite;
      m.standing[style].visible = !owner;
      if (owner?.kiteHand && kite && this.canHold(owner)) {
        const lineOut = owner.kiteLanding
          ? THREE.MathUtils.smoothstep(owner.kiteLanding.until - now, 0, REEL_IN_MS)
          : 1;
        m.flights[style].fly(owner.kiteHand, owner.stride, kite.launched, now, dt, lineOut);
      } else m.flights[style].group.visible = false;
    }
    m.sock.rotation.set(
      0.08 * Math.sin(t * 2.3),
      0.52 + 0.23 * Math.sin(t * 0.66),
      -0.21 + 0.09 * Math.sin(t * 1.31),
    );
    m.lanternGlass.emissiveIntensity = 0.08 + 0.95 * this.game.stage.night;
    const { x, z } = KITE_CART,
      a = t * 0.3;
    poses.phase = t * 2.0;
    poses.stride = 0;
    poses.reach = 0.26 + 0.15 * Math.sin(t * 1.55);
    chars.draw(x - 0.28, -0.12, z - 1.02, 0.16, keeper, poses);
    const outwardX = Math.sin(a),
      outwardZ = Math.cos(a);
    let cx = x + 6.0 + 2.32 * outwardX,
      cz = z + 5.4 + 1.55 * outwardZ,
      detour = 0;
    for (const p of actors) {
      const dx = p.x - cx,
        dz = p.z - cz,
        across = dx * outwardX + dz * outwardZ,
        ahead = dx * outwardZ - dz * outwardX;
      if (Math.abs(across) < 1.25)
        detour = Math.max(detour, (1.05 + across) * (1 - THREE.MathUtils.smoothstep(Math.abs(ahead), 0.55, 2.4)));
    }
    this.childDetour = THREE.MathUtils.damp(this.childDetour, detour, 6, dt);
    cx += outwardX * this.childDetour;
    cz += outwardZ * this.childDetour;
    poses.stride = 0.69;
    poses.phase = t * 6.6;
    poses.reach = 0.77;
    chars.draw(cx, -0.13, cz, Math.atan2(2.32 * Math.cos(a), -1.55 * Math.sin(a)), child, poses, this.childHand);
    m.flights.marigold.fly(this.childHand, 0.6, 0, now, dt);
  }
}

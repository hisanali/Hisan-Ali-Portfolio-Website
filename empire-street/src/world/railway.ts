import type { Game } from '../core/game';
import { bus } from '../core/state';
import {
  RAIL,
  advanceRailway,
  atPlatform,
  coachOffsets,
  distanceAt,
  freshRailway,
  guestSeats,
  platform,
  railAction,
  railExit,
  railPath,
  railSeat,
  seatOnTrack,
  validRailway,
  type RailAction,
  type RailwayState,
} from '../config/railway';
import { buildRailway } from '../gfx/garden-railway';
import { PLAYER_LOOK, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import { RailwayPanel } from '../ui/railway';
import { blocksMove, type Body } from './vehicle-contact';
import type { Player } from './actors';

const ground = -0.14;
const family = [
  [0xa56b5c, 0xc18464, 0.88, 4],
  [0xe4af56, 0xc78c64, 0.61, 1],
  [0x7f9dba, 0xab7352, 0.91, 3],
  [0xdd946f, 0xb37c58, 0.65, 2],
];
const travelers: Look[] = family.map(([shirt, skin, scale, hairStyle]) => ({
  ...PLAYER_LOOK,
  shirt,
  skin,
  scale,
  hairStyle,
  bag: 0,
  pants: 0x505968,
}));
const crew: Look = {
  ...PLAYER_LOOK,
  shirt: 0x587873,
  skin: 0xaf7a52,
  hat: 'cap',
  hatColor: 0x243837,
  bag: 0,
  scale: 0.83,
};
const queue = [
  [-3.3, 0.32],
  [-2.73, 0.51],
  [0.45, 0.04],
  [1.06, -0.09],
];
const pose: Pose = { phase: 0, stride: 0, carrying: false, sitting: false, hop: 0, lap: true };

export class GardenRailway {
  state = freshRailway();
  private serverTime?: { now: number; local: number };
  private model?: ReturnType<typeof buildRailway>;
  private modelExtended = false;
  private panel: RailwayPanel;
  private panelRevision = -1;
  private panelPlatform = false;
  private positions = coachOffsets.map((d) => railPath(RAIL.home - d, false));
  private active = false;
  private soloStamp = 0;
  constructor(
    private game: Game,
    layer: HTMLElement,
  ) {
    this.panel = new RailwayPanel(
      layer,
      () => {
        if (!this.game.input.enabled) return;
        this.game.input.enabled = false;
        this.panel.show();
        this.refresh();
      },
      () => {
        this.game.input.enabled = true;
      },
      (a) => this.act(a),
    );
    if (!game.room && validRailway(game.save.railway)) {
      this.state = structuredClone(game.save.railway);
      this.state.driver = 0;
      this.state.riders.fill(0);
      this.state.next = 0;
      advanceRailway(this.state, Date.now(), false);
      if (this.state.hired && !this.state.start) this.state.next = Date.now() + RAIL.dwell;
      game.save.railway = this.state;
    }
  }
  get available() {
    return !this.game.room || this.game.room.railwayAvailable;
  }
  private get number() {
    return this.game.room?.myNumber ?? 1;
  }
  private now() {
    return this.serverTime ? this.serverTime.now + performance.now() - this.serverTime.local : Date.now();
  }
  destination() {
    return platform(this.state.stop);
  }
  private near() {
    return atPlatform(this.game.player, this.state.stop);
  }
  private refresh() {
    this.panel.update(this.state, this.number, this.near());
    this.panelRevision = this.state.revision;
    this.panelPlatform = this.near();
  }
  receive(packet: { state: RailwayState; now: number; denied?: boolean }) {
    if (
      !validRailway(packet.state) ||
      !Number.isFinite(packet.now) ||
      (this.serverTime && packet.state.revision < this.state.revision)
    )
      return;
    if (!this.state.start && packet.state.start) this.panel.close();
    this.state = packet.state;
    this.serverTime = { now: packet.now, local: performance.now() };
    if (packet.denied)
      bus.emit('toast', { text: 'The train changed. Check the platform controls again.', kind: 'blue' });
    this.credit();
    if (this.panel.open) this.refresh();
  }
  private credit() {
    const g = this.game,
      s = this.state;
    if ((g.room && !g.room.host) || s.withdrawn <= (g.save.railwayPaid ?? 0)) return;
    const amount = s.withdrawn - (g.save.railwayPaid ?? 0);
    g.save.railwayPaid = s.withdrawn;
    g.addCash(amount, g.player.x, g.player.z, true);
    g.persist(true);
    bus.emit('change');
  }
  private soloChanged() {
    this.game.save.railway = this.state;
    this.credit();
    this.game.persist(true);
    if (this.panel.open) this.refresh();
  }
  private act(a: RailAction) {
    if (!this.available || (!this.near() && railSeat(this.state, this.number) === undefined)) return;
    if (this.game.room) {
      this.game.room.railwayAction(a, this.state.revision);
      return;
    }
    if (railAction(this.state, a, this.number, Date.now())) {
      if (a === 'depart') this.panel.close();
      this.soloChanged();
    }
  }
  private place(actor: Player, n: number) {
    const s = this.state,
      seat = railSeat(s, n);
    if (seat === undefined) {
      if (actor.trainExit) {
        Object.assign(actor, { ...railExit(s, n), sitting: false, trainExit: undefined });
      }
      return;
    }
    actor.trainExit = railExit(s, n);
    Object.assign(actor, seatOnTrack(seat, this.positions), {
      sitting: true,
      bikeSelected: false,
      cycling: false,
      stride: 0,
      vx: 0,
      vz: 0,
      hop: 0,
    });
  }
  step() {
    if (!this.available) return;
    const now = this.now(),
      s = this.state,
      p = this.game.player;
    if (!this.game.room && now >= this.soloStamp) {
      this.soloStamp = now + 100;
      if (advanceRailway(s, now, true)) {
        if (s.start) this.panel.close();
        this.soloChanged();
      }
    }
    const reach = s.extended ? RAIL.extension : 0;
    this.active = Math.abs(p.z - RAIL.z) < 43 && p.x > RAIL.x - 55 && p.x < RAIL.x + 55 + reach;
    if (
      !this.active &&
      !s.driver &&
      !s.riders.some(Boolean) &&
      !p.trainExit &&
      !this.game.room?.friends.some((f) => f.trainExit)
    )
      return;
    const dist = distanceAt(s, now);
    for (let i = 0; i < 3; i++) this.positions[i] = railPath(dist - coachOffsets[i], s.extended);
    this.place(p, this.number);
    if (this.game.room)
      for (const actor of this.game.room.friends) this.place(actor, this.game.room.numberForActor(actor));
  }
  standOnPlatform(p: Player) {
    if (!this.active || p.unavailable) return;
    for (let i = 0; i <= (this.state.extended ? 1 : 0); i++) {
      const c = platform(i),
        dx = p.x - c.x,
        dz = p.z - c.z;
      if (dx > (i ? -5.8 : -7.97) && dx < (i ? 4.2 : 4.68) && Math.abs(dz) < 1.14) {
        p.y = i ? 0.164 : 0.218;
        return;
      }
    }
  }
  blocksCar(next: Body, from?: Body) {
    if (
      !this.available ||
      Math.abs(next.z - RAIL.z) > 12 ||
      next.x < RAIL.x - 16 ||
      next.x > RAIL.x + 16 + (this.state.extended ? RAIL.extension : 0)
    )
      return false;
    // A car may back out of an old parking spot. Keep the narrow track bed clear for the next train.
    const clearance = (body: Body) => {
      const dx = Math.sin(body.rot),
        dz = Math.cos(body.rot),
        end = RAIL.half + (this.state.extended ? RAIL.extension : 0);
      let best = Infinity;
      for (const along of [-body.length, 0, body.length]) {
        const x = body.x - RAIL.x + dx * along,
          z = body.z - RAIL.z + dz * along;
        const near = Math.max(-RAIL.half, Math.min(end, x));
        best = Math.min(best, Math.abs(Math.hypot(x - near, z) - RAIL.radius));
      }
      return best - body.width;
    };
    const gap = clearance(next);
    if (gap < 0.66 && (!from || gap <= clearance(from) + 1e-6)) return true;
    return this.positions.some((p, i) =>
      blocksMove(
        next,
        { x: RAIL.x + p.x, z: RAIL.z + p.z, rot: Math.atan2(p.dx, p.dz), width: 0.57, length: i ? 1.34 : 1.52 },
        from,
      ),
    );
  }
  clearWalker(p: Player) {
    if (!this.active || p.unavailable || Math.abs(p.z - RAIL.z) > 7) return;
    for (const [i, t] of this.positions.entries()) {
      const dx = p.x - (RAIL.x + t.x),
        dz = p.z - (RAIL.z + t.z),
        along = dx * t.dx + dz * t.dz,
        across = -dx * t.dz + dz * t.dx;
      const end = (i ? 1.26 : 1.48) + 0.27,
        side = 0.83;
      if (Math.abs(along) >= end || Math.abs(across) >= side) continue;
      if (side - Math.abs(across) < end - Math.abs(along)) {
        const delta = (across < 0 ? -side : side) - across;
        p.x -= t.dz * delta;
        p.z += t.dx * delta;
      } else {
        const delta = (along < 0 ? -end : end) - along;
        p.x += t.dx * delta;
        p.z += t.dz * delta;
      }
    }
  }
  draw(chars: CharacterRenderer) {
    const g = this.game,
      s = this.state;
    const boarded = !!g.player.trainExit,
      near = this.available && (this.near() || (s.extended && atPlatform(g.player, 1 - s.stop)));
    this.panel.prompt.hidden =
      !g.input.enabled || !this.available || (!boarded && (!near || g.player.unavailable || g.player.cycling));
    const promptText = boarded ? 'Train controls' : 'Garden Railway';
    if (!this.panel.prompt.hidden && this.panel.prompt.textContent !== promptText) this.panel.prompt.textContent = promptText;
    if (this.panel.open && (this.panelRevision !== s.revision || this.panelPlatform !== this.near()))
      this.refresh();
    if (this.model) this.model.group.visible = this.active;
    if (!this.available || !this.active) return;
    if (!this.model || this.modelExtended !== s.extended) {
      this.model?.dispose();
      this.model = buildRailway(s.extended);
      g.stage.scene.add(this.model.group);
      this.modelExtended = s.extended;
    }
    const now = this.now(),
      t = now / 1000;
    this.positions.forEach((p, i) => {
      const m = this.model!.cars[i];
      m.position.set(RAIL.x + p.x, ground, RAIL.z + p.z);
      m.rotation.y = -Math.atan2(p.dz, p.dx);
    });
    const engine = this.positions[0];
    this.model.smoke.forEach((m, i) => {
      m.visible = !!s.start;
      if (!m.visible) return;
      const phase = (t / 1.85 + i / 4) % 1;
      m.position.set(
        RAIL.x + engine.x + engine.dx * (0.918 - phase * 0.8),
        ground + 1.9 + phase * 1.15,
        RAIL.z + engine.z + engine.dz * (0.918 - phase * 0.8) + 0.11 * phase,
      );
      m.scale.setScalar(0.075 + phase * 0.23);
      m.material.opacity = 0.3 * (1 - phase);
    });
    const draw = (x: number, y: number, z: number, rot: number, look: Look, sitting = false, stride = 0) => {
      pose.phase = (t * (stride ? 9 : 1.1) + look.scale * 12) % (Math.PI * 2);
      pose.sitting = sitting;
      pose.stride = stride;
      chars.draw(x, y, z, rot, look, pose);
    };
    if (s.hired && !s.driver) {
      const d = seatOnTrack(-1, this.positions);
      draw(d.x, d.y, d.z, d.rot, crew, true);
    }
    draw(RAIL.x - 5.65, ground + 0.35, RAIL.z - 6.46, 0.05, crew);
    if (s.extended) {
      const other = platform(1 - s.stop);
      draw(other.x - 1.85, 0.18, other.z + 0.22, 1.9, travelers[2]);
      draw(other.x - 1.18, 0.18, other.z + 0.39, 2.2, travelers[3]);
    }
    const station = platform(s.stop),
      booked = guestSeats(s);
    travelers.forEach((look, i) => {
      const q = queue[i],
        qx = station.x + q[0],
        qz = station.z + q[1];
      if (i < booked.length) {
        const d = seatOnTrack(booked[i], this.positions);
        const f =
          s.start || i < booked.length - 2 ? 1 : Math.max(0, Math.min(1, (now - s.boardAt - (i % 2) * 120) / 1000));
        draw(
          qx + (d.x - qx) * f,
          0.21 + (d.y - 0.21) * f,
          qz + (d.z - qz) * f,
          f < 1 ? Math.atan2(d.x - qx, d.z - qz) : d.rot,
          look,
          f >= 1,
          f < 1 ? 0.75 : 0,
        );
      } else {
        const walk = s.arrived && i < s.lastFare / RAIL.fare ? Math.max(0, 1 - (now - s.arrived) / 1500) : 0;
        draw(qx, 0.21, qz + 1.08 * walk, 0.4 + i * 0.43, look, false, walk ? 0.7 : 0);
      }
    });
  }
}

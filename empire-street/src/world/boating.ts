import * as THREE from 'three';
import type { Game } from '../core/game';
import { bus } from '../core/state';
import {
  boatAction,
  boatExit,
  boatPose,
  DOCK,
  freshBoat,
  moored,
  nearBoat,
  onDock,
  pondFraction,
  POND,
  shoreScale,
  STROKE_MS,
  strokePull,
  type BoatAction,
  type BoatState,
} from '../config/boating';
import { boatHeight, landingModel } from '../gfx/lily-landing';
import { PLAYER_LOOK, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';
import type { Player } from './actors';
import type { Body } from './vehicle-contact';

const keeper: Look = {
  ...PLAYER_LOOK,
  shirt: 0xe0ad76,
  apron: 0x315f60,
  pants: 0x4f6666,
  hat: 'cap',
  hatColor: 0x365d65,
  skin: 0xae7c61,
  bag: 0,
};
const walker: Look = {
  ...PLAYER_LOOK,
  shirt: 0x7699a2,
  pants: 0x806a59,
  hairStyle: 4,
  bag: 0,
  hat: 'sunhat',
  hatColor: 0xd1b580,
};
const pose: Pose = { phase: 0, stride: 0, sitting: false, carrying: false, hop: 0 };
type Packet = { state: BoatState; now: number; denied?: boolean };
export class LilyLanding {
  state = freshBoat();
  private clock?: { remote: number; local: number };
  private model?: ReturnType<typeof landingModel>;
  private panel = document.createElement('div');
  private primary = document.createElement('button');
  private secondary = document.createElement('button');
  private lastAttempt = 0;
  private waiting = false;
  private neutralBeforeRow = false;
  private currentPose = { ...this.state.to };
  constructor(
    private game: Game,
    layer: HTMLElement,
  ) {
    this.panel.className = 'pond-controls';
    this.panel.hidden = true;
    this.panel.setAttribute('role', 'group');
    this.panel.setAttribute('aria-label', 'Rowboat controls');
    for (const b of [this.primary, this.secondary]) {
      b.type = 'button';
      this.panel.append(b);
    }
    this.primary.onclick = () => this.act(this.slot < 0 ? 'board' : 'row');
    this.secondary.onclick = () => this.act(moored(this.state, this.now()) ? 'leave' : 'dock');
    layer.append(this.panel);
  }
  get available() {
    return !this.game.room || this.game.room.boatingAvailable;
  }
  private get number() {
    return this.game.room?.myNumber ?? 1;
  }
  private get slot() {
    return this.state.seats.indexOf(this.number);
  }
  private now() {
    return this.clock ? this.clock.remote + performance.now() - this.clock.local : Date.now();
  }
  receive(p: Packet) {
    if (p.state.revision < this.state.revision) return;
    const was = this.slot;
    if (p.state.mode === 'return' && this.state.mode !== 'return') this.neutralBeforeRow = true;
    this.state = p.state;
    this.clock = { remote: p.now, local: performance.now() };
    this.waiting = false;
    if (this.slot >= 0 && was < 0) this.boardHint();
  }
  private boardHint() {
    this.neutralBeforeRow = true;
    bus.emit('toast', {
      kind: 'blue',
      text:
        this.state.helm === this.number
          ? 'Hold a direction to row and steer.'
          : 'Row with your friend. Either of you can dock.',
    });
  }
  private act(action: BoatAction) {
    const g = this.game,
      s = this.state,
      n = this.number,
      now = this.now();
    if (!this.available || !g.input.enabled || this.waiting) return;
    if (
      action === 'board' &&
      (!nearBoat(g.player) || g.player.unavailable || g.player.cycling || g.player.kite || g.player.stack.count)
    )
      return;
    const input = g.input,
      mag = Math.hypot(input.x, input.y);
    let heading: number | undefined;
    if (action === 'row') {
      if (now - this.lastAttempt < STROKE_MS || this.slot < 0) return;
      this.lastAttempt = now;
      if (mag > 0.18 && s.helm === n) heading = Math.atan2(input.x, -input.y) + g.stage.yaw;
    }
    if (g.room) {
      this.waiting = action !== 'row';
      g.room.boatAction(action, heading);
    } else if (boatAction(s, action, n, now, heading)) {
      if (action === 'board') this.boardHint();
      if (action === 'dock') this.neutralBeforeRow = true;
    }
  }
  private place(p: Player, n: number, now: number) {
    const slot = this.state.seats.indexOf(n);
    if (slot < 0) {
      if (p.boatExit) {
        Object.assign(p, p.boatExit);
        p.boatExit = undefined;
        p.boatSide = 0;
        p.sitting = false;
        p.vx = p.vz = 0;
      }
      return;
    }
    const { x, z, rot } = this.currentPose,
      side = slot ? 0.405 : -0.405,
      along = -0.08;
    p.boatExit ??= boatExit(slot);
    p.boatGrip ??= new THREE.Vector3();
    p.boatSide = slot ? -1 : 1;
    p.x = x + side * Math.cos(rot) + along * Math.sin(rot);
    p.z = z - side * Math.sin(rot) + along * Math.cos(rot);
    p.y = boatHeight(now) + 0.45 - 0.345 * p.look.scale;
    p.rot = rot + Math.PI;
    p.rowPull = strokePull(this.state.last[slot], now);
    p.sitting = true;
    p.bikeSelected = p.cycling = false;
    p.vx = p.vz = p.stride = p.hop = 0;
  }
  step() {
    if (!this.available) return false;
    const g = this.game,
      now = this.now(),
      friends = g.room?.friends;
    if (!this.state.helm && !g.player.boatExit && !friends?.some((p) => p.boatExit)) return false;
    this.currentPose = boatPose(this.state, now);
    this.place(g.player, this.number, now);
    if (g.room) for (const p of g.room.friends) this.place(p, g.room.numberForActor(p), now);
    if (this.slot < 0) return false;
    const steering = Math.hypot(g.input.x, g.input.y) > 0.18;
    if (!steering) this.neutralBeforeRow = false;
    else if (this.state.mode === 'return' && !moored(this.state, now)) this.neutralBeforeRow = true;
    else if (g.input.enabled && !this.neutralBeforeRow) this.act('row');
    return true;
  }
  clearWalker(p: Player, oldX: number, oldZ: number) {
    if (
      !this.available ||
      Math.abs(p.x - POND.x) > POND.rx + 1 ||
      Math.abs(p.z - POND.z) > POND.rz + 1 ||
      onDock(p.x, p.z)
    )
      return;
    const q = pondFraction(p.x, p.z);
    if (q >= 1.026) return;
    if (onDock(oldX, oldZ)) {
      p.x = THREE.MathUtils.clamp(p.x, DOCK.x - DOCK.half + 0.025, DOCK.x + DOCK.half - 0.025);
      p.z = Math.min(DOCK.end - 0.025, p.z);
    } else if (q > 0.001) {
      p.x = POND.x + ((p.x - POND.x) * 1.027) / q;
      p.z = POND.z + ((p.z - POND.z) * 1.027) / q;
    } else Object.assign(p, boatExit(0));
  }
  dockHeight(p: Player) {
    if (this.available && !p.unavailable && onDock(p.x, p.z)) p.y = DOCK.top;
  }
  blocksCar(body: Body, from?: Body) {
    if (!this.available || Math.abs(body.x - POND.x) > POND.rx + 2.8 || Math.abs(body.z - POND.z) > POND.rz + 2.8)
      return false;
    const clearance = (b: Body) => {
      const c = Math.cos(b.rot),
        s = Math.sin(b.rot);
      let q = pondFraction(b.x, b.z);
      for (const side of [-b.width, b.width])
        for (const along of [-b.length, 0, b.length])
          q = Math.min(q, pondFraction(b.x + side * c + along * s, b.z - side * s + along * c));
      return q;
    };
    const q = clearance(body);
    if (q >= 1.02) return false;
    if (!from) return true;
    const old = clearance(from);
    if (old >= 1.02) return true;
    // A car saved on the former lawn can keep driving towards the nearest shore.
    return q <= old + 1e-8 && pondFraction(body.x, body.z) <= pondFraction(from.x, from.z) + 1e-8;
  }
  draw(chars: CharacterRenderer) {
    const g = this.game,
      p = g.player,
      now = this.now(),
      s = this.state;
    const visible = this.available && Math.abs(p.x - POND.x) < 44 && Math.abs(p.z - POND.z) < 35;
    if (this.model) this.model.group.visible = visible;
    const board = nearBoat(p) && !p.unavailable && !p.cycling && !p.kite && !p.stack.count,
      seated = this.slot >= 0,
      tied = moored(s, now);
    this.panel.hidden = !visible || !g.input.enabled || (!seated && !board);
    if (!visible) return;
    if (!this.model) {
      this.model = landingModel();
      g.stage.scene.add(this.model.group);
    }
    if (!this.panel.hidden) {
      const returning = s.mode === 'return' && !tied;
      const label = seated
        ? returning
          ? 'Returning to dock…'
          : 'Row'
        : !tied
          ? 'Boat on the pond'
          : s.seats.every(Boolean)
            ? 'Both seats taken'
            : s.helm
              ? 'Join rowboat'
              : 'Board rowboat';
      if (this.primary.textContent !== label) this.primary.textContent = label;
      this.primary.disabled =
        this.waiting ||
        (seated ? returning || now - s.last[this.slot] < STROKE_MS : !tied || s.seats.every(Boolean));
      this.secondary.hidden = !seated || returning;
      this.secondary.disabled = this.waiting;
      const exit = tied ? 'Step ashore' : 'Dock boat';
      if (this.secondary.textContent !== exit) this.secondary.textContent = exit;
    }
    const hands = s.seats.map((n) => (n === this.number ? p.boatGrip : g.room?.actorFor(n)?.boatGrip));
    this.model.draw(boatPose(s, now), hands, s.last, now, g.stage.night);
    const t = now / 1000;
    pose.phase = t * 1.7;
    pose.stride = 0;
    pose.reach = 0.2 + 0.12 * Math.sin(t);
    chars.draw(DOCK.x - 4.13, -0.11, 27.48, 0.95, keeper, pose);
    const a = 0.29 * Math.sin(t * 0.11) + 1.45,
      dx = Math.cos(a),
      dz = Math.sin(a),
      k = shoreScale(a) * 1.17;
    pose.stride = 0.65 * Math.abs(Math.cos(t * 0.11));
    pose.phase = t * 4.8;
    pose.reach = 0;
    chars.draw(
      POND.x + POND.rx * dx * k,
      -0.13,
      POND.z + POND.rz * dz * k,
      Math.atan2(-dz, dx) + (Math.cos(t * 0.11) < 0 ? Math.PI : 0),
      walker,
      pose,
    );
  }
}

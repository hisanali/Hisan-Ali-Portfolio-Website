import type { Game } from '../core/game';
import { bus } from '../core/state';
import {
  atGlassBench,
  freshGlass,
  glassBench,
  glassColors,
  glassTimes,
  GLASSWORKS,
  makeGlass,
  validGlass,
  type GlassAction,
  type GlassColor,
  type GlassState,
} from '../config/glassworks';
import { glassworksModel } from '../gfx/glassworks';
import { PLAYER_LOOK, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';

const artisan: Look = {
  ...PLAYER_LOOK,
  hat: 'none',
  hairStyle: 4,
  shirt: 0x69867d,
  apron: 0x8e6749,
  pants: 0x485654,
  skin: 0xb78666,
  bag: 0,
};
const visitor: Look = {
  ...PLAYER_LOOK,
  hairStyle: 1,
  shirt: 0xe0ae75,
  pants: 0x5c6f7a,
  hat: 'none',
  skin: 0xc38b6b,
  bag: 0,
  scale: 0.88,
};
const pose: Pose = { phase: 0, stride: 0, carrying: false, sitting: false, hop: 0 };
const labels = {
  idle: 'Make a glass vase',
  gather: 'Blow the vase',
  shape: 'Move to the annealer',
  cool: 'Display the vase',
};
const working = { idle: '', gather: 'Gathering glass…', shape: 'Shaping glass…', cool: 'Cooling the vase…' };
export class Glassworks {
  state = freshGlass();
  private button = document.createElement('button');
  private colors = document.createElement('dialog');
  private model?: ReturnType<typeof glassworksModel>;
  private serverClock?: { now: number; at: number };
  constructor(
    private game: Game,
    layer: HTMLElement,
  ) {
    if (!game.room && validGlass(game.save.glassworks)) this.state = game.save.glassworks;
    this.button.type = 'button';
    this.button.className = 'bike-hop-off';
    this.button.hidden = true;
    this.button.onclick = () => this.use();
    this.colors.className = 'garden-match glass-colors';
    this.colors.setAttribute('aria-label', 'Choose a glass colour');
    const close = document.createElement('button');
    close.className = 'garden-close';
    close.textContent = 'Close';
    close.onclick = () => this.colors.close();
    const heading = document.createElement('h2');
    heading.textContent = 'Choose a glass colour';
    this.colors.append(close, heading);
    for (const c of Object.keys(glassColors) as GlassColor[]) {
      const b = document.createElement('button');
      b.className = 'glass-swatch';
      b.type = 'button';
      b.textContent = glassColors[c].label;
      b.style.setProperty('--glass', '#' + glassColors[c].body.toString(16).padStart(6, '0'));
      b.onclick = () => {
        this.colors.close();
        this.act(c);
      };
      this.colors.append(b);
    }
    this.colors.onclose = () => {
      game.input.enabled = true;
    };
    layer.append(this.button);
    document.body.append(this.colors);
  }
  get available() {
    return !this.game.room || this.game.room.glassAvailable;
  }
  private now() {
    return this.serverClock ? this.serverClock.now + performance.now() - this.serverClock.at : Date.now();
  }
  private use() {
    if (!this.game.input.enabled || !this.available || !atGlassBench(this.game.player)) return;
    const phase = this.state.phase;
    if (phase === 'idle') {
      this.game.input.enabled = false;
      this.colors.showModal();
      return;
    }
    this.act(phase === 'gather' ? 'shape' : phase === 'shape' ? 'cool' : 'display');
  }
  private act(a: GlassAction) {
    if (
      !this.available ||
      this.game.player.unavailable ||
      this.game.player.cycling ||
      !atGlassBench(this.game.player)
    )
      return;
    if (this.game.room) {
      this.game.room.glassAction(a, this.state.revision);
      return;
    }
    if (!makeGlass(this.state, a, Date.now())) return;
    this.game.save.glassworks = this.state;
    this.game.persist(true);
    if (a === 'display') this.finish();
  }
  private finish() {
    bus.emit('toast', { text: glassColors[this.state.color].label + ' vase on the shelf.', kind: 'blue' });
  }
  receive(packet: { state: GlassState; now: number }) {
    if (
      !validGlass(packet.state) ||
      !Number.isFinite(packet.now) ||
      (this.serverClock && packet.state.revision < this.state.revision)
    )
      return;
    const finished = !!this.serverClock && packet.state.made > this.state.made;
    this.state = packet.state;
    this.serverClock = { now: packet.now, at: performance.now() };
    if (this.state.phase !== 'idle' && this.colors.open) this.colors.close();
    if (finished && atGlassBench(this.game.player)) this.finish();
  }
  draw(chars: CharacterRenderer) {
    const { player: p } = this.game,
      s = this.state,
      now = this.now(),
      t = (now - s.since) / 1000;
    const visible = this.available && Math.abs(p.x - GLASSWORKS.x) < 47 && Math.abs(p.z - GLASSWORKS.z) < 39;
    if (this.model) this.model.group.visible = visible;
    this.button.hidden = !visible || !this.game.input.enabled || p.unavailable || p.cycling || !atGlassBench(p);
    if (!this.button.hidden) {
      const waiting = now - s.since < glassTimes[s.phase];
      const label = waiting ? working[s.phase] : labels[s.phase];
      if (this.button.textContent !== label) this.button.textContent = label;
      this.button.disabled = waiting;
    }
    if (!visible) return;
    if (!this.model) {
      this.model = glassworksModel();
      this.game.stage.scene.add(this.model.group);
    }
    this.model.animate(s, now);
    const gather = s.phase === 'gather' ? Math.max(0, Math.min(1, t / 1.5)) : 1;
    const idle = s.phase === 'idle',
      f = idle ? 0.93 : gather;
    pose.phase = ((now / 1000) * (idle ? 1.1 : 6)) % (Math.PI * 2);
    pose.stride = s.phase === 'gather' && t < 1.4 ? 0.55 : 0;
    pose.reach = idle ? 0.12 : 0.5 + 0.19 * Math.sin(pose.phase);
    pose.sitting = false;
    chars.draw(
      GLASSWORKS.x - 4.22 + 3.1 * f,
      -0.015,
      GLASSWORKS.z + 1.72 - 0.17 * f,
      Math.PI - 0.47,
      artisan,
      pose,
    );
    pose.stride = 0;
    pose.reach = 0.05;
    pose.sitting = true;
    chars.draw(GLASSWORKS.x - 3.23, 0.025, GLASSWORKS.z + 3.8, Math.PI - 0.2, visitor, pose);
  }
}

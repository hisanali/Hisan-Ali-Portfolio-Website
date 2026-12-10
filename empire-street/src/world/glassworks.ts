import type { Game } from '../core/game';
import { bus } from '../core/state';
import {
  atGlassBench,
  atGlassCounter,
  buyerTimes,
  canInvite,
  creditGlass,
  isGlassSale,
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
  get salesAvailable() {
    return !this.game.room || this.game.room.glassSalesAvailable;
  }
  private selling() {
    return (
      this.salesAvailable &&
      atGlassCounter(this.game.player) &&
      (!atGlassBench(this.game.player) || !!this.state.shelf.length || !!this.state.market?.order)
    );
  }
  private now() {
    return this.serverClock ? this.serverClock.now + performance.now() - this.serverClock.at : Date.now();
  }
  private use() {
    if (!this.game.input.enabled || !this.available) return;
    if (this.selling()) {
      const order = this.state.market?.order;
      this.act(order && !order.paid ? 'wrap' : 'invite');
      return;
    }
    if (!atGlassBench(this.game.player)) return;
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
      !(isGlassSale(a) ? this.salesAvailable && atGlassCounter(this.game.player) : atGlassBench(this.game.player))
    )
      return;
    if (this.game.room) {
      this.game.room.glassAction(a, this.state.revision);
      return;
    }
    if (!makeGlass(this.state, a, Date.now())) return;
    this.game.save.glassworks = this.state;
    this.bank();
    this.game.persist(true);
    if (a === 'wrap') this.receipt();
    if (a === 'display') this.finish();
  }
  private bank() {
    if (this.game.room && !this.game.room.host) return 0;
    const g = this.game;
    const amount = creditGlass(g.save, this.state.market?.earned ?? 0, (due) =>
      g.addCash(due, g.player.x, g.player.z, true),
    );
    if (amount) bus.emit('change');
    return amount;
  }
  private receipt() {
    const o = this.state.market?.order;
    if (o)
      bus.emit('toast', {
        text: glassColors[o.color].label + ' vase sold · +$' + glassColors[o.color].price,
        kind: 'gold',
      });
  }
  private counterPrompt(now: number) {
    const s = this.state,
      o = s.market?.order;
    if (o && !o.paid) {
      if (now < o.opened + buyerTimes.pickup) return { label: 'Choosing a vase…', disabled: true };
      if (now < o.opened + buyerTimes.counter) return { label: 'Bringing the vase…', disabled: true };
      return { label: 'Wrap & sell · $' + glassColors[o.color].price, disabled: false };
    }
    if (o?.paid && now < o.paid + 2700) return { label: 'Wrapping…', disabled: true };
    if (o?.paid && now < o.paid + buyerTimes.departure) return;
    return {
      label: s.shelf.length ? 'Invite a glass buyer' : 'Display a vase to sell',
      disabled: !canInvite(s, now),
    };
  }
  private finish() {
    bus.emit('toast', {
      text:
        glassColors[this.state.color].label +
        (this.salesAvailable
          ? ' vase on the shelf. Visit the wrapping counter to sell it.'
          : ' vase on the shelf.'),
      kind: 'blue',
    });
  }
  receive(packet: { state: GlassState; now: number; denied?: boolean }) {
    if (
      !validGlass(packet.state) ||
      !Number.isFinite(packet.now) ||
      (this.serverClock && packet.state.revision < this.state.revision)
    )
      return;
    const finished = !!this.serverClock && packet.state.made > this.state.made;
    const sold = !!this.serverClock && (packet.state.market?.sold ?? 0) > (this.state.market?.sold ?? 0);
    this.state = packet.state;
    this.serverClock = { now: packet.now, at: performance.now() };
    if (this.bank()) this.game.persist(true);
    if (sold && (atGlassCounter(this.game.player) || atGlassBench(this.game.player))) this.receipt();
    if (packet.denied && !sold && !this.state.market?.order.paid)
      bus.emit('toast', { text: 'The workshop changed. Check the counter again.', kind: 'blue' });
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
    const selling = visible && this.selling();
    this.button.hidden =
      !visible || !this.game.input.enabled || p.unavailable || p.cycling || (!selling && !atGlassBench(p));
    if (!this.button.hidden) {
      const waiting = now - s.since < glassTimes[s.phase];
      const prompt = selling
        ? this.counterPrompt(now)
        : { label: waiting ? working[s.phase] : labels[s.phase], disabled: waiting };
      if (prompt) {
        if (this.button.textContent !== prompt.label) this.button.textContent = prompt.label;
        this.button.disabled = prompt.disabled;
      } else this.button.hidden = true;
    }
    if (!visible) return;
    if (!this.model) {
      this.model = glassworksModel(this.salesAvailable);
      this.game.stage.scene.add(this.model.group);
    }
    this.model.animate(s, now);
    this.model.counter?.draw(chars, s, now);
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

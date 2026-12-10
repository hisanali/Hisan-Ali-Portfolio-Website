import type { Game } from '../core/game';
import { Vector3 } from 'three';
import { canReachSpot, closestSpot, portraitSpots, type RestSpot } from '../config/rest';
import {
  changeLineup,
  emptyStudio,
  finishExposure,
  poseMark,
  startExposure,
  STUDIO,
  type Postcard,
  type StudioState,
} from '../config/sunprint';
import { studioModel } from '../gfx/sunprint-studio';
import { CardPrinter } from '../gfx/sunprint-card';
import { PLAYER_LOOK, type CharacterRenderer, type Look, type Pose } from '../gfx/characters';

const operator: Look = {
  ...PLAYER_LOOK,
  shirt: 0xc38a64,
  pants: 0x374d48,
  apron: 0x63796a,
  hat: 'cap',
  hatColor: 0x465d50,
  bag: 0,
  skin: 0xb57f60,
};
const visitor: Look = {
  ...PLAYER_LOOK,
  shirt: 0xaf7887,
  pants: 0x5b6872,
  hat: 'sunhat',
  hatColor: 0xe0bc85,
  hairStyle: 3,
  bag: 0,
};
type Snapshot = { state: StudioState; now: number };
function button(label: string) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  return b;
}

export class SunprintStudio {
  private operatorX = 0.37;
  private operatorZ = 3.91;
  private hand = new Vector3();
  state = emptyStudio();
  private clock?: { server: number; local: number };
  private model?: ReturnType<typeof studioModel>;
  private printer?: CardPrinter;
  private canvas?: HTMLCanvasElement;
  private printed = 0;
  private nextSync = 0;
  private primary = button('Pose for postcard');
  private review = button('View postcard');
  private leave = button('Step away');
  private panel = document.createElement('div');
  private dialog = document.createElement('dialog');
  private photo = document.createElement('img');
  private download = document.createElement('a');
  private close = button('Close');
  private pose: Pose = { phase: 0, stride: 0, carrying: false, sitting: false, hop: 0 };
  constructor(
    private game: Game,
    layer: HTMLElement,
  ) {
    this.panel.className = 'sunprint-controls';
    this.panel.hidden = true;
    this.panel.setAttribute('role', 'group');
    this.panel.setAttribute('aria-label', 'Portrait studio controls');
    this.primary.onclick = () => this.use();
    this.review.onclick = () => this.openCard();
    this.leave.onclick = () => this.rest();
    this.panel.append(this.primary, this.review, this.leave);
    layer.append(this.panel);
    this.dialog.className = 'sunprint-dialog';
    this.dialog.setAttribute('aria-label', 'Your Sunprint postcard');
    this.download.textContent = 'Save image';
    const actions = document.createElement('div');
    actions.append(this.download, this.close);
    this.dialog.append(this.photo, actions);
    document.body.append(this.dialog);
    this.close.onclick = () => this.dialog.close();
    this.dialog.addEventListener('close', () => {
      this.game.input.enabled = true;
    });
    if (!game.room) {
      try {
        const card = JSON.parse(localStorage.getItem(this.key) ?? 'null') as Postcard | null;
        if (
          card &&
          Number.isSafeInteger(card.serial) &&
          card.serial > 0 &&
          Array.isArray(card.subjects) &&
          card.subjects.length === 1 &&
          card.subjects[0].profile === null &&
          portraitSpots[card.subjects[0].mark]
        )
          this.state.last = card;
      } catch {
        /* The studio can still print during a storage-restricted visit. */
      }
    }
  }
  get available() {
    return !this.game.room || this.game.room.sunprintAvailable;
  }
  private get key() {
    return 'es-sunprint-' + this.game.save.id;
  }
  private now() {
    return this.clock ? this.clock.server + performance.now() - this.clock.local : Date.now();
  }
  receive(p: Snapshot) {
    if (p.state.revision < this.state.revision) return;
    this.state = p.state;
    this.clock = { server: p.now, local: performance.now() };
  }
  private rest(spot?: RestSpot) {
    const g = this.game;
    if (!g.input.enabled || g.room?.restPending) return;
    if (g.room) g.room.requestRest(spot);
    else g.applySharedRest(spot);
  }
  private nearest() {
    const g = this.game,
      p = g.player;
    return closestSpot(
      portraitSpots,
      p.x,
      p.z,
      (s) => !canReachSpot(p, s) || !!g.room?.friends.some((f) => f.restSpot?.id === s.id),
    );
  }
  private use() {
    const g = this.game,
      p = g.player;
    if (!g.input.enabled || !this.available || g.room?.restPending) return;
    const mark = poseMark(p.restSpot?.id);
    if (mark < 0) {
      if (p.unavailable || p.cycling || p.kite || p.stack.count || p.rearOccupied) return;
      const spot = this.nearest();
      if (spot) this.rest(spot);
      return;
    }
    if (this.state.pending) return;
    if (g.room) g.room.sunprintAction('start', this.state.revision, g.stage.night > 0.5);
    else startExposure(this.state, this.now(), g.stage.night > 0.5, [{ mark, profile: null }]);
  }
  private develop() {
    const card = this.state.last;
    if (!card || !this.model || this.printed === card.serial) return;
    this.printer ??= new CardPrinter(this.model.set);
    this.canvas = this.printer.develop(this.game.stage.renderer, card);
    this.model.showPrint(this.canvas);
    this.printed = card.serial;
  }
  private openCard() {
    if (!this.game.input.enabled || !this.state.last) return;
    this.develop();
    if (!this.canvas) return;
    this.photo.alt =
      'Sunprint Studio portrait of ' +
      this.state.last.subjects.map((s) => s.profile?.name ?? 'your character').join(', ');
    this.photo.src = this.canvas.toDataURL('image/png');
    this.download.href = this.photo.src;
    this.download.download = 'sunprint-studio-' + this.printed + '.png';
    this.dialog.showModal();
    this.game.input.enabled = false;
  }
  draw(chars: CharacterRenderer, dt: number) {
    const g = this.game,
      p = g.player,
      now = this.now();
    const posed = p.restSpot?.kind === 'portrait';
    if (this.state.pending) {
      if (g.room) {
        if (now >= this.state.pending.at && now >= this.nextSync) {
          this.nextSync = now + 1000;
          g.room.sunprintAction('develop', this.state.revision);
        }
      } else if (finishExposure(this.state, now)) {
        try {
          localStorage.setItem(this.key, JSON.stringify(this.state.last));
        } catch {
          /* The current print remains available. */
        }
      } else if (!posed) changeLineup(this.state, now, []);
    }
    const dx = p.x - STUDIO.x,
      dz = p.z - STUDIO.z;
    const visible = this.available && Math.abs(dx) < 36 && Math.abs(dz) < 30;
    if (this.model) this.model.group.visible = visible;
    if (!visible) {
      this.panel.hidden = true;
      return;
    }
    if (!this.model) {
      this.model = studioModel();
      g.stage.scene.add(this.model.group);
    }
    const near = Math.abs(dx) < 7 && Math.abs(dz) < 6;
    if (near) this.develop();
    this.model.animate(now, this.state.pending?.at, this.state.last, g.stage.night);
    const ground =
      !p.unavailable && !p.cycling && !p.kite && !p.stack.count && !p.rearOccupied && Math.abs(p.y) < 0.5;
    const marks = near && ground && portraitSpots.some((s) => canReachSpot(p, s));
    const besidePrinter = near && ground && Math.hypot(dx - 3.93, dz - 1.47) < 2.6;
    this.panel.hidden = !g.input.enabled || !(posed || marks || (besidePrinter && this.state.last));
    if (!this.panel.hidden) {
      const spare = marks && this.nearest();
      const pending = this.state.pending;
      const label = posed
        ? pending
          ? 'Shutter in ' + Math.max(1, Math.min(3, Math.ceil((pending.at - now) / 1000)))
          : 'Take photo'
        : spare
          ? 'Pose for postcard'
          : 'All four marks taken';
      if (this.primary.textContent !== label) this.primary.textContent = label;
      this.primary.hidden = !posed && !marks;
      this.primary.disabled = !!g.room?.restPending || (posed ? !!pending : !spare);
      this.review.hidden = !this.state.last || now - this.state.last.at < 850;
      this.leave.hidden = !posed;
    }
    const t = now / 1000;
    const age = this.state.last ? (now - this.state.last.at) / 1000 : Infinity;
    const collecting = !this.state.pending && age > 0.38 && age < 5.2;
    const rx = (collecting ? 3.54 : 0.37) - this.operatorX,
      rz = (collecting ? 2.56 : 3.91) - this.operatorZ;
    const distance = Math.hypot(rx, rz),
      walk = distance > 0.025,
      fraction = walk ? Math.min(1, (1.75 * dt) / distance) : 0;
    this.operatorX += rx * fraction;
    this.operatorZ += rz * fraction;
    this.pose.stride = walk ? 0.78 : 0;
    this.pose.phase = t * (walk ? 9.3 : 2.1);
    this.pose.gesture = !walk && this.state.pending ? 'watch' : undefined;
    const holding = collecting && distance < 0.16;
    this.pose.reach = holding ? 0.9 : 0;
    chars.draw(
      STUDIO.x + this.operatorX,
      -0.13,
      STUDIO.z + this.operatorZ,
      walk ? Math.atan2(rx, rz) : Math.PI - 0.13,
      operator,
      this.pose,
      this.hand,
    );
    this.model.holdProof(this.hand, holding);
    this.pose.phase = t * 1.35 + 0.5;
    this.pose.stride = this.pose.reach = 0;
    this.pose.gesture = 'watch';
    chars.draw(STUDIO.x + 5.17, -0.13, STUDIO.z + 2.2, -1.72, visitor, this.pose);
  }
}

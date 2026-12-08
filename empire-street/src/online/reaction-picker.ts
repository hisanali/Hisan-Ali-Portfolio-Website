import * as THREE from 'three';
import type { Game } from '../core/game';
import { isReaction, REACTIONS, type Reaction } from './reactions';

/** A short tap on the avatar or its name opens the tray. Dragging still moves the player. */
export class ReactionPicker {
  private tray = document.createElement('div');
  private point = new THREE.Vector3();

  constructor(private game: Game, private trigger: HTMLButtonElement, select: (id: Reaction) => void) {
    const tray = this.tray;
    tray.id = 'reaction-picker';
    tray.hidden = true;
    tray.setAttribute('role', 'group');
    tray.setAttribute('aria-label', 'Choose a reaction');
    for (const [id, { label, emoji }] of Object.entries(REACTIONS)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.title = label;
      button.setAttribute('aria-label', label);
      button.textContent = emoji;
      button.onclick = () => {
        if (isReaction(id)) select(id);
        this.close(true);
      };
      tray.append(button);
    }
    document.getElementById('float-layer')!.append(tray);
    trigger.title = 'Choose a reaction';
    trigger.setAttribute('aria-label', 'Choose a reaction for ' + trigger.textContent);
    trigger.setAttribute('aria-controls', tray.id);
    trigger.setAttribute('aria-expanded', 'false');
    trigger.onclick = (e) => this.toggle(e.detail === 0);
    game.input.onTap = (x, y) => {
      if (this.hit(x, y)) this.toggle(false);
    };
    document.addEventListener('pointerdown', (e) => {
      if (tray.hidden || !(e.target instanceof Element) || tray.contains(e.target) || trigger.contains(e.target)) return;
      if (e.target.closest('#game') && this.hit(e.clientX, e.clientY)) return;
      this.close();
    });
    document.addEventListener('keydown', (e) => {
      if (!tray.hidden && e.key === 'Escape') { e.preventDefault(); this.close(true); }
    });
    tray.addEventListener('focusout', (e) => {
      if (e.relatedTarget instanceof Node && !tray.contains(e.relatedTarget) && e.relatedTarget !== trigger) this.close();
    });
  }

  private hit(x: number, y: number) {
    const { player, stage } = this.game;
    const screen = (height: number) => this.point.set(player.x, player.y + height, player.z).project(stage.camera);
    const head = screen(1.8);
    if (head.z < 0 || head.z > 1) return false;
    const centerX = (head.x + 1) * stage.width / 2;
    const top = (1 - head.y) * stage.height / 2;
    const feet = (1 - screen(0).y) * stage.height / 2;
    return Math.abs(x - centerX) <= Math.max(22, (feet - top) * 0.34) && y >= top - 5 && y <= feet + 5;
  }

  private toggle(keyboard: boolean) {
    if (!this.tray.hidden) { this.close(); return; }
    if (!this.game.input.enabled || !this.game.room?.connected) return;
    this.tray.hidden = false;
    this.trigger.setAttribute('aria-expanded', 'true');
    const rect = this.trigger.getBoundingClientRect();
    this.position(rect.left + rect.width / 2, rect.bottom);
    if (keyboard) this.tray.querySelector('button')?.focus();
  }

  position(x: number, y: number) {
    if (this.tray.hidden) return;
    if (!this.game.input.enabled || !this.game.room?.connected) { this.close(); return; }
    this.tray.style.left = `clamp(8px, calc(${x}px - var(--tray-width) / 2), calc(100% - var(--tray-width) - 8px))`;
    this.tray.style.top = Math.max(8, y - 80) + 'px';
  }

  private close(focus = false) {
    this.tray.hidden = true;
    this.trigger.setAttribute('aria-expanded', 'false');
    if (focus) this.trigger.focus({ preventScroll: true });
  }
}

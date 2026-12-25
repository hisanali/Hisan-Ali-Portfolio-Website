import * as THREE from 'three';
import type { Stage } from '../gfx/stage';
import type { Player } from '../world/actors';
import { isReaction, REACTIONS, type Reaction } from './reactions';

/** Whatever game the player is in. */
export interface Reacting { readonly player: Player; readonly stage: Stage; readonly input: { enabled: boolean }; readonly room: { connected: boolean } | null }

/** A short tap on the avatar or its name opens the tray. Dragging still moves the player. */
export class ReactionPicker {
  private tray = document.createElement('div');
  private point = new THREE.Vector3();

  constructor(private game: Reacting, private trigger: HTMLButtonElement, select: (id: Reaction) => void) {
    const tray = this.tray;
    tray.id = 'reaction-picker';
    tray.hidden = true;
    tray.setAttribute('role', 'group');
    tray.setAttribute('aria-label', 'Choose a reaction');
    for (const id of Object.keys(REACTIONS).filter(isReaction)) {
      const { label, emoji } = REACTIONS[id];
      const button = document.createElement('button');
      button.type = 'button';
      button.title = label;
      button.setAttribute('aria-label', label);
      button.textContent = emoji;
      if (id === 'hug' || id === 'hands') {
        button.className = 'gesture';
        const caption = document.createElement('span');
        caption.textContent = label;
        button.append(caption);
      }
      button.onclick = () => {
        select(id);
        this.close(true);
      };
      tray.append(button);
    }
    document.getElementById('float-layer')!.append(tray);
    trigger.title = 'Choose a reaction';
    trigger.setAttribute('aria-controls', tray.id);
    trigger.setAttribute('aria-expanded', 'false');
    trigger.onclick = (e) => this.toggle(e.detail === 0);
    document.addEventListener('pointerdown', (e) => {
      if (tray.hidden || !(e.target instanceof Element) || tray.contains(e.target) || trigger.contains(e.target)) return;
      if (e.target.closest('#game') && this.hitDistance(game.player, e.clientX, e.clientY) < Infinity) return;
      this.close();
    });
    document.addEventListener('keydown', (e) => {
      if (!tray.hidden && e.key === 'Escape') { e.preventDefault(); this.close(true); }
    });
    tray.addEventListener('focusout', (e) => {
      if (e.relatedTarget instanceof Node && !tray.contains(e.relatedTarget) && e.relatedTarget !== trigger) this.close();
    });
  }

  hitDistance(player: Player, x: number, y: number): number {
    const { stage } = this.game;
    const screen = (height: number) => this.point.set(player.x, player.y + height, player.z).project(stage.camera);
    const head = screen(1.8);
    if (head.z < 0 || head.z > 1) return Infinity;
    const centerX = (head.x + 1) * stage.width / 2;
    const top = (1 - head.y) * stage.height / 2;
    const feet = (1 - screen(0).y) * stage.height / 2;
    if (Math.abs(x - centerX) > Math.max(22, (feet - top) * 0.34) || y < top - 5 || y > feet + 5) return Infinity;
    return Math.hypot(x - centerX, y - (top + feet) / 2);
  }

  toggle(keyboard: boolean) {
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
    this.tray.style.top = Math.max(8, y - 126) + 'px';
  }

  private close(focus = false) {
    this.tray.hidden = true;
    this.trigger.setAttribute('aria-expanded', 'false');
    if (focus) this.trigger.focus({ preventScroll: true });
  }
}

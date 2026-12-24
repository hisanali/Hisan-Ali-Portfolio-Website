// Mouse, touch and keyboard. Shooting: point, hold for power, pull sideways to bend it, let go. Keeping: swipe, click a spot, or use the arrows.
import { STAND } from './keeper.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, ease = t => t < 1 ? t : 1;
export const FILL = 1.05; // seconds from empty to full power
export class Input {
  constructor({ canvas, view, game, can, on }) {
    Object.assign(this, { canvas, view, game, can, on }); this.keys = new Set(); this.reset(); const L = (t, e, f, o) => t.addEventListener(e, f, o);
    L(canvas, 'pointerdown', e => this.down(e)); L(canvas, 'pointermove', e => this.move(e)); L(canvas, 'pointerup', e => this.up(e)); L(canvas, 'pointercancel', e => this.cancel(e)); L(canvas, 'contextmenu', e => e.preventDefault()); L(window, 'keydown', e => this.key(e, true)); L(window, 'keyup', e => this.key(e, false)); L(window, 'blur', () => { this.keys.clear(); this.drop(); });
  }
  reset() { this.x = 0; this.y = 1.05; this.curl = 0; this.power = 0; this.charge = null; this.chip = false; this.drag = null; this.swipe = null; this.dir = null; }
  drop() { this.charge = null; this.power = 0; this.drag = null; this.swipe = null; }
  get shooting() { return this.can() && this.game.mine && this.game.phase === 'ready'; }
  get keeping() { return this.can() && !this.game.mine; }
  aim(x, y) { this.x = clamp(x, -4.5, 4.5); this.y = clamp(y, 0.13, 3.1); }
  // ---- power
  begin(by, sx = 0, chip = false) { if (!this.shooting || this.charge) return false; this.charge = { by, t: 0, sx, chip }; this.power = 0; return true; }
  bend(px) { this.curl = clamp(px / Math.max(90, Math.min(innerWidth, innerHeight) * 0.22), -1, 1); if (Math.abs(this.curl) < 0.12) this.curl = 0; }
  release(by) { const c = this.charge; if (!c || c.by !== by) return; this.charge = null; if (!this.shooting) return; this.on.shoot({ x: this.x, y: this.y, power: this.power, curl: this.curl, chip: this.chip || c.chip || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') }); this.power = 0; }
  // ---- pointer
  down(e) {
    this.on.wake(); if (this.on.tap()) return; try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {} const mouse = e.pointerType === 'mouse';
    if (this.shooting) { if (mouse) { if (e.button > 2 || e.button === 1) return; const p = this.view.pick(e.clientX, e.clientY); if (!this.charge) this.aim(p.x, p.y); this.begin('mouse', e.clientX, e.button === 2); } else if (!this.drag) this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ax: this.x, ay: this.y, far: 0 }; }
    else if (this.keeping && !this.swipe) this.swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), mouse };
  }
  move(e) {
    if (this.shooting) {
      if (e.pointerType === 'mouse') { if (this.charge?.by === 'mouse') this.bend(e.clientX - this.charge.sx); else if (!this.charge) { const p = this.view.pick(e.clientX, e.clientY); if (p.ok) this.aim(p.x, p.y); } }
      else if (this.drag?.id === e.pointerId) { const D = this.drag, a = this.view.pick(D.x, D.y), b = this.view.pick(e.clientX, e.clientY); D.far = Math.max(D.far, Math.hypot(e.clientX - D.x, e.clientY - D.y)); if (D.far > 6) this.aim(D.ax + (b.x - a.x) * 1.15, D.ay + (b.y - a.y) * 1.15); }
    } else if (this.swipe?.id === e.pointerId) { const s = this.swipe, dx = e.clientX - s.x, dy = e.clientY - s.y, d = Math.hypot(dx, dy); if (d > this.span * 0.5 || (d > 26 && performance.now() - s.t > 110)) this.flick(dx, dy, Math.max(0.05, (performance.now() - s.t) / 1000)); }
  }
  up(e) {
    if (e.pointerType === 'mouse') this.release('mouse'); if (this.drag?.id === e.pointerId) { const D = this.drag; this.drag = null; if (D.far <= 6 && this.shooting) { const p = this.view.pick(e.clientX, e.clientY); if (p.ok) this.aim(p.x, p.y); } }
    if (this.swipe?.id === e.pointerId) { const s = this.swipe, dx = e.clientX - s.x, dy = e.clientY - s.y; if (Math.hypot(dx, dy) > 14) this.flick(dx, dy, Math.max(0.05, (performance.now() - s.t) / 1000)); else { this.swipe = null; const p = this.view.pick(e.clientX, e.clientY, STAND); this.dive(p.x, p.y); } }
  }
  cancel(e) { if (this.charge?.by === 'mouse' && e.pointerType === 'mouse') { this.charge = null; this.power = 0; } if (this.drag?.id === e.pointerId) this.drag = null; if (this.swipe?.id === e.pointerId) this.swipe = null; }
  get span() { return clamp(Math.min(innerWidth, innerHeight) * 0.3, 90, 230); }
  // Behind the goal, right on the screen is the keeper's own right-hand post: the swipe is the dive.
  flick(dx, dy, sec) { this.swipe = null; const d = Math.hypot(dx, dy) || 1, len = Math.max(clamp(d / this.span, 0, 1), clamp(d / sec / 900, 0, 1)), ux = dx / d, uy = -dy / d; if (Math.abs(ux) < 0.3) return this.dive(ux * 1.2, uy > 0 ? 1.2 + len * 1.1 : 0.2); this.dive(Math.sign(ux) * (1.2 + 2.1 * len) * Math.min(1, Math.abs(ux) * 1.25), clamp(0.5 + uy * 2.1, 0.18, 2.3)); }
  dive(x, y) { if (!this.keeping) return; this.on.dive(clamp(x, -3.35, 3.35), clamp(y, 0.15, 2.35)); }
  // ---- keyboard
  key(e, on) {
    const k = e.code; if (e.ctrlKey || e.metaKey || e.altKey) return; const ui = /^(BUTTON|A|INPUT|SELECT|LABEL)$/.test(document.activeElement?.tagName) && document.activeElement !== this.canvas; if (on && e.repeat) { if (this.can() && /^(Arrow|Space)/.test(k)) e.preventDefault(); return; }
    if (on && (k === 'Escape' || k === 'KeyP')) { this.on.pause(); return; } if (on && k === 'KeyM') { this.on.mute(); return; } if (!this.on.live()) { if (on && this.on.over?.() && k === 'KeyR') this.on.again(); return; } if (on && ui && /^(Enter|Tab)$/.test(k)) return;
    if (/^(Arrow|Space)/.test(k)) e.preventDefault(); if (on) { this.on.wake(); if (/^(Space|Enter|Arrow|Key)/.test(k) && this.on.tap()) return; this.keys.add(k); } else this.keys.delete(k);
    if (k === 'Space' || k === 'Enter') { if (on) { if (this.shooting) this.begin('key'); else if (this.keeping) this.dive(0, 1); } else this.release('key'); }
    if (on && k === 'KeyC' && this.shooting) { this.chip = !this.chip; this.on.chip(this.chip); }
    if (on && this.keeping && /^(Arrow(Left|Right|Up|Down)|Key[ADWS])$/.test(k) && !this.dir) this.dir = { t: 0 };
  }
  held(...k) { return k.some(c => this.keys.has(c)); }
  frame(dt) {
    if (this.charge) { if (!this.shooting) this.drop(); else { this.charge.t += dt; this.power = ease(this.charge.t / FILL); } }
    if (this.shooting) { const h = this.held('ArrowRight', 'KeyD') - this.held('ArrowLeft', 'KeyA'), v = this.held('ArrowUp', 'KeyW') - this.held('ArrowDown', 'KeyS'); this.kx = h ? Math.min(1, (this.kx || 0.25) + dt * 2.2) : 0; this.ky = v ? Math.min(1, (this.ky || 0.25) + dt * 2.2) : 0; if (h || v) this.aim(this.x - h * dt * 4.2 * this.kx, this.y + v * dt * 2.6 * this.ky); const c = this.held('KeyE') - this.held('KeyQ'); if (c) this.curl = clamp(this.curl + c * dt * 1.8, -1, 1); }
    if (this.dir && this.keeping) { this.dir.t += dt; if (this.dir.t > 0.045) { const h = this.held('ArrowRight', 'KeyD') - this.held('ArrowLeft', 'KeyA') || this.dir.h || 0, v = this.held('ArrowUp', 'KeyW') - this.held('ArrowDown', 'KeyS'); this.dir = null; this.dive(h * 2.6, v > 0 ? 1.85 : v < 0 ? 0.2 : 0.85); } else { const h = this.held('ArrowRight', 'KeyD') - this.held('ArrowLeft', 'KeyA'); if (h) this.dir.h = h; } } else this.dir = null;
  }
}

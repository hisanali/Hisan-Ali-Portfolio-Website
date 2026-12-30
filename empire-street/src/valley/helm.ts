// A steering wheel under the left thumb and two pedals under the right: how a car is driven by touch.
import type { Pedals } from '../core/input';

/** How far the wheel goes round to either side. */
const LOCK = 1.5;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export class Helm {
  readonly state: Pedals = { steer: 0, gas: false, brake: false };
  private wheel = document.createElement('div'); private rim: HTMLElement; private pedals = document.createElement('div');
  private brakeName: HTMLElement; private feet = new Map<number, 'gas' | 'brake'>();
  private hand?: { id: number; angle: number; x: number; y: number; at: number; hub: boolean; far: number };
  private angle = 0; private drawn = NaN; private shown = false;

  constructor(ui: HTMLElement, pad: HTMLElement, hornIcon: string, horn: () => void) {
    const { wheel, pedals } = this;
    wheel.className = 'vl-helm'; wheel.hidden = pedals.hidden = true; wheel.setAttribute('role', 'slider'); wheel.setAttribute('aria-label', 'Steering wheel. Tap the middle for the horn');
    wheel.setAttribute('aria-valuemin', '-100'); wheel.setAttribute('aria-valuemax', '100'); wheel.setAttribute('aria-valuenow', '0');
    // A leather rim with its stitches, three wooden spokes and the horn in the middle.
    wheel.innerHTML = `<div><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="86" fill="none" stroke="#fdf3dc" stroke-opacity=".5" stroke-width="27"/><circle cx="100" cy="100" r="86" fill="none" stroke="#2a2430" stroke-width="23"/><circle cx="100" cy="100" r="90.5" fill="none" stroke="#5d5262" stroke-width="5"/><circle cx="100" cy="100" r="78" fill="none" stroke="#d9b98a" stroke-width="1.6" stroke-dasharray="5 6"/>
      <g stroke="#8a5a38" stroke-width="17" stroke-linecap="butt"><path d="M66 100H26M134 100h40M100 134v40"/></g><g stroke="#b98253" stroke-width="4"><path d="M66 96H26M134 96h40M96 134v40"/></g><path d="M91 9h18v11H91z" fill="#f4bd4a" stroke="none"/><circle cx="100" cy="100" r="38" fill="#a8452f" stroke="#fdf3dc" stroke-width="3"/></svg><i>${hornIcon}</i></div>`;
    pedals.className = 'vl-pedals';
    pedals.innerHTML = '<button type="button" class="vl-stop" aria-label="Brake. Hold to go backwards"><i></i><span>Brake</span></button><button type="button" class="vl-gas" aria-label="Accelerator"><i></i><span>Accelerate</span></button>';
    this.rim = wheel.firstElementChild as HTMLElement; this.brakeName = pedals.querySelector('.vl-stop span')!;
    ui.append(wheel); pad.append(pedals);

    const about = (e: PointerEvent) => { const r = wheel.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; return { x, y, far: Math.hypot(x, y) / (r.width / 2), size: r.width / 2 }; };
    wheel.addEventListener('pointerdown', e => {
      e.preventDefault(); if (this.hand) return; wheel.setPointerCapture(e.pointerId);
      const p = about(e); this.hand = { id: e.pointerId, angle: Math.atan2(p.y, p.x), x: e.clientX, y: e.clientY, at: performance.now(), hub: p.far < 0.42, far: 0 };
    });
    wheel.addEventListener('pointermove', e => {
      const h = this.hand; if (h?.id !== e.pointerId) return;
      const p = about(e), to = Math.atan2(p.y, p.x); h.far = Math.max(h.far, Math.hypot(e.clientX - h.x, e.clientY - h.y));
      // Round the rim it turns with the thumb. Across the middle, where there is nothing to hold, sideways is enough.
      this.angle += p.far > 0.42 && !h.hub ? wrap(to - h.angle) : e.movementX / p.size * 1.5;
      this.angle = Math.max(-LOCK, Math.min(LOCK, this.angle)); h.angle = to; if (p.far > 0.6) h.hub = false;
    });
    for (const kind of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) wheel.addEventListener(kind, e => {
      const h = this.hand; if (h?.id !== e.pointerId) return; this.hand = undefined;
      if (kind === 'pointerup' && h.far < 9 && performance.now() - h.at < 400 && about(e).far < 0.42) horn();
    });
    // One thumb works both pedals: it can slide from one to the other without letting go.
    const press = (e: PointerEvent) => { const r = pedals.lastElementChild!.getBoundingClientRect(); this.feet.set(e.pointerId, e.clientX > r.left - 5 ? 'gas' : 'brake'); this.tread(); };
    pedals.addEventListener('pointerdown', e => { e.preventDefault(); pedals.setPointerCapture(e.pointerId); press(e); });
    pedals.addEventListener('pointermove', e => { if (this.feet.has(e.pointerId)) press(e); });
    for (const kind of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) pedals.addEventListener(kind, e => { if (this.feet.delete(e.pointerId)) this.tread(); });
    for (const el of [wheel, pedals]) el.addEventListener('contextmenu', e => e.preventDefault());
    window.addEventListener('blur', () => this.letGo());
  }
  private tread() {
    const on = [...this.feet.values()], { state } = this; state.brake = on.includes('brake'); state.gas = !state.brake && on.includes('gas');
    this.pedals.firstElementChild!.classList.toggle('down', state.brake); this.pedals.lastElementChild!.classList.toggle('down', state.gas);
  }
  private letGo() { this.hand = undefined; this.feet.clear(); this.tread(); this.angle = this.state.steer = 0; }
  /** True when the wheel has just been put up. */
  show(on: boolean) { if (on === this.shown) return false; this.shown = on; this.wheel.hidden = this.pedals.hidden = !on; this.letGo(); return on; }

  step(dt: number, speed: number) {
    if (!this.shown) return;
    // Let go of, it comes back to the middle by itself.
    if (!this.hand) { this.angle *= Math.exp(-dt * 9); if (Math.abs(this.angle) < 0.004) this.angle = 0; }
    const k = this.angle / LOCK; this.state.steer = Math.sign(k) * Math.abs(k) ** 1.15;
    if (this.drawn !== this.angle) { this.drawn = this.angle; this.rim.style.transform = `rotate(${this.angle.toFixed(3)}rad)`; this.wheel.setAttribute('aria-valuenow', String(Math.round(k * 100))); }
    const name = speed < 0.3 ? 'Reverse' : 'Brake'; if (this.brakeName.textContent !== name) this.brakeName.textContent = name;
  }
}

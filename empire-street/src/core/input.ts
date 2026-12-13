// Floating virtual joystick (touch / mouse drag) plus WASD and arrow keys.
// Two fingers pinch to zoom, and so does the mouse wheel.

const RADIUS = 58;

export class Input {
  /** Movement vector in screen space: x right, y up. Length 0..1. */
  x = 0;
  y = 0;
  enabled = true;

  driving?: () => boolean;
  private keys = new Set<string>();
  private pointerId: number | null = null;
  private originX = 0;
  private originY = 0;
  private joyX = 0;
  private joyY = 0;
  private base: HTMLElement;
  private knob: HTMLElement;
  onFirstGesture: (() => void) | null = null;
  onTap?: (x: number, y: number) => void;
  private targetTap?: () => void;
  private tapStarted = -Infinity;
  /** Called with a factor for the camera distance: below 1 moves in, above 1 moves out. */
  onZoom: ((factor: number) => void) | null = null;
  private fingers = new Map<number, { x: number; y: number }>();
  private pinch = 0;

  constructor(private area: HTMLElement) {
    this.base = document.createElement('div');
    this.base.className = 'joy-base';
    this.knob = document.createElement('div');
    this.knob.className = 'joy-knob';
    this.base.appendChild(this.knob);
    document.body.appendChild(this.base);

    area.addEventListener('pointerdown', (e) => this.down(e));
    window.addEventListener('pointermove', (e) => this.move(e));
    window.addEventListener('pointerup', (e) => this.up(e));
    window.addEventListener('pointercancel', (e) => this.up(e));
    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      const brake = k === ' ' && this.enabled && this.driving?.();
      if (!brake && e.target instanceof HTMLButtonElement && (k === ' ' || k === 'enter')) return;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
      this.keys.add(k);
      this.gesture();
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));
    window.addEventListener('blur', () => { this.keys.clear(); this.fingers.clear(); this.pinch = 0; this.release(); });
    area.addEventListener('contextmenu', (e) => e.preventDefault());
    area.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (this.enabled && e.deltaY) this.onZoom?.(e.deltaY > 0 ? 1.08 : 1 / 1.08);
    }, { passive: false });
  }

  private gesture() {
    if (this.onFirstGesture) { const fn = this.onFirstGesture; this.onFirstGesture = null; fn(); }
  }

  private spread(): number {
    const [a, b] = [...this.fingers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  /** An avatar label can be tapped or used as the starting point of a walking drag. */
  bindTapTarget(button: HTMLButtonElement, action: () => void) {
    button.addEventListener('pointerdown', e => this.down(e, action));
    button.addEventListener('click', e => { if (e.detail === 0 && this.enabled) action(); });
  }

  private down(e: PointerEvent, targetTap?: () => void) {
    this.gesture();
    if (this.enabled && e.pointerType === 'touch') {
      this.fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.fingers.size === 2) {
        // A second finger turns the gesture into a pinch; the stick lets go.
        this.release();
        this.pinch = this.spread();
        e.preventDefault();
        return;
      }
    }
    if (!this.enabled || this.pointerId !== null || this.pinch) return;
    this.pointerId = e.pointerId;
    this.targetTap = targetTap;
    this.tapStarted = e.button === 0 ? performance.now() : -Infinity;
    this.originX = e.clientX;
    this.originY = e.clientY;
    this.joyX = 0;
    this.joyY = 0;
    this.base.style.transform = `translate(${e.clientX - RADIUS}px, ${e.clientY - RADIUS}px)`;
    this.knob.style.transform = 'translate(0px, 0px)';
    this.base.classList.add('on');
    e.preventDefault();
  }

  private move(e: PointerEvent) {
    const finger = this.fingers.get(e.pointerId);
    if (finger) {
      finger.x = e.clientX;
      finger.y = e.clientY;
      if (this.pinch && this.fingers.size === 2) {
        const d = this.spread();
        if (d > 24) { this.onZoom?.(this.pinch / d); this.pinch = d; }
        return;
      }
    }
    if (e.pointerId !== this.pointerId) return;
    let dx = e.clientX - this.originX;
    let dy = e.clientY - this.originY;
    const len = Math.hypot(dx, dy);
    if (len > 8) this.tapStarted = -Infinity;
    if (len > RADIUS) {
      // Drag the base along so the thumb never runs out of travel.
      const over = len - RADIUS;
      this.originX += (dx / len) * over;
      this.originY += (dy / len) * over;
      dx = (dx / len) * RADIUS;
      dy = (dy / len) * RADIUS;
      this.base.style.transform = `translate(${this.originX - RADIUS}px, ${this.originY - RADIUS}px)`;
    }
    this.knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const dead = 0.12;
    const mag = Math.min(1, len / RADIUS);
    if (mag < dead) { this.joyX = 0; this.joyY = 0; return; }
    const scaled = (mag - dead) / (1 - dead);
    this.joyX = (dx / (len || 1)) * scaled;
    this.joyY = (-dy / (len || 1)) * scaled;
  }

  private up(e: PointerEvent) {
    if (this.fingers.delete(e.pointerId) && this.fingers.size < 2) this.pinch = 0;
    if (e.pointerId !== this.pointerId) return;
    const tapped = this.enabled && e.type === 'pointerup' && performance.now() - this.tapStarted < 500 &&
      Math.hypot(e.clientX - this.originX, e.clientY - this.originY) <= 8;
    const targetTap = this.targetTap;
    this.release();
    if (tapped) {
      if (targetTap) targetTap();
      else this.onTap?.(e.clientX, e.clientY);
    }
  }

  release() {
    this.targetTap = undefined;
    this.pointerId = null;
    this.joyX = 0;
    this.joyY = 0;
    this.base.classList.remove('on');
  }

  keyboardTravel = false;

  get braking() { return this.enabled && this.keys.has(' '); }

  update() {
    let kx = 0;
    let ky = 0;
    if (this.keys.has('a') || this.keys.has('arrowleft')) kx -= 1;
    if (this.keys.has('d') || this.keys.has('arrowright')) kx += 1;
    if (this.keys.has('w') || this.keys.has('arrowup')) ky += 1;
    if (this.keys.has('s') || this.keys.has('arrowdown')) ky -= 1;
    this.keyboardTravel = this.enabled && (kx !== 0 || ky !== 0);
    if (!this.enabled) { this.x = 0; this.y = 0; return; }
    if (kx !== 0 || ky !== 0) {
      const l = Math.hypot(kx, ky);
      this.x = kx / l;
      this.y = ky / l;
    } else {
      this.x = this.joyX;
      this.y = this.joyY;
    }
  }
}

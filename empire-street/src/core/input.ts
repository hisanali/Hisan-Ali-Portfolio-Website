// Floating virtual joystick (touch / mouse drag) plus WASD and arrow keys.

const RADIUS = 58;

export class Input {
  /** Movement vector in screen space: x right, y up. Length 0..1. */
  x = 0;
  y = 0;
  enabled = true;

  private keys = new Set<string>();
  private pointerId: number | null = null;
  private originX = 0;
  private originY = 0;
  private joyX = 0;
  private joyY = 0;
  private base: HTMLElement;
  private knob: HTMLElement;
  onFirstGesture: (() => void) | null = null;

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
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
      this.keys.add(k);
      this.gesture();
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));
    window.addEventListener('blur', () => { this.keys.clear(); this.release(); });
    area.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  private gesture() {
    if (this.onFirstGesture) { const fn = this.onFirstGesture; this.onFirstGesture = null; fn(); }
  }

  private down(e: PointerEvent) {
    this.gesture();
    if (!this.enabled || this.pointerId !== null) return;
    this.pointerId = e.pointerId;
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
    if (e.pointerId !== this.pointerId) return;
    let dx = e.clientX - this.originX;
    let dy = e.clientY - this.originY;
    const len = Math.hypot(dx, dy);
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
    if (e.pointerId !== this.pointerId) return;
    this.release();
  }

  release() {
    this.pointerId = null;
    this.joyX = 0;
    this.joyY = 0;
    this.base.classList.remove('on');
  }

  update() {
    let kx = 0;
    let ky = 0;
    if (this.keys.has('a') || this.keys.has('arrowleft')) kx -= 1;
    if (this.keys.has('d') || this.keys.has('arrowright')) kx += 1;
    if (this.keys.has('w') || this.keys.has('arrowup')) ky += 1;
    if (this.keys.has('s') || this.keys.has('arrowdown')) ky -= 1;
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

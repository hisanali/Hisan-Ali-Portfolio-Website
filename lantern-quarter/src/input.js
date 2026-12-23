import { store } from './store.js';
export class Input {
  constructor(el, ui) {
    this.k = new Set(); this.lx = this.ly = 0; this.mx = this.my = 0; this.run = false; this.el = el; this.touch = false; this.on = {}; this.sens = +store.get('lq.sens') || 1; this.enabled = false; this.lastLook = 0;
    const use = e => { this.on.use?.(); e?.preventDefault?.(); };
    addEventListener('keydown', e => { if (e.target.matches?.('input,select')) return; if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code) && this.enabled) e.preventDefault(); if (e.repeat) return; this.k.add(e.code); if (e.code === 'KeyE' || e.code === 'Space' || (e.code === 'Enter' && this.enabled)) use(); if (e.code === 'Escape' || e.code === 'KeyP') this.on.pause?.(); });
    addEventListener('keyup', e => this.k.delete(e.code)); addEventListener('blur', () => { this.k.clear(); this.drag = null; this.reset(); });
    // mouse: pointer lock when granted, drag otherwise
    el.addEventListener('mousedown', e => { if (!this.enabled || this.touch) return; if (this.on.click?.()) return; this.drag = [e.clientX, e.clientY]; if (document.pointerLockElement !== el) { try { el.requestPointerLock?.()?.catch?.(() => { }); } catch { /* drag still works */ } } });
    addEventListener('mouseup', () => this.drag = null);
    addEventListener('mousemove', e => { if (!this.enabled || this.touch) return; if (document.pointerLockElement === el) this.look(e.movementX * 0.0023, e.movementY * 0.0021); else if (this.drag) { this.look((e.clientX - this.drag[0]) * 0.005, (e.clientY - this.drag[1]) * 0.004); this.drag = [e.clientX, e.clientY]; } });
    document.addEventListener('pointerlockchange', () => { const had = this.locked; this.locked = document.pointerLockElement === el; if (had && !this.locked && this.enabled) this.on.unlock?.(); });
    addEventListener('wheel', e => { if (this.enabled) this.on.zoom?.(Math.sign(e.deltaY)); }, { passive: true });
    // touch: left half is a floating stick, right half looks
    this.stick = null; this.eye = null; const S = ui.stick, N = ui.nub;
    el.addEventListener('touchstart', e => { e.preventDefault(); if (!this.touch) { this.touch = true; document.body.classList.add('touch'); } if (!this.enabled) return; if (this.on.click?.()) return; for (const t of e.changedTouches) { if (t.clientX < innerWidth * 0.45 && !this.stick) { this.stick = { id: t.identifier, x: t.clientX, y: t.clientY }; S.style.left = t.clientX + 'px'; S.style.top = t.clientY + 'px'; S.classList.add('live'); } else if (!this.eye) this.eye = { id: t.identifier, x: t.clientX, y: t.clientY }; } }, { passive: false });
    el.addEventListener('touchmove', e => { e.preventDefault(); for (const t of e.changedTouches) { if (this.stick?.id === t.identifier) { let x = (t.clientX - this.stick.x) / 52, y = (t.clientY - this.stick.y) / 52; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } this.lx = x; this.ly = y; N.style.transform = `translate(${x * 40}px,${y * 40}px)`; } else if (this.eye?.id === t.identifier) { this.look((t.clientX - this.eye.x) * 0.0062, (t.clientY - this.eye.y) * 0.0048); this.eye.x = t.clientX; this.eye.y = t.clientY; } } }, { passive: false });
    const end = e => { for (const t of e.changedTouches) { if (this.stick?.id === t.identifier) { this.stick = null; this.lx = this.ly = 0; N.style.transform = ''; S.classList.remove('live'); } if (this.eye?.id === t.identifier) this.eye = null; } };
    el.addEventListener('touchend', end); el.addEventListener('touchcancel', end); el.addEventListener('contextmenu', e => e.preventDefault());
    ui.run.addEventListener('pointerdown', e => { e.preventDefault(); this.run = !this.run; ui.run.setAttribute('aria-pressed', this.run); }); ui.use.addEventListener('click', use); // not pointerdown: the click would land on the talk box it opens
    if (matchMedia('(pointer:coarse)').matches) { this.touch = true; document.body.classList.add('touch'); }
  }
  look(x, y) { this.mx += x * this.sens; this.my += y * this.sens; this.lastLook = performance.now(); }
  reset() { this.stick = this.eye = null; this.lx = this.ly = this.mx = this.my = 0; }
  move() { const k = this.k, h = c => k.has(c) ? 1 : 0; let x = h('KeyD') + h('ArrowRight') - h('KeyA') - h('ArrowLeft') + this.lx, y = h('KeyS') + h('ArrowDown') - h('KeyW') - h('ArrowUp') + this.ly; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } return { x, y, run: this.run || k.has('ShiftLeft') || k.has('ShiftRight') }; }
}

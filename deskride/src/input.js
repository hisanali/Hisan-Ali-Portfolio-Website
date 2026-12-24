// Keys ramp smoothly to full, as a thumb does; the touch pads are proportional from the first millimetre.
export class Input {
  constructor(root, on) {
    this.k = new Set(); this.on = on; this.throttle = this.steer = this.brake = 0; this.high = false; this.touch = { steer: 0, throttle: 0, brake: 0, high: false }; this.used = false;
    const map = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', Space: 'stop', ShiftLeft: 'high', ShiftRight: 'high' }, act = { KeyC: 'camera', KeyL: 'lights', KeyR: 'recover', KeyT: 'tidy', KeyG: 'trails', KeyM: 'sound', KeyV: 'garage' };
    let held = 0; const drop = () => { clearTimeout(held); held = 0; }, hold = () => { drop(); held = setTimeout(() => { held = 0; on.home(); }, 900); }; // recover, held down: back to the start
    addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || this.off && !['KeyG', 'KeyM', 'KeyV'].includes(e.code)) return; const a = map[e.code]; if (a) { this.k.add(e.code); this.used = true; e.preventDefault(); } else if (act[e.code] && !e.repeat) { on[act[e.code]](); if (e.code === 'KeyR') hold(); e.preventDefault(); } });
    addEventListener('keyup', e => { this.k.delete(e.code); if (e.code === 'KeyR') drop(); }); const clear = () => { this.k.clear(); Object.assign(this.touch, { steer: 0, throttle: 0, brake: 0 }); root.querySelectorAll('.pad i').forEach(i => i.style.transform = ''); }; this.clear = clear; addEventListener('blur', clear); document.addEventListener('visibilitychange', () => document.hidden && clear()); this.map = map;
    const pad = (el, axis, set) => { const nub = el.querySelector('i'); let id = null; const move = e => { const r = el.getBoundingClientRect(), n = (axis ? r.height : r.width) / 2 - 30, v = axis ? -(e.clientY - r.top - r.height / 2) : e.clientX - r.left - r.width / 2; let t = Math.max(-1, Math.min(1, v / n)); nub.style.transform = axis ? `translateY(${-t * n}px)` : `translateX(${t * n}px)`; t = Math.abs(t) < 0.05 ? 0 : (t - Math.sign(t) * 0.05) / 0.95; set(t); el.setAttribute('aria-valuenow', Math.round(t * 100)); }, end = e => { if (e.pointerId !== id) return; id = null; set(0); nub.style.transform = ''; el.classList.remove('on'); };
      el.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; try { el.setPointerCapture(id); } catch { } el.classList.add('on'); this.used = true; move(e); e.preventDefault(); }); el.addEventListener('pointermove', e => e.pointerId === id && move(e)); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, end); };
    pad(root.querySelector('#steer'), 0, t => this.touch.steer = -t); pad(root.querySelector('#gas'), 1, t => this.touch.throttle = t);
    const b = root.querySelector('#stop'); b.addEventListener('pointerdown', e => { this.touch.brake = 1; try { b.setPointerCapture(e.pointerId); } catch { } e.preventDefault(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, () => this.touch.brake = 0);
    const g = root.querySelector('#gear'); g.addEventListener('click', () => { this.touch.high = !this.touch.high; g.blur(); });
    for (const [id, f] of [['#b-cam', 'camera'], ['#b-light', 'lights'], ['#b-rec', 'recover'], ['#b-tidy', 'tidy'], ['#b-trail', 'trails'], ['#b-sound', 'sound'], ['#b-car', 'garage']]) { const e = root.querySelector(id); if (f === 'recover') { e.addEventListener('pointerdown', hold); for (const t of ['pointerup', 'pointercancel', 'pointerleave']) e.addEventListener(t, drop); } e.addEventListener('click', () => { on[f](); e.blur(); }); }
    root.addEventListener('contextmenu', e => e.preventDefault());
  }
  free(off) { this.off = off; this.clear(); } // hands off the wheel while a panel is open
  is(n) { for (const c of this.k) if (this.map[c] === n) return true; return false; }
  update(dt) {
    if (this.off) { this.throttle = this.steer = this.brake = 0; return this; } const t = this.touch, go = (v, w, up, down) => { const r = (Math.abs(w) > Math.abs(v) && w * v >= 0 ? up : down) * dt; return v + Math.max(-r, Math.min(r, w - v)); };
    const kt = (this.is('f') ? 1 : 0) - (this.is('b') ? 1 : 0), ks = (this.is('l') ? 1 : 0) - (this.is('r') ? 1 : 0);
    this.throttle = t.throttle || go(this.throttle, kt, 3.2, 9); this.steer = t.steer || go(this.steer, ks, 4.2, 7); this.brake = this.is('stop') || t.brake ? 1 : 0; this.high = this.is('high') !== t.high; return this;
  }
}

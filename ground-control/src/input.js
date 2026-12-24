// Keyboard, mouse and touch folded into one state object the game reads each step.
export function createInput(canvas, touchRoot) {
  const keys = new Set(), once = new Set();
  const state = { moveX: 0, moveY: 0, run: false, brake: false, lookX: 0, lookY: 0, touch: matchMedia('(pointer: coarse)').matches, locked: false,
    pressed(code) { const had = once.has(code); once.delete(code); return had; } };
  const game = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyE', 'KeyC', 'ShiftLeft', 'ShiftRight', 'Backquote', 'F3', 'Tab', 'KeyT', 'KeyL']);
  addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (game.has(e.code)) e.preventDefault(); if (!e.repeat) once.add(e.code); keys.add(e.code); });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());

  // mouse look: pointer lock where the browser allows it, plain drag otherwise
  let drag = null;
  canvas.addEventListener('click', () => { if (!state.touch && !state.locked) { try { const r = canvas.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (_) {} } });
  document.addEventListener('pointerlockchange', () => { state.locked = document.pointerLockElement === canvas; });
  addEventListener('mousemove', e => { if (state.locked) { state.lookX += e.movementX; state.lookY += e.movementY; } else if (drag) { state.lookX += e.clientX - drag.x; state.lookY += e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY }; } });
  canvas.addEventListener('mousedown', e => { if (!state.locked) drag = { x: e.clientX, y: e.clientY }; });
  addEventListener('mouseup', () => { drag = null; });

  // touch: left thumb stick, right-hand drag to look, buttons for the rest
  const stick = touchRoot.querySelector('.stick'), knob = stick.querySelector('i'); let sid = null, lid = null, last = null, origin = null;
  const setStick = (x, y) => { state.tx = x; state.ty = y; knob.style.transform = `translate(${x * 34}px, ${-y * 34}px)`; };
  state.tx = 0; state.ty = 0;
  stick.addEventListener('touchstart', e => { e.preventDefault(); const t = e.changedTouches[0]; sid = t.identifier; const r = stick.getBoundingClientRect(); origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, { passive: false });
  canvas.addEventListener('touchstart', e => { e.preventDefault(); if (lid === null) { const t = e.changedTouches[0]; lid = t.identifier; last = { x: t.clientX, y: t.clientY }; } }, { passive: false });
  addEventListener('touchmove', e => { for (const t of e.changedTouches) {
    if (t.identifier === sid) { let x = (t.clientX - origin.x) / 44, y = -(t.clientY - origin.y) / 44; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } setStick(x, y); }
    else if (t.identifier === lid) { state.lookX += (t.clientX - last.x) * 1.6; state.lookY += (t.clientY - last.y) * 1.6; last = { x: t.clientX, y: t.clientY }; } } }, { passive: true });
  const end = e => { for (const t of e.changedTouches) { if (t.identifier === sid) { sid = null; setStick(0, 0); } if (t.identifier === lid) lid = null; } };
  addEventListener('touchend', end); addEventListener('touchcancel', end);
  touchRoot.querySelectorAll('[data-key]').forEach(b => { const code = b.dataset.key;
    b.addEventListener('touchstart', e => { e.preventDefault(); once.add(code); keys.add(code); }, { passive: false });
    b.addEventListener('touchend', e => { e.preventDefault(); keys.delete(code); }, { passive: false });
    b.addEventListener('click', () => once.add(code)); });

  state.read = () => {
    const k = c => keys.has(c) ? 1 : 0;
    state.moveX = Math.max(-1, Math.min(1, k('KeyD') + k('ArrowRight') - k('KeyA') - k('ArrowLeft') + state.tx));
    state.moveY = Math.max(-1, Math.min(1, k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') + state.ty));
    state.run = keys.has('ShiftLeft') || keys.has('ShiftRight') || Math.hypot(state.tx, state.ty) > 0.92;
    state.brake = keys.has('Space');
    const look = [state.lookX, state.lookY]; state.lookX = state.lookY = 0; return look;
  };
  return state;
}

// Keyboard and touch. read() returns {turn, climb, boost, brake} for the simulation.
export const createInput = (root, on) => {
  let latch = false; // a tap shorter than one frame still counts once
  const keys = new Set(), stick = {x: 0, y: 0, id: null}, held = {boost: false, brake: false, lift: false};
  const act = {KeyC: 'camera', KeyP: 'pause', Escape: 'pause', KeyR: 'reset', KeyM: 'sound'};
  const flight = /^(Key[WASDQEV]|Arrow(Up|Down|Left|Right)|Space|Shift(Left|Right))$/;
  addEventListener('keydown', (e) => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (flight.test(e.code)) { if (!e.repeat && /^(Space|KeyW|ArrowUp)$/.test(e.code)) latch = true; keys.add(e.code); e.preventDefault(); } else if (act[e.code] && !e.repeat) { on(act[e.code]); e.preventDefault(); } });
  addEventListener('keyup', (e) => keys.delete(e.code));
  addEventListener('blur', () => { keys.clear(); held.boost = held.brake = held.lift = false; stick.x = stick.y = 0; });
  const pad = root.querySelector('#stick'), nub = root.querySelector('#nub');
  const move = (e) => { const r = pad.getBoundingClientRect(), R = r.width / 2, dx = (e.clientX - r.left - R) / (R * 0.72), dy = (e.clientY - r.top - R) / (R * 0.72), m = Math.max(1, Math.hypot(dx, dy)); stick.x = dx / m; stick.y = dy / m; nub.style.transform = `translate(${stick.x * R * 0.6}px,${stick.y * R * 0.6}px)`; };
  pad.addEventListener('pointerdown', (e) => { stick.id = e.pointerId; pad.setPointerCapture(e.pointerId); move(e); e.preventDefault(); });
  pad.addEventListener('pointermove', (e) => { if (e.pointerId === stick.id) move(e); });
  const up = (e) => { if (e.pointerId !== stick.id) return; stick.id = null; stick.x = stick.y = 0; nub.style.transform = ''; };
  pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
  [['#b-boost', 'boost'], ['#b-brake', 'brake']].forEach(([sel, k]) => { const b = root.querySelector(sel), set = (v) => (e) => { held[k] = v; b.classList.toggle('down', v); e.preventDefault(); }; b.addEventListener('pointerdown', set(true)); ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => b.addEventListener(n, set(false))); });
  root.querySelector('#b-cam').addEventListener('click', () => on('camera'));
  const view = root.querySelector('#view'); view.addEventListener('pointerdown', () => { held.lift = true; latch = true; }); ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => view.addEventListener(n, () => { held.lift = false; }));
  const k = (...c) => (c.some((x) => keys.has(x)) ? 1 : 0), curve = (v) => Math.sign(v) * Math.abs(v) ** 1.4;
  return {read: () => { const tapped = latch; latch = false; return {turn: k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') + curve(stick.x), climb: k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') - curve(stick.y), yaw: k('KeyE') - k('KeyQ'), boost: !!k('ShiftLeft', 'ShiftRight') || held.boost, brake: !!k('Space') || held.brake, lift: tapped || !!k('Space', 'KeyW', 'ArrowUp') || held.lift, back: !!k('KeyV')}; }};
};

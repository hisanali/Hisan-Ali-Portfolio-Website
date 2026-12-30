// Signal Flight, Neon Harbour: page wiring, HUD, sound and the frame loop.
import {create, step, autopilot, recover, gates, line, TUNE} from './sim.js';
import {createView} from './view.js';
import {createInput} from './input.js';
import {MAP, shore} from './world.js';

const $ = (id) => document.getElementById(id), params = new URLSearchParams(location.search), dev = params.has('dev'), manual = params.has('manual');
const store = {get: (k, d) => { try { const v = localStorage.getItem('sf.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set: (k, v) => { try { localStorage.setItem('sf.' + k, JSON.stringify(v)); } catch { /* private mode */ } }};
const touch = matchMedia('(pointer: coarse)').matches || params.has('touch'); document.documentElement.classList.toggle('touch', touch); $('keys-touch').hidden = !touch; $('keys-desk').hidden = touch;
const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;

const opt = {cam: store.get('cam', 'chase'), q: params.get('q') || store.get('q', 'auto'), guide: store.get('guide', true), sound: store.get('sound', true)};
const pickQ = () => (opt.q !== 'auto' ? opt.q : touch || (navigator.hardwareConcurrency || 4) <= 4 ? 'low' : 'medium');
let view, s = create(), state = 'start', demo = false, free = false, last = 0, clock = 0, acc = 0, scale = 1, slow = 0, noteT = 0;

// Sound: an engine tone and short chimes, made in the browser.
const sound = (() => { let ac, osc, gain, filt; const on = () => opt.sound && ac;
  return {start() { if (ac || !opt.sound) { ac && ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); osc = ac.createOscillator(); osc.type = 'sawtooth'; filt = ac.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 500; gain = ac.createGain(); gain.gain.value = 0; osc.connect(filt).connect(gain).connect(ac.destination); osc.start(); },
    engine(speed, live) { if (!ac) return; const t = ac.currentTime; gain.gain.setTargetAtTime(on() && live ? 0.035 : 0, t, 0.1); osc.frequency.setTargetAtTime(48 + speed * 0.75, t, 0.1); filt.frequency.setTargetAtTime(300 + speed * 6, t, 0.1); },
    chime(f, d = 0.18, type = 'sine') { if (!on()) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); }}; })();

const note = (text, sub = '', bad = false) => { const n = $('note'); n.innerHTML = ''; n.append(text); if (sub) { const sm = document.createElement('small'); sm.textContent = sub; n.append(sm); } n.className = 'on' + (bad ? ' bad' : ''); noteT = 1.6; };
const show = (id) => { ['start', 'pause', 'end'].forEach((k) => { $(k).hidden = k !== id; }); $('hud').hidden = id === 'start' || id === 'end'; };

const mini = $('mini').getContext('2d'), mm = (p) => [p.x / MAP.w * 180, p.y / MAP.h * 120];
const coast = (() => { const pts = []; for (let x = 0; x <= MAP.w; x += 60) for (let y = 0; y <= MAP.h; y += 60) if (Math.abs(shore(x, y)) < 34) pts.push({x, y}); return pts; })();
const drawMini = () => { mini.clearRect(0, 0, 180, 120); mini.fillStyle = 'rgba(159,179,217,.5)'; coast.forEach((p) => { const [x, y] = mm(p); mini.fillRect(x, y, 1, 1); }); mini.strokeStyle = 'rgba(74,168,255,.55)'; mini.lineWidth = 1.2; mini.beginPath(); line.forEach((p, i) => { const [x, y] = mm(p); i ? mini.lineTo(x, y) : mini.moveTo(x, y); }); mini.closePath(); mini.stroke();
  const [gx, gy] = mm(gates[s.next]); mini.fillStyle = '#4aa8ff'; mini.beginPath(); mini.arc(gx, gy, 3.2, 0, 7); mini.fill(); const [px, py] = mm(s); mini.save(); mini.translate(px, py); mini.rotate(s.heading); mini.fillStyle = '#fff'; mini.beginPath(); mini.moveTo(0, -5); mini.lineTo(3.5, 4); mini.lineTo(-3.5, 4); mini.fill(); mini.restore(); };
let hudT = 0;
const hud = (dt) => { hudT -= dt; if (hudT > 0) return; hudT = 0.08;
  $('h-gate').textContent = String(gates[s.next].n).padStart(2, '0'); $('h-lap').textContent = free ? '∞' : Math.min(TUNE.laps, s.lap + 1); $('h-time').textContent = fmt(s.time + s.penalty); $('h-score').textContent = s.score.toLocaleString('en'); $('h-mult').textContent = '×' + s.mult;
  $('h-speed').textContent = Math.round(s.speed * 3.6); $('h-alt').textContent = Math.round(s.alt); $('h-boost').style.transform = `scaleX(${s.boost.toFixed(2)})`;
  const sh = $('shields'); if (sh.children.length !== TUNE.shields) sh.innerHTML = '<s></s>'.repeat(TUNE.shields); [...sh.children].forEach((e, i) => e.classList.toggle('off', i >= s.shields));
  const g = gates[s.next], dx = g.x - s.x, dy = g.y - s.y, dist = Math.hypot(dx, dy, g.alt - s.alt); let rel = Math.atan2(dx, -dy) - s.heading; while (rel > Math.PI) rel -= 2 * Math.PI; while (rel < -Math.PI) rel += 2 * Math.PI;
  const a = $('arrow'); a.hidden = Math.abs(rel) < 0.5; if (!a.hidden) { a.style.transform = `rotate(${rel}rad)`; $('h-dist').textContent = Math.round(dist) + ' m'; } drawMini(); };

const events = () => { for (const e of s.events.splice(0)) {
  if (e.type === 'gate') { note(e.centre >= 80 ? 'Perfect' : 'Gate ' + String(e.n).padStart(2, '0'), '+' + e.pts); sound.chime(e.centre >= 80 ? 1320 : 880); }
  else if (e.type === 'miss') { note('Missed gate ' + String(e.n).padStart(2, '0'), `+${TUNE.missPenalty} s`, true); sound.chime(220, 0.3, 'square'); }
  else if (e.type === 'hit') { note('Shield lost', e.what === 'water' ? 'Too low over the water' : 'Clipped the ' + e.what, true); view.bump(1); view.snap(); sound.chime(140, 0.4, 'sawtooth'); }
  else if (e.type === 'reset') { note('Back to the last gate', `+${TUNE.resetPenalty} s`, true); view.bump(1); view.snap(); sound.chime(110, 0.5, 'sawtooth'); }
  else if (e.type === 'lap' && e.lap < TUNE.laps) { note('Lap ' + e.lap, fmt(e.time)); const best = store.get('bestLap', null); if (!demo && (best === null || e.time < best)) store.set('bestLap', e.time); }
  else if (e.type === 'start') note('Go', 'Lap 1 of ' + TUNE.laps);
  else if (e.type === 'finish') finish(); } };

const finish = () => { if (demo) { begin(true); return; } state = 'end'; const total = s.time + s.penalty, best = store.get('best', null), record = best === null || total < best; if (record) store.set('best', total);
  const lapBest = Math.min(...s.laps), old = store.get('bestLap', null); if (old === null || lapBest < old) store.set('bestLap', lapBest);
  $('e-tag').textContent = record ? 'New best time' : 'Race complete'; $('e-time').textContent = fmt(total);
  const rows = [...s.laps.map((l, i) => ['Lap ' + (i + 1), fmt(l)]), ['Penalties', '+' + s.penalty + ' s'], ['Gates', `${s.cleared - 1} of ${gates.length * TUNE.laps}`], ['Score', s.score.toLocaleString('en')], ['Best time', fmt(record ? total : best)]];
  const tb = $('e-table').tBodies[0]; tb.innerHTML = ''; rows.forEach(([a, b]) => { const r = tb.insertRow(); r.insertCell().textContent = a; r.insertCell().textContent = b; }); show('end'); $('b-again').focus(); };

const begin = (asDemo = false) => { s = create(); demo = asDemo; free = false; state = 'fly'; acc = 0; view.snap(); show(null); note(asDemo ? 'Watching a lap' : 'Fly through gate 01', asDemo ? 'Press any key to take over' : ''); sound.start(); $('view').focus(); };
const pause = (v) => { if (state !== 'fly' && state !== 'pause') return; state = v ? 'pause' : 'fly'; show(v ? 'pause' : null); if (v) $('b-resume').focus(); else { last = 0; $('view').focus(); } };
const CAMS = ['chase', 'close', 'cockpit'], QS = ['auto', 'low', 'medium', 'high'], cap = (t) => t[0].toUpperCase() + t.slice(1);
const paint = () => { $('o-cam').textContent = cap(opt.cam); $('o-q').textContent = cap(opt.q); $('o-guide').textContent = opt.guide ? 'On' : 'Off'; $('o-sound').textContent = opt.sound ? 'On' : 'Off'; if (view) view.guide.visible = opt.guide; };
const cycle = (k, list) => { opt[k] = list[(list.indexOf(opt[k]) + 1) % list.length]; store.set(k, opt[k]); paint(); };
const input = createInput(document, (a) => { if (a === 'camera') { cycle('cam', CAMS); if (state === 'fly') note(cap(opt.cam) + ' camera'); } else if (a === 'pause') pause(state === 'fly'); else if (a === 'sound') { cycle('sound', [true, false]); } else if (a === 'reset' && state === 'fly') recover(s) });

const tick = (dt, draw = true) => { clock += dt;
  if (state === 'fly') { acc += dt; let n = 0; const inp = demo ? autopilot(s) : input.read(); if (demo && !manual) { const r = input.read(); if (r.turn || r.climb || r.boost || r.brake) { begin(false); return; } }
    while (acc >= 1 / 120 && n < 8) { step(s, inp, 1 / 120); acc -= 1 / 120; n += 1; } if (n === 8) acc = 0; if (free && s.finished) s.finished = false; events(); if (state !== 'fly') return; hud(dt); }
  if (noteT > 0) { noteT -= dt; if (noteT <= 0) $('note').className = ''; }
  sound.engine(s.speed, state === 'fly'); view.frame(s, opt.cam, dt, clock, draw); };
const loop = (now) => { requestAnimationFrame(loop); const dt = Math.min(0.1, last ? (now - last) / 1000 : 0.016); last = now; if (state === 'pause') return;
  // Picture scale follows frame time: drop resolution when slow, restore when there is room.
  if (state === 'fly' && opt.q === 'auto') { slow = slow * 0.97 + dt * 0.03; if (slow > 1 / 38 && scale > 0.55) { scale -= 0.1; slow = 1 / 55; view.resize(scale); } else if (slow < 1 / 58 && scale < 1) { scale = Math.min(1, scale + 0.05); slow = 1 / 50; view.resize(scale); } }
  tick(dt); };

const boot = () => { view = createView($('view'), pickQ()); view.resize(scale); addEventListener('resize', () => view.resize(scale)); paint(); view.frame(s, 'chase', 0.016, 0);
  const b = $('b-start'); b.disabled = false; b.textContent = 'Start race'; $('b-watch').disabled = false; b.focus(); const best = store.get('best', null); if (best !== null) document.querySelector('#start .small').textContent = `Best time ${fmt(best)}. Arcade mode, early build.`;
  b.onclick = () => begin(false); $('b-watch').onclick = () => begin(true); $('b-again').onclick = () => begin(false); $('b-free').onclick = () => { s.finished = false; free = true; state = 'fly'; show(null); note('Free flight'); $('view').focus(); };
  $('b-pause').onclick = () => pause(true); $('b-resume').onclick = () => pause(false); $('b-restart').onclick = () => begin(false);
  $('o-cam').onclick = () => cycle('cam', CAMS); $('o-guide').onclick = () => cycle('guide', [true, false]); $('o-sound').onclick = () => { cycle('sound', [true, false]); if (opt.sound) sound.start(); };
  $('o-q').onclick = () => { cycle('q', QS); $('o-q').textContent += ' · next start'; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });
  if (dev) window.SF = {get s() { return s; }, set s(v) { s = v; }, get state() { return state; }, view, tick, begin, gates, opt, input};
  if (params.has('demo')) begin(true);
  if (!manual) requestAnimationFrame(loop);
  document.documentElement.dataset.ready = '1'; };
try { boot(); } catch (e) { console.error(e); const b = $('b-start'); b.textContent = 'This device could not start 3D graphics'; }

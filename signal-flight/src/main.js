// Signal Flight, Neon Harbour: page wiring, HUD, sound and the frame loop.
import {create, step, autopilot, tapper, recover, place, gates, line, TUNE, MODES, START, FIRST} from './sim.js';
import {createView} from './view.js';
import {createInput} from './input.js';
import {MAP, shore} from './world.js';

const $ = (id) => document.getElementById(id), params = new URLSearchParams(location.search), dev = params.has('dev'), manual = params.has('manual');
const store = {get: (k, d) => { try { const v = localStorage.getItem('sf.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set: (k, v) => { try { localStorage.setItem('sf.' + k, JSON.stringify(v)); } catch { /* private mode */ } }};
const touch = matchMedia('(pointer: coarse)').matches || params.has('touch'); document.documentElement.classList.toggle('touch', touch); $('keys-touch').hidden = !touch; $('keys-desk').hidden = touch;
const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const opt = {cam: store.get('cam', 'chase'), q: params.get('q') || store.get('q', 'auto'), guide: store.get('guide', true), sound: store.get('sound', true), intro: store.get('intro', true), invert: store.get('invert', false), lefty: store.get('lefty', false), contrast: store.get('contrast', false), large: store.get('large', false), speed: store.get('speed', 1)};
let mode = MODES[params.get('mode')] ? params.get('mode') : store.get('mode', 'arcade');
const pickQ = () => (opt.q !== 'auto' ? opt.q : touch || (navigator.hardwareConcurrency || 4) <= 4 ? 'low' : 'medium');
let view, s = create(mode), state = 'start', demo = false, free = false, last = 0, clock = 0, acc = 0, scale = 1, slow = 0, noteT = 0;

// Sound: an engine tone and short chimes, made in the browser.
const sound = (() => { let ac, osc, gain, filt; const on = () => opt.sound && ac;
  return {start() { if (ac || !opt.sound) { ac && ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); osc = ac.createOscillator(); osc.type = 'sawtooth'; filt = ac.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 500; gain = ac.createGain(); gain.gain.value = 0; osc.connect(filt).connect(gain).connect(ac.destination); osc.start(); },
    engine(speed, live) { if (!ac) return; const t = ac.currentTime; gain.gain.setTargetAtTime(on() && live ? 0.035 : 0, t, 0.1); osc.frequency.setTargetAtTime(48 + speed * 0.75, t, 0.1); filt.frequency.setTargetAtTime(300 + speed * 6, t, 0.1); },
    chime(f, d = 0.18, type = 'sine') { if (!on()) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); }}; })();

const note = (text, sub = '', bad = false) => { const n = $('note'); n.innerHTML = ''; n.append(text); if (sub) { const sm = document.createElement('small'); sm.textContent = sub; n.append(sm); } n.className = 'on' + (bad ? ' bad' : ''); noteT = 1.6; };
const dress = () => { const h = document.documentElement.classList; h.toggle('classic', mode === 'classic'); h.toggle('expert', mode === 'expert'); h.toggle('lefty', opt.lefty); h.toggle('large', opt.large); };
const show = (id) => { dress(); ['start', 'pause', 'end'].forEach((k) => { $(k).hidden = k !== id; }); $('hud').hidden = id === 'start' || id === 'end' || id === 'cine'; $('cine').hidden = id !== 'cine'; };

const mini = $('mini').getContext('2d'), mm = (p) => [p.x / MAP.w * 180, p.y / MAP.h * 120];
const coast = (() => { const pts = []; for (let x = 0; x <= MAP.w; x += 60) for (let y = 0; y <= MAP.h; y += 60) if (Math.abs(shore(x, y)) < 34) pts.push({x, y}); return pts; })();
const drawMini = () => { mini.clearRect(0, 0, 180, 120); mini.fillStyle = 'rgba(159,179,217,.5)'; coast.forEach((p) => { const [x, y] = mm(p); mini.fillRect(x, y, 1, 1); }); mini.strokeStyle = 'rgba(74,168,255,.55)'; mini.lineWidth = 1.2; mini.beginPath(); line.forEach((p, i) => { const [x, y] = mm(p); i ? mini.lineTo(x, y) : mini.moveTo(x, y); }); mini.closePath(); mini.stroke();
  const [gx, gy] = mm(gates[s.next]); mini.fillStyle = '#4aa8ff'; mini.beginPath(); mini.arc(gx, gy, 3.2, 0, 7); mini.fill(); const [px, py] = mm(s); mini.save(); mini.translate(px, py); mini.rotate(s.heading); mini.fillStyle = '#fff'; mini.beginPath(); mini.moveTo(0, -5); mini.lineTo(3.5, 4); mini.lineTo(-3.5, 4); mini.fill(); mini.restore(); };
let hudT = 0;
const hud = (dt) => { hudT -= dt; if (hudT > 0) return; hudT = 0.08;
  const classic = s.mode === 'classic';
  $('h-gate').textContent = String(gates[s.next].n).padStart(2, '0'); $('h-lap').textContent = free ? '∞' : Math.min(TUNE.laps, s.lap + 1); $('h-time').textContent = fmt(s.time + s.penalty); $('h-score').textContent = s.score.toLocaleString('en'); $('h-mult').textContent = classic ? ' gates' : '×' + s.mult;
  $('h-speed').textContent = Math.round(s.speed * 3.6); $('h-alt').textContent = Math.round(s.alt); $('h-boost').style.transform = `scaleX(${s.boost.toFixed(2)})`;
  const sh = $('shields'), max = MODES[s.mode].shields; if (sh.children.length !== max) sh.innerHTML = '<s></s>'.repeat(max); [...sh.children].forEach((e, i) => e.classList.toggle('off', i >= s.shields));
  const g = gates[s.next], dx = g.x - s.x, dy = g.y - s.y, dist = Math.hypot(dx, dy, g.alt - s.alt); let rel = Math.atan2(dx, -dy) - s.heading; while (rel > Math.PI) rel -= 2 * Math.PI; while (rel < -Math.PI) rel += 2 * Math.PI;
  const a = $('arrow'); a.hidden = Math.abs(rel) < 0.5; if (!a.hidden) { a.style.transform = `rotate(${rel}rad)`; $('h-dist').textContent = Math.round(dist) + ' m'; } drawMini(); };

const events = () => { for (const e of s.events.splice(0)) {
  if (e.type === 'gate') { view.flash(e.i); if (s.mode === 'classic') note(String(s.score), s.score % 16 === 0 ? 'Lap ' + s.score / 16 : ''); else note(e.centre >= 80 ? 'Perfect' : 'Gate ' + String(e.n).padStart(2, '0'), '+' + e.pts); sound.chime(e.centre >= 80 ? 1320 : 880); }
  else if (e.type === 'miss') { note('Missed gate ' + String(e.n).padStart(2, '0'), `+${TUNE.missPenalty} s`, true); sound.chime(220, 0.3, 'square'); }
  else if (e.type === 'hit') { note('Shield lost', e.what === 'water' ? 'Too low over the water' : 'Clipped the ' + e.what, true); view.bump(1); view.snap(); sound.chime(140, 0.4, 'sawtooth'); }
  else if (e.type === 'reset') { note('Back to the last gate', `+${TUNE.resetPenalty} s`, true); view.bump(1); view.snap(); sound.chime(110, 0.5, 'sawtooth'); }
  else if (e.type === 'lap' && e.lap < TUNE.laps) { note('Lap ' + e.lap, fmt(e.time)); const best = store.get('bestLap2', null); if (!demo && (best === null || e.time < best)) store.set('bestLap2', e.time); }
  else if (e.type === 'lift') sound.chime(520, 0.06);
  else if (e.type === 'down') { view.bump(1.2); sound.chime(110, 0.5, 'sawtooth'); finishClassic(e); }
  else if (e.type === 'finish') finish(); } };

const KEY = {arcade: 'best2', expert: 'bestX'}, table = (rows) => { const tb = $('e-table').tBodies[0]; tb.innerHTML = ''; rows.forEach(([a, b]) => { const r = tb.insertRow(); r.insertCell().textContent = a; r.insertCell().textContent = b; }); };
const slowed = () => (opt.speed < 1 ? [['Game speed', Math.round(opt.speed * 100) + '% (best times are not kept)']] : []);
const finish = () => { if (demo) { begin(true); return; } state = 'end'; const total = s.time + s.penalty, best = store.get(KEY[s.mode], null), record = opt.speed >= 1 && (best === null || total < best); if (record) store.set(KEY[s.mode], total);
  $('e-tag').textContent = record ? 'New best time' : 'Race complete'; $('e-time').textContent = fmt(total); $('b-free').hidden = false;
  table([...s.laps.map((l, i) => ['Lap ' + (i + 1), fmt(l)]), ['Penalties', '+' + s.penalty + ' s'], ['Gates', `${s.cleared} of ${gates.length * TUNE.laps}`], ['Score', s.score.toLocaleString('en')], ...slowed(), ['Best time', record ? fmt(total) : best === null ? 'none yet' : fmt(best)]]); show('end'); $('b-again').focus(); };
const WHY = {gate: 'Missed the gate', water: 'Touched the water', ground: 'Touched the ground', bridge: 'Touched the bridge', building: 'Touched a building', spire: 'Touched the spire'};
const finishClassic = (e) => { if (demo) { begin(true); return; } state = 'end'; const best = store.get('bestC', 0), record = opt.speed >= 1 && s.score > best; if (record) store.set('bestC', s.score);
  $('e-tag').textContent = record ? 'New best run' : WHY[e.what] || 'Run over'; $('e-time').textContent = s.score + (s.score === 1 ? ' gate' : ' gates'); $('b-free').hidden = true;
  table([['Ended by', (WHY[e.what] || 'A touch').toLowerCase()], ['Time in the air', fmt(s.time)], ['Top speed', Math.round(s.speed * 3.6) + ' km/h'], ...slowed(), ['Best run', Math.max(best, record ? s.score : 0) + ' gates']]); show('end'); $('b-again').focus(); };

// The opening: six shots in twenty seconds, flown by the demo pilot. The last shot eases into the chase camera and hands over without a cut.
const rel = (p, back, up, side) => { const fx = Math.sin(p.heading), fy = -Math.cos(p.heading); return [p.x - fx * back - fy * side, p.alt + up, p.y - fy * back + fx * side]; };
const ease = (u) => u * u * (3 - 2 * u);
const SHOTS = [
  {d: 3.5, li: 6, cam: (p) => ({from: [p.x + 14, 6, p.y + 210], to: [2205, 70, 2800], fov: 30})},
  {d: 3.5, cam: (p) => ({from: rel(p, 34, 7, 8), to: [2200, 46, 2800], fov: 52})},
  {d: 2.6, cam: (p) => ({from: [2172, 10, 2822], to: [p.x, p.alt + 6, p.y], fov: 62})},
  {d: 4, li: 34, cam: (p, u) => ({from: rel(p, 34 - 8 * u, 13, -24), to: rel(p, -40, 2, 4), fov: 50})},
  {d: 3.4, li: -1, cam: (p) => ({from: rel(p, 17, 2.2, 3.5), to: rel(p, -120, 6, 0), fov: 66, roll: calm ? 0 : -p.bank * 0.8})},
  {d: 3, cam: (p, u) => ({from: rel(p, 17, 2.2, 3.5), to: rel(p, -120, 6, 0), fov: 66, roll: calm ? 0 : -p.bank * 0.8, mix: ease(u)})},
];
SHOTS[4].li = (() => { let i = START, d = 0; while (d < (SHOTS[4].d + SHOTS[5].d) * TUNE.cruise) { const a = line[i], b = line[i - 1]; d += Math.hypot(a.x - b.x, a.y - b.y, a.alt - b.alt); i -= 1; } return i; })();
let cine = null; const still = place(create(), SHOTS[0].li);
const startCine = () => { cine = {i: 0, t: 0, total: 0, p: place(create(), SHOTS[0].li)}; state = 'cine'; show('cine'); $('cine').className = 'in'; sound.start(); $('view').focus(); };
const stepCine = (dt) => { cine.t += dt; cine.total += dt; let sh = SHOTS[cine.i];
  if (cine.t >= sh.d) { cine.t -= sh.d; cine.i += 1; sh = SHOTS[cine.i]; if (!sh) { handOver(); return null; } if (sh.li !== undefined) place(cine.p, sh.li); if (cine.i === SHOTS.length - 1) $('cine').className = 'out'; }
  let n = Math.max(1, Math.round(dt * 120)); while (n > 0) { step(cine.p, autopilot(cine.p), dt / Math.max(1, Math.round(dt * 120))); n -= 1; } cine.p.events.length = 0; cine.p.finished = false;
  return sh.cam(cine.p, cine.t / sh.d); };
const handOver = () => { const p = cine.p; s = create(mode); Object.assign(s, {x: p.x, y: p.y, alt: p.alt, heading: p.heading, pitch: p.pitch, bank: p.bank, turn: p.turn, speed: p.speed, safe: 0.5}); cine = null; demo = false; free = false; state = 'fly'; acc = 0; show(null); note(...GO[mode]); $('view').focus(); };

const GO = {classic: ['Tap to lift', 'Space, W or a tap'], arcade: ['Go', 'Gate 06 ahead'], expert: ['Go', 'No assists']};
const begin = (asDemo = false) => { cine = null; s = create(mode); demo = asDemo; free = false; state = 'fly'; acc = 0; view.snap(); show(null); note(...(asDemo ? ['Watching', 'Press any key to take over'] : GO[mode])); sound.start(); $('view').focus(); };
let seen = false; const startRace = () => { if (opt.intro && !calm && !seen) { seen = true; startCine(); } else begin(false); };
const pause = (v) => { if (state !== 'fly' && state !== 'pause') return; state = v ? 'pause' : 'fly'; show(v ? 'pause' : null); if (v) $('b-resume').focus(); else { last = 0; $('view').focus(); } };
const CAMS = ['chase', 'close', 'far', 'cockpit'], QS = ['auto', 'low', 'medium', 'high'], cap = (t) => t[0].toUpperCase() + t.slice(1);
const paint = () => { $('o-cam').textContent = cap(opt.cam); $('o-q').textContent = cap(opt.q); $('o-guide').textContent = opt.guide ? 'On' : 'Off'; $('o-sound').textContent = opt.sound ? 'On' : 'Off'; $('o-intro').textContent = opt.intro ? 'On' : 'Off'; $('o-invert').textContent = opt.invert ? 'S climbs, W dives' : 'W climbs, S dives'; $('o-lefty').textContent = opt.lefty ? 'Right' : 'Left'; $('o-contrast').textContent = opt.contrast ? 'On' : 'Off'; $('o-large').textContent = opt.large ? 'Large' : 'Standard'; $('o-speed').textContent = Math.round(opt.speed * 100) + '%'; dress(); if (view) { view.guide.visible = opt.guide && mode !== 'expert'; view.look.contrast = opt.contrast; view.look.calm = calm; }
  document.querySelectorAll('#modes button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode))); const info = MODE_INFO[mode]; $('mode-text').textContent = info.text; $('keys-desk').innerHTML = info.keys.map(([k, t]) => `<span>${k.split(' ').map((x) => `<kbd>${x}</kbd>`).join('')} ${t}</span>`).join(''); $('keys-touch').innerHTML = info.touch.map((t) => `<span>${t}</span>`).join('');
  const best = mode === 'classic' ? store.get('bestC', 0) : store.get(KEY[mode], null); $('best').textContent = mode === 'classic' ? (best ? `Best run ${best} gates.` : 'One touch ends the run.') : best !== null ? `Best time ${fmt(best)}.` : mode === 'expert' ? 'Gates at true size. One shield.' : 'Three laps. Three shields.'; };
const MODE_INFO = {
  classic: {text: 'Tap to lift. The jet follows the course by itself; you hold its height. It speeds up with every gate, and one touch ends the run.', keys: [['Space', 'or'], ['W', 'lift'], ['C', 'camera'], ['P', 'pause']], touch: ['Tap anywhere to lift']},
  arcade: {text: 'Three laps, sixteen gates of light. The jet levels itself and banks into turns for you.', keys: [['W', 'climb'], ['S', 'dive'], ['A D', 'turn'], ['Shift', 'boost'], ['Space', 'brake'], ['C', 'camera'], ['V', 'look back']], touch: ['Left thumb steers', 'Up on the stick climbs', 'Right thumb: boost and brake']},
  expert: {text: 'Pitch, roll, yaw and throttle are yours. Nothing levels the jet, there is no guide line, and gates are their true size.', keys: [['W S', 'pitch'], ['A D', 'roll'], ['Q E', 'yaw'], ['Shift', 'throttle up'], ['Space', 'throttle down'], ['C', 'camera']], touch: ['Stick: roll and pitch', 'Buttons: throttle up and down']},
};
const cycle = (k, list) => { opt[k] = list[(list.indexOf(opt[k]) + 1) % list.length]; store.set(k, opt[k]); paint(); };
const input = createInput(document, (a) => { if (state === 'cine') { if (a !== 'sound') begin(false); return; } if (a === 'camera') { cycle('cam', CAMS); if (state === 'fly') note(cap(opt.cam) + ' camera'); } else if (a === 'pause') pause(state === 'fly'); else if (a === 'sound') { cycle('sound', [true, false]); } else if (a === 'reset' && state === 'fly' && s.mode !== 'classic') recover(s) });

// Measurements, shown with ?perf: frame rate, worst frame, draw calls, triangles, picture scale, load times and bytes.
const perf = {n: 0, t: 0, worst: 0, fps: 0, ms: 0, on: params.has('perf')};
const bytes = () => { try { return [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')].reduce((a, e) => a + (e.transferSize || e.encodedBodySize || 0), 0); } catch { return 0; } };
const measure = (dt) => { perf.n += 1; perf.t += dt; perf.worst = Math.max(perf.worst, dt); if (perf.t < 0.5) return; perf.fps = perf.n / perf.t; perf.ms = perf.worst * 1000; perf.n = 0; perf.t = 0; perf.worst = 0;
  if (perf.on) { const i = view.renderer.info.render, st = view.stats; $('perf').textContent = `${perf.fps.toFixed(0)} fps · worst ${perf.ms.toFixed(0)} ms\n${i.calls} draws · ${(i.triangles / 1000).toFixed(0)}k triangles\npicture ×${scale.toFixed(2)} · ${pickQ()}\nfirst picture ${st.first} ms · all sectors ${st.sectors || '…'} ms\n${(bytes() / 1024).toFixed(0)} KB transferred`; } };

let lookBack = false;
const tick = (dt, draw = true) => { clock += dt; view.stream(state === 'start' ? 10 : 4); let shot = null;
  if (state === 'start') { view.frame(still, 'chase', dt, clock, draw, SHOTS[0].cam(still, 0)); return; }
  if (state === 'cine') { shot = stepCine(dt); if (!shot) { view.frame(s, opt.cam, dt, clock, draw); return; } sound.engine(cine.p.speed, true); view.frame(cine.p, 'chase', dt, clock, draw, shot); return; }
  if (state === 'fly') { acc += dt; let n = 0; const raw = input.read(), inp = demo ? (s.mode === 'classic' ? tapper(s) : autopilot(s)) : raw; if (opt.invert && !demo) inp.climb = -inp.climb; lookBack = raw.back && !demo; if (demo && !manual && (raw.turn || raw.climb || raw.boost || raw.brake || raw.lift)) { begin(false); return; }
    while (acc >= 1 / 120 && n < 8) { step(s, inp, opt.speed / 120); acc -= 1 / 120; n += 1; } if (n === 8) acc = 0; if (free && s.finished) s.finished = false; events(); if (state !== 'fly') return; hud(dt); }
  if (noteT > 0) { noteT -= dt; if (noteT <= 0) $('note').className = ''; }
  sound.engine(s.speed, state === 'fly'); const cam = lookBack && state === 'fly' ? 'back' : opt.cam; $('canopy').hidden = !(cam === 'cockpit' && state === 'fly'); view.frame(s, cam, dt, clock, draw); };
const loop = (now) => { requestAnimationFrame(loop); const dt = Math.min(0.1, last ? (now - last) / 1000 : 0.016); last = now; if (state === 'pause') return; measure(dt);
  // Picture scale follows frame time: drop resolution when slow, restore when there is room.
  if ((state === 'fly' || state === 'cine') && opt.q === 'auto') { slow = slow * 0.97 + dt * 0.03; if (slow > 1 / 38 && scale > 0.55) { scale -= 0.1; slow = 1 / 55; view.resize(scale); } else if (slow < 1 / 58 && scale < 1) { scale = Math.min(1, scale + 0.05); slow = 1 / 50; view.resize(scale); } }
  tick(dt); };

const boot = () => { view = createView($('view'), pickQ()); view.resize(scale); addEventListener('resize', () => view.resize(scale)); paint(); view.stream(12); view.frame(still, 'chase', 0.016, 0, true, SHOTS[0].cam(still, 0)); $('perf').hidden = !perf.on;
  const b = $('b-start'); b.disabled = false; b.textContent = 'Start race'; $('b-watch').disabled = false; b.focus(); document.querySelectorAll('#modes button').forEach((mb) => { mb.onclick = () => { mode = mb.dataset.mode; store.set('mode', mode); s = create(mode); paint(); }; });
  b.onclick = startRace; $('b-watch').onclick = () => begin(true); $('b-again').onclick = () => begin(false); $('b-free').onclick = () => { s.finished = false; free = true; state = 'fly'; show(null); note('Free flight'); $('view').focus(); };
  $('b-pause').onclick = () => pause(true); $('b-resume').onclick = () => pause(false); $('b-restart').onclick = () => begin(false);
  $('b-skip').onclick = () => begin(false); $('o-intro').onclick = () => cycle('intro', [true, false]); $('o-invert').onclick = () => cycle('invert', [false, true]); $('o-lefty').onclick = () => cycle('lefty', [false, true]); $('o-contrast').onclick = () => cycle('contrast', [false, true]); $('o-large').onclick = () => cycle('large', [false, true]); $('o-speed').onclick = () => cycle('speed', [1, 0.85, 0.7]); $('b-menu').onclick = $('b-modes').onclick = () => { state = 'start'; cine = null; show('start'); paint(); $('b-start').focus(); }; $('o-cam').onclick = () => cycle('cam', CAMS); $('o-guide').onclick = () => cycle('guide', [true, false]); $('o-sound').onclick = () => { cycle('sound', [true, false]); if (opt.sound) sound.start(); };
  $('o-q').onclick = () => { cycle('q', QS); $('o-q').textContent += ' · next start'; };
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); }); $('view').addEventListener('pointerdown', () => { if (state === 'cine' && cine.total > 0.6) begin(false); });
  if (dev) window.SF = {get s() { return s; }, set s(v) { s = v; }, get state() { return state; }, get cine() { return cine; }, view, tick, begin, startRace, gates, opt, input, paint, get mode() { return mode; }, set mode(v) { mode = v; s = create(mode); paint(); }, perf, bytes, START, FIRST};
  if (params.has('demo')) begin(true);
  if (!manual) requestAnimationFrame(loop);
  document.documentElement.dataset.ready = '1'; };
try { boot(); } catch (e) { console.error(e); const b = $('b-start'); b.textContent = 'This device could not start 3D graphics'; }

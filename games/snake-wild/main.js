import * as THREE from 'three';
import { World } from './world.js';
import { CAVE, FALL, shared } from './shading.js';
import { ARENA, POOL, WATER, poolDistance, streamX, swampDistance } from './terrain.js';
import { Attract, Classic, Survival } from './modes.js';
import { Controls, Hud } from './hud.js';
import { Sound } from './audio.js';
import { Photo } from './photo.js';
import { bite } from './view.js';
import { clamp, damp, lerp, smooth, wrap } from './util.js';

const REASONS = { edge: 'You left the clearing', tail: 'You ran into your own tail', hunger: 'You went hungry', hawk: 'The hawk caught you', crocodile: 'The crocodile caught you' };
const memory = { get: (k, d) => { try { return localStorage.getItem(`snake-wild-${k}`) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(`snake-wild-${k}`, v); } catch { /* private browsing */ } } };

export class Game {
  constructor(root, { base, visible, onScore = () => {}, debug = false }) {
    this.visible = visible; this.onScore = onScore; this.debug = debug; this.state = 'loading'; this.base = base; this.look = { classic: 0, survival: 0 };
    this.scores = { classic: +memory.get('best-classic', 0), survival: +memory.get('best-survival', 0) }; this.still = matchMedia('(prefers-reduced-motion: reduce)').matches; this.sky = +memory.get('sky', 0) || 0;
    this.hud = new Hud(root, (a) => this.act(a)); this.hud.state('loading'); this.sound = new Sound(base); this.sound.on = memory.get('sound', '1') === '1'; this.hud.sound(this.sound.on);
    this.controls = new Controls(this.hud, () => (this.visible() ? this.state : ''), (a) => this.act(a)); this.photo = new Photo(this);
    const coarse = matchMedia('(pointer: coarse)').matches, wanted = new URLSearchParams(location.search).get('snaketier'); let tier = wanted ?? memory.get('tier', coarse || (navigator.deviceMemory || 8) <= 4 ? 1 : 2);
    this.world = new World(this.hud.canvas, clamp(+tier || 0, 0, 2)); this.fixed = wanted != null; this.eye = new THREE.Vector3(0, 4, 8); this.aim = new THREE.Vector3(); this.yaw = 0; this.frames = [];
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.hold(); }); window.addEventListener('games:pause', () => this.hold());
    this.hud.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.hold(); this.lost = true; }); this.hud.canvas.addEventListener('webglcontextrestored', () => { this.lost = false; });
    new ResizeObserver(() => this.fit()).observe(root); this.root = root; this.load();
  }
  async load() {
    try {
      await this.world.load(this.base, (v) => this.hud.progress(v * .9)); this.fit(); this.world.weather.calm = this.still; this.world.weather.open(this.sky); this.start('attract'); this.film(1, true); this.world.update(.016, this.focus, 16);
      await this.world.renderer.compileAsync(this.world.scene, this.world.camera); this.hud.progress(1); this.state = 'menu'; this.hud.best(this.scores); this.hud.state('menu'); this.last = performance.now(); if (!this.debug) requestAnimationFrame((t) => this.frame(t)); this.ready = true;
    } catch (error) { console.error(error); this.hud.fail(); }
  }
  fit() { const r = this.root.getBoundingClientRect(); if (r.width && this.world.air) { this.world.resize(r.width, r.height); this.frameArena(); this.photo.dirty = true; } }
  // How far back the camera must be for the whole clearing to fit.
  frameArena() {
    const c = this.world.camera.clone(), corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => new THREE.Vector3(x * (ARENA.x + 1), .4, z * (ARENA.z + .9))); c.fov = 36; c.updateProjectionMatrix();
    for (let d = 26; d < 100; d += .5) { c.position.set(0, d * .972, d * .235); c.lookAt(0, 0, 0); c.updateMatrixWorld(); if (corners.every((p) => { const q = p.clone().project(c); return Math.abs(q.x) < .97 && q.y < .93 && q.y > -.97; })) { this.arenaDistance = d; return; } } this.arenaDistance = 100;
  }
  start(name) {
    this.photo.close(); this.mode?.dispose(); this.hud.say(''); this.hud.aim(null); this.hud.clock(null); this.controls.clear(); const Kind = { classic: Classic, survival: Survival, attract: Attract }[name];
    this.mode = new Kind(this.world, this.sound, (what, detail) => this.hear(what, detail)); this.yaw = this.world.python.heading; this.cut = true; this.fell = 0;
    if (name !== 'attract') { const w = this.world.weather; if (this.opened) w.open(w.i + 1); this.opened = true; memory.set('sky', (w.i + 1) % 4); this.state = 'playing'; this.hud.shown = null; this.hud.energy(100); this.hud.pool('', 1); this.way = 0; this.found = {}; this.hud.score(0, this.scores[name]); this.onScore(0); this.hud.state('playing', name, this.controls.touch); this.hud.canvas.focus({ preventScroll: true }); }
    if (name === 'survival' && !+memory.get('hid', 0)) this.hud.say('When a hawk circles, hide in tall ferns', '', 6); // until it has worked once
  }
  act(a) {
    if (!this.ready) return; const playing = this.mode?.name;
    if (a === 'classic' || a === 'survival') { this.sound.start(); this.start(a); }
    else if (a === 'retry') { if (playing !== 'attract') { this.sound.start(); this.start(playing); } }
    else if (a === 'pause') this.hold();
    else if (a === 'resume') { if (this.state === 'paused') { this.state = 'playing'; this.hud.state('playing', playing, this.controls.touch); this.last = performance.now(); this.sound.start(); this.hud.canvas.focus({ preventScroll: true }); } }
    else if (a === 'photo') { if (this.state === 'playing' && !this.mode.over) this.hold(); if (this.state !== 'paused') return; this.state = 'photo'; this.hud.state('photo', playing); this.photo.open(); this.photo.draw(); this.hud.q('[data-act="snap"]').focus({ preventScroll: true }); }
    else if (a === 'back') { if (this.state !== 'photo') return; this.photo.close(); this.state = 'paused'; this.drawn = false; this.cut = true; this.film(.001); this.world.update(0, this.focus, this.span); this.world.render(); this.drawn = true; this.hud.state('paused', playing); this.hud.q('[data-act="photo"]').focus({ preventScroll: true }); }
    else if (a === 'snap') { if (this.state !== 'photo' || this.snapping) return; this.snapping = true; this.photo.save().catch(() => false).then((ok) => { this.snapping = false; if (ok != null) this.hud.note(ok ? 'Picture saved' : 'The picture could not be saved'); }); }
    else if (a.startsWith('look:')) this.photo.key(a.slice(5));
    else if (a === 'menu') { this.start('attract'); this.state = 'menu'; this.hud.best(this.scores); this.hud.state('menu'); this.hud.q('.wild-menu button').focus({ preventScroll: true }); }
    else if (a === 'skip') { if (this.state === 'playing') this.mode.grip?.skip(); }
    else if (a === 'camera') { this.look[playing] = (this.look[playing] + 1) % (playing === 'survival' ? 3 : 2); }
    else if (a === 'touch') this.hud.state(this.state, playing, true);
    else if (a === 'sound') { this.sound.set(!this.sound.on); memory.set('sound', this.sound.on ? '1' : '0'); this.hud.sound(this.sound.on); if (this.sound.on) this.sound.start(); }
  }
  hold() { this.controls.clear(); this.sound.suspend(); if (this.state !== 'playing') return; this.state = 'paused'; this.hud.panel('Paused', { score: this.mode.score }); this.hud.state('paused', this.mode.name); if (this.visible()) this.hud.q('[data-act="resume"]').focus({ preventScroll: true }); }
  hear(what, detail) {
    const name = this.mode.name, h = this.hud;
    if (what === 'pool') { if (detail === 'near') { if (+memory.get('dived', 0) < 3) h.say(this.controls.touch ? 'Tap the wave button to dive' : 'Press E to dive', '', 5); } else if (detail === 'down') { memory.set('dived', +memory.get('dived', 0) + 1); h.say(''); } else if (detail === 'air') h.say('Come up for air', 'warn', 4); else h.say(''); }
    else if (what === 'tree') { const n = +memory.get('climbed', 0), t = this.controls.touch; if (detail === 'near') { if (n < 3) h.say(t ? 'Tap the tree button to climb' : 'Press E to climb', '', 5); } else if (detail === 'up') { memory.set('climbed', n + 1); h.say(''); } else if (detail === 'rest') { if (n < 5) h.say('Hidden. Strike prey passing below', '', 6); } else if (detail === 'blocked') h.say('No room to climb from here', '', 3); else h.say(''); }
    else if (what === 'shed') h.say(detail === 'ripe' ? 'Your skin is loose. Rub past a rock or tree' : detail === 'off' ? 'Keep crawling out of the old skin' : 'Fresh skin. 40 points and energy', detail === 'done' ? 'safe' : '', detail === 'ripe' ? 7 : 4);
    else if (what === 'score') { h.score(this.mode.score, this.scores[name]); this.onScore(this.mode.score); }
    else if (what === 'hawk') { if (detail === 'warn') h.say('Hawk! Hide in the lit ferns', 'warn'); else if (detail === 'safe') { h.say('The hawk lost you', 'safe', 2.4); memory.set('hid', 1); } else if (detail === 'hit') h.say('Caught in the open. Hide in ferns next time', 'warn', 3.2); if (detail !== 'warn') { h.aim(null); h.clock(null); } }
    else if (what === 'croc') { if (detail === 'seen') { if (+memory.get('croc', 0) < 4) { memory.set('croc', +memory.get('croc', 0) + 1); h.say('A crocodile lives here. Watch for ripples', 'warn', 5); } } else if (detail === 'there') { if (+memory.get('basker', 0) < 4) { memory.set('basker', +memory.get('basker', 0) + 1); h.say('A crocodile is resting here. Keep away from its head', 'warn', 5); } } else if (detail === 'hiss') h.say('Keep clear of its jaws', 'warn', 3); else if (detail === 'bite') { this.ache = 1; if (this.controls.touch && !this.still) navigator.vibrate?.([70, 60, 40, 60, 40]); } if (detail === 'bite') h.say('Bitten! Get away', 'warn', 3); else if (detail === 'missed' || detail === 'lost') h.say('You got away', 'safe', 2.4); if (detail !== 'seen' && detail !== 'there' && detail !== 'hiss' && detail !== 'warn') h.aim(null); }
    else if (what === 'over') { const s = this.mode.score, record = s > this.scores[name]; if (record) { this.scores[name] = s; memory.set(`best-${name}`, s); } this.fell = .85; this.record = record; h.say(''); h.aim(null); h.clock(null); this.controls.clear(); }
  }
  // One simulation tick; also the entry point for the automated play tests.
  tick(dt, input) {
    const m = this.mode; if (this.state === 'paused' || this.state === 'photo') return;
    if (m.name === 'survival') { m.step(dt, input.angle == null ? input : { ...input, angle: input.angle + Math.PI / 2 }, this.bearing); this.hud.energy(m.energy); this.hud.skip(!!m.grip && m.grip.phase !== 'free' && m.grip.time > .5); this.hud.hurt(this.ache = m.lurker.state === 'hold' ? .85 + .15 * Math.cos(m.lurker.t * 9) : Math.max(0, (this.ache || 0) - dt * .8)); this.hud.starve(this.still ? m.over ? 0 : clamp((30 - m.energy) / 30) : m.over ? 0 : this.starving(m.energy, dt)); this.hud.pool(m.under ? 'under' : m.near ? 'near' : m.aloft ? (m.aloft.phase === 'down' ? '' : 'aloft') : m.tree && !this.world.python.climbing ? 'tree' : '', m.breath); const r = m.refuge(), p = this.world.python.pos;
      if (m.lurker.angry && !m.over) { const a = Math.atan2(p.z - POOL.z, p.x - POOL.x); this.hud.say('Crocodile! Get out of the water', 'warn'); this.hud.clock(null); this.hud.aim(a - this.bearing - Math.PI / 2); }
      else if (r) { this.hud.clock(r.left); if (r.safe) { this.hud.say('Hidden. Wait for the hawk to leave', 'safe'); this.hud.aim(null); } else { this.hud.say(r.pool ? 'Hawk! Dive into the pool' : r.cave ? 'Hawk! Hide under the roots' : 'Hawk! Hide in the lit ferns', 'warn'); this.hud.aim(Math.atan2(r.z - p.z, r.x - p.x) - this.bearing - Math.PI / 2); } }
      // Once a run, an arrow to the water, for anyone who has not been there yet.
      else if (!m.dived && (this.den || 0) < .2 && this.world.python.moult.phase !== 'off' && !m.aloft && !m.tree && !m.over && m.time > 9 && this.way < 8) { const far = Math.hypot(POOL.x - p.x, POOL.z - p.z) > 16; if (!this.way && far) this.hud.say('A clear pool is this way'); const cut = this.way && this.hud.said !== 'A clear pool is this way'; this.way = far && !cut ? this.way + dt : 99; this.hud.aim(this.way < 8 ? Math.atan2(POOL.z - p.z, POOL.x - p.x) - this.bearing - Math.PI / 2 : null); if (this.way >= 8 && !cut) this.hud.say(''); }
      else if (!r && !m.over) this.discover(p); }
    else m.step(dt, input);
    if (this.state === 'playing' && m.over && (this.fell -= dt) <= 0) { this.state = 'over'; this.hud.panel(REASONS[m.over], { score: m.score, record: this.record, over: true }); this.hud.state('over', m.name); this.hud.q('[data-act="retry"]').focus({ preventScroll: true }); }
  }
  // The places further out say what they are, once each run, when the snake comes upon them.
  discover(p) {
    const f = this.found; if (this.hud.alert.classList.contains('is-on')) return; const tell = (k, text) => { f[k] = 1; this.hud.say(text, '', 5); };
    if (!f.cave && Math.hypot(p.x - CAVE.x, p.z - CAVE.z) < CAVE.r - .8) tell('cave', 'A cave. No hawk can reach you here');
    else if (!f.fall && Math.hypot(p.x - FALL.x, p.z - FALL.z) < 17) tell('fall', 'You found the waterfall');
    else if (!f.swamp && p.z > 50 && swampDistance(p.x, p.z) < 1) tell('swamp', 'The swamp. Watch for crocodiles');
    else {
      const m = this.mode, near = (kind, d) => m.prey.some((q) => q.kind === kind && !q.gone && !q.aloft && Math.hypot(q.x - p.x, q.z - p.z) < d); if (m.time < (m.hush || 0)) return; const said = Object.keys(f).length;
      if (!m.under && !f.bird && near('bird', 13)) tell('bird', 'A ground bird. Creep up slowly or it will fly');
      else if (!m.under && !f.lizard && near('lizard', 9)) tell('lizard', 'A lizard. It sits still, then runs fast');
      else if (!m.under && !f.turtle && m.turtles.all.some((b) => b.do === 'bask') && m.turtles.near < 12) tell('turtle', 'A turtle in the sun. Too hard to eat');
      else if (!m.under && !f.elder && m.elders.near < 11) tell('elder', 'A giant old turtle. It is harmless. You can crawl over it');
      else if (!f.fish && m.under) tell('fish', 'Small fish live down here. Strike to catch one');
      else if (!f.flies && this.world.weather.glow.value > .8) tell('flies', 'Evening. The fireflies are out');
      if (Object.keys(f).length > said) m.hush = m.time + 14;
    }
  }
  // How far in under the great fig the head is: 0 outside, 1 well inside.
  shaded(h) { const d = Math.hypot(h.x - CAVE.x, h.z - CAVE.z); if (d > CAVE.r + 5) return 0; const door = Math.hypot(h.x - CAVE.dx, h.z - CAVE.dz); return Math.max(smooth(CAVE.r + .2, CAVE.r - 1.8, d), smooth(4, 1.4, door) * smooth(.3, .8, Math.abs(Math.cos(this.yaw - CAVE.door)))); }
  // Nothing is ever looked at through the wall of roots: the eye comes in along its own line of sight until the way is clear.
  indoors(from, e) {
    if (Math.hypot(from.x - CAVE.x, from.z - CAVE.z) > CAVE.r + 17) return; const R = CAVE.r, n = 40, y0 = Math.max(from.y, CAVE.floor + .5), free = (x, y, z) => { const dx = x - CAVE.x, dz = z - CAVE.z, q = Math.hypot(dx, dz, (y - CAVE.floor) * R / CAVE.dome) / R; if (q < .87) return true; if (q > 1.19 && Math.hypot(dx, dz) > 3.4) return true; const a = Math.abs(wrap(Math.atan2(dz, dx) - CAVE.door)) / CAVE.gap; return a < .86 && y < CAVE.floor + CAVE.tall * Math.sqrt(1 - a * a) - .55; };
    let ok = 0; for (let i = 1; i <= n; i++) { const t = i / n; if (!free(lerp(from.x, e.x, t), lerp(y0, e.y, t), lerp(from.z, e.z, t))) { if (t * Math.hypot(e.x - from.x, e.z - from.z) > .9) break; } else ok = t; } if (ok < 1) e.set(lerp(from.x, e.x, ok), lerp(y0, e.y, ok), lerp(from.z, e.z, ok));
  }
  film(dt, snap = this.cut) {
    const w = this.world, p = w.python, h = p.pos, m = this.mode, c = w.camera, portrait = c.aspect < 1.12, head = new THREE.Vector3(h.x, p.y[0] || .4, h.z), eye = new THREE.Vector3(), aim = new THREE.Vector3(); let fov = 46, rate = 5, cut = 1, span = 17, fog = .019; w.sight = null;
    if (m.name === 'classic') {
      fov = 36; const near = portrait !== !!this.look.classic, d = near ? (portrait ? 27 / Math.max(.46, c.aspect) * .62 : 21) : this.arenaDistance; cut = 0; fog = .0035; rate = 3.2; span = near ? 17 : 21.5;
      if (near) { const vh = Math.tan(fov * Math.PI / 360) * d, lx = Math.max(0, ARENA.x + 2.4 - vh * c.aspect), lz = Math.max(0, ARENA.z + 2.6 - vh); aim.set(clamp(h.x + Math.cos(p.travel) * 1.6, -lx, lx), 0, clamp(h.z + Math.sin(p.travel) * 1.6, -lz, lz)); } if (m.over) aim.lerp(head, .35);
      eye.set(aim.x, d * .972, aim.z + d * .235);
    } else if (m.name === 'survival') {
      const view = this.look.survival, girth = p.girth - .37; this.yaw = snap ? p.travel : this.yaw + wrap(p.travel - this.yaw) * (1 - Math.exp(-(m.grip ? 0 : m.strike || m.coiling ? .25 : clamp(p.speed / 4.7) * 1.55) * dt));
      const [back, up, ahead] = [[8.2, 7.4, 2.4], [6.5, 15.5, 1.6], [5.6, 2.5, 3]][view].map((v, i) => v * (1 + girth * (i < 2 ? 1.1 : .3)) * (portrait && i < 2 ? 1.28 : 1)); fov = view === 2 ? 50 : 46; if (view === 1) span = 20; fog = view === 1 ? .012 : .019;
      const fx = Math.cos(this.yaw), fz = Math.sin(this.yaw); aim.set(h.x + fx * ahead, .3, h.z + fz * ahead); eye.set(h.x - fx * back, up, h.z - fz * back); { const k = this.den = snap ? this.shaded(h) : damp(this.den || 0, this.shaded(h), 3, dt); if (k > .005) { const b = (portrait ? 5 : 4.3) * (1 + girth * .7); eye.lerp(new THREE.Vector3(h.x - fx * b, head.y + 1.75 + girth * .6, h.z - fz * b), k); aim.lerp(new THREE.Vector3(h.x + fx * 2.2, head.y + .25, h.z + fz * 2.2), k); fov = lerp(fov, portrait ? 66 : 56, k); } }
      eye.y = Math.max(eye.y, w.terrain.groundHeight(eye.x, eye.z) + 1.4 - .5 * this.den); rate = 4.6 + 2 * this.den;
      // Follow it under: close behind, kept inside the basin, and never resting on the waterline itself.
      const B = m.lurker, fast = B.hurt && (B.state === 'hold' || (B.state === 'release' && B.t < .5)); if (!fast || !this.under) this.under = !fast && p.sunk > (this.under ? .3 : .55); else this.under = p.c[B.loop(B.hurt.s) * 3 + 1] < WATER + .15; // a bite is watched from the side of the surface it began on
      if (this.under) { const near = view === 2 ? .8 : view === 1 ? 1.3 : 1, dist = (4.7 + girth * 4) * near; const side = portrait ? 1.9 + girth : 1.1 + girth; fov = portrait ? 74 : 56; fog = .002; rate = 3.6; this.round = this.past(dt, snap, fast, dist, side, (1.05 + girth) * near); const gx = Math.cos(this.bearing), gz = Math.sin(this.bearing), d = dist * (this.closer || 1); eye.set(h.x - gx * d - gz * side, p.y[0] + (1.05 + girth) * near, h.z - gz * d + gx * side); const on = 1.4 * Math.cos(this.round); aim.set(h.x + fx * on, p.y[0] - .12, h.z + fz * on); this.inside(eye); }
      else { this.round = snap ? 0 : damp(this.round || 0, 0, 2, dt); this.closer = 1; this.turn = 0; this.way2 = null; }
      // Up a tree it stands off to one side of the branch, so the trunk and the coils are both in view.
      if (p.climbing && !p.coil) { const q = m.aloft?.q || m.lastTree; if (q) { m.lastTree = q; const lift = m.lifted = damp(m.lifted || 0, m.aloft && (m.aloft.phase !== 'up' || p.y[0] - w.terrain.height(h.x, h.z) > 1) ? 1 : 0, 2.2, dt); if (lift > .01) { const b = q.at(3), dist = (view === 1 ? 10.5 : view === 2 ? 6 : 8) * (1 + girth * .5) * (portrait ? 1.35 : 1), a = this.perchView(q, b, dist, m), mx = lerp(h.x, b.x, .45), mz = lerp(h.z, b.z, .45); eye.lerp(new THREE.Vector3(mx + Math.cos(a) * dist, w.terrain.groundHeight(mx, mz) + (view === 1 ? 5.4 : view === 2 ? 1.5 : 3), mz + Math.sin(a) * dist), lift); aim.lerp(new THREE.Vector3(mx, w.terrain.groundHeight(mx, mz) + 2.5, mz), lift); rate = lerp(rate, 1.7, lift); this.yaw += wrap(Math.atan2(aim.z - eye.z, aim.x - eye.x) - this.yaw) * (1 - Math.exp(-1.7 * dt)); if (snap) this.yaw = Math.atan2(aim.z - eye.z, aim.x - eye.x); } } this.aside(eye); } else m.lifted = 0;
      // A bite is watched from its open side, close in; then the view goes back to following.
      const L = m.lurker, held = !m.over && L.hurt && (L.state === 'hold' || (L.state === 'release' && L.t < .45)), on = held && !this.still; this.part = snap && !held ? 0 : damp(this.part || 0, held ? 1 : 0, held ? 9 : 2, dt); if (held) this.torn = L.hurt; this.near = snap && !on ? 0 : damp(this.near || 0, on ? 1 : 0, on ? 5 : 1.8, dt);
      const at = on || (this.near > .01 && this.seen) ? L.loop((on ? L.hurt : this.seen).s) * 3 : -1; if (at >= 0) {
        const x = p.c[at], y = p.c[at + 1], z = p.c[at + 2], e = this.close ||= new THREE.Vector3(); this.away = (this.under ? 3.3 : 4.1) * (1 + girth * .8) * (portrait ? 1.35 : 1);
        if (on && this.seen !== L.hurt) { this.seen = L.hurt; this.arc = Math.atan2(this.eye.z - z, this.eye.x - x); this.slope = .5; this.side = null; this.sweep = 0; }
        if (on && L.t > .1 && (!this.side || (L.t > this.side.t + .5 && L.state === 'hold'))) { this.side = this.openSide(L, portrait, this.side ? .5 : 2.2); this.side.of = L.state; this.side.t = L.t; if (this.side.cut) { this.arc = this.side.a; this.slope = this.side.up; this.sweep = 0; this.near = 1; this.stand(this.eye, x, y, z, this.arc, this.slope, this.away); this.aim.set(x, y + .1, z); } } // the struggle moves things about: look again as it goes on
        if (this.side) { const q = 1 - Math.exp(-7 * dt); { const d = this.side.a - this.arc; this.sweep = damp(this.sweep || 0, clamp(d * 3.5, -2.4, 2.4), 7, dt); this.arc += snap ? d : this.sweep * dt; } this.slope += (this.side.up - this.slope) * q; }
        this.stand(e, x, y, z, this.arc, this.slope, this.away); eye.lerp(e, this.near); aim.lerp(e.set(x, y + .1, z), this.near * .95); rate = lerp(rate, 9, this.near);
      }
      // So is a catch: from where the jaws and the prey both show once the wrap is closed.
      const g = m.over ? null : m.grip; this.hug = snap && !g ? 0 : damp(this.hug || 0, g && !this.still && (g.phase !== 'free' || g.wound > .4) ? 1 : 0, g?.phase === 'free' ? 2.4 : 3.2, dt);
      if (g && this.gripped !== g) { this.gripped = g; this.clasp = Math.atan2(this.eye.z - g.O.z, this.eye.x - g.O.x); this.clear2 = this.catchView(g, portrait); }
      if (this.gripped && this.hug > .01) { const v = this.clear2, O = (this.knot ||= new THREE.Vector3()), e = this.close ||= new THREE.Vector3(); if (g) O.copy(g.O); this.room = damp(this.room || 1.3, g && (g.phase === 'eat' || g.phase === 'undo' || g.fed) ? .62 : 1.3, 3.4, dt); // stands back while the body is still rolling
        this.clasp += clamp(wrap(v.a - this.clasp) * 6 * dt, -4 * dt, 4 * dt); this.stand(e, O.x, O.y, O.z, this.clasp, v.up, v.d * this.room); eye.lerp(e, this.hug); aim.lerp(e.set(O.x - Math.cos(this.gripped.yaw) * (portrait ? .56 : .32), O.y - .06 - (portrait ? .12 : 0), O.z - Math.sin(this.gripped.yaw) * (portrait ? .56 : .32)), this.hug); rate = lerp(rate, 9, this.hug); fov = lerp(fov, 42, this.hug); if (!L.hurt) { this.part = this.hug; this.torn = null; w.sight = (this.gaze ||= new THREE.Vector3()).copy(O).lerp(head, 1 - this.hug); } }
      // Leaves between the eye and the bite draw apart, and close again afterwards.
      if (this.part > .01 && this.torn) { const k = L.loop(this.torn.s) * 3; w.sight = (this.gaze ||= new THREE.Vector3()).set(p.c[k], p.c[k + 1], p.c[k + 2]).lerp(head, 1 - this.part); }
      if (m.jolt > 0 && !this.still) { eye.x += (Math.random() - .5) * m.jolt * .7; eye.y += (Math.random() - .5) * m.jolt * .7; }
    } else {
      const a = p.travel + 1.15 + Math.sin(w.time * .07) * .5, d = portrait ? 8.8 : 6.6; fov = 36; rate = .9; cut = .6; fog = .024; eye.set(h.x + Math.cos(a) * d, 1.55 + .35 * Math.sin(w.time * .11), h.z + Math.sin(a) * d); eye.y += Math.max(WATER, w.terrain.groundHeight(eye.x, eye.z)) * .8; aim.copy(head); aim.y += .1; const side = new THREE.Vector3(Math.sin(a), 0, -Math.cos(a)); if (portrait) aim.y -= .95; else aim.addScaledVector(side, document.documentElement.dir === 'rtl' ? 1.05 : -1.05); const on = portrait ? 1.15 : .5; aim.x += Math.cos(p.travel) * on; aim.z += Math.sin(p.travel) * on; if (this.still) rate = 3;
    }
    const k = snap ? 1 : 1 - Math.exp(-rate * dt); this.eye.lerp(eye, k); this.aim.lerp(aim, snap ? 1 : 1 - Math.exp(-(rate + 1.2) * dt)); if (p.climbing) this.aside(this.eye); this.cut = false; if (m.name === 'survival' && !p.climbing && h.x < CAVE.x + CAVE.r + 17) { this.indoors(head, this.eye); if (this.den > .1) { this.aside(this.eye); this.indoors(head, this.eye); } } if (m.name === 'survival') { if (Math.abs(this.eye.y - WATER) < .24) this.eye.y = WATER + (this.under ? -.24 : .24); if (this.eye.y < WATER) { this.inside(this.eye); this.aside(this.eye); this.inside(this.eye); this.outside(this.eye, m.lurker.croc); this.inside(this.eye); } else this.eye.y = Math.max(this.eye.y, w.terrain.groundHeight(this.eye.x, this.eye.z) + .5); } else this.under = false; const wet = this.eye.y < WATER;
    if (!this.still && m.name === 'survival') { this.rush = damp(this.rush || 0, smooth(5.4, 8.2, p.speed), 3, dt); fov += 5 * this.rush; } // the view opens up in a sprint
    if (this.fov !== fov) { this.fov = fov; c.fov = fov; c.updateProjectionMatrix(); }
    c.position.copy(this.eye); c.lookAt(this.aim); if (!this.still && m.name === 'survival') { const t = w.time; this.lean = damp(this.lean || 0, clamp(p.spin * -.011, -.03, .03), 3, dt); c.rotateX(Math.sin(t * .53) * .0022 + Math.sin(t * 1.31) * .0012); c.rotateY(Math.sin(t * .41 + 1) * .0026); c.rotateZ(this.lean); } shared.uCut.value = cut; const open = w.sight ? this.part : 0; shared.uOpen.value = open; shared.uClear.value = lerp(lerp(.93, .62, m.lifted || 0), 1.12, open); const sky = w.weather.now; fog *= sky.fog; w.scene.fog.density = snap || wet ? fog : damp(w.scene.fog.density, fog, 3, dt); const high = c.position.y > 11; w.flora.crown.mesh.visible = !high; w.air.shafts.visible = !high && !wet; w.weather.sunken = wet; w.renderer.toneMappingExposure = damp(w.renderer.toneMappingExposure, (m.name === 'classic' ? 1.62 : 1.22 + (m.name === 'survival' ? .75 * (this.den || 0) : 0)) * sky.expose, 4, dt); w.butterflies.mesh.visible = m.name !== 'classic'; shared.uDapple.value = damp(shared.uDapple.value, (m.name === 'classic' ? .66 : 1) * sky.dapple, 4, dt); this.focus = m.name === 'classic' && span > 20 ? new THREE.Vector3(0, 0, 0) : head; this.span = span; w.center = m.name === 'classic' ? null : head;
  }
  // From where most of the wound shows, past the jaws, the coils and the trees, without swinging further than it must.
  openSide(L, portrait, reach) {
    const w = this.world, p = w.python, at = L.loop(L.hurt.s), k = at * 3, y = p.c[k + 1], see = bite(p, L.croc, at, w.terrain, L.hurt.around), from = this.arc, deep = this.under, e = new THREE.Vector3(); let best = -99, pick = { a: from, up: .5 };
    for (let i = -12; i <= 12; i++) for (const up of deep ? [.12, .4, .7] : [.3, .55, .85]) {
      const a = from + i * .2; if (Math.abs(i * .2) > reach) continue; this.stand(e, p.c[k], y, p.c[k + 2], a, up, this.away); const v = see(e.x, e.y, e.z) - .008 * Math.abs(i) - (deep ? 0 : .04 * Math.abs(up - .55)); if (v > best) { best = v; pick = { a, up, v }; }
    }
    if (deep) { this.stand(e, p.c[k], y, p.c[k + 2], pick.a, pick.up, this.away); const there = see(e.x, e.y, e.z), here = see(this.eye.x, this.eye.y, this.eye.z); pick.cut = there > here + .15 && (here < .2 || this.shut(this.eye, L.croc) > .9); } // the animal's own bulk is in the way: it would never get round it
    return pick;
  }
  // Chosen once, for the closed wrap, so that the camera moves in and then keeps still.
  // Nearly starved: the edge of the view reddens, and beats like a tired heart, faster toward the end.
  starving(energy, dt) { const need = clamp((30 - energy) / 30), v = this.need = damp(this.need || 0, need, 2.5, dt); this.pulse = ((this.pulse || 0) + dt * lerp(.85, 1.7, v)) % 1; const q = this.pulse, beat = Math.exp(-(((q - .12) / .07) ** 2)) + .6 * Math.exp(-(((q - .36) / .08) ** 2)); return v < .01 ? 0 : (.3 + .55 * v) * smooth(0, .15, v) * (.8 + .2 * beat); }
  // From beside the jaws and a little ahead of them, on whichever side is open and nearer.
  catchView(g, portrait) {
    const w = this.world, T = w.terrain, d = (4.0 + (w.python.girth - .37) * 5.5) * (portrait ? 1.6 : 1), e = new THREE.Vector3(), f = g.finish, now = this.clasp; let best = -99, pick;
    for (const side of [1, -1]) for (const off of [.7, .95, 1.2, 1.5]) for (const up of [.2, .34, .55]) { const a = g.yaw + side * off; this.stand(e, f.x, f.y, f.z, a, up, d); let v = -.16 * Math.abs(wrap(a - now)) - .5 * Math.abs(off - 1.1) - .5 * Math.abs(up - .28); for (let t = .2; t <= 1.01; t += .1) { const x = lerp(f.x, e.x, t), y = lerp(f.y, e.y, t), z = lerp(f.z, e.z, t); if (T.groundHeight(x, z) > y - .15) v -= .6; v -= .8 * (1 - smooth(-.05, .5, T.still(x, z))); } if (v > best) { best = v; pick = { a, up, d }; } }
    return pick;
  }
  // Which way the player looks: along the path, and round whatever is in the way.
  get bearing() { return this.yaw + (this.round || 0); }
  // Under water a crocodile between the eye and the python would fill the view: how far round to go to see past it.
  past(dt, snap, held, dist, side, up) {
    const p = this.world.python, C = this.mode.lurker.croc, h = p.pos, now = this.round || 0; if (Math.hypot(C.x - h.x, C.z - h.z) > 11) this.way2 = null;
    else if (!held && (snap || !this.way2 || (this.look2 = (this.look2 || 0) - dt) <= 0)) {
      this.look2 = .1; const e = this.spy ||= new THREE.Vector3(); let best = 1e9, pick = null;
      for (let i = -11; i <= 11; i++) for (const near of [1, .72, .5]) {
        const a = i * .22, b = this.yaw + a, fx = Math.cos(b), fz = Math.sin(b); e.set(h.x - fx * dist * near - fz * side, p.y[0] + up, h.z - fz * dist * near + fx * side); this.inside(e);
        const v = this.shut(e, C) * 3 + Math.abs(a) * .3 + (1 - near) * .9 + Math.abs(a - (this.way2 ? this.way2.a : now)) * .35; if (v < best) { best = v; pick = { a, near }; }
      }
      this.way2 = pick;
    }
    const to = this.way2 || { a: 0, near: 1 }; if (snap) { this.turn = 0; this.closer = to.near; return to.a; }
    this.closer = damp(this.closer || 1, to.near, 2.5, dt); this.turn = damp(this.turn || 0, clamp((to.a - now) * 3.5, -2.4, 2.4), 8, dt); return now + this.turn * dt;
  }
  // Nor through the crocodile, least of all its open mouth.
  outside(e, C) {
    for (let n = 0; n < 2; n++) for (let i = 0; i < 8; i++) for (const m of [0, .33, .67]) {
      const a = C.p[i], b = C.p[i + 1], w = lerp(C.w[i], C.w[i + 1], m), dx = e.x - lerp(a.x, b.x, m), dy = e.y - lerp(a.y, b.y, m), dz = e.z - lerp(a.z, b.z, m), d = Math.hypot(dx, dy, dz) || 1, l = Math.hypot(dx, dz) || 1, need = w + .75 + (i < 2 ? C.gape * .5 : 0) - d;
      if (need > 0) { e.x += dx / l * need; e.z += dz / l * need; e.y += dy / d * need * .4; }
    }
  }
  // What share of the python's head and neck the crocodile hides from `e`.
  shut(e, C) {
    const p = this.world.python; let hid = 0; for (const s of [0, .7, 1.5]) {
      let j = 0; while (j < p.rings && p.s[j] < s) j++; const x = p.c[j * 3] - e.x, y = p.c[j * 3 + 1] - e.y, z = p.c[j * 3 + 2] - e.z, l = x * x + y * y + z * z || 1; let is = 0;
      for (let i = 0; i < 8 && !is; i++) for (const m of [0, .5]) { const a = C.p[i], b = C.p[i + 1], w = lerp(C.w[i], C.w[i + 1], m) * .95 + .08, X = lerp(a.x, b.x, m) - e.x, Y = lerp(a.y, b.y, m) - e.y, Z = lerp(a.z, b.z, m) - e.z, t = clamp((X * x + Y * y + Z * z) / l, 0, .93); if ((X - x * t) ** 2 + (Y - y * t) ** 2 + (Z - z * t) ** 2 < w * w) { is = 1; break; } }
      hid += is;
    } return hid / 3;
  }
  // The spot at bearing `a` and slope `up` round a point, kept in the water or above the ground.
  stand(e, x, y, z, a, up, d) { const c = Math.cos(up) * d; e.set(x + Math.cos(a) * c, (this.under ? y : Math.max(y, WATER)) + Math.sin(up) * d, z + Math.sin(a) * c); if (this.under) this.inside(e); else e.y = Math.max(e.y, this.world.terrain.groundHeight(e.x, e.z) + .9); return e; }
  // The side of the branch with the clearest line of sight, and where the python hangs with its back and face to us.
  perchView(q, b, dist, m) { if (this.viewed?.q === q && this.viewed.dist === dist && this.viewed.climb === m.climbs) return this.viewed.a; const R = m.aloft?.phase === 'up' ? this.world.python.route?.R : null, e = R ? R.n - 1 : 0, o = {}; if (R) q.branch(R.x[e], R.y[e], R.z[e], o); const l = Math.hypot(o.x, o.z) || 1, nx = R ? o.x / l : 0, nz = R ? o.z / l : 0; let best = -9, pick = 0; for (let k = 0; k < 24; k++) { const off = k / 24 * Math.PI * 2, a = q.a + off; let c = 3; for (let d = 1.5; d <= dist + .5; d += .5) c = Math.min(c, this.world.terrain.clearance(b.x + Math.cos(a) * d, b.z + Math.sin(a) * d)); const v = Math.min(c, 1.5) + Math.abs(Math.sin(off)) * 1.2 + Math.cos(off) * .15 + (Math.cos(a) * nx + Math.sin(a) * nz) * 1.6; if (v > best) { best = v; pick = a; } } this.viewed = { q, dist, a: pick, climb: m.climbs }; return pick; }
  // Keep a point within the pool's water: off the banks, above the floor, below the surface.
  inside(e) { const d = poolDistance(e.x, e.z) + 1.5, x = POOL.x - e.x, z = POOL.z - e.z, l = Math.hypot(x, z) || 1; if (d > 0) { e.x += x / l * d; e.z += z / l * d; } e.y = clamp(e.y, this.world.terrain.groundHeight(e.x, e.z) + .45, WATER - .24); }
  // The camera slides around the body, never through it.
  aside(e) { const p = this.world.python, c = p.c; for (let i = 0; i <= p.rings; i += 3) { const dx = e.x - c[i * 3], dy = e.y - c[i * 3 + 1], dz = e.z - c[i * 3 + 2], d = Math.hypot(dx, dy, dz) || 1, need = p.r[i] + .75 - d; if (need > 0) { e.x += dx / d * need; e.y += dy / d * need; e.z += dz / d * need; } }
    const g = this.world.guest; if (g?.group.visible) for (let i = 0; i < g.p.length; i++) { const o = g.p[i], dx = e.x - o.x, dy = e.y - o.y, dz = e.z - o.z, d = Math.hypot(dx, dy, dz) || 1, need = g.r[i] + .8 - d; if (need > 0) { e.x += dx / d * need; e.y += dy / d * need; e.z += dz / d * need; } } }
  advance(dt, input) {
    const n = Math.ceil(dt / .0168); for (let i = 0; i < n; i++) this.tick(dt / n, i ? { ...input, strike: false, dive: false } : input);
    if (this.state === 'menu') this.world.warm(5);
    if (this.state !== 'paused') { this.film(dt); this.world.update(dt, this.focus, this.span); } const p = this.world.python;
    this.sound.update(dt, { under: !!this.under, sky: this.world.weather.now, soaked: this.world.weather.wet, head: p.pos, yaw: this.mode.name === 'survival' ? this.yaw : -Math.PI / 2, speed: p.speed, stream: { x: streamX(clamp(p.pos.z, -70, 58)), z: clamp(p.pos.z, -70, 58) }, cave: this.mode.name === 'survival' ? this.den || 0 : 0, pond: { x: streamX(-14) - 4, z: -14 } });
  }
  frame(now) {
    requestAnimationFrame((t) => this.frame(t)); const dt = Math.min(.05, (now - this.last) / 1000); const real = now - this.last; this.last = now; if (!this.visible() || document.hidden || this.lost) { if (this.state === 'playing') this.hold(); this.frames.length = 0; return; }
    if (this.state === 'photo') { this.photo.draw(); return; }
    if (this.state === 'paused' && this.drawn) return; this.drawn = this.state === 'paused'; this.advance(dt, this.controls.read()); this.world.render(); this.pace(real);
  }
  // Step the quality down when frames run long; the choice is remembered for the next visit.
  pace(ms) {
    if (this.fixed || ms > 400) return; this.frames.push(ms); if (this.frames.length < 70) return; const mid = this.frames.sort((a, b) => a - b)[35]; this.frames = []; if (mid < 23) { this.slow = 0; return; } if (++this.slow < 2 && mid < 40) return; this.slow = 0;
    if (this.world.tier > 0) { this.world.setTier(this.world.tier - 1); memory.set('tier', this.world.tier); } else if (!this.thin) { this.thin = true; this.world.quality = { ...this.world.quality, dpr: .6, grass: .2 }; this.world.resize(); }
  }
}

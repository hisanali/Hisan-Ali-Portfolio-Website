const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONS = {
  sound: icon('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="m16 9.5 5 5m0-5-5 5"/>'),
  camera: icon('<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/>'), pause: icon('<path d="M8.5 5.5v13M15.5 5.5v13"/>'),
  dive: icon('<path d="M3 7c2 0 2-1.6 4.5-1.6S10 7 12 7s2-1.6 4.5-1.6S19 7 21 7M12 11v8.5m-4-4 4 4 4-4"/>'),
  climb: icon('<path d="M12 21V9m0 5 4-3m-4 0L9 9"/><path d="M8 12.5A4.2 4.2 0 0 1 6.4 5.6 5.6 5.6 0 0 1 17 5a4.2 4.2 0 0 1-.8 7.6"/>'),
  strike: icon('<path d="M4 20c5-1 4-6 8-8s3-6 8-8c-.5 5-4 5-5 9s-6 6-11 7z"/>'), sprint: icon('<path d="m5 6 6 6-6 6M13 6l6 6-6 6"/>'), arrow: icon('<path d="M5 12h14m-6-6 6 6-6 6"/>')
};

// Everything on screen that is not the jungle. Numbers live in their own nodes so the Arabic reader can translate the labels around them.
export class Hud {
  constructor(root, act) {
    this.root = root; this.act = act;
    root.innerHTML = `
      <canvas class="wild-view" tabindex="-1" aria-label="Snake game view" role="img"></canvas>
      <div class="wild-load"><p>Loading the jungle</p><i><b></b></i></div>
      <section class="wild-menu" aria-label="Choose a mode" hidden>
        <p class="wild-title"><span>Snake</span> <em>Into the Wild</em></p>
        <div class="wild-modes">
          <button type="button" data-act="classic"><strong>Classic</strong><span>Eat, grow, and keep clear of your tail.</span><small><span>Best</span> <b data-best="classic">0</b></small></button>
          <button type="button" data-act="survival"><strong>Survival</strong><span>Stalk, strike, and hide from the hawk.</span><small><span>Best</span> <b data-best="survival">0</b></small></button>
        </div>
        <ul class="wild-keys"><li><kbd>WASD</kbd><span>Move</span></li><li><kbd>Shift</kbd><span>Sprint</span></li><li><kbd>Space</kbd><span>Strike</span></li><li><kbd>E</kbd><span>Dive or climb</span></li><li><kbd>C</kbd><span>Camera</span></li><li><kbd>F</kbd><span>Photo</span></li><li><kbd>P</kbd><span>Pause</span></li></ul>
      </section>
      <div class="wild-hud" hidden>
        <i class="wild-starve"></i><i class="wild-hurt"></i>
        <div class="wild-score"><p><span>Score</span> <b data-score>0</b></p><p class="wild-best"><span>Best</span> <b data-top>0</b></p>
          <div class="wild-hunger" role="meter" aria-label="Energy" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="wild-breath" role="meter" aria-label="Breath" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>
        <div class="wild-alert" role="status"><span class="wild-point">${ICONS.arrow}</span><span data-alert></span><i class="wild-clock" hidden></i></div>
      </div>
      <button type="button" class="wild-skip" data-act="skip" hidden>Skip</button>
      <div class="wild-tools"><button type="button" data-act="camera" aria-label="Change camera">${ICONS.camera}</button><button type="button" data-act="sound" aria-label="Sound" aria-pressed="true">${ICONS.sound}</button><button type="button" data-act="pause" aria-label="Pause">${ICONS.pause}</button></div>
      <div class="wild-touch" dir="ltr" hidden><div class="wild-stick"><i></i></div><div class="wild-actions"><button type="button" data-hold="dive" aria-label="Dive" aria-pressed="false"><span class="for-pool">${ICONS.dive}</span><span class="for-tree">${ICONS.climb}</span></button><button type="button" data-hold="sprint" aria-label="Sprint">${ICONS.sprint}</button><button type="button" data-hold="strike" aria-label="Strike">${ICONS.strike}</button></div></div>
      <section class="wild-panel" aria-live="polite" hidden><h4 data-head></h4><p class="wild-result"><span>Score</span> <b data-final>0</b></p><p class="wild-record" hidden>New best</p>
        <div><button type="button" class="is-main" data-act="resume">Resume</button><button type="button" class="is-main" data-act="retry">Play again</button><button type="button" data-act="photo">Take a photo</button><button type="button" data-act="menu">Change mode</button></div></section>
      <section class="wild-photo" aria-label="Photo mode" hidden><p role="status" data-note></p><div><button type="button" data-act="back">Back</button><button type="button" class="is-main" data-act="snap">Save picture</button></div></section>`;
    this.q = (s) => root.querySelector(s); this.canvas = this.q('canvas'); this.alert = this.q('.wild-alert'); this.bar = this.q('.wild-hunger i'); this.point = this.q('.wild-point');
    root.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b) act(b.dataset.act); });
    // Browsers can drop the click that follows a tap made just after a two-finger touch, so a lifted finger presses the button itself.
    root.addEventListener('touchend', (e) => { const b = e.target.closest('[data-act]'), t = e.changedTouches[0]; if (!b || !e.cancelable || !b.contains(document.elementFromPoint(t.clientX, t.clientY))) return; e.preventDefault(); act(b.dataset.act); }, { passive: false });
  }
  progress(v) { this.q('.wild-load b').style.transform = `scaleX(${v})`; }
  fail() { this.q('.wild-load').classList.add('is-failed'); this.q('.wild-load p').textContent = 'The jungle could not load. Close the game and try again.'; }
  state(name, mode, touch) {
    this.root.dataset.state = name; this.root.dataset.mode = mode || ''; this.q('.wild-load').hidden = name !== 'loading'; this.q('.wild-menu').hidden = name !== 'menu'; this.q('.wild-hud').hidden = !mode; this.q('.wild-panel').hidden = name !== 'paused' && name !== 'over'; this.q('.wild-photo').hidden = name !== 'photo'; if (name === 'photo') { this.q('.wild-hud').hidden = true; this.note(this.coarse ? 'Drag to look around, pinch to zoom' : 'Drag to look around, scroll to zoom', 0); }
    this.q('.wild-touch').hidden = !(touch && name === 'playing'); this.q('[data-act="pause"]').hidden = name !== 'playing'; this.q('[data-act="camera"]').hidden = name !== 'playing'; this.q('.wild-tools').hidden = name === 'loading' || name === 'photo';
  }
  note(text, seconds = 2.6) { clearTimeout(this.noted); const n = this.q('[data-note]'), hint = this.coarse ? 'Drag to look around, pinch to zoom' : 'Drag to look around, scroll to zoom'; n.textContent = text; if (seconds) this.noted = setTimeout(() => { n.textContent = hint; }, seconds * 1000); }
  get coarse() { return matchMedia('(pointer: coarse)').matches; }
  best(scores) { for (const k of ['classic', 'survival']) this.q(`[data-best="${k}"]`).textContent = scores[k]; }
  score(v, best) { this.q('[data-score]').textContent = v; this.q('[data-top]').textContent = Math.max(v, best); }
  energy(v) { v = Math.round(v); if (v === this.shown) return; this.shown = v; this.bar.style.transform = `scaleX(${v / 100})`; this.bar.parentNode.setAttribute('aria-valuenow', v); this.bar.parentNode.classList.toggle('is-low', v < 26); }
  pool(where, breath) { const v = Math.round(breath * 100); if (this.where !== where) { this.where = where; this.root.dataset.pool = where; const b = this.q('[data-hold="dive"]'); b.setAttribute('aria-pressed', where === 'under' || where === 'aloft'); b.setAttribute('aria-label', where === 'aloft' ? 'Climb down' : where === 'tree' ? 'Climb' : 'Dive'); } if (this.breathed !== v) { this.breathed = v; const b = this.q('.wild-breath'); b.firstElementChild.style.transform = `scaleX(${breath})`; b.setAttribute('aria-valuenow', v); b.classList.toggle('is-low', v < 28); b.classList.toggle('is-on', v < 100); } }
  say(text, tone = '', seconds = 0) { clearTimeout(this.timer); if (text && this.said !== text) { this.said = text; this.q('[data-alert]').textContent = text; this.aim(null); } this.alert.dataset.tone = tone; this.alert.classList.toggle('is-on', !!text); if (seconds) this.timer = setTimeout(() => this.say(''), seconds * 1000); }
  skip(on) { if (on === !!this.skips) return; this.skips = on; const b = this.q('.wild-skip'); if (!on && document.activeElement === b) this.canvas.focus({ preventScroll: true }); b.hidden = !on; }
  hurt(v) { v = Math.round(v * 50) / 50; if (v !== this.ache) { this.ache = v; this.q('.wild-hurt').style.opacity = v; } }
  starve(v) { v = Math.round(v * 50) / 50; if (v !== this.faint) { this.faint = v; this.q('.wild-starve').style.opacity = v; } }
  clock(v) { const c = this.q('.wild-clock'); c.hidden = v == null; if (v != null) c.style.transform = `scaleX(${v})`; }
  aim(angle) { this.point.hidden = angle == null; if (angle != null) this.point.style.transform = `rotate(${angle}rad)`; }
  panel(head, { score, record, over }) { this.q('[data-head]').textContent = head; this.q('[data-final]').textContent = score; this.q('.wild-record').hidden = !record; this.q('[data-act="resume"]').hidden = over; this.q('[data-act="photo"]').hidden = !!over; this.q('[data-act="retry"]').textContent = over ? 'Play again' : 'Restart'; this.q('[data-act="retry"]').classList.toggle('is-main', over); }
  sound(on) { this.q('[data-act="sound"]').setAttribute('aria-pressed', on); }
}

export class Controls {
  constructor(hud, active, act) {
    this.keys = new Set(); this.tapped = new Set(); this.stick = null; this.held = { sprint: false }; this.strike = this.dive = false; this.touch = matchMedia('(pointer: coarse)').matches; this.hud = hud;
    const move = { KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right' };
    // Capture phase, so the arrow keys never reach the old grid game underneath.
    window.addEventListener('keydown', (e) => {
      const state = active(); if (!state || e.metaKey || e.ctrlKey || e.altKey) return; const dir = move[e.code], playing = state === 'playing';
      if (playing && (dir || e.code === 'Space' || e.code === 'KeyE' || e.key === 'Shift')) { e.preventDefault(); e.stopPropagation(); if (dir) { this.keys.add(dir); this.tapped.add(dir); } else if (e.key === 'Shift') this.held.shift = true; else if (!e.repeat) this[e.code === 'KeyE' ? 'dive' : 'strike'] = true; return; }
      if (state === 'photo') { if (e.code === 'Escape' || e.code === 'KeyF') { if (!e.repeat) act('back'); } else if (/^(Arrow|Equal|Minus|NumpadAdd|NumpadSub)/.test(e.code)) act(`look:${e.code}`); else if (dir) { /* held still */ } else return; e.preventDefault(); e.stopPropagation(); return; }
      if (dir && e.code.startsWith('Arrow')) { e.preventDefault(); e.stopPropagation(); if (!playing) this.browse(dir); return; }
      if (e.repeat) return; if (e.code === 'KeyC' && playing) act('camera'); else if (e.code === 'KeyF' && (playing || state === 'paused')) act('photo'); else if (e.code === 'KeyP') act(playing ? 'pause' : 'resume'); else if (e.code === 'KeyR' && state !== 'menu') act('retry'); else if (e.code === 'KeyM') act('sound'); else return; e.preventDefault(); e.stopPropagation();
    }, true);
    window.addEventListener('keyup', (e) => { if (move[e.code]) this.keys.delete(move[e.code]); if (e.key === 'Shift') this.held.shift = false; if (e.code === 'Space' && active() === 'playing') e.preventDefault(); }, true);
    window.addEventListener('blur', () => this.clear());
    const pad = hud.q('.wild-stick'), knob = hud.q('.wild-stick i'), zone = hud.canvas;
    const steer = (e) => { const dx = e.clientX - this.stick.x, dy = e.clientY - this.stick.y, l = Math.hypot(dx, dy), m = Math.min(l, 46); knob.style.transform = `translate(${dx / (l || 1) * m}px, ${dy / (l || 1) * m}px)`; this.stick.angle = l > 9 ? Math.atan2(dy, dx) : this.stick.angle; this.stick.force = l > 9 ? m / 46 : 0; };
    const down = (e) => { if (e.pointerType === 'mouse' || active() !== 'playing') return; e.preventDefault(); if (!this.touch) { this.touch = true; act('touch'); } if (this.stick) return; const r = hud.root.getBoundingClientRect(); if (e.clientX - r.left > r.width * .62) return; this.stick = { id: e.pointerId, x: e.clientX, y: e.clientY, angle: null, force: 0 }; pad.classList.add('is-on'); pad.style.left = `${e.clientX - r.left}px`; pad.style.top = `${e.clientY - r.top}px`; zone.setPointerCapture?.(e.pointerId); };
    const up = (e) => { if (this.stick?.id !== e.pointerId) return; this.stick = null; this.drop(); };
    this.drop = () => { pad.classList.remove('is-on'); pad.style.left = pad.style.top = ''; knob.style.transform = ''; };
    zone.addEventListener('pointerdown', down); zone.addEventListener('pointermove', (e) => { if (this.stick?.id === e.pointerId) steer(e); }); zone.addEventListener('pointerup', up); zone.addEventListener('pointercancel', up);
    // iOS can still read quick taps or two thumbs as a zoom. Hold buttons and the view act on pointer events, so their touches can be cancelled safely.
    hud.root.addEventListener('touchend', (e) => { if (e.cancelable && (e.target === zone || e.target.closest('[data-hold]'))) e.preventDefault(); }, { passive: false });
    for (const n of ['gesturestart', 'dblclick']) hud.root.addEventListener(n, (e) => e.preventDefault(), { passive: false });
    hud.root.querySelectorAll('[data-hold]').forEach((b) => { const k = b.dataset.hold, set = (on) => (e) => { e.preventDefault(); b.classList.toggle('is-on', on); if (k !== 'sprint') { if (on) this[k] = true; } else this.held.sprint = on; }; b.addEventListener('pointerdown', set(true)); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, set(false)); b.addEventListener('contextmenu', (e) => e.preventDefault()); });
  }
  browse(dir) { const list = [...this.hud.root.querySelectorAll('.wild-menu button, .wild-panel button')].filter((b) => b.offsetParent && !b.hidden), i = list.indexOf(document.activeElement); if (!list.length) return; const rtl = document.documentElement.dir === 'rtl', next = dir === 'down' || dir === (rtl ? 'left' : 'right') ? 1 : -1; list[(i + (i < 0 ? 1 : next) + list.length) % list.length].focus(); }
  clear() { this.keys.clear(); this.tapped.clear(); this.held = { sprint: false }; this.strike = this.dive = false; if (this.stick) { this.stick = null; this.drop(); } }
  // Angles are in screen space: 0 = right, positive = down.
  read() {
    // A tap shorter than one frame still counts.
    const on = (k) => (this.keys.has(k) || this.tapped.has(k) ? 1 : 0), x = on('right') - on('left'), y = on('down') - on('up'); this.tapped.clear(); let angle = x || y ? Math.atan2(y, x) : null, force = 1;
    if (angle == null && this.stick?.force) { angle = this.stick.angle; force = this.stick.force; } const { strike, dive } = this; this.strike = this.dive = false; return { angle, force, strike, dive, sprint: !!(this.held.sprint || this.held.shift) };
  }
}

/* Nagham Keys: a playable piano. Every sound is synthesised in the browser, no audio files. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var keysEl = $('keys'), bed = keysEl.parentNode, roll = $('roll');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  var BLACK = { 1: 1, 3: 1, 6: 1, 8: 1, 10: 1 };
  var SCALES = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], penta: [0, 2, 4, 7, 9], blues: [0, 3, 5, 6, 7, 10], hijaz: [0, 1, 4, 5, 7, 8, 10] };
  var CHORDS = { maj: [0, 4, 7], min: [0, 3, 7], seven: [0, 4, 7, 10], oct: [0, 12] };
  var HUES = { piano: '#e0a63c', epiano: '#6fc3d8', organ: '#e8697a', pad: '#a98be8', box: '#8fd6a0', pluck: '#f08a4b' };
  var TYPE = ['a', 'w', 's', 'e', 'd', 'f', 't', 'g', 'y', 'h', 'u', 'j', 'k', 'o', 'l', 'p', ';'];

  var voice = 'piano', octs = 3, base = 3, sustain = false, latch = false;
  var keyOf = {};            // midi -> button
  var active = {};           // midi -> sound handle
  var held = [];             // handles kept ringing by the pedal

  /* ---------- sound ---------- */
  var ac = null, master, dry, send, wet, noise;
  function boot() {
    bed.classList.add('is-live');
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try { ac = new AC(); } catch (e) { ac = null; return; }
    master = ac.createGain();
    var comp = ac.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    master.connect(comp); comp.connect(ac.destination);
    dry = ac.createGain(); dry.connect(master);
    send = ac.createGain();
    wet = ac.createGain(); wet.connect(master);
    var conv = ac.createConvolver(), len = Math.floor(ac.sampleRate * 2.4), imp = ac.createBuffer(2, len, ac.sampleRate);
    for (var c = 0; c < 2; c++) { var d = imp.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    conv.buffer = imp; send.connect(conv); conv.connect(wet);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    var n = noise.getChannelData(0); for (var j = 0; j < n.length; j++) n[j] = Math.random() * 2 - 1;
    levels();
  }
  function levels() {
    if (!ac) return;
    var v = $('vol').value / 100;
    master.gain.value = v * v * 0.9;
    wet.gain.value = $('verb').value / 100 * 0.9;
  }
  function osc(type, f, t, dst, gain, detune) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f; if (detune) o.detune.value = detune;
    g.gain.value = gain; o.connect(g); g.connect(dst); o.start(t);
    return o;
  }
  // Each voice fills `env` and returns { src: [nodes], dur: seconds or 0 for held, rel: release time }
  var VOICES = {
    piano: function (f, vel, t, env) {
      var dec = Math.max(0.7, 4.6 - Math.log(f / 55) / Math.LN2 * 0.72);
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.connect(env);
      lp.frequency.setValueAtTime(Math.min(11000, f * 7 * (0.5 + vel)), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(320, f * 1.6), t + dec * 0.55);
      env.gain.setValueAtTime(0.0001, t); env.gain.linearRampToValueAtTime(vel * 0.5, t + 0.005); env.gain.exponentialRampToValueAtTime(0.0006, t + dec);
      var s = [osc('triangle', f, t, lp, 0.8), osc('triangle', f, t, lp, 0.35, 4), osc('sine', f * 2, t, lp, 0.36), osc('sine', f * 3, t, lp, 0.16), osc('sine', f * 4.02, t, lp, 0.07)];
      var h = ac.createBufferSource(), hg = ac.createGain(), hf = ac.createBiquadFilter();
      h.buffer = noise; hf.type = 'bandpass'; hf.frequency.value = Math.min(6000, f * 5);
      hg.gain.setValueAtTime(vel * 0.5, t); hg.gain.exponentialRampToValueAtTime(0.0005, t + 0.05);
      h.connect(hf); hf.connect(hg); hg.connect(env); h.start(t); h.stop(t + 0.07);
      return { src: s, dur: dec, rel: 0.11 };
    },
    epiano: function (f, vel, t, env) {
      env.gain.setValueAtTime(0.0001, t); env.gain.linearRampToValueAtTime(vel * 0.5, t + 0.006); env.gain.exponentialRampToValueAtTime(0.0006, t + 3.2);
      var car = osc('sine', f, t, env, 0.9), mod = ac.createOscillator(), mg = ac.createGain();
      mod.frequency.value = f; mg.gain.setValueAtTime(f * 1.8 * vel, t); mg.gain.exponentialRampToValueAtTime(f * 0.15, t + 0.9);
      mod.connect(mg); mg.connect(car.frequency); mod.start(t);
      var tine = ac.createGain(); tine.gain.setValueAtTime(0.14 * vel, t); tine.gain.exponentialRampToValueAtTime(0.0005, t + 0.25); tine.connect(env);
      return { src: [car, mod, osc('sine', f * 7, t, tine, 1)], dur: 3.2, rel: 0.16 };
    },
    organ: function (f, vel, t, env) {
      env.gain.setValueAtTime(0.0001, t); env.gain.linearRampToValueAtTime(0.3, t + 0.012);
      return { src: [osc('sine', f / 2, t, env, 0.5), osc('sine', f, t, env, 0.7), osc('sine', f * 2, t, env, 0.4), osc('sine', f * 3, t, env, 0.2), osc('sine', f * 4, t, env, 0.1)], dur: 0, rel: 0.035 };
    },
    pad: function (f, vel, t, env) {
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = Math.min(3200, f * 4); lp.connect(env);
      env.gain.setValueAtTime(0.0001, t); env.gain.linearRampToValueAtTime(0.26, t + 0.28);
      return { src: [osc('sawtooth', f, t, lp, 0.5, -9), osc('sawtooth', f, t, lp, 0.5, 9), osc('sine', f / 2, t, lp, 0.3)], dur: 0, rel: 0.45 };
    },
    box: function (f, vel, t, env) {
      env.gain.setValueAtTime(0.0001, t); env.gain.linearRampToValueAtTime(vel * 0.5, t + 0.003); env.gain.exponentialRampToValueAtTime(0.0006, t + 2);
      var ting = ac.createGain(); ting.gain.setValueAtTime(0.25, t); ting.gain.exponentialRampToValueAtTime(0.0005, t + 0.3); ting.connect(env);
      return { src: [osc('sine', f * 2, t, env, 0.8), osc('sine', f * 6.02, t, ting, 1)], dur: 2, rel: 0.4 };
    },
    pluck: function (f, vel, t, env) {
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 4; lp.connect(env);
      lp.frequency.setValueAtTime(Math.min(12000, f * 10), t); lp.frequency.exponentialRampToValueAtTime(Math.max(200, f * 1.2), t + 0.28);
      env.gain.setValueAtTime(0.0001, t); env.gain.linearRampToValueAtTime(vel * 0.42, t + 0.003); env.gain.exponentialRampToValueAtTime(0.0006, t + 1.4);
      return { src: [osc('sawtooth', f, t, lp, 0.7), osc('square', f, t, lp, 0.25, 6)], dur: 1.4, rel: 0.1 };
    }
  };
  function sound(midi, vel) {
    if (!ac) return { stop: function () {} };
    var t = ac.currentTime + 0.002, f = 440 * Math.pow(2, (midi - 69) / 12);
    var env = ac.createGain(), out = ac.createGain();
    env.connect(out); out.connect(dry); out.connect(send);
    var v = VOICES[voice](f, vel, t, env), done = false;
    function end(at) { v.src.forEach(function (s) { try { s.stop(at); } catch (e) {} }); setTimeout(function () { try { out.disconnect(); } catch (e) {} }, Math.max(0, (at - ac.currentTime) * 1000) + 200); }
    if (v.dur) end(t + v.dur + 0.05);
    return { stop: function () {
      if (done) return; done = true;
      var now = ac.currentTime;
      out.gain.setTargetAtTime(0, now, v.rel);
      end(now + v.rel * 7);
    } };
  }

  /* ---------- drums and metronome ---------- */
  function hit(kind, t, lvl) {
    if (!ac) return;
    var g = ac.createGain(); g.connect(master);
    if (kind === 'k') {
      var o = ac.createOscillator(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
      g.gain.setValueAtTime(0.9 * lvl, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3); o.connect(g); o.start(t); o.stop(t + 0.32);
    } else if (kind === 'c') {
      var c = ac.createOscillator(); c.type = 'square'; c.frequency.value = lvl > 0.8 ? 1760 : 1175;
      g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05); c.connect(g); c.start(t); c.stop(t + 0.06);
    } else {
      var s = ac.createBufferSource(), fl = ac.createBiquadFilter(); s.buffer = noise;
      var spec = { s: ['bandpass', 1900, 0.16, 0.5], h: ['highpass', 7500, 0.045, 0.2], t: ['bandpass', 900, 0.09, 0.45] }[kind];
      fl.type = spec[0]; fl.frequency.value = spec[1];
      g.gain.setValueAtTime(spec[3] * lvl, t); g.gain.exponentialRampToValueAtTime(0.001, t + spec[2]);
      s.connect(fl); fl.connect(g); if (kind === 's') g.connect(send); s.start(t); s.stop(t + spec[2] + 0.02);
    }
  }
  // steps are sixteenth notes; n = steps in a bar
  var BEATS = {
    pop: { n: 16, k: [0, 8, 10], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14] },
    waltz: { n: 12, k: [0], s: [4, 8], h: [0, 2, 4, 6, 8, 10] },
    khaleeji: { n: 16, k: [0, 3, 8, 11], t: [4, 6, 12, 14], s: [6, 14], h: [0, 2, 4, 6, 8, 10, 12, 14] },
    bossa: { n: 16, k: [0, 6, 8, 14], t: [0, 3, 6, 10, 13], h: [0, 2, 4, 6, 8, 10, 12, 14] }
  };
  var clock = null, step = 0, nextAt = 0;
  function tick() {
    var beat = BEATS[$('beat').value], click = $('click').getAttribute('aria-pressed') === 'true';
    var n = beat ? beat.n : 16, dur = 60 / $('bpm').value / 4;
    while (nextAt < ac.currentTime + 0.12) {
      if (beat) ['k', 's', 'h', 't'].forEach(function (d) { if (beat[d] && beat[d].indexOf(step) > -1) hit(d, nextAt, d === 'h' && step % 4 ? 0.6 : 1); });
      if (click && step % 4 === 0) hit('c', nextAt, step === 0 ? 1 : 0.5);
      step = (step + 1) % n; nextAt += dur;
    }
  }
  function rhythm() {
    var on = $('beat').value || $('click').getAttribute('aria-pressed') === 'true';
    if (on) boot();
    if (on && ac && !clock) { step = 0; nextAt = ac.currentTime + 0.06; clock = setInterval(tick, 25); }
    if ((!on || !ac) && clock) { clearInterval(clock); clock = null; }
  }

  /* ---------- falling-light strip above the keys ---------- */
  var ctx = roll.getContext('2d'), bars = [], raf = 0, last = 0, RW = 0, RH = 0;
  function sizeRoll() {
    var r = roll.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    RW = r.width; RH = r.height; roll.width = Math.round(RW * d); roll.height = Math.round(RH * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    ctx.clearRect(0, 0, RW, RH);
    bars = bars.filter(function (b) {
      if (b.on) b.h += 110 * dt; else b.y += 110 * dt;
      if (b.y > RH) return false;
      var k = b.k, x = k.offsetLeft + 2, w = k.offsetWidth - 4, top = RH - b.y - b.h;
      if (w <= 0) return false;
      ctx.globalAlpha = Math.max(0.15, 1 - b.y / RH);
      ctx.fillStyle = b.c;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, top, w, b.h, Math.min(5, w / 2)); else ctx.rect(x, top, w, b.h);
      ctx.fill();
      return true;
    });
    ctx.globalAlpha = 1;
    raf = bars.length ? requestAnimationFrame(frame) : 0;
  }
  function barOn(m) {
    if (calm || !keyOf[m]) return null;
    var b = { k: keyOf[m], h: 3, y: 0, on: true, c: HUES[voice] };
    bars.push(b);
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    return b;
  }

  /* ---------- notes ---------- */
  var rec = null, take = null;      // rec: { t0, ev }, take: { ev, len }
  function noteOn(m, src) {
    boot();
    if (active[m]) noteOff(m, src);
    var h = sound(m, 0.8);
    h.bar = barOn(m);
    active[m] = h;
    if (keyOf[m]) keyOf[m].classList.add('is-on');
    keysEl.dataset.played = (+keysEl.dataset.played || 0) + 1;
    if (rec && src === 'user') rec.ev.push({ t: (performance.now() - rec.t0) / 1000, on: 1, m: m });
  }
  function noteOff(m, src) {
    var h = active[m]; if (!h) return;
    delete active[m];
    if (h.bar) h.bar.on = false;
    if (keyOf[m]) keyOf[m].classList.remove('is-on');
    if (sustain) held.push(h); else h.stop();
    if (rec && src === 'user') rec.ev.push({ t: (performance.now() - rec.t0) / 1000, on: 0, m: m });
  }
  function allOff() { Object.keys(active).forEach(function (m) { noteOff(+m, 'sys'); }); }
  function pedal(on) {
    sustain = on;
    $('sustain').setAttribute('aria-pressed', on ? 'true' : 'false');
    if (!on) { held.forEach(function (h) { h.stop(); }); held = []; }
  }
  function chordOf(m) {
    var c = CHORDS[$('chord').value] || [0];
    return c.map(function (i) { return m + i; }).filter(function (n) { return n <= 108; });
  }
  // a user press: returns the notes it started so the same ones can be released
  function press(m) {
    var notes = chordOf(m);
    notes.forEach(function (n) { noteOn(n, 'user'); });
    lesson(m);
    return notes;
  }
  function release(notes) { notes.forEach(function (n) { noteOff(n, 'user'); }); }

  /* ---------- keyboard ---------- */
  function lo() { return 12 * (base + 1); }
  function typeBase() { return lo() + (octs >= 3 ? 12 : 0); }
  function build() {
    allOff();
    keysEl.textContent = ''; keyOf = {};
    var whites = octs * 7 + 1, w = 0, first = true;
    for (var m = lo(); m <= lo() + octs * 12; m++) {
      var b = document.createElement('button'), pc = m % 12;
      b.type = 'button'; b.className = BLACK[pc] ? 'k b' : 'k';
      b.dataset.m = m; b.tabIndex = first ? 0 : -1; first = false;
      b.setAttribute('aria-label', NAMES[pc] + (Math.floor(m / 12) - 1));
      b.appendChild(document.createElement('span'));
      if (BLACK[pc]) { b.style.left = (w / whites * 100 - 30 / whites) + '%'; b.style.width = (60 / whites) + '%'; } else w++;
      keysEl.appendChild(b); keyOf[m] = b;
    }
    $('oct').textContent = 'C' + base;
    paint();
  }
  function paint() {
    var mode = $('labels').value, sc = SCALES[$('scale').value], root = +$('root').value, tb = typeBase();
    Object.keys(keyOf).forEach(function (k) {
      var m = +k, el = keyOf[m], pc = m % 12, txt = '';
      if (mode === 'note') txt = NAMES[pc] + (pc === 0 ? Math.floor(m / 12) - 1 : '');
      else if (mode === 'key') { var i = m - tb; txt = i >= 0 && i < TYPE.length ? TYPE[i].toUpperCase() : ''; }
      el.firstChild.textContent = txt;
      var deg = (pc - root + 12) % 12;
      el.classList.toggle('in-scale', !!sc && sc.indexOf(deg) > -1);
      el.classList.toggle('is-root', !!sc && deg === 0);
    });
    mark();
  }
  function fit() {
    var w = window.innerWidth, n = w < 600 ? 2 : w < 1100 ? 3 : 4;
    if (n !== octs || !keysEl.firstChild) { octs = n; base = Math.min(base, 8 - octs); build(); }
    sizeRoll();
  }
  function shift(d) {
    var nb = Math.max(1, Math.min(8 - octs, base + d));
    if (nb !== base) { base = nb; build(); }
  }

  // pointers: many fingers at once, and sliding across keys
  var ptr = {};
  function keyAt(x, y) { var el = document.elementFromPoint(x, y); el = el && el.closest ? el.closest('.k') : null; return el && keysEl.contains(el) ? +el.dataset.m : null; }
  keysEl.addEventListener('pointerdown', function (e) {
    var m = keyAt(e.clientX, e.clientY); if (m === null) return;
    e.preventDefault();
    try { keysEl.setPointerCapture(e.pointerId); } catch (x) {}
    ptr[e.pointerId] = { m: m, notes: press(m) };
  });
  keysEl.addEventListener('pointermove', function (e) {
    var p = ptr[e.pointerId]; if (!p) return;
    var m = keyAt(e.clientX, e.clientY);
    if (m === null || m === p.m) return;
    release(p.notes); p.m = m; p.notes = press(m);
  });
  function lift(e) { var p = ptr[e.pointerId]; if (!p) return; release(p.notes); delete ptr[e.pointerId]; }
  keysEl.addEventListener('pointerup', lift);
  keysEl.addEventListener('pointercancel', lift);
  keysEl.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  // keyboard users: arrows walk the keys, Enter plays the focused one
  keysEl.addEventListener('click', function (e) {
    if (e.detail !== 0) return;
    var k = e.target.closest('.k'); if (!k) return;
    var notes = press(+k.dataset.m); setTimeout(function () { release(notes); }, 320);
  });
  keysEl.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var k = e.target.closest('.k'); if (!k) return;
    var to = keyOf[+k.dataset.m + (e.key === 'ArrowRight' ? 1 : -1)];
    if (to) { e.preventDefault(); k.tabIndex = -1; to.tabIndex = 0; to.focus(); }
  });

  var down = {};
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target, tag = t.tagName;
    if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
    var k = e.key.toLowerCase();
    if (k === ' ') {
      if (tag === 'BUTTON' && !t.classList.contains('k')) return;
      e.preventDefault(); if (!e.repeat) pedal(true); return;
    }
    if (e.repeat) return;
    if (k === 'z') return shift(-1);
    if (k === 'x') return shift(1);
    var i = TYPE.indexOf(k); if (i < 0 || down[k]) return;
    var m = typeBase() + i; if (m > 108) return;
    down[k] = press(m);
  });
  document.addEventListener('keyup', function (e) {
    var k = e.key.toLowerCase();
    if (k === ' ') { if (sustain && !latch) pedal(false); return; }
    if (down[k]) { release(down[k]); delete down[k]; }
  });
  window.addEventListener('blur', function () { Object.keys(down).forEach(function (k) { release(down[k]); }); down = {}; if (!latch) pedal(false); });

  /* ---------- controls ---------- */
  function toggle(el) { var on = el.getAttribute('aria-pressed') !== 'true'; el.setAttribute('aria-pressed', on ? 'true' : 'false'); return on; }
  $('voices').addEventListener('click', function (e) {
    var b = e.target.closest('[data-voice]'); if (!b) return;
    voice = b.dataset.voice;
    [].forEach.call(this.children, function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
    document.documentElement.style.setProperty('--hue', HUES[voice]);
    boot(); var h = sound(60, 0.7); setTimeout(function () { h.stop(); }, 380);
  });
  $('vol').addEventListener('input', levels);
  $('verb').addEventListener('input', levels);
  $('oct-down').addEventListener('click', function () { shift(-1); });
  $('oct-up').addEventListener('click', function () { shift(1); });
  $('sustain').addEventListener('click', function () { latch = !latch; pedal(latch); });
  NAMES.forEach(function (n, i) { var o = document.createElement('option'); o.value = i; o.textContent = n; $('root').appendChild(o); });
  ['root', 'scale', 'labels'].forEach(function (id) { $(id).addEventListener('change', paint); });
  $('bpm').addEventListener('input', function () { $('bpm-o').textContent = this.value; });
  $('beat').addEventListener('change', function () { step = 0; rhythm(); });
  $('click').addEventListener('click', function () { toggle(this); rhythm(); });

  /* ---------- recorder ---------- */
  var tape = [], playing = false;
  function recInfo(s) { $('rec-info').textContent = s; }
  function stopTape() {
    tape.forEach(clearTimeout); tape = [];
    if (playing) { playing = false; if (take) take.ev.forEach(function (e) { if (active[e.m]) noteOff(e.m, 'tape'); }); }
    $('play').textContent = 'Play back';
  }
  function runTape() {
    tape = take.ev.map(function (e) { return setTimeout(function () { if (e.on) noteOn(e.m, 'tape'); else noteOff(e.m, 'tape'); }, e.t * 1000); });
    tape.push(setTimeout(function () {
      if (playing && $('loop').getAttribute('aria-pressed') === 'true') runTape();
      else { stopTape(); recInfo('Finished. ' + takeText()); }
    }, take.len * 1000 + 80));
  }
  function takeText() { var n = take.ev.filter(function (e) { return e.on; }).length; return n + (n === 1 ? ' note, ' : ' notes, ') + take.len.toFixed(1) + ' seconds.'; }
  $('rec').addEventListener('click', function () {
    if (toggle(this)) {
      stopTape(); boot();
      rec = { t0: performance.now(), ev: [] };
      this.lastElementChild.textContent = 'Stop';
      recInfo('Recording. Play something, then press Stop.');
    } else {
      var end = (performance.now() - rec.t0) / 1000, ev = rec.ev, open = {};
      ev.forEach(function (e) { if (e.on) open[e.m] = 1; else delete open[e.m]; });
      Object.keys(open).forEach(function (m) { ev.push({ t: end, on: 0, m: +m }); });
      rec = null; this.lastElementChild.textContent = 'Record';
      var any = ev.some(function (e) { return e.on; });
      take = any ? { ev: ev, len: Math.max(0.4, end) } : take;
      $('play').disabled = $('wipe').disabled = !take;
      recInfo(any ? 'Saved. ' + takeText() : 'No notes were played, so nothing was saved.');
    }
  });
  $('play').addEventListener('click', function () {
    if (!take) return;
    if (playing) { stopTape(); recInfo('Stopped. ' + takeText()); return; }
    boot(); playing = true; this.textContent = 'Stop'; recInfo('Playing your recording.'); runTape();
  });
  $('loop').addEventListener('click', function () { toggle(this); });
  $('wipe').addEventListener('click', function () {
    stopTape(); take = null; $('play').disabled = this.disabled = true; recInfo('Nothing recorded yet.');
  });

  /* ---------- tunes ---------- */
  function tune(str) {   // "60 60:2 67:.5" -> [[midi, beats]]
    return str.split(/\s+/).map(function (s) { var p = s.split(':'); return [+p[0], p[1] ? +p[1] : 1]; });
  }
  var SONGS = {
    twinkle: tune('60 60 67 67 69 69 67:2 65 65 64 64 62 62 60:2 67 67 65 65 64 64 62:2 67 67 65 65 64 64 62:2 60 60 67 67 69 69 67:2 65 65 64 64 62 62 60:2'),
    ode: tune('64 64 65 67 67 65 64 62 60 60 62 64 64:1.5 62:.5 62:2 64 64 65 67 67 65 64 62 60 60 62 64 62:1.5 60:.5 60:2'),
    elise: tune('76:.5 75:.5 76:.5 75:.5 76:.5 71:.5 74:.5 72:.5 69:1.5 60:.5 64:.5 69:.5 71:1.5 64:.5 68:.5 71:.5 72:1.5 64:.5 76:.5 75:.5 76:.5 75:.5 76:.5 71:.5 74:.5 72:.5 69:1.5 60:.5 64:.5 69:.5 71:1.5 64:.5 72:.5 71:.5 69:2'),
    birthday: tune('67:.75 67:.25 69 67 72 71:2 67:.75 67:.25 69 67 74 72:2 67:.75 67:.25 79 76 72 71 69 77:.75 77:.25 76 72 74 72:2')
  };
  var at = -1, autoT = [];
  function songInfo(s) { $('song-info').textContent = s; }
  function song() { return SONGS[$('song').value]; }
  function mark() {
    Object.keys(keyOf).forEach(function (m) { keyOf[m].classList.remove('is-next'); });
    if (at < 0) return;
    var k = keyOf[song()[at][0]];
    if (k) k.classList.add('is-next');
  }
  function reach() {   // put the whole tune on the keyboard
    var want = octs === 2 ? 4 : 3;
    if (base !== want) { base = want; build(); }
  }
  function endTeach() { at = -1; $('teach').setAttribute('aria-pressed', 'false'); mark(); }
  function endAuto() {
    autoT.forEach(clearTimeout); autoT = [];
    if ($('auto').getAttribute('aria-pressed') === 'true') { $('auto').setAttribute('aria-pressed', 'false'); song().forEach(function (n) { if (active[n[0]]) noteOff(n[0], 'tape'); }); }
  }
  function lesson(m) {
    if (at < 0) return;
    var s = song();
    if (m !== s[at][0]) { songInfo('Not that one. Look for the glowing key.'); return; }
    at++;
    if (at >= s.length) { endTeach(); songInfo('You played the whole tune. Well done.'); return; }
    songInfo('Note ' + (at + 1) + ' of ' + s.length + '.'); mark();
  }
  $('teach').addEventListener('click', function () {
    endAuto();
    if (toggle(this)) { reach(); at = 0; mark(); songInfo('Note 1 of ' + song().length + '. Press the glowing key.'); }
    else { endTeach(); songInfo('Teach me lights the next key and waits for you.'); }
  });
  $('auto').addEventListener('click', function () {
    var was = this.getAttribute('aria-pressed') === 'true';
    endTeach(); endAuto();
    if (was) { songInfo('Stopped.'); return; }
    this.setAttribute('aria-pressed', 'true'); reach(); boot(); songInfo('Playing. Watch which keys go down.');
    var beat = 60 / $('bpm').value, t = 0.15;
    song().forEach(function (n) {
      var d = n[1] * beat;
      autoT.push(setTimeout(function () { noteOn(n[0], 'tape'); }, t * 1000));
      autoT.push(setTimeout(function () { noteOff(n[0], 'tape'); }, (t + d * 0.9) * 1000));
      t += d;
    });
    autoT.push(setTimeout(function () { endAuto(); songInfo('That was the tune. Try Teach me next.'); }, t * 1000 + 100));
  });
  $('song').addEventListener('change', function () { endAuto(); endTeach(); songInfo('Teach me lights the next key and waits for you.'); });

  base = window.innerWidth < 600 ? 4 : 3;
  fit();
  window.addEventListener('resize', fit);
})();

// Sound and music, all made in the browser with Web Audio: nothing is downloaded.
// Music is a four-bar loop (Dm9, B flat maj7, Fmaj7, C6) at 96 beats a minute; drums and a faster arpeggio join as `level` rises.
export const createAudio = (opt) => {
  let ac, sfx, mus, eng, noise, timer, next = 0, n = 0, level = 0, playing = false;
  const hz = (m) => 440 * 2 ** ((m - 69) / 12), CH = [[50, 53, 57, 60, 64], [46, 50, 53, 57, 60], [41, 45, 48, 52, 55], [48, 52, 55, 57, 62]], STEP = 60 / 96 / 4;
  const env = (g, t, a, peak, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
  const tone = (out, type, f, t, a, peak, d, cut) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); let node = o; if (cut) { const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cut; o.connect(lp); node = lp; } env(g, t, a, peak, d); node.connect(g).connect(out); o.start(t); o.stop(t + a + d + 0.05); return o; };
  const hiss = (out, t, d, peak, f, type = 'highpass') => { const s = ac.createBufferSource(), g = ac.createGain(), fl = ac.createBiquadFilter(); s.buffer = noise; fl.type = type; fl.frequency.value = f; env(g, t, 0.002, peak, d); s.connect(fl).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + d + 0.05); };
  const bar = (i, t) => { const k = i % 16, c = CH[Math.floor(i / 16) % 4], lv = level;
    if (k === 0) c.slice(0, 4).forEach((m, j) => tone(mus, 'sawtooth', hz(m + (j ? 12 : 0)), t, 0.5, 0.05, STEP * 16, 700 + lv * 900));
    if (k === 0 || k === 6 || k === 10) tone(mus, 'triangle', hz(c[0] - 12), t, 0.01, 0.2, STEP * 3.5, 300);
    if (lv > 0.05 && k % (lv > 0.7 ? 1 : 2) === 0) { const ar = [0, 2, 4, 3, 1, 2, 4, 2], m = c[ar[(k / (lv > 0.7 ? 1 : 2)) % 8 | 0]] + 12 + (k % 8 === 6 ? 12 : 0); tone(mus, 'triangle', hz(m), t, 0.005, 0.05 + lv * 0.04, STEP * 1.8, 2400); }
    if (lv > 0.3 && k % 4 === 0) { const o = tone(mus, 'sine', 120, t, 0.002, 0.5, 0.22); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); }
    if (lv > 0.5 && k % 4 === 2) hiss(mus, t, 0.05, 0.1, 7000);
    if (lv > 0.75 && (k === 4 || k === 12)) hiss(mus, t, 0.12, 0.16, 1800, 'bandpass'); };
  const pump = () => { if (!ac || ac.state !== 'running') return; if (next < ac.currentTime) next = ac.currentTime + 0.05; while (next < ac.currentTime + 0.35) { if (playing && opt.music) bar(n, next); n += 1; next += STEP; } };
  const start = () => { if (ac) { ac.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); const master = ac.createDynamicsCompressor(); master.connect(ac.destination); sfx = ac.createGain(); sfx.connect(master); mus = ac.createGain(); mus.gain.value = 0.5; mus.connect(master);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i += 1) d[i] = Math.random() * 2 - 1;
    const o1 = ac.createOscillator(), o2 = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), w = ac.createBufferSource(), wf = ac.createBiquadFilter(), wg = ac.createGain(); o1.type = 'sawtooth'; o2.type = 'square'; lp.type = 'lowpass'; g.gain.value = 0; o1.connect(lp); o2.connect(lp); lp.connect(g).connect(sfx); o1.start(); o2.start();
    w.buffer = noise; w.loop = true; wf.type = 'bandpass'; wf.Q.value = 0.6; wg.gain.value = 0; w.connect(wf).connect(wg).connect(sfx); w.start(); eng = {o1, o2, lp, g, wf, wg}; timer = setInterval(pump, 90); };
  const on = () => ac && opt.sound;
  return {start, get ready() { return !!ac; }, get steps() { return n; },
    /** Engine and wind follow speed; silent unless flying. */
    engine(speed, live, boost = false) { if (!ac) return; const t = ac.currentTime, v = on() && live ? 1 : 0; eng.g.gain.setTargetAtTime(0.03 * v, t, 0.1); eng.o1.frequency.setTargetAtTime(46 + speed * 0.75, t, 0.1); eng.o2.frequency.setTargetAtTime((46 + speed * 0.75) * 1.503, t, 0.1); eng.lp.frequency.setTargetAtTime(260 + speed * 6 + (boost ? 600 : 0), t, 0.1); eng.wg.gain.setTargetAtTime(v * Math.min(0.09, speed / 1600 + (boost ? 0.03 : 0)), t, 0.15); eng.wf.frequency.setTargetAtTime(500 + speed * 9, t, 0.2); },
    /** Music plays while `live`; level 0..1 adds arpeggio, kick, hat and snare. */
    music(live, lv = 0) { playing = live; level = Math.max(0, Math.min(1, lv)); if (ac) mus.gain.setTargetAtTime(opt.music && live ? 0.5 : 0, ac.currentTime, 0.4); },
    chime(f, d = 0.18, type = 'sine') { if (on()) tone(sfx, type, f, ac.currentTime, 0.004, 0.14, d); },
    gate(streak, perfect) { if (!on()) return; const t = ac.currentTime, base = 62 + [0, 2, 4, 7, 9, 12, 14, 16][Math.min(7, streak % 8)]; tone(sfx, 'sine', hz(base + 12), t, 0.004, 0.16, 0.25); if (perfect) tone(sfx, 'sine', hz(base + 19), t + 0.07, 0.004, 0.14, 0.3); },
    miss() { if (on()) { const o = tone(sfx, 'square', 220, ac.currentTime, 0.005, 0.1, 0.3, 900); o.frequency.exponentialRampToValueAtTime(110, ac.currentTime + 0.3); } },
    hit() { if (on()) { hiss(sfx, ac.currentTime, 0.45, 0.5, 500, 'lowpass'); tone(sfx, 'sawtooth', 90, ac.currentTime, 0.003, 0.25, 0.4, 400); } },
    whoosh() { if (on()) hiss(sfx, ac.currentTime, 0.5, 0.12, 1200, 'bandpass'); },
    fanfare(notes = [74, 77, 81, 86]) { if (on()) notes.forEach((m, i) => tone(sfx, 'triangle', hz(m), ac.currentTime + i * 0.11, 0.005, 0.16, i === notes.length - 1 ? 0.7 : 0.18)); },
    stop() { clearInterval(timer); }};
};

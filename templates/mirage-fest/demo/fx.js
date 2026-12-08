/* Mirage Fest — the living background.
   1. A WebGL fragment shader: domain-warped noise, iridescent bands and a heat-haze shimmer.
      It follows the pointer, drifts with scroll and pulses to the music.
   2. A synth loop generated with WebAudio (no audio files). Off until the visitor presses Listen.
   3. An equaliser ring drawn from the analyser, and hero letters that warp to the beat.
   Reduced motion: the shader renders one still frame; the ring only moves while sound plays. */
(() => {
  'use strict';
  const root = document.documentElement;
  const rmq = matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = rmq.matches;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const params = new URLSearchParams(location.search);
  const lv = { bass: 0, mid: 0, high: 0, energy: 0 }; // smoothed analyser levels, 0..1

  /* ------------------------------------------------------------------ shader */
  const sky = document.getElementById('sky');
  let gl = null, uni = {}, glOk = false, frame = 0, lastT = 0, needStill = true;
  const ptr = { x: .62, y: .42, tx: .62, ty: .42 };
  let scrollN = 0, hue = 0, hueT = 0, scale = 1;
  const T0 = performance.now();

  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `precision mediump float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uScroll;uniform vec3 uAudio;uniform float uHue;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*noise(p);p=r*p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 pal(float x){x=fract(x)*6.;
vec3 a=vec3(.56,.42,1.),b=vec3(.62,.85,1.),c=vec3(.24,.95,.82),d=vec3(1.,.31,.72),e=vec3(1.,.78,.35);
vec3 k=mix(a,b,smoothstep(0.,1.,x));k=mix(k,c,smoothstep(1.,2.,x));k=mix(k,a,smoothstep(2.,3.,x));k=mix(k,d,smoothstep(3.,4.,x));k=mix(k,e,smoothstep(4.,5.,x));k=mix(k,a,smoothstep(5.,6.,x));return k;}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  vec2 m=(uMouse-.5)*vec2(uRes.x/uRes.y,1.);
  float t=uTime;
  vec2 p=uv*1.45;
  p.y-=uScroll*.5;
  p.x+=sin(p.y*16.-t*2.1)*.008*(1.+uAudio.z*3.);
  vec2 d=uv-m;float lens=exp(-dot(d,d)*4.5);
  p-=d*lens*(.5+uAudio.x*.4);
  vec2 q=vec2(fbm(p+vec2(0.,t*.05)),fbm(p+vec2(5.2,1.3)-t*.04));
  vec2 r=vec2(fbm(p+3.4*q+vec2(1.7,9.2)+t*.07+uAudio.x*.45),fbm(p+3.4*q+vec2(8.3,2.8)-t*.06));
  float f=fbm(p+2.8*r);
  float band=.5+.5*sin(f*15.+length(r)*7.-t*.7+uAudio.x*5.);
  vec3 iri=pal(f*1.1+length(q)*.6+uHue+uScroll*.06);
  float k=smoothstep(.18,1.05,f*f*1.7+.38*length(r));
  vec3 col=mix(vec3(.035,.018,.085),iri*.88,k);
  col*=.78+.32*smoothstep(.25,.95,band);
  col+=vec3(.96,.93,1.)*pow(band,20.)*(.32+.7*uAudio.z+.3*uAudio.x)*k;
  col+=iri*lens*(.1+uAudio.y*.25);
  float hz=exp(-pow((uv.y+.22)*4.5,2.));
  col+=vec3(1.,.5,.4)*hz*.08*(1.+uAudio.x*2.);
  col*=.74+.5*uAudio.x;
  col*=.5+.5*smoothstep(1.5,.15,length(uv*vec2(.75,1.)));
  gl_FragColor=vec4(col,1.);
}`;

  function initGL() {
    if (!sky || params.has('nogl')) return false;
    try {
      gl = sky.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false })
        || sky.getContext('experimental-webgl');
    } catch (_) { gl = null; }
    if (!gl) return false;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    try {
      const pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('link');
      gl.useProgram(pr);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      ['uRes', 'uTime', 'uMouse', 'uScroll', 'uAudio', 'uHue'].forEach((n) => { uni[n] = gl.getUniformLocation(pr, n); });
    } catch (e) { gl = null; return false; }
    sky.addEventListener('webglcontextlost', (e) => { e.preventDefault(); glOk = false; root.classList.remove('gl-on'); }, false);
    return true;
  }

  let lastW = 0, lastH = 0;
  function sizeSky(force) {
    if (!glOk) return;
    const w = innerWidth, h = Math.max(innerHeight, document.documentElement.clientHeight);
    if (!force && w === lastW && Math.abs(h - lastH) < 140) return; // ignore phone url-bar wobble
    lastW = w; lastH = h;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    scale = (coarse ? .42 : .55) * dpr;
    if (w * h > 2200 * 1300) scale *= .8;
    sky.width = Math.max(2, Math.round(w * scale));
    sky.height = Math.max(2, Math.round(h * scale));
    gl.viewport(0, 0, sky.width, sky.height);
    needStill = true;
  }

  function drawSky(now) {
    const t = reduced ? 14.0 : (now - T0) / 1000;
    ptr.x += (ptr.tx - ptr.x) * (reduced ? 1 : .06);
    ptr.y += (ptr.ty - ptr.y) * (reduced ? 1 : .06);
    hue += (hueT - hue) * (reduced ? 1 : .03);
    gl.uniform2f(uni.uRes, sky.width, sky.height);
    gl.uniform1f(uni.uTime, t);
    gl.uniform2f(uni.uMouse, ptr.x, 1 - ptr.y);
    gl.uniform1f(uni.uScroll, scrollN);
    gl.uniform3f(uni.uAudio, reduced ? 0 : lv.bass, reduced ? 0 : lv.mid, reduced ? 0 : lv.high);
    gl.uniform1f(uni.uHue, hue);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* ------------------------------------------------------------------ audio */
  const A = { ctx: null, playing: false, style: 'house', label: '', transpose: 0, step: 0, nextT: 0, timer: 0, vol: .55 };
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
  // 16-step patterns. Chords are MIDI notes; the root is the first note.
  const STYLES = {
    house: { name: 'Liquid house', bpm: 122, prog: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 66]],
      kick: 'x...x...x...x...', clap: '....x.......x...', hat: '..x...x...x...x.', ch: 'x.x.x.x.x.x.x.x.', bass: '..x...x...x..xx.', bassOct: -24,
      stab: '...x..x....x..x.', pad: false, arp: '', delay: .75, cut: 1700 },
    techno: { name: 'Hypnotic techno', bpm: 132, prog: [[50], [50], [48], [53]],
      kick: 'x...x...x...x...', clap: '....x.......x...', hat: '..x...x...x...x.', ch: 'xxxxxxxxxxxxxxxx', bass: 'xx.xx.xxx.xx.x.x', acid: [0, 0, 12, 0, 3, 0, 7, 12, 0, 0, 10, 0, 3, 15, 0, 7], bassOct: -12,
      stab: '', pad: false, arp: '', delay: .5, cut: 900 },
    ambient: { name: 'Dune ambient', bpm: 78, prog: [[53, 57, 60, 64, 67], [57, 60, 64, 67, 71], [50, 57, 60, 65, 69], [55, 59, 62, 67, 69]],
      kick: 'x.........x.....', soft: true, clap: '', hat: '', ch: '', bass: 'x.......x.......', bassOct: -24,
      stab: '', pad: true, arp: 'x..x...x..x...x.', arpUp: 24, delay: 1.5, cut: 1100 },
    disco: { name: 'Sunset disco', bpm: 116, prog: [[50, 53, 57, 60, 64], [55, 59, 62, 65, 69], [48, 52, 55, 59, 62], [57, 60, 64, 67]],
      kick: 'x...x...x...x...', clap: '....x.......x...', hat: '..x...x...x...x.', ch: 'x.x.x.x.x.x.x.x.', bass: 'x.x.x.x.x.x.x.x.', octBass: true, bassOct: -24,
      stab: '', pad: false, arp: 'xxxxxxxxxxxxxxxx', arpUp: 12, delay: .75, cut: 2400 },
    breaks: { name: 'Desert breaks', bpm: 110, prog: [[52, 55, 59, 62], [57, 60, 64, 67], [52, 55, 59, 62], [59, 62, 66, 69]],
      kick: 'x.....x...x.....', clap: '....x.......x..x', hat: '', ch: 'x.xxx.xxx.xxx.xx', bass: 'x..x..x...x.x...', bassOct: -24,
      tom: 'x..x..x...x..x..', stab: '', pad: false, arp: 'x.x..x.x..x.x..x', arpUp: 12, pluck: true, delay: .75, cut: 1500 },
    dub: { name: 'Tidal dub', bpm: 84, prog: [[55, 58, 62], [55, 58, 62], [53, 57, 60], [51, 55, 58]],
      kick: 'x.........x.....', clap: '........x.......', rim: true, hat: '', ch: '..x...x...x...x.', bass: 'x..x....x.x..x..', bassOct: -24, sub: true,
      stab: '..x...x...x...x.', skank: true, pad: false, arp: '', delay: .75, fb: .55, cut: 1300 },
  };

  function makeCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    const c = new AC();
    A.ctx = c;
    A.out = c.createGain(); A.out.gain.value = 0;
    A.analyser = c.createAnalyser(); A.analyser.fftSize = 256; A.analyser.smoothingTimeConstant = .72;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = .004; comp.release.value = .18;
    A.bus = c.createGain(); A.bus.gain.value = .75;
    A.bus.connect(comp); comp.connect(A.out); A.out.connect(A.analyser); A.analyser.connect(c.destination);
    A.send = c.createGain(); A.send.gain.value = .5;
    A.delay = c.createDelay(2); A.fb = c.createGain(); A.fb.gain.value = .38;
    const dl = c.createBiquadFilter(); dl.type = 'lowpass'; dl.frequency.value = 2400;
    A.send.connect(A.delay); A.delay.connect(dl); dl.connect(A.fb); A.fb.connect(A.delay); dl.connect(A.bus);
    const len = c.sampleRate; const b = c.createBuffer(1, len, c.sampleRate); const d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    A.noise = b;
    A.bins = new Uint8Array(A.analyser.frequencyBinCount);
    return true;
  }

  function vca(t, peak, att, dec) {
    const g = A.ctx.createGain();
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + att);
    g.gain.exponentialRampToValueAtTime(.0001, t + att + dec);
    return g;
  }
  function kick(t, v) {
    const c = A.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(44, t + .12);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .42);
    o.connect(g); g.connect(A.bus); o.start(t); o.stop(t + .45);
  }
  function noise(t, type, f, q, dec, v, send) {
    const c = A.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter();
    s.buffer = A.noise; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = c.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + dec);
    s.connect(fl); fl.connect(g); g.connect(A.bus);
    if (send) { const sg = c.createGain(); sg.gain.value = send; g.connect(sg); sg.connect(A.send); }
    s.start(t, Math.random() * .8); s.stop(t + dec + .02);
  }
  function tone(t, f, o) {
    const c = A.ctx, osc = c.createOscillator(), fl = c.createBiquadFilter();
    osc.type = o.type || 'sawtooth'; osc.frequency.value = f; if (o.detune) osc.detune.value = o.detune;
    fl.type = 'lowpass'; fl.frequency.setValueAtTime(o.cut || 1200, t); fl.Q.value = o.q || 1;
    if (o.cutEnd) fl.frequency.exponentialRampToValueAtTime(o.cutEnd, t + o.dur);
    const g = vca(t, o.v || .1, o.att || .005, o.dur || .2);
    osc.connect(fl); fl.connect(g); g.connect(A.bus);
    if (o.send) { const sg = c.createGain(); sg.gain.value = o.send; g.connect(sg); sg.connect(A.send); }
    osc.start(t); osc.stop(t + (o.att || .005) + (o.dur || .2) + .05);
  }

  function playStep(step, t) {
    const S = STYLES[A.style];
    const i = step & 15, bar = (step >> 4) & 3, beat = 60 / S.bpm;
    const tr = A.transpose;
    const chord = S.prog[bar].map((n) => n + tr);
    const root = chord[0];
    const on = (p) => p && p[i] === 'x';
    if (on(S.kick)) kick(t, S.soft ? .55 : .95);
    if (on(S.clap)) { if (S.rim) noise(t, 'bandpass', 2600, 6, .08, .35, .6); else noise(t, 'bandpass', 1500, .9, .17, .5, .08); }
    if (on(S.hat)) noise(t, 'highpass', 7500, .7, .22, .16);
    if (on(S.ch)) noise(t, 'highpass', 9000, .8, .045, i % 2 ? .08 : .12);
    if (on(S.tom)) { const c = A.ctx, o = c.createOscillator(), g = vca(t, .35, .003, .22); const f = [196, 247, 165, 220][(i >> 2) & 3]; o.frequency.setValueAtTime(f * 1.4, t); o.frequency.exponentialRampToValueAtTime(f, t + .05); o.connect(g); g.connect(A.bus); o.start(t); o.stop(t + .3); }
    if (on(S.bass)) {
      let n = root + S.bassOct;
      if (S.acid) n = root + S.bassOct + S.acid[i];
      if (S.octBass) n += (i % 4 === 2) ? 12 : 0;
      if (S.acid) {
        const sweep = 400 + 1600 * (.5 + .5 * Math.sin((step / 64) * Math.PI * 2));
        tone(t, midi(n), { type: 'sawtooth', cut: sweep * 2.2, cutEnd: 180, q: 14, dur: .14, v: .16 });
      } else if (S.sub) tone(t, midi(n), { type: 'sine', cut: 400, dur: .42, v: .5 });
      else tone(t, midi(n), { type: 'sawtooth', cut: 520, cutEnd: 160, q: 3, dur: S.octBass ? .14 : .2, v: .3 });
    }
    if (on(S.stab)) chord.slice(0, 4).forEach((n, k) => tone(t, midi(n + (S.skank ? 12 : 0)), { type: k % 2 ? 'square' : 'sawtooth', cut: S.cut, cutEnd: 500, q: 2, dur: S.skank ? .1 : .16, v: .045, send: S.skank ? .9 : .35, detune: k * 4 }));
    if (S.pad && i === 0) chord.forEach((n) => { [-7, 7].forEach((dt) => tone(t, midi(n), { type: 'sawtooth', cut: S.cut, q: .5, att: 1.2, dur: beat * 4 - .6, v: .035, detune: dt, send: .4 })); });
    if (on(S.arp)) {
      const n = chord[(i * 3 + bar) % chord.length] + (S.arpUp || 12) + (i % 8 === 6 ? 12 : 0);
      if (S.pluck) tone(t, midi(n), { type: 'triangle', cut: 3200, dur: .22, v: .13, send: .4 });
      else if (S.pad) tone(t, midi(n), { type: 'sine', cut: 4000, att: .02, dur: .9, v: .07, send: .8 });
      else tone(t, midi(n), { type: 'square', cut: 2600, cutEnd: 900, q: 3, dur: .1, v: .04, send: .35 });
    }
  }

  function tick() {
    const c = A.ctx; if (!c || !A.playing) return;
    const spb = 60 / STYLES[A.style].bpm / 4;
    if (A.nextT < c.currentTime - .2) A.nextT = c.currentTime + .05;
    while (A.nextT < c.currentTime + .14) {
      playStep(A.step, A.nextT);
      A.nextT += spb; A.step = (A.step + 1) % 64;
    }
  }

  function setDelayFor(style) {
    if (!A.ctx) return;
    const S = STYLES[style], c = A.ctx, beat = 60 / S.bpm;
    A.delay.delayTime.setTargetAtTime(Math.min(1.9, beat * S.delay), c.currentTime, .05);
    A.fb.gain.setTargetAtTime(S.fb || .38, c.currentTime, .05);
  }

  function emit() {
    document.dispatchEvent(new CustomEvent('mf:audio', { detail: { playing: A.playing, style: A.style, styleName: STYLES[A.style].name, bpm: STYLES[A.style].bpm, label: A.label } }));
  }

  async function play(style, label, transpose) {
    if (style && STYLES[style]) A.style = style;
    A.label = label || '';
    A.transpose = transpose || 0;
    if (!A.ctx && !makeCtx()) { emit(); return false; }
    const c = A.ctx;
    try { if (c.state !== 'running') await c.resume(); } catch (_) { /* ignore */ }
    setDelayFor(A.style);
    if (!A.playing) {
      A.playing = true; A.step = 0; A.nextT = c.currentTime + .06;
      A.out.gain.cancelScheduledValues(c.currentTime);
      A.out.gain.setTargetAtTime(A.vol * .9, c.currentTime, .08);
      clearInterval(A.timer); A.timer = setInterval(tick, 25); tick();
    } else {
      A.step = A.step - (A.step % 16) + 16; // restart on the next bar line
    }
    emit(); kickLoop();
    return true;
  }
  function stop() {
    if (!A.ctx || !A.playing) { A.playing = false; emit(); return; }
    const c = A.ctx;
    A.playing = false; A.label = '';
    clearInterval(A.timer);
    A.out.gain.cancelScheduledValues(c.currentTime);
    A.out.gain.setTargetAtTime(0, c.currentTime, .06);
    setTimeout(() => { if (!A.playing) c.suspend().catch(() => {}); }, 450);
    emit(); kickLoop();
  }
  function setVolume(v) {
    A.vol = Math.max(0, Math.min(1, v));
    if (A.ctx && A.playing) A.out.gain.setTargetAtTime(A.vol * .9, A.ctx.currentTime, .05);
  }
  document.addEventListener('visibilitychange', () => {
    if (!A.ctx) return;
    if (document.hidden) { if (A.playing) { clearInterval(A.timer); A.ctx.suspend().catch(() => {}); } }
    else if (A.playing) { A.ctx.resume().then(() => { A.nextT = A.ctx.currentTime + .05; clearInterval(A.timer); A.timer = setInterval(tick, 25); }).catch(() => {}); }
    kickLoop();
  });

  function readLevels() {
    if (!A.ctx || !A.playing) { lv.bass *= .9; lv.mid *= .9; lv.high *= .9; lv.energy *= .9; return; }
    A.analyser.getByteFrequencyData(A.bins);
    const b = A.bins, avg = (a, z) => { let s = 0; for (let k = a; k < z; k++) s += b[k]; return s / ((z - a) * 255); };
    const bass = avg(1, 5), mid = avg(6, 30), high = avg(30, 90);
    lv.bass += (Math.min(1, Math.max(0, (bass - .35) * 1.9)) - lv.bass) * .5;
    lv.mid += (Math.min(1, mid * 1.8) - lv.mid) * .3;
    lv.high += (Math.min(1, high * 3) - lv.high) * .3;
    lv.energy = (lv.bass + lv.mid + lv.high) / 3;
  }

  /* ------------------------------------------------------------------ equaliser ring */
  const ring = document.getElementById('ring');
  const orbWrap = document.querySelector('[data-orb]');
  const rc = ring ? ring.getContext('2d') : null;
  let ringSize = 0;
  function sizeRing() {
    if (!ring) return;
    const r = ring.getBoundingClientRect(); const dpr = Math.min(devicePixelRatio || 1, 2);
    ringSize = r.width; ring.width = Math.round(r.width * dpr); ring.height = Math.round(r.width * dpr);
    rc.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function drawRing(now) {
    if (!rc || !ringSize) return;
    const S = ringSize, cx = S / 2, N = 72, R0 = S * .3, L = S * .19;
    rc.clearRect(0, 0, S, S);
    const t = now / 1000;
    const live = A.playing && A.bins;
    rc.lineCap = 'round';
    rc.lineWidth = Math.max(2.5, S / 120);
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 - Math.PI / 2;
      const mir = i < N / 2 ? i : N - i; // mirror so bass sits at the top
      let v;
      if (live) v = A.bins[2 + Math.floor(mir * 1.35)] / 255;
      else v = reduced ? .12 : .1 + .08 * Math.sin(t * 1.4 + i * .35) + .04 * Math.sin(t * 2.3 - i * .7);
      v = Math.max(.04, v);
      const r1 = R0 + lv.bass * S * .02, r2 = r1 + v * L;
      const h = (i / N) * 360 + hue * 360 + (reduced ? 0 : t * 14);
      rc.strokeStyle = `hsl(${h % 360} 95% ${62 + v * 18}%)`;
      rc.beginPath();
      rc.moveTo(cx + Math.cos(a) * r1, cx + Math.sin(a) * r1);
      rc.lineTo(cx + Math.cos(a) * r2, cx + Math.sin(a) * r2);
      rc.stroke();
    }
    // a thin chrome hoop that breathes with the bass
    rc.lineWidth = 1.5;
    rc.strokeStyle = `rgba(246,242,255,${.25 + lv.bass * .5})`;
    rc.beginPath(); rc.arc(cx, cx, R0 - 8 + lv.bass * 6, 0, Math.PI * 2); rc.stroke();
    if (orbWrap) orbWrap.style.setProperty('--pulse', reduced ? 0 : lv.bass.toFixed(3));
  }

  /* ------------------------------------------------------------------ warped letters */
  const letters = [...document.querySelectorAll('[data-warp] .wl')];
  let lrects = [];
  function measureLetters() {
    const sy = scrollY;
    lrects = letters.map((el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + sy + r.height / 2, w: r.width }; });
  }
  let mouseDoc = { x: -9999, y: -9999 };
  function warp(now) {
    if (reduced) return;
    const t = now / 1000;
    letters.forEach((el, i) => {
      const L = lrects[i]; if (!L) return;
      const ph = t * 1.5 + i * .75;
      const dx = mouseDoc.x - L.x, dy = mouseDoc.y - L.y;
      const near = Math.exp(-(dx * dx + dy * dy) / (L.w * L.w * 3.2));
      const y = Math.sin(ph) * (3 + lv.bass * 10) - near * 10;
      const sk = Math.sin(ph * .7) * (3 + lv.mid * 8) + near * dx / L.w * -6;
      const sy = 1 + lv.bass * .16 * (1 + Math.sin(i * 1.3 + t * 6)) + near * .12;
      const sx = 1 - near * .04 + lv.high * .03;
      el.style.transform = `translate3d(0,${y.toFixed(2)}px,0) skewX(${sk.toFixed(2)}deg) scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
    });
  }
  function resetLetters() { letters.forEach((el) => { el.style.transform = ''; }); }

  /* ------------------------------------------------------------------ loop */
  let heroVisible = true, ringVisible = true;
  if ('IntersectionObserver' in window) {
    const hero = document.querySelector('.hero');
    if (hero) new IntersectionObserver((es) => { heroVisible = es[0].isIntersecting; kickLoop(); }).observe(hero);
    if (orbWrap) new IntersectionObserver((es) => { ringVisible = es[0].isIntersecting; kickLoop(); }).observe(orbWrap);
  }
  let running = false;
  function wantsLoop() {
    if (document.hidden) return false;
    if (reduced) return A.playing && ringVisible; // only the meter moves
    return true;
  }
  function loop(now) {
    if (!wantsLoop()) { running = false; return; }
    frame = requestAnimationFrame(loop);
    if (coarse && now - lastT < 30) return; // ~30 fps on phones
    lastT = now;
    readLevels();
    if (glOk && !reduced) drawSky(now);
    if (ringVisible) drawRing(now);
    if (heroVisible) warp(now);
  }
  function kickLoop() {
    if (reduced && glOk && needStill) { drawSky(performance.now()); needStill = false; }
    if (!wantsLoop()) {
      if (reduced && rc) { lv.bass = lv.mid = lv.high = 0; drawRing(0); }
      return;
    }
    if (!running) { running = true; frame = requestAnimationFrame(loop); }
  }

  /* ------------------------------------------------------------------ inputs */
  addEventListener('pointermove', (e) => {
    ptr.tx = e.clientX / innerWidth; ptr.ty = e.clientY / innerHeight;
    mouseDoc.x = e.clientX; mouseDoc.y = e.clientY + scrollY;
  }, { passive: true });
  let scrollRaf = 0;
  addEventListener('scroll', () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      scrollN = scrollY / Math.max(1, innerHeight);
      if (reduced) return; // the still frame stays still
    });
  }, { passive: true });
  // each section nudges the palette
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) hueT = parseFloat(e.target.dataset.hue || '0') + (A.playing ? A.transpose * .03 : 0); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('[data-hue]').forEach((s) => io.observe(s));
  }
  let rsT = 0;
  addEventListener('resize', () => {
    clearTimeout(rsT);
    rsT = setTimeout(() => { sizeSky(); sizeRing(); measureLetters(); if (reduced) { needStill = true; kickLoop(); } else drawRing(performance.now()); }, 120);
  }, { passive: true });
  rmq.addEventListener && rmq.addEventListener('change', (e) => { reduced = e.matches; resetLetters(); needStill = true; kickLoop(); });

  /* ------------------------------------------------------------------ start */
  glOk = initGL();
  if (glOk) { root.classList.add('gl-on'); sizeSky(true); }
  else root.classList.add('gl-off');
  sizeRing();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measureLetters(); });
  measureLetters();
  if (reduced) { drawRing(0); }
  kickLoop();

  window.MirageFX = {
    play, stop, setVolume,
    toggle(style, label, tr) { return A.playing ? (stop(), false) : play(style || A.style, label, tr); },
    get playing() { return A.playing; },
    get style() { return A.style; },
    get label() { return A.label; },
    styles: STYLES,
    get gl() { return glOk; },
    setHue(h) { hueT = h; },
  };
})();

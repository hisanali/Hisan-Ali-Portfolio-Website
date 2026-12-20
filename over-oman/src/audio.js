// Cabin sound made on the spot: air over the airframe and two small engines behind you.

export class Sound {
  constructor() { this.on = false; this.ctx = null; }

  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    const len = ctx.sampleRate * 3, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {            // pink-ish noise
      const w = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0526;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
    }
    // Loop without a click: cross-fade the tail into the head.
    const fade = Math.floor(ctx.sampleRate * 0.25);
    for (let i = 0; i < fade; i++) { const t = i / fade; d[i] = d[i] * t + d[len - fade + i] * (1 - t); }
    const noise = () => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = (len - fade) / ctx.sampleRate; s.start(0, Math.random() * 2); return s; };
    this.master = ctx.createGain(); this.master.gain.value = 0; this.master.connect(ctx.destination);

    this.windFilter = ctx.createBiquadFilter(); this.windFilter.type = 'bandpass'; this.windFilter.frequency.value = 520; this.windFilter.Q.value = 0.55;
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0.2;
    noise().connect(this.windFilter).connect(this.windGain).connect(this.master);

    this.rumbleFilter = ctx.createBiquadFilter(); this.rumbleFilter.type = 'lowpass'; this.rumbleFilter.frequency.value = 150;
    this.rumbleGain = ctx.createGain(); this.rumbleGain.gain.value = 0.5;
    noise().connect(this.rumbleFilter).connect(this.rumbleGain).connect(this.master);

    this.whineFilter = ctx.createBiquadFilter(); this.whineFilter.type = 'bandpass'; this.whineFilter.frequency.value = 2400; this.whineFilter.Q.value = 9;
    this.whineGain = ctx.createGain(); this.whineGain.gain.value = 0.03;
    noise().connect(this.whineFilter).connect(this.whineGain).connect(this.master);
  }

  set(on) {
    this.on = on;
    if (on) this.start();
    if (this.ctx) this.master.gain.setTargetAtTime(on ? 0.55 : 0, this.ctx.currentTime, 0.25);
  }

  // speed 0..1.6, throttle 0..1, turn = how hard the aircraft is manoeuvring
  update(speed, throttle, turn, hush) {
    if (!this.ctx || !this.on) return;
    const t = this.ctx.currentTime, k = hush ? 0.35 : 1;
    this.windFilter.frequency.setTargetAtTime(380 + speed * 620 + turn * 160, t, 0.2);
    this.windGain.gain.setTargetAtTime((0.1 + speed * 0.22 + turn * 0.08) * k, t, 0.2);
    this.rumbleFilter.frequency.setTargetAtTime(110 + throttle * 150, t, 0.3);
    this.rumbleGain.gain.setTargetAtTime((0.3 + throttle * 0.45) * k, t, 0.3);
    this.whineFilter.frequency.setTargetAtTime(1700 + throttle * 1900, t, 0.4);
    this.whineGain.gain.setTargetAtTime((0.012 + throttle * 0.035) * k, t, 0.4);
  }
}

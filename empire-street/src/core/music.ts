// The background music: calm, warm, generative. Each district has its own tune (a key, a slow
// chord progression and a feel), played on a soft electric piano or felt piano over a warm string
// pad and a round bass, with a gentle melody that comes and goes, all in a little room of reverb.
// At night it plays slower, lower and softer; in winter little music-box bells join in.
// Everything is synthesised: there are no audio files.

/** A MIDI note number as a frequency in hertz. */
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);

type Keys = 'rhodes' | 'felt' | 'pluck';

interface Theme {
  bpm: number;
  /** One chord a bar, e.g. 'C maj9' or 'F# m7'. */
  chords: string[];
  /** The key: its tonic (0 = C) and whether the melody keeps to the major or the minor pentatonic. */
  key: number;
  minor?: boolean;
  keys: Keys;
  /** Which chord tone each eighth note of a bar plays in the broken-chord pattern. */
  arp: number[];
  /** Off-beat eighths come this much late (0 = straight). */
  swing?: number;
  /** Seed for the melody, so each tune keeps its own. */
  seed: number;
}

/** One tune per district, and one for being at home. All slow, all in warm seventh and ninth chords. */
export const THEMES: Record<string, Theme> = {
  neighborhood: { bpm: 74, key: 0, keys: 'rhodes', seed: 1, arp: [0, 2, 1, 3, 2, 1, 3, 2],
    chords: ['C maj9', 'A m9', 'F maj9', 'G 9sus', 'E m7', 'A m9', 'D m9', 'G 9sus'] },
  commercial: { bpm: 80, key: 5, keys: 'rhodes', seed: 2, arp: [0, 1, 2, 3, 1, 2, 3, 2],
    chords: ['F maj9', 'D m9', 'Bb maj9', 'C 9sus', 'A m7', 'D m9', 'G m9', 'C 9sus'] },
  downtown: { bpm: 70, key: 2, minor: true, keys: 'rhodes', seed: 3, arp: [0, 2, 3, 1, 2, 3, 1, 2], swing: 0.18,
    chords: ['D m9', 'G 9', 'C maj9', 'F maj9', 'E m7', 'A 7sus', 'D m9', 'A 7sus'] },
  beach: { bpm: 82, key: 7, keys: 'pluck', seed: 4, arp: [0, 1, 2, 3, 2, 3, 1, 2],
    chords: ['G maj9', 'E m9', 'C maj9', 'D 9sus', 'B m7', 'E m9', 'A m9', 'D 9sus'] },
  luxury: { bpm: 64, key: 3, keys: 'felt', seed: 5, arp: [0, 2, 1, 3, 0, 2, 1, 3],
    chords: ['Eb maj9', 'C m9', 'Ab maj9', 'Bb 9sus', 'G m7', 'C m9', 'F m9', 'Bb 9sus'] },
  industrial: { bpm: 76, key: 9, minor: true, keys: 'rhodes', seed: 6, arp: [0, 1, 2, 1, 3, 1, 2, 1],
    chords: ['A m9', 'F maj9', 'C maj9', 'G 69', 'A m9', 'D m9', 'F maj9', 'E 7sus'] },
  financial: { bpm: 72, key: 10, keys: 'felt', seed: 7, arp: [0, 2, 1, 3, 2, 1, 3, 2],
    chords: ['Bb maj9', 'G m9', 'Eb maj9', 'F 9sus', 'D m7', 'G m9', 'C m9', 'F 9sus'] },
  international: { bpm: 78, key: 2, keys: 'pluck', seed: 8, arp: [0, 1, 2, 3, 2, 1, 2, 3],
    chords: ['D maj9', 'B m9', 'G maj9', 'A 9sus', 'F# m7', 'B m9', 'E m9', 'A 9sus'] },
  home: { bpm: 62, key: 1, keys: 'felt', seed: 9, arp: [0, 2, 1, 3, 0, 2, 1, 3],
    chords: ['Db maj9', 'Bb m9', 'Gb maj9', 'Ab 9sus', 'F m7', 'Bb m9', 'Eb m9', 'Ab 9sus'] },
};

const NAMES: Record<string, number> = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
/** Chord qualities as intervals above the root (the root itself is left to the bass where it would crowd). */
const QUALITY: Record<string, number[]> = {
  maj9: [4, 7, 11, 14], m9: [3, 7, 10, 14], m7: [0, 3, 7, 10], '9sus': [5, 7, 10, 14], '7sus': [0, 5, 7, 10],
  9: [4, 7, 10, 14], 69: [4, 9, 14, 7], maj7: [0, 4, 7, 11],
};

interface Chord { root: number; tones: number[] }

/** Voices each chord close to the one before, so the harmony moves smoothly in the middle of the keyboard. */
function voice(names: string[]): { root: number; notes: number[] }[] {
  let centre = 62;
  return names.map((n) => {
    const [r, q] = n.split(' ');
    const root = NAMES[r];
    const pcs = QUALITY[q].map((i) => (root + i) % 12);
    const notes = pcs.map((pc) => {
      let m = pc + 12 * Math.round((centre - pc) / 12);
      while (m < 53) m += 12;
      while (m > 72) m -= 12;
      return m;
    }).sort((a, b) => a - b);
    // no two notes a semitone apart: the lower one (the ninth, usually) goes up an octave
    for (let i = 0; i < notes.length - 1; i++) {
      if (notes[i + 1] - notes[i] === 1) { notes[i] += 12; notes.sort((a, b) => a - b); i = -1; }
    }
    centre = (notes[0] + notes[notes.length - 1]) / 2 * 0.5 + 62 * 0.5;
    return { root, notes };
  });
}

interface MelodyNote { bar: number; step: number; midi: number; len: number }

/** A small seeded random generator, so a tune's melody is the same every time it comes round. */
function seeded(seed: number) {
  let s = seed * 9301 + 49297;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
}

/** Rhythms for a bar of melody, in eighth notes: [start, length]. */
const RHYTHMS: [number, number][][] = [
  [[0, 3], [3, 1], [4, 4]],
  [[0, 2], [2, 2], [4, 3]],
  [[1, 2], [3, 1], [4, 4]],
  [[0, 6]],
  [[0, 1.5], [2, 2], [5, 3]],
  [[2, 2], [4, 4]],
];

/**
 * An eight-bar melody: a two-bar idea, an answer, the idea again over new chords, and a long note
 * to close. Strong beats land on notes of the chord; the rest step gently through the scale.
 */
function compose(th: Theme, chords: { root: number; notes: number[] }[]): MelodyNote[] {
  const rnd = seeded(th.seed);
  const pent = th.minor ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9];
  const scale: number[] = [];
  for (let m = 64; m <= 86; m++) if (pent.includes((m - th.key + 120) % 12)) scale.push(m);
  const rhythmA = [RHYTHMS[Math.floor(rnd() * 3)], RHYTHMS[3 + Math.floor(rnd() * 3)]];
  const rhythmB = [RHYTHMS[Math.floor(rnd() * RHYTHMS.length)], RHYTHMS[3]];
  const plan = [rhythmA[0], rhythmA[1], rhythmB[0], rhythmB[1], rhythmA[0], rhythmA[1], RHYTHMS[Math.floor(rnd() * 3)], [[0, 8]] as [number, number][]];
  const out: MelodyNote[] = [];
  const mid = Math.floor(scale.length / 2);
  let idx = mid - 1;
  // the phrase climbs for the first half and settles in the second
  let dir = 1;
  for (let bar = 0; bar < 8; bar++) {
    if (bar === 3) dir = -1;
    if (bar === 5) dir = rnd() < 0.5 ? 1 : -1;
    if (bar === 7) dir = -1;
    const chordPcs = chords[bar].notes.map((n) => n % 12).concat([chords[bar].root]);
    for (const [step, len] of plan[bar]) {
      const strong = step === 0 || step === 4 || len >= 4;
      const target = idx + dir * (strong ? 1 + (rnd() < 0.4 ? 1 : 0) : rnd() < 0.75 ? 1 : -1);
      if (strong) {
        // land on the note of the chord nearest where the line was heading, and not the same note again
        let best = target, bestD = 99;
        for (let i = 2; i < scale.length - 2; i++) {
          if (!chordPcs.includes(scale[i] % 12) || i === idx) continue;
          const d = Math.abs(i - target);
          if (d < bestD) { bestD = d; best = i; }
        }
        idx = best;
      } else {
        idx = target;
      }
      if (idx <= 2 || idx >= scale.length - 3) dir = -dir;
      idx = Math.max(2, Math.min(scale.length - 3, idx));
      out.push({ bar, step, midi: scale[idx], len });
    }
  }
  return out;
}

interface Prepared { th: Theme; chords: { root: number; notes: number[] }[]; melody: MelodyNote[] }
const prepared = new Map<string, Prepared>();
/** A tune ready to play: its chords voiced and its melody written (also used by the tests). */
export function prepare(id: string): Prepared {
  let p = prepared.get(id);
  if (!p) {
    const th = THEMES[id];
    const chords = voice(th.chords);
    p = { th, chords, melody: compose(th, chords) };
    prepared.set(id, p);
  }
  return p;
}

/** A short room of reverb: decaying noise, a little darker as it fades. */
function roomImpulse(ctx: BaseAudioContext, seconds = 2.6): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const smooth = 0.2 + 0.75 * t; // later reflections are duller
      last = last * smooth + (Math.random() * 2 - 1) * (1 - smooth);
      d[i] = last * (1 - t) ** 2.4 * 1.6;
    }
  }
  return buf;
}

export class Music {
  private out: GainNode;
  private tone: BiquadFilterNode;
  private theme = 'neighborhood';
  private pending = 'neighborhood';
  private step = 0;
  /** When the next eighth note starts, on the audio clock. */
  next = 0;
  /** Counts eight-bar rounds, so the melody can rest every third time round. */
  private round = 0;
  private rnd = seeded(42);
  night = false;
  winter = false;
  /** While the music is switched off the clock keeps going, but nothing is played. */
  muted = false;

  constructor(private ctx: BaseAudioContext, destination: AudioNode) {
    this.tone = ctx.createBiquadFilter();
    this.tone.type = 'lowpass';
    this.tone.frequency.value = 4200;
    this.tone.Q.value = 0.4;
    this.out = ctx.createGain();
    this.out.connect(this.tone);
    const dry = ctx.createGain();
    dry.gain.value = 0.82;
    const verb = ctx.createConvolver();
    verb.buffer = roomImpulse(ctx);
    const wet = ctx.createGain();
    wet.gain.value = 0.42;
    this.tone.connect(dry).connect(destination);
    this.tone.connect(verb).connect(wet).connect(destination);
    this.next = ctx.currentTime + 0.2;
  }

  get themeId() { return this.theme; }
  get nextThemeId() { return this.pending; }

  /** The tune to change to at the start of the next bar. */
  setTheme(id: string) { if (THEMES[id]) this.pending = id; }

  /** Darker and softer at night. */
  setNight(night: boolean) {
    this.night = night;
    this.tone.frequency.setTargetAtTime(night ? 2300 : 4200, this.ctx.currentTime, 2);
  }

  /** Schedules every note that starts before `until` (seconds on the audio clock). */
  schedule(until: number) {
    while (this.next < until) {
      if (this.step % 8 === 0 && this.pending !== this.theme) { this.theme = this.pending; this.step = 0; this.round = 0; }
      const p = prepare(this.theme);
      const eighth = 60 / p.th.bpm / 2 * (this.night ? 1.12 : 1);
      if (!this.muted) this.play(p, this.step, this.next, eighth);
      this.step++;
      if (this.step % 64 === 0) this.round++;
      this.next += eighth;
    }
  }

  /** Restarts the clock (after the audio was suspended), from the start of a bar. */
  restart(at: number) { this.next = at; this.step -= this.step % 8; }

  private play(p: Prepared, step: number, t0: number, eighth: number) {
    const th = p.th;
    const bar = Math.floor(step / 8) % 8;
    const e = step % 8;
    const chord = p.chords[bar];
    const night = this.night;
    const t = t0 + (e % 2 === 1 ? (th.swing ?? 0) * eighth : 0);
    const barLen = eighth * 8;
    if (e === 0) {
      this.pad(chord.notes, t, barLen * 1.08);
      let bass = chord.root + 36;
      if (bass < 40) bass += 12;
      this.bass(hz(bass), t, eighth * 5, 1);
      this.keys(chord.notes.map(hz), t, barLen * 0.9, 0.5, th.keys, true);
    }
    if (e === 4 && !night) {
      let bass = chord.root + 36;
      if (bass < 40) bass += 12;
      this.bass(hz(bass + 7 > 55 ? bass - 5 : bass + 7), t, eighth * 3, 0.55);
    }
    // the broken chord: every eighth by day, every other at night, and never quite in time
    if (e > 0 && (!night || e % 2 === 0)) {
      const n = chord.notes[th.arp[e] % chord.notes.length] + (e >= 4 && th.arp[e] === 0 ? 12 : 0);
      const human = (this.rnd() - 0.5) * 0.018;
      this.keys([hz(n)], t + human, eighth * 3.2, 0.55 + this.rnd() * 0.25, th.keys, false);
    }
    // the melody: two rounds in three, with the third left to the chords
    if (this.round % 3 !== 2) {
      for (const m of p.melody) {
        if (m.bar !== bar || Math.floor(m.step) !== e) continue;
        const at = t0 + (m.step - e) * eighth + (m.step % 1 === 0 && e % 2 === 1 ? (th.swing ?? 0) * eighth : 0);
        const len = m.len * eighth * 1.15;
        const vel = night ? 0.6 : 0.85;
        this.keys([hz(m.midi - (night ? 12 : 0))], at, Math.max(len, eighth * 2.5), vel, th.keys, false, true);
        // in winter a little music box doubles the tune, two octaves up
        if (this.winter) this.bell(hz(m.midi + 12), at, night ? 0.5 : 0.75);
      }
    }
    // and in winter the odd twinkle between the notes
    if (this.winter && (e === 3 || e === 7) && this.rnd() < (night ? 0.2 : 0.3)) {
      const n = chord.notes[Math.floor(this.rnd() * chord.notes.length)] + 24;
      this.bell(hz(n), t + eighth * 0.5, 0.45);
    }
  }

  /** Electric piano (sine with a bell-like tine), felt piano (darker, softer) or a plucked harp. */
  private keys(freqs: number[], t: number, dur: number, vel: number, kind: Keys, chord: boolean, lead = false) {
    const ctx = this.ctx;
    const level = (chord ? 0.018 : lead ? 0.05 : 0.026) * vel;
    const decay = kind === 'pluck' ? Math.min(dur, 1.4) : kind === 'felt' ? dur * 1.3 : dur;
    for (const f of freqs) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(level, t + (kind === 'felt' ? 0.012 : 0.005));
      g.gain.exponentialRampToValueAtTime(level * 0.4, t + 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      g.connect(this.out);
      const a = ctx.createOscillator();
      a.type = kind === 'pluck' ? 'triangle' : 'sine';
      a.frequency.value = f;
      a.detune.value = (this.rnd() - 0.5) * 6;
      a.connect(g);
      a.start(t);
      a.stop(t + decay + 0.05);
      if (kind !== 'pluck') {
        // the second partial gives the tone its body; the tine its soft "ding"
        const b = ctx.createOscillator();
        b.frequency.value = f * 2;
        const bg = ctx.createGain();
        bg.gain.value = kind === 'felt' ? 0.12 : 0.22;
        b.connect(bg).connect(g);
        b.start(t);
        b.stop(t + decay + 0.05);
        if (kind === 'rhodes') {
          const c = ctx.createOscillator();
          c.frequency.value = f * 4.01;
          const cg = ctx.createGain();
          cg.gain.setValueAtTime(level * 0.5, t);
          cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
          c.connect(cg).connect(this.out);
          c.start(t);
          c.stop(t + 0.3);
        }
      }
    }
  }

  /** A warm string pad: two slightly detuned saws through a soft filter, swelling in slowly. */
  private pad(notes: number[], t: number, dur: number) {
    const ctx = this.ctx;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = this.night ? 650 : 950;
    f.Q.value = 0.3;
    const g = ctx.createGain();
    const level = this.night ? 0.0075 : 0.0095;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(level, t + Math.min(1.2, dur * 0.4));
    g.gain.setValueAtTime(level, t + dur * 0.75);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.6);
    f.connect(g).connect(this.out);
    for (const n of notes) {
      for (const d of [-7, 7]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = hz(n);
        o.detune.value = d;
        o.connect(f);
        o.start(t);
        o.stop(t + dur + 0.7);
      }
    }
  }

  /** A round, soft bass note. */
  private bass(freq: number, t: number, dur: number, vel: number) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    const level = 0.07 * vel * (this.night ? 0.75 : 1);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(level, t + 0.03);
    g.gain.exponentialRampToValueAtTime(level * 0.5, t + dur * 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(this.out);
    for (const [mult, type, v] of [[1, 'sine', 1], [2, 'triangle', 0.18]] as [number, OscillatorType, number][]) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = freq * mult;
      const og = ctx.createGain();
      og.gain.value = v;
      o.connect(og).connect(g);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
  }

  /** A music-box bell: a pure tone with a faint, slightly sour overtone, dying away. */
  private bell(freq: number, t: number, vel: number) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    const level = 0.016 * vel;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(level, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    g.connect(this.out);
    for (const [mult, v] of [[1, 1], [2.76, 0.25]]) {
      const o = ctx.createOscillator();
      o.frequency.value = freq * mult;
      const og = ctx.createGain();
      og.gain.value = v;
      o.connect(og).connect(g);
      o.start(t);
      o.stop(t + 1.65);
    }
  }
}

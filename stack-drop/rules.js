// Stack Drop rules. No drawing in here: the page and the tests both use this file. Metres and seconds.
export const SITE = {width: 12, swing: 7, storey: 3.4, grow: 0.6, mast: 20};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };

// One pass, side to side: 1.9 s at the first floor, 1.05 s from floor 45.
export const passTime = (n) => 1.05 + 0.85 * (1 - smooth((n - 1) / 44)) ** 1.15;
// Half of the perfect window, in seconds: 32 ms easing to 17 ms.
export const halfWindow = (n) => 0.017 + 0.015 * (1 - clamp((n - 1) / 40, 0, 1));
export const NEXT = 0.36; // seconds from a tap to the next swing

/* Wind starts above the rooftops. It moves the middle of the swing and always warns first. */
export const WARN = 1.6;
export const makeWind = (random = Math.random) => {
  let gusts = []; let next = Infinity; let calm = 0;
  const one = (g, t) => g.push * smooth((t - g.at) / 0.6) * (1 - smooth((t - g.at - 2.2) / 0.8));
  return {
    floor(n, t) {
      gusts = gusts.filter((g) => t - g.at < 3.2);
      if (n < 9) return;
      if (next === Infinity) next = t + 0.5;
      calm = Math.min(1, (n - 8) / 30);
      if (t < next) return;
      gusts.push({at: t + WARN, push: (random() < 0.5 ? -1 : 1) * (0.7 + 0.9 * calm)});
      next = t + 7 + 5 * random();
    },
    push: (t) => gusts.reduce((s, g) => s + one(g, t), 0),
    warning(t) { const g = gusts.find((x) => x.at > t - 2.4 && x.at - t <= WARN); return g ? {in: Math.max(0, g.at - t), side: Math.sign(g.push), power: Math.abs(g.push)} : null; },
  };
};

export const newGame = ({random = Math.random, wind: windOn = true} = {}) => {
  const wind = windOn ? makeWind(random) : {floor() {}, push: () => 0, warning: () => null};
  const floors = [{x: 0, z: 0, w: SITE.width, d: SITE.width, kind: 'base'}];
  const s = {floors, wind, load: null, height: 0, points: 0, streak: 0, bestStreak: 0, over: false, taps: []};
  // Where the load is at time t: a pure function, so a tap is judged at its own time stamp, not at a drawn frame.
  s.at = (t) => {
    const {axis, start, pass, n} = s.load;
    const e = Math.max(0, t - start);
    const reach = SITE.swing + 4 * Math.exp(-e * 3.4);
    return floors[n - 1][axis] + wind.push(t) - reach * Math.cos(Math.PI * e / pass);
  };
  s.spawn = (t) => {
    const n = floors.length; const top = floors[n - 1];
    s.load = {n, axis: n % 2 ? 'z' : 'x', start: t, pass: passTime(n), w: top.w, d: top.d};
    wind.floor(n, t);
    return s.load;
  };
  s.drop = (t) => {
    const {n, axis, pass} = s.load;
    const top = floors[n - 1]; const pos = s.at(t); const off = pos - top[axis];
    const side = axis === 'x' ? 'w' : 'd'; const size = top[side]; const miss = Math.abs(off);
    const v = (s.at(t + 0.001) - s.at(t - 0.001)) / 0.002;
    // The load's own speed turns metres into milliseconds, so the window is the same in calm and in wind.
    const cross = Math.max(Math.abs(v), SITE.swing * Math.PI / pass * 0.6);
    const r = {n, axis, pos, off, dir: Math.sign(v) || 1, ms: off / cross * (Math.sign(v) || 1) * 1000, x: top.x, z: top.z, w: top.w, d: top.d, points: 0, cut: null};
    s.load = null; s.taps.push(r);
    if (size - miss <= 0.5) { r[axis] = pos; r.kind = 'miss'; s.over = true; return r; }
    if (miss <= cross * halfWindow(n)) {
      r.kind = 'perfect'; s.streak += 1; s.bestStreak = Math.max(s.bestStreak, s.streak);
      if (s.streak >= 3 && (r.w < SITE.width || r.d < SITE.width)) { r.grew = true; r.w = Math.min(SITE.width, r.w + SITE.grow); r.d = Math.min(SITE.width, r.d + SITE.grow); }
      r.points = 100 * Math.min(10, s.streak);
    } else {
      s.streak = 0; r.kind = miss <= 0.9 ? 'good' : 'rough'; r.points = r.kind === 'good' ? 50 : 20;
      r[axis] = top[axis] + off / 2; r[side] = size - miss;
      r.cut = {x: r.x, z: r.z, w: r.w, d: r.d}; r.cut[axis] = r[axis] + Math.sign(off) * size / 2; r.cut[side] = miss;
    }
    s.points += r.points;
    floors.push({x: r.x, z: r.z, w: r.w, d: r.d, kind: r.kind});
    s.height = floors.length - 1;
    return r;
  };
  return s;
};

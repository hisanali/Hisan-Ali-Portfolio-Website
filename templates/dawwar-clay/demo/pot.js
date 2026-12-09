/* Dawwar: the clay on the wheel, as numbers.
   A pot is a stack of rings from the wheel head to the rim. Each ring has a radius in centimetres.
   Everything else on the page (the 3D wheel, the flat fallback drawing, the measurements, the
   booking) reads this one model. */
(() => {
  const RINGS = 26;
  const WALL = 0.55, FLOOR = 0.8; // cm
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* shapes as a few [height 0..1, radius cm] points; the rings are read off a smooth curve through them */
  const SHAPES = {
    cylinder: { h: 11, pts: [[0, 4.4], [0.3, 4.6], [0.7, 4.5], [1, 4.4]] },
    bowl: { h: 8.5, pts: [[0, 3.3], [0.16, 4.7], [0.5, 7.4], [0.85, 8.9], [1, 9.3]] },
    cup: { h: 9.5, pts: [[0, 3.2], [0.2, 3.9], [0.6, 4.2], [1, 4.3]] },
    vase: { h: 22, pts: [[0, 4], [0.25, 6.3], [0.5, 6.6], [0.75, 4.1], [0.9, 3.1], [1, 3.9]] },
    jar: { h: 16, pts: [[0, 4.7], [0.3, 7.2], [0.6, 7.4], [0.86, 5.3], [1, 5.1]] },
    bottle: { h: 24, pts: [[0, 4.3], [0.3, 6], [0.55, 5.3], [0.73, 2.5], [0.92, 1.9], [1, 2.6]] },
  };
  /* glazes: the colour on top, the colour it breaks to on edges, and how far down the pot was dipped */
  const GLAZES = [
    { id: 'celadon', top: '#a8cdb6', edge: '#7fa98f', body: '#d8c4a8', dip: 0.0, gloss: 0.92 },
    { id: 'cobalt', top: '#274a9c', edge: '#16306e', body: '#efe8da', dip: 0.46, gloss: 0.95 },
    { id: 'turquoise', top: '#2aa39c', edge: '#1b6f72', body: '#c98a5e', dip: 0.36, gloss: 0.9 },
    { id: 'tenmoku', top: '#2a1a14', edge: '#9a4a1e', body: '#3a241b', dip: 0.0, gloss: 0.97 },
    { id: 'shino', top: '#f1e6d2', edge: '#d9925a', body: '#c98a5e', dip: 0.3, gloss: 0.7 },
    { id: 'saffron', top: '#e3a52b', edge: '#b06a16', body: '#efe8da', dip: 0.55, gloss: 0.9 },
  ];

  const curve = (pts, t) => {
    // Catmull-Rom through unevenly spaced points
    let i = 0;
    while (i < pts.length - 2 && t > pts[i + 1][0]) i += 1;
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const u = clamp((t - p1[0]) / (p2[0] - p1[0] || 1), 0, 1);
    const m1 = (p2[1] - p0[1]) / ((p2[0] - p0[0]) || 1) * (p2[0] - p1[0]);
    const m2 = (p3[1] - p1[1]) / ((p3[0] - p1[0]) || 1) * (p2[0] - p1[0]);
    const u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p1[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[1] + (u3 - u2) * m2;
  };

  const pot = {
    RINGS, WALL, FLOOR, SHAPES, GLAZES,
    h: 11,
    r: new Array(RINGS).fill(4.5),
    version: 0,
    shape: 'cylinder',

    load(name) {
      const s = SHAPES[name] || SHAPES.cylinder;
      this.h = s.h;
      for (let i = 0; i < RINGS; i += 1) this.r[i] = curve(s.pts, i / (RINGS - 1));
      this.shape = name;
      this.version += 1;
    },
    copy() { return { h: this.h, r: this.r.slice() }; },
    restore(saved) { this.h = saved.h; this.r = saved.r.slice(); this.version += 1; },

    /* fingers on the clay: rings near height t move toward the radius the hand is at */
    pull(t, radius, amount) {
      const r = this.r, want = clamp(radius, 1.3, 12.5), spread = 0.13;
      for (let i = 0; i < RINGS; i += 1) {
        const d = (i / (RINGS - 1) - t) / spread;
        let w = Math.exp(-d * d) * amount;
        if (i === 0) w *= 0.3; // the foot is stuck to the wheel head
        r[i] += (want - r[i]) * Math.min(1, w);
      }
      for (let i = 1; i < RINGS - 1; i += 1) r[i] += 0.1 * (r[i - 1] + r[i + 1] - 2 * r[i]);
      r[0] = clamp(r[0], 2.4, 7.5);
      for (let i = 1; i < RINGS; i += 1) r[i] = clamp(r[i], 1.3, 12.5);
      this.shape = 'own';
      this.version += 1;
    },
    setHeight(cm) {
      const next = clamp(cm, 4, 28);
      if (Math.abs(next - this.h) < 0.001) return;
      this.h = next; this.shape = 'own'; this.version += 1;
    },
    radiusAt(t) {
      const x = clamp(t, 0, 1) * (RINGS - 1), i = Math.min(RINGS - 2, Math.floor(x));
      return lerp(this.r[i], this.r[i + 1], x - i);
    },

    /* how close wet clay is to giving way: 0 is safe, 1 collapses */
    risk() {
      const r = this.r, step = this.h / (RINGS - 1);
      let lean = 0, widest = 0, widestAt = 0;
      for (let i = 1; i < RINGS; i += 1) {
        const y = i * step;
        lean = Math.max(lean, Math.max(0, (r[i] - r[i - 1]) / step - 0.9) * clamp(y / 11, 0.25, 1.6));
        if (r[i] > widest) { widest = r[i]; widestAt = i; }
      }
      let narrow = r[0];
      for (let i = 0; i < widestAt; i += 1) narrow = Math.min(narrow, r[i]);
      const heavy = (widest / narrow - 1.2) / 1.8 * clamp(widestAt * step / 14, 0.35, 1.3);
      const thin = (this.h / (2 * r[0]) - 3.3) / 1.6;
      return clamp(Math.max(lean, heavy, thin), 0, 1.4);
    },

    measure() {
      const r = this.r, step = this.h / (RINGS - 1);
      let widest = 0, inside = 0, clay = Math.PI * r[0] * r[0] * FLOOR;
      for (let i = 0; i < RINGS; i += 1) {
        widest = Math.max(widest, r[i]);
        const inner = Math.max(0, r[i] - WALL), slice = i === 0 || i === RINGS - 1 ? step / 2 : step;
        if (i * step >= FLOOR) inside += Math.PI * inner * inner * slice;
        clay += Math.PI * (r[i] * r[i] - inner * inner) * slice;
      }
      const rim = r[RINGS - 1] * 2, wide = widest * 2, ratio = this.h / wide;
      let kind = 'jar';
      if (ratio < 0.36) kind = 'dish';
      else if (ratio < 0.72) kind = 'bowl';
      else if (rim / wide < 0.5 && ratio > 1.3) kind = 'bottle';
      else if (rim / wide < 0.82 && ratio > 1.15) kind = 'vase';
      else if (wide < 10.5 && ratio < 1.5) kind = 'cup';
      else if (ratio > 1.7) kind = 'tall';
      return {
        height: this.h, wide, rim, kind,
        holds: inside, // millilitres
        clay: clay * 1.75, // grams of wet stoneware
        fired: this.h * 0.88, // stoneware shrinks about 12% by the end of the glaze firing
      };
    },

    /* The same pot without WebGL: a shaded side view on a 2D canvas. Also used for the small pictures. */
    paint(ctx, W, H, opt = {}) {
      const shape = opt.shape ? SHAPES[opt.shape] : null;
      const rings = shape ? Array.from({ length: RINGS }, (_, i) => curve(shape.pts, i / (RINGS - 1))) : this.r;
      const tall = shape ? shape.h : this.h;
      const glaze = opt.glaze ? GLAZES.find((g) => g.id === opt.glaze) : null;
      const flop = opt.flop || 0;
      const fit = opt.fit || { h: Math.max(tall, 14), r: 12.5 };
      const scale = Math.min((H * 0.7) / fit.h, (W * 0.42) / fit.r);
      const cx = W / 2 + (opt.shift || 0), base = H * (opt.base || 0.86);
      const hh = tall * (1 - 0.66 * flop) * scale;
      const rad = (i) => rings[i] * (1 + 0.42 * flop * Math.sin((i / (RINGS - 1)) * 2.4 + 0.5)) * scale;
      const y = (i) => base - (i / (RINGS - 1)) * hh;
      ctx.clearRect(0, 0, W, H);
      if (opt.wheel !== false) {
        const wr = 15.5 * scale;
        ctx.fillStyle = 'rgba(0,0,0,.28)';
        ctx.beginPath(); ctx.ellipse(cx, base + wr * 0.2, wr * 1.04, wr * 0.26, 0, 0, 7); ctx.fill();
        const metal = ctx.createLinearGradient(cx - wr, 0, cx + wr, 0);
        metal.addColorStop(0, '#6f6a66'); metal.addColorStop(0.45, '#d9d4cc'); metal.addColorStop(1, '#7c7671');
        ctx.fillStyle = metal;
        ctx.beginPath(); ctx.ellipse(cx, base + wr * 0.06, wr, wr * 0.22, 0, 0, 7); ctx.fill();
      }
      const side = () => {
        ctx.beginPath();
        ctx.moveTo(cx - rad(0), y(0));
        for (let i = 1; i < RINGS; i += 1) ctx.lineTo(cx - rad(i), y(i));
        for (let i = RINGS - 1; i >= 0; i -= 1) ctx.lineTo(cx + rad(i), y(i));
        ctx.ellipse(cx, y(0), rad(0), rad(0) * 0.16, 0, 0, Math.PI);
        ctx.closePath();
      };
      const shade = (colour) => {
        const wide = Math.max(...rings) * scale * 1.42;
        const g = ctx.createLinearGradient(cx - wide, 0, cx + wide, 0);
        g.addColorStop(0, 'rgba(0,0,0,.62)'); g.addColorStop(0.3, 'rgba(0,0,0,0)'); g.addColorStop(0.42, 'rgba(255,255,255,.3)');
        g.addColorStop(0.55, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.66)');
        ctx.fillStyle = colour; ctx.fill();
        ctx.fillStyle = g; ctx.fill();
      };
      ctx.save();
      side();
      shade(glaze ? glaze.body : '#8d7361');
      if (glaze) {
        ctx.clip();
        const line = glaze.dip ? base - hh * glaze.dip : base + hh; // dip 0: glazed all the way down
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, line);
        for (let x = W; x >= 0; x -= 6) ctx.lineTo(x, line + Math.sin(x * 0.05) * hh * 0.025 + Math.sin(x * 0.13) * hh * 0.012);
        ctx.closePath();
        shade(glaze.top);
      }
      ctx.restore();
      // the rim and the dark inside
      const top = RINGS - 1, rr = rad(top);
      ctx.fillStyle = glaze ? glaze.edge : '#6f5a4c';
      ctx.beginPath(); ctx.ellipse(cx, y(top), rr, rr * 0.16, 0, 0, 7); ctx.fill();
      ctx.fillStyle = glaze ? 'rgba(0,0,0,.5)' : 'rgba(30,20,16,.62)';
      ctx.beginPath(); ctx.ellipse(cx, y(top) + rr * 0.012, Math.max(0, rr - WALL * scale), Math.max(0, rr - WALL * scale) * 0.15, 0, 0, 7); ctx.fill();
      return { scale, cx, base, hh };
    },
  };

  pot.load('cylinder');
  window.DawwarPot = pot;
})();

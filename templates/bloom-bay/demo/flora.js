/* Bloom & Bay. Shared botanical sprites, folded paper and the live bouquet simulation. */
(() => {
  'use strict';
  const TAU = Math.PI * 2;
  const INK = '#604332';
  const STEM = '#6c8957';
  const f = (n) => Math.round(n * 10) / 10;
  const f2 = (n) => Math.round(n * 100) / 100;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function rng(seed) {
    let s = seed | 0;
    return () => {
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const P = (d, fill, sw = 1.3, extra = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
  const SH = (d, fill, dx = 1.7, dy = 1.7) => `<path d="${d}" fill="${fill}" transform="translate(${dx} ${dy})"/>`;
  const L = (d, w = 1, c = INK, op = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${op < 1 ? ` opacity="${op}"` : ''}/>`;

  /* ---------- flower types ---------- */
  const FL = {
    'rose-blush': { name: 'Blush rose', price: 0.9, layer: 1, c: ['#f6c0b2', '#e2907f'], kind: 'rose', life: [7, 10] },
    'rose-red': { name: 'Red rose', price: 1.1, layer: 1, c: ['#cc3341', '#8e1f2b'], kind: 'rose', life: [7, 10] },
    'rose-white': { name: 'White rose', price: 1.0, layer: 1, c: ['#fcf7ee', '#e8d4bc'], kind: 'rose', life: [7, 10] },
    tulip: { name: 'Coral tulip', price: 0.8, layer: 1, c: ['#f38b6c', '#cf5f45'], kind: 'tulip', life: [5, 7] },
    peony: { name: 'Peony', price: 2.2, layer: 2, c: ['#f6aabd', '#de7a96', '#fcd8e0'], kind: 'peony', life: [5, 7] },
    lily: { name: 'Oriental lily', price: 1.8, layer: 0, c: ['#fffaf1', '#ee9daa', '#a94e2c'], kind: 'lily', life: [10, 14] },
    desert: { name: 'Desert rose', price: 1.5, layer: 1, c: ['#e66e8f', '#b64365', '#fff1e6'], kind: 'desert', life: [5, 8] },
    ranunculus: { name: 'Ranunculus', price: 1.2, layer: 2, c: ['#f8b57e', '#df8648'], kind: 'ranunculus', life: [7, 10] },
    bougain: { name: 'Bougainvillea', price: 1.0, layer: 0, c: ['#cd3f8d', '#93275e'], kind: 'bougain', life: [4, 6] },
    eucalyptus: { name: 'Eucalyptus', price: 0.6, layer: 0, c: ['#a9c2b5', '#7b978a'], kind: 'euc', life: [12, 18] },
    gyp: { name: "Baby's breath", price: 0.5, layer: 2, c: ['#ffffff', '#d7cfc2'], kind: 'gyp', life: [8, 12] },
    jasmine: { name: 'Arabian jasmine', price: 0.7, layer: 2, c: ['#fffdf6', '#efe1c6', '#f1cd5b'], kind: 'jasmine', life: [3, 5] },
  };

  function head(type) {
    const width = {rose:56,peony:70,ranunculus:50,tulip:48,desert:53,lily:73,bougain:54,euc:76,gyp:52,jasmine:50}[FL[type].kind];
    const y = type === 'eucalyptus' ? -61 : -width/2-14;
    const leaves = ['gyp','jasmine','eucalyptus'].includes(type) ? '' : '<image href="petals/leaves.webp" x="-35" y="-16" width="70" height="70"/>';
    return leaves + `<image href="petals/${type}.webp" x="${-width/2}" y="${y}" width="${width}" height="${width}"/>`;
  }

  /* ---------- wraps, ribbons, sizes ---------- */
  const WRAPS = {
    kraft: { name: 'Kraft', front: '#c99a6a', back: '#b48457', fold: '#dcb98f', price: 0, pat: 'pat-speck' },
    blush: { name: 'Blush tissue', front: '#f2cbbd', back: '#e3ab9b', fold: '#f9e2d9', price: 0.5 },
    sage: { name: 'Sage paper', front: '#aabc9e', back: '#8ea283', fold: '#c8d5bd', price: 0.5 },
    ivory: { name: 'Ivory linen', front: '#f4ebdb', back: '#ddcfb6', fold: '#fbf7ee', price: 1, pat: 'pat-linen' },
    terra: { name: 'Terracotta', front: '#cf7b58', back: '#b05e3d', fold: '#e3a083', price: 0.5 },
    news: { name: 'Newsprint', front: '#ece5d8', back: '#d6cdbd', fold: '#f7f2e8', price: 0, pat: 'pat-news' },
  };
  const RIBBONS = {
    blush: { name: 'Blush satin', c: '#e7a094' },
    sage: { name: 'Sage', c: '#6f8d69' },
    terra: { name: 'Terracotta', c: '#a9492b' },
    ivory: { name: 'Ivory', c: '#f8f1e2' },
    gold: { name: 'Old gold', c: '#c99b45' },
    ink: { name: 'Ink', c: '#3b2c22' },
  };
  const SIZES = {
    classic: { name: 'Classic', S: 0.84, spread: 34, len: 150, max: 12, base: 4 },
    grand: { name: 'Grand', S: 0.93, spread: 42, len: 164, max: 20, base: 6.5 },
    luxe: { name: 'Luxe', S: 1, spread: 50, len: 178, max: 28, base: 9.5 },
  };
  const HS = 1.54;
  const TX = 200;
  const TY = 300;

  const wrapBack = (w) => {
    const W = WRAPS[w] || WRAPS.kraft;
    const d = 'M187,302C152,258 86,218 60,156C84,140 108,134 130,136C152,122 176,118 200,124C224,118 248,122 270,136C292,134 316,140 340,156C314,218 248,258 213,302Z';
    return SH(d, 'rgba(59,44,34,.18)', 3, 4) + P(d, W.back, 1.3) + (W.pat ? `<path d="${d}" fill="url(#${W.pat})" opacity=".7"/>` : '')
      + L('M130,136C148,180 172,240 194,298M270,136C252,180 228,240 206,298', 1, INK, 0.35);
  };
  function wrapFront(w) {
    const W = WRAPS[w] || WRAPS.kraft;
    const paper = 'M47 170Q91 194 176 202L204 219Q246 210 333 171L323 217L219 302L250 375Q196 358 144 373L181 302L68 221Z';
    return `<path d="${paper}" fill="${W.front}"/>
      <path d="M47 170L98 204L181 302L68 221Z M323 217L219 302L267 226L333 171Z" fill="${W.fold}"/>
      <path d="M47 170Q113 210 176 202L219 302L180 300Z" fill="url(#foldShade)"/>
      <path d="M320 184Q273 210 141 248L185 304H219Z" fill="${W.fold}"/>
      <path d="M320 184Q273 210 141 248L185 304H219Z" fill="url(#foldShade)"/>
      <path d="M68 221L181 302L155 252Z M219 302L323 217L268 245Z M182 303L144 373L177 365Z M216 304L221 368L250 375Z" fill="${W.back}"/>
      <path d="M181 302L144 373Q196 358 250 375L219 302Z" fill="url(#foldShade)"/>
      ${W.pat ? `<path d="${paper}" fill="url(#${W.pat})" opacity=".32"/>` : ''}`;
  }
  function ribbonSVG(r) {
    const c = (RIBBONS[r] || RIBBONS.blush).c;
    const half = 'M200 302C169 276 133 267 139 294Q145 326 197 306C177 324 180 357 145 396L157 394L164 402C193 364 185 338 202 307Z';
    return `<g fill="${c}"><rect x="174" y="295" width="51" height="15" rx="4"/>
      ${['','translate(400 -4) scale(-1 1)'].map(t=>`<g transform="${t}"><path d="${half}"/><path d="${half}" fill="url(#foldShade)"/>
      <path d="M194 302Q143 283 148 299Q153 312 194 302" fill="#441126" opacity=".22"/></g>`).join('')}
      <rect x="191" y="291" width="18" height="22" rx="6"/><rect x="191" y="291" width="18" height="22" rx="6" fill="url(#foldShade)"/></g>`;
  }

  /* ---------- arrangement ---------- */
  const LF = [{ sp: 1.04, len: 1.02 }, { sp: 0.84, len: 1 }, { sp: 0.6, len: 0.84 }];
  function arrange(stems, size, seed) {
    const R = rng(seed || 7);
    const cfg = SIZES[size] || SIZES.grand;
    const layers = [[], [], []];
    stems.forEach((s) => { if (!s.pinned && !s.dying) layers[FL[s.type].layer].push(s); });
    layers.forEach((Ls, li) => {
      const groups = {};
      Ls.forEach((s) => (groups[s.type] = groups[s.type] || []).push(s));
      const keys = Object.keys(groups);
      const order = [];
      for (let i = 0, more = true; more; i++) {
        more = false;
        keys.forEach((k) => { if (groups[k][i]) { order.push(groups[k][i]); more = true; } });
      }
      const n = order.length;
      // spread the interleaved order outwards from the middle so focal stems sit centre
      const slots = [];
      for (let i = 0; i < n; i++) slots.push(n === 1 ? 0 : (i / (n - 1)) * 2 - 1);
      const mid = [];
      const idx = slots.map((t, i) => i).sort((a, b) => Math.abs(slots[a]) - Math.abs(slots[b]) || slots[a] - slots[b]);
      idx.forEach((si, k) => { mid[k] = slots[si]; });
      order.forEach((s, i) => {
        const t = mid[i];
        const row = n > 6 && i % 2 ? 1 : 0;
        const twoRow = n > 6;
        const sp = cfg.spread * LF[li].sp * (n === 1 ? 0 : Math.min(1, 0.45 + n * 0.12));
        s.ta = t * sp + (R() - 0.5) * 5 + (twoRow && row ? 3 : 0);
        s.tl = cfg.len * LF[li].len * (1 - 0.2 * t * t) * (row ? 0.86 : 1) + (R() - 0.5) * 10;
      });
    });
    stems.forEach((s) => {
      if (s.bend === undefined) s.bend = (R() - 0.5) * 12;
      if (s.low === undefined) s.low = (R() - 0.5) * 10;
    });
    return stems;
  }
  const drawOrder = (stems) => stems.slice().sort((a, b) => FL[a.type].layer - FL[b.type].layer || b.tl - a.tl);

  const lowD = (ang, len, low) => `M${TX},${TY}L${f(TX - Math.sin((ang * Math.PI) / 180) * 24 + low)},${f(TY + 108 + Math.abs(low) * 0.4)}`;
  const stemD = (len, bend) => `M0,0Q${f(bend)},${f(-len / 2)} 0,${f(-len)}`;
  const bqT = (S) => `translate(${TX} 330) scale(${f2(S)}) translate(${-TX} -330)`;

  function bouquetInner(stems, o) {
    const S = (SIZES[o.size] || SIZES.grand).S;
    let lows = '';
    let st = '';
    drawOrder(stems).forEach((s) => {
      lows += `<path d="${lowD(s.ta, s.tl, s.low)}"/>`;
      st += `<g transform="translate(${TX} ${TY}) rotate(${f(s.ta)})"><path d="${stemD(s.tl, s.bend)}" fill="none" stroke="${STEM}" stroke-width="2.4" stroke-linecap="round"/><use href="#fh-${s.type}" transform="translate(0 ${f(-s.tl)}) rotate(${f(-s.ta * 0.3)}) scale(${HS})"/></g>`;
    });
    let vase = '';
    if (o.vase) vase = VASE[o.vase] || '';
    return `<ellipse cx="200" cy="446" rx="${o.vase ? 120 : 92}" ry="12" fill="rgba(59,44,34,.12)"/>`
      + `<g transform="${bqT(S)}">${wrapBack(o.wrap)}<g fill="none" stroke="${STEM}" stroke-width="2.4" stroke-linecap="round">${lows}</g>${st}${wrapFront(o.wrap)}${ribbonSVG(o.ribbon)}</g>${vase}`;
  }

  function bouquetSVG(o) {
    const stems = [];
    o.recipe.forEach(([t, n]) => { for (let i = 0; i < n; i++) stems.push({ type: t }); });
    arrange(stems, o.size || 'grand', o.seed || 5);
    return wrapSvg(bouquetInner(stems, o), o.label, BQVB);
  }
  const BQVB = '14 34 372 426';
  const wrapSvg = (inner, label, vb = '0 0 400 480') => `<svg viewBox="${vb}" ${label ? `role="img" aria-label="${label.replace(/"/g, '&quot;')}"` : 'aria-hidden="true"'} focusable="false">${inner}</svg>`;

  /* vases for the quick view add-on (drawn beside the bouquet) */
  const VASE = {
    glass: `<g transform="translate(318 330)"><path d="M-18,0C-20,-30 -8,-48 -8,-70L8,-70C8,-48 20,-30 18,0C16,18 10,30 0,30C-10,30 -16,18 -18,0Z" fill="rgba(190,222,220,.55)" stroke="${INK}" stroke-width="1.3"/><path d="M-10,-6C-11,-22 -4,-36 -4,-54" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><path d="M-15,6C-6,10 6,10 15,6" fill="none" stroke="${INK}" stroke-width=".8" opacity=".4"/><ellipse cx="0" cy="-70" rx="8" ry="2.4" fill="#e9f3f1" stroke="${INK}" stroke-width="1.1"/></g>`,
    ceramic: `<g transform="translate(320 330)"><path d="M-14,-62C-14,-52 -30,-40 -30,-10C-30,18 -18,32 0,32C18,32 30,18 30,-10C30,-40 14,-52 14,-62Z" fill="#c96f4c" stroke="${INK}" stroke-width="1.3"/><path d="M-29,-12C-10,-6 10,-6 29,-12M-27,4C-9,10 9,10 27,4" fill="none" stroke="#f3dccb" stroke-width="2.2" stroke-linecap="round"/><path d="M-22,-30q6,-4 12,0q6,4 12,0q6,-4 12,0" fill="none" stroke="#3b2c22" stroke-width="1.1" stroke-linecap="round" opacity=".7"/><ellipse cx="0" cy="-62" rx="14" ry="3.4" fill="#a85538" stroke="${INK}" stroke-width="1.1"/></g>`,
  };

  /* ---------- sprite: flower heads + paper patterns ---------- */
  function sprite() {
    let defs = '<linearGradient id="foldShade"><stop stop-color="#421e12" stop-opacity=".28"/><stop offset=".21" stop-color="white" stop-opacity=".24"/><stop offset=".52" stop-color="#411e0f" stop-opacity=".19"/><stop offset=".72" stop-color="white" stop-opacity=".32"/><stop offset="1" stop-color="#573223" stop-opacity=".18"/></linearGradient>';
    Object.keys(FL).forEach((t) => { defs += `<g id="fh-${t}">${head(t)}</g>`; });
    defs += `<pattern id="pat-speck" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="4" cy="5" r=".9" fill="#7d5a3a"/><circle cx="15" cy="9" r=".7" fill="#7d5a3a"/><circle cx="9" cy="17" r=".8" fill="#f2dcc0"/><circle cx="19" cy="19" r=".6" fill="#7d5a3a"/></pattern>`;
    defs += `<pattern id="pat-linen" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0,2h8M0,6h8" stroke="#c9b897" stroke-width=".6" opacity=".7"/><path d="M2,0v8M6,0v8" stroke="#c9b897" stroke-width=".5" opacity=".5"/></pattern>`;
    defs += `<pattern id="pat-news" width="60" height="40" patternUnits="userSpaceOnUse"><path d="M4,6h22M4,11h20M4,16h22M4,21h14M34,6h22M34,11h18M34,16h22M34,21h21M4,30h52M4,35h40" stroke="#8b8172" stroke-width="1.6" opacity=".55"/></pattern>`;
    return `<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>${defs}</defs></svg>`;
  }
  const icon = (type, label) => `<svg viewBox="-30 -50 60 62" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false"><use href="#fh-${type}"/></svg>`;

  /* ---------- the live bouquet ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const reduceMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false, addEventListener() {} };
  let uid = 0;

  class Bouquet {
    constructor(svg, o = {}) {
      this.svg = svg;
      this.o = o;
      this.size = o.size || 'grand';
      this.wrap = o.wrap || 'kraft';
      this.ribbon = o.ribbon || 'blush';
      this.seed = o.seed || 3;
      this.stems = [];
      this.S = SIZES[this.size].S;
      this.vS = 0;
      this.t = Math.random() * 10;
      this.running = false;
      this.visible = true;
      this.wind = 0;
      this.onChange = o.onChange || (() => {});
      svg.setAttribute('viewBox', '0 0 400 480');
      svg.innerHTML = `<ellipse cx="200" cy="446" rx="96" ry="12" fill="rgba(59,44,34,.12)"/><g class="bq"><g class="wb"></g><g class="lows" fill="none" stroke="${STEM}" stroke-width="2.4" stroke-linecap="round"></g><g class="stems"></g><g class="wf"></g><g class="rb"></g></g>`;
      this.bq = svg.querySelector('.bq');
      this.gStems = svg.querySelector('.stems');
      this.gLows = svg.querySelector('.lows');
      this.byEl = new Map();
      this.paintWrap();
      this.bq.setAttribute('transform', bqT(this.S));
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((es) => { this.visible = es[0].isIntersecting; if (this.visible) this.kick(); }, { rootMargin: '80px' }).observe(svg);
      }
      document.addEventListener('visibilitychange', () => { if (!document.hidden) this.kick(); });
      reduceMQ.addEventListener && reduceMQ.addEventListener('change', () => this.kick());
      if (o.interactive) this.bindDrag();
      if (o.wind) this.bindWind(o.wind);
    }
    get count() { return this.stems.filter((s) => !s.dying).length; }
    paintWrap() {
      this.svg.querySelector('.wb').innerHTML = wrapBack(this.wrap);
      this.svg.querySelector('.wf').innerHTML = wrapFront(this.wrap);
      this.svg.querySelector('.rb').innerHTML = ribbonSVG(this.ribbon);
    }
    setWrap(w) { this.wrap = w; this.paintWrap(); this.onChange('wrap'); }
    setRibbon(r) { this.ribbon = r; this.svg.querySelector('.rb').innerHTML = ribbonSVG(r); this.onChange('ribbon'); }
    setSize(sz) { this.size = sz; this.arrange(); this.onChange('size'); }
    makeStem(type, instant) {
      const s = { id: ++uid, type, ang: (Math.random() - 0.5) * 8, len: 50, va: 0, vl: 0, s: instant ? 1 : 0, vs: 0, ts: 1, ph: Math.random() * TAU, dl: -1 };
      s.el = el('g', { class: 'stem' });
      s.path = el('path', { fill: 'none', stroke: STEM, 'stroke-width': '2.4', 'stroke-linecap': 'round' });
      s.hd = el('g', { class: 'fh' });
      s.hd.append(el('use', { href: `#fh-${type}`, transform: `rotate(${(s.id * 43) % 23 - 11} 0 -14)` }));
      if (this.o.interactive) {
        s.hd.setAttribute('tabindex', '0');
        s.hd.setAttribute('role', 'button');
        s.hd.setAttribute('aria-label', `${FL[type].name}. Drag, or use arrow keys to move. Delete removes it.`);
        s.hd.prepend(el('circle', { class: 'hit', cx: '0', cy: '-17', r: '22' }));
        s.hd.append(el('circle', { class: 'ring', cx: '0', cy: '-17', r: '25' }));
      }
      s.lowEl = el('path');
      s.el.append(s.path, s.hd);
      this.byEl.set(s.hd, s);
      return s;
    }
    add(type, o = {}) {
      if (!FL[type]) return null;
      const s = this.makeStem(type, o.instant);
      this.stems.push(s);
      this.gLows.append(s.lowEl);
      if (!o.batch) { this.arrange(o.instant); this.onChange('add', s); }
      return s;
    }
    setRecipe(recipe, instant) {
      this.stems.forEach((s) => { s.el.remove(); s.lowEl.remove(); });
      this.stems = [];
      this.byEl.clear();
      recipe.forEach(([t, n]) => { for (let i = 0; i < n; i++) this.add(t, { batch: true, instant }); });
      if (!instant) this.stems.forEach((stem,i) => { stem.delay = i * .023; });
      this.arrange(instant);
      if (instant) this.stems.forEach((s) => { s.ang = s.ta; s.len = s.tl; s.s = 1; });
      this.render(0);
      this.onChange('recipe');
    }
    removeStem(s) {
      if (!s || s.dying) return;
      s.dying = true;
      s.ts = 0;
      this.byEl.delete(s.hd);
      s.hd.removeAttribute('tabindex');
      this.arrange();
      this.onChange('remove', s);
      if (reduceMQ.matches) this.reap();
    }
    removeType(type) {
      const list = this.stems.filter((s) => s.type === type && !s.dying);
      this.removeStem(list[list.length - 1]);
    }
    clear() { this.stems.forEach((s) => { if (!s.dying) { s.dying = true; s.ts = 0; this.byEl.delete(s.hd); } }); this.onChange('clear'); if (reduceMQ.matches) this.reap(); else this.kick(); }
    reap() {
      this.stems = this.stems.filter((s) => { if (s.dying && (s.s < 0.04 || reduceMQ.matches)) { s.el.remove(); s.lowEl.remove(); return false; } return true; });
      this.render(0);
    }
    tidy() { this.stems.forEach((s) => { s.pinned = false; }); this.seed++; this.arrange(); this.onChange('tidy'); }
    arrange(instant) {
      arrange(this.stems, this.size, this.seed);
      drawOrder(this.stems.filter((s) => !s.dying)).forEach((s) => this.gStems.append(s.el));
      if (instant) this.stems.forEach((s) => { s.ang = s.ta; s.len = s.tl; });
      this.kick();
    }
    counts() {
      const c = {};
      this.stems.forEach((s) => { if (!s.dying) c[s.type] = (c[s.type] || 0) + 1; });
      return c;
    }
    snapshot(label) {
      const stems = this.stems.filter((s) => !s.dying).map((s) => ({ type: s.type, ta: s.ta, tl: s.tl, bend: s.bend, low: s.low }));
      return wrapSvg(bouquetInner(stems, { size: this.size, wrap: this.wrap, ribbon: this.ribbon }), label, BQVB);
    }
    kick() {
      if (reduceMQ.matches) {
        this.stems.forEach((s) => { s.ang = s.ta; s.len = s.tl; s.s = s.ts; s.va = s.vl = s.vs = 0; });
        this.S = SIZES[this.size].S;
        this.reap();
        return;
      }
      if (this.running || !this.visible || document.hidden) return;
      this.running = true;
      this.last = performance.now();
      requestAnimationFrame((t) => this.tick(t));
    }
    tick(now) {
      if (!this.visible || document.hidden || reduceMQ.matches) { this.running = false; if (reduceMQ.matches) this.kick(); return; }
      const dt = Math.min(0.033, Math.max(0.001, (now - this.last) / 1000));
      this.last = now;
      this.render(dt);
      requestAnimationFrame((t) => this.tick(t));
    }
    render(dt) {
      this.t += dt;
      const red = reduceMQ.matches;
      // size spring
      const tS = SIZES[this.size].S;
      if (dt && Math.abs(tS - this.S) + Math.abs(this.vS) > 0.0004) {
        this.vS += ((tS - this.S) * 120 - this.vS * 16) * dt;
        this.S += this.vS * dt;
        this.bq.setAttribute('transform', bqT(this.S));
      } else if (!dt) { this.S = tS; this.bq.setAttribute('transform', bqT(this.S)); }
      this.wind *= 0.92;
      let dead = false;
      for (const s of this.stems) {
        if (dt) {
          if (s.delay > 0) { s.delay -= dt; continue; }
          if (this.drag && this.drag.s === s) {
            s.va += ((s.ta - s.ang) * 260 - s.va * 22) * dt;
            s.vl += ((s.tl - s.len) * 260 - s.vl * 22) * dt;
          } else {
            s.va += ((s.ta - s.ang) * 70 - s.va * 9) * dt;
            s.vl += ((s.tl - s.len) * 60 - s.vl * 10) * dt;
          }
          s.vs += ((s.ts - s.s) * 150 - s.vs * 13) * dt;
          s.ang += s.va * dt;
          s.len += s.vl * dt;
          s.s = Math.max(0, s.s + s.vs * dt);
          if (s.dying && s.s < 0.04) dead = true;
        }
        const sway = red ? 0 : Math.sin(this.t * 1.15 + s.ph) * 1.3 * (s.len / 170) + Math.sin(this.t * 0.47 + s.ph * 2) * 0.7;
        const disp = s.ang + sway;
        s.el.setAttribute('transform', `translate(${TX} ${TY}) rotate(${f2(disp)})`);
        if (Math.abs(s.len - s.dl) > 0.05) { s.path.setAttribute('d', stemD(s.len, s.bend)); s.dl = s.len; }
        s.hd.setAttribute('transform', `translate(0 ${f2(-s.len)}) rotate(${f2(-disp * 0.3 + sway * 1.4)}) scale(${f2(Math.max(0.001, s.s) * HS)})`);
        s.lowEl.setAttribute('d', lowD(s.ang, s.len, s.low));
      }
      if (dead) this.reap();
    }
    local(e) {
      const pt = this.svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const m = this.bq.getScreenCTM();
      return m ? pt.matrixTransform(m.inverse()) : { x: TX, y: TY - 150 };
    }
    aim(s, p) {
      s.ta = clamp((Math.atan2(p.x - TX, TY - p.y) * 180) / Math.PI, -72, 72);
      s.tl = clamp(Math.hypot(p.x - TX, p.y - TY) - 14, 84, 222);
    }
    bindDrag() {
      const svg = this.svg;
      svg.addEventListener('pointerdown', (e) => {
        const hd = e.target.closest && e.target.closest('.fh');
        const s = hd && this.byEl.get(hd);
        if (!s) return;
        e.preventDefault();
        this.drag = { s, id: e.pointerId };
        s.pinned = true;
        this.gStems.append(s.el);
        try { hd.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
        svg.classList.add('is-dragging');
        hd.focus({ preventScroll: true });
        this.kick();
      });
      svg.addEventListener('pointermove', (e) => {
        if (!this.drag || this.drag.id !== e.pointerId) return;
        this.aim(this.drag.s, this.local(e));
        if (reduceMQ.matches) this.kick();
      }, { passive: true });
      const end = (e) => {
        if (!this.drag || this.drag.id !== e.pointerId) return;
        const s = this.drag.s;
        this.drag = null;
        svg.classList.remove('is-dragging');
        this.onChange('move', s);
      };
      svg.addEventListener('pointerup', end);
      svg.addEventListener('pointercancel', end);
      svg.addEventListener('keydown', (e) => {
        const s = this.byEl.get(e.target);
        if (!s) return;
        const k = e.key;
        let moved = true;
        if (k === 'ArrowLeft') s.ta = clamp(s.ta - 4, -72, 72);
        else if (k === 'ArrowRight') s.ta = clamp(s.ta + 4, -72, 72);
        else if (k === 'ArrowUp') s.tl = clamp(s.tl + 8, 84, 222);
        else if (k === 'ArrowDown') s.tl = clamp(s.tl - 8, 84, 222);
        else if (k === 'Delete' || k === 'Backspace') {
          e.preventDefault();
          const live = this.stems.filter((x) => !x.dying);
          const i = live.indexOf(s);
          this.removeStem(s);
          const next = live[i + 1] || live[i - 1];
          if (next && next !== s) next.hd.focus({ preventScroll: true });
          else this.onChange('focus-out');
          return;
        } else moved = false;
        if (moved) { e.preventDefault(); s.pinned = true; this.kick(); this.onChange('move', s); }
      });
    }
    bindWind(area) {
      let lx = null;
      let lt = 0;
      area.addEventListener('pointermove', (e) => {
        if (reduceMQ.matches) return;
        const p = this.local(e);
        const now = performance.now();
        if (lx !== null && now - lt < 120) {
          const vx = clamp((p.x - lx) / Math.max(8, now - lt), -3, 3);
          for (const s of this.stems) {
            const hx = TX + Math.sin((s.ang * Math.PI) / 180) * s.len;
            const hy = TY - Math.cos((s.ang * Math.PI) / 180) * s.len;
            const d = Math.hypot(hx - p.x, hy - p.y);
            if (d < 110) s.va += vx * 26 * (1 - d / 110);
          }
          this.kick();
        }
        lx = p.x;
        lt = now;
      }, { passive: true });
      area.addEventListener('pointerleave', () => { lx = null; }, { passive: true });
    }
  }

  window.Flora = { FL, WRAPS, RIBBONS, SIZES, sprite, icon, bouquetSVG, Bouquet, VASE, rng, reduceMQ };
})();

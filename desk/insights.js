/* Insights hub: search, subject filter, Oman and GCC filter, sort and paging over the
   generated cards. Without this script every card is simply listed. The current view is
   kept in the address (?q=, ?topic=, ?local=1, ?sort=) so a filtered list can be shared. */
(() => {
  const grid = document.querySelector('[data-in-grid]');
  const tools = document.querySelector('[data-in-tools]');
  if (!grid || !tools) return;
  const cards = [...grid.querySelectorAll('.in-card')];
  const input = tools.querySelector('#in-q');
  const chips = [...tools.querySelectorAll('.in-chip')];
  const local = tools.querySelector('[data-in-local]');
  const sort = tools.querySelector('[data-in-sort]');
  const status = document.querySelector('[data-in-status]');
  const empty = document.querySelector('[data-in-empty]');
  const more = document.querySelector('[data-in-more]');
  const browse = document.getElementById('articles');
  const page = 24;
  const order = new Map(cards.map((card, index) => [card, index]));
  const names = new Map(chips.map((chip) => [chip.dataset.inTopic, chip.firstChild.textContent.trim()]));
  const state = {q: '', topic: '', local: false, sort: 'new', shown: page};
  // the newest guides already have their own section above, so the unfiltered, newest-first list starts after them
  const latest = new Set([...document.querySelectorAll('.in-latest-grid a.in-card')].map((card) => card.getAttribute('href')));

  const latestCards = new Set(cards.filter(card => latest.has(card.getAttribute('href'))));
  const params = new URLSearchParams(location.search);
  const arabic = params.get('lang') === 'ar';
  state.q = (params.get('q') || '').slice(0, 80);
  state.topic = names.has(params.get('topic')) ? params.get('topic') : '';
  state.local = params.get('local') === '1';
  state.sort = ['new', 'old', 'quick'].includes(params.get('sort')) ? params.get('sort') : 'new';
  input.value = state.q;
  local.checked = state.local;
  sort.value = state.sort;
  tools.hidden = false;

  const fold = (text) => text.toLowerCase().normalize('NFKD').replace(/\p{M}|ـ/gu, '');
  const words = (text) => fold(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  // what search matches: the card's own words plus its subject names
  const index = new Map(cards.map((card) => [card, fold(`${card.querySelector('.in-card-txt').textContent} ${card.dataset.t.split(' ').map((key) => names.get(key) || '').join(' ')}`)]));

  const keep = () => {
    const next = new URLSearchParams(location.search);
    for (const key of ['q', 'topic', 'local', 'sort']) next.delete(key);
    if (state.q) next.set('q', state.q);
    if (state.topic) next.set('topic', state.topic);
    if (state.local) next.set('local', '1');
    if (state.sort !== 'new') next.set('sort', state.sort);
    const query = next.toString();
    history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
  };

  const render = () => {
    const terms = words(state.q);
    let match = cards.filter((card) => {
      if (state.topic && !card.dataset.t.split(' ').includes(state.topic)) return false;
      if (state.local && !card.hasAttribute('data-l')) return false;
      const text = document.documentElement.lang === 'ar' ? index.get(card) + ' ' + fold(card.textContent) : index.get(card);
      return terms.every((term) => text.includes(term));
    });
    const skipLatest = !state.q && !state.topic && !state.local && state.sort === 'new' && latest.size > 0;
    if (skipLatest) match = match.filter((card) => !latestCards.has(card));
    const by = {
      new: (a, b) => b.dataset.d.localeCompare(a.dataset.d) || order.get(a) - order.get(b),
      old: (a, b) => a.dataset.d.localeCompare(b.dataset.d) || order.get(a) - order.get(b),
      quick: (a, b) => a.dataset.r - b.dataset.r || b.dataset.d.localeCompare(a.dataset.d),
    }[state.sort];
    match.sort(by);
    const visible = new Set(match.slice(0, state.shown));
    const frag = document.createDocumentFragment();
    match.forEach((card) => frag.append(card));
    cards.filter((card) => !match.includes(card)).forEach((card) => frag.append(card));
    grid.append(frag);
    cards.forEach((card) => { card.hidden = !visible.has(card); });

    chips.forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.inTopic === state.topic)));
    const filters = [state.topic && names.get(state.topic), state.local && 'Oman and GCC', state.q && `“${state.q}”`].filter(Boolean);
    status.textContent = match.length
      ? skipLatest
        ? `Showing ${visible.size} of the other ${match.length} guides · the newest ${latest.size} are above`
        : `Showing ${visible.size} of ${match.length} ${match.length === 1 ? 'guide' : 'guides'}${filters.length ? ` · ${filters.join(' · ')}` : ''}`
      : '';
    empty.hidden = match.length > 0;
    more.hidden = match.length <= state.shown;
    if (!more.hidden) more.textContent = `Show ${Math.min(page, match.length - state.shown)} more of ${match.length - state.shown}`;
    if (arabic) {
      status.textContent = match.length ? `عرض ${visible.size} من ${match.length} دليلًا${skipLatest ? ' · أحدث ثلاثة أدلة في أعلى الصفحة' : ''}` : '';
      if (!more.hidden) more.textContent = `عرض ${Math.min(page, match.length - state.shown)} دليلًا إضافيًا`;
    }
    keep();
  };

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.q = input.value.trim().slice(0, 80); state.shown = page; render(); }, 120);
  });
  input.addEventListener('keydown', (event) => { if (event.key === 'Escape' && input.value) { input.value = ''; state.q = ''; render(); } });
  chips.forEach((chip) => chip.addEventListener('click', () => { state.topic = chip.dataset.inTopic; state.shown = page; render(); }));
  local.addEventListener('change', () => { state.local = local.checked; state.shown = page; render(); });
  sort.addEventListener('change', () => { state.sort = sort.value; state.shown = page; render(); });
  more.addEventListener('click', () => {
    const first = cards.find((card) => card.hidden && grid.contains(card));
    state.shown += page;
    render();
    const target = first && !first.hidden ? first : null;
    if (target) target.focus({preventScroll: true});
  });
  document.querySelector('[data-in-reset]')?.addEventListener('click', () => {
    Object.assign(state, {q: '', topic: '', local: false, shown: page});
    input.value = '';
    local.checked = false;
    render();
    input.focus();
  });

  // subject shelves above open the list on that subject
  document.querySelectorAll('.in-shelves [data-in-topic]').forEach((button) => button.addEventListener('click', () => {
    state.topic = button.dataset.inTopic;
    state.shown = page;
    render();
    browse.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
  }));

  // "/" jumps to the search box
  addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    input.focus();
    input.scrollIntoView({block: 'nearest'});
  });

  document.addEventListener('portfolio:arabic-ready', render, {once:true});
  render();
  // a shared, filtered link opens at the list
  if ((state.q || state.topic || state.local) && !location.hash) {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    addEventListener('load', () => browse.scrollIntoView({block: 'start'}), {once: true});
  }
})();


/* The newspaper in the hero. Pages turn like paper: hold a page anywhere and drag, and its corner
   follows the pointer. The page folds along the line halfway between the corner and the pointer;
   the folded part shows the back of the paper, shaded where it bends, and casts a shadow on the
   next page. Let go past halfway (or flick) to turn it; otherwise it falls back. Dragging the
   other way lifts the last turned page back. The arrows, arrow keys and the back-page index turn
   too. In Arabic the paper opens the other way. */
(() => {
  const root = document.querySelector('[data-np]');
  if (!root) return;
  const book = root.querySelector('[data-np-book]');
  const pages = [...root.querySelectorAll('[data-np-page]')];
  const num = root.querySelector('[data-np-n]');
  const [prev, next] = root.querySelectorAll('[data-np-go]');
  if (!book || pages.length < 2) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rtl = () => document.documentElement.dir === 'rtl';
  const make = (tag, cls) => { const el = document.createElement(tag); el.className = cls; el.setAttribute('aria-hidden', 'true'); return el; };
  const flap = make('div', 'np-flap');
  const flapShine = document.createElement('i');
  flap.append(flapShine);
  const shade = make('i', 'np-shade');
  const curl = make('i', 'np-curl');
  let at = 0;
  let busy = false;

  const layer = () => pages.forEach((page, index) => { page.style.zIndex = String(2 * (pages.length - index)); });
  const show = (target) => {
    at = Math.max(0, Math.min(pages.length - 1, target));
    pages.forEach((page, index) => {
      const on = index === at;
      page.classList.toggle('is-turned', index < at);
      page.inert = !on;
      if (on) page.removeAttribute('aria-hidden'); else page.setAttribute('aria-hidden', 'true');
      page.querySelectorAll('a, [data-np-to]').forEach((link) => { if (on) link.removeAttribute('tabindex'); else link.tabIndex = -1; });
    });
    if (num) num.textContent = String(at + 1);
    prev.disabled = at === 0;
    next.disabled = at === pages.length - 1;
    book.classList.toggle('is-last', at === pages.length - 1);
  };

  /* ---- fold geometry, worked out as if the paper opens to the left; Arabic mirrors x ---- */
  let W = 0;
  let H = 0;
  const clipHalf = (sign, M, n) => {
    // the part of the page rectangle on one side of the fold line (Sutherland–Hodgman on 4 corners)
    const box = [[0, 0], [W, 0], [W, H], [0, H]];
    const side = (p) => sign * ((p[0] - M[0]) * n[0] + (p[1] - M[1]) * n[1]);
    const out = [];
    box.forEach((p, i) => {
      const q = box[(i + 1) % 4];
      const sp = side(p);
      const sq = side(q);
      if (sp >= 0) out.push(p);
      if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
    });
    return out;
  };
  const mx = (x) => (rtl() ? W - x : x);
  const poly = (points) => (points.length ? `polygon(${points.map(([x, y]) => `${mx(x).toFixed(1)}px ${y.toFixed(1)}px`).join(',')})` : 'polygon(0 0,0 0,0 0)');
  const strip = (el, M, angle, width, length) => {
    el.style.left = `${mx(M[0]).toFixed(1)}px`;
    el.style.top = `${(M[1] - length / 2).toFixed(1)}px`;
    el.style.width = `${width.toFixed(1)}px`;
    el.style.height = `${length.toFixed(1)}px`;
    el.style.transform = `rotate(${(rtl() ? 180 - angle : angle).toFixed(2)}deg)`;
  };
  const limit = (P, corner) => {
    // the paper is held at the spine: the corner can't travel further than the page allows
    const spineNear = [0, corner[1]];
    const spineFar = [0, H - corner[1]];
    const cap = (C, r) => { const dx = P[0] - C[0]; const dy = P[1] - C[1]; const d = Math.hypot(dx, dy); if (d > r) { P = [C[0] + dx * r / d, C[1] + dy * r / d]; } };
    cap(spineNear, W);
    cap(spineFar, Math.hypot(W, H));
    return P;
  };
  let turning = null; // { page, under, corner }
  const begin = (index, corner) => {
    const rect = book.getBoundingClientRect();
    W = book.offsetWidth;
    H = book.offsetHeight;
    const page = pages[index];
    const under = pages[index + 1];
    page.classList.remove('is-turned');
    page.inert = true;
    book.classList.add('is-turning');
    book.append(flap);
    under.querySelector('.np-face').append(shade);
    page.querySelector('.np-face').append(curl);
    turning = { page, under, corner, rect };
  };
  const draw = (Pin) => {
    const { page, corner } = turning;
    const P = limit([Math.min(Pin[0], W - .5), Pin[1]], corner);
    const dx = corner[0] - P[0];
    const dy = corner[1] - P[1];
    const len = Math.hypot(dx, dy);
    const face = page.querySelector('.np-face');
    if (len < 1) { face.style.clipPath = ''; flap.style.visibility = 'hidden'; shade.style.opacity = '0'; curl.style.opacity = '0'; return 0; }
    const n = [dx / len, dy / len];
    const M = [(corner[0] + P[0]) / 2, (corner[1] + P[1]) / 2];
    face.style.clipPath = poly(clipHalf(-1, M, n));
    // the flap: the folded part, mirrored across the fold line
    const folded = clipHalf(1, M, n);
    // reflection across the fold: X' = R·X + t, R = I − 2nnᵀ, t = 2(M·n)n
    const k = 2 * (M[0] * n[0] + M[1] * n[1]);
    const ra = 1 - 2 * n[0] * n[0];
    const rb = -2 * n[0] * n[1];
    const rd = 1 - 2 * n[1] * n[1];
    const tx = k * n[0];
    const ty = k * n[1];
    flap.style.visibility = 'visible';
    flap.style.width = `${W}px`;
    flap.style.height = `${H}px`;
    flap.style.transform = rtl()
      ? `matrix(${ra},${-rb},${-rb},${rd},${(W - ra * W - tx).toFixed(2)},${(rb * W + ty).toFixed(2)})` // the same fold seen in a mirror
      : `matrix(${ra},${rb},${rb},${rd},${tx.toFixed(2)},${ty.toFixed(2)})`;
    flap.style.clipPath = poly(folded);
    const angle = Math.atan2(n[1], n[0]) * 180 / Math.PI;
    const reach = Math.max(...folded.map(([x, y]) => (x - M[0]) * n[0] + (y - M[1]) * n[1]), 1);
    const diag = Math.hypot(W, H) * 2;
    strip(flapShine, M, angle, reach, diag);
    strip(shade, M, angle, Math.min(W * .5, 30 + reach * .5), diag);
    strip(curl, M, angle + 180, Math.min(40, 8 + reach * .3), diag);
    shade.style.opacity = curl.style.opacity = String(Math.min(1, reach / (W * .15)));
    return 1 - (P[0] + W) / (2 * W); // 0 flat … 1 turned
  };
  const end = (turned) => {
    const { page, under } = turning;
    page.querySelector('.np-face').style.clipPath = '';
    flap.remove(); shade.remove(); curl.remove();
    book.classList.remove('is-turning');
    turning = null;
    return turned;
  };
  // ease the corner from where it is to a target, along a slight arc
  const glide = (from, to, ms, done) => {
    if (still) { done(); return; }
    const t0 = performance.now();
    const lift = Math.min(H * .12, Math.abs(to[0] - from[0]) * .1);
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      const s = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const y = from[1] + (to[1] - from[1]) * s - Math.sin(Math.PI * s) * lift * (turning.corner[1] > 0 ? 1 : -1);
      draw([from[0] + (to[0] - from[0]) * s, y]);
      if (t < 1) requestAnimationFrame(tick); else done();
    };
    requestAnimationFrame(tick);
  };
  const flip = (dir) => {
    if (busy) return;
    const index = dir > 0 ? at : at - 1;
    if (index < 0 || index >= pages.length - 1) return;
    busy = true;
    begin(index, [0, 0]);
    W = book.offsetWidth; H = book.offsetHeight;
    turning.corner = [W, H];
    const flat = [W - .5, H];
    const over = [-W, H];
    if (dir < 0) draw(over);
    glide(dir > 0 ? flat : over, dir > 0 ? over : flat, 750, () => { end(); show(dir > 0 ? at + 1 : at - 1); busy = false; });
  };

  prev.addEventListener('click', () => flip(-1));
  next.addEventListener('click', () => flip(1));
  root.querySelectorAll('[data-np-to]').forEach((button) => button.addEventListener('click', () => show(Number(button.dataset.npTo) - 1)));
  root.addEventListener('keydown', (event) => {
    const step = { ArrowRight: rtl() ? -1 : 1, ArrowLeft: rtl() ? 1 : -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    flip(step);
  });

  // hold and drag
  let hold = null;
  let moved = false;
  const local = (event) => {
    const rect = book.getBoundingClientRect();
    const x = event.clientX - rect.left;
    return [rtl() ? rect.width - x : x, event.clientY - rect.top];
  };
  book.addEventListener('pointerdown', (event) => {
    if (busy || (event.pointerType === 'mouse' && event.button !== 0)) return;
    hold = { start: local(event), dir: 0, last: null, t: 0, v: 0 };
    moved = false;
  });
  book.addEventListener('pointermove', (event) => {
    if (!hold) return;
    const p = local(event);
    const dx = p[0] - hold.start[0];
    if (!hold.dir) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(p[1] - hold.start[1])) return;
      hold.dir = dx < 0 ? 1 : -1;
      const index = hold.dir > 0 ? at : at - 1;
      if (index < 0 || index >= pages.length - 1) { hold = null; return; }
      busy = true;
      moved = true;
      begin(index, [0, 0]);
      turning.corner = [W, hold.start[1] < H / 2 ? 0 : H];
      try { book.setPointerCapture(event.pointerId); } catch (_) {}
    }
    // forward: the corner follows the pointer from the right edge; back: it comes in from the spine
    const P = hold.dir > 0
      ? [W + (p[0] - hold.start[0]) * 1.25, turning.corner[1] + (p[1] - hold.start[1])]
      : [-W + (p[0] - hold.start[0]) * 2, turning.corner[1] + (p[1] - hold.start[1])];
    const now = performance.now();
    if (hold.last) hold.v = (P[0] - hold.last[0]) / Math.max(1, now - hold.t);
    hold.last = P;
    hold.t = now;
    draw(P);
  });
  const release = () => {
    if (!hold) return;
    const h = hold;
    hold = null;
    if (!h.dir || !turning) { busy = false; return; }
    const P = h.last || [h.dir > 0 ? W : -W, turning.corner[1]];
    const flung = Math.abs(h.v) > .5;
    const toLeft = flung ? h.v < 0 : P[0] < 0;
    const target = toLeft ? [-W, turning.corner[1]] : [W - .5, turning.corner[1]];
    glide(P, target, 420, () => {
      end();
      if (h.dir > 0) show(toLeft ? at + 1 : at); else show(toLeft ? at : at - 1);
      busy = false;
    });
  };
  book.addEventListener('pointerup', release);
  book.addEventListener('pointercancel', release);
  book.addEventListener('click', (event) => { if (moved) { event.preventDefault(); event.stopPropagation(); moved = false; } }, true);
  book.addEventListener('dragstart', (event) => event.preventDefault());
  layer();
  show(0);
})();

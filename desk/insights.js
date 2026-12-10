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


/* The newspaper in the hero. Hold a page and drag it across to turn it: the page follows the
   finger or mouse, folding over from the spine, and lands on the next page or springs back.
   Dragging the other way pulls the last turned page back. The arrows and arrow keys turn too.
   In Arabic the paper opens the other way. */
(() => {
  const root = document.querySelector('[data-np]');
  if (!root) return;
  const book = root.querySelector('[data-np-book]');
  const pages = [...root.querySelectorAll('[data-np-page]')];
  const num = root.querySelector('[data-np-n]');
  const [prev, next] = root.querySelectorAll('[data-np-go]');
  if (!book || pages.length < 2) return;
  const rtl = () => document.documentElement.dir === 'rtl';
  let at = 0;
  pages.forEach((page, index) => { page.style.zIndex = String(pages.length - index); });

  const show = (target) => {
    at = Math.max(0, Math.min(pages.length - 1, target));
    pages.forEach((page, index) => {
      const on = index === at;
      page.style.removeProperty('--turn');
      page.classList.remove('is-dragging');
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
  prev.addEventListener('click', () => show(at - 1));
  next.addEventListener('click', () => show(at + 1));
  // the back page's index jumps to a subject's page
  root.querySelectorAll('[data-np-to]').forEach((button) => button.addEventListener('click', () => show(Number(button.dataset.npTo) - 1)));
  root.addEventListener('keydown', (event) => {
    const step = { ArrowRight: rtl() ? -1 : 1, ArrowLeft: rtl() ? 1 : -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    show(at + step);
  });

  // hold and drag: the page's angle follows the pointer, from flat (0) to folded over (1)
  let drag = null;
  let moved = false;
  book.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    drag = { x: event.clientX, y: event.clientY, w: book.getBoundingClientRect().width, page: null, dir: 0, t: performance.now(), last: 0 };
    moved = false;
  });
  book.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const dx = (event.clientX - drag.x) * (rtl() ? -1 : 1);
    if (!drag.page) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(event.clientY - drag.y)) return;
      drag.dir = dx < 0 ? 1 : -1;
      const index = drag.dir > 0 ? at : at - 1;
      if (index < 0 || index >= pages.length - 1) { drag = null; return; }
      drag.page = pages[index];
      drag.page.classList.add('is-dragging');
      drag.page.inert = false;
      try { book.setPointerCapture(event.pointerId); } catch (_) {}
      moved = true;
    }
    // forward: dragging towards the spine folds the page; back: dragging away unfolds it
    const share = Math.max(0, Math.min(1, (drag.dir > 0 ? -dx : dx) / (drag.w * 1.1)));
    const turn = drag.dir > 0 ? share : 1 - share;
    drag.page.style.setProperty('--turn', turn.toFixed(3));
    drag.speed = (turn - drag.last) / Math.max(1, performance.now() - drag.t);
    drag.last = turn;
    drag.t = performance.now();
  });
  const release = () => {
    if (!drag) return;
    const { page, dir, last, speed = 0 } = drag;
    drag = null;
    if (!page) return;
    const flung = Math.abs(speed) > .0025;
    const done = dir > 0 ? (flung ? speed > 0 : last > .45) : (flung ? speed < 0 : last < .55);
    show(done ? at + dir : at);
  };
  book.addEventListener('pointerup', release);
  book.addEventListener('pointercancel', release);
  book.addEventListener('lostpointercapture', release);
  book.addEventListener('click', (event) => { if (moved) { event.preventDefault(); event.stopPropagation(); moved = false; } }, true);
  book.addEventListener('dragstart', (event) => event.preventDefault());
  show(0);
})();

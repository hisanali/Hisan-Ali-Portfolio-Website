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

/* The magazine cover in the hero: the newest guides as a pile of issues. The arrows, arrow
   keys or a swipe turn the top cover away; until someone does, it turns on its own. */
(() => {
  const root = document.querySelector('[data-mg]');
  if (!root) return;
  const covers = [...root.querySelectorAll('.mg-cover')];
  const num = root.querySelector('[data-mg-n]');
  if (covers.length < 2) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let at = 0;
  let timer = 0;
  let paused = false;

  const place = () => {
    covers.forEach((cover, index) => {
      const pos = (index - at + covers.length) % covers.length;
      const on = pos === 0;
      cover.classList.toggle('is-on', on);
      cover.dataset.pos = on ? '0' : pos < 3 ? String(pos) : 'far';
      if (on) cover.removeAttribute('aria-hidden'); else cover.setAttribute('aria-hidden', 'true');
      cover.querySelectorAll('a').forEach((link) => { if (on) link.removeAttribute('tabindex'); else link.tabIndex = -1; });
    });
    if (num) num.textContent = `${at + 1} / ${covers.length}`;
  };
  const turn = (step) => {
    const out = covers[at];
    at = (at + step + covers.length) % covers.length;
    if (step > 0 && !still) {
      out.classList.add('is-out');
      setTimeout(() => out.classList.remove('is-out'), 700);
    }
    place();
  };
  const stop = () => { clearInterval(timer); timer = -1; };

  root.classList.add('is-live');
  place();
  root.querySelectorAll('[data-mg-go]').forEach((button) => button.addEventListener('click', () => { stop(); turn(Number(button.dataset.mgGo)); }));
  root.addEventListener('keydown', (event) => {
    const rtl = document.documentElement.dir === 'rtl';
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[event.key];
    if (!step || event.target.closest('input, textarea')) return;
    event.preventDefault();
    stop();
    turn(step);
  });

  // swipe on the pile; a swipe must not also follow the link under the finger
  const pile = root.querySelector('[data-mg-pile]');
  let start = null;
  let swiped = false;
  pile.addEventListener('pointerdown', (event) => { start = event.clientX; swiped = false; });
  pile.addEventListener('pointermove', (event) => {
    if (start === null || swiped || Math.abs(event.clientX - start) < 50) return;
    swiped = true;
    stop();
    const rtl = document.documentElement.dir === 'rtl';
    turn((event.clientX < start) !== rtl ? 1 : -1);
  });
  pile.addEventListener('pointerup', () => { start = null; });
  pile.addEventListener('pointercancel', () => { start = null; });
  pile.addEventListener('click', (event) => { if (swiped) { event.preventDefault(); swiped = false; } }, true);
  pile.addEventListener('dragstart', (event) => event.preventDefault());

  if (!still) {
    root.addEventListener('pointerenter', () => { paused = true; });
    root.addEventListener('pointerleave', () => { paused = false; });
    root.addEventListener('focusin', () => { paused = true; });
    root.addEventListener('focusout', () => { paused = false; });
    const run = () => { if (timer !== -1) { clearInterval(timer); timer = setInterval(() => { if (!paused && !document.hidden) turn(1); }, 5000); } };
    if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => { if (entry.isIntersecting) run(); else if (timer !== -1) clearInterval(timer); }).observe(root);
    else run();
  }
})();

/* /templates/pixenvo/: a wall of every real recording, small and whole. A clip loads only when it
   comes near the screen, plays while it is on screen and pauses when it leaves. The chips filter by
   view; pressing a screen opens it large, with arrows to step through the rest. When the visitor
   prefers less motion the wall shows still frames and plays only what they open. */
(() => {
  const root = document.querySelector('[data-pxv]');
  const wall = root && root.querySelector('[data-pxv-wall]');
  if (!wall) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tiles = [...wall.querySelectorAll('li')];
  const chips = [...root.querySelectorAll('[data-pxv-filter]')];

  /* load and play near the screen, pause away from it */
  const watch = new IntersectionObserver((list) => list.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) {
      if (!v.src) { v.src = v.dataset.src; v.preload = 'auto'; }
      if (!calm) v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  }), { rootMargin: '120px 0px' });
  wall.querySelectorAll('video').forEach((v) => watch.observe(v));

  /* tiles rise in as they arrive */
  const rise = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); rise.unobserve(e.target); }
  }), { threshold: .1 });
  if (!calm) { root.classList.add('is-ready'); tiles.forEach((t) => rise.observe(t)); }

  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.pxvFilter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    tiles.forEach((t) => { t.hidden = f !== 'all' && t.dataset.view !== f; });
  }));

  /* the larger view */
  const box = root.querySelector('[data-pxv-box]');
  const big = box.querySelector('[data-pxv-box-video]');
  const title = box.querySelector('[data-pxv-box-title]');
  let at = 0;
  const shown = () => tiles.filter((t) => !t.hidden);
  const open = (li) => {
    const b = li.querySelector('button');
    at = shown().indexOf(li);
    title.textContent = li.querySelector('.pxv-tag').textContent;
    big.poster = li.querySelector('video').poster;
    big.src = b.dataset.full;
    if (!box.open) box.showModal();
    big.play().catch(() => {});
  };
  tiles.forEach((li) => li.querySelector('button').addEventListener('click', () => open(li)));
  box.querySelectorAll('[data-pxv-move]').forEach((b) => b.addEventListener('click', () => {
    const list = shown();
    open(list[(at + +b.dataset.pxvMove + list.length) % list.length]);
  }));
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') box.querySelector(`[data-pxv-move="${e.key === 'ArrowRight' ? 1 : -1}"]`).click();
  });
  const close = () => box.close();
  box.querySelector('[data-pxv-close]').addEventListener('click', close);
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  box.addEventListener('close', () => { big.pause(); big.removeAttribute('src'); big.load(); });
})();

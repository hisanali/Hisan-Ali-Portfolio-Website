/* /templates/pixenvo/: two rows of small app windows glide past (CSS), each playing a real editing
   recording. A clip loads only when its window comes near the screen and pauses when it leaves.
   Pressing a window opens the full recording large, with arrows to step through the rest. When the
   visitor prefers less motion the rows stand still, scroll sideways and show still frames. */
(() => {
  const root = document.querySelector('[data-pxv]');
  const wall = root && root.querySelector('[data-pxv-wall]');
  if (!wall) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const watch = new IntersectionObserver((list) => list.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) {
      if (!v.src) { v.src = v.dataset.src; v.preload = 'auto'; }
      if (!calm) v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  }), { rootMargin: '80px' });
  wall.querySelectorAll('video').forEach((v) => watch.observe(v));

  /* the larger view, over the unique recordings */
  const screens = [...wall.querySelectorAll('li:not([aria-hidden]) button')].sort((a, b) => a.dataset.pxvOpen - b.dataset.pxvOpen);
  const box = root.querySelector('[data-pxv-box]');
  const big = box.querySelector('[data-pxv-box-video]');
  const title = box.querySelector('[data-pxv-box-title]');
  let at = 0;
  const open = (i) => {
    at = (i + screens.length) % screens.length;
    const b = screens[at];
    title.textContent = b.dataset.name;
    big.poster = b.querySelector('video').poster;
    big.src = b.dataset.full;
    if (!box.open) box.showModal();
    big.play().catch(() => {});
  };
  wall.querySelectorAll('[data-pxv-open]').forEach((b) => b.addEventListener('click', () => open(+b.dataset.pxvOpen)));
  box.querySelectorAll('[data-pxv-move]').forEach((b) => b.addEventListener('click', () => open(at + +b.dataset.pxvMove)));
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') open(at + 1);
    if (e.key === 'ArrowLeft') open(at - 1);
  });
  box.querySelector('[data-pxv-close]').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => { big.pause(); big.removeAttribute('src'); big.load(); });
})();

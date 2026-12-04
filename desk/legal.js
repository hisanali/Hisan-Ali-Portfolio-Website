/* Legal pages: marks the section being read in the "On this page" list. */
(() => {
  const links = new Map([...document.querySelectorAll('.lg-toc a')].map((a) => [a.hash.slice(1), a]));
  const heads = [...document.querySelectorAll('.lg-doc h2[id]')].filter((h) => links.has(h.id));
  if (!heads.length) return;
  let current = null, queued = false;
  const mark = () => {
    queued = false;
    const line = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar-h')) || 56) + 100;
    let active = null;
    for (const h of heads) { if (h.getBoundingClientRect().top <= line) active = h; else break; }
    if (active === current) return;
    if (current) links.get(current.id).removeAttribute('aria-current');
    current = active;
    if (current) links.get(current.id).setAttribute('aria-current', 'true');
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();
})();

/* /templates/pixenvo/: one app window plays real editing recordings, one at a time (only the chosen
   clip loads); the tabs below pick one and the next plays when one ends. The window tilts back and
   settles flat as it scrolls into view. Two feature cards play small recordings while on screen.
   With less motion preferred nothing tilts and nothing plays on its own. */
(() => {
  const root = document.querySelector('[data-pxv]');
  const reel = root && root.querySelector('[data-pxv-reel]');
  if (!reel) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const work = JSON.parse(reel.querySelector('[data-pxv-data]').textContent);
  const win = reel.querySelector('[data-pxv-win]');
  const video = reel.querySelector('[data-pxv-video]');
  const name = reel.querySelector('[data-pxv-name]');
  const kind = reel.querySelector('[data-pxv-kind]');
  const tabs = [...reel.querySelectorAll('[data-pxv-tab]')];
  let at = 0;
  let onScreen = false;

  const play = () => {
    if (calm) { video.removeAttribute('autoplay'); video.pause(); video.controls = true; return; }
    if (onScreen) video.play().catch(() => { video.controls = true; }); else video.pause();
  };
  const show = (i) => {
    at = (i + work.length) % work.length;
    const w = work[at];
    tabs.forEach((t, j) => t.setAttribute('aria-pressed', String(j === at)));
    win.classList.add('is-swap');
    setTimeout(() => {
      name.textContent = w.name;
      kind.textContent = w.kind;
      video.poster = `${w.src}-s.webp`;
      video.src = `${w.src}.mp4`;
      video.setAttribute('aria-label', `Pixenvo editing ${w.name}, ${w.kind}`);
      reel.style.setProperty('--p', '0');
      play();
      const done = () => win.classList.remove('is-swap');
      video.addEventListener('loadeddata', done, { once: true });
      setTimeout(done, 900);
    }, calm ? 0 : 200);
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => { if (i !== at) show(i); }));
  video.addEventListener('timeupdate', () => { if (video.duration) reel.style.setProperty('--p', String(video.currentTime / video.duration)); });
  video.addEventListener('ended', () => { if (!calm) show(at + 1); });
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; play(); }, { threshold: .25 }).observe(video);

  /* the window settles flat as it comes up the screen */
  if (!calm) {
    let raf = 0;
    const tilt = () => {
      raf = 0;
      const r = win.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .75)));
      win.style.setProperty('--k', k.toFixed(3));
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(tilt); }, { passive: true });
    addEventListener('resize', tilt);
    tilt();
    root.classList.add('is-ready');
  }

  /* small recordings in the feature cards */
  const minis = new IntersectionObserver((list) => list.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!calm) v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '100px' });
  root.querySelectorAll('.pxv-mini video').forEach((v) => minis.observe(v));
})();

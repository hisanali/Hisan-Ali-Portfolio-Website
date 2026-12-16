/* /templates/pixenvo/: the finished work sits in a swipeable 3D gallery; the poster in the middle is
   the one whose making-of plays in the window below (editor, process or native view). Only that one
   clip is ever loaded. The page's glow takes the colours of the chosen poster. When a clip ends the
   next view plays, then the gallery turns to the next poster. Everything waits for a press when the
   visitor prefers less motion. */
(() => {
  const root = document.querySelector('[data-pxv]');
  const reel = root && root.querySelector('[data-pxv-reel]');
  if (!reel) return;
  const work = JSON.parse(reel.querySelector('[data-pxv-data]').textContent);
  const $ = (s) => root.querySelector(s);
  const flow = $('[data-pxv-flow]');
  const cards = [...flow.querySelectorAll('[data-pxv-project]')];
  const video = $('[data-pxv-video]');
  const stage = $('[data-pxv-stage]');
  const segs = $('[data-pxv-segs]');
  const viewBox = $('[data-pxv-views]');
  const pill = viewBox.querySelector('.pxv-pill');
  const views = [...viewBox.querySelectorAll('[data-pxv-view]')];
  const auras = [...root.querySelectorAll('.pxv-aura i')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const order = ['editor', 'process', 'native'];
  const viewsOf = (item) => order.filter((v) => item.views[v]);
  let project = -1;
  let view = null;
  let onScreen = false;
  let aura = 0;
  let swapTimer = 0;

  /* --- the 3D gallery: each card turns away by its distance from the middle --- */
  let raf = 0;
  const shape = () => {
    raf = 0;
    const mid = flow.scrollLeft + flow.clientWidth / 2;
    cards.forEach((c) => {
      const li = c.parentElement;
      const d = (li.offsetLeft + li.offsetWidth / 2 - mid) / li.offsetWidth;
      const a = Math.max(-2.6, Math.min(2.6, d));
      const k = Math.abs(a);
      li.style.transform = `perspective(1100px) translateX(${-a * 14}%) rotateY(${-a * 22}deg) scale(${1 - Math.min(k, 2) * .12})`;
      li.style.zIndex = String(100 - Math.round(k * 10));
      li.style.setProperty('--fade', String(Math.min(k * .32, .72)));
    });
  };
  const reshape = () => { if (!raf) raf = requestAnimationFrame(shape); };
  const centre = (i, smooth = true) => {
    const li = cards[i].parentElement;
    flow.scrollTo({ left: li.offsetLeft - (flow.clientWidth - li.offsetWidth) / 2, behavior: smooth && !calm ? 'smooth' : 'auto' });
  };
  const nearest = () => {
    const mid = flow.scrollLeft + flow.clientWidth / 2;
    let best = 0, gap = Infinity;
    cards.forEach((c, i) => { const li = c.parentElement; const g = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid); if (g < gap) { gap = g; best = i; } });
    return best;
  };
  let settle = 0;
  flow.addEventListener('scroll', () => {
    reshape();
    clearTimeout(settle);
    settle = setTimeout(() => { const i = nearest(); if (i !== project) show(i); }, 140);
  }, { passive: true });
  addEventListener('resize', () => { centre(project, false); reshape(); placePill(); });

  /* --- the view switch: a pill slides under the pressed button --- */
  const placePill = () => {
    const on = views.find((b) => b.getAttribute('aria-pressed') === 'true' && !b.hidden);
    if (!on) return;
    pill.style.width = `${on.offsetWidth}px`;
    pill.style.transform = `translateX(${on.offsetLeft - 3}px)`;
  };

  /* --- playing --- */
  const play = () => {
    if (calm) { video.removeAttribute('autoplay'); video.pause(); video.controls = true; return; }
    if (onScreen) video.play().catch(() => { video.controls = true; });
    else video.pause();
  };
  const setSegs = (item) => {
    const list = viewsOf(item);
    segs.innerHTML = list.map((v) => `<i data-v="${v}"><b></b></i>`).join('');
    segs.querySelectorAll('i').forEach((s) => {
      const i = list.indexOf(s.dataset.v), at = list.indexOf(view);
      s.style.setProperty('--p', i < at ? '1' : '0');
    });
  };
  const load = (item) => {
    const src = item.views[view];
    if (video.getAttribute('src') === `${src}.mp4`) { play(); return; }
    clearTimeout(swapTimer);
    stage.classList.add('is-swap');
    swapTimer = setTimeout(() => {
      video.poster = `${src}.webp`;
      video.src = `${src}.mp4`;
      video.setAttribute('aria-label', `Pixenvo work: ${item.name}, ${item.kind}, ${view} view`);
      stage.style.setProperty('--pxv-img', `url(${item.final})`);
      play();
      const reveal = () => stage.classList.remove('is-swap');
      video.addEventListener('loadeddata', reveal, { once: true });
      setTimeout(reveal, 900);
    }, calm ? 0 : 220);
  };
  const show = (p, v) => {
    const next = (p + work.length) % work.length;
    const item = work[next];
    const changed = next !== project;
    project = next;
    view = item.views[v] ? v : viewsOf(item)[0];
    root.style.setProperty('--pxv-accent', item.accent);
    if (changed) {
      $('[data-pxv-num]').textContent = String(project + 1);
      $('[data-pxv-name]').textContent = item.name;
      $('[data-pxv-kind]').textContent = item.slideshow ? `${item.kind} · workflow slideshow` : item.kind;
      $('[data-pxv-file]').textContent = `${item.name} · ${item.kind}`;
      const cap = $('.pxv-cap');
      cap.classList.remove('is-in'); void cap.offsetWidth; cap.classList.add('is-in');
      cards.forEach((c, i) => c.setAttribute('aria-pressed', String(i === project)));
      /* cross-fade the glow to this poster */
      aura = 1 - aura;
      auras[aura].style.backgroundImage = `url(${item.final})`;
      auras.forEach((a, i) => a.classList.toggle('is-on', i === aura));
    }
    views.forEach((b) => {
      b.hidden = !item.views[b.dataset.pxvView];
      b.setAttribute('aria-pressed', String(b.dataset.pxvView === view));
    });
    viewBox.classList.toggle('is-one', viewsOf(item).length < 2);
    placePill();
    setSegs(item);
    load(item);
  };

  cards.forEach((c, i) => c.addEventListener('click', () => { if (i === project) return; centre(i); show(i, view); }));
  views.forEach((b) => b.addEventListener('click', () => show(project, b.dataset.pxvView)));
  root.querySelectorAll('[data-pxv-step]').forEach((b) => b.addEventListener('click', () => { const i = (project + +b.dataset.pxvStep + work.length) % work.length; centre(i); show(i, view); }));
  flow.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const i = (project + (e.key === 'ArrowRight' ? 1 : -1) + work.length) % work.length;
    centre(i); show(i, view); cards[i].focus({ preventScroll: true });
  });
  video.addEventListener('timeupdate', () => {
    const s = segs.querySelector(`[data-v="${view}"]`);
    if (s && video.duration) s.style.setProperty('--p', String(video.currentTime / video.duration));
  });
  video.addEventListener('ended', () => {
    if (calm) return;
    const item = work[project];
    const list = viewsOf(item);
    const next = list[list.indexOf(view) + 1];
    if (next) show(project, next);
    else { const i = (project + 1) % work.length; centre(i); show(i, viewsOf(work[i])[0]); }
  });
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; play(); }, { threshold: .2 }).observe(video);

  /* --- reveals and counted facts as they scroll in --- */
  const count = (el) => {
    const n = +el.dataset.pxvCount;
    if (calm || !n) return;
    const t0 = performance.now();
    const tick = (t) => { const k = Math.min(1, (t - t0) / 1100); el.textContent = String(Math.round(n * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(tick); };
    el.textContent = '0';
    requestAnimationFrame(tick);
  };
  const seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    e.target.querySelectorAll('[data-pxv-count]').forEach(count);
    seen.unobserve(e.target);
  }), { threshold: .2 });
  root.querySelectorAll('.pxv-rise').forEach((el) => seen.observe(el));
  /* --- a soft light follows the pointer over the feature cards --- */
  root.querySelectorAll('.pxv-feat li').forEach((li) => li.addEventListener('pointermove', (e) => {
    const r = li.getBoundingClientRect();
    li.style.setProperty('--x', `${e.clientX - r.left}px`);
    li.style.setProperty('--y', `${e.clientY - r.top}px`);
  }));

  root.classList.add('is-ready');
  const start = +flow.dataset.start || 0;
  show(start, viewsOf(work[start])[0]);
  centre(start, false); shape();
  requestAnimationFrame(() => { centre(start, false); shape(); });
})();

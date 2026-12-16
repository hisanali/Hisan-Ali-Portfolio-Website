/* /templates/pixenvo/: the work reel. One <video> plays the selected project and view; the filmstrip
   picks the project, the switch picks editor, process or native. Only the chosen clip is ever loaded.
   When a clip ends the reel moves on to the next project; it pauses while off screen, and waits for a
   press when the visitor prefers less motion. */
(() => {
  const reel = document.querySelector('[data-pxv-reel]');
  if (!reel) return;
  const work = JSON.parse(reel.querySelector('[data-pxv-data]').textContent);
  const video = reel.querySelector('[data-pxv-video]');
  const name = reel.querySelector('[data-pxv-name]');
  const kind = reel.querySelector('[data-pxv-kind]');
  const views = [...reel.querySelectorAll('[data-pxv-view]')];
  const thumbs = [...reel.querySelectorAll('[data-pxv-project]')];
  const strip = reel.querySelector('.pxv-strip');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const order = ['editor', 'process', 'native'];
  let project = 0;
  let view = order.find((v) => work[0].views[v]);
  let onScreen = false;

  const play = () => {
    if (calm) { video.removeAttribute('autoplay'); video.pause(); video.controls = true; return; }
    if (onScreen) video.play().catch(() => { video.controls = true; });
    else video.pause();
  };
  const show = (p, v, scroll = true) => {
    project = (p + work.length) % work.length;
    const item = work[project];
    view = item.views[v] ? v : order.find((x) => item.views[x]);
    name.textContent = item.name;
    kind.textContent = item.slideshow ? `${item.kind} · workflow slideshow` : item.kind;
    views.forEach((b) => {
      b.hidden = !item.views[b.dataset.pxvView];
      b.setAttribute('aria-pressed', String(b.dataset.pxvView === view));
    });
    thumbs.forEach((t, i) => t.setAttribute('aria-pressed', String(i === project)));
    const src = item.views[view];
    video.poster = `${src}.webp`;
    video.src = `${src}.mp4`;
    video.setAttribute('aria-label', `Pixenvo work: ${item.name}, ${item.kind}, ${view} view`);
    reel.style.setProperty('--pxv-progress', '0');
    if (scroll) {
      const t = thumbs[project].parentElement;
      strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.clientWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
    }
    play();
  };

  thumbs.forEach((t, i) => t.addEventListener('click', () => show(i, view)));
  views.forEach((b) => b.addEventListener('click', () => show(project, b.dataset.pxvView, false)));
  reel.querySelectorAll('[data-pxv-step]').forEach((b) => b.addEventListener('click', () => show(project + +b.dataset.pxvStep, view)));
  video.addEventListener('timeupdate', () => {
    if (video.duration) reel.style.setProperty('--pxv-progress', String(video.currentTime / video.duration));
  });
  video.addEventListener('ended', () => {
    if (calm) return;
    /* step through this project's views, then on to the next project */
    const item = work[project];
    const next = order.slice(order.indexOf(view) + 1).find((v) => item.views[v]);
    if (next) show(project, next, false);
    else show(project + 1, order.find((v) => work[(project + 1) % work.length].views[v]));
  });
  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; play(); }, { threshold: .25 }).observe(video);
})();

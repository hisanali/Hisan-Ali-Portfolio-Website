/* /templates/pixenvo/: the tabs switch between the real Pixenvo recordings. The shown one plays
   only while it is on screen, and waits for a press when the visitor prefers less motion. */
(() => {
  const videos = [...document.querySelectorAll('[data-pxv-video]')];
  if (!videos.length) return;
  const tabs = [...document.querySelectorAll('[data-pxv-tab]')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let shown = 0;
  let onScreen = false;
  const play = () => {
    videos.forEach((video, i) => { if (i !== shown) video.pause(); });
    const video = videos[shown];
    if (calm) { video.controls = true; return; }
    if (onScreen) video.play().catch(() => { video.controls = true; });
    else video.pause();
  };
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    shown = +tab.dataset.pxvTab;
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    videos.forEach((video, i) => {
      video.hidden = i !== shown;
      if (i === shown) { video.preload = 'auto'; video.currentTime = 0; }
    });
    play();
  }));
  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; play(); }, { threshold: .2 })
    .observe(videos[0].parentElement);
})();

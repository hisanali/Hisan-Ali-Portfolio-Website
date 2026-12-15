/* /templates/pixenvo/: the real Pixenvo recording plays only while it is on screen,
   and waits for a press when the visitor prefers less motion. */
(() => {
  const video = document.querySelector('[data-pxv-video]');
  if (!video) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
    video.controls = true;
    return;
  }
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => { video.controls = true; });
    else video.pause();
  }, { threshold: .2 }).observe(video);
})();

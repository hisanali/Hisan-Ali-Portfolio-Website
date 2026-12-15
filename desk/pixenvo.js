/* /templates/pixenvo/: each real Pixenvo recording plays only while it is on screen,
   and waits for a press when the visitor prefers less motion. */
(() => {
  const videos = document.querySelectorAll('[data-pxv-video]');
  if (!videos.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    videos.forEach((video) => {
      video.removeAttribute('autoplay');
      video.pause();
      video.controls = true;
    });
    return;
  }
  const watch = new IntersectionObserver((entries) => {
    entries.forEach(({ target: video, isIntersecting }) => {
      if (isIntersecting) video.play().catch(() => { video.controls = true; });
      else video.pause();
    });
  }, { threshold: .2 });
  videos.forEach((video) => watch.observe(video));
})();

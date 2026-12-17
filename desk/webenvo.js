(() => {
  const root = document.querySelector('.wv');
  if (!root) return;
  const video = root.querySelector('video');
  const build = root.querySelector('#wv-build');
  const chapters = [...root.querySelectorAll('[data-time]')];
  function play() {
    video.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
  }
  // Keep the floating navigation clear of the player and its transport controls.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      document.body.classList.toggle('wv-viewing', entry.isIntersecting);
    }, { threshold: 0 }).observe(root.querySelector('.wv-screen'));
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (build.checked && video.currentTime === 0) play();
    }, { threshold: 0.5 });
    observer.observe(video);
  }
  root.querySelector('.wv-tour').addEventListener('change', () => {
    if (build.checked) play();
    else video.pause();
  });
  root.querySelector('a[href="#wv-demo"]').addEventListener('click', () => {
    build.checked = true;
    video.currentTime = 0;
    play();
  });
  // Some static hosts serve the complete MP4 without supporting byte ranges.
  let localMovie;
  let request = 0;
  chapters.forEach(button => button.addEventListener('click', async () => {
    const id = ++request;
    const time = Number(button.dataset.time);
    build.checked = true;
    if (time && (!video.seekable.length || video.seekable.end(0) < time)) {
      try {
        localMovie ??= fetch(video.src).then(response => {
          if (!response.ok) throw new Error('Movie unavailable');
          return response.blob();
        }).then(blob => URL.createObjectURL(blob));
        const url = await localMovie;
        if (!build.checked || id !== request) return;
        if (video.src !== url) video.src = url;
      } catch {
        localMovie = null;
      }
    }
    video.currentTime = time;
    play();
  }));
  video.addEventListener('timeupdate', () => {
    chapters.forEach((button, i) => button.classList.toggle('active', !video.ended &&
      video.currentTime >= +button.dataset.time && (!chapters[i+1] || video.currentTime < +chapters[i+1].dataset.time)));
  });
  const work = root.querySelector('.wv-work');
  const devices = work.querySelectorAll('.wv-devices button');
  devices.forEach(button => button.addEventListener('click', () => {
    work.classList.toggle('phones', button.hasAttribute('data-phone'));
    devices.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
  const dialog = work.querySelector('dialog');
  work.querySelectorAll('.wv-card').forEach(card => card.addEventListener('click', () => {
    const phone = work.classList.contains('phones');
    const title = card.dataset.name + (phone ? ' · Phone' : ' · Desktop');
    dialog.querySelector('strong').textContent = title;
    dialog.querySelector('img').src = card.querySelectorAll('img')[phone ? 1 : 0].src;
    dialog.querySelector('img').alt = title;
    dialog.showModal();
  }));
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
})();

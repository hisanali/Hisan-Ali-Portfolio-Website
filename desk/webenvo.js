(() => {
  const root = document.querySelector('.wv');
  if (!root) return;
  const video = root.querySelector('video');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function updatePlayback() {
    if (motion.matches || document.hidden) video.pause();
    else video.play().catch(() => {}); // Keep the poster if playback is blocked.
  }
  motion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  updatePlayback();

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

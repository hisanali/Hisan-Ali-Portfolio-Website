// Only loaded by downloaded games. Keep the existing online flows intact on reconnection.
(() => {
  const controls = '[data-mode="online"][role="tab"], button.friend, #multiplayer-btn, [data-t="explore"], [data-t="friends"], [data-act="online"], a.classic';
  const style = document.createElement('style');
  style.textContent = `html.play-disconnected :is(${controls}) {opacity:.55;cursor:not-allowed}
    #play-connection-note {position:fixed;bottom:max(22px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);
    z-index:2147483647;max-width:90vw;padding:12px 18px;background:#101526;color:white;box-shadow:0 4px 18px #0004;
    border-radius:14px;font:600 14px/1.4 system-ui;pointer-events:none;text-align:center;}`;
  document.head.append(style);
  let note, timer;
  function sync() {
    document.documentElement.classList.toggle('play-disconnected', !navigator.onLine);
    if (navigator.onLine) note?.remove();
  }
  addEventListener('online', sync);
  addEventListener('offline', sync);
  sync();
  document.addEventListener('click', event => {
    if (navigator.onLine || !event.target.closest(controls)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    note ||= document.createElement('span');
    note.id = 'play-connection-note';
    note.setAttribute('role', 'status');
    note.textContent = document.documentElement.lang === 'ar' ? 'هذا الخيار يحتاج إلى الإنترنت.' : 'Connect to the internet to use this option.';
    document.body.append(note);
    clearTimeout(timer);
    timer = setTimeout(() => note.remove(), 3000);
  }, true);
})();

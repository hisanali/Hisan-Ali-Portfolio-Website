/* Added by hisanali.com: an Install button for Pixenvo.
   The Templates card sends people here with ?install=1 when their browser cannot install
   Pixenvo from that page. Chrome and Edge raise beforeinstallprompt here; the button shows
   only when the browser can really install, and goes away once Pixenvo is installed. */
(() => {
  if (matchMedia('(display-mode: standalone)').matches) return;
  const asked = new URLSearchParams(location.search).has('install');
  let deferred = null;
  let button = null;
  const hide = () => { button?.remove(); button = null; };
  const show = () => {
    if (button) return;
    button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Install Pixenvo';
    button.setAttribute('style', 'position:fixed;right:18px;bottom:44px;z-index:2147483647;display:flex;align-items:center;gap:8px;padding:12px 18px;border:0;border-radius:12px;background:#1aa6a6;color:#fff;font:600 15px/1 Inter,system-ui,sans-serif;box-shadow:0 10px 30px -8px rgba(0,0,0,.6);cursor:pointer');
    const close = document.createElement('span');
    close.textContent = '×';
    close.setAttribute('aria-label', 'Hide');
    close.setAttribute('role', 'button');
    close.setAttribute('style', 'margin-left:6px;opacity:.75;font-size:18px');
    close.addEventListener('click', (event) => { event.stopPropagation(); hide(); });
    button.append(close);
    button.addEventListener('click', async () => {
      if (deferred) { deferred.prompt(); const { outcome } = await deferred.userChoice; deferred = null; if (outcome === 'accepted') hide(); return; }
      if ('install' in navigator) { try { await navigator.install(); hide(); } catch (_) {} }
    });
    document.body.append(button);
  };
  addEventListener('beforeinstallprompt', (event) => { if (!asked) return; event.preventDefault(); deferred = event; show(); });
  addEventListener('appinstalled', hide);
  if (asked && 'install' in navigator) addEventListener('DOMContentLoaded', show);
})();

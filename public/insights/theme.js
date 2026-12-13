// Applies the saved admin theme before first paint; falls back to the system preference.
(() => { try { const theme = localStorage.getItem('admin-theme'); if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme; } catch {} })();

// WebKit can override the viewport scale on touch devices.
if (navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches) {
  for (const type of ['gesturestart', 'gesturechange']) {
    document.addEventListener(type, event => event.preventDefault(), { passive: false });
  }
}

// Installed apps and older test notifications may still open the original settings anchor.
if (/^\/admin\/?$/.test(location.pathname) && location.hash === '#visit-alerts') {
  const destination = new URL(location.href);
  if (destination.searchParams.get('view') !== 'settings') {
    destination.searchParams.set('view', 'settings');
    location.replace(destination.href);
  }
}

// The sun/moon button in the top bar flips light and dark on any page and remembers it.
document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  const root = document.documentElement;
  const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  const label = () => button.setAttribute('aria-label', dark() ? 'Switch to light mode' : 'Switch to dark mode');
  label();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', label);
  button.addEventListener('click', () => {
    const next = dark() ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem('admin-theme', next); } catch {}
      label();
      for (const input of document.querySelectorAll('input[name="admin-theme"], #admin-theme-choice')) {
        if (input.type === 'radio') input.checked = input.value === next; else if ('value' in input) input.value = next;
      }
    };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply); else apply();
  });
});

// Applies the saved admin theme before first paint; falls back to the system preference.
(() => { try { const theme = localStorage.getItem('admin-theme'); if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme; } catch {} })();

// WebKit can override the viewport scale on touch devices.
if (navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches) {
  for (const type of ['gesturestart', 'gesturechange']) {
    document.addEventListener(type, event => event.preventDefault(), { passive: false });
  }
}

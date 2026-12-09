/** iOS home-screen apps can retain the smaller Safari viewport after the room keyboard closes. */
export function fitInstalledViewport() {
  if (!(navigator as Navigator & { standalone?: boolean }).standalone || window.top !== window) return;
  const root = document.documentElement;
  const viewport = window.visualViewport;
  let frame = 0;
  const fit = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const width = root.clientWidth;
      // Only claim the physical display when this window actually spans it (including rotation).
      const height = Math.abs(width - screen.width) <= 1 ? screen.height
        : Math.abs(width - screen.height) <= 1 ? screen.width : 0;
      const editing = document.activeElement?.matches('input:not([type=radio]):not([type=checkbox]), textarea, [contenteditable=true]');
      if (editing && viewport) {
        root.style.setProperty('--game-height', Math.round(viewport.height) + 'px');
      } else if (height) {
        root.style.setProperty('--game-height', height + 'px');
        if (window.scrollY) window.scrollTo(0, 0);
      } else {
        root.style.removeProperty('--game-height');
      }
    });
  };
  fit();
  for (const event of ['resize', 'orientationchange', 'pageshow']) window.addEventListener(event, fit);
  viewport?.addEventListener('resize', fit);
  document.addEventListener('focusin', fit);
  document.addEventListener('focusout', fit);
}

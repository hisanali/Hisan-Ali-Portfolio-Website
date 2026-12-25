// What the screen in front of the player is like: a phone or not, upright or sideways, and how much of
// its lower edge the site's cookie notice is covering at the moment.
import { prefs } from '../core/prefs';

export const touchOnly = () => matchMedia('(hover: none) and (pointer: coarse)').matches;
export const upright = () => innerHeight > innerWidth;

/** On a phone that allows it, fill the screen and turn it sideways. Only works straight from a tap. */
export function goWide() {
  if (!touchOnly() || prefs().wide === false || document.fullscreenElement) return;
  const page = document.documentElement;
  page.requestFullscreen?.({ navigationUI: 'hide' })
    .then(() => (screen.orientation as unknown as { lock?: (o: string) => Promise<void> }).lock?.('landscape'))
    .catch(() => { /* iPhones, and anyone who keeps their screen as it is */ });
}
export function leaveWide() { if (document.fullscreenElement) void document.exitFullscreen().catch(() => { /* already out */ }); }

/** Tells upright phones, once a visit, that the game is best sideways. */
export function hintTurn(host: HTMLElement) {
  if (!touchOnly() || !upright() || Math.min(innerWidth, innerHeight) > 600) return;
  try { if (sessionStorage.getItem('es-turned')) return; sessionStorage.setItem('es-turned', '1'); } catch { /* it may come up again */ }
  const box = document.createElement('div');
  box.className = 'turn-hint'; box.setAttribute('role', 'status');
  box.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7.5" y="3" width="9" height="16" rx="2"/><path d="M3 14a9.5 9.5 0 0 0 5 7l-2.6.3M21 10a9.5 9.5 0 0 0-5-7l2.6-.3"/></svg><span>Best played with your phone sideways</span><button type="button" aria-label="Close">✕</button>';
  const done = () => { box.remove(); removeEventListener('resize', turned); }, turned = () => { if (!upright()) done(); };
  box.querySelector('button')!.onclick = done;
  addEventListener('resize', turned); setTimeout(done, 9000);
  host.append(box);
}

/** Keeps `--notice` at the height of the cookie notice while it is open, so nothing ends up beneath it. */
export function watchNotice() {
  const root = document.documentElement;
  let panel: Element | null = null;
  const measure = () => {
    const on = !!panel?.isConnected && !(panel as HTMLElement).hidden;
    const box = on ? panel!.getBoundingClientRect() : undefined;
    const h = box && box.height ? Math.max(0, Math.round(innerHeight - box.top)) : 0;
    root.style.setProperty('--notice', h + 'px');
    document.body.classList.toggle('noticed', h > 0);
  };
  const size = new ResizeObserver(measure);
  const look = () => {
    const now = document.querySelector('.journey-privacy .jp-panel');
    if (now !== panel) { size.disconnect(); panel = now; if (now) size.observe(now); }
    measure();
  };
  new MutationObserver(look).observe(document.body, { childList: true, subtree: false });
  const box = () => { const host = document.querySelector('.journey-privacy'); if (host) new MutationObserver(look).observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); return !!host; };
  if (!box()) { const wait = new MutationObserver(() => { if (box()) { wait.disconnect(); look(); } }); wait.observe(document.body, { childList: true }); }
  addEventListener('resize', measure); look();
}

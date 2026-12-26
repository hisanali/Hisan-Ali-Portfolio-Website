// What the screen in front of the player is like: a phone or not, upright or sideways, and
// the site's own cookie card, which stays out of the picture.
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

/** Phones have a short side this small or smaller; anything bigger may be held either way up. */
const PHONE = 600;
let gate: HTMLDialogElement | undefined;
/** Whether the screen that asks for the phone to be turned is up. The game waits meanwhile. */
export const turning = () => !!gate?.open;

/** The game is played with the phone on its side. Held upright, a phone shows only this, until it is turned. */
export function keepSideways() {
  // Older checks drive upright phones on purpose. They run on the development server only.
  if (import.meta.env.DEV && navigator.webdriver && !new URLSearchParams(location.search).has('turn')) return;
  const box = gate = document.createElement('dialog'), lock = !!(screen.orientation as { lock?: unknown } | undefined)?.lock && !!document.fullscreenEnabled;
  box.className = 'turn'; box.setAttribute('closedby', 'none'); box.setAttribute('aria-labelledby', 'turn-title');
  box.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true"><path class="turn-way" d="M22 45a42 42 0 0 1 34-27M50 10l8 7.500-7 8.500M98 75a42 42 0 0 1-34 27M70 110l-8-7.500 7-8.500"/><g class="turn-phone"><rect x="41" y="26" width="38" height="68" rx="7"/><path d="M55 32.500h10"/></g></svg>
    <h2 id="turn-title">Turn your phone sideways</h2><p>${lock ? 'Empire Street fills the wide screen.' : 'Empire Street fills the wide screen. If nothing happens, switch off the rotation lock of your phone.'}</p>${lock ? '<button type="button">Turn it for me</button>' : ''}`;
  box.addEventListener('cancel', e => e.preventDefault());
  box.addEventListener('close', () => look());
  const press = box.querySelector('button'), say = box.querySelector('p')!;
  if (press) press.onclick = async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
      await (screen.orientation as unknown as { lock: (o: string) => Promise<void> }).lock('landscape');
    } catch { press.remove(); say.textContent = 'This phone has to be turned by hand. If nothing happens, switch off its rotation lock.'; box.close(); }
  };
  const look = () => {
    const wanted = touchOnly() && upright() && Math.min(innerWidth, innerHeight) <= PHONE;
    if (wanted && !box.open) { dispatchEvent(new Event('blur')); (document.activeElement as HTMLElement | null)?.blur(); box.showModal(); }
    else if (!wanted && box.open) box.close();
  };
  document.body.append(box); addEventListener('resize', look); addEventListener('orientationchange', look); look();
}

/** The site's cookie card opens only when somebody asks for it; a tap anywhere else puts it away again. */
export function quietCookies() {
  addEventListener('pointerdown', e => {
    const box = document.querySelector('.journey-privacy'), open = box?.querySelector<HTMLButtonElement>('.jp-open[aria-expanded="true"]');
    if (open && !box!.contains(e.target as Node)) open.click();
  }, true);
}

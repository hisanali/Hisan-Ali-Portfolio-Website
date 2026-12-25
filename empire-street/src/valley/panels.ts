// Everything that opens over the city opens from the menu's corner and closes there. The rules are
// the same for all of it: the round button in the corner, a swipe of the heading to the right, a tap
// on the city, or Escape. What the city has to say meanwhile waits until the picture is clear.

/** Each panel, the strip it can be swiped by, and its button. */
const PANELS: [panel: string, head: string, close: string][] = [
  ['.sheet', '.sheet-head', '.sheet-close'],
  ['.hud.in-valley .side', '.menu-head', '.menu-head button'],
  ['.chat', 'header', '.chat-close'],
  ['.vl-order', 'header', 'header button'],
  ['.person', '.person-name', '.person-close'],
  ['.room-details', 'h2', 'form button'],
];
const shown = (e: HTMLElement) => !e.hidden && e.getClientRects().length > 0;

export function easyToClose() {
  let held: { panel: HTMLElement; shut: HTMLElement; x: number; y: number; at: number; id: number } | undefined;
  const drop = () => { if (held) { held.panel.style.translate = ''; held.panel.style.transition = ''; } held = undefined; };
  document.addEventListener('pointerdown', e => {
    const target = e.target as Element; if (!(target instanceof Element)) return;
    // The people of a room are listed in a dialog, whose surroundings belong to the dialog itself.
    if (target instanceof HTMLDialogElement && target.matches('.room-details')) {
      const r = target.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { e.preventDefault(); target.close(); return; }
    }
    if (e.pointerType === 'touch' && e.isPrimary && !target.closest('button, input, a')) for (const [p, head, close] of PANELS) {
      const panel = target.closest<HTMLElement>(p), shut = panel?.querySelector<HTMLElement>(close);
      if (panel && shut && target.closest(head)) { held = { panel, shut, x: e.clientX, y: e.clientY, at: e.timeStamp, id: e.pointerId }; return; }
    }
    // A finger on the city itself puts away what lies beside it, and goes on to walk.
    if (target.closest('button, input, a, dialog, .sheet, .backdrop, .modal, .side, .menu-veil, .vl-map, .chat, .vl-order, .person')) return;
    for (const s of e.pointerType === 'touch' ? ['.chat', '.vl-order', '.person'] : ['.vl-order', '.person']) {
      const [p, , close] = PANELS.find(q => q[0] === s)!; for (const el of document.querySelectorAll<HTMLElement>(p)) if (shown(el)) el.querySelector<HTMLElement>(close)?.click();
    }
  }, true);
  document.addEventListener('pointermove', e => {
    if (e.pointerId !== held?.id) return;
    held.panel.style.transition = 'none'; held.panel.style.translate = `${Math.max(0, e.clientX - held.x)}px 0`;
  });
  document.addEventListener('pointerup', e => {
    if (e.pointerId !== held?.id) return;
    const far = e.clientX - held.x, quick = far / Math.max(1, e.timeStamp - held.at), { shut } = held; drop();
    if (far > 90 || (far > 28 && quick > 0.5)) shut.click();
  });
  document.addEventListener('pointercancel', e => { if (e.pointerId === held?.id) drop(); });
}

/** Whether something lies over the city. */
export const covered = () => !!document.querySelector('.vl-map:not([hidden]), .sheet.on, .side.open, .chat:not([hidden]), .vl-order:not([hidden]), .person:not([hidden]), dialog[open]');

/** The one place the city speaks from: a line at a time, and none of it over an open panel. */
export class Notices {
  private queue: { text: string; kind: string; seconds: number; at: number }[] = [];
  private until = 0; private since = 0; private news?: { text: string; kind: string; seconds: number; at: number };
  constructor(private el: HTMLElement) {}
  /** An answer to what was just done: it takes the place of whatever is up. */
  say(text: string, seconds = 2.6, kind = '') {
    this.news = undefined; this.since = performance.now();
    this.el.textContent = text; this.el.dataset.kind = kind; this.el.classList.add('on'); this.until = performance.now() + seconds * 1000;
  }
  /** News: it waits its turn, and is forgotten once it is old. */
  tell(text: string, kind = '') {
    if (this.queue.some(q => q.text === text) || (this.el.classList.contains('on') && this.el.textContent === text)) return;
    this.queue.push({ text, kind, seconds: 2.8, at: performance.now() }); if (this.queue.length > 4) this.queue.shift();
    this.tick(performance.now());
  }
  tick(now: number) {
    // News that a panel comes over steps aside, and is told again if there was no time to read it.
    if (this.news && covered()) { if (now - this.since < 1500) this.queue.unshift(this.news); this.news = undefined; this.until = 0; }
    if (now <= this.until) return;
    if (this.queue.length && !covered()) {
      let next = this.queue.shift(); while (next && now - next.at > 20000 && this.queue.length) next = this.queue.shift();
      if (next) { this.say(next.text, next.seconds, next.kind); this.news = next; return; }
    }
    this.el.classList.remove('on');
  }
}

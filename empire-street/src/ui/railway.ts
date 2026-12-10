import { RAIL, railSeat, type RailAction, type RailwayState } from '../config/railway';

export class RailwayPanel {
  readonly prompt = document.createElement('button');
  private dialog = document.createElement('dialog');
  private status = document.createElement('p');
  private takings = document.createElement('p');
  private actions = new Map<RailAction, HTMLButtonElement>();

  constructor(layer: HTMLElement, open: () => void, close: () => void, act: (a: RailAction) => void) {
    this.prompt.className = 'bike-hop-off';
    this.prompt.type = 'button';
    this.prompt.hidden = true;
    this.prompt.textContent = 'Garden Railway';
    this.prompt.onclick = open;
    this.dialog.className = 'garden-match railway-panel';
    this.dialog.setAttribute('aria-label', 'Garden Railway');
    const dismiss = document.createElement('button');
    dismiss.className = 'garden-close';
    dismiss.textContent = 'Close';
    dismiss.onclick = () => this.dialog.close();
    this.dialog.onclose = close;
    const title = document.createElement('h2');
    title.textContent = 'Garden Railway';
    this.status.setAttribute('role', 'status');
    this.takings.className = 'railway-takings';
    const controls = document.createElement('div');
    controls.className = 'railway-actions';
    for (const [id, text] of Object.entries({
      drive: 'Drive the train',
      ride: 'Ride in a coach',
      tickets: 'Board a family',
      depart: 'Signal departure',
      leave: 'Step off',
      hire: 'Hire a driver · $' + RAIL.hire,
      extend: 'Build Sparkle Bay stop · $' + RAIL.upgrade,
      collect: 'Collect fares',
    })) {
      const a = id as RailAction,
        b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.dataset.rail = a;
      b.onclick = () => act(a);
      this.actions.set(a, b);
      controls.append(b);
    }
    this.dialog.append(dismiss, title, this.status, this.takings, controls);
    layer.append(this.prompt);
    document.body.append(this.dialog);
  }
  close() {
    if (this.dialog.open) this.dialog.close();
  }
  get open() {
    return this.dialog.open;
  }
  show() {
    if (!this.open) this.dialog.showModal();
  }
  update(s: RailwayState, id: number, platform: boolean) {
    const seat = railSeat(s, id),
      carrying = s.riders.filter(Boolean).length,
      stop = s.stop ? 'Sparkle Bay' : 'Garden Station';
    const next = s.extended ? (s.stop ? 'Garden Station' : 'Sparkle Bay') : 'Garden Station';
    this.status.textContent = s.start
      ? 'On the way to ' + next + '.'
      : !platform && seat === undefined
        ? 'The train is at ' + stop + '.'
        : seat === -1
          ? 'You’re in the cab at ' + stop + '.'
          : seat !== undefined
            ? 'You’re in a coach at ' + stop + '.'
            : s.hired && !s.driver
              ? 'The driver is boarding at ' + stop + '.'
              : 'Board a family, take the cab and signal departure.';
    this.takings.textContent = s.tickets + ' paying · ' + carrying + ' riding · $' + s.till + ' in the till';
    const docked = !s.start && (platform || seat !== undefined);
    const enabled: Record<RailAction, boolean> = {
      drive: seat === undefined && !s.driver,
      ride: seat === undefined && carrying + s.tickets < 8,
      tickets: s.tickets < Math.min(4, 8 - carrying),
      depart: !!s.driver || (s.hired && (s.tickets > 0 || carrying > 0)),
      leave: seat !== undefined,
      hire: !s.hired && s.till >= RAIL.hire,
      extend: !s.extended && s.till >= RAIL.upgrade,
      collect: s.till > 0,
    };
    for (const [a, b] of this.actions) {
      b.hidden =
        a === 'leave'
          ? seat === undefined
          : a === 'drive' || a === 'ride'
            ? seat !== undefined
            : a === 'hire'
              ? s.hired
              : a === 'extend'
                ? s.extended
                : false;
      b.disabled = !enabled[a] || !docked;
      if (a === 'collect') b.textContent = 'Collect fares · $' + s.till;
    }
  }
}

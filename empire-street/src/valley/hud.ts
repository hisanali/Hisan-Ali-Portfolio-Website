// The game's interface over the valley: the same till, goals, upgrades and staff, with this city's
// own map, directions, bicycle and car.

import { HudCore } from '../ui/hud-core';
import { ICON } from '../ui/icons';
import { portraitUrl } from '../online/looks';
import { cast } from '../online/avatar';
import { ART, HILLS } from './art';
import type { Shops } from './shops';
import type { Valley } from './valley';
import { DISTRICTS, RAILS } from './plan';

/** Which page of a sheet each part belongs on: the tab's name, its picture and how the headings begin. */
const PAGES: Partial<Record<string, [name: string, icon: string, starts: string[]][]>> = {
  settings: [['You', 'person', ['Character']], ['Camera', 'camera', ['Camera', 'Rear', 'Zoom', 'Graphics']], ['Driving', 'wheel', ['Bicycle', 'Car']], ['Sound', 'music', ['Sound']], ['Game', 'settings', ['Game', 'Map']]],
  missions: [['Today', 'calendar', ['Daily']], ['Week', 'trophy', ['Weekly']], ['Missions', 'missions', ['Missions']], ['You', 'person', ['Your empire']], ['Awards', 'medal', ['Achievements']]],
};

export class ValleyHud extends HudCore<Shops> {
  private menu!: HTMLButtonElement; private side!: HTMLElement; private veil = document.createElement('div');
  constructor(shops: Shops, parent: HTMLElement, private valley: Valley) {
    super(shops, parent);
    const hud = this.root.querySelector<HTMLElement>('.hud')!, side = this.side = hud.querySelector<HTMLElement>('.side')!, { room } = shops, city = !!room?.city;
    hud.classList.add('in-valley'); hud.classList.toggle('visiting', city);
    // One button opens the menu, whatever the size of the screen.
    const menu = this.menu = document.createElement('button');
    menu.type = 'button'; menu.className = 'vl-round vl-menu'; menu.setAttribute('aria-label', 'Menu'); menu.setAttribute('aria-expanded', 'false');
    menu.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 7h15M4.500 12h15M4.500 17h15"/></svg><i hidden></i>';
    menu.onclick = () => { this.game.audio.unlock(); this.game.audio.tap(); this.spread(true); };
    document.querySelector('.vl-corner')!.append(menu);
    this.veil.className = 'menu-veil'; this.veil.hidden = true; this.veil.onpointerdown = e => { e.preventDefault(); this.spread(false); }; hud.insertBefore(this.veil, side);
    if (city) { side.querySelectorAll('[data-open="missions"], [data-open="upgrades"], [data-open="staff"]').forEach(b => b.remove()); side.classList.add('few'); }
    document.documentElement.style.setProperty('--hills', HILLS);
    const head = document.createElement('div'); head.className = 'menu-head'; head.innerHTML = '<i class="face"><img alt=""></i><div><strong></strong><span></span></div><button type="button" aria-label="Close menu">✕</button>'; side.prepend(head);
    const line = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const tile = (act: string, icon: string, name: string, cls = '') => side.insertAdjacentHTML('beforeend', `<button class="side-btn ${cls}" type="button" data-go="${act}">${icon}<em>${name}</em></button>`);
    // The way about comes first, in pictures; what is needed less often is smaller below it.
    if (!city) { tile('home', ART.home, 'Home', 'pic'); side.querySelector('[data-open="rides"]')!.after(side.lastElementChild!); }
    for (const [key, art] of [['map', ART.map], ['rides', ART.ride]] as const) { const b = side.querySelector(`[data-open="${key}"]`)!; b.classList.add('pic'); b.querySelector('svg')!.outerHTML = art; }
    const people = line('<circle cx="8.500" cy="8" r="3.200"/><path d="M2.500 19.500c0-4 2.500-6 6-6s6 2 6 6M15.500 5.200a3.200 3.200 0 0 1 0 5.800M17.500 14c2.500.6 4 2.400 4 5.500"/>');
    tile('friends', people, room ? 'People' : 'Friends');
    if (room) { tile('chat', line('<path d="M4 5.500h16v10.500H11l-4.500 3.600V16H4zM8 9.300h8M8 12.300h5"/>'), 'Chat'); side.classList.add('talk'); }
    tile('leave', line('<path d="M14 4H5.500v16H14M10 12h10.500M17 8l4 4-4 4"/>'), city ? 'Leave the city' : room ? 'Leave the room' : 'Back to the start', 'wide');
    // Every sheet leads back to the menu.
    const back = document.createElement('button'); back.type = 'button'; back.className = 'sheet-back'; back.setAttribute('aria-label', 'Back to the menu'); back.innerHTML = line('<path d="M15 5l-7 7 7 7"/>');
    back.onclick = () => { this.game.audio.tap(); this.closeSheet(); this.spread(true); }; this.sheet.querySelector('.sheet-head')!.prepend(back);
    side.addEventListener('click', e => {
      const b = (e.target as Element).closest<HTMLElement>('button'); if (!b) return;
      this.spread(false); const go = b.dataset.go;
      if (go === 'home') this.valley.goHome();
      else if (go === 'friends') { if (room) room.details(); else this.act('friends', ''); }
      else if (go === 'chat') document.querySelector<HTMLElement>('.chat-open')?.click();
      else if (go === 'leave') { if (room) room.leave(); else { this.game.persist(); location.href = location.pathname; } }
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && this.spreading) { e.stopImmediatePropagation(); this.spread(false); } }, true);
    this.updateBadges(); if (!city) this.welcome();
  }
  get spreading() { return this.side.classList.contains('open'); }
  private spread(on: boolean) {
    if (on) this.greet();
    this.side.classList.toggle('open', on); this.veil.hidden = !on; this.menu.setAttribute('aria-expanded', String(on));
    this.game.input.enabled = !on && !this.busy; if (on) { this.game.input.release(); this.side.querySelector<HTMLElement>('.side-btn')!.focus({ preventScroll: true }); }
  }
  /** The top of the menu: you, and where you are at what time. */
  private greet() {
    const { player: p } = this.game, now = document.querySelector('.vl-place'), slot = cast.findIndex(({ look }) => look.kit ? !!p.look.kit : !p.look.kit && look.portrait === p.look.portrait && look.shirt === p.look.shirt);
    const img = this.side.querySelector<HTMLImageElement>('.menu-head img')!, src = portraitUrl(Math.max(0, slot)); if (img.getAttribute('src') !== src) img.src = src;
    this.side.querySelector('.menu-head strong')!.textContent = now?.querySelector('strong')?.textContent || 'Empire Street';
    this.side.querySelector('.menu-head span')!.textContent = now?.querySelector('span')?.textContent || '';
  }
  private page: Record<string, string> = {};
  /** A long sheet becomes a few short pages, each behind its own tab. */
  protected override render(news = false) {
    super.render(news); if (!this.open) return;
    const pages = PAGES[this.open], body = this.sheetBody; if (!pages || body.querySelector('.pages')) return;
    body.querySelector('.sheet-jumps')?.remove();
    const all = document.createElement('div'), nav = document.createElement('nav'), rooms = pages.map(() => document.createElement('div')); all.className = 'pages'; nav.className = 'page-tabs'; nav.setAttribute('role', 'tablist');
    let at = 0;
    for (const el of [...body.children]) {
      if (el.matches('.section, .tabs[data-shops]')) { const text = el.textContent!.trim(), hit = pages.findIndex(([, , starts]) => starts.some(s => text.startsWith(s))); at = hit < 0 ? pages.length - 1 : hit; }
      rooms[at].append(el);
    }
    const kind = this.open, turn = (i: number) => { this.page[kind] = pages[i][0]; rooms.forEach((r, k) => { r.hidden = k !== i; nav.children[k].setAttribute('aria-selected', String(k === i)); }); };
    pages.forEach(([name, icon], i) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.page = name; b.innerHTML = `${ICON[icon] ?? ''}<span>${name}</span>`; if (rooms[i].querySelector('.claim:not(:disabled)')) b.classList.add('due');
      b.onclick = () => { this.game.audio.tap(); turn(i); body.scrollTop = 0; }; nav.append(b); rooms[i].className = 'page'; rooms[i].setAttribute('role', 'tabpanel'); rooms[i].setAttribute('aria-label', name);
    });
    const top = body.scrollTop; all.append(nav, ...rooms); body.append(all); turn(Math.max(0, pages.findIndex(([name]) => name === this.page[kind]))); body.scrollTop = top;
  }
  protected override updateBadges() {
    super.updateBadges(); if (this.game.visiting) this.badge.map.hidden = true;
    if (this.menu) this.menu.querySelector('i')!.hidden = this.game.visiting || !this.side.querySelector('.dot:not([hidden])');
  }
  /** One place for everything the city says. Before that place exists, the old one does. */
  override toast(text: string, kind = '') { if (this.valley) this.valley.tell(text, kind); else super.toast(text, kind); }
  get busy() { return !!this.open || !!this.modal && !this.modal.hidden; }
  close() { this.closeSheet(); }

  protected key(k: string) {
    const v = this.valley;
    if (k === 'm') v.showMap(true);
    else if (k === 'f' || k === 'e') v.useVehicle();
    else if (k === 'b') v.toggleBike();
    else if (k === 'n') v.horn();
    else if (k === 'k') v.room?.voice?.press();
    else if ((k === '-' || k === '=' || k === '+') && (v.atWheel || v.player.cycling)) v.gear(k === '-' ? -1 : 1);
    else return false;
    return true;
  }
  protected rides() {
    const v = this.valley, p = this.game.player, far = Math.round(Math.hypot(v.ownCar.x - p.x, v.ownCar.z - p.z) / 5) * 5, wheel = !!p.carSeat;
    const card = (art: string, name: string, note: string, act: string, on: boolean) => `<button class="way ${on ? 'on' : ''}" ${act} aria-pressed="${on}">${art}<b>${name}</b><span>${note}</span></button>`;
    const trip = (art: string, name: string, note: string, act: string) => `<button class="trip" data-act="${act}">${art}<span><b>${name}</b><small>${note}</small></span><i aria-hidden="true">›</i></button>`;
    return `<div class="ways">
        ${card(ART.walk, 'Walk', !wheel && !p.bikeSelected ? 'You are on foot' : 'Go on foot', 'data-act="transport" data-id="walk"', !wheel && !p.bikeSelected)}
        ${card(ART.bicycle, 'Bicycle', p.bikeSelected && !wheel ? 'You are riding' : 'Always with you', 'data-act="transport" data-id="bicycle"', p.bikeSelected && !wheel)}
        ${card(ART.ride, 'Your car', wheel ? 'Get out' : v.nearCar ? 'Beside you: drive' : `${far} m away: bring it`, 'data-act="car"', wheel)}
      </div>
      <p class="hint">${ICON.key ?? ICON.go}<span>Every parked car, van and bicycle in the city can be driven. Walk up to one and press <b>Drive</b>.</span></p>
      <div class="section">Let somebody else drive</div>
      <div class="trips">${trip(ART.bus, 'Bus', 'The nearest stop', 'tobus')}${trip(ART.train, 'Train', 'Through the mountain', 'totrain')}${trip(ART.plane, 'Plane', 'From the airport', 'toplane')}</div>`;
  }
  protected places() {
    const home = this.game.home, n = home.progress();
    return `<div class="row"><div class="row-main"><div class="row-title">${home.has('plot') ? 'Your home' : 'A plot for your home'}</div>
        <div class="row-sub">${home.has('plot') ? `Park Road · ${n.built} of ${n.total} built · all income +${n.comfort}%` : 'For sale on Park Road, across from Central Park'}</div></div>
        <button class="buy" data-act="home">Show me the way</button></div>
      <button class="buy big" data-act="citymap">${ICON.map} Open the city map</button>
      <div class="note">Tap the arrow beside a business and directions will show you the way there.</div>`;
  }
  protected chart() { /* the city map is its own screen here */ }
  protected saving() {
    const mini = this.valley.mini.on, { room } = this.game;
    const small = `<div class="section">Map</div><div class="row"><div class="row-ico">${ICON.map}</div><div class="row-main"><div class="row-title">Small map</div><div class="row-sub">In the corner while you are out and about</div></div>
        <button class="switch ${mini ? 'on' : ''}" data-act="minimap" role="switch" aria-label="Small map" aria-checked="${mini}"><i></i></button></div>`;
    if (room?.city) return `${small}<div class="section">This city</div><div class="note">${room.code.startsWith('public') ? 'Anybody can walk in here.' : `Only people with the code ${room.code} can come in.`} Nothing you do here changes the games you play alone or with friends.</div>
      <div class="row"><div class="row-main"><div class="row-title">Leave the city</div><div class="row-sub">Back to the start</div></div><button class="buy" data-act="leave">Leave</button></div>`;
    if (room) return `${small}<div class="section">Your room</div><div class="note">Room ${room.code} keeps the city's shops and everyone's progress. ${room.host ? 'Your game is running the shops. If you leave, a friend\'s game takes over.' : 'A friend\'s game is running the shops.'} The city you play alone stays as it was.</div>
      <div class="row"><div class="row-main"><div class="row-title">Room ${room.code}</div><div class="row-sub">Come back with the same code</div></div><button class="buy" data-act="leave">Leave room</button></div>`;
    return `${small}<div class="section">Friends</div><div class="row"><div class="row-main"><div class="row-title">Play with friends</div><div class="row-sub">Open a room, or join one with its code</div></div><button class="buy" data-act="friends">Play online</button></div>
      <div class="section">Saving</div><div class="note">Your game is kept in this browser as you play, apart from your Maple Street game and any online room.</div>
      <div class="row"><div class="row-main"><div class="row-title">Your Maple Street game</div><div class="row-sub">Everything is as you left it</div></div><button class="buy" data-act="classic">Open</button></div>
      <div class="row"><div class="row-main"><div class="row-title">Start this city again</div></div><button class="buy danger" data-act="reset">${this.confirmReset ? 'Tap again to erase' : 'Reset'}</button></div>`;
  }
  protected override act(action: string, id: string) {
    const v = this.valley, p = this.game.player;
    if (action === 'classic') location.href = location.pathname + '?world=street';
    else if (action === 'friends') { this.game.persist(); location.href = location.pathname + '?world=valley&online'; }
    else if (action === 'leave') this.game.room?.leave();
    else if (action === 'minimap') { v.mini.toggle(); this.render(); }
    else if (action === 'transport') { this.closeSheet(); if ((id === 'bicycle') !== p.bikeSelected || p.carSeat) v.toggleBike(); }
    else if (action === 'car') { this.closeSheet(); v.useVehicle(true); }
    else if (action === 'tobus' || action === 'totrain' || action === 'toplane') {
      const near = (list: { x: number; z: number; name: string }[]) => list.reduce((a, b) => Math.hypot(b.x - p.x, b.z - p.z) < Math.hypot(a.x - p.x, a.z - p.z) ? b : a);
      const to = near(action === 'tobus' ? v.markers().filter(m => m.kind === 'stop').map(m => ({ x: m.x, z: m.z, name: `the ${m.label} bus stop` })) : action === 'totrain' ? RAILS.map(r => ({ x: r.x, z: r.buffers + 4, name: r.name })) : DISTRICTS.filter(d => d.id === 'airport'));
      this.closeSheet(); v.go(to.x, to.z, to.name);
    }
    else if (action === 'home') { this.closeSheet(); v.goHome(); }
    else if (action === 'citymap') { this.closeSheet(); v.showMap(true); }
    else if (action === 'travel') {
      const site = this.game.site(id);
      if (!site) return;
      this.closeSheet();
      const d = site.doorFront();
      v.go(d.x, d.z, site.def.name);
    }
  }
}

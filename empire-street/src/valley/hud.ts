// The game's interface over the valley: the same till, goals, upgrades and staff, with this city's
// own map, directions, bicycle and car.

import { HudCore } from '../ui/hud-core';
import { ICON } from '../ui/icons';
import type { Shops } from './shops';
import type { Valley } from './valley';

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
    const head = document.createElement('div'); head.className = 'menu-head'; head.innerHTML = '<img src="' + import.meta.env.BASE_URL + 'title/logo.svg" alt="Empire Street"><button type="button" aria-label="Close menu">✕</button>'; side.prepend(head);
    const tile = (act: string, icon: string, name: string, wide = false) => side.insertAdjacentHTML('beforeend', `<button class="side-btn ${wide ? 'wide' : ''}" type="button" data-go="${act}">${icon}<em>${name}</em></button>`);
    const line = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    if (!city) tile('home', line('<path d="M4 11.500 12 5l8 6.500V20h-5.500v-5h-5v5H4z"/>'), 'Home');
    tile('friends', line('<circle cx="8.500" cy="8" r="3.200"/><path d="M2.500 19.500c0-4 2.500-6 6-6s6 2 6 6M15.500 5.200a3.200 3.200 0 0 1 0 5.800M17.500 14c2.500.6 4 2.400 4 5.500"/>'), room ? 'People' : 'Play with friends', !room || !city);
    tile('leave', line('<path d="M14 4H5.500v16H14M10 12h10.500M17 8l4 4-4 4"/>'), city ? 'Leave the city' : room ? 'Leave the room' : 'Back to the start', true);
    side.addEventListener('click', e => {
      const b = (e.target as Element).closest<HTMLElement>('button'); if (!b) return;
      this.spread(false); const go = b.dataset.go;
      if (go === 'home') this.valley.goHome();
      else if (go === 'friends') { if (room) room.details(); else this.act('friends', ''); }
      else if (go === 'leave') { if (room) room.leave(); else { this.game.persist(); location.href = location.pathname; } }
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && this.spreading) { e.stopImmediatePropagation(); this.spread(false); } }, true);
    this.updateBadges(); if (!city) this.welcome();
  }
  get spreading() { return this.side.classList.contains('open'); }
  private spread(on: boolean) {
    this.side.classList.toggle('open', on); this.veil.hidden = !on; this.menu.setAttribute('aria-expanded', String(on));
    this.game.input.enabled = !on && !this.busy; if (on) { this.game.input.release(); this.side.querySelector<HTMLElement>('.side-btn')!.focus({ preventScroll: true }); }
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
    else if ((k === '-' || k === '=' || k === '+') && (v.atWheel || v.player.cycling)) v.gear(k === '-' ? -1 : 1);
    else return false;
    return true;
  }
  protected rides() {
    const v = this.valley, p = this.game.player, tab = (id: string, name: string, on: boolean) => `<button class="tab ${on ? 'on' : ''}" data-act="transport" data-id="${id}" aria-pressed="${on}">${name}</button>`;
    const far = Math.hypot(v.ownCar.x - p.x, v.ownCar.z - p.z);
    return `<div class="section">Travel mode</div><div class="tabs views">${tab('walk', 'Walk', !p.bikeSelected && !p.carSeat)}${tab('bicycle', 'Bicycle', p.bikeSelected)}</div>
      <div class="section">Your car</div>
      <div class="row"><div class="row-main"><div class="row-title">${p.carSeat ? 'You are driving' : v.nearCar ? 'Parked beside you' : `Parked ${Math.round(far / 5) * 5} m away`}</div>
        <div class="row-sub">${p.carSeat ? 'Slow down to get out.' : 'Walk up to it and press F, or have it brought to the nearest kerb.'}</div></div>
        <button class="buy" data-act="car">${p.carSeat ? 'Get out' : v.nearCar ? 'Drive' : 'Bring it here'}</button></div>`;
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

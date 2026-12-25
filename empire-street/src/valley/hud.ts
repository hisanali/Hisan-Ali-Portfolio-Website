// The game's interface over the valley: the same till, goals, upgrades and staff, with this city's
// own map, directions, bicycle and car.

import { HudCore } from '../ui/hud-core';
import { ICON } from '../ui/icons';
import type { Shops } from './shops';
import type { Valley } from './valley';

export class ValleyHud extends HudCore<Shops> {
  constructor(shops: Shops, parent: HTMLElement, private valley: Valley) {
    super(shops, parent);
    const hud = this.root.querySelector<HTMLElement>('.hud')!, side = hud.querySelector<HTMLElement>('.side')!, more = document.createElement('button');
    hud.classList.add('in-valley');
    // On a phone the menu keeps to what is used all the time; the rest waits behind "More".
    more.type = 'button'; more.className = 'side-btn side-more'; more.setAttribute('aria-label', 'More'); more.setAttribute('aria-expanded', 'false');
    more.innerHTML = '<svg width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2.1"/><circle cx="12" cy="12" r="2.1"/><circle cx="19" cy="12" r="2.1"/></svg><em>More</em><i class="dot"></i>';
    const spread = (on: boolean) => { side.classList.toggle('all', on); more.setAttribute('aria-expanded', String(on)); more.querySelector('em')!.textContent = on ? 'Less' : 'More'; };
    more.onclick = () => spread(!side.classList.contains('all'));
    side.append(more);
    side.addEventListener('click', e => { if ((e.target as Element).closest('[data-open]')) spread(false); });
    this.welcome();
  }
  get busy() { return !!this.open || !!this.modal && !this.modal.hidden; }
  close() { this.closeSheet(); }

  protected key(k: string) {
    const v = this.valley;
    if (k === 'm') v.showMap(true);
    else if (k === 'f' || k === 'e') v.useVehicle();
    else if (k === 'b') v.toggleBike();
    else if (k === 'n') v.horn();
    else return false;
    return true;
  }
  protected rides() {
    const v = this.valley, p = this.game.player, tab = (id: string, name: string, on: boolean) => `<button class="tab ${on ? 'on' : ''}" data-act="transport" data-id="${id}" aria-pressed="${on}">${name}</button>`;
    const far = Math.hypot(v.car.x - p.x, v.car.z - p.z);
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
      <div class="note">Tap the arrow beside a business and signs on the road will show you the way there.</div>`;
  }
  protected chart() { /* the city map is its own screen here */ }
  protected saving() {
    const mini = this.valley.mini.on, { room } = this.game;
    const small = `<div class="section">Map</div><div class="row"><div class="row-ico">${ICON.map}</div><div class="row-main"><div class="row-title">Small map</div><div class="row-sub">In the corner while you are out and about</div></div>
        <button class="switch ${mini ? 'on' : ''}" data-act="minimap" role="switch" aria-label="Small map" aria-checked="${mini}"><i></i></button></div>`;
    if (room) return `${small}<div class="section">Your room</div><div class="note">Room ${room.code} keeps the city's shops and everyone's progress. ${room.host ? 'Your game is running the shops. If you leave, a friend\'s game takes over.' : 'A friend\'s game is running the shops.'} The city you play alone stays as it was.</div>
      <div class="row"><div class="row-main"><div class="row-title">Room ${room.code}</div><div class="row-sub">Come back with the same code</div></div><button class="buy" data-act="leave">Leave room</button></div>`;
    return `${small}<div class="section">Friends</div><div class="row"><div class="row-main"><div class="row-title">Play with friends</div><div class="row-sub">Open a room, or join one with its code</div></div><button class="buy" data-act="friends">Play online</button></div>
      <div class="section">Saving</div><div class="note">This is an early preview of the new city. It saves in this browser only, apart from your Maple Street game and any online room.</div>
      <div class="row"><div class="row-main"><div class="row-title">Your Maple Street game</div><div class="row-sub">Everything is as you left it</div></div><button class="buy" data-act="classic">Go back</button></div>
      <div class="row"><div class="row-main"><div class="row-title">Start this city again</div></div><button class="buy danger" data-act="reset">${this.confirmReset ? 'Tap again to erase' : 'Reset'}</button></div>`;
  }
  protected override act(action: string, id: string) {
    const v = this.valley, p = this.game.player;
    if (action === 'classic') location.href = './';
    else if (action === 'friends') { this.game.persist(); location.href = './?world=valley&online'; }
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

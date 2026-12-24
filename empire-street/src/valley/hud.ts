// The game's interface over the valley: the same till, goals, upgrades and staff, with this city's
// own map, directions, bicycle and car.

import { HudCore } from '../ui/hud-core';
import { ICON } from '../ui/icons';
import type { Shops } from './shops';
import type { Valley } from './valley';

export class ValleyHud extends HudCore<Shops> {
  constructor(shops: Shops, parent: HTMLElement, private valley: Valley) {
    super(shops, parent);
    this.root.querySelector('.hud')!.classList.add('in-valley');
    this.welcome();
  }
  get busy() { return !!this.open || !!this.modal && !this.modal.hidden; }
  close() { this.closeSheet(); }

  protected key(k: string) {
    const v = this.valley;
    if (k === 'm') v.showMap(true);
    else if (k === 'f' || k === 'e') v.useVehicle();
    else if (k === 'b') v.toggleBike();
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
    return `<div class="section">Saving</div><div class="note">This is an early preview of the new city. It saves in this browser only, apart from your Maple Street game and any online room.</div>
      <div class="row"><div class="row-main"><div class="row-title">Your Maple Street game</div><div class="row-sub">Everything is as you left it</div></div><button class="buy" data-act="classic">Go back</button></div>
      <div class="row"><div class="row-main"><div class="row-title">Start this city again</div></div><button class="buy danger" data-act="reset">${this.confirmReset ? 'Tap again to erase' : 'Reset'}</button></div>`;
  }
  protected override act(action: string, id: string) {
    const v = this.valley, p = this.game.player;
    if (action === 'classic') location.href = './';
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

// The interface over the original street: its places, vehicles, home and saved games.

import { eastPlaces } from '../config/east';
import { interiors } from './interiors';
import { streetMap, type AtlasState } from './street-map';
import { BUSINESSES } from '../config/businesses';
import { HOME_PIECES } from '../config/home';
import { VERSION } from '../config/version';
import { formatCash } from '../config/economy';
import type { Game } from '../core/game';
import type { SaveData } from '../core/state';
import { esc, HudCore } from './hud-core';
import { ICON } from './icons';

export class Hud extends HudCore<Game> {
  private atlas: AtlasState = {};
  private carRows = ''; private carBox?: HTMLElement;
  private catalogueOpen = false;
  private roomDesign = 'living';
  /** Recovery code section of the settings sheet. */
  private recovery = { code: '', note: '', paste: '', error: '', found: '', gift: '', busy: false };

  constructor(game: Game, parent: HTMLElement) {
    super(game, parent);
    this.sheetBody.addEventListener('submit', event => {
      const form=event.target;
      if (!(form instanceof HTMLFormElement) || !form.matches('[data-cash-code]')) return;
      event.preventDefault();
      const input=form.querySelector('input')!;
      const status=form.querySelector('output')!;
      const amount=this.game.redeemTestCode(input.value);
      status.className='row-sub '+(amount?'good':'bad');
      status.textContent=amount ? 'Code applied.' : 'Check the code and try again.';
      if(amount){
        input.value='';
        input.blur();
        form.querySelector('button')!.disabled=true;
      } else input.select();
    });
    this.sheetBody.addEventListener('input', (e) => {
      const box = e.target as HTMLTextAreaElement;
      if (box.matches?.('[data-cash-code] input')) {
        const form=box.closest('form')!;
        form.querySelector('output')!.textContent='';
        form.querySelector('button')!.disabled=!box.value.trim();
        return;
      }
      if (!box.matches?.('textarea[data-paste]')) return;
      const stale = this.recovery.found || this.recovery.error || this.recovery.gift;
      this.recovery.paste = box.value;
      this.recovery.found = '';
      this.recovery.error = '';
      this.recovery.gift = '';
      if (stale) { this.render(); this.sheetBody.querySelector<HTMLTextAreaElement>('textarea[data-paste]')?.focus(); }
    });
    if (game.cloud) {
      let failing = false;
      game.cloud.onChange = () => {
        const cloud = game.cloud!;
        // Only the saving lines are redrawn, so a code being typed below them is left alone.
        const line = this.sheetBody.querySelector('[data-cloud]');
        if (line && this.open === 'settings') line.outerHTML = this.cloudRow();
        if (cloud.state === 'conflict') this.showChoice();
        if (cloud.failing && !failing) this.toast('Could not save to your account just now. The game will keep trying.', 'red');
        failing = cloud.failing;
      };
    }
    if (game.cloud?.state === 'conflict') this.showChoice();
    else this.welcome();
  }

  protected key(k: string) {
    const g = this.game;
    g.homeCars.dashboard.key(k);
    if (k !== 'e' && k !== 'f') return false;
    g.homeCars.useVehicle(k === 'f');
    return true;
  }
  protected override goalHidden() { const g = this.game; return g.stage.kitPreview || g.flight.away || g.player.onShopFloor || g.player.x < -58; }
  protected override opening() {
    this.atlas = {};
    this.catalogueOpen = this.game.home.inside() || this.game.activeSite.def.id === 'furniture';
    this.recovery = { code: '', note: '', paste: '', error: '', found: '', gift: '', busy: false };
  }
  protected override catalogue() {
    const g = this.game;
    let html = '';
      if(g.home.has('ground') || this.upgradeScope==='furniture'){
        html+='<button class="interior-toggle" data-act="catalogue" aria-expanded="'+this.catalogueOpen+'">'+ICON.home+' Home interiors <span>'+(this.catalogueOpen?'Hide':'Browse')+'</span></button>';
        if(this.catalogueOpen)html+=interiors(g.save,this.roomDesign);
      }
    return html;
  }
  protected rides() {
    const g = this.game;
    let html = '';
      html += `<div class="section">Travel mode</div><div class="tabs views">
        <button class="tab ${g.player.bikeSelected ? '' : 'on'}" data-act="transport" data-id="walk" aria-pressed="${!g.player.bikeSelected}">Walk</button>
        <button class="tab ${g.player.bikeSelected ? 'on' : ''}" data-act="transport" data-id="bicycle" aria-pressed="${g.player.bikeSelected}">Bicycle</button></div>
        ${g.player.bikeSelected ? '<div class="note">Steer onto the road or follow the marked cycle lane. Release to coast. You walk indoors.</div>' : ''}`;

      html += `<div class="section">Parking</div><div data-parked-cars><div class="note">Walk up to a vehicle and tap its prompt or press F to get in.</div></div>`;
    return html;
  }
  protected places() {
    const g = this.game;
    let html = '';
      html += `<div class="section">West of town</div><div class="west-trips">
        <button data-act="travel" data-id="sunset-wheel"><span>Sunset Wheel</span><small>Ride together ↗︎</small></button>
        <button data-act="travel" data-id="falls-express"><span>Falls Express</span><small>Cable car &amp; suspension bridge ↗︎</small></button><button data-act="travel" data-id="bell-vale"><span>Bell Vale</span><small>Mountain village &amp; clock square ↗︎</small></button><button data-act="travel" data-id="ember-ridge"><span>Ember Ridge</span><small>Cabins &amp; campfire ↗︎</small></button><button data-act="travel" data-id="cloud-peak"><span>Cloud Peak</span><small>Sky café &amp; city overlook ↗︎</small></button><button data-act="travel" data-id="sunset-valley"><span>Sunset Valley</span><small>Return road ↗︎</small></button><button data-act="travel" data-id="cedar-pass"><span>Cedar Pass</span><small>Forest switchbacks ↗︎</small></button><button data-act="travel" data-id="twin-falls"><span>Twin Falls</span><small>Waterfall deck ↗︎</small></button><button data-act="travel" data-id="fir-lake"><span>Fir Lake</span><small>Alpine shore ↗︎</small></button><button data-act="travel" data-id="pine-ridge"><span>Pine Ridge</span><small>Lake lookout ↗︎</small></button>
      </div><div class="section">East Bay</div><div class="west-trips">${Object.entries(eastPlaces).map(([id,p])=>`<button data-act="travel" data-id="${id}"><span>${p.name}</span></button>`).join('')}</div>`;
      if (g.railway.available) {
        html += `<div class="row"><div class="row-main"><div class="row-title">Garden Railway</div>
          <div class="row-sub">Steam train and ticket office opposite Polar Scoop.</div></div>
          <button class="buy go" data-act="travel" data-id="garden-railway" aria-label="Visit Garden Railway">${ICON.go}</button></div>`;
      }
      if (g.glassworks.available) {
        html += `<div class="row"><div class="row-main"><div class="row-title">Ember Glassworks</div>
          <div class="row-sub">${g.glassworks.salesAvailable?'Blow a vase at the bench. Sell it at the wrapping counter on the right.':'Blow and colour glass in the garden opposite Turbo Fuel.'}</div></div>
          <button class="buy go" data-act="travel" data-id="ember-glassworks" aria-label="Visit Ember Glassworks">${ICON.go}</button></div>`;
      }
      if (g.kites.available) {
        html += `<div class="row"><div class="row-main"><div class="row-title">Windward Kite Meadow</div>
          <div class="row-sub">Opposite Thread &amp; Co. Pick a reel at either end of the cart.</div></div>
          <button class="buy go" data-act="travel" data-id="windward-kites" aria-label="Visit Windward Kite Meadow">${ICON.go}</button></div>`;
      }
      if (g.boating.available) {
        html += `<div class="row"><div class="row-main"><div class="row-title">Lily Landing</div>
          <div class="row-sub">Row together on the pond opposite Volt House.</div></div>
          <button class="buy go" data-act="travel" data-id="lily-landing" aria-label="Visit Lily Landing">${ICON.go}</button></div>`;
      }
      if (g.studio.available) {
        html += `<div class="row"><div class="row-main"><div class="row-title">Sunprint Studio</div>
          <div class="row-sub">Pose for a garden postcard opposite Starlight Cinema.</div></div>
          <button class="buy go" data-act="travel" data-id="sunprint-studio" aria-label="Visit Sunprint Studio">${ICON.go}</button></div>`;
      }
      html+=`<div class="row"><div class="row-main"><div class="row-title">Terminal 2</div><div class="row-sub">Free scheduled flights to Singapore, Malé and Dubai</div></div>
        <button class="buy go" data-act="travel" data-id="terminal-two">${ICON.go}</button></div>
        <div class="row"><div class="row-main"><div class="row-title">Southside Football</div><div class="row-sub">Dribble into the goal on the court</div></div>
        <button class="buy go" data-act="travel" data-id="south-court">${ICON.go}</button></div>`;
      if (g.airport.available) {
        html += `<div class="row"><div class="row-main"><div class="row-title">Airport Security</div>
          <div class="row-sub">Walk through the visitor checkpoint beside Skyline International.</div></div>
          <button class="buy go" data-act="travel" data-id="airport-security" aria-label="Visit Airport Security">${ICON.go}</button></div>
          <div class="row"><div class="row-main"><div class="row-title">Airport Viewing Terrace</div>
          <div class="row-sub">Follow the path beside Skyline International to watch planes together.</div></div>
          <button class="buy go" data-act="travel" data-id="airport-terrace" aria-label="Visit Airport Viewing Terrace">${ICON.go}</button></div>`;
      }
      {
        // the player's home, at the west end of the street
        const hp = g.home.progress();
        const owned = g.home.has('plot');
        const next = HOME_PIECES.find((p) => !g.home.has(p.id) && p.after.every((a) => g.home.has(a)));
        const sub = owned
          ? `${hp.built} of ${hp.total} built · home comfort: all income +${hp.comfort}%${g.home.offlineHours() ? ` · offline earnings ${g.offlineCapHours()} h` : ''}`
          : 'A plot for sale at the west end of the street';
        html += `<div class="section split"><span>Your home</span><span>${owned ? `+${hp.comfort}% / +${hp.max}%` : 'For sale'}</span></div>
          <div class="row tall"><div class="row-ico">${ICON.home}</div>
            <div class="row-main"><div class="row-title">${owned ? 'Home' : 'Home Plot'}</div><div class="row-sub">${sub}</div>
            ${next ? `<span class="status idle">Next: ${esc(next.name)} · ${formatCash(next.cost)}</span>` : `<span class="status live">Every room is built</span>`}</div>
            <button class="buy go" data-act="travel" data-id="home">${ICON.go}</button></div>`;
      }
    return html;
  }
  protected override nearby(district: string) {
    const g = this.game;
    let html = '';
        if (district === 'beach') html += `<div class="row"><div class="row-main"><div class="row-title">Beach entrance</div>
          <div class="row-sub">Park by the sand or walk to the seaside benches.</div></div>
          <button class="buy go" data-act="travel" data-id="beach-lane" aria-label="Visit beach entrance">${ICON.go}</button></div>`;
        if (district==='beach' && g.picnic.available) {
          const shore = g.player.picnicBag || g.picnic.served;
          html += `<div class="row"><div class="row-main"><div class="row-title">Picnic for two</div>
            <div class="row-sub">${g.picnic.served?'The blanket is set by the west beach entrance.':g.player.picnicBag?'Take your bag to the blanket by the west beach entrance.':'Pick up a bag outside Golden Crumb bakery.'}</div></div>
            <button class="buy go" data-act="travel" data-id="picnic-${shore?'blanket':'pickup'}" aria-label="Visit picnic ${shore?'blanket':'pickup'}">${ICON.go}</button></div>`;
        }
    return html;
  }
  protected saving() {
    const g = this.game;
    let html = '';
      if (g.room) {
        html += '<div class="section">Saving</div><div class="note">Your shared street is saved to room <b>'+g.room.code+'</b>. Enter this code to return.</div>';
        if (g.room.host) html += '<div class="section">Recovery code</div>' + `<form class="card recovery" data-cash-code>
          <div class="cash-entry">
            <input aria-label="Recovery code" placeholder="Enter code" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
            <button type="submit" class="buy" disabled>Apply</button>
          </div>
          <output class="row-sub" aria-live="polite"></output>
        </form>`;
      } else {
        const rec = this.recovery;
        html += `<div class="note">Add the game to your home screen from the browser menu to play full screen and offline.</div>
          <div class="section">Saving</div>
          ${this.cloudRow()}
          <div class="row"><div class="row-main"><div class="row-title">Play with friends</div></div><button class="buy" data-act="online">Play online</button></div>
          <div class="section">Recovery code</div>
          <div class="card recovery">
            <div class="card-title">${ICON.key} Back up your progress</div>
            <p class="row-sub">A recovery code holds everything you have built up to the moment you make it. Keep it somewhere safe, such as your notes or an email to yourself, and make a new one now and then.</p>
            ${rec.code ? `<textarea class="code" data-code readonly rows="4" aria-label="Your recovery code">${esc(rec.code)}</textarea>
              <p class="row-sub good" data-code-note>${esc(rec.note)}</p>
              <button class="buy big" data-act="copycode">Copy code</button>`
            : `<button class="buy big" data-act="code" ${rec.busy ? 'disabled' : ''}>Get my recovery code</button>`}
          </div>
          <div class="card recovery">
            <div class="card-title">${ICON.go} Restore progress</div>
            <p class="row-sub">Lost your progress, or moving to a new phone? Paste a recovery code to bring your empire back.</p>
            <textarea class="code" data-paste rows="3" placeholder="Paste your recovery code here" aria-label="Recovery code to restore" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false">${esc(rec.paste)}</textarea>
            ${rec.error ? `<p class="row-sub bad">${esc(rec.error)}</p>` : ''}
            ${rec.gift ? `<p class="row-sub good" data-gift>${esc(rec.gift)}</p>` : ''}
            ${rec.found ? `<p class="row-sub good">${esc(rec.found)}</p>
              <button class="buy big danger" data-act="restore" ${rec.busy ? 'disabled' : ''}>Replace progress on this device</button>`
            : `<button class="buy big" data-act="checkcode" ${rec.busy ? 'disabled' : ''}>Restore from code</button>`}
          </div>
          <div class="row"><div class="row-main"><div class="row-title">Start over</div><div class="row-sub">${this.game.cloud?.state === 'on' ? 'Begins a new game. The one you have now is kept in your account as the previous game, in case you change your mind.' : 'Erases all progress on this device.'}</div></div>
            <button class="buy danger" data-act="reset">${this.confirmReset ? 'Tap again to erase' : 'Reset'}</button></div>
          <div class="note center">Empire Street v${VERSION} · Move with the joystick, WASD or arrows · Hold Shift or tap Run to run</div>`;
      }
    return html;
  }
  protected chart() { streetMap(this.sheetBody, this.game, this.atlas); }
  protected override refreshing() { if (this.open === 'rides') this.refreshParkedCars(); }
  protected override act(action: string, id: string, btn: HTMLElement) {
    const g = this.game;
    switch (action) {
      case 'catalogue': this.catalogueOpen=!this.catalogueOpen; this.render(); break;
      case 'room-design': this.roomDesign=id; this.render(); break;
      case 'furnish': g.furnishRoom(btn.dataset.scope!, Number(id)); break;
      case 'find-car': g.homeCars.toggleFinder(Number(id)); this.closeSheet(); break;
      case 'return-car': g.homeCars.returnParked(Number(id)); this.refreshParkedCars(); break;
      case 'transport': g.selectBicycle(id === 'bicycle'); this.closeSheet(); break;
      case 'travel': this.closeSheet(); this.fadeTravel(id); break;
      case 'savenow': g.persist(true, true); g.audio.tap(); break;
      case 'choose': this.closeSheet(); this.showChoice(); break;
      case 'bringback': this.bringBack(btn as HTMLButtonElement); break;
      case 'code': this.makeCode(); break;
      case 'copycode': this.copyCode(); break;
      case 'checkcode': this.checkCode(); break;
      case 'restore': this.restoreCode(); break;
    }
  }

  private refreshParkedCars() {
    const cars = this.game.homeCars;
    const rows = cars.parkedCars().map(c => {
      const action = cars.finding === c.owner ? 'Stop' : 'Find';
      return `<div class="row parked-car-row"><span class="parking-sign" aria-hidden="true">P</span>
        <div class="row-main"><div class="row-title" dir="auto">${esc(c.name)}</div>
        <div class="row-sub">${esc(c.landmark)} · ${c.nearby ? 'Nearby' : c.distance + '&nbsp;m'}</div></div>
        <button class="buy" data-act="find-car" data-id="${c.owner}" aria-label="${action} directions to ${esc(c.name)}"
          ${c.nearby ? 'disabled' : ''}>${action}</button>
        ${c.canReturn ? `<button class="buy" data-act="return-car" data-id="${c.owner}" aria-label="Return ${esc(c.name)} home">Return home</button>` : ''}</div>`;
    }).join('');
    const box = this.sheetBody.querySelector<HTMLElement>('[data-parked-cars]')!;
    if (box !== this.carBox) { this.carBox = box; this.carRows = ''; }
    else if (this.touched) return;
    if (rows === this.carRows) return;
    this.carRows = rows;
    box.innerHTML = rows;
  }

  /** One line describing a saved game, for the player to tell two of them apart. */
  private describe(save: SaveData): string {
    const mins = Math.floor(save.stats.playTime / 60);
    const played = mins >= 60 ? `${Math.floor(mins / 60)} h ${mins % 60} min` : `${mins} min`;
    return `Level ${save.level} · ${formatCash(save.lifetime)} earned · ${played} played`;
  }

  private when(ms: number): string {
    return new Date(ms).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  }

  private cloudRow(): string {
    const cloud = this.game.cloud;
    const state = cloud?.state ?? 'off';
    let title = 'Saved on this device';
    let sub = 'Progress saves by itself every few seconds and whenever you leave, so closing and reopening the game picks up where you left off.';
    let button = '';
    let extra = '';
    if (state === 'connecting') {
      sub += ' Checking your account for a saved game…';
    } else if (state === 'on') {
      title = 'Saved to your account';
      const at = cloud!.savedAt ? ` Last saved there at ${new Date(cloud!.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}.` : '';
      sub = cloud!.failing
        ? 'The last save to your account did not go through (no connection?). The game keeps trying.'
        : `Your game is saved to your Claude account as you play, so it comes back when you reopen the game, even if this device forgets it.${at}`;
      button = `<button class="buy" data-act="savenow">Save now</button>`;
    } else if (state === 'conflict') {
      title = 'Two saved games';
      sub = 'Your account holds a different game from the one you are playing. Saving to your account is paused until you choose one.';
      button = `<button class="buy" data-act="choose">Choose</button>`;
    } else {
      sub += this.game.localOk
        ? ' Keep a recovery code as well, in case this device or browser clears its data.'
        : ' This browser is not keeping saved data right now, so make a recovery code before you leave.';
    }
    const prev = state === 'off' || state === 'connecting' ? null : cloud!.previous;
    if (prev) {
      extra = `<div class="row"><div class="row-ico">${ICON.go}</div><div class="row-main"><div class="row-title">Previous game</div>
        <div class="row-sub">${esc(this.describe(prev))}. Bringing it back swaps it with the game you have now, which is kept here in its place.</div></div>
        <button class="buy" data-act="bringback">Bring back</button></div>`;
    }
    return `<div data-cloud><div class="row"><div class="row-ico">${ICON.check}</div><div class="row-main"><div class="row-title">${title}</div><div class="row-sub">${sub}</div></div>${button}</div>${extra}</div>`;
  }

  private async bringBack(btn: HTMLButtonElement) {
    btn.disabled = true;
    if (!(await this.game.bringBackPrevious())) {
      btn.disabled = false;
      this.toast('Could not reach your account. Try again in a moment.', 'red');
    }
  }

  /**
   * The account and this device hold different games that both have progress in them. Only
   * the player can say which one they mean to play, so nothing is saved over until they do.
   */
  private showChoice() {
    const cloud = this.game.cloud;
    const remote = cloud?.remote;
    if (!cloud || !remote) return;
    if (!this.modal.hidden && this.modal.querySelector('[data-pick]')) return;
    this.modal.innerHTML = `
      <div class="modal-card choice">
        <h3>Two saved games</h3>
        <p>Your account holds a different game from the one on this device. Which one do you want to play?</p>
        <button class="pick" data-pick="account"><b>Game in your account</b><span>${esc(this.describe(remote))}</span><small>Last played ${esc(this.when(remote.lastSeen))}</small></button>
        <button class="pick" data-pick="device"><b>Game on this device</b><span>${esc(this.describe(this.game.save))}</span><small>The one open right now</small></button>
        <small>The other one is kept under Settings as the previous game, so nothing is lost.</small>
      </div>`;
    this.modal.hidden = false;
    this.game.input.enabled = false;
    const buttons = [...this.modal.querySelectorAll<HTMLButtonElement>('[data-pick]')];
    const close = () => {
      this.modal.hidden = true;
      this.game.input.enabled = !this.open;
      if (this.game.offline) this.showOffline();
    };
    for (const b of buttons) {
      b.addEventListener('click', async () => {
        this.game.audio.unlock();
        for (const other of buttons) other.disabled = true;
        if (b.dataset.pick === 'account') { await this.game.playAccountGame(); return; } // the page restarts
        if (await this.game.keepThisGame()) {
          close();
          this.toast('Saved to your account. The other game is under Settings as the previous game.', 'blue');
        } else {
          for (const other of buttons) other.disabled = false;
          this.toast('Could not reach your account. Try again in a moment.', 'red');
        }
      });
    }
  }

  private makeCode() {
    const rec = this.recovery;
    rec.busy = true;
    this.game.audio.tap();
    this.game.recoveryCode().then((code) => {
      if (this.recovery !== rec) return; // the sheet was closed meanwhile
      rec.busy = false;
      rec.code = code;
      rec.note = 'This is your code. Tap Copy code, then paste it somewhere safe.';
      this.render();
    });
  }

  /** Copies the shown code. Runs straight from the tap so browsers allow the clipboard write. */
  private copyCode() {
    const rec = this.recovery;
    const box = this.sheetBody.querySelector<HTMLTextAreaElement>('textarea[data-code]');
    const say = (text: string) => {
      rec.note = text;
      const note = this.sheetBody.querySelector('[data-code-note]');
      if (note) note.textContent = text;
    };
    const selectAll = () => { box?.focus(); box?.select(); box?.setSelectionRange(0, rec.code.length); };
    const byHand = () => {
      selectAll();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      if (ok) { say('Copied. Paste it somewhere safe.'); this.toast('Recovery code copied', 'green'); }
      else say('Could not copy for you. The code is selected: copy it from the menu.');
    };
    this.game.audio.tap();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(rec.code).then(() => {
        say('Copied. Paste it somewhere safe.');
        this.toast('Recovery code copied', 'green');
      }, byHand);
    } else byHand();
  }

  private checkCode() {
    const rec = this.recovery;
    rec.error = '';
    rec.found = '';
    // Tester codes pay out on every tap and stay in the box, ready for the next one.
    const gift = this.game.redeemTestCode(rec.paste);
    if (gift) {
      rec.gift = 'Code applied.';
      this.render();
      return;
    }
    rec.gift = '';
    rec.busy = true;
    this.game.audio.tap();
    this.game.readRecoveryCode(rec.paste).then((data) => {
      if (this.recovery !== rec) return;
      rec.busy = false;
      const owned = BUSINESSES.filter((b) => data.sites[b.id]?.owned).length;
      rec.found = `Code found: level ${data.level}, ${formatCash(data.lifetime)} earned, ${owned} ${owned === 1 ? 'business' : 'businesses'}. Restoring replaces the progress on this device.`;
      this.render();
    }, (err: Error) => {
      if (this.recovery !== rec) return;
      rec.busy = false;
      rec.error = err.message;
      this.render();
    });
  }

  private restoreCode() {
    const rec = this.recovery;
    rec.busy = true;
    this.game.restoreFromCode(rec.paste).catch((err: Error) => {
      if (this.recovery !== rec) return;
      rec.busy = false;
      rec.found = '';
      rec.error = err.message;
      this.render();
    });
  }

  private fadeTravel(id: string) {
    const fade = document.getElementById('fade')!;
    fade.classList.add('on');
    setTimeout(() => { this.game.travel(id); fade.classList.remove('on'); }, 220);
  }
}

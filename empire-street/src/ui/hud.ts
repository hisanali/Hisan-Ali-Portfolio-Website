import {cast,cityCharacters,portraitUrl} from '../online/avatar';
import {cameraSample} from './atlas-art';
import {eastPlaces} from '../config/east';
import {interiors} from './interiors';
import {streetMap,type AtlasState} from './street-map';
import { floorUpgrade, floorUpgradeEffect, floorUpgradeFor } from '../world/shop-floors';
import { BUSINESSES, DISTRICTS, PLANNED, PLAYER_UPGRADES, STYLES } from '../config/businesses';
import { HOME_PIECES } from '../config/home';
import { BUILD, RELEASED, VERSION } from '../config/version';
import { ReleaseCheck } from '../core/release';
import { contractEffect, CONTRACTS } from '../config/contracts';
import { ECON, formatCash, playerCarry, playerSpeed, xpForLevel } from '../config/economy';
import { ACHIEVEMENTS, REGIONAL } from '../config/meta';
import type { BusinessDef, UpgradeDef } from '../config/types';
import type { Game } from '../core/game';
import { streakMult, weekDaysLeft } from '../core/daily';
import { WEATHER } from '../core/weather';
import { bus, type SaveData, totalEarned } from '../core/state';
import { type CameraView, VIEWS, ZOOMS } from '../gfx/stage';
import { ICON } from './icons';

type SheetKind = 'upgrades' | 'staff' | 'missions' | 'rides' | 'map' | 'settings';

const el = (html: string): HTMLElement => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
};

const EVENT_ICON: Record<string, string> = { festival: 'spark', payday: 'coin', critic: 'medal', powercut: 'bolt' };

/** "Hire Barista at Bean There" style hint for a business that cannot be bought yet. */
function requirementText(def: BusinessDef): string {
  const [siteId, id] = (def.buy?.requires ?? '').split(':');
  const other = BUSINESSES.find((b) => b.id === siteId);
  if (!other) return 'Not for sale yet';
  const label = other.staff.find((s) => s.id === id)?.unlock.label
    ?? other.stations.find((s) => s.id === id)?.unlock?.label
    ?? (other.shell.expand?.id === id ? other.shell.expand.unlock.label : 'Grow');
  return `Locked · ${label} at ${other.name} first`;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

/** An income multiplier as the bonus it gives: 3.58 -> "+258%". */
function sharePct(mult: number): string {
  return `+${Math.round((mult - 1) * 100).toLocaleString('en-US')}%`;
}

export class Hud {
  private root: HTMLElement;
  private cashEl!: HTMLElement;
  private cashWrap!: HTMLElement;
  private lvlEl!: HTMLElement;
  private rankEl!: HTMLElement;
  private xpEl!: HTMLElement;
  private clockEl!: HTMLElement;
  private atlas:AtlasState={};
  private goalEl!: HTMLElement;
  private goalText!: HTMLElement;
  private goalCost!: HTMLElement;
  private awayEl!: HTMLElement;
  private eventEl!: HTMLElement;
  private lastEvent = '';
  private toasts!: HTMLElement;
  private sheet!: HTMLElement;
  private sheetBody!: HTMLElement;
  private sheetTitle!: HTMLElement;
  private backdrop!: HTMLElement;
  private modal!: HTMLElement;
  private badge: Record<string, HTMLElement> = {};
  private open: SheetKind | null = null;
  private shownCash = -1;
  private lastCash = 0;
  private slow = 0;
  private lastGoal = '';
  private carRows = '';
  private readonly mapClock = el('<div class="section map-clock"></div>');
  private readonly missionGoal = el(`
    <div class="mission-goal" hidden>
      <div class="section">Next goal</div>
      <div class="row"><span class="row-main row-title"></span><b class="price"></b></div>
    </div>`);
  private confirmReset = false;
  /** Recovery code section of the settings sheet. */
  private recovery = { code: '', note: '', paste: '', error: '', found: '', gift: '', busy: false };
  private catalogueOpen=false;
  private roomDesign='living';
  private upgradeScope = '';
  /** Whether a newer release than this build has been published. */
  private release = new ReleaseCheck();
  private toldBehind = false;
  private behindDue = false;

  constructor(private game: Game, parent: HTMLElement) {
    this.root = parent;
    this.build();
    document.addEventListener('click', (event) => {
      if (this.open !== 'settings' || !(event.target instanceof Element)) return;
      const box = event.target.closest('.journey-privacy');
      if (box?.querySelector('.jp-open[aria-expanded="false"]')) {
        this.sheetBody.querySelector<HTMLButtonElement>('[data-act="privacy"]')?.focus({ preventScroll: true });
      }
    });
    this.release.onChange = () => {
      const line = this.sheetBody.querySelector('[data-release]');
      if (line && this.open === 'settings') line.outerHTML = this.releaseRow();
      // The answer usually lands while the boot screen is still up: the toast waits for the
      // first frame of play, so it is not spent behind the boot screen or the world being built.
      if (this.release.state === 'behind' && !this.toldBehind) this.behindDue = true;
    };
    void this.release.check();
    bus.on('frame', (dt: number) => this.frame(dt));
    bus.on('toast', (t: { text: string; kind?: string }) => this.toast(t.text, t.kind));
    // Settings holds text boxes, and nothing on it depends on play, so it is left alone.
    bus.on('change', () => { if (this.open && this.open !== 'settings' && !this.sheetBody.querySelector('.atlas-search input:focus')) this.render(); this.updateBadges(); });
    bus.on('offline', () => this.showOffline());
    bus.on('exchange', () => this.showExchange());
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
    this.updateBadges();
    if (game.cloud?.state === 'conflict') this.showChoice();
    else if (game.save.prestige.fresh) this.showListed();
    else if (game.offline) this.showOffline();
  }

  private build() {
    const hud = el(`
      <div class="hud">
        <div class="hud-top">
          <div class="top-left">
            <div class="pill lvl">
              <div class="lvl-badge"><span></span></div>
              <div class="lvl-info"><div class="rank"></div><div class="xpbar"><i></i></div></div>
            </div>
            <div class="chip event" hidden></div>
          </div>
          <div class="top-right">
            <div class="pill cash">${ICON.coin}<span class="cash-val">$0</span></div>
            <div class="sub-row">
              <span class="chip clock"></span>
            </div>
            <div class="chip away" hidden></div>
          </div>
        </div>
        <div class="goal" hidden><span class="goal-dot"></span><span class="goal-text"></span><b class="goal-cost"></b></div>
        <div class="side">
          <button class="side-btn" data-open="map" aria-label="World map">${ICON.map}<em>Map</em><kbd>M</kbd><i class="dot" hidden></i></button>
          <button class="side-btn" data-open="rides" aria-label="Vehicles and bicycle"><svg width="1.2em" height="1.2em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 17v-6l3-6h12l3 6v6H3Zm0-6h18M5 17v3m14-3v3M6 14h3m6 0h3"/></svg><em>Ride</em><kbd>G</kbd></button>
          <button class="side-btn" data-open="missions" aria-label="Missions">${ICON.missions}<em>Missions</em><kbd>J</kbd><i class="dot" hidden></i></button>
          <button class="side-btn" data-open="upgrades" aria-label="Upgrades">${ICON.upgrades}<em>Upgrade</em><kbd>U</kbd><i class="dot" hidden></i></button>
          <button class="side-btn" data-open="staff" aria-label="Staff">${ICON.staff}<em>Staff</em><kbd>H</kbd><i class="dot" hidden></i></button>
          <button class="side-btn" data-camera aria-label="Toggle rear camera" aria-pressed="${this.game.stage.chase}">${ICON.camera}<em>View</em><kbd>C</kbd></button>
          <button class="side-btn" data-open="settings" aria-label="Settings">${ICON.settings}<em>Settings</em><kbd>P</kbd></button>
        </div>
        <div class="toasts"></div>
      </div>`);
    this.root.appendChild(hud);
    this.cashWrap = hud.querySelector('.cash')!;
    this.cashWrap.addEventListener('animationend', () => this.cashWrap.classList.remove('bump'));
    this.cashEl = hud.querySelector('.cash-val')!;
    this.lvlEl = hud.querySelector('.lvl-badge span')!;
    this.rankEl = hud.querySelector('.rank')!;
    this.xpEl = hud.querySelector('.xpbar i')!;
    this.clockEl = hud.querySelector('.clock')!;
    this.goalEl = hud.querySelector('.goal')!;
    this.goalText = hud.querySelector('.goal-text')!;
    this.goalCost = hud.querySelector('.goal-cost')!;
    this.awayEl = hud.querySelector('.away')!;
    this.eventEl = hud.querySelector('.event')!;
    this.toasts = hud.querySelector('.toasts')!;
    hud.querySelectorAll<HTMLElement>('.side-btn[data-open]').forEach((b) => {
      this.badge[b.dataset.open!] = b.querySelector('.dot') as HTMLElement;
      b.addEventListener('click', () => { this.game.audio.unlock(); this.game.audio.tap(); this.openSheet(b.dataset.open as SheetKind); });
    });

    this.backdrop = el('<div class="backdrop" hidden></div>');
    this.sheet = el(`
      <div class="sheet" hidden role="dialog" aria-modal="true">
        <div class="sheet-head"><h2></h2><button class="sheet-close" aria-label="Close">${ICON.close}</button></div>
        <div class="sheet-body"></div>
      </div>`);
    this.sheetTitle = this.sheet.querySelector('h2')!;
    this.sheetBody = this.sheet.querySelector('.sheet-body')!;
    this.root.append(this.backdrop, this.sheet);
    this.backdrop.addEventListener('pointerdown', () => this.closeSheet());
    this.sheet.querySelector('.sheet-close')!.addEventListener('click', () => this.closeSheet());
    this.sheetBody.addEventListener('click', (e) => this.onAction(e));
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
    this.modal = el('<div class="modal" hidden></div>');
    this.root.appendChild(this.modal);
    let overhead: CameraView = this.game.save.settings.view === 'chase' ? 'right' : this.game.save.settings.view;
    const camera = hud.querySelector<HTMLButtonElement>('[data-camera]')!;
    const toggleCamera = () => {
      const g = this.game;
      if (!g.stage.chase) overhead = g.save.settings.view;
      g.setView(g.stage.chase ? overhead : 'chase');
      camera.setAttribute('aria-pressed', String(g.stage.chase));
    };
    camera.addEventListener('click',toggleCamera);
    const shortcuts: Record<string,SheetKind> = {m:'map',g:'rides',j:'missions',u:'upgrades',h:'staff',p:'settings'};
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') return this.closeSheet();
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented ||
          (e.target instanceof Element && e.target.closest('input,textarea,select,[contenteditable]'))) return;
      const k = /^Key[FEB]$/.test(e.code) ? e.code.slice(3).toLowerCase() : e.key.toLowerCase();
      if (!this.open && !this.game.input.enabled) return;
      if(!this.open) this.game.homeCars.dashboard.key(k);
      if ((k === 'e' || k === 'f') && !this.open) this.game.homeCars.useVehicle(k==='f');
      else if (shortcuts[k]) this.openSheet(shortcuts[k]);
      else if (k === 'c' && !this.open) toggleCamera();
      else if (k === 'v' && !this.open && this.game.stage.chase) {
        const next = ZOOMS.find(z => z.id > this.game.stage.zoom + .01) ?? ZOOMS[0];
        this.game.setZoom(next.id);
        bus.emit('toast',{text:'Rear view · '+next.name,kind:'blue'});
      }
    });
  }

  // ---- per-frame HUD ------------------------------------------------------

  private frame(dt: number) {
    if (this.behindDue) {
      this.behindDue = false;
      this.toldBehind = true;
      this.toast(`Version ${this.release.latest} is out. Close the game and open it again to update.`, 'gold');
    }
    const g = this.game;
    const save = g.save;
    const cash = save.cash;
    if (this.shownCash < 0) this.shownCash = cash;
    if (Math.abs(cash - this.shownCash) > 0.5) {
      this.shownCash += (cash - this.shownCash) * Math.min(1, dt * 12);
      if (Math.abs(cash - this.shownCash) < 1) this.shownCash = cash;
      this.cashEl.textContent = formatCash(this.shownCash);
    } else if (this.cashEl.textContent === '$0' && cash !== 0) {
      this.cashEl.textContent = formatCash(cash);
    }
    if (cash > this.lastCash + 0.5) {
      this.cashWrap.classList.add('bump');
    }
    this.lastCash = cash;

    this.slow -= dt;
    if (this.slow > 0) return;
    this.slow = 0.25;
    this.cashEl.textContent = formatCash(this.shownCash);
    this.lvlEl.textContent = String(save.level);
    this.rankEl.textContent = g.rank.title;
    this.xpEl.style.width = Math.min(100, (save.xp / xpForLevel(save.level)) * 100).toFixed(1) + '%';
    const hour = (save.clock * 24) % 24;
    const hh = Math.floor(hour);
    const mm = Math.floor((hour - hh) * 6) * 10;
    const night = save.clock < 0.26 || save.clock > 0.86;
    const sky = WEATHER[g.weather];
    const time = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    const weather = g.isWinter ? `Winter · ${sky.name}` : sky.name;
    const mapTime = `Day ${save.day} · ${time} · ${weather}`;
    const icon = g.weather === 'sunny' ? (night ? 'moon' : 'sun') : sky.icon;
    if (this.mapClock.textContent !== mapTime || this.clockEl.dataset.icon !== icon) {
      this.mapClock.textContent = mapTime;
      this.clockEl.title = weather;
      this.clockEl.dataset.icon = icon;
      this.clockEl.innerHTML = `${ICON[icon]}<b>Day ${save.day}</b> ${time}`;
    }
    this.clockEl.classList.toggle('rush', g.isRush());

    const away = g.awayIncome();
    this.awayEl.hidden = away <= 0;
    if (away > 0) this.awayEl.textContent = `Managers +${formatCash(away * 60)}/min`;

    const ev = g.event;
    this.eventEl.hidden = !ev;
    if (ev) {
      if (ev.kind !== this.lastEvent) {
        this.eventEl.className = `chip event ${ev.kind}`;
        this.eventEl.innerHTML = `${ICON[EVENT_ICON[ev.kind]]}<b></b><i></i>`;
      }
      this.eventEl.querySelector('b')!.textContent = ev.label;
      this.eventEl.querySelector('i')!.textContent = `${Math.max(0, Math.ceil(ev.t))}s`;
    }
    this.lastEvent = ev ? ev.kind : '';

    const goal = g.stage.kitPreview || g.flight.away || g.player.onShopFloor || g.player.x < -58 ? undefined : g.goal;
    const key = goal ? `${goal.text}|${goal.cost}` : '';
    if (key !== this.lastGoal) {
      this.lastGoal = key;
      this.goalEl.hidden = !goal;
      this.missionGoal.hidden = !goal;
      if (goal) {
        this.goalText.textContent = goal.text;
        this.goalCost.textContent = goal.cost > 0 ? formatCash(goal.cost) : '';
        this.goalCost.hidden = goal.cost <= 0;
        this.missionGoal.querySelector('.row-title')!.textContent = goal.text;
        this.missionGoal.querySelector('.price')!.textContent = this.goalCost.textContent;
      }
    }
    this.goalEl.classList.toggle('intro', save.stats.playTime < 8 && save.level === 1);
    if (goal && goal.cost > 0) this.goalEl.classList.toggle('ready', cash >= goal.cost);
    this.updateBadges();
    if (this.open && this.open !== 'settings') this.refreshAffordable();
  }

  private updateBadges() {
    const g = this.game;
    const save = g.save;
    const canUpgrade = this.upgradeRows().some((r) => r.cost <= save.cash);
    this.badge.upgrades.hidden = !canUpgrade;
    this.badge.missions.hidden = !save.missions.active.some((m) => m.progress >= m.target)
      && !save.daily.tasks.some((t) => !t.claimed && t.progress >= t.target)
      && !save.weekly.tasks.some((t) => !t.claimed && t.progress >= t.target);
    const site = g.activeSite;
    this.badge.staff.hidden = !site.staff.some((e) => (site.staffInfo(e.def.id)?.trainCost ?? Infinity) <= save.cash * 0.5);
    // A supply contract that can be signed and paid for right now.
    this.badge.map.hidden = !CONTRACTS.some((c) => c.cost <= save.cash && g.contractState(c).ready)
      && !g.sites.some((s) => { const b = g.branchState(s); return b.ready && b.cost <= save.cash * 0.5; })
      && !REGIONAL.some((r) => r.cost <= save.cash && g.regionalState(r).ready);
  }

  toast(text: string, kind = '') {
    const t = el(`<div class="toast ${kind}">${esc(text)}</div>`);
    this.toasts.appendChild(t);
    while (this.toasts.children.length > 3) this.toasts.firstElementChild!.remove();
    setTimeout(() => t.classList.add('out'), 2600);
    setTimeout(() => t.remove(), 3000);
  }

  // ---- sheets -------------------------------------------------------------

  openSheet(kind: SheetKind) {
    if (this.open === kind) { this.closeSheet(); return; }
    this.atlas={};
    this.catalogueOpen=this.game.home.inside()||this.game.activeSite.def.id==='furniture';
    this.open = kind;
    this.sheet.dataset.panel = kind;
    this.confirmReset = false;
    this.recovery = { code: '', note: '', paste: '', error: '', found: '', gift: '', busy: false };
    this.upgradeScope = this.game.activeSite.def.id;
    this.game.input.enabled = false;
    this.game.input.release();
    this.sheet.hidden = false;
    this.backdrop.hidden = false;
    requestAnimationFrame(() => { this.sheet.classList.add('on'); this.backdrop.classList.add('on'); });
    this.render();
    this.sheetBody.scrollTop = 0;
  }

  closeSheet() {
    if (!this.open) return;
    this.open = null;
    this.game.input.enabled = true;
    this.sheet.classList.remove('on');
    this.backdrop.classList.remove('on');
    setTimeout(() => { if (!this.open) { this.sheet.hidden = true; this.backdrop.hidden = true; } }, 220);
  }

  private upgradeRows(): { scope: string; def: UpgradeDef; level: number; cost: number }[] {
    const g = this.game;
    const rows: { scope: string; def: UpgradeDef; level: number; cost: number }[] = [];
    for (const def of PLAYER_UPGRADES) rows.push({ scope: 'player', def, ...g.upgradeInfo('player', def) });
    const site = g.sites.find((s) => s.def.id === (this.upgradeScope || g.activeSite.def.id)) ?? g.activeSite;
    if (site.owned && site.upgradeLevel(floorUpgrade.id)<2) {
      const def = floorUpgradeFor(site.def.id, site.upgradeLevel(floorUpgrade.id));
      rows.push({scope:site.def.id,def,...g.upgradeInfo(site.def.id,def)});
    }
    for (const def of site.def.upgrades) {
      if (def.after && !site.isUnlocked(def.after)) continue;
      rows.push({ scope: site.def.id, def, ...g.upgradeInfo(site.def.id, def) });
    }
    return rows;
  }

  private effectText(def: UpgradeDef, level: number, scope = ''): string {
    const u = ECON.upgrades;
    const pct = (v: number) => `${v >= 1 ? '+' : ''}${Math.round((v - 1) * 100)}%`;
    switch (def.effect) {
      case 'upperFloors': return floorUpgradeEffect(scope, level);
      case 'playerSpeed': return `${playerSpeed(level).toFixed(1)} → ${playerSpeed(level + 1).toFixed(1)} m/s`;
      case 'playerCarry': return `Carry ${playerCarry(level)} → ${playerCarry(level + 1)}`;
      case 'price': return `Price ${pct(u.price(level))} → ${pct(u.price(level + 1))}`;
      case 'prodSpeed': return `Speed ${pct(1 / u.prodTime(level))} → ${pct(1 / u.prodTime(level + 1))}`;
      case 'prodCap': return `Trays +${u.prodCap(level)} → +${u.prodCap(level + 1)}`;
      case 'traffic': return `Traffic ${pct(u.traffic(level))} → ${pct(u.traffic(level + 1))}`;
      case 'checkout': return `Checkout ${pct(1 / u.checkout(level))} → ${pct(1 / u.checkout(level + 1))}`;
      case 'staff': return `Staff speed ${pct(u.staff(level))} → ${pct(u.staff(level + 1))}`;
      case 'tips': return `Tips ${pct(u.tips(level))} → ${pct(u.tips(level + 1))}`;
      case 'fresh': return `Shelf life ${pct(u.fresh(level))} → ${pct(u.fresh(level + 1))}`;
    }
  }

  private render() {
    if (!this.open) return;
    const scroll = this.sheetBody.scrollTop;
    const g = this.game;
    const save = g.save;
    let title = '';
    let html = '';

    if (this.open === 'upgrades') {
      title = 'Upgrades';
      const owned = g.sites.filter((s) => s.owned);
      if(g.home.has('ground') || this.upgradeScope==='furniture'){
        html+='<button class="interior-toggle" data-act="catalogue" aria-expanded="'+this.catalogueOpen+'">'+ICON.home+' Home interiors <span>'+(this.catalogueOpen?'Hide':'Browse')+'</span></button>';
        if(this.catalogueOpen)html+=interiors(save,this.roomDesign);
      }
      const rows = this.upgradeRows();
      const row = (r: (typeof rows)[number]) => `
        <div class="row">
          <div class="row-ico">${ICON[r.def.icon] ?? ICON.upgrades}</div>
          <div class="row-main"><div class="row-title">${esc(r.def.name)} <span class="lv">Lv ${r.level}</span></div>
            <div class="row-sub">${esc(this.effectText(r.def, r.level, r.scope))}</div></div>
          <button class="buy" data-act="upgrade" data-scope="${r.scope}" data-id="${r.def.id}" data-cost="${r.cost}">${formatCash(r.cost)}</button>
        </div>`;
      html += `<div class="section">You</div>${rows.filter((r) => r.scope === 'player').map(row).join('')}`;
      if (owned.length > 1) {
        html += `<div class="tabs">${owned.map((s) => `<button class="tab ${s.def.id === this.upgradeScope ? 'on' : ''}" data-act="scope" data-id="${s.def.id}">${esc(s.def.name)}</button>`).join('')}</div>`;
      } else {
        html += `<div class="section">${esc(owned[0].def.name)}</div>`;
      }
      html += rows.filter((r) => r.scope !== 'player').map(row).join('');
      const styled = owned.find((s) => s.def.id === this.upgradeScope) ?? owned[0];
      html += `<div class="section">Shop style · ${esc(styled.def.name)}</div><div class="swatches">${STYLES.map((st, i) => {
        const locked = st.level > save.level;
        const on = styled.save.style === i;
        return `<button class="swatch ${on ? 'on' : ''}" data-act="style" data-scope="${styled.def.id}" data-id="${i}" ${locked ? 'disabled' : ''} aria-pressed="${on}">
          <i style="background:${st.swatch || styled.def.theme.signBg}">${locked ? ICON.lock : on ? ICON.check : ''}</i>
          <span>${esc(st.name)}</span><em>${locked ? `Level ${st.level}` : on ? 'In use' : 'Free'}</em></button>`;
      }).join('')}</div>`;
    } else if (this.open === 'staff') {
      const site = g.activeSite;
      title = `Staff · ${site.def.name}`;
      const income = g.awayIncome();
      if (income > 0) html += `<div class="section split"><span>Manager income</span><span>+${formatCash(income * 60)}/min</span></div>`;
      const hired = site.def.staff.filter((s) => site.isUnlocked(s.id));
      if (hired.length === 0) html += `<div class="empty">No staff yet. Hire your first employee from the glowing pads on the shop floor.</div>`;
      for (const s of hired) {
        const info = site.staffInfo(s.id)!;
        html += `
          <div class="row tall">
            <div class="row-ico avatar" style="--c:#${s.outfit.shirt.toString(16).padStart(6, '0')}">${ICON.staff}</div>
            <div class="row-main"><div class="row-title">${esc(s.title)} <span class="lv">Lv ${info.level + 1}</span></div>
              <div class="stats">
                <span>Speed <b>${info.speed.toFixed(1)}</b></span>
                ${s.role === 'hauler' ? `<span>Carry <b>${info.carry}</b></span>` : ''}
                <span>Work <b>×${info.work.toFixed(2)}</b></span>
                <span>Wage <b>${formatCash(info.wage)}</b>/day</span>
              </div>
              <div class="xp-mini"><i style="width:${((info.xp % ECON.staff.xpRank) / ECON.staff.xpRank) * 100}%"></i><em>Experience rank ${info.rank}/${ECON.staff.maxRank} · +${Math.round(info.rank * ECON.staff.efficiencyPerRank * 100)}% efficiency</em></div>
            </div>
            <button class="buy" data-act="train" data-id="${s.id}" data-cost="${info.trainCost}"><small>Train</small>${formatCash(info.trainCost)}</button>
          </div>`;
      }
      const next = site.def.staff.filter((s) => !site.isUnlocked(s.id) && site.padFor(s.id));
      for (const s of next) {
        html += `<div class="row muted"><div class="row-ico">${ICON.lock}</div><div class="row-main"><div class="row-title">${esc(s.title)}</div><div class="row-sub">Hire on the shop floor</div></div><div class="price">${formatCash(s.unlock.cost)}</div></div>`;
      }
      html += `<div class="note">Wages and rent (${formatCash(site.dailyCosts())}/day) are paid out of sales before profit reaches the cash tray.</div>`;
    } else if (this.open === 'missions') {
      title = 'Missions';
      const mult = streakMult(save);
      const streak = save.daily.streak;
      html += `<div class="section split"><span>Daily challenges</span><span class="streak ${streak > 0 ? 'hot' : ''}">${ICON.fire}${streak}-day streak${mult > 1 ? ` · +${Math.round((mult - 1) * 100)}%` : ''}</span></div>`;
      save.daily.tasks.forEach((t, i) => {
        const done = t.progress >= t.target;
        const money = t.type === 'earn';
        html += `
          <div class="row tall ${t.claimed ? 'muted' : done ? 'done' : ''}">
            <div class="row-ico">${t.claimed || done ? ICON.check : ICON.calendar}</div>
            <div class="row-main"><div class="row-title">${esc(t.text)}</div>
              <div class="bar"><i style="width:${Math.min(100, (t.progress / t.target) * 100)}%"></i></div>
              <div class="row-sub">${money ? formatCash(t.progress) : Math.floor(t.progress)} / ${money ? formatCash(t.target) : t.target}</div>
            </div>
            <button class="buy claim" data-act="daily" data-id="${i}" ${done && !t.claimed ? '' : 'disabled'}><small>${t.claimed ? 'Claimed' : done ? 'Claim' : 'Reward'}</small>${formatCash(Math.round(t.reward * mult))}</button>
          </div>`;
      });
      html += `<div class="note">New challenges every day. Finish all three to grow your streak: each day adds +${Math.round(ECON.daily.streakBonus * 100)}% to challenge rewards (up to +${Math.round(ECON.daily.streakBonus * ECON.daily.maxStreak * 100)}%).</div>
`;
      const left = weekDaysLeft(g.today());
      const weekDone = save.weekly.tasks.length > 0 && save.weekly.tasks.every((t) => t.claimed);
      html += `<div class="section split"><span>Weekly challenges</span><span class="streak">${ICON.clock}${left === 1 ? 'Ends tonight' : `${left} days left`}</span></div>`;
      save.weekly.tasks.forEach((t, i) => {
        const done = t.progress >= t.target;
        const money = t.type === 'earn';
        html += `
          <div class="row tall ${t.claimed ? 'muted' : done ? 'done' : ''}">
            <div class="row-ico">${t.claimed || done ? ICON.check : ICON.trophy}</div>
            <div class="row-main"><div class="row-title">${esc(t.text)}</div>
              <div class="bar"><i style="width:${Math.min(100, (t.progress / t.target) * 100)}%"></i></div>
              <div class="row-sub">${money ? formatCash(t.progress) : Math.floor(t.progress).toLocaleString('en-US')} / ${money ? formatCash(t.target) : t.target.toLocaleString('en-US')}</div>
            </div>
            <button class="buy claim" data-act="weekly" data-id="${i}" ${done && !t.claimed ? '' : 'disabled'}><small>${t.claimed ? 'Claimed' : done ? 'Claim' : 'Reward'}</small>${formatCash(g.weeklyReward(i))}</button>
          </div>`;
      });
      html += `<div class="note">${weekDone ? `Week complete. The bonus chest of ${formatCash(g.weeklyChest())} is in the bank. New challenges on Monday.`
        : `A new set every Monday. Rewards grow with your business, and finishing all three adds a bonus chest of ${formatCash(g.weeklyChest())}.`}</div>
        <div class="section">Missions</div>`;
      for (const m of save.missions.active) {
        const done = m.progress >= m.target;
        html += `
          <div class="row tall ${done ? 'done' : ''}">
            <div class="row-ico">${done ? ICON.check : ICON.missions}</div>
            <div class="row-main"><div class="row-title">${esc(m.text)}</div>
              <div class="bar"><i style="width:${Math.min(100, (m.progress / m.target) * 100)}%"></i></div>
              <div class="row-sub">${m.type === 'earn' ? formatCash(m.progress) : Math.floor(m.progress)} / ${m.type === 'earn' ? formatCash(m.target) : m.target}</div>
            </div>
            <button class="buy claim" data-act="claim" data-id="${m.id}" ${done ? '' : 'disabled'}><small>${done ? 'Claim' : 'Reward'}</small>${formatCash(m.reward)}</button>
          </div>`;
      }
      const rank = g.rank;
      const prev = ECON.ranks[rank.index].at;
      const total = totalEarned(save);
      const frac = rank.next ? (total - prev) / (rank.next.at - prev) : 1;
      html += `<div class="section">Your empire</div>
        <div class="card">
          <div class="card-title">${ICON.trophy}<span>${esc(rank.title)}</span></div>
          <div class="bar gold"><i style="width:${Math.min(100, frac * 100)}%"></i></div>
          <div class="row-sub">${rank.next ? `${formatCash(total)} / ${formatCash(rank.next.at)} lifetime earnings → ${esc(rank.next.title)}` : 'Top of the world.'}</div>
          <div class="grid">
            <div><b>Level ${save.level}</b><span>${Math.floor(save.xp)} / ${xpForLevel(save.level)} XP</span></div>
            <div><b>${save.stats.served.toLocaleString('en-US')}</b><span>customers served</span></div>
            <div><b>${formatCash(total)}</b><span>earned in total</span></div>
            <div><b>${g.sites.filter((s) => s.owned).length}</b><span>businesses owned</span></div>
            <div><b>${save.missions.done}</b><span>missions done</span></div>
            <div><b>${save.stats.vip}</b><span>VIPs served</span></div>
            <div><b>Day ${save.day}</b><span>${Math.floor(save.stats.playTime / 60)} min played</span></div>
            ${save.prestige.listings ? `<div><b>${save.prestige.shares.toLocaleString('en-US')}</b><span>shares held</span></div>
            <div><b>${sharePct(g.ipoState().mult)}</b><span>on all income</span></div>` : ''}
          </div>
        </div>`;
      const earned = ACHIEVEMENTS.filter((a) => save.achievements[a.id]).length;
      html += `<div class="section split"><span>Achievements</span><span>${earned} / ${ACHIEVEMENTS.length}</span></div><div class="achievements">`;
      // Closest to completion first, earned ones at the end.
      const list = ACHIEVEMENTS.map((a) => ({ a, got: !!save.achievements[a.id], frac: Math.min(1, a.value(save) / a.target) }))
        .sort((x, y) => Number(x.got) - Number(y.got) || y.frac - x.frac);
      for (const { a, got, frac } of list) {
        const now = a.value(save);
        const progress = a.money ? `${formatCash(Math.min(now, a.target))} / ${formatCash(a.target)}` : `${a.target % 1 ? Math.min(now, a.target).toFixed(1) : Math.floor(Math.min(now, a.target))} / ${a.target}`;
        html += `<div class="ach ${got ? 'got' : ''}"><div class="ach-ico">${got ? ICON.medal : ICON[a.icon] ?? ICON.medal}</div>
          <div class="ach-main"><b>${esc(a.name)}</b><span>${esc(a.desc)}</span>${got ? '' : `<div class="bar thin"><i style="width:${frac * 100}%"></i></div>`}</div>
          <div class="ach-reward">${got ? 'Earned' : `${progress}<em>+${formatCash(a.reward)}</em>`}</div></div>`;
      }
      html += `</div>`;
    } else if (this.open === 'rides') {
      title = 'Vehicles';
      this.carRows = '';
      html += `<div class="section">Travel mode</div><div class="tabs views">
        <button class="tab ${g.player.bikeSelected ? '' : 'on'}" data-act="transport" data-id="walk" aria-pressed="${!g.player.bikeSelected}">Walk</button>
        <button class="tab ${g.player.bikeSelected ? 'on' : ''}" data-act="transport" data-id="bicycle" aria-pressed="${g.player.bikeSelected}">Bicycle</button></div>
        ${g.player.bikeSelected ? '<div class="note">Steer onto the road or follow the marked cycle lane. Release to coast. You walk indoors.</div>' : ''}`;

      html += `<div class="section">Parking</div><div data-parked-cars><div class="note">Walk up to a vehicle and tap its prompt or press F to get in.</div></div>`;
    } else if (this.open === 'map') {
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
      title = 'World map';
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
      for (const d of DISTRICTS) {
        const open = save.lifetime >= d.requires;
        const planned = PLANNED.filter((p) => p.district === d.id);
        html += `<div class="district ${open ? '' : 'locked'}" style="--c:${d.color}">
          <div class="district-head"><span class="district-dot"></span><div><b>${esc(d.name)}</b><em>${esc(d.blurb)}</em></div>${open ? '' : `<span class="lockchip">${ICON.lock}${formatCash(d.requires)}</span>`}</div>`;
        const here = g.sites.filter((x) => (x.def.district ?? 'neighborhood') === d.id);
        if (d.id === 'beach') html += `<div class="row"><div class="row-main"><div class="row-title">Beach entrance</div>
          <div class="row-sub">Park by the sand or walk to the seaside benches.</div></div>
          <button class="buy go" data-act="travel" data-id="beach-lane" aria-label="Visit beach entrance">${ICON.go}</button></div>`;
        if (d.id==='beach' && g.picnic.available) {
          const shore = g.player.picnicBag || g.picnic.served;
          html += `<div class="row"><div class="row-main"><div class="row-title">Picnic for two</div>
            <div class="row-sub">${g.picnic.served?'The blanket is set by the west beach entrance.':g.player.picnicBag?'Take your bag to the blanket by the west beach entrance.':'Pick up a bag outside Golden Crumb bakery.'}</div></div>
            <button class="buy go" data-act="travel" data-id="picnic-${shore?'blanket':'pickup'}" aria-label="Visit picnic ${shore?'blanket':'pickup'}">${ICON.go}</button></div>`;
        }
        if (!open) html += `<div class="bar thin"><i style="width:${Math.min(100, (save.lifetime / d.requires) * 100)}%"></i></div>`;
        if (open && here.some((x) => x.owned)) {
          const rep = g.reputationState(d.id);
          const bonus = rep.tier > 0 ? `+${Math.round((rep.price - 1) * 100)}% prices · ${rep.vip}x VIPs` : 'No bonus yet';
          const to = rep.next ? `${Math.floor(rep.points).toLocaleString('en-US')} / ${rep.next.points.toLocaleString('en-US')} to ${esc(rep.next.name)}` : 'Top tier reached';
          html += `<div class="rep" data-tier="${rep.tier}"><div class="rep-line"><span class="rep-tier">${ICON.star}${esc(rep.name)}</span><span class="rep-bonus">${bonus}</span><em>${to}</em></div>
            <div class="bar thin"><i style="width:${Math.min(100, rep.progress * 100)}%"></i></div></div>`;
        }
        {
          for (const site of here) {
            const def = site.def;
            const icon = ICON[def.icon] ?? ICON.shop;
            if (site.owned) {
              const est = site.estimateProfit();
              const status = site.active ? `<span class="status live">You are here</span>`
                : site.hasManager ? `<span class="status auto">Automated · ${formatCash(est * g.awayEfficiency(def) * 60)}/min</span>`
                : site.unattendedRate() > 0 ? `<span class="status idle">Staff keep it open while you are away · ${formatCash(site.unattendedRate() * 60)}/min waits in the till · a manager sends more, straight to you</span>`
                : `<span class="status idle">Customers can visit · hire staff to serve them while you are away</span>`;
              html += `<div class="row tall"><div class="row-ico">${icon}</div>
                <div class="row-main"><div class="row-title">${esc(def.name)}${site.south ? ' <span class="across">across the road</span>' : ''} <span class="lv" role="img" aria-label="Customer satisfaction ${site.save.rating.toFixed(1)} out of 5" title="Customer satisfaction">${ICON.star}${site.save.rating.toFixed(1)}</span></div>
                  <div class="row-sub">${esc(def.kind)} · ${site.staff.length} staff · ${site.save.stats.served.toLocaleString('en-US')} served<span data-waiting="${def.id}"></span></div>
                  ${status}${site.uncollected() > 0 ? `<span class="status cashy">${formatCash(site.uncollected())} waiting in the tray</span>` : ''}
                  ${def.membership ? `<div class="row-sub">${site.members} of ${site.memberCap()} members · each pays ${formatCash(site.memberFee())} a day</div>` : ''}
                  ${def.shows ? `<div class="row-sub">${site.showCountdown() === 0 ? 'Doors are open for the next show' : `Doors open in ${Math.ceil(site.showCountdown())} s`}</div>` : ''}
                  ${def.departures ? `<div class="row-sub">Next flight in ${Math.ceil(site.departureCountdown())} s · ${formatCash(site.fareOf())} a passenger</div>` : ''}
                  <div class="row-sub">Yesterday's profit ${formatCash(Math.max(0, site.save.stats.lastDayProfit))} · lifetime revenue ${formatCash(site.save.stats.revenue)}</div>
                </div>
                <button class="buy go" data-act="travel" data-id="${def.id}" ${site.active ? 'disabled' : ''}>${ICON.go}</button></div>`;
            } else {
              const ready = site.buyAvailable();
              html += `<div class="row tall muted"><div class="row-ico">${icon}</div>
                <div class="row-main"><div class="row-title">${esc(def.name)}${site.south ? ' <span class="across">across the road</span>' : ''}</div><div class="row-sub">${esc(def.kind)} · ${esc(def.blurb)}</div>
                <span class="status idle">${ready ? `For sale · ${formatCash(def.buy!.cost)}` : esc(open ? requirementText(def) : `Locked · opens with ${d.name}`)}</span></div>
                <button class="buy go" data-act="travel" data-id="${def.id}" ${open ? '' : 'disabled'}>${ICON.go}</button></div>`;
            }
          }
        }
        if (planned.length) html += `<div class="chips">${planned.map((p) => `<span>${esc(p.name)}</span>`).join('')}<span class="soon">coming soon</span></div>`;
        html += `</div>`;
      }
      // The Stock Exchange, once the Financial District is open (or the company has listed before).
      const ipo = g.ipoState();
      if (ipo.open || ipo.listings) {
        html += `<div class="section split"><span>Stock market</span><span>${ipo.listings} ${ipo.listings === 1 ? 'listing' : 'listings'}</span></div>
          <div class="row tall ${ipo.ready ? '' : 'muted'}"><div class="row-ico">${ICON.chart}</div>
            <div class="row-main"><div class="row-title">Empire Street Holdings</div>
              <div class="row-sub">${ipo.listings ? `${ipo.shares.toLocaleString('en-US')} shares held · all income ${sharePct(ipo.mult)}` : 'Not listed yet'}</div>
              <div class="row-sub">${ipo.ready ? `Go public now: <b>+${ipo.gain.toLocaleString('en-US')} shares</b>, all income ${sharePct(ipo.after)}` : `${formatCash(ipo.earned)} / ${formatCash(ipo.need)} earned to list`}</div></div>
            <button class="buy" data-act="exchange"><small>Stock</small>Exchange</button></div>`;
      }
      // Regional managers: one per district, once every business there has a manager of its own.
      const regions = REGIONAL.map((r) => ({ r, st: g.regionalState(r) })).filter((x) => x.st.owned > 0);
      if (regions.some((x) => x.st.managed > 0)) {
        html += `<div class="section split"><span>Regional managers</span><span>${regions.filter((x) => x.st.hired).length} / ${REGIONAL.length}</span></div>`;
        for (const { r, st } of regions) {
          const where = esc(DISTRICTS.find((d) => d.id === r.district)?.name ?? r.district);
          const sub = st.hired ? `Runs at ${Math.round(ECON.automation.regionalAway * 100)}% while you are away`
            : st.ready ? `While you are away: <b>+${formatCash(st.gain * 60)}/min</b>`
            : `${st.managed} of ${st.total} businesses here have a manager`;
          html += `<div class="row tall ${st.hired ? 'done' : st.ready ? '' : 'muted'}"><div class="row-ico">${st.hired ? ICON.check : ICON.staff}</div>
            <div class="row-main"><div class="row-title">${esc(r.title)}</div>
              <div class="row-sub">${where}</div>
              <div class="row-sub">${sub}</div></div>
            <button class="buy" data-act="regional" data-id="${r.district}" ${st.hired ? '' : `data-cost="${r.cost}"`} ${st.ready ? '' : 'disabled'}>${st.hired ? '<small>Hired</small>For good' : `<small>Hire</small>${formatCash(r.cost)}`}</button></div>`;
        }
        html += `<div class="note">Every customer served adds to a district's reputation, and so do managed businesses while you are away. Each tier raises prices across the district for good.</div>`;
        html += `<div class="note">A regional manager looks after a whole district. Its businesses then earn ${Math.round(ECON.automation.regionalAway * 100)}% instead of ${Math.round(ECON.automation.awayEfficiency * 100)}% while you are somewhere else, and ${Math.round(ECON.automation.regionalOffline * 100)}% instead of ${Math.round(ECON.automation.offlineEfficiency * 100)}% while the game is closed.</div>`;
      }
      // Branches: any business that already runs itself can be opened again somewhere else.
      const managed = g.sites.filter((s) => s.owned && s.hasManager);
      if (managed.length) {
        const total = managed.reduce((n, s) => n + (save.branches[s.def.id] ?? 0), 0);
        html += `<div class="section split"><span>Branches</span><span>${total} open</span></div>`;
        for (const s of managed) {
          const b = g.branchState(s);
          const full = b.count >= b.max;
          html += `<div class="row tall ${full ? 'done' : ''}"><div class="row-ico">${full ? ICON.check : ICON.branch}</div>
            <div class="row-main"><div class="row-title">${esc(s.def.name)}</div>
              <div class="row-sub">${b.count} of ${b.max} branches · each pays <b>+${formatCash(b.each * 60)}/min</b></div></div>
            <button class="buy" data-act="branch" data-id="${s.def.id}" ${full ? 'disabled' : `data-cost="${b.cost}"`}>${full ? '<small>All</small>Open' : `<small>Open branch</small>${formatCash(b.cost)}`}</button></div>`;
        }
        html += `<div class="note">A branch is a copy of a business in another town, run by its own staff. It pays half of what the original earns, all day, wherever you are.</div>`;
      }
      // Supply contracts appear once the player owns either end of one.
      const deals = CONTRACTS.filter((c) => save.contracts[c.id] || g.sites.some((s) => s.owned && (s.def.id === c.from || s.def.id === c.to)));
      if (g.sites.filter((s) => s.owned).length > 1 && deals.length) {
        const signed = deals.filter((c) => save.contracts[c.id]).length;
        html += `<div class="section split"><span>Supply contracts</span><span>${signed} / ${CONTRACTS.length}</span></div>`;
        const name = (id: string) => esc(BUSINESSES.find((b) => b.id === id)?.name ?? id);
        for (const c of deals) {
          const st = g.contractState(c);
          html += `<div class="row tall ${st.signed ? 'done' : st.ready ? '' : 'muted'}"><div class="row-ico">${st.signed ? ICON.check : ICON[c.icon] ?? ICON.tag}</div>
            <div class="row-main"><div class="row-title">${esc(c.name)}</div>
              <div class="row-sub">${name(c.from)} → ${name(c.to)}</div>
              <div class="row-sub">${esc(c.desc)} · <b>${esc(contractEffect(c))}</b></div>
              ${st.signed || st.ready ? '' : `<span class="status idle">${esc(st.reason)}</span>`}</div>
            <button class="buy" data-act="contract" data-id="${c.id}" ${st.signed ? '' : `data-cost="${c.cost}"`} ${st.ready ? '' : 'disabled'}>${st.signed ? '<small>Signed</small>For good' : `<small>Sign</small>${formatCash(c.cost)}`}</button></div>`;
        }
        html += `<div class="note">One of your businesses supplies another, and the one supplied does better for good. The supplier needs a manager.</div>`;
      }
    } else {
      title = 'Settings';
      html+='<div class="section">Character</div><div class="cast-choice" data-characters></div>';
      void this.release.check();
      html += `<div class="section">Camera view</div>
        <div class="tabs views">${VIEWS.map((v) => `<button class="tab ${save.settings.view === v.id ? 'on' : ''}" data-act="view" data-id="${v.id}" aria-pressed="${save.settings.view === v.id}">${cameraSample(v.id)}${v.name}</button>`).join('')}</div>`;
      const near = ZOOMS.reduce((a, b) => (Math.abs(b.id - save.settings.zoom) < Math.abs(a.id - save.settings.zoom) ? b : a));
      html += `<div class="section">${g.stage.chase ? 'Rear camera distance' : 'Zoom'}</div>
        <div class="tabs views">${ZOOMS.map((v) => `<button class="tab ${near === v ? 'on' : ''}" data-act="zoom" data-id="${v.id}" aria-pressed="${near === v}">${v.name}</button>`).join('')}</div>
        <div class="note">${g.stage.chase ? 'Press V to cycle distances. ' : ''}Pinch or scroll to fine-tune the distance.</div>`;
      for (const key of ['bikeSpeed','vehicleSpeed'] as const) {
        const label=key==='bikeSpeed'?'Bicycle speed':'Cars, buses & boats';
        html+=`<div class="section">${label}</div>
          <div class="tabs views" role="group" aria-label="${label}">${[60,80,100].map(speed=>{
            const active=save.settings[key]===speed;
            return `<button class="tab ${active?'on':''}" data-act="${key}" data-id="${speed}" aria-pressed="${active}">${speed}%</button>`;
          }).join('')}</div>`;
      }
      html+='<div class="note">Choose your top speed. 100% keeps the original speed.</div>';
      const QUALITY = [{ id: 'auto', name: 'Auto' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }] as const;
      html += `<div class="section">Graphics</div>
        <div class="tabs views">${QUALITY.map((v) => `<button class="tab ${save.settings.quality === v.id ? 'on' : ''}" data-act="quality" data-id="${v.id}" aria-pressed="${save.settings.quality === v.id}">${v.name}</button>`).join('')}</div>
        <div class="note">${save.settings.quality === 'low' ? 'Fewer people and no shadows to help older phones run smoothly.'
          : save.settings.quality === 'high' ? 'Sharper detail and shadows. Uses more battery.'
          : 'Adjusts detail automatically to keep movement smooth.'}</div>`;
      html += '<div class="section">Sound & vibration</div><div class="audio-controls">';
      const toggle = (key: 'music' | 'sfx' | 'haptics', label: string, icon: string) => `
        <div class="row"><div class="row-ico">${icon}</div><div class="row-main"><div class="row-title">${label}</div></div>
          <button class="switch ${save.settings[key] ? 'on' : ''}" data-act="toggle" data-id="${key}" role="switch" aria-label="${label}" aria-checked="${save.settings[key]}"><i></i></button></div>`;
      html += toggle('music', 'Music', ICON.music) + toggle('sfx', 'Sound effects', ICON.sound) + toggle('haptics', 'Vibration', ICON.vibrate);
      html += `</div>`;
      html += '<div class="section">Game & privacy</div>';
      html += this.releaseRow();
      if (document.querySelector('.journey-privacy .jp-open')) {
        html += `<div class="row"><div class="row-ico">${ICON.lock}</div><div class="row-main"><div class="row-title">Cookie preferences</div></div>
          <button class="buy" data-act="privacy" aria-label="Manage cookie preferences">Manage</button></div>`;
      }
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
          <div class="note center">Empire Street v${VERSION} · Move with the joystick, WASD or arrows · Hold Shift to run</div>`;
      }
    }
    this.sheetTitle.textContent = title;
    const icon=this.root.querySelector(`[data-open="${this.open}"] svg`);
    if(icon)this.sheetTitle.prepend(icon.cloneNode(true));
    this.sheet.setAttribute('aria-label',title);
    this.root.querySelector('[data-camera]')?.setAttribute('aria-pressed',String(g.stage.chase));
    const navScroll = this.sheetBody.querySelector('.sheet-jumps')?.scrollLeft ?? 0;
    this.sheetBody.innerHTML = html;
    const choices=this.sheetBody.querySelector<HTMLElement>('[data-characters]');
    if(choices){
      const current=g.player.look;
      choices.innerHTML=[...cityCharacters,7,6,5,4,3,2,1,0].map(i=>{
        const {label,look}=cast[i];
        const selected=look.kit?!!current.kit:!current.kit&&look.portrait===current.portrait&&look.shirt===current.shirt;
        return `<button data-act="character" data-id="${i}" aria-pressed="${selected}"><img src="${portraitUrl(i)}" alt="">${label}</button>`;
      }).join('');
    }
    if (this.open === 'missions') this.sheetBody.prepend(this.missionGoal);
    if (this.open === 'map') { streetMap(this.sheetBody,g,this.atlas); this.sheetTitle.after(this.mapClock); }
    if (this.open !== 'map') this.mapClock.remove();
    if (this.open === 'missions') {
      const sections = Array.from(this.sheetBody.querySelectorAll<HTMLElement>(':scope > .section:not(.map-clock), :scope > .district'));
      const nav = document.createElement('nav');
      nav.className = 'sheet-jumps';
      for (const section of sections) {
        const button = document.createElement('button');
        button.textContent = (section.querySelector('.district-head b')?.textContent ?? section.firstElementChild?.textContent ?? section.textContent)?.trim() ?? '';
        if (!button.textContent) continue;
        button.onclick = () => {
          this.sheetBody.scrollTop += section.getBoundingClientRect().top - nav.getBoundingClientRect().bottom - 8;
        };
        nav.append(button);
      }
      if (nav.childElementCount>1) { this.sheetBody.prepend(nav); nav.scrollLeft = navScroll; }
    }
    this.sheetBody.scrollTop = scroll;
    this.refreshAffordable();
  }

  private refreshAffordable() {
    const cash = this.game.save.cash;
    if (this.open === 'rides') this.refreshParkedCars();
    if (this.open === 'map') this.sheetBody.querySelectorAll<HTMLElement>('[data-waiting]').forEach(el => {
      const site = this.game.sites.find(s => s.def.id === el.dataset.waiting);
      if (!site) return;
      const n = this.game.room && !this.game.room.host ? site.save.waiting ?? 0 : site.waitingCustomers;
      const text = n ? ` · ${n} waiting` : '';
      if (el.textContent !== text) el.textContent = text;
    });
    this.sheetBody.querySelectorAll<HTMLButtonElement>('button[data-cost]').forEach((b) => {
      b.classList.toggle('poor', Number(b.dataset.cost) > cash);
    });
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
    if (rows === this.carRows) return;
    this.carRows = rows;
    this.sheetBody.querySelector<HTMLElement>('[data-parked-cars]')!.innerHTML = rows;
  }

  private onAction(e: Event) {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
    if (!btn) return;
    const g = this.game;
    const id = btn.dataset.id ?? '';
    g.audio.unlock();
    const action = btn.dataset.act || '';
    if(action==='character'){
      const slot=Number(id);
      if(!cast[slot])return;
      g.player.look={...cast[slot].look};
      if(g.room)g.room.changeCharacter(slot);
      else try{localStorage.setItem('empire-street-character',id)}catch{}
      this.sheetBody.querySelectorAll('[data-act="character"]').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
      g.audio.tap();
      return;
    }
    if (action === 'online') { g.persist(true,true); location.assign('?online'); return; }
    if (g.room?.action(action,id,btn.dataset.scope || g.activeSite.def.id)) return;
    switch (btn.dataset.act) {
      case 'upgrade': g.buyUpgrade(btn.dataset.scope!, id); break;
      case 'scope': this.upgradeScope = id; g.audio.tap(); this.render(); break;
      case 'train': g.trainStaff(g.activeSite.def.id, id); break;
      case 'claim': g.claimMission(Number(id)); break;
      case 'daily': g.claimDaily(Number(id)); break;
      case 'weekly': g.claimWeekly(Number(id)); break;
      case 'contract': g.signContract(id); break;
      case 'branch': g.openBranch(id); break;
      case 'regional': g.hireRegional(id); break;
      case 'catalogue': this.catalogueOpen=!this.catalogueOpen; this.render(); break;
      case 'room-design': this.roomDesign=id; this.render(); break;
      case 'furnish': g.furnishRoom(btn.dataset.scope!, Number(id)); break;
      case 'style': g.setStyle(btn.dataset.scope!, Number(id)); break;
      case 'find-car': g.homeCars.toggleFinder(Number(id)); this.closeSheet(); break;
      case 'return-car': g.homeCars.returnParked(Number(id)); this.refreshParkedCars(); break;
      case 'transport': g.selectBicycle(id === 'bicycle'); this.closeSheet(); break;
      case 'travel': this.closeSheet(); this.fadeTravel(id); break;
      case 'exchange': g.audio.tap(); this.showExchange(); break;
      case 'toggle': g.setSetting(id as 'music' | 'sfx' | 'haptics', !g.save.settings[id as 'music']); g.audio.tap(); this.render(); break;
      case 'view': g.setView(id as CameraView); g.audio.tap(); this.render(); break;
      case 'bikeSpeed': case 'vehicleSpeed': g.setTravelSpeed(btn.dataset.act,Number(id)); g.audio.tap(); this.render(); break;
      case 'zoom': g.setZoom(Number(id)); g.audio.tap(); this.render(); break;
      case 'quality': g.setQuality(id as 'auto' | 'low' | 'high'); g.audio.tap(); this.render(); break;
      case 'savenow': g.persist(true, true); g.audio.tap(); break;
      case 'choose': this.closeSheet(); this.showChoice(); break;
      case 'bringback': this.bringBack(btn as HTMLButtonElement); break;
      case 'privacy': {
        const opener = document.querySelector<HTMLButtonElement>('.journey-privacy .jp-open');
        if (opener?.getAttribute('aria-expanded') === 'false') opener.click();
        opener?.focus({ preventScroll: true });
        break;
      }
      case 'checkupdate': g.audio.tap(); void this.release.check(true); break;
      case 'code': this.makeCode(); break;
      case 'copycode': this.copyCode(); break;
      case 'checkcode': this.checkCode(); break;
      case 'restore': this.restoreCode(); break;
      case 'reset':
        if (this.confirmReset) g.resetProgress();
        else { this.confirmReset = true; this.render(); }
        break;
    }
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

  /** Where the game is being saved, in the settings sheet. */
  /** The version line at the top of Settings, and whether a newer release is waiting. */
  private releaseRow(): string {
    const r = this.release;
    const status = r.state === 'behind' ? `<span class="status cashy">Version ${esc(r.latest)} is out</span>`
      : r.state === 'current' ? `<span class="status auto">Up to date</span>`
      : r.state === 'checking' ? `<span class="status live">Checking…</span>` : '';
    const sub = r.state === 'behind' ? 'Close the game completely and open it again to get the new version. Your progress is kept.'
      : r.state === 'unknown' ? 'Close the game and open it again to pick up new versions.' : '';
    return `<div class="row tall" data-release><div class="row-ico">${ICON.spark}</div>
      <div class="row-main"><div class="row-title">Version ${VERSION}</div>
        <div class="row-sub">Build ${BUILD} · released ${RELEASED}</div>
        ${status}${sub ? `<div class="row-sub">${sub}</div>` : ''}</div>
      <button class="buy" data-act="checkupdate" ${r.state === 'checking' ? 'disabled' : ''}><small>Check for</small>Update</button></div>`;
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

  // ---- recovery code -----------------------------------------------------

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

  /**
   * The Stock Exchange: the shares held, what a listing would issue now, and the listing itself,
   * which takes a second, explicit tap because it sells every business.
   */
  showExchange() {
    const g = this.game;
    if (!this.modal.hidden) return;
    this.closeSheet();
    const render = (confirm: boolean) => {
      const st = g.ipoState();
      const since = st.listings ? 'since your last listing' : 'in total';
      let body = st.listings
        ? `<div class="ipo-held"><b>${st.shares.toLocaleString('en-US')} shares</b><span>All income ${sharePct(st.mult)}, for good</span></div>`
        : `<p>Take Empire Street public: sell every business to a listed company, start again on Maple Street, and keep shares in it. Every share adds 1% to all income, for good.</p>`;
      if (st.ready) {
        body += `<p class="ipo-offer">Listing now issues <b>${st.gain.toLocaleString('en-US')} new shares</b>. All income goes ${st.listings ? `from ${sharePct(st.mult)} ` : ''}to <b>${sharePct(st.after)}</b>.</p>
          <div class="ipo-split">
            <div><em>You sell</em>${st.owned} ${st.owned === 1 ? 'business' : 'businesses'}, ${formatCash(g.save.cash)} in cash, upgrades, staff, contracts, branches and regional managers</div>
            <div><em>You keep</em>Your home, level, reputation, achievements, challenges, shop styles and stats</div>
          </div>
          ${confirm ? `<button class="buy big danger" data-ipo="list">Sell everything and list</button><small>This starts your empire again. It cannot be undone.</small>`
            : `<button class="buy big" data-ipo="go">Go public</button>`}`;
      } else {
        const frac = Math.min(1, st.earned / st.need);
        body += `<p class="ipo-offer">The exchange lists a company that has earned ${formatCash(st.need)} ${since}. ${formatCash(st.earned)} so far.</p>
          <div class="bar gold"><i style="width:${(frac * 100).toFixed(1)}%"></i></div>`;
      }
      this.modal.innerHTML = `
        <div class="modal-card exchange">
          <div class="modal-ico">${ICON.chart}</div>
          <h3>Stock Exchange</h3>
          ${body}
          <button class="link" data-ipo="close">${st.ready && !confirm ? 'Not now' : confirm ? 'Cancel' : 'Close'}</button>
          <small>A listing issues shares worth the square root of what was earned ${since}, in billions.</small>
        </div>`;
    };
    render(false);
    this.modal.hidden = false;
    g.input.enabled = false;
    g.input.release();
    const close = () => {
      this.modal.hidden = true;
      this.modal.onclick = null;
      g.input.enabled = !this.open;
    };
    this.modal.onclick = (e) => {
      const act = (e.target as HTMLElement).closest<HTMLElement>('[data-ipo]')?.dataset.ipo;
      if (!act) { if (e.target === this.modal) close(); return; }
      g.audio.unlock();
      g.audio.tap();
      if (act === 'close') close();
      else if (act === 'go') render(true);
      else if (act === 'list') { this.modal.querySelectorAll('button').forEach((b) => { b.disabled = true; }); if (!g.goPublic()) close(); }
    };
  }

  /** The first moment of a game that has just gone public. */
  private showListed() {
    const g = this.game;
    const p = g.save.prestige;
    this.modal.innerHTML = `
      <div class="modal-card">
        <div class="modal-ico">${ICON.chart}</div>
        <h3>The bell rings!</h3>
        <p>Empire Street Holdings is listed. You hold <b>${p.shares.toLocaleString('en-US')} shares</b>, and all your income is ${sharePct(1 + p.shares * ECON.ipo.perShare)} for good.</p>
        <div class="modal-amount">x${(1 + p.shares * ECON.ipo.perShare).toFixed(2)}</div>
        <button class="buy big" data-act="collect">Start the new company</button>
        <small>Your level, reputation and achievements came with you. The burger shop is waiting.</small>
      </div>`;
    this.modal.hidden = false;
    g.input.enabled = false;
    this.modal.querySelector('button')!.addEventListener('click', () => {
      g.audio.unlock();
      g.audio.levelUp();
      p.fresh = false;
      g.persist(true);
      this.modal.hidden = true;
      g.input.enabled = !this.open;
      if (g.offline) this.showOffline();
    }, { once: true });
  }

  private showOffline() {
    const off = this.game.offline;
    if (!off) return;
    const h = Math.floor(off.seconds / 3600);
    const m = Math.floor((off.seconds % 3600) / 60);
    this.modal.innerHTML = `
      <div class="modal-card">
        <div class="modal-ico">${ICON.coin}</div>
        <h3>Welcome back!</h3>
        <p>Your managers kept the doors open for ${h > 0 ? `${h}h ` : ''}${m}m.</p>
        <div class="modal-amount">+${formatCash(off.amount)}</div>
        <button class="buy big" data-act="collect">Collect</button>
        <small>Offline earnings are capped at ${this.game.offlineCapHours()} hours.</small>
      </div>`;
    this.modal.hidden = false;
    this.game.input.enabled = false;
    this.modal.querySelector('button')!.addEventListener('click', () => {
      this.game.audio.unlock();
      this.game.collectOffline();
      this.modal.hidden = true;
      this.game.input.enabled = !this.open;
    }, { once: true });
  }

  /** Businesses list for the planned roster (used by the map). */
  static get businessCount() { return BUSINESSES.length + PLANNED.length; }
}

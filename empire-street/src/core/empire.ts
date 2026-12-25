import { setPrefs } from './prefs';
import * as THREE from 'three';
import { DISTRICTS, PLAYER_UPGRADES, STYLES } from '../config/businesses';
import { type ContractDef, CONTRACTS } from '../config/contracts';
import { ECON, formatCash, ipoShares, rankFor, shareMult, tierIndex, upgradeCost, xpForLevel } from '../config/economy';
import { ACHIEVEMENTS, REGIONAL, type RegionalDef } from '../config/meta';
import type { BusinessDef, UnlockDef, UpgradeDef, WeatherKind } from '../config/types';
import type { FloatText, Particles } from '../gfx/fx';
import type { Flights } from '../gfx/items';
import type { Room } from '../online/types';
import type { Player } from '../world/actors';
import { floorUpgrade } from '../world/shop-floors';
import type { Ctx, Site } from '../world/site';
import { GATES } from '../world/street';
import { AudioSystem } from './audio';
import { claimDaily, claimWeekly, localDate, rollDaily, rollWeekly, trackDaily, trackWeekly, weeklyChest, weeklyReward } from './daily';
import { rollMission, trackMission } from './missions';
import { bus, freshSave, type SaveData, totalEarned } from './state';
import { isWinterDay, nextWeather, WEATHER, WEATHER_SECONDS } from './weather';

export interface Goal { key: string; text: string; cost: number; x: number; z: number; site: Site }

export type EventKind = 'festival' | 'payday' | 'critic' | 'powercut';
/** A timed street event. `t` counts down in game seconds. */
export interface StreetEvent { kind: EventKind; t: number; total: number; label: string }

export function rand(a: number, b: number) { return a + Math.random() * (b - a); }
/** How close the player has to come to a shop's waste bin to tip everything they carry into it. */
const BIN_REACH = 0.65;
const vBin = new THREE.Vector3();

/** The parts of a shop's surroundings that are about money and custom rather than about the place it stands in. */
type EconomyCtx = Pick<Ctx, 'addCash' | 'addXp' | 'track' | 'setFlag' | 'isRush' | 'hourTraffic' | 'eventTraffic' | 'eventPrice'
  | 'weatherTraffic' | 'districtOpen' | 'powerOut' | 'awayEfficiency' | 'reputationPrice' | 'shareMult' | 'reputationVip'
  | 'addReputation' | 'toast' | 'onCritic' | 'onUnlock'>;

/**
 * Everything about running the businesses that does not depend on where they stand: money, levels,
 * challenges, contracts, reputation, events, the next goal, the day and what is earned while away.
 * The original street (`Game`) and the valley both run on it, each with its own save.
 */
export abstract class Empire {
  save!: SaveData;
  readonly audio = new AudioSystem();
  player!: Player;
  sites: Site[] = [];
  activeSite!: Site;
  room: Room | null = null;
  floats!: FloatText;
  protected particles!: Particles;
  flights!: Flights;

  /** Tests and debugging: holds the season at winter or summer; null follows the calendar. */
  seasonOverride: 'winter' | 'summer' | null = null;
  goal: Goal | null = null;
  timeScale = 1;
  /** Rolling income in $/s, used to size mission rewards. */
  incomeRate = 0;
  offline: { amount: number; seconds: number } | null = null;
  /** The street event that is running, if any. */
  event: StreetEvent | null = null;
  /** Seconds until the next street event starts. */
  eventTimer = rand(ECON.events.gap[0], ECON.events.gap[1]) * 0.6;
  /** Tests can pin the calendar day used for daily challenges. */
  dateOverride: string | null = null;
  /** The shop whose breaker cabinet ends the power cut that is running. */
  powerSite: Site | null = null;
  private fixT = 0;
  private sparkT = 0;
  private floatAcc = 0;
  private floatTimer = 0;
  private coinIdx = 0;
  private coinTimer = 0;
  private incomeWindow = 0;
  private incomeTimer = 0;
  private wasRush = false;
  /** Part of the day on the last frame, to say when night falls and when the morning rush starts. */
  private wasPhase: 'night' | 'morning' | 'day' | '' = '';
  protected goalTimer = 0;
  private metaTimer = 0;
  private dateTimer = 0;
  private saveTimer = 0;
  /** How many districts past the first are open, counting from the west. */
  protected openGates = 0;

  // ---- what each world does its own way --------------------------------------

  abstract persist(urgent?: boolean, leaving?: boolean): void;
  /** Restarts the page with `save` as this device's game. */
  protected abstract switchTo(save: SaveData): void;
  /** How many hours of offline earnings are paid. */
  abstract offlineCapHours(): number;
  /** Something was bought at a shop: whatever stands around it may have to change. */
  protected abstract onUnlock(site: Site, id: string, def: UnlockDef): void;
  /** What the player's home adds to every sale (1 for no home). */
  protected homeMult(): number { return 1; }
  /** Another district has opened. */
  protected onDistrictOpened() {}
  /** Every second or so: hints that depend on the place. */
  protected hints() {}

  /** The money and custom half of what every shop is given to work with. */
  protected economy(): EconomyCtx {
    const district = (def: BusinessDef) => def.district ?? 'neighborhood';
    return {
      addCash: (a, x, z, quiet) => this.addCash(a, x, z, quiet),
      addXp: (n) => this.addXp(n),
      track: (type, n) => this.track(type, n),
      setFlag: (key) => { if (!this.save.flags[key]) { this.save.flags[key] = true; this.goalTimer = 0; } },
      isRush: () => this.isRush(),
      hourTraffic: (def) => this.hourTraffic(def.id),
      eventTraffic: () => (this.event?.kind === 'festival' ? ECON.events.festival.traffic : 1),
      eventPrice: () => (this.event?.kind === 'payday' ? ECON.events.payday.price : 1),
      weatherTraffic: (def) => {
        const rain = def.weather?.rain ?? 1;
        if (this.weather === 'drizzle') return (1 + rain) / 2;
        if (this.weather === 'squall') return rain;
        return def.weather?.[this.weather] ?? 1;
      },
      districtOpen: (id) => this.districtOpen(id),
      powerOut: () => this.event?.kind === 'powercut',
      awayEfficiency: (def) => this.awayEfficiency(def),
      reputationPrice: (def) => this.reputationState(district(def)).price,
      shareMult: () => shareMult(this.save.prestige.shares) * this.homeMult(),
      reputationVip: (def) => this.reputationState(district(def)).vip,
      addReputation: (def, points) => this.addReputation(district(def), points),
      toast: (text, kind) => bus.emit('toast', { text, kind }),
      onCritic: (site, happy) => this.onCritic(site, happy),
      onUnlock: (site, id, def) => this.onUnlock(site, id, def),
    };
  }

  // ---- the passing of time ---------------------------------------------------

  /** Coins ringing up and the running total floating over the player's head. */
  protected tickTill(dt: number) {
    if (this.coinTimer > 0) { this.coinTimer -= dt; if (this.coinTimer <= 0) this.coinIdx = 0; }
    this.floatTimer -= dt;
    if (this.floatAcc > 0 && this.floatTimer <= 0) {
      this.floats.show(this.player.x, this.player.y + 2.3, this.player.z, '+' + formatCash(this.floatAcc), 'cash');
      this.floatAcc = 0;
      this.floatTimer = 0.28;
    }
  }

  /** The clock, the rush and the parts of the day. */
  protected tickDay(dt: number) {
    const save = this.save;
    save.stats.playTime += dt;
    save.clock += dt / ECON.day.length;
    if (save.clock >= 1) { save.clock -= 1; this.newDay(); }
    const rush = this.isRush();
    if (rush && !this.wasRush) bus.emit('toast', { text: 'Rush hour! Customers are pouring in', kind: 'red' });
    this.wasRush = rush;
    this.announcePhase();
  }

  /** Income, the next goal, events and the weather. Runs after the shops have had their turn. */
  protected tickBusiness(dt: number) {
    this.incomeTimer += dt;
    if (this.incomeTimer >= 5) {
      this.incomeRate = this.incomeRate * 0.7 + (this.incomeWindow / this.incomeTimer) * 0.3;
      this.incomeWindow = 0;
      this.incomeTimer = 0;
    }
    this.goalTimer -= dt;
    if (this.goalTimer <= 0) { this.goalTimer = 0.4; this.updateGoal(); }
    this.updateEvents(dt);
    this.updateWorld(dt);
  }

  /** Achievements, the calendar day and the regular save. */
  protected tickRecords(dt: number) {
    this.metaTimer -= dt;
    if (this.metaTimer <= 0) { this.metaTimer = 1.5; this.checkAchievements(); this.hints(); }
    this.dateTimer -= dt / this.timeScale;
    if (this.dateTimer <= 0) { this.dateTimer = 20; this.refreshDaily(); }
    this.saveTimer += dt / this.timeScale;
    if (this.saveTimer > 5) { this.saveTimer = 0; this.persist(); }
  }

  private updateWorld(dt: number) {
    const n = this.countGates();
    if (n > this.openGates) {
      const first = this.openGates === 0;
      this.openGates = n;
      this.onDistrictOpened();
      for (const s of this.sites) s.refreshPads();
      if (first) this.save.weather = { kind: 'sunny', t: rand(WEATHER_SECONDS[0], WEATHER_SECONDS[1]) };
      this.audio.levelUp();
      bus.emit('toast', { text: GATES[n - 1].opened, kind: 'gold' });
      bus.emit('change');
      return;
    }
    if (!this.gateOpen) return;
    this.save.weather.t -= dt;
    if (this.save.weather.t <= 0) this.setWeather(nextWeather(this.save.weather.kind, Math.random(), this.isWinter));
  }

  /** Anyone carrying stock who walks up to a shop's bin tips it all in. */
  protected tickBins() {
    for (const visitor of this.room ? [this.player, ...this.room.friends] : [this.player]) {
      if (!visitor.stack.count) continue;
      for (const s of this.sites) {
        if (!s.owned) continue;
        const b = s.toWorld(s.bin);
        if (Math.hypot(visitor.x - b.x, visitor.z - b.z) < BIN_REACH) { this.binAll(b, visitor); break; }
      }
    }
  }

  // ---- economy ------------------------------------------------------------

  /** bonus = rewards and offline payouts: banked, but not counted as business income. */
  addCash(amount: number, _x: number, _z: number, quiet = false, bonus = false) {
    if (amount <= 0) return;
    this.save.cash += amount;
    this.save.lifetime += amount;
    this.save.stats.collected += amount;
    if (!bonus) {
      this.incomeWindow += amount;
      this.track('earn', amount);
    }
    if (!quiet) this.cashFeedback(amount);
  }

  cashFeedback(amount: number) {
    this.floatAcc += amount;
    this.coinIdx++;
    this.coinTimer = 0.6;
    this.audio.coin(this.coinIdx);
    this.audio.haptic(5);
  }

  spend(amount: number): boolean {
    if (this.save.cash < amount) { this.audio.deny(); return false; }
    this.save.cash -= amount;
    return true;
  }

  addXp(n: number) {
    this.save.xp += n;
    let need = xpForLevel(this.save.level);
    while (this.save.xp >= need) {
      this.save.xp -= need;
      this.save.level++;
      need = xpForLevel(this.save.level);
      this.audio.levelUp();
      this.particles.burst(this.player.x, 2, this.player.z, [0xffc93c, 0xffffff, 0x4c8df6], 26, 3.6, 0.13);
      bus.emit('toast', { text: `Level ${this.save.level}! +${Math.round(ECON.xp.levelCashBonus * 100)}% income`, kind: 'gold' });
    }
  }

  track(type: string, n: number) {
    if (type === 'delivery') this.save.stats.deliveries += n;
    if (trackMission(this.save, type, n)) {
      this.audio.chime();
      bus.emit('toast', { text: 'Mission complete! Claim your reward', kind: 'green' });
      bus.emit('change');
    }
    if (trackDaily(this.save, type, n)) {
      this.audio.chime();
      bus.emit('toast', { text: 'Daily challenge complete! Claim your reward', kind: 'green' });
      bus.emit('change');
    }
    if (trackWeekly(this.save, type, n)) {
      this.audio.chime();
      bus.emit('toast', { text: 'Weekly challenge complete! Claim your reward', kind: 'green' });
      bus.emit('change');
    }
  }

  today(): string { return this.dateOverride ?? localDate(); }

  /** Rolls a fresh set of challenges if the calendar day has changed, and a fresh week on a Monday. */
  refreshDaily() {
    if (rollWeekly(this.save, this.incomeRate, this.today())) {
      bus.emit('toast', { text: 'A new week of challenges has started', kind: 'blue' });
      bus.emit('change');
    }
    if (!rollDaily(this.save, this.incomeRate, this.today())) return;
    bus.emit('toast', { text: 'New daily challenges are in', kind: 'blue' });
    bus.emit('change');
  }

  /** What weekly task `index` pays if claimed now. */
  weeklyReward(index: number): number { return weeklyReward(this.save, this.incomeRate, this.save.weekly.tasks[index]); }

  weeklyChest(): number { return weeklyChest(this.save, this.incomeRate); }

  claimWeekly(index: number) {
    const { amount, chest } = claimWeekly(this.save, this.incomeRate, index);
    if (amount <= 0) return;
    this.addCash(amount + chest, this.player.x, this.player.z, false, true);
    this.addXp(15);
    this.audio.upgrade();
    if (chest > 0) {
      this.audio.levelUp();
      this.particles.burst(this.player.x, 2, this.player.z, [0xffc93c, 0xa36bf2, 0xffffff], 36, 4, 0.14);
      bus.emit('toast', { text: `Week complete! Bonus chest: +${formatCash(chest)}`, kind: 'gold' });
    }
    bus.emit('change');
    this.persist(true);
  }

  /** Where a contract stands: signed, ready to sign, or what is still missing. */
  contractState(c: ContractDef): { signed: boolean; ready: boolean; reason: string } {
    const from = this.sites.find((s) => s.def.id === c.from);
    const to = this.sites.find((s) => s.def.id === c.to);
    if (this.save.contracts[c.id]) return { signed: true, ready: false, reason: '' };
    if (!from || !to) return { signed: false, ready: false, reason: 'Not available' };
    if (!from.owned) return { signed: false, ready: false, reason: `Buy ${from.def.name} first` };
    if (!to.owned) return { signed: false, ready: false, reason: `Buy ${to.def.name} first` };
    if (!from.hasManager) return { signed: false, ready: false, reason: `${from.def.name} needs a manager to send the goods` };
    return { signed: false, ready: true, reason: '' };
  }

  signContract(id: string) {
    const c = CONTRACTS.find((x) => x.id === id);
    if (!c || !this.contractState(c).ready || !this.spend(c.cost)) return;
    this.save.contracts[id] = true;
    this.sites.find((s) => s.def.id === c.to)!.applyUpgrades();
    this.audio.upgrade();
    this.audio.levelUp();
    this.particles.burst(this.player.x, 2, this.player.z, [0x4c8df6, 0xffc93c, 0xffffff], 24, 3.4, 0.12);
    this.player.hop = 1;
    bus.emit('toast', { text: `Contract signed: ${c.name}`, kind: 'gold' });
    bus.emit('change');
    this.persist(true);
  }

  /** Where a business stands on branches: how many it has, what the next costs, and what each pays per second. */
  branchState(site: Site): { count: number; max: number; cost: number; each: number; ready: boolean } {
    const f = ECON.franchise;
    const count = this.save.branches[site.def.id] ?? 0;
    const manager = site.def.staff.find((s) => s.role === 'manager');
    const cost = manager && count < f.max ? Math.round(manager.unlock.cost * f.ofManager * f.growth ** count) : 0;
    return { count, max: f.max, cost, each: site.estimateProfit() * f.share, ready: site.owned && site.hasManager && cost > 0 };
  }

  openBranch(siteId: string) {
    const site = this.sites.find((s) => s.def.id === siteId);
    if (!site) return;
    const st = this.branchState(site);
    if (!st.ready || !this.spend(st.cost)) return;
    this.save.branches[siteId] = st.count + 1;
    this.audio.upgrade();
    this.audio.levelUp();
    this.particles.burst(this.player.x, 2, this.player.z, [0x57c785, 0xffc93c, 0xffffff], 24, 3.4, 0.12);
    this.player.hop = 1;
    bus.emit('toast', { text: `${site.def.name} opened branch ${st.count + 1}: +${formatCash(st.each * 60)}/min`, kind: 'gold' });
    bus.emit('change');
    this.persist(true);
  }

  /** Where a district stands: its tier, what the tier is worth, and how far it is to the next one. */
  reputationState(district: string): { points: number; tier: number; name: string; price: number; vip: number; next: { name: string; points: number } | null; progress: number } {
    const tiers = ECON.reputation.tiers;
    const points = this.save.reputation[district] ?? 0;
    const tier = tierIndex(points);
    const t = tiers[tier];
    const next = tiers[tier + 1] ?? null;
    const progress = next ? (points - t.points) / (next.points - t.points) : 1;
    return { points, tier, name: t.name, price: t.price, vip: t.vip, next: next ? { name: next.name, points: next.points } : null, progress };
  }

  /** Adds reputation to a district (or takes some away: a tier, once reached, is kept). */
  addReputation(district: string, points: number) {
    const tiers = ECON.reputation.tiers;
    const before = this.save.reputation[district] ?? 0;
    const tier = tierIndex(before);
    const after = Math.max(tiers[tier].points, before + points);
    this.save.reputation[district] = after;
    const now = tierIndex(after);
    if (now <= tier) return;
    // Prices across the district go up with the new tier.
    for (const s of this.sites) if ((s.def.district ?? 'neighborhood') === district) s.applyUpgrades();
    const name = DISTRICTS.find((d) => d.id === district)?.name ?? 'The district';
    this.audio.levelUp();
    bus.emit('toast', { text: `${name} is now ${tiers[now].name}: +${Math.round((tiers[now].price - 1) * 100)}% prices there`, kind: 'gold' });
    bus.emit('change');
  }

  /** What managed businesses nobody is watching add to their districts over `days` game days. */
  protected passiveReputation(days: number, share = 1) {
    const r = ECON.reputation;
    for (const s of this.sites) {
      if (!s.owned || !s.hasManager || s.live) continue;
      this.addReputation(s.def.district ?? 'neighborhood', (this.hasRegional(s.def) ? r.regionalPerDay : r.managedPerDay) * days * share);
    }
  }

  protected hasRegional(def: BusinessDef): boolean {
    return !!this.save.regional[def.district ?? 'neighborhood'];
  }

  /** The share of its estimated profit a managed business earns while the player is elsewhere. */
  awayEfficiency(def: BusinessDef): number {
    return this.hasRegional(def) ? ECON.automation.regionalAway : ECON.automation.awayEfficiency;
  }

  offlineEfficiency(def: BusinessDef): number {
    return this.hasRegional(def) ? ECON.automation.regionalOffline : ECON.automation.offlineEfficiency;
  }

  /**
   * Where a district stands on its regional manager. `gain` is the extra income per second the
   * district would bring in while the player is elsewhere.
   */
  regionalState(r: RegionalDef): { hired: boolean; ready: boolean; owned: number; managed: number; total: number; gain: number } {
    // The shops across the road are optional buys: they count once owned.
    const sites = this.sites.filter((s) => (s.def.district ?? 'neighborhood') === r.district && (!s.south || s.owned));
    const owned = sites.filter((s) => s.owned).length;
    const managed = sites.filter((s) => s.owned && s.hasManager).length;
    const hired = !!this.save.regional[r.district];
    const a = ECON.automation;
    const gain = sites.reduce((n, s) => n + (s.owned && s.hasManager ? s.estimateProfit() * (a.regionalAway - a.awayEfficiency) : 0), 0);
    return { hired, ready: !hired && sites.length > 0 && managed === sites.length, owned, managed, total: sites.length, gain };
  }

  hireRegional(district: string) {
    const r = REGIONAL.find((x) => x.district === district);
    if (!r) return;
    const st = this.regionalState(r);
    if (!st.ready || !this.spend(r.cost)) return;
    this.save.regional[district] = true;
    this.audio.upgrade();
    this.audio.levelUp();
    this.particles.burst(this.player.x, 2, this.player.z, [0x4c8df6, 0xffc93c, 0xffffff], 24, 3.4, 0.12);
    this.player.hop = 1;
    bus.emit('toast', { text: `${r.title} hired: ${DISTRICTS.find((d) => d.id === district)?.name ?? 'the district'} now runs at ${Math.round(ECON.automation.regionalAway * 100)}% without you`, kind: 'gold' });
    bus.emit('change');
    this.persist(true);
  }

  claimDaily(index: number) {
    const { amount, fullHouse } = claimDaily(this.save, index);
    if (amount <= 0) return;
    this.addCash(amount, this.player.x, this.player.z, false, true);
    this.addXp(6);
    this.audio.upgrade();
    this.track('daily', 1);
    if (fullHouse) {
      this.particles.burst(this.player.x, 2, this.player.z, [0xffc93c, 0xff7a59, 0xffffff], 30, 3.8, 0.13);
      bus.emit('toast', { text: `All of today's challenges done! Streak: ${this.save.daily.streak} day${this.save.daily.streak === 1 ? '' : 's'}`, kind: 'gold' });
    }
    bus.emit('change');
    this.persist();
  }

  /** Grants at most one newly earned achievement per call so the toasts do not pile up. */
  protected checkAchievements(quiet = false) {
    const save = this.save;
    for (const a of ACHIEVEMENTS) {
      if (save.achievements[a.id] || a.value(save) < a.target) continue;
      if (quiet && a.live) continue; // paid and announced once play starts
      save.achievements[a.id] = true;
      if (quiet) continue;
      this.addCash(a.reward, this.player.x, this.player.z, false, true);
      this.audio.levelUp();
      this.particles.burst(this.player.x, 2, this.player.z, [0xffc93c, 0xffffff, 0xa36bf2], 22, 3.4, 0.12);
      bus.emit('toast', { text: `Achievement: ${a.name} · +${formatCash(a.reward)}`, kind: 'gold' });
      bus.emit('change');
      return;
    }
  }

  setStyle(siteId: string, index: number) {
    const site = this.sites.find((s) => s.def.id === siteId);
    const style = STYLES[index];
    if (!site || !site.owned || !style || style.level > this.save.level || site.save.style === index) return;
    site.setStyle(index);
    this.audio.upgrade();
    bus.emit('toast', { text: `${site.def.name} repainted: ${style.name}`, kind: 'blue' });
    bus.emit('change');
    this.persist();
  }

  /** Debug and test hook: start a specific event right now. */
  startEvent(kind: EventKind): boolean {
    const cfg = ECON.events;
    const site = this.activeSite;
    if (this.event || !site.owned) return false;
    if (kind === 'critic') {
      if (!site.spawnCritic()) return false;
      this.event = { kind, t: cfg.critic.seconds, total: cfg.critic.seconds, label: 'Food critic visiting' };
      bus.emit('toast', { text: `A food critic is visiting ${site.def.name}. Serve them fast!`, kind: 'gold' });
    } else if (kind === 'festival') {
      this.event = { kind, t: cfg.festival.seconds, total: cfg.festival.seconds, label: 'Street festival' };
      bus.emit('toast', { text: 'Street festival! The whole town is out', kind: 'red' });
    } else if (kind === 'powercut') {
      // A manager gets round to the breaker after a while; without one the wait is longer.
      const seconds = site.hasManager ? cfg.powercut.managed : cfg.powercut.seconds;
      this.event = { kind, t: seconds, total: seconds, label: 'Power cut' };
      this.powerSite = site;
      this.fixT = 0;
      this.goalTimer = 0;
      bus.emit('toast', { text: `Power cut! Reset the breaker outside ${site.def.name}`, kind: 'red' });
    } else {
      this.event = { kind, t: cfg.payday.seconds, total: cfg.payday.seconds, label: `Payday ×${cfg.payday.price}` };
      bus.emit('toast', { text: `Payday! Customers pay ×${cfg.payday.price} for a while`, kind: 'green' });
    }
    this.save.stats.events++;
    this.track('event', 1);
    this.audio.chime();
    bus.emit('change');
    return true;
  }

  /** Ends a power cut. `byHand`: the player reset the breaker, which pays a bonus. */
  protected restorePower(byHand: boolean) {
    const site = this.powerSite;
    this.event = null;
    this.powerSite = null;
    this.goalTimer = 0;
    if (byHand && site) {
      const bonus = Math.max(100, Math.round(this.incomeRate * ECON.events.powercut.rewardSeconds));
      this.save.stats.breakers++;
      this.addCash(bonus, this.player.x, this.player.z, false, true);
      this.addXp(4);
      this.audio.levelUp();
      const meter = site.worldMeter();
      this.particles.burst(meter.x, 1.5, meter.z, [0xffc93c, 0xffffff, 0x57c785], 24, 3.4, 0.12);
      bus.emit('toast', { text: `Power restored! +${formatCash(bonus)}`, kind: 'gold' });
    } else {
      bus.emit('toast', { text: site?.hasManager ? 'Your manager reset the breaker. The power is back' : 'The power is back on', kind: 'blue' });
    }
    bus.emit('change');
  }

  protected onCritic(site: Site, happy: boolean) {
    if (this.event?.kind !== 'critic') return;
    this.event = null;
    const cfg = ECON.events.critic;
    if (happy) {
      site.save.rating = Math.min(5, site.save.rating + cfg.ratingGain);
      this.save.stats.critics++;
      const bonus = Math.max(100, Math.round(this.incomeRate * cfg.rewardSeconds));
      this.addCash(bonus, this.player.x, this.player.z, false, true);
      this.audio.levelUp();
      this.particles.burst(this.player.x, 2, this.player.z, [0xffc93c, 0xffffff], 20, 3.2, 0.12);
      bus.emit('toast', { text: `Rave review! Rating up, +${formatCash(bonus)}`, kind: 'gold' });
    } else {
      site.save.rating = Math.max(1, site.save.rating - cfg.ratingLoss);
      bus.emit('toast', { text: 'The critic left unimpressed. Rating down', kind: 'red' });
    }
    bus.emit('change');
  }

  protected updateEvents(dt: number) {
    if (this.event) {
      this.event.t -= dt;
      if (this.event.kind === 'powercut') {
        const box = this.powerSite!.worldMeter(), stand = this.powerSite!.worldMeter(0.7);
        this.sparkT -= dt;
        if (this.sparkT <= 0) {
          this.sparkT = rand(0.25, 0.6);
          this.particles.burst(box.x + rand(-0.2, 0.2), 1.35, box.z, [0xffe066, 0xffffff, 0x8fd3ff], 4, 2.4, 0.07);
        }
        // Standing at the cabinet for a moment resets the breaker.
        const atBox = (p: Player) => Math.hypot(p.x-stand.x, p.z-stand.z) < 1.25;
        const near = atBox(this.player) || this.room?.friends.some(atBox);
        this.fixT = near ? this.fixT + dt : 0;
        if (this.fixT >= ECON.events.powercut.fixSeconds) { this.restorePower(true); return; }
        if (this.event.t <= 0) this.restorePower(false);
        return;
      }
      if (this.event.t <= 0) {
        if (this.event.kind !== 'critic') bus.emit('toast', { text: `${this.event.label} is over`, kind: 'blue' });
        this.event = null;
      }
      return;
    }
    if (this.save.level < ECON.events.minLevel) return;
    this.eventTimer -= dt;
    if (this.eventTimer > 0) return;
    const kinds: EventKind[] = ['festival', 'payday', 'critic', 'powercut'];
    const started = this.startEvent(kinds[Math.floor(Math.random() * kinds.length)]);
    // Nowhere to hold it right now (e.g. the critic found a full queue): try again shortly.
    this.eventTimer = started ? rand(ECON.events.gap[0], ECON.events.gap[1]) : 20;
  }

  /** A district opens for good once enough has been earned over the whole game. */
  districtOpen(id: string | undefined): boolean {
    if (!id) return true;
    const d = DISTRICTS.find((x) => x.id === id);
    return !!d && this.save.lifetime >= d.requires;
  }

  /** Gates open one after another from the west; a gate stays shut while the one before it is. */
  protected countGates(): number {
    let n = 0;
    while (n < GATES.length && this.districtOpen(GATES[n].district)) n++;
    return n;
  }

  /** True once Commercial Street, the first district past the first gate, is open. */
  protected get gateOpen(): boolean {
    return this.openGates > 0;
  }

  /** What the sky is doing. There is no weather to speak of until Commercial Street opens. */
  get weather(): WeatherKind {
    return this.gateOpen ? this.save.weather.kind : 'sunny';
  }

  protected get wetWeather() {
    const w=this.weather;
    return w==='rain' || w==='snow' || w==='drizzle' || w==='squall';
  }

  /** Winter: the last days of every game year, once Commercial Street is open. */
  get isWinter(): boolean {
    if (!this.gateOpen) return false;
    return this.seasonOverride ? this.seasonOverride === 'winter' : isWinterDay(this.save.day);
  }

  /** Changes the weather now. Normally it changes by itself; tests and events call this. */
  setWeather(kind: WeatherKind, seconds = rand(WEATHER_SECONDS[0], WEATHER_SECONDS[1])) {
    this.save.weather = { kind, t: seconds };
    if (!this.gateOpen) return;
    bus.emit('toast', { text: WEATHER[kind].toast, kind: WEATHER[kind].kind });
    bus.emit('change');
  }

  /** Everything the player is carrying goes in the bin, so their hands are free for the next shop. */
  binAll(at: { x: number; z: number }, pl = this.player) {
    const n = pl.stack.count;
    if (!n) return;
    const top = new THREE.Vector3(at.x, 0.8, at.z);
    for (let i = 0; pl.stack.count > 0; i++) {
      const it = pl.stack.items[pl.stack.count - 1];
      const kind = pl.stack.remove(it.product, vBin)!;
      this.flights.launch(kind, vBin.clone(), top, null, 0.24, 0.8, Math.min(i, 12) * 0.03);
    }
    this.audio.clean();
    this.audio.haptic(10);
    this.floats.show(at.x, 1.7, at.z, n === 1 ? 'Binned' : `Binned ${n}`, 'bad');
    this.save.stats.binned += n;
    this.save.flags['@bin'] = true;
  }

  /** What a listing at the Stock Exchange would issue right now, and whether one can be made. */
  ipoState() {
    const p = this.save.prestige;
    const earned = this.save.lifetime;
    const gain = ipoShares(earned);
    return {
      listings: p.listings, shares: p.shares, mult: shareMult(p.shares),
      earned, need: ECON.ipo.minEarned, gain, after: shareMult(p.shares + gain),
      ready: earned >= ECON.ipo.minEarned && gain > 0,
      owned: this.sites.filter((s) => s.owned).length,
      open: this.districtOpen('financial'),
    };
  }

  /** The line running along the Stock Exchange's ticker board. */
  tickerText(): string {
    const p = this.save.prestige;
    if (!p.listings) return 'EMPIRE STREET HOLDINGS · NOT LISTED YET';
    const mult = shareMult(p.shares);
    return `EMPIRE STREET HOLDINGS · ${p.shares.toLocaleString('en-US')} SHARES · INCOME x${mult >= 100 ? mult.toFixed(0) : mult.toFixed(2)}`;
  }

  /**
   * Sells every business to a newly listed company and starts the player again on Maple Street,
   * holding the shares it issued. Kept: level, reputation, achievements, challenges, styles,
   * stats and settings. The page restarts with the new game. False if a listing cannot be made.
   */
  goPublic(): boolean {
    if (this.room?.action('ipo','','')) return true;
    const st = this.ipoState();
    if (!st.ready) return false;
    for (const s of this.sites) s.persist();
    const old = this.save;
    const next = freshSave();
    next.id = old.id;
    next.xp = old.xp;
    next.level = old.level;
    next.flags = old.flags;
    next.achievements = old.achievements;
    next.daily = old.daily;
    next.weekly = old.weekly;
    next.reputation = old.reputation;
    next.stats = old.stats;
    next.settings = old.settings;
    next.day = old.day;
    next.clock = old.clock;
    next.weather = { kind: 'sunny', t: 0 };
    next.missions = { active: [], done: old.missions.done, nextId: old.missions.nextId };
    next.glassworks = old.glassworks;
    next.railway = old.railway;
    next.railwayPaid = old.railwayPaid;
    next.glassPaid = old.glassPaid;
    next.home = old.home; // the player's own home is not the company's to list
    for (const id of Object.keys(next.sites)) next.sites[id].style = old.sites[id]?.style ?? 0;
    next.prestige = { listings: old.prestige.listings + 1, shares: old.prestige.shares + st.gain, earned: totalEarned(old), fresh: true };
    this.switchTo(next);
    return true;
  }

  claimMission(id: number) {
    const i = this.save.missions.active.findIndex((m) => m.id === id);
    const m = this.save.missions.active[i];
    if (!m || m.progress < m.target) return;
    this.save.missions.done++;
    this.track('mission', 1);
    this.save.missions.active.splice(i, 1, rollMission(this.save, this.incomeRate));
    this.addCash(m.reward, this.player.x, this.player.z, false, true);
    this.addXp(m.xp);
    this.audio.upgrade();
    bus.emit('change');
  }

  upgradeInfo(scope: string, def: UpgradeDef) {
    const level = scope === 'player' ? (this.save.playerUp[def.id] ?? 0) : (this.save.sites[scope].upgrades[def.id] ?? 0);
    return { level, cost: upgradeCost(def.base, def.growth, level) };
  }

  buyUpgrade(scope: string, id: string) {
    const site = this.sites.find((s) => s.def.id === scope);
    const addingFloor = id === floorUpgrade.id && !!site;
    if (addingFloor && (!site.owned || site.upgradeLevel(id)>=2)) return;
    const def = addingFloor ? floorUpgrade : scope === 'player' ? PLAYER_UPGRADES.find((u) => u.id === id) : site?.def.upgrades.find((u) => u.id === id);
    if (!def) return;
    const { level, cost } = this.upgradeInfo(scope, def);
    if (!this.spend(cost)) return;
    if (scope === 'player') this.save.playerUp[id] = level + 1;
    else { site!.save.upgrades[id] = level + 1; site!.applyUpgrades(); }
    this.save.stats.upgrades++;
    this.track('upgrade', 1);
    this.audio.upgrade();
    this.particles.burst(this.player.x, 1.8, this.player.z, [0x57c785, 0xffc93c, 0xffffff], 14, 2.6, 0.11);
    this.player.hop = 1;
    bus.emit('change');
  }

  trainStaff(siteId: string, staffId: string) {
    const site = this.sites.find((s) => s.def.id === siteId);
    const info = site?.staffInfo(staffId);
    if (!site || !info || !this.spend(info.trainCost)) return;
    site.trainStaff(staffId);
    this.audio.upgrade();
    bus.emit('change');
  }

  setSetting(key: 'music' | 'sfx' | 'haptics', on: boolean) {
    this.save.settings[key] = on; setPrefs({ [key]: on });
    this.audio.sfxOn = this.save.settings.sfx;
    this.audio.musicOn = this.save.settings.music;
    this.audio.hapticsOn = this.save.settings.haptics;
    this.audio.applySettings();
    this.persist();
  }

  get rank() { return rankFor(totalEarned(this.save)); }

  isRush(): boolean {
    const c = this.save.clock;
    return this.save.lifetime > 400 && ECON.day.rush.some(([a, b]) => c >= a && c < b);
  }

  /** Night (from dusk, past midnight, to dawn), the morning commute, or the rest of the day. */
  dayPhase(): 'night' | 'morning' | 'day' {
    const c = this.save.clock;
    const [n0, n1] = ECON.hours.night;
    if (c >= n0 || c < n1) return 'night';
    const [m0, m1] = ECON.hours.morning;
    return c >= m0 && c < m1 ? 'morning' : 'day';
  }

  /** How busy a business is at this time of day, by its kind of hours (1 for a business with none). */
  hourTraffic(id: string): number {
    const kind = ECON.hours.kinds[id];
    return kind ? ECON.hours.profiles[kind][this.dayPhase()] : 1;
  }

  /** What changes at nightfall and in the morning, said once as it happens. */
  protected announcePhase() {
    const phase = this.dayPhase();
    const was = this.wasPhase;
    this.wasPhase = phase;
    if (!was || was === phase || this.save.lifetime <= 400) return;
    const names = (kind: string) => this.sites.filter((s) => s.owned && ECON.hours.kinds[s.def.id] === kind).map((s) => s.def.name);
    const list = (a: string[]) => (a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
    if (phase === 'night') {
      const late = names('late');
      const shops = names('retail').length > 0;
      const crowd = `Night falls: a late-night crowd heads for ${list(late)}`;
      if (late.length) bus.emit('toast', { text: crowd + (shops ? (crowd.endsWith('.') ? ' ' : '. ') + 'The shops go quiet' : ''), kind: 'gold' });
      else if (shops) bus.emit('toast', { text: 'Night falls: the shops go quiet until morning', kind: 'gold' });
    } else if (phase === 'morning') {
      const early = names('early');
      if (early.length) bus.emit('toast', { text: `Morning rush: commuters queue at ${list(early)}`, kind: 'gold' });
    }
  }

  /** Total automated income per second from businesses the player is not standing in. */
  awayIncome(): number {
    let total = 0;
    for (const s of this.sites) {
      if (!s.owned || !s.hasManager) continue;
      const est = s.estimateProfit();
      if (!s.live) total += est * this.awayEfficiency(s.def);
      total += est * ECON.franchise.share * (this.save.branches[s.def.id] ?? 0);
    }
    return total;
  }

  protected computeOffline() {
    const elapsed = (Date.now() - this.save.lastSeen) / 1000;
    this.save.lastSeen = Date.now();
    if (elapsed < ECON.automation.offlineMinSeconds) return;
    const seconds = Math.min(elapsed, this.offlineCapHours() * 3600);
    let perSec = 0;
    for (const s of this.sites) {
      if (!s.owned || !s.hasManager) continue;
      const branches = ECON.automation.offlineEfficiency * ECON.franchise.share * (this.save.branches[s.def.id] ?? 0);
      perSec += s.estimateProfit() * (this.offlineEfficiency(s.def) + branches);
    }
    const amount = Math.floor(perSec * seconds);
    this.passiveReputation(seconds / ECON.day.length, ECON.reputation.offlineShare);
    if (amount > 0) this.offline = { amount: amount + (this.offline?.amount ?? 0), seconds };
  }

  collectOffline() {
    if (!this.offline) return;
    this.addCash(this.offline.amount, this.player.x, this.player.z, false, true);
    this.audio.sale();
    this.offline = null;
    this.persist();
  }

  protected updateGoal() {
    this.goal = null;
    // A power cut outranks everything: the arrow goes to the breaker.
    if (this.event?.kind === 'powercut' && this.powerSite) {
      const box = this.powerSite.worldMeter(0.7);
      this.goal = { key: '@power', text: 'Reset the breaker', cost: 0, x: box.x, z: box.z, site: this.powerSite };
      return;
    }
    for (const site of this.sites) {
      if (!site.owned) continue;
      for (const [key, text] of site.def.goals) {
        let done: boolean;
        let target: { x: number; z: number } | null = null;
        let targetSite = site;
        let cost = 0;
        if (key.startsWith('@buy:')) {
          const other = this.sites.find((s) => s.def.id === key.slice(5))!;
          done = other.owned;
          if (!done) { target = other.goalTarget('@buy'); targetSite = other; cost = (other.def.buy?.cost ?? 0) - (other.save.paid['@buy'] ?? 0); }
        } else if (key.startsWith('@')) {
          // Hands-on tutorial steps stop mattering once a manager runs the place.
          done = !!this.save.flags[key] || site.hasManager;
          if (!done) {
            // The counter ran dry before the first sale: send the player back for more stock.
            let k = key;
            if (key === '@serve' && site.counterEmpty()) k = this.player.stack.count > 0 ? '@stock' : '@carry';
            target = site.goalTarget(k);
            if (k !== key && target) {
              const alt = site.def.goals.find((g) => g[0] === k);
              this.goal = { key, text: alt ? alt[1] : text, cost: 0, x: target.x, z: target.z, site };
              return;
            }
          }
        } else {
          done = site.isUnlocked(key);
          if (!done) {
            target = site.goalTarget(key);
            const pad = site.padFor(key);
            if (pad) cost = pad.def.cost - (site.save.paid[key] ?? 0);
          }
        }
        if (done) continue;
        if (!target) continue; // prerequisite missing: fall through to the next reachable goal
        this.goal = { key, text, cost, x: target.x, z: target.z, site: targetSite };
        return;
      }
    }
  }

  protected newDay() {
    this.save.day++;
    let profit = 0;
    for (const s of this.sites) {
      if (!s.owned) continue;
      const st = s.save.stats;
      st.lastDayProfit = st.dayRevenue - st.dayCosts;
      profit += st.lastDayProfit;
      st.dayRevenue = 0;
      st.dayCosts = 0;
    }
    bus.emit('toast', { text: `Day ${this.save.day - 1} closed · Profit ${formatCash(Math.max(0, profit))}`, kind: 'blue' });
    this.passiveReputation(1);
    for (const s of this.sites) {
      const fees = s.collectFees();
      if (fees > 0) bus.emit('toast', { text: `${s.def.name}: ${s.members} members paid ${formatCash(fees)}`, kind: 'gold' });
    }
    for (const s of this.sites) {
      const line = s.owned ? s.trending : null;
      if (line) bus.emit('toast', { text: `${s.def.products.find((x) => x.id === line)!.name} are in fashion today at ${s.def.name}`, kind: 'gold' });
    }
  }}

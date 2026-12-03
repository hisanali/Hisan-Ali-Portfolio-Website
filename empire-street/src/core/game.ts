import * as THREE from 'three';
import { BUSINESSES, PLAYER_UPGRADES } from '../config/businesses';
import { ECON, formatCash, rankFor, upgradeCost, xpForLevel } from '../config/economy';
import type { UnlockDef, UpgradeDef } from '../config/types';
import { MAT } from '../gfx/builder';
import { CharacterRenderer } from '../gfx/characters';
import { FloatText, Particles } from '../gfx/fx';
import { Flights, ItemPool } from '../gfx/items';
import { Bubbles } from '../gfx/labels';
import { Stage } from '../gfx/stage';
import { Player } from '../world/actors';
import type { AABB } from '../world/nav';
import { type Ctx, Site } from '../world/site';
import { Street, WORLD_X0, WORLD_X1 } from '../world/street';
import { AudioSystem } from './audio';
import { Input } from './input';
import { fillMissions, rollMission, trackMission } from './missions';
import { bus, clearSave, loadSave, type SaveData, writeSave } from './state';

export interface Goal { key: string; text: string; cost: number; x: number; z: number; site: Site }

export class Game {
  stage: Stage;
  save: SaveData;
  audio = new AudioSystem();
  input: Input;
  player: Player;
  sites: Site[] = [];
  activeSite!: Site;
  street: Street;
  goal: Goal | null = null;
  timeScale = 1;
  /** Rolling income in $/s, used to size mission rewards. */
  incomeRate = 0;
  /** Debug hook: an AI that plays the game (used by automated playtests). */
  bot: ((dt: number) => void) | null = null;
  offline: { amount: number; seconds: number } | null = null;

  private items: ItemPool;
  private flights: Flights;
  private particles: Particles;
  private floats: FloatText;
  private chars: CharacterRenderer;
  private bubbles: Bubbles;
  private collision: AABB[] = [];
  private marker: THREE.Mesh;
  private last = 0;
  private time = 0;
  private running = false;
  private saveTimer = 0;
  private floatAcc = 0;
  private floatTimer = 0;
  private coinIdx = 0;
  private coinTimer = 0;
  private incomeWindow = 0;
  private incomeTimer = 0;
  private wasRush = false;
  private goalTimer = 0;
  private pointer: HTMLElement;
  private proj = new THREE.Vector3();

  constructor(container: HTMLElement, floatLayer: HTMLElement) {
    this.save = loadSave();
    this.stage = new Stage(container);
    this.items = new ItemPool(this.stage.scene);
    this.flights = new Flights(this.items);
    this.particles = new Particles(this.stage.scene);
    this.floats = new FloatText(floatLayer);
    this.chars = new CharacterRenderer(this.stage.scene);
    this.bubbles = new Bubbles(this.stage.scene);
    this.input = new Input(container);
    this.input.onFirstGesture = () => this.audio.unlock();
    this.audio.sfxOn = this.save.settings.sfx;
    this.audio.musicOn = this.save.settings.music;
    this.audio.hapticsOn = this.save.settings.haptics;

    this.player = new Player(this.items);
    this.player.x = Math.min(WORLD_X1 - 1, Math.max(WORLD_X0 + 1, this.save.pos.x));
    this.player.z = this.save.pos.z;
    this.player.onStep = () => this.audio.step();
    this.street = new Street(this.stage);

    const ctx: Ctx = {
      stage: this.stage, items: this.items, flights: this.flights, particles: this.particles, floats: this.floats,
      chars: this.chars, bubbles: this.bubbles, audio: this.audio, save: this.save, player: this.player,
      streetObstacles: this.street.obstacles,
      addCash: (a, x, z, quiet) => this.addCash(a, x, z, quiet),
      addXp: (n) => this.addXp(n),
      track: (type, n) => this.track(type, n),
      setFlag: (key) => { if (!this.save.flags[key]) { this.save.flags[key] = true; this.goalTimer = 0; } },
      isRush: () => this.isRush(),
      onUnlock: (site, id, def) => this.onUnlock(site, id, def),
    };
    this.street.setYard(!!this.save.sites.burger.unlocked.expand);
    for (const def of BUSINESSES) this.sites.push(new Site(def, ctx));
    this.rebuildCollision();
    this.pickActiveSite(true);
    this.stage.snapTo(this.player.x, this.player.z);
    fillMissions(this.save, this.incomeRate);

    // tutorial marker: a bouncing arrow over the next objective
    const geo = new THREE.ConeGeometry(0.34, 0.7, 4);
    geo.rotateX(Math.PI);
    const colors = new Float32Array(geo.getAttribute('position').count * 3).fill(1);
    for (let i = 0; i < colors.length; i += 3) { colors[i] = 1; colors[i + 1] = 0.76; colors[i + 2] = 0.12; }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.marker = new THREE.Mesh(geo, MAT.glow);
    this.marker.visible = false;
    this.stage.scene.add(this.marker);
    this.pointer = document.createElement('div');
    this.pointer.className = 'edge-pointer';
    this.pointer.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3l8 10h-5v8H9v-8H4z" fill="currentColor"/></svg>';
    floatLayer.appendChild(this.pointer);

    this.computeOffline();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { this.persist(); this.audio.suspend(); this.running = false; }
      else { this.computeOffline(); if (this.offline) bus.emit('offline'); this.audio.resume(); this.start(); }
    });
    window.addEventListener('pagehide', () => this.persist());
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
    if (!quiet) {
      this.floatAcc += amount;
      this.coinIdx++;
      this.coinTimer = 0.6;
      this.audio.coin(this.coinIdx);
      this.audio.haptic(5);
    }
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
    if (trackMission(this.save, type, n)) {
      this.audio.chime();
      bus.emit('toast', { text: 'Mission complete! Claim your reward', kind: 'green' });
      bus.emit('change');
    }
  }

  claimMission(id: number) {
    const i = this.save.missions.active.findIndex((m) => m.id === id);
    const m = this.save.missions.active[i];
    if (!m || m.progress < m.target) return;
    this.save.missions.done++;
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
    const def = scope === 'player' ? PLAYER_UPGRADES.find((u) => u.id === id) : site?.def.upgrades.find((u) => u.id === id);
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

  travel(siteId: string) {
    const site = this.sites.find((s) => s.def.id === siteId);
    if (!site) return;
    const door = site.def.shell.door;
    this.player.x = site.x0 + (door[0] + door[1]) / 2;
    this.player.z = 1.7;
    this.player.vx = 0;
    this.player.vz = 0;
    this.player.rot = Math.PI;
    this.stage.snapTo(this.player.x, this.player.z);
    this.pickActiveSite(true);
    this.goalTimer = 0;
  }

  setSetting(key: 'music' | 'sfx' | 'haptics', on: boolean) {
    this.save.settings[key] = on;
    this.audio.sfxOn = this.save.settings.sfx;
    this.audio.musicOn = this.save.settings.music;
    this.audio.hapticsOn = this.save.settings.haptics;
    this.audio.applySettings();
    this.persist();
  }

  resetProgress() {
    this.running = false;
    this.persist = () => {};
    clearSave();
    window.location.reload();
  }

  get rank() { return rankFor(this.save.lifetime); }

  isRush(): boolean {
    const c = this.save.clock;
    return this.save.lifetime > 400 && ECON.day.rush.some(([a, b]) => c >= a && c < b);
  }

  /** Total automated income per second from businesses the player is not standing in. */
  awayIncome(): number {
    let total = 0;
    for (const s of this.sites) if (s.owned && s.hasManager && !s.active) total += s.estimateProfit() * ECON.automation.awayEfficiency;
    return total;
  }

  private computeOffline() {
    const elapsed = (Date.now() - this.save.lastSeen) / 1000;
    this.save.lastSeen = Date.now();
    if (elapsed < ECON.automation.offlineMinSeconds) return;
    const seconds = Math.min(elapsed, ECON.automation.offlineCapHours * 3600);
    let perSec = 0;
    for (const s of this.sites) if (s.owned && s.hasManager) perSec += s.estimateProfit();
    const amount = Math.floor(perSec * ECON.automation.offlineEfficiency * seconds);
    if (amount > 0) this.offline = { amount: amount + (this.offline?.amount ?? 0), seconds };
  }

  collectOffline() {
    if (!this.offline) return;
    this.addCash(this.offline.amount, this.player.x, this.player.z, false, true);
    this.audio.sale();
    this.offline = null;
    this.persist();
  }

  // ---- world --------------------------------------------------------------

  private onUnlock(site: Site, id: string, def: UnlockDef) {
    if (site.def.shell.expand?.id === id && site.def.id === 'burger') this.street.setYard(true);
    this.rebuildCollision();
    for (const s of this.sites) s.refreshPads();
    this.pickActiveSite(true);
    bus.emit('toast', { text: id === '@buy' ? `${site.def.name} is yours!` : `${def.label} unlocked`, kind: 'gold' });
    this.goalTimer = 0;
    bus.emit('change');
    this.persist();
  }

  private rebuildCollision() {
    this.collision = [...this.street.obstacles];
    for (const s of this.sites) this.collision.push(...s.obstacles);
  }

  private pickActiveSite(force = false) {
    let best: Site | null = null;
    let bestDist = Infinity;
    for (const s of this.sites) {
      if (!s.owned) continue;
      const d = this.player.x < s.x0 ? s.x0 - this.player.x : this.player.x > s.x1 ? this.player.x - s.x1 : 0;
      // Hysteresis: stay with the current site until clearly closer to another.
      const bias = s === this.activeSite ? -3 : 0;
      if (d + bias < bestDist) { bestDist = d + bias; best = s; }
    }
    if (!best) best = this.sites[0];
    if (best !== this.activeSite || force) {
      this.activeSite = best;
      for (const s of this.sites) s.setActive(s === best);
      bus.emit('change');
    }
  }

  private updateGoal() {
    this.goal = null;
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
          done = !!this.save.flags[key];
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

  private newDay() {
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
  }

  persist() {
    for (const s of this.sites) s.persist();
    this.save.pos.x = this.player.x;
    this.save.pos.z = this.player.z;
    writeSave(this.save);
  }

  // ---- loop ---------------------------------------------------------------

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    requestAnimationFrame((t) => this.frame(t));
  }

  private frame(now: number) {
    if (!this.running) return;
    const frameMs = now - this.last;
    this.last = now;
    const real = Math.min(0.1, frameMs / 1000);
    let remaining = real * this.timeScale;
    let dt = 0;
    while (remaining > 1e-6) {
      dt = Math.min(remaining, 1 / 30);
      remaining -= dt;
      this.step(dt);
    }
    this.render(real, frameMs);
    requestAnimationFrame((t) => this.frame(t));
  }

  private step(dt: number) {
    const save = this.save;
    this.time += dt;
    save.stats.playTime += dt;
    save.clock += dt / ECON.day.length;
    if (save.clock >= 1) { save.clock -= 1; this.newDay(); }
    const rush = this.isRush();
    if (rush && !this.wasRush) bus.emit('toast', { text: 'Rush hour! Customers are pouring in', kind: 'red' });
    this.wasRush = rush;

    this.input.update();
    if (this.bot) this.bot(dt);
    this.player.move(dt, this.input, save.playerUp.playerSpeed ?? 0, this.collision);
    this.pickActiveSite();
    for (const s of this.sites) s.update(dt, this.time);
    this.flights.update(dt);
    this.particles.update(dt);
    this.street.update(dt, this.player.x, this.stage.night);

    if (this.coinTimer > 0) { this.coinTimer -= dt; if (this.coinTimer <= 0) this.coinIdx = 0; }
    this.floatTimer -= dt;
    if (this.floatAcc > 0 && this.floatTimer <= 0) {
      this.floats.show(this.player.x, 2.3, this.player.z, '+' + formatCash(this.floatAcc), 'cash');
      this.floatAcc = 0;
      this.floatTimer = 0.28;
    }
    this.incomeTimer += dt;
    if (this.incomeTimer >= 5) {
      this.incomeRate = this.incomeRate * 0.7 + (this.incomeWindow / this.incomeTimer) * 0.3;
      this.incomeWindow = 0;
      this.incomeTimer = 0;
    }
    this.goalTimer -= dt;
    if (this.goalTimer <= 0) { this.goalTimer = 0.4; this.updateGoal(); }
    this.saveTimer += dt / this.timeScale;
    if (this.saveTimer > 5) { this.saveTimer = 0; this.persist(); }
  }

  private render(dt: number, frameMs: number) {
    const stage = this.stage;
    stage.setTime(this.save.clock);
    stage.follow(this.player.x, this.player.z, dt);
    this.chars.begin();
    this.bubbles.begin();
    this.player.draw(this.chars, dt);
    for (const s of this.sites) s.draw(dt);
    this.chars.end();
    this.bubbles.end();
    this.items.flush();
    this.audio.setEquipment(this.activeSite.equipmentNoise());

    // objective marker + off-screen pointer
    const g = this.goal;
    if (g) {
      this.marker.visible = true;
      this.marker.position.set(g.x, 2.3 + Math.sin(this.time * 5) * 0.22, g.z);
      this.marker.rotation.y = this.time * 2.4;
      this.proj.set(g.x, 0.5, g.z).project(stage.camera);
      const off = Math.abs(this.proj.x) > 0.92 || this.proj.y > 0.78 || this.proj.y < -0.7;
      if (off) {
        const px = Math.max(-0.82, Math.min(0.82, this.proj.x));
        const py = Math.max(-0.52, Math.min(0.66, this.proj.y));
        const ang = Math.atan2(this.proj.x - px, this.proj.y - py);
        this.pointer.style.display = 'block';
        this.pointer.style.transform = `translate(-50%, -50%) translate(${((px * 0.5 + 0.5) * stage.width).toFixed(0)}px, ${((-py * 0.5 + 0.5) * stage.height).toFixed(0)}px) rotate(${ang.toFixed(2)}rad)`;
      } else {
        this.pointer.style.display = 'none';
      }
    } else {
      this.marker.visible = false;
      this.pointer.style.display = 'none';
    }
    this.floats.update(dt, stage.camera, stage.width, stage.height);
    bus.emit('frame', dt);
    stage.render(frameMs, dt);
  }
}

// The businesses in the valley: the same shops, prices, staff and progress as on the original
// street, each on its own plot. Keeps a test save of its own and never touches the live game's.

import { rollingOf } from './rolling';
import { ownKind, type Traffic } from './traffic';
import * as THREE from 'three';
import { BUSINESSES } from '../config/businesses';
import { ECON } from '../config/economy';
import { HOME_PIECES } from '../config/home';
import { installed, rooms } from '../config/interiors';
import type { UnlockDef } from '../config/types';
import { rollDaily, rollWeekly } from '../core/daily';
import { Empire } from '../core/empire';
import { cityClock } from './city-clock';
import type { Input } from '../core/input';
import { fillMissions } from '../core/missions';
import { gamePrefs, setPrefs } from '../core/prefs';
import { bus, freshSave, migrate, type SaveData } from '../core/state';
import { MAT } from '../gfx/builder';
import type { CharacterRenderer, Look, Pose } from '../gfx/characters';
import { FloatText, Particles } from '../gfx/fx';
import { Flights, type ItemPool } from '../gfx/items';
import { Bubbles } from '../gfx/labels';
import type { CameraView, Stage } from '../gfx/stage';
import type { HudHost } from '../ui/hud-core';
import type { Player } from '../world/actors';
import { type Ctx, Site } from '../world/site';
import type { Lot, Lots } from './lots';
import { ValleyRoom } from './room';
import { Residence } from './residence';
import { Upstairs } from './upstairs';
import type { CarStyle } from '../gfx/car-styles';
import { HALF } from './access';
import { CEILING, FRONT, INNER, INNER_FRONT, OUT } from './carcass';
import type { Hollow, Way } from './lens';
import { SKYLINE } from '../config/airfield';
import { levels } from '../world/shop-building';
import { overlap, pushOut, solid, type Solid } from './solids';

const KEY = 'empire-valley-shops';
/** Metres from a shop at which its people get to work, and at which they stop. */
const LIVE_NEAR = 46, LIVE_LEAVE = 62;
/** Past this distance from a shop's plot its rooms are not drawn. */
const ROOMS_NEAR = 42;
/** Half length and half width of the vehicles that call at the shops. */

/** What the shops need from the valley round them. */
export interface Surroundings {
  stage: Stage; input: Input; player: Player; items: ItemPool; chars: CharacterRenderer;
  /** Cars that are about: the traffic and the player's own. */
  vehicles(x: number, z: number, r: number): Solid[];
  /** Road kept free for vehicles pulling out. */
  claims: Map<object, { since: number; moving: boolean; own?: boolean }>;
  /** The player's cars, wherever they are parked. */
  cars(): Solid[];
  ground(x: number, z: number): number;
  /** People on scooters out on the roads. */
  traffic: Traffic;
  riders(): { x: number; y: number; z: number; rot: number; rider?: Look }[];
  viewChanged(view: CameraView, zoom: number): void;
  leaving(): void;
  /** Where the player would be found if they came back later. */
  whereabouts(): { x: number; z: number };
}

const RIDING: Pose = { phase: 0, stride: 0, carrying: false, sitting: true, hop: 0, riding: true };
const at = new THREE.Vector3();

export class Shops extends Empire implements HudHost {
  readonly stage: Stage; readonly input: Input;
  readonly bubbles: Bubbles;
  /** Hold the clock and the weather still, for looking at a scene. */
  /** The timetable's clock. It keeps running while the hour is held still for a picture. */
  get seconds() { return this.held.clock !== undefined ? this.time : (this.save.day - 1 + this.save.clock) * ECON.day.length; }
  held: { clock?: number; weather?: SaveData['weather']['kind'] } = {};
  private vehicles: THREE.Mesh[] = [];
  private marker: THREE.Mesh; private pointer = document.createElement('div'); private proj = new THREE.Vector3();
  private blocks: Solid[] = [];
  readonly home: Residence;
  /** The floors above the shops near the player. */
  private readonly floors = new Map<Site, Upstairs>();

  seatAt(x: number, z: number) { for (const f of this.floors.values()) { const high = f.seatAt(x, z); if (high !== undefined) return high; } return undefined; }

  constructor(private around: Surroundings, readonly lots: Lots, floatLayer: HTMLElement, params: URLSearchParams, override readonly room: ValleyRoom | null = null) {
    super();
    const { stage, input, player } = around;
    this.stage = stage; this.input = input; this.player = player;
    this.save = Shops.load(params, room);
    this.seasonOverride = 'summer';
    this.flights = new Flights(around.items); this.particles = new Particles(stage.scene);
    this.floats = new FloatText(floatLayer); this.bubbles = new Bubbles(stage.scene);
    const { settings } = this.save;
    this.audio.sfxOn = settings.sfx; this.audio.musicOn = settings.music; this.audio.hapticsOn = settings.haptics;
    this.openGates = this.countGates();
    const ctx: Ctx = {
      stage, items: around.items, flights: this.flights, particles: this.particles, floats: this.floats, chars: around.chars, seconds: () => this.seconds, bubbles: this.bubbles,
      audio: this.audio, save: this.save, player,
      streetObstacles: [], trafficEntry: x => x, vehicleBlocked: this.vehicleBlocked, trackRoadVehicle: mesh => { this.vehicles.push(mesh); },
      raining: () => this.wetWeather,
      friends: room && !room.city ? () => room.friends : undefined,
      onCashPickup: room ? (p, site, station, amount, left) => room.collectedCash(p, site, station, amount, left) : undefined,
      visiting: this.visiting,
      ...(this.visiting ? this.leisure() : this.economy()),
    };
    this.home = new Residence({
      stage, input, player, save: this.save, items: around.items, flights: this.flights, particles: this.particles, audio: this.audio,
      toast: (text, kind) => bus.emit('toast', { text, kind }), cars: () => around.cars(), friends: room ? () => room.friends : undefined,
      built: () => {
        for (const s of this.sites) s.applyUpgrades();
        this.addXp(5); this.track('home', 1);
        bus.emit('change'); this.persist();
      },
    }, lots.home);
    for (const lot of lots.all) this.sites.push(new Site(lot.def, ctx, lot));
    this.pickActive(true);
    if (!this.guest && !this.visiting) {
      fillMissions(this.save, this.incomeRate);
      rollDaily(this.save, this.incomeRate, this.today());
      rollWeekly(this.save, this.incomeRate, this.today());
      this.checkAchievements(true);
    }
    const arrow = new THREE.ConeGeometry(0.34, 0.7, 4).rotateX(Math.PI), n = arrow.attributes.position.count, tint = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) tint.set([1, 0.76, 0.12], i * 3);
    arrow.setAttribute('color', new THREE.BufferAttribute(tint, 3));
    this.marker = new THREE.Mesh(arrow, MAT.glow);
    this.marker.visible = false;
    stage.scene.add(this.marker);
    this.pointer.className = 'edge-pointer';
    this.pointer.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3l8 10h-5v8H9v-8H4z" fill="currentColor"/></svg>';
    floatLayer.append(this.pointer);
    if (!this.guest && !this.visiting) this.computeOffline();
  }

  /** In a friend's room: the host's game runs the shops, and this one shows them. */
  get guest() { return !!this.room && !this.room.host; }
  /** In the city people explore together: every shop is open and none of them is anybody's business. */
  get visiting() { return !!this.room?.city; }
  /** The shops' books, with nobody keeping them. */
  private leisure() {
    const none = () => {};
    return { ...this.economy(), addCash: none, addXp: none, track: none, setFlag: none, addReputation: none, toast: none, onCritic: none, onUnlock: none, eventTraffic: () => 1, eventPrice: () => 1, districtOpen: () => true, powerOut: () => false };
  }
  override spend(amount: number) { return this.visiting || super.spend(amount); }
  override addCash(amount: number, x: number, z: number, quiet = false, bonus = false) { if (!this.visiting) super.addCash(amount, x, z, quiet, bonus); }

  // ---- saving ------------------------------------------------------------------------------------
  private static load(params: URLSearchParams, room: ValleyRoom | null): SaveData {
    let save: SaveData | undefined;
    // Everything is open where people only come to explore.
    if (room?.city) params = new URLSearchParams('own=all&floors=2&home&cash=1e12');
    else if (room) {
      // The room keeps the shops. The camera, the sound and the speeds stay each player's own.
      save = room.world ? migrate(room.world) : freshSave();
      const kept = ValleyRoom.notes().settings; let mine = kept;
      if (!mine) try { mine = JSON.parse(localStorage.getItem(KEY) ?? 'null')?.settings; } catch { /* the usual settings, then */ }
      save.settings = { ...freshSave().settings, ...mine, ...gamePrefs() };
      if (room.world) return save;
    } else if (!params.has('fresh')) try { const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null'); if (raw) save = migrate(raw); } catch { /* start afresh */ }
    save ??= freshSave();
    Object.assign(save.settings, gamePrefs());
    // For looking round: ?own=all or ?own=bakery,gym opens shops fully fitted out, ?floors=2 adds the
    // storeys above them, ?home builds the player's house, ?cash=5000 fills the till.
    if (params.has('home')) for (const p of HOME_PIECES) if (params.get('home') !== 'plot' || p.id === 'plot') save.home.built[p.id] = true;
    const own = params.get('own'), floors = Math.min(2, Number(params.get('floors')) || 0), cash = Number(params.get('cash'));
    if (own) for (const def of BUSINESSES) {
      if (own !== 'all' && !own.split(',').includes(def.id)) continue;
      const s = save.sites[def.id];
      s.owned = true; if (floors) s.upgrades.upperFloors = floors;
      for (const q of [...def.stations, ...def.staff]) if (q.unlock) s.unlocked[q.id] = true;
      if (def.shell.expand) s.unlocked[def.shell.expand.id] = true;
      for (const q of def.stations) if (q.type === 'producer') for (const belt of q.belts ?? []) s.unlocked[belt.id] = true;
      if (own === 'all') save.lifetime = Math.max(save.lifetime, 25e12);
    }
    if (cash > 0) save.cash = cash;
    return save;
  }
  persist() {
    setPrefs(this.save.settings);
    if (this.visiting) { this.around.leaving(); return; }
    if (this.room) {
      if (this.room.host) for (const s of this.sites) s.persist();
      const { x, z } = this.around.whereabouts(); this.save.pos.x = x; this.save.pos.z = z;
      this.room.checkpoint(this.save); ValleyRoom.note({ settings: this.save.settings }); this.around.leaving(); return;
    }
    for (const s of this.sites) s.persist();
    const out = this.player.shopExit ?? this.home.resting ?? this.player;
    this.save.pos.x = out.x; this.save.pos.z = out.z; this.save.lastSeen = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(this.save)); } catch { /* storage may be full or blocked */ }
    this.around.leaving();
  }
  protected switchTo(save: SaveData) {
    // Everyone comes back in to the new game together.
    if (this.room) { this.persist = () => {}; this.room.checkpoint(save, true); return; }
    this.save = save; save.lastSeen = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* storage may be full or blocked */ }
    this.persist = () => {};
    location.reload();
  }
  resetProgress() {
    if (this.room) return;
    this.persist = () => {};
    try { localStorage.removeItem(KEY); } catch { /* storage may be blocked */ }
    location.reload();
  }
  offlineCapHours() { return ECON.automation.offlineCapHours + this.home.offlineHours(); }
  protected override homeMult() { return this.home?.incomeMult() ?? 1; }
  /** The page was hidden and is back: pay out what the managers made meanwhile. */
  back() { if (this.room) return; this.computeOffline(); if (this.offline) bus.emit('offline'); }

  // ---- settings ----------------------------------------------------------------------------------
  setView(view: CameraView) { this.save.settings.view = view; this.stage.setView(view); this.stage.setZoom(this.stage.zoom, true); this.stage.snapTo(this.player.x, this.player.z); this.around.viewChanged(view, this.stage.zoom); }
  setZoom(zoom: number) { this.stage.setZoom(zoom); this.save.settings.zoom = this.stage.zoom; this.around.viewChanged(this.save.settings.view, this.stage.zoom); }
  setQuality(quality: 'auto' | 'low' | 'high') { this.save.settings.quality = quality; this.stage.setQuality(quality); this.persist(); }
  setDrive(drive: SaveData['settings']['drive']) { this.save.settings.drive = drive; this.persist(); }
  setTravelSpeed(key: 'bikeSpeed' | 'vehicleSpeed', value: number) { if (value === 60 || value === 80 || value === 100) { this.save.settings[key] = value; this.persist(); } }

  // ---- shops -------------------------------------------------------------------------------------
  site(id: string) { return this.sites.find(s => s.def.id === id); }
  /** The room's shops as the host has them now. The clock keeps its even pace and is eased towards the host's. */
  applyRoomSave(next: SaveData) {
    const { save } = this, built = (s: SaveData) => Object.keys(s.home.built).length;
    const homeChanged = rooms.some(r => installed(save, r.id) !== installed(next, r.id)) || built(next) !== built(save);
    const layoutChanged = this.sites.some(s => { const n = next.sites[s.def.id]; return n.owned !== s.owned || Object.keys(n.unlocked).length !== Object.keys(s.save.unlocked).length; });
    const { settings, day, clock } = save, late = next.day + next.clock - day - clock;
    Object.assign(save, next, { settings });
    if (Math.abs(late) < 0.03) { save.day = day; save.clock = clock; this.late = late; } else this.late = 0;
    for (const s of this.sites) s.applyRoomSave(next.sites[s.def.id]);
    this.home.syncRoom(homeChanged);
    const gates = this.countGates(), opened = gates !== this.openGates; this.openGates = gates;
    if (layoutChanged || homeChanged || opened) { for (const s of this.sites) s.refreshPads(); this.pickActive(true); }
    this.updateGoal();
    bus.emit('change');
  }
  private late = 0;
  /** The nearest player to a shop decides whether its people are about: in a room, any of the friends. */
  private nearest(s: Site) {
    const { x, z, r } = s.lot as Lot, off = (p: { x: number; z: number }) => Math.hypot(x - p.x, z - p.z) - r;
    return this.room && !this.visiting ? Math.min(off(this.player), ...this.room.friends.map(off)) : off(this.player);
  }
  /** Metres from a point to the shop's own ground. */
  private away(s: Site, x: number, z: number) { return Math.max(0, (s.lot as Lot).distance(x, z) - 2); }

  protected onUnlock(site: Site, id: string, def: UnlockDef) {
    for (const s of this.sites) s.refreshPads();
    this.pickActive(true);
    bus.emit('toast', { text: id === '@buy' ? `${site.def.name} is yours!` : `${def.label} unlocked`, kind: 'gold' });
    this.goalTimer = 0;
    bus.emit('change');
    this.persist();
  }
  protected override onDistrictOpened() { this.pickActive(true); }

  private pickActive(force = false) {
    const p = this.player;
    let best = this.sites[0], near = Infinity;
    for (const s of this.sites) {
      if (!s.owned) continue;
      const d = Math.hypot((s.lot as Lot).x - p.x, (s.lot as Lot).z - p.z) - (s.lot as Lot).r - (s === this.activeSite ? 4 : 0);
      if (d < near) { near = d; best = s; }
    }
    if (force || best !== this.activeSite) {
      this.activeSite = best;
      for (const s of this.sites) s.setActive(s === best);
      bus.emit('change');
    }
    for (const s of this.sites) {
      const d = this.nearest(s);
      s.setLive(s.owned && !this.guest && d < (s.live ? LIVE_LEAVE : LIVE_NEAR));
    }
  }

  /** What stands in the player's way in and round the shops near a point. */
  solidsNear(x: number, z: number) {
    const out = this.blocks; out.length = 0;
    for (const s of this.sites) {
      const lot = s.lot as Lot;
      if (Math.hypot(x - lot.x, z - lot.z) > lot.r + 3) continue;
      const p = lot.place.toLocal({ x, z });
      for (const o of s.obstacles) {
        if (p.x < o.x0 - 1.2 || p.x > o.x1 + 1.2 || p.z < o.z0 - 1.2 || p.z > o.z1 + 1.2) continue;
        const c = lot.place.toWorld({ x: (o.x0 + o.x1) / 2, z: (o.z0 + o.z1) / 2 });
        out.push(solid(c.x, c.z, (o.x1 - o.x0) / 2, (o.z1 - o.z0) / 2, lot.place.turn));
      }
    }
    for (const f of this.floors.values()) f.solids(out);
    out.push(...this.home.solids(x, z));
    for (const mesh of this.vehicles) { const b = this.box(mesh); if (Math.hypot(b.x - x, b.z - z) < 6) out.push(b); }
    return out;
  }
  /** Look after another yard's vehicle as if it called here: people walk round it and the traffic minds it. */
  mind(mesh: THREE.Mesh) { this.vehicles.push(mesh); }
  /** Customers' vehicles round a point that the player could take, with what it takes to let each go. */
  borrowable(x: number, z: number, r: number) {
    if (this.guest) return [];
    const out: { mesh: THREE.Mesh; kind: string; pickup?: boolean; style?: CarStyle; color: number; x: number; z: number; rot: number; v: number; rider?: Look; take(): void }[] = [];
    for (const s of this.sites) if (Math.hypot((s.lot as Lot).x - x, (s.lot as Lot).z - z) < (s.lot as Lot).r + 40) for (const car of s.callers) {
      const b = this.box(car.mesh); if (Math.hypot(b.x - x, b.z - z) > r) continue;
      out.push({ mesh: car.mesh, ...car.mesh.userData.vehicle, x: b.x, z: b.z, rot: Math.atan2(b.s, b.c), v: car.v, rider: car.rider ?? undefined, take: () => { s.release(car.mesh); this.vehicles = this.vehicles.filter(m => m !== car.mesh); } });
    }
    return out;
  }
  /** Shop vehicles round a point, for the traffic to mind. */
  vehiclesNear(x: number, z: number, r: number) { return this.vehicles.map(m => this.box(m)).filter(b => Math.hypot(b.x - x, b.z - z) < r && (b.caller = true)); }

  private box(mesh: THREE.Mesh, x = mesh.position.x, z = mesh.position.z, rot = mesh.rotation.y): Solid {
    const yard = mesh.parent, half = HALF[mesh.userData.vehicle?.kind === 'car' && mesh.userData.vehicle.pickup ? 'pickup' : mesh.userData.vehicle?.kind ?? 'car'] ?? HALF.car;
    // A yard is a plain turned frame, so its matrix can be worked out without waiting for a render.
    const c = yard ? Math.cos(yard.rotation.y) : 1, s = yard ? Math.sin(yard.rotation.y) : 0;
    return solid((yard?.position.x ?? 0) + x * c + z * s, (yard?.position.z ?? 0) - x * s + z * c, half[1], half[0], rot + (yard?.rotation.y ?? 0));
  }
  readonly vehicleBlocked = (mesh: THREE.Mesh, x: number, z: number, rot: number) => {
    // Once the road has been kept clear for it, a vehicle pulling out squeezes past whoever stopped a little too close.
    const claim = this.around.claims.get(mesh), tight = !!claim?.moving && claim.since > 5;
    const half = HALF[mesh.userData.vehicle?.kind ?? 'car'] ?? HALF.car, me = solid(x, z, half[1] - (tight ? 0.16 : 0), half[0] - (tight ? 0.1 : 0), rot), gap = tight ? 0 : 0.15;
    const p = this.player;
    if (!p.carSeat && pushOut({ x: p.x, z: p.z }, 0.42, me)) return true;
    if (this.room?.afoot.some(f => pushOut({ x: f.x, z: f.z }, 0.42, me))) return true;
    const now = this.box(mesh);
    // Two that have come to touch may still draw apart; otherwise both would stand there for ever.
    // Nor does anything wait for what is behind it; the one behind keeps its distance.
    const behind = (o: Solid) => (o.x - x) * Math.sin(rot) + (o.z - z) * Math.cos(rot) < -0.8 * half[0];
    const met = (o: Solid) => overlap(me, o, gap) && !behind(o) && !(overlap(now, o, gap) && Math.hypot(x - o.x, z - o.z) > Math.hypot(now.x - o.x, now.z - o.z) + 1e-4);
    for (const o of this.around.vehicles(x, z, 9)) if (met(o)) return true;
    for (const other of this.vehicles) if (other !== mesh && met(this.box(other))) return true;
    return false;
  };

  // ---- upstairs ----------------------------------------------------------------------------------
  private readonly found: Hollow[] = [];
  /** The buildings round a point that have rooms in them, with their doors and floors. */
  hollows(x: number, z: number, r: number) {
    const out = this.found; out.length = 0;
    for (const s of this.sites) {
      const l = s.lot as Lot | undefined;
      if (!l?.cutaway || Math.hypot(l.x - x, l.z - z) > l.r + r) continue;
      const X = s.def.lotX, W = X + s.width, D = -s.depth, n = s.owned ? Math.min(2, s.upgradeLevel('upperFloors')) : 0, [a, b] = s.def.shell.door, gate = s.def.departures?.door[0];
      const doors: Way[] = [{ along: 'x', face: FRONT, back: -INNER_FRONT, a: X + a - 0.24, b: X + b + 0.24, top: 2.75 }];
      if (s.owned && s.def.shell.westDoor) doors.push({ along: 'z', face: X - OUT, back: X - INNER, a: s.def.shell.westDoor[0] - 0.12, b: s.def.shell.westDoor[1] + 0.12, top: 2.72 });
      if (gate !== undefined) doors.push({ along: 'x', face: D - OUT, back: D - INNER, a: X + gate - 0.83, b: X + gate + 0.83, top: SKYLINE.windowHead });
      out.push({ place: l.place, floor: l.floor, room: { x0: X, x1: W, z0: D, z1: -INNER_FRONT }, hull: { x0: X - OUT, x1: W + OUT, z0: D - OUT, z1: FRONT }, doors, stairs: this.floors.get(s)?.stairs(n) ?? [], storeys: n ? [[0, CEILING], [levels[1], levels[2] - 0.15]] : [[0, CEILING]] });
    }
    if (Math.hypot(this.home.plot.x - x, this.home.plot.z - z) < this.home.plot.r + r) out.push(...this.home.hollows);
    return out;
  }
  /** The storeys the player is up among, if they are on a shop's stairs or above them. */
  get above() { for (const f of this.floors.values()) if (f.busy) return f; return undefined; }
  /** Take a step on the stairs or upstairs. False on the ground. */
  climb(dt: number) {
    const on = this.above;
    if (on) return on.step(dt);
    for (const f of this.floors.values()) if (f.step(dt)) return true;
    return false;
  }
  /** Open and close upper floors as the player comes and goes. */
  private tendFloors(dt: number) {
    const p = this.player;
    for (const s of this.sites) {
      const lot = s.lot as Lot, off = Math.hypot(lot.x - p.x, lot.z - p.z) - lot.r;
      let f = this.floors.get(s);
      if (f && off > ROOMS_NEAR + 14) { f.dispose(); this.floors.delete(s); continue; }
      if (!f && off < ROOMS_NEAR && s.owned && s.upgradeLevel('upperFloors') > 0) this.floors.set(s, f = new Upstairs(s, lot, { stage: this.stage, input: this.input, player: p, save: this.save }));
      f?.tend(dt, this.time);
    }
  }

  // ---- each step ---------------------------------------------------------------------------------
  time = 0;
  tick(dt: number) {
    const { save } = this;
    this.time += dt;
    this.vehicles = this.vehicles.filter(m => m.parent && m.parent.name !== 'traffic');
    for (const [m, c] of this.around.claims) if (c.since > 90 || (!c.own && !this.vehicles.includes(m as THREE.Mesh))) this.around.claims.delete(m);
    if (this.visiting) { this.visit(dt); return; }
    this.tickTill(dt);
    if (this.guest) {
      const step = dt / ECON.day.length, ease = THREE.MathUtils.clamp(this.late, -step / 2, step / 2);
      this.late -= ease; save.clock += step + ease; if (save.clock >= 1) { save.clock -= 1; save.day++; }
      this.pickActive();
      for (const s of this.sites) if (this.nearest(s) < 90) s.animateProps(dt);
      this.flights.update(dt); this.particles.update(dt);
      return;
    }
    this.tickDay(dt);
    if (this.held.clock !== undefined) save.clock = this.held.clock;
    this.pickActive();
    for (const s of this.sites) s.update(dt, this.time);
    this.flights.update(dt); this.particles.update(dt);
    this.tickBins();
    this.tickBusiness(dt);
    if (this.held.weather) save.weather.kind = this.held.weather;
    this.tickRecords(dt);
    this.homeHint();
  }

  private tidied = 0;
  /** The day in the shared city: one clock and one sky for everybody, and shops that look after themselves. */
  private visit(dt: number) {
    const { save } = this, now = cityClock(this.room!.skew);
    save.day = now.day; save.clock = this.held.clock ?? now.clock; save.weather.kind = this.held.weather ?? now.weather;
    this.pickActive();
    for (const s of this.sites) s.update(dt, this.time);
    this.flights.update(dt); this.particles.update(dt);
    if ((this.tidied -= dt) <= 0) { this.tidied = 2; for (const s of this.sites) if (s.live) s.tidy(); }
  }
  /** What can be ordered where the player stands. */
  counter() {
    const p = this.player; if (!this.visiting || p.unavailable || p.carSeat || p.cycling || this.above) return undefined;
    for (const s of this.sites) if (this.away(s, p.x, p.z) < 4) { const c = s.counterAt(p); if (c) return { ...c, shop: s.def.name }; }
    return undefined;
  }

  /** Once the first shop is doing well, the plot across from the park is pointed out. */
  private homeHint() {
    if (this.save.flags['@homeHint'] || this.home.has('plot') || this.save.lifetime < 8_000) return;
    this.save.flags['@homeHint'] = true;
    bus.emit('toast', { text: 'A plot is for sale on Park Road, across from Central Park: build your own home there', kind: 'blue' });
  }

  // ---- drawing -----------------------------------------------------------------------------------
  /** The business whose roof the player is under, if any. */
  within?: Site;
  drawBefore(dt: number) {
    this.within = undefined;
    const p = this.player, eye = this.stage.camera.position;
    this.tendFloors(dt);
    for (const s of this.sites) {
      const l = s.lot as Lot | undefined;
      if (!l?.cutaway) continue;
      const off = Math.hypot(l.x - p.x, l.z - p.z) - l.r;
      l.settle(Math.min(off, Math.hypot(l.x - eye.x, l.z - eye.z) - l.r) > ROOMS_NEAR);
      if (off > 30) continue;
      const e = l.place.toLocal(eye);
      const storey = this.floors.get(s)?.storey ?? 0, inside = l.cutaway.update(dt, p.carSeat ? { x: 1e5, z: 0 } : l.place.toLocal(p), { x: e.x, y: eye.y - l.floor, z: e.z }, !this.stage.chase, storey);
      if (inside && storey < 2) this.within = s;
    }
    const film = this.save.clock * ECON.day.length;
    for (const s of this.sites) if (this.away(s, this.player.x, this.player.z) < 60) s.drawEquipment(this.time, film, this.guest);
    this.home.tend(dt, film);
    this.bubbles.begin();
  }
  /** Between the character renderer's begin and end. */
  draw(dt: number) {
    if (!this.guest) for (const m of this.vehicles) if (m.parent?.name !== 'traffic') { const v = m.userData.vehicle, real = v && v.kind !== 'scooter'; if (real) this.around.traffic.fit(m, ownKind(v)); const r = rollingOf(m); r.follow(); if (real) this.around.traffic.inside.ride(m, Math.hypot(m.position.x - this.player.x, m.position.z - this.player.z), r.aim, true); }
    for (const c of this.around.riders()) this.around.chars.draw(c.x - Math.sin(c.rot) * 0.2, c.y + 0.49, c.z - Math.cos(c.rot) * 0.2, c.rot, c.rider!, RIDING);
    const people = () => { for (const s of this.sites) if (this.away(s, this.player.x, this.player.z) < 90 || (!this.visiting && this.room?.friends.some(f => this.away(s, f.x, f.z) < 90))) s.draw(dt); };
    if (this.room) this.room.drawShops(this.around.chars, this.bubbles, dt, people); else people();
    for (const f of this.floors.values()) f.draw(this.around.chars);
    if (this.powerSite) { const m = this.powerSite.worldMeter(); this.bubbles.draw(m.x, this.around.ground(m.x, m.z) + 2.25, m.z, 'bolt', 0, false, 0.9 + Math.sin(this.time * 9) * 0.08); }
  }
  drawAfter(dt: number) {
    const { stage, player: p } = this, goal = p.carSeat ? null : this.goal;
    this.bubbles.end();
    this.audio.setEquipment(this.activeSite.equipmentNoise());
    let off = false;
    this.marker.visible = !!goal;
    if (goal) {
      const y = this.around.ground(goal.x, goal.z);
      this.marker.position.set(goal.x, y + 2.3 + Math.sin(this.time * 5) * 0.22, goal.z); this.marker.rotation.y = this.time * 2.4;
      const v = this.proj.set(goal.x, y + 0.5, goal.z), front = at.copy(v).applyMatrix4(stage.camera.matrixWorldInverse).z < 0;
      v.project(stage.camera);
      // Behind the camera a point projects the wrong way round.
      if (!front) { v.x = -v.x; v.y = -Math.abs(v.y) - 1; }
      // Only point the way once the goal is close: further off the marker and the map do it.
      off = Math.hypot(goal.x - p.x, goal.z - p.z) < 60 && (!front || Math.abs(v.x) > 0.92 || v.y > 0.78 || v.y < -0.7);
      if (off) {
        const px = Math.max(-0.82, Math.min(0.82, v.x)), py = Math.max(-0.52, Math.min(0.66, v.y));
        this.pointer.style.transform = `translate(-50%, -50%) translate(${((px * 0.5 + 0.5) * stage.width).toFixed(0)}px, ${((-py * 0.5 + 0.5) * stage.height).toFixed(0)}px) rotate(${Math.atan2(v.x - px, v.y - py).toFixed(2)}rad)`;
      }
    }
    this.pointer.style.display = off ? 'block' : 'none';
    this.floats.update(dt, stage.camera, stage.width, stage.height);
    bus.emit('frame', dt);
  }
}

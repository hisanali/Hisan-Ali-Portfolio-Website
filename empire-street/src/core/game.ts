import {cast} from '../online/avatar';
import { SEAFRONT, COAST_OFFSET } from '../config/coast';
import {Southside} from '../world/southside';
import {International} from '../world/international';
import {northHighway} from '../world/north-highway';
import {waterWeather} from '../gfx/open-water';
import {Marina} from '../world/marina';
import {sea} from '../config/marina';
import {Motors} from '../world/motors';
import {WillowFishing} from '../world/willow-fishing';
import {atMarket} from '../config/night-market';
import {NightMarket} from '../world/night-market';
import {FallsCrossing} from '../world/falls-crossing';
import {WillowCruise} from '../world/willow-cruise';
import {BayVisitors} from '../world/bay-visitors';
import {bayTraffic} from '../world/bay-traffic';
import { ShopFloors, floorUpgrade } from '../world/shop-floors';
import { wheel } from '../config/wheel';
import { SunsetWheel } from '../world/wheel';
import { eastPlaces,flats,inFlat } from '../config/east';
import { Apartments } from '../world/apartments';
import {collections,furnish,rooms,installed} from '../config/interiors';
import { CityLife } from '../world/city-life';
import { summit, inLodge, highlands, ridgeHeight, ridgeSlope } from '../config/ridge';
import { HolidayFlight } from '../world/flight';
import { SkylineAirport } from '../world/skyline';
import { SKYLINE } from '../config/airfield';
import { Glassworks } from '../world/glassworks';
import { KiteMeadow } from '../world/kite-meadow';
import { LilyLanding } from '../world/boating';
import { SunprintStudio } from '../world/sunprint';
import { STUDIO } from '../config/sunprint';
import { DOCK } from '../config/boating';
import { KITE_CART, KITE_MAST } from '../config/kites';
import { GLASSWORKS, glassBench } from '../config/glassworks';
import { GardenRailway } from '../world/railway';
import { RAIL } from '../config/railway';
import { BeachPicnic } from '../world/picnic';
import { picnicLabels, picnicMat, picnicShelf } from '../config/picnic';
import { meshBody } from '../world/vehicle-contact';
import { GardenGames } from '../ui/garden-games';
import { MUSIC } from '../gfx/garden-promenade';
import { drawPlayground, gardenSeats, seatedInGarden } from '../world/garden-life';
import { setBeachTide } from '../gfx/beach-swash';
import { setSwimTime } from '../gfx/swim-water';
import { BEACH_LANE, BEACH_SWIM } from '../world/beach';
import { beachCarObstacles } from '../world/beach-life';
import { gondolaSeats, fishingSeats, cruiseSeats, lakeSeats, flatSeats, cabins, ridgeSeats, dinnerSeats, sofaSeats, beachSeats, picnicSeats, bedSpots, toiletSpot, portraitSpots, terraceSeats, closestSpot, canReachSpot, type RestSpot } from '../config/rest';
import type { OnlineRoom } from '../online/room';
import { beginBicycleLights } from '../gfx/bicycle';
import { setNight } from '../gfx/night';
import * as THREE from 'three';
import { BUSINESSES, DISTRICTS, PLAYER_UPGRADES, STYLES } from '../config/businesses';
import { type ContractDef, CONTRACTS } from '../config/contracts';
import { ECON, ipoShares, shareMult, tierIndex, formatCash, rankFor, upgradeCost, xpForLevel } from '../config/economy';
import { ACHIEVEMENTS, REGIONAL, type RegionalDef } from '../config/meta';
import { PLUSHIES } from '../gfx/pixel-arcade';
import type { BusinessDef, UnlockDef, UpgradeDef, WeatherKind } from '../config/types';
import { MAT } from '../gfx/builder';
import { CharacterRenderer } from '../gfx/characters';
import { FloatText, Particles } from '../gfx/fx';
import { Flights, ItemPool } from '../gfx/items';
import { Bubbles } from '../gfx/labels';
import { type CameraView, Stage } from '../gfx/stage';
import { Player } from '../world/actors';
import { resolveCircle, type AABB } from '../world/nav';
import { type Ctx, Site } from '../world/site';
import { SwimArea } from '../world/swimming';
import { HomeCars } from '../world/home-cars';
import { eastLimit, EXCHANGE, FAR_FRONT, GATES, Street, WORLD_END, WORLD_X0 } from '../world/street';
import { Home } from '../world/home';
import { ROAD } from '../config/road';
import { HOME, type HomePiece } from '../config/home';
import { Walkers } from '../world/walkers';
import { inSeason, isWinterDay, nextWeather, WEATHER, WEATHER_SECONDS } from './weather';
import { Winter, WINTER } from '../world/winter';
import type { SnowShelter } from '../gfx/snow';
import { AudioSystem } from './audio';
import { claimDaily, claimWeekly, localDate, rollDaily, rollWeekly, trackDaily, trackWeekly, weeklyChest, weeklyReward } from './daily';
import { Input } from './input';
import { fillMissions, rollMission, trackMission } from './missions';
import { decodeRecovery, encodeRecovery, RecoveryError } from './recovery';
import type { CloudSave } from './cloud';
import { bus, clearSave, freshSave, keepStorage, loadSave, newGameId, type SaveData, totalEarned, writeSave } from './state';

export interface Goal { key: string; text: string; cost: number; x: number; z: number; site: Site }

export type EventKind = 'festival' | 'payday' | 'critic' | 'powercut';
/** A timed street event. `t` counts down in game seconds. */
export interface StreetEvent { kind: EventKind; t: number; total: number; label: string }

/** Snow never lies on the sea behind the Beachfront. */
const SEA_FROM = { x0: SEAFRONT.left, x1: SEAFRONT.right, z: -24.5-COAST_OFFSET };

function rand(a: number, b: number) { return a + Math.random() * (b - a); }

/** Use full simulation around every player, with a wider exit threshold to avoid restarting a street at its boundary. */
const LIVE_NEAR = 23;
/** The middle of Maple Street: a player south of it is on the far side of the road. */
const ROAD_MID = 7.95;
const LIVE_LEAVE = 30;
/** How close the player has to come to a shop's waste bin to tip everything they carry into it. */
const BIN_REACH = 0.65;
/** What one go on the arcade's claw machine costs. */
const CLAW_PRICE = 500;
/** Seconds the player stands on the Stock Exchange pad before it opens. */
const EXCHANGE_DWELL = 0.45;
const vBin = new THREE.Vector3();

/**
 * Free cash for testers: ES, an amount, then K for thousands, M for millions, B for billions
 * or T for trillions. ES5K pays $5,000, ES2.5M pays $2,500,000, ES10T pays $10,000,000,000,000.
 * See Game.redeemTestCode.
 */
const TEST_CODE = /^ES(\d{1,6}(?:\.\d{1,3})?)([KMBT])$/;
const TEST_UNIT: Record<string, number> = { K: 1e3, M: 1e6, B: 1e9, T: 1e12 };

export function testCodeAmount(text: string): number {
  const m = TEST_CODE.exec(text.replace(/[\s,$]/g, '').toUpperCase());
  if (!m) return 0;
  return Math.round(Number(m[1]) * TEST_UNIT[m[2]]);
}

export class Game {
  companionPreview?: (chars: CharacterRenderer, dt: number) => void;
  readonly gardenGames: GardenGames;
  readonly glassworks: Glassworks;
  readonly kites: KiteMeadow;
  readonly boating: LilyLanding;
  readonly studio: SunprintStudio;
  readonly shopFloors: ShopFloors;
  readonly marina:Marina;
  readonly motors:Motors;
  readonly fishing:WillowFishing;
  readonly southside:Southside;
  readonly international:International;
  readonly market:NightMarket;
  readonly crossing:FallsCrossing;
  readonly cruise:WillowCruise;
  readonly wheelRide: SunsetWheel;
  readonly airport: SkylineAirport;
  readonly flight: HolidayFlight;
  readonly railway: GardenRailway;
  readonly picnic: BeachPicnic;
  private restButton = document.createElement('button');
  private clawButton = document.createElement('button');
  readonly homeCars: HomeCars;
  private readonly poolSwim = new SwimArea(HOME.water);
  private readonly seaSwim = new SwimArea(BEACH_SWIM,true);
  stage: Stage;
  save: SaveData;
  private lightClock: number;
  audio = new AudioSystem();
  input: Input;
  player: Player;
  sites: Site[] = [];
  activeSite!: Site;
  street: Street;
  apartments:Apartments;
  cityLife: CityLife;
  walkers: Walkers;
  /** Winter's ploughs, sweeper and snowmen. */
  winter: Winter;
  /** Tests and debugging: holds the season at winter or summer; null follows the calendar. */
  seasonOverride: 'winter' | 'summer' | null = null;
  private wasWinter = false;
  private seasonReady = false;
  private ring: THREE.Mesh;
  goal: Goal | null = null;
  timeScale = 1;
  /** Rolling income in $/s, used to size mission rewards. */
  incomeRate = 0;
  /** Debug hook: an AI that plays the game (used by automated playtests). */
  bot: ((dt: number) => void) | null = null;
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
  /** Seconds on the Stock Exchange pad, and whether it has opened since the player stepped on. */
  private exchangeT = 0;
  private exchangeShown = false;

  private items: ItemPool;
  private flights: Flights;
  private particles: Particles;
  readonly floats: FloatText;
  private chars: CharacterRenderer;
  private bubbles: Bubbles;
  private collision: AABB[] = [];
  /** The street's obstacles and the home's ground-level ones together. */
  private collisionGround: AABB[] = [];
  private collisionRoad: AABB[] = [];
  private streetObstacleCount = 0;
  private homeVersion = -1;
  home!: Home;
  private marker: THREE.Mesh;
  private last = 0;
  private time = 0;
  private running = false;
  private frameId = 0;
  private hasStarted = false;
  private saveTimer = 0;
  private floatAcc = 0;
  private floatTimer = 0;
  private coinIdx = 0;
  private coinTimer = 0;
  private incomeWindow = 0;
  private incomeTimer = 0;
  private wasRush = false;
  /** Part of the day on the last frame, to say when night falls and when the morning rush starts. */
  private wasPhase: 'night' | 'morning' | 'day' | '' = '';
  private goalTimer = 0;
  private metaTimer = 0;
  private dateTimer = 0;
  /** How many district gates along the street are open, counting from the west. */
  private openGates = 0;
  private pointer: HTMLElement;
  private proj = new THREE.Vector3();

  /** False when this browser would not store the last save (blocked or full). */
  localOk = true;

  /** `save`: the game to play, when the caller has already worked that out (see main.ts). */
  constructor(container: HTMLElement, floatLayer: HTMLElement, public cloud: CloudSave | null = null, save: SaveData | null = null, public room: OnlineRoom | null = null) {
    this.save = save ?? loadSave();
    this.lightClock = this.save.clock;
    this.stage = new Stage(container);
    this.items = new ItemPool(this.stage.scene);
    this.flights = new Flights(this.items);
    this.particles = new Particles(this.stage.scene);
    this.floats = new FloatText(floatLayer);
    this.chars = new CharacterRenderer(this.stage.scene);
    this.bubbles = new Bubbles(this.stage.scene);
    this.input = new Input(container);
    this.input.onFirstGesture = () => { this.audio.unlock(); keepStorage(); };
    this.input.onTouchLook=()=>this.stage.useTouchLook();
    this.input.canOrbit=()=>this.stage.behind;
    this.input.onOrbit=(dx,dy)=>this.stage.orbit(dx,dy);
    this.input.onZoom = (factor) => this.setZoom(this.save.settings.zoom * factor, false);
    this.audio.sfxOn = this.save.settings.sfx;
    this.audio.musicOn = this.save.settings.music;
    this.audio.hapticsOn = this.save.settings.haptics;

    this.player = new Player(this.items);
    if(!room)try{
      const saved=localStorage.getItem('empire-street-character');
      if(saved!==null&&cast[Number(saved)])this.player.look={...cast[Number(saved)].look};
    }catch{}
    this.input.driving = () => this.player.carSeat === 'driver';
    this.player.rot = Math.PI;
    try { this.player.bikeSelected = localStorage.getItem('empire-street-travel') === 'bicycle'; } catch {}
    this.openGates = this.countGates();
    this.player.x = Math.min(WORLD_END - .38, Math.max(WORLD_X0 + 1, this.save.pos.x));
    this.player.z = this.save.pos.z;
    this.player.onStep = () => this.audio.step();
    this.street = new Street(this.stage, frequency => this.audio.gardenNote(frequency), (t,v)=>this.audio.crossing(t,v), (v,approaching)=>this.audio.siren(v,approaching));
    this.shopFloors = new ShopFloors(this);
    this.fishing=new WillowFishing(this.stage.scene,floatLayer,room);
    this.southside=new Southside(this);
    this.international=new International(this,floatLayer);
    this.market=new NightMarket(this);
    this.crossing=new FallsCrossing(this.stage.scene,this.street.obstacles);
    this.cruise=new WillowCruise(this.stage.scene);
    this.wheelRide = new SunsetWheel(this.stage.scene,this.street.obstacles);
    this.street.setGates(this.openGates, this.gateLabels());
    this.street.setTicker(this.tickerText());
    this.stage.setWeather(this.weather, 0, true);
    this.apartments=new Apartments(this,floatLayer);
    this.cityLife=new CityLife(this.street,this.stage.scene);
    this.walkers = new Walkers(6, 8, this.dayPhase(), this.wetWeather);
    this.stage.snow.setShelters(this.snowShelters(), SEA_FROM);
    this.winter = new Winter(this.stage.scene, this.stage.snow, this.particles, {
      trafficEntry: this.trafficEntry,
      ploughBlocked: (mesh,x,z,spawning) => this.vehicleBlocked(mesh,x,z,mesh.rotation.y,spawning),
      roadBusy: (x0, x1, z0, z1) => {
        const inLane = (p: Player) => !p.passenger && p.x > x0 - .5 && p.x < x1 + .5 && p.z > z0 - .5 && p.z < z1 + .5;
        return inLane(this.player) || !!this.room?.friends.some(inLane) || this.sites.some(s => s.occupied(x0, x1, z0, z1, true));
      },
      walkBusy: (x0, x1, z0, z1) => {
        const p = this.player;
        if (p.y < 0.5 && p.x > x0 - 0.35 && p.x < x1 + 0.35 && p.z > z0 - 0.35 && p.z < z1 + 0.35) return true;
        return this.walkers.busy(x0, x1, z0, z1) || this.sites.some((s) => s.occupied(x0, x1, z0, z1, false));
      },
      convoy: (x) => this.street.setPlough(x),
      eastLimit: () => eastLimit(this.openGates),
    });
    for (const plough of this.winter.ploughs) this.street.trackRoadVehicle(plough.mesh);
    this.home = new Home({
      stage: this.stage, save: this.save, player: this.player, flights: this.flights, particles: this.particles, audio: this.audio,
      toast: (text, kind) => bus.emit('toast', { text, kind }),
      friends: room ? () => room.friends : undefined,
      garageDoorOccupied: () => this.homeCars?.inGarageDoor() ?? false,
      onBuilt: (piece) => this.onHomeBuilt(piece),
    });
    this.glassworks = new Glassworks(this,floatLayer);
    this.kites = new KiteMeadow(this,floatLayer);
    this.boating = new LilyLanding(this, floatLayer);
    this.studio = new SunprintStudio(this, floatLayer);
    this.railway = new GardenRailway(this,floatLayer);
    this.picnic = new BeachPicnic(this);
    this.gardenGames = new GardenGames(this,floatLayer);
    this.restButton.className = 'bike-hop-off';
    this.restButton.hidden = true;
    this.restButton.onclick = () => {
      if (!this.input.enabled) return;
      if(this.shopFloors.exit()){this.shopFloors.dine();return;}
      if (this.player.restSpot) { this.leaveRest(); return; }
      if (this.player.unavailable || this.room?.restPending) return;
      const picnic = this.picnic.prompt();
      if (picnic) { this.picnic.act(picnic); return; }
      const spot = this.nearSharedSpot();
      if (spot) {
        if (this.player.rearOccupied) this.room?.leaveBicycle();
        if (this.room) this.room.requestRest(spot);
        else this.applySharedRest(spot);
        return;
      }
      const seat = this.nearGardenSeat();
      if (!seat) return;
      const stand = this.player.sitting;
      Object.assign(this.player, {x:seat.x, z:seat.z+(stand ? .85 : 0), rot:seat.rot,
        sitting:!stand, bikeSelected:false, cycling:false, vx:0, vz:0, stride:0});
    };
    floatLayer.append(this.restButton);
    this.clawButton.className = 'bike-hop-off';
    this.clawButton.hidden = true;
    this.clawButton.onclick = () => this.playClaw();
    floatLayer.append(this.clawButton);
    this.marina=new Marina(this,floatLayer);
    this.motors=new Motors(this,floatLayer);
    this.homeCars = new HomeCars(this,floatLayer);
    this.input.onTap = (x,y) => this.homeCars.tap(x,y);
    this.street.updateHighway=northHighway(this.stage.scene,this.street,this.vehicleBlocked,this.stage.roadWetness);
    this.street.updateBay=bayTraffic(this.stage.scene,this.street,this.vehicleBlocked);
    this.street.homeVehicleBlocked = (next,from) => this.homeCars.blocksVehicle(next,from);
    this.street.homeCarLimit = x => this.homeCars.trafficLimit(x);
    // A soft ring on the ground keeps the player easy to find when the camera is far out.
    this.ring = new THREE.Mesh(
      new THREE.RingGeometry(0.44, 0.54, 40).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    this.ring.renderOrder = 2;
    this.stage.scene.add(this.ring);

    const ctx: Ctx = {
      stage: this.stage, items: this.items, flights: this.flights, particles: this.particles, floats: this.floats,
      chars: this.chars, bubbles: this.bubbles, audio: this.audio, save: this.save, player: this.player,
      friends: room ? () => room.friends : undefined,
      streetObstacles: this.street.obstacles,
      trafficEntry: this.trafficEntry,
      vehicleBlocked: this.vehicleBlocked,
      trackRoadVehicle: mesh => this.street.trackRoadVehicle(mesh),
      addCash: (a, x, z, quiet) => this.addCash(a, x, z, quiet),
      onCashPickup: room ? (player, site, station, amount, remaining) => room.collectedCash(player, site, station, amount, remaining) : undefined,
      addXp: (n) => this.addXp(n),
      track: (type, n) => this.track(type, n),
      setFlag: (key) => { if (!this.save.flags[key]) { this.save.flags[key] = true; this.goalTimer = 0; } },
      isRush: () => this.isRush(),
      raining:()=>this.street.raining,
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
      reputationPrice: (def) => this.reputationState(def.district ?? 'neighborhood').price,
      shareMult: () => shareMult(this.save.prestige.shares) * this.home.incomeMult(),
      reputationVip: (def) => this.reputationState(def.district ?? 'neighborhood').vip,
      addReputation: (def, points) => this.addReputation(def.district ?? 'neighborhood', points),
      toast: (text, kind) => bus.emit('toast', { text, kind }),
      onCritic: (site, happy) => this.onCritic(site, happy),
      onUnlock: (site, id, def) => this.onUnlock(site, id, def),
    };
    this.street.setYard(!!this.save.sites.burger.unlocked.expand);
    for (const def of BUSINESSES) this.sites.push(new Site(def, ctx));
    this.airport = new SkylineAirport(this, this.sites.find(s => !!s.def.departures)!, floatLayer);
    this.flight = new HolidayFlight(this, this.sites.find(s => !!s.def.departures)!, floatLayer);
    this.rebuildCollision();
    this.pickActiveSite(true);
    this.stage.setView(this.save.settings.view);
    this.stage.setZoom(this.save.settings.zoom, true);
    this.stage.setQuality(this.save.settings.quality);
    this.stage.snapTo(this.player.x, this.player.z);
    fillMissions(this.save, this.incomeRate);
    rollDaily(this.save, this.incomeRate, this.today());
    rollWeekly(this.save, this.incomeRate, this.today());
    // Anything already earned before achievements existed is granted quietly on first load.
    this.checkAchievements(true);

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

    if (!room || room.host) this.computeOffline();
    if (room && this.offline) this.collectOffline();
    document.addEventListener('visibilitychange', () => {
      if (!this.hasStarted) return;
      if (document.hidden) { this.persist(true, true); this.audio.suspend(); this.running = false; }
      else if (!this.room) { this.computeOffline(); if (this.offline) bus.emit('offline'); this.audio.resume(); this.start(); }
    });
    // Every way a page can go away: closed, swiped off, put to sleep by the system.
    window.addEventListener('pagehide', () => { if (this.hasStarted) this.persist(true, true); });
    document.addEventListener('freeze', () => { if (this.hasStarted) this.persist(true, true); });
    room?.attach(this, this.items, this.flights);
    if (room) {
      if (this.home.inside() && this.player.y > HOME.storey / 2) this.home.level = 'upper';
      this.stage.snapTo(this.player.x,this.player.z);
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

  // ---- daily challenges, achievements, events, styles ------------------------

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

  // ---- supply contracts ------------------------------------------------------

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

  // ---- reputation -----------------------------------------------------------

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
  private passiveReputation(days: number, share = 1) {
    const r = ECON.reputation;
    for (const s of this.sites) {
      if (!s.owned || !s.hasManager || s.live) continue;
      this.addReputation(s.def.district ?? 'neighborhood', (this.hasRegional(s.def) ? r.regionalPerDay : r.managedPerDay) * days * share);
    }
  }

  // ---- regional managers ---------------------------------------------------

  private hasRegional(def: BusinessDef): boolean {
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
  private checkAchievements(quiet = false) {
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

  buyResidence(id:string){
    const f=flats.find(f=>f.id===id);
    if(!f||this.home.has(id)||!this.spend(f.price))return;
    this.save.home.built[id]=true;
    this.audio.upgrade();
    bus.emit('toast',{text:f.name+' is yours. Take the lift.',kind:'gold'});
    bus.emit('change');
    this.persist(true);
  }

  furnishRoom(id:string,i:number){
    if(!furnish(this.save,id,i,cost=>this.spend(cost)))return;
    this.home.syncRoom(true);
    this.audio.upgrade();
    bus.emit('toast',{text:collections[i].name+' installed at home',kind:'gold'});
    bus.emit('change');
    this.persist();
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
  private restorePower(byHand: boolean) {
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

  private onCritic(site: Site, happy: boolean) {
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

  private updateEvents(dt: number) {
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

  // ---- districts and weather ----------------------------------------------

  /** A district opens for good once enough has been earned over the whole game. */
  districtOpen(id: string | undefined): boolean {
    if (!id) return true;
    const d = DISTRICTS.find((x) => x.id === id);
    return !!d && this.save.lifetime >= d.requires;
  }

  /** Gates open one after another from the west; a gate stays shut while the one before it is. */
  private countGates(): number {
    let n = 0;
    while (n < GATES.length && this.districtOpen(GATES[n].district)) n++;
    return n;
  }

  private gateLabels(): string[] {
    return GATES.map((g) => `SHOPS AT ${formatCash(DISTRICTS.find((d) => d.id === g.district)!.requires)} EARNED`);
  }

  /** True once Commercial Street, the first district past the first gate, is open. */
  private get gateOpen(): boolean {
    return this.openGates > 0;
  }

  /** What the sky is doing. There is no weather to speak of until Commercial Street opens. */
  get weather(): WeatherKind {
    return this.gateOpen ? this.save.weather.kind : 'sunny';
  }

  private get wetWeather() {
    const w=this.weather;
    return w==='rain' || w==='snow' || w==='drizzle' || w==='squall';
  }

  /** Winter: the last days of every game year, once Commercial Street is open. */
  get isWinter(): boolean {
    if (!this.gateOpen) return false;
    return this.seasonOverride ? this.seasonOverride === 'winter' : isWinterDay(this.save.day);
  }

  /** Where snow does not settle: inside every shop, inside the house and in the pool. */
  private snowShelters(): SnowShelter[] {
    const out: SnowShelter[] = BUSINESSES.map((b) => b.side === 'south'
      ? { x0: b.lotX - 0.05, x1: b.lotX + b.shell.w + 0.05, z0: FAR_FRONT - 0.05, z1: FAR_FRONT + b.shell.d + 0.35, top: 2.8 }
      : {
        x0: b.lotX - 0.05, z0: -b.shell.d - 0.35, z1: 0.05, top: 3.05,
        x1: b.lotX + b.shell.w + (b.shell.expand && this.save.sites[b.id]?.unlocked[b.shell.expand.id] ? b.shell.expand.w : 0) + 0.05,
      });
    out.push({ x0: HOME.hx0 - 0.1, x1: HOME.hx1 + 0.1, z0: HOME.hz0 - 0.1, z1: HOME.hz1 + 0.1, top: HOME.storey * 2 - 0.4 });
    out.push({ x0: HOME.water.x0, x1: HOME.water.x1, z0: HOME.water.z0, z1: HOME.water.z1, top: 0.4 });
    return out;
  }

  /**
   * The turn of the seasons. Winter brings snow (the weather turns to snowfall when it starts),
   * the snow settles over half a minute or so and lies until spring, when it melts; while it lies
   * the ploughs and the sweeper are out.
   */
  private updateSeason(dt: number) {
    const winter = this.isWinter;
    const snow = this.stage.snow;
    if (!this.seasonReady) {
      this.seasonReady = true;
      this.wasWinter = winter;
      snow.cover = winter ? 1 : 0;
      if (this.gateOpen && !inSeason(this.save.weather.kind, winter)) this.save.weather.kind = winter ? 'snow' : 'cloudy';
    } else if (winter !== this.wasWinter) {
      this.wasWinter = winter;
      if (winter) {
        bus.emit('toast', { text: 'Winter is here! Snow is on the way, and the ploughs are out', kind: 'blue' });
        this.setWeather('snow');
      } else {
        if (this.gateOpen) bus.emit('toast', { text: 'Spring is here: the snow is melting', kind: 'gold' });
        if (!inSeason(this.save.weather.kind, false)) this.save.weather = { kind: 'sunny', t: rand(WEATHER_SECONDS[0], WEATHER_SECONDS[1]) };
        bus.emit('change');
      }
    }
    const snowing = this.weather === 'snow';
    if (winter) snow.cover = Math.min(1, snow.cover + dt / (snowing ? 35 : 140));
    else snow.cover = Math.max(0, snow.cover - dt / 50);
    snow.update(dt, snowing ? WINTER.refill : null);
    this.winter.update(dt, snow.cover, snowing, this.player.x, winter);
  }

  /** Changes the weather now. Normally it changes by itself; tests and events call this. */
  setWeather(kind: WeatherKind, seconds = rand(WEATHER_SECONDS[0], WEATHER_SECONDS[1])) {
    this.save.weather = { kind, t: seconds };
    if (!this.gateOpen) return;
    bus.emit('toast', { text: WEATHER[kind].toast, kind: WEATHER[kind].kind });
    bus.emit('change');
  }

  private updateWorld(dt: number) {
    const n = this.countGates();
    if (n > this.openGates) {
      const first = this.openGates === 0;
      this.openGates = n;
      this.street.setGates(n, this.gateLabels());
      this.rebuildCollision();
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

  /** The waste bins outside every shop, and the Stock Exchange's pad. */
  private updateStreetSpots(dt: number) {
    const pl = this.player;
    for (const visitor of this.room ? [pl, ...this.room.friends] : [pl]) {
      if (!visitor.stack.count) continue;
      for (const s of this.sites) {
        if (!s.owned) continue;
        const b = s.toWorld(s.bin);
        if (Math.hypot(visitor.x - b.x, visitor.z - b.z) < BIN_REACH) { this.binAll(b,visitor); break; }
      }
    }
    const on = !this.bot && this.districtOpen('financial') && Math.hypot(pl.x - EXCHANGE.x, pl.z - EXCHANGE.z) < EXCHANGE.r;
    if (!on) { this.exchangeT = 0; this.exchangeShown = false; return; }
    if (this.exchangeShown) return;
    this.exchangeT += dt / this.timeScale;
    if (this.exchangeT >= EXCHANGE_DWELL) {
      this.exchangeShown = true;
      this.audio.chime();
      bus.emit('exchange');
    }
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

  // ---- going public -------------------------------------------------------------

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

  travel(siteId: string, meet?: {x:number; z:number}) {
    if (this.player.boatExit) {
      bus.emit('toast', { text: 'Dock the rowboat and step ashore to travel.', kind: 'blue' });
      return;
    }
    if (this.player.trainExit) {
      bus.emit('toast',{text:'Step off the train at the platform before travelling.',kind:'blue'}); return;
    }
    if (this.flight.riding) {
      bus.emit('toast', { text: 'Wait until the aircraft has landed before travelling.', kind: 'blue' });
      return;
    }
    this.flight.leave();
    this.leaveRest();
    this.homeCars.leave();
    this.room?.leaveBicycle();
    this.shopFloors.leaveForTravel();
    this.home.leave();
    const benches = siteId === 'beach-benches';
    let landmark: { x: number; z: number } | undefined;
    if (siteId === 'sunset-wheel') landmark = {x:wheel.x,z:wheel.z+.9};
    else if (siteId === 'pine-ridge') landmark = summit;
    else if(Object.prototype.hasOwnProperty.call(eastPlaces,siteId))landmark=eastPlaces[siteId as keyof typeof eastPlaces];
    else if(Object.prototype.hasOwnProperty.call(highlands,siteId)) landmark=highlands[siteId as keyof typeof highlands];
    else if (siteId === 'airport-security' && this.airport.available) landmark = SKYLINE.visitorSecurity;
    else if(siteId==='terminal-two')landmark={x:579,z:-5};
    else if(siteId==='south-court')landmark={x:315,z:36};
    else if (siteId === 'airport-terrace' && this.airport.available) landmark = SKYLINE.terrace;
    else if (siteId === 'sunprint-studio' && this.studio.available) landmark = STUDIO;
    else if (siteId === 'lily-landing' && this.boating.available) landmark = DOCK;
    else if (siteId === 'windward-kites' && this.kites.available) landmark = KITE_CART;
    else if (siteId === 'ember-glassworks' && this.glassworks.available) landmark = glassBench;
    else if (siteId === 'garden-railway' && this.railway.available) landmark = this.railway.destination();
    else if (siteId === 'picnic-blanket') landmark = picnicMat;
    else if (siteId === 'picnic-pickup') landmark = picnicShelf;
    if (siteId === 'home' || siteId === 'beach-lane' || benches || landmark) {
      this.player.x = siteId === 'home' ? HOME.door : BEACH_LANE;
      this.player.z = 1.7;
      if (landmark) {
        this.player.x = landmark.x;
        this.player.z = landmark.z + 1.26;
        this.player.bikeSelected = false;
        this.player.cycling = false;
      }
      if (benches) {
        const friend = meet ?? this.room?.friends.find(f => f.restSpot?.kind === 'beach');
        const partner = friend && beachSeats.find(s => Math.hypot(s.x-friend.x,s.z-friend.z)<.05);
        const onBench = partner && beachSeats.filter(s => s.group === partner.group);
        const near = friend ?? beachSeats[0];
        const seat = (onBench && closestSpot(onBench,near.x,near.z,this.spotTaken)) ??
          closestSpot(beachSeats,near.x,near.z,this.spotTaken) ?? beachSeats[0];
        this.player.x = seat.x;
        this.player.z = seat.z + 1.2;
        this.player.bikeSelected = false;
      }
      this.player.vx = 0;
      this.player.vz = 0;
      this.player.rot = siteId==='sakura'||siteId==='twin-falls'||siteId==='fir-lake'?0:Math.PI;
      this.player.y=ridgeHeight(this.player.x,this.player.z);
      this.stage.snapTo(this.player.x, this.player.z);
      this.pickActiveSite(true);
      this.goalTimer = 0;
      return;
    }
    const site = this.sites.find((s) => s.def.id === siteId);
    if (!site || !this.districtOpen(site.def.district)) return;
    const front = site.doorFront();
    const offset = this.stage.doorOffset(front.z - (site.south ? FAR_FRONT : 0));
    const arrival = {x:front.x + offset, z:front.z};
    this.player.x = resolveCircle(arrival, .38, this.groundObstacles()) ? front.x : arrival.x;
    this.player.z = front.z;
    this.player.vx = 0;
    this.player.vz = 0;
    this.player.rot = front.rot;
    this.stage.snapTo(this.player.x, this.player.z);
    this.pickActiveSite(true);
    this.goalTimer = 0;
  }

  /** The player has been set down somewhere else: bring the camera and the active shop along. */
  relocated(x: number, z: number) {
    this.player.vx = this.player.vz = 0;
    this.stage.snapTo(x, z);
    this.pickActiveSite(true);
    this.goalTimer = 0;
  }

  setView(view: CameraView) {
    this.save.settings.view = view;
    this.stage.setView(view);
    this.stage.snapTo(this.player.x, this.player.z);
    this.persist();
  }

  /** Moves the camera in or out. Pinching calls this many times a second, so it is saved with the next routine save. */
  setZoom(zoom: number, save = true) {
    this.stage.setZoom(zoom);
    this.save.settings.zoom = this.stage.zoom;
    if (save) this.persist();
  }

  private parkedBike?:{x:number;y:number;z:number;rot:number;wheel:number;pedal:number};
  // Test actual interiors. The switchbacks, beach and back roads also have negative Z.
  canCycleHere(x=this.player.x,z=this.player.z) {
    if(this.southside.inside(x,z)||inLodge(x,z)||inFlat(this.player)||this.player.onShopFloor||this.home.inside()||sea(x,z)||
       this.seaSwim.contains(x,z)||(this.home.has('pool')&&this.poolSwim.contains(x,z)))return false;
    return !this.sites.some(s=>s.owned && x>s.x0 && x<s.x1 &&
      (s.south ? z>FAR_FRONT && z<FAR_FRONT+s.depth : z<0 && z> -s.depth));
  }

  stepOffBicycle() {
    const player = this.player, obstacles = this.playerObstacles();
    // At a bridge landing step toward the path so the return ride lines up with the opening.
    const onApproach=Math.abs(player.x+493)<53 && Math.abs(player.z-30)<1.65;
    const first=onApproach && (player.z-30)*Math.sin(player.rot)<0 ? -1 : 1;
    for (const side of [first,-first]) {
      const beside = { x: player.x + side * .64 * Math.cos(player.rot), z: player.z - side * .64 * Math.sin(player.rot) };
      if (this.canCycleHere(beside.x,beside.z) && !this.homeCars.pushWalker(beside) && !resolveCircle(beside, .38, obstacles) && !resolveCircle(beside, .38, this.street.vehiclesNear(beside))) {
        player.x = beside.x; player.z = beside.z; return;
      }
    }
    resolveCircle(player, .38, obstacles);
  }

  setTravelSpeed(key:'bikeSpeed'|'vehicleSpeed', percent:number) {
    if (![60,80,100].includes(percent)) return;
    this.save.settings[key]=percent;
    this.persist();
  }

  mountPersonalBike() {
    const p=this.player, bike=this.parkedBike;
    const own=bike && Math.hypot(p.x-bike.x,p.z-bike.z)<1.6;
    if (!own && this.street.bikeRacks.some(r=>Math.hypot(p.x-r.x,p.z-r.z)<2)) {
      bus.emit('toast',{text:'This bicycle is locked. Step away to call your own.',kind:'blue'});
      return;
    }
    this.selectBicycle(true);
  }

  selectBicycle(on: boolean) {
    this.leaveRest();
    this.homeCars.leave();
    this.room?.leaveBicycle();
    const rider=this.player;
    if(!on && rider.cycling){
      const {x,y,z,rot,wheel,pedal}=rider;
      this.parkedBike={x,y,z,rot,wheel,pedal};
      this.stepOffBicycle();
    }
    const parked=this.parkedBike;
    const nearby=on && parked && Math.hypot(parked.x-rider.x,parked.z-rider.z)<1.6;
    if(nearby){
      const spot={x:parked.x,z:parked.z};
      if(!this.homeCars.pushWalker(spot) && !resolveCircle(spot,.38,this.street.vehiclesNear(spot))
         && !resolveCircle(spot,.38,this.playerObstacles()))Object.assign(rider,parked);
    }
    if(on)this.parkedBike=undefined;
    rider.bank=rider.steer=0;
    this.player.vx=this.player.vz=0;
    this.player.bikeSelected = on;
    this.player.cycling = on && this.canCycleHere();
    if(!nearby && this.player.cycling && this.stage.behind && !this.stage.manualLook)
      this.player.rot=this.stage.yaw+Math.PI;
    try { localStorage.setItem('empire-street-travel', on ? 'bicycle' : 'walk'); } catch {}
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
    if (this.room) return;
    this.halt();
    clearSave();
    // The account's copy is put aside too, or the old game would come straight back.
    const restart = () => window.location.reload();
    if (this.cloud) void this.cloud.clear().then(restart, restart);
    else restart();
  }

  /** Stops play and saving, ahead of the page restarting with another game. */
  private halt() {
    this.running = false;
    this.persist = () => {};
  }

  /** Restarts the page with `save` as this device's game. */
  private switchTo(save: SaveData) {
    if (this.room) { this.halt(); this.room.checkpoint(save, true); return; }
    this.halt();
    if (!save.id) save.id = newGameId();
    // If this browser stores nothing, the restarted page finds the game in the account instead.
    writeSave(save, false);
    try { window.name = 'empire-street-switch'; } catch { /* only a hint for the restarted page */ }
    window.location.reload();
  }

  /**
   * The account answered after play had begun, or another device has saved since. Returns
   * true when the page is restarting with the account's game.
   */
  syncWithAccount(): boolean {
    const mine = this.cloud?.settle(this.save, true);
    if (!mine) return false;
    this.switchTo(mine);
    return true;
  }

  /** The account and this device hold different games: play the account's one. */
  async playAccountGame(): Promise<void> {
    const remote = this.cloud?.remote;
    if (!remote) return;
    const mine = this.save;
    this.halt();
    await this.cloud!.setAside(mine); // the game left behind stays available as the previous game
    this.switchTo(remote);
  }

  /** The account and this device hold different games: keep this device's one. False if the upload failed. */
  keepThisGame(): Promise<boolean> {
    for (const s of this.sites) s.persist();
    return this.cloud?.replace(this.save) ?? Promise.resolve(false);
  }

  /** Swaps in the game that was last replaced in the account. False if it could not be done. */
  async bringBackPrevious(): Promise<boolean> {
    if (!this.cloud?.previous) return false;
    for (const s of this.sites) s.persist();
    const back = await this.cloud.bringBack(this.save);
    if (!back) return false;
    this.switchTo(back);
    return true;
  }

  /**
   * Tester codes entered in Settings. Each use banks the amount again,
   * so later businesses can be tried without playing up to them. Returns 0 for any other text.
   */
  redeemTestCode(text: string): number {
    if (this.room && !this.room.host) return 0;
    const amount = testCodeAmount(text);
    if (!amount) return 0;
    this.addCash(amount, this.player.x, this.player.z, false, true);
    this.persist(true);
    bus.emit('change');
    return amount;
  }

  /** A code holding the whole save as it is right now, for the player to keep somewhere safe. */
  recoveryCode(): Promise<string> {
    this.persist();
    return encodeRecovery(this.save);
  }

  /** Reads a recovery code without applying it. Rejects with a RecoveryError the player can be shown. */
  readRecoveryCode(code: string): Promise<SaveData> {
    return decodeRecovery(code);
  }

  /** Replaces this device's progress with the save inside a recovery code, then restarts. */
  async restoreFromCode(code: string): Promise<void> {
    if (this.room) throw new RecoveryError('Leave the room to restore a solo game.');
    const data = await decodeRecovery(code);
    const here = writeSave(data);
    // Whatever the account held is kept as the previous game. With the account in step, the
    // restart finds the restored game there even if this browser stores nothing.
    const there = (await this.cloud?.replace(data)) ?? false;
    if (!here && !there) throw new RecoveryError('This browser is blocking saved data, so the code cannot be restored here.');
    this.halt();
    window.location.reload();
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
  private announcePhase() {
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

  /** The district the player is standing in, for its music. */
  districtHere(): string {
    let d = 'neighborhood';
    for (const g of GATES) if (this.player.x >= g.x && this.districtOpen(g.district)) d = g.district;
    return d;
  }

  /** Graphics quality, from Settings. */
  setQuality(q: 'auto' | 'low' | 'high') {
    this.save.settings.quality = q;
    this.stage.setQuality(q);
    this.persist();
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

  private computeOffline() {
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

  /** How many hours of offline earnings are paid: more once the home has a bedroom. */
  offlineCapHours(): number {
    return ECON.automation.offlineCapHours + this.home.offlineHours();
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
    if (site.def.shell.expand?.id === id) this.stage.snow.setShelters(this.snowShelters(), SEA_FROM);
    this.rebuildCollision();
    for (const s of this.sites) s.refreshPads();
    this.pickActiveSite(true);
    bus.emit('toast', { text: id === '@buy' ? `${site.def.name} is yours!` : `${def.label} unlocked`, kind: 'gold' });
    this.goalTimer = 0;
    bus.emit('change');
    this.persist(true);
  }

  private rebuildCollision() {
    this.collision = [...this.street.obstacles];
    if (this.boating.available)
      this.collision.push({ x0: DOCK.x - 3.72, x1: DOCK.x - 1.51, z0: 26.57, z1: 27.65 });
    if (this.studio.available) {
      const {x,z} = STUDIO;
      this.collision.push(
        {x0:x-3.28,x1:x+3.28,z0:z-1.38,z1:z-.98},
        {x0:x+3.13,x1:x+4.74,z0:z+.96,z1:z+2.08},
        {x0:x-.79,x1:x,z0:z+3.55,z1:z+4.24},
      );
    }
    if (this.kites.available) {
      const {x,z}=KITE_CART;
      this.collision.push({x0:x-1.41,x1:x+1.41,z0:z-.60,z1:z+.72},
        {x0:KITE_MAST.x-.12,x1:KITE_MAST.x+.12,z0:KITE_MAST.z-.12,z1:KITE_MAST.z+.12});
    }
    if (this.glassworks.available) {
      const {x,z}=GLASSWORKS;
      if (this.glassworks.salesAvailable) this.collision.push({x0:x+3.91,x1:x+5.75,z0:z+1.12,z1:z+2.11});
      this.collision.push(
        {x0:x-4.72,x1:x-2.12,z0:z-1.63,z1:z+1.39}, {x0:x-1.68,x1:x+1.68,z0:z-.32,z1:z+1.30},
        {x0:x+1.95,x1:x+5.12,z0:z-1.82,z1:z-.27}, {x0:x+1.72,x1:x+3.22,z0:z+1.21,z1:z+2.49},
        {x0:x-4.20,x1:x-2.10,z0:z+3.55,z1:z+4.07}
      );
    }
    if (this.railway.available) this.collision.push(
      {x0:RAIL.x-7.22,x1:RAIL.x-4.05,z0:RAIL.z-7.57,z1:RAIL.z-5.91},
      {x0:RAIL.x-1.72,x1:RAIL.x+.06,z0:RAIL.z-7.40,z1:RAIL.z-6.73},
    );
    for (const s of this.sites) this.collision.push(...s.worldObstacles);
    this.collision.push(...this.flight.obstacles);
    this.collisionGround = [...this.collision, ...this.home.ground];
    this.streetObstacleCount = this.street.obstacles.length;
    this.collisionRoad = [...this.collisionGround, ...beachCarObstacles];
    for (const site of this.sites) {
      // A person fits the shop doors. The forecourts and the side service lanes stay open to cars.
      const z0 = site.south ? FAR_FRONT : -site.depth;
      this.collisionRoad.push({ x0: site.x0, x1: site.x1, z0, z1: z0 + site.depth });
    }
    if (this.home.has('ground')) this.collisionRoad.push({ x0: HOME.hx0, x1: HOME.hx1, z0: HOME.hz0, z1: HOME.hz1 });
    if (this.home.has('pool')) this.collisionRoad.push(HOME.water);
    this.collisionRoad.push({ x0: BEACH_SWIM.x0, x1: BEACH_SWIM.x1, z0: BEACH_SWIM.z0 - 1, z1: BEACH_SWIM.z1 });
    this.homeVersion = this.home.version;
  }

  /** What the player bumps into where they are now: on the street, or on the home's stairs or upper floor. */
  private trafficEntry = (x: number, side: number) => this.street.trafficEntry(x,side,this.player.x,this.room?.friends);
  private trafficInView = (x: number) => this.trafficEntry(x,1) !== x;

  private vehicleBlocked = (mesh: THREE.Mesh, x: number, z: number, rot: number, spawning = false) => {
    const next = meshBody(mesh,x,z,rot);
    const from = spawning ? undefined : meshBody(mesh,mesh.position.x,mesh.position.z,mesh.rotation.y);
    return this.street.blocksVehicle(next,from,mesh) || this.homeCars.blocksVehicle(next,from,undefined,mesh);
  };

  groundObstacles(): AABB[] {
    if (this.homeVersion !== this.home.version || this.streetObstacleCount !== this.street.obstacles.length)
      this.rebuildCollision();
    return this.collisionGround;
  }

  roadObstacles(): AABB[] {
    this.groundObstacles();
    return this.collisionRoad;
  }

  private spotTaken = (spot: RestSpot) => !!this.room?.friends.some(f =>
    f.restSpot?.id === spot.id || (spot.kind==='beach' && f.sitting && Math.hypot(f.x-spot.x,f.z-spot.z)<.05));

  spotBeside(friend: Player) {
    const p=this.player;
    if (!this.input.enabled || p.unavailable || this.room?.restPending) return;
    const occupied=friend.restSpot;
    if (!occupied || occupied.kind==='toilet') return;
    if (occupied.kind === 'portrait' && (!this.studio.available || p.cycling || p.stack.count || p.kite)) return;
    if (occupied.kind === 'terrace' && (!this.airport.available || p.cycling || p.kite)) return;
    if ((occupied.kind === 'living' || occupied.kind === 'dining') && !this.home.has(occupied.kind)) return;
    if(occupied.kind==='gondola'&&(!this.crossing.docked||p.cycling||p.kite||p.stack.count))return;
    if(occupied.kind==='cruise'&&(!this.cruise.docked||p.cycling||p.kite||p.stack.count))return;
    if(occupied.kind==='fishing'&&(p.cycling||p.kite||p.stack.count))return;
    const spots=occupied.kind==='gondola'?gondolaSeats:occupied.kind==='fishing'?fishingSeats:occupied.kind==='cruise'?cruiseSeats:occupied.kind==='lake'?lakeSeats:inFlat(p)?flatSeats:occupied.kind==='wheel' ? cabins[this.wheelRide.boarding] : occupied.kind==='ridge' ? ridgeSeats : occupied.kind === 'living' ? sofaSeats : occupied.kind === 'dining' ? dinnerSeats : occupied.kind==='terrace' ? terraceSeats : occupied.kind==='bed' ? bedSpots : occupied.kind==='picnic' ? picnicSeats : occupied.kind==='portrait' ? portraitSpots : beachSeats;
    return spots.find(s => s.group===occupied.group && s!==occupied && canReachSpot(p,s) && !this.spotTaken(s));
  }

  private bayVisitors=new BayVisitors();
  private nearSharedSpot() {
    const p = this.player;
    if(Math.abs(p.x+542)<3&&!p.cycling&&!p.kite&&!p.stack.count)
      return closestSpot(gondolaSeats,p.x,p.z,s=>!canReachSpot(p,s)||this.spotTaken(s));
    if(p.x>801&&p.x<807&&p.z< -18&&!p.cycling&&!p.kite&&!p.stack.count)
      return closestSpot(fishingSeats,p.x,p.z,s=>!canReachSpot(p,s)||this.spotTaken(s));
    if(p.x>808&&p.x<814&&p.z< -18&&!p.cycling&&!p.kite&&!p.stack.count)
      return closestSpot(cruiseSeats,p.x,p.z,s=>!canReachSpot(p,s)||this.spotTaken(s));
    if(p.x>=620&&!inFlat(p)&&!p.cycling&&!p.kite)return closestSpot(lakeSeats,p.x,p.z,s=>!canReachSpot(p,s)||this.spotTaken(s));
    if(inFlat(p))return closestSpot(flatSeats,p.x,p.z,s=>!canReachSpot(p,s)||this.spotTaken(s));
    if (Math.abs(p.x-wheel.x)<2.3 && Math.abs(p.z-wheel.z-2)<2.3 && !p.kite && !p.stack.count)
      return closestSpot(cabins[this.wheelRide.boarding],p.x,p.z,s=>!canReachSpot(p,s)||this.spotTaken(s));
    if (p.x < -140) return closestSpot(ridgeSeats,p.x,p.z,s => !canReachSpot(p,s) || this.spotTaken(s));
    if (this.home.level === 'upper') {
      if (this.home.has('bathroom') && canReachSpot(p,toiletSpot) && !this.spotTaken(toiletSpot)) return toiletSpot;
      if (this.home.has('bedroom'))
        return closestSpot(bedSpots,p.x,p.z,s => !canReachSpot(p,s) || this.spotTaken(s));
    } else if (this.home.inside()) {
      const seats = p.x < -21 ? sofaSeats : dinnerSeats;
      if (this.home.has(seats[0].kind))
        return closestSpot(seats,p.x,p.z,s => !canReachSpot(p,s) || this.spotTaken(s));
    } else if (this.picnic.served && Math.abs(p.x-picnicMat.x)<3.25 && Math.abs(p.z-picnicMat.z)<2.8) {
      return closestSpot(picnicSeats,p.x,p.z,s => !canReachSpot(p,s) || this.spotTaken(s));
    } else if (this.airport.available && Math.abs(p.x-SKYLINE.terrace.x)<4 && Math.abs(p.z-SKYLINE.terrace.z)<3 && !p.cycling && !p.kite) {
      return closestSpot(terraceSeats,p.x,p.z,s => !canReachSpot(p,s) || this.spotTaken(s));
    } else if (p.z< -18 && p.x>268 && p.x<279) {
      return closestSpot(beachSeats,p.x,p.z,s => !canReachSpot(p,s) || this.spotTaken(s));
    }
  }

  applySharedRest(spot?: RestSpot) {
    const p=this.player;
    p.restAt(spot);
    p.vx=p.vz=0;
    if (spot) p.bikeSelected=false;
  }

  private leaveRest() {
    if (!this.player.restSpot && !this.room?.restPending) return;
    if (this.room) this.room.requestRest();
    else this.applySharedRest();
  }

  private nearGardenSeat() {
    const p=this.player;
    if (!atMarket(p.x,p.z) && p.x> -490 && (p.z < 20 || (p.z > 41 && p.x<866))) return;
    let best, distance=1.85;
    for(const seat of gardenSeats) {
      const d=Math.hypot(p.x-seat.x,p.z-seat.z);
      if(d>=distance || this.room?.friends.some(f=>Math.hypot(f.x-seat.x,f.z-seat.z)<.12)) continue;
      best=seat; distance=d;
    }
    return best;
  }

  private movePlayer(dt: number) {
    const p = this.player;
    const input=this.input;
    const yaw=this.stage.yaw;
    const riding=p.bikeSelected && this.canCycleHere();
    input.bikeSteering=riding && this.stage.behind && input.keyboardTravel;
    const wasWalking=input.walkingWithKeys;
    input.walkingWithKeys=input.keyboardTravel && !riding && !p.carSeat && !p.passenger && !p.waterPose;
    if(wasWalking && !input.keyboardTravel && !input.x && !input.y && !riding && !p.carSeat)
      p.vx=p.vz=0;
    if (this.flight.riding) { p.vx = p.vz = 0; return; }
    if (this.flight.holdSeat()) return;
    if (this.shopFloors.move(dt,yaw)) return;
    if (this.boating.step()) return;
    if (p.trainExit) return;
    if (p.restSpot || this.room?.restPending) {
      if (!this.input.x && !this.input.y) return;
      this.leaveRest();
    }
    if (p.sitting && seatedInGarden(p.x,p.z) && this.room &&
        this.room.friends.some(f => f.sitting && Math.hypot(f.x-p.x,f.z-p.z)<.05 && this.room!.numberForActor(f)<this.room!.myNumber)) {
      p.sitting=false;p.z+=.82;
    }
    if (p.sitting) {
      if (seatedInGarden(p.x,p.z) && !this.input.x && !this.input.y && !p.unavailable) return;
      p.sitting = false;
    }
    if(inFlat(p)){
      p.bikeSelected=false;
      p.move(dt,input,this.save.playerUp.playerSpeed??0,this.apartments.walls,yaw);
      return;
    }
    if (this.homeCars.move(dt)) return;
    if (p.waterPose) {
      const area = this.seaSwim.contains(p.x,p.z) || p.z <= BEACH_SWIM.z1 ? this.seaSwim : this.poolSwim;
      area.move(p,dt,this.input,yaw);
      return;
    }
    if(sea(p.x,p.z))Object.assign(p,{x:eastPlaces.marina.x,z:eastPlaces.marina.z});
    const x = p.x, z = p.z;
    p.move(dt,this.input,this.save.playerUp.playerSpeed ?? 0,this.playerObstacles(),yaw,this.street.vehiclesNear(p),riding,this.save.settings.bikeSpeed/100);
    if (!p.passenger && this.home.level === 'ground') {
      this.shopFloors.keepClear(p);
      this.homeCars.pushWalker(p);
      if(sea(p.x,p.z,-.14)){p.x=x;p.z=z;}
      this.railway.clearWalker(p);
      this.boating.clearWalker(p, x, z);
      if (this.seaSwim.contains(p.x,p.z)) this.seaSwim.enter(p,x,z);
      else if (this.home.has('pool')) this.poolSwim.enter(p,x,z);
    }
  }

  private playerObstacles(): AABB[] {
    if(inFlat(this.player))return this.apartments.walls;
    return this.home.level === 'ground' ? this.groundObstacles() : this.home.obstacles();
  }

  /** The arcade, while the player stands at its claw machine and may play; else null. */
  private clawSite(): Site | null {
    if (!this.input.enabled || this.player.unavailable || this.player.carSeat || (this.room && !this.room.host)) return null;
    const site = this.sites.find((s) => s.claw);
    const spot = site?.clawSpot();
    if (!site || !spot || Math.hypot(this.player.x - spot.x, this.player.z - spot.z) > 1.5) return null;
    return site;
  }

  private updateClawButton() {
    const site = this.clawSite();
    this.clawButton.hidden = !site;
    if (!site) return;
    const busy = site.claw!.busy;
    const title = busy ? 'Grabbing…' : `Play the claw · ${formatCash(CLAW_PRICE)}`;
    if (this.clawButton.textContent !== title) this.clawButton.textContent = title;
    this.clawButton.disabled = busy;
  }

  /** One go on the arcade's claw machine: it always wins a plush toy, rarer ones less often. */
  playClaw(): boolean {
    const site = this.clawSite();
    const claw = site?.claw;
    if (!site || !claw || claw.busy || !this.spend(CLAW_PRICE)) return false;
    const total = PLUSHIES.reduce((a, p) => a + p.weight, 0);
    let roll = Math.random() * total, prize = 0;
    while (prize < PLUSHIES.length - 1 && roll >= PLUSHIES[prize].weight) roll -= PLUSHIES[prize++].weight;
    const spot = site.clawSpot()!;
    // turn to the machine, which stands between the player and the road
    this.player.rot = Math.PI;
    this.audio.tap();
    this.save.stats.claws++;
    this.save.flags['@claw'] = true;
    this.goalTimer = 0;
    claw.play(prize, () => {
      const plushies = this.save.plushies;
      const fresh = plushies[prize] === 0;
      plushies[prize]++;
      site.refreshPrizes();
      const have = plushies.filter((n) => n > 0).length;
      const name = PLUSHIES[prize].name;
      this.audio.sale();
      this.particles.burst(spot.x, 1.6, spot.z - 0.9, [0xf472b6, 0xfacc15, 0x22d3ee], 16, 2.6, 0.1);
      bus.emit('toast', { text: fresh ? `You won a ${name} plush! (${have}/${PLUSHIES.length})` : `Another ${name} plush (you have ${plushies[prize]})`, kind: fresh ? 'gold' : 'blue' });
      this.checkAchievements();
      bus.emit('change');
      this.persist();
    });
    bus.emit('change');
    return true;
  }

  /** Each shop across the road is pointed out once, when it can first be bought. */
  private acrossHint() {
    for (const site of this.sites) {
      const key = `@across:${site.def.id}`;
      if (!site.south || site.owned || this.save.flags[key] || !site.buyAvailable()) continue;
      this.save.flags[key] = true;
      bus.emit('toast', { text: `${site.def.name} is for sale across the road: cross at the zebra crossing`, kind: 'blue' });
      return;
    }
  }

  /** Once the first shop is doing well, the home plot is pointed out. */
  private homeHint() {
    if (this.save.flags['@homeHint'] || this.home.has('plot') || this.save.lifetime < 8_000) return;
    this.save.flags['@homeHint'] = true;
    bus.emit('toast', { text: 'A plot is for sale at the west end of the street: build your own home there', kind: 'blue' });
  }

  private onHomeBuilt(piece: HomePiece) {
    for (const s of this.sites) s.applyUpgrades();
    this.rebuildCollision();
    this.addXp(5);
    this.track('home', 1);
    bus.emit('change');
    this.persist(true);
  }

  private pickActiveSite(force = false) {
    let best: Site | null = null;
    let bestDist = Infinity;
    for (const s of this.sites) {
      if (!s.owned) continue;
      const d = (this.player.x < s.left ? s.left - this.player.x : this.player.x > s.x1 ? this.player.x - s.x1 : 0)
        // Across the road counts as far: the shop on the player's own side wins at the same x.
        + Math.max(0, s.south ? ROAD_MID - this.player.z : this.player.z - ROAD_MID);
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
    const friends = this.room?.friends;
    for (const s of this.sites) {
      const margin = s.live ? LIVE_LEAVE : LIVE_NEAR;
      const left = s.left - margin, right = s.x1 + margin;
      const nearby = (this.player.x >= left && this.player.x <= right) || friends?.some(p => p.x >= left && p.x <= right);
      s.setLive(s.owned && (s === best || !!nearby || (s.live && s.hasTrafficInView())));
    }
  }

  private updateGoal() {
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
    this.passiveReputation(1);
    for (const s of this.sites) {
      const fees = s.collectFees();
      if (fees > 0) bus.emit('toast', { text: `${s.def.name}: ${s.members} members paid ${formatCash(fees)}`, kind: 'gold' });
    }
    for (const s of this.sites) {
      const line = s.owned ? s.trending : null;
      if (line) bus.emit('toast', { text: `${s.def.products.find((x) => x.id === line)!.name} are in fashion today at ${s.def.name}`, kind: 'gold' });
    }
  }

  /** `urgent`: a moment worth not losing (a purchase, leaving the page), so the cloud copy is not left waiting. */
  persist(urgent = false, leaving = false) {
    for (const s of this.sites) s.persist();
    // Upstairs or on the stairs, the game reopens at the foot of the stairs.
    const at = sea(this.player.x,this.player.z)?eastPlaces.marina:inFlat(this.player)?eastPlaces.solstice:this.flight.exit() ?? this.shopFloors.exit() ?? this.player.boatExit ?? this.player.trainExit ?? this.home.restPosition();
    this.save.pos.x = at.x;
    this.save.pos.z = at.z;
    if (this.room) {
      this.room.checkpoint(this.save);
      return;
    }
    this.localOk = writeSave(this.save);
    this.cloud?.offer(this.save, urgent, leaving);
  }

  applyRoomSave(next: SaveData) {
    const homeChanged = rooms.some(r=>installed(this.save,r.id)!==installed(next,r.id)) || Object.keys(next.home.built).length !== Object.keys(this.save.home.built).length;
    const yardChanged = !!this.save.sites.burger.unlocked.expand !== !!next.sites.burger.unlocked.expand;
    const layoutChanged = this.sites.some(s => {
      const incoming = next.sites[s.def.id];
      return incoming.owned !== s.owned || Object.keys(incoming.unlocked).length !== Object.keys(s.save.unlocked).length;
    });
    const settings = this.save.settings;
    Object.assign(this.save, next, {settings});
    for (const s of this.sites) s.applyRoomSave(next.sites[s.def.id]);
    this.home.syncRoom(homeChanged);
    const gates = this.countGates();
    const gatesChanged = gates !== this.openGates;
    if (gatesChanged) {
      this.openGates = gates;
      this.street.setGates(gates,this.gateLabels());
    }
    if (yardChanged) this.street.setYard(!!next.sites.burger.unlocked.expand);
    if (layoutChanged || homeChanged || gatesChanged) {
      this.rebuildCollision();
      for (const s of this.sites) s.refreshPads();
      this.stage.snow.setShelters(this.snowShelters(),SEA_FROM);
    }
    this.updateGoal();
    bus.emit('change');
  }

  // ---- loop ---------------------------------------------------------------

  start() {
    document.body.classList.add('game-active');
    if (this.running) return;
    this.running = true;
    // Prepare materials while the world is first loading, before the player
    // turns towards traffic or a shop with a previously unseen shader.
    if(!this.hasStarted)this.stage.renderer.compile(this.stage.scene,this.stage.camera);
    this.hasStarted = true;
    cancelAnimationFrame(this.frameId);
    this.intervals.fill(1/60);
    this.last = performance.now();
    this.frameId = requestAnimationFrame((t) => this.frame(t));
  }

  // Average one short window of presentation intervals. A missed refresh
  // is shared across the window while input is still sampled every frame.
  private intervals=new Float64Array(8).fill(1/60);
  private intervalIndex=0;
  private pacedDelta(ms:number){
    let total=0;
    for(const dt of this.intervals)total+=dt;
    const mean=total/this.intervals.length;
    const i=this.intervalIndex;
    const sample=Math.min(.1,mean*2.5,ms/1000);
    total+=sample-this.intervals[i];
    this.intervals[i]=sample;
    this.intervalIndex=(i+1)%this.intervals.length;
    return Math.max(.004,total/this.intervals.length);
  }

  private frame(now: number) {
    if (!this.running) return;
    const frameMs = Math.max(0, now - this.last);
    this.last = now;
    const real = this.pacedDelta(frameMs);
    const elapsed=real*this.timeScale;
    const count=Math.max(1,Math.ceil(elapsed*30-1e-6));
    for(let i=0;i<count;i++)this.step(elapsed/count);
    this.render(real, frameMs);
    this.frameId = requestAnimationFrame((t) => this.frame(t));
  }

  private step(dt: number) {
    if (this.room && !this.room.connected) return;
    this.room?.advance(dt);
    this.railway.step();
    if (this.coinTimer > 0) { this.coinTimer -= dt; if (this.coinTimer <= 0) this.coinIdx = 0; }
    this.floatTimer -= dt;
    if (this.floatAcc > 0 && this.floatTimer <= 0) {
      this.floats.show(this.player.x, 2.3, this.player.z, '+' + formatCash(this.floatAcc), 'cash');
      this.floatAcc = 0;
      this.floatTimer = 0.28;
    }

    if (this.room && !this.room.host) {
      this.time += dt;
      this.input.update();
      this.movePlayer(dt);
      this.home.update(dt, this.time, true);
      this.railway.standOnPlatform(this.player);
      this.boating.dockHeight(this.player);
      this.room.placePassengers();
      this.pickActiveSite();
      for (const s of this.sites) s.animateProps(dt);
      this.particles.update(dt);
      this.flights.update(dt);
      this.street.update(dt, this.player.x, this.player, this.room?.friends, this.room?.airportSeconds() ?? this.time);
      this.updateSeason(dt);
      return;
    }
    const save = this.save;
    this.time += dt;
    save.stats.playTime += dt;
    save.clock += dt / ECON.day.length;
    if (save.clock >= 1) { save.clock -= 1; this.newDay(); }
    const rush = this.isRush();
    if (rush && !this.wasRush) bus.emit('toast', { text: 'Rush hour! Customers are pouring in', kind: 'red' });
    this.wasRush = rush;
    this.announcePhase();
    this.audio.setMood(this.home.inside() ? 'home' : this.districtHere(), this.dayPhase() === 'night');
    this.audio.setWinter(this.isWinter);
    // fewer people out late at night, and fewer on low quality
    this.walkers.density = (this.dayPhase() === 'night' ? 0.45 : 1) * (this.save.settings.quality === 'low' ? 0.6 : 1);

    this.input.update();
    if (this.bot) this.bot(dt);
    this.movePlayer(dt);
    this.home.update(dt, this.time);
    this.railway.standOnPlatform(this.player);
    this.boating.dockHeight(this.player);
    this.room?.placePassengers();
    this.pickActiveSite();
    for (const s of this.sites) s.update(dt, this.time);
    this.flights.update(dt);
    this.particles.update(dt);
    this.street.update(dt, this.player.x, this.player, this.room?.friends, this.room?.airportSeconds() ?? this.time);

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
    this.updateSeason(dt);
    this.updateStreetSpots(dt);
    this.metaTimer -= dt;
    if (this.metaTimer <= 0) { this.metaTimer = 1.5; this.checkAchievements(); this.homeHint(); this.acrossHint(); }
    this.dateTimer -= dt / this.timeScale;
    if (this.dateTimer <= 0) {
      this.dateTimer = 20;
      this.refreshDaily();
    }
    this.saveTimer += dt / this.timeScale;
    if (this.saveTimer > 5) { this.saveTimer = 0; this.persist(); }
  }

  private render(dt: number, frameMs: number) {
    const stage = this.stage;
    stage.setWeather(this.weather, dt);
    stage.setPower(this.event?.kind !== 'powercut', dt);
    if (this.room && !this.room.host) {
      // Snapshots carry the host clock. Ease between them, including across midnight.
      const delta = (this.save.clock - this.lightClock + 1.5) % 1 - 0.5;
      this.lightClock = (this.lightClock + delta * (1 - Math.exp(-4 * dt)) + 1) % 1;
    } else this.lightClock = this.save.clock;
    stage.setTime(this.lightClock);
    waterWeather(this.time,stage.scene,this.street.raining);
    const filmTime = this.room?.screenSeconds() ?? this.save.clock * ECON.day.length;

    this.home.showProgram(filmTime);
    if (this.street.beachLife) setBeachTide(filmTime);
    for (const site of this.sites) site.drawEquipment(this.time, filmTime, !!this.room && !this.room.host);
    setNight(stage.night, stage.haloScale);
    const worldSeconds = this.room?.airportSeconds() ?? (this.save.day - 1 + this.save.clock) * ECON.day.length;
    this.shopFloors.update(filmTime,dt,worldSeconds);
    this.airport.update(worldSeconds, dt);
    this.international.update(worldSeconds);
    this.flight.update(worldSeconds, dt);
    this.international.boardGroup();
    this.wheelRide.update(worldSeconds,this.player,this.room?.friends ?? []);
    this.fishing.update(worldSeconds,this.player,this.room?.friends ?? [],this.input.enabled);
    this.crossing.update(worldSeconds,this.player,this.room?.friends ?? []);
    this.cruise.update(worldSeconds,this.player,this.room?.friends ?? []);
    if (import.meta.env.DEV && this.companionPreview && !this.player.unavailable) {
      stage.follow(this.player.x+.45,this.player.z,dt,this.player.y+.32,'home');
    } else if (this.player.cabin) {
      const c=this.player.cabin;
      if(this.player.restSpot?.kind==='gondola')stage.follow(c.x,c.z,dt,c.y,'terminal',Math.PI);
      else if(this.player.restSpot?.kind==='cruise')stage.follow(c.x,c.z,dt,c.y,'terminal',0);
      else stage.follow(c.x*.68+wheel.x*.32,c.z+6,dt,c.y+.5,'terminal',0);
    } else if (this.flight.riding) {
      const target = this.flight.focus;
      stage.follow(target.x, target.z, dt, target.y, 'scope');
    } else if (this.international.watching) {
      const target=this.international.focus;
      stage.follow(target.x,target.z,dt,target.y,'scope');
    } else if (this.airport.watching) {
      const target = this.airport.focus;
      stage.follow(target.x, target.z, dt, target.y, 'scope');
    } else if (this.airport.insideTerminal) {
      stage.follow(this.player.x, this.player.z, dt, this.player.y, 'terminal', this.airport.windowBearing);
    } else if (this.player.restSpot?.kind === 'ridge') {
      const seat=this.player.restSpot;
      if(seat.group.startsWith('peak-'))stage.overlook(seat.x,seat.y,seat.z,dt,seat.id.startsWith('scope-'));
      else if(seat.group.startsWith('cafe-'))stage.follow(seat.x,-220,dt,seat.y,'scope');
      else stage.follow(summit.x, summit.z-4, dt, summit.height, 'terminal', 0);
    } else if (this.player.restSpot?.kind === 'living') {
      stage.follow(-24.5, -11, dt, .5, 'home');
    } else if (this.player.restSpot?.kind === 'dining') {
      stage.follow(-18, -7.6, dt, .28, 'home');
    } else if (stage.chase) {
      stage.followBehind(this.player, dt, this.shopFloors.cameraWalls() ?? this.playerObstacles(), this.homeCars);
    } else stage.follow(this.player.x, this.player.z, dt, this.player.y);
    stage.camera.updateMatrixWorld();
    this.shopFloors.visibility();
    beginBicycleLights();
    this.chars.begin(stage.camera);
    this.bubbles.begin();
    this.room?.updateGestures(dt);
    if (import.meta.env.DEV) this.companionPreview?.(this.chars, dt);
    this.player.draw(this.chars, dt);
    const bike=this.parkedBike;
    if(bike && Math.hypot(bike.x-this.player.x,bike.z-this.player.z)<60)
      this.chars.drawBike(bike.x,bike.y,bike.z,bike.rot,this.player.look.scale,bike,true);
    if (this.room) this.room.draw(this.chars,this.bubbles,dt, () => { for (const s of this.sites) s.draw(dt); });
    else for (const s of this.sites) s.draw(dt);
    if (this.event?.kind === 'powercut' && this.powerSite) {
      const box = this.powerSite.worldMeter();
      this.bubbles.draw(box.x, 2.25, box.z, 'bolt', 0, false, 0.9 + Math.sin(this.time * 9) * 0.08);
    }
    const visitTime = Date.now();
    this.street.gardenVisit.draw(this.chars,this.player.x,true,this.homeCars.occupiesBay(70,18.9),visitTime,this.vehicleBlocked,this.trafficInView);
    this.street.bakeryVisit.draw(this.chars,this.player.x,!!this.save.sites.bakery?.owned,this.homeCars.occupiesBay(67.8,ROAD.parking),visitTime,this.vehicleBlocked,this.trafficInView);
    this.shopFloors.drawVisitors(this.chars);
    this.street.raining=this.wetWeather && this.weather!=='snow';
    this.cityLife.draw(this.chars,this.sites,this.player,this.lightClock,worldSeconds,dt,this.vehicleBlocked);
    this.walkers.phase = this.dayPhase();
    this.walkers.wet = this.street.raining;
    this.southside.draw(this.chars,worldSeconds,dt);
    this.international.draw(this.chars,worldSeconds);
    this.flight.drawVisitors(this.chars,worldSeconds);
    this.market.draw(this.chars,worldSeconds);
    this.bayVisitors.draw(this.chars,worldSeconds,this.player.x,this.player.z,this.walkers.wet,this.walkers.density);
    this.walkers.draw(this.chars, dt, this.player.x, this.player.z, this.sites);
    this.railway.draw(this.chars);
    this.glassworks.draw(this.chars);
    this.kites.draw(this.chars, dt);
    this.boating.draw(this.chars);
    this.studio.draw(this.chars, dt);
    this.airport.draw(this.chars);
    this.street.lawn.draw(this.chars, this.player.x, this.player.z, filmTime);
    this.street.beachLife?.picnic.draw(this.picnic.served,dt);
    const bathers = this.street.beachLife?.draw(this.chars, this.player.x, this.player.z, filmTime);
    if (bathers || (this.home.has('pool') && Math.abs(this.player.x - HOME.water.x1) < 30))
      setSwimTime(this.time, this.player, this.room?.friends ?? [], bathers);
    if (Math.abs(this.player.x+10)<28 && this.save.clock>.24 && this.save.clock<.83) drawPlayground(this.chars,this.time);
    this.marina.update();
    this.motors.update();
    this.homeCars.render(this.time);
    this.apartments.update();
    const activeRest = this.player.restSpot;
    const seat = activeRest ?? this.nearSharedSpot() ?? this.nearGardenSeat();
    const picnic = this.picnic.prompt();
    const cruiseSeat=seat && 'kind' in seat && seat.kind==='cruise';
    const gondola=seat && 'kind' in seat && seat.kind==='gondola';
    this.restButton.disabled=!activeRest&&((!!cruiseSeat&&!this.cruise.docked)||(!!gondola&&!this.crossing.docked));
    this.restButton.hidden = activeRest?.kind === 'terrace' || activeRest?.kind === 'portrait' || (!seat && !picnic) || !this.input.enabled || (!activeRest && this.player.unavailable);
    if (!this.restButton.hidden) {
      const title = activeRest?.kind==='gondola'?'Return to station':
        gondola?(this.crossing.docked?'Board cable car · ':'Cable car returns · ')+this.crossing.remaining+'s':
        activeRest?.kind==='fishing'?'Stop fishing':activeRest?.kind==='cruise'? 'Return to pier' :
        cruiseSeat?(this.cruise.docked?'Board cruise · ':'Boat returns · ')+this.cruise.remaining+'s':
        activeRest?.kind==='wheel' ? 'Exit ride' : activeRest?.kind==='bed' ? 'Wake up' : this.player.sitting ? 'Stand up' : picnic ? picnicLabels[picnic] : seat!.label;
      if (this.restButton.textContent!==title) this.restButton.textContent=title;
    }
    if(this.shopFloors.exit()){
      this.restButton.hidden=!this.input.enabled || (!this.player.sitting&&!this.shopFloors.diningSeat());
      const label=this.player.sitting?'Stand up':'Eat on terrace';
      if(this.restButton.textContent!==label)this.restButton.textContent=label;
    }
    this.gardenGames.update();
    this.updateClawButton();
    this.input.showReverse(this.input.enabled && (this.player.carSeat==='driver'||(this.player.cycling&&!this.player.passenger)));
    this.ring.visible = !this.player.aboard && !this.player.trainExit && !this.player.boatExit && !this.player.carSeat && !this.player.waterPose && !activeRest;
    this.ring.rotation.z=ridgeSlope(this.player.x,this.player.z);
    this.ring.position.set(this.player.x, this.player.y + 0.035, this.player.z);
    this.ring.scale.setScalar(1 + Math.sin(this.player.phase * 0.9) * 0.04);
    this.chars.end();
    this.bubbles.end();
    this.items.flush();
    this.audio.gardenGuitar(this.player.x - MUSIC, this.player.z - 35.45, filmTime);
    this.audio.gardenWater(Math.hypot(this.player.x - 83, this.player.z - 22.8));
    this.audio.setEquipment(this.activeSite.equipmentNoise());

    // objective marker + off-screen pointer
    const g = this.player.onShopFloor || this.player.x < -58 || this.homeCars.finding || this.airport.watching || this.flight.away ? null : this.goal;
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
    if(stage.behind && !this.player.carSeat && !this.player.shopExit){
      this.homeCars.clearSightline();
      this.street.clearSightline(this.player);
    }
    stage.render(frameMs, dt);
  }
}

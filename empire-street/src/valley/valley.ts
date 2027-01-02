// The rebuilt city, playable on its own while it grows. It has its own save and never reads or
// writes the live game's. Opened from the start screen or with ?world=valley.

import { Garage } from './garage';
import { apart, at as standing, inGarage, inLift, level } from './garage-plan';
import { Helm } from './helm';
import { shopGlass } from './carcass';
import { ICON } from '../ui/icons';
import * as THREE from 'three';
import './valley.css';
import './panels.css';
import './guide.css';
import { Input } from '../core/input';
import { turning } from '../ui/device';
import type { WeatherKind } from '../config/types';
import { beginBicycleLights } from '../gfx/bicycle';
import { CharacterRenderer, worldTilt } from '../gfx/characters';
import { alarm, mindOf, move, senses, speaker } from '../gfx/mood';
import type { Footing } from '../core/audio';
import { ItemPool } from '../gfx/items';
import { setNight, spillCeiling } from '../gfx/night';
import { waterWeather } from '../gfx/open-water';
import { type CameraView, Stage } from '../gfx/stage';
import { cast } from '../online/avatar';
import { Player } from '../world/actors';
import { TASTE } from '../world/handwork';
import { BOUNDS, DISTRICTS, SPAWN } from './plan';
import { Network, riverAt } from './network';
import { ROSES, pondAt, rosesAt } from './parkland';
import { Terrain, coastZ } from './terrain';
import { deckAt } from './parkland';
import { LODGE } from '../config/home-city';
import { Air, air, thickenAir } from './air';
import { Adrift } from './adrift';
import { flues } from './buildings';
import { waterClock } from '../gfx/open-water';
import { isWinterDay } from '../core/weather';
import type { Groundwork } from './groundwork';
import { Grass } from './grass';
import { Visits } from './visits';
import { Vault } from './vault';
import type { Scenery } from './scenery';
import { sight } from './flock';
import { Folk } from './folk';
import { Life } from './life';
import { Seats } from './seats';
import { Sealife } from './sealife';
import { Hilllife } from './hilllife';
import { GREEN } from './upland';
import { settle, stir } from './stir';
import { SeaSwim } from './swim';
import { Wildlife } from './wildlife';
import { Looks } from './looks';
import { CEILING } from './carcass';
import { levels } from '../world/shop-building';
import { Lens } from './lens';
import { Elbow } from './elbow';
import { overlap, pushOut, solid, type Solid } from './solids';
import { Boarding } from './boarding';
import { Borrow, NAMES, REACH, type Ride } from './borrow';
import type { ParkedBike } from './racks';
import type { Car } from './traffic';
import { PlayerCar } from './driving';
import { PACES, paceOf, type DriveKind } from './vehicles';
import { FAR, Traffic, type Obstacle } from './traffic';
import { Guide, type Advice } from './guide';
import { easyToClose, Notices } from './panels';
import { CityMap, drawCity, metres, minutes, type Choice, type Marker } from './map';
import { MiniMap } from './minimap';
import { prefs } from '../core/prefs';
import { food } from '../online/room';
import type { ItemKind } from '../config/types';
import { Friends, Strollers, type Friend } from './friends';
import { playerSpeed } from '../config/economy';
import { Access } from './access';
import { Airport } from './airport';
import { Railway } from './railway';
import { CarParks } from './carparks';
import { Rescue } from './rescue';
import { Transit } from './transit';
import { Merge } from './access';
import { Port } from './port';
import { Shops } from './shops';
import { ValleyRoom } from './room';
import { ValleyHud } from './hud';

const KEY = 'empire-valley-test';
interface Parked { x: number; z: number; rot: number; y?: number }
interface Save { v: 1; x: number; z: number; rot: number; y?: number; clock: number; bike: boolean; view: CameraView; zoom: number; car?: Parked; fleet?: Parked[]; goal?: { x: number; z: number; name: string } }
/** The house cars: teal, and an old ochre. */
const HOUSE_CARS: { paint: number; kind: DriveKind }[] = [{ paint: 0x297780, kind: 'coupe' }, { paint: 0xc89049, kind: 'offroad' }];
const icon = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
/** A picture for what can be picked up at a counter. */
const FACES: Partial<Record<ItemKind, string>> = { burger: '🍔', coffee: '☕', beans: '🫘', croissant: '🥐', dough: '🥟', pizza: '🍕', bread: '🍞', donut: '🍩', produce: '🥬', fruit: '🍎', milk: '🥛', snack: '🍟', icecream: '🍦', shake: '🥤', popcorn: '🍿', soda: '🥤', smoothie: '🧃', water: '💧', noodles: '🍜', boba: '🧋', chocolate: '🍫', soap: '🧼', tee: '👕', jeans: '👖', sneakers: '👟', phone: '📱', laptop: '💻', ticket: '🎟️', towel: '🏖️', chair: '🪑', sidetable: '🪵', sofa: '🛋️', keycard: '🔑', tray: '🍽️', bottle: '🍾', robot: '🤖', parcel: '📦', handbag: '👜', perfume: '🌸', token: '🪙', suitcase: '🧳', souvenir: '🎁', boardingpass: '✈️' };
const ICONS = {
  cup: icon('<path d="M6 8h10v6a5 5 0 0 1-10 0zM16 9.500h1.500a2.500 2.500 0 0 1 0 5H16M8.500 2.800v2M12 2.800v2M5 21.500h12"/>'),
  run: icon('<circle cx="15" cy="4.4" r="1.9"/><path d="M7 9.4 11 7l3.6 1.6L12 13l3.4 2.6-.8 5M14.6 8.6l1.8 3 3.2.4M11 14.6 9 18l-4.6.6"/>'),
  bike: icon('<circle cx="6" cy="16" r="3.6"/><circle cx="18" cy="16" r="3.6"/><path d="m6 16 4-7h5l3 7M10 9l3 7H6M15 9l-1-3h3"/>'),
  car: icon('<path d="M4 16v-3.5l2-5A2 2 0 0 1 8 6h8a2 2 0 0 1 2 1.5l2 5V16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4.5 12h15M7 17v2M17 17v2"/>'),
  left: icon('<path d="M19 20v-6a4 4 0 0 0-4-4H5M10 5l-5 5 5 5"/>'),
  right: icon('<path d="M5 20v-6a4 4 0 0 1 4-4h10M14 5l5 5-5 5"/>'),
  on: icon('<path d="M12 21V4M6 10l6-6 6 6"/>'),
  horn: icon('<path d="M4 10v4h3l8 4V6l-8 4zM18.5 9a4.5 4.5 0 0 1 0 6"/>'),
  bell: icon('<path d="M5 16c0-6 2-10 7-10s7 4 7 10zM3.5 16h17M12 6V3.5M10 19.5a2 2 0 0 0 4 0"/>'),
  brake: icon('<circle cx="12" cy="12" r="8"/><path d="M12 8v5M12 16v.2"/>'),
  there: icon('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.3"/>'),
};

/** What people say as they hand over the wheel. */
const THANKS = ['“Take it for a spin, I could use the walk”', '“Be my guest! Lovely day for it”', '“All yours. Mind the ducks”', '“Go on then, bring it back with a full tank”'];

export class Valley {
  /** What is thinned out between the lens and the player; the picture tools switch it off. */
  readonly sight = sight;
  readonly stage: Stage; readonly input: Input; readonly net: Network; readonly terrain: Terrain;
  private readonly phone = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  readonly player: Player; readonly scenery: Scenery; readonly traffic: Traffic;
  /** The car the player drives, out of all the cars they own. */
  car: PlayerCar; readonly fleet: PlayerCar[] = []; readonly guide: Guide;
  readonly map: CityMap; readonly mini: MiniMap; readonly friends: Friends; private strollers?: Strollers;
  readonly folk: Folk; readonly life: Life; readonly wildlife: Wildlife; readonly seats: Seats; readonly sealife: Sealife; readonly hills: Hilllife; readonly sea: SeaSwim;
  private chars: CharacterRenderer; readonly items: ItemPool;
  readonly shops: Shops; readonly hud: ValleyHud; readonly airport: Airport; readonly railway: Railway; readonly transit: Transit; readonly carparks: CarParks; readonly rescue: Rescue; readonly port: Port;
  private get audio() { return this.shops.audio; }
  save: Save;
  time = 0; clockFixed = false; weather: WeatherKind | undefined;
  private last = 0; private frameId = 0; private step = 0;
  private lastGood = { x: 0, z: 0 };
  private ui = document.createElement('div');
  private name!: HTMLElement; private where!: HTMLElement; private banner!: HTMLElement; private bannerText!: HTMLElement; private bannerFar!: HTMLElement; private bannerIcon!: HTMLElement;
  private bikeButton!: HTMLButtonElement; private carButton!: HTMLButtonElement; private viewButton!: HTMLButtonElement; private pad!: HTMLElement; private speedo!: HTMLElement; private hornButton!: HTMLButtonElement;
  private notices!: Notices; private uiAt = 0; private shown = '';
  private cars: Solid[] = []; private people: Obstacle[] = []; private me = solid(0, 0, 0.3, 0.3);
  private get wet() { const sky = this.weather ?? this.shops.weather; return sky === 'rain' || sky === 'drizzle' || sky === 'squall'; }
  private grass!: Grass; private vault!: Vault;
  readonly air = new Air(); private adrift!: Adrift; private seasoned = false;
  frames = { count: 0, ms: 0 };
  timeScale = 1;

  constructor(work: Groundwork, host: HTMLElement, layer: HTMLElement, params: URLSearchParams, floats: HTMLElement, readonly room?: ValleyRoom) {
    thickenAir();
    this.net = work.net; this.terrain = work.terrain; this.scenery = work.scenery;
    this.save = this.load(params);
    const stage = this.stage = new Stage(host);
    this.input = new Input(host);
    const scene = stage.scene;
    scene.add(...work.land, this.scenery.group);
    this.car = new PlayerCar(this.net, this.terrain, this.scenery.solids, this.room?.paint);
    this.fleet.push(this.car); scene.add(this.car.mesh);
    const phone = this.phone;
    this.scenery.flock.detail = phone ? 0.86 : 1;
    this.adrift = new Adrift(this.terrain, this.scenery.solids, this.scenery.shops.flatMap(l => { const f = flues.get(l.h); return f ? [{ x: l.o.x + f.x * l.o.c + f.z * l.o.s, y: l.y + f.y, z: l.o.z - f.x * l.o.s + f.z * l.o.c }] : []; }), phone ? { leaves: 26, flues: 12, flies: 22, beams: 10 } : { leaves: 54, flues: 26, flies: 40, beams: 20 });
    scene.add(this.adrift.group);
    this.grass = new Grass(this.terrain, this.scenery.solids, this.scenery.flock, (x, z) => this.scenery.lawn(x, z), (x, z) => rosesAt(x, z) < 0.25 || !!this.airport?.tarmac(x, z), phone); scene.add(this.grass.mesh);
    this.vault = new Vault(this.terrain, this.scenery.solids, (x, z) => [...this.cars, ...this.shops.solidsNear(x, z)]);
    this.traffic = new Traffic(this.net, this.terrain, params.has('quiet') ? 0 : 46, this.save);
    if (phone) this.traffic.view = 95;
    scene.add(this.traffic.group);
    this.guide = new Guide(this.net, this.terrain);
    scene.add(this.guide.arrows);
    this.items = new ItemPool(scene, true);
    this.chars = new CharacterRenderer(scene);
    this.chars.prepare(); this.chars.elbows = (at, ry, look, pose) => this.elbow.step(at, ry, look, pose);
    this.folk = new Folk(scene, this.scenery.places, Math.min(innerWidth, innerHeight) < 600 ? 18 : 32);
    this.wildlife = new Wildlife(this.scenery.park.moving, this.terrain); scene.add(this.wildlife.group);
    this.sealife = new Sealife(this.scenery.coast, this.terrain); scene.add(this.sealife.group);
    this.hills = new Hilllife(this.scenery.heights, this.terrain, this.net, this.scenery.solids); scene.add(this.hills.group);
    const p = this.player = new Player(this.items); p.strolls = true;
    this.visits = new Visits(this.terrain, this.scenery.solids, this.scenery.shops); scene.add(this.visits.group);
    this.visits.onDoor = opening => { if (opening) this.audio.doorOpen(); else this.audio.doorShut(false); const { flags } = this.shops.save; if (opening && !flags['@doorHint']) { flags['@doorHint'] = true; this.say('Your neighbours keep an open door: walk in and look around', 4); } };
    this.visits.onEnter = (line, perches) => { this.seats.add(perches); this.say(line, 4); }; this.visits.onLeave = perches => this.seats.remove(perches);
    this.seats = new Seats(p, this.scenery.park.perches, (x, z) => this.terrain.ground(x, z), (x, z) => this.folk.at(x, z) || this.life.sits(x, z) || !!this.room?.sits(x, z));
    try { const id = localStorage.getItem('empire-street-character'); if (id !== null && cast[Number(id)]) p.look = { ...cast[Number(id)].look }; } catch { /* private browsing */ }
    p.openGround = true; p.x = this.save.x; p.z = this.save.z; p.y = this.save.y ?? NaN; p.rot = this.save.rot; p.bikeSelected = this.save.bike;
    level.y = p.y; p.y = this.terrain.ground(p.x, p.z);
    this.lastGood = { x: p.x, z: p.z };
    this.sea = new SeaSwim(p, this.terrain, this.scenery.solids, t => this.say(t));
    p.constrain = () => this.constrain();
    p.onStep = () => this.audio.step(this.footing(p.x, p.z, true), 1, p.runBlend);
    worldTilt.ground = (x, z) => this.terrain.ground(x, z);
    if (this.save.goal) this.guide.to(this.save.goal.x, this.save.goal.z, this.save.goal.name);

    stage.land = this.land; stage.landing = this.landing;
    spillCeiling.value = 200;
    const axis = new THREE.Vector3();
    worldTilt.at = (x, z, ry, out) => {
      const s = Math.sin(ry), c = Math.cos(ry), { pitch } = this.terrain.cycle(x, z, ry);
      return out.setFromAxisAngle(axis.set(c, 0, -s), -pitch);
    };
    // Out of everyone's sight: outside the picture altogether, or too far off to make out.
    const lens = new THREE.Frustum(), seen = new THREE.Matrix4(), ball = new THREE.Sphere(new THREE.Vector3(), 9);
    this.traffic.hidden = (x, z) => {
      const d = Math.hypot(x - p.x, z - p.z);
      if (d > FAR) return true;
      if (d < 34) return false;
      stage.camera.updateMatrixWorld();
      lens.setFromProjectionMatrix(seen.multiplyMatrices(stage.camera.projectionMatrix, stage.camera.matrixWorldInverse));
      ball.center.set(x, this.terrain.ground(x, z) + 1, z);
      return !lens.intersectsSphere(ball);
    };
    for (const lot of this.terrain.lots.all) lot.access = new Access(lot, this.net, this.terrain, this.traffic, this.traffic.hidden,
      (x, z, r) => [...this.shops.vehiclesNear(x, z, r), ...this.about.filter(c => Math.hypot(c.x - x, c.z - z) < r).map(c => c.box)]);
    this.shops = new Shops({
      stage, input: this.input, player: p, items: this.items, chars: this.chars,
      vehicles: (x, z, r) => { const out = this.traffic.boxes(x, z, r); for (const c of this.about) if (Math.hypot(c.x - x, c.z - z) < r) out.push(c.box); return out; },
      cars: () => this.about.map(c => c.box), claims: this.traffic.claims,
      ground: (x, z) => this.terrain.ground(x, z),
      traffic: this.traffic, riders: () => this.traffic.cars.filter(c => c.rider && Math.hypot(c.x - p.x, c.z - p.z) < this.traffic.view),
      viewChanged: (view, zoom) => { this.save.view = view; this.save.zoom = zoom; },
      leaving: () => this.persist(), whereabouts: () => this.whereabouts,
    }, this.terrain.lots, floats, params, this.room);
    this.airport = new Airport({
      stage, input: this.input, player: p, chars: this.chars, shops: this.shops, terrain: this.terrain, solids: this.scenery.solids,
      floats: this.shops.floats,
      relocated: (x, z) => { p.vx = p.vz = 0; this.step = 0; this.lastGood = { x, z }; stage.land = this.airport.holiday.abroad ? undefined : this.land; stage.snapTo(x, z); },
    }, layer);
    this.seats.add(this.airport.perches);
    this.railway = new Railway(p, (x, z) => { p.vx = p.vz = 0; this.step = 0; this.lastGood = { x, z }; stage.snapTo(x, z); }, (t, s) => this.say(t, s), this.land, layer);
    stage.scene.add(this.railway.group);
    this.transit = new Transit(p, this.net, this.traffic, this.scenery.kerbs, (x, z) => { p.vx = p.vz = 0; this.step = 0; this.lastGood = { x, z }; }, (t, s) => this.say(t, s), this.land, (x, z) => { const q = { x, z }; for (let i = 0; i < 3 && this.touching(q); i++); return q; }, () => this.audio.chime(), !params.has('quiet'));
    this.transit.choose = () => this.showMap(true);
    this.port = new Port(p, this.net, this.traffic, new Merge(this.traffic, (x, z, r) => [...this.shops.vehiclesNear(x, z, r), ...this.about.filter(c => Math.hypot(c.x - x, c.z - z) < r).map(c => c.box)]),
      (x, z) => this.terrain.ground(x, z), this.scenery.solids, { mind: m => this.shops.mind(m), blocked: this.shops.vehicleBlocked });
    stage.scene.add(this.port.group);
    const wheels = (x: number, z: number, r: number) => [...this.shops.vehiclesNear(x, z, r), ...this.about.filter(c => Math.hypot(c.x - x, c.z - z) < r).map(c => c.box)];
    this.carparks = new CarParks(p, this.net, this.traffic, this.terrain.lots.parks, new Merge(this.traffic, wheels, true), wheels, (x, z) => this.terrain.ground(x, z), !params.has('quiet'));
    const { stops, ranks } = this.scenery.kerbs, ways = [...this.terrain.lots.all, ...this.terrain.lots.parks, this.terrain.lots.home, this.terrain.lots.rescue].filter(l => l.kind !== 'walk').map(l => ({ x: l.x, z: l.z }));
    this.rescue = new Rescue(this.terrain.lots.rescue, p, this.net, this.traffic, new Merge(this.traffic, wheels, true), wheels, (x, z) => this.terrain.ground(x, z), [...stops.map(k => k.board), ...ranks.map(k => k.board), ...ways], (t, s) => this.say(t, s), !params.has('quiet'));
    stage.scene.add(this.rescue.group);
    this.garage = new Garage(this.scenery.solids, this.traffic, this.net); stage.scene.add(this.garage.group);
    this.borrow = new Borrow({ traffic: this.traffic, parks: this.carparks, garage: this.garage, rescue: this.rescue, transit: this.transit, port: this.port, shops: this.shops, gardens: this.scenery.gardens, flock: this.scenery.flock, solids: this.scenery.solids, net: this.net, items: this.items, ground: (x, z) => this.terrain.ground(x, z) });
    this.life = new Life(this.net, this.terrain, this.scenery.solids, this.scenery.shops, this.scenery.gardens, this.scenery.park.perches, this.traffic, (x, z, r) => [...this.traffic.boxes(x, z, r), ...wheels(x, z, r)], (x, z) => this.folk.at(x, z) || (this.seats.sitting && Math.hypot(p.x - x, p.z - z) < 0.5), Math.min(innerWidth, innerHeight) < 600);
    stage.scene.add(this.life.group);
    this.life.ajar = (x, z) => this.visits.holds(x, z);
    this.life.heel = (x, z, run) => { const d = Math.hypot(x - p.x, z - p.z); if (!this.shops.within) this.audio.step(this.footing(x, z), 0.55 * Math.max(0, 1 - d / 8) ** 1.5, run, false); };
    this.shops.save.clock = this.save.clock; this.shops.save.settings.view = this.save.view; this.shops.save.settings.zoom = this.save.zoom;
    if (this.clockFixed) this.shops.held.clock = this.save.clock;
    if (!params.has('at')) this.safeSpot();
    const kept = this.save.car, at = kept && standing(kept.y ?? NaN, () => this.car.fits(kept.x, kept.z, kept.rot, [])) ? kept : this.car.space(p.x, p.z, []);
    if (at) this.car.put(at.x, at.z, at.rot, (at as Parked).y);
    this.stock();
    this.wire();
    this.build(layer);
    const sheet = drawCity(this.net, this.terrain, this.scenery.lots);
    this.map = new CityMap(this.ui, sheet, this.net, () => this.showMap(false));
    this.map.onPick = (x, z, reach) => this.pickAt(x, z, reach);
    this.map.onChoose = (list, id) => {
      if (list === 'places') { const d = DISTRICTS.find(q => q.id === id)!; return this.choice(d.x, d.z, d.name, d.note, '#' + d.tint.toString(16).padStart(6, '0')); }
      if (list === 'friends') { const f = this.friends.find(id); return f && this.friendChoice(f); }
      if (id === 'home') return this.homeChoice();
      return this.shopChoice(id);
    };
    this.map.onStop = () => { this.guide.clear(); this.banner.hidden = true; };
    this.mini = new MiniMap(this.column, sheet, () => this.showMap(true));
    this.friends = new Friends(stage, this.items, this.ui, f => this.room ? this.room.meet(f) : this.follow(f));
    if (params.has('friends')) this.strollers = new Strollers(this.friends, this.net, (x, z) => this.terrain.ground(x, z), p.x, p.z);
    stage.setWeather(this.weather ?? this.shops.weather, 0, true);
    stage.setView(this.save.view); stage.setZoom(this.save.zoom, true); stage.setQuality(this.shops.save.settings.quality); stage.snapTo(p.x, p.z);
    this.hud = new ValleyHud(this.shops, layer, this);
    document.body.classList.add('game-active');
  }

  private load(params: URLSearchParams): Save {
    const fresh: Save = { v: 1, x: SPAWN.x, z: SPAWN.z, rot: SPAWN.rot, clock: 0.4, bike: false, view: 'chase', zoom: 1.28 };
    let save = fresh; const { room } = this;
    if (room) {
      const kept = ValleyRoom.notes(), { view = fresh.view, zoom = fresh.zoom } = kept;
      save = { ...fresh, ...(kept.code === room.code || room.city ? { bike: kept.bike, car: kept.car, fleet: kept.fleet, goal: kept.goal } : {}), view, zoom, clock: room.world?.clock ?? fresh.clock, ...room.entrance };
    } else if (!params.has('fresh')) try { const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null'); if (raw?.v === 1 && Number.isFinite(raw.x) && Number.isFinite(raw.z)) save = { ...fresh, ...raw }; } catch { /* start afresh */ }
    const at = params.get('at');
    if (at) {
      const node = this.net.junctions.get(at), d = DISTRICTS.find(q => q.id === at), xy = at.split(',').map(Number);
      const x = node?.x ?? d?.x ?? xy[0], z = node?.z ?? d?.z ?? xy[1];
      if (Number.isFinite(x) && Number.isFinite(z)) { save = { ...save, x, z, car: undefined, goal: undefined }; if (!Number.isNaN(xy[2])&&xy[2]!==undefined) save.rot = xy[2]; }
    }
    if (params.has('night')) save.clock = 0.93; if (params.has('sunset')) save.clock = 0.77; if (params.has('day')) save.clock = 0.4;
    Boarding.quick = params.has('quickdoors');
    this.clockFixed = params.has('night') || params.has('sunset') || params.has('day');
    const w = params.get('weather'); if (w && ['rain', 'mist', 'cloudy', 'drizzle', 'squall', 'snow', 'heat', 'sunny'].includes(w)) this.weather = w as WeatherKind;
    // The camera follows the player from one part of the game to the next.
    if (prefs().view) save.view = prefs().view!; if (prefs().zoom) save.zoom = prefs().zoom!;
    if (params.get('view') === 'over') save.view = 'straight'; if (params.get('view') === 'behind') save.view = 'chase';
    return save;
  }
  private land = (x: number, z: number) => this.terrain.ground(x, z);
  private lanterns?: THREE.Object3D;
  /** Where a raindrop lands, to the nearest metre: the ground stays put, so what has been looked up is kept. */
  private puddle = { at: new Float64Array(8192).fill(NaN), y: new Float32Array(8192) };
  private landing = (x: number, z: number) => {
    const i = Math.round(x), j = Math.round(z), key = i * 4096 + j, k = (i * 73 + j * 179) & 8191, { at, y } = this.puddle;
    if (at[k] !== key) { at[k] = key; y[k] = standing(NaN, () => this.terrain.ground(i, j)); }
    return y[k];
  };
  /** Where the player is as far as the valley is concerned: at the gate while they are away on a holiday. */
  private get spot() { return this.room?.exit() ?? this.airport?.holiday.exit() ?? this.railway?.exit() ?? this.transit?.exit() ?? this.player; }
  get whereabouts(): { x: number; z: number } { return this.spot; }
  /** The car this player is driving. */
  /** Where the player's own eyes are while they sit in a car with windows to look out of. */
  private get seatView() {
    const p = this.player, c = this.boarding || !p.carSeat ? undefined : this.room?.riding ? this.room.carriage : this.atWheel, s = c?.seats; if (!c || !s) return undefined;
    return { mesh: c.mesh, x: (p.seatIndex % 2 ? 1 : -1) * s.side, y: Math.min(Math.max(s.hip + 0.62 * s.scale, (c.cabin?.plan.dash ?? 0) + 0.25), (c.cabin?.plan.roof ?? 9) - 0.13), z: (p.seatIndex >= 2 ? s.rear : s.front) - 0.02 };
  }
  get atWheel() { return this.player.carSeat && !this.carried ? this.car : undefined; }
  /** What this player is travelling in, for the friends who can't see them. */
  get trip() { const t = this.transit?.aboard; return this.airport?.holiday.away ? 'plane' : this.railway?.riding ? 'train' : t?.bus ? 'bus' : t?.taxi ? 'taxi' : undefined; }
  /** The player's cars and, in a room, their friends'. */
  private get about() { return this.room ? [...this.owned, ...this.room.cars] : this.owned; }
  /** Vehicles taken from the street, for as long as the player is about. */
  readonly garage: Garage;
  readonly borrowed: PlayerCar[] = []; readonly borrow: Borrow;
  /** Everything here the player can simply get into: their own cars and what they have borrowed. */
  get owned() { return this.borrowed.length ? [...this.fleet, ...this.borrowed] : this.fleet; }
  /** Their own car, whatever they happen to be driving. */
  get ownCar() { return this.fleet.includes(this.car) ? this.car : this.fleet[0]; }
  /** Sitting in the train, on a bus, in a taxi or beside a friend. */
  private get carried() { return !!this.room?.riding || !!this.railway?.riding || !!this.transit?.riding; }
  persist() {
    const p = this.player, [first, ...others] = this.fleet;
    const at = this.airport?.holiday.away || this.carried ? this.spot : this.sea?.active ? this.sea.shore : p.shopExit ?? this.shops.home.resting ?? this.visits.porch ?? p, park = (o: PlayerCar) => ({ x: o.x, z: o.z, rot: o.rot, y: inGarage(o.x, o.z) ? o.y : undefined });
    Object.assign(this.save, { x: at.x, z: at.z, y: at === p && inGarage(p.x, p.z) ? p.y : undefined, rot: p.rot, bike: p.bikeSelected, zoom: this.stage.zoom, car: park(first), fleet: others.length ? others.map(park) : undefined, goal: this.guide.following ? undefined : this.guide.goal });
    if (this.room) { ValleyRoom.note({ ...this.save, code: this.room.code }); return; }
    try { localStorage.setItem(KEY, JSON.stringify(this.save)); } catch { /* storage may be full or blocked */ }
  }

  /** A saved spot may since have been built on, or be in the water or the road: start on the nearest clear ground. */
  private safeSpot() {
    level.y = this.player.y;
    const p = this.player, clear = (x: number, z: number) => {
      if (x < BOUNDS.x0 + 2 || x > BOUNDS.x1 - 2 || z < BOUNDS.z0 + 2 || z > BOUNDS.z1 - 2 || this.terrain.depth(x, z) > 0.45) return false;
      const road = this.net.query(x, z, true); if (road && road.kerb < 0) return false;
      const q = { x, z }; if (this.touching(q) && Math.hypot(q.x - x, q.z - z) >= 0.02) return false;
      // Somewhere to go from here: beside a bridge or in a gap between walls there is not.
      let ways = 0;
      for (let k = 0; k < 8 && ways < 2; k++) {
        const a = k * Math.PI / 4; let X = x, Z = z, i = 0;
        for (; i < 12; i++) { const s = { x: X + Math.sin(a) * 0.15, z: Z + Math.cos(a) * 0.15 }; this.touching(s); if (!this.terrain.canStep(X, Z, s.x, s.z)) break; X = s.x; Z = s.z; }
        if (Math.hypot(X - x, Z - z) > 1.5) ways++;
      }
      return ways > 1;
    };
    let to: { x: number; z: number } | undefined;
    if (Number.isFinite(p.x + p.z)) for (let r = 0; r < 60 && !to; r += 0.8) for (let i = 0, n = Math.max(1, Math.round(r * 5)); i < n && !to; i++) { const a = i / n * Math.PI * 2, x = p.x + Math.sin(a) * r, z = p.z + Math.cos(a) * r; if (clear(x, z)) to = { x, z }; }
    to ??= SPAWN; if (to.x === p.x && to.z === p.z) return;
    p.x = to.x; p.z = to.z; this.settle(); p.y = this.terrain.ground(p.x, p.z);
  }
  /** On their own two feet, with nothing holding them. */
  get free() { const p = this.player; return !p.unavailable && !this.boarding && !this.waiting && !p.shopExit && !this.carried && !this.sea.active && !this.seats.sitting && !this.shops.above && !this.shops.home.busy && !this.airport.holiday.away; }
  /** Put the player down beside something, or on the nearest clear ground to it. */
  jumpTo(x: number, z: number) {
    const p = this.player; p.x = x; p.z = z; p.y = NaN; p.vx = p.vz = 0; p.bikeSelected = p.cycling = false;
    this.safeSpot(); this.settle(); p.y = this.terrain.ground(p.x, p.z); this.stage.snapTo(p.x, p.z);
  }
  /** How much the player can carry about where nothing is for sale. */
  readonly hands = 4;
  /** The player has been put somewhere else: walk on from here. */
  settle() { this.lastGood = { x: this.player.x, z: this.player.z }; this.step = 0; this.vault?.stop(); }
  /** Step out of a car, on a side with room to stand. */
  leaveCar(c: PlayerCar) {
    const { driving } = c;
    c.leave(this.player, this.roomBeside(c));
    if (c !== this.car) c.driving = driving;
  }
  /** Whether somebody could stand at a spot beside a car. */
  private roomBeside(c: PlayerCar) {
    const { home } = this.shops;
    return (x: number, z: number) => { const q = { x, z }; return this.terrain.canStep(c.x, c.z, x, z) && !this.scenery.solids.push(q, 0.3) && ![...this.traffic.boxes(x, z, 6), ...home.solids(x, z), ...this.shops.vehiclesNear(x, z, 6), ...this.about.filter(o => o !== c).map(o => o.box)].some(o => pushOut(q, 0.3, o)); };
  }

  // ---- in and out --------------------------------------------------------------------------------
  /** The player, on the way into or out of something. */
  boarding?: Boarding;
  /** Whoever was driving, getting out so that the player can get in. */
  waiting?: { step?: Boarding; car: PlayerCar; /** Metres it has come, out of a bay too narrow to open a door in. */ out: number };
  private sounds = { doorOpen: () => this.audio.doorOpen(), doorShut: (heavy: boolean) => this.audio.doorShut(heavy), ignition: () => this.audio.ignition() };
  /** The door to use: the driver's, or for somebody standing `at` the other side that one, unless something is against it. Undefined when neither can be reached. */
  private doorway(c: PlayerCar, at?: { x: number; z: number }): 1 | -1 | undefined {
    const bus = c.spec.door?.leaves === 2, u = at ? (at.x - c.x) * Math.cos(c.rot) - (at.z - c.z) * Math.sin(c.rot) : 0;
    // A friend sitting in the other seat is not climbed over.
    const taken = !!this.room?.friends.some(a => a.carSeat && Math.hypot(a.x - c.x, a.z - c.z) < 1.4);
    const free = this.roomBeside(c), first: 1 | -1 = bus || u > c.spec.hw * 0.6 && !taken ? 1 : -1, ok = (side: 1 | -1) => { const q = Boarding.beside(c, side); return free(q.x, q.z); };
    // The doors of a bus are on one side only.
    return ok(first) ? first : c.spec.door?.leaves !== 2 && ok(-first as 1 | -1) ? -first as 1 | -1 : undefined;
  }
  private getIn(c: PlayerCar) {
    const p = this.player, side = this.doorway(c, p); this.car = c; p.bikeSelected = p.cycling = false; p.vx = p.vz = 0; c.hit = hard => { this.audio.bump(hard); if (hard > 0.15) { alarm(c.x, c.z, 0.6 + 0.6 * hard); move(p.look, hard > 0.5 ? 'fear' : 'surprise', 1, 1.6); } }; if (this.lent) this.dropBike();
    if (Boarding.quick || !side) { c.driving = true; c.seat(p); return; }
    this.boarding = new Boarding(p, c, side, false, (x, z) => this.terrain.ground(x, z), this.sounds);
  }
  private getOut(c: PlayerCar) {
    const p = this.player, side = this.doorway(c);
    if (Boarding.quick || !side) { this.leaveCar(c); this.settle(); return; }
    c.speed = 0; c.driving = c.braking = false; p.vx = p.vz = 0; p.seatForward = 0;
    this.boarding = new Boarding(p, c, side, true, (x, z) => this.terrain.ground(x, z), this.sounds);
  }
  /** Anything on wheels within reach that is not the player's own. */
  get ride() {
    const p = this.player; if (this.rideAt === this.time) return this.rideNow;
    this.rideAt = this.time; const r = this.free && !p.carSeat && !p.cycling && !this.visits.inside ? this.borrow.at(p) : undefined;
    if (r && r.v < 0.4 && r.key !== this.borrow.hailed && (r.gap ?? 0) > REACH && !this.stroll(r)) return this.rideNow = undefined;
    // At the kerb side of a bus or a taxi that is taking people, one gets in the back.
    return this.rideNow = r && r.v < 0.4 && this.transit.spot() && !Borrow.atWheel(r, p) ? undefined : r;
  }
  /** A vehicle a few steps off gives way to anything nearer, and has to be on this side of the wall. */
  private stroll(r: Ride) {
    const p = this.player;
    if (this.railway.spot() || this.shops.home.spot() || this.transit.spot() || this.seats.spot() || this.sea.spot() || this.scenery.bikes.near(p) || this.room?.offer()) return false;
    const dx = r.x - p.x, dz = r.z - p.z, l = Math.hypot(dx, dz), long = r.gap! - 0.4;
    // The rescue vehicles stand in the open doors of their hall, which is one solid block to walkers.
    const housed = this.scenery.solids.push({ x: r.x, z: r.z }, 0.12);
    for (let d = 0.4; d < long; d += 0.3) if (this.scenery.solids.push({ x: p.x + dx / l * d, z: p.z + dz / l * d }, 0.12)) return housed && long - d < 1.7;
    return true;
  }
  private rideAt = -1; private rideNow?: Ride;
  /** Standing beside something that can be driven off in. */
  get handy() { return this.nearCar ?? (this.ride && this.ride.v < 0.4 ? this.ride : undefined); }
  /** What the button beside it would say. */
  get handyLabel() {
    if (this.nearCar) return this.borrowed.includes(this.nearCar) ? `Drive ${NAMES[this.nearCar.kind]}` : 'Drive';
    const r = this.ride; return r && (r.v < 0.4 ? `Drive ${NAMES[r.kind]}` : r.key === this.borrow.hailed ? 'Stopping' : `Flag down ${NAMES[r.kind]}`);
  }
  private takeRide(r: Ride) {
    const { player: p } = this, c = new PlayerCar(this.net, this.terrain, this.scenery.solids, r.paint, r.kind);
    c.put(r.x, r.z, r.rot, r.y); for (const o of [...r.body?.children ?? []]) if (o.userData.cargo) c.mesh.add(o);
    this.borrow.hail(undefined); r.take(); this.stage.scene.add(c.mesh); this.borrowed.push(c); this.rideNow = undefined;
    // Four is as many as a room will show of anybody's.
    while (this.owned.length > 4) this.borrowed.shift()!.mesh.removeFromParent();
    p.vx = p.vz = 0; p.bikeSelected = p.cycling = false;
    if (Boarding.quick) return this.getIn(c);
    if (!r.driver) { if (this.doorway(c)) return this.getIn(c); this.audio.ignition(); this.waiting = { car: c, out: 0 }; return; }
    const who = this.borrow.person(r.driver), side = this.doorway(c) ?? (c.spec.door?.leaves === 2 ? 1 : -1); who.rot = r.rot;
    this.waiting = { car: c, out: 0, step: new Boarding(who, c, side, true, (x, z) => this.terrain.ground(x, z), { ...this.sounds, ignition: () => {} }) };
    this.say(THANKS[Math.floor(Math.random() * THANKS.length)]);
  }
  /** Getting in, getting out, or waiting while somebody else does. */
  private board(dt: number) {
    const { player: p, waiting: w } = this;
    if (w && !w.step) {
      // Rolled forward until there is room beside it for somebody to climb in.
      const { car: c } = w, d = Math.min(3.4, 0.6 + w.out * 2.2, 0.5 + (9 - w.out) * 2) * dt; w.out += d; c.put(c.x + Math.sin(c.rot) * d, c.z + Math.cos(c.rot) * d, c.rot, c.y);
      const a = Math.atan2(c.x - p.x, c.z - p.z); p.rot += Math.atan2(Math.sin(a - p.rot), Math.cos(a - p.rot)) * (1 - Math.exp(-dt * 8)); p.animate(dt, 0, 1);
      if (w.out >= 9 || w.out > 3.4 && this.doorway(c)) { this.waiting = undefined; this.getIn(c); }
    } else if (w?.step) {
      const { who } = w.step, d = Math.hypot(p.x - who.x, p.z - who.z), face = Math.atan2(who.x - p.x, who.z - p.z); p.rot += Math.atan2(Math.sin(face - p.rot), Math.cos(face - p.rot)) * (1 - Math.exp(-dt * 8));
      // A step back, out of the way of the door.
      if (d < 1.5 && !w.step.done) { const k = 1.9 * dt / Math.max(0.05, d), q = { x: p.x + (p.x - who.x) * k, z: p.z + (p.z - who.z) * k }; if (!this.scenery.solids.push({ ...q }, 0.38) && this.terrain.canStep(p.x, p.z, q.x, q.z)) { p.x = q.x; p.z = q.z; p.y = this.terrain.ground(p.x, p.z); } p.animate(dt, 0.6, 1.4); } else p.animate(dt, 0, 1);
      if (!w.step.step(dt)) { this.waiting = undefined; this.borrow.farewell(who, w.car, w.step.side); this.getIn(w.car); if (this.boarding) (this.boarding as Boarding).hold = 0.75; }
    } else if (this.boarding && !this.boarding.step(dt)) { const b = this.boarding; this.boarding = undefined; if (!b.out) { b.car.driving = true; b.car.seat(p); } }
    this.settle();
  }
  /** Things left standing about are cleared away once they are out of sight and out of mind. */
  private tidy(dt: number) {
    this.borrow.update(dt, this.player);
    const r = this.ride; if (this.borrow.hailed && r?.key === this.borrow.hailed && r.v < 0.4) this.takeRide(r);
    for (const c of this.borrowed) if (c !== this.car && !c.driving && Math.hypot(c.x - this.spot.x, c.z - this.spot.z) > 90 && this.traffic.hidden(c.x, c.z)) { c.mesh.removeFromParent(); this.borrowed.splice(this.borrowed.indexOf(c), 1); break; }
  }
  /** The bicycle being ridden, when it came from a stand. */
  private lent?: ParkedBike;
  get rack() { const p = this.player; return this.free && !p.carSeat && !p.cycling && !p.bikeSelected && !this.airport.away && !this.visits.inside ? this.scenery.bikes.near(p) : undefined; }
  private takeBike(b: ParkedBike) { const p = this.player; this.scenery.bikes.take(b); this.lent = b; p.x = b.x; p.z = b.z; p.rot = b.ry; for (let i = 0; i < 4 && this.touching(p); i++); p.y = this.terrain.ground(p.x, p.z); p.bikeSelected = true; p.vx = p.vz = 0; this.settle(); this.audio.bell(); }
  private dropBike() { const b = this.lent, p = this.player; this.lent = undefined; if (b) this.scenery.bikes.leave(b, p.x + Math.cos(p.rot) * 0.55, this.terrain.ground(p.x + Math.cos(p.rot) * 0.55, p.z - Math.sin(p.rot) * 0.55), p.z - Math.sin(p.rot) * 0.55, p.rot); }
  /** The two house cars come with the garage. Each is one the player can drive, and stays where it is left. */
  private stock() {
    if (!this.shops.home.has('car') || this.fleet.length > 1 || this.shops.guest) return;
    HOUSE_CARS.forEach(({ paint, kind }, i) => {
      const c = new PlayerCar(this.net, this.terrain, this.scenery.solids, paint, kind), at = this.save.fleet?.[i] ?? this.shops.home.bay(i);
      c.put(at.x, at.z, at.rot, (at as Parked).y); this.fleet.push(c); this.stage.scene.add(c.mesh);
    });
  }

  // ---- controls ----------------------------------------------------------------------------------
  private wire() {
    const { input, stage } = this;
    input.onFirstGesture = () => this.audio.unlock();
    input.onTouchLook = () => stage.useTouchLook();
    input.canOrbit = () => stage.behind; input.onOrbit = (dx, dy) => stage.orbit(dx, dy);
    input.onZoom = f => stage.setZoom(stage.zoom * f, false);
    input.driving = () => this.player.carSeat === 'driver';
    // The interface handles the rest of the keys; these only matter while the city map is up.
    window.addEventListener('keydown', e => {
      if (!this.map.open || e.repeat || !/^(escape|m)$/i.test(e.key)) return;
      e.preventDefault(); e.stopImmediatePropagation(); this.showMap(false);
    }, true);
    window.addEventListener('pagehide', () => this.shops.persist());
    document.addEventListener('visibilitychange', () => { if (document.hidden) { this.shops.persist(); this.audio.suspend(); } else { this.audio.resume(); this.shops.back(); } });
  }
  private column!: HTMLElement; private helm!: Helm; private touch = matchMedia('(pointer: coarse)').matches;
  private build(layer: HTMLElement) {
    const ui = this.ui; ui.className = 'vl';
    ui.innerHTML = `<div class="vl-stick" aria-hidden="true"></div><div class="vl-top"><div class="vl-place"><strong></strong><span></span></div></div><div class="vl-corner"></div>
      <div class="vl-guide" hidden><i></i><div><b></b><small></small></div><button type="button" aria-label="Stop directions">✕</button></div>
      <div class="vl-modes"><button type="button" class="vl-run" aria-pressed="false">${ICONS.run}<span>Run</span></button><button type="button" class="vl-snack" hidden>${ICONS.cup}<span></span></button><button type="button" class="vl-bike" aria-pressed="false">${ICONS.bike}<span>Cycle</span></button><button type="button" class="vl-view" hidden>${ICON.camera}<span>Inside</span></button><button type="button" class="vl-car"><i class="vl-wheel">${ICONS.car}</i><i class="vl-seat">${ICON.chair}</i><i class="vl-till">${ICONS.cup}</i><span></span></button></div>
      <div class="vl-pad" hidden><div class="vl-speed"><output><span></span></output></div><button type="button" class="vl-horn"></button><button type="button" class="vl-brake">${ICONS.brake}<span>Brake</span></button></div>
      <section class="vl-order" hidden aria-label="Order"><header><h2></h2><button type="button" aria-label="Close">✕</button></header><p>Everything is on the house.</p><div class="vl-goods"></div></section>
      <div class="vl-toast" role="status"></div>`;
    layer.append(ui);
    const $ = <T extends HTMLElement>(s: string) => ui.querySelector<T>(s)!;
    this.name = $('.vl-place strong'); this.where = $('.vl-place span'); this.banner = $('.vl-guide'); this.bannerText = $('.vl-guide b'); this.bannerFar = $('.vl-guide small'); this.bannerIcon = $('.vl-guide i');
    this.column = $('.vl-top'); this.pad = $('.vl-pad'); this.speedo = $('.vl-speed output span');
    this.hornButton = $('.vl-horn');
    this.hornButton.onclick = () => this.horn(); this.input.bindBrake($('.vl-brake')); this.helm = new Helm(ui, this.pad, ICONS.horn, () => this.horn());
    this.bikeButton = $('.vl-bike'); this.carButton = $('.vl-car'); this.notices = new Notices($('.vl-toast')); easyToClose();
    this.snackButton = $('.vl-snack'); this.input.bindTapTarget(this.snackButton, () => this.enjoy()); this.orders = $('.vl-order'); $('.vl-order header button').onclick = () => { this.orders.hidden = true; };
    this.runButton = $('.vl-run'); this.input.bindRun(this.runButton);
    this.input.bindTapTarget(this.bikeButton, () => this.toggleBike());
    this.input.bindTapTarget(this.carButton, () => this.useVehicle(true));
    this.viewButton = $('.vl-view'); this.input.bindTapTarget(this.viewButton, () => this.lookInside());
    $('.vl-guide button').onclick = () => { this.guide.clear(); this.banner.hidden = true; };
  }
  /** Out of the driver's own eyes, or back to the view from outside. */
  private lookInside() { const s = this.stage; if (!s.chase) { this.shops.setView('chase'); s.inside = true; } else s.inside = !s.inside; }
  // ---- the shared city: help yourself ---------------------------------------------------------------
  private runButton!: HTMLButtonElement; private snackButton!: HTMLButtonElement; private orders!: HTMLElement; private till: ReturnType<Shops['counter']>; private moved = 0;
  /** What the shop has, to pick from. */
  private order() {
    const { till, orders } = this; if (!till) return; const box = orders.querySelector('.vl-goods')!;
    if (this.player.stack.count >= this.hands) return this.say('Your hands are full');
    orders.querySelector('h2')!.textContent = till.shop;
    box.replaceChildren(...till.goods.map(g => { const b = document.createElement('button'), i = document.createElement('i'), n = document.createElement('span'); b.type = 'button'; i.textContent = FACES[g.item] ?? '🛍️'; n.textContent = g.name; b.append(i, n);
      b.onclick = () => { orders.hidden = true; if (this.player.stack.count < this.hands) { this.player.give(g.id, g.item, new THREE.Vector3(till.at.x, this.player.y + 1, till.at.z)); this.audio.pop(); } }; return b; }));
    orders.hidden = false;
  }
  /** Eat or drink what is on top, or put it away. What is the last thing in the hands is really eaten, each thing in its own way. */
  private savour = 0;
  private enjoy() {
    const { stack } = this.player, top = stack.items[stack.count - 1]; if (!top || this.savour > 0) return;
    const bite = stack.count === 1 && !this.player.waterPose ? TASTE[top.kind] : undefined;
    if (bite) { this.player.deed = bite.deed; this.player.deedAt = undefined; this.savour = 6.5; }
    stack.remove(top.product, new THREE.Vector3(this.player.x, this.player.y + 1.4, this.player.z)); this.audio.pop(); this.say(food.has(top.kind) ? 'Delicious!' : 'Put away', 1.4);
  }
  /** A snack ends when it is eaten, or when the hands are needed for something else. */
  private savouring(dt: number) {
    if (this.savour <= 0) return;
    const p = this.player; this.savour -= dt;
    if (this.savour > 0 && !p.stack.count && !p.carSeat && !p.cycling && !p.waterPose) return;
    this.savour = 0; p.deed = undefined;
  }
  say(text: string, seconds = 2.6) { this.notices.say(text, seconds); }
  /** News from the shops and the rooms, in the same place as everything else. */
  tell(text: string, kind = '') { this.notices.tell(text, kind); }
  go(x: number, z: number, name: string) { this.guide.to(x, z, name); this.showMap(false); this.say(`Guiding you to ${name}`); }
  goHome() { const g = this.shops.home.gate; this.go(g.x, g.z, this.shops.home.has('plot') ? 'your home' : 'the plot for sale'); }
  /** Directions that keep up with somebody as they move about. */
  follow(f: Friend) { this.guide.to(f.actor.x, f.actor.z, f.name, () => this.friends.find(f.id)?.actor); this.showMap(false); this.say(`Guiding you to ${f.name}`); }
  /** How fast the player gets about at the moment, for the times on the map. */
  private get pace() { const p = this.player, quick = this.shops.save.playerUp.playerSpeed ?? 0, walk = playerSpeed(quick); return p.carSeat || this.transit.aboard?.taxi ? 7 * this.shops.save.settings.vehicleSpeed / 100 : p.bikeSelected ? Math.min(16, walk * 2.8) * this.shops.save.settings.bikeSpeed / 100 * 0.85 : p.footPace(quick); }
  /** What the map says about a spot, and what happens when the player wants to go there. */
  private choice(x: number, z: number, name: string, note: string, color?: string, go = () => this.go(x, z, name)): Choice {
    const me = this.spot, taxi = !!this.transit.aboard?.taxi, wheels = taxi || !!this.player.carSeat, way = this.net.route(me.x, me.z, x, z, wheels), far = way && way.line.length >= 6 ? way.length : undefined;
    return { x, z, name, note, color, line: way?.line, far, seconds: far && far / this.pace, verb: taxi ? 'Take me here' : 'Guide me there', go: taxi ? () => { this.showMap(false); this.transit.ride(x, z, name); } : go };
  }
  private shopChoice(id: string) {
    const s = this.shops.site(id)!, d = s.doorFront(), road = this.net.nearest(d.x, d.z, false)?.edge.name;
    return this.choice(d.x, d.z, s.def.name, `${this.room?.city ? 'Open' : s.owned ? 'Your business' : 'Not yours yet'}${road ? ' · ' + road : ''}`, s.owned ? s.def.theme.signBg : '#8d857a');
  }
  private homeChoice() { const home = this.shops.home, g = home.gate, mine = home.has('plot'); if (this.room?.city) return this.choice(g.x, g.z, 'the house on Park Road', 'Come in and look round', '#c25b45'); return this.choice(g.x, g.z, mine ? 'your home' : 'the plot for sale', mine ? 'Park Road' : 'Park Road · build a house here', '#c25b45'); }
  private friendChoice(f: Friend) { return { ...this.choice(f.actor.x, f.actor.z, f.name, 'The directions keep up with them', f.color), ...(this.transit.aboard?.taxi ? {} : { go: () => this.follow(f) }) }; }
  private pickAt(x: number, z: number, reach: number): Choice {
    const near = <T,>(all: T[], at: (t: T) => { x: number; z: number }) => all.map(t => ({ t, d: Math.hypot(at(t).x - x, at(t).z - z) })).filter(q => q.d < reach).sort((a, b) => a.d - b.d)[0]?.t;
    const f = near(this.friends.list, q => q.actor); if (f) return this.friendChoice(f);
    if (near([this.shops.lots.home], q => q)) return this.homeChoice();
    const shop = near(this.shops.lots.all, q => q); if (shop) return this.shopChoice(shop.def.id);
    const { stops, ranks } = this.scenery.kerbs, stop = near(stops, q => q.board); if (stop) return this.choice(stop.board.x, stop.board.z, stop.name, 'Bus stop', '#2f7f7a');
    const rank = near(ranks, q => q.board); if (rank) return this.choice(rank.board.x, rank.board.z, 'the taxi rank', 'A taxi takes you anywhere', '#c8921a');
    const lot = near(this.terrain.lots.parks, q => q); if (lot) return this.choice(lot.x, lot.z, lot.name, 'Car park', '#2f5f86');
    const mine = near(this.fleet.filter(c => c !== this.car || !this.player.carSeat), q => q); if (mine) return this.choice(mine.x, mine.z, 'your car', 'Parked where you left it', '#3d7ea6');
    const road = this.net.nearest(x, z, !!this.player.carSeat)?.edge.name ?? 'the marked spot';
    return this.choice(x, z, road, 'Marked on the map');
  }
  showMap(on: boolean) {
    if (on === this.map.open) return;
    this.input.enabled = !on; if (on) this.input.release();
    if (on) this.map.from(this.mini.root);
    this.map.markers = this.markers(); this.map.route = this.guide.line;
    this.map.show(on, this.spot.x, this.spot.z);
  }
  markers(): Marker[] {
    const p = this.player, me = this.spot, g = this.guide.goal, out: Marker[] = this.fleet.map((c, i) => ({ kind: 'car', x: c.x, z: c.z, rot: c.rot, color: this.room ? '#' + c.paint.toString(16).padStart(6, '0') : ['#3d7ea6', '#297780', '#c89049'][i] }));
    for (const l of this.shops.lots.all) out.unshift({ kind: 'shop', id: l.def.id, x: l.x, z: l.z, color: l.def.theme.signBg, label: l.def.name, owned: this.shops.site(l.def.id)!.owned });
    const h = this.shops.lots.home;
    out.unshift({ kind: 'home', id: 'home', x: h.x, z: h.z, color: '#c25b45', label: this.room?.city ? 'Park Road house' : this.shops.home.has('plot') ? 'Home' : 'Plot for sale', owned: this.shops.home.has('plot') });
    const { stops, ranks } = this.scenery.kerbs;
    for (const k of ranks) out.unshift({ kind: 'taxi', x: k.board.x, z: k.board.z, color: '#e3ad2d' });
    for (const k of this.terrain.lots.parks) out.unshift({ kind: 'park', x: k.x, z: k.z, color: '#2f5f86', label: k.name });
    out.unshift({ kind: 'park', x: 230.5, z: 15, color: '#2b5f8c', label: 'Skyline Parking' });
    const fire = this.terrain.lots.rescue; out.unshift({ kind: 'rescue', x: fire.x, z: fire.z, color: '#b8402f', label: 'Valley Rescue' });
    for (const k of stops) out.unshift({ kind: 'stop', x: k.board.x, z: k.board.z, color: '#2f7f7a', label: k.name });
    out.push(...this.friends.markers());
    if (g) out.push({ kind: 'goal', x: g.x, z: g.z, color: '#ef5b45' });
    out.push({ kind: 'player', x: me.x, z: me.z, rot: p.rot, color: '#2b2d42' });
    return out;
  }
  /** The horn in the car, the bell on the bicycle. */
  horn() {
    const p = this.player; if (this.carried || (!p.carSeat && !p.cycling)) return false;
    this.audio.unlock(); if (p.carSeat) this.audio.horn(0.8); else this.audio.bell();
    this.honked = this.time; alarm(p.x, p.z, p.carSeat ? 1 : 0.45); return true;
  }
  /** Which speed the driver or rider has chosen: `car` or `bike`, on the same three steps as the menu. */
  private get gearKey() { return this.player.carSeat ? 'vehicleSpeed' as const : 'bikeSpeed' as const; }
  gear(by: number) {
    const s = this.shops.save.settings, k = this.gearKey, i = PACES.indexOf(s[k] as 60), to = PACES[THREE.MathUtils.clamp((i < 0 ? 2 : i) + by, 0, 2)];
    if (to !== s[k]) { this.shops.setTravelSpeed(k, to); this.audio.tap(); }
    if (this.player.carSeat) this.say(`Top speed ${Math.round(this.car.spec.top * paceOf(to) * 3.6)} km/h`);
  }
  /** When the horn last went, for the tests. */
  honked = -1;
  toggleBike() {
    const p = this.player;
    if (inLift(p.x, p.z) && !p.carSeat && !this.carried) { this.garage.choices(p)?.[1].go(); return; }
    if (this.room?.riding) return this.say('No room for a bicycle in here');
    if (p.carSeat && !this.transit.riding) return this.say('Park the car first');
    if (this.airport.away) return this.say(p.aboard ? 'Your bicycle will be waiting at home' : 'No bicycles on the island');
    if (this.railway.riding) return this.say('Bicycles travel in the guard\'s corner');
    if (this.transit.riding) return this.say('No bicycles on board');
    if (this.seats.sitting) this.seats.stand();
    if (this.sea.active) return this.say('No cycling in the sea');
    if (this.shops.above || this.shops.home.busy || this.visits.inside) return this.say('No cycling in here');
    if (this.boarding || this.waiting) return;
    if (p.bikeSelected) this.dropBike(); p.bikeSelected = !p.bikeSelected; p.vx = p.vz = 0; if (!p.bikeSelected) p.cycling = false;
  }
  /** The closest of the player's cars, if it is within a few steps. */
  get nearCar() {
    const p = this.player; let best: PlayerCar | undefined, near = this.visits?.inside ? 0 : 3.6; if (!near) return undefined;
    for (const c of this.owned) { const d = Math.hypot(p.x - c.x, p.z - c.z) - Math.max(0, c.spec.hd - 1.86); if (d < near && Math.abs(p.y - c.y) < 1.5) { near = d; best = c; } }
    return best;
  }
  /** The player's cars that are standing still. */
  private parked() { return this.about.filter(c => c !== this.car && !apart(c) && (this.owned.includes(c) || !overlap(this.car.box, c.box))).map(c => c.box); }
  /** What a driven car can run into besides the city itself: traffic, parked cars, and the buildings' own rooms. */
  private obstacles(car: PlayerCar) {
    const out = [...this.traffic.boxes(car.x, car.z, 14), ...this.parked(), ...this.shops.solidsNear(car.x, car.z), ...this.shops.vehiclesNear(car.x, car.z, 14)];
    for (const l of this.terrain.lots.all) {
      if (Math.hypot(car.x - l.x, car.z - l.z) > l.r + 4) continue;
      const home = l.id === 'home', [x0, x1, z0, z1] = home ? [LODGE.hx0, LODGE.hx1, LODGE.hz0, LODGE.hz1] : [l.a, l.b, -l.depth, 0], c = l.place.toWorld({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 });
      out.push(solid(c.x, c.z, (x1 - x0) / 2, (z1 - z0) / 2, l.place.turn));
    }
    return out;
  }
  /** F gets in and out. The button also brings the car round when it is parked far away. */
  useVehicle(fetch = false) {
    const p = this.player, c = this.player.carSeat ? this.car : this.ownCar, up = this.shops.above, home = this.shops.home;
    if (this.boarding || this.waiting) return;
    if (inLift(p.x, p.z) && !p.carSeat && !this.carried) { this.garage.choices(p)?.[0].go(); return; }
    if (this.airport.holiday.act() || this.airport.away) return;
    if (this.till && this.shops.counter()) { if (this.orders.hidden) this.order(); else this.orders.hidden = true; return; }
    if (this.room?.riding) { this.room.alight(true); return; }
    if (!this.handy && this.room?.board()) return;
    if (!p.carSeat && this.railway.use()) return;
    if ((this.transit.riding || (!p.carSeat && !this.handy && !this.seats.sitting && !this.sea.active && !up && !home.busy)) && this.transit.use()) return;
    if (this.sea.active) { if (!this.sea.use() && !fetch) this.say('Swim back to the sand, or to a ladder'); return; }
    if (up) { if (p.sitting || up.diningSeat()) up.dine(); else if (!fetch) this.say('Take the stairs back down to the street'); return; }
    if (this.seats.sitting) { this.seats.stand(); this.lastGood = { x: p.x, z: p.z }; return; }
    if (!p.carSeat && !home.busy && !home.spot() && !this.handy && !this.rack && (this.seats.sit() || this.sea.use())) return;
    if (home.busy || (!p.carSeat && home.spot())) { if (p.restSpot || home.spot()) home.rest(); else if (!fetch && home.level !== 'ground') this.say('Take the stairs back down first'); return; }
    if (p.carSeat) {
      if (Math.abs(c.speed) > 2.2) return this.say('Slow down to get out');
      this.getOut(c);
      return;
    }
    const near = this.nearCar;
    if (near) return this.getIn(near);
    if (this.visits.inside) { if (!fetch) this.say('The car is waiting outside'); return; }
    const { ride, rack } = this;
    if (ride && ride.v < 0.4) return this.takeRide(ride);
    if (rack) return this.takeBike(rack);
    if (ride) { this.audio.whistle(); this.borrow.hail(ride.key as Car); return; }
    if (!fetch) return this.say('Your car is parked elsewhere. Find it on the map.');
    const at = c.space(p.x, p.z, [...this.traffic.boxes(p.x, p.z, 60), ...this.parked()]);
    if (!at) return;
    this.car = c; c.put(at.x, at.z, at.rot); this.say('Your car is waiting at the kerb');
    // Show the way to it, unless directions to somewhere else are already running.
    if (!this.guide.goal && !this.nearCar) this.guide.to(at.x, at.z, 'your car');
  }

  // ---- movement ----------------------------------------------------------------------------------
  private touching(q: { x: number; z: number }) {
    const { solids } = this.scenery, house = this.visits?.skip, steps = !this.player?.cycling; solids.afoot = steps; if (house) house.walk = true;
    let hit = solids.push(q, 0.38); solids.afoot = false; if (house) house.walk = false; if (this.visits?.push(q, 0.38)) hit = true;
    for (const o of this.cars) hit = pushOut(q, 0.38, o) || hit;
    for (const o of this.shops.solidsNear(q.x, q.z)) hit = pushOut(q, 0.38, o) || hit;
    return hit;
  }
  /** People step aside for each other, where there is floor to step on and nothing in the way. */
  readonly elbow = new Elbow((x, z, x1, z1, y) => {
    const deep = (px: number, pz: number) => { const q = { x: px, z: pz }; this.scenery.solids.push(q, 0.24); for (const o of this.cars) pushOut(q, 0.24, o); for (const o of this.shops.solidsNear(px, pz)) pushOut(q, 0.24, o); return Math.hypot(q.x - px, q.z - pz); };
    const d = deep(x1, z1); if (d > 0.02 && d > deep(x, z) + 0.01) return false;
    return Math.abs(y - this.terrain.ground(x, z)) > 0.3 || Math.abs(this.terrain.ground(x1, z1) - this.terrain.ground(x, z)) < 0.3;
  }, (x, z, x1, z1, y) => { const g = this.terrain.ground(x, z); return Math.abs(y - g) > 0.06 ? 0 : this.terrain.ground(x1, z1) - g; });
  private constrain() {
    const p = this.player, from = this.lastGood;
    // Upstairs the rooms keep people off their own furniture.
    if (this.airport?.holiday.away || this.carried || this.shops?.above || this.shops?.home.busy || this.sea?.active || this.boarding || this.waiting) return;
    if (Math.hypot(p.x - from.x, p.z - from.z) > 3) { from.x = p.x; from.z = p.z; return; }
    // Past people, with a soft shoulder, and not through them.
    const goX = p.x - from.x, goZ = p.z - from.z, by = Math.hypot(goX, goZ) > 0.004 && !p.cycling && !p.together ? this.elbow.brush(p.x, p.y, p.z, goX, goZ) : undefined;
    if (by) { p.x += by.x; p.z += by.z; }
    const wantX = p.x - from.x, wantZ = p.z - from.z;
    // Whether something still overlaps this spot by more than a graze.
    const pinned = (at: { x: number; z: number }) => { const q = { x: at.x, z: at.z }; return this.touching(q) && Math.hypot(q.x - at.x, q.z - at.z) > 0.02; };
    let inside: boolean | undefined;
    const attempt = (dx: number, dz: number) => {
      const q = { x: from.x + dx, z: from.z + dz };
      let i = 0; while (i < 3 && this.touching(q)) i++;
      // Squeezed between two things: refuse the step, or little by little it would push them through the thinner one.
      if (i === 3 && pinned(q) && !(inside ??= pinned(from))) return false;
      if (!this.terrain.canStep(from.x, from.z, q.x, q.z, p.bikeSelected)) return false;
      p.x = q.x; p.z = q.z;
      return true;
    };
    let ok = attempt(wantX, wantZ);
    if (!ok && this.sea?.wade(from, wantX, wantZ)) { from.x = p.x; from.z = p.z; return; }
    // Slide along a parapet, a bank or the water's edge rather than sticking to it.
    for (const a of [0.45, -0.45, 0.95, -0.95, 1.35, -1.35]) { if (ok) break; const c = Math.cos(a), s = Math.sin(a); ok = attempt((wantX * c - wantZ * s) * c, (wantX * s + wantZ * c) * c); }
    if (!ok) { p.x = from.x; p.z = from.z; }
    from.x = p.x; from.z = p.z;
  }

  advance(dt: number) {
    const { player: p, stage, input, car } = this;
    if (this.room && !this.room.connected && !this.room.city) return;
    this.time += dt; this.savouring(dt); level.y = p.carSeat && !this.carried ? car.y : p.y; if (!this.airport.away) this.garage.step(dt, p);
    const drive = this.shops.save.settings.drive, hands = this.touch && !!p.carSeat && !this.carried && !this.boarding && !this.waiting && car.driving && drive !== 'stick' ? drive : undefined, helm = !!hands;
    if (this.helm.show(hands)) try { const told = `empire-street-${hands}`; if (!localStorage.getItem(told)) { localStorage.setItem(told, '1'); this.say(hands === 'arrows' ? 'Left and right steer, the green arrow goes. Hold the red one to back up' : 'Turn the wheel, hold the green pedal to go. Hold the brake to back up. Settings has arrows too'); } } catch { /* told next time, then */ }
    this.helm.step(dt, car.speed); input.pedals = helm ? this.helm.state : undefined; stage.trailing = helm;
    input.update();
    this.cars = this.traffic.boxes(p.x, p.z, 12); for (const c of this.about) if (!p.carSeat || this.carried || c !== car) if (c !== this.boarding?.car && !apart(c)) this.cars.push(c.box);
    const oldX = p.x, oldZ = p.z;
    const holiday = this.airport.holiday;
    if (holiday.riding || holiday.holdSeat()) { p.vx = p.vz = 0; this.step = 0; p.animate(dt, 0, 1); }
    else if (this.carried) { this.step = 0; this.lastGood.x = p.x; this.lastGood.z = p.z; }
    else if (holiday.ashore) { p.move(dt, input, this.shops.save.playerUp.playerSpeed ?? 0, holiday.obstacles, stage.yaw); p.y = 0; }
    else if (this.boarding || this.waiting) this.board(dt);
    else if (p.carSeat) {
      car.pace = paceOf(this.shops.save.settings.vehicleSpeed);
      car.drive(dt, input, stage.yaw, stage.behind, stage.manualLook, this.obstacles(car));
      car.seat(p); this.lastGood.x = p.x; this.lastGood.z = p.z;
    } else if (this.vault.step(dt, p)) {
      this.lastGood.x = p.x; this.lastGood.z = p.z; this.step = 0; p.animate(dt, p.cycling ? 0.25 : 0.9, 4);
    } else if (this.sea.step(dt, input, stage.yaw, this.time) || this.seats.step(dt, this.time, Math.hypot(input.x, input.y)) || this.shops.home.step(dt) || this.shops.climb(dt)) {
      this.lastGood.x = p.x; this.lastGood.z = p.z; this.step = 0;
    } else {
      const riding = p.bikeSelected, was = input.walkingWithKeys;
      input.bikeSteering = riding && stage.behind && input.keyboardTravel;
      input.walkingWithKeys = input.keyboardTravel && !riding;
      if (was && !input.keyboardTravel && !input.x && !input.y && !riding) p.vx = p.vz = 0;
      const before = p.y - this.step;
      const quick = this.shops.save.playerUp.playerSpeed ?? 0, led = !riding && !input.x && !input.y ? this.room?.led(p, dt) : undefined;
      if (led) {
        // Hand in hand with a friend who walks on: the feet go along by themselves.
        const v = Math.hypot(led.x, led.z), sprinting = v > p.footPace(quick) * 1.12, max = Math.max(v, p.footPace(quick, sprinting));
        p.move(dt, { x: led.x / max, y: -led.z / max, sprinting }, quick, [], 0);
      } else p.move(dt, input, quick, [], stage.yaw, [], riding, this.shops.save.settings.bikeSpeed / 100);
      const y = riding ? this.terrain.cycle(p.x, p.z, p.rot).y : this.terrain.ground(p.x, p.z), moved = Math.hypot(p.x - oldX, p.z - oldZ), rise = y - before;
      // A kerb or a step is taken with the legs: the body eases over it instead of jumping.
      // On a bicycle the wheels have already made a ramp of it, unless one of them swings out over a bank.
      // On wheels only what is steeper than they can follow is smoothed away, or a steep hill is ridden in the air.
      const keep = riding ? 0.1 + 0.9 * moved : 0.06 + 0.35 * moved;
      if (Math.abs(rise) > keep) this.step -= riding ? rise - Math.sign(rise) * keep : rise;
      this.step = THREE.MathUtils.clamp(this.step * Math.exp(-dt * 14), -0.5, 0.5);
      p.y = y + this.step;
      // Where the player means to go: a bicycle held up by a fence has no speed left to tell it by.
      const c = Math.cos(stage.yaw), s = Math.sin(stage.yaw), pace = (riding ? 1.4 : 2) * dt, vx = (input.x * c - input.y * s) * pace, vz = (-input.x * s - input.y * c) * pace, way = Math.hypot(vx, vz);
      if (!this.shops.visiting && !p.onShopFloor && !this.visits.inside && (!riding || vx * Math.sin(p.rot) + vz * Math.cos(p.rot) > way * 0.5)) this.vault.watch(dt, p, vx, vz, way ? ((p.x - oldX) * vx + (p.z - oldZ) * vz) / way : 0);
      // A front wheel stopped by a trunk or a post is walked round it, on the nearer side.
      if (riding && way && !this.vault.active && moved < way * 0.4) {
        const o = this.scenery.solids.near(p.x, p.z, 1.2).find(o => o.hw === o.hd && o.hw < 0.7 && Math.hypot(o.x - p.x, o.z - p.z) < o.hw + 0.6 && (o.x - p.x) * vx + (o.z - p.z) * vz > 0);
        if (o) { const k = (p.x - o.x) * vz - (p.z - o.z) * vx < 0 ? -1 : 1; p.x += vz / way * k * dt * 0.9; p.z -= vx / way * k * dt * 0.9; this.constrain(); }
      }
      // Down a steep hillside the brakes are on.
      if (riding && way && rise < -0.6 * moved) { const k = Math.exp(-dt * 2.4); if (Math.hypot(p.vx, p.vz) > 3.4) { p.vx *= k; p.vz *= k; } }
      if (!moved && this.touching({ x: p.x, z: p.z })) this.constrain();
      car.braking = false;
    }
    this.strollers?.update(dt); this.room?.advance(dt);
    this.shops.home.live(dt, this.time, oldX, oldZ, this.shops.guest);
    this.visits.update(dt, !p.carSeat && !p.cycling && !this.carried && !holiday.away && !this.sea.active && !this.boarding ? p : undefined, this.room ? this.room.afoot : []);
    const here = this.spot;
    const { life } = this, afoot = !p.carSeat && !this.carried && !holiday.away;
    life.driven = p.carSeat && !this.carried ? { x: car.x, z: car.z, rot: car.rot, v: car.speed, length: car.box.hd, wide: car.box.hw } : undefined;
    this.me.x = p.x; this.me.z = p.z;
    life.update(dt, this.save.clock * 24, this.wet, here.x, here.z, afoot ? this.me : undefined, !holiday.away);
    this.people.length = 0; if (afoot) this.people.push({ x: p.x, z: p.z, r: 0.42 });
    if (this.room) for (const f of this.room.afoot) this.people.push({ x: f.x, z: f.z, r: 0.42 });
    this.people.push(...life.crossing);
    this.traffic.eye = stage.chase ? stage.camera.position : undefined; this.traffic.mine = (this.transit.aboard?.bus ?? this.transit.aboard?.taxi)?.car;
    this.traffic.update(dt, this.people, [...this.about.map(c => c.box), ...this.shops.vehiclesNear(here.x, here.z, 90)], here.x, here.z, this.time);
    this.tidy(dt); this.carparks.update(dt); this.rescue.update(dt, this.time, stage.night); this.transit.update(dt, stage.night);
    this.shops.tick(dt); this.save.clock = this.shops.save.clock;
    this.airport.update(dt, this.time);
    this.port.update(dt); this.railway.update(dt, this.shops.seconds, stage.chase ? stage.camera.position : undefined);
    this.audio.setMood(this.shops.home.inside() || this.visits.inside ? 'home' : this.shops.activeSite.def.district ?? 'neighborhood', this.shops.dayPhase() === 'night');
  }

  private trailing = false;
  readonly visits: Visits;
  private readonly lens = new Lens((x, z, r) => { const { solids } = this.scenery, house = this.visits.skip; solids.afoot = true; if (house) house.walk = true; const list = solids.near(x, z, r); solids.afoot = false; if (house) house.walk = false; return list; }, (x, z, r) => { const list = this.shops.hollows(x, z, r), mine = this.visits.hollows; if (mine.length) list.push(...mine); return list; });

  // ---- drawing -----------------------------------------------------------------------------------
  draw(dt: number, frameMs: number) {
    const { stage, player: p, chars, shops } = this, sky = this.weather ?? shops.weather, wet = sky === 'rain' || sky === 'drizzle' || sky === 'squall';
    // In the tunnel everybody looks along the train, whatever view they chose: from above there is only the hill.
    const below = this.airport.away || this.carried && !this.room?.riding ? undefined : this.garage.view(p, stage.camera.position);
    stage.tunnel = this.railway.tunnel ?? below; this.garage.show(p, stage.night, this.airport.away ? undefined : stage.camera.position);
    if (stage.tunnel && !stage.chase) { this.trailing = true; stage.chase = true; stage.snapTo(p.x, p.z); } else if (this.trailing && !stage.tunnel) { this.trailing = false; shops.setView(this.save.view); }
    stage.setWeather(sky, dt); stage.setPower(shops.event?.kind !== 'powercut', dt); stage.setShelter(this.airport.away ? undefined : this.roofed(), dt); stage.setTime(this.save.clock);
    waterWeather(this.time, stage.scene, wet);
    setNight(stage.night, stage.haloScale);
    this.breathe(dt, sky);
    const lantern = this.lanterns ??= this.scenery.group.getObjectByName('lanterns'); if (lantern) lantern.visible = stage.night > 0.25;
    const { holiday } = this.airport, view = holiday.riding ? holiday.focus : this.airport.watching ? this.airport.focus : undefined;
    if (view) stage.follow(view.x, view.z, dt, view.y, 'scope');
    else if (stage.chase) { stage.seat = this.seatView; stage.lens = holiday.ashore || this.railway.tunnel ? undefined : this.lens; stage.followBehind(p, dt, holiday.ashore ? holiday.obstacles : [], undefined as never); }
    else stage.follow(p.x, p.z, dt, p.y);
    stage.camera.updateMatrixWorld();
    this.visits.view(dt, !stage.chase, stage.yaw);
    sight.eye.value.copy(stage.camera.position); sight.who.value.set(p.x, p.y + 1, p.z); sight.radius.value = stage.chase ? p.carSeat ? 1.7 : 0.32 : 2.7; sight.leaves.value = Math.max(sight.radius.value, 1.5);
    this.scenery.flock.reach = 1 + 0.75 * Math.round(stage.vista * 8) / 8;
    this.scenery.flock.update(stage.camera, p.x, p.z);
    this.grass.mesh.visible = !this.airport.away; if (this.grass.mesh.visible) this.grass.update(p.x, p.z);
    this.scenery.clutter.update(p.x, p.z, this.scenery.flock.detail);
    for (const c of this.owned) c.signals();
    if (this.fleet.length < 2) this.stock();
    beginBicycleLights();
    shops.drawBefore(dt);
    this.sense(wet);
    chars.begin(stage.camera, dt); this.elbow.begin(dt);
    this.elbow.steady = true; p.unseen = stage.chase && stage.seated; p.draw(chars, dt); this.elbow.steady = false;
    this.wildlife.taken = this.seats.swing; this.wildlife.update(this.time, dt, p.x, p.z, stage.night, wet);
    this.sealife.update(this.time, dt, p.x, p.z, stage.night, wet, this.sea.active ? p : undefined);
    this.hills.update(this.time, dt, p.x, p.z, stage.night, wet);
    this.folk.draw(chars, this.time, p.x, p.z, stage.night, wet, this.seats.sitting);
    if (!holiday.away) { this.life.draw(chars, stage.night); this.visits.draw(chars, this.time, p); }
    for (const f of this.friends.list) f.unseen = !!shops.within && !!f.actor.shopExit !== !!p.shopExit && Math.abs(f.actor.y - p.y) > 2;
    this.friends.wheel = !!this.input.pedals; this.elbow.steady = true; this.friends.draw(chars, dt, this.spot, holiday.away); this.room?.draw(holiday.away); this.elbow.steady = false;
    this.airport.draw(this.time);
    if (!holiday.away) { this.railway.draw(chars, this.time, stage.chase, stage.night, { eye: stage.camera.position, sun: stage.look.sunDir, glow: stage.sunColor, cover: stage.look.cover }); this.port.draw(chars, this.time); this.transit.draw(chars, this.time, wet); this.carparks.draw(chars, this.time, wet); this.rescue.draw(chars, this.time, wet); }
    this.waiting?.step?.who.draw(chars, dt); this.borrow.draw(chars, dt);
    this.adrift.update(this.time, dt, p, this.air, { hour: this.save.clock * 24, night: stage.night, wet, outside: !holiday.away && !shops.within && !shops.home.inside() && !this.visits.inside, winter: this.winter, sun: this.sun, camera: stage.camera });
    this.listen(wet);
    shops.draw(dt); this.traffic.inside.step(this.time < 1 ? 60 : 3, m => Math.hypot(m.position.x - p.x, m.position.z - p.z)); this.traffic.inside.draw(chars, this.phone ? 3 : 6, this.phone ? 17 : 26);
    chars.end();
    shops.drawAfter(dt);
    this.items.flush();
    const advice = holiday.away ? undefined : this.guide.update(dt, p.x, p.z, !!p.carSeat, p.carSeat ? 1.6 : 0, this.time);
    this.refresh(advice);
    this.mini.draw(dt, this.spot.x, this.spot.z, stage.yaw, !!p.carSeat || p.cycling || this.carried, () => this.markers(), this.guide.line);
    stage.render(frameMs, dt);
  }
  private get winter() { return this.weather === 'snow' || isWinterDay(this.shops.save.day); }
  private get sun() { return this.stage.sky.material.uniforms.sunDir.value as THREE.Vector3; }
  /** Wind, mist, cloud shade and snow for this frame. */
  private stroke = 0;
  private breathe(dt: number, sky: WeatherKind) {
    const { stage, player: p, shops } = this, drift = stage.snow.uniforms, { within, home } = shops;
    if (!this.seasoned) { this.seasoned = true; this.air.start(this.winter); }
    air.field.value = drift.uSkyField.value; air.drift.value.copy(drift.uSkyDrift.value as THREE.Vector4);
    let dry: { x: number; z: number; ry: number; hw: number; hd: number } | undefined; if (within?.place) { const c = within.place.toWorld({ x: (within.x0 + within.x1) / 2, z: -within.depth / 2 }); dry = { x: c.x, z: c.z, ry: within.place.turn, hw: (within.x1 - within.x0) / 2, hd: within.depth / 2 }; }
    else if (home.inside()) { const c = home.plot.place.toWorld({ x: (LODGE.hx0 + LODGE.hx1) / 2, z: (LODGE.hz0 + LODGE.hz1) / 2 }); dry = { x: c.x, z: c.z, ry: home.plot.place.turn, hw: (LODGE.hx1 - LODGE.hx0) / 2, hd: (LODGE.hz1 - LODGE.hz0) / 2 }; }
    const call = this.visits.dry; dry ??= call;
    this.air.update({ dt, time: this.time, hour: this.save.clock * 24, night: stage.night, sky, wet: stage.roadWetness.value, winter: this.winter, x: p.x, y: p.y, z: p.z, sun: this.sun, behind: stage.chase, background: stage.scene.background as THREE.Color, dry });
    settle(sky === 'rain' || sky === 'squall' ? 0.85 : sky === 'drizzle' ? 0.35 : 0);
    if ((this.stroke += dt) > 0.34 && (this.sea.active || this.terrain.water(p.x, p.z) > 0.03 && Math.hypot(p.vx, p.vz) > 0.4 && p.y < this.terrain.landHeight(p.x, p.z) + 0.6)) { this.stroke = 0; stir(p.x, p.z, this.sea.active ? 0.9 : 0.55); }
    waterClock.wind.value = air.wind.value; stage.shafts = this.air.shafts;
    const up = shops.above, high = home.inside() ? p.y - home.plot.floor > LODGE.storey * 0.6 : (up?.storey ?? 0) === 1;
    (this.looks ??= new Looks(stage)).update(dt, call && dry === call ? { key: this.visits.within, ...call, look: this.visits.look, toWorld: this.visits.toWorld } : dry && ((up?.storey ?? 0) < 2 || home.inside()) ? { key: within ?? home, ...dry, floor: within ? within.place!.floor + (high ? levels[1] : 0) : home.plot.floor + (high ? LODGE.storey : 0.05), high: within ? CEILING : (high ? 0 : LODGE.storey) + LODGE.upperWall + LODGE.rise, look: within ? high ? up!.glow : within.look : home.look(high ? 1 : 0), toWorld: q => (within ? within.place! : home.plot.place).toWorld(q) } : this.visits.glimpse, p);
  }
  private looks?: Looks;
  /** The roof over the player's head, if there is one: whether a spot is under it too. */
  private roofed() {
    const { within, home } = this.shops; if (home.inside()) return home.covers; if (this.visits.inside) return this.visits.covers;
    const garage = Garage.covered(this.player); if (garage) return garage;
    return within && ((x: number, z: number) => { const q = within.place!.toLocal({ x, z }); return q.x > within.x0 && q.x < within.x1 && q.z < 0 && q.z > -within.depth; });
  }
  /** What the sun, the sky and the night are doing to people, and who the player is, for everybody to notice. */
  private sense(wet: boolean) {
    const p = this.player, { stage } = this, sky = stage.look, inside = !!this.shops.within || this.shops.home.inside() || this.visits.inside, s = sky.sunDir;
    senses.sun.copy(s); senses.glare = inside ? 0 : THREE.MathUtils.smoothstep(s.y, 0, 0.15) * (1 - sky.cover * 0.9); senses.wind = inside ? 0 : Math.min(1, sky.wind * 0.5 + this.air.here * 0.35);
    senses.rain = wet && !inside ? 1 : 0; senses.cold = inside ? 0 : this.winter ? 0.8 : Math.max(0, p.y - 45) / 60 + 0.25 * stage.night; senses.dark = inside ? 0 : stage.night;
    senses.me = p.look; senses.at.set(p.x, p.y + 1.35 * p.look.scale, p.z);
    // Voices close by, and the player's own breath after a run.
    const now = this.time; if (now < this.voiceAt) return;
    this.voiceAt = now + 0.13 + 0.1 * Math.random();
    const who = speaker(p.x, p.z, look => look === p.look || this.friends.list.some(f => f.actor.look === look)); if (who) this.audio.murmur(who.pitch, (1 - who.d / 6.5) ** 1.5);
    const tire = mindOf(p.look)?.tire ?? 0; if (tire > 0.55 && now > this.breathAt && !p.carSeat) { this.breathAt = now + 1.15 - 0.3 * tire; this.audio.pant(tire); }
  }
  private voiceAt = 0; private breathAt = 0;
  /** What is underfoot at a spot. */
  private footing(x: number, z: number, me = false): Footing {
    if (me && (this.shops.within || this.shops.home.inside() || this.visits.inside)) return 'wood';
    if (this.terrain.water(x, z) > 0.03 && this.player.y < this.terrain.landHeight(x, z) + 0.6) return 'water';
    const hit = this.net.query(x, z); if (inGarage(x, z, 8) && deckAt(x, z) || inGarage(x, z)) return 'stone'; if (deckAt(x, z)) return 'wood';
    if (hit && hit.d <= 0.2 || this.terrain.paving?.covers(x, z, 0)) return 'stone';
    return this.winter ? 'snow' : z > 120 && z - coastZ(x) > -42 ? 'sand' : this.terrain.lots.distance(x, z) < 0 ? 'stone' : 'grass';
  }
  /** Water, birds and the band, by where the player is standing. */
  private listen(wet: boolean) {
    const { x, y, z } = this.player, buzz = this.airport.buzz;
    shopGlass.depthWrite = !this.shops.within; // seen from the street a pane counts as something there, so that puddles mirror it whole
    { const away = this.airport.holiday.away, under = !!this.shops.within || this.shops.home.inside() || this.visits.inside, k = away ? 0 : under ? 0.3 : 1, sky = this.weather ?? this.shops.weather, night = this.stage.night;
      const green = x > -60 && x < 60 && z > -70 && z < 34 || z < -70 ? 1 : 0.4, b = this.air.here;
      this.audio.weather({ wind: k * b * b * (0.6 + 0.5 * Math.min(1, Math.max(0, y) / 50)), leaves: k * b * green * (this.winter ? 0.2 : 1), rain: k * (sky === 'rain' ? 1 : sky === 'squall' ? 1.2 : sky === 'drizzle' ? 0.4 : 0) });
      if (k === 1 && !wet && !this.winter && night > 0.5) this.audio.crickets(0.35 + 0.65 * green); }
    if (this.airport.holiday.abroad) { this.audio.surf(0.6, this.stage.night < 0.4 && !wet); return; }
    const call = this.rescue.heard(x, z); if (call.loud) this.audio.siren(call.loud, call.coming);
    if (x > 120) this.audio.aircraft(this.airport.roar());
    if (buzz) this.audio.propeller(1 - Math.hypot(buzz.x - x, buzz.y - y, buzz.z - z) / 105);
    this.audio.train(this.railway.sound()); { const c = this.port.sound(); this.audio.crane(c.near, c.landed); }
    const up = this.shops.above || this.shops.home.inside() || this.visits.inside;
    if (up) return;
    this.audio.gardenWater(Math.max(0, Math.min(riverAt(x, z).d, pondAt(x, z), Math.hypot(x - ROSES.x, z - ROSES.z) - 1)));
    if (z > 120) this.audio.surf(Math.max(0, 1 - Math.abs(z - coastZ(x)) / 58), this.stage.night < 0.4 && !wet);
    if (z < -170) this.audio.waterfall(this.hills.roar());
    if (z < -70) this.audio.chapelBell(Math.floor(this.save.clock * 24), Math.max(0, 1 - Math.hypot(x - GREEN.x, z - GREEN.z) / 110));
    const stage = this.scenery.park.stage; this.audio.gardenGuitar((x - stage.x) * 0.5, (z - stage.z) * 0.5, this.time);
    if (!wet && this.stage.night < 0.35) this.audio.birdsong(z < -100 ? 1 : x > -60 && x < 60 && z > -70 && z < 34 ? 0.9 : 0.35);
  }
  private refresh(a: Advice | undefined) {
    if (this.airport.holiday.away !== this.mini.root.classList.contains('away')) this.mini.root.classList.toggle('away');
    const now = performance.now();
    if (a?.turn === 'there') { this.say(a.text, 4); this.banner.hidden = true; }
    this.notices.tick(now);
    if (now < this.uiAt) return;
    this.uiAt = now + 160;
    const p = this.player, road = this.net.nearest(p.x, p.z, false);
    let area = DISTRICTS[0], best = Infinity;
    for (const d of DISTRICTS) { const q = Math.hypot(d.x - p.x, d.z - p.z) / d.r; if (q < best) { best = q; area = d; } }
    const h = Math.floor(this.save.clock * 24), m = Math.floor(this.save.clock * 1440 / 10) * 10 % 60, clock = `${(h + 11) % 12 + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
    const set = (e: HTMLElement, t: string) => { if (e.textContent !== t) e.textContent = t; };
    set(this.name, this.airport.holiday.abroad ? this.airport.holiday.destination : best < 1.7 ? area.name : 'The Valley'); set(this.where, `${clock}${this.airport.away ? '' : this.railway.riding ? ' · Valley Railway' : this.transit.where ? ' · ' + this.transit.where : road ? ' · ' + road.edge.name : ''}`);
    this.bikeButton.setAttribute('aria-pressed', String(p.bikeSelected)); this.bikeButton.hidden = !!p.carSeat;
    set(this.bikeButton.querySelector('span')!, p.bikeSelected ? 'Walk' : 'Cycle');
    const above = this.shops.above, home = this.shops.home, rest = this.room?.riding ? { label: this.room.pillion ? 'Hop off' : 'Get out' } : this.sea.active ? this.sea.spot() : this.transit.riding ? this.transit.spot() : p.carSeat || this.boarding || this.waiting ? undefined : this.railway.spot() ?? home.spot() ?? (this.handy || this.rack || above ? undefined : (this.seats.sitting ? undefined : this.transit.spot()) ?? this.seats.spot() ?? this.sea.spot()), seat = !!p.restSpot || !!rest || (!!above && (p.sitting || !!above.diningSeat())), up = !!above || home.busy || seat;
    this.bikeButton.hidden ||= up || this.airport.away || this.carried; this.bikeButton.hidden ||= !!this.boarding || !!this.waiting || this.visits.inside; this.carButton.hidden = (up || this.visits.inside) && !seat || this.airport.away || !!this.boarding || !!this.waiting || (p.cycling && !seat && !this.nearCar);
    set(this.carButton.querySelector('span')!, this.carried ? rest?.label ?? '' : up ? p.restSpot || p.sitting ? p.restSpot?.kind === 'bed' ? 'Get up' : 'Stand up' : rest?.label ?? 'Sit down' : p.carSeat ? 'Get out' : this.handy ? this.handyLabel! : this.room?.offer() ? this.room.offer()!.actor.cycling ? 'Hop on the back' : 'Ride along' : this.rack ? 'Take bicycle' : this.handyLabel ?? 'Bring my car');
    const lift = inLift(p.x, p.z) && !p.carSeat && !this.carried;
    if (lift) { const to = this.garage.choices(p); this.carButton.hidden = this.bikeButton.hidden = !to; if (to) { set(this.carButton.querySelector('span')!, to[0].label); set(this.bikeButton.querySelector('span')!, to[1].label); } }
    const till = this.till = this.shops.counter(), item = p.stack.items[p.stack.count - 1];
    if (till) { set(this.carButton.querySelector('span')!, 'Order'); this.carButton.hidden = false; } else this.orders.hidden = true;
    this.runButton.hidden = !!p.carSeat || p.cycling || p.bikeSelected || up || this.carried || !!this.boarding || !!this.waiting || this.seats.sitting;
    const inside = this.stage.chase && this.stage.inside; this.viewButton.hidden = !this.stage.seat || !!this.boarding; set(this.viewButton.querySelector('span')!, inside ? 'Outside' : 'Inside');
    this.carButton.dataset.do = till ? 'order' : seat ? 'seat' : 'drive';
    this.carButton.classList.toggle('ready', !!till || lift || seat || !!p.carSeat || !!this.handy || !!this.rack || !!this.room?.offer());
    this.snackButton.hidden = !this.shops.visiting || !item || !!p.carSeat || p.cycling; if (item) set(this.snackButton.querySelector('span')!, food.has(item.kind) ? 'Enjoy' : 'Put away');
    // The rest of the screen steps back once the player is well under way.
    const going = Math.hypot(p.vx, p.vz) > 1 || !!p.carSeat && Math.abs(this.car.speed) > 1; this.moved = going ? this.moved || now : 0; this.ui.classList.toggle('moving', going && now - this.moved > 700);
    this.carButton.classList.toggle('vl-drive', !up && !p.carSeat && !!(this.handy ?? this.rack));
    const wheels = !!p.carSeat && !this.carried, riding = p.cycling && !this.carried && !this.airport.away;
    this.pad.hidden = !wheels && !riding; this.ui.classList.toggle('helmed', !!this.input.pedals);
    if (!this.pad.hidden) {
      set(this.speedo, `${Math.round(Math.abs(wheels ? this.car.speed : Math.hypot(p.vx, p.vz)) * 3.6)} km/h`);
      const kind = wheels ? 'horn' : 'bell'; if (this.hornButton.dataset.kind !== kind) { this.hornButton.dataset.kind = kind; this.hornButton.innerHTML = `${wheels ? ICONS.horn : ICONS.bell}<span>${wheels ? 'Horn' : 'Bell'}</span>`; }
    }
    document.body.classList.toggle('vl-driving', wheels);
    if (a && a.turn !== 'there') {
      this.banner.hidden = false; set(this.bannerText, a.text);
      set(this.bannerFar, a.left ? `${a.turn === 'on' && a.far === a.left ? '' : `in ${metres(a.far)} · `}${metres(a.left)} to go · ${minutes(a.left / this.pace)}` : '');
      if (this.shown !== a.turn) { this.shown = a.turn; this.bannerIcon.innerHTML = ICONS[a.turn]; }
    } else if (!this.guide.goal) this.banner.hidden = true;
  }

  // ---- loop --------------------------------------------------------------------------------------
  private mapAt = 0;
  private intervals = new Float64Array(8).fill(1 / 60); private slot = 0;
  /** Prepare the materials on the graphics side, without holding up the page, so the first picture comes at once. */
  async warm() {
    const { stage } = this;
    stage.rehearsing = true; try { this.draw(1 / 60, 16); } finally { stage.rehearsing = false; }
    let late = 0;
    await Promise.race([stage.renderer.compileAsync(stage.scene, stage.camera).catch(() => undefined), new Promise(done => { late = window.setTimeout(done, 8000); })]);
    clearTimeout(late);
    // Some phones only finish a program when it is first asked about: ask one at a time, with a breath between.
    let until = performance.now() + 20;
    for (const program of [...stage.renderer.info.programs ?? []]) {
      program.getUniforms();
      if (performance.now() > until) { await new Promise(done => setTimeout(done, 0)); until = performance.now() + 20; }
    }
  }
  start() {
    this.draw(1 / 60, 16);
    this.last = performance.now();
    const frame = (now: number) => {
      // Asked for first: a fault in one picture must never stop the ones after it.
      this.frameId = requestAnimationFrame(frame);
      const ms = Math.max(0, now - this.last); this.last = now;
      let total = 0; for (const v of this.intervals) total += v;
      const sample = Math.min(0.1, total / 8 * 2.5, ms / 1000);
      total += sample - this.intervals[this.slot]; this.intervals[this.slot] = sample; this.slot = (this.slot + 1) % 8;
      const real = Math.max(0.004, total / 8), elapsed = real * this.timeScale;
      // The others carry on while somebody looks at the map.
      if (this.map.open && this.room && now > this.mapAt) { this.mapAt = now + 500; this.map.markers = this.markers(); this.map.draw(); }
      if (this.room || !this.map.open && !turning()) { const n = Math.max(1, Math.ceil(elapsed * 30 - 1e-6)); for (let i = 0; i < n; i++) this.advance(elapsed / n); this.draw(real, ms); }
      this.frames.count++; this.frames.ms += ms;
    };
    this.frameId = requestAnimationFrame(frame);
  }
  stop() { cancelAnimationFrame(this.frameId); }
}

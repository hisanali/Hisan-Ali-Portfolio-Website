// The rebuilt city, playable on its own while it grows. It has its own save and never reads or
// writes the live game's. Opened with ?world=valley in development.

import * as THREE from 'three';
import './valley.css';
import { AudioSystem } from '../core/audio';
import { Input } from '../core/input';
import { ECON } from '../config/economy';
import type { WeatherKind } from '../config/types';
import { beginBicycleLights } from '../gfx/bicycle';
import { CharacterRenderer, worldTilt } from '../gfx/characters';
import { ItemPool } from '../gfx/items';
import { setNight, spillCeiling } from '../gfx/night';
import { waterWeather } from '../gfx/open-water';
import { Stage } from '../gfx/stage';
import { cast } from '../online/avatar';
import { Player } from '../world/actors';
import { DISTRICTS, SPAWN } from './plan';
import { Network } from './network';
import { Terrain } from './terrain';
import { Paving } from './paving';
import { Ground, setWet } from './ground';
import { buildWater } from './water';
import { buildScenery, type Scenery } from './scenery';
import { sight } from './flock';
import { Folk } from './folk';
import { pushOut, type Solid } from './solids';
import { PlayerCar } from './driving';
import { Traffic } from './traffic';
import { Guide, type Advice } from './guide';
import { CityMap, drawCity, type Marker } from './map';

const KEY = 'empire-valley-test';
interface Save { v: 1; x: number; z: number; rot: number; clock: number; bike: boolean; view: 'chase' | 'straight'; zoom: number; car?: { x: number; z: number; rot: number }; goal?: { x: number; z: number; name: string } }
const icon = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONS = {
  map: icon('<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13M15 6.5v13"/>'),
  view: icon('<rect x="3" y="7" width="13" height="10" rx="2.5"/><path d="m16 11 5-3v8l-5-3"/>'),
  bike: icon('<circle cx="6" cy="16" r="3.6"/><circle cx="18" cy="16" r="3.6"/><path d="m6 16 4-7h5l3 7M10 9l3 7H6M15 9l-1-3h3"/>'),
  car: icon('<path d="M4 16v-3.5l2-5A2 2 0 0 1 8 6h8a2 2 0 0 1 2 1.5l2 5V16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4.5 12h15M7 17v2M17 17v2"/>'),
  left: icon('<path d="M19 20v-6a4 4 0 0 0-4-4H5M10 5l-5 5 5 5"/>'),
  right: icon('<path d="M5 20v-6a4 4 0 0 1 4-4h10M14 5l5 5-5 5"/>'),
  on: icon('<path d="M12 21V4M6 10l6-6 6 6"/>'),
  there: icon('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.3"/>'),
};

export class Valley {
  readonly stage: Stage; readonly input: Input; readonly net = new Network(); readonly terrain = new Terrain(this.net);
  readonly player: Player; readonly scenery: Scenery; readonly traffic: Traffic; readonly car: PlayerCar; readonly guide: Guide;
  readonly map: CityMap;
  readonly folk: Folk;
  private chars: CharacterRenderer; private items: ItemPool; private audio = new AudioSystem();
  save: Save;
  time = 0; clockFixed = false; weather: WeatherKind = 'sunny';
  private last = 0; private frameId = 0; private step = 0;
  private lastGood = { x: 0, z: 0 };
  private ui = document.createElement('div');
  private name!: HTMLElement; private where!: HTMLElement; private banner!: HTMLElement; private bannerText!: HTMLElement; private bannerFar!: HTMLElement; private bannerIcon!: HTMLElement;
  private bikeButton!: HTMLButtonElement; private carButton!: HTMLButtonElement; private toast!: HTMLElement;
  private toastUntil = 0; private uiAt = 0; private saveAt = 5; private shown = '';
  private cars: Solid[] = []; private people = [{ x: 0, z: 0, r: 0.42 }];
  frames = { count: 0, ms: 0 };
  timeScale = 1;

  constructor(private host: HTMLElement, layer: HTMLElement, params: URLSearchParams) {
    this.save = this.load(params);
    const stage = this.stage = new Stage(host);
    this.input = new Input(host);
    const scene = stage.scene;
    this.terrain.paving = new Paving(this.net, this.terrain);
    scene.add(new Ground(this.net, this.terrain).group, buildWater(this.terrain));
    this.scenery = buildScenery(this.net, this.terrain, Math.min(innerWidth, innerHeight) < 600);
    scene.add(this.scenery.group);
    this.car = new PlayerCar(this.net, this.terrain, this.scenery.solids);
    scene.add(this.car.mesh);
    const phone = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    this.scenery.flock.detail = phone ? 0.72 : 1;
    this.traffic = new Traffic(this.net, this.terrain, params.has('quiet') ? 0 : 46, this.save);
    if (phone) this.traffic.view = 95;
    scene.add(this.traffic.group);
    this.guide = new Guide(this.net, this.terrain);
    scene.add(this.guide.arrows);
    this.items = new ItemPool(scene);
    this.chars = new CharacterRenderer(scene);
    this.folk = new Folk(scene, this.scenery.places, Math.min(innerWidth, innerHeight) < 600 ? 10 : 18);
    const p = this.player = new Player(this.items);
    try { const id = localStorage.getItem('empire-street-character'); if (id !== null && cast[Number(id)]) p.look = { ...cast[Number(id)].look }; } catch { /* private browsing */ }
    p.openGround = true; p.x = this.save.x; p.z = this.save.z; p.rot = this.save.rot; p.bikeSelected = this.save.bike;
    p.y = this.terrain.ground(p.x, p.z);
    this.lastGood = { x: p.x, z: p.z };
    p.constrain = () => this.constrain();
    p.onStep = () => this.audio.step();
    const at = this.save.car ?? this.car.space(p.x, p.z, []);
    if (at) this.car.put(at.x, at.z, at.rot);
    if (this.save.goal) this.guide.to(this.save.goal.x, this.save.goal.z, this.save.goal.name);

    stage.land = (x, z) => this.terrain.ground(x, z);
    spillCeiling.value = 200;
    const axis = new THREE.Vector3();
    worldTilt.at = (x, z, ry, out) => {
      const s = Math.sin(ry), c = Math.cos(ry), pitch = Math.atan(this.terrain.slope(x, z, s, c, 0.5));
      return out.setFromAxisAngle(axis.set(c, 0, -s), -pitch);
    };
    this.wire();
    this.build(layer);
    this.map = new CityMap(this.ui, drawCity(this.net, this.terrain, this.scenery.lots), this.net, id => { const d = DISTRICTS.find(q => q.id === id)!; this.go(d.x, d.z, d.name); }, () => this.showMap(false));
    this.map.onPick = (x, z) => { const hit = this.net.nearest(x, z, !!p.carSeat); this.go(x, z, hit?.edge.name ?? 'the marked spot'); };
    stage.setWeather(this.weather, 0, true);
    stage.setView(this.save.view); stage.setZoom(this.save.zoom, true); stage.setQuality('auto'); stage.snapTo(p.x, p.z);
    document.body.classList.add('game-active');
  }

  private load(params: URLSearchParams): Save {
    const fresh: Save = { v: 1, x: SPAWN.x, z: SPAWN.z, rot: SPAWN.rot, clock: 0.4, bike: false, view: 'chase', zoom: 1.28 };
    let save = fresh;
    if (!params.has('fresh')) try { const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null'); if (raw?.v === 1 && Number.isFinite(raw.x) && Number.isFinite(raw.z)) save = { ...fresh, ...raw }; } catch { /* start afresh */ }
    const at = params.get('at');
    if (at) {
      const node = this.net.junctions.get(at), d = DISTRICTS.find(q => q.id === at), xy = at.split(',').map(Number);
      const x = node?.x ?? d?.x ?? xy[0], z = node?.z ?? d?.z ?? xy[1];
      if (Number.isFinite(x) && Number.isFinite(z)) { save = { ...save, x, z, car: undefined, goal: undefined }; if (!Number.isNaN(xy[2])&&xy[2]!==undefined) save.rot = xy[2]; }
    }
    if (params.has('night')) save.clock = 0.93; if (params.has('sunset')) save.clock = 0.77; if (params.has('day')) save.clock = 0.4;
    this.clockFixed = params.has('night') || params.has('sunset') || params.has('day');
    const w = params.get('weather'); if (w === 'rain' || w === 'mist' || w === 'cloudy' || w === 'drizzle') this.weather = w;
    if (params.get('view') === 'over') save.view = 'straight'; if (params.get('view') === 'behind') save.view = 'chase';
    return save;
  }
  persist() {
    const p = this.player, c = this.car;
    Object.assign(this.save, { x: p.x, z: p.z, rot: p.rot, bike: p.bikeSelected, zoom: this.stage.zoom, car: { x: c.x, z: c.z, rot: c.rot }, goal: this.guide.goal });
    try { localStorage.setItem(KEY, JSON.stringify(this.save)); } catch { /* storage may be full or blocked */ }
  }

  // ---- controls ----------------------------------------------------------------------------------
  private wire() {
    const { input, stage } = this;
    input.onFirstGesture = () => this.audio.unlock();
    input.onTouchLook = () => stage.useTouchLook();
    input.canOrbit = () => stage.behind; input.onOrbit = (dx, dy) => stage.orbit(dx, dy);
    input.onZoom = f => stage.setZoom(stage.zoom * f, false);
    input.driving = () => this.player.carSeat === 'driver';
    window.addEventListener('keydown', e => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'escape') this.showMap(false);
      else if (k === 'm') this.showMap(!this.map.open);
      else if (this.map.open) return;
      else if (k === 'f' || k === 'e') this.useVehicle();
      else if (k === 'c') this.toggleView();
      else if (k === 'b') this.toggleBike();
    });
    window.addEventListener('pagehide', () => this.persist());
    document.addEventListener('visibilitychange', () => { if (document.hidden) { this.persist(); this.audio.suspend(); } else this.audio.resume(); });
  }
  private build(layer: HTMLElement) {
    const ui = this.ui; ui.className = 'vl';
    ui.innerHTML = `<div class="vl-place"><strong></strong><span></span></div>
      <div class="vl-guide" hidden><i></i><div><b></b><small></small></div><button type="button" aria-label="Stop directions">✕</button></div>
      <div class="vl-top"><button type="button" class="vl-view" aria-label="Change camera">${ICONS.view}</button><button type="button" class="vl-mapb" aria-label="Open map">${ICONS.map}<span>Map</span></button></div>
      <div class="vl-modes"><button type="button" class="vl-bike" aria-pressed="false">${ICONS.bike}<span>Cycle</span></button><button type="button" class="vl-car">${ICONS.car}<span></span></button></div>
      <div class="vl-toast" role="status"></div>`;
    layer.append(ui);
    const $ = <T extends HTMLElement>(s: string) => ui.querySelector<T>(s)!;
    this.name = $('.vl-place strong'); this.where = $('.vl-place span'); this.banner = $('.vl-guide'); this.bannerText = $('.vl-guide b'); this.bannerFar = $('.vl-guide small'); this.bannerIcon = $('.vl-guide i');
    this.bikeButton = $('.vl-bike'); this.carButton = $('.vl-car'); this.toast = $('.vl-toast');
    this.input.bindTapTarget(this.bikeButton, () => this.toggleBike());
    this.input.bindTapTarget(this.carButton, () => this.useVehicle(true));
    $('.vl-view').onclick = () => this.toggleView();
    $('.vl-mapb').onclick = () => this.showMap(true);
    $('.vl-guide button').onclick = () => { this.guide.clear(); this.banner.hidden = true; };
  }
  say(text: string, seconds = 2.6) { this.toast.textContent = text; this.toast.classList.add('on'); this.toastUntil = performance.now() + seconds * 1000; }
  go(x: number, z: number, name: string) { this.guide.to(x, z, name); this.showMap(false); this.say(`Guiding you to ${name}`); }
  showMap(on: boolean) {
    if (on === this.map.open) return;
    this.input.enabled = !on; if (on) this.input.release();
    this.map.markers = this.markers(); this.map.route = this.guide.line;
    this.map.show(on, this.player.x, this.player.z);
  }
  markers(): Marker[] {
    const p = this.player, g = this.guide.goal, out: Marker[] = [{ kind: 'car', x: this.car.x, z: this.car.z, rot: this.car.rot, color: '#3d7ea6' }];
    if (g) out.push({ kind: 'goal', x: g.x, z: g.z, color: '#ef5b45' });
    out.push({ kind: 'player', x: p.x, z: p.z, rot: p.rot, color: '#2b2d42' });
    return out;
  }
  toggleView() { this.save.view = this.stage.chase ? 'straight' : 'chase'; this.stage.setView(this.save.view); this.stage.setZoom(this.stage.zoom, true); }
  toggleBike() {
    const p = this.player;
    if (p.carSeat) return this.say('Park the car first');
    p.bikeSelected = !p.bikeSelected; p.vx = p.vz = 0; if (!p.bikeSelected) p.cycling = false;
  }
  get nearCar() { return Math.hypot(this.player.x - this.car.x, this.player.z - this.car.z) < 3.6; }
  /** F gets in and out. The button also brings the car round when it is parked far away. */
  useVehicle(fetch = false) {
    const p = this.player, c = this.car;
    if (p.carSeat) {
      if (Math.abs(c.speed) > 2.2) return this.say('Slow down to get out');
      c.leave(p, (x, z) => { const q = { x, z }; return this.terrain.canStep(c.x, c.z, x, z) && !this.scenery.solids.push(q, 0.38) && !this.traffic.boxes(x, z, 6).some(o => pushOut(q, 0.38, o)); });
      this.lastGood = { x: p.x, z: p.z }; this.step = 0;
      return;
    }
    if (this.nearCar) { p.bikeSelected = p.cycling = false; c.driving = true; c.seat(p); return; }
    if (!fetch) return this.say('Your car is parked elsewhere. Find it on the map.');
    const at = c.space(p.x, p.z, this.traffic.boxes(p.x, p.z, 60));
    if (!at) return;
    c.put(at.x, at.z, at.rot); this.say('Your car is waiting at the kerb');
    // Show the way to it, unless directions to somewhere else are already running.
    if (!this.guide.goal && !this.nearCar) this.guide.to(at.x, at.z, 'your car');
  }

  // ---- movement ----------------------------------------------------------------------------------
  private touching(q: { x: number; z: number }) {
    let hit = this.scenery.solids.push(q, 0.38);
    for (const o of this.cars) hit = pushOut(q, 0.38, o) || hit;
    return hit;
  }
  private constrain() {
    const p = this.player, from = this.lastGood;
    if (Math.hypot(p.x - from.x, p.z - from.z) > 3) { from.x = p.x; from.z = p.z; return; }
    const wantX = p.x - from.x, wantZ = p.z - from.z;
    const attempt = (dx: number, dz: number) => {
      const q = { x: from.x + dx, z: from.z + dz };
      for (let i = 0; i < 3 && this.touching(q); i++);
      if (!this.terrain.canStep(from.x, from.z, q.x, q.z)) return false;
      p.x = q.x; p.z = q.z;
      return true;
    };
    let ok = attempt(wantX, wantZ);
    // Slide along a parapet, a bank or the water's edge rather than sticking to it.
    for (const a of [0.45, -0.45, 0.95, -0.95, 1.35, -1.35]) { if (ok) break; const c = Math.cos(a), s = Math.sin(a); ok = attempt((wantX * c - wantZ * s) * c, (wantX * s + wantZ * c) * c); }
    if (!ok) { p.x = from.x; p.z = from.z; }
    from.x = p.x; from.z = p.z;
  }

  advance(dt: number) {
    const { player: p, stage, input, car } = this;
    this.time += dt;
    if (!this.clockFixed) this.save.clock = (this.save.clock + dt / ECON.day.length) % 1;
    input.update();
    this.cars = this.traffic.boxes(p.x, p.z, 12); if (!p.carSeat) this.cars.push(car.box);
    input.showReverse(!!p.carSeat || p.bikeSelected);
    const oldX = p.x, oldZ = p.z;
    if (p.carSeat) {
      car.drive(dt, input, stage.yaw, stage.behind, stage.manualLook, this.traffic.boxes(car.x, car.z, 14));
      car.seat(p); this.lastGood.x = p.x; this.lastGood.z = p.z;
    } else {
      const riding = p.bikeSelected, was = input.walkingWithKeys;
      input.bikeSteering = riding && stage.behind && input.keyboardTravel;
      input.walkingWithKeys = input.keyboardTravel && !riding;
      if (was && !input.keyboardTravel && !input.x && !input.y && !riding) p.vx = p.vz = 0;
      const before = p.y - this.step;
      p.move(dt, input, 0, [], stage.yaw, [], riding, 1);
      const y = this.terrain.ground(p.x, p.z), moved = Math.hypot(p.x - oldX, p.z - oldZ), rise = y - before;
      // A kerb or a step is taken with the legs: the body eases over it instead of jumping.
      if (Math.abs(rise) > 0.06 + 0.35 * moved) this.step -= rise;
      this.step = THREE.MathUtils.clamp(this.step * Math.exp(-dt * 14), -0.5, 0.5);
      p.y = y + this.step;
      if (!moved && this.touching({ x: p.x, z: p.z })) this.constrain();
      car.braking = false;
    }
    this.people[0].x = p.x; this.people[0].z = p.z; this.people[0].r = p.carSeat ? 0 : 0.42;
    this.traffic.update(dt, p.carSeat ? [] : this.people, [car.box], p.x, p.z, this.time);
    this.saveAt -= dt; if (this.saveAt < 0) { this.saveAt = 5; this.persist(); }
  }

  // ---- drawing -----------------------------------------------------------------------------------
  draw(dt: number, frameMs: number) {
    const { stage, player: p, chars } = this, wet = this.weather === 'rain' || this.weather === 'drizzle' || this.weather === 'squall';
    stage.setWeather(this.weather, dt); stage.setPower(true, dt); stage.setTime(this.save.clock);
    waterWeather(this.time, stage.scene, wet);
    setNight(stage.night, stage.haloScale);
    setWet(stage.roadWetness.value);
    const lantern = this.scenery.group.getObjectByName('lanterns'); if (lantern) lantern.visible = stage.night > 0.25;
    if (stage.chase) stage.followBehind(p, dt, this.scenery.solids.walls(p.x, p.z, 13), undefined as never);
    else stage.follow(p.x, p.z, dt, p.y);
    stage.camera.updateMatrixWorld();
    sight.eye.value.copy(stage.camera.position); sight.who.value.set(p.x, p.y + 1, p.z); sight.radius.value = stage.chase ? 0.75 : 2.7;
    this.scenery.flock.update(stage.camera, p.x, p.z);
    this.scenery.clutter.update(p.x, p.z, this.scenery.flock.detail);
    this.car.signals();
    beginBicycleLights();
    chars.begin(stage.camera);
    p.draw(chars, dt);
    this.folk.draw(chars, this.time, p.x, p.z, stage.night, wet);
    chars.end();
    const advice = this.guide.update(dt, p.x, p.z, !!p.carSeat, p.carSeat ? 1.6 : 0, this.time);
    this.refresh(advice);
    stage.render(frameMs, dt);
  }
  private refresh(a: Advice | undefined) {
    const now = performance.now();
    if (a?.turn === 'there') { this.say(a.text, 4); this.banner.hidden = true; }
    if (now > this.toastUntil) this.toast.classList.remove('on');
    if (now < this.uiAt) return;
    this.uiAt = now + 160;
    const p = this.player, road = this.net.nearest(p.x, p.z, false);
    let area = DISTRICTS[0], best = Infinity;
    for (const d of DISTRICTS) { const q = Math.hypot(d.x - p.x, d.z - p.z) / d.r; if (q < best) { best = q; area = d; } }
    const h = Math.floor(this.save.clock * 24), m = Math.floor(this.save.clock * 1440 / 10) * 10 % 60, clock = `${(h + 11) % 12 + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
    const set = (e: HTMLElement, t: string) => { if (e.textContent !== t) e.textContent = t; };
    set(this.name, best < 1.7 ? area.name : 'The Valley'); set(this.where, `${clock}${road ? ' · ' + road.edge.name : ''}`);
    this.bikeButton.setAttribute('aria-pressed', String(p.bikeSelected)); this.bikeButton.hidden = !!p.carSeat;
    set(this.bikeButton.querySelector('span')!, p.bikeSelected ? 'Walk' : 'Cycle');
    set(this.carButton.querySelector('span')!, p.carSeat ? 'Get out' : this.nearCar ? 'Drive' : 'Bring my car');
    this.carButton.classList.toggle('vl-drive', !p.carSeat && this.nearCar);
    if (a && a.turn !== 'there') {
      this.banner.hidden = false; set(this.bannerText, a.text);
      const metres = (v: number) => v < 100 ? `${Math.max(5, Math.round(v / 5) * 5)} m` : `${Math.round(v / 10) * 10} m`;
      set(this.bannerFar, a.left ? `${a.turn === 'on' && a.far === a.left ? '' : `in ${metres(a.far)} · `}${metres(a.left)} to go` : '');
      if (this.shown !== a.turn) { this.shown = a.turn; this.bannerIcon.innerHTML = ICONS[a.turn]; }
    } else if (!this.guide.goal) this.banner.hidden = true;
  }

  // ---- loop --------------------------------------------------------------------------------------
  private intervals = new Float64Array(8).fill(1 / 60); private slot = 0;
  start() {
    this.draw(1 / 60, 16);
    this.last = performance.now();
    const frame = (now: number) => {
      const ms = Math.max(0, now - this.last); this.last = now;
      let total = 0; for (const v of this.intervals) total += v;
      const sample = Math.min(0.1, total / 8 * 2.5, ms / 1000);
      total += sample - this.intervals[this.slot]; this.intervals[this.slot] = sample; this.slot = (this.slot + 1) % 8;
      const real = Math.max(0.004, total / 8), elapsed = real * this.timeScale;
      if (!this.map.open) { const n = Math.max(1, Math.ceil(elapsed * 30 - 1e-6)); for (let i = 0; i < n; i++) this.advance(elapsed / n); this.draw(real, ms); }
      this.frames.count++; this.frames.ms += ms;
      this.frameId = requestAnimationFrame(frame);
    };
    this.frameId = requestAnimationFrame(frame);
  }
  stop() { cancelAnimationFrame(this.frameId); }
}

// A room in the new city: up to six friends in the same streets. The host's game runs the shops and
// everyone sees them; each player walks, cycles, drives and rides by themselves. The room server is the
// one Maple Street uses, and a room belongs to the city it was opened in.

import { mindOf, type Feeling } from '../gfx/mood';
import { portraitUrl } from '../online/looks';
import type { Groundwork } from './groundwork';
import * as THREE from 'three';
import { crafted, finished, unfurnished } from '../gfx/builder';
import { COACH_SEATS, HOUSE_SEATS, restById, type RestSpot } from '../config/rest';
import { bus, type SaveData } from '../core/state';
import type { ItemKind } from '../config/types';
import { heldAt, type CharacterRenderer, type Look, TRAY_TABLE_Y } from '../gfx/characters';
import { LOAD_SECONDS, pickupMesh, showPickup } from '../gfx/furniture-pickup';
import { CarryStack, layOf, type ItemPool } from '../gfx/items';
import type { Bubbles } from '../gfx/labels';
import { styleFor, styleMesh } from '../gfx/car-styles';
import { rollingOf } from './rolling';
import { ownKind } from './traffic';
import { CAR_COLORS, carMesh, scooterMesh, truckMesh, vanMesh } from '../gfx/models';
import { setCarSignals, vehicleLamps } from '../gfx/night';
import type { Input } from '../core/input';
import type { Stage } from '../gfx/stage';
import { avatarLook, cast, OUTFITS } from '../online/avatar';
import { type Entry, resumeRoom, returnToLobby } from '../online/lobby';
import { ReactionPicker } from '../online/reaction-picker';
import { canReply, FRIEND_REACH, friendDistance, isReaction, type Reaction, REACTION_MS, REACTIONS } from '../online/reactions';
import { Voice } from './voice';
import { Chat, mute, mutes, type Said, sayText } from './chat-box';
import { food, syncCarry } from '../online/room';
import { SESSION_MOVED, SESSION_TIMEOUT_MS } from '../online/session';
import type { CashPickup, Member, PlayerState, Position, Room, SceneCharacter, StreetScene, ValleyState } from '../online/types';
import { angleLerp, type Player } from '../world/actors';
import { available, Together } from '../world/together';
import { Boarding } from './boarding';
import { DRIVE_KINDS, type DriveKind } from './vehicles';
import { PlayerCar } from './driving';
import type { Friend } from './friends';
import type { Lot } from './lots';
import { SPAWN } from './plan';
import type { Shops } from './shops';
import { Valley } from './valley';

const POSE_EVERY = 85, SCENE_EVERY = 150, SAVE_EVERY = 1500, PING_EVERY = 8000;
/** A glance at another app is forgiven for this long before the seat in the room is given up. */
const PATIENCE = 8000;
/** Friends' cars further off than this are not drawn. */
const CAR_SEEN = 190;
const ABOARD: Record<string, string> = { bus: 'on the bus', taxi: 'in a taxi', train: 'on the train', plane: 'away by air' };
export const layer = () => document.getElementById('float-layer')!;
const point = new THREE.Vector3();

/** What a reaction puts on the face of whoever sent it. */
const FELT: Record<Reaction, Feeling> = { wave: 'happiness', like: 'confidence', heart: 'happiness', laugh: 'excitement', wow: 'surprise', cheer: 'excitement', hug: 'happiness', hands: 'happiness' };
export interface Mate {
  info: Member; actor: Player; friend?: Friend; cars: PlayerCar[]; target: Position; left: number; pace: number;
  tag: HTMLElement; bubble: HTMLElement; said: HTMLElement; hush?: number; /** Until when their lips move for what they wrote. */ words?: number; /** When the last pose came. */ aimed?: number; /** The walk between two messages, and how fast they follow it. */ glide?: Glide; reply?: HTMLButtonElement; reaction?: Reaction; timer?: number;
  /** Getting in or out of one of their cars. */ boarding?: Boarding;
}
interface Glide { x: number; z: number; rot: number; ax: number; az: number; ar: number; vx: number; vz: number; vr: number }
interface Pass { from: number; to: number }

/** The new city, joined to a room. */
export function openRoom(work: Groundwork, entry: Entry, host: HTMLElement, ui: HTMLElement, params: URLSearchParams, floats: HTMLElement) {
  const room = new ValleyRoom(entry), valley = new Valley(work, host, ui, params, floats, room);
  room.attach(valley);
  return valley;
}

export class ValleyRoom implements Room {
  readonly host: boolean; code: string; myNumber: number;
  /** The city people explore together, where nobody runs a business. */
  readonly city: boolean = false;
  /** How far this device's clock is behind the server's, in milliseconds. */
  skew = 0;
  /** How many the room holds, and how often a friend's place is told, in milliseconds. */
  size = 6; protected every = POSE_EVERY;
  protected chat!: Chat;
  /** Talking aloud, among friends who share a code. */
  voice?: Voice;
  friends: Player[] = [];
  /** The friend whose car this player is sitting in. */
  riding?: number;
  protected valley!: Valley; protected shops!: Shops;
  protected mates = new Map<number, Mate>();
  protected live = true; protected leaving = false; protected away = 0;
  protected nextPose = 0; protected lastPose = ''; protected nextScene = 0; protected nextSave = 0; protected heartbeat = 0; protected heard = performance.now();
  protected lastState = '';
  protected pickups: CashPickup[] = []; protected nextPickup = 0; protected pass?: Pass;
  protected gestures: Together[] = []; protected pairs = new Map<HTMLElement, [number, number]>(); protected picker?: ReactionPicker;
  protected scene?: StreetScene; protected sceneAt = 0; protected blend = 0;
  protected looks = new WeakMap<Look, number>(); protected nextLook = 1;
  protected shown = new Map<number, SceneCharacter>(); protected held = new Map<number, CarryStack>(); protected wheels = new Map<number, THREE.Mesh>();
  protected panel!: HTMLDialogElement; protected roster!: HTMLUListElement; protected status!: HTMLElement; protected chip!: HTMLButtonElement;

  constructor(protected entry: Entry) { this.host = entry.welcome.host || entry.welcome.map === 'meet'; this.code = entry.code; this.myNumber = entry.welcome.number; }

  // ---- what the player keeps ---------------------------------------------------------------------
  /** The shops as the room last saved them, or nothing for a new room. */
  get world() { return this.entry.welcome.world; }
  /** This browser's own notes about the room: where the car is, the camera and the sound. The game played alone is never touched. */
  /** Where they are kept. The shared city has a drawer of its own. */
  static keep = 'empire-valley-room';
  static notes(): Record<string, any> { try { const raw = JSON.parse(localStorage.getItem(ValleyRoom.keep) ?? 'null'); return raw?.v === 1 ? raw : {}; } catch { return {}; } }
  static note(more: Record<string, unknown>) { try { localStorage.setItem(ValleyRoom.keep, JSON.stringify({ ...ValleyRoom.notes(), v: 1, at: Date.now(), ...more })); } catch { /* storage may be full or blocked */ } }
  /** Where this player comes in: where the room last saw them, or beside the others at the start. */
  get entrance(): { x: number; z: number; rot: number } {
    const mine = this.entry.welcome.players.find(m => m.number === this.myNumber), at = mine?.pose ?? mine?.state?.pose, i = (this.myNumber - 1) % 6;
    return at ? { x: at.x, z: at.z, rot: at.rot } : { x: SPAWN.x + i % 3 * 1.1, z: SPAWN.z + Math.floor(i / 3) * 1.1, rot: SPAWN.rot };
  }
  get paint() { return CAR_COLORS[(this.myNumber + 2) % CAR_COLORS.length]; }

  // ---- joining -----------------------------------------------------------------------------------
  attach(valley: Valley) {
    this.valley = valley; const shops = this.shops = valley.shops, { input, stage, player } = valley, self = this;
    this.mount();
    if (this.host && !this.city) shops.flights.onHandover = (item, from, hand, to) => { if (this.friends.length) this.send({ type: 'handover', item, from: from.toArray(), hand: hand.toArray(), to: to.toArray() }); };
    for (const m of this.entry.welcome.players) this.add(m);
    const mine = this.mates.get(this.myNumber)!;
    this.picker = new ReactionPicker({ player, stage, input, get room() { return self; } }, mine.tag.firstElementChild as HTMLButtonElement, id => this.react(id));
    this.listen();
    document.addEventListener('visibilitychange', () => {
      clearTimeout(this.away);
      if (document.hidden) { this.shops.persist(); this.away = window.setTimeout(() => this.stepOut('Away'), PATIENCE); }
      else if (!this.live && !this.leaving) this.comeBack();
    });
    addEventListener('pagehide', () => { this.stepOut('Away'); this.leaving = true; });
    addEventListener('pageshow', e => { if (e.persisted) resumeRoom(this.seat); });
    if (this.host) shops.persist(); else this.sendPose(true);
    this.sendState(); this.voice?.again();
  }
  protected listen() {
    const { socket } = this.entry;
    socket.onmessage = e => { this.heard = performance.now(); this.receive(JSON.parse(e.data)); };
    socket.onclose = e => { if (socket === this.entry.socket) this.closed(e.code); };
  }
  /** What the page remembers to come back to. */
  protected get seat() { return this.code; }
  /** The connection was let go: take the place in the room again. */
  protected comeBack() { resumeRoom(this.code); }
  protected stepOut(why: string) {
    if (!this.live || this.leaving) return;
    this.shops.persist(); this.send({ type: 'depart', pose: this.pose() }); this.live = false; this.entry.socket.close(1000, why);
  }
  protected closed(code: number) {
    if (this.leaving) return;
    const was = this.live; this.live = false;
    if (code === SESSION_MOVED) { this.leaving = true; returnToLobby(this.code, 'valley'); return; }
    this.status.textContent = 'Reconnecting…'; this.status.hidden = false; this.list();
    if (was && !document.hidden) setTimeout(() => resumeRoom(this.code), 700);
  }
  protected receive(m: any) {
    const mate = this.mates.get(m.number), { shops } = this;
    switch (m.type) {
      case 'joined': this.add(m.member); this.sendPose(true); if (this.host) shops.persist(); break;
      case 'left': if (this.host) shops.persist(); this.drop(m.number); break;
      case 'pose': if (mate) { this.aim(mate, m.pose); mate.actor.waterPose = m.water; mate.info.braking = m.braking; if (m.final) Object.assign(mate.actor, m.pose); } break;
      case 'valley': if (mate) this.tell(mate, m.state); break;
      case 'character': if (mate && cast[m.slot]) mate.actor.look = { ...cast[m.slot].look }; break;
      case 'reaction': if (isReaction(m.id)) this.showReaction(m.number, m.id); break;
      case 'reactionPair': this.showPair(m.first, m.second, m.id); break;
      case 'passFood': if (this.host && !this.transfer(m.from, m.to, m.product, m.count)) this.send({ type: 'passMissed', to: m.from }); break;
      case 'passMissed': bus.emit('toast', { text: 'Food pass missed. Try again nearby.', kind: 'blue' }); break;
      case 'handover': if (!this.host) shops.flights.handover(m.item, new THREE.Vector3(...m.from), new THREE.Vector3(...m.hand), new THREE.Vector3(...m.to), null); break;
      case 'cash': if (!this.host) this.paid(m); break;
      case 'save': if (!this.host) this.adopt(m); break;
      case 'scene': if (!this.host) this.see(m.scene); break;
      case 'action': if (this.host) { this.perform(m.action, m.id, m.scope); shops.persist(); } break;
      case 'said': this.heardSay(m); break;
      case 'voice': if (mate) { mate.info.voice = m.on ? { mic: !!m.mic } : undefined; this.voice?.heard(m.number, !!m.on, !!m.fresh); this.list(); } break;
      case 'voiceOn': case 'voiceOff': case 'signal': this.voice?.receive(m); break;
      case 'renamed':
        if (!mate) break;
        mate.info.profile = { ...mate.info.profile, name: m.name };
        if (mate.friend) { mate.friend.name = m.name; mate.friend.tag.querySelector('bdi')!.textContent = m.name; }
        this.list(); break;
      case 'hushed': bus.emit('toast', { text: 'Several people reported you, so your chat is off for a while.', kind: 'red' }); this.chat.refused('hushed'); break;
      case 'reported': {
        // The answer belongs where the question was asked: in the list of people while it is open.
        const text = 'Thank you. The report has been sent.', list = document.querySelector<HTMLDialogElement>('.room-details[open]'), under = list?.querySelector('h2');
        if (!list || !under) { bus.emit('toast', { text, kind: 'blue' }); break; }
        list.querySelector('.report-note')?.remove(); const note = document.createElement('p'); note.className = 'report-note'; note.setAttribute('role', 'status'); note.textContent = text; under.after(note);
        list.addEventListener('close', () => note.remove(), { once: true }); break;
      }
      case 'unsaid': this.chat.refused(m.why); break;
      case 'saved': this.saved(); break;
      case 'saveError': this.status.textContent = 'Room save failed'; this.status.hidden = false; this.panel.querySelector('.saved-note')!.textContent = 'The city could not be saved. Keep the room open and retry.'; break;
    }
  }
  get connected() { return this.live && this.entry.socket.readyState === WebSocket.OPEN; }
  protected send(message: object) { if (this.connected) this.entry.socket.send(JSON.stringify(message)); }

  // ---- who is here -------------------------------------------------------------------------------
  protected add(info: Member) {
    if (this.mates.has(info.number)) return;
    const { valley } = this, me = info.number === this.myNumber, name = this.city ? info.profile.name : info.profile.name.trim().split(/\s+/)[0], color = OUTFITS[info.profile.outfit].color;
    const friend = me ? undefined : valley.friends.add('room-' + info.number, name, color), actor = friend?.actor ?? valley.player;
    actor.look = info.character !== undefined && cast[info.character] ? { ...cast[info.character].look } : avatarLook(info.profile);
    const i = (info.number - 1) % 6, target: Position = info.pose ?? info.state?.pose ?? { x: SPAWN.x + i % 3 * 1.1, y: valley.terrain.ground(SPAWN.x, SPAWN.z), z: SPAWN.z + Math.floor(i / 3) * 1.1, rot: SPAWN.rot, stride: 0 };
    if (!me) { Object.assign(actor, target); actor.waterPose = info.water; }
    if (info.state) syncCarry(actor, info.state.carry);
    const tag = document.createElement('div'), bubble = document.createElement('span'), said = document.createElement('span'); tag.className = 'player-tag'; tag.hidden = true;
    if (me) { const label = document.createElement('button'); label.type = 'button'; label.className = 'player-name self-name'; label.style.setProperty('--accent', color); label.setAttribute('aria-label', 'Choose a reaction'); tag.append(label); }
    bubble.className = 'player-reaction'; bubble.setAttribute('role', 'img'); bubble.hidden = true; said.className = 'player-said'; said.hidden = true; tag.append(said, bubble);
    const mate: Mate = { info, actor, friend, cars: [], target, left: 0, pace: 0, tag, bubble, said };
    if (!me) {
      const reply = mate.reply = document.createElement('button'); reply.type = 'button'; reply.className = 'reaction-reply'; reply.hidden = true;
      reply.onclick = () => { if (canReply(mate.reaction) && friendDistance(valley.player, actor) <= FRIEND_REACH) this.react(mate.reaction, info.number); };
      tag.append(reply);
    }
    layer().append(tag);
    this.mates.set(info.number, mate);
    if (info.valley && !me) this.tell(mate, info.valley);
    if (info.reaction && isReaction(info.reaction.id)) { this.showReaction(info.number, info.reaction.id, info.reaction.remaining); if (info.reaction.paired) mate.reaction = undefined; }
    this.list();
  }
  protected drop(number: number) {
    const m = this.mates.get(number); if (!m) return;
    if (this.riding === number) this.alight();
    m.actor.stack.clear(); clearTimeout(m.timer); clearTimeout(m.hush); m.tag.remove(); for (const c of m.cars) c.mesh.removeFromParent();
    if (m.friend) this.valley.friends.remove(m.friend.id);
    this.mates.delete(number); this.voice?.gone(number); this.list();
  }
  protected others() { return [...this.mates.values()].filter(m => m.info.number !== this.myNumber); }
  /** Friends' cars, for everybody to walk round and the traffic to mind. */
  get cars() { return this.others().flatMap(m => m.cars); }
  /** Friends out on their own two feet or on a bicycle. */
  get afoot() { return this.friends.filter(a => !a.carSeat && !a.aboard && !a.shopExit); }
  /** Whether a friend has this seat. */
  sits(x: number, z: number) { return this.friends.some(a => (a.restSpot || a.sitting) && Math.hypot(a.x - x, a.z - z) < 0.6); }

  /** Where a friend is heading, as they last said. */
  protected aim(m: Mate, to: Position) {
    // Messages seldom come on the dot: walk for as long as the last one took to arrive.
    const now = performance.now(), gap = this.city ? Math.min(260, Math.max(this.every, now - (m.aimed ?? now))) / 1000 : this.every / 1000; m.aimed = now;
    m.pace = m.pace * 0.5 + Math.hypot(to.x - m.target.x, to.z - m.target.z) / gap * 0.5;
    m.target = to; m.left = gap;
  }
  /** How high the seat a friend is on is: they only send which it is and where. */
  private seatOf(rest: string, kind: string, x: number, z: number): { seat?: number; recline?: boolean } {
    if (rest === 'bus' || rest === 'train') return { seat: COACH_SEATS[rest] };
    if (rest !== 'park') return { seat: HOUSE_SEATS[kind] };
    const s = this.valley.seats.at(x, z); return { seat: s?.seat, recline: s?.recline };
  }
  /** What a friend is driving, riding in or sitting on. */
  protected tell(m: Mate, s: ValleyState) {
    const { valley } = this, a = m.actor, given = s.cars ?? [];
    if (s.driver === this.myNumber && m.info.valley?.driver !== s.driver && valley.player.cycling) valley.say(`${m.friend?.name ?? 'A friend'} is on the back`);
    m.info.valley = s;
    while (m.cars.length > given.length) m.cars.pop()!.mesh.removeFromParent();
    given.forEach((c, i) => {
      let car = m.cars[i]; const kind = c.kind && DRIVE_KINDS.includes(c.kind as DriveKind) ? c.kind as DriveKind : 'car';
      if (car && (car.kind !== kind || car.paint !== c.paint)) { if (m.boarding?.car === car) m.boarding = undefined; car.mesh.removeFromParent(); car = undefined!; }
      if (!car) { car = m.cars[i] = new PlayerCar(valley.net, valley.terrain, valley.scenery.solids, c.paint, kind); valley.stage.scene.add(car.mesh); if (c.driving) car.put(m.target.x, m.target.z, m.target.rot, m.target.y); }
      // On their way in or out of it, everyone else sees the door go too.
      if (c.door && !m.boarding && Math.hypot(a.x - c.x, a.z - c.z) < 9) { const out = car.driving; if (!out) car.put(c.x, c.z, c.rot, c.y); a.cycling = false; m.boarding = new Boarding(a, car, c.door > 0 ? 1 : -1, out, (x, z) => valley.terrain.ground(x, z)); }
      else if (!c.door && m.boarding?.car === car) { m.boarding.finish(); m.boarding = undefined; }
      car.driving = c.driving; car.braking = false; if (!c.driving) car.put(c.x, c.z, c.rot, c.y);
    });
    a.aboard = !!s.aboard || undefined as any;
    if (m.friend) m.friend.note = s.aboard ? ABOARD[s.aboard] ?? 'away' : undefined;
    const up = s.rest === 'upstairs', seat = !up && s.rest && s.place ? s : undefined, t = m.target;
    if (a.restSpot && a.restSpot.id !== seat?.rest) a.restAt(undefined);
    if (seat && !a.restSpot) a.restAt({ id: seat.rest, group: seat.rest, kind: restById(seat.rest!)?.kind ?? seat.place, label: '', x: t.x, y: t.y, z: t.z, rot: t.rot, exitX: t.x, exitZ: t.z, ...this.seatOf(seat.rest!, seat.place!, t.x, t.z) } as unknown as RestSpot);
    a.shopExit = up ? { x: t.x, y: t.y, z: t.z, rot: t.rot, stride: 0 } : undefined;
    if (!seat) { a.sitting = up && s.place === 'sit'; a.seatHigh = a.sitting ? valley.shops.seatAt(t.x, t.z) ?? 0.47 : undefined; }
    if (!s.driver) a.passenger = false;
    if (!given.some(c => c.driving) && !s.driver) { a.carSeat = undefined; a.seatIndex = 0; a.seatPitch = undefined; a.seatSlope = 0; }
  }
  /** The car somebody is at the wheel of. */
  protected carOf(number: number) { return number === this.myNumber ? this.valley.atWheel : this.mates.get(number)?.cars.find(c => c.driving); }

  /** The car this player is a passenger in. */
  get carriage() { return this.riding ? this.carOf(this.riding) : undefined; }

  // ---- riding along ------------------------------------------------------------------------------
  /** Somebody who is on a bicycle, with room on the rack behind them. */
  protected cyclist(number: number) { const a = number === this.myNumber ? this.valley.player : this.mates.get(number)?.actor; return a?.cycling && !a.passenger ? a : undefined; }
  /** Whether the ride being taken is on the back of a bicycle. */
  get pillion() { return !!this.riding && !this.carOf(this.riding); }
  /** A friend who has stopped beside this player with room in the car, or on the back of the bicycle. */
  offer() {
    const p = this.valley.player; if (p.unavailable || p.bikeSelected) return undefined;
    return this.others().find(m => { const c = this.carOf(m.info.number) ?? this.cyclist(m.info.number); return c && !m.info.valley?.aboard && m.pace < 1.5 && Math.hypot(c.x - p.x, c.z - p.z) < 3.6 && !this.others().some(o => o.info.valley?.driver === m.info.number); });
  }
  board() {
    const m = this.offer(), p = this.valley.player; if (!m) return false;
    this.riding = m.info.number; p.vx = p.vz = 0; p.bikeSelected = p.cycling = false;
    if (this.carOf(this.riding)) { p.carSeat = 'guest'; p.seatIndex = 1; p.seatForward = 0; } else p.passenger = true;
    this.valley.say(`Riding with ${m.friend!.name}`); this.sendState(); return true;
  }
  /** Get out at the side of the car. False while it is moving. */
  alight(ask = false) {
    const m = this.mates.get(this.riding ?? -1), c = this.riding && this.carOf(this.riding), p = this.valley.player, beside = p.passenger && this.exit();
    if (ask && (c || p.passenger) && (m?.pace ?? 0) > 2.2) { this.valley.say(c ? 'Wait until the car slows down' : 'Wait until the bicycle slows down'); return false; }
    if (p.passenger) { p.passenger = false; p.bank = 0; if (m) m.actor.rearOccupied = false; if (beside) { p.x = beside.x; p.z = beside.z; } }
    this.riding = undefined; p.seatIndex = 0;
    if (c) this.valley.leaveCar(c); else { p.carSeat = undefined; p.seatPitch = undefined; p.seatSlope = 0; }
    this.valley.settle(); this.sendState(); return true;
  }
  /** Where a passenger would be put down if the game were closed now. */
  exit() {
    const c = this.riding && this.carOf(this.riding), r = this.riding && !c && this.mates.get(this.riding)?.actor;
    // Off the back of a bicycle on whichever side is clear.
    if (r) { const { scenery: { solids }, terrain } = this.valley, at = (u: number, v: number) => ({ x: r.x + Math.cos(r.rot) * u + Math.sin(r.rot) * v, z: r.z - Math.sin(r.rot) * u + Math.cos(r.rot) * v }); const spots = [at(-0.95, -0.3), at(0.95, -0.3), at(0, -1.3)]; return spots.find(q => !solids.push({ ...q }, 0.38) && Math.abs(terrain.ground(q.x, q.z) - terrain.ground(r.x, r.z)) < 0.6 && terrain.depth(q.x, q.z) <= 0) ?? { x: r.x, z: r.z }; }
    return c ? { x: c.x - Math.cos(c.rot) * 1.6, z: c.z + Math.sin(c.rot) * 1.6 } : undefined;
  }
  /** On the rack behind a cyclist, leaning with them and tipping with the hill. */
  protected behind(p: Player, r: Player) {
    const big = r.look.scale, s = Math.sin(r.rot), c = Math.cos(r.rot), up = 0.71 * big - 0.56 * p.look.scale, side = -Math.sin(r.bank) * up, { pitch } = this.valley.terrain.cycle(r.x, r.z, r.rot), k = Math.cos(pitch), h = Math.sin(pitch), lift = Math.cos(r.bank) * up;
    const back = -0.48 * big * k - lift * h;
    r.rearOccupied = true; p.passenger = true; p.cycling = false; p.rot = r.rot; p.bank = r.bank; p.vx = p.vz = p.stride = 0;
    p.x = r.x + s * back + c * side; p.z = r.z + c * back - s * side; p.y = r.y + lift * k - 0.48 * big * h;
  }
  protected sit(p: Player, c: PlayerCar) { c.seat(p); p.carSeat = 'guest'; p.seatIndex = 1; }

  // ---- each step ---------------------------------------------------------------------------------
  advance(dt: number) {
    for (const m of this.others()) {
      const { actor: a, target: t } = m, far = Math.hypot(t.x - a.x, t.z - a.z), s = m.info.valley;
      if (s?.driver) continue;
      if (m.boarding) { m.left = 0; m.boarding.step(dt); if (!m.boarding.done) continue; if (m.boarding.out) m.boarding = undefined; else { m.boarding.car.seat(a); a.animate(dt, 0, 1); continue; } }
      const k = m.left <= dt || far > 6 ? 1 : dt / m.left, x = a.x, z = a.z, rot = a.rot;
      m.left = Math.max(0, m.left - dt);
      // Nothing is sent while somebody stands still.
      if (!m.left) m.pace *= Math.exp(-dt * 6);
      // Messages come in fits and starts. A point goes from one to the next, and the friend follows it with some weight.
      let g = m.glide; if (!g || k === 1 && far > 6 || Math.abs(g.ax - x) + Math.abs(g.az - z) > 1e-6 || g.ar !== rot) g = m.glide = { x, z, rot, ax: x, az: z, ar: rot, vx: 0, vz: 0, vr: 0 };
      g.x += (t.x - g.x) * k; g.z += (t.z - g.z) * k; g.rot = angleLerp(g.rot, t.rot, k); a.y += (t.y - a.y) * k;
      if (far > 6) { a.x = g.x; a.z = g.z; a.rot = g.rot; g.vx = g.vz = g.vr = 0; }
      else {
        const w = 16, e = Math.exp(-w * dt), qx = x - g.x, qz = z - g.z, qr = Math.atan2(Math.sin(rot - g.rot), Math.cos(rot - g.rot)), px = (g.vx + w * qx) * dt, pz = (g.vz + w * qz) * dt, pr = (g.vr + w * qr) * dt;
        a.x = g.x + (qx + px) * e; a.z = g.z + (qz + pz) * e; a.rot = g.rot + (qr + pr) * e;
        g.vx = (g.vx - w * px) * e; g.vz = (g.vz - w * pz) * e; g.vr = (g.vr - w * pr) * e;
      }
      g.ax = a.x; g.az = a.z; g.ar = a.rot; a.cycling = !!t.cycling;
      a.updateBrakeLight(dt, m.info.braking === true);
      const car = m.cars.find(c => c.driving), moved = Math.hypot(a.x - x, a.z - z);
      if (car) { car.carry(a.x, a.z, a.rot, dt, t.y); car.braking = m.info.braking === true; car.seat(a); }
      if (a.cycling && moved < 3) a.rollBicycle(dt, (a.x - x) * Math.sin(a.rot) + (a.z - z) * Math.cos(a.rot), a.rot - rot, t.stride > 0.08 ? 1 : 0);
      if (a.cycling || a.carSeat || a.restSpot) a.animate(dt, a.restSpot ? 0 : t.stride, 4); else a.animateTravel(dt, t.stride, moved);
    }
    this.valley.player.rearOccupied = false; for (const m of this.others()) m.actor.rearOccupied = false;
    const along = (a: Player, number: number) => {
      const c = this.carOf(number), r = c ? undefined : this.cyclist(number); if (!c && !r) return false;
      if (c) this.sit(a, c); else this.behind(a, r!);
      a.animate(dt, 0, 1); return true;
    };
    for (const m of this.others()) if (m.info.valley?.driver) along(m.actor, m.info.valley.driver);
    if (this.riding && !along(this.valley.player, this.riding)) this.alight();
    this.faces();
    this.gestures = this.gestures.filter(g => { if (this.connected && [g.a, g.b].every(a => a === this.valley.player || this.friends.includes(a))) return g.update(dt); g.clear(); return false; });
    const now = performance.now();
    if (now >= this.heartbeat) {
      this.heartbeat = now + PING_EVERY;
      if (now - this.heard > SESSION_TIMEOUT_MS) { this.entry.socket.close(4001, 'Reconnecting'); return; }
      this.send({ type: 'ping' });
    }
    if (now >= this.nextPose) { this.nextPose = now + POSE_EVERY; this.sendPose(false); this.sendState(); }
    if (this.host && now >= this.nextSave) { this.nextSave = now + SAVE_EVERY; this.shops.persist(); }
  }
  protected pose(): Position {
    const p = this.valley.player, at = this.valley.whereabouts, near = at === p;
    return { x: at.x, y: near ? p.y : this.valley.terrain.ground(at.x, at.z), z: at.z, rot: p.rot, stride: near ? p.stride : 0, cycling: p.cycling || undefined };
  }
  protected sendPose(force: boolean) {
    const pose = this.pose(), { waterPose: water } = this.valley.player, car = this.valley.atWheel, braking = (car ? car.braking : pose.cycling && this.valley.player.braking) || undefined;
    const serial = [pose.x, pose.y, pose.z, pose.rot, pose.stride].map(v => v.toFixed(2)).join('/') + [pose.cycling, braking, water];
    if (!force && serial === this.lastPose) return;
    this.lastPose = serial; this.send({ type: 'pose', pose, braking, water });
  }
  protected carrying(): Partial<ValleyState> { return {}; }
  protected sendState() {
    const v = this.valley, p = v.player, trip = v.trip, cm = (n: number) => Math.round(n * 1000) / 1000, up = !!p.shopExit;
    const cars = v.owned.slice(0, 4).map(c => c === v.atWheel ? { paint: c.paint, kind: c.kind === 'car' ? undefined : c.kind, x: 0, y: 0, z: 0, rot: 0, driving: true } : { paint: c.paint, kind: c.kind === 'car' ? undefined : c.kind, door: v.boarding?.car === c ? v.boarding.side : undefined, x: cm(c.x), y: cm(c.y), z: cm(c.z), rot: cm(c.rot), driving: false });
    const state: ValleyState = { ...this.carrying(), cars, aboard: trip, driver: this.riding, rest: up ? 'upstairs' : p.restSpot?.id, place: up ? p.sitting ? 'sit' : 'walk' : p.restSpot?.kind }, serial = JSON.stringify(state);
    if (serial === this.lastState || !this.connected) return;
    this.lastState = serial; this.send({ type: 'valley', state });
  }

  // ---- the shops ---------------------------------------------------------------------------------
  /** The host saves the room; a guest only says where they are. */
  checkpoint(world: SaveData, restart = false) {
    if (!this.valley) return;
    if (!this.host) { this.sendPose(true); return; }
    this.sendPickups(); world.lastSeen = Date.now();
    this.send({ type: 'save', world, players: this.players(), restart, pass: this.pass }); this.pass = undefined;
  }
  protected players(): Record<string, PlayerState> {
    return Object.fromEntries([...this.mates].map(([n, m]) => [n, { pose: n === this.myNumber ? this.pose() : { ...m.target, cycling: m.target.cycling || undefined }, carry: m.actor.stack.items.map(i => [i.product, i.kind]) }])) as Record<string, PlayerState>;
  }
  protected carried(players: Record<string, PlayerState>) { for (const [n, p] of Object.entries(players)) { const m = this.mates.get(Number(n)); if (m) syncCarry(m.actor, p.carry); } }
  protected adopt(m: { world: SaveData; players: Record<string, PlayerState>; pass?: Pass }) {
    const origin = m.pass && this.passOrigin(m.pass.from);
    this.shops.applyRoomSave(m.world); this.carried(m.players);
    if (m.pass && origin) this.animatePass(m.pass, origin);
    this.saved();
  }
  collectedCash(player: Player, site: string, station: string, amount: number, remaining: number) {
    if (!this.host || !this.friends.length) return;
    for (const [number, m] of this.mates) if (m.actor === player) { this.pickups.push({ player: number, site, station, amount, remaining }); return; }
  }
  protected sendPickups() {
    if (!this.pickups.length) return;
    const { cash, lifetime } = this.shops.save;
    this.send({ type: 'cash', balance: cash, lifetime, pickups: this.pickups }); this.pickups.length = 0; this.nextPickup = performance.now() + 65;
  }
  protected paid(m: { balance: number; lifetime: number; pickups: CashPickup[] }) {
    const { shops } = this; shops.save.cash = m.balance; shops.save.lifetime = m.lifetime; let mine = 0;
    for (const c of m.pickups) { shops.site(c.site)?.showRoomPickup(c.station, c.remaining, this.mates.get(c.player)?.actor); if (c.player === this.myNumber) mine += c.amount; }
    if (mine) shops.cashFeedback(mine);
  }
  action(action: string, id: string, scope: string) {
    if (this.host || !['upgrade', 'train', 'claim', 'daily', 'weekly', 'contract', 'branch', 'regional', 'style', 'ipo'].includes(action)) return false;
    this.send({ type: 'action', action, id, scope }); return true;
  }
  protected perform(action: string, id: string, scope: string) {
    const g = this.shops, n = Number(id);
    switch (action) {
      case 'upgrade': g.buyUpgrade(scope, id); break; case 'train': g.trainStaff(scope, id); break;
      case 'claim': g.claimMission(n); break; case 'daily': g.claimDaily(n); break; case 'weekly': g.claimWeekly(n); break;
      case 'contract': g.signContract(id); break; case 'branch': g.openBranch(id); break; case 'regional': g.hireRegional(id); break;
      case 'style': g.setStyle(scope, n); break;
      case 'ipo': g.goPublic(); break;
    }
  }
  changeCharacter(slot: number) { this.send({ type: 'character', slot }); }

  // ---- food --------------------------------------------------------------------------------------
  /** Tapping a friend's name hands them what is carried, or shows the way to them. */
  meet(f: Friend) {
    const m = this.others().find(o => o.friend === f); if (!m) return;
    const from = this.valley.player, top = from.stack.items[from.stack.count - 1];
    if (!top) { this.valley.follow(f); return; }
    const wrong = this.problem(from, m.actor); if (wrong) { bus.emit('toast', { text: wrong, kind: 'blue' }); return; }
    if (this.host) this.transfer(this.myNumber, m.info.number, top.product, from.stack.count);
    else { this.sendPose(true); this.send({ type: 'passFood', to: m.info.number, product: top.product, count: from.stack.count }); }
  }
  protected problem(from: Player, to: Player) {
    const top = from.stack.items[from.stack.count - 1];
    if (friendDistance(from, to) > FRIEND_REACH) return 'Move closer to pass food.';
    if (!top || !food.has(top.kind)) return 'Carry food on top of your stack to pass it.';
    if (to.unavailable || to.stack.count >= to.capacity(this.shops.save.playerUp.playerCarry ?? 0)) return 'Their hands are full.';
  }
  protected passOrigin(number: number) {
    const a = this.mates.get(number)?.actor, top = a?.stack.items[a.stack.count - 1];
    return top ? new THREE.Vector3(top.x, top.y, top.z) : a?.stackBase(new THREE.Vector3());
  }
  protected animatePass(pass: Pass, origin: THREE.Vector3) {
    const a = this.mates.get(pass.from)?.actor, b = this.mates.get(pass.to)?.actor; if (!a || !b) return;
    a.reachToward(b.x, b.z); b.reachToward(a.x, a.z); b.stack.animatePass(origin);
  }
  protected transfer(from: number, to: number, product: string, count: number) {
    const a = this.mates.get(from)?.actor, b = this.mates.get(to)?.actor;
    if (!a || !b || a === b || this.problem(a, b) || a.stack.count !== count || a.stack.items[count - 1].product !== product) return false;
    const origin = new THREE.Vector3(), kind = a.stack.remove(product, origin)!;
    b.give(product, kind, origin); b.transferTimer = Math.max(b.transferTimer, 0.45);
    this.pass = { from, to }; this.animatePass(this.pass, origin); this.shops.persist(); return true;
  }

  // ---- reactions ---------------------------------------------------------------------------------
  protected react(id: Reaction, replyTo?: number) {
    const me = this.valley.player; if (!this.connected || !this.valley.input.enabled) return;
    if (id === 'hug' || id === 'hands') {
      if (!available(me) || !this.friends.some(f => available(f) && friendDistance(f, me) <= FRIEND_REACH)) { bus.emit('toast', { text: 'Stand near a friend with both hands free.', kind: 'blue' }); return; }
      if (!replyTo) bus.emit('toast', { text: 'Your friend can tap the emoji to join.', kind: 'blue' });
    }
    this.showReaction(this.myNumber, id); this.send({ type: 'reaction', id, pose: this.pose(), replyTo });
  }
  /** Something was said, by a friend or by this player. */
  protected heardSay(m: Said & { number: number }) {
    const mate = this.mates.get(m.number); if (!mate || this.muted(mate)) return;
    const mine = m.number === this.myNumber, text = sayText(m); if (!text) return;
    mate.said.textContent = text; mate.said.classList.toggle('big', m.emoji !== undefined); mate.said.hidden = false; clearTimeout(mate.hush);
    mate.words = performance.now() + Math.min(6000, 700 + text.length * 65);
    mate.hush = window.setTimeout(() => { mate.said.hidden = true; }, 4500 + text.length * 45);
    this.chat.add(mine ? 'You' : mate.info.profile.name, text, OUTFITS[mate.info.profile.outfit].color, mine);
  }
  /** People the player would rather not hear from. Kept on this device, and never told to anybody. */
  muted(m: Mate) { return !!m.info.tag && mutes().includes(m.info.tag); }
  /** Where a friend who holds this person's hand is taking them. */
  led(p: Player, dt: number) { for (const g of this.gestures) if (g.a === p || g.b === p) return g.leading(p, dt); return undefined; }
  protected part(...actors: Player[]) { this.gestures = this.gestures.filter(g => { if (!actors.includes(g.a) && !actors.includes(g.b)) return true; g.clear(); return false; }); }
  protected showReaction(number: number, id: Reaction, ms = REACTION_MS) {
    const m = this.mates.get(number); if (!m || this.muted(m)) return;
    this.part(m.actor); clearTimeout(m.timer); m.reaction = id;
    m.reply?.setAttribute('aria-label', `Answer ${m.info.profile.name}`);
    m.bubble.textContent = REACTIONS[id].emoji; m.bubble.setAttribute('aria-label', `${m.info.profile.name} · ${REACTIONS[id].label}`); m.bubble.hidden = false;
    m.timer = window.setTimeout(() => { m.bubble.hidden = true; m.reaction = undefined; if (m.reply) m.reply.hidden = true; }, ms);
  }
  protected showPair(first: number, second: number, id: 'wave' | 'heart' | 'hands' | 'hug') {
    const a = this.mates.get(first), b = this.mates.get(second); if (!a || !b || a === b) return;
    for (const m of [a, b]) if (m.reaction === id) { m.reaction = undefined; m.bubble.hidden = true; if (m.reply) m.reply.hidden = true; }
    if (id === 'hug' || id === 'hands') { this.part(a.actor, b.actor); this.gestures.push(new Together(a.actor, b.actor, id)); return; }
    const effect = document.createElement('span'), emoji = document.createElement('span');
    effect.className = 'paired-reaction'; effect.hidden = true; effect.setAttribute('role', 'img');
    effect.setAttribute('aria-label', `${a.info.profile.name} and ${b.info.profile.name}${id === 'heart' ? ' shared hearts' : ' waved back'}`);
    emoji.textContent = id === 'heart' ? '💕' : '👋👋'; effect.append(emoji); layer().append(effect);
    this.pairs.set(effect, [first, second]); setTimeout(() => { this.pairs.delete(effect); effect.remove(); }, 1600);
  }

  // ---- the picture -------------------------------------------------------------------------------
  /** Draw the people in the shops: the host's game moves them, and now and then sends everyone the scene. */
  drawShops(chars: CharacterRenderer, bubbles: Bubbles, dt: number, sites: () => void) {
    if (!this.host) { if (this.scene) { this.drawScene(chars, dt); for (const b of this.scene.bubbles) bubbles.draw(...b); } return; }
    const now = performance.now(), { shops } = this;
    if (this.pickups.length && now >= this.nextPickup) this.sendPickups();
    const send = this.mates.size > 1 && now >= this.nextScene && this.entry.socket.bufferedAmount < 100_000;
    if (send) { chars.recording = []; bubbles.recording = []; }
    sites();
    if (!send) return;
    this.nextScene = now + SCENE_EVERY;
    this.send({ type: 'scene', scene: {
      chars: chars.recording, bubbles: bubbles.recording,
      charIds: chars.recording!.map(c => { let id = this.looks.get(c[4]); if (id === undefined) this.looks.set(c[4], id = this.nextLook++); return id; }),
      kitchens: shops.sites.flatMap(s => s.workingKitchens()), screenClock: shops.save.clock, screenDay: shops.save.day,
      cars: shops.sites.flatMap(s => { const { place } = s.lot as Lot; return s.roomCars().map(c => ({ ...c, ...place.toWorld(c), rot: c.rot + place.turn })); }),
      players: this.players(), event: shops.event, powerSite: shops.powerSite?.def.id,
    } });
    chars.recording = null; bubbles.recording = null;
  }
  protected see(scene: StreetScene) {
    const now = performance.now(), { shops, valley } = this, items = valley.items as ItemPool;
    this.blend = Math.min(250, Math.max(75, now - this.sceneAt)) / 1000; this.sceneAt = now; this.scene = scene;
    const before = this.shown; this.shown = new Map();
    scene.charIds?.forEach((id, i) => {
      const [x, y, z, rot, look, pose] = scene.chars[i], was = before.get(id);
      if (was && Math.hypot(x - was[0], z - was[2]) < 4) { const { phase, stride, hop, reach } = was[5]; this.shown.set(id, [was[0], was[1], was[2], was[3], look, { ...pose, phase, stride, hop, reach }]); }
      else this.shown.set(id, [x, y, z, rot, look, { ...pose }]);
    });
    for (const [id, h] of this.held) if (!this.shown.get(id)?.[5].goods?.length) { h.match([], 0, 0, 0); this.held.delete(id); }
    const hot = new Set(scene.kitchens ?? []); for (const s of shops.sites) s.applyKitchenScene(hot);
    shops.site('carwash')?.applyWashScene(scene.cars); shops.site('petrol')?.applyPumpScene(scene.cars);
    const here = new Set(scene.cars.map(c => c.id));
    for (const [id, mesh] of this.wheels) if (!here.has(id)) { mesh.removeFromParent(); this.wheels.delete(id); }
    for (const c of scene.cars) if (!this.wheels.has(c.id)) {
      const style = c.kind === 'car' && !c.pickup ? styleFor(c.color) : undefined, mesh = finished(crafted('body', () => style ? unfurnished(() => styleMesh(style, c.color)) : c.pickup ? pickupMesh(c.color) : { truck: truckMesh, van: vanMesh, scooter: scooterMesh, car: carMesh }[c.kind](c.color)));
      mesh.add(vehicleLamps(c.pickup ? 'pickup' : style ?? c.kind, 0.025, mesh)); mesh.userData.vehicle = { kind: c.kind, color: c.color, pickup: c.pickup, style }; if (c.kind !== 'scooter') valley.traffic.fit(mesh, ownKind(mesh.userData.vehicle));
      mesh.position.set(c.x, valley.terrain.ground(c.x, c.z), c.z); mesh.rotation.y = c.rot;
      valley.stage.scene.add(mesh); shops.mind(mesh); this.wheels.set(c.id, mesh);
    }
    shops.event = scene.event || null; shops.powerSite = scene.powerSite ? shops.site(scene.powerSite) ?? null : null;
    this.carried(scene.players ?? {});
  }
  protected drawScene(chars: CharacterRenderer, dt: number) {
    const scene = this.scene!, { shops, valley } = this, items = valley.items as ItemPool, k = this.blend <= dt ? 1 : dt / this.blend;
    this.blend = Math.max(0, this.blend - dt);
    scene.chars.forEach((to, i) => {
      const id = scene.charIds![i], c = this.shown.get(id)!, pose = c[5];
      for (const axis of [0, 1, 2] as const) c[axis] += (to[axis] - c[axis]) * k;
      c[3] = angleLerp(c[3], to[3], k);
      pose.phase += (to[5].phase - pose.phase) * k; pose.stride += (to[5].stride - pose.stride) * k; pose.hop += (to[5].hop - pose.hop) * k;
      if (pose.reach || to[5].reach) pose.reach = (pose.reach ?? 0) + ((to[5].reach ?? 0) - (pose.reach ?? 0)) * k;
      const [x, y, z, rot, look] = c, goods = pose.goods, lay = layOf(pose); let load: CarryStack | undefined;
      if (goods?.length) { load = this.held.get(id); if (!load) this.held.set(id, load = new CarryStack(items)); load.match(goods, x, y + look.scale, z); }
      const main = (mindOf(look)?.seed ?? 0) > .88 ? 1 : -1, hands = load && (lay === 'hand' || lay === 'bags') ? load.hands : undefined;
      chars.draw(x, y, z, rot, look, pose, hands?.[main > 0 ? 0 : 1], hands?.[main > 0 ? 1 : 0]);
      if (pose.forklift) { const s = shops.site('warehouse'); if (s) { const { place } = s.lot as Lot, q = place.toLocal({ x, z }); s.drawRoomForklift(pose.forklift, pose.forkItem, pose.forkCount ?? 0, q.x, q.z, rot - place.turn, dt); } }
      if (!load) return;
      const table = pose.mealTray && pose.sitting, on = heldAt(pose), front = table ? 0.68 : look.scale * on.front, up = table ? TRAY_TABLE_Y : look.scale * on.up;
      const px = x + Math.sin(rot) * front, py = y + up, pz = z + Math.cos(rot) * front;
      if (lay === 'tray') load.hands[0].set(px, py, pz);
      load.update(dt, px, py, pz, rot, true, !!pose.groceryBasket, 0, lay);
    });
    for (const c of scene.cars) {
      const mesh = this.wheels.get(c.id)!, p = mesh.position, far = Math.hypot(c.x - p.x, c.z - p.z), f = far > 9 ? 1 : Math.min(k, 15 * dt / Math.max(far, 0.01));
      p.x += (c.x - p.x) * f; p.z += (c.z - p.z) * f; p.y = valley.terrain.ground(p.x, p.z); mesh.rotation.y = angleLerp(mesh.rotation.y, c.rot, f); { const r = rollingOf(mesh); r.follow(); if (c.kind !== 'scooter') valley.traffic.inside.ride(mesh, Math.hypot(p.x - valley.player.x, p.z - valley.player.z), r.aim, true); }
      if (c.pickup) showPickup(mesh, c.cargo ?? [], c.loading && { kind: c.loading.kind, progress: Math.min(1, c.loading.progress + Math.min(0.25, (performance.now() - this.sceneAt) / 1000) / LOAD_SECONDS) });
      if (c.kind === 'car') setCarSignals(mesh, !!c.indicator, c.brakes ?? 0);
    }
  }
  /** Reactions over people's heads, and friends' lamps. */
  draw(hush: boolean) {
    const { stage, player } = this.valley, w = stage.width, h = stage.height, onScreen = () => point.z > 0 && point.z < 1 && Math.abs(point.x) < 1 && Math.abs(point.y) < 1;
    for (const c of this.cars) { c.signals(); c.mesh.visible = Math.hypot(c.x - player.x, c.z - player.z) < CAR_SEEN + (c.mesh.visible ? 8 : 0); }
    for (const [n, m] of this.mates) {
      const a = m.actor, me = n === this.myNumber, head = a.waterPose || a.sitting || a.carSeat ? 1.6 : 2;
      point.set(a.together?.x ?? a.x, a.y + head, a.together?.z ?? a.z).project(stage.camera);
      // A friend at the player's elbow may be just out of the picture: what they are waiting to have answered still shows, on their side.
      const asks = !!m.reply && canReply(m.reaction) && friendDistance(player, a) <= FRIEND_REACH, seen = onScreen();
      m.tag.hidden = hush || !!a.aboard || !(seen || asks) || (!me && m.bubble.hidden && m.said.hidden); if (m.tag.hidden) continue;
      if (m.reply) m.reply.hidden = !asks;
      if (asks) { const back = point.z > 1 ? -1 : 1; point.x = Math.max(-0.6, Math.min(0.6, point.x * back)); point.y = seen ? Math.min(0.1, point.y) : 0; }
      const x = (point.x + 1) * w / 2, y = (1 - point.y) * h / 2 - (me ? 0 : 28);
      m.tag.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`; if (me) this.picker?.position(x, y);
    }
    for (const [effect, [first, second]] of this.pairs) {
      const a = this.mates.get(first)?.actor, b = this.mates.get(second)?.actor; if (!a || !b) { effect.hidden = true; continue; }
      point.set((a.x + b.x) / 2, (a.y + b.y) / 2 + 2.45, (a.z + b.z) / 2).project(stage.camera); effect.hidden = !onScreen();
      effect.style.transform = `translate(${(point.x + 1) * w / 2}px,${(1 - point.y) * h / 2}px) translate(-50%,-100%)`;
    }
  }

  // ---- room details ------------------------------------------------------------------------------
  protected mount() {
    const box = document.createElement('div'), chip = this.chip = document.createElement('button'), input: Input = this.valley.input;
    box.className = 'online-room'; chip.type = 'button'; chip.className = 'online-chip'; chip.textContent = this.code; chip.setAttribute('aria-label', `Room ${this.code}, open room details`); chip.setAttribute('aria-haspopup', 'dialog');
    this.roster = document.createElement('ul'); this.roster.className = 'online-roster'; this.roster.setAttribute('role', 'list'); this.roster.setAttribute('aria-label', 'Online players');
    this.status = document.createElement('span'); this.status.className = 'room-status'; this.status.setAttribute('role', 'status'); this.status.hidden = true;
    const row = document.createElement('div'), wave = document.createElement('button'); row.className = 'room-row';
    wave.type = 'button'; wave.className = 'room-wave'; wave.textContent = '👋'; wave.title = 'Wave to your friends'; wave.setAttribute('aria-label', 'Choose a reaction');
    wave.onpointerdown = e => e.stopPropagation(); wave.onclick = e => this.picker?.toggle(e.detail === 0);
    row.append(chip, wave); box.append(row, this.roster, this.status); document.querySelector('.vl-corner')!.prepend(box);
    this.chat = new Chat(this.entry.welcome.map !== 'meet' || !this.entry.welcome.open, m => { if (this.connected) this.send({ type: 'say', ...m }); else bus.emit('toast', { text: 'You are not connected just now.', kind: 'blue' }); return this.connected; });
    if (this.entry.welcome.map !== 'meet' || !this.entry.welcome.open) this.voice = this.talk();
    row.append(this.chat.button, ...(this.voice ? [this.voice.button] : [])); if (this.voice) box.append(this.voice.line); document.getElementById('ui')!.append(this.chat.panel, this.chat.feed);
    const panel = this.panel = document.createElement('dialog'); panel.className = 'room-details';
    panel.innerHTML = `<form method="dialog"><button aria-label="Close">✕</button></form><h2><span>Your room</span></h2>
      <p>Share this code to play together in the new city, or to reopen it.</p><div class="invite-code"><strong></strong><button type="button">Copy</button></div>
      <h3 id="room-players">${this.city ? 'People here' : 'Online players'} <small></small></h3><ul role="list" aria-labelledby="room-players"></ul>
      <p>Tap a friend's name to hand them the food you carry, or to be shown the way to them. Tap the hand beside the room code to wave, send a heart or ask for a hug. When a friend stops beside you in a car, press F or Ride along to get in.</p>
      <p class="saved-note" role="status">Saving the city…</p><button class="leave-room">Leave room</button>`;
    if (this.voice) {
      const part = document.createElement('div'); part.className = 'room-voice'; part.innerHTML = '<p></p><button type="button"></button>'; panel.querySelector('h3')!.before(part);
      part.querySelector('button')!.onclick = () => { if (this.voice!.on) this.voice!.leave(); else void this.voice!.press(); };
    }
    document.body.append(panel); panel.querySelector('strong')!.textContent = this.code;
    const copy = panel.querySelector<HTMLButtonElement>('.invite-code button')!;
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(this.code); copy.textContent = 'Copied'; }
      catch { const range = document.createRange(); range.selectNodeContents(panel.querySelector('strong')!); getSelection()?.removeAllRanges(); getSelection()?.addRange(range); }
    };
    panel.querySelector<HTMLButtonElement>('.leave-room')!.onclick = () => this.leave();
    chip.onclick = () => this.details();
    panel.onclose = () => { input.enabled = true; copy.textContent = 'Copy'; };
  }
  /** Who is here, and the code to share. */
  details() { const { input } = this.valley; input.release(); input.enabled = false; this.list(); this.panel.showModal(); }
  private talk() {
    const self = this, voice = new Voice({
      get me() { return self.myNumber; }, get connected() { return self.connected; }, send: m => this.send(m),
      talkers: () => this.others().flatMap(m => m.info.voice ? [[m.info.number, m.info.voice] as [number, { mic: boolean }]] : []),
      name: n => this.mates.get(n)?.info.profile.name ?? 'A friend', muted: n => { const m = this.mates.get(n); return !!m && this.muted(m); }, changed: () => this.voices(),
    });
    voice.onTalk = on => { const { audio } = this.shops; audio.talking = on; audio.applySettings(); };
    return voice;
  }
  /** Lips move for a voice or a written word, and whoever is standing near looks at the one who is speaking. */
  faces() {
    const { voice } = this, now = performance.now(); let speaker: Player | undefined;
    for (const [n, m] of this.mates) {
      const a = n === this.myNumber ? this.valley.player : m.actor, aloud = !!voice?.on && (n === this.myNumber ? voice.speaking : voice.state(n).speaking);
      a.talk = aloud || (m.words ?? 0) > now ? 0.9 : 0; if (a.talk) speaker = a;
      a.feeling = m.reaction && FELT[m.reaction] || undefined;
    }
    for (const [n, m] of this.mates) {
      const a = n === this.myNumber ? this.valley.player : m.actor, d = speaker && speaker !== a ? Math.hypot(speaker.x - a.x, speaker.z - a.z) : 99;
      a.listen = d < 7; a.lookAt = d < 7 && Math.cos(Math.atan2(speaker!.x - a.x, speaker!.z - a.z) - a.rot) > 0.1 ? { x: speaker!.x, y: speaker!.y + 1.35 * speaker!.look.scale, z: speaker!.z } : undefined;
    }
  }
  /** Whose microphone is on, and who is speaking, on every list and label. */
  protected voices() {
    const { voice } = this; if (!voice) return;
    for (const [n, m] of this.mates) {
      const mine = n === this.myNumber, mic = mine ? voice.on ? voice.mic : undefined : m.info.voice?.mic, speaking = mine ? voice.speaking : voice.on && voice.state(n).speaking, now = mic === undefined ? '' : speaking ? 'speaking' : mic ? 'open' : 'shut';
      for (const e of [m.friend?.tag, ...document.querySelectorAll<HTMLElement>(`[data-mate="${n}"]`)]) if (e && (e.dataset.voice ?? '') !== now) { if (now) e.dataset.voice = now; else delete e.dataset.voice; }
    }
    const part = this.panel?.querySelector('.room-voice'); if (!part) return;
    const count = this.others().filter(m => m.info.voice).length, button = part.querySelector('button')!, text = voice.on ? 'Everybody in the talk can hear you while your microphone is on. Nothing is recorded.' : count ? `${count} ${count === 1 ? 'friend is' : 'friends are'} talking now.` : 'Talk with your friends wherever you are in the city.';
    if (part.firstElementChild!.textContent !== text) part.firstElementChild!.textContent = text;
    const name = voice.on ? 'Leave the talk' : count ? 'Join the talk' : 'Start talking'; if (button.textContent !== name) button.textContent = name; button.classList.toggle('in', voice.on);
  }
  /** Out of the room and back to the start. */
  leave() {
    this.voice?.leave(); this.stepOut('Left room'); this.leaving = true; location.assign(location.pathname); }
  protected saved() { this.panel.querySelector('.saved-note')!.textContent = 'Progress saved to this room.'; if (this.live) this.status.hidden = true; }
  /** The words on the button that shows who is here. */
  protected label() { return this.code; }
  /** A name in the room details was tapped. */
  protected picked(m: Mate) { this.panel.close(); if (m.friend) this.valley.follow(m.friend); }
  protected hush(m: Mate, on: boolean) { if (m.info.tag) mute(m.info.tag, on); if (on) { m.said.hidden = true; m.bubble.hidden = true; } this.list(); }
  protected list() {
    this.friends = this.others().map(m => m.actor);
    const online = this.live ? [...this.mates.values()].sort((a, b) => a.info.number - b.info.number) : [];
    this.panel.querySelector('#room-players small')!.textContent = this.live ? `${online.length}/${this.size}` : '';
    this.chip.textContent = this.label();
    for (const list of [this.panel.querySelector('ul')!, this.roster]) list.replaceChildren(...online.map(m => {
      const { number, profile, tag } = m.info, row = document.createElement('li'), name = document.createElement('bdi'), mine = number === this.myNumber; row.style.setProperty('--accent', OUTFITS[profile.outfit].color);
      name.textContent = profile.name; row.dataset.mate = String(number);
      if (list !== this.roster) { const face = document.createElement('img'); face.src = portraitUrl(m.info.character ?? profile.character ?? Object.keys(OUTFITS).indexOf(profile.outfit) * 2 + (profile.gender === 'female' ? 1 : 0)); face.alt = ''; const round = document.createElement('i'); round.className = 'face'; round.append(face); row.append(round); }
      row.append(name); if (mine) row.append(' (you)');
      if (list === this.roster || mine) return row;
      const quiet = this.muted(m), go = document.createElement('button'); go.type = 'button'; go.className = 'roster-find'; go.textContent = 'Find'; go.setAttribute('aria-label', `Find ${profile.name}`); go.onclick = () => this.picked(m); row.append(go);
      if (tag) { const b = document.createElement('button'); b.type = 'button'; b.className = 'roster-mute'; b.textContent = quiet ? 'Muted' : 'Mute'; b.setAttribute('aria-pressed', String(quiet)); b.setAttribute('aria-label', `Mute ${profile.name}`); b.onclick = () => this.hush(m, !quiet); row.append(b); }
      // Asks once more before it is sent. The shared city has this on a person's card.
      if (tag && this.entry.welcome.map !== 'meet') { const b = document.createElement('button'); b.type = 'button'; b.className = 'roster-report'; b.textContent = 'Report'; b.setAttribute('aria-label', `Report ${profile.name}`); b.onclick = () => { if (!b.dataset.sure) { b.dataset.sure = 'yes'; b.textContent = 'Send report?'; b.setAttribute('aria-label', `Send a report about ${profile.name}`); return; } this.send({ type: 'report', number }); this.hush(m, true); }; row.append(b); }
      return row;
    }));
    this.voices();
  }
}

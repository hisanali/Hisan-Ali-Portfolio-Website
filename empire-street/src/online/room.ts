import {ridgeSlope} from '../config/ridge';
import { Together, available } from '../world/together';
import type { GlassAction } from '../config/glassworks';
import type { BoatAction } from '../config/boating';
import type { RailAction } from '../config/railway';
import type { PicnicAction } from '../config/picnic';
import { seatedInGarden } from '../world/garden-life';
import { onBeachSeat, restById, restExit, type RestSpot } from '../config/rest';
import type { CarAction } from './home-car';
import { LOAD_SECONDS, pickupMesh, showPickup } from '../gfx/furniture-pickup';
import { ECON } from '../config/economy';
import { burgerHold, TRAY_TABLE_Y } from '../gfx/characters';
import { placeRoadCar } from '../world/street';
import * as THREE from 'three';
import type { Game } from '../core/game';
import type { SaveData } from '../core/state';
import { bus } from '../core/state';
import { handBurgerScale, ITEM_HEIGHT, type Flights, type ItemPool } from '../gfx/items';
import type { ItemKind } from '../config/types';
import type { CharacterRenderer, Look } from '../gfx/characters';
import type { Bubbles } from '../gfx/labels';
import { carMesh, truckMesh, scooterMesh, vanMesh } from '../gfx/models';
import { setCarSignals, vehicleLamps } from '../gfx/night';
import { Player, angleLerp } from '../world/actors';
import { cast, avatarLook, OUTFITS } from './avatar';
import { SESSION_MOVED, SESSION_TIMEOUT_MS } from './session';
import { resumeRoom, returnToLobby, type Entry } from './lobby';
import { ReactionPicker } from './reaction-picker';
import { canReply, friendDistance, FRIEND_REACH, isReaction, REACTIONS, REACTION_MS, type Reaction } from './reactions';
import type { CashPickup, Member, PlayerState, Position, SceneCharacter, StreetScene } from './types';

const pos = (p: Player): Position => ({ x: p.x, y: p.y, z: p.z, rot: p.rot, stride: p.stride, cycling: p.cycling || undefined });
const standingPose = (p: Player): Position => p.restSpot
  ? {...restExit(p.restSpot),rot:p.rot,stride:0}
  : p.shopExit ?? p.boatExit ?? p.trainExit ?? pos(p);
const state = (p: Player): PlayerState => ({ pose: standingPose(p), carry: p.stack.items.map((i) => [i.product, i.kind]) });
const point = new THREE.Vector3();
const POSE_INTERVAL = 85;
const SCENE_INTERVAL = 150;
export const food = new Set<ItemKind>(['burger','coffee','beans','croissant','dough','pizza','bread','donut','produce','milk','snack',
  'icecream','shake','popcorn','soda','smoothie','water','tray','bottle','noodles','boba','chocolate']);
type FoodPass = { from: number; to: number };
interface RoomPlayer {
  actor: Player; info: Member; tag: HTMLElement; arrow?: HTMLElement; bubble: HTMLElement; reply?: HTMLButtonElement;
  reaction?: Reaction; timer?: number; target: Position; poseTimeLeft: number;
}
export function syncCarry(p: Player, items: PlayerState['carry']) {
  if (
    p.stack.count === items.length &&
    items.every(([product, kind], i) => p.stack.items[i].product === product && p.stack.items[i].kind === kind)
  )
    return;
  p.stack.clear();
  for (const [product, kind] of items)
    if (Object.prototype.hasOwnProperty.call(ITEM_HEIGHT, kind)) p.stack.push(product, kind, p.x, p.y + 1, p.z);
}

export class OnlineRoom {
  readonly host: boolean;
  readonly code: string;
  private game!: Game;
  private pool!: ItemPool;
  private members = new Map<number, RoomPlayer>();
  private restRequest = 0;
  restPending = false;
  private currentPass?: FoodPass;
  private gestures: Together[] = [];

  updateGestures(dt: number) {
    this.gestures = this.gestures.filter(pair => {
      if (this.connected && (pair.a===this.game.player || this.friends.includes(pair.a)) &&
          (pair.b===this.game.player || this.friends.includes(pair.b))) return pair.update(dt);
      pair.clear();
      return false;
    });
  }

  private pairs = new Map<HTMLElement, [number, number]>();
  private picker?: ReactionPicker;
  private hopOff = document.createElement('button');
  friends: Player[] = [];
  private chip!: HTMLButtonElement;
  private roster!: HTMLUListElement;
  private roomStatus!: HTMLElement;
  private panel!: HTMLDialogElement;
  private scene?: StreetScene;
  // Each simulated person owns a look object for their lifetime, including staff and vehicle riders.
  private characterIds = new WeakMap<Look, number>();
  private nextCharacterId = 1;
  private displayed = new Map<number, SceneCharacter>();
  private held = new Map<number, { kind: ItemKind; slot: number }>();
  private blendTimeLeft = 0;
  private lastSceneAt = 0;
  private cars = new Map<number, THREE.Mesh>();
  private nextPose = 0;
  private lastPose = '';
  private nextScene = 0;
  private nextSave = 0;
  private pickups: CashPickup[] = [];
  private nextPickup = 0;
  private live = true;
  private leaving = false;
  private heartbeat = 0;
  private lastReceived = performance.now();

  constructor(private entry: Entry) {
    this.host = entry.welcome.host;
    this.code = entry.code;
  }

  get glassSalesAvailable() { return this.entry.welcome.glassSales === true; }
  get kitesAvailable() { return this.entry.welcome.kiteMeadow === true; }
  get boatingAvailable() { return !!this.entry.welcome.boating; }
  get terraceAvailable() { return this.entry.welcome.airportTerrace === true; }
  get sunprintAvailable() { return !!this.entry.welcome.sunprint; }
  sunprintAction(action: 'start' | 'develop', revision: number, night?: boolean) {
    this.send({type:'sunprint',action,revision,night});
  }
  boatAction(action: BoatAction, heading?: number) {
    if (action === 'board') this.sendPose(true);
    this.send({ type: 'boating', action, heading });
  }
  kiteAction(action: 'borrow' | 'return') {
    this.sendPose(true);
    this.send({type:'kite', action});
  }
  get glassAvailable() { return !!this.entry.welcome.glassworks; }
  get railwayAvailable() { return !!this.entry.welcome.railway; }
  get houseBays() { return this.entry.welcome.houseBays === true; }
  get carRecovery() { return this.entry.welcome.carRecovery === true; }
  get groupFlights(){return this.entry.welcome.groupFlights===true;}
  get arrivalIndex(){return [...this.members.keys()].filter(n=>n<this.myNumber).length;}
  readyFriends(slot:number){
    return [...this.members.values()].filter(({info})=>info.number!==this.myNumber && info.flightSlot===slot)
      .map(({info})=>info.profile.name);
  }
  get myNumber() { return this.entry.welcome.number; }
  actorFor(n: number) { return this.members.get(n)?.actor; }
  numberForActor(actor:Player) {
    for (const [n,m] of this.members) if(m.actor===actor)return n;
    return Infinity;
  }
  nameFor(n: number) { return this.members.get(n)?.info.profile.name; }
  glassAction(action:GlassAction,revision:number) {
    this.sendPose(true);this.send({type:'glassworks',action,revision});
  }
  railwayAction(action: RailAction, revision:number) {
    this.sendPose(true);
    this.send({type:'railway',action,revision});
  }
  picnicAction(action: PicnicAction) {
    this.sendPose(true);
    this.send({type:'picnic',action});
  }
  driveStatus(lights:number,fuel:number,dirt:number,horn=false,final=false) {
    this.send({type:'driveStatus',lights,fuel,dirt,horn,final});
  }
  carAction(action: CarAction, owner: number) {
    this.sendPose(true);
    this.send({type:'homeCar', action, owner});
  }

  attach(game: Game, pool: ItemPool, flights: Flights) {
    this.game = game;
    this.pool = pool;
    if (this.host) flights.onHandover = (item, from, hand, to) => {
      if (this.friends.length) this.send({ type: 'handover', item, from: from.toArray(), hand: hand.toArray(), to: to.toArray() });
    };
    for (const m of this.entry.welcome.players) this.add(m);
    if (this.entry.welcome.boating) game.boating.receive(this.entry.welcome.boating);
    if (this.entry.welcome.sunprint) game.studio.receive(this.entry.welcome.sunprint);
    if (this.entry.welcome.glassworks) game.glassworks.receive(this.entry.welcome.glassworks);
    if (this.entry.welcome.railway) game.railway.receive(this.entry.welcome.railway);
    if (this.entry.welcome.picnic) game.picnic.receive(this.entry.welcome.picnic);
    for (const car of this.entry.welcome.parkedFleet ?? []) game.homeCars.parked(car);
    for (const m of this.entry.welcome.players) if (m.car) game.homeCars.apply(m.number,m.car);
    this.hopOff.type = 'button';
    this.hopOff.className = 'bike-hop-off';
    this.hopOff.textContent = 'Hop off';
    this.hopOff.hidden = true;
    this.hopOff.onclick = () => this.leaveBicycle();
    document.getElementById('float-layer')!.append(this.hopOff);
    this.placePassengers();
    game.input.onTap = (x, y) => {
      if (game.homeCars.tap(x,y) || !this.picker) return;
      let nearest = Infinity, target: number | undefined;
      for (const [number, member] of this.members) {
        const score = this.picker.hitDistance(member.actor, x, y);
        if (score < nearest) { nearest = score; target = number; }
      }
      if (target === this.entry.welcome.number) this.picker.toggle(false);
      else if (target !== undefined) this.tapFriend(target);
    };
    const socket = this.entry.socket;
    socket.onmessage = (e) => {
      this.lastReceived = performance.now();
      const m = JSON.parse(e.data);
      if (m.type === 'boating') { game.boating.receive(m); return; }
      if (m.type === 'sunprint') { game.studio.receive(m); return; }
      if (m.type === 'kite') {
        const actor = this.members.get(m.number)?.actor;
        if (actor) game.kites.receive(actor, m.kite ?? undefined, m.note);
        return;
      }
      if (m.type === 'glassworks') { game.glassworks.receive(m); return; }
      if (m.type === 'railway') { game.railway.receive(m); return; }
      if (m.type === 'picnic') { game.picnic.receive(m.state,m.by,m.action); return; }
      if (m.type === 'derby') { game.fishing.receive(m.scores,m.landed); return; }
      if (m.type === 'garden') { game.gardenGames.receive(m.kind,m.match); return; }
      if (m.type === 'joined') {
        this.add(m.member);
        if (m.member.car) game.homeCars.apply(m.member.number,m.member.car);
        this.sendPose(true);
        if (this.host) game.persist(true);
      } else if (m.type === 'left') {
        // Bank their last stack before retiring the actor from the simulation.
        if (this.host) game.persist(true);
        for (const [n, peer] of this.members) if (peer.info.driver === m.number) this.seat(n, null);
        const member = this.members.get(m.number);
        game.homeCars.remove(m.number);
        member?.actor.stack.clear();
        clearTimeout(member?.timer);
        member?.tag.remove();
        member?.arrow?.remove();
        this.members.delete(m.number);
        this.updateRoster();
      } else if (m.type === 'parkedFleet') {
        game.homeCars.parked(m.car);
      } else if (m.type === 'driveStatus') {
        game.homeCars.receiveDrive(m.owner,m.lights,m.fuel,m.dirt,m.horn);
      } else if (m.type === 'homeCar') {
        const driver=this.members.get(m.owner);
        game.homeCars.apply(m.owner,m.car);
        // Discard the last walking target on boarding. Otherwise the newly
        // occupied bus slides back to the driver's old pavement position
        // and pushes nearby players away before the first driving pose.
        if(driver && m.car.driving && m.owner!==this.myNumber){
          driver.target=pos(driver.actor);
          driver.poseTimeLeft=0;
        }
      } else if (m.type === 'carReturn') {
        bus.emit('toast', { text: m.ok ? 'Your car is back at home.' :
          m.reason === 'blocked' ? 'Another car is in your home parking space.' : 'Park and empty your car first.', kind: 'blue' });
      } else if (m.type === 'carUnavailable') {
        bus.emit('toast',{text:'Move beside an available car to get in.', kind:'blue'});
      } else if (m.type === 'bikeSeat') {
        this.seat(m.passenger, m.driver);
      } else if (m.type === 'seatUnavailable') {
        bus.emit('toast', { text: 'Move beside a bicycle with an empty seat.', kind: 'blue' });
      } else if(m.type==='character'&&Number.isInteger(m.slot)&&cast[m.slot]){
        const member=this.members.get(m.number);
        if(member){
          member.info.character=m.slot;
          member.actor.look={...cast[m.slot].look};
        }
      } else if (m.type === 'reaction' && isReaction(m.id)) {
        this.showReaction(m.number, m.id);
      } else if (m.type === 'reactionPair' && canReply(m.id)) {
        this.showPair(m.first, m.second, m.id);
      } else if (m.type === 'passFood' && this.host) {
        if (!this.transferFood(m.from, m.to, m.product, m.count)) this.send({ type: 'passMissed', to: m.from });
      } else if (m.type === 'passMissed') {
        bus.emit('toast', { text: 'Food pass missed. Try again nearby.', kind: 'blue' });
      } else if (m.type === 'restBusy') {
        if (m.request === this.restRequest) {
          this.restPending = false;
          bus.emit('toast',{text:'This spot is in use.',kind:'blue'});
        }
      } else if (m.type === 'rest') {
        const member = this.members.get(m.number);
        if (member && (m.number !== this.myNumber || this.restRequest === m.request)) {
          const spot = restById(m.id);
          member.info.rest = spot?.id;
          if (m.pose) member.target = m.pose;
          if (m.number === this.myNumber) {
            this.restPending = false;
            this.game.applySharedRest(spot);
          } else {
            member.actor.restAt(spot);
          }
          this.updateRoster();
        }
      } else if (m.type === 'pose') {
        const member = this.members.get(m.number);
        if (member) {
          const wasSeated = onBeachSeat(member.target.x, member.target.z);
          member.target = m.pose;
          if (member.info.rest !== m.rest) {
            member.info.rest = m.rest;
            member.actor.restAt(restById(m.rest));
          }
          if (this.panel?.open && wasSeated !== onBeachSeat(m.pose.x, m.pose.z)) this.updateRoster();
          if(member.info.flightSlot!==m.flightSlot)this.game.international.invalidateRoster();
          member.info.flightSlot=m.flightSlot;
          member.actor.waterPose = m.water;
          member.info.braking = m.braking === true;
          member.poseTimeLeft = POSE_INTERVAL / 1000;
          if (m.final) Object.assign(member.actor, m.pose);
        }
      } else if (m.type === 'handover' && !this.host && Object.prototype.hasOwnProperty.call(ITEM_HEIGHT, m.item)) {
        flights.handover(m.item, new THREE.Vector3().fromArray(m.from), new THREE.Vector3().fromArray(m.hand),
          new THREE.Vector3().fromArray(m.to), null);
      } else if (m.type === 'cash' && !this.host) {
        game.save.cash = m.balance;
        game.save.lifetime = m.lifetime;
        let mine = 0;
        for (const pickup of m.pickups as CashPickup[]) {
          const collector = this.members.get(pickup.player)?.actor;
          const site = game.sites.find(s => s.def.id === pickup.site);
          site?.showRoomPickup(pickup.station, pickup.remaining, collector);
          if (collector === game.player) mine += pickup.amount;
        }
        if (mine > 0) game.cashFeedback(mine);
      } else if (m.type === 'save' && !this.host) {
        const origin = m.pass && this.passOrigin(m.pass.from);
        game.applyRoomSave(m.world);
        this.applyPlayers(m.players);
        if (origin) this.animatePass(m.pass, origin);
        this.saved();
      } else if (m.type === 'scene' && !this.host) {
        this.receiveScene(m.scene);
        game.event = m.scene.event || null;
        game.powerSite = game.sites.find((s) => s.def.id === m.scene.powerSite) || null;
        this.applyPlayers(m.scene.players);
      } else if (m.type === 'action' && this.host) {
        this.perform(m.action, m.id, m.scope);
        game.persist(true);
      } else if (m.type === 'saved') this.saved();
      else if (m.type === 'saveError') {
        this.roomStatus.textContent = 'Room save failed';
        this.roomStatus.hidden = false;
        this.panel.querySelector('.saved-note')!.textContent =
          'The street could not be saved. Keep the room open and retry.';
      }
    };
    socket.onclose = (event) => {
      this.live = false;
      game.input.release();
      if (this.leaving) return;
      if (event.code === SESSION_MOVED) {
        this.leaving = true;
        returnToLobby(this.code);
        return;
      }
      this.roomStatus.textContent = 'Reconnecting…';
      this.roomStatus.hidden = false;
      this.updateRoster();
      const reconnect = () => {
        if (!document.hidden) resumeRoom(this.code);
      };
      document.addEventListener('visibilitychange', reconnect);
      setTimeout(reconnect, 700);
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.live) {
        game.persist(true, true);
        this.depart();
        socket.close(1000, 'Away');
      }
    });
    window.addEventListener('pagehide', () => {
      this.leaving = true;
      game.persist(true, true);
      this.depart();
      socket.close(1000, 'Leaving');
    });
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) resumeRoom(this.code);
    });
    if (this.host) game.persist(true);
    else this.sendPose(true);
  }

  mount() {
    const summary = document.createElement('div');
    summary.className = 'online-room';
    this.chip = document.createElement('button');
    this.chip.className = 'online-chip';
    this.chip.textContent = this.code;
    this.chip.setAttribute('aria-label', 'Room ' + this.code + ', open room details');
    this.chip.setAttribute('aria-haspopup', 'dialog');
    this.roster = document.createElement('ul');
    this.roster.className = 'online-roster';
    this.roster.setAttribute('role', 'list');
    this.roster.setAttribute('aria-label', 'Online players');
    this.roomStatus = document.createElement('span');
    this.roomStatus.className = 'room-status';
    this.roomStatus.setAttribute('role', 'status');
    this.roomStatus.hidden = true;
    summary.append(this.chip, this.roster, this.roomStatus);
    document.querySelector('.top-left')!.append(summary);
    this.panel = document.createElement('dialog');
    this.panel.className = 'room-details';
    this.panel.innerHTML = `<form method="dialog"><button aria-label="Close">×</button></form><h2>Room code</h2>
      <p>Share this code to play together or reopen this street.</p><div class="invite-code"><strong></strong><button type="button">Copy</button></div>
      <h3 id="room-players">Online players <small></small></h3><ul role="list" aria-labelledby="room-players"></ul>
      <p>Tap a nearby friend to pass food. Tap their emoji to reply or accept a hug or hand-hold.</p>
      <p class="saved-note" role="status">Saving the street…</p><button class="leave-room">Leave room</button>`;
    document.body.append(this.panel);
    this.panel.querySelector('strong')!.textContent = this.code;
    const copy = this.panel.querySelector<HTMLButtonElement>('.invite-code button')!;
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(this.code);
        copy.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(this.panel.querySelector('strong')!);
        getSelection()?.removeAllRanges();
        getSelection()?.addRange(range);
      }
    };
    this.panel.querySelector<HTMLButtonElement>('.leave-room')!.onclick = () => {
      this.game.persist(true, true);
      this.depart();
      this.leaving = true;
      this.entry.socket.close(1000, 'Left room');
      location.assign(location.pathname);
    };
    this.chip.onclick = () => {
      this.game.input.release();
      this.game.input.enabled = false;
      this.updateRoster();
      this.panel.showModal();
    };
    this.panel.onclose = () => {
      this.game.input.enabled = true;
      copy.textContent = 'Copy';
    };
    this.updateRoster();
  }

  private saved() {
    const note = this.panel?.querySelector('.saved-note');
    if (note) note.textContent = 'Progress saved to this room.';
    if (this.roomStatus && this.live) this.roomStatus.hidden = true;
  }
  private updateRoster() {
    this.game.international?.invalidateRoster();
    this.friends = [...this.members].filter(([n]) => n !== this.entry.welcome.number).map(([, v]) => v.actor);
    if (!this.roster) return;
    const list = this.panel.querySelector('ul')!;
    this.panel.querySelector('#room-players small')!.textContent = this.live ? this.members.size + '/6' : '';
    list.replaceChildren();
    this.roster.replaceChildren();
    if (!this.live) return;
    // Keep the same order on every screen, even when an earlier player rejoins.
    const online = [...this.members.values()].map(m => m.info).sort((a, b) => a.number - b.number);
    for (const { number, profile } of online) {
      const row = document.createElement('li');
      const name = document.createElement('bdi');
      name.textContent = profile.name;
      row.append(name);
      row.style.setProperty('--accent', OUTFITS[profile.outfit].color);
      this.roster.append(row.cloneNode(true));
      if (number === this.entry.welcome.number) row.append(' (you)');
      const member = this.members.get(number)!;
      if (number !== this.myNumber &&
          onBeachSeat(member.target.x, member.target.z) && !this.game.player.sitting) {
        const join = document.createElement('button');
        join.className = 'meet-beach';
        join.textContent = 'Meet at beach';
        join.setAttribute('aria-label', 'Meet ' + profile.name + ' at the beach');
        join.onclick = () => {
          if (!this.live || !onBeachSeat(member.target.x, member.target.z)) return;
          this.panel.close();
          this.game.travel('beach-benches',member.target);
        };
        row.append(join);
      }
      list.append(row);
    }
  }
  changeCharacter(slot:number){
    this.send({type:'character',slot});
  }
  private add(info: Member) {
    if (this.members.has(info.number)) return;
    const me = info.number === this.entry.welcome.number;
    const actor = me ? this.game.player : new Player(this.pool);
    actor.look = info.character!==undefined&&cast[info.character]?{...cast[info.character].look}:avatarLook(info.profile);
    const pose = info.pose || info.state?.pose || {
      x: 8 + ((info.number - 1) % 3) * 1.0,
      y: 0,
      z: 1.6 + Math.floor(((info.number - 1) % 6) / 3),
      rot: Math.PI,
      stride: 0,
    };
    Object.assign(actor, pose);
    if (me && actor.onShopFloor) {
      const site = this.game.sites.find(s=>actor.x>=s.x0 && actor.x<=s.x1 && s.south===(actor.z>0));
      Object.assign(actor,site?.doorFront() ?? {x:8,z:1.7}, {y:0,stride:0});
    }
    actor.waterPose = info.water;
    actor.kite = info.kite;
    if (info.rest) actor.restAt(restById(info.rest));
    if (info.state) syncCarry(actor, info.state.carry);
    const tag = document.createElement('div');
    tag.className = 'player-tag';
    const label = document.createElement('button');
    label.className = 'player-name ' + (me ? 'self-name' : 'friend-name');
    label.style.setProperty('--accent', OUTFITS[info.profile.outfit].color);
    if (me) {
      label.setAttribute('aria-label', 'Choose a reaction for ' + info.profile.name);
    } else {
      const name = document.createElement('bdi');
      name.textContent = info.profile.name.trim().split(/\s+/)[0];
      label.append(name);
      label.title = 'Pass food to ' + info.profile.name;
      label.setAttribute('aria-label', label.title);
      this.game.input.bindTapTarget(label, () => this.tapFriend(info.number));
    }
    const bubble = document.createElement('span');
    bubble.className = 'player-reaction';
    bubble.setAttribute('role', 'img');
    bubble.hidden = true;
    tag.append(label, bubble);
    let reply: HTMLButtonElement | undefined;
    if (!me) {
      reply = document.createElement('button');
      reply.className = 'reaction-reply';
      reply.hidden = true;
      reply.onclick = () => {
        const member = this.members.get(info.number);
        if (member && canReply(member.reaction) && friendDistance(this.game.player, member.actor) <= FRIEND_REACH)
          this.react(member.reaction, info.number);
      };
      tag.append(reply);
    }
    document.getElementById('float-layer')!.append(tag);
    let arrow: HTMLElement | undefined;
    if (!me) {
      arrow = document.createElement('span');
      arrow.className = 'friend-direction';
      arrow.style.color = OUTFITS[info.profile.outfit].color;
      arrow.setAttribute('role', 'img');
      arrow.setAttribute('aria-label', info.profile.name + ' is off screen');
      arrow.hidden = true;
      tag.after(arrow);
    }
    this.members.set(info.number, { actor, info, tag, arrow, bubble, reply, target: pose, poseTimeLeft: 0 });
    if (info.reaction && isReaction(info.reaction.id)) {
      this.showReaction(info.number, info.reaction.id, info.reaction.remaining);
      if (info.reaction.paired) this.members.get(info.number)!.reaction = undefined;
    }
    if (me) {
      this.picker = new ReactionPicker(this.game, label, id => this.react(id));
    }
    this.updateRoster();
  }

  private react(id: Reaction, replyTo?: number) {
    if (!this.connected || !this.game.input.enabled) return;
    if (id === 'hug' || id === 'hands') {
      if (!available(this.game.player) || !this.friends.some(f => available(f) && friendDistance(f,this.game.player)<=FRIEND_REACH)) {
        bus.emit('toast',{text:'Stand near a friend with both hands free.',kind:'blue'});
        return;
      }
      if (!replyTo) bus.emit('toast',{text:'Your friend can tap the emoji to join.',kind:'blue'});
    }
    this.showReaction(this.entry.welcome.number, id);
    this.send({ type: 'reaction', id, pose: pos(this.game.player), replyTo });
  }

  private showReaction(number: number, id: Reaction, duration = REACTION_MS) {
    const member = this.members.get(number);
    if (!member) return;
    // A fresh reaction lets either player end an active gesture on all screens.
    this.gestures = this.gestures.filter(pair=>{
      if (pair.a!==member.actor && pair.b!==member.actor) return true;
      pair.clear();
      return false;
    });
    clearTimeout(member.timer);
    member.reaction = id;
    if (member.reply && canReply(id)) {
      member.reply.setAttribute('aria-label', (id === 'hug' ? 'Hug ' : id === 'hands' ? 'Hold hands with ' : id === 'wave' ? 'Wave back to ' : 'Send a heart back to ') + member.info.profile.name);
    }
    member.bubble.textContent = REACTIONS[id].emoji;
    member.bubble.setAttribute('aria-label', member.info.profile.name + ' · ' + REACTIONS[id].label);
    member.bubble.hidden = false;
    member.timer = window.setTimeout(() => {
      member.bubble.hidden = true;
      member.reaction = undefined;
      if (member.reply) member.reply.hidden = true;
    }, duration);
  }

  private showPair(first: number, second: number, id: 'wave' | 'heart' | 'hands' | 'hug') {
    const a = this.members.get(first), b = this.members.get(second);
    if (!a || !b || a === b) return;
    for (const member of [a, b]) {
      if (member.reaction !== id) continue;
      member.reaction = undefined;
      member.bubble.hidden = true;
      if (member.reply) member.reply.hidden = true;
    }
    if (id === 'hug' || id === 'hands') {
      this.gestures = this.gestures.filter(pair=>{
        if (![pair.a,pair.b].some(p=>p===a.actor || p===b.actor)) return true;
        pair.clear();
        return false;
      });
      this.gestures.push(new Together(a.actor,b.actor,id));
      return;
    }
    for (const [old, pair] of this.pairs) {
      if (pair.includes(first) && pair.includes(second)) { old.remove(); this.pairs.delete(old); }
    }
    const effect = document.createElement('span');
    effect.className = 'paired-reaction';
    effect.hidden = true;
    effect.setAttribute('role', 'img');
    effect.setAttribute('aria-label', a.info.profile.name + ' and ' + b.info.profile.name + (id === 'heart' ? ' shared hearts' : ' waved back'));
    const emoji = document.createElement('span');
    emoji.textContent = id === 'heart' ? '💕' : '👋👋';
    effect.append(emoji);
    document.getElementById('float-layer')!.append(effect);
    this.pairs.set(effect, [first, second]);
    window.setTimeout(() => { this.pairs.delete(effect); effect.remove(); }, 1600);
  }

  private passProblem(from: Player, to: Player) {
    const top = from.stack.items[from.stack.count - 1];
    if (friendDistance(from, to) > FRIEND_REACH) return 'Move closer to pass food.';
    if (!top || !food.has(top.kind)) return 'Carry food on top of your stack to pass it.';
    if (to.stack.count >= to.capacity(this.game.save.playerUp.playerCarry ?? 0)) return 'Their hands are full.';
  }

  private tapFriend(number: number) {
    const other = this.members.get(number);
    const nearby = other && this.game.spotBeside(other.actor);
    if (nearby) { this.requestRest(nearby); return; }
    if (this.game.homeCars.join(number)) return;
    if (this.game.player.carSeat || this.game.player.waterPose) return;
    if (this.game.player.passenger && this.members.get(this.entry.welcome.number)?.info.driver === number) {
      this.leaveBicycle();
    } else if (other?.actor.cycling && this.entry.welcome.bikeSeats && other.info.bikeSeats) {
      this.sendPose(true);
      this.send({ type: 'bikeSeat', driver: number });
    } else this.passTo(number);
  }

  private seat(passenger: number, driver: number | null) {
    const member = this.members.get(passenger);
    if (!member) return;
    const actor = member.actor;
    if (!driver && actor.passenger) {
      // The last rear-seat position is outdoors, even if the driver has just travelled elsewhere.
      actor.y = 0;
      if (actor === this.game.player) this.game.stepOffBicycle();
      actor.vx = actor.vz = actor.stride = 0;
      member.target = pos(actor);
      member.poseTimeLeft = 0;
    }
    member.info.driver = driver ?? undefined;
    actor.passenger = !!driver;
    if (actor.passenger) actor.cycling = false;
    this.placePassengers();
  }

  leaveBicycle() {
    const me = this.entry.welcome.number;
    if (![...this.members.values()].some(m => m.info.driver === me || (m.info.number === me && m.info.driver))) return;
    this.send({ type: 'bikeSeat', driver: null });
    for (const [n, m] of this.members) if (m.info.driver === me || (n === me && m.info.driver)) this.seat(n, null);
    this.sendPose(true);
  }

  placePassengers() {
    for (const {actor} of this.members.values()) actor.rearOccupied = false;
    for (const member of this.members.values()) {
      const rider = this.members.get(member.info.driver ?? -1)?.actor;
      if (!rider) continue;
      const actor = member.actor, scale = rider.look.scale;
      rider.rearOccupied = true;
      actor.passenger = true;
      actor.cycling = false;
      actor.rot = rider.rot;
      actor.bank = rider.bank;
      actor.vx = actor.vz = actor.stride = 0;
      const seatSide = -Math.sin(rider.bank) * (.71 * scale - .56 * actor.look.scale);
      const grade=ridgeSlope(rider.x,rider.z);
      const dx=-Math.sin(rider.rot)*.48*scale+Math.cos(rider.rot)*seatSide;
      const dy=Math.cos(rider.bank)*(.71*scale-.56*actor.look.scale);
      actor.x=rider.x+dx*Math.cos(grade)-dy*Math.sin(grade);
      actor.z = rider.z - Math.cos(rider.rot) * 0.48 * scale - Math.sin(rider.rot) * seatSide;
      actor.y=rider.y+dx*Math.sin(grade)+dy*Math.cos(grade);
    }
    this.hopOff.hidden = !this.game.player.passenger;
    this.game.homeCars.follow();
  }

  private passTo(to: number) {
    const target = this.members.get(to);
    if (!target || !this.connected || !this.game.input.enabled) return;
    const from = this.game.player;
    const problem = this.passProblem(from, target.actor);
    if (problem) { bus.emit('toast', { text: problem, kind: 'blue' }); return; }
    const count = from.stack.count, product = from.stack.items[count - 1].product;
    if (this.host) this.transferFood(this.entry.welcome.number, to, product, count);
    else if (this.entry.welcome.foodPass) {
      this.sendPose(true);
      this.send({ type: 'passFood', to, product, count });
    } else bus.emit('toast', { text: 'The room host needs to reopen the updated game to receive passes.', kind: 'blue' });
  }

  private passOrigin(number: number) {
    const giver = this.members.get(number)?.actor;
    if (!giver) return;
    const top = giver.stack.items[giver.stack.count - 1];
    return top ? new THREE.Vector3(top.x, top.y, top.z) : giver.stackBase(new THREE.Vector3());
  }

  private animatePass(pass: FoodPass, origin: THREE.Vector3) {
    const giver = this.members.get(pass.from)?.actor, receiver = this.members.get(pass.to)?.actor;
    if (!giver || !receiver) return;
    giver.reachToward(receiver.x, receiver.z);
    receiver.reachToward(giver.x, giver.z);
    receiver.stack.animatePass(origin);
  }

  private transferFood(from: number, to: number, product: string, count: number) {
    const giver = this.members.get(from)?.actor, receiver = this.members.get(to)?.actor;
    if (!giver || !receiver || giver === receiver || this.passProblem(giver, receiver) ||
        giver.stack.count !== count || giver.stack.items[count - 1].product !== product) return false;
    const origin = new THREE.Vector3();
    const kind = giver.stack.remove(product, origin)!;
    receiver.give(product, kind, origin);
    receiver.transferTimer = Math.max(receiver.transferTimer, 0.45);
    this.currentPass = { from, to };
    this.animatePass(this.currentPass, origin);
    this.game.persist(true);
    return true;
  }

  get connected() {
    return this.live && this.entry.socket.readyState === WebSocket.OPEN;
  }
  replayFishing() { this.send({type:'derby',replay:true}); }
  reel(cycle:number) { this.send({type:'derby',cycle}); }
  gardenAction(kind:string, action:string, revision:number, value?:number, from?:number) {
    if (action === 'join') this.sendPose(true);
    this.send({type:'garden',kind,action,revision,value,from});
  }
  requestRest(spot?: RestSpot) {
    if (!this.connected) return;
    if (!this.entry.welcome.sharedRest) {
      this.game.applySharedRest(spot);
      this.sendPose(true);
      return;
    }
    if (spot) this.sendPose(true);
    else this.game.applySharedRest(undefined);
    this.restPending = !!spot;
    this.send({ type:'rest', id:spot?.id ?? null, request:++this.restRequest });
  }
  private send(message: object) {
    if (this.connected) this.entry.socket.send(JSON.stringify(message));
  }
  private depart() {
    this.send({ type: 'depart', pose: standingPose(this.game.player) });
  }
  private sendPose(force: boolean) {
    if (this.restPending || this.game.player.boatExit || (!force && this.game.player.trainExit)) return;
    const pose = pos(this.game.player);
    const flightSlot=this.game.international.readySlot;
    const braking = pose.cycling && this.game.player.braking || undefined;
    const serial = [pose.x, pose.y, pose.z, pose.rot, pose.stride].map((v) => v.toFixed(2)).join('/') + (pose.cycling ? '/bike' : '') + (braking ? '/brake' : '') + (this.game.player.waterPose ?? '') + '/' + (flightSlot??'');
    if (force || serial !== this.lastPose) {
      this.lastPose = serial;
      this.send({ type: 'pose', pose, braking, flightSlot, water:this.game.player.waterPose });
    }
  }
  /** A delayed vehicle packet may catch up faster than traffic, but never jump a visible lane. */
  private vehicleBlend(x: number, targetX: number, distance: number, fraction: number, dt: number) {
    const playerX = this.game.player.x, reach = this.game.stage.trafficViewRadius;
    if (distance > .01 && (Math.abs(x-playerX) < reach || Math.abs(targetX-playerX) < reach))
      return Math.min(fraction, 24*dt/distance);
    return fraction;
  }

  advance(dt: number) {
    for (const [n, member] of this.members) {
      if (n === this.entry.welcome.number) continue;
      if (member.actor.trainExit || member.actor.boatExit || member.info.driver || member.actor.carSeat === 'guest') continue;
      const { actor, target } = member;
      const distance = Math.hypot(target.x-actor.x, target.z-actor.z);
      const snap = member.poseTimeLeft <= dt || distance > 3;
      let k = snap ? 1 : dt / member.poseTimeLeft;
      if (actor.carSeat === 'driver') k = this.vehicleBlend(actor.x,target.x,distance,k,dt);
      member.poseTimeLeft = Math.max(0, member.poseTimeLeft - dt);
      const oldX = actor.x, oldZ = actor.z, oldRot = actor.rot;
      actor.x += (target.x - actor.x) * k;
      actor.z += (target.z - actor.z) * k;
      actor.y += (target.y - actor.y) * k;
      actor.rot = angleLerp(actor.rot, target.rot, k);
      actor.cycling = !!target.cycling;
      actor.updateBrakeLight(dt, member.info.braking === true);
      if (actor.cycling) {
        const distance = Math.hypot(actor.x - oldX, actor.z - oldZ);
        if (distance < 3) actor.rollBicycle(dt, (actor.x-oldX)*Math.sin(actor.rot)+(actor.z-oldZ)*Math.cos(actor.rot), actor.rot - oldRot, target.stride > .08 ? 1 : 0);
      }
      if(actor.cycling||actor.carSeat)actor.animate(dt,target.stride,4);
      else actor.animateTravel(dt,target.stride,Math.hypot(actor.x-oldX,actor.z-oldZ));
    }
    const now = performance.now();
    if (now >= this.heartbeat) {
      this.heartbeat = now + 8000;
      if (now - this.lastReceived > SESSION_TIMEOUT_MS) {
        this.entry.socket.close(4001, 'Reconnecting');
        return;
      }
      this.send({ type: 'ping' });
    }
    if (now >= this.nextPose) {
      this.sendPose(false);
      this.nextPose = now + POSE_INTERVAL;
    }
    if (this.host && now >= this.nextSave) {
      this.nextSave = now + 1500;
      this.game.persist();
    }
  }

  private players() {
    return Object.fromEntries([...this.members].map(([n, m]) => [n, state(m.actor)]));
  }
  private applyPlayers(players: Record<string, PlayerState>) {
    for (const [n, value] of Object.entries(players)) {
      const m = this.members.get(Number(n));
      if (m) syncCarry(m.actor, value.carry);
    }
  }
  collectedCash(player: Player, site: string, station: string, amount: number, remaining: number) {
    if (!this.host || !this.friends.length) return;
    for (const [number, member] of this.members) {
      if (member.actor !== player) continue;
      this.pickups.push({ player: number, site, station, amount, remaining });
      return;
    }
  }

  private sendPickups() {
    if (!this.pickups.length) return;
    const { cash, lifetime } = this.game.save;
    this.send({ type: 'cash', balance: cash, lifetime, pickups: this.pickups });
    this.pickups.length = 0;
    this.nextPickup = performance.now() + 65;
  }

  checkpoint(world: SaveData, restart = false) {
    if (!this.host) {
      this.sendPose(true);
      return;
    }
    this.sendPickups(); // Keep live pickups and full checkpoints in simulation order.
    world.lastSeen = Date.now();
    this.send({ type: 'save', world, players: this.players(), restart, pass: this.currentPass });
    this.currentPass = undefined;
  }

  action(action: string, id: string, scope: string) {
    if (
      this.host ||
      !['upgrade', 'train', 'claim', 'daily', 'weekly', 'contract', 'branch', 'regional', 'style', 'furnish', 'residence', 'ipo'].includes(
        action,
      )
    )
      return false;
    this.send({ type: 'action', action, id, scope });
    return true;
  }
  private perform(action: string, id: string, scope: string) {
    const g = this.game;
    switch (action) {
      case 'upgrade':
        g.buyUpgrade(scope, id);
        break;
      case 'train':
        g.trainStaff(scope, id);
        break;
      case 'claim':
        g.claimMission(Number(id));
        break;
      case 'daily':
        g.claimDaily(Number(id));
        break;
      case 'weekly':
        g.claimWeekly(Number(id));
        break;
      case 'contract':
        g.signContract(id);
        break;
      case 'branch':
        g.openBranch(id);
        break;
      case 'regional':
        g.hireRegional(id);
        break;
      case 'residence': g.buyResidence(id); break;
      case 'furnish': g.furnishRoom(scope,Number(id)); break;
      case 'style':
        g.setStyle(scope, Number(id));
        break;
      case 'ipo':
        g.goPublic();
        break;
    }
  }

  draw(chars: CharacterRenderer, bubbles: Bubbles, dt: number, drawSites: () => void) {
    if (this.host) {
      if (this.pickups.length && performance.now() >= this.nextPickup) this.sendPickups();
      const capture =
        this.members.size > 1 && performance.now() >= this.nextScene && this.entry.socket.bufferedAmount < 100000;
      if (capture) {
        chars.recording = [];
        bubbles.recording = [];
      }
      drawSites();
      if (capture) {
        this.nextScene = performance.now() + SCENE_INTERVAL;
        this.send({
          type: 'scene',
          scene: {
            chars: chars.recording,
            charIds: chars.recording!.map(([, , , , look]) => {
              let id = this.characterIds.get(look);
              if (id === undefined) {
                id = this.nextCharacterId++;
                this.characterIds.set(look, id);
              }
              return id;
            }),
            bubbles: bubbles.recording,
            kitchens: this.game.sites.flatMap(s => s.workingKitchens()),
            screenClock: this.game.save.clock,
            screenDay: this.game.save.day,
            airportCheck: this.game.airport.passengerCheck,
            cars: this.game.sites.flatMap((s) => s.roomCars()),
            players: this.players(),
            event: this.game.event,
            powerSite: this.game.powerSite?.def.id,
          },
        });
        chars.recording = null;
        bubbles.recording = null;
      }
    } else if (this.scene) {
      this.drawScene(chars, dt);
      for (const args of this.scene.bubbles) bubbles.draw(...args);
    }
    const stage = this.game.stage;
    for (const [n, { actor, tag, arrow, reply, reaction }] of this.members) {
      if (n !== this.entry.welcome.number) {
        if (!actor.restSpot && !actor.trainExit && !actor.boatExit) actor.sitting = this.game.shopFloors.isDiner(actor) || !actor.unavailable && (onBeachSeat(actor.x, actor.z) || !!seatedInGarden(actor.x,actor.z));
        actor.draw(chars, dt);
      }
      const asleep = actor.restSpot?.kind==='bed';
      const headHeight = actor.carSeat && actor.seatForward > 0 ? 2.85 : asleep ? .62 : actor.restSpot?.kind === 'picnic' ? 1.30 : actor.waterPose || actor.sitting ? 1.53 : 1.9;
      point.set(actor.cabin?.x ?? actor.together?.x ?? actor.x, (actor.cabin?.y ?? actor.y) + headHeight,
        (actor.cabin?.z ?? actor.together?.z ?? actor.z) - (asleep ? 1.47 : 0)).project(stage.camera);
      tag.hidden = Math.abs(point.x) > 1 || Math.abs(point.y) > 1 || point.z < 0 || point.z > 1;
      if (arrow) {
        arrow.hidden = !tag.hidden || !this.game.input.enabled;
        if (!arrow.hidden) {
          const dx = actor.x - this.game.player.x, dz = actor.z - this.game.player.z;
          const cos = Math.cos(stage.yaw), sin = Math.sin(stage.yaw);
          const right = dx * cos - dz * sin, down = (dx * sin + dz * cos) * Math.sin(stage.pitch);
          // Reserve the right toolbar and leave room for several friends in the same direction.
          const scale = Math.min((stage.width / 2 - (right > 0 ? 82 : 18)) / Math.max(Math.abs(right), 0.001),
            (stage.height * 0.33) / Math.max(Math.abs(down), 0.001));
          const horizontal = Math.abs(right * scale) > stage.width / 2 - (right > 0 ? 83 : 19);
          const offset = (n - 3.5) * 13;
          const x = stage.width / 2 + right * scale + (horizontal ? 0 : offset);
          const y = stage.height / 2 + down * scale + (horizontal ? offset : 0);
          arrow.style.transform = `translate(${Math.max(13, Math.min(stage.width - 13, x))}px,${y}px) translate(-50%,-50%) rotate(${Math.atan2(down, right)}rad)`;
        }
      }
      if (!tag.hidden) {
        if (n !== this.entry.welcome.number) {
          const label = tag.firstElementChild as HTMLButtonElement;
          const name = this.members.get(n)!.info.profile.name;
          const beside = this.game.spotBeside(actor);
          const hint = beside ? (beside.kind==='bed' ? 'Lie beside ' : beside.kind==='portrait' ? 'Pose with ' : 'Sit beside ') + name : actor.carSeat === 'driver' ? 'Ride with ' + name : actor.cycling && this.entry.welcome.bikeSeats && this.members.get(n)!.info.bikeSeats
            ? 'Ride with ' + name : 'Pass food to ' + name;
          if (label.title !== hint) { label.title = hint; label.setAttribute('aria-label', hint); }
        }
        if (reply) reply.hidden = !canReply(reaction) || friendDistance(this.game.player, actor) > FRIEND_REACH;
        const x = (point.x + 1) * stage.width / 2 + (actor.carSeat ? (actor.seatIndex%2 ? 30 : -30) : actor.passenger ? -14 : actor.rearOccupied ? 14 : 0), y = (1 - point.y) * stage.height / 2 - (actor.carSeat ? Math.floor(actor.seatIndex/2)*21 : 0);
        tag.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
        if (n === this.entry.welcome.number) this.picker?.position(x, y);
      }
    }
    for (const [effect, [first, second]] of this.pairs) {
      const a = this.members.get(first)?.actor, b = this.members.get(second)?.actor;
      if (!a || !b) { effect.hidden = true; continue; }
      point.set((a.x+b.x)/2, (a.y+b.y)/2 + 2.45, (a.z+b.z)/2).project(stage.camera);
      effect.hidden = point.z < 0 || point.z > 1 || Math.abs(point.x) > 1 || Math.abs(point.y) > 1;
      effect.style.transform = `translate(${(point.x+1)*stage.width/2}px,${(1-point.y)*stage.height/2}px) translate(-50%,-100%)`;
    }
  }
  screenSeconds() {
    if (this.host || this.scene?.screenClock === undefined) return this.game.save.clock * ECON.day.length;
    return this.scene.screenClock * ECON.day.length + Math.min(0.32, (performance.now() - this.lastSceneAt) / 1000);
  }

  get remoteAirportCheck() { return this.scene?.airportCheck; }

  airportSeconds() {
    // A host from before the terrace release still runs its departure cycle from time of day alone.
    const day = this.host || this.scene?.screenClock === undefined ? this.game.save.day : this.scene.screenDay ?? 1;
    return (day - 1) * ECON.day.length + this.screenSeconds();
  }

  private receiveScene(scene: StreetScene) {
    const now = performance.now();
    this.blendTimeLeft = Math.min(250, Math.max(75, now - this.lastSceneAt)) / 1000;
    this.lastSceneAt = now;
    this.scene = scene;
    const previous = this.displayed;
    this.displayed = new Map();
    scene.charIds?.forEach((id, i) => {
      const [x, y, z, rot, look, pose] = scene.chars[i];
      const prior = previous.get(id);
      if (prior && Math.hypot(x - prior[0], z - prior[2]) < 4) {
        const { phase, stride, hop, reach } = prior[5];
        this.displayed.set(id, [prior[0], prior[1], prior[2], prior[3], look, { ...pose, phase, stride, hop, reach }]);
      } else {
        this.displayed.set(id, [x, y, z, rot, look, { ...pose }]);
      }
    });
    for (const [id, { kind, slot }] of this.held) {
      if (this.displayed.get(id)?.[5].heldItem === kind) continue;
      this.pool.release(kind, slot);
      this.held.delete(id);
    }
    const hot = new Set(scene.kitchens ?? []);
    for (const s of this.game.sites) s.applyKitchenScene(hot);
    this.game.sites.find(s => s.def.id === 'carwash')?.applyWashScene(scene.cars);
    this.game.sites.find(s => s.def.id === 'petrol')?.applyPumpScene(scene.cars);
    this.applyCars(scene);
  }

  private drawScene(chars: CharacterRenderer, dt: number) {
    const scene = this.scene!;
    const k = this.blendTimeLeft <= dt ? 1 : dt / this.blendTimeLeft;
    this.blendTimeLeft = Math.max(0, this.blendTimeLeft - dt);
    for (let i = 0; i < scene.chars.length; i++) {
      const target = scene.chars[i];
      const shown = scene.charIds && this.displayed.get(scene.charIds[i]);
      if (!shown) { chars.draw(...target); continue; } // Rooms still hosted by an earlier build.
      for (const axis of [0, 1, 2] as const) shown[axis] += (target[axis] - shown[axis]) * k;
      shown[3] = angleLerp(shown[3], target[3], k);
      const pose = shown[5];
      pose.phase += (target[5].phase - pose.phase) * k;
      pose.stride += (target[5].stride - pose.stride) * k;
      pose.hop += (target[5].hop - pose.hop) * k;
      if (pose.reach || target[5].reach) {
        const reach = pose.reach ?? 0;
        pose.reach = reach + ((target[5].reach ?? 0) - reach) * k;
      }
      chars.draw(...shown);
      if (pose.forklift) this.game.sites.find(s => s.def.id === 'warehouse')?.drawRoomForklift(
        pose.forklift, pose.forkItem, pose.forkCount ?? 0, shown[0], shown[2], shown[3], dt);
      const kind = pose.heldItem;
      if (kind && Object.prototype.hasOwnProperty.call(ITEM_HEIGHT, kind)) {
        const id = scene.charIds![i];
        let item = this.held.get(id);
        if (!item) { item = { kind, slot: this.pool.alloc(kind) }; this.held.set(id, item); }
        const [x, y, z, rot, look] = shown;
        const table = pose.mealTray && pose.sitting;
        const burger=kind==='burger'&&!pose.sitting&&!pose.mealTray&&!pose.groceryBasket;
        const front = table ? 0.68 : look.scale * (burger?burgerHold.front:.46);
        const itemY = table ? TRAY_TABLE_Y : y + look.scale * (pose.sitting ? 0.68 : burger?burgerHold.height:.74);
        this.pool.set(kind, item.slot, x + Math.sin(rot) * front, itemY, z + Math.cos(rot) * front, rot, burger?handBurgerScale:1);
      }
    }
    for (const car of scene.cars) {
      const mesh = this.cars.get(car.id)!;
      const distance = Math.hypot(car.x - mesh.position.x, car.z - mesh.position.z);
      const blend = this.vehicleBlend(mesh.position.x,car.x,distance,distance>4 ? 1 : k,dt);
      mesh.position.x += (car.x - mesh.position.x) * blend;
      mesh.position.z += (car.z - mesh.position.z) * blend;
      placeRoadCar(mesh, mesh.position.x, mesh.position.z, angleLerp(mesh.rotation.y, car.rot, blend));
      if (car.pickup) {
        const job = car.loading;
        const elapsed = Math.min(0.25, (performance.now() - this.lastSceneAt) / 1000);
        showPickup(mesh, car.cargo ?? [], job && {
          kind: job.kind, progress: Math.min(1, job.progress + elapsed / LOAD_SECONDS),
        });
      }
      if (car.kind === 'car') setCarSignals(mesh, !!car.indicator, car.brakes ?? 0);
    }
  }

  private applyCars(scene: StreetScene) {
    const visible = new Set(scene.cars.map((c) => c.id));
    for (const [id, mesh] of this.cars)
      if (!visible.has(id)) {
        mesh.removeFromParent();
        this.cars.delete(id);
      }
    for (const car of scene.cars) {
      let mesh = this.cars.get(car.id);
      if (!mesh) {
        mesh = car.pickup ? pickupMesh(car.color) : { truck: truckMesh, van: vanMesh, scooter: scooterMesh, car: carMesh }[car.kind](car.color);
        mesh.add(vehicleLamps(car.pickup ? 'pickup' : car.kind, 0.025));
        this.game.stage.scene.add(mesh);
        this.game.street.trackRoadVehicle(mesh);
        this.cars.set(car.id, mesh);
        placeRoadCar(mesh, car.x, car.z, car.rot);
      }
    }
  }
}

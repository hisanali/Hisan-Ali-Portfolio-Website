import { LOAD_SECONDS, pickupMesh, showPickup } from '../gfx/furniture-pickup';
import { ECON } from '../config/economy';
import { TRAY_TABLE_Y } from '../gfx/characters';
import { vehicleGround } from '../world/street';
import * as THREE from 'three';
import type { Game } from '../core/game';
import type { SaveData } from '../core/state';
import { ITEM_HEIGHT, type Flights, type ItemPool } from '../gfx/items';
import type { ItemKind } from '../config/types';
import type { CharacterRenderer, Look } from '../gfx/characters';
import type { Bubbles } from '../gfx/labels';
import { carMesh, truckMesh, scooterMesh, vanMesh } from '../gfx/models';
import { setCarSignals, vehicleLamps } from '../gfx/night';
import { Player, angleLerp } from '../world/actors';
import { avatarLook, OUTFITS } from './avatar';
import { resumeRoom, type Entry } from './lobby';
import { ReactionPicker } from './reaction-picker';
import { isReaction, REACTIONS, REACTION_MS, type Reaction } from './reactions';
import type { CashPickup, Member, PlayerState, Position, SceneCharacter, StreetScene } from './types';

const pos = (p: Player): Position => ({ x: p.x, y: p.y, z: p.z, rot: p.rot, stride: p.stride });
const state = (p: Player): PlayerState => ({ pose: pos(p), carry: p.stack.items.map((i) => [i.product, i.kind]) });
const point = new THREE.Vector3();
const POSE_INTERVAL = 85;
const SCENE_INTERVAL = 150;
function syncCarry(p: Player, items: PlayerState['carry']) {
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
  private members = new Map<number, { actor: Player; info: Member; tag: HTMLElement; bubble: HTMLElement; timer?: number; target: Position; poseTimeLeft: number }>();
  private picker?: ReactionPicker;
  friends: Player[] = [];
  private chip!: HTMLButtonElement;
  private roster!: HTMLOListElement;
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

  attach(game: Game, pool: ItemPool, flights: Flights) {
    this.game = game;
    this.pool = pool;
    if (this.host) flights.onHandover = (item, from, hand, to) => {
      if (this.friends.length) this.send({ type: 'handover', item, from: from.toArray(), hand: hand.toArray(), to: to.toArray() });
    };
    for (const m of this.entry.welcome.players) this.add(m);
    const socket = this.entry.socket;
    socket.onmessage = (e) => {
      this.lastReceived = performance.now();
      const m = JSON.parse(e.data);
      if (m.type === 'joined') {
        this.add(m.member);
        this.sendPose(true);
        if (this.host) game.persist(true);
      } else if (m.type === 'left') {
        // Bank their last stack before retiring the actor from the simulation.
        if (this.host) game.persist(true);
        const member = this.members.get(m.number);
        member?.actor.stack.clear();
        clearTimeout(member?.timer);
        member?.tag.remove();
        this.members.delete(m.number);
        this.updateRoster();
      } else if (m.type === 'reaction' && isReaction(m.id)) {
        this.showReaction(m.number, m.id);
      } else if (m.type === 'pose') {
        const member = this.members.get(m.number);
        if (member) {
          member.target = m.pose;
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
        game.applyRoomSave(m.world);
        this.applyPlayers(m.players);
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
    socket.onclose = () => {
      this.live = false;
      game.input.release();
      if (this.leaving) return;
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
    this.roster = document.createElement('ol');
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
      <h3 id="room-players">Online players <small></small></h3><ol role="list" aria-labelledby="room-players"></ol>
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
    this.friends = [...this.members].filter(([n]) => n !== this.entry.welcome.number).map(([, v]) => v.actor);
    if (!this.roster) return;
    const list = this.panel.querySelector('ol')!;
    this.panel.querySelector('#room-players small')!.textContent = this.live ? this.members.size + '/6' : '';
    list.replaceChildren();
    this.roster.replaceChildren();
    if (!this.live) return;
    // Returning players keep their room identity. Display only those here now, numbered from one.
    const online = [...this.members.values()].map(m => m.info).sort((a, b) => a.number - b.number);
    for (const [index, { number, profile }] of online.entries()) {
      const row = document.createElement('li');
      const ordinal = document.createElement('span');
      ordinal.className = 'roster-number';
      ordinal.textContent = (index + 1) + '.';
      const name = document.createElement('bdi');
      name.textContent = profile.name;
      row.append(ordinal, name);
      row.style.setProperty('--accent', OUTFITS[profile.outfit].color);
      this.roster.append(row.cloneNode(true));
      if (number === this.entry.welcome.number) row.append(' (you)');
      list.append(row);
    }
  }
  private add(info: Member) {
    if (this.members.has(info.number)) return;
    const me = info.number === this.entry.welcome.number;
    const actor = me ? this.game.player : new Player(this.pool);
    actor.look = avatarLook(info.profile);
    const pose = info.state?.pose || {
      x: 8 + ((info.number - 1) % 3) * 1.0,
      y: 0,
      z: 1.6 + Math.floor(((info.number - 1) % 6) / 3),
      rot: Math.PI,
      stride: 0,
    };
    Object.assign(actor, pose);
    if (info.state) syncCarry(actor, info.state.carry);
    const tag = document.createElement('div');
    tag.className = 'player-tag';
    const label = document.createElement(me ? 'button' : 'span');
    label.className = 'player-name';
    label.style.setProperty('--accent', OUTFITS[info.profile.outfit].color);
    if (me) {
      label.setAttribute('aria-label', 'Choose a reaction for ' + info.profile.name);
    } else {
      const name = document.createElement('bdi');
      name.textContent = info.profile.name.trim().split(/\s+/)[0];
      label.append(name);
      label.title = info.profile.name;
    }
    const bubble = document.createElement('span');
    bubble.className = 'player-reaction';
    bubble.setAttribute('role', 'img');
    bubble.hidden = true;
    tag.append(label, bubble);
    document.getElementById('float-layer')!.append(tag);
    this.members.set(info.number, { actor, info, tag, bubble, target: pose, poseTimeLeft: 0 });
    if (info.reaction && isReaction(info.reaction.id)) this.showReaction(info.number, info.reaction.id, info.reaction.remaining);
    if (label instanceof HTMLButtonElement) {
      this.picker = new ReactionPicker(this.game, label, (id) => {
        if (!this.connected) return;
        this.showReaction(info.number, id);
        this.send({ type: 'reaction', id });
      });
    }
    this.updateRoster();
  }

  private showReaction(number: number, id: Reaction, duration = REACTION_MS) {
    const member = this.members.get(number);
    if (!member) return;
    clearTimeout(member.timer);
    member.bubble.textContent = REACTIONS[id].emoji;
    member.bubble.setAttribute('aria-label', member.info.profile.name + ' · ' + REACTIONS[id].label);
    member.bubble.hidden = false;
    member.timer = window.setTimeout(() => { member.bubble.hidden = true; }, duration);
  }

  get connected() {
    return this.live && this.entry.socket.readyState === WebSocket.OPEN;
  }
  private send(message: object) {
    if (this.connected) this.entry.socket.send(JSON.stringify(message));
  }
  private depart() {
    this.send({ type: 'depart', pose: pos(this.game.player) });
  }
  private sendPose(force: boolean) {
    const pose = pos(this.game.player);
    const serial = [pose.x, pose.y, pose.z, pose.rot, pose.stride].map((v) => v.toFixed(2)).join('/');
    if (force || serial !== this.lastPose) {
      this.lastPose = serial;
      this.send({ type: 'pose', pose });
    }
  }
  advance(dt: number) {
    for (const [n, member] of this.members) {
      if (n === this.entry.welcome.number) continue;
      const { actor, target } = member;
      const snap = member.poseTimeLeft <= dt || Math.hypot(target.x - actor.x, target.z - actor.z) > 3;
      const k = snap ? 1 : dt / member.poseTimeLeft;
      member.poseTimeLeft = Math.max(0, member.poseTimeLeft - dt);
      actor.x += (target.x - actor.x) * k;
      actor.z += (target.z - actor.z) * k;
      actor.y += (target.y - actor.y) * k;
      actor.rot = angleLerp(actor.rot, target.rot, k);
      actor.animate(dt, target.stride, 4);
    }
    const now = performance.now();
    if (now >= this.heartbeat) {
      this.heartbeat = now + 8000;
      if (now - this.lastReceived > 35000) {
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
    this.send({ type: 'save', world, players: this.players(), restart });
  }

  action(action: string, id: string, scope: string) {
    if (
      this.host ||
      !['upgrade', 'train', 'claim', 'daily', 'weekly', 'contract', 'branch', 'regional', 'style', 'ipo'].includes(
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
    for (const [n, { actor, tag }] of this.members) {
      if (n !== this.entry.welcome.number) actor.draw(chars, dt);
      point.set(actor.x, actor.y + 1.9, actor.z).project(stage.camera);
      tag.hidden = Math.abs(point.x) > 1 || Math.abs(point.y) > 1 || point.z < 0 || point.z > 1;
      if (!tag.hidden) {
        const x = (point.x + 1) * stage.width / 2, y = (1 - point.y) * stage.height / 2;
        tag.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
        if (n === this.entry.welcome.number) this.picker?.position(x, y);
      }
    }
  }
  screenSeconds() {
    if (this.host || this.scene?.screenClock === undefined) return this.game.save.clock * ECON.day.length;
    return this.scene.screenClock * ECON.day.length + Math.min(0.32, (performance.now() - this.lastSceneAt) / 1000);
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
      const kind = pose.heldItem;
      if (kind && Object.prototype.hasOwnProperty.call(ITEM_HEIGHT, kind)) {
        const id = scene.charIds![i];
        let item = this.held.get(id);
        if (!item) { item = { kind, slot: this.pool.alloc(kind) }; this.held.set(id, item); }
        const [x, y, z, rot, look] = shown;
        const table = pose.mealTray && pose.sitting;
        const front = table ? 0.68 : look.scale * 0.46;
        const itemY = table ? TRAY_TABLE_Y : y + look.scale * (pose.sitting ? 0.68 : 0.74);
        this.pool.set(kind, item.slot, x + Math.sin(rot) * front, itemY, z + Math.cos(rot) * front, rot);
      }
    }
    for (const car of scene.cars) {
      const mesh = this.cars.get(car.id)!;
      const blend = Math.hypot(car.x - mesh.position.x, car.z - mesh.position.z) > 4 ? 1 : k;
      mesh.position.x += (car.x - mesh.position.x) * blend;
      mesh.position.z += (car.z - mesh.position.z) * blend;
      mesh.position.y = vehicleGround(mesh.position.z);
      mesh.rotation.y = angleLerp(mesh.rotation.y, car.rot, blend);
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
        this.cars.set(car.id, mesh);
        mesh.position.set(car.x, vehicleGround(car.z), car.z);
        mesh.rotation.y = car.rot;
      }
    }
  }
}

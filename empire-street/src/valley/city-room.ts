// The city people explore together. Every shop is open and nobody runs one, so there is no host, no
// money and nothing to save: only who is here, where they are, what they say and what they carry.

import * as THREE from 'three';
import { bus } from '../core/state';
import type { ItemKind } from '../config/types';
import type { CharacterRenderer } from '../gfx/characters';
import type { Bubbles } from '../gfx/labels';
import { OUTFITS, portraitUrl } from '../online/looks';
import { CityFull, connect, type Entry, PlayerConnected, returnToLobby } from '../online/lobby';
import { me, profileOf } from '../online/me';
import { findCity } from '../online/meet';
import { food, syncCarry } from '../online/room';
import { SESSION_MOVED } from '../online/session';
import { FRIEND_REACH, friendDistance } from '../online/reactions';
import type { Position, ValleyState } from '../online/types';
import { SPAWN } from './plan';
import type { Friend } from './friends';
import { layer, type Mate, ValleyRoom } from './room';
import { Valley } from './valley';

/** Poses arrive together, this often, in milliseconds. */
const BEAT = 105;
/** Somebody who was here a moment ago carries on from where they stood. */
const FRESH = 30 * 60_000;
const button = (name: string, text: string, press: () => void) => { const b = document.createElement('button'); b.type = 'button'; b.className = name; b.textContent = text; b.onclick = press; return b; };

/** The new city, shared, with nothing to run. */
export function openCityRoom(entry: Entry, host: HTMLElement, ui: HTMLElement, params: URLSearchParams, floats: HTMLElement) {
  ValleyRoom.keep = 'empire-city-visit';
  const room = new CityRoom(entry), valley = new Valley(host, ui, params, floats, room);
  room.attach(valley);
  return valley;
}

export class CityRoom extends ValleyRoom {
  override readonly city = true;
  /** Anybody may walk in, or only those with the code. */
  readonly open: boolean;
  private card!: HTMLElement; private looking?: Mate; private trying = false; private cardAt = 0;

  constructor(entry: Entry) {
    super(entry);
    this.open = !!entry.welcome.open; this.size = entry.welcome.size ?? 20; this.every = BEAT; this.hear(entry);
  }
  private hear(entry: Entry) { this.skew = (entry.welcome.now ?? Date.now()) - Date.now(); }
  protected override get seat() { return this.open ? 'public' : this.code; }
  override get entrance() {
    const was = ValleyRoom.notes(), i = this.myNumber - 1, a = i * 2.4, r = 1.15 * Math.sqrt(i);
    if (Date.now() - was.at < FRESH && Number.isFinite(was.x + was.z + was.rot)) return { x: was.x, z: was.z, rot: was.rot };
    return { x: SPAWN.x + Math.sin(a) * r, z: SPAWN.z + Math.cos(a) * r, rot: SPAWN.rot };
  }

  // ---- coming and going --------------------------------------------------------------------------
  protected override closed(code: number) {
    if (this.leaving) return;
    this.live = false;
    if (code === SESSION_MOVED) { this.leaving = true; if (this.open) location.replace(location.pathname); else returnToLobby(this.code, 'valley'); return; }
    if (!document.hidden) this.comeBack();
  }
  /** Walk on while the connection is put back; the others are picked up again where they are by then. */
  protected override comeBack() {
    if (this.trying) return; this.trying = true; this.list();
    this.status.textContent = 'Reconnecting…'; this.status.hidden = false;
    const again = async (wait: number) => {
      await new Promise(done => setTimeout(done, wait));
      // Hidden again: it is tried afresh when the player comes back.
      if (this.leaving || document.hidden) { this.trying = false; return; }
      try {
        const entry = await this.rejoin(); this.trying = false;
        if (this.leaving || document.hidden) { entry.socket.close(1000, 'Away'); return; }
        this.rejoined(entry);
      } catch (e) {
        if (e instanceof PlayerConnected) { this.trying = false; this.closed(SESSION_MOVED); return; }
        this.status.textContent = e instanceof CityFull ? 'This city is full. Waiting for a place…' : 'Reconnecting…';
        void again(Math.min(10_000, wait * 1.8 + 300));
      }
    };
    void again(400);
  }
  private async rejoin() {
    const { name, look } = me(), profile = this.mates.get(this.myNumber)?.info.profile ?? profileOf(name, look);
    try { return await connect(this.code, profile, true, false, 'meet'); }
    catch (e) { if (this.open && e instanceof CityFull) return findCity(true, false); throw e; }
  }
  private rejoined(entry: Entry) {
    for (const m of this.others()) this.drop(m.info.number);
    const mine = this.mates.get(this.myNumber)!, now = entry.welcome.players.find(p => p.number === entry.welcome.number);
    this.mates.delete(this.myNumber); this.entry = entry; this.code = entry.code; this.myNumber = entry.welcome.number; this.hear(entry);
    if (now) mine.info = now; else mine.info.number = this.myNumber;
    this.mates.set(this.myNumber, mine);
    this.live = true; this.heard = performance.now(); this.status.hidden = true; this.listen();
    for (const m of entry.welcome.players) this.add(m);
    this.lastState = ''; this.sendPose(true); this.sendState(); this.list();
  }

  protected override receive(m: any) {
    const mate = this.mates.get(m.number);
    switch (m.type) {
      case 'poses':
        for (const p of m.list as { number: number; pose: Position; braking?: boolean; water?: any }[]) {
          const who = p.number !== this.myNumber && this.mates.get(p.number); if (!who) continue;
          this.aim(who, p.pose); who.actor.waterPose = p.water; who.info.braking = p.braking;
        }
        return;
      case 'renamed':
        if (!mate) return;
        mate.info.profile = { ...mate.info.profile, name: m.name };
        if (mate.friend) { mate.friend.name = m.name; mate.friend.tag.querySelector('bdi')!.textContent = m.name; }
        this.list(); return;
      case 'hushed': bus.emit('toast', { text: 'Several people reported you, so your chat is off for a while.', kind: 'red' }); this.chat.refused('hushed'); return;
      case 'reported': bus.emit('toast', { text: 'Thank you. The report has been sent.', kind: 'blue' }); return;
      case 'given': {
        const { player } = this.valley, to = this.mates.get(m.to); if (!m.ok) { bus.emit('toast', { text: 'They have moved off. Try again nearby.', kind: 'blue' }); return; }
        if (to) player.reachToward(to.actor.x, to.actor.z);
        player.stack.remove(m.product, new THREE.Vector3()); this.sendState(); return;
      }
      case 'give': {
        const from = this.mates.get(m.from), { player } = this.valley; if (!from || this.muted(from) || player.stack.count >= this.valley.hands) return;
        from.actor.reachToward(player.x, player.z);
        player.give(m.product, m.kind as ItemKind, new THREE.Vector3(from.actor.x, from.actor.y + 1, from.actor.z)); this.sendState();
        this.valley.say(`${from.info.profile.name} gave you something`); return;
      }
      default: super.receive(m);
    }
  }
  protected override carrying(): Partial<ValleyState> {
    const { items } = this.valley.player.stack; return items.length ? { carry: items.slice(0, 12).map(i => [i.product, i.kind] as [string, ItemKind]) } : {};
  }
  protected override tell(m: Mate, s: ValleyState) { super.tell(m, s); syncCarry(m.actor, s.carry ?? []); }

  // ---- no business -------------------------------------------------------------------------------
  override checkpoint() { /* nothing is kept but where the player is */ }
  override collectedCash() { /* there is no money */ }
  override action() { return false; }
  /** Everyone's own game fills the shops; only the people are shared. */
  override drawShops(_chars: CharacterRenderer, _bubbles: Bubbles, _dt: number, sites: () => void) { sites(); }

  // ---- other people ------------------------------------------------------------------------------
  /** Tapping somebody shows who they are and what can be done together. */
  override meet(f: Friend) { const m = this.others().find(o => o.friend === f); if (m) this.look(m); }
  private look(m?: Mate) {
    this.looking = m; this.card.hidden = !m; if (!m) return;
    const { valley } = this, { profile, number, character } = m.info, p = valley.player, top = p.stack.items[p.stack.count - 1], hush = this.muted(m);
    const slot = character ?? profile.character ?? Object.keys(OUTFITS).indexOf(profile.outfit) * 2 + (profile.gender === 'female' ? 1 : 0);
    const face = document.createElement('img'), who = document.createElement('div'), name = document.createElement('strong'), note = document.createElement('span'), all = document.createElement('div');
    face.src = portraitUrl(slot); face.alt = ''; name.textContent = profile.name; who.className = 'person-name'; note.className = 'person-far'; who.append(name, note); all.className = 'person-do';
    const done = (press: () => void) => () => { press(); this.look(); };
    all.append(button('person-main', 'Walk to them', done(() => valley.follow(m.friend!))));
    all.append(button('', 'Go straight there', () => { const why = this.drawn(m); if (why) valley.say(why); else this.look(); }));
    all.append(button('', '👋 Wave', done(() => this.react('wave'))));
    if (top) all.append(button('', food.has(top.kind) ? 'Share food' : 'Hand it over', done(() => this.hand(m))));
    all.append(button('person-quiet', hush ? 'Hear them again' : 'Mute', () => { this.hush(m, !hush); this.look(m); }));
    all.append(button('person-quiet', 'Report', () => this.askReport(m)));
    this.card.replaceChildren(face, who, button('person-close', '✕', () => this.look()), all);
    this.card.querySelector('.person-close')!.setAttribute('aria-label', 'Close');
    this.card.setAttribute('aria-label', profile.name); this.cardAt = 0; this.far(number);
  }
  /** How far off they are, kept up to date while the card is open. */
  private far(number: number) {
    const m = this.mates.get(number), note = this.card.querySelector('.person-far'); if (!m || !note) return;
    const p = this.valley.whereabouts, d = Math.hypot(m.actor.x - p.x, m.actor.z - p.z);
    note.textContent = m.friend?.note ?? (d < 8 ? 'Right beside you' : `${Math.round(d / 5) * 5} m away`);
  }
  private askReport(m: Mate) {
    const all = this.card.querySelector('.person-do')!, ask = document.createElement('p');
    ask.textContent = `Report ${m.info.profile.name} for a bad name, bad words or bothering people? You will not see their messages any more.`;
    all.replaceChildren(ask, button('person-main', 'Send report', () => { this.send({ type: 'report', number: m.info.number }); this.hush(m, true); this.look(); }), button('', 'Cancel', () => this.look(m)));
  }
  /** Straight to somebody's side. Says why not, if it can't be done. */
  private drawn(m: Mate) {
    const a = m.actor;
    if (a.aboard || a.shopExit || a.waterPose || m.info.valley?.aboard) return `${m.info.profile.name} can't be reached just now`;
    if (!this.valley.free) return 'Get out or stand up first';
    this.valley.jumpTo(a.x - Math.sin(a.rot) * 1.4, a.z - Math.cos(a.rot) * 1.4); this.sendPose(true); return undefined;
  }
  private hand(m: Mate) {
    const { player } = this.valley, top = player.stack.items[player.stack.count - 1]; if (!top) return;
    if (friendDistance(player, m.actor) > FRIEND_REACH) { bus.emit('toast', { text: 'Move closer to hand it over.', kind: 'blue' }); return; }
    if (m.actor.unavailable || m.actor.stack.count >= this.valley.hands) { bus.emit('toast', { text: 'Their hands are full.', kind: 'blue' }); return; }
    this.sendPose(true); this.send({ type: 'give', to: m.info.number, product: top.product, kind: top.kind });
  }

  protected override drop(number: number) { if (this.looking?.info.number === number) this.look(); super.drop(number); }
  override draw(hush: boolean) {
    super.draw(hush); const now = performance.now();
    if (this.looking && now > this.cardAt) { this.cardAt = now + 500; this.far(this.looking.info.number); }
  }
  protected override mount() {
    super.mount();
    const { panel, open } = this, $ = <T extends HTMLElement>(s: string) => panel.querySelector<T>(s)!;
    this.card = document.createElement('section'); this.card.className = 'person'; this.card.hidden = true; document.getElementById('ui')!.append(this.card);
    layer().classList.add('shared-city');
    $('h2').textContent = open ? 'Explore together' : 'Your private city';
    const [how, more] = panel.querySelectorAll<HTMLElement>(':scope > p');
    how.textContent = open ? 'Everybody here walked in from somewhere else. Say hello with the ready-made words, or tap a name.' : 'Share this code with up to nineteen friends. The same code opens this city again.';
    if (open) $('.invite-code').hidden = true;
    more.textContent = 'Tap a name here or in the city to find somebody, wave, hand over food, mute or report them.';
    $('.saved-note').hidden = true; $('.leave-room').textContent = 'Leave the city';
  }
  protected override label() { return this.live ? `${this.mates.size}/${this.size}` : '…'; }
  protected override picked(m: Mate) { this.panel.close(); this.look(m); }
}

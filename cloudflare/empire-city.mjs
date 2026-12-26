// The city people explore together. Nobody runs it and nothing in it is saved: every browser looks after
// its own shops, and this only passes on where people are, what they do and what they say. The same room
// object holds it. A public city is found for the visitor; a private one is opened with its code.
import { cleanName, cleanText, EMOJI, PACE, PHRASES } from '../empire-street/src/config/chat.ts';
import { ITEM_KINDS } from '../empire-street/src/config/kinds.ts';
import { canReply, friendDistance, FRIEND_REACH, isReaction, REACTION_MS } from '../empire-street/src/online/reactions.ts';
import { PLAYER_CONNECTED, SESSION_MOVED, SESSION_TIMEOUT_MS } from '../empire-street/src/online/session.ts';
import { poseOK, valleyState } from './empire-protocol.mjs';

/** People in one city before the next visitor is shown into another. */
export const CITY_SIZE = 20;
/** How many public cities there can be at once. */
export const CITIES = 40;
/** The code a full city closes with; the game then asks for another. */
export const CITY_FULL = 4012;
/** Positions are gathered up and sent to everybody together, this often. */
const BEAT = 100;
/** This many different people have to report somebody before their words stop being passed on, for an hour. */
const REPORTS = 3, HOUR = 3_600_000;
/** More messages in a second than any game sends. */
const FLOOD = 60;

/** A short stand-in for a player's private token, safe to show to others. */
export function tagOf(token) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const ch of token) { const c = ch.charCodeAt(0); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
const send = (socket, text) => { if (socket.readyState === 1) socket.send(text); };
const product = (value) => typeof value === 'string' && /^[\w-]{1,35}$/.test(value);
/** Food and shopping in somebody's hands, for the others to see. */
const carried = (list) => Array.isArray(list) && list.length <= 12 && list.every(it => Array.isArray(it) && it.length === 2 && product(it[0]) && ITEM_KINDS.includes(it[1])) ? list.map(([a, b]) => [a, b]) : undefined;

export class RoomCity {
  constructor(room) { this.room = room; this.moved = new Map(); this.said = new Map(); this.busy = new Map(); }
  get sql() { return this.room.sql; }
  /** Tables only a city needs, made when one is opened. */
  open(kind) {
    this.sql.exec('INSERT OR IGNORE INTO room (id) VALUES (1)');
    this.sql.exec('INSERT OR IGNORE INTO room_map VALUES (1,?)', kind);
    this.sql.exec('CREATE TABLE IF NOT EXISTS city_count (id INTEGER PRIMARY KEY, next INTEGER NOT NULL)');
  }
  /** Kept in every kind of room, and made the first time a room needs it. */
  get reports() {
    if (!this.reporting) { this.sql.exec('CREATE TABLE IF NOT EXISTS city_reports (tag TEXT, by TEXT, at INTEGER, PRIMARY KEY (tag, by))'); this.reporting = true; }
    return this.sql;
  }
  here() {
    const now = Date.now();
    return this.room.sockets().filter(s => { const a = s.deserializeAttachment(); return now - Math.max(a.lastPing, this.busy.get(a.number)?.at ?? 0) < SESSION_TIMEOUT_MS; });
  }
  tell(message, except) { const text = JSON.stringify(message); for (const s of this.room.sockets()) if (s !== except) send(s, text); }
  /** Whether enough people have reported somebody lately. */
  hushed(tag) { return this.reports.exec('SELECT COUNT(*) AS n FROM city_reports WHERE tag=? AND at>?', tag, Date.now() - HOUR).one().n >= REPORTS; }
  member(a) {
    const left = a.reaction ? a.reaction.until - Date.now() : 0, latest = this.moved.get(a.number);
    return { number: a.number, tag: a.tag, profile: a.profile, character: a.character, pose: latest?.pose ?? a.pose, braking: a.braking, water: a.water, valley: a.valley, voice: a.voice, state: null,
      reaction: left > 0 ? { id: a.reaction.id, remaining: left, paired: !!a.reaction.paired } : undefined };
  }

  hello(s, m, profile, character) {
    const tag = tagOf(m.token), others = [], now = Date.now();
    let number;
    for (const peer of this.room.sockets()) {
      const a = peer.deserializeAttachment(), fresh = now - Math.max(a.lastPing, this.busy.get(a.number)?.at ?? 0) < SESSION_TIMEOUT_MS;
      if (a.tag === tag) {
        // The same player again: a second window has to be asked for, a dropped connection just carries on.
        if (fresh && m.resume !== true && m.takeover !== true) return s.close(PLAYER_CONNECTED, 'You are already in the city in another window.');
        number = a.number; this.retire(peer, m.resume === true ? 4001 : SESSION_MOVED, 'You continued in another window.'); this.tell({ type: 'left', number });
      } else if (!fresh) this.lose(peer);
      else others.push(peer);
    }
    if (others.length >= CITY_SIZE) return s.close(CITY_FULL, 'This city is full.');
    number ??= this.sql.exec('INSERT INTO city_count VALUES (1,2) ON CONFLICT (id) DO UPDATE SET next=next+1 RETURNING next').one().next - 1;
    const a = { number, tag, city: true, lastPing: now, character, pose: poseOK(m.pose) ? m.pose : undefined, valley: undefined,
      profile: { ...profile, name: this.hushed(tag) ? `Guest ${number}` : cleanName(profile.name, number) } };
    s.serializeAttachment(a);
    const open = this.room.city() === 'public';
    send(s, JSON.stringify({ type: 'welcome', map: 'meet', open, size: CITY_SIZE, now, number, host: false, world: null, players: this.room.sockets().map(p => this.member(p.deserializeAttachment())) }));
    this.tell({ type: 'joined', member: this.member(a) }, s);
  }

  message(s, a, m) {
    const now = Date.now(), busy = this.busy.get(a.number) ?? { at: now, from: now, count: 0 };
    if (now - busy.from > 1000) { busy.from = now; busy.count = 0; }
    busy.at = now; this.busy.set(a.number, busy);
    if (++busy.count > FLOOD) { this.lose(s, 1008, 'Too many messages'); return; }
    if (this.room.voice.act(s, a, m)) return;
    switch (m.type) {
      case 'ping': s.serializeAttachment({ ...a, lastPing: now }); for (const peer of this.room.sockets()) { const p = peer.deserializeAttachment(); if (now - Math.max(p.lastPing, this.busy.get(p.number)?.at ?? 0) > SESSION_TIMEOUT_MS) this.lose(peer); } return send(s, '{"type":"pong"}');
      case 'pose': {
        if (!poseOK(m.pose)) return;
        const { x, y, z, rot, stride, cycling } = m.pose;
        this.moved.set(a.number, { socket: s, pose: { x, y, z, rot, stride, ...(cycling ? { cycling: true } : {}) }, braking: m.braking === true || undefined, water: ['swim', 'jump', 'climb'].includes(m.water) ? m.water : undefined });
        this.beat ??= setTimeout(() => this.flush(), BEAT);
        return;
      }
      case 'valley': {
        const valley = valleyState(m.state); if (!valley) return;
        const carry = m.state.carry === undefined ? undefined : carried(m.state.carry); if (carry?.length) valley.carry = carry;
        s.serializeAttachment({ ...a, valley });
        return this.tell({ type: 'valley', number: a.number, state: valley }, s);
      }
      case 'character':
        if (!Number.isInteger(m.slot) || m.slot < 0 || m.slot >= 14 || m.slot === a.character) return;
        s.serializeAttachment({ ...a, character: m.slot });
        return this.tell({ type: 'character', number: a.number, slot: m.slot }, s);
      case 'reaction': return this.react(s, a, m, now);
      case 'say': return this.say(s, a, m, now);
      case 'give': {
        const to = this.room.sockets().find(p => p.deserializeAttachment().number === m.to), from = this.moved.get(a.number)?.pose ?? a.pose;
        const b = to?.deserializeAttachment(), at = b && (this.moved.get(b.number)?.pose ?? b.pose);
        const ok = to && to !== s && from && at && product(m.product) && ITEM_KINDS.includes(m.kind) && friendDistance(from, at) <= FRIEND_REACH + 1;
        if (ok) send(to, JSON.stringify({ type: 'give', from: a.number, product: m.product, kind: m.kind }));
        return send(s, JSON.stringify({ type: 'given', ok: !!ok, to: m.to, product: m.product, kind: m.kind }));
      }
      case 'report': return this.report(s, a, m, now);
    }
  }
  /** Somebody would like a player looked at. Enough different people asking takes their name and voice away for a while. */
  report(s, a, m, now) {
    const peer = this.room.sockets().find(p => p.deserializeAttachment().number === m.number), b = peer?.deserializeAttachment();
    if (!b || b.tag === a.tag) return;
    const before = this.hushed(b.tag);
    this.reports.exec('DELETE FROM city_reports WHERE at<=?', now - HOUR);
    this.reports.exec('INSERT OR REPLACE INTO city_reports VALUES (?,?,?)', b.tag, a.tag, now);
    send(s, '{"type":"reported"}');
    if (before || !this.hushed(b.tag)) return;
    const name = `Guest ${b.number}`;
    peer.serializeAttachment({ ...b, profile: { ...b.profile, name } });
    this.tell({ type: 'renamed', number: b.number, name });
    send(peer, '{"type":"hushed"}'); this.room.voice.hush(peer);
  }
  /** Everybody who has moved since the last time, in one message. */
  flush() {
    this.beat = undefined;
    const list = [];
    for (const [number, { socket, pose, braking, water }] of this.moved) {
      const a = socket.deserializeAttachment(); if (a?.number !== number) continue;
      socket.serializeAttachment({ ...a, pose, braking, water });
      list.push({ number, pose, braking, water });
    }
    this.moved.clear();
    if (list.length) this.tell({ type: 'poses', list });
  }
  react(s, a, m, now) {
    if (!isReaction(m.id)) return;
    const pose = poseOK(m.pose) ? m.pose : null, gesture = m.id === 'hug' || m.id === 'hands';
    let match, nearest = Infinity;
    if (pose && canReply(m.id) && (!gesture || Number.isInteger(m.replyTo))) for (const peer of this.room.sockets()) {
      const b = peer.deserializeAttachment(), prior = b.reaction, at = this.moved.get(b.number)?.pose ?? b.pose;
      if (peer === s || (m.replyTo != null && m.replyTo !== b.number) || !at || prior?.id !== m.id || prior.until <= now || prior.paired) continue;
      const d = friendDistance(pose, at); if (d <= FRIEND_REACH && d < nearest) { match = peer; nearest = d; }
    }
    if (gesture && m.replyTo != null && !match) return;
    s.serializeAttachment({ ...a, reaction: { id: m.id, until: now + REACTION_MS, paired: !!match } });
    this.tell({ type: 'reaction', number: a.number, id: m.id }, s);
    if (!match) return;
    const b = match.deserializeAttachment(); match.serializeAttachment({ ...b, reaction: { ...b.reaction, paired: true } });
    this.tell({ type: 'reactionPair', id: m.id, first: b.number, second: a.number });
  }
  /** Ready-made words anywhere; typed ones only among people who share a code. */
  say(s, a, m, now) {
    const out = says(m, this.room.city() !== 'public'); if (!out) return;
    const recent = (this.said.get(a.number) ?? []).filter(t => now - t < PACE.within);
    if (recent.length >= PACE.messages) return send(s, '{"type":"unsaid","why":"pace"}');
    if (this.hushed(a.tag)) return send(s, '{"type":"unsaid","why":"hushed"}');
    recent.push(now); this.said.set(a.number, recent);
    this.tell({ type: 'said', number: a.number, ...out });
  }

  retire(s, code, why) { const n = s.deserializeAttachment()?.number; s.serializeAttachment({ retired: true }); this.forget(n); try { s.close(code, why); } catch { /* already gone */ } }
  forget(number) { this.moved.delete(number); this.said.delete(number); this.busy.delete(number); }
  /** Somebody has gone, or has not been heard of for too long. */
  lose(s, code = 4001, why = 'Reconnecting') { const number = s.deserializeAttachment()?.number; if (!number) return; this.retire(s, code, why); this.tell({ type: 'left', number }); }
}
/** One chat message as it is passed on, or nothing when it is not fit to be. */
export function says(m, typed) {
  if (Number.isInteger(m.phrase) && m.phrase >= 0 && m.phrase < PHRASES.length) return { phrase: m.phrase };
  if (Number.isInteger(m.emoji) && m.emoji >= 0 && m.emoji < EMOJI.length) return { emoji: m.emoji };
  const text = typed && typeof m.text === 'string' && m.text.length <= 600 ? cleanText(m.text) : '';
  return text ? { text } : undefined;
}

/** `GET /api/empire/city` finds a city with room in it; a WebSocket on `/api/empire/city/N` walks in. */
export async function publicCity(request, rooms, path, reply) {
  const at = path.match(/^\/api\/empire\/city(?:\/(\d{1,2}))?$/); if (!at) return reply({ error: 'Not found' }, 404);
  const city = (n) => rooms.get(rooms.idFromName('public-' + n));
  if (at[1]) {
    const n = Number(at[1]); if (n < 1 || n > CITIES || request.headers.get('Upgrade') !== 'websocket') return reply({ error: 'No such city.' }, 404);
    return city(n).fetch(request);
  }
  const skip = Number(new URL(request.url).searchParams.get('after')) || 0;
  for (let n = skip + 1; n <= CITIES; n++) {
    const { here } = await (await city(n).fetch('https://room/open', { method: 'POST' })).json();
    if (here < CITY_SIZE) return reply({ city: n, here, size: CITY_SIZE });
  }
  return reply({ error: 'Every city is full just now. Try again in a minute.' }, 503);
}

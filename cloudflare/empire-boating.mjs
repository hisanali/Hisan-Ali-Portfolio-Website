import { boatAction, boatExit, freshBoat, nearBoat, unseatBoat } from '../empire-street/src/config/boating.ts';
import { SESSION_TIMEOUT_MS } from '../empire-street/src/online/session.ts';

// Both seats and the current glide survive Worker hibernation. Motion between strokes is local.
export class RoomBoat {
  constructor(room) {
    this.room = room;
    room.sql.exec('CREATE TABLE IF NOT EXISTS garden_boat (id INTEGER PRIMARY KEY, state TEXT NOT NULL)');
    room.sql.exec(
      'CREATE TABLE IF NOT EXISTS boat_reconnect (player INTEGER PRIMARY KEY, expires INTEGER NOT NULL)',
    );
    this.updateExpiry();
  }
  updateExpiry() {
    this.nextExpiry = this.room.sql.exec('SELECT MIN(expires) AS next FROM boat_reconnect').one().next ?? Infinity;
  }
  reserve(n) {
    const expires = Date.now() + 20000;
    this.room.sql.exec('INSERT OR REPLACE INTO boat_reconnect VALUES(?,?)', n, expires);
    this.nextExpiry = Math.min(this.nextExpiry, expires);
  }
  reclaim(n, automatic) {
    const ticket = this.room.sql.exec('SELECT expires FROM boat_reconnect WHERE player=?', n).toArray()[0];
    if (!ticket) return false;
    this.room.sql.exec('DELETE FROM boat_reconnect WHERE player=?', n);
    this.updateExpiry();
    return automatic && Date.now() < ticket.expires;
  }
  save(state, now) {
    this.room.sql.exec('INSERT OR REPLACE INTO garden_boat VALUES(1,?)', JSON.stringify(state));
    for (const ws of this.room.sockets()) {
      if (ws.readyState === 1 && ws.deserializeAttachment().boating)
        ws.send(JSON.stringify({ type: 'boating', state, now }));
    }
  }
  sync() {
    const now = Date.now(),
      row = this.room.sql.exec('SELECT state FROM garden_boat WHERE id=1').toArray()[0];
    const state = row ? JSON.parse(row.state) : freshBoat();
    if (state.helm) {
      const active = this.room.sockets(),
        revision = state.revision;
      for (const n of [...state.seats]) {
        if (!n) continue;
        const ws = active.find((peer) => peer.deserializeAttachment().number === n);
        const a = ws?.deserializeAttachment();
        if (!a?.boatSeat || now - (a.lastPing ?? a.seen) > SESSION_TIMEOUT_MS) {
          const ticket = this.room.sql.exec('SELECT expires FROM boat_reconnect WHERE player=?', n).toArray()[0];
          if (!a && ticket && ticket.expires > now) continue;
          unseatBoat(state, n, Math.min(ticket?.expires ?? now, now));
          if (a?.boatSeat) ws.serializeAttachment({ ...a, boatSeat: false });
        }
      }
      if (state.revision !== revision) this.save(state, now);
    }
    if (now >= this.nextExpiry) {
      this.room.sql.exec('DELETE FROM boat_reconnect WHERE expires<=?', now);
      this.updateExpiry();
    }
    return { state, now };
  }
  act(ws, event) {
    const { state, now } = this.sync(),
      player = ws.deserializeAttachment(),
      n = player.number;
    const board = event.action === 'board',
      former = state.seats.indexOf(n);
    const canBoard =
      !board ||
      (player.pose &&
        nearBoat(player.pose) &&
        !player.pose.cycling &&
        !player.driver &&
        !player.kite &&
        !player.trainSeat &&
        !player.rest &&
        !player.water &&
        !player.car?.driving &&
        !this.room.sockets().some((s) => {
          const a = s.deserializeAttachment();
          return a.car?.guest === n || a.driver === n;
        }));
    if (!canBoard || !boatAction(state, event.action, n, now, event.heading)) {
      ws.send(JSON.stringify({ type: 'boating', state, now, denied: true }));
      return;
    }
    if (board || event.action === 'leave') {
      const seat = state.seats.indexOf(n),
        pose = boatExit(board ? seat : former);
      ws.serializeAttachment({ ...player, boatSeat: seat >= 0, pose });
      const saved = this.room.playerState(n) ?? { carry: [] };
      saved.pose = pose;
      this.room.sql.exec('UPDATE players SET state=? WHERE number=?', JSON.stringify(saved), n);
      this.room.broadcast({ type: 'pose', number: n, pose }, ws);
    }
    this.save(state, now);
  }
}

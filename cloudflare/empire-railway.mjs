import { SESSION_TIMEOUT_MS } from '../empire-street/src/online/session.ts';
import {
  RAIL,
  advanceRailway,
  atPlatform,
  clearRailSeat,
  freshRailway,
  railAction,
  railSeat,
  tripMs,
} from '../empire-street/src/config/railway.ts';

// Per-room authority: one SQLite row owns the timetable, seats and fare ledger.
// Trains finish their current trip when everyone leaves, then wait for the next visit.
export class RoomRailway {
  constructor(room) {
    this.room = room;
    room.sql.exec('CREATE TABLE IF NOT EXISTS garden_railway (id INTEGER PRIMARY KEY, state TEXT NOT NULL)');
  }

  read() {
    const row = this.room.sql.exec('SELECT state FROM garden_railway WHERE id=1').toArray()[0];
    return row ? JSON.parse(row.state) : freshRailway();
  }

  save(state, now) {
    this.room.sql.exec('INSERT OR REPLACE INTO garden_railway VALUES (1, ?)', JSON.stringify(state));
    const storage = this.room.ctx.storage;
    const due = state.start ? state.start + tripMs(state) : state.next;
    this.room.ctx.waitUntil(due ? storage.setAlarm(Math.max(now + 5, due)) : storage.deleteAlarm());
    this.room.broadcast({ type: 'railway', state, now });
  }

  sync() {
    const now = Date.now(),
      state = this.read();
    const members = this.room.sockets().filter((ws) => ws.deserializeAttachment().railway);
    const active = new Set(members.map((ws) => ws.deserializeAttachment().number));
    const awake = members.some((ws) => {
      const p = ws.deserializeAttachment();
      return now - (p.lastPing ?? p.seen) < SESSION_TIMEOUT_MS;
    });
    let changed = advanceRailway(state, now, awake);
    // A socket can disappear before its close callback, including during server hibernation.
    for (const id of [state.driver, ...state.riders]) {
      if (id && !active.has(id) && clearRailSeat(state, id)) changed = true;
    }
    if (!state.start && state.hired && !state.driver) {
      const next = awake ? state.next || now + RAIL.dwell : 0;
      if (next !== state.next) {
        state.next = next;
        changed = true;
      }
    }
    if (changed) {
      state.revision++;
      this.save(state, now);
    }
    return { state, now };
  }

  act(socket, player, event) {
    if (!player.railway) return;
    const { state, now } = this.sync();
    const seated = railSeat(state, player.number) !== undefined;
    const members = this.room.sockets().map((ws) => ws.deserializeAttachment());
    const platform =
      player.pose &&
      atPlatform(player.pose, state.stop) &&
      !player.pose.cycling &&
      !player.water &&
      !player.rest &&
      !player.driver &&
      !player.car?.driving &&
      !members.some((m) => m.car?.guest === player.number || m.driver === player.number);
    const current = event.revision === state.revision;
    // A stale click must never dispatch another trip, double-book a family or withdraw fresh takings.
    if (
      !(platform || seated) ||
      !current ||
      (event.action === 'collect' && !members.some((m) => m.host && m.railway)) ||
      !railAction(state, event.action, player.number, now)
    ) {
      socket.send(JSON.stringify({ type: 'railway', state, now, denied: true }));
      return;
    }
    socket.serializeAttachment({ ...player, trainSeat: railSeat(state, player.number) !== undefined });
    this.save(state, now);
  }
}

import {
  changeLineup,
  emptyStudio,
  finishExposure,
  poseMark,
  startExposure,
} from '../empire-street/src/config/sunprint.ts';

// Only the room's latest print and any running self-timer are kept. Each device can develop the image locally.
export class RoomStudio {
  constructor(room) {
    this.room = room;
    room.sql.exec('CREATE TABLE IF NOT EXISTS sunprint (id INTEGER PRIMARY KEY, state TEXT NOT NULL)');
    const row = room.sql.exec('SELECT state FROM sunprint WHERE id=1').toArray()[0];
    this.state = row ? JSON.parse(row.state) : emptyStudio();
  }
  lineup() {
    return this.room
      .sockets()
      .map((s) => s.deserializeAttachment())
      .filter((p) => p.sunprint && poseMark(p.rest) >= 0 && !p.finalPose)
      .map((p) => ({ mark: poseMark(p.rest), profile: p.profile }))
      .sort((a, b) => a.mark - b.mark);
  }
  packet(now) {
    return { type: 'sunprint', state: this.state, now };
  }
  save(now) {
    this.room.sql.exec('INSERT OR REPLACE INTO sunprint VALUES(1,?)', JSON.stringify(this.state));
    for (const peer of this.room.sockets())
      if (peer.deserializeAttachment().sunprint) peer.send(JSON.stringify(this.packet(now)));
  }
  sync(now = Date.now()) {
    if (finishExposure(this.state, now)) this.save(now);
    return this.packet(now);
  }
  changed() {
    if (!this.state.pending) return;
    const now = Date.now();
    if (changeLineup(this.state, now, this.lineup())) this.save(now);
  }
  act(s, a, m) {
    const now = Date.now();
    this.sync(now);
    if (
      m.action === 'start' &&
      poseMark(a.rest) >= 0 &&
      !a.finalPose &&
      m.revision === this.state.revision &&
      startExposure(this.state, now, m.night === true, this.lineup())
    )
      this.save(now);
    else s.send(JSON.stringify(this.packet(now)));
  }
}

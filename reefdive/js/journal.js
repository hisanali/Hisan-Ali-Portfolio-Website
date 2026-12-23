// What has been seen and done, kept on this device. Pictures are the first thing to go if storage is full.
const KEY = 'reefdive-log-v1';
export class Journal {
  constructor() { this.data = { seen: {}, dives: {} }; try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.seen && d.dives) this.data = d; } catch { /* private mode or damaged log */ } }
  has(id) { return !!this.data.seen[id]; }
  get count() { return Object.keys(this.data.seen).length; }
  record(id, depth, picture) { const old = this.data.seen[id]; if (old && old.picture) return false; this.data.seen[id] = { depth: old ? old.depth : Math.round(depth), picture: picture || '' }; this.save(); return !old; }
  finish(id, r) { const o = this.data.dives[id]; const better = !o || (r.rare && !o.rare) || (r.rare === o.rare && r.time < o.time); this.data.dives[id] = { rare: !!(r.rare || (o && o.rare)), time: better ? r.time : o.time, battery: better ? r.battery : o.battery }; this.save(); return better && !!o; }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { try { const d = structuredClone(this.data); for (const k in d.seen) d.seen[k].picture = ''; localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* play on without saving */ } } }
}

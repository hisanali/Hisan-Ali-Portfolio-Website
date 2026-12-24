// An eight-club knockout. The other ties are played out from the clubs' strengths.
import { CLUBS } from './formats.js';
const KEY = 'beautiful-game-cup', ROUNDS = ['Quarter-final', 'Semi-final', 'Final'];
export class Cup {
  static load() { try { const d = JSON.parse(localStorage.getItem(KEY)); return d && Array.isArray(d.rounds) && CLUBS[d.club] && d.rounds.flat().every(t => CLUBS[t.a] && CLUBS[t.b]) ? Object.assign(new Cup(), d) : null; } catch { return null; } }
  static start(club, o, rnd = Math.random) { const c = new Cup(), rest = CLUBS.map((_, i) => i).filter(i => i !== club); for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; } const all = [club, ...rest]; Object.assign(c, { club, size: o.size, level: o.level, minutes: o.minutes, round: 0, out: false, won: false, rounds: [[0, 2, 4, 6].map(i => ({ a: all[i], b: all[i + 1] }))] }); c.save(); return c; }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this)); } catch {} }
  static clear() { try { localStorage.removeItem(KEY); } catch {} }
  get name() { return ROUNDS[this.round]; }
  get done() { return this.out || this.won; }
  get tie() { return this.rounds[this.round].find(t => t.a === this.club || t.b === this.club); }
  static winner(t) { return t.s[0] === t.s[1] ? (t.p[0] > t.p[1] ? t.a : t.b) : t.s[0] > t.s[1] ? t.a : t.b; }
  // s: goals, p: shoot-out score when level
  report(s, p, rnd = Math.random) {
    const mine = this.tie; mine.s = s; if (s[0] === s[1]) mine.p = p; const goals = l => { let k = 0, q = Math.exp(-l), u = rnd(), c = q; while (u > c && k < 7) { k++; q *= l / k; c += q; } return k; };
    for (const t of this.rounds[this.round]) if (!t.s) { const d = CLUBS[t.a].skill - CLUBS[t.b].skill; t.s = [goals(1.35 * Math.exp(d * 1.8)), goals(1.35 * Math.exp(-d * 1.8))]; if (t.s[0] === t.s[1]) t.p = rnd() < 0.5 + d ? [5, 4] : [3, 4]; }
    if (Cup.winner(mine) !== this.club) this.out = true; const w = this.rounds[this.round].map(Cup.winner); if (w.length === 1) { this.won = !this.out; this.champion = w[0]; } else { this.rounds.push(w.reduce((r, x, i) => (i % 2 ? r[r.length - 1].b = x : r.push({ a: x }), r), [])); if (!this.out) this.round++; } this.save();
  }
}

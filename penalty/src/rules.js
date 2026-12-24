// A shootout and nothing else: five kicks each in turn, over as soon as it cannot be caught, then pairs until one side scores and the other does not.
export const BEST = 5;
export class Shootout {
  constructor(first = 0) { this.first = first; this.kicks = [[], []]; }
  get turn() { const [a, b] = this.kicks, f = this.first; return this.kicks[f].length === this.kicks[1 - f].length ? f : 1 - f; }
  goals(s) { return this.kicks[s].filter(Boolean).length; }
  get score() { return [this.goals(0), this.goals(1)]; }
  get sudden() { return this.kicks[0].length >= BEST && this.kicks[1].length >= BEST; }
  left(s) { return Math.max(0, BEST - this.kicks[s].length); }
  get winner() {
    const [a, b] = this.score, [n, m] = this.kicks.map(k => k.length); if (n <= BEST && m <= BEST) { if (a > b + this.left(1)) return 0; if (b > a + this.left(0)) return 1; return null; }
    return n === m && a !== b ? (a > b ? 0 : 1) : null;
  }
  // What the next kick can do for the side taking it: win it, or lose it if missed.
  get stakes() { if (this.winner !== null) return null; const t = this.turn, w = r => { const s = new Shootout(this.first); s.kicks = this.kicks.map(k => k.slice()); s.kicks[t].push(r); return s.winner; }; return { win: w(true) === t, lose: w(false) === 1 - t }; }
  record(scored) { if (this.winner !== null) throw new Error('The shootout is over'); this.kicks[this.turn].push(!!scored); return this.winner; }
}

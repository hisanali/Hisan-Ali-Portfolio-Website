import type { Game } from '../core/game';
import { court, freshMatch, moves, playGarden, type Match, type GardenGame } from '../online/garden-games';

export class GardenGames {
  private open?: GardenGame;
  private near?: GardenGame;
  private match = freshMatch();
  private selected = -1;
  private start = 0;
  private button = document.createElement('button');
  private dialog = document.createElement('dialog');
  private body = document.createElement('section');
  constructor(
    private game: Game,
    layer: HTMLElement,
  ) {
    this.button.className = 'bike-hop-off';
    this.button.hidden = true;
    this.button.onclick = () => {
      if (!this.near) return;
      this.open = this.near;
      this.selected = -1;
      this.match = freshMatch();
      game.input.release();
      game.input.enabled = false;
      this.dialog.showModal();
      this.render();
      this.send('read');
    };
    const close = document.createElement('button');
    close.textContent = 'Close';
    close.className = 'garden-close';
    close.onclick = () => this.dialog.close();
    this.dialog.className = 'garden-match';
    this.dialog.setAttribute('aria-label', 'Garden game');
    this.dialog.append(close, this.body);
    this.dialog.onclose = () => {
      if (this.open) this.send('leave');
      this.open = undefined;
      game.input.enabled = true;
    };
    layer.append(this.button);
    document.body.append(this.dialog);
  }
  update() {
    const p = this.game.player;
    this.near = undefined;
    if (p.z > 31 && !p.unavailable)
      for (const kind of ['rings', 'checkers'] as const)
        if (Math.hypot(p.x - court[kind].x, p.z - court[kind].z) < 3) this.near = kind;
    this.button.hidden = !this.near || !this.game.input.enabled;
    if (this.near) this.button.textContent = this.near === 'rings' ? 'Play ring toss' : 'Play checkers';
    if (this.open && this.game.room && !this.game.room.connected) this.dialog.close();
  }
  receive(kind: GardenGame, m: Match) {
    if (this.open === kind) {
      this.match = m;
      this.selected = -1;
      this.render();
    }
  }
  private send(action: string, value?: number, from?: number) {
    const kind = this.open;
    if (!kind) return;
    if (this.game.room) {
      this.game.room.gardenAction(kind, action, this.match.revision, value, from);
      return;
    }
    const m = this.match;
    if (action === 'leave' || action === 'read') return;
    playGarden(m, kind, 1, action, value, from);
    if (action === 'join') playGarden(m, kind, 2, 'join');
    while (m.turn === 1 && !m.finished) {
      if (kind === 'rings') playGarden(m, kind, 2, 'throw', Math.random() * 2 - 1);
      else {
        const options = moves(m),
          step = options[Math.floor(Math.random() * options.length)];
        if (!step) break;
        playGarden(m, kind, 2, 'move', step.to, step.from);
      }
    }
    this.selected = -1;
    this.render();
  }
  private render() {
    const m = this.match,
      kind = this.open,
      room = this.game.room,
      me = room?.myNumber ?? 1;
    const name = (n: number) => (n === me ? 'You' : (room?.nameFor(n) ?? 'Garden player'));
    const add = (tag: string, text: string) => {
      const el = document.createElement(tag);
      el.textContent = text;
      this.body.append(el);
      return el;
    };
    this.body.replaceChildren();
    add('h2', kind === 'rings' ? 'Garden ring toss' : 'Garden checkers');
    if (m.players.length < 2) {
      add(
        'p',
        m.players.length
          ? name(m.players[0]) + ' at the table. Waiting for a second player.'
          : 'Take a place at the table.',
      );
      if (!m.players.includes(me))
        add('button', room ? 'Join game' : 'Play').onclick = () => this.send('join');
      return;
    }
    const mine = m.players[m.turn] === me && !m.finished;
    add(
      'p',
      m.finished
        ? m.winner < 0
          ? 'Draw'
          : name(m.players[m.winner]) + ' won'
        : mine
          ? 'Your turn'
          : name(m.players[m.turn]) + ' to play',
    );
    if (kind === 'rings') {
      add('strong', m.players.map((n, i) => name(n) + ' ' + m.points[i]).join('  ·  '));
      add('p', m.message || 'Time your throw as the ring crosses the center peg.');
      if (mine) {
        const lane = add('div', '');
        lane.className = 'toss-lane';
        lane.append(document.createElement('i'));
        this.start = performance.now();
        add('button', 'Throw ring').onclick = () =>
          this.send('throw', -Math.cos(((performance.now() - this.start) * Math.PI) / 850));
      }
    } else {
      const board = add('div', '');
      board.className = 'garden-board';
      const options = moves(m);
      m.board.forEach((piece, i) => {
        const b = document.createElement('button');
        const dark = (Math.floor(i / 6) + (i % 6)) % 2 === 1;
        b.className =
          (dark ? 'dark ' : '') +
          (i === this.selected ? 'chosen ' : '') +
          (options.some((v) => v.from === this.selected && v.to === i) ? 'target' : '');
        b.textContent = piece ? (Math.abs(piece) === 2 ? '♛' : '●') : '';
        b.style.color = piece > 0 ? '#ffe6a6' : '#35263e';
        b.setAttribute(
          'aria-label',
          'Square ' + (i + 1) + (piece ? (piece > 0 ? ' gold' : ' plum') : ' empty'),
        );
        b.disabled = !mine || !dark;
        b.onclick = () => {
          if (options.some((v) => v.from === this.selected && v.to === i))
            this.send('move', i, this.selected);
          else {
            this.selected = options.some((v) => v.from === i) ? i : -1;
            this.render();
          }
        };
        board.append(b);
      });
      if (!m.finished)
        add('small', 'Gold moves first. Tap a piece, then a highlighted square. Take a jump when available.');
    }
    if (m.finished && m.players.includes(me)) add('button', 'Play again').onclick = () => this.send('reset');
  }
}

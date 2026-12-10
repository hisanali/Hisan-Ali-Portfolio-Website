// Small, room-local matches. Numbers on the board encode the player and king status.
export type GardenGame = 'rings' | 'checkers';
export const court = { rings: { x: 34, z: 35 }, checkers: { x: 42, z: 35 } };
export type Move = { from: number; to: number; over?: number };
export interface Match {
  players: number[];
  turn: number;
  points: number[];
  throws: number;
  board: number[];
  chain: number;
  finished: boolean;
  winner: number;
  message: string;
  revision: number;
}
export function freshMatch(): Match {
  const board = Array.from({ length: 36 }, (_, i) => {
    const r = Math.floor(i / 6),
      c = i % 6;
    return (r + c) % 2 === 1 ? (r < 2 ? 1 : r > 3 ? -1 : 0) : 0;
  });
  return {
    players: [],
    turn: 0,
    points: [0, 0],
    throws: 0,
    board,
    chain: -1,
    finished: false,
    winner: -1,
    message: '',
    revision: 0,
  };
}
export function moves(m: Match): Move[] {
  const sign = m.turn === 0 ? 1 : -1,
    quiet: Move[] = [],
    jumps: Move[] = [];
  m.board.forEach((piece, i) => {
    if (Math.sign(piece) !== sign || (m.chain >= 0 && m.chain !== i)) return;
    for (const dz of Math.abs(piece) === 2 ? [-1, 1] : [sign])
      for (const dx of [-1, 1]) {
        const r = Math.floor(i / 6) + dz,
          c = (i % 6) + dx;
        if (r < 0 || r > 5 || c < 0 || c > 5) continue;
        const j = r * 6 + c;
        if (!m.board[j]) quiet.push({ from: i, to: j });
        else if (Math.sign(m.board[j]) === -sign && r + dz >= 0 && r + dz < 6 && c + dx >= 0 && c + dx < 6) {
          const end = (r + dz) * 6 + c + dx;
          if (!m.board[end]) jumps.push({ from: i, to: end, over: j });
        }
      }
  });
  return jumps.length || m.chain >= 0 ? jumps : quiet;
}
export function playGarden(
  m: Match,
  kind: GardenGame,
  player: number,
  action: string,
  value?: number,
  from?: number,
): boolean {
  if (action === 'join') {
    if (m.players.includes(player) || m.players.length >= 2) return false;
    m.players.push(player);
    m.revision++;
    return true;
  }
  if (action === 'reset' && m.finished && m.players.includes(player)) {
    const players = m.players,
      rev = m.revision;
    Object.assign(m, freshMatch(), { players, revision: rev + 1 });
    return true;
  }
  if (m.finished || m.players.length !== 2 || m.players[m.turn] !== player) return false;
  if (
    kind === 'rings' &&
    action === 'throw' &&
    typeof value === 'number' &&
    Number.isFinite(value) &&
    Math.abs(value) <= 1
  ) {
    const error = Math.abs(value),
      pts = error < 0.13 ? 3 : error < 0.32 ? 2 : error < 0.55 ? 1 : 0;
    m.points[m.turn] += pts;
    m.throws++;
    m.message = pts ? 'On the peg! +' + pts : 'Just wide';
    if (m.throws === 6) {
      m.finished = true;
      m.winner = m.points[0] === m.points[1] ? -1 : Number(m.points[1] > m.points[0]);
    }
  } else if (kind === 'checkers' && action === 'move') {
    const step = moves(m).find((s) => s.from === from && s.to === value);
    if (!step) return false;
    const piece = m.board[step.from];
    m.board[step.from] = 0;
    m.board[step.to] = piece;
    const crowned = Math.abs(piece) === 1 && (step.to < 6 || step.to >= 30);
    if (crowned) m.board[step.to] = piece * 2;
    if (step.over !== undefined) {
      m.board[step.over] = 0;
      m.chain = step.to;
      if (!crowned && moves(m).length) {
        m.revision++;
        return true;
      }
    }
    m.chain = -1;
  } else return false;
  m.turn = 1 - m.turn;
  m.revision++;
  if (kind === 'checkers' && !moves(m).length) {
    m.finished = true;
    m.winner = 1 - m.turn;
  }
  return true;
}

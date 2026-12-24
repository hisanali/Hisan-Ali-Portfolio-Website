// The little signs on the maps: shopfronts, bus stops, cars, friends and the player. The large map
// and the small one draw them with the same pen, so they always look alike.

export interface Marker {
  x: number; z: number; rot?: number; color: string; label?: string; id?: string; owned?: boolean;
  kind: 'player' | 'car' | 'goal' | 'dot' | 'shop' | 'home' | 'stop' | 'taxi' | 'park' | 'rescue' | 'friend';
}
const PAPER = '#fffaf0', GREY = '#a79f92';
/** Signs that step back when the map is drawn from far off. */
export const minor = (m: Marker) => m.kind === 'stop' || m.kind === 'taxi' || m.kind === 'park' || m.kind === 'rescue';

const poly = (g: CanvasRenderingContext2D, ...p: number[]) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) i ? g.lineTo(p[i], p[i + 1]) : g.moveTo(p[0], p[1]); g.closePath(); };

/** Draw one sign at a spot on the canvas. `k` is pixels to a metre; `turn` is how far the map itself has been turned. */
export function drawMarker(g: CanvasRenderingContext2D, m: Marker, x: number, y: number, k: number, turn = 0) {
  const pin = Math.min(1, 0.55 + k * 0.32);
  g.save(); g.translate(x, y); g.lineJoin = 'round'; g.lineWidth = 2.5; g.strokeStyle = '#fff'; g.fillStyle = m.color;
  if (m.kind === 'player') { g.rotate(Math.PI - (m.rot ?? 0) + turn); poly(g, 0, -12, 8.5, 9, 0, 4.5, -8.5, 9); g.stroke(); g.fill(); }
  else if (m.kind === 'car') { g.rotate(-(m.rot ?? 0) + turn); g.beginPath(); g.roundRect(-5, -9, 10, 18, 3.5); g.stroke(); g.fill(); g.fillStyle = '#dcecf0'; g.fillRect(-3.2, -2.2, 6.4, 5); }
  else if (m.kind === 'goal') { g.beginPath(); g.arc(0, -15, 8, Math.PI * 0.85, Math.PI * 2.15); g.lineTo(0, 0); g.closePath(); g.stroke(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, -15, 3, 0, 7); g.fill(); }
  else if (m.kind === 'friend') {
    // A round badge in the friend's own colour with their initial, and a nose showing which way they face.
    g.save(); g.rotate(Math.PI - (m.rot ?? 0) + turn); poly(g, 0, -14.5, 5.5, -7, -5.5, -7); g.stroke(); g.fill(); g.restore();
    g.beginPath(); g.arc(0, 0, 9, 0, 7); g.stroke(); g.fill();
    g.fillStyle = '#fff'; g.font = '800 11px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText([...(m.label ?? '?').trim()][0]?.toUpperCase() ?? '?', 0, 0.8);
  }
  else if (m.kind === 'shop') {
    // A little shopfront under its awning: in colour once it is yours.
    const paint = m.owned ? m.color : GREY;
    g.scale(pin, pin); g.fillStyle = paint; g.beginPath(); g.arc(0, 0, 8.5, 0, 7); g.stroke(); g.fill();
    g.fillStyle = PAPER; poly(g, -5, -4, 5, -4, 5.6, -0.4, -5.6, -0.4); g.fill();
    g.fillRect(-4.2, 0.6, 8.4, 3.8); g.fillStyle = paint; g.fillRect(-0.2, 1.4, 2.6, 3);
  }
  else if (minor(m)) {
    // Bus stops, taxi ranks and car parks stay small until the map is drawn closer.
    const q = Math.min(1, 0.42 + k * 0.3);
    g.scale(q, q); g.lineWidth = 1.6; g.beginPath(); g.roundRect(-5, -5, 10, 10, 2.6); g.stroke(); g.fill(); g.fillStyle = PAPER;
    if (m.kind === 'stop') { g.fillRect(-2.9, -3, 5.8, 3.2); g.fillRect(-2.9, 1.2, 5.8, 1); g.fillRect(-2.4, 2.4, 1.4, 1.2); g.fillRect(1, 2.4, 1.4, 1.2); }
    else if (m.kind === 'rescue') { g.fillRect(-1.1, -3.3, 2.2, 6.6); g.fillRect(-3.3, -1.1, 6.6, 2.2); }
    else if (m.kind === 'park') { g.font = '800 8.5px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', 0, 0.5); }
    else { g.fillRect(-1.1, -2.6, 2.2, 6); g.fillRect(-3, -3.2, 6, 1.7); }
  }
  else if (m.kind === 'home') {
    g.scale(pin, pin); g.beginPath(); g.arc(0, 0, 9.5, 0, 7); g.stroke(); g.fill();
    g.fillStyle = PAPER; poly(g, 0, -5.8, 6.2, -0.4, 4.2, -0.4, 4.2, 4.8, -4.2, 4.8, -4.2, -0.4, -6.2, -0.4); g.fill();
    g.fillStyle = m.color; g.fillRect(-1.3, 1, 2.6, 3.8);
  }
  else { g.beginPath(); g.arc(0, 0, 3, 0, 7); g.fill(); }
  g.restore();
}

/** The way there: a bold line with a pale edge. `at` turns a spot in the city into one on the canvas. */
export function drawWay(g: CanvasRenderingContext2D, line: number[], at: (x: number, z: number) => [number, number], width = 5, col = '#ef5b45', dash?: number[]) {
  g.save(); g.lineCap = g.lineJoin = 'round';
  g.beginPath(); for (let i = 0; i < line.length; i += 3) { const [x, y] = at(line[i], line[i + 2]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }
  g.lineWidth = width * 1.8; g.strokeStyle = '#fff'; g.stroke();
  if (dash) g.setLineDash(dash);
  g.lineWidth = width; g.strokeStyle = col; g.stroke(); g.restore();
}

// The small map in the corner: a piece of the city sheet, turned so that up on the paper is up on
// the screen. Shops, the car, friends and the goal are on it, and whatever lies beyond its edge
// that matters is pinned to the rim. A tap opens the whole map. It can be put away.

import { drawMarker, drawWay, minor, type Marker } from './marks';
import { SCALE } from './map';
import { BOUNDS } from './plan';

const KEY = 'empire-valley-minimap';
/** Seconds between two drawings. Between them the paper lies still, which nobody sees at this size. */
const PACE = 1 / 15;

export class MiniMap {
  readonly root = document.createElement('button');
  private canvas = document.createElement('canvas');
  private g = this.canvas.getContext('2d')!;
  private wait = 0; private size = 0; private dpr = 1; private reach = 62;
  private wanted = true;
  /** How often it has been drawn, for the tests. */
  drawn = 0;

  constructor(parent: HTMLElement, private sheet: HTMLCanvasElement, open: () => void) {
    try { this.wanted = localStorage.getItem(KEY) !== 'off'; } catch { /* storage blocked: it simply shows */ }
    this.root.type = 'button'; this.root.className = 'vl-mini'; this.root.setAttribute('aria-label', 'Open the city map');
    this.root.append(this.canvas); this.root.onclick = open; parent.append(this.root);
    this.root.hidden = !this.wanted;
    window.addEventListener('resize', () => { this.size = 0; this.wait = 0; });
  }
  get on() { return this.wanted; }
  toggle(on = !this.wanted) {
    this.wanted = on; this.root.hidden = !on; this.size = this.wait = 0;
    try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* it keeps for this visit */ }
    return on;
  }
  /** `yaw`: where the camera stands. `fast`: on wheels, when the paper takes in more. Asks for the markers only when it draws. */
  draw(dt: number, x: number, z: number, yaw: number, fast: boolean, markers: () => Marker[], route?: number[]) {
    if (!this.wanted) return;
    this.reach += ((fast ? 115 : 62) - this.reach) * (1 - Math.exp(-dt * 1.6));
    if ((this.wait -= dt) > 0) return;
    this.wait = PACE;
    const { canvas: c, g } = this;
    if (!this.size) {
      this.size = c.clientWidth; if (!this.size) return;
      this.dpr = Math.min(2, window.devicePixelRatio || 1); c.width = c.height = Math.round(this.size * this.dpr);
    }
    this.drawn++;
    const half = this.size / 2, k = half / this.reach, cos = Math.cos(yaw), sin = Math.sin(yaw), dpr = this.dpr;
    // Right on the paper is right on the screen: the same turn the walking controls make.
    const at = (wx: number, wz: number): [number, number] => { const dx = wx - x, dz = wz - z; return [half + (dx * cos - dz * sin) * k, half + (dx * sin + dz * cos) * k]; };
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = z > 0 ? '#dfe4c8' : '#a9b98c'; g.fillRect(0, 0, this.size, this.size);
    // Only the piece underneath is copied, so a phone never moves the whole sheet about.
    const r = this.reach * 1.46, sx = Math.max(0, (x - r - BOUNDS.x0) * SCALE), sy = Math.max(0, (z - r - BOUNDS.z0) * SCALE);
    const sw = Math.min(this.sheet.width, (x + r - BOUNDS.x0) * SCALE) - sx, sh = Math.min(this.sheet.height, (z + r - BOUNDS.z0) * SCALE) - sy;
    g.save(); g.translate(half, half); g.rotate(yaw); g.scale(k, k);
    if (sw > 0 && sh > 0) g.drawImage(this.sheet, sx, sy, sw, sh, sx / SCALE + BOUNDS.x0 - x, sy / SCALE + BOUNDS.z0 - z, sw / SCALE, sh / SCALE);
    g.restore();
    if (route) drawWay(g, route, at, 4);
    const edge = half - 11;
    for (const m of markers()) {
      let [px, py] = at(m.x, m.z);
      const dx = px - half, dy = py - half, far = Math.max(Math.abs(dx), Math.abs(dy)) / edge;
      if (m.kind === 'goal' || m.kind === 'friend' || m.kind === 'car') {
        if (far > 1) { px = half + dx / far; py = half + dy / far; }
        if (m.kind === 'goal' && far <= 1) { drawMarker(g, m, px, Math.max(24, py), 1.2, yaw); continue; }
        if (m.kind === 'goal') { g.fillStyle = m.color; g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.beginPath(); g.arc(px, py, 5.5, 0, 7); g.stroke(); g.fill(); continue; }
        const small = far > 1 ? 0.62 : 0.78; g.save(); g.translate(px, py); g.scale(small, small); drawMarker(g, m, 0, 0, 1.2, yaw); g.restore();
      } else if (far < 1.15) {
        if (m.kind === 'player') continue;
        drawMarker(g, m, px, py, minor(m) ? 0.7 : 0.5, yaw);
      }
    }
    const me = markers().find(m => m.kind === 'player');
    if (me) { g.save(); g.translate(half, half); g.scale(0.82, 0.82); drawMarker(g, me, 0, 0, 1, yaw); g.restore(); }
    // North keeps to the rim.
    const nx = sin, ny = -cos, q = (half - 9) / Math.max(Math.abs(nx), Math.abs(ny));
    g.font = '800 10.5px Nunito, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 3; g.lineJoin = 'round'; g.strokeStyle = PAPER; g.strokeText('N', half + nx * q, half + ny * q); g.fillStyle = '#b5432f'; g.fillText('N', half + nx * q, half + ny * q);
  }
}
const PAPER = 'rgba(255,250,238,.95)';

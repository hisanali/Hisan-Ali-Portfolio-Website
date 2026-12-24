// The map: drawn from the same road graph and terrain the world is built from, so it cannot
// disagree with the streets. Tap anywhere to be guided there.

import { UPLAND_DECKS } from './upland';
import { RAIL_DECKS } from './rails';
import { PORT_DECKS } from './wharf';
import { BOUNDS, DISTRICTS, PADS, RAILS, SEA_LEVEL, PLAZAS } from './plan';
import { COAST_DECKS, LIGHT } from './coast';
import { riverAt, type Edge, type Network } from './network';
import { pondAt } from './parkland';
import { coastZ, type Terrain } from './terrain';
import type { Solid } from './solids';

export interface Marker { x: number; z: number; rot?: number; color: string; label?: string; kind: 'player' | 'car' | 'goal' | 'dot' | 'shop' | 'home' | 'stop' | 'taxi' | 'park' | 'rescue'; id?: string; owned?: boolean }
const SCALE = 3, W = BOUNDS.x1 - BOUNDS.x0, H = BOUNDS.z1 - BOUNDS.z0;
const ROAD: Record<string, string> = { avenue: '#fff4d6', street: '#fffaf0', lane: '#f6ecd6', road: '#f3e4c2', bikeway: '#d98c62', path: '#a9825a', trail: '#8a7050', yard: '#e9dcc0' };

/** A sheet of the whole city at three pixels a metre. */
export function drawCity(net: Network, terrain: Terrain, lots: Solid[]) {
  const c = document.createElement('canvas');
  c.width = W * SCALE; c.height = H * SCALE;
  const g = c.getContext('2d')!, step = 2, small = document.createElement('canvas');
  small.width = Math.ceil(W / step); small.height = Math.ceil(H / step);
  const s = small.getContext('2d')!, img = s.createImageData(small.width, small.height), d = img.data;
  for (let j = 0; j < small.height; j++) for (let i = 0; i < small.width; i++) {
    const x = BOUNDS.x0 + (i + 0.5) * step, z = BOUNDS.z0 + (j + 0.5) * step, y = terrain.landHeight(x, z), k = (j * small.width + i) * 4;
    const river = riverAt(x, z), sea = z > coastZ(x) - 30 && y < SEA_LEVEL;
    let r: number, gr: number, b: number;
    if (sea) { const deep = Math.min(1, (SEA_LEVEL - y) / 7); r = 142 - 50 * deep; gr = 194 - 40 * deep; b = 201 - 22 * deep; }
    else if (river.d < 0 || pondAt(x, z) < 0) { r = 128; gr = 187; b = 199; }
    else if (z > coastZ(x) - 24) { r = 240; gr = 221; b = 172; }
    else {
      const up = Math.min(1, Math.max(0, (y - 6) / 74)), shade = Math.max(-0.22, Math.min(0.2, (terrain.landHeight(x + 3, z + 3) - terrain.landHeight(x - 3, z - 3)) * 0.042));
      r = (201 - 40 * up) * (1 + shade); gr = (214 - 42 * up) * (1 + shade); b = (163 - 14 * up) * (1 + shade);
    }
    d[k] = r; d[k + 1] = gr; d[k + 2] = b; d[k + 3] = 255;
  }
  s.putImageData(img, 0, 0);
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(small, 0, 0, c.width, c.height);
  g.setTransform(SCALE, 0, 0, SCALE, -BOUNDS.x0 * SCALE, -BOUNDS.z0 * SCALE);
  for (const p of PADS) { g.fillStyle = p.key === 'runway' ? '#c3c8c1' : '#d8d5c5'; g.fillRect(p.x - p.w / 2, p.z - p.d / 2, p.w, p.d); }
  // The airfield: apron, two taxiways and the runway itself.
  g.fillStyle = '#b4b8b1'; g.fillRect(262, 34, 32, 47); g.fillStyle = '#a4aaa4'; for (const z of [44, 72]) g.fillRect(292, z - 3.5, 14, 7);
  g.fillStyle = '#8f9693'; g.fillRect(312 - 7, PADS[0].z - PADS[0].d / 2 + 4, 14, PADS[0].d - 8);
  g.strokeStyle = '#f7f1dd'; g.lineWidth = 0.8; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(312, PADS[0].z - PADS[0].d / 2 + 12); g.lineTo(312, PADS[0].z + PADS[0].d / 2 - 12); g.stroke(); g.setLineDash([]);
  for (const p of PLAZAS) { g.beginPath(); p.poly.forEach(([x, z], i) => i ? g.lineTo(x, z) : g.moveTo(x, z)); g.closePath(); g.fillStyle = '#e9cfa2'; g.fill(); g.strokeStyle = '#c39d72'; g.lineWidth = 0.6; g.stroke(); }
  for (const o of lots) {
    g.save(); g.translate(o.x, o.z); g.rotate(-Math.atan2(o.s, o.c));
    g.fillStyle = '#d6b48f'; g.fillRect(-o.hw, -o.hd, o.hw * 2, o.hd * 2); g.strokeStyle = '#b48d6b'; g.lineWidth = 0.4; g.strokeRect(-o.hw, -o.hd, o.hw * 2, o.hd * 2);
    g.restore();
  }
  for (const d of [...COAST_DECKS, ...UPLAND_DECKS, ...RAIL_DECKS, ...PORT_DECKS]) {
    g.save(); g.translate(d.x, d.z); g.rotate(-d.ry); g.fillStyle = d.kind === 'mole' || d.kind === 'quay' ? '#cfc4ad' : '#c99f6d'; g.strokeStyle = '#8d6f50'; g.lineWidth = 0.35;
    g.beginPath(); if (d.round) g.arc(0, 0, d.hw, 0, 7); else g.rect(-d.hw, -d.hd, d.hw * 2, d.hd * 2); g.fill(); if (d.kind !== 'mole') g.stroke(); g.restore();
  }
  g.fillStyle = '#c25745'; g.beginPath(); g.arc(LIGHT.x, LIGHT.z, 2.6, 0, 7); g.fill(); g.strokeStyle = '#fff4d6'; g.lineWidth = 1; g.stroke();
  const trace = (e: Edge) => { g.beginPath(); for (let i = 0; i < e.n; i++) i ? g.lineTo(e.x[i], e.z[i]) : g.moveTo(e.x[i], e.z[i]); };
  g.lineCap = g.lineJoin = 'round';
  const paths = net.edges.filter(e => e.foot), roads = net.edges.filter(e => !e.foot).sort((a, b) => a.hw - b.hw);
  for (const e of paths) { trace(e); g.strokeStyle = ROAD[e.kind]; g.lineWidth = e.kind === 'yard' ? 3.6 : e.kind === 'bikeway' ? 2.6 : 1.9; g.setLineDash(e.kind === 'trail' ? [3, 3.4] : []); g.stroke(); }
  g.setLineDash([]);
  for (const e of roads) { trace(e); g.strokeStyle = '#a5896a'; g.lineWidth = e.hw * 2 + 2.6; g.stroke(); }
  for (const e of roads) { trace(e); g.strokeStyle = ROAD[e.kind]; g.lineWidth = e.hw * 2 + 0.6; g.stroke(); }
  // The railway, dashed where it runs under the mountain.
  g.strokeStyle = '#6b5a4c'; g.lineWidth = 1.1; g.setLineDash([3.2, 4.4]); g.beginPath(); g.moveTo(RAILS[0].x, RAILS[0].portal); g.bezierCurveTo(RAILS[0].x, -215, RAILS[1].x, -190, RAILS[1].x, RAILS[1].portal); g.stroke(); g.setLineDash([]);
  for (const r of RAILS) { const line = () => { g.beginPath(); g.moveTo(r.x, r.buffers); g.lineTo(r.x, r.portal); g.stroke(); }; g.lineCap = 'butt'; g.strokeStyle = '#6b5a4c'; g.lineWidth = 2.4; line(); g.strokeStyle = '#f6ecd3'; g.lineWidth = 1.2; g.setLineDash([2.4, 2.4]); line(); g.setLineDash([]); g.lineCap = 'round'; }
  for (const e of net.edges) if (e.span) {
    g.strokeStyle = '#75604c'; g.lineWidth = 0.9;
    for (const side of [-1, 1]) { g.beginPath(); for (let q = e.span.s0; q <= e.span.s1; q += 2) { const f = net.frame(e, q, side * (e.hw + 1.2)); q === e.span.s0 ? g.moveTo(f.x, f.z) : g.lineTo(f.x, f.z); } g.stroke(); }
  }
  return c;
}

export class CityMap {
  readonly root = document.createElement('section');
  private canvas = document.createElement('canvas');
  private g = this.canvas.getContext('2d')!;
  private x = 0; private z = 0; private zoom = 1;
  open = false;
  markers: Marker[] = [];
  route?: number[];
  /** A tap on the map, and how many metres a fingertip covers there. */
  onPick?: (x: number, z: number, reach: number) => void;
  private pointers = new Map<number, { x: number; y: number }>();
  private moved = 0;
  private spread = 0;

  constructor(parent: HTMLElement, private sheet: HTMLCanvasElement, private net: Network, choose: (id: string) => void, close: () => void) {
    this.root.className = 'vl-map'; this.root.hidden = true;
    this.root.setAttribute('aria-label', 'City map');
    const head = document.createElement('header'), title = document.createElement('h2'), shut = document.createElement('button'), list = document.createElement('div');
    title.textContent = 'Where to?'; shut.type = 'button'; shut.className = 'vl-close'; shut.setAttribute('aria-label', 'Close map'); shut.textContent = '✕'; shut.onclick = close;
    head.append(title, shut);
    list.className = 'vl-places';
    for (const d of DISTRICTS) {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.place = d.id;
      const name = document.createElement('strong'), note = document.createElement('span');
      name.textContent = d.name; note.textContent = d.note; b.append(name, note);
      b.style.setProperty('--tint', '#' + d.tint.toString(16).padStart(6, '0'));
      b.onclick = () => choose(d.id); list.append(b);
    }
    this.root.append(this.canvas, head, list); parent.append(this.root);
    this.canvas.addEventListener('pointerdown', e => { this.canvas.setPointerCapture(e.pointerId); this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (this.pointers.size === 1) this.moved = 0; this.spread = 0; });
    this.canvas.addEventListener('pointermove', e => {
      const p = this.pointers.get(e.pointerId); if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y, k = this.scale();
      p.x = e.clientX; p.y = e.clientY; this.moved += Math.hypot(dx, dy);
      this.x -= dx / k / this.pointers.size; this.z -= dy / k / this.pointers.size;
      if (this.pointers.size === 2) { const [a, b] = [...this.pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (this.spread) this.zoom = Math.min(7, Math.max(1, this.zoom * d / this.spread)); this.spread = d; }
      this.draw();
    });
    const up = (e: PointerEvent) => {
      const only = this.pointers.size === 1; this.pointers.delete(e.pointerId); this.spread = 0;
      if (e.type !== 'pointerup' || !only || this.moved > 9) return;
      const r = this.canvas.getBoundingClientRect(), k = this.scale();
      this.onPick?.(this.x + (e.clientX - r.left - r.width / 2) / k, this.z + (e.clientY - r.top - r.height / 2) / k, 17 / k);
    };
    this.canvas.addEventListener('pointerup', up); this.canvas.addEventListener('pointercancel', up);
    this.canvas.addEventListener('wheel', e => { e.preventDefault(); this.zoom = Math.min(7, Math.max(1, this.zoom * (e.deltaY > 0 ? 0.89 : 1.12))); this.draw(); }, { passive: false });
    window.addEventListener('resize', () => this.draw());
  }
  private scale() { const r = this.canvas.getBoundingClientRect(); return Math.min(r.width / W, r.height / H) * this.zoom; }
  show(on: boolean, x = 0, z = 0) {
    this.open = on; this.root.hidden = !on;
    if (!on) return;
    const wide = window.innerWidth > 760;
    this.zoom = wide ? 1 : 2.1; this.x = x; this.z = z;
    this.draw();
  }
  draw() {
    if (!this.open) return;
    const c = this.canvas, g = this.g, r = c.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!r.width) return;
    if (c.width !== Math.round(r.width * dpr) || c.height !== Math.round(r.height * dpr)) { c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr); }
    const k = this.scale(), hw = r.width / 2 / k, hh = r.height / 2 / k, keep = (v: number, a: number, b: number, h: number) => b - a <= h * 2 ? (a + b) / 2 : Math.min(b - h, Math.max(a + h, v));
    this.x = keep(this.x, BOUNDS.x0, BOUNDS.x1, hw); this.z = keep(this.z, BOUNDS.z0, BOUNDS.z1, hh);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#dfe4c8'; g.fillRect(0, 0, r.width, r.height);
    const X = (x: number) => r.width / 2 + (x - this.x) * k, Y = (z: number) => r.height / 2 + (z - this.z) * k;
    g.imageSmoothingEnabled = true; g.drawImage(this.sheet, X(BOUNDS.x0), Y(BOUNDS.z0), W * k, H * k);
    if (this.route) {
      g.lineCap = g.lineJoin = 'round';
      for (const [w, col] of [[9, '#ffffff'], [5, '#ef5b45']] as const) { g.beginPath(); for (let i = 0; i < this.route.length; i += 3) i ? g.lineTo(X(this.route[i]), Y(this.route[i + 2])) : g.moveTo(X(this.route[i]), Y(this.route[i + 2])); g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
    }
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const used: [number, number, number, number][] = [];
    const words = (text: string, x: number, y: number, size: number, col: string, angle = 0) => {
      g.font = `700 ${size}px Nunito, system-ui, sans-serif`;
      const w = g.measureText(text).width / 2 + 3, h = size * 0.6, ex = Math.abs(Math.cos(angle)) * w + Math.abs(Math.sin(angle)) * h, ey = Math.abs(Math.sin(angle)) * w + Math.abs(Math.cos(angle)) * h;
      if (x + ex < 0 || x - ex > r.width || y + ey < 0 || y - ey > r.height) return;
      if (used.some(u => Math.abs(u[0] - x) < u[2] + ex && Math.abs(u[1] - y) < u[3] + ey)) return;
      used.push([x, y, ex, ey]);
      g.save(); g.translate(x, y); g.rotate(angle); g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = 'rgba(255,250,238,.92)'; g.strokeText(text, 0, 0); g.fillStyle = col; g.fillText(text, 0, 0); g.restore();
    };
    const shops = this.markers.filter(m => m.kind === 'shop' || m.kind === 'home'), pin = Math.min(1, 0.55 + k * 0.32);
    for (const m of shops) used.push([X(m.x), Y(m.z), 9 * pin, 9 * pin]);
    for (const d of DISTRICTS) for (const dy of [0, -17, 17, -32, 32, 46, 60]) { const n = used.length; words(d.name, X(d.x), Y(d.z) + dy, 14, '#3c3a35'); if (used.length > n) break; }
    if (k > 1.35) for (const m of shops) if (m.label) words(m.label, X(m.x), Y(m.z) + 17, 11.5, m.owned ? '#22504a' : '#5d564c');
    if (k > 1.9) for (const m of this.markers) if (m.kind === 'stop' && m.label) words(m.label, X(m.x), Y(m.z) + 12, 10.5, '#2a6660');
    if (k > 1.7) {
      const names = new Set<string>();
      for (const e of [...this.net.edges].sort((a, b) => b.length - a.length)) {
        if (names.has(e.name)) continue;
        const f = this.net.frame(e, e.length * 0.5, 0); let a = Math.atan2(f.tz, f.tx); if (a > Math.PI / 2) a -= Math.PI; if (a < -Math.PI / 2) a += Math.PI;
        const n = used.length; words(e.name, X(f.x), Y(f.z), 11, e.foot ? '#8a5a3a' : '#6a5744', a); if (used.length > n) names.add(e.name);
      }
    }
    for (const m of this.markers) {
      const x = X(m.x), y = Y(m.z);
      g.save(); g.translate(x, y); g.lineWidth = 2.5; g.strokeStyle = '#fff'; g.fillStyle = m.color;
      if (m.kind === 'player') { g.rotate(Math.PI - (m.rot ?? 0)); g.beginPath(); g.moveTo(0, -12); g.lineTo(8.5, 9); g.lineTo(0, 4.5); g.lineTo(-8.5, 9); g.closePath(); g.stroke(); g.fill(); }
      else if (m.kind === 'car') { g.rotate(-(m.rot ?? 0)); g.beginPath(); g.roundRect(-5, -9, 10, 18, 3.5); g.stroke(); g.fill(); g.fillStyle = '#dcecf0'; g.fillRect(-3.2, -2.2, 6.4, 5); }
      else if (m.kind === 'goal') { g.beginPath(); g.arc(0, -15, 8, Math.PI * 0.85, Math.PI * 2.15); g.lineTo(0, 0); g.closePath(); g.stroke(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, -15, 3, 0, 7); g.fill(); }
      else if (m.kind === 'shop') {
        // A little shopfront under its awning: in colour once it is yours.
        g.scale(pin, pin); g.fillStyle = m.owned ? m.color : '#a79f92'; g.beginPath(); g.arc(0, 0, 8.5, 0, 7); g.stroke(); g.fill();
        g.fillStyle = '#fffaf0'; g.beginPath(); g.moveTo(-5, -4); g.lineTo(5, -4); g.lineTo(5.6, -.4); g.lineTo(-5.6, -.4); g.closePath(); g.fill();
        g.fillRect(-4.2, .6, 8.4, 3.8); g.fillStyle = m.owned ? m.color : '#a79f92'; g.fillRect(-.2, 1.4, 2.6, 3);
      }
      else if (m.kind === 'stop' || m.kind === 'taxi' || m.kind === 'park' || m.kind === 'rescue') {
        // Bus stops, taxi ranks and car parks stay small, and give way to everything else until the map is drawn closer.
        const q = Math.min(1, 0.42 + k * 0.3); g.scale(q, q); g.lineWidth = 1.6; g.beginPath(); g.roundRect(-5, -5, 10, 10, 2.6); g.stroke(); g.fill(); g.fillStyle = '#fffaf0';
        if (m.kind === 'stop') { g.fillRect(-2.9, -3, 5.8, 3.2); g.fillRect(-2.9, 1.2, 5.8, 1); g.fillRect(-2.4, 2.4, 1.4, 1.2); g.fillRect(1, 2.4, 1.4, 1.2); } else if (m.kind === 'rescue') { g.fillRect(-1.1, -3.3, 2.2, 6.6); g.fillRect(-3.3, -1.1, 6.6, 2.2); } else if (m.kind === 'park') { g.font = '800 8.5px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', 0, .5); } else { g.fillRect(-1.1, -2.6, 2.2, 6); g.fillRect(-3, -3.2, 6, 1.7); }
      }
      else if (m.kind === 'home') {
        g.scale(pin, pin); g.beginPath(); g.arc(0, 0, 9.5, 0, 7); g.stroke(); g.fill();
        g.fillStyle = '#fffaf0'; g.beginPath(); g.moveTo(0, -5.8); g.lineTo(6.2, -.4); g.lineTo(4.2, -.4); g.lineTo(4.2, 4.8); g.lineTo(-4.2, 4.8); g.lineTo(-4.2, -.4); g.lineTo(-6.2, -.4); g.closePath(); g.fill();
        g.fillStyle = m.color; g.fillRect(-1.3, 1, 2.6, 3.8);
      }
      else { g.beginPath(); g.arc(0, 0, 3, 0, 7); g.fill(); }
      g.restore();
    }
  }
}

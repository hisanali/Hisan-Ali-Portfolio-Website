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
import { drawMarker, drawWay, minor, type Marker } from './marks';

export type { Marker };
/** Somewhere picked on the map: what it is, how to get there and what happens on "Guide me there". */
export interface Choice { x: number; z: number; name: string; note: string; color?: string; line?: number[]; far?: number; seconds?: number; verb?: string; go: () => void }
type List = 'places' | 'shops' | 'friends';
export const SCALE = 3;
const W = BOUNDS.x1 - BOUNDS.x0, H = BOUNDS.z1 - BOUNDS.z0;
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

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; if (e instanceof HTMLButtonElement) e.type = 'button'; return e; };
export const metres = (v: number) => v < 100 ? `${Math.max(5, Math.round(v / 5) * 5)} m` : v < 995 ? `${Math.round(v / 10) * 10} m` : `${(v / 1000).toFixed(1)} km`;
export const minutes = (s: number) => s < 50 ? `${Math.max(5, Math.round(s / 10) * 10)} s` : `${Math.max(1, Math.round(s / 60))} min`;

const SIGNS = { places: '<path d="M12 21c-4-5.500-6.500-8.500-6.500-12a6.500 6.500 0 0 1 13 0c0 3.500-2.500 6.500-6.500 12z"/><circle cx="12" cy="9" r="2.200"/>', shops: '<path d="M4 9l1.500-5h13L20 9M5 9v11h14V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0"/>', friends: '<circle cx="9" cy="8" r="3.200"/><path d="M3 19.500c0-4 2.500-6 6-6s6 2 6 6M16 5.200a3.200 3.200 0 0 1 0 5.800M17.500 14c2.300.6 3.700 2.400 3.700 5.500"/>' };
const sign = (id: List) => { const s = document.createElement('i'); s.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SIGNS[id]}</svg>`; return s; };

export class CityMap {
  readonly root = make('section', 'vl-map');
  private canvas = make('canvas');
  private g = this.canvas.getContext('2d')!;
  private x = 0; private z = 0; private zoom = 1;
  open = false;
  markers: Marker[] = [];
  route?: number[];
  /** A tap on the map, and how many metres a fingertip covers there. Answers with what was hit. */
  onPick?: (x: number, z: number, reach: number) => Choice | undefined;
  /** A line in one of the lists. */
  onChoose?: (list: List, id: string) => Choice | undefined;
  onStop?: () => void;
  /** What the card is about at the moment. */
  choice?: Choice;
  private card = make('div', 'vl-card'); private list = make('div', 'vl-places'); private tabs = make('div', 'vl-tabs'); private halt = make('button', 'vl-halt', 'End route');
  /** The lists lie on the map as one small card, folded away to its tabs where the screen is small. */
  private find = make('div', 'vl-find');
  private shown: List = 'places';
  private pointers = new Map<number, { x: number; y: number }>();
  private moved = 0;
  private spread = 0;

  constructor(parent: HTMLElement, private sheet: HTMLCanvasElement, private net: Network, close: () => void) {
    this.root.hidden = true; this.root.setAttribute('aria-label', 'City map');
    const head = make('header'), shut = make('button', 'vl-close', '✕'), zoom = make('div', 'vl-zoom');
    shut.setAttribute('aria-label', 'Close map'); shut.onclick = close;
    this.halt.onclick = () => { this.onStop?.(); this.route = undefined; this.markers = this.markers.filter(m => m.kind !== 'goal'); this.halt.hidden = true; this.draw(); };
    head.append(make('h2', '', 'Where to?'), this.halt);
    for (const [id, name] of [['places', 'Places'], ['shops', 'Shops'], ['friends', 'Friends']] as const) { const b = make('button', '', name); b.dataset.list = id; b.prepend(sign(id)); b.onclick = () => { this.unfold(this.list.hidden || this.shown !== id); this.fill(id); this.draw(); }; this.tabs.append(b); }
    for (const [text, name, act] of [['+', 'Closer', () => this.closer(1.5)], ['−', 'Farther', () => this.closer(1 / 1.5)], ['◎', 'Where I am', () => { const me = this.markers.find(m => m.kind === 'player'); if (me) { this.x = me.x; this.z = me.z; this.zoom = Math.max(this.zoom, 2.6); this.draw(); } }]] as const) { const b = make('button', '', text); b.setAttribute('aria-label', name); b.onclick = act; zoom.append(b); }
    this.card.hidden = true;
    this.find.append(head, this.tabs, this.list); this.root.append(this.canvas, this.find, zoom, this.card, shut); parent.append(this.root);
    this.canvas.addEventListener('pointerdown', e => { this.canvas.setPointerCapture(e.pointerId); this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (this.pointers.size === 1) this.moved = 0; this.spread = 0; });
    this.canvas.addEventListener('pointermove', e => {
      const p = this.pointers.get(e.pointerId); if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y, k = this.scale();
      p.x = e.clientX; p.y = e.clientY; this.moved += Math.hypot(dx, dy);
      this.x -= dx / k / this.pointers.size; this.z -= dy / k / this.pointers.size;
      if (this.pointers.size === 2) { this.moved = 99; const [a, b] = [...this.pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (this.spread) this.zoom = Math.min(7, Math.max(1, this.zoom * d / this.spread)); this.spread = d; }
      this.draw();
    });
    const up = (e: PointerEvent) => {
      const only = this.pointers.size === 1; this.pointers.delete(e.pointerId); this.spread = 0;
      if (e.type !== 'pointerup' || !only || this.moved > 9) return;
      const r = this.canvas.getBoundingClientRect(), k = this.scale();
      this.pick(this.x + (e.clientX - r.left - r.width / 2) / k, this.z + (e.clientY - r.top - r.height / 2) / k, 17 / k);
    };
    this.canvas.addEventListener('pointerup', up); this.canvas.addEventListener('pointercancel', up);
    this.canvas.addEventListener('wheel', e => { e.preventDefault(); this.closer(e.deltaY > 0 ? 0.89 : 1.12); }, { passive: false });
    window.addEventListener('resize', () => this.draw());
  }
  private closer(f: number) { this.zoom = Math.min(7, Math.max(1, this.zoom * f)); this.draw(); }
  private scale() { const r = this.canvas.getBoundingClientRect(); return Math.min(r.width / W, r.height / H) * this.zoom; }
  /** Tap a spot. The same spot twice means "go". */
  pick(x: number, z: number, reach: number) {
    const c = this.onPick?.(x, z, reach), old = this.choice;
    if (c && old && c.name === old.name && Math.hypot(c.x - old.x, c.z - old.z) < Math.max(3, reach)) return this.confirm();
    this.select(c);
  }
  select(c?: Choice, centre = false) {
    this.choice = c; this.card.hidden = !c; this.card.replaceChildren();
    if (c) {
      const words = make('div'), go = make('button', 'vl-go', c.verb ?? 'Guide me there'), no = make('button', 'vl-no', '✕');
      const way = c.far === undefined ? '' : `${metres(c.far)} · about ${minutes(c.seconds ?? 0)}`;
      words.append(make('strong', '', c.name[0].toUpperCase() + c.name.slice(1)), make('span', '', c.note), make('b', '', way));
      no.setAttribute('aria-label', 'Choose somewhere else'); no.onclick = () => this.select(); go.onclick = () => this.confirm();
      this.card.style.setProperty('--tint', c.color ?? '#ef5b45'); this.card.append(words, go, no);
      if (centre) { this.x = c.x; this.z = c.z; this.zoom = Math.max(this.zoom, window.innerWidth > 760 ? 2 : 2.6); const k = this.scale(), [left, below] = this.hidden(); this.x -= left / 2 / k; this.z += below / 2 / k; }
    }
    this.draw();
  }
  confirm() { const c = this.choice; if (!c) return; this.select(); c.go(); }
  fill(kind: List) {
    this.shown = kind;
    for (const b of this.tabs.children) b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.list === kind && !this.list.hidden));
    const friends = this.markers.filter(m => m.kind === 'friend'), rows: [string, string, string, string][] =
      kind === 'places' ? DISTRICTS.map(d => [d.id, d.name, d.note, '#' + d.tint.toString(16).padStart(6, '0')]) :
      kind === 'shops' ? this.markers.filter(m => m.kind === 'shop' || m.kind === 'home').map(m => [m.id!, m.label!, m.owned ? 'Yours' : 'Not yours yet', m.owned ? m.color : '#b8b0a2'] as [string, string, string, string]).sort((a, b) => Number(b[2] === 'Yours') - Number(a[2] === 'Yours') || a[1].localeCompare(b[1])) :
      friends.map(m => [m.id!, m.label!, 'Here in the city', m.color]);
    this.list.replaceChildren(...rows.map(([id, name, note, tint]) => {
      const b = make('button'); b.dataset.place = id; b.append(make('strong', '', name), make('span', '', note)); b.style.setProperty('--tint', tint);
      b.onclick = () => { if (this.small) { this.unfold(false); this.fill(kind); } this.select(this.onChoose?.(kind, id), true); }; return b;
    }));
    if (!rows.length) this.list.append(make('p', '', 'Nobody else is here yet. Friends who join you show up on the map.'));
    this.list.scrollTo(0, 0);
  }
  private get small() { return window.innerWidth <= 760 || window.innerHeight <= 500; }
  private unfold(on: boolean) { this.list.hidden = !on; }
  /** How much of the sheet the open list hides, at the left or along the bottom. */
  private hidden(): [left: number, below: number] {
    if (this.list.hidden) return [0, 0];
    const r = this.root.getBoundingClientRect(), f = this.find.getBoundingClientRect();
    return f.top - r.top > r.height / 2 ? [0, r.bottom - f.top] : [f.right - r.left, 0];
  }
  /** It opens out of the small map, or out of whatever was pressed, and goes back in there. */
  from(el?: Element) {
    const r = el?.getClientRects().length ? el.getBoundingClientRect() : undefined;
    this.root.style.setProperty('--mx', r ? `${r.left + r.width / 2}px` : '100%'); this.root.style.setProperty('--my', r ? `${r.top + r.height / 2}px` : '0px');
  }
  show(on: boolean, x = 0, z = 0) {
    this.open = on; this.root.hidden = !on; this.choice = undefined; this.card.hidden = true;
    if (!on) return;
    this.halt.hidden = !this.markers.some(m => m.kind === 'goal'); this.unfold(!this.small); this.fill(this.shown);
    this.zoom = window.innerHeight <= 500 ? 2 : window.innerWidth > 760 ? 1 : Math.max(2.1, window.innerHeight / H / Math.min(window.innerWidth / W, window.innerHeight / H)); this.x = x; this.z = z;
    this.draw();
  }
  draw() {
    if (!this.open) return;
    const c = this.canvas, g = this.g, r = c.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!r.width) return;
    if (c.width !== Math.round(r.width * dpr) || c.height !== Math.round(r.height * dpr)) { c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr); }
    const k = this.scale(), hw = r.width / 2 / k, hh = r.height / 2 / k, [left, below] = this.hidden(), keep = (v: number, a: number, b: number, h: number) => b - a <= h * 2 ? (a + b) / 2 : Math.min(b - h, Math.max(a + h, v));
    this.x = keep(this.x, BOUNDS.x0 - left / k, BOUNDS.x1, hw); this.z = keep(this.z, BOUNDS.z0, BOUNDS.z1 + below / k, hh);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); 
    const X = (x: number) => r.width / 2 + (x - this.x) * k, Y = (z: number) => r.height / 2 + (z - this.z) * k, at = (x: number, z: number): [number, number] => [X(x), Y(z)];
    g.imageSmoothingEnabled = true;
    // Past the edge of the sheet its last colours simply go on, so the land and the sea have no border.
    const L = X(BOUNDS.x0), T = Y(BOUNDS.z0), R = L + W * k, B = T + H * k, sw = this.sheet.width, sh = this.sheet.height;
    const past = (sx: number, sy: number, w: number, h: number, x: number, y: number, dw: number, dh: number) => { if (dw > 0 && dh > 0) g.drawImage(this.sheet, sx, sy, w, h, x, y, dw, dh); };
    past(0, 0, 2, 2, 0, 0, L + 1, T + 1); past(sw - 2, 0, 2, 2, R - 1, 0, r.width - R + 1, T + 1); past(0, sh - 2, 2, 2, 0, B - 1, L + 1, r.height - B + 1); past(sw - 2, sh - 2, 2, 2, R - 1, B - 1, r.width - R + 1, r.height - B + 1);
    past(0, 0, sw, 2, L, 0, W * k, T + 1); past(0, sh - 2, sw, 2, L, B - 1, W * k, r.height - B + 1); past(0, 0, 2, sh, 0, T, L + 1, H * k); past(sw - 2, 0, 2, sh, R - 1, T, r.width - R + 1, H * k);
    g.drawImage(this.sheet, L, T, W * k, H * k);
    // Mist lies over what nobody has drawn.
    const mist = (x0: number, y0: number, x1: number, y1: number, x: number, y: number, w: number, h: number) => { if (w < 1 || h < 1) return; const m = g.createLinearGradient(x0, y0, x1, y1); m.addColorStop(0, 'rgba(236,232,214,0)'); m.addColorStop(1, 'rgba(236,232,214,.96)'); g.fillStyle = m; g.fillRect(x, y, w, h); }, fade = 46;
    if (T > 0) mist(0, T + fade, 0, T - 8, 0, 0, r.width, T + fade); if (L > 0) mist(L + fade, 0, L - 8, 0, 0, 0, L + fade, r.height); if (R < r.width) mist(R - fade, 0, R + 8, 0, R - fade, 0, r.width - R + fade, r.height);
    const picked = this.choice;
    if (this.route && !picked) drawWay(g, this.route, at);
    if (picked?.line) drawWay(g, picked.line, at, 5, '#3f7fa8', [11, 8]);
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
    const shops = this.markers.filter(m => m.kind === 'shop' || m.kind === 'home'), friends = this.markers.filter(m => m.kind === 'friend'), pin = Math.min(1, 0.55 + k * 0.32);
    for (const m of [...shops, ...friends]) used.push([X(m.x), Y(m.z), 9 * pin, 9 * pin]);
    for (const m of this.markers) if (m.kind === 'goal' || m.kind === 'player') used.push([X(m.x), Y(m.z) - (m.kind === 'goal' ? 11 : 0), 9, 13]);
    if (picked) used.push([X(picked.x), Y(picked.z) - 11, 9, 13]);
    for (const m of friends) if (m.label) words(m.label, X(m.x), Y(m.z) + 18, 12, '#2b2d42');
    for (const d of DISTRICTS) for (const dy of [0, -17, 17, -32, 32, 46, 60]) { const n = used.length; words(d.name, X(d.x), Y(d.z) + dy, 14, '#3c3a35'); if (used.length > n) break; }
    if (k > 1.35) for (const m of shops) if (m.label) words(m.label, X(m.x), Y(m.z) + 17, 11.5, m.owned ? '#22504a' : '#5d564c');
    // From far off, a bus stop or a car park is left out where it would sit on a name.
    const quiet = k < 2.6 ? new Set(this.markers.filter(m => minor(m) && used.some(u => Math.abs(u[0] - X(m.x)) < u[2] + 5 && Math.abs(u[1] - Y(m.z)) < u[3] + 5))) : undefined;
    if (k > 1.9) for (const m of this.markers) if (m.kind === 'stop' && m.label) words(m.label, X(m.x), Y(m.z) + 12, 10.5, '#2a6660');
    if (k > 1.7) {
      const names = new Set<string>();
      for (const e of [...this.net.edges].sort((a, b) => b.length - a.length)) {
        if (names.has(e.name)) continue;
        const f = this.net.frame(e, e.length * 0.5, 0); let a = Math.atan2(f.tz, f.tx); if (a > Math.PI / 2) a -= Math.PI; if (a < -Math.PI / 2) a += Math.PI;
        const n = used.length; words(e.name, X(f.x), Y(f.z), 11, e.foot ? '#8a5a3a' : '#6a5744', a); if (used.length > n) names.add(e.name);
      }
    }
    for (const m of this.markers) if (!quiet?.has(m)) drawMarker(g, m, X(m.x), Y(m.z), k);
    if (picked) drawMarker(g, { kind: 'goal', x: picked.x, z: picked.z, color: '#3f7fa8' }, X(picked.x), Y(picked.z), k);
  }
}

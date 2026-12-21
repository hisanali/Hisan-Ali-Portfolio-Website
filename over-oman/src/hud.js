// Instruments, the round map and the names that float over the land.

import * as THREE from '/evermile/vendor/three.module.js';
import { lonToX, latToZ, worldToTile } from './geo.js?v=12';
import { PLACES } from './places.js?v=33';

const $ = (s) => document.querySelector(s);
const fmt = new Intl.NumberFormat('en');
const POINTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
export function bearingName(deg) { return POINTS[Math.round(((deg % 360) + 360) % 360 / 45) % 8]; }

export class Hud {
  constructor(terrain) {
    this.terrain = terrain;
    this.el = { speed: $('#g-speed'), alt: $('#g-alt'), agl: $('#g-agl'), where: $('#whereabouts'), warn: $('#warn'), thrFill: $('#thr-fill'), thrKnob: $('#thr-knob') };
    this.compass = $('#compass').getContext('2d');
    this.mini = $('#minimap').getContext('2d');
    this.mapImage = new Image();
    this.mapMeta = null;
    this.visited = new Set();
    this.labels = [];
    this.v = new THREE.Vector3();
    this.tick = 0;
    this.last = {};
    const host = $('#labels');
    for (const p of PLACES) {
      const el = document.createElement('div');
      el.className = 'pl r' + p.rank;
      el.innerHTML = `<b>${p.name}</b><span lang="ar" dir="rtl">${p.ar}</span><em></em>`;
      el.style.opacity = '0';
      host.appendChild(el);
      this.labels.push({ p, el, dist: el.lastChild, x: lonToX(p.lon), z: latToZ(p.lat), y: null, shown: false, km: -1 });
    }
  }

  async loadMap(base) {
    this.mapMeta = await (await fetch(base + 'map.json')).json();
    this.mapImage.src = base + 'map.webp';
    await this.mapImage.decode().catch(() => {});
  }

  // World metres to pixels on the overview map.
  mapXY(wx, wz) {
    const m = this.mapMeta, [tx, ty] = worldToTile(wx, wz, m.z);
    return [(tx - m.x0) * m.tile, (ty - m.y0) * m.tile];
  }

  markVisited(id) { this.visited.add(id); const l = this.labels.find(l => l.p.id === id); if (l) l.el.classList.add('seen'); }

  setText(key, el, value) { if (this.last[key] !== value) { this.last[key] = value; el.textContent = value; } }

  update(flight, camera, exag, width, height) {
    this.tick++;
    this.setText('s', this.el.speed, fmt.format(Math.round(flight.speed * 3.6)));
    this.setText('a', this.el.alt, fmt.format(Math.max(0, Math.round(flight.pos.y / exag / 5) * 5)));
    this.setText('g', this.el.agl, fmt.format(Math.max(0, Math.round(flight.agl / exag / 5) * 5)));
    const pct = (flight.throttle * 100).toFixed(1) + '%';
    if (this.last.t !== pct) { this.last.t = pct; this.el.thrFill.style.height = pct; this.el.thrKnob.style.bottom = pct; }
    this.el.warn.classList.toggle('show', flight.warn);
    this._compass(flight.heading * 180 / Math.PI);
    if (this.tick % 3 === 0) this._labels(flight, camera, width, height);
    if (this.tick % 6 === 0) this._minimap(flight);
    if (this.tick % 30 === 0) this._whereabouts(flight);
  }

  _compass(heading) {
    const c = this.compass, W = 720, H = 88;
    c.clearRect(0, 0, W, H);
    const span = 90, px = W / span;
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    for (let d = Math.ceil((heading - span / 2) / 5) * 5; d <= heading + span / 2; d += 5) {
      const x = W / 2 + (d - heading) * px, n = ((d % 360) + 360) % 360;
      const edge = Math.min(1, (1 - Math.abs(x - W / 2) / (W / 2)) * 3);
      c.globalAlpha = edge;
      c.fillStyle = '#f7f2e8';
      if (n % 45 === 0) {
        c.font = (n % 90 === 0 ? '600 30px ' : '500 22px ') + 'Geist, system-ui, sans-serif';
        c.fillStyle = n === 0 ? '#f2bd72' : '#f7f2e8';
        c.fillText(POINTS[n / 45], x, 44);
        c.fillRect(x - 1.5, 56, 3, 20);
      } else if (n % 15 === 0) {
        c.globalAlpha = edge * 0.75;
        c.font = '400 18px "Geist Mono", ui-monospace, monospace';
        c.fillText(String(n), x, 42);
        c.fillRect(x - 1, 60, 2, 14);
      } else { c.globalAlpha = edge * 0.5; c.fillRect(x - 1, 66, 2, 8); }
    }
    c.globalAlpha = 1; c.fillStyle = '#f2bd72';
    c.beginPath(); c.moveTo(W / 2, 80); c.lineTo(W / 2 - 9, 88); c.lineTo(W / 2 + 9, 88); c.fill();
  }

  _whereabouts(flight) {
    let best = null, bd = 1e12;
    for (const l of this.labels) { if (l.p.kind === 'sea') continue; const d = Math.hypot(l.x - flight.pos.x, l.z - flight.pos.z) * (l.p.rank === 3 ? 1.5 : 1); if (d < bd) { bd = d; best = l; } }
    if (!best) return;
    const d = Math.hypot(best.x - flight.pos.x, best.z - flight.pos.z) / 1000;
    const brg = Math.atan2(flight.pos.x - best.x, -(flight.pos.z - best.z)) * 180 / Math.PI;
    const lat = flight.lat, lon = flight.lon;
    const where = d < 4 ? `Over <b>${best.p.name}</b>` : `${Math.round(d)} km ${bearingName(brg)} of <b>${best.p.name}</b>`;
    const html = `${where} · ${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'} ${lon.toFixed(2)}°E`;
    if (this.last.w !== html) { this.last.w = html; this.el.where.innerHTML = html; }
  }

  _labels(flight, camera, width, height) {
    const cands = [];
    for (const l of this.labels) {
      const dx = l.x - camera.position.x, dz = l.z - camera.position.z, d = Math.hypot(dx, dz);
      const reach = [0, 260000, 95000, 38000][l.p.rank];
      let ok = d < reach && d > 300;
      if (ok) {
        if (l.y === null || this.tick % 90 === 0) l.y = this.terrain.heightAt(l.x, l.z);
        this.v.set(l.x, l.y + Math.max(60, d * 0.012), l.z).project(camera);
        ok = this.v.z < 1 && Math.abs(this.v.x) < 1.05 && this.v.y > -1 && this.v.y < 0.86;
        if (ok) cands.push({ l, d, sx: (this.v.x + 1) / 2 * width, sy: (1 - this.v.y) / 2 * height, score: d * [0, 0.25, 0.7, 1][l.p.rank], fade: Math.min(1, (reach - d) / (reach * 0.25)) });
      }
      if (!ok && l.shown) { l.shown = false; l.el.style.opacity = '0'; }
    }
    cands.sort((a, b) => a.score - b.score);
    const taken = [];
    for (const c of cands) {
      const w = 130, h = 62;
      const hit = taken.length >= 11 || taken.some(t => Math.abs(t.sx - c.sx) < w && Math.abs(t.sy - c.sy) < h);
      if (hit) { if (c.l.shown) { c.l.shown = false; c.l.el.style.opacity = '0'; } continue; }
      taken.push(c);
      const l = c.l;
      l.el.style.transform = `translate(-50%, -100%) translate(${c.sx.toFixed(1)}px, ${c.sy.toFixed(1)}px)`;
      l.el.style.opacity = c.fade.toFixed(2);
      l.shown = true;
      const km = c.d < 10000 ? Math.round(c.d / 100) / 10 : Math.round(c.d / 1000);
      if (km !== l.km) { l.km = km; l.dist.textContent = (l.p.elev ? fmt.format(l.p.elev) + ' m · ' : '') + km + ' km'; }
    }
  }

  _minimap(flight) {
    const c = this.mini, S = 360, m = this.mapMeta;
    if (!m || !this.mapImage.naturalWidth) return;
    const [px, py] = this.mapXY(flight.pos.x, flight.pos.z);
    const view = 150;               // map pixels across the dial, about 290 km
    c.save();
    c.clearRect(0, 0, S, S);
    c.beginPath(); c.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#14314a'; c.fillRect(0, 0, S, S);
    const k = S / view;
    c.imageSmoothingQuality = 'high';
    c.drawImage(this.mapImage, px - view / 2, py - view / 2, view, view, 0, 0, S, S);
    c.fillStyle = 'rgba(8,13,20,.18)'; c.fillRect(0, 0, S, S);
    // Oman's border.
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; c.setLineDash([6, 6]);
    for (const ring of m.border) {
      c.beginPath();
      for (let i = 0; i < ring.length; i++) { const x = (ring[i][0] - px) * k + S / 2, y = (ring[i][1] - py) * k + S / 2; i ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.stroke();
    }
    c.setLineDash([]);
    for (const l of this.labels) {
      if (l.p.rank > 2) continue;
      const [x0, y0] = this.mapXY(l.x, l.z);
      const x = (x0 - px) * k + S / 2, y = (y0 - py) * k + S / 2;
      if (Math.hypot(x - S / 2, y - S / 2) > S / 2 - 8) continue;
      c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2);
      c.fillStyle = this.visited.has(l.p.id) ? '#f2bd72' : '#fff'; c.fill();
      c.lineWidth = 2; c.strokeStyle = 'rgba(9,14,21,.8)'; c.stroke();
    }
    // The route still to fly.
    const r = flight.route;
    if (r) {
      c.strokeStyle = '#f2bd72'; c.lineWidth = 3; c.beginPath();
      for (let i = r.i; i < r.path.length; i += 4) { const [x0, y0] = this.mapXY(r.path[i].x, r.path[i].z); const x = (x0 - px) * k + S / 2, y = (y0 - py) * k + S / 2; i === r.i ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.stroke();
    }
    // The aircraft.
    c.translate(S / 2, S / 2); c.rotate(flight.heading);
    c.beginPath(); c.moveTo(0, -20); c.lineTo(13, 14); c.lineTo(0, 7); c.lineTo(-13, 14); c.closePath();
    c.fillStyle = '#e0414b'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke();
    c.restore();
    c.font = '600 24px Geist, system-ui, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#f2bd72';
    c.fillText('N', S / 2, 30);
  }
}

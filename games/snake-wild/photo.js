import { WATER, poolDistance } from './terrain.js';
import { clamp, lerp } from './util.js';

const NEAR = 1.5, FAR = 17;
// Photo mode: the moment is held still while the camera is moved around the python by hand.
export class Photo {
  constructor(game) {
    this.game = game; this.on = false; const zone = game.hud.canvas, fingers = this.fingers = new Map();
    const spread = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    zone.addEventListener('pointerdown', (e) => { if (!this.on || (e.pointerType === 'mouse' && e.button)) return; e.preventDefault(); fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); zone.setPointerCapture?.(e.pointerId); if (fingers.size === 2) this.span = spread(); });
    zone.addEventListener('pointermove', (e) => { const f = fingers.get(e.pointerId); if (!this.on || !f) return; const dx = e.clientX - f.x, dy = e.clientY - f.y; f.x = e.clientX; f.y = e.clientY; const n = fingers.size; if (n > 2) return; if (n === 2) { const s = spread(); if (s > 20 && this.span > 20) this.zoom(this.span / s); this.span = s; } this.turn(-dx * .0062 / n, dy * .005 / n); });
    const lift = (e) => { fingers.delete(e.pointerId); if (fingers.size === 2) this.span = spread(); }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(n, lift);
    zone.addEventListener('wheel', (e) => { if (!this.on) return; e.preventDefault(); this.zoom(Math.exp(clamp(e.deltaY * (e.deltaMode ? 16 : 1), -120, 120) * .0016)); }, { passive: false });
  }
  open() {
    const g = this.game, p = g.world.python, e = g.eye; this.on = true; this.fingers.clear(); this.x = p.head.position.x; this.y = p.head.position.y; this.z = p.head.position.z; this.under = e.y < WATER;
    const dx = e.x - this.x, dy = e.y - this.y, dz = e.z - this.z, d = Math.hypot(dx, dy, dz) || 1; this.a = Math.atan2(dz, dx); this.b = clamp(Math.asin(dy / d), -.2, 1.35); this.d = clamp(d * .8, NEAR, FAR); this.dirty = true;
  }
  close() { this.on = false; this.fingers.clear(); }
  turn(a, b) { this.a += a; this.b = clamp(this.b + b, -.35, 1.45); this.dirty = true; }
  zoom(k) { this.d = clamp(this.d * k, NEAR, FAR); this.dirty = true; }
  key(code) { const s = .12; if (code === 'ArrowLeft') this.turn(s, 0); else if (code === 'ArrowRight') this.turn(-s, 0); else if (code === 'ArrowUp') this.turn(0, s); else if (code === 'ArrowDown') this.turn(0, -s); else if (code === 'Equal' || code === 'NumpadAdd') this.zoom(.88); else if (code === 'Minus' || code === 'NumpadSubtract') this.zoom(1.14); else return false; return true; }
  aimed() {
    const g = this.game, w = g.world, T = w.terrain, c = w.camera, e = c.position, k = Math.cos(this.b); e.set(this.x + Math.cos(this.a) * k * this.d, this.y + Math.sin(this.b) * this.d, this.z + Math.sin(this.a) * k * this.d);
    // Nothing solid between the lens and the head: a trunk or stone in the way brings the camera in front of it.
    const steps = 24; for (let i = 3; i <= steps; i++) { const q = i / steps, x = lerp(this.x, e.x, q), z = lerp(this.z, e.z, q), y = lerp(this.y, e.y, q); if (T.still(x, z) < .12 && y < T.groundHeight(x, z) + (w.python.climbing ? 1 : 1.6)) { const back = Math.max(NEAR / this.d, (i - 1) / steps); e.set(lerp(this.x, e.x, back), lerp(this.y, e.y, back), lerp(this.z, e.z, back)); break; } }
    for (let n = 0; n < 2; n++) { g.aside(e); if (!this.under && e.y < T.groundHeight(e.x, e.z) + 2.2) T.resolve(e, .4); if (this.under) g.inside(e); else e.y = Math.max(e.y, T.groundHeight(e.x, e.z) + .28, poolDistance(e.x, e.z) < 1 || T.groundHeight(e.x, e.z) < WATER ? WATER + .26 : -9); }
    c.lookAt(this.x, this.y + .04, this.z); c.updateMatrixWorld(); w.flora.crown.mesh.visible = w.air.shafts.visible = e.y < 11 && !this.under;
  }
  draw() { if (!this.dirty) return; this.dirty = false; this.aimed(); const w = this.game.world; w.update(0, this.game.focus.clone().set(this.x, 0, this.z), 16); w.render(); }
  // Rendered again at a larger size than the screen shows, then handed over as a file.
  async save() {
    const w = this.game.world, r = w.renderer, long = Math.max(w.w, w.h), was = r.getPixelRatio(), most = Math.min(2880, r.capabilities.maxTextureSize); let blob = null;
    try { r.setPixelRatio(Math.max(was, Math.min(3, most / long))); r.setSize(w.w, w.h, false); this.dirty = true; this.draw(); blob = await new Promise((done) => r.domElement.toBlob(done, 'image/jpeg', .93)); } finally { w.resize(); this.dirty = true; if (this.on) this.draw(); }
    if (!blob) return false; const name = 'snake-into-the-wild.jpg', file = new File([blob], name, { type: 'image/jpeg' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return true; } catch (e) { if (e.name === 'AbortError') return null; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); return true;
  }
}

// What the player can do right now and what it costs: ties places, purse, food, sleep, clothes and fuel together.
import { nearest, pump } from './use.js';
import { SHOPS, seller } from './venues.js';
import { forecast, GOODS, MENU, DRINK, TOPS, LEGS, TANK, LITRE, rial } from './game.js';
import { sheet, fade } from './ui.js';
import { Handover } from './handover.js';
import { height } from './ground.js';
import * as THREE from 'three';

export class Deeds {
  constructor(o) { Object.assign(this, o); this.spot = null; this.scan = 0; this.pumping = 0; this.dress(); this.world.weather(forecast(this.game.s.day, this.game.s.hour), 1); this.world.time(this.game.s.hour, 1); this.sky = 1; }
  reset() { this.last = null; sheet.close(); const u = this.use; u.give?.stop(); if (u.s) u.s.busy = 0; Object.assign(u, { s: null, phase: '', busy: 0, sip: 0, last: null, until: 0 }); u.hold(null); this.stop(); }
  near() { return this.spot ? this.spot.label : ''; }
  left() { this.scan = 0; }
  canRise() { return this.use.phase === 'on' && !this.use.busy && !this.use.sip; }
  rise() { if (this.canRise()) this.use.up(); }
  go() { const s = this.spot; if (!s) return; if (!this.use.go(s, () => this.arrive(s))) this.say('There is no way through to that just now.'); }
  arrive(s) {
    const u = this.use, wait = (t, f) => { u.busy = 1; u.until = t; this.later = [t, () => { u.busy = 0; u.until = 0; f(); }]; };
    if (s.do === 'buy') { u.busy = 1; this.audio.chime(); this.serve(s); } else if (s.do === 'eat') wait(4.2, () => { u.up(); u.hold('cup', 'home'); this.say('Fresh karak. Drink it here or take it with you.'); this.audio.chime(); }); else if (s.do === 'wardrobe') wait(1.3, () => { u.busy = 1; this.wardrobe(); }); else if (s.do === 'save') wait(1.4, () => { u.busy = 1; this.desk(); });
  }
  done() { this.use.busy = 0; this.use.up(); }
  /** whoever stands behind a counter: a stall's own seller, or the one at the till indoors */
  keeper(s) { if (s.stall) return seller(s.stall); const x = s.x + Math.sin(s.yaw) * 1.45, z = s.z + Math.cos(s.yaw) * 1.45; return this.people?.()?.list.find(a => a.kind === 'still' && a.act !== 'talk' && Math.hypot(a.p.x - x, a.p.z - z) < .6) || null; }
  /** they get to work when you order, hand over what you bought when you are done, and go back to waiting */
  serve(s) {
    const S = SHOPS[s.stall], a = this.keeper(s), F = this.people?.(), act = a?.act, back = () => { if (F && a && a.act !== act) { a.act = act; F.pose(a); } }; if (a) this.audio.voice(.5, a.m); this.last = null;
    this.counter(S ? S.title : s.title ? s.title : s.shop === 'cafe' ? 'Qahwa Bahr' : 'Al Mina Market', S || s.sells ? Object.entries((S || s).sells) : MENU[s.shop].map(id => [id, GOODS[id].p]), () => { if (F && a && a.act !== 'serve') { a.act = 'serve'; F.pose(a); } }, () => {
      const id = this.last, u = this.use; this.last = null; if (!id) { back(); this.done(); return; } if (!a || !F.list.includes(a)) { u.hold(GOODS[id].k, id); this.done(); return; }
      new Handover({ use: u, a, crowd: F.crowd, scene: u.scene, kind: GOODS[id].k, id, high: s.high, given: () => this.audio.voice(.35, a.m), done: () => { back(); this.done(); } });
    });
  }
  counter(title, sells, sold, left) {
    const g = this.game, make = () => ({ title, note: `You have ${rial(g.s.money)}`, onclose: left, rows: sells.map(([id, price]) => { const G = GOODS[id], n = g.s.bag[id]; return { label: G.n, note: [G.e && `${G.e} energy`, n && `${n} in your bag`].filter(Boolean).join(', ') || 'A gift', side: rial(price), off: g.s.money + 1e-9 < price, on: () => { if (g.buy(id, price)) { sold?.(); this.audio.chime(); if (G.k) this.last = id; } return make(); } }; }) }); sheet.show(make());
  }
  wardrobe() { const s = this.game.s, make = () => ({ title: 'Wardrobe', grid: 1, onclose: () => { this.game.save(); this.done(); }, rows: [{ head: 'Shirt' }, ...TOPS.map(([n, c], i) => ({ label: n, swatch: c || '#e4dfd3', pressed: s.look === i, on: () => { s.look = i; this.dress(); return make(); } })), { head: 'Trousers' }, ...LEGS.map(([n, c], i) => ({ label: n, swatch: c || '#3c4a63', pressed: s.legs === i, on: () => { s.legs = i; this.dress(); return make(); } }))] }); sheet.show(make()); }
  dress() { this.hero.wear(TOPS[this.game.s.look]?.[1], LEGS[this.game.s.legs]?.[1]); }
  desk() { const s = this.game.s; this.game.save(); sheet.show({ title: 'Your desk', note: 'Everything is saved on this device.', onclose: () => this.done(), rows: [{ label: `Day ${s.day}`, note: `${rial(s.earned)} earned, ${rial(s.spent)} spent, ${s.km.toFixed(1)} km driven`, on: () => true }, ...(this.extra?.() || [])] }); }
  night() { const u = this.use; u.busy = 1; fade('Good morning', () => { const g = this.game; g.sleep(7); this.world.weather(forecast(g.s.day, 7), 1); this.world.time(7, 1); this.onmorning?.(); }).then(() => { u.busy = 0; u.t = 0; this.say(`Day ${this.game.s.day}. You feel rested.`); u.up(); }); }
  // ---- food in hand, fuel at the pump: the second button
  item() {
    const p = this.player, u = this.use; if (p.mode === 'drive') { const d = p.ride.drive, near = d.kmh < 1 && pump(d); if (this.pumping) return 'Stop filling'; return near && this.game.s.fuel < TANK - .5 ? 'Fill up' : this.more?.() || ''; }
    if (u.sip || p.auto || p.mode === 'use' && (u.phase !== 'on' || u.busy || u.s.do !== 'sit') || p.mode !== 'use' && p.mode !== 'foot') return ''; const id = u.item ? u.id : this.game.snack(); return id ? (DRINK[this.kind(id)] ? 'Drink' : 'Eat') : '';
  }
  kind(id) { return id === 'home' ? 'cup' : GOODS[id].k; }
  second() {
    const p = this.player, u = this.use, t = this.item(); if (!t || sheet.open) return; if (t === 'Fill up') { this.startFuel(pump(p.ride.drive)); return; } if (t === 'Stop filling') { this.stop(); return; } if (p.mode === 'drive') { this.onmore?.(); return; } const id = u.item ? u.id : this.game.snack(); if (!u.item) u.hold(this.kind(id), id);
    u.consume(() => { const e = id === 'home' ? 9 : GOODS[id].e; if (id === 'home') { this.game.s.energy = Math.min(100, this.game.s.energy + 9); this.game.touch(); } else this.game.use(id); this.say(`${id === 'home' ? 'Karak tea' : GOODS[id].n}. ${e} energy.`); });
  }
  startFuel([x, z]) { const d = this.player.ride.drive; this.pumping = 1; this.took = 0; this.audio.tick(); const s = Math.sin(d.yaw), c = Math.cos(d.yaw), side = (x - d.x) * c - (z - d.z) * s > 0 ? 1 : -1, A = new THREE.Vector3(x + Math.max(-1.2, Math.min(1.2, d.x - x)), 1.15, z + Math.sign(d.z - z) * .4), B = new THREE.Vector3(d.x + c * side * .98 - s * 1.75, height(d.x, d.z) + 1.12, d.z - s * side * .98 - c * 1.75), M = A.clone().lerp(B, .5); M.y = .32; const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([A, A.clone().lerp(M, .5).setY(.62), M, B.clone().lerp(M, .4).setY(.7), B]), 28, .017, 8), m = this.hose = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: .5 })); m.castShadow = true; this.use.scene.add(m); this.say('The attendant is filling the tank.'); }
  stop() { if (!this.pumping) return; this.pumping = 0; if (this.hose) { this.hose.removeFromParent(); this.hose.geometry.dispose(); this.hose.material.dispose(); this.hose = null; } if (this.took) this.say(`${this.took.toFixed(1)} litres, ${rial(this.took * LITRE)}`); this.audio.chime(); this.game.save(); }
  /** no fuel means a crawl, no energy means no sprint; pumps hold the car */
  limit(w, pd) { const g = this.game.s; if (this.pumping) { if (pd.gas > .3) this.stop(); pd = { ...pd, gas: 0, hand: 1 }; } else if (g.fuel <= 0 && pd.gas) pd = { ...pd, gas: this.player.ride && this.player.ride.drive.kmh < 25 ? pd.gas * .3 : 0 }; if (w.pace > 4.5 && g.energy < 8) w = { ...w, pace: 3.0 }; return [w, pd]; }
  tick(dt) {
    const p = this.player, g = this.game, u = this.use, busy = p.mode === 'use'; u.give?.update(dt); if (this.later && (this.later[0] -= dt) <= 0) { const f = this.later[1]; this.later = null; f(); } if (busy && p.mode === 'foot') p.stand(dt); u.tick(dt);
    if ((this.scan -= dt) <= 0) { this.scan = .15; this.spot = p.mode === 'foot' && !p.auto && !u.sip ? nearest(p.x, p.z, p.yaw) : null; }
    if (this.pumping) { const l = g.fill(dt * 4.2); this.took += l; if (l < 1e-4 || p.mode !== 'drive') this.stop(); } else if (p.mode === 'drive') { const d = p.ride.drive, was = g.s.fuel; g.burn(Math.abs(d.u) * dt, d.thr, dt); if (was > 8 && g.s.fuel <= 8) this.say('Fuel is low. The station is at the west end of the corniche.'); if (was > 0 && g.s.fuel <= 0) this.say('The tank is empty. The car will only crawl.'); }
    const h = this.world.hour, dh = this.h0 === undefined ? 0 : (h - this.h0 + 24) % 24; this.h0 = h; if (this.sky && this.world.rate) { const f = forecast(g.s.day, h); if (f !== this.world.goal) { this.world.weather(f); this.say({ clear: 'The sky is clearing.', haze: 'Humid haze is coming in from the sea.', dust: 'Dust is blowing in from the desert.', rain: 'It is starting to rain. The road will be slippery.' }[f]); } } if (p.mode === 'drive') p.ride.drive.dry = 1 - .22 * this.world.w.wet; g.pass(dt, dh < 1 ? dh : 0, p.mode === 'foot' && p.speed > 4.5 ? 1 : 0);
  }
}

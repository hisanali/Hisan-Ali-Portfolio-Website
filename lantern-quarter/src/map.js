// The courier's map: drawn from the same rectangles the walls and paths are built from.
import { BRIDGE, CANAL, DROWNED, SHOPS, UNDER, WALK, fromShop, vault } from './layout.js';
import { BENCHES, GARDEN, LAMPS, SCALE } from './places.js';

const NAMES = [['Tallow Row', -3.6, 26, 1], ['Lamp Court', 0, -7.4], ['Slackwater', -23, -4.6], ['Bellstair Terrace', 0, -36.5], ['Needle Lane', 25.4, 27.7], ['Weighhouse Market', 22, 50.6], ['Halfmoon Garden', -21.5, 38.4], ['Heron Bridge', -20.4, 17], ['Far Bank', -83, -5, 1], ['Ferry', -53, -9], ['Drowned Quarter', -56, -29, 1]];
/** The river is drawn narrower than it is, so the far bank fits on the sheet. */
const SHIFT = 27, fold = x => x > -34 ? x : x < -72 ? x + SHIFT : -34 + (x + 34) * (38 - SHIFT) / 38, X0 = -66, X1 = 39;
export const MAP_W = X1 - X0;
/** s = pixels per metre; o: { player:[x,z,yaw], goal:[x,z], kept:Set, route:[[x,z]..] } */
export function drawMap(cv, s, o = {}) {
  if (o.player && o.player[1] < -80) return drawLow(cv, s, o);
  const Z0 = -47, Z1 = 58.5, W = (X1 - X0) * s, H = (Z1 - Z0) * s, dpr = o.dpr || 1; cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr);
  const X = x => (fold(x) - X0) * s, Z = z => (z - Z0) * s, box = (x0, z0, x1, z1) => g.fillRect(X(x0), Z(z0), X(x1) - X(x0), (z1 - z0) * s);
  g.fillStyle = '#1b2b2a'; g.fillRect(0, 0, W, H); g.fillStyle = '#2f5663'; box(-88, Z0, -30, Z1); box(CANAL.x0 - 0.1, CANAL.z0, CANAL.x1, CANAL.z1);
  g.strokeStyle = '#5d8790'; g.lineWidth = 1; for (let z = Z0 + 2; z < Z1; z += 3.2) { g.beginPath(); for (let x = -87; x <= -31; x += 0.5) g.lineTo(X(x), Z(z + Math.sin(fold(x) * 1.3 + z) * 0.3)); g.stroke(); }
  g.strokeStyle = '#d8c08a'; g.lineWidth = Math.max(1.5, s * 0.28); g.setLineDash([s * 0.9, s * 0.8]); g.beginPath(); for (let i = 0; i <= 20; i++) { const t = i / 20, e = t * t * (3 - 2 * t); g.lineTo(X(-36 - 35 * t), Z(-5 + 4 * e + 9 * Math.sin(t * Math.PI * 2) * 0.35)); } g.stroke(); g.setLineDash([]);
  { // the other crossing: upriver, off the top of the sheet
    const x = X(-42), top = Z(-45.2), k = Math.max(5, s * 0.9); g.strokeStyle = '#ffc845'; g.lineWidth = Math.max(1.5, s * 0.28); g.setLineDash([s * 0.9, s * 0.8]); g.beginPath(); g.moveTo(X(-36.5), Z(-6)); g.quadraticCurveTo(x, Z(-8), x, Z(-16)); g.lineTo(x, top + k); g.stroke(); g.setLineDash([]); g.fillStyle = '#ffc845'; g.beginPath(); g.moveTo(x, top - k * 0.6); g.lineTo(x + k * 0.8, top + k); g.lineTo(x - k * 0.8, top + k); g.closePath(); g.fill(); }
  g.lineJoin = 'round'; g.strokeStyle = '#0c1514'; g.lineWidth = s * 0.9; for (const r of WALK) if (r.id !== 'bridge') g.strokeRect(X(r.x0), Z(r.z0), X(r.x1) - X(r.x0), (r.z1 - r.z0) * s);
  for (const r of WALK) { g.fillStyle = r.id === 'stair' ? '#a8987a' : r.own && r.id.match(/cut|tow|fquay|fstage|wharf/) ? '#8f8164' : r.id === 'hall' ? '#c9ae7c' : r.id === 'garden' ? '#b9b089' : '#cdbb95'; box(r.x0, r.z0, r.x1, r.z1); }
  g.strokeStyle = '#6e6048'; for (let z = -25.5; z < -18; z += 0.9) { g.beginPath(); g.moveTo(X(-5), Z(z)); g.lineTo(X(5), Z(z)); g.stroke(); }
  g.strokeStyle = '#4a4232'; g.lineWidth = s * 0.3; for (const x of [BRIDGE.x0 + 0.1, BRIDGE.x1 - 0.1]) { g.beginPath(); g.moveTo(X(x), Z(14)); g.lineTo(X(x), Z(20)); g.stroke(); }
  // garden beds, trees, fountain; hall columns and balance
  const ring = (r, a, b, c, w) => { g.strokeStyle = c; g.lineWidth = w * s; g.beginPath(); g.arc(X(GARDEN.x), Z(GARDEN.z), r * s, a, b); g.stroke(); }; ring(3.65, 0.38, 2.76, '#5c7a45', 1.8); ring(3.65, 3.52, 5.9, '#5c7a45', 1.8);
  const dot = (x, z, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(X(x), Z(z), r * s, 0, 7); g.fill(); }; dot(GARDEN.x, GARDEN.z, 1.5, '#4d7f8c'); dot(-27.2, 36, 2.2, '#5c7a45'); dot(-16.2, 34.6, 1.5, '#6d8a4c'); dot(-14.7, 27.4, 1.2, '#6d8a4c'); for (const [x, z] of LAMPS) dot(x, z, 0.35, '#7a3a1c'); for (const [x, z] of BENCHES) dot(x, z, 0.4, '#7a6547');
  for (const x of [18.5, 25.5]) for (const z of [41.5, 46, 50.5]) dot(x, z, 0.35, '#5a4a30'); g.strokeStyle = '#7a3a1c'; g.lineWidth = s * 0.35; g.beginPath(); g.moveTo(X(SCALE.x - 2.2), Z(SCALE.z)); g.lineTo(X(SCALE.x + 2.2), Z(SCALE.z)); g.stroke(); dot(SCALE.x, SCALE.z, 0.8, '#7a3a1c');
  // a small lit doorway for every shop that can be walked into
  for (const q of SHOPS) { const [x, z] = fromShop(q, q.door + q.dw / 2, 0), k = Math.max(2.3, s * 0.55), ax = Math.abs(q.nx) > 0.5; g.fillStyle = '#ffc845'; g.strokeStyle = '#3a2408'; g.lineWidth = 1; g.beginPath(); g.rect(X(x) - (ax ? k * 0.7 : k), Z(z) - (ax ? k : k * 0.7), ax ? k * 1.4 : k * 2, ax ? k * 2 : k * 1.4); g.fill(); g.stroke(); }
  if (o.route) { g.strokeStyle = '#a63f26'; g.lineWidth = Math.max(2, s * 0.35); g.setLineDash([s, s * 0.7]); g.beginPath(); for (const [x, z] of o.route) g.lineTo(X(x), Z(z)); g.stroke(); g.setLineDash([]); }
  const f = Math.max(11, s * 1.75); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${f}px "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif`; for (const [t, x, z, v] of NAMES) { g.save(); g.translate(X(x), Z(z)); if (v) g.rotate(-Math.PI / 2); g.lineWidth = 3; g.lineJoin = 'round'; g.strokeStyle = /Heron|Ferry|Drowned/.test(t) ? '#2f5663' : t === 'Far Bank' ? '#8f8164' : '#cdbb95'; g.fillStyle = /Heron|Ferry|Drowned/.test(t) ? '#f0e2c6' : '#20180c'; const m = Math.min(1, W / 4.1 / g.measureText(t).width * 1.35); g.scale(m, m); g.strokeText(t, 0, 0); g.fillText(t, 0, 0); g.restore(); }
  if (o.goal) { const [x, z] = o.goal; g.save(); g.translate(X(x), Z(z)); g.rotate(Math.PI / 4); g.fillStyle = '#a63f26'; g.strokeStyle = '#f0e2c6'; g.lineWidth = 2; const k = Math.max(5, s); g.fillRect(-k, -k, 2 * k, 2 * k); g.strokeRect(-k, -k, 2 * k, 2 * k); g.restore(); }
  if (o.player) { const [x, z, a] = o.player, k = Math.max(7, s * 1.5); g.save(); g.translate(X(x), Z(z)); g.rotate(Math.PI - a); g.beginPath(); g.moveTo(0, -k * 1.25); g.lineTo(k * 0.85, k); g.lineTo(0, k * 0.5); g.lineTo(-k * 0.85, k); g.closePath(); g.fillStyle = '#0f1a1a'; g.strokeStyle = '#f0e2c6'; g.lineWidth = 2; g.fill(); g.stroke(); g.restore(); }
}

/** The drowned streets have a sheet of their own: upriver, by night. */
const LOWN = [['The Sunken Stairs', -68, -93.5], ['Low Water Street', -67.2, -110, 1], ['Candle Corner', -70.5, -133.4], ['Chapel Lane', -87, -133.75], ['Undertow Steps', -69, -146.6], ['The Drowned Chapel', -106.5, -127.2], ['Bell Tower', -115.8, -145.6], ['Dead Man’s Walk', -124.5, -136.6], ['The Sexton’s House', -133.4, -133.2], ['Ferry', -58.6, -96]], DEEPN = [['The Undermarket', -59.75, -150, 1], ['The Listening Well', -59.75, -168.4]];
function drawLow(cv, s, o) {
  const W = (X1 - X0) * s, H = 105.5 * s, dpr = o.dpr || 1, deep = vault(o.player[0], o.player[1]), k = Math.min(W / (deep ? 50 : 88), H / (deep ? 46 : 72)), CX = deep ? -72 : -97, CZ = deep ? -150 : -117; cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr);
  const X = x => W / 2 + (x - CX) * k, Z = z => H / 2 + (z - CZ) * k, box = (a, b, c, d) => g.fillRect(X(a), Z(b), (c - a) * k, (d - b) * k);
  g.fillStyle = '#152423'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a4b58'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#44697a'; g.lineWidth = 1; for (let z = -158; z < -76; z += 2.6) { g.beginPath(); for (let x = -58.2; x < -44; x += 0.5) g.lineTo(X(x), Z(z + Math.sin(x * 1.1 + z) * 0.25)); g.stroke(); }
  g.fillStyle = '#182a28'; g.strokeStyle = '#0a1211'; g.lineWidth = 1.5; for (const [a, b, c, d] of DROWNED) { box(a, b, c, d); g.strokeRect(X(a), Z(b), (c - a) * k, (d - b) * k); }
  const U = WALK.filter(r => r.z1 < -80 && r.id[0] === 'u'), R = WALK.filter(r => r.z1 < -80 && r.id[0] !== 'u'); g.lineJoin = 'round'; g.strokeStyle = '#0a1211'; g.lineWidth = k * 0.7; for (const r of R) g.strokeRect(X(r.x0), Z(r.z0), (r.x1 - r.x0) * k, (r.z1 - r.z0) * k);
  for (const r of R) { g.fillStyle = /plank|cross|cnave|cwalk/.test(r.id) ? '#8f8164' : '#b3a583'; box(r.x0, r.z0, r.x1, r.z1); }
  { /* what lies under the street: dashed from above, inked in once you are down there */ const u = [...U, ...UNDER.bays.flatMap((z, i) => [[-64, -62], [-57.5, -55.5]].slice(i ? 0 : 1).map(([x0, x1]) => ({ x0, x1, z0: z - 1.5, z1: z + 1.5 })))]; if (deep) { g.fillStyle = 'rgba(8,14,14,.55)'; g.fillRect(0, 0, W, H); g.strokeStyle = '#0a1211'; g.lineWidth = k * 0.5; for (const r of u) g.strokeRect(X(r.x0), Z(r.z0), (r.x1 - r.x0) * k, (r.z1 - r.z0) * k); for (const r of u) { g.fillStyle = '#a8834f'; box(r.x0, r.z0, r.x1, r.z1); } g.fillStyle = '#0a1211'; g.beginPath(); g.arc(X(UNDER.well.x), Z(UNDER.well.z), k * 1.2, 0, 7); g.fill(); } else { g.setLineDash([5, 4]); g.strokeStyle = '#d9a860'; g.lineWidth = 1.5; for (const r of U) g.strokeRect(X(r.x0), Z(r.z0), (r.x1 - r.x0) * k, (r.z1 - r.z0) * k); g.setLineDash([]); } }
  if (!deep) g.strokeStyle = '#6e6048'; g.lineWidth = 1; if (!deep) for (const r of R) if (/plank/.test(r.id)) for (let z = r.z0 + 0.5; z < r.z1; z += 0.9) { g.beginPath(); g.moveTo(X(r.x0), Z(z)); g.lineTo(X(r.x1), Z(z)); g.stroke(); }
  const f = Math.max(11, s * 1.75); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${f}px "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif`;
  for (const [t, x, z, v] of deep ? DEEPN : [...LOWN, ['The Undermarket', -60, -150.6]]) { const w = g.measureText(t).width / 2 + 5; g.save(); g.translate(v ? X(x) : Math.max(w, Math.min(W - w, X(x))), Z(z)); if (v) g.rotate(-Math.PI / 2); g.lineWidth = 3.5; g.strokeStyle = '#d9cba8'; g.fillStyle = '#17120a'; g.strokeText(t, 0, 0); g.fillText(t, 0, 0); g.restore(); }
  const [x, z, a] = o.player, q = Math.max(7, s * 1.5); g.save(); g.translate(Math.max(q, Math.min(W - q, X(x))), Math.max(q, Math.min(H - q, Z(z)))); g.rotate(Math.PI - a); g.beginPath(); g.moveTo(0, -q * 1.25); g.lineTo(q * 0.85, q); g.lineTo(0, q * 0.5); g.lineTo(-q * 0.85, q); g.closePath(); g.fillStyle = '#ffc845'; g.strokeStyle = '#17120a'; g.lineWidth = 2; g.fill(); g.stroke(); g.restore();
}

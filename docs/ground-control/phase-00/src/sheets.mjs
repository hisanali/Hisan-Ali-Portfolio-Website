// Design sheets: the Aster 360, ground vehicles and uniforms.
import { r, C, FONT, MONO, esc, sheet, dim, callout } from './lib.mjs';
import { ASTER, TRACTOR, CART, LOADER, CATERING } from './data.mjs';
import { acSide, acFront, acTopDetail, tractorSide, cartSide, loaderSide, cateringSide, tractorTop, cartTop, loaderTop, cateringTop, person } from './art.mjs';

const head = (x, y, t, sub = '') => `<text x="${x}" y="${y}" font-size="15" font-weight="700" fill="${C.ink}">${esc(t)}</text>${sub ? `<text x="${x}" y="${y + 17}" font-size="11.5" fill="${C.inkSoft}">${esc(sub)}</text>` : ''}`;
const table = (x, y, w, rows, { size = 12, lh = 21, kw = .46 } = {}) => rows.map((q, i) => `<g transform="translate(${x} ${y + i * lh})">${i % 2 ? '' : `<rect x="-6" y="-14" width="${w + 12}" height="${lh}" fill="#ebe8dd"/>`}<text font-size="${size}" fill="${C.inkSoft}">${esc(q[0])}</text><text x="${r(w * kw)}" font-size="${size}" fill="${C.ink}" font-weight="500">${esc(q[1])}</text></g>`).join('');
const chips = (x, y, list, w = 92) => list.map((q, i) => `<g transform="translate(${x + i * (w + 8)} ${y})"><rect width="${w}" height="34" rx="4" fill="${q[1]}" stroke="${C.ink}" stroke-opacity=".25"/><text y="50" font-size="11" fill="${C.ink}" font-weight="600">${esc(q[0])}</text><text y="64" font-size="10" fill="${C.inkSoft}" font-family="${MONO}">${q[1]}</text></g>`).join('');

export function sheetAircraft() {
  const W = 1640, H = 1120, s = 26, ox = 110, gy = 430, D = 80;
  let b = head(40, 52, 'Noor Airways Aster 360 · original narrow-body', 'A generic twin-engine single-aisle airliner drawn for this game. It copies no real type and no real airline livery.');
  b += `<path d="M60 ${gy}H${ox + 40 * s}" stroke="${C.ink}" stroke-width="1.5"/><path d="${Array.from({ length: 41 }, (_, i) => `M${ox + i * s} ${gy}v${i % 5 ? 4 : 9}`).join('')}" stroke="${C.ink}" stroke-width="1"/>`;
  for (let i = 0; i <= 40; i += 5) b += `<text x="${ox + i * s}" y="${gy + 22}" font-size="10.5" text-anchor="middle" fill="${C.inkSoft}" font-family="${MONO}">${i} m</text>`;
  b += acSide(ox, gy, s, 1, { side: 'port' });
  b += dim(ox, gy + 40, ox + 38.6 * s, gy + 40, 'length 38.6 m', { off: 22 }) + dim(ox + 39.9 * s, gy, ox + 39.9 * s, gy - 12.1 * s, 'height 12.1 m', { off: 26 }) + dim(ox - 26, gy, ox - 26, gy - 3.4 * s, 'sill 3.4', { off: 0 });
  const cs = (x, h, lx, ly, t, o) => callout(ox + x * s, gy - h * s, lx, ly, t, { size: 11.5, ...o });
  b += cs(2.7, 4.7, 60, 266, 'Wrap-round flight deck glazing', {}) + cs(5.5, 4.4, 150, 220, 'Door L1, bridge side', { anchor: 'middle' }) + cs(17.5, 4.6, 520, 220, 'Two overwing exits', { anchor: 'middle' }) + cs(14, 1.75, 400, 526, 'Zephyr geared fan, teal intake lip', { anchor: 'middle' }) + cs(24.4, 5.4, 760, 220, 'Gold winglet', { anchor: 'middle' })
    + cs(35.5, 8.6, 1160, 200, 'Noor star, 8 points, gold on teal', { anchor: 'start' }) + cs(20, 3.62, 640, 526, 'Gold cheat line rises into the fin', { anchor: 'middle' }) + cs(38.6, 4.5, 1160, 300, 'Tail cone with APU outlet', { anchor: 'start' }) + cs(18.7, .56, 860, 526, 'Twin-wheel main gear', { anchor: 'middle' }) + cs(5, .38, 200, 526, 'Nose gear, stop mark datum', { anchor: 'middle' });
  // top view, nose left
  const ts = 13, tx = 110, ty = 810;
  b += head(40, 548, 'Plan view', 'Starboard is the top of the page. Hold and service doors are starboard, passenger boarding is port.');
  b += `<g transform="translate(${tx} ${ty}) rotate(-90) scale(${ts})">${acTopDetail()}</g>`;
  b += dim(tx + 39.6 * ts, ty - 17.7 * ts, tx + 39.6 * ts, ty + 17.7 * ts, 'span 35.4 m', { off: 28 });
  const ct = (ax, ay, lx, ly, t, o) => callout(tx + ax * ts, ty + ay * ts, lx, ly, t, { size: 11.5, ...o });
  b += ct(9.5, -1.95, 190, 596, 'Forward hold door', { anchor: 'middle' }) + ct(28.5, -1.95, 470, 596, 'Aft hold door (Mission 01)', { anchor: 'middle' }) + ct(5.5, -1.95, 60, 640, 'Service door R1', { anchor: 'start' }) + ct(5.5, 1.95, 60, 990, 'Door L1', { anchor: 'start' }) + ct(32.6, 1.95, 600, 1010, 'Door L2', { anchor: 'middle' })
    + ct(15, 5.75, 230, 1024, 'Fuel point under the port wing', { anchor: 'middle' }) + ct(2.6, .7, 40, 740, 'Ground power socket', { anchor: 'start' }) + ct(23.4, 17.6, 440, 1030, 'Red light port, green starboard', { anchor: 'middle' });
  // front view
  const fs = 14, fx = 1010, fy = 960;
  b += head(720, 548, 'Front view');
  b += `<path d="M${fx - 290} ${fy}H${fx + 290}" stroke="${C.ink}" stroke-width="1.5"/>` + acFront(fx, fy, fs);
  b += dim(fx - 17.75 * fs, fy + 34, fx + 17.75 * fs, fy + 34, 'span 35.4 m', { off: 22 }) + dim(fx - 3.8 * fs, fy + 62, fx + 3.8 * fs, fy + 62, 'track 7.6 m', { off: 22 }) + callout(fx + 5.75 * fs, fy - .68 * fs, fx + 150, fy - 190, 'Engine ground clearance 0.68 m', { size: 11.5, anchor: 'middle' }) + callout(fx, fy - 12.1 * fs, fx - 130, fy - 190, 'Fin top 12.1 m', { size: 11.5, anchor: 'middle' });
  // data
  b += head(1330, 548, 'Data', 'All figures are game design values.');
  b += table(1336, 596, 260, [['Length', '38.6 m'], ['Wingspan', '35.4 m'], ['Height', '12.1 m'], ['Cabin width', '3.9 m outside'], ['Seats', '174 (12 + 162)'], ['Engines', '2 × Zephyr Z-28'], ['Passenger doors', 'L1, L2, R1, R2'], ['Hold doors', '2, starboard'], ['Door sill', '3.4 m'], ['Aft hold sill', '2.3 m'], ['Registration', 'NR-A plus two letters'], ['Stand class', 'Narrow-body']]);
  b += head(1330, 870, 'Model budget (target)', 'Targets for Phase 01. Nothing is built yet.');
  b += table(1336, 918, 260, [['Near, LOD 0', '90,000 triangles'], ['Mid, LOD 1', '28,000 triangles'], ['Far, LOD 2', '6,000 triangles'], ['Textures', '2 × 2K, 1 × 1K, KTX2'], ['Moving parts', 'doors, gear, flaps, fans']], { kw: .42 });
  b += `<g transform="translate(1180 344)">${chips(0, 0, [['Fuselage white', '#fcfcfa'], ['Noor teal', C.teal], ['Noor gold', C.gold], ['Belly grey', '#dfe3e2']], 100)}</g>`;
  return sheet({ w: W, h: H, title: 'Aster 360 design sheet', sub: 'Noor Airways · طيران النور · side, plan and front views with service points', code: 'GC-00-D1', body: b });
}

export function sheetVehicles() {
  const W = 1640, H = 1120;
  let b = head(40, 52, 'Ground equipment · Noor Ground Services', 'Electric fleet in white with a teal band, yellow bumpers and an amber beacon. Fleet numbers are painted on both sides.');
  // train side view
  const s = 62, gx = 90, gy = 300;
  b += `<path d="M60 ${gy}H${gx + 15.6 * s}" stroke="${C.ink}" stroke-width="1.5"/>`;
  b += tractorSide(gx, gy, s, 1) + cartSide(gx + 3.2 * s, gy, s, 1, { seed: 0, num: 'BC-31' }) + cartSide(gx + 7.1 * s, gy, s, 1, { seed: 1, num: 'BC-32' }) + cartSide(gx + 11 * s, gy, s, 1, { seed: 2, num: 'BC-33' });
  b += dim(gx, 110, gx + 14.9 * s, 110, 'train length 14.9 m') + dim(gx, 134, gx + 3.2 * s, 134, 'tractor 3.2 m') + dim(gx + 4.1 * s, 134, gx + 7.1 * s, 134, 'cart 3.0 m') + dim(gx + 7.1 * s, 326, gx + 11 * s, 326, 'pitch 3.9 m', { off: 26 }) + dim(gx + 15.3 * s, gy, gx + 15.3 * s, gy - 1.95 * s, '1.95 m', { off: 26 });
  b += callout(gx + 3.25 * s, gy - .42 * s, gx + 3.3 * s, gy + 62, 'Pin hitch: the Use point for coupling', { size: 11.5, anchor: 'middle' }) + callout(gx + 1.98 * s, gy - 2.05 * s, gx + 1.2 * s, 162, 'Amber beacon, on whenever moving', { size: 11.5, anchor: 'middle' }) + callout(gx + 9.5 * s, gy - 1.2 * s, gx + 10.2 * s, 162, 'Curtain side, bags visible and countable', { size: 11.5, anchor: 'middle' });
  // belt loader and catering truck
  const gy2 = 700, s2 = 58;
  b += head(40, 420, 'Belt loader BL-03', 'Boom raised to the aft hold sill at 2.3 m.') + `<path d="M60 ${gy2}H${90 + 8 * s2}" stroke="${C.ink}" stroke-width="1.5"/>` + loaderSide(90, gy2, s2, 1, { tip: 2.3 });
  b += dim(90, gy2 + 26, 90 + 7.6 * s2, gy2 + 26, 'length 7.6 m', { off: 24 }) + dim(64, gy2, 64, gy2 - 2.3 * s2, 'tip 2.3 m') + callout(90 + 3.4 * s2, gy2 - 1.75 * s2, 330, 500, 'Belt runs toward the aircraft', { size: 11.5, anchor: 'middle' }) + callout(90 + 6.9 * s2, gy2 - .8 * s2, 470, 560, 'Loading end beside the cart box', { size: 11.5, anchor: 'middle' });
  const cx = 700, s3 = 44;
  b += head(600, 420, 'Catering truck CT-2', 'Body raised on its scissor lift to door R1 at 3.4 m.') + `<path d="M${cx - 50} ${gy2}H${cx + 8.6 * s3}" stroke="${C.ink}" stroke-width="1.5"/>` + cateringSide(cx, gy2, s3, 1);
  b += dim(cx - .7 * s3, gy2 + 26, cx + 8 * s3, gy2 + 26, 'length 8.7 m with platform', { off: 24 }) + dim(cx + 8.5 * s3, gy2, cx + 8.5 * s3, gy2 - 5.65 * s3, 'raised 5.65 m', { off: 26 }) + callout(cx - .4 * s3, gy2 - 3.95 * s3, cx - 60, 590, 'Bridging platform with rails', { size: 11.5, anchor: 'end' }) + callout(cx + 5.9 * s3, gy2 - 12, cx + 5.9 * s3 + 20, gy2 + 70, 'Stabiliser legs down before lifting', { size: 11.5, anchor: 'middle' });
  // plan views
  const py = 940, ps = 40;
  b += head(40, 820, 'Plan views', 'Same scale. Front of each vehicle to the left.');
  b += `<g transform="translate(110 ${py}) rotate(-90) scale(${ps})">${tractorTop()}</g><g transform="translate(280 ${py}) rotate(-90) scale(${ps})">${cartTop(0)}</g><g transform="translate(540 ${py}) rotate(-90) scale(${ps})"><g transform="translate(0 -3.8)">${loaderTop()}</g></g><g transform="translate(900 ${py}) rotate(-90) scale(${ps})"><g transform="translate(0 -4.1)">${cateringTop()}</g></g>`;
  b += dim(110 - 1.6 * ps, py + 52, 110 + 1.6 * ps, py + 52, '3.2 × 1.5', { off: 24 }) + dim(280 - 1.5 * ps, py + 52, 280 + 2.4 * ps, py + 52, '3.9 × 1.5 with drawbar', { off: 24 }) + dim(540 - 3.8 * ps, py + 62, 540 + 3.8 * ps, py + 62, '7.6 × 2.0', { off: 24 }) + dim(900 - 4.1 * ps, py + 72, 900 + 4.1 * ps, py + 72, '8.2 × 2.5', { off: 24 });
  // data
  b += head(1130, 420, 'Handling values (game design)', 'Fictional, tuned for play. Targets until Phase 01 tests them.');
  b += table(1136, 468, 460, [['Tractor top speed', '25 km/h on the road, 5 in the lane'], ['Tractor turning circle', '6.5 m radius at the outer wheel'], ['Braking', '4.5 m from 25 km/h, loaded'], ['Cart tracking', 'each cart cuts 0.25 m inside the one ahead'], ['Hitch play', '8 degrees each way, sprung'], ['Cart load', 'up to 30 bags, mass 15 to 480 kg'], ['Battery', 'shown as a gauge, no failure in Mission 01'], ['Loader belt', '0.5 m/s, starts and stops by Use'], ['Catering lift', '12 s to full height']], { kw: .4 });
  b += head(1130, 730, 'Model budget (target)');
  b += table(1136, 770, 460, [['Tractor', '14,000 triangles, 1 × 2K set'], ['Cart, each', '5,000 triangles, shared 1K set'], ['Belt loader', '16,000 triangles, 1 × 2K set'], ['Catering truck', '18,000 triangles, 1 × 2K set'], ['Bags', '6 shapes, 300 triangles each, instanced']], { kw: .4 });
  b += `<g transform="translate(1130 920)">${chips(0, 0, [['Body white', '#f6f6f2'], ['Noor teal', C.teal], ['Bumper yellow', C.markYellow], ['Beacon amber', C.hi]], 104)}</g>`;
  return sheet({ w: W, h: H, title: 'Ground vehicle design sheet', sub: 'Baggage tractor, three carts, belt loader and catering truck', code: 'GC-00-D2', body: b });
}

export function sheetUniforms() {
  const W = 1640, H = 960, s = 190, gy = 500;
  let b = head(40, 52, 'Uniforms · Noor Ground Services and Noor Airways', 'Nine roles. Colour separates the roles at a glance from across the stand.');
  b += `<path d="M60 ${gy}H${W - 60}" stroke="${C.ink}" stroke-width="1.5"/>`;
  for (const h of [.5, 1, 1.5, 2]) b += `<path d="M60 ${gy - h * s}H${W - 60}" stroke="${C.paperLine}" stroke-width="1" stroke-dasharray="3 5"/><text x="64" y="${gy - h * s - 5}" font-size="10.5" fill="${C.inkSoft}" font-family="${MONO}">${h.toFixed(1)} m</text>`;
  const cast = [
    ['ramp', 'Ramp agent', 'عامل الساحة', ['Orange vest, two bands', 'Navy trousers, teal cap', 'Ear defenders, gloves', 'The player wears this'], {}],
    ['lead', 'Ramp team lead', 'مشرف الساحة', ['Lime vest, gold cap', 'Tablet and radio', 'Gives the stand briefing'], {}],
    ['marshal', 'Marshaller', 'مرشد الطائرات', ['Orange vest', 'Two lit wands', 'Stands at the nose'], { arm: 1 }],
    ['catering', 'Catering crew', 'طاقم التموين', ['White jacket, lime tabard', 'Grey trousers', 'White cap'], {}],
    ['captain', 'Captain', 'القبطان', ['Navy jacket, four gold bars', 'Peaked cap, gold band', 'Walks round before boarding'], { bag: C.navy }],
    ['officer', 'First officer', 'مساعد الطيار', ['White shirt, three gold bars', 'Navy trousers', 'Peaked cap'], {}],
    ['cabin', 'Cabin crew', 'طاقم الضيافة', ['Teal dress, gold scarf', 'Teal pillbox hat', 'Optional head cover in teal'], { bag: C.tealDark }],
    ['cabinM', 'Cabin crew', 'طاقم الضيافة', ['Dark teal jacket', 'Gold tie', 'Navy trousers'], {}],
    ['gate', 'Gate agent', 'موظفة البوابة', ['Dark teal suit', 'Gold head scarf or none', 'Works the lounge desk'], {}]
  ];
  cast.forEach((q, i) => {
    const x = 170 + i * 162;
    b += person(x, gy, s, q[0], q[4]);
    b += `<text x="${x}" y="${gy + 34}" font-size="14" font-weight="700" text-anchor="middle" fill="${C.ink}">${q[1]}</text><text x="${x}" y="${gy + 54}" font-size="13" text-anchor="middle" fill="${C.tealDark}" direction="rtl" unicode-bidi="embed">${q[2]}</text>`;
    q[3].forEach((t, k) => { b += `<text x="${x}" y="${gy + 78 + k * 17}" font-size="11" text-anchor="middle" fill="${C.inkSoft}">${esc(t)}</text>`; });
  });
  b += head(40, 700, 'Colour and cloth');
  b += `<g transform="translate(40 720)">${chips(0, 0, [['Vest orange', C.hi], ['Lead lime', C.lime], ['Noor teal', C.teal], ['Dark teal', C.tealDark], ['Noor gold', C.gold], ['Navy', C.navy], ['Shirt white', '#f8f8f6']], 96)}</g>`;
  b += head(800, 700, 'Rules the game shows');
  b += table(806, 742, 760, [['On the apron', 'Vest, ear defenders and gloves are worn before the crew door opens.'], ['Reflective bands', 'Two around the body and one over each shoulder. They glow under floodlights.'], ['Rank', 'Gold bars on the sleeve: four for captain, three for first officer.'], ['Names', 'A name strip on the left chest, English above Arabic.'], ['Variety', 'Three body builds and four skin tones per role, mixed at spawn.']], { kw: .2, lh: 22 });
  return sheet({ w: W, h: H, title: 'Uniform design sheet', sub: 'Ramp, catering, flight deck, cabin and gate staff', code: 'GC-00-D3', body: b });
}

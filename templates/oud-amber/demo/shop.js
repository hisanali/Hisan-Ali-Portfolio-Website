/* Oud & Amber: shop, scent finder, gift studio, bag, checkout and boutique.
   Everything runs in the page; nothing is sent anywhere. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const omr = (n) => 'OMR ' + (Math.round(n * 1000) / 1000).toFixed(3);
  const omr0 = (n) => 'OMR ' + (Number.isInteger(n) ? n : n.toFixed(3));

  /* ---------- catalogue ---------- */
  const FAM = { woody: ['Woody', '#b0703a'], floral: ['Floral', '#e07088'], amber: ['Amber', '#f0a64a'], citrus: ['Citrus', '#ecd062'], musky: ['Musky', '#e3d3c4'] };
  const CATS = { oud: ['Oud', 'Eau de parfum and oud oil'], attar: ['Attars', 'Pure perfume oils'], bakhoor: ['Bakhoor', 'Incense for the home'], gift: ['Gift sets', 'Boxed, tied and ready'], disc: ['Discovery', 'Try before the full bottle'] };
  const OUD = (a, b, c, sa = 9, sb = 9, sc = 9) => [['12ml attar', a, sa], ['50ml', b, sb], ['100ml', c, sc]];
  const ATT = (a, b, c, sa = 9, sb = 9, sc = 9) => [['3ml', a, sa], ['6ml', b, sb], ['12ml', c, sc]];
  const P = [
    { id: 'layl', n: 'Layl', s: 'Oud eau de parfum', c: 'oud', f: ['woody', 'amber'], sh: 'flacon', col: '#c0621e', b: 'House signature', sz: OUD(24, 48, 78, 9, 12, 4), def: 1,
      no: { t: ['Saffron', 'Pink pepper'], h: ['Damask rose', 'Agarwood'], b: ['Amber', 'Labdanum', 'Sandalwood'] },
      d: 'Our night signature. Saffron and rose laid over a deep, honeyed oud that sits close at first, then quietly fills the room.', m: ['warm', 'mysterious'], tm: ['evening', 'night'], i: 3 },
    { id: 'ward', n: 'Ward Oud', s: 'Rose oud eau de parfum', c: 'oud', f: ['floral', 'woody'], sh: 'column', col: '#a3203a', sz: OUD(22, 46, 74, 6, 10, 8), def: 1,
      no: { t: ['Lychee', 'Bergamot'], h: ['Mountain rose', 'Geranium'], b: ['Oud', 'Patchouli', 'Soft musk'] },
      d: 'A rose picked at dawn and set on dark wood. Romantic and unmistakable, made for weddings and long evenings.', m: ['romantic', 'warm'], tm: ['evening', 'day'], i: 2 },
    { id: 'dukhan', n: 'Dukhan', s: 'Smoked leather oud', c: 'oud', f: ['woody', 'musky'], sh: 'flacon', col: '#6b2c16', b: 'New', nw: 1, sz: OUD(26, 52, 84, 5, 7, 3), def: 1,
      no: { t: ['Black pepper', 'Cardamom'], h: ['Birch smoke', 'Soft leather'], b: ['Oud', 'Vetiver', 'Tonka'] },
      d: 'Campfire smoke on a leather jacket, cooled by cardamom. Dark, dry and very easy to fall for.', m: ['mysterious'], tm: ['night', 'evening'], i: 3 },
    { id: 'bahr', n: 'Oud Bahr', s: 'Sea oud eau de parfum', c: 'oud', f: ['citrus', 'woody'], sh: 'column', col: '#e0b052', sz: OUD(20, 42, 68, 10, 14, 9), def: 1,
      no: { t: ['Omani lime', 'Sea salt'], h: ['Neroli', 'Fig leaf'], b: ['Driftwood', 'Light oud', 'Ambrette'] },
      d: 'The corniche at seven in the morning. Bright lime and salt air over a whisper of pale oud.', m: ['fresh'], tm: ['morning', 'day'], i: 1 },
    { id: 'sultani', n: 'Oud Sultani', s: 'Aged oud extrait', c: 'oud', f: ['woody'], sh: 'orb', col: '#7a3412', b: 'Limited', sz: OUD(38, 88, 140, 3, 2, 0), def: 1,
      no: { t: ['Clove', 'Saffron'], h: ['Aged agarwood', 'Tobacco leaf'], b: ['Oud', 'Benzoin', 'Oakmoss'] },
      d: 'Our oldest oud oil, rested for three years and blended at extrait strength. A few drops last until morning.', m: ['mysterious', 'warm'], tm: ['night'], i: 3 },
    { id: 'tahara', n: 'Musk Tahara', s: 'White musk attar', c: 'attar', f: ['musky'], sh: 'attar', col: '#efe0c8', sz: ATT(6, 11, 19, 20, 14, 9), def: 2,
      no: { t: ['Pear', 'Aldehydes'], h: ['White musk', 'Iris'], b: ['Skin musk', 'Cashmere wood'] },
      d: 'Clean skin, warm cotton and a hint of pear. The attar people ask about without knowing why.', m: ['fresh', 'romantic'], tm: ['morning', 'day'], i: 1 },
    { id: 'yasmin', n: 'Yasmin Layl', s: 'Night jasmine attar', c: 'attar', f: ['floral'], sh: 'attar', col: '#e8c25a', nw: 1, b: 'New', sz: ATT(7, 12, 21, 12, 8, 2), def: 2,
      no: { t: ['Green mandarin'], h: ['Night jasmine', 'Tuberose'], b: ['Honey', 'White amber'] },
      d: 'Jasmine as it smells after dark: heady, sweet and a little wild, softened with a drop of honey.', m: ['romantic'], tm: ['evening', 'night'], i: 2 },
    { id: 'dahab', n: 'Amber Dahab', s: 'Golden amber attar', c: 'attar', f: ['amber'], sh: 'attar', col: '#d07a1c', b: 'Most gifted', sz: ATT(7, 12, 22, 18, 12, 7), def: 2,
      no: { t: ['Mandarin peel'], h: ['Benzoin', 'Vanilla bean'], b: ['Labdanum', 'Amber', 'Musk'] },
      d: 'Warm gold in a bottle. Resinous amber and vanilla that glows on the skin for a whole day.', m: ['warm'], tm: ['evening', 'day'], i: 2 },
    { id: 'narinj', n: 'Narinj', s: 'Bitter orange attar', c: 'attar', f: ['citrus', 'floral'], sh: 'attar', col: '#f0a33c', sz: ATT(6, 10, 18, 15, 10, 6), def: 2,
      no: { t: ['Bitter orange', 'Petitgrain'], h: ['Orange blossom'], b: ['Light musk', 'Cedar'] },
      d: 'A courtyard of orange trees in bloom. Sparkling, green and sunny from the first drop.', m: ['fresh'], tm: ['morning', 'day'], i: 1 },
    { id: 'rumman', n: 'Misk Rumman', s: 'Pomegranate musk attar', c: 'attar', f: ['musky', 'floral'], sh: 'attar', col: '#b3283e', sz: ATT(7, 12, 20, 10, 9, 5), def: 2,
      no: { t: ['Pomegranate', 'Pink pepper'], h: ['Rose', 'Violet'], b: ['Red musk', 'Sandalwood'] },
      d: 'Ruby pomegranate and rose over a soft red musk. Playful by day, intimate by night.', m: ['romantic', 'warm'], tm: ['day', 'evening'], i: 2 },
    { id: 'bmuscat', n: 'Bakhoor Muscat', s: 'Oud wood chips', c: 'bakhoor', f: ['woody', 'amber'], sh: 'jar', col: '#7a2e18', sz: [['40g', 12, 20], ['80g', 21, 11]], def: 0,
      no: { t: ['Rose water', 'Saffron'], h: ['Agarwood chips', 'Sugar resin'], b: ['Amber', 'Sandalwood'] },
      d: 'Oud chips soaked in rose water and amber, then dried slowly. One coal fills a majlis for an evening.', m: ['warm', 'mysterious'], tm: ['evening', 'night'], i: 3 },
    { id: 'bward', n: 'Bakhoor Ward', s: 'Rose-soaked chips', c: 'bakhoor', f: ['floral'], sh: 'jar', col: '#8e2238', sz: [['40g', 11, 14], ['80g', 19, 0]], def: 0,
      no: { t: ['Rose petals'], h: ['Mountain rose', 'Musk'], b: ['Light oud', 'Benzoin'] },
      d: 'Our rose oud for the home. Sweet, petal-soft smoke that clings gently to cushions and clothes.', m: ['romantic'], tm: ['evening'], i: 2 },
    { id: 'luban', n: 'Luban Hojari', s: 'Frankincense tears', c: 'bakhoor', f: ['citrus', 'amber'], sh: 'jar', col: '#d9bb78', sz: [['50g', 9, 25], ['100g', 16, 12]], def: 0,
      no: { t: ['Lemon peel', 'Pine'], h: ['Frankincense'], b: ['Soft resin'] },
      d: 'Pale silver frankincense tears from the south. Bright, lemony smoke that clears a room and the mind.', m: ['fresh', 'mysterious'], tm: ['morning', 'day'], i: 1 },
    { id: 'majlis', n: 'The Majlis Set', s: 'Layl 50ml, Bakhoor Muscat and a brass burner', c: 'gift', f: ['woody', 'amber'], sh: 'burner', col: '#6a1a2c', sz: [['Gift box', 68, 6]], def: 0,
      no: { t: ['Saffron'], h: ['Rose', 'Agarwood'], b: ['Amber', 'Sandalwood'] },
      d: 'Everything for an evening at home: our signature perfume, a jar of oud bakhoor and a small brass burner.', m: ['warm'], tm: ['evening'], i: 3 },
    { id: 'casket', n: 'The Bride’s Casket', s: 'Ward Oud 50ml, Yasmin Layl 6ml, Bakhoor Ward', c: 'gift', f: ['floral', 'woody'], sh: 'box', col: '#8e1f36', b: 'Wedding season', sz: [['Gift box', 72, 4]], def: 0,
      no: { t: ['Lychee'], h: ['Rose', 'Jasmine'], b: ['Oud', 'Musk'] },
      d: 'A rose-and-jasmine wardrobe for the big day, laid in an oxblood box with a gold ribbon.', m: ['romantic'], tm: ['evening'], i: 2 },
    { id: 'duo', n: 'Amber Duo', s: 'Amber Dahab 12ml and Layl 12ml attar', c: 'gift', f: ['amber'], sh: 'box', col: '#b8601e', sz: [['Gift box', 42, 9]], def: 0,
      no: { t: ['Mandarin', 'Saffron'], h: ['Benzoin', 'Rose'], b: ['Amber', 'Oud'] },
      d: 'Two warm attars side by side. Wear them alone, or layer amber over oud for something new.', m: ['warm'], tm: ['day', 'evening'], i: 2 },
    { id: 'six', n: 'Discovery Six', s: 'Six 2ml eau de parfum vials', c: 'disc', f: ['woody', 'floral', 'citrus', 'amber', 'musky'], sh: 'vials', col: '#c0621e', vials: ['#c0621e', '#a3203a', '#6b2c16', '#e0b052', '#7a3412', '#efe0c8'], sz: [['6 × 2ml', 14, 30]], def: 0,
      no: { t: ['Lime', 'Saffron'], h: ['Rose', 'Smoke'], b: ['Oud', 'Amber'] },
      d: 'Every eau de parfum in the house. The OMR 14 comes back as credit when you choose your full bottle.', m: ['warm', 'fresh'], tm: ['day'], i: 2 },
    { id: 'library', n: 'Attar Library', s: 'Five 1ml attars', c: 'disc', f: ['musky', 'floral', 'amber', 'citrus'], sh: 'vials', col: '#e8c25a', vials: ['#efe0c8', '#e8c25a', '#d07a1c', '#f0a33c', '#b3283e'], nw: 1, b: 'New', sz: [['5 × 1ml', 10, 22]], def: 0,
      no: { t: ['Orange', 'Pear'], h: ['Jasmine', 'Rose'], b: ['Amber', 'Musk'] },
      d: 'Our five attars in tiny glass vials with gold caps. The kindest way to find the oil you will wear every day.', m: ['romantic', 'fresh'], tm: ['day'], i: 1 },
  ];
  P.forEach((p, i) => { p.ord = i; p.min = Math.min(...p.sz.map((z) => z[1])); });
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const ENGRAVABLE = ['flacon', 'column', 'orb', 'attar'];
  const ENGR_FEE = 3, WRAP_FEE = 2.5, FREE_AT = 40;
  const WRAPS = { silk: ['Oxblood silk', '#7a1f33', '#3a0d16'], linen: ['Ivory linen', '#efe2cc', '#bfa98a'], velvet: ['Smoke velvet', '#55474e', '#211a1e'] };
  const PROMOS = { AMBER10: 'Ten percent off the house', WELCOME5: 'OMR 5 off orders of OMR 30 or more', GIFTWRAP: 'Gift wrapping on us' };

  /* ---------- state ---------- */
  const KEY = 'oud-amber-demo-v1';
  let S = { cart: [], wish: [], wrap: null, promo: null };
  try { const raw = localStorage.getItem(KEY); if (raw) { const o = JSON.parse(raw); if (o && Array.isArray(o.cart)) S = { ...S, ...o, cart: o.cart.filter((l) => byId[l.id] && byId[l.id].sz[l.si]), wish: (o.wish || []).filter((id) => byId[id]) }; } } catch (_) { /* storage is optional */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { /* ignore */ } };

  /* ---------- colour helpers ---------- */
  const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

  /* ---------- drawn product art ---------- */
  let uid = 0;
  function label(u, x, y, w, h, p, o) {
    const engr = (o.engr || '').trim();
    const main = engr || p.n;
    const italic = engr && o.es === 'italic';
    const txt = italic ? main : main.toUpperCase();
    const fs = Math.min(h * 0.4, (w * 0.86) / Math.max(txt.length * (italic ? 0.5 : 0.68), 3));
    const brand = Math.min(h * 0.16, w / 13);
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="url(#${u}g)"/>`
      + `<rect x="${x + 2.5}" y="${y + 2.5}" width="${w - 5}" height="${h - 5}" rx="1" fill="none" stroke="#4a1e08" stroke-opacity=".45" stroke-width=".7"/>`
      + `<text x="${x + w / 2}" y="${y + h * 0.33}" text-anchor="middle" font-family="Marcellus,Georgia,serif" font-size="${brand.toFixed(1)}" letter-spacing="${(brand * 0.18).toFixed(2)}" fill="#3a0d16">OUD &amp; AMBER</text>`
      + `<text x="${x + w / 2}" y="${y + h * 0.33 + (h * 0.67 + fs * 0.62) / 2}" text-anchor="middle" font-family="${italic ? "'DM Serif Display',Georgia,serif" : 'Marcellus,Georgia,serif'}" font-style="${italic ? 'italic' : 'normal'}" font-size="${fs.toFixed(1)}" letter-spacing="${italic ? 0 : (fs * 0.08).toFixed(2)}" fill="#3a0d16"${engr ? ' data-engr' : ''}>${esc(txt)}</text>`;
  }
  function inner(p, o = {}) {
    const u = 'a' + (++uid);
    const col = o.col || p.col, light = mix(col, '#fff4e0', 0.45), dark = mix(col, '#1a0508', 0.55);
    let s = `<defs><linearGradient id="${u}g" x1="0" x2="1"><stop offset="0" stop-color="#7a4c16"/><stop offset=".22" stop-color="#f6e0a0"/><stop offset=".5" stop-color="#c9963f"/><stop offset=".78" stop-color="#f3d48c"/><stop offset="1" stop-color="#6b3e10"/></linearGradient>`
      + `<linearGradient id="${u}w" x1="0" x2="1"><stop offset="0" stop-color="#fff3e0" stop-opacity=".55"/><stop offset=".2" stop-color="#ffe0bd" stop-opacity=".12"/><stop offset=".75" stop-color="#ffe0bd" stop-opacity=".05"/><stop offset="1" stop-color="#fff3e0" stop-opacity=".45"/></linearGradient>`
      + `<linearGradient id="${u}l" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${light}"/><stop offset=".45" stop-color="${col}"/><stop offset="1" stop-color="${dark}"/></linearGradient>`
      + `<radialGradient id="${u}s"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>`
      + `<ellipse cx="100" cy="217" rx="74" ry="9" fill="url(#${u}s)"/>`;
    const glassBody = (d, lvl, extra = '') => `<clipPath id="${u}c"><path d="${d}"/></clipPath><g clip-path="url(#${u}c)"><rect x="20" y="${lvl}" width="160" height="160" fill="url(#${u}l)"/><path d="M20 ${lvl}H180" stroke="${light}" stroke-width="1.6"/></g><path d="${d}" fill="url(#${u}w)" stroke="#ffe2bd" stroke-opacity=".55" stroke-width="1.2"/>${extra}`;
    const wisps = (x, y, k = 1) => `<g fill="none" stroke="#efd2c2" stroke-opacity=".45" stroke-width="${2 * k}" stroke-linecap="round"><path d="M${x - 4} ${y}c-8-10 6-16-2-${26 * k}s6-14 0-${22 * k}"/><path d="M${x + 6} ${y - 2}c6-10-4-16 4-${24 * k}"/></g>`;
    switch (p.sh) {
      case 'flacon':
        s += glassBody('M62 92H138L152 106V198L138 212H62L48 198V106Z', 116, '<path d="M70 102H130L142 114V190L130 202H70L58 190V114Z" fill="none" stroke="#fff" stroke-opacity=".18"/><rect x="56" y="112" width="5" height="78" rx="2.5" fill="#fff" opacity=".42"/>')
          + `<rect x="88" y="80" width="24" height="13" fill="url(#${u}w)" stroke="#ffe2bd" stroke-opacity=".4"/><rect x="83" y="74" width="34" height="8" rx="1" fill="url(#${u}g)"/>`
          + `<path d="M80 30H120L127 40V68L120 76H80L73 68V40Z" fill="url(#${u}g)"/><path d="M90 31V75M110 31V75" stroke="#5a3410" stroke-opacity=".3"/><path d="M84 23H116L121 31H79Z" fill="#f6e0a0"/>`
          + label(u, 70, 138, 60, 40, p, o);
        break;
      case 'column':
        s += glassBody('M78 70H122L130 78V206L122 214H78L70 206V78Z', 94, '<rect x="75" y="84" width="4" height="112" rx="2" fill="#fff" opacity=".42"/><path d="M84 78H116L122 84V200L116 206H84L78 200V84Z" fill="none" stroke="#fff" stroke-opacity=".16"/>')
          + `<rect x="90" y="58" width="20" height="13" fill="url(#${u}w)" stroke="#ffe2bd" stroke-opacity=".4"/><rect x="86" y="53" width="28" height="7" rx="1" fill="url(#${u}g)"/>`
          + `<path d="M84 14H116L120 20V48L116 53H84L80 48V20Z" fill="url(#${u}g)"/><path d="M94 15V52M106 15V52" stroke="#5a3410" stroke-opacity=".3"/>`
          + label(u, 74, 144, 52, 46, p, o);
        break;
      case 'orb':
        s += `<clipPath id="${u}c"><circle cx="100" cy="150" r="62"/></clipPath><g clip-path="url(#${u}c)"><rect x="20" y="116" width="160" height="120" fill="url(#${u}l)"/><path d="M20 116H180" stroke="${light}" stroke-width="1.6"/></g><circle cx="100" cy="150" r="62" fill="url(#${u}w)" stroke="#ffe2bd" stroke-opacity=".55" stroke-width="1.2"/>`
          + `<path d="M56 132A48 48 0 0 1 84 100" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>`
          + `<rect x="89" y="78" width="22" height="14" fill="url(#${u}w)" stroke="#ffe2bd" stroke-opacity=".4"/><rect x="84" y="72" width="32" height="8" rx="1" fill="url(#${u}g)"/>`
          + `<path d="M78 72Q78 36 100 30Q122 36 122 72Z" fill="url(#${u}g)"/><circle cx="100" cy="27" r="6" fill="url(#${u}g)"/>`
          + label(u, 70, 146, 60, 32, p, o);
        break;
      case 'attar':
        s += glassBody('M100 108L142 134L150 168L132 206H68L50 168L58 134Z', 138, '<path d="M100 108V206M58 134L100 150L142 134M50 168L100 150L150 168M68 206L100 150L132 206" fill="none" stroke="#fff" stroke-opacity=".16"/>')
          + `<rect x="90" y="98" width="20" height="12" rx="1" fill="url(#${u}g)"/><path d="M96 98L94 54H106L104 98Z" fill="url(#${u}g)"/>`
          + `<path d="M100 16L113 36L100 56L87 36Z" fill="url(#${u}g)"/><path d="M100 16V56M87 36H113" stroke="#5a3410" stroke-opacity=".3"/><circle cx="100" cy="13" r="4" fill="#f6e0a0"/>`
          + label(u, 74, 160, 52, 26, p, o);
        break;
      case 'jar':
        s += `<rect x="44" y="120" width="112" height="94" rx="16" fill="url(#${u}l)"/><rect x="44" y="120" width="112" height="94" rx="16" fill="url(#${u}w)" opacity=".7"/>`
          + `<rect x="44" y="198" width="112" height="5" fill="url(#${u}g)"/>`
          + `<path d="M40 118Q40 92 100 88Q160 92 160 118Z" fill="url(#${u}g)"/><rect x="36" y="114" width="128" height="9" rx="3" fill="url(#${u}g)"/><circle cx="100" cy="82" r="9" fill="url(#${u}g)"/>`
          + wisps(100, 70, 1) + label(u, 60, 140, 80, 36, p, o);
        break;
      case 'burner':
        s += `<path d="M56 214L68 192H132L144 214Z" fill="url(#${u}g)"/><rect x="66" y="132" width="68" height="62" fill="url(#${u}l)"/>`
          + `<path d="M76 186V162a7 7 0 0 1 14 0V186ZM93 186V162a7 7 0 0 1 14 0V186ZM110 186V162a7 7 0 0 1 14 0V186Z" fill="#1a0508" opacity=".7"/>`
          + `<path d="M56 132H144L132 112H68Z" fill="url(#${u}g)"/><ellipse cx="100" cy="112" rx="26" ry="4" fill="#ffb060"/>`
          + wisps(100, 104, 1.6) + `<path d="M66 140H134" stroke="url(#${u}g)" stroke-width="3"/>`;
        break;
      case 'box':
        s += `<rect x="36" y="126" width="128" height="88" fill="url(#${u}l)"/><rect x="28" y="104" width="144" height="26" rx="2" fill="${mix(col, '#000', 0.25)}"/><rect x="28" y="104" width="144" height="26" rx="2" fill="url(#${u}w)" opacity=".5"/>`
          + `<rect x="92" y="104" width="16" height="110" fill="url(#${u}g)"/><rect x="36" y="160" width="128" height="10" fill="url(#${u}g)"/>`
          + `<path d="M100 104C84 78 56 86 72 100C78 106 92 106 100 104ZM100 104C116 78 144 86 128 100C122 106 108 106 100 104Z" fill="url(#${u}g)"/><circle cx="100" cy="104" r="6" fill="#f6e0a0"/>`
          + label(u, 42, 180, 46, 26, p, {});
        break;
      case 'vials': {
        const cs = p.vials, n = cs.length, x0 = 100 - (n * 22 - 8) / 2;
        s += `<path d="M24 178H176L168 214H32Z" fill="#3a0d16"/><rect x="24" y="172" width="152" height="7" rx="2" fill="url(#${u}g)"/>`;
        cs.forEach((c, i) => {
          const x = x0 + i * 22;
          s += `<rect x="${x + 2}" y="${104 + (i % 2) * 6}" width="10" height="${70 - (i % 2) * 6}" rx="5" fill="${c}"/><rect x="${x}" y="76" width="14" height="100" rx="7" fill="url(#${u}w)" stroke="#ffe2bd" stroke-opacity=".5"/><rect x="${x - 1}" y="62" width="16" height="16" rx="2" fill="url(#${u}g)"/><rect x="${x + 3}" y="84" width="2.5" height="70" rx="1.2" fill="#fff" opacity=".4"/>`;
        });
        s += label(u, 62, 186, 76, 22, p, {});
        break;
      }
    }
    return s;
  }
  const art = (p, o = {}) => `<svg viewBox="0 0 200 240" aria-hidden="true" focusable="false">${inner(p, o)}</svg>`;
  const heartSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z"/></svg>';
  const plusSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';
  const xSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13"/></svg>';
  const famNames = (p) => p.f.map((f) => FAM[f][0]).join(' · ');

  /* ---------- toasts & live ---------- */
  const toasts = $('#toasts');
  function toast(msg, act) {
    // a modal dialog makes the rest of the page inert, so the stack moves into it
    const host = document.querySelector('dialog[open]') || document.body;
    if (toasts.parentElement !== host) host.append(toasts);
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<span>${esc(msg)}</span>`;
    if (act) { const b = document.createElement('button'); b.type = 'button'; b.textContent = act[0]; b.addEventListener('click', () => { act[1](); kill(); }); t.append(b); }
    toasts.append(t);
    while (toasts.children.length > 3) toasts.firstElementChild.remove();
    let timer = setTimeout(kill, 4800);
    function kill() { clearTimeout(timer); t.classList.add('out'); setTimeout(() => t.remove(), 400); }
  }

  /* ---------- cart logic ---------- */
  const stockOf = (p, si) => p.sz[si][2];
  const defSize = (p) => { if (stockOf(p, p.def) > 0) return p.def; const i = p.sz.findIndex((z) => z[2] > 0); return i; };
  const unit = (l) => byId[l.id].sz[l.si][1] + (l.e ? ENGR_FEE : 0);
  function addLine(id, si, q = 1, e = '', es = 'caps') {
    const p = byId[id]; if (!p || si < 0) return false;
    e = (e || '').trim(); const k = [id, si, e, e ? es : ''].join('|');
    const ex = S.cart.find((l) => l.k === k);
    const have = S.cart.filter((l) => l.id === id && l.si === si).reduce((a, l) => a + l.q, 0);
    const room = Math.max(0, stockOf(p, si) - have);
    const n = Math.min(q, room);
    if (n <= 0) { toast(`Only ${stockOf(p, si)} of ${p.n} ${p.sz[si][0]} in stock, and they are in your bag.`); return false; }
    if (ex) ex.q += n; else S.cart.push({ k, id, si, q: n, e, es: e ? es : '' });
    save(); sync(); bump('[data-open="bag"]');
    return true;
  }
  function totals(method = 'std') {
    const sub = S.cart.reduce((a, l) => a + unit(l) * l.q, 0);
    const wrap = S.wrap && S.cart.length ? WRAP_FEE : 0;
    let disc = 0, note = '';
    if (S.promo === 'AMBER10') disc = Math.round(sub * 0.1 * 1000) / 1000;
    else if (S.promo === 'WELCOME5') { if (sub >= 30) disc = 5; else note = `Add ${omr(30 - sub)} more to use WELCOME5.`; }
    else if (S.promo === 'GIFTWRAP') { disc = wrap; if (!wrap) note = 'Turn on gift wrapping to use GIFTWRAP.'; }
    const goods = sub - (S.promo === 'GIFTWRAP' ? 0 : disc);
    let del = 0;
    if (method === 'std') del = goods >= FREE_AT ? 0 : 2;
    else if (method === 'same') del = goods >= FREE_AT ? 2 : 4;
    if (!S.cart.length) del = 0;
    return { sub, wrap, disc, note, del, goods, total: Math.max(0, sub + wrap - disc + del), count: S.cart.reduce((a, l) => a + l.q, 0) };
  }
  function bump(sel) { const b = $(sel); if (!b || reduceQ.matches) return; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  function toggleWish(id) {
    const i = S.wish.indexOf(id); const on = i < 0;
    if (on) S.wish.push(id); else S.wish.splice(i, 1);
    save(); sync(); if (on) bump('[data-open="saved"]');
    toast(on ? `${byId[id].n} saved for later.` : `${byId[id].n} removed from saved.`, on ? ['View saved', () => openDrawer('saved')] : null);
  }

  /* ---------- header & menu ---------- */
  const burger = $('.burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); nav.classList.toggle('is-open', open);
    $('.sr', burger).textContent = open ? 'Close menu' : 'Open menu';
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a') && nav.classList.contains('is-open')) burger.click(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { burger.click(); burger.focus(); } });
  $('[data-go-search]').addEventListener('click', () => { const q = $('#q'); $('#shop').scrollIntoView({ behavior: reduceQ.matches ? 'auto' : 'smooth' }); q.focus({ preventScroll: true }); });
  $$('[data-open]').forEach((b) => b.addEventListener('click', () => openDrawer(b.dataset.open)));

  /* ---------- reveal ---------- */
  const rise = $$('[data-rise]');
  if ('IntersectionObserver' in window && !reduceQ.matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    rise.forEach((el) => io.observe(el));
  } else rise.forEach((el) => el.classList.add('is-in'));

  /* ---------- hero signatures ---------- */
  const SIG = { layl: 'Saffron, rose, honeyed oud', ward: 'Rose on dark wood', bahr: 'Lime, sea salt, pale oud' };
  window.oudAmber = { scents: {}, current: 'layl' };
  ['layl', 'ward', 'bahr'].forEach((id) => { const p = byId[id]; window.oudAmber.scents[id] = { name: p.n, col: p.col, sub: p.s }; });
  const sws = $$('[data-scent]');
  sws.forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.scent, p = byId[id];
    sws.forEach((x) => x.setAttribute('aria-pressed', x === b));
    window.oudAmber.current = id;
    $('[data-sig-name]').textContent = p.n;
    $('[data-sig-sub]').textContent = `${SIG[id]} · 100ml`;
    $('[data-sig-price]').textContent = omr0(p.sz[2][1]);
    // keep the static SVG bottle in step too (shown when WebGL is unavailable)
    const hfName = $('[data-hf-name]'); if (hfName) hfName.textContent = p.n;
    $$('#hf-liq stop').forEach((st, i) => st.setAttribute('stop-color', [mix(p.col, '#fff4e0', 0.35), p.col, mix(p.col, '#1a0508', 0.5)][i]));
    dispatchEvent(new CustomEvent('oa:scent', { detail: { id, ...window.oudAmber.scents[id] } }));
  }));
  $('[data-sig-add]').addEventListener('click', () => {
    const p = byId[window.oudAmber.current];
    if (addLine(p.id, 2, 1)) toast(`${p.n} 100ml added to your bag.`, ['View bag', () => openDrawer('bag')]);
  });

  /* ---------- collections ---------- */
  const colsEl = $('[data-cols]');
  const COL_ART = { oud: 'layl', attar: 'dahab', bakhoor: 'bmuscat', gift: 'casket', disc: 'six' };
  colsEl.innerHTML = Object.entries(CATS).map(([k, [name, sub]]) => {
    const p = byId[COL_ART[k]]; const n = P.filter((x) => x.c === k).length;
    return `<button class="col" data-rise type="button" data-col="${k}" style="--c:${p.col}"><span class="art">${art(p)}</span><b>${name}</b><span>${sub} · ${n} pieces</span><u aria-hidden="true">Open in the shop →</u></button>`;
  }).join('');
  $$('[data-rise]', colsEl).forEach((el, i) => { el.style.transitionDelay = `${i * 80}ms`; if (reduceQ.matches || !('IntersectionObserver' in window)) el.classList.add('is-in'); else new IntersectionObserver(([e], o) => { if (e.isIntersecting) { el.classList.add('is-in'); o.disconnect(); } }).observe(el); });
  const goCat = (k) => { setCat(k); $('#shop').scrollIntoView({ behavior: reduceQ.matches ? 'auto' : 'smooth' }); };
  colsEl.addEventListener('click', (e) => { const b = e.target.closest('[data-col]'); if (b) goCat(b.dataset.col); });
  $$('[data-cat-link]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); goCat(a.dataset.catLink); }));

  /* ---------- shop: filters, search, sort ---------- */
  const F = { cat: 'all', fams: new Set(), max: 140, q: '', sort: 'featured', saved: false, stock: false };
  const catsEl = $('[data-cats]'), famsEl = $('[data-fams]'), grid = $('#grid'), countEl = $('#count'), emptyEl = $('#empty');
  catsEl.innerHTML = `<button class="pill" type="button" data-cat="all" aria-pressed="true">All <small>${P.length}</small></button>`
    + Object.entries(CATS).map(([k, [n]]) => `<button class="pill" type="button" data-cat="${k}" aria-pressed="false">${n} <small>${P.filter((p) => p.c === k).length}</small></button>`).join('');
  famsEl.innerHTML = Object.entries(FAM).map(([k, [n, c]]) => `<button class="chip" type="button" data-fam="${k}" aria-pressed="false"><i style="--c:${c}"></i>${n}</button>`).join('');
  function setCat(k) { F.cat = k; $$('[data-cat]', catsEl).forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === k)); renderGrid(); }
  catsEl.addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) setCat(b.dataset.cat); });
  famsEl.addEventListener('click', (e) => { const b = e.target.closest('[data-fam]'); if (!b) return; const k = b.dataset.fam; if (F.fams.has(k)) F.fams.delete(k); else F.fams.add(k); b.setAttribute('aria-pressed', F.fams.has(k)); renderGrid(); });
  const price = $('#price'), priceOut = $('#price-out');
  const setRangeFill = () => price.style.setProperty('--p', `${((price.value - price.min) / (price.max - price.min)) * 100}%`);
  price.addEventListener('input', () => { F.max = +price.value; priceOut.textContent = `OMR ${F.max}`; setRangeFill(); renderGrid(); });
  setRangeFill();
  const qIn = $('#q');
  qIn.addEventListener('input', () => { F.q = qIn.value.trim().toLowerCase(); renderGrid(); });
  $('#sort').addEventListener('change', (e) => { F.sort = e.target.value; renderGrid(); });
  const savedBtn = $('[data-saved-only]'), stockBtn = $('[data-instock]');
  savedBtn.addEventListener('click', () => { F.saved = !F.saved; savedBtn.setAttribute('aria-pressed', F.saved); renderGrid(); });
  stockBtn.addEventListener('click', () => { F.stock = !F.stock; stockBtn.setAttribute('aria-pressed', F.stock); renderGrid(); });
  $$('[data-clear]').forEach((b) => b.addEventListener('click', clearFilters));
  function clearFilters() {
    F.fams.clear(); F.max = 140; F.q = ''; F.saved = false; F.stock = false;
    price.value = 140; priceOut.textContent = 'OMR 140'; setRangeFill(); qIn.value = '';
    $$('[data-fam]').forEach((b) => b.setAttribute('aria-pressed', 'false')); savedBtn.setAttribute('aria-pressed', 'false'); stockBtn.setAttribute('aria-pressed', 'false');
    setCat('all');
  }
  const fToggle = $('[data-ftoggle]'), filters = $('#filters');
  fToggle.addEventListener('click', () => { const o = fToggle.getAttribute('aria-expanded') !== 'true'; fToggle.setAttribute('aria-expanded', o); filters.classList.toggle('is-open', o); });
  const hay = (p) => [p.n, p.s, CATS[p.c][0], famNames(p), p.no.t, p.no.h, p.no.b, p.d, p.sz.map((z) => z[0])].flat().join(' ').toLowerCase();
  P.forEach((p) => { p.hay = hay(p); });

  function list() {
    const words = F.q.split(/\s+/).filter(Boolean);
    let r = P.filter((p) => (F.cat === 'all' || p.c === F.cat)
      && (!F.fams.size || p.f.some((f) => F.fams.has(f)))
      && p.min <= F.max
      && (!F.saved || S.wish.includes(p.id))
      && (!F.stock || p.sz.some((z) => z[2] > 0))
      && words.every((w) => p.hay.includes(w)));
    const by = { featured: (a, b) => a.ord - b.ord, new: (a, b) => (b.nw || 0) - (a.nw || 0) || a.ord - b.ord, low: (a, b) => a.min - b.min, high: (a, b) => b.min - a.min, az: (a, b) => a.n.localeCompare(b.n) }[F.sort];
    return r.sort(by);
  }
  function card(p, i) {
    const w = S.wish.includes(p.id), soldOut = p.sz.every((z) => z[2] <= 0);
    return `<article class="card" style="--c:${p.col};animation-delay:${Math.min(i, 8) * 40}ms">
      <div class="card-art">${art(p)}</div>
      ${p.b ? `<span class="badge">${esc(p.b)}</span>` : ''}
      <button class="heart" type="button" data-wish="${p.id}" aria-pressed="${w}" aria-label="Save ${esc(p.n)}">${heartSvg}</button>
      <div class="card-body">
        <p class="card-sub">${esc(p.s)}</p>
        <h3><button type="button" data-qv="${p.id}">${esc(p.n)}<span class="sr">, quick view</span></button></h3>
        <div class="fams">${p.f.slice(0, 3).map((f) => `<span>${FAM[f][0]}</span>`).join('')}</div>
        <div class="card-foot"><p class="card-price"><small>${p.sz.length > 1 ? 'From' : esc(p.sz[0][0])}</small>${omr0(p.min)}</p>
        <button class="add" type="button" data-add="${p.id}" ${soldOut ? 'disabled' : ''} aria-label="Add ${esc(p.n)} to bag">${plusSvg}Add</button></div>
      </div>
    </article>`;
  }
  function renderGrid() {
    const r = list();
    grid.innerHTML = r.map(card).join('');
    emptyEl.hidden = r.length > 0;
    countEl.textContent = r.length === 1 ? '1 piece' : `${r.length} pieces`;
    const n = F.fams.size + (F.max < 140) + F.saved + F.stock;
    $('[data-fcount]').textContent = n ? ` (${n})` : '';
  }
  grid.addEventListener('click', (e) => {
    const qv = e.target.closest('[data-qv]'), add = e.target.closest('[data-add]'), wish = e.target.closest('[data-wish]');
    if (wish) { toggleWish(wish.dataset.wish); wish.classList.add('pop'); return; }
    if (add) { const p = byId[add.dataset.add]; const si = defSize(p); if (addLine(p.id, si, 1)) toast(`${p.n} ${p.sz[si][0]} added to your bag.`, ['View bag', () => openDrawer('bag')]); return; }
    if (qv) openQV(qv.dataset.qv, qv);
  });

  /* ---------- quick view ---------- */
  const qvD = $('#qv'), qvBox = $('[data-qv]');
  let lastFocus = null;
  function pyramid(p) {
    return `<div class="pyr"><svg viewBox="0 0 150 130" aria-hidden="true" focusable="false">
      <polygon points="75,4 98.3,44 51.7,44" fill="#f3dca4"/><polygon points="51.7,44 98.3,44 122.7,86 27.3,86" fill="#e8a850"/><polygon points="27.3,86 122.7,86 146,126 4,126" fill="#8a3a1e"/>
      <path d="M51.7 44H98.3M27.3 86H122.7" stroke="#22070d" stroke-width="2"/>
      <text x="75" y="34" text-anchor="middle" font-family="Marcellus,Georgia,serif" font-size="8" letter-spacing="1.5" fill="#22070d">TOP</text>
      <text x="75" y="70" text-anchor="middle" font-family="Marcellus,Georgia,serif" font-size="8" letter-spacing="1.5" fill="#22070d">HEART</text>
      <text x="75" y="112" text-anchor="middle" font-family="Marcellus,Georgia,serif" font-size="8" letter-spacing="1.5" fill="#f7eadb">BASE</text></svg>
      <ol><li><b>Top notes</b><span>${p.no.t.join(', ')}</span><small>The first fifteen minutes</small></li><li><b>Heart notes</b><span>${p.no.h.join(', ')}</span><small>The next few hours</small></li><li><b>Base notes</b><span>${p.no.b.join(', ')}</span><small>What stays on skin all day</small></li></ol></div>`;
  }
  function openQV(id, from) {
    const p = byId[id]; if (!p) return;
    lastFocus = from || document.activeElement;
    const st = { si: defSize(p) < 0 ? p.def : defSize(p), q: 1, eOn: false, e: '', es: 'caps' };
    const engr = ENGRAVABLE.includes(p.sh);
    qvBox.innerHTML = `<div class="qv-in" style="--c:${p.col}">
      <div class="qv-art" data-qv-art>${art(p)}</div>
      <div class="qv-info">
        <div class="qv-top"><div><p class="qv-sub">${CATS[p.c][0]} · ${famNames(p)}</p><h2 id="qv-title">${esc(p.n)}</h2><p class="qv-sub">${esc(p.s)}</p></div><button class="x" type="button" data-close aria-label="Close quick view">${xSvg}</button></div>
        <p class="qv-desc">${esc(p.d)}</p>
        <div class="qv-price"><span data-qv-price></span><span class="stock" data-qv-stock><i></i><span></span></span></div>
        <fieldset style="border:0"><legend class="lbl">Size</legend><div class="opt-row">${p.sz.map((z, i) => `<label class="r-pill"><input type="radio" name="qv-size" value="${i}" ${i === st.si ? 'checked' : ''}><span>${esc(z[0])} · ${omr0(z[1])}${z[2] <= 0 ? ' · sold out' : ''}</span></label>`).join('')}</div></fieldset>
        ${engr ? `<div class="engr"><label class="check"><input type="checkbox" data-e-on><span>Engrave the label <small>+ ${omr(ENGR_FEE)}</small></span></label>
          <div class="field" data-e-fields hidden><label class="sr" for="qv-e">Engraving text</label><input id="qv-e" maxlength="16" autocomplete="off" placeholder="A name, initials or a date">
          <div class="opt-row" role="radiogroup" aria-label="Lettering"><label class="r-pill"><input type="radio" name="qv-es" value="caps" checked><span>Roman capitals</span></label><label class="r-pill"><input type="radio" name="qv-es" value="italic"><span>Flowing italic</span></label></div>
          <small>Watch it appear on the label as you type.</small></div></div>`
          : `<p class="hint">Engraving is available on perfume and attar bottles.</p>`}
        <div class="qv-buy"><div class="qty" role="group" aria-label="Quantity"><button type="button" data-qq="-1" aria-label="One fewer">−</button><output aria-live="polite" data-qq-n>1</output><button type="button" data-qq="1" aria-label="One more">+</button></div>
          <button class="btn btn-amber" type="button" data-qv-add>Add to bag</button>
          <button class="btn btn-ghost btn-sm" type="button" data-qv-wish aria-pressed="${S.wish.includes(p.id)}">${S.wish.includes(p.id) ? 'Saved' : 'Save'}</button></div>
        <div><p class="lbl">Scent pyramid</p>${pyramid(p)}</div>
      </div></div>`;
    const artEl = $('[data-qv-art]', qvBox), priceEl = $('[data-qv-price]', qvBox), stockEl = $('[data-qv-stock]', qvBox), addB = $('[data-qv-add]', qvBox), qn = $('[data-qq-n]', qvBox);
    const redrawArt = () => { artEl.innerHTML = art(p, { engr: st.eOn ? st.e : '', es: st.es }); };
    const upd = () => {
      const z = p.sz[st.si], stock = z[2];
      const max = Math.min(9, Math.max(1, stock)); st.q = Math.min(st.q, max);
      qn.textContent = st.q;
      priceEl.textContent = omr((z[1] + (st.eOn && st.e.trim() ? ENGR_FEE : 0)) * st.q);
      stockEl.className = 'stock' + (stock <= 0 ? ' out' : stock <= 5 ? ' low' : '');
      stockEl.lastElementChild.textContent = stock <= 0 ? 'Sold out in this size' : stock <= 5 ? `Only ${stock} left` : 'In stock, ready to ship';
      $('[data-qq="-1"]', qvBox).disabled = st.q <= 1; $('[data-qq="1"]', qvBox).disabled = stock <= 0 || st.q >= max;
      addB.textContent = stock <= 0 ? 'Email me when it is back' : 'Add to bag';
    };
    qvBox.addEventListener('change', onChange);
    qvBox.addEventListener('input', onInput);
    function onChange(e) {
      const t = e.target;
      if (t.name === 'qv-size') { st.si = +t.value; upd(); }
      if (t.matches('[data-e-on]')) { st.eOn = t.checked; $('[data-e-fields]', qvBox).hidden = !t.checked; if (t.checked) $('#qv-e').focus(); redrawArt(); upd(); }
      if (t.name === 'qv-es') { st.es = t.value; redrawArt(); }
    }
    function onInput(e) { if (e.target.id === 'qv-e') { st.e = e.target.value; redrawArt(); upd(); } }
    qvBox.onclick = (e) => {
      const q = e.target.closest('[data-qq]');
      if (q) { st.q += +q.dataset.qq; upd(); return; }
      if (e.target.closest('[data-qv-wish]')) { toggleWish(p.id); const w = S.wish.includes(p.id); const b = $('[data-qv-wish]', qvBox); b.setAttribute('aria-pressed', w); b.textContent = w ? 'Saved' : 'Save'; return; }
      if (e.target.closest('[data-qv-add]')) {
        if (stockOf(p, st.si) <= 0) { toast(`On a live site we would email you when ${p.n} ${p.sz[st.si][0]} is back. Demo: nothing is sent.`); return; }
        if (st.eOn && !st.e.trim()) { toast('Type the words to engrave, or untick engraving.'); $('#qv-e').focus(); return; }
        if (addLine(p.id, st.si, st.q, st.eOn ? st.e : '', st.es)) { closeD(qvD, false); toast(`${p.n} ${p.sz[st.si][0]} added to your bag.`); openDrawer('bag'); }
        return;
      }
      if (e.target.closest('[data-close]')) closeD(qvD);
    };
    qvD._cleanup = () => { qvBox.removeEventListener('change', onChange); qvBox.removeEventListener('input', onInput); };
    upd();
    qvD.showModal(); qvD.append(toasts);
    qvD.scrollTop = 0;
    $('[data-close]', qvBox).focus();
  }
  function closeD(d, restore = true) {
    if (!d.open) return;
    d._noRestore = !restore;
    d.close();
  }
  [qvD, $('#drawer'), $('#co')].forEach((d) => {
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => {
      if (toasts.parentElement === d) document.body.append(toasts);
      if (d._cleanup) { d._cleanup(); d._cleanup = null; }
      if (d === $('#co') && coDone) { coDone = false; }
      const back = d === qvD ? lastFocus : d._from;
      if (!d._noRestore && back && document.contains(back) && !document.querySelector('dialog[open]')) back.focus();
      d._noRestore = false;
    });
  });

  /* ---------- drawer: bag & saved ---------- */
  const drawer = $('#drawer'), paneBag = $('[data-pane-bag]'), paneSaved = $('[data-pane-saved]'), drFoot = $('[data-dr-foot]');
  const tabBag = $('#tab-bag'), tabSaved = $('#tab-saved');
  let drTab = 'bag';
  function setTab(t, focus) {
    drTab = t;
    tabBag.setAttribute('aria-selected', t === 'bag'); tabSaved.setAttribute('aria-selected', t === 'saved');
    tabBag.tabIndex = t === 'bag' ? 0 : -1; tabSaved.tabIndex = t === 'saved' ? 0 : -1;
    paneBag.hidden = t !== 'bag'; paneSaved.hidden = t !== 'saved';
    renderDrawer();
    if (focus) (t === 'bag' ? tabBag : tabSaved).focus();
  }
  tabBag.addEventListener('click', () => setTab('bag'));
  tabSaved.addEventListener('click', () => setTab('saved'));
  [tabBag, tabSaved].forEach((t) => t.addEventListener('keydown', (e) => { if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) { e.preventDefault(); setTab(drTab === 'bag' ? 'saved' : 'bag', true); } }));
  function openDrawer(t = 'bag') {
    drawer._from = document.activeElement;
    if (nav.classList.contains('is-open')) burger.click();
    setTab(t);
    if (!drawer.open) drawer.showModal();
    drawer.append(toasts);
    (t === 'bag' ? tabBag : tabSaved).focus();
  }
  function lineHTML(l, i) {
    const p = byId[l.id], z = p.sz[l.si];
    const max = Math.min(9, z[2]);
    return `<li class="line" style="--c:${p.col}"><div class="l-art">${art(p, { engr: l.e, es: l.es })}</div><div>
      <b>${esc(p.n)}</b><p class="meta">${esc(z[0])} · ${omr(z[1])}${l.e ? `<br>Engraved: <em>${esc(l.e)}</em> (${l.es === 'italic' ? 'italic' : 'capitals'}) +${omr(ENGR_FEE)}` : ''}</p>
      <div class="row"><div class="qty" role="group" aria-label="Quantity of ${esc(p.n)}"><button type="button" data-lq="${i}" data-d="-1" aria-label="One fewer ${esc(p.n)}">−</button><span>${l.q}</span><button type="button" data-lq="${i}" data-d="1" aria-label="One more ${esc(p.n)}" ${l.q >= max ? 'disabled' : ''}>+</button></div>
      <span class="lp">${omr(unit(l) * l.q)}</span></div>
      <button class="rm" type="button" data-rm="${i}">Remove<span class="sr"> ${esc(p.n)}</span></button></div></li>`;
  }
  function renderDrawer() {
    const T = totals();
    $('[data-tab-bag]').textContent = T.count ? ` ${T.count}` : '';
    $('[data-tab-saved]').textContent = S.wish.length ? ` ${S.wish.length}` : '';
    if (drTab === 'bag') {
      if (!S.cart.length) {
        paneBag.innerHTML = `<div class="d-empty"><svg viewBox="0 0 80 80" aria-hidden="true"><path d="M18 28h44l-3 40H21Z" fill="none" stroke="url(#leafg)" stroke-width="2"/><path d="M30 32V22a10 10 0 0 1 20 0v10" fill="none" stroke="url(#leafg)" stroke-width="2"/></svg><b>Your bag is empty</b><p>Start with a signature, or try the scent finder.</p><button class="btn btn-ghost btn-sm" type="button" data-go-shop>Explore the shop</button></div>`;
        drFoot.hidden = true; return;
      }
      const goods = T.goods, left = Math.max(0, FREE_AT - goods);
      const w = S.wrap;
      paneBag.innerHTML = `<div class="ship"><span>${left > 0 ? `You are ${omr(left)} away from free delivery in Muscat.` : 'Free delivery in Muscat is yours.'}</span><div class="ship-bar"><i style="--p:${Math.min(1, goods / FREE_AT).toFixed(3)}"></i></div></div>
        <ul class="lines">${S.cart.map(lineHTML).join('')}</ul>
        <div class="opts">
          <div class="engr"><label class="check"><input type="checkbox" data-wrap ${w ? 'checked' : ''}><span>Gift wrap the order <small>+ ${omr(WRAP_FEE)}</small></span></label>
            <div data-wrap-f ${w ? '' : 'hidden'} class="field"><div class="opt-row" role="radiogroup" aria-label="Wrapping">${Object.entries(WRAPS).map(([k, v]) => `<label class="r-pill"><input type="radio" name="d-wrap" value="${k}" ${w && w.style === k ? 'checked' : ''}><span><i style="--c:${v[1]}"></i>${v[0]}</span></label>`).join('')}</div>
            <label class="sr" for="d-msg">Card message</label><textarea id="d-msg" maxlength="120" placeholder="Card message (optional)">${esc(w ? w.msg || '' : '')}</textarea></div></div>
          <div><form class="promo" data-promo novalidate><label class="sr" for="promo">Promo code</label><input id="promo" placeholder="Promo code" autocomplete="off" value="${esc(S.promo || '')}" ${S.promo ? 'disabled' : ''}>${S.promo ? '<button class="btn btn-ghost btn-sm" type="button" data-unpromo>Remove</button>' : '<button class="btn btn-ghost btn-sm" type="submit">Apply</button>'}</form>
          <p class="p-msg ${S.promo ? (T.note ? 'bad' : 'ok') : ''}" data-pmsg aria-live="polite">${S.promo ? (T.note || `${S.promo}: ${PROMOS[S.promo]}.`) : 'Try AMBER10, WELCOME5 or GIFTWRAP in this demo.'}</p></div>
        </div>`;
      drFoot.hidden = false;
      drFoot.innerHTML = `<div class="totals"><div><span>Subtotal</span><span>${omr(T.sub)}</span></div>${T.wrap ? `<div><span>Gift wrapping</span><span>${omr(T.wrap)}</span></div>` : ''}${T.disc ? `<div class="disc"><span>${esc(S.promo)}</span><span>− ${omr(T.disc)}</span></div>` : ''}<div><span>Delivery in Muscat</span><span>${T.del ? omr(T.del) : 'Free'}</span></div><div class="grand"><span>Total</span><span>${omr(T.total)}</span></div></div>
        <button class="btn btn-amber" type="button" data-checkout>Checkout</button>`;
    } else {
      drFoot.hidden = true;
      paneSaved.innerHTML = S.wish.length ? `<ul class="lines">${S.wish.map((id) => { const p = byId[id]; const si = defSize(p); return `<li class="line" style="--c:${p.col}"><div class="l-art">${art(p)}</div><div><b>${esc(p.n)}</b><p class="meta">${esc(p.s)} · from ${omr(p.min)}</p><div class="row"><button class="add" type="button" data-sadd="${id}" ${si < 0 ? 'disabled' : ''}>${plusSvg}${si < 0 ? 'Sold out' : 'Add to bag'}</button><button class="rm" type="button" data-sview="${id}">Details</button></div><button class="rm" type="button" data-srm="${id}">Remove<span class="sr"> ${esc(p.n)}</span></button></div></li>`; }).join('')}</ul>`
        : `<div class="d-empty"><svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 64S16 50 16 32a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 18-24 32-24 32Z" fill="none" stroke="url(#leafg)" stroke-width="2"/></svg><b>Nothing saved yet</b><p>Tap the heart on any piece to keep it here.</p><button class="btn btn-ghost btn-sm" type="button" data-go-shop>Explore the shop</button></div>`;
    }
  }
  drawer.addEventListener('click', (e) => {
    const t = e.target;
    const lq = t.closest('[data-lq]');
    if (lq) { const l = S.cart[+lq.dataset.lq]; const d = +lq.dataset.d; l.q += d; if (l.q <= 0) S.cart.splice(+lq.dataset.lq, 1); save(); sync(); const again = $(`[data-lq="${lq.dataset.lq}"][data-d="${d}"]`, drawer); if (again && !again.disabled) again.focus(); else tabBag.focus(); return; }
    const rm = t.closest('[data-rm]');
    if (rm) { const l = S.cart[+rm.dataset.rm]; const p = byId[l.id]; S.cart.splice(+rm.dataset.rm, 1); save(); sync(); tabBag.focus(); toast(`${p.n} removed.`, ['Undo', () => { S.cart.push(l); save(); sync(); }]); return; }
    if (t.closest('[data-go-shop]')) { drawer.close(); $('#shop').scrollIntoView({ behavior: reduceQ.matches ? 'auto' : 'smooth' }); return; }
    if (t.closest('[data-close]')) { drawer.close(); return; }
    if (t.closest('[data-unpromo]')) { S.promo = null; save(); sync(); $('#promo').focus(); return; }
    if (t.closest('[data-checkout]')) { drawer._noRestore = true; drawer.close(); openCheckout(); return; }
    const sa = t.closest('[data-sadd]');
    if (sa) { const p = byId[sa.dataset.sadd]; const si = defSize(p); if (addLine(p.id, si, 1)) toast(`${p.n} ${p.sz[si][0]} added to your bag.`, ['View bag', () => setTab('bag', true)]); return; }
    const sv = t.closest('[data-sview]');
    if (sv) { drawer._noRestore = true; drawer.close(); openQV(sv.dataset.sview, $(`[data-qv="${sv.dataset.sview}"]`)); return; }
    const sr = t.closest('[data-srm]');
    if (sr) { toggleWish(sr.dataset.srm); tabSaved.focus(); }
  });
  drawer.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-wrap]')) { S.wrap = t.checked ? { style: (S.wrap && S.wrap.style) || 'silk', msg: (S.wrap && S.wrap.msg) || '' } : null; save(); sync(); const c = $('[data-wrap]', drawer); if (c) c.focus(); }
    if (t.name === 'd-wrap' && S.wrap) { S.wrap.style = t.value; save(); }
  });
  drawer.addEventListener('input', (e) => { if (e.target.id === 'd-msg' && S.wrap) { S.wrap.msg = e.target.value; save(); } });
  drawer.addEventListener('submit', (e) => {
    if (!e.target.matches('[data-promo]')) return;
    e.preventDefault();
    const code = $('#promo').value.trim().toUpperCase();
    const msg = $('[data-pmsg]');
    if (!code) { msg.className = 'p-msg bad'; msg.textContent = 'Type a code first.'; return; }
    if (!PROMOS[code]) { msg.className = 'p-msg bad'; msg.textContent = `${code} is not a code we know. Try AMBER10.`; return; }
    S.promo = code; save(); sync();
    const un = $('[data-unpromo]'); if (un) un.focus();
    toast(`${code} applied: ${PROMOS[code]}.`);
  });

  /* ---------- sync everything that shows cart / wish state ---------- */
  function sync() {
    const T = totals();
    const bc = $('[data-bag-count]'), wc = $('[data-wish-count]');
    bc.textContent = T.count || ''; wc.textContent = S.wish.length || '';
    $('[data-open="bag"]').setAttribute('aria-label', `Bag, ${T.count} ${T.count === 1 ? 'item' : 'items'}`);
    $('[data-open="saved"]').setAttribute('aria-label', `Saved, ${S.wish.length} ${S.wish.length === 1 ? 'item' : 'items'}`);
    $$('[data-wish]', grid).forEach((b) => b.setAttribute('aria-pressed', S.wish.includes(b.dataset.wish)));
    if (F.saved) renderGrid();
    if (drawer.open) renderDrawer();
  }

  /* ---------- checkout ---------- */
  const co = $('#co'), coBody = $('[data-co-body]'), coSteps = $$('[data-co-steps] li');
  let coDone = false;
  const CO = { step: 0, name: '', phone: '', email: '', m: 'std', area: 'Shatti Al Qurum', addr: '', slot: 'Evening, 4 to 9 pm', pay: 'cod' };
  const AREAS = ['Shatti Al Qurum', 'Qurum', 'Al Khuwair', 'Madinat Al Sultan Qaboos', 'Al Ghubrah', 'Bawshar', 'Al Mouj', 'Seeb', 'Ruwi', 'Muttrah', 'Al Amerat'];
  const METHODS = { std: ['Standard delivery', 'One to two days anywhere in Muscat'], same: ['Same-day delivery', 'Order before 2 pm, delivered tonight'], pick: ['Collect from the boutique', 'Ready in two hours, Shatti Al Qurum'] };
  const PAYS = { cod: ['Cash on delivery', 'Pay the courier when your bag arrives'], cardod: ['Card on delivery', 'The courier brings a card machine to your door'], card: ['Pay by card (demo — no card details are asked)', 'On a live site you would go to a secure payment page'] };
  function openCheckout() {
    if (!S.cart.length) { toast('Your bag is empty.'); return; }
    co._from = $('[data-open="bag"]');
    CO.step = 0; coDone = false; renderCO();
    co.showModal(); co.append(toasts);
    focusCO();
  }
  const focusCO = () => { const h = $('[data-co-focus]', coBody); if (h) h.focus(); };
  function setSteps() { coSteps.forEach((li, i) => { li.toggleAttribute('data-done', coDone || i < CO.step); if (!coDone && i === CO.step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); }); }
  const field = (id, lbl, val, attrs = '', hint = '') => `<div class="field"><label class="lbl" for="${id}">${lbl}</label><input id="${id}" value="${esc(val)}" ${attrs} aria-describedby="${id}-e"><span class="err" id="${id}-e"></span>${hint ? `<small>${hint}</small>` : ''}</div>`;
  const rcard = (name, k, v, checked, right = '') => `<label class="radio-card"><input type="radio" name="${name}" value="${k}" ${checked ? 'checked' : ''}><span><b>${v[0]}</b>${right ? `<em>${right}</em>` : '<i></i>'}<small>${v[1]}</small></span></label>`;
  function renderCO() {
    setSteps();
    const T = totals(CO.m);
    if (coDone) return;
    const nav = (back, next, note = 'Demo: nothing is sent.') => `<p class="form-note">${note}</p><div class="co-nav">${back ? '<button class="btn btn-ghost btn-sm" type="button" data-co-back>Back</button>' : '<span></span>'}<button class="btn btn-amber" type="submit">${next}</button></div>`;
    if (CO.step === 0) {
      coBody.innerHTML = `<form data-co-form novalidate><fieldset><legend tabindex="-1" data-co-focus>Your details</legend>
        ${field('co-name', 'Full name', CO.name, 'autocomplete="name"')}
        ${field('co-phone', 'Mobile number', CO.phone, 'type="tel" inputmode="tel" autocomplete="tel-national" placeholder="8 digits"', 'For the courier. Oman numbers have 8 digits.')}
        ${field('co-email', 'Email', CO.email, 'type="email" autocomplete="email" placeholder="name@example.com"', 'For your receipt.')}
        </fieldset>${nav(false, 'Continue to delivery')}</form>`;
    } else if (CO.step === 1) {
      const g = T.goods >= FREE_AT;
      coBody.innerHTML = `<form data-co-form novalidate><fieldset><legend tabindex="-1" data-co-focus>Delivery</legend>
        ${rcard('co-m', 'std', METHODS.std, CO.m === 'std', g ? 'Free' : 'OMR 2.000')}
        ${rcard('co-m', 'same', METHODS.same, CO.m === 'same', g ? 'OMR 2.000' : 'OMR 4.000')}
        ${rcard('co-m', 'pick', METHODS.pick, CO.m === 'pick', 'Free')}</fieldset>
        <div data-addr ${CO.m === 'pick' ? 'hidden' : ''} style="display:grid;gap:16px">
          <div class="two"><div class="field"><label class="lbl" for="co-area">Area</label><select id="co-area">${AREAS.map((a) => `<option ${a === CO.area ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
          <div class="field"><label class="lbl" for="co-slot">Time</label><select id="co-slot">${['Morning, 9 am to 12 pm', 'Afternoon, 12 to 4 pm', 'Evening, 4 to 9 pm'].map((a) => `<option ${a === CO.slot ? 'selected' : ''}>${a}</option>`).join('')}</select></div></div>
          ${field('co-addr', 'Building, way and house number', CO.addr, 'autocomplete="street-address" placeholder="e.g. Villa 12, Way 2718"')}
        </div>${nav(true, 'Continue to payment')}</form>`;
    } else if (CO.step === 2) {
      coBody.innerHTML = `<form data-co-form novalidate><fieldset><legend tabindex="-1" data-co-focus>Payment</legend>
        ${Object.entries(PAYS).map(([k, v]) => rcard('co-pay', k, v, CO.pay === k)).join('')}</fieldset>
        <p class="hint">This demo never asks for card numbers or any payment details.</p>${nav(true, 'Review my order')}</form>`;
    } else {
      coBody.innerHTML = `<form data-co-form novalidate class="review"><h3 tabindex="-1" data-co-focus class="sr">Review your order</h3>
        <section><h3>Your bag</h3><ul>${S.cart.map((l) => { const p = byId[l.id]; return `<li><span>${l.q} × ${esc(p.n)} ${esc(p.sz[l.si][0])}${l.e ? `, engraved “${esc(l.e)}”` : ''}</span><span>${omr(unit(l) * l.q)}</span></li>`; }).join('')}${T.wrap ? `<li><span>Gift wrap, ${WRAPS[S.wrap.style][0].toLowerCase()}</span><span>${omr(T.wrap)}</span></li>` : ''}</ul></section>
        <section><button class="link-btn edit" type="button" data-co-go="0">Edit<span class="sr"> details</span></button><h3>Details</h3><p>${esc(CO.name)}<br>+968 ${esc(CO.phone)}<br>${esc(CO.email)}</p></section>
        <section><button class="link-btn edit" type="button" data-co-go="1">Edit<span class="sr"> delivery</span></button><h3>Delivery</h3><p>${METHODS[CO.m][0]}${CO.m === 'pick' ? ', Shatti Al Qurum boutique' : `<br>${esc(CO.addr)}, ${esc(CO.area)}<br>${esc(CO.slot)}`}</p></section>
        <section><button class="link-btn edit" type="button" data-co-go="2">Edit<span class="sr"> payment</span></button><h3>Payment</h3><p>${PAYS[CO.pay][0]}</p></section>
        <section class="totals"><div><span>Subtotal</span><span>${omr(T.sub)}</span></div>${T.wrap ? `<div><span>Gift wrapping</span><span>${omr(T.wrap)}</span></div>` : ''}${T.disc ? `<div class="disc"><span>${esc(S.promo)}</span><span>− ${omr(T.disc)}</span></div>` : ''}<div><span>Delivery</span><span>${T.del ? omr(T.del) : 'Free'}</span></div><div class="grand"><span>Total to pay</span><span>${omr(T.total)}</span></div></section>
        ${nav(true, `Place order · ${omr(T.total)}`, 'Demo: nothing is sent and no payment is taken.')}</form>`;
    }
  }
  function err(id, msg) { const el = $('#' + id); el.setAttribute('aria-invalid', msg ? 'true' : 'false'); $('#' + id + '-e').textContent = msg || ''; return !msg; }
  coBody.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'co-m') { CO.m = t.value; $('[data-addr]', coBody).hidden = CO.m === 'pick'; }
    if (t.name === 'co-pay') CO.pay = t.value;
    if (t.id === 'co-area') CO.area = t.value;
    if (t.id === 'co-slot') CO.slot = t.value;
  });
  coBody.addEventListener('click', (e) => {
    if (e.target.closest('[data-co-back]')) { CO.step--; renderCO(); focusCO(); }
    const g = e.target.closest('[data-co-go]'); if (g) { CO.step = +g.dataset.coGo; renderCO(); focusCO(); }
    if (e.target.closest('[data-co-close]')) co.close();
  });
  co.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) co.close(); });
  coBody.addEventListener('submit', (e) => {
    e.preventDefault();
    if (CO.step === 0) {
      CO.name = $('#co-name').value.trim(); CO.phone = $('#co-phone').value.replace(/\D/g, '').replace(/^968/, ''); CO.email = $('#co-email').value.trim();
      const ok = [err('co-name', CO.name.length < 2 ? 'Please enter your name.' : ''), err('co-phone', /^[2-9]\d{7}$/.test(CO.phone) ? '' : 'Please enter an 8-digit Oman number.'), err('co-email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(CO.email) ? '' : 'Please enter an email like name@example.com.')];
      if (ok.includes(false)) { $('[aria-invalid="true"]', coBody).focus(); return; }
    }
    if (CO.step === 1 && CO.m !== 'pick') {
      CO.addr = $('#co-addr').value.trim();
      if (!err('co-addr', CO.addr.length < 3 ? 'Please add a building, way or house number.' : '')) { $('#co-addr').focus(); return; }
    }
    if (CO.step < 3) { CO.step++; renderCO(); focusCO(); return; }
    placeOrder();
  });
  function placeOrder() {
    const T = totals(CO.m);
    const no = 'OA-' + String(Date.now()).slice(-5);
    const first = CO.name.split(/\s+/)[0];
    const items = S.cart.map((l) => byId[l.id]);
    coDone = true; setSteps();
    coBody.innerHTML = `<div class="confirm"><svg class="seal" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="44" fill="#6a1a2c" stroke="url(#leafg)" stroke-width="2"/><circle cx="48" cy="48" r="34" fill="none" stroke="url(#leafg)" stroke-dasharray="2 4"/><path d="M34 49l9 9 19-20" fill="none" stroke="#f3dca4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <p class="eyebrow" style="margin:0">Order ${no}</p>
      <h3 tabindex="-1" data-co-focus>Thank you, ${esc(first)}.</h3>
      <p>${items.length === 1 ? esc(items[0].n) + ' is' : 'Your pieces are'} being wrapped. Total ${omr(T.total)}, ${PAYS[CO.pay][0].split(' (')[0].toLowerCase()}.</p>
      <p><b>On a live site:</b></p>
      <ul><li>A receipt would go to ${esc(CO.email)} and an SMS to +968 ${esc(CO.phone)}, with tracking once the courier picks it up.</li>
      ${CO.pay === 'card' ? '<li>You would be sent to the bank’s secure payment page to pay by card.</li>' : '<li>The courier would collect payment at your door.</li>'}
      <li>${CO.m === 'pick' ? 'The boutique would message you when your order is ready to collect.' : `The atelier would deliver to ${esc(CO.area)}, ${esc(CO.m === 'same' ? 'tonight' : CO.slot.toLowerCase())}.`}</li></ul>
      <p class="demo-note">Demo: nothing is sent and no payment is taken.</p>
      <button class="btn btn-amber" type="button" data-co-close>Continue browsing</button></div>`;
    S.cart = []; S.wrap = null; S.promo = null; save(); sync();
    focusCO();
  }

  /* ---------- scent finder ---------- */
  const qForm = $('#quiz-form'), qSteps = $$('.q-step', qForm), qProg = $$('[data-qprog] li'), qBack = $('[data-qback]'), qNext = $('[data-qnext]'), qHint = $('[data-qhint]'), qRes = $('#q-result');
  const NAMES = ['mood', 'time', 'int'];
  let qs = 0;
  const showQ = (focus) => {
    qSteps.forEach((f, i) => { f.hidden = i !== qs; });
    qProg.forEach((li, i) => { li.toggleAttribute('data-done', i < qs); if (i === qs) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    qBack.hidden = qs === 0; qNext.textContent = qs === 2 ? 'Show my matches' : 'Next';
    qHint.textContent = `Question ${qs + 1} of 3`;
    if (focus) { const c = $(`input[name="${NAMES[qs]}"]:checked`, qSteps[qs]) || $('input', qSteps[qs]); c.focus(); }
  };
  qBack.addEventListener('click', () => { qs--; showQ(true); });
  qForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $(`input[name="${NAMES[qs]}"]:checked`, qForm);
    if (!v) { qHint.textContent = 'Choose one answer to continue.'; return; }
    if (qs < 2) { qs++; showQ(true); return; }
    results();
  });
  function results() {
    const mood = $('input[name="mood"]:checked').value, time = $('input[name="time"]:checked').value, int = +$('input[name="int"]:checked').value;
    const pool = P.filter((p) => ['oud', 'attar', 'bakhoor'].includes(p.c));
    const scored = pool.map((p) => ({ p, s: (p.m[0] === mood ? 4 : p.m.includes(mood) ? 3 : 0) + (p.tm.includes(time) ? 3 : 0) + (3 - Math.abs(p.i - int)) - (p.sz.every((z) => z[2] <= 0) ? 5 : 0) }))
      .sort((a, b) => b.s - a.s || a.p.ord - b.p.ord).slice(0, 3);
    const moodTxt = { warm: 'warm and enveloping', fresh: 'fresh and bright', romantic: 'soft and romantic', mysterious: 'dark and mysterious' }[mood];
    const timeTxt = { morning: 'mornings', day: 'the daytime', evening: 'evenings', night: 'late nights' }[time];
    qRes.innerHTML = `<p class="eyebrow" style="margin-bottom:10px">Your matches</p><h3>Made for ${timeTxt}</h3><p>Something ${moodTxt}, ${['', 'kept close to the skin', 'noticed across the table', 'that leaves a trail'][int]}.</p>
      <ol class="matches">${scored.map(({ p, s }) => { const si = defSize(p); return `<li class="match" style="--c:${p.col}"><div class="m-art">${art(p)}</div><div><b>${esc(p.n)}</b><small>${esc(p.s)} · ${p.sz[si][0]} · ${omr0(p.sz[si][1])}</small><span class="pct">${s >= 10 ? 'Perfect match' : `${Math.round(Math.max(0, s) / 10 * 100)}% match`}</span></div><div class="acts"><button class="add" type="button" data-qadd="${p.id}">${plusSvg}Add to bag</button><button class="link-btn" type="button" data-qview="${p.id}">Notes &amp; sizes</button></div></li>`; }).join('')}</ol>
      <div class="q-end"><button class="btn btn-amber btn-sm" type="button" data-qall>Add all three</button><button class="btn btn-ghost btn-sm" type="button" data-qdisc>Try them in Discovery Six</button><button class="link-btn" type="button" data-qagain>Start again</button></div>`;
    qForm.hidden = true; qProg.forEach((li) => { li.setAttribute('data-done', ''); li.removeAttribute('aria-current'); });
    qRes.hidden = false; qRes.focus();
    qRes._ids = scored.map((x) => x.p.id);
  }
  qRes.addEventListener('click', (e) => {
    const a = e.target.closest('[data-qadd]'), v = e.target.closest('[data-qview]');
    if (a) { const p = byId[a.dataset.qadd], si = defSize(p); if (addLine(p.id, si, 1)) toast(`${p.n} ${p.sz[si][0]} added to your bag.`, ['View bag', () => openDrawer('bag')]); }
    if (v) openQV(v.dataset.qview, v);
    if (e.target.closest('[data-qall]')) { let n = 0; qRes._ids.forEach((id) => { const p = byId[id]; if (addLine(id, defSize(p), 1)) n++; }); if (n) toast(`${n} matches added to your bag.`, ['View bag', () => openDrawer('bag')]); }
    if (e.target.closest('[data-qdisc]')) { if (addLine('six', 0, 1)) toast('Discovery Six added to your bag.', ['View bag', () => openDrawer('bag')]); }
    if (e.target.closest('[data-qagain]')) { qForm.reset(); qs = 0; qRes.hidden = true; qForm.hidden = false; showQ(true); }
  });
  showQ(false);

  /* ---------- gift studio ---------- */
  const G = { bottles: [['layl', 2], ['ward', 1], ['dahab', 2]], b: 0 };
  const gArt = $('#gift-art'), gText = $('#g-text'), gMsg = $('#g-msg'), gSum = $('[data-g-sum]');
  $('[data-g-bottles]').innerHTML = G.bottles.map(([id, si], i) => { const p = byId[id]; return `<label class="r-pill"><input type="radio" name="g-bottle" value="${i}" ${i === 0 ? 'checked' : ''}><span><i style="--c:${p.col}"></i>${esc(p.n)} ${esc(p.sz[si][0])}</span></label>`; }).join('');
  function wrapLines(t, n = 22) { const words = t.split(/\s+/).filter(Boolean); const out = []; let cur = ''; words.forEach((w) => { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) out.push(cur); return out.slice(0, 4); }
  function drawGift() {
    const [id, si] = G.bottles[G.b], p = byId[id];
    const style = $('input[name="g-style"]:checked').value, wrap = $('input[name="g-wrap"]:checked').value, W = WRAPS[wrap];
    const text = gText.value.trim(), msg = gMsg.value.trim();
    const lines = wrapLines(msg || 'Your words, written by hand on a cream card.');
    gArt.innerHTML = `<svg viewBox="0 0 420 420" role="img" aria-label="Preview: ${esc(p.n)} ${text ? `engraved with ${esc(text)}` : 'with a blank label'}, beside a box in ${W[0].toLowerCase()}">
      <defs><linearGradient id="gw" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${mix(W[1], '#ffffff', 0.18)}"/><stop offset=".55" stop-color="${W[1]}"/><stop offset="1" stop-color="${W[2]}"/></linearGradient>
      <linearGradient id="gsh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
      <ellipse cx="230" cy="372" rx="170" ry="16" fill="#000" opacity=".35"/>
      <g transform="translate(196 150) rotate(4) scale(1.06)"><rect x="0" y="34" width="190" height="150" rx="4" fill="url(#gw)"/><rect x="0" y="34" width="190" height="150" rx="4" fill="url(#gsh)" opacity=".6"/><rect x="-8" y="14" width="206" height="32" rx="4" fill="url(#gw)"/><rect x="-8" y="14" width="206" height="32" rx="4" fill="#000" opacity=".15"/>
        <rect x="86" y="14" width="18" height="170" fill="url(#leafg)"/><path d="M95 16C78-14 44-4 62 12C70 19 86 19 95 16ZM95 16C112-14 146-4 128 12C120 19 104 19 95 16Z" fill="url(#leafg)"/><circle cx="95" cy="16" r="7" fill="#f6e0a0"/></g>
      <g transform="translate(222 292) rotate(-7)"><rect width="170" height="92" rx="3" fill="#f7eadb"/><rect x="6" y="6" width="158" height="80" rx="2" fill="none" stroke="#c9963f" stroke-opacity=".6"/>
        ${lines.map((l, i) => `<text x="85" y="${30 + i * 16 - (lines.length - 1) * 6}" text-anchor="middle" font-family="'DM Serif Display',Georgia,serif" font-style="italic" font-size="13" fill="${msg ? '#3a0d16' : '#7a5a4a'}">${esc(l)}</text>`).join('')}</g>
      <svg x="-6" y="14" width="290" height="348" viewBox="0 0 200 240">${inner(p, { engr: text, es: style })}</svg></svg>`;
    $('[data-g-wrapname]').textContent = W[0];
    const price = p.sz[si][1], e = text ? ENGR_FEE : 0;
    gSum.innerHTML = `<div><span>${esc(p.n)} ${esc(p.sz[si][0])}</span><span>${omr(price)}</span></div><div><span>Engraving${text ? ` “${esc(text)}”` : ' (add words above)'}</span><span>${text ? omr(e) : '—'}</span></div><div><span>${esc(W[0])} wrap and card</span><span>${omr(WRAP_FEE)}</span></div><div><span>Gift total</span><span>${omr(price + e + WRAP_FEE)}</span></div>`;
  }
  const gForm = $('#gift-form');
  gForm.addEventListener('input', (e) => { if (e.target.name === 'g-bottle') G.b = +e.target.value; drawGift(); });
  gForm.addEventListener('change', (e) => { if (e.target.name === 'g-bottle') G.b = +e.target.value; drawGift(); });
  gForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const [id, si] = G.bottles[G.b], p = byId[id];
    const style = $('input[name="g-style"]:checked').value, wrap = $('input[name="g-wrap"]:checked').value;
    if (addLine(id, si, 1, gText.value, style)) {
      S.wrap = { style: wrap, msg: gMsg.value.trim() }; save(); sync();
      toast(`${p.n} gift added, wrapped in ${WRAPS[wrap][0].toLowerCase()}.`);
      openDrawer('bag');
    }
  });
  drawGift();

  /* ---------- boutique: hours, booking ---------- */
  const HOURS = [['Saturday', 10, 22], ['Sunday', 10, 22], ['Monday', 10, 22], ['Tuesday', 10, 22], ['Wednesday', 10, 22], ['Thursday', 10, 23], ['Friday', 16, 23]];
  const DAYIDX = { Saturday: 0, Sunday: 1, Monday: 2, Tuesday: 3, Wednesday: 4, Thursday: 5, Friday: 6 };
  const fmtH = (h) => (h === 12 ? '12 pm' : h > 12 ? `${h - 12} pm` : `${h} am`);
  function muscatNow() {
    try {
      const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Muscat', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
      return { day: parts.weekday, h: +parts.hour + +parts.minute / 60, y: +parts.year, mo: +parts.month, d: +parts.day };
    } catch (_) { const n = new Date(); return { day: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][n.getDay()], h: n.getHours() + n.getMinutes() / 60, y: n.getFullYear(), mo: n.getMonth() + 1, d: n.getDate() }; }
  }
  function renderHours() {
    const now = muscatNow(), ti = DAYIDX[now.day];
    $('[data-hours]').innerHTML = [['Saturday to Wednesday', 10, 22, [0, 1, 2, 3, 4]], ['Thursday', 10, 23, [5]], ['Friday', 16, 23, [6]]].map(([n, a, b, ds]) => `<div ${ds.includes(ti) ? 'data-today' : ''}><span>${n}${ds.includes(ti) ? ' (today)' : ''}</span><span>${fmtH(a)} – ${fmtH(b)}</span></div>`).join('');
    const [, o, c] = HOURS[ti];
    const el = $('[data-open-now]'), open = now.h >= o && now.h < c;
    el.classList.toggle('closed', !open);
    el.lastElementChild.textContent = open ? `Open now · until ${fmtH(c)} Muscat time` : now.h < o ? `Closed · opens today at ${fmtH(o)}` : `Closed · opens tomorrow at ${fmtH(HOURS[(ti + 1) % 7][1])}`;
  }
  renderHours(); setInterval(renderHours, 60000);
  const daysSel = $('[data-days]'), slotsEl = $('[data-slots]');
  (function fillDays() {
    const now = muscatNow(); const base = new Date(Date.UTC(now.y, now.mo - 1, now.d));
    const opts = [];
    for (let i = 1; i <= 8; i++) { const d = new Date(base.getTime() + i * 864e5); opts.push(`<option value="${d.getUTCDay()}">${d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })}</option>`); }
    daysSel.innerHTML = opts.join('');
  })();
  let slot = '';
  function fillSlots() {
    const fri = +daysSel.value === 5;
    const list = fri ? ['4:00 pm', '5:30 pm', '7:00 pm', '8:30 pm'] : ['10:30 am', '12:00 pm', '4:00 pm', '5:30 pm', '7:00 pm', '8:30 pm'];
    const full = fri ? ['7:00 pm'] : ['5:30 pm'];
    if (!list.includes(slot) || full.includes(slot)) slot = '';
    slotsEl.innerHTML = list.map((t) => `<button class="chip" type="button" data-slot="${t}" aria-pressed="${t === slot}" ${full.includes(t) ? 'disabled aria-disabled="true" style="opacity:.6;text-decoration:line-through"' : ''}>${t}${full.includes(t) ? '<span class="sr"> (booked)</span>' : ''}</button>`).join('');
  }
  daysSel.addEventListener('change', fillSlots); fillSlots();
  slotsEl.addEventListener('click', (e) => { const b = e.target.closest('[data-slot]'); if (!b || b.disabled) return; slot = b.dataset.slot; $$('[data-slot]', slotsEl).forEach((x) => x.setAttribute('aria-pressed', x === b)); });
  $('#consult').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#c-name').value.trim(), phone = $('#c-phone').value.replace(/\D/g, '').replace(/^968/, '');
    const ok = [err('c-name', name.length < 2 ? 'Please enter your name.' : ''), err('c-phone', /^[2-9]\d{7}$/.test(phone) ? '' : 'Please enter an 8-digit Oman number.')];
    const done = $('[data-consult-done]');
    if (ok.includes(false)) { $('#consult [aria-invalid="true"]').focus(); return; }
    if (!slot) { done.innerHTML = '<p class="err">Please choose a time.</p>'; $('[data-slot]:not([disabled])', slotsEl).focus(); return; }
    const day = daysSel.options[daysSel.selectedIndex].text;
    done.innerHTML = `<div class="done" tabindex="-1"><b>See you on ${esc(day)} at ${esc(slot)}, ${esc(name.split(/\s+/)[0])}.</b><p>On a live site the boutique would confirm by SMS to +968 ${esc(phone)}, send a map pin, and prepare blotters for “${esc($('#c-for').value.toLowerCase())}”.</p><span class="demo-note">Demo: nothing is sent.</span></div>`;
    $('.done', done).focus();
  });

  /* ---------- newsletter ---------- */
  $('#news').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#n-email').value.trim(), m = $('[data-news-msg]'), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    m.className = 'p-msg ' + (ok ? 'ok' : 'bad');
    m.textContent = ok ? `Thank you. On a live site, ${v} would get the next letter from the house. Demo: nothing is sent.` : 'Please enter a full email address, like name@example.com.';
  });

  /* ---------- drifting smoke in the scent finder ---------- */
  (function smoke2d() {
    const cv = $('#smoke2d'); if (!cv) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const puff = document.createElement('canvas'); puff.width = 128; puff.height = 256;
    const pc = puff.getContext('2d');
    for (let i = 0; i < 34; i++) {
      const k = i / 33, y = 236 - k * 216, x = 64 + Math.sin(k * 5.5) * 22 + (Math.random() - 0.5) * 12, r = 14 + Math.sin(k * Math.PI) * 26 + Math.random() * 8;
      const g = pc.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(240,206,186,.07)'); g.addColorStop(1, 'rgba(240,206,186,0)');
      pc.fillStyle = g; pc.beginPath(); pc.arc(x, y, r, 0, Math.PI * 2); pc.fill();
    }
    let W = 0, H = 0, parts = [], run = false, vis = false, last = 0;
    const spawn = (p, init) => { p.x = Math.random() * W; p.y = init ? Math.random() * H : H + 120; p.s = 220 + Math.random() * 300; p.v = 8 + Math.random() * 12; p.r = (Math.random() - 0.5) * 0.5; p.vr = (Math.random() - 0.5) * 0.03; p.a = 0.5 + Math.random() * 0.5; p.ph = Math.random() * 6.28; return p; };
    function size() { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = Math.round(W); cv.height = Math.round(H); if (!parts.length) parts = Array.from({ length: 18 }, () => spawn({}, true)); }
    function draw(dt) {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        if (dt) { p.y -= p.v * dt; p.x += Math.sin(p.ph + p.y * 0.006) * 6 * dt; p.r += p.vr * dt; if (p.y < -p.s) spawn(p); }
        const life = Math.min(1, Math.max(0, (H + 120 - p.y) / 300)) * Math.min(1, Math.max(0, (p.y + p.s) / 260));
        ctx.globalAlpha = p.a * life;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.drawImage(puff, -p.s / 4, -p.s / 2, p.s / 2, p.s); ctx.restore();
      }
      ctx.globalAlpha = 1;
    }
    function frame(t) { if (!run) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; draw(dt); requestAnimationFrame(frame); }
    function kick() { const go = vis && !document.hidden && !reduceQ.matches; if (go && !run) { run = true; last = performance.now(); requestAnimationFrame(frame); } else if (!go) { run = false; if (vis) draw(0); } }
    new ResizeObserver(() => { size(); draw(0); }).observe(cv);
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; kick(); }).observe(cv);
    document.addEventListener('visibilitychange', kick);
    reduceQ.addEventListener('change', kick);
  })();

  /* ---------- first paint ---------- */
  renderGrid(); sync();
})();

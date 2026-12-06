/* Circuit Lab — shop logic: catalog, filters, compare, desk builder, product pages, cart and checkout.
   Demo only: nothing is sent anywhere and no payment is taken. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const r3 = n => Math.round(n * 1000) / 1000;
  const omr = n => 'OMR ' + (Math.round(n * 1000) / 1000).toFixed(3);
  const omrS = n => 'OMR ' + (Number.isInteger(n) ? n : n.toFixed(n * 10 % 1 ? 3 : 1));
  const store = {
    get(k, d) { try { const v = localStorage.getItem('circuit-lab-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('circuit-lab-' + k, JSON.stringify(v)); } catch (e) { /* storage is optional */ } }
  };
  const ISO = window.CLISO;
  const icon = (id, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  /* ---------------- data ---------------- */
  const K = '#1b1c22', G = '#3a3d44', W = '#efede6', S = '#c9ccd1', OR = '#ff5b14', BL = '#2433ff', DU = '#c8a97e';
  const CATS = [
    ['all', 'All gear'], ['laptop', 'Laptops'], ['keyboard', 'Keyboards'], ['mouse', 'Mice'], ['monitor', 'Monitors'], ['headset', 'Headsets'], ['console', 'Console gear'], ['cable', 'Cables & hubs']
  ];
  const CAT = Object.fromEntries(CATS);
  const SPEC = {
    cpu: ['Processor'], ram: ['Memory', 1], storage: ['Storage', 1], display: ['Display'], refresh: ['Refresh rate', 1], gpu: ['Graphics'],
    layout: ['Layout'], switch: ['Switches'], hotswap: ['Hot-swap'], conn: ['Connection'], dpi: ['Sensor', 1], polling: ['Polling rate', 1],
    size: ['Screen size', 1], res: ['Resolution'], panel: ['Panel'], response: ['Response time', -1], driver: ['Drivers', 1], mic: ['Microphone'],
    type: ['Type'], length: ['Length'], power: ['Power'], ports: ['Ports'], standard: ['Standard'], compat: ['Works with'], battery: ['Battery', 1], weight: ['Weight', -1]
  };
  const P = [
    { id: 'l1', cat: 'laptop', brand: 'KORVEX', name: 'Blade 14', price: 489, rating: 4.7, added: 4,
      blurb: 'A 1.38 kg all-rounder with a 2.8K OLED panel and a keyboard deck that does not flex.',
      spec: { cpu: '8-core, 4.8 GHz', ram: '16 GB', storage: '512 GB SSD', display: '14" 2.8K OLED', refresh: '120 Hz', gpu: 'Integrated', weight: '1.38 kg', battery: '14 h' },
      m: 'laptop', d: { mode: 'code', c: G }, colours: [['Graphite', G, {}], ['Sand', '#d9cfba', { c: '#d9cfba', key: '#3a3d44' }]],
      opts: { storage: [['512 GB', 0], ['1 TB', 45], ['2 TB', 110]] } },
    { id: 'l2', cat: 'laptop', brand: 'NULLBYTE', name: 'Rift 16 Gaming', price: 749, was: 799, rating: 4.8, added: 6, badge: 'Hot',
      blurb: 'A 240 Hz QHD+ panel, discrete graphics and cooling you can hear but will not mind.',
      spec: { cpu: '14-core, 5.2 GHz', ram: '32 GB', storage: '1 TB SSD', display: '16" QHD+ IPS', refresh: '240 Hz', gpu: 'Discrete, 8 GB', weight: '2.35 kg', battery: '7 h' },
      m: 'laptop', d: { c: K, a: OR, vent: OR }, colours: [['Stealth', K, {}], ['Signal lid', OR, { c: '#2a2b31', lid: OR }]],
      opts: { storage: [['1 TB', 0], ['2 TB', 65]] } },
    { id: 'l3', cat: 'laptop', brand: 'DUNEWAVE', name: 'Air 13', price: 359, rating: 4.5, added: 2,
      blurb: 'Fanless, silent and light enough to forget it is in the bag. All-day battery for lectures and lounges.',
      spec: { cpu: '8-core, 3.9 GHz', ram: '16 GB', storage: '256 GB SSD', display: '13.6" 2.5K IPS', refresh: '60 Hz', gpu: 'Integrated', weight: '1.12 kg', battery: '18 h' },
      m: 'laptop', d: { c: S, W: 28, D: 19.5 }, colours: [['Silver', S, {}], ['Dune', DU, { c: DU }]],
      opts: { storage: [['256 GB', 0], ['512 GB', 35], ['1 TB', 80]] } },
    { id: 'l4', cat: 'laptop', brand: 'BRAKKET', name: 'Workhorse 15', price: 579, rating: 4.6, added: 1,
      blurb: '64 GB of memory and a 4K panel for editing, CAD and forty browser tabs at once.',
      spec: { cpu: '16-core, 5.0 GHz', ram: '64 GB', storage: '2 TB SSD', display: '15.6" 4K IPS', refresh: '60 Hz', gpu: 'Discrete, 6 GB', weight: '1.95 kg', battery: '10 h' },
      m: 'laptop', d: { c: '#2a2b31', mode: 'code', W: 33, D: 22 }, colours: [['Carbon', '#2a2b31', {}]],
      opts: { storage: [['2 TB', 0], ['4 TB', 120]] } },
    { id: 'k1', cat: 'keyboard', brand: 'NULLBYTE', name: 'N75 Midnight Souq', price: 64, rating: 4.9, added: 9, badge: 'Drop 07', drop: true,
      blurb: 'Our limited Drop 07 collab: a gasket-mount 75% in deep ink with signal-orange accents. 250 numbered units.',
      spec: { layout: '75%', switch: 'Tactile', hotswap: 'Yes, 5-pin', conn: 'Wireless + wired', battery: '4000 mAh', weight: '1.15 kg' },
      m: 'keyboard', d: { layout: '75', body: K, key: W, acc: OR, acc2: OR, space: OR, mod: '#c9c6bb' },
      colours: [['Midnight Souq', K, {}], ['Salt Flat', '#e9e5d8', { body: '#e9e5d8', key: W, mod: '#b9bccc', acc: BL, acc2: BL, space: BL }]],
      opts: { switch: [['Tactile', 0], ['Linear', 0], ['Clicky', 0]] } },
    { id: 'k2', cat: 'keyboard', brand: 'KORVEX', name: 'Strike 65', price: 42, rating: 4.6, added: 7,
      blurb: 'A compact 65% with pre-lubed switches and a foam-filled case. Wired, light, no fuss.',
      spec: { layout: '65%', switch: 'Linear', hotswap: 'Yes, 3-pin', conn: 'Wired USB-C', weight: '0.82 kg' },
      m: 'keyboard', d: { layout: '65', body: BL, key: W, acc: OR, acc2: OR, mod: '#d7d9e8' },
      colours: [['Electric', BL, {}], ['Ink', K, { body: K, key: '#4a4c54', mod: '#2a2b31' }]],
      opts: { switch: [['Linear', 0], ['Tactile', 0]] } },
    { id: 'k3', cat: 'keyboard', brand: 'QIRA', name: 'Office Full', price: 29.5, rating: 4.3, added: 3,
      blurb: 'Low-profile, full size with a number pad. Quiet tactile switches for open-plan offices.',
      spec: { layout: 'Full size', switch: 'Tactile', hotswap: 'No', conn: 'Wireless 2.4 GHz', battery: '12 months (AA)', weight: '0.71 kg' },
      m: 'keyboard', d: { layout: 'full', lp: true, body: S, key: W, acc: OR, acc2: OR, mod: '#dcdcd8', knob: false },
      colours: [['Silver', S, {}], ['Graphite', G, { body: G, key: '#4a4c54', mod: '#2a2b31' }]] },
    { id: 'k4', cat: 'keyboard', brand: 'BRAKKET', name: 'Forge 75 Alu', price: 89, rating: 4.8, added: 8, badge: 'New',
      blurb: 'CNC aluminium, 2.1 kg of it. Gasket mount, brass weight and a knob that clicks like a safe.',
      spec: { layout: '75%', switch: 'Linear', hotswap: 'Yes, 5-pin', conn: 'Wireless + wired', battery: '5000 mAh', weight: '2.1 kg' },
      m: 'keyboard', d: { layout: '75', body: '#8a8f99', key: '#2a2b31', mod: '#3a3d44', acc: OR, acc2: OR, knobCol: OR },
      colours: [['Gunmetal', '#8a8f99', {}], ['Chalk', '#e9e5d8', { body: '#e9e5d8', key: W, mod: '#c9c6bb', acc: BL, acc2: BL, knobCol: BL }]],
      opts: { switch: [['Linear', 0], ['Tactile', 0], ['Clicky', 4]] } },
    { id: 'm1', cat: 'mouse', brand: 'KORVEX', name: 'Feather 49', price: 39, rating: 4.7, added: 8, badge: 'Hot',
      blurb: 'A 49 g wireless shape for claw and fingertip grips, with a 4000 Hz receiver in the box.',
      spec: { conn: 'Wireless', dpi: '26000 DPI', polling: '4000 Hz', weight: '49 g', battery: '90 h' },
      m: 'mouse', d: { c: W, c2: W, acc: OR }, colours: [['Chalk', W, {}], ['Ink', K, { c: K, c2: '#2a2b31', c3: G }], ['Signal', OR, { c: OR, c2: OR, acc: BL }]] },
    { id: 'm2', cat: 'mouse', brand: 'NULLBYTE', name: 'Pulse M2', price: 18.5, rating: 4.4, added: 5,
      blurb: 'A wired workhorse with a paracord-style cable that glides like it is not there.',
      spec: { conn: 'Wired', dpi: '12000 DPI', polling: '1000 Hz', weight: '63 g' },
      m: 'mouse', d: { c: K, c2: '#2a2b31', c3: G, acc: OR, cable: K, led: OR }, colours: [['Ink', K, {}], ['Electric', BL, { c: BL, c2: BL, c3: BL }]] },
    { id: 'm3', cat: 'mouse', brand: 'QIRA', name: 'Glide Ergo', price: 24, rating: 4.5, added: 2,
      blurb: 'A full-size right-hand shape with silent clicks. Pairs with three devices at once.',
      spec: { conn: 'Wireless', dpi: '8000 DPI', polling: '1000 Hz', weight: '88 g', battery: '70 days' },
      m: 'mouse', d: { c: S, c2: S, acc: BL, k: 1.12 }, colours: [['Silver', S, {}], ['Graphite', G, { c: G, c2: G }]] },
    { id: 'm4', cat: 'mouse', brand: 'DUNEWAVE', name: 'Scout Mini', price: 15, rating: 4.2, added: 1,
      blurb: 'A small, light wired mouse for small hands and small bags.',
      spec: { conn: 'Wired', dpi: '6400 DPI', polling: '1000 Hz', weight: '55 g' },
      m: 'mouse', d: { c: DU, c2: DU, acc: K, cable: K, k: 0.9 }, colours: [['Dune', DU, {}], ['Chalk', W, { c: W, c2: W }]] },
    { id: 'd1', cat: 'monitor', brand: 'BRAKKET', name: 'Panorama 27', price: 129, rating: 4.6, added: 5,
      blurb: 'The sweet spot: 27 inches, 1440p and 165 Hz, calibrated on our bench before it ships.',
      spec: { size: '27"', res: '2560 × 1440', refresh: '165 Hz', panel: 'IPS', response: '1 ms' },
      m: 'monitor', d: { size: 27, c: K }, colours: [['Ink', K, {}], ['Chalk', W, { c: W, stand: S }]] },
    { id: 'd2', cat: 'monitor', brand: 'KORVEX', name: 'Apex 25 Esports', price: 179, rating: 4.7, added: 7, badge: 'Hot',
      blurb: '360 Hz on a fast IPS panel. Built for shooters, with a stand that never wobbles.',
      spec: { size: '24.5"', res: '1920 × 1080', refresh: '360 Hz', panel: 'Fast IPS', response: '0.5 ms' },
      m: 'monitor', d: { size: 24.5, c: K, mode: 'ui', led: BL }, colours: [['Ink', K, {}]] },
    { id: 'd3', cat: 'monitor', brand: 'DUNEWAVE', name: 'Studio 32 4K', price: 329, rating: 4.8, added: 6,
      blurb: 'Mini-LED 4K at 144 Hz with real HDR. Colour work by day, games by night.',
      spec: { size: '32"', res: '3840 × 2160', refresh: '144 Hz', panel: 'Mini-LED IPS', response: '1 ms' },
      m: 'monitor', d: { size: 32, c: S, mode: 'chart' }, colours: [['Silver', S, {}], ['Ink', K, { c: K }]] },
    { id: 'd4', cat: 'monitor', brand: 'QIRA', name: 'Daily 24', price: 69, rating: 4.3, added: 2,
      blurb: 'A clean 24-inch for study and spreadsheets. 100 Hz makes everything feel quicker.',
      spec: { size: '23.8"', res: '1920 × 1080', refresh: '100 Hz', panel: 'IPS', response: '4 ms' },
      m: 'monitor', d: { size: 23.8, c: W, stand: S, mode: 'ui' }, colours: [['Chalk', W, {}], ['Ink', K, { c: K, stand: K }]] },
    { id: 'h1', cat: 'headset', brand: 'NULLBYTE', name: 'Echo Pro Wireless', price: 79, was: 89, rating: 4.7, added: 6,
      blurb: '60 hours of battery, a detachable boom mic and memory-foam cups that survive a Muscat summer.',
      spec: { conn: 'Wireless', driver: '50 mm', mic: 'Detachable boom', battery: '60 h', weight: '298 g' },
      m: 'headset', d: { c: K, acc: OR, mic: true }, colours: [['Ink', K, {}], ['Chalk', W, { c: W, cush: G }]] },
    { id: 'h2', cat: 'headset', brand: 'KORVEX', name: 'Bunker', price: 34, rating: 4.4, added: 3,
      blurb: 'A wired, steel-band headset that takes knocks. Flip the mic up to mute.',
      spec: { conn: 'Wired', driver: '40 mm', mic: 'Flip-to-mute boom', weight: '265 g' },
      m: 'headset', d: { c: '#2a2b31', acc: BL, mic: true, cable: K }, colours: [['Graphite', '#2a2b31', {}], ['Electric', BL, { c: BL, acc: OR }]] },
    { id: 'h3', cat: 'headset', brand: 'DUNEWAVE', name: 'Studio Open-back', price: 119, rating: 4.8, added: 4,
      blurb: 'Planar drivers and an open back for mixing, podcasts and long listening sessions.',
      spec: { conn: 'Wired', driver: '45 mm planar', mic: 'None', weight: '320 g' },
      m: 'headset', d: { c: DU, acc: K, cable: K, cush: '#3d2a1a' }, colours: [['Dune', DU, {}], ['Ink', K, { c: K, acc: OR, cush: '#2a2b31' }]] },
    { id: 'c1', cat: 'console', brand: 'BRAKKET', name: 'Pro Pad', price: 29, rating: 4.5, added: 5,
      blurb: 'Hall-effect sticks that do not drift, two back paddles and a 30-hour battery.',
      spec: { type: 'Controller', conn: 'Wireless + wired', battery: '30 h', compat: 'PC, consoles, phones' },
      m: 'controller', d: { c: W, acc: OR }, colours: [['Chalk', W, {}], ['Ink', K, { c: K }], ['Signal', OR, { c: OR, acc: BL }]] },
    { id: 'c2', cat: 'console', brand: 'QIRA', name: 'Twin Dock', price: 12.5, rating: 4.3, added: 2,
      blurb: 'Drop two controllers in, pick two charged ones up. LED tells you when they are full.',
      spec: { type: 'Charging dock', ports: '2 pads', power: '15 W', compat: 'Most wireless pads' },
      m: 'dock', d: { c: W }, colours: [['Chalk', W, {}], ['Ink', K, { c: '#2a2b31', pad: W }]] },
    { id: 'c3', cat: 'console', brand: 'NULLBYTE', name: 'Capture 4K', price: 69, rating: 4.6, added: 7,
      blurb: 'Record and stream console play in 1080p60 with zero-lag 4K pass-through.',
      spec: { type: 'Capture card', res: '4K60 pass-through', conn: 'Wired USB-C', power: 'Bus powered' },
      m: 'capture', d: {}, colours: [['Ink', K, {}]] },
    { id: 'x1', cat: 'cable', brand: 'BRAKKET', name: 'Braid USB-C 240 W', price: 6.5, rating: 4.7, added: 4,
      blurb: 'Braided, 240 W, tested on our bench with a load meter. Charges laptops at full speed.',
      spec: { type: 'Cable', length: '1 m', power: '240 W', standard: 'USB-C, PD 3.1' },
      m: 'cable', d: { c: BL }, colours: [['Electric', BL, {}], ['Signal', OR, { c: OR, acc: BL }], ['Chalk', W, { c: W }]],
      opts: { length: [['1 m', 0], ['2 m', 1.5], ['3 m', 3]] } },
    { id: 'x2', cat: 'cable', brand: 'QIRA', name: 'HDMI 2.1 Ultra', price: 8.9, rating: 4.5, added: 3,
      blurb: '48 Gbps for 4K at 120 Hz on consoles and 8K on the next thing.',
      spec: { type: 'Cable', length: '2 m', standard: 'HDMI 2.1, 48 Gbps' },
      m: 'cable', d: { c: K, plug: '#2a2b31', loops: 2 }, colours: [['Ink', K, {}]], opts: { length: [['2 m', 0], ['3 m', 2]] } },
    { id: 'x3', cat: 'cable', brand: 'KORVEX', name: 'Dock 9-in-1 Hub', price: 39, rating: 4.6, added: 6,
      blurb: 'Two screens, ethernet, SD and 100 W pass-through from one USB-C port.',
      spec: { type: 'Hub', ports: '9', power: '100 W pass-through', standard: 'USB-C 3.2' },
      m: 'hub', d: {}, colours: [['Silver', S, {}], ['Ink', K, { c: '#2a2b31' }]] }
  ];
  const byId = id => P.find(p => p.id === id);
  P.forEach((p, i) => { p.i = i; p.sku = 'CL-' + p.id.toUpperCase() + '-' + String(4100 + i * 37); });
  const BRANDS = [...new Set(P.map(p => p.brand))].sort();
  const FACETS = { all: ['ram', 'switch', 'refresh'], laptop: ['ram', 'storage'], keyboard: ['switch', 'layout', 'conn'], mouse: ['conn'], monitor: ['refresh', 'size'], headset: ['conn'], console: ['type'], cable: ['type', 'length'] };
  const CHIPS = { laptop: ['ram', 'refresh', 'weight'], keyboard: ['layout', 'switch', 'conn'], mouse: ['weight', 'dpi', 'conn'], monitor: ['size', 'refresh', 'panel'], headset: ['conn', 'driver', 'mic'], console: ['type', 'conn', 'power'], cable: ['type', 'power', 'length'] };
  const fv = (p, k) => {
    if (p.opts && p.opts[k]) return p.opts[k].map(o => o[0]);
    const v = p.spec[k]; if (!v || v === '—') return [];
    if (k === 'conn') { const a = []; if (/wireless|2\.4/i.test(v)) a.push('Wireless'); if (/\bwired\b/i.test(v)) a.push('Wired'); return a; }
    return [v];
  };
  const num = v => parseFloat(String(v).replace(/[^0-9.]/g, '')) || 0;
  const hay = p => { const t = [p.brand, p.name, CAT[p.cat], p.badge || '', ...Object.values(p.spec), ...(p.colours || []).map(c => c[0]), ...Object.values(p.opts || {}).flat().map(o => o[0])].join(' ').toLowerCase(); return t + ' ' + t.replace(/\s+/g, ''); };
  P.forEach(p => { p.hay = hay(p); });

  const drawOpts = (p, ci = 0) => Object.assign({}, p.d, (p.colours[ci] || [])[2] || {});
  const art = (p, ci = 0, label) => ISO.draw(p.m, drawOpts(p, ci), label === false ? '' : (label || `${p.brand} ${p.name} in ${p.colours[ci][0]}, drawn in isometric line art`));
  const mini = (p, ci = 0) => `<div class="mini">${ISO.draw(p.m, drawOpts(p, ci), '', { pad: 2 })}</div>`;

  /* ---------------- time helpers (Muscat, UTC+4) ---------------- */
  const MCT = 4 * 3600e3, DAY = 864e5;
  const DN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mnow = () => new Date(Date.now() + MCT);
  const fday = (d, long) => `${long ? DN[d.getUTCDay()] : DN[d.getUTCDay()].slice(0, 3)} ${d.getUTCDate()} ${MN[d.getUTCMonth()]}`;
  const atLocal = (d, h) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), h, 0, 0));
  const isFri = d => d.getUTCDay() === 5;
  function eta() {
    const n = mnow();
    let cut = atLocal(n, 14);
    while (cut <= n || isFri(cut)) cut = new Date(cut.getTime() + DAY);
    let std = new Date(cut.getTime() + DAY); while (isFri(std)) std = new Date(std.getTime() + DAY);
    const left = cut - n, h = Math.floor(left / 3600e3), m = Math.floor(left % 3600e3 / 60e3);
    const sameDayToday = cut.getUTCDate() === n.getUTCDate();
    return { cut, std, express: cut, left: (h ? `${h} h ` : '') + `${m} min`, sameDayToday };
  }
  function dropTarget() {
    const n = mnow(); let d = atLocal(n, 20);
    while (d.getUTCDay() !== 4 || d <= n) d = new Date(d.getTime() + DAY);
    return d;
  }

  /* ---------------- state ---------------- */
  const st = {
    cat: 'all', q: '', sort: 'featured', brands: new Set(), spec: {}, pmin: 0, pmax: 0, lo: 0, hi: 0, step: 5,
    wish: new Set((store.get('wish', []) || []).filter(byId)), cmp: [],
    cart: (store.get('cart', []) || []).filter(l => l && byId(l.id) && l.qty > 0), promo: store.get('promo', null)
  };
  const DROP_TOTAL = 250; let reserved = 173;
  const saveCart = () => { store.set('cart', st.cart); store.set('promo', st.promo); };

  /* ---------------- toasts & dialogs ---------------- */
  const toasts = $('#toasts');
  function toast(msg, action) {
    const t = document.createElement('div'); t.className = 'toast';
    t.innerHTML = `<span>${msg}</span>` + (action ? `<button type="button">${action[0]}</button>` : '');
    if (action) t.querySelector('button').addEventListener('click', () => { t.remove(); action[1](); });
    toasts.append(t); while (toasts.children.length > 3) toasts.firstChild.remove();
    setTimeout(() => t.remove(), 4600);
  }
  function openDlg(d, opener) {
    d._ret = opener || document.activeElement;
    if (!d.open) d.showModal();
  }
  $$('dialog').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d) d.close(); const c = e.target.closest('[data-close]'); if (c && d.contains(c)) d.close(); });
    d.addEventListener('close', () => { const r = d._ret; d._ret = null; if (r && r.isConnected && r.offsetParent !== null) r.focus({ preventScroll: true }); if (d.id === 'fltDlg') restoreFacets(); });
  });

  /* ---------------- header ---------------- */
  const hCart = $('#hCart'), hWish = $('#hWish');
  function badges() {
    const n = st.cart.reduce((s, l) => s + l.qty, 0);
    hCart.querySelector('.n').textContent = n; hCart.setAttribute('aria-label', `Cart, ${n} item${n === 1 ? '' : 's'}`);
    const w = st.wish.size, b = hWish.querySelector('.badge-n'); b.textContent = w; b.dataset.n = w; hWish.setAttribute('aria-label', `Wishlist, ${w} saved`);
  }
  $('#hMenu').addEventListener('click', e => openDlg($('#menuDlg'), e.currentTarget));
  $('#hSearch').addEventListener('click', () => { $('#shop').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' }); setTimeout(() => $('#q').focus({ preventScroll: true }), RM.matches ? 0 : 450); });
  hCart.addEventListener('click', e => openDrawer('cart', e.currentTarget));
  hWish.addEventListener('click', e => openDrawer('wish', e.currentTarget));
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !e.target.closest('input,textarea,select,[contenteditable]') && !document.querySelector('dialog[open]')) { e.preventDefault(); $('#q').focus(); $('#q').scrollIntoView({ block: 'center', behavior: RM.matches ? 'auto' : 'smooth' }); }
  });
  if ('IntersectionObserver' in window) {
    const links = $$('.nav a'); const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(es => es.forEach(en => { const a = map.get(en.target.id); if (!a) return; if (en.isIntersecting) { links.forEach(l => l.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); } }), { rootMargin: '-45% 0px -50% 0px' });
    ['shop', 'drop', 'desk', 'lab', 'visit'].forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------------- hero drop ---------------- */
  const k1 = byId('k1');
  $('#dropArt').innerHTML = ISO.draw('keyboard', Object.assign({}, k1.d, { tags: [[[30.35, 1.85, 3.1], 1], [[15.5, 7.6, 2.7], 2], [[1.85, 2.1, 2.7], 3], [[5, 13.6, 0.9], 4]] }), 'The N75 Midnight Souq keyboard: ink case, cream keycaps with orange Esc, Enter and space bar. Numbered markers point to features 1 to 4 listed below.', { pad: 3, tagR: 0.03 });
  const bar = $('#stockBar'); bar.innerHTML = '<i></i>'.repeat(25);
  const pad2 = n => String(n).padStart(2, '0');
  let target = dropTarget();
  $('#cdWhen').textContent = `${fday(target, true)}, 20:00 Muscat time`;
  function tick() {
    let left = target - mnow();
    if (left <= 0) { target = dropTarget(); $('#cdWhen').textContent = `${fday(target, true)}, 20:00 Muscat time`; left = target - mnow(); }
    const s = Math.floor(left / 1000);
    $('#cdD').textContent = pad2(Math.floor(s / 86400)); $('#cdH').textContent = pad2(Math.floor(s % 86400 / 3600)); $('#cdM').textContent = pad2(Math.floor(s % 3600 / 60)); $('#cdS').textContent = pad2(s % 60);
  }
  function stockUI() {
    const on = Math.round(reserved / DROP_TOTAL * 25);
    [...bar.children].forEach((b, i) => { b.className = i < on ? (i >= on - 2 ? 'hot' : 'on') : ''; });
    $('#stockTxt').textContent = `${reserved} / ${DROP_TOTAL} reserved · ${DROP_TOTAL - reserved} left`;
    bar.setAttribute('aria-label', `${reserved} of ${DROP_TOTAL} reserved, ${DROP_TOTAL - reserved} left`);
  }
  tick(); stockUI(); setInterval(tick, 1000);
  (function bump() { setTimeout(() => { if (reserved < 238 && !document.hidden) { reserved += 1; stockUI(); } bump(); }, 5000 + Math.random() * 6000); })();

  /* ---------------- category tiles ---------------- */
  const REP = { laptop: 'l2', keyboard: 'k4', mouse: 'm1', monitor: 'd1', headset: 'h1', console: 'c1', cable: 'x3' };
  $('#catTiles').innerHTML = CATS.slice(1).map(([id, label]) => `<button class="cat" type="button" data-cat="${id}"><span class="cat-art">${ISO.draw(byId(REP[id]).m, drawOpts(byId(REP[id])), '')}</span><span class="cat-t">${label}<small>${P.filter(p => p.cat === id).length}</small></span></button>`).join('');
  $('#footCats').innerHTML = CATS.slice(1).map(([id, label]) => `<li><button class="lk" type="button" data-cat="${id}">${label}</button></li>`).join('');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    setCat(b.dataset.cat); $('#shop').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' });
    setTimeout(() => $(`#tab-${b.dataset.cat}`).focus({ preventScroll: true }), RM.matches ? 0 : 500);
  });

  /* ---------------- catalog ---------------- */
  const grid = $('#grid'), tabs = $('#tabs'), fBody = $('#fBody');
  tabs.innerHTML = CATS.map(([id, label], i) => `<button class="tab" type="button" role="tab" id="tab-${id}" aria-controls="grid" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${label}<small>${id === 'all' ? P.length : P.filter(p => p.cat === id).length}</small></button>`).join('');
  tabs.addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) setCat(t.id.slice(4)); });
  tabs.addEventListener('keydown', e => {
    const list = $$('[role=tab]', tabs), i = list.indexOf(document.activeElement); if (i < 0) return;
    let j = null; if (e.key === 'ArrowRight') j = (i + 1) % list.length; else if (e.key === 'ArrowLeft') j = (i - 1 + list.length) % list.length; else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = list.length - 1;
    if (j == null) return; e.preventDefault(); list[j].focus(); setCat(list[j].id.slice(4));
  });

  const cards = {};
  function chipVals(p) {
    return (CHIPS[p.cat] || []).map(k => {
      if (p.opts && p.opts[k]) return k === 'switch' ? `${p.opts[k].length} switch types` : p.opts[k].map(o => o[0]).join(' / ');
      return p.spec[k];
    }).filter(Boolean);
  }
  function buildCard(p) {
    const a = document.createElement('article'); a.className = 'card'; a.dataset.id = p.id;
    const tag = p.badge ? `<span class="ctag ${p.drop ? 'drop' : 'hot'}">${esc(p.badge)}</span>` : '';
    a.innerHTML = `<div class="card-media">${art(p)}<span class="ctag">${CAT[p.cat].replace(' & hubs', '')}</span>${tag}<button class="wish" type="button" data-wish="${p.id}" aria-pressed="false" aria-label="Save ${esc(p.name)} to wishlist">${icon('heart')}</button></div>
      <div class="card-body"><p class="card-brand"><span>${p.brand}</span><span>${p.sku.split('-').slice(0, 2).join('-')}</span></p>
      <h3 class="card-name"><button type="button" data-qv="${p.id}" class="nm">${esc(p.name)}</button></h3>
      <ul class="card-spec">${chipVals(p).map(v => `<li>${esc(v)}</li>`).join('')}</ul>
      <div class="card-row"><p class="price"><small>OMR</small>${p.price.toFixed(3)}${p.was ? `<s><span class="sr-only">was </span>${p.was}</s>` : ''}</p><p class="rate" title="Sample rating for the demo">★ ${p.rating.toFixed(1)} <em>sample</em></p></div>
      <div class="card-act"><label class="cmp-chk"><input type="checkbox" data-cmp="${p.id}"><span>Compare<span class="sr-only"> ${esc(p.name)}</span></span></label><button class="add" type="button" data-add="${p.id}">${p.drop ? 'Reserve' : 'Add'} ${icon('plus')}<span class="sr-only"> ${esc(p.name)} to cart</span></button></div></div>`;
    a.querySelector('.card-media').addEventListener('click', e => { if (!e.target.closest('button')) openQV(p.id, a.querySelector('.nm')); });
    return a;
  }
  P.forEach(p => { cards[p.id] = buildCard(p); grid.append(cards[p.id]); });

  function bounds(cat) {
    const ps = P.filter(p => cat === 'all' || p.cat === cat), pr = ps.map(p => p.price);
    const range = Math.max(...pr) - Math.min(...pr), step = range > 150 ? 5 : range > 30 ? 1 : 0.5;
    return [Math.floor(Math.min(...pr) / step) * step, Math.ceil(Math.max(...pr) / step) * step, step];
  }
  /* bring the chosen tab into view inside the tab strip only; scrollIntoView would also scroll the page on load */
  function showTab(t) {
    const tr = t.getBoundingClientRect(), cr = tabs.getBoundingClientRect();
    if (tr.left < cr.left) tabs.scrollLeft -= cr.left - tr.left + 16;
    else if (tr.right > cr.right) tabs.scrollLeft += tr.right - cr.right + 16;
  }
  function setCat(cat) {
    if (!CAT[cat]) return;
    st.cat = cat; st.spec = {};
    [st.lo, st.hi, st.step] = bounds(cat); st.pmin = st.lo; st.pmax = st.hi;
    $$('[role=tab]', tabs).forEach(t => { const on = t.id === 'tab-' + cat; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on) showTab(t); });
    grid.setAttribute('aria-labelledby', 'tab-' + cat);
    buildFacets(); apply();
  }
  function buildFacets() {
    const keys = FACETS[st.cat] || [];
    const vals = k => [...new Set(P.filter(p => st.cat === 'all' || p.cat === st.cat).flatMap(p => fv(p, k)))].sort((a, b) => (num(a) - num(b)) || a.localeCompare(b));
    fBody.innerHTML = `<div class="fg"><span class="fg-t" id="prLab">Price (OMR)</span><div class="price-out"><output id="pMinOut">${st.pmin}</output><output id="pMaxOut">${st.pmax}</output></div>
      <div class="range"><span class="track"></span><span class="fill" id="pFill"></span>
      <input type="range" id="pMin" min="${st.lo}" max="${st.hi}" step="${st.step}" value="${st.pmin}" aria-label="Minimum price in OMR">
      <input type="range" id="pMax" min="${st.lo}" max="${st.hi}" step="${st.step}" value="${st.pmax}" aria-label="Maximum price in OMR"></div></div>
      <fieldset class="fg"><legend>Brand</legend>${BRANDS.map(b => `<label class="fo"><input type="checkbox" data-f="brand" value="${b}"${st.brands.has(b) ? ' checked' : ''}><span>${b}</span><span class="ct" data-ct="brand|${b}"></span></label>`).join('')}</fieldset>
      ${keys.map(k => `<fieldset class="fg"><legend>${SPEC[k][0]}</legend>${vals(k).map(v => `<label class="fo"><input type="checkbox" data-f="${k}" value="${esc(v)}"><span>${esc(v)}</span><span class="ct" data-ct="${k}|${esc(v)}"></span></label>`).join('')}</fieldset>`).join('')}
      ${st.cat === 'all' ? '<p class="fg f-note">Pick a category tab for more spec filters.</p>' : ''}`;
    priceFill();
  }
  function priceFill() {
    const f = $('#pFill'); if (!f) return;
    const span = st.hi - st.lo || 1;
    f.style.left = ((st.pmin - st.lo) / span * 100) + '%'; f.style.right = (100 - (st.pmax - st.lo) / span * 100) + '%';
    $('#pMinOut').textContent = omrS(st.pmin).replace('OMR ', ''); $('#pMaxOut').textContent = omrS(st.pmax).replace('OMR ', '');
    $('#pMin').setAttribute('aria-valuetext', omrS(st.pmin)); $('#pMax').setAttribute('aria-valuetext', omrS(st.pmax));
  }
  const facetsEl = $('#facets');
  facetsEl.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'pMin' || t.id === 'pMax') {
      let a = +$('#pMin').value, b = +$('#pMax').value;
      if (a > b) { if (t.id === 'pMin') { a = b; t.value = a; } else { b = a; t.value = b; } }
      st.pmin = a; st.pmax = b; priceFill(); apply(); return;
    }
  });
  facetsEl.addEventListener('change', e => {
    const t = e.target; if (!t.dataset.f) return;
    const set = t.dataset.f === 'brand' ? st.brands : (st.spec[t.dataset.f] = st.spec[t.dataset.f] || new Set());
    t.checked ? set.add(t.value) : set.delete(t.value); apply();
  });
  function resetFilters() { st.brands.clear(); st.spec = {}; st.q = ''; $('#q').value = ''; st.pmin = st.lo; st.pmax = st.hi; buildFacets(); apply(); }
  $('#fReset').addEventListener('click', resetFilters);
  $('#emptyReset').addEventListener('click', resetFilters);
  $('#fltReset').addEventListener('click', resetFilters);
  $('#q').addEventListener('input', e => { st.q = e.target.value; apply(); });
  $('#sort').addEventListener('change', e => { st.sort = e.target.value; apply(); });

  const terms = () => st.q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  function matches(p, ignore, T) {
    if (st.cat !== 'all' && p.cat !== st.cat) return false;
    if (T.length && !T.every(t => p.hay.includes(t))) return false;
    if (ignore !== 'brand' && st.brands.size && !st.brands.has(p.brand)) return false;
    if (ignore !== 'price' && (p.price < st.pmin || p.price > st.pmax)) return false;
    for (const k in st.spec) { const s = st.spec[k]; if (ignore !== k && s.size && !fv(p, k).some(v => s.has(v))) return false; }
    return true;
  }
  const hlName = (name, T) => {
    let h = esc(name); if (!T.length) return h;
    const re = new RegExp('(' + T.map(t => esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    return h.replace(re, '<mark>$1</mark>');
  };
  function apply() {
    const T = terms();
    let list = P.filter(p => matches(p, null, T));
    const s = st.sort;
    if (s === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (s === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (s === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (s === 'new') list.sort((a, b) => b.added - a.added);
    const ids = new Set(list.map(p => p.id));
    P.forEach(p => { const c = cards[p.id]; c.hidden = !ids.has(p.id); c.querySelector('.nm').innerHTML = hlName(p.name, T); });
    list.forEach(p => grid.append(cards[p.id]));
    $('#empty').hidden = list.length > 0;
    const inCat = P.filter(p => st.cat === 'all' || p.cat === st.cat).length;
    $('#resCount').textContent = list.length === inCat ? `${list.length} products` : `${list.length} of ${inCat} products`;
    $$('[data-ct]', facetsEl).forEach(el => {
      const [k, v] = el.dataset.ct.split('|');
      const n = P.filter(p => matches(p, k, T) && (k === 'brand' ? p.brand === v : fv(p, k).includes(v))).length;
      el.textContent = n; const inp = el.parentElement.querySelector('input'); inp.disabled = n === 0 && !inp.checked;
    });
    const chips = [];
    if (st.q.trim()) chips.push(['q', '', `“${st.q.trim()}”`]);
    st.brands.forEach(b => chips.push(['brand', b, b]));
    for (const k in st.spec) st.spec[k].forEach(v => chips.push([k, v, v]));
    if (st.pmin > st.lo || st.pmax < st.hi) chips.push(['price', '', `${omrS(st.pmin)} – ${st.pmax}`]);
    $('#chips').innerHTML = chips.map(([k, v, l]) => `<button class="chip" type="button" data-chip="${k}" data-v="${esc(v)}" aria-label="Remove filter ${esc(l)}">${esc(l)}${icon('x')}</button>`).join('') + (chips.length > 1 ? '<button class="chip chip-clear" type="button" data-chip="all">Clear all</button>' : '');
    const nf = chips.filter(c => c[0] !== 'q').length; $('#fCount').textContent = nf ? `(${nf})` : '';
    $('#fltShow').textContent = `Show ${list.length} result${list.length === 1 ? '' : 's'}`;
  }
  $('#chips').addEventListener('click', e => {
    const c = e.target.closest('[data-chip]'); if (!c) return;
    const k = c.dataset.chip, v = c.dataset.v;
    if (k === 'all') return resetFilters();
    if (k === 'q') { st.q = ''; $('#q').value = ''; }
    else if (k === 'brand') st.brands.delete(v);
    else if (k === 'price') { st.pmin = st.lo; st.pmax = st.hi; $('#pMin').value = st.lo; $('#pMax').value = st.hi; priceFill(); }
    else if (st.spec[k]) st.spec[k].delete(v);
    $$('input[data-f]', facetsEl).forEach(i => { i.checked = i.dataset.f === 'brand' ? st.brands.has(i.value) : !!(st.spec[i.dataset.f] && st.spec[i.dataset.f].has(i.value)); });
    apply(); $('#q').focus({ preventScroll: true });
  });

  // filters dialog on small screens: move the same panel in and out
  const shopBody = $('#shopBody'), fltDlg = $('#fltDlg');
  function restoreFacets() { if (facetsEl.parentElement !== shopBody) shopBody.prepend(facetsEl); }
  $('#openFilters').addEventListener('click', e => { $('#fltSlot').append(facetsEl); openDlg(fltDlg, e.currentTarget); });
  addEventListener('resize', () => { if (innerWidth > 1000 && fltDlg.open) fltDlg.close(); }, { passive: true });

  /* ---------------- wishlist & compare (delegated) ---------------- */
  function syncWish() {
    $$('[data-wish]').forEach(b => { const on = st.wish.has(b.dataset.wish); b.setAttribute('aria-pressed', on); });
    store.set('wish', [...st.wish]); badges();
  }
  function toggleWish(id) {
    const p = byId(id); const on = !st.wish.has(id);
    on ? st.wish.add(id) : st.wish.delete(id); syncWish();
    toast(on ? `Saved ${esc(p.name)} to your wishlist` : `Removed ${esc(p.name)} from your wishlist`, on ? ['View', () => openDrawer('wish')] : null);
    if ($('#drawer').open) renderDrawer();
  }
  document.addEventListener('click', e => {
    const w = e.target.closest('[data-wish]'); if (w) { toggleWish(w.dataset.wish); return; }
    const q = e.target.closest('[data-qv]'); if (q) { const d = q.closest('dialog'); if (d && d.id !== 'qv') d.close(); openQV(q.dataset.qv, q); return; }
    const a = e.target.closest('[data-add]');
    if (a) {
      const p = byId(a.dataset.add);
      if (p.drop || p.opts && Object.keys(p.opts).length > 1) { openQV(p.id, a); return; }
      addToCart(p, { c: 0, o: defOpts(p), w: 0, n: 1 });
      a.classList.add('ok'); setTimeout(() => a.classList.remove('ok'), 900);
    }
  });
  document.addEventListener('change', e => {
    const c = e.target.closest('[data-cmp]'); if (!c) return;
    const id = c.dataset.cmp;
    if (c.checked) {
      if (st.cmp.length >= 3) { c.checked = false; toast('Compare holds three. Remove one first.'); return; }
      if (!st.cmp.includes(id)) st.cmp.push(id);
    } else st.cmp = st.cmp.filter(x => x !== id);
    syncCmp();
  });
  const tray = $('#cmpTray');
  function syncCmp() {
    $$('[data-cmp]').forEach(i => { i.checked = st.cmp.includes(i.dataset.cmp); });
    tray.hidden = st.cmp.length === 0; document.body.classList.toggle('has-tray', st.cmp.length > 0);
    $('#ctN').textContent = st.cmp.length;
    $('#ctList').innerHTML = [0, 1, 2].map(i => { const p = byId(st.cmp[i]); return p ? `<li>${mini(p)}<span>${esc(p.name)}</span><button type="button" data-uncmp="${p.id}" aria-label="Remove ${esc(p.name)} from compare">${icon('x')}</button></li>` : '<li class="slot">+ tick a product</li>'; }).join('');
    const go = $('#ctGo'); go.disabled = st.cmp.length < 2; go.textContent = st.cmp.length < 2 ? 'Pick 2 or 3' : `Compare ${st.cmp.length} now`;
    if ($('#cmpDlg').open) renderCompare();
  }
  tray.addEventListener('click', e => { const u = e.target.closest('[data-uncmp]'); if (u) { st.cmp = st.cmp.filter(x => x !== u.dataset.uncmp); syncCmp(); (st.cmp.length ? $('#ctGo') : $('#q')).focus({ preventScroll: true }); } });
  $('#ctClear').addEventListener('click', () => { st.cmp = []; syncCmp(); $('#q').focus({ preventScroll: true }); });
  $('#ctGo').addEventListener('click', e => { renderCompare(); openDlg($('#cmpDlg'), e.currentTarget); });
  $('#cmpOnly').addEventListener('click', e => { const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); const t = $('.cmp-t'); if (t) t.classList.toggle('only', on); });
  $('#cmpBody').addEventListener('click', e => { const u = e.target.closest('[data-uncmp]'); if (u) { st.cmp = st.cmp.filter(x => x !== u.dataset.uncmp); syncCmp(); if (st.cmp.length < 2) $('#cmpDlg').close(); } });
  function renderCompare() {
    const items = st.cmp.map(byId).filter(Boolean);
    if (items.length < 2) { $('#cmpBody').innerHTML = '<p class="cmp-empty">Tick at least two products to compare.</p>'; return; }
    const same = items.every(p => p.cat === items[0].cat);
    const keys = Object.keys(SPEC).filter(k => items.some(p => p.spec[k] || (p.opts && p.opts[k])));
    const val = (p, k) => p.opts && p.opts[k] ? p.opts[k].map(o => o[0]).join(' / ') : (p.spec[k] || '—');
    const rows = [['Brand', items.map(p => p.brand), 0], ['Category', items.map(p => CAT[p.cat]), 0], ['Price', items.map(p => omr(p.price)), -1, items.map(p => p.price)], ['Rating (sample)', items.map(p => p.rating.toFixed(1)), 1, items.map(p => p.rating)]]
      .concat(keys.map(k => [SPEC[k][0], items.map(p => val(p, k)), same ? (SPEC[k][1] || 0) : 0, items.map(p => num(val(p, k)))]));
    let diffs = 0;
    const body = rows.map(([label, vs, dir, ns]) => {
      const diff = new Set(vs).size > 1; if (diff) diffs++;
      let best = -1;
      if (diff && dir && ns && vs.every(v => v !== '—')) { const tgt = dir > 0 ? Math.max(...ns) : Math.min(...ns); if (ns.filter(n => n === tgt).length === 1) best = ns.indexOf(tgt); }
      return `<tr class="${diff ? 'diff' : 'same'}"><th scope="row">${label}${diff ? '<span class="sr-only"> (differs)</span>' : ''}</th>${vs.map((v, i) => `<td${i === best ? ' class="best"' : ''}>${esc(v)}${i === best ? '<span class="sr-only"> (best)</span>' : ''}</td>`).join('')}</tr>`;
    }).join('');
    const head = items.map(p => `<th scope="col"><div class="cmp-head">${mini(p)}<b>${esc(p.name)}</b><small>${p.brand} · ${omr(p.price)}</small><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="add" type="button" data-qv="${p.id}">View</button><button class="chip" type="button" data-uncmp="${p.id}" aria-label="Remove ${esc(p.name)} from compare">Remove ${icon('x')}</button></div></div></th>`).join('');
    $('#cmpBody').innerHTML = `<table class="cmp-t${$('#cmpOnly').getAttribute('aria-pressed') === 'true' ? ' only' : ''}"><caption class="sr-only">Side-by-side specs for ${items.map(p => p.name).join(', ')}</caption><colgroup><col style="width:170px">${items.map(() => '<col>').join('')}</colgroup><thead><tr><th scope="col">SPEC</th>${head}</tr></thead><tbody>${body}</tbody></table>`;
    $('#cmpNote').textContent = `${diffs} of ${rows.length} rows differ.` + (same ? ' The best value in each numeric row is marked.' : ' Mixed categories: only price and rating get a “best” mark.');
  }

  /* ---------------- product page / quick view ---------------- */
  const qv = $('#qv'), qvBody = $('#qvBody');
  let qp = null, qs = null;
  const defOpts = p => Object.fromEntries(Object.entries(p.opts || {}).map(([k, v]) => [k, v[0][0]]));
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const optDelta = (p, o) => Object.entries(o || {}).reduce((s, [k, v]) => s + ((p.opts[k].find(x => x[0] === v) || [0, 0])[1]), 0);
  const warr = p => [0, Math.max(1.5, Math.round(p.price * 0.08 * 2) / 2), Math.max(2.5, Math.round(p.price * 0.14 * 2) / 2)];
  const WNAME = ['Maker warranty, 1 year', 'Lab Care +1 year', 'Lab Care +2 years'];
  function stockOf(p, s) {
    if (p.drop) return DROP_TOTAL - reserved;
    const def = s.c === 0 && Object.entries(s.o).every(([k, v]) => p.opts[k][0][0] === v);
    const h = hash(p.id + s.c + JSON.stringify(s.o));
    if (def) return 6 + h % 18;
    const r = h % 13; return r === 0 ? 0 : r < 4 ? r : r + 5;
  }
  const unit = (p, s) => r3(p.price + optDelta(p, s.o) + warr(p)[s.w]);
  const REV = {
    laptop: [['Sample · Al Khuwair', 5, 'Screen is sharp and the battery got me through a full day of meetings. The team set it up before collection.'], ['Sample · Seeb', 4, 'Fast and quiet for office work. Fans spin up in games, but that is expected.'], ['Sample · Qurum', 5, 'Bench test sheet in the box was a nice touch. No dead pixels, no surprises.']],
    keyboard: [['Sample · Bawshar', 5, 'Typing feel is excellent and the knob is genuinely useful for volume.'], ['Sample · Ruwi', 4, 'Switch swap took two minutes. Stabilisers were tuned out of the box.'], ['Sample · Al Mouj', 5, 'Tried three switch types in store before buying. Went home with the right one.']],
    mouse: [['Sample · Ghubra', 5, 'So light it feels like cheating. Battery lasts all week.'], ['Sample · Azaiba', 4, 'Great shape for claw grip. Side buttons are a little stiff.'], ['Sample · Seeb', 5, 'Same-day delivery actually arrived the same day.']],
    monitor: [['Sample · Qurum', 5, 'Colours are accurate and the stand is rock solid.'], ['Sample · Al Khuwair', 4, 'Motion is crisp at high refresh. Speakers are basic.'], ['Sample · Muttrah', 5, 'They showed me the dead-pixel test before I paid.']],
    headset: [['Sample · Bawshar', 5, 'Comfortable for long sessions even in summer.'], ['Sample · Amerat', 4, 'Mic is clear on calls. Clamp loosens after a week.'], ['Sample · Ghubra', 5, 'Sounds wide and clean. Cable feels sturdy.']],
    console: [['Sample · Seeb', 5, 'No stick drift after months of use.'], ['Sample · Ruwi', 4, 'Does what it says. Set-up was simple.'], ['Sample · Qurum', 5, 'Good value and the store explained the settings.']],
    cable: [['Sample · Al Mouj', 5, 'Charges my laptop at full speed. Braid feels tough.'], ['Sample · Azaiba', 4, 'Does the job. Wish it came in more colours.'], ['Sample · Al Khuwair', 5, 'Bench-tested cables, who knew that was a thing.']]
  };
  function openQV(id, opener) {
    qp = byId(id); if (!qp) return;
    qs = { c: 0, o: defOpts(qp), w: 0, n: 1 };
    renderQV(); openDlg(qv, opener); qv.scrollTop = 0; const h = $('#qvTitle'); if (h) h.focus({ preventScroll: true });
  }
  function renderQV() {
    const p = qp, ws = warr(p), dist = (() => { const f = Math.round((p.rating - 4) * 100); return [Math.min(88, f + 8), Math.max(6, 92 - f - 14), 4, 2, 1]; })();
    const optHTML = Object.entries(p.opts || {}).map(([k, list]) => `<fieldset class="opt"><legend>${SPEC[k][0]}</legend><div class="seg">${list.map(([n, d], i) => `<label><input type="radio" name="qv-${k}" value="${esc(n)}"${i === 0 ? ' checked' : ''}><span>${esc(n)}${d ? ` +${d}` : ''}</span></label>`).join('')}</div></fieldset>`).join('');
    qvBody.innerHTML = `<div class="dlg-h"><span>Product // ${p.sku}</span><button class="ib" type="button" data-close aria-label="Close product">${icon('x')}</button></div>
    <div class="qv-grid"><div class="qv-media"><div class="qv-art"><div class="gridbg" aria-hidden="true"></div><div id="qvArt"></div><span class="qv-sku" id="qvSku"></span></div></div>
    <div class="qv-info"><p class="qv-brand"><span>${p.brand} // ${CAT[p.cat]}</span><span>★ ${p.rating.toFixed(1)} sample rating</span></p>
      <h2 id="qvTitle" tabindex="-1">${esc(p.name)}</h2><p class="qv-blurb">${esc(p.blurb)}</p>
      <div class="qv-price"><b id="qvPrice"></b>${p.was ? `<s>${omr(p.was)}</s>` : ''}<small>incl. VAT</small></div>
      ${p.drop ? `<p class="preorder">Pre-order: reserve now, it ships on drop day, ${fday(dropTarget(), true)}. Limit 2 per customer.</p>` : ''}
      <fieldset class="opt"><legend>Colour: <span id="qvCName">${esc(p.colours[0][0])}</span></legend><div class="swatches">${p.colours.map(([n, hx], i) => `<label class="swatch"><input type="radio" name="qv-c" value="${i}"${i === 0 ? ' checked' : ''}><span><i style="background:${hx}"></i>${esc(n)}</span></label>`).join('')}</div></fieldset>
      ${optHTML}
      <div class="stockline" id="qvStock" aria-live="polite"></div>
      <div class="eta" id="qvEta">${icon('truck')}<span></span></div>
      <fieldset class="opt"><legend>Protect it <span>(add-on)</span></legend><div class="addons">${ws.map((w, i) => `<label class="addon"><input type="radio" name="qv-w" value="${i}"${i === 0 ? ' checked' : ''}><span><span>${WNAME[i]}${i ? `<br><small>Repairs, swaps and battery cover from our desk</small>` : ''}</span><b>${i ? '+' + omr(w) : 'Included'}</b></span></label>`).join('')}</div></fieldset>
      <div class="buy"><div class="qty" role="group" aria-label="Quantity"><button type="button" data-q="-1" aria-label="Decrease quantity">${icon('minus')}</button><output id="qvQty" aria-live="polite" aria-label="Quantity">1</output><button type="button" data-q="1" aria-label="Increase quantity">${icon('plus')}</button></div>
        <button class="btn btn-or" type="button" id="qvAdd">Add to cart</button>
        <button class="btn wish-big" type="button" data-wish="${p.id}" aria-pressed="${st.wish.has(p.id)}" aria-label="Save ${esc(p.name)} to wishlist">${icon('heart')}</button></div>
    </div></div>
    <section class="qv-sec" aria-labelledby="qvSpecH"><h3 id="qvSpecH">Spec sheet</h3><div id="qvSpec"></div></section>
    <section class="qv-sec" aria-labelledby="qvRevH"><h3 id="qvRevH">Reviews <span class="sample">Sample text for the demo</span></h3>
      <div class="rev-top"><div class="rev-score"><b>${p.rating.toFixed(1)}</b><small>Sample rating, not real customers</small></div>
      <div class="rev-bars" role="img" aria-label="Illustrative rating spread">${dist.map((d, i) => `<div><span>${5 - i}★</span><i style="--w:${d}%"></i><span>${d}%</span></div>`).join('')}</div></div>
      <ul class="revs">${(REV[p.cat] || []).map(([who, s, t]) => `<li class="rev"><header><span>${who}</span><span class="st" aria-label="${s} out of 5">${'★'.repeat(s)}${'☆'.repeat(5 - s)}</span></header><p>${esc(t)}</p></li>`).join('')}</ul></section>`;
    updateQV();
  }
  function updateQV() {
    const p = qp, s = qs, stock = stockOf(p, s), e = eta(), max = p.drop ? 2 : Math.max(1, Math.min(5, stock));
    if (s.n > max) s.n = max;
    $('#qvArt').innerHTML = art(p, s.c);
    $('#qvCName').textContent = p.colours[s.c][0];
    $('#qvSku').textContent = `SPEC SHEET // ${p.sku}${Object.values(s.o).map(v => '-' + v.replace(/\s/g, '').slice(0, 4).toUpperCase()).join('')}`;
    $('#qvPrice').textContent = omr(unit(p, s) * s.n);
    const st_ = $('#qvStock');
    if (stock <= 0) st_.innerHTML = '<span class="dot out" aria-hidden="true"></span><span>Out of stock in this combination. Try another colour or option.</span>';
    else if (p.drop) st_.innerHTML = `<span class="dot low" aria-hidden="true"></span><span>${stock} of ${DROP_TOTAL} left for the drop</span>`;
    else if (stock < 5) st_.innerHTML = `<span class="dot low" aria-hidden="true"></span><span>Only ${stock} left at Al Khuwair</span>`;
    else st_.innerHTML = `<span class="dot" aria-hidden="true"></span><span>In stock · ${stock} units at Al Khuwair</span>`;
    $('#qvEta span').innerHTML = p.drop ? `Ships on drop day. Delivered in Muscat the next working day.` : (stock > 0 ? `Order within <b>${e.left}</b> for delivery <b>${fday(e.std)}</b> in Muscat, or same-day express <b>${fday(e.express)}</b>.` : `Back in stock in about 10 days. On a live site you could ask for a restock alert.`);
    $('#qvQty').textContent = s.n;
    $('[data-q="-1"]', qvBody).disabled = s.n <= 1; $('[data-q="1"]', qvBody).disabled = s.n >= max || stock <= 0;
    const add = $('#qvAdd');
    add.textContent = stock <= 0 ? 'Notify me (demo)' : p.drop ? `Reserve · ${omr(unit(p, s) * s.n)}` : `Add to cart · ${omr(unit(p, s) * s.n)}`;
    add.classList.toggle('btn-or', stock > 0); add.dataset.out = stock <= 0 ? '1' : '';
    const spec = Object.assign({}, p.spec); Object.entries(s.o).forEach(([k, v]) => { spec[k] = k === 'storage' ? v + ' SSD' : v; });
    spec.colour = p.colours[s.c][0];
    const ent = Object.entries(spec).filter(([k, v]) => v && v !== '—');
    const half = Math.ceil(ent.length / 2), row = ([k, v]) => `<tr><th scope="row">${k === 'colour' ? 'Colour' : SPEC[k][0]}</th><td>${esc(v)}</td></tr>`;
    $('#qvSpec').innerHTML = `<div class="spec-cols"><table class="spec-t"><tbody>${ent.slice(0, half).map(row).join('')}</tbody></table><table class="spec-t"><tbody>${ent.slice(half).map(row).join('')}</tbody></table></div>`;
  }
  qvBody.addEventListener('change', e => {
    const t = e.target; if (!t.name || !qs) return;
    if (t.name === 'qv-c') qs.c = +t.value;
    else if (t.name === 'qv-w') qs.w = +t.value;
    else if (t.name.startsWith('qv-')) qs.o[t.name.slice(3)] = t.value;
    updateQV();
  });
  qvBody.addEventListener('click', e => {
    const q = e.target.closest('[data-q]'); if (q) { qs.n += +q.dataset.q; updateQV(); return; }
    if (e.target.closest('#qvAdd')) {
      if ($('#qvAdd').dataset.out) { toast('On a live site you would get an SMS when it is back. Demo: nothing is sent.'); return; }
      addToCart(qp, Object.assign({}, qs, { o: Object.assign({}, qs.o) })); qv.close();
    }
  });

  /* ---------------- cart ---------------- */
  const lineKey = (id, s, b) => [id, s.c, JSON.stringify(s.o), s.w, b ? 'b' : ''].join('|');
  function addToCart(p, s, opt = {}) {
    const key = lineKey(p.id, s, opt.bundle);
    const u = opt.unit != null ? opt.unit : unit(p, s);
    const ex = st.cart.find(l => l.k === key);
    if (ex) ex.qty = Math.min(p.drop ? 2 : 9, ex.qty + (s.n || 1));
    else st.cart.push({ k: key, id: p.id, c: s.c, o: s.o, w: s.w, qty: s.n || 1, unit: u, b: !!opt.bundle });
    saveCart(); badges();
    if ($('#drawer').open) renderDrawer();
    if (!opt.quiet) toast(`${p.drop ? 'Reserved' : 'Added'} ${esc(p.name)}${(s.n || 1) > 1 ? ' ×' + s.n : ''}`, ['View cart', () => openDrawer('cart')]);
  }
  const PROMOS = { LAB10: '10% off gear', FREEDEL: 'Free standard delivery' };
  function totals(method = 'standard') {
    const sub = r3(st.cart.reduce((s, l) => s + l.unit * l.qty, 0));
    const disc = st.promo === 'LAB10' ? r3(sub * 0.1) : 0;
    const after = r3(sub - disc);
    let del = 0;
    if (method === 'express') del = 4; else if (method === 'collect') del = 0; else del = (after >= 50 || st.promo === 'FREEDEL' || !sub) ? 0 : 2.5;
    return { sub, disc, after, del, total: r3(after + del) };
  }
  const meta = l => { const p = byId(l.id); return [p.colours[l.c] && p.colours[l.c][0], ...Object.values(l.o || {}), l.w ? WNAME[l.w] : '', l.b ? 'Desk bundle price' : ''].filter(Boolean).join(' · '); };
  const drawer = $('#drawer'), drPanel = $('#drPanel'), drFoot = $('#drFoot');
  let drTab = 'cart';
  function openDrawer(tab = 'cart', opener) { drTab = tab; renderDrawer(); openDlg(drawer, opener); $(`#drt-${tab}`).focus(); }
  $$('.dr-tab').forEach(t => t.addEventListener('click', () => { drTab = t.id.slice(4); renderDrawer(); }));
  $('.dr-tabs').addEventListener('keydown', e => { if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return; e.preventDefault(); drTab = drTab === 'cart' ? 'wish' : 'cart'; renderDrawer(); $(`#drt-${drTab}`).focus(); });
  function renderDrawer() {
    const nC = st.cart.reduce((s, l) => s + l.qty, 0);
    $('#drt-cart').textContent = `Cart (${nC})`; $('#drt-wish').textContent = `Wishlist (${st.wish.size})`;
    $$('.dr-tab').forEach(t => { const on = t.id === 'drt-' + drTab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    drPanel.setAttribute('aria-labelledby', 'drt-' + drTab);
    $('#drTitle').textContent = drTab === 'cart' ? 'Your bag' : 'Saved for later';
    if (drTab === 'wish') {
      const ws = [...st.wish].map(byId).filter(Boolean);
      drPanel.innerHTML = ws.length ? `<ul class="lines">${ws.map(p => `<li class="line">${mini(p)}<div><h4>${esc(p.name)}</h4><p class="meta">${p.brand} · ${omr(p.price)}</p><div class="line-b"><button class="add" type="button" data-wmove="${p.id}">Move to cart</button><button class="rm" type="button" data-wish="${p.id}">Remove<span class="sr-only"> ${esc(p.name)}</span></button></div></div></li>`).join('')}</ul>`
        : `<div class="dr-empty"><b>Nothing saved</b><p>Tap the heart on any product to keep it here.</p><button class="btn btn-or" type="button" data-close>Browse the catalog</button></div>`;
      drFoot.hidden = true; return;
    }
    drFoot.hidden = st.cart.length === 0;
    if (!st.cart.length) { drPanel.innerHTML = `<div class="dr-empty"><b>Your bag is empty</b><p>Start with the drop, or build a desk bundle.</p><button class="btn btn-or" type="button" data-qv="k1">See Drop 07</button></div>`; return; }
    drPanel.innerHTML = `<ul class="lines">${st.cart.map((l, i) => { const p = byId(l.id); return `<li class="line">${mini(p, l.c)}<div><h4>${esc(p.name)}</h4><p class="meta">${esc(meta(l))}</p><div class="line-b"><div class="qty" role="group" aria-label="Quantity of ${esc(p.name)}"><button type="button" data-lq="${i}" data-d="-1" aria-label="Decrease quantity of ${esc(p.name)}">${icon('minus')}</button><output aria-live="polite">${l.qty}</output><button type="button" data-lq="${i}" data-d="1" aria-label="Increase quantity of ${esc(p.name)}"${l.qty >= (p.drop ? 2 : 9) ? ' disabled' : ''}>${icon('plus')}</button></div><span class="line-p">${omr(l.unit * l.qty)}</span></div><button class="rm" type="button" data-lrm="${i}">Remove<span class="sr-only"> ${esc(p.name)}</span></button></div></li>`; }).join('')}</ul>`;
    const t = totals(), need = r3(50 - t.after), segs = Math.min(20, Math.round(t.after / 50 * 20));
    drFoot.innerHTML = `<div class="free">${need > 0 && st.promo !== 'FREEDEL' ? `Add <b>${omr(need)}</b> for free delivery in Muscat` : '<b>Free standard delivery unlocked</b>'}<div class="bar" aria-hidden="true">${Array.from({ length: 20 }, (_, i) => `<i class="${i < segs ? 'on' : ''}"></i>`).join('')}</div></div>
      <form class="promo" id="promoF"><label for="promoIn" class="sr-only">Promo code</label><input id="promoIn" placeholder="Promo code" value="${st.promo || ''}" autocomplete="off" aria-describedby="promoMsg"><button class="btn btn-sm" type="submit">${st.promo ? 'Remove' : 'Apply'}</button></form>
      <p class="promo-msg${st.promo ? ' good' : ''}" id="promoMsg" aria-live="polite">${st.promo ? `${st.promo}: ${PROMOS[st.promo]} applied.` : 'Demo codes: LAB10 or FREEDEL'}</p>
      <div class="sum"><div><span>Subtotal</span><span>${omr(t.sub)}</span></div>${t.disc ? `<div class="neg"><span>LAB10 discount</span><span>−${omr(t.disc)}</span></div>` : ''}<div><span>Standard delivery</span><span>${t.del ? omr(t.del) : 'Free'}</span></div><div class="tot"><span>Total</span><span>${omr(t.total)}</span></div></div>
      <button class="btn btn-or btn-block" type="button" id="toCheckout">Checkout ${icon('arrow')}</button>`;
  }
  drawer.addEventListener('click', e => {
    const q = e.target.closest('[data-lq]');
    if (q) { const l = st.cart[+q.dataset.lq]; l.qty += +q.dataset.d; const idx = +q.dataset.lq; if (l.qty <= 0) st.cart.splice(idx, 1); saveCart(); badges(); renderDrawer(); const again = $(`[data-lq="${idx}"][data-d="${q.dataset.d}"]`, drawer); (again && !again.disabled ? again : $('#drt-cart')).focus(); return; }
    const r = e.target.closest('[data-lrm]');
    if (r) { const p = byId(st.cart[+r.dataset.lrm].id); st.cart.splice(+r.dataset.lrm, 1); saveCart(); badges(); renderDrawer(); toast(`Removed ${esc(p.name)}`); $('#drt-cart').focus(); return; }
    const m = e.target.closest('[data-wmove]');
    if (m) { const p = byId(m.dataset.wmove); addToCart(p, { c: 0, o: defOpts(p), w: 0, n: 1 }, { quiet: true }); st.wish.delete(p.id); syncWish(); renderDrawer(); toast(`Moved ${esc(p.name)} to your cart`); $('#drt-wish').focus(); return; }
    if (e.target.closest('#toCheckout')) { drawer.close(); openCheckout(); }
  });
  drawer.addEventListener('submit', e => {
    if (e.target.id !== 'promoF') return; e.preventDefault();
    if (st.promo) { st.promo = null; saveCart(); renderDrawer(); $('#promoMsg').textContent = 'Code removed.'; $('#promoIn').focus(); return; }
    const code = $('#promoIn').value.trim().toUpperCase();
    if (PROMOS[code]) { st.promo = code; saveCart(); renderDrawer(); $('#promoIn').focus(); }
    else { const m = $('#promoMsg'); m.className = 'promo-msg bad'; m.textContent = code ? `“${code}” is not a valid code. Try LAB10 or FREEDEL.` : 'Type a code first. Try LAB10.'; $('#promoIn').setAttribute('aria-invalid', 'true'); }
  });

  /* ---------------- desk builder ---------------- */
  const DESK = { monitor: ['d4', 'd1', 'd3'], keyboard: ['k3', 'k2', 'k4'], mouse: ['m4', 'm3', 'm1'], headset: ['h2', 'h1', 'h3'] };
  const DLAB = { monitor: 'Monitor', keyboard: 'Keyboard', mouse: 'Mouse', headset: 'Headset' };
  const TIERS = [0, 0, 0.05, 0.08, 0.12];
  const ds = { monitor: 'd1', keyboard: 'k4', mouse: 'm1', headset: 'h1', finish: 'oak' };
  const short = p => ({ monitor: p.spec.refresh, keyboard: p.spec.layout + ' ' + (p.opts && p.opts.switch ? p.opts.switch[0][0] : p.spec.switch), mouse: p.spec.weight, headset: p.spec.conn }[p.cat]);
  $('#pickers').innerHTML = Object.entries(DESK).map(([k, ids]) => `<fieldset class="pick"><legend>${DLAB[k]} <span id="pk-${k}-n"></span></legend><div class="pick-opts">
    <label class="po"><input type="radio" name="pk-${k}" value=""><span><b>None</b><span>Skip it</span><em>—</em></span></label>
    ${ids.map(id => { const p = byId(id); return `<label class="po"><input type="radio" name="pk-${k}" value="${id}"${ds[k] === id ? ' checked' : ''}><span><b>${esc(p.name)}</b><span>${esc(short(p))}</span><em>${omr(p.price)}</em></span></label>`; }).join('')}</div></fieldset>`).join('');
  function deskDraw() {
    const o = { finish: ds.finish };
    Object.keys(DESK).forEach(k => { if (ds[k]) o[k] = drawOpts(byId(ds[k])); });
    const names = Object.keys(DESK).map(k => ds[k] && byId(ds[k]).name).filter(Boolean);
    $('#deskArt').innerHTML = ISO.draw('desk', o, `Desk preview${names.length ? ' with ' + names.join(', ') : ', empty'}`, { pad: 2, hatch: 160 });
    const sa = $('#stageArt'); sa.classList.remove('pop'); void sa.offsetWidth; if (!RM.matches) sa.classList.add('pop');
  }
  function deskSum(announce) {
    const picks = Object.keys(DESK).filter(k => ds[k]).map(k => byId(ds[k]));
    const n = picks.length, rate = TIERS[n], sub = r3(picks.reduce((s, p) => s + p.price, 0)), save = r3(sub * rate), tot = r3(sub - save);
    $('#bMeter').innerHTML = [1, 2, 3, 4].map(i => `<div class="${i === n ? 'cur' : i < n ? 'on' : ''}"><b>${TIERS[i] ? '−' + Math.round(TIERS[i] * 100) + '%' : '0%'}</b>${i} item${i > 1 ? 's' : ''}</div>`).join('');
    $('#bLines').innerHTML = picks.map(p => `<li><span>${DLAB[p.cat]} · ${esc(p.name)}</span><span>${omr(p.price)}</span></li>`).join('') + (n ? '' : '<li><span>Pick at least one piece</span><span></span></li>') + (save ? `<li style="color:var(--ok);font-weight:700"><span>Bundle −${Math.round(rate * 100)}%</span><span>−${omr(save)}</span></li>` : '');
    $('#bTotal').textContent = omr(tot);
    $('#bSave').textContent = save ? `You save ${omr(save)}` : (n === 1 ? 'Add one more piece for 5% off' : '');
    $('#stageSpec').textContent = `${n} / 4 slots · bundle −${Math.round(rate * 100)}%`;
    Object.keys(DESK).forEach(k => { $(`#pk-${k}-n`).textContent = ds[k] ? '✓' : ''; });
    const b = $('#bAdd'); b.disabled = n === 0; b.textContent = n ? `Add ${n}-piece bundle · ${omr(tot)}` : 'Pick something first';
    if (announce) $('#bLive').textContent = `${n} pieces selected. Bundle total ${omr(tot)}${save ? `, saving ${omr(save)}` : ''}.`;
    return { picks, rate, save, tot };
  }
  $('#desk').addEventListener('change', e => {
    const t = e.target;
    if (t.name === 'finish') { ds.finish = t.value; deskDraw(); return; }
    if (t.name && t.name.startsWith('pk-')) { ds[t.name.slice(3)] = t.value; deskDraw(); deskSum(true); }
  });
  $('#bAdd').addEventListener('click', () => {
    const { picks, rate, save } = deskSum();
    if (!picks.length) return;
    picks.forEach(p => addToCart(p, { c: 0, o: defOpts(p), w: 0, n: 1 }, { bundle: true, unit: r3(p.price * (1 - rate)), quiet: true }));
    toast(`Desk bundle added: ${picks.length} pieces${save ? `, saving ${omr(save)}` : ''}`, ['View cart', () => openDrawer('cart')]);
  });
  deskDraw(); deskSum();

  /* ---------------- trade-in ---------------- */
  const TBASE = { laptop: [90, 140], monitor: [35, 60], keyboard: [12, 22], headset: [10, 20], console: [6, 12] };
  function trade() {
    const d = $('#tDev').value, age = +$('#tAge').value, cond = +($('input[name=tCond]:checked') || { value: 1 }).value;
    const f = [1, 0.7, 0.42][age] * [1.15, 1, 0.72, 0.3][cond];
    const [a, b] = TBASE[d].map(v => Math.max(1, Math.round(v * f)));
    $('#tOut').textContent = `OMR ${a} – ${b}`;
    return [a, b];
  }
  $('#tradeForm').addEventListener('change', trade);
  $('#tradeForm').addEventListener('submit', e => { e.preventDefault(); const [a, b] = trade(); $('#tMsg').innerHTML = `On a live site this would book a 10-minute trade-in check at Al Khuwair and text you a time. Expected credit: OMR ${a} – ${b}. <span class="demo-note">Demo: nothing is sent.</span>`; });
  trade();

  /* ---------------- store map + open now ---------------- */
  $('#map').innerHTML = `<svg viewBox="0 0 640 360" role="img" aria-label="Simplified map of Al Khuwair with the store marked, for illustration">
    <rect width="640" height="360" fill="#e6e3d8"/><rect width="640" height="62" fill="#2433ff"/><text x="20" y="38" fill="#fff" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="14" letter-spacing="2">SEA</text>
    <g fill="#d2cdbd" stroke="#0e0e10" stroke-width="2">${[[30, 100, 110, 70], [160, 100, 130, 70], [340, 100, 90, 70], [470, 100, 140, 70], [30, 220, 150, 110], [230, 220, 100, 50], [230, 290, 100, 50], [380, 220, 110, 110], [530, 220, 90, 110]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>
    <path d="M0 196H640" stroke="#0e0e10" stroke-width="22"/><path d="M0 196H640" stroke="#efede6" stroke-width="16"/><path d="M0 196H640" stroke="#0e0e10" stroke-width="2" stroke-dasharray="14 12"/>
    <path d="M200 62V360M450 62V360" stroke="#0e0e10" stroke-width="14"/><path d="M200 62V360M450 62V360" stroke="#efede6" stroke-width="9"/>
    <text x="520" y="181" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="12" fill="#0e0e10">HIGHWAY</text>
    <g transform="translate(380 220)"><rect x="-3" y="-3" width="116" height="116" fill="#0e0e10"/><rect width="110" height="110" fill="#ff5b14" stroke="#0e0e10" stroke-width="3"/><text x="55" y="50" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="20" fill="#0e0e10">THE</text><text x="55" y="74" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="20" fill="#0e0e10">LAB</text></g>
    <g transform="translate(590 300)"><circle r="22" fill="#efede6" stroke="#0e0e10" stroke-width="2.5"/><path d="M0-14L7 6 0 1-7 6z" fill="#0e0e10"/><text y="-28" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="11">N</text></g></svg>`;
  function openNow() {
    const n = mnow(), h = n.getUTCHours() + n.getUTCMinutes() / 60, fri = isFri(n), open = fri ? 14 : 10;
    const on = h >= open && h < 22, el = $('#openNow');
    el.classList.toggle('closed', !on);
    el.querySelector('span').textContent = on ? 'Open now · closes 22:00' : `Closed · opens ${h < open ? open : (n.getUTCDay() === 4 ? 14 : 10)}:00`;
  }
  openNow(); setInterval(openNow, 60e3);

  /* ---------------- drop alerts ---------------- */
  $('#alertForm').addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('#aContact'), v = inp.value.trim(), err = $('#aErr');
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), phone = /^(\+?968)?\s?[79]\d{3}\s?\d{4}$/.test(v.replace(/\s/g, ''));
    if (!email && !phone) { err.textContent = 'Enter an email like name@example.com or an Oman mobile like 9123 4567.'; inp.setAttribute('aria-invalid', 'true'); inp.focus(); return; }
    err.textContent = ''; inp.removeAttribute('aria-invalid');
    const ints = $$('input[name=aInt]:checked').map(i => i.value);
    $('#aOk').innerHTML = `<div class="ok-box" style="margin-top:6px"><b>Alerts on</b>On a live site, ${esc(v)} would get a ${email ? 'confirmation email' : 'confirmation SMS'} now, then one message 15 minutes before each ${ints.length ? esc(ints.join(', ').toLowerCase()) : 'gear'} drop.<br><span class="demo-note">Demo: nothing is sent.</span></div>`;
  });

  /* ---------------- checkout ---------------- */
  const co = $('#co'), coForm = $('#coForm');
  const AREAS = ['Al Khuwair', 'Qurum', 'Bawshar', 'Al Mouj', 'Ghubra', 'Azaiba', 'Seeb', 'Ruwi', 'Muttrah', 'Al Amerat'];
  const PAY = {
    cod: ['Cash on delivery', 'Pay the rider in cash when your order arrives.'],
    card: ['Card on delivery', 'The rider brings a card terminal. Tap or insert your card at the door.'],
    online: ['Pay by card (demo — no card details are asked)', 'On a live site you would be sent to a secure payment page. Nothing is asked here.'],
    inst: ['Pay in 3 instalments (demo)', 'Split the total into three monthly payments. Display only: no account, no credit check, no details collected.']
  };
  let step = 0;
  function openCheckout() {
    if (!st.cart.length) { openDrawer('cart'); return; }
    step = 0; buildCheckout(); openDlg(co, hCart); go(0);
  }
  function fld(id, label, input, cls = '') { return `<div class="fld ${cls}"><label for="${id}">${label}</label>${input}<p class="err" id="e-${id}"></p></div>`; }
  function buildCheckout() {
    const e = eta();
    coForm.innerHTML = `
    <section class="co-pane" data-step="0"><h2 tabindex="-1">Your details</h2><p class="sub">Used for delivery updates only. Demo: nothing is stored or sent.</p><div class="fgrid">
      ${fld('c-name', 'Full name', '<input type="text" id="c-name" autocomplete="name" aria-describedby="e-c-name">', 'full')}
      ${fld('c-phone', 'Mobile (Oman)', '<input type="tel" id="c-phone" autocomplete="tel" inputmode="tel" placeholder="9123 4567" aria-describedby="e-c-phone">')}
      ${fld('c-email', 'Email', '<input type="email" id="c-email" autocomplete="email" placeholder="you@example.com" aria-describedby="e-c-email">')}
    </div></section>
    <section class="co-pane" data-step="1" hidden><h2 tabindex="-1">Delivery</h2><p class="sub">Riders cover all of Muscat. Order before 14:00 for same-day express.</p>
      <fieldset class="radios"><legend class="sr-only">Delivery method</legend>
        <label class="rc"><input type="radio" name="del" value="standard" checked><span><span><b>Standard</b>Arrives ${fday(e.std, true)}</span><em id="stdFee"></em></span></label>
        <label class="rc"><input type="radio" name="del" value="express"><span><span><b>Express</b>${e.sameDayToday ? `Today by 22:00, order within ${e.left}` : `${fday(e.express, true)} by 22:00`}</span><em>${omr(4)}</em></span></label>
        <label class="rc"><input type="radio" name="del" value="collect"><span><span><b>Click &amp; collect</b>The Lab, Al Khuwair. Ready in 2 hours</span><em>Free</em></span></label>
      </fieldset>
      <div class="fgrid" id="addr" style="margin-top:18px">
        ${fld('c-area', 'Area', `<select id="c-area" aria-describedby="e-c-area"><option value="">Choose your area</option>${AREAS.map(a => `<option>${a}</option>`).join('')}</select>`)}
        ${fld('c-bld', 'Building or villa no.', '<input type="text" id="c-bld" autocomplete="address-line1" placeholder="Villa 12" aria-describedby="e-c-bld">')}
        ${fld('c-way', 'Way or street (optional)', '<input type="text" id="c-way" autocomplete="address-line2" placeholder="Way 3021">', 'full')}
        ${fld('c-note', 'Note for the rider (optional)', '<textarea id="c-note" placeholder="Gate code, landmark…"></textarea>', 'full')}
      </div></section>
    <section class="co-pane" data-step="2" hidden><h2 tabindex="-1">Payment</h2><p class="sub">No card numbers or payment details are collected in this demo.</p>
      <fieldset class="radios"><legend class="sr-only">Payment method</legend>
        ${Object.entries(PAY).map(([k, [t, d]], i) => `<label class="rc"><input type="radio" name="pay" value="${k}"${i === 0 ? ' checked' : ''}><span><span><b>${t}</b>${d}</span><em></em></span></label>`).join('')}
      </fieldset>
      <div id="planBox" aria-live="polite"></div></section>
    <section class="co-pane" data-step="3" hidden><h2 tabindex="-1">Review</h2><p class="sub">Check everything, then place the order.</p><div class="rv" id="rv"></div>
      <label class="chk" style="margin-top:16px"><input type="checkbox" id="c-agree" aria-describedby="e-c-agree"><span>I understand this is a demo and nothing will be sent</span></label><p class="err" id="e-c-agree"></p></section>
    <div class="co-nav"><button class="btn" type="button" id="coBack">Back to bag</button><button class="btn btn-or" type="submit" id="coNext">Continue</button></div>`;
    syncCo();
  }
  const delV = () => ($('input[name=del]:checked', coForm) || { value: 'standard' }).value;
  const payV = () => ($('input[name=pay]:checked', coForm) || { value: 'cod' }).value;
  function syncCo() {
    const m = delV(), t = totals(m);
    const addr = $('#addr'); if (addr) addr.hidden = m === 'collect';
    const sf = $('#stdFee'); if (sf) { const ts = totals('standard'); sf.textContent = ts.del ? omr(ts.del) : 'Free'; }
    const pb = $('#planBox');
    if (pb) {
      if (payV() === 'inst') { const a = r3(Math.floor(t.total / 3 * 1000) / 1000), last = r3(t.total - a * 2), d = mnow(); const dd = k => fday(new Date(d.getTime() + k * 30 * DAY)); pb.innerHTML = `<div class="plan" aria-label="Instalment plan, display only"><div><span>Today</span><span>${omr(a)}</span></div><div><span>${dd(1)}</span><span>${omr(a)}</span></div><div><span>${dd(2)}</span><span>${omr(last)}</span></div></div><p class="pay-note">Display only. A live site would hand over to an instalment provider's own page to sign up. Nothing is collected here.</p>`; }
      else if (payV() === 'online') pb.innerHTML = '<p class="pay-note">On a live site, Place order would open the payment gateway\'s secure page. This demo never asks for card details.</p>';
      else pb.innerHTML = '';
    }
    $('#coSide').innerHTML = `<ul class="lines">${st.cart.map(l => { const p = byId(l.id); return `<li class="line">${mini(p, l.c)}<div><h4>${esc(p.name)}${l.qty > 1 ? ' ×' + l.qty : ''}</h4><p class="meta" style="margin:2px 0 0">${esc(meta(l))}</p></div><span class="line-p">${omr(l.unit * l.qty)}</span></li>`; }).join('')}</ul>
      <div class="sum"><div><span>Subtotal</span><span>${omr(t.sub)}</span></div>${t.disc ? `<div class="neg"><span>LAB10 discount</span><span>−${omr(t.disc)}</span></div>` : ''}<div><span>${{ standard: 'Standard delivery', express: 'Express delivery', collect: 'Click & collect' }[m]}</span><span>${t.del ? omr(t.del) : 'Free'}</span></div>${st.promo === 'FREEDEL' ? '<div class="neg"><span>FREEDEL applied</span><span></span></div>' : ''}<div class="tot"><span>Total</span><span>${omr(t.total)}</span></div></div>`;
    $('#coSumTot').textContent = omr(t.total);
  }
  coForm.addEventListener('change', syncCo);
  coForm.addEventListener('input', e => { const t = e.target; if (t.getAttribute('aria-invalid') === 'true' && (t.type === 'checkbox' ? t.checked : t.value.trim())) setErr(t.id, ''); });
  coForm.addEventListener('change', e => { const t = e.target; if (t.getAttribute('aria-invalid') === 'true' && (t.type === 'checkbox' ? t.checked : t.value.trim())) setErr(t.id, ''); });
  function go(n) {
    step = n;
    $$('.co-pane', coForm).forEach(p => { p.hidden = +p.dataset.step !== n; });
    $$('#coSteps li').forEach((li, i) => { li.classList.toggle('done', i < n); if (i === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    $('#coBack').textContent = n === 0 ? 'Back to bag' : 'Back';
    $('#coNext').textContent = n === 3 ? 'Place order (demo)' : 'Continue';
    if (n === 3) review();
    co.scrollTop = 0;
    const h = $(`.co-pane[data-step="${n}"] h2`, coForm); if (h) h.focus({ preventScroll: true });
  }
  function setErr(id, msg) { const i = $('#' + id), e = $('#e-' + id); if (e) e.textContent = msg || ''; if (i) msg ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'); return !msg; }
  function valid(n) {
    const bad = [];
    if (n === 0) {
      const nm = $('#c-name').value.trim(), ph = $('#c-phone').value.replace(/[\s-]/g, ''), em = $('#c-email').value.trim();
      if (!setErr('c-name', nm.length < 2 ? 'Enter your full name.' : '')) bad.push('c-name');
      if (!setErr('c-phone', /^(\+?968)?[79]\d{7}$/.test(ph) ? '' : 'Enter an 8-digit Oman mobile starting with 7 or 9, like 9123 4567.')) bad.push('c-phone');
      if (!setErr('c-email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em) ? '' : 'Enter an email like name@example.com.')) bad.push('c-email');
    } else if (n === 1 && delV() !== 'collect') {
      if (!setErr('c-area', $('#c-area').value ? '' : 'Choose your area.')) bad.push('c-area');
      if (!setErr('c-bld', $('#c-bld').value.trim() ? '' : 'Enter a building or villa number.')) bad.push('c-bld');
    } else if (n === 3) {
      if (!setErr('c-agree', $('#c-agree').checked ? '' : 'Tick the box to confirm this is a demo order.')) bad.push('c-agree');
    }
    if (bad.length) $('#' + bad[0]).focus();
    return !bad.length;
  }
  function review() {
    const m = delV(), t = totals(m), v = id => esc($('#' + id).value.trim());
    const where = m === 'collect' ? 'Click & collect at The Lab, Al Khuwair' : `${v('c-bld')}${v('c-way') ? ', ' + v('c-way') : ''}, ${v('c-area')}, Muscat`;
    const e = eta();
    const when = m === 'collect' ? 'Ready in 2 hours' : m === 'express' ? `${fday(e.express, true)} by 22:00` : fday(e.std, true);
    $('#rv').innerHTML = `<section><header><span>Contact</span><button type="button" data-go="0">Edit<span class="sr-only"> contact</span></button></header><p>${v('c-name')}<br>${v('c-phone')} · ${v('c-email')}</p></section>
      <section><header><span>Delivery</span><button type="button" data-go="1">Edit<span class="sr-only"> delivery</span></button></header><p>${where}<br>${when} · ${t.del ? omr(t.del) : 'Free'}</p></section>
      <section><header><span>Payment</span><button type="button" data-go="2">Edit<span class="sr-only"> payment</span></button></header><p>${esc(PAY[payV()][0])}${payV() === 'inst' ? `<br>3 × about ${omr(t.total / 3)}` : ''}</p></section>
      <section><header><span>Total</span></header><p><b>${omr(t.total)}</b> for ${st.cart.reduce((s, l) => s + l.qty, 0)} item(s)</p></section>`;
  }
  coForm.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) { go(+g.dataset.go); return; }
    if (e.target.closest('#coBack')) { if (step === 0) { co.close(); openDrawer('cart'); } else go(step - 1); }
  });
  coForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!coForm.querySelector('.co-pane') || !valid(step)) return;
    if (step < 3) { go(step + 1); return; }
    place();
  });
  function place() {
    const m = delV(), p = payV(), t = totals(m), no = 'CL-' + (10000 + Math.floor(Math.random() * 89999));
    const name = esc($('#c-name').value.trim().split(' ')[0]), email = esc($('#c-email').value.trim()), phone = esc($('#c-phone').value.trim());
    const e = eta();
    const payLine = { cod: 'tell the rider to collect ' + omr(t.total) + ' in cash', card: 'send a rider with a card terminal for ' + omr(t.total), online: 'open the payment gateway\'s secure page to take ' + omr(t.total), inst: 'hand you over to the instalment provider to set up 3 payments of about ' + omr(t.total / 3) }[p];
    $$('#coSteps li').forEach(li => { li.classList.add('done'); li.removeAttribute('aria-current'); });
    coForm.innerHTML = `<div class="done-pane"><span class="big" aria-hidden="true">Order <span>locked in</span></span><h2 class="sr-only" tabindex="-1" id="doneH">Order placed (demo)</h2>
      <p class="done-no">${no}</p>
      <p class="mono" style="font-size:15px;line-height:1.6">Thanks, ${name}. ${m === 'collect' ? 'Your order would be ready at The Lab, Al Khuwair in about 2 hours.' : `Your order would arrive ${m === 'express' ? fday(e.express, true) + ' by 22:00' : fday(e.std, true)}.`} Total ${omr(t.total)}.</p>
      <h3 class="mono" style="margin-top:20px;font-size:13px;letter-spacing:.1em;text-transform:uppercase">What a live site would do now</h3>
      <ul class="done-list"><li>Email a receipt to ${email} and send an SMS to ${phone}</li><li>${payLine[0].toUpperCase() + payLine.slice(1)}</li><li>Reserve the stock and print a bench-test sheet for every device</li><li>${m === 'collect' ? 'Text you when it is packed and waiting at the counter' : 'Book a rider and share live tracking on the day'}</li></ul>
      <p class="demo-note" style="font-size:14px;padding:8px 12px">Demo: nothing is sent and no payment is taken.</p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px"><button class="btn btn-or" type="button" data-close>Back to the shop</button></div></div>`;
    st.cart = []; st.promo = null; saveCart(); badges();
    $('#doneH').focus({ preventScroll: true });
  }

  /* ---------------- boot ---------------- */
  setCat('all'); syncWish(); syncCmp(); badges();
})();

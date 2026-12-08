/* Wadi Trails demo: tours, route map, itinerary, trip builder, packing list, quotes.
   Everything runs in the page. Nothing is sent anywhere. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ------------------------------------------------------------------ data */
  const TYPES = { wadi: 'Wadi', mountain: 'Mountain', desert: 'Desert', coast: 'Coast' };
  const DIFFS = { 1: 'Easy', 2: 'Moderate', 3: 'Challenging' };
  const DURS = { half: 'Half day', full: 'Full day', over: 'Overnight+' };
  const tours = [
    { id: 'emerald', name: 'Emerald Pools', type: 'wadi', diff: 2, dur: 'full', durLabel: 'Full day · 9 h', nights: 0, price: 38,
      blurb: 'Wade in through palm groves, then swim a chain of turquoise pools to a cave with a waterfall inside.',
      km: 290, drive: '3 h', route: ['muscat', 'sinkhole', 'shab'], ages: '10+', group: '2–12',
      incl: ['Hotel pick-up in Muscat', 'Boat crossing and entry', 'Picnic lunch and cold water', 'Life jackets and dry bags'] },
    { id: 'snake', name: 'Snake Canyon Scramble', type: 'wadi', diff: 3, dur: 'full', durLabel: 'Full day · 10 h', nights: 0, price: 55,
      blurb: 'Jump, slide and swim a narrow slot canyon in the western Hajar. Helmet, harness and a guide in front.',
      km: 330, drive: '3 h 40', route: ['muscat', 'nakhal', 'baniawf', 'bilad'], ages: '14+', group: '2–8',
      incl: ['4x4 over the mountain pass', 'Helmet, harness and wetsuit', 'Lunch in a mountain village', 'Canyon guide and back-up guide'] },
    { id: 'traverse', name: 'Hajar Traverse', type: 'mountain', diff: 3, dur: 'over', durLabel: '3 days · 2 nights', nights: 2, price: 260,
      blurb: 'Walk the canyon rim, sleep in a village guesthouse and on the high plateau, then descend through rose terraces.',
      km: 480, drive: '5 h', route: ['muscat', 'nizwa', 'shams', 'akhdar', 'muscat2'], ages: '16+', group: '2–10',
      incl: ['All meals on the trail', 'Guesthouse night and camp night', 'Bag transfer between nights', 'Mountain guide and support driver'] },
    { id: 'dunes', name: 'Dune Night', type: 'desert', diff: 1, dur: 'over', durLabel: '2 days · 1 night', nights: 1, price: 120,
      blurb: 'Drive into the sands at golden hour, eat by the fire, sleep under a sky full of stars, ride the dunes at sunrise.',
      km: 420, drive: '3 h 30', route: ['muscat', 'ibra', 'sands'], ages: 'All ages', group: '2–12',
      incl: ['4x4 dune drive', 'Dinner, breakfast and coffee', 'Tent, mattress and bedding', 'Sandboards and stargazing guide'] },
    { id: 'turtles', name: 'Turtle Coast', type: 'coast', diff: 1, dur: 'over', durLabel: '2 days · 1 night', nights: 1, price: 95,
      blurb: 'Follow the coast road past sinkholes and fishing towns to a beach where green turtles come ashore to nest.',
      km: 540, drive: '5 h', route: ['muscat', 'sinkhole', 'shab', 'sur', 'jinz'], ages: '6+', group: '2–12',
      incl: ['Night turtle walk with a ranger', 'Eco-lodge room', 'Lunch in Sur and breakfast', 'Wadi swim on the way home'] },
    { id: 'kayak', name: 'Cove Kayak', type: 'coast', diff: 1, dur: 'half', durLabel: 'Half day · 4 h', nights: 0, price: 28,
      blurb: 'Paddle the sheltered coves south of Muscat, snorkel over coral gardens and land on a beach with no road to it.',
      km: 14, drive: '20 min', route: ['marina', 'coves'], sea: true, ages: '8+', group: '2–10',
      incl: ['Sit-on-top kayak and paddle', 'Snorkel, mask and fins', 'Coffee, dates and fruit', 'Waterproof phone pouch'] },
  ];
  const byId = Object.fromEntries(tours.map((t) => [t.id, t]));

  const itineraries = {
    emerald: [['Into the green', [
      ['06:30', 'Pick-up in Muscat', 'Your guide collects you from your hotel or home with cold water and a plan for the day.'],
      ['08:15', 'Sinkhole swim', 'A first dip in a limestone sinkhole by the coast road, the water bright turquoise even in shade.'],
      ['09:00', 'Boat across, walk in', 'A short boat crossing at the wadi mouth, then 45 minutes on foot between palms and boulders.'],
      ['10:30', 'Swim the pools', 'Pool to pool through a narrowing canyon, ending at a cave with a waterfall inside.'],
      ['13:00', 'Lunch in the shade', 'Picnic under the palms: grilled chicken, flatbread, salads, dates and fresh fruit.'],
      ['16:00', 'Back in Muscat', 'Drop-off with your photos already in your phone.'],
    ]]],
    snake: [['The slot canyon', [
      ['06:00', 'Early pick-up', 'Coffee in the car while the light comes up over the mountains.'],
      ['08:30', 'Over the pass', 'A 4x4 track climbs and drops into the wadi, with a stop at the viewpoint.'],
      ['09:30', 'Kit and briefing', 'Helmets, harnesses and wetsuits on, and a walk through the signals your guide uses.'],
      ['10:00', 'Into the canyon', 'Jumps of two to six metres, all of them optional, plus slides, swims and one short abseil.'],
      ['13:30', 'Village lunch', 'Rice, curry and sweet tea in a mountain village at the canyon exit.'],
      ['16:30', 'Return to Muscat', 'The long way round, with a stop for juice.'],
    ]]],
    traverse: [
      ['The canyon rim', [
        ['06:00', 'Pick-up and drive inland', 'Breakfast stop in a market town at the foot of the mountains.'],
        ['10:00', 'Up to the rim', 'A 4x4 climb to over 1,900 metres, then on foot to the edge of the canyon.'],
        ['12:30', 'Balcony walk', 'A narrow path along the cliff to an abandoned village under the overhang.'],
        ['19:00', 'Guesthouse dinner', 'A family-run guesthouse, a hot shower and a long meal.'],
      ]],
      ['The high plateau', [
        ['05:45', 'Sunrise on the edge', 'Coffee at the rim as the canyon fills with light.'],
        ['07:30', 'Across the top', 'Six hours over the plateau between juniper trees and old shepherd paths.'],
        ['16:00', 'Camp on the plateau', 'Tents up before sunset. Your bags arrive by vehicle.'],
        ['21:00', 'Night sky', 'At this height the Milky Way is bright enough to cast a shadow.'],
      ]],
      ['Rose terraces', [
        ['06:30', 'The descent', 'Down through terraced villages and pomegranate groves.'],
        ['11:00', 'Falaj and roses', 'Follow the old water channels through the rose terraces.'],
        ['16:00', 'Home', 'Back in Muscat by late afternoon, legs tired, phone full.'],
      ]],
    ],
    dunes: [
      ['Into the sands', [
        ['13:00', 'Pick-up in Muscat', 'Lunch stop on the way, then the road turns to sand.'],
        ['15:30', 'Tyres down', 'We let the tyres down and switch to dune driving. Hold on.'],
        ['17:15', 'Sunset on the high dune', 'Climb the tallest ridge for the colour change. Sandboards ready.'],
        ['19:30', 'Fire and dinner', 'Grilled dinner at camp, cardamom coffee and a fire.'],
        ['21:30', 'Stargazing', 'Your guide points out the constellations used to cross the desert.'],
      ]],
      ['Sunrise and home', [
        ['05:50', 'Sunrise walk', 'The dunes are cool and silent. Best light of the trip.'],
        ['08:00', 'Breakfast at camp', 'Eggs, flatbread, honey and fruit.'],
        ['10:30', 'Wadi swim', 'A stop at a palm-lined wadi to wash off the sand.'],
        ['14:00', 'Back in Muscat', ''],
      ]],
    ],
    turtles: [
      ['The coast road', [
        ['08:00', 'Pick-up in Muscat', 'South along the coast, mountains on one side and sea on the other.'],
        ['10:00', 'Sinkhole and wadi', 'A swim in the sinkhole and a short walk into a wadi.'],
        ['12:30', 'Lunch in Sur', 'Fresh fish by the harbour and a look at the boat builders.'],
        ['15:00', 'Check in', 'Rest at the eco-lodge before the night walk.'],
        ['21:00', 'Turtle walk', 'A ranger leads a small group onto the beach. Red light only, no flash.'],
      ]],
      ['Dawn hatchlings', [
        ['04:30', 'Dawn beach', 'In season, hatchlings make their run to the sea at first light.'],
        ['08:00', 'Breakfast', ''],
        ['11:00', 'Coast drive home', 'One last swim stop at a wadi on the way.'],
        ['15:00', 'Back in Muscat', ''],
      ]],
    ],
    kayak: [['Coves and coral', [
      ['07:00', 'Meet at the marina', 'Kit check and a safety briefing on the water.'],
      ['07:30', 'Paddle out', 'Hug the cliffs south, past fishing boats and sea caves.'],
      ['08:30', 'Snorkel the reef', 'Clear water over coral gardens. Turtles are common here.'],
      ['09:30', 'Beach stop', 'An empty cove with no road to it. Coffee, dates and fruit.'],
      ['11:00', 'Back at the marina', ''],
    ]]],
  };

  const places = {
    muscat: [300, 128, 'Muscat', 'l'], muscat2: [300, 128, 'Muscat', 'l'], marina: [312, 124, 'Marina', 'l'], coves: [372, 158, 'Coves', 'r'],
    sinkhole: [438, 214, 'Sinkhole', 'b'], shab: [494, 252, 'Wadi pools', 'r'], sur: [604, 318, 'Sur', 'r'], jinz: [688, 386, 'Turtle beach', 'l'],
    nakhal: [214, 150, 'Nakhal', 'b'], baniawf: [160, 196, 'Canyon', 'l'], bilad: [128, 232, 'Mountain village', 'b'],
    nizwa: [240, 296, 'Nizwa', 'b'], shams: [132, 262, 'Canyon rim', 'l'], akhdar: [212, 236, 'High plateau', 't'],
    ibra: [400, 330, 'Ibra', 'l'], sands: [520, 452, 'Desert camp', 'b'],
  };

  const packs = {
    wadi: [['Swimwear and a quick-dry layer', 'Modest cover-up for villages'], ['Water shoes with grip', 'Rocks are slippery, flip-flops are not enough'], ['Reef-safe sunscreen', ''], ['2 litres of water', 'We carry more in the vehicle'], ['Waterproof phone pouch', 'Or use our dry bags'], ['Towel', ''], ['Snacks for the walk', '']],
    mountain: [['Broken-in walking boots', ''], ['3 litres of water', 'Plus electrolytes'], ['Warm layer', 'Nights on the plateau drop to 8°C in winter'], ['Sun hat and sunglasses', ''], ['Head torch', 'With spare batteries'], ['Blister kit', ''], ['Small day pack', 'Your main bag travels by vehicle']],
    desert: [['Loose long sleeves', 'Sun by day, cool by night'], ['Scarf or buff', 'For wind and sand'], ['Warm jacket', 'Desert nights get cold'], ['Sunglasses', ''], ['Closed shoes or sandals', 'Sand is hot by noon'], ['Power bank', 'Camp has limited power'], ['Lip balm and moisturiser', '']],
    coast: [['Swimwear', ''], ['Rash vest', 'Sun protection on the water'], ['Reef-safe sunscreen', ''], ['Hat with a strap', ''], ['Dark clothes for the night walk', 'No white, no flash'], ['Light jacket', 'Beach nights can be breezy'], ['Water bottle', '']],
  };

  const addons = [
    { id: 'gear', name: 'Camping gear kit', note: 'Sleeping bag, mat and head torch', price: 12, per: 'person', inclOvernight: true },
    { id: 'photo', name: 'Trip photographer', note: 'Edited photos within 48 hours', price: 65, per: 'trip' },
    { id: 'snorkel', name: 'Snorkel and dry bag set', note: 'Yours to keep', price: 6, per: 'person' },
    { id: 'pickup', name: 'Pick-up anywhere in Muscat', note: 'Instead of the Al Qurum meeting point', price: 10, per: 'trip' },
    { id: 'private', name: 'Private vehicle and guide', note: 'Just your group, your pace', price: 90, per: 'trip' },
  ];

  const quotes = [
    ['The cave at the end of the pools. Nothing I write here does it justice. Our guide timed it so we had it to ourselves.', 'Mariam K.', 'Muscat', 'Emerald Pools', '#a5461b'],
    ['I was scared of the six-metre jump and did it twice. Patient guide, perfect kit, and the best rice I had all year.', 'Daniel R.', 'Visiting from Lisbon', 'Snake Canyon', '#0d6b65'],
    ['We watched a turtle dig her nest under red light, then hatchlings at dawn. My kids have not stopped talking about it.', 'Huda A.', 'Seeb', 'Turtle Coast', '#6a5440'],
    ['Three days, two very different nights, zero logistics on our side. The plateau camp was something else.', 'Priya S.', 'Visiting from Pune', 'Hajar Traverse', '#8f3d1d'],
    ['Booked for a team day. Twelve of us on the dunes at sunset, a long dinner by the fire. Easiest offsite I have planned.', 'Khalid M.', 'Al Khuwair', 'Dune Night', '#1c140e'],
    ['Two hours on the water and it felt like a different country. Saw three turtles while snorkelling.', 'Sophie L.', 'Visiting from Lyon', 'Cove Kayak', '#0d6b65'],
  ];

  /* ------------------------------------------------------------------ header + menu */
  const top = $('[data-top]'), burger = $('.burger'), nav = $('#menu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open); document.documentElement.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a') && nav.classList.contains('is-open')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  matchMedia('(min-width: 1061px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
  nav.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !nav.classList.contains('is-open')) return;
    const links = $$('a', nav), first = links[0], last = links.at(-1);
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); burger.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); burger.focus(); }
  });
  const hero = $('[data-hero]');
  new IntersectionObserver(([e]) => top.classList.toggle('is-solid', !e.isIntersecting), { rootMargin: '-90px 0px 0px 0px' }).observe($('.hero-in'));

  /* ------------------------------------------------------------------ hero: 3D or SVG parallax */
  const fallbackLayers = $$('.hero-fallback g[data-depth]');
  let px = 0, py = 0, parallaxOn = !reduce.matches, raf = 0;
  const paint = () => {
    raf = 0;
    if (hero.classList.contains('is-3d')) return;
    const sy = Math.min(scrollY, 900);
    fallbackLayers.forEach((g) => { const d = +g.dataset.depth; g.style.transform = `translate3d(${(px * d * 26).toFixed(1)}px,${(sy * d * 0.18 + py * d * 10).toFixed(1)}px,0)`; });
  };
  const queue = () => { if (parallaxOn && !raf) raf = requestAnimationFrame(paint); };
  hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * 2 - 1; py = (e.clientY - r.top) / r.height * 2 - 1; queue(); }, { passive: true });
  addEventListener('scroll', queue, { passive: true });
  reduce.addEventListener('change', () => { parallaxOn = !reduce.matches; if (!parallaxOn) fallbackLayers.forEach((g) => (g.style.transform = '')); });

  const canvas = $('[data-hero-canvas]');
  const glOK = (() => { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (_) { return false; } })();
  if (glOK) {
    import('/templates/wadi-trails/demo/hero.js').then((m) => m.startHero({ canvas, hero, reduce, onReady: () => hero.classList.add('is-3d'), onFail: () => hero.classList.remove('is-3d') }))
      .catch(() => hero.classList.remove('is-3d'));
  }

  /* ------------------------------------------------------------------ band */
  const bandWords = ['Wadi pools', 'Canyon rims', 'Golden dunes', 'Turtle beaches', 'Sea caves', 'Mountain villages', 'Night skies'];
  const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6Z" fill="#1c140e"/></svg>';
  const half = bandWords.map((w) => `<span>${w}${star}</span>`).join('');
  $('[data-band]').innerHTML = half + half;

  /* ------------------------------------------------------------------ tour art */
  function art(id) {
    const S = (body, sky) => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sk-${id}" x1="0" y1="0" x2="0" y2="1">${sky.map((c, i) => `<stop offset="${i / (sky.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="400" height="250" fill="url(#sk-${id})"/>${body}</svg>`;
    switch (id) {
      case 'emerald': return S(`<circle cx="300" cy="70" r="26" fill="#fff3d0" opacity=".9"/><path d="M0 250V40l60 30 40 60 30 50 30 70Z" fill="#b5653b"/><path d="M0 40l60 30-30 40Zm100 90 30 50-40-20Z" fill="#d08a4a"/><path d="M400 250V30l-50 40-40 60-30 60-20 60Z" fill="#9b4f2c"/><path d="m400 30-50 40 20 30Zm-90 100-30 60 40-30Z" fill="#c07650"/><path d="M150 250c20-40 50-62 110-62 40 0 50 30 60 62Z" fill="#2fc1b4"/><path d="M190 222h40M250 210h30M220 240h50" stroke="#c9fff8" stroke-width="3" stroke-linecap="round"/><path d="M120 250c2-30 6-56 2-80" stroke="#3a2a1d" stroke-width="4" fill="none"/><path d="M122 170c-18-6-30 0-40 12 18-4 28-6 40-12Zm0 0c10-12 26-14 40-8-16 0-26 4-40 8Zm0 0c-6-16-18-20-32-20 14 6 22 12 32 20Z" fill="#3f6b2a"/>`, ['#f6c98d', '#f1dcb4']);
      case 'snake': return S(`<path d="M0 0h140l-20 60 10 70-30 120H0Z" fill="#7a3f2a"/><path d="M140 0l-20 60 10 70-40-60Z" fill="#94502f"/><path d="M400 0H250l30 70-20 60 40 120h100Z" fill="#6e3b22"/><path d="m250 0 30 70-50-30Z" fill="#9b5634"/><path d="M100 250c30-50 60-80 100-90s60 30 100 90Z" fill="#1fa79b"/><path d="M160 210h60M190 232h70" stroke="#b5fff6" stroke-width="3" stroke-linecap="round"/><g transform="translate(186 108)"><circle cx="8" cy="0" r="7" fill="#e07a3c"/><path d="M8 8v22M8 14l-12 10M8 14l14-6M8 30l-8 16M8 30l10 14" stroke="#1c140e" stroke-width="4" stroke-linecap="round" fill="none"/></g>`, ['#ffd9a3', '#f2b77d']);
      case 'traverse': return S(`<circle cx="110" cy="80" r="30" fill="#fff0c4"/><path d="M0 180l70-70 50 40 70-90 60 60 50-40 100 90v80H0Z" fill="#c98a6c"/><path d="m190 60 60 60-40-10Zm-120 50 50 40-60-10Z" fill="#dca184"/><path d="M0 250V200l90-50 60 40 80-60 70 50 100-30v100Z" fill="#7a3f2a"/><path d="m230 130 70 50-80-10Zm-140 20 60 40-70-10Z" fill="#94502f"/><path d="M40 230c40-10 80-30 120-26s70 18 110 10 80-34 130-40" stroke="#fff3df" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" fill="none"/>`, ['#8fb7c4', '#f2d2a8']);
      case 'dunes': return S(`<g fill="#fff6dc"><circle cx="40" cy="30" r="1.6"/><circle cx="90" cy="60" r="1.2"/><circle cx="150" cy="24" r="1.8"/><circle cx="210" cy="50" r="1.2"/><circle cx="260" cy="20" r="1.4"/><circle cx="330" cy="44" r="1.8"/><circle cx="370" cy="70" r="1.2"/><circle cx="120" cy="100" r="1"/><circle cx="300" cy="96" r="1"/></g><circle cx="320" cy="60" r="14" fill="#fff1cf"/><path d="M0 190c60-40 120-60 190-40s120 40 210 10v90H0Z" fill="#a85d42"/><path d="M0 220c80-30 170-40 250-20s110 10 150 0v50H0Z" fill="#7a3f2a"/><path d="M190 150c40 6 70 20 100 26" stroke="#d08a4a" stroke-width="3" fill="none"/><path d="m150 196 26-30 26 30Z" fill="#e07a3c"/><path d="m176 166 8 30h-16Z" fill="#ffd38a"/><circle cx="214" cy="196" r="6" fill="#ffb347"/>`, ['#141a33', '#3b2b4a', '#8a4a50']);
      case 'turtles': return S(`<circle cx="300" cy="70" r="22" fill="#f4f0e0"/><path d="M0 150h400v100H0Z" fill="#14535a"/><path d="M40 170h60M200 162h90M120 186h70M290 182h60" stroke="#7fe6db" stroke-width="2.5" stroke-linecap="round" opacity=".6"/><path d="M0 210c80-14 160-18 240-12s120 6 160 0v52H0Z" fill="#d9c39a"/><g transform="translate(176 206)"><ellipse cx="0" cy="0" rx="28" ry="15" fill="#3c5a3a"/><path d="M-16-4h32M-8-12v16M8-12v16" stroke="#2a4128" stroke-width="2"/><ellipse cx="34" cy="-2" rx="8" ry="6" fill="#4d6e49"/><path d="m-18 10-14 10M18 10l12 10M-18-10l-14-8M18-10l14-8" stroke="#4d6e49" stroke-width="7" stroke-linecap="round"/></g><path d="M270 230c10-3 20-3 30 0M300 236c8-2 14-2 20 0" stroke="#b89c70" stroke-width="2" fill="none"/>`, ['#0e1f33', '#244a5c']);
      case 'kayak': return S(`<path d="M0 0h400v250H0Z" fill="#2fc1b4"/><path d="M0 0h400v70c-60 20-120 10-180 30S90 90 0 120Z" fill="#9b5634"/><path d="M0 0h200l-60 50-80 20L0 90Z" fill="#b5653b"/><path d="M40 160h50M250 120h80M150 200h70M300 210h60" stroke="#c9fff8" stroke-width="3" stroke-linecap="round" opacity=".7"/><g transform="translate(210 160) rotate(-18)"><ellipse cx="0" cy="0" rx="62" ry="12" fill="#e07a3c"/><ellipse cx="0" cy="-2" rx="16" ry="7" fill="#1c140e"/><path d="M-40 -26 40 24" stroke="#1c140e" stroke-width="4" stroke-linecap="round"/><path d="m-46-30 10 2 0 8Zm92 58-10-2v-8Z" fill="#fff3df"/><circle cx="0" cy="-14" r="7" fill="#fff3df"/></g><path d="M70 90c10 20 30 30 60 30" stroke="#e6fffb" stroke-width="2" opacity=".5" fill="none"/>`, ['#2fc1b4', '#2fc1b4']);
    }
    return '';
  }

  /* ------------------------------------------------------------------ shared selection */
  let current = 'emerald';
  const listeners = [];
  const select = (id, from) => { if (!byId[id]) return; current = id; listeners.forEach((fn) => fn(id, from)); };
  const onSelect = (fn) => listeners.push(fn);

  /* ------------------------------------------------------------------ tours + filters */
  const diffBars = (d) => `<span class="diff" aria-hidden="true">${[1, 2, 3].map((n) => `<i class="${n <= d ? 'on' : ''}"></i>`).join('')}</span>`;
  $('[data-tours]').innerHTML = tours.map((t) => `<article class="tour" data-id="${t.id}" data-type="${t.type}" data-diff="${t.diff}" data-dur="${t.dur}" aria-labelledby="t-${t.id}">
      <div class="tour-art">${art(t.id)}<span class="tour-tag">${TYPES[t.type]}</span></div>
      <div class="tour-body">
        <h3 id="t-${t.id}">${t.name}</h3>
        <p>${t.blurb}</p>
        <dl class="facts"><div><dt>Effort</dt><dd>${diffBars(t.diff)}${DIFFS[t.diff]}</dd></div><div><dt>Time</dt><dd>${t.durLabel.split(' · ')[0]}</dd></div><div><dt>Ages</dt><dd>${t.ages}</dd></div></dl>
        <div class="tour-foot">
          <p class="price"><small>From, per person</small>OMR ${t.price}</p>
          <div class="tour-acts">
            <button type="button" class="route" data-route="${t.id}" aria-label="See the route for ${t.name}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-pin"/></svg>Route</button>
            <button type="button" class="book" data-book="${t.id}" aria-label="Book ${t.name}">Book</button>
          </div>
        </div>
      </div>
    </article>`).join('') + '<div class="none" data-none hidden><p>No trip matches all three filters.</p><button type="button" data-reset>Clear the filters</button></div>';

  const filt = { type: 'all', diff: 'all', dur: 'all' };
  const groups = { type: [['all', 'All'], ...Object.entries(TYPES)], diff: [['all', 'Any'], ...Object.entries(DIFFS)], dur: [['all', 'Any'], ...Object.entries(DURS)] };
  Object.entries(groups).forEach(([key, opts]) => {
    $(`[data-filter="${key}"]`).innerHTML = opts.map(([v, l]) => `<button type="button" data-f="${key}" data-v="${v}" aria-pressed="${v === 'all'}">${l}</button>`).join('');
  });
  function applyFilters(animate = true) {
    let n = 0;
    $$('.tour').forEach((card) => {
      const ok = (filt.type === 'all' || card.dataset.type === filt.type) && (filt.diff === 'all' || card.dataset.diff === filt.diff) && (filt.dur === 'all' || card.dataset.dur === filt.dur);
      const was = !card.hidden; card.hidden = !ok;
      if (ok) { n++; if (animate && !was) { card.classList.remove('is-in'); void card.offsetWidth; card.classList.add('is-in'); } }
    });
    $('[data-none]').hidden = n > 0;
    $('[data-count]').textContent = `Showing ${n} of ${tours.length} trips`;
  }
  $('.filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filt[b.dataset.f] = b.dataset.v;
    $$(`[data-f="${b.dataset.f}"]`).forEach((x) => x.setAttribute('aria-pressed', x === b));
    applyFilters();
  });
  $('[data-reset]').addEventListener('click', () => { Object.keys(filt).forEach((k) => (filt[k] = 'all')); $$('[data-f]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === 'all')); applyFilters(); $('[data-f]').focus(); });
  applyFilters(false);
  const goTo = (sel, focusEl) => { $(sel).scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }); if (focusEl) setTimeout(() => focusEl.focus({ preventScroll: true }), reduce.matches ? 0 : 650); };
  $('[data-tours]').addEventListener('click', (e) => {
    const r = e.target.closest('[data-route]'), b = e.target.closest('[data-book]');
    if (r) { select(r.dataset.route, 'card'); goTo('#map', $(`[data-pick="${r.dataset.route}"]`)); }
    if (b) { select(b.dataset.book, 'card'); goTo('#build', $(`#bo-${b.dataset.book}`)); }
  });

  /* ------------------------------------------------------------------ route map */
  const NS = 'http://www.w3.org/2000/svg';
  const map = $('[data-map]');
  const coast = [[-20, 46], [80, 68], [160, 90], [230, 110], [300, 134], [360, 166], [420, 200], [470, 228], [520, 258], [570, 288], [606, 306], [650, 330], [690, 348], [716, 364], [710, 386], [690, 410], [662, 446], [632, 494], [604, 540], [592, 580]];
  const smooth = (pts, closed) => {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
    }
    return closed ? d + closed : d;
  };
  const coastD = smooth(coast);
  // mountains: low-poly triangles along the Hajar arc
  let rnd = 7; const rand = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
  let peaks = '';
  for (let i = 0; i < 46; i++) {
    const t = i / 45, x = 40 + t * 430 + (rand() - .5) * 30, y = 230 - Math.sin(t * Math.PI) * 50 + t * 70 + (rand() - .5) * 46;
    const s = 12 + rand() * 16 * (1 - Math.abs(t - .3));
    peaks += `<path d="M${(x - s).toFixed(0)} ${(y + s * .5).toFixed(0)}L${x.toFixed(0)} ${(y - s).toFixed(0)}L${(x + s * .25).toFixed(0)} ${(y + s * .5).toFixed(0)}Z" fill="#c3875e"/><path d="M${x.toFixed(0)} ${(y - s).toFixed(0)}L${(x + s).toFixed(0)} ${(y + s * .5).toFixed(0)}L${(x + s * .25).toFixed(0)} ${(y + s * .5).toFixed(0)}Z" fill="#9b5634"/>`;
  }
  let dunesD = '';
  for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) { const x = 440 + c * 38 + (r % 2) * 18, y = 410 + r * 17; dunesD += `M${x} ${y}q12 -9 24 0 `; }
  let waves = '';
  for (let i = 0; i < 14; i++) { const x = 330 + rand() * 440, y = 20 + rand() * 260; if (y < 0.55 * x - 40) waves += `<path class="map-wave" d="M${x.toFixed(0)} ${y.toFixed(0)}q8 -6 16 0t16 0"/>`; }
  map.insertAdjacentHTML('beforeend', `
    <rect width="800" height="560" fill="#174a4a"/>
    <path d="${coastD} L592 600 L-20 600 Z" fill="#e2c9a0" transform="translate(0 6)" opacity=".5"/>
    ${waves}
    <path class="map-land" d="${coastD} L592 600 L-20 600 Z"/>
    <path class="map-coast" d="${coastD}"/>
    <path d="M190 240c30 30 60 40 80 70s50 30 90 40M250 200c40 0 70-20 90-50M330 260c40-10 80 0 110-30M120 280c30 40 70 70 120 90s110 20 150 40" fill="none" stroke="#5fb5ab" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 7" opacity=".9"/>
    <g>${peaks}</g>
    <path d="${dunesD}" fill="none" stroke="#d08a4a" stroke-width="3" stroke-linecap="round"/>
    <text class="map-label sea" x="560" y="120">Gulf of Oman</text>
    <text class="map-label sea" x="784" y="530" text-anchor="end">Arabian Sea</text>
    <text class="map-label region" x="150" y="380" text-anchor="middle">Hajar Mountains</text>
    <text class="map-label region" x="500" y="530" text-anchor="middle">The Sands</text>
    <g data-dots></g>
    <path class="map-route-case" data-case d=""/>
    <path class="map-route" data-rpath d=""/>
    <g data-pins></g>
    <circle class="traveller" r="8" data-trav opacity="0"/>
    <g transform="translate(60 470)" aria-hidden="true"><circle r="26" fill="#fff8ec" opacity=".9"/><path d="M0-18 6 0 0 18-6 0Z" fill="#1c140e"/><path d="M0-18 6 0H-6Z" fill="#e07a3c"/><text y="-30" text-anchor="middle" class="map-label" style="font-size:14px;font-weight:700">N</text></g>`);
  $('[data-dots]', map).innerHTML = Object.entries(places).filter(([k]) => k !== 'muscat2').map(([, [x, y]]) => `<circle cx="${x}" cy="${y}" r="4" fill="#7a5a3c" opacity=".55"/>`).join('');

  const picker = $('[data-picker]');
  picker.innerHTML = tours.map((t) => `<button type="button" data-pick="${t.id}" aria-pressed="false"><span class="dot" aria-hidden="true"></span><span><b>${t.name}</b><small>${TYPES[t.type]} · ${t.durLabel.split(' · ')[0]}</small></span><em>${t.km} km</em></button>`).join('');
  picker.addEventListener('click', (e) => { const b = e.target.closest('[data-pick]'); if (b) select(b.dataset.pick, 'map'); });

  const rpath = $('[data-rpath]', map), rcase = $('[data-case]', map), pinsG = $('[data-pins]', map), trav = $('[data-trav]', map);
  let mapAnim = 0, mapSeen = false;
  function drawRoute(id) {
    const t = byId[id];
    $$('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.pick === id));
    const pts = t.route.map((k) => places[k]);
    let d;
    if (t.sea) d = `M${pts[0][0]} ${pts[0][1]} Q352 116 ${pts[1][0]} ${pts[1][1]}`;
    else if (id === 'traverse') d = smooth([pts[0], [270, 200], pts[1], [180, 290], pts[2], [170, 236], pts[3], [260, 170], pts[4]]);
    else if (id === 'dunes') d = smooth([pts[0], [350, 230], pts[1], [460, 400], pts[2]]);
    else if (id === 'snake') d = smooth([pts[0], [250, 140], pts[1], pts[2], pts[3]]);
    else if (id === 'turtles') d = smooth([pts[0], [380, 196], pts[1], pts[2], [560, 300], pts[3], [660, 350], pts[4]]);
    else d = smooth([pts[0], [380, 196], pts[1], pts[2]]);
    rpath.setAttribute('d', d); rcase.setAttribute('d', d);
    rpath.classList.toggle('sea-leg', !!t.sea); rcase.style.display = t.sea ? 'none' : '';
    const len = rpath.getTotalLength();
    // pins
    const uniq = t.route.filter((k) => k !== 'muscat2');
    pinsG.innerHTML = uniq.map((k, i) => {
      const [x, y, label, side] = places[k];
      const start = i === 0;
      const lx = side === 'l' ? -16 : side === 'r' ? 16 : 0, ly = side === 'b' ? 30 : side === 't' ? -42 : -14, anchor = side === 'l' ? 'end' : side === 'r' ? 'start' : 'middle';
      return `<g transform="translate(${x} ${y})"><g class="pin" data-i="${i}"><path d="M0 0c-8-10-14-16-14-24a14 14 0 0 1 28 0c0 8-6 14-14 24Z" fill="${start ? '#e07a3c' : '#1c140e'}" stroke="#fff8ec" stroke-width="2.5"/><circle cy="-24" r="5" fill="${start ? '#1c140e' : '#3fcfc1'}"/><text class="pin-lbl" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(label)}</text></g></g>`;
    }).join('');
    const pinEls = $$('.pin', pinsG);
    // stops along the path, for pin timing
    const at = uniq.map((k) => { const [x, y] = places[k]; let best = 0, bd = 1e9; for (let s = 0; s <= 60; s++) { const p = rpath.getPointAtLength(len * s / 60); const dd = (p.x - x) ** 2 + (p.y - y) ** 2; if (dd < bd) { bd = dd; best = s / 60; } } return best; });
    if (id === 'traverse') at[at.length - 1] = 1;
    cancelAnimationFrame(mapAnim);
    if (reduce.matches) {
      rpath.style.strokeDasharray = t.sea ? '2 10' : 'none'; rpath.style.strokeDashoffset = 0; rcase.style.strokeDasharray = 'none';
      pinEls.forEach((p) => p.classList.add('on')); trav.setAttribute('opacity', 0);
    } else {
      const dur = 1500 + len * 1.6, t0 = performance.now();
      if (!t.sea) { rpath.style.strokeDasharray = `${len} ${len}`; rcase.style.strokeDasharray = `${len} ${len}`; }
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        if (t.sea) { rpath.style.strokeDasharray = '2 10'; rpath.style.clipPath = ''; const p = rpath.getPointAtLength(len * e); trav.setAttribute('cx', p.x); trav.setAttribute('cy', p.y); rpath.style.opacity = .3 + .7 * e; }
        else { rpath.style.strokeDashoffset = len * (1 - e); rcase.style.strokeDashoffset = len * (1 - e); const p = rpath.getPointAtLength(len * e); trav.setAttribute('cx', p.x); trav.setAttribute('cy', p.y); }
        trav.setAttribute('opacity', k < 1 ? 1 : 0);
        pinEls.forEach((p, i) => { if (e >= at[i] - .02) p.classList.add('on'); });
        if (k < 1) mapAnim = requestAnimationFrame(step); else rpath.style.opacity = 1;
      };
      rpath.style.opacity = 1;
      mapAnim = requestAnimationFrame(step);
    }
    const stops = uniq.map((k) => places[k][2]);
    if (id === 'traverse') stops.push('Muscat');
    $('[data-route-info]').innerHTML = `<h3>${t.name}</h3><dl><div><dt>Round trip</dt><dd>${t.km} km</dd></div><div><dt>On the road</dt><dd>${t.drive}</dd></div><div><dt>Trip</dt><dd>${t.durLabel.split(' · ')[0]}</dd></div></dl><ol aria-label="Stops">${stops.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`;
  }
  onSelect((id) => { if (mapSeen) drawRoute(id); });
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { mapSeen = true; drawRoute(current); o.disconnect(); } }, { threshold: .25 }).observe($('.mapbox'));
  // filled info before the map is seen
  (() => { const t = byId[current]; $$('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.pick === current)); $('[data-route-info]').innerHTML = `<h3>${t.name}</h3>`; })();

  /* ------------------------------------------------------------------ itinerary */
  const ittabs = $('[data-ittabs]'), itpanel = $('[data-itpanel]');
  ittabs.innerHTML = tours.map((t, i) => `<button type="button" role="tab" id="it-tab-${t.id}" aria-controls="it-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-it="${t.id}">${t.name}</button>`).join('');
  const dayIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); dayIO.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  function renderIt(id) {
    const t = byId[id];
    $$('[role=tab]', ittabs).forEach((b) => { const on = b.dataset.it === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    itpanel.setAttribute('aria-labelledby', `it-tab-${id}`);
    itpanel.innerHTML = itineraries[id].map(([title, stops], d) => `<section class="day" data-rise aria-label="Day ${d + 1}: ${esc(title)}"><div class="day-h"><b aria-hidden="true">${d + 1}</b><h3><span class="sr">Day ${d + 1}: </span>${esc(title)}</h3></div><ol class="stops">${stops.map(([tm, h, p], i) => `<li class="stop" style="--i:${i}"><time>${tm}</time><div><h4>${esc(h)}</h4>${p ? `<p>${esc(p)}</p>` : ''}</div></li>`).join('')}</ol></section>`).join('');
    $$('.day', itpanel).forEach((el) => dayIO.observe(el));
    const g = $('[data-glance]');
    g.innerHTML = `<span class="eyebrow">At a glance</span><h3>${t.name}</h3><dl><div><dt>Duration</dt><dd>${t.durLabel}</dd></div><div><dt>Effort</dt><dd>${DIFFS[t.diff]}</dd></div><div><dt>Group</dt><dd>${t.group} people</dd></div><div><dt>Ages</dt><dd>${t.ages}</dd></div></dl><ul>${t.incl.map((x) => `<li><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"/></svg>${esc(x)}</li>`).join('')}</ul><button type="button" class="btn btn-hot" data-gbook>Book from OMR ${t.price} <svg aria-hidden="true"><use href="#i-arrow"/></svg></button>`;
  }
  ittabs.addEventListener('click', (e) => { const b = e.target.closest('[data-it]'); if (b) select(b.dataset.it, 'it'); });
  ittabs.addEventListener('keydown', (e) => {
    const all = $$('[role=tab]', ittabs), i = all.indexOf(document.activeElement);
    if (i < 0) return;
    let n = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % all.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + all.length) % all.length;
    else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = all.length - 1;
    if (n === null) return;
    e.preventDefault(); all[n].focus(); select(all[n].dataset.it, 'it');
  });
  $('[data-glance]').addEventListener('click', (e) => { if (e.target.closest('[data-gbook]')) goTo('#build', $(`#bo-${current}`)); });
  onSelect((id) => renderIt(id));
  renderIt(current);

  /* ------------------------------------------------------------------ builder */
  const bopts = $('[data-bopts]');
  bopts.innerHTML = tours.map((t) => `<label class="opt"><input type="radio" name="trip" value="${t.id}" id="bo-${t.id}"${t.id === current ? ' checked' : ''}><span><b>${t.name}</b><small>${t.durLabel.split(' · ')[0]} · OMR ${t.price} pp</small></span></label>`).join('');
  bopts.addEventListener('change', (e) => { if (e.target.name === 'trip') select(e.target.value, 'build'); });
  $('[data-addons]').innerHTML = addons.map((a) => `<label class="addon" data-addon="${a.id}"><input type="checkbox" value="${a.id}" aria-describedby="ad-${a.id}"><span><b>${a.name}</b><small id="ad-${a.id}">${a.note}</small></span><em data-aprice>+${a.price} <small>/ ${a.per}</small></em></label>`).join('');

  const dateIn = $('[data-bdate]');
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = new Date(); today.setHours(12, 0, 0, 0);
  const minD = new Date(today); minD.setDate(minD.getDate() + 2);
  const maxD = new Date(today); maxD.setDate(maxD.getDate() + 365);
  const firstD = new Date(minD); while (firstD.getDay() !== 4) firstD.setDate(firstD.getDate() + 1); // next Thursday
  dateIn.min = iso(minD); dateIn.max = iso(maxD); dateIn.value = iso(firstD);
  const fmt = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const parse = (v) => { const [y, m, d] = v.split('-').map(Number); return y ? new Date(y, m - 1, d, 12) : null; };

  let size = 2;
  const gOut = $('[data-gsize]'), gMinus = $('[data-gminus]'), gPlus = $('[data-gplus]');
  gMinus.addEventListener('click', () => { size = Math.max(1, size - 1); update(); });
  gPlus.addEventListener('click', () => { size = Math.min(12, size + 1); update(); });
  dateIn.addEventListener('change', update);
  $('[data-addons]').addEventListener('change', update);

  let shown = 0, tween = 0;
  function countTo(v) {
    const el = $('[data-stotal]');
    cancelAnimationFrame(tween);
    if (reduce.matches) { shown = v; el.textContent = v.toFixed(0); return; }
    const from = shown, t0 = performance.now();
    const step = (now) => { const k = Math.min(1, (now - t0) / 500), e = 1 - (1 - k) ** 3; shown = from + (v - from) * e; el.textContent = Math.round(shown).toLocaleString('en-GB'); if (k < 1) tween = requestAnimationFrame(step); };
    tween = requestAnimationFrame(step);
  }
  let liveTimer = 0, quote = null;
  function update() {
    const t = byId[current];
    gOut.textContent = `${size} ${size === 1 ? 'person' : 'people'}`;
    gMinus.disabled = size <= 1; gPlus.disabled = size >= 12;
    const d = parse(dateIn.value);
    const valid = d && d >= minD && d <= maxD;
    dateIn.setAttribute('aria-invalid', valid ? 'false' : 'true');
    const back = d ? new Date(d) : null; if (back) back.setDate(back.getDate() + t.nights);
    $('[data-bdate-h]').textContent = !valid ? 'Choose a date from two days to a year ahead.' : t.nights ? `Back in Muscat on ${fmt(back)}.` : 'Back in Muscat the same day.';
    const lines = [];
    const base = t.price * size;
    lines.push([`${t.name} × ${size}`, base]);
    let disc = 0;
    if (size >= 6) { disc = Math.round(base * 0.1); lines.push(['Group saving, 10%', -disc, 'save']); }
    $$('.addon').forEach((row) => {
      const a = addons.find((x) => x.id === row.dataset.addon), box = $('input', row);
      const incl = a.inclOvernight && t.nights > 0;
      row.classList.toggle('is-incl', incl);
      box.disabled = incl; if (incl) box.checked = true;
      else if (row.dataset.wasIncl === '1') box.checked = false;
      row.dataset.wasIncl = incl ? '1' : '0';
      $('[data-aprice]', row).innerHTML = incl ? 'Included' : `+${a.price} <small>/ ${a.per}</small>`;
      row.classList.toggle('is-on', box.checked && !incl);
      if (box.checked && !incl) lines.push([a.name + (a.per === 'person' ? ` × ${size}` : ''), a.per === 'person' ? a.price * size : a.price]);
      else if (incl) lines.push([a.name, 0, 'save']);
    });
    const total = lines.reduce((s, l) => s + l[1], 0);
    $('[data-sname]').textContent = t.name;
    $('[data-swhen]').textContent = valid ? (t.nights ? `${fmt(d)} to ${fmt(back)}` : fmt(d)) + ` · ${size} ${size === 1 ? 'person' : 'people'}` : 'Pick a date to continue';
    $('[data-slines]').innerHTML = lines.map(([l, v, c]) => `<li${c ? ` class="${c}"` : ''}><span>${esc(l)}</span><span>${v === 0 ? 'Included' : (v < 0 ? '−' : '') + 'OMR ' + Math.abs(v).toLocaleString('en-GB')}</span></li>`).join('');
    countTo(total);
    $('[data-mtotal]').textContent = `OMR ${total.toLocaleString('en-GB')}`;
    $('[data-spp]').textContent = `That is about OMR ${(total / size).toFixed(1)} per person.`;
    clearTimeout(liveTimer); liveTimer = setTimeout(() => { $('[data-slive]').textContent = `Total OMR ${total} for ${size} ${size === 1 ? 'person' : 'people'}.`; }, 400);
    quote = { t, d, back, valid, total, lines };
  }
  onSelect((id, from) => { const r = $(`#bo-${id}`); if (r && !r.checked) r.checked = true; update(); });
  update();

  const bform = $('[data-bform]'), summary = $('[data-summary]');
  $('[data-mgo]').addEventListener('click', (e) => { e.preventDefault(); summary.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }); setTimeout(() => $('#b-name').focus({ preventScroll: true }), reduce.matches ? 0 : 600); });
  bform.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#b-name'), mail = $('#b-mail');
    const badName = name.value.trim().length < 2, badMail = !/^\S+@\S+\.\S+$/.test(mail.value.trim());
    name.setAttribute('aria-invalid', badName); $('#b-name-e').hidden = !badName;
    mail.setAttribute('aria-invalid', badMail); $('#b-mail-e').hidden = !badMail;
    if (!quote.valid) { dateIn.focus(); return; }
    if (badName) return name.focus();
    if (badMail) return mail.focus();
    const ref = 'WT-' + Math.random().toString(36).slice(2, 6).toUpperCase() + Math.floor(10 + Math.random() * 89);
    const extras = quote.lines.filter((l) => addons.some((a) => l[0].startsWith(a.name))).map((l) => l[0].replace(/ × \d+$/, '')).join(', ') || 'None';
    $('[data-cdl]').innerHTML = [['Reference', ref], ['Trip', quote.t.name], ['Date', quote.t.nights ? `${fmt(quote.d)} to ${fmt(quote.back)}` : fmt(quote.d)], ['Group', `${size} ${size === 1 ? 'person' : 'people'}`], ['Extras', extras], ['Total', `OMR ${quote.total.toLocaleString('en-GB')}`]].map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('');
    $('[data-cline]').textContent = `Thanks, ${name.value.trim().split(' ')[0]}. On a live site we would hold these places for 24 hours, email the details to ${mail.value.trim()} with a secure payment link, and your guide would message you the evening before with the pick-up time.`;
    summary.classList.add('is-done'); $('[data-builder]').classList.add('is-booked');
    $$('input, button', $('[data-builder]')).forEach((el) => (el.disabled = true));
    $('[data-chead]').focus();
  });
  $('[data-again]').addEventListener('click', () => {
    summary.classList.remove('is-done'); $('[data-builder]').classList.remove('is-booked'); bform.reset();
    $$('input, button', $('[data-builder]')).forEach((el) => (el.disabled = false));
    update(); $(`#bo-${current}`).focus();
  });

  /* ------------------------------------------------------------------ packing list */
  const packtabs = $('[data-packtabs]'), packlist = $('[data-packlist]');
  const packed = {};
  let packType = byId[current].type;
  packtabs.innerHTML = Object.entries(TYPES).map(([k, l]) => `<button type="button" role="tab" id="pk-${k}" aria-controls="pack-panel" aria-selected="false" tabindex="-1" data-pk="${k}">${l}</button>`).join('');
  function renderPack(type) {
    packType = type;
    $$('[role=tab]', packtabs).forEach((b) => { const on = b.dataset.pk === type; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    $('[data-packpanel]').setAttribute('aria-labelledby', `pk-${type}`);
    packed[type] = packed[type] || new Set();
    packlist.innerHTML = packs[type].map(([item, note], i) => `<li><label><input type="checkbox" data-pi="${i}"${packed[type].has(i) ? ' checked' : ''}><span><b>${esc(item)}</b>${note ? `<small>${esc(note)}</small>` : ''}</span></label></li>`).join('');
    packCount();
  }
  function packCount() {
    const n = packed[packType].size, all = packs[packType].length;
    $('[data-packcount]').textContent = `${n} of ${all} packed${n === all ? '. Ready to go.' : ''}`;
    $('[data-packbar]').style.setProperty('--p', n / all);
  }
  packlist.addEventListener('change', (e) => { const i = +e.target.dataset.pi; e.target.checked ? packed[packType].add(i) : packed[packType].delete(i); packCount(); });
  packtabs.addEventListener('click', (e) => { const b = e.target.closest('[data-pk]'); if (b) renderPack(b.dataset.pk); });
  packtabs.addEventListener('keydown', (e) => {
    const all = $$('[role=tab]', packtabs), i = all.indexOf(document.activeElement);
    if (i < 0) return;
    let n = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % all.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + all.length) % all.length;
    else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = all.length - 1;
    if (n === null) return;
    e.preventDefault(); all[n].focus(); renderPack(all[n].dataset.pk);
  });
  onSelect((id) => renderPack(byId[id].type));
  renderPack(packType);

  /* ------------------------------------------------------------------ quotes */
  const track = $('[data-revs]');
  track.innerHTML = quotes.map(([q, n, from, trip, c]) => `<li class="rev"><span class="trip">${trip}</span><blockquote>“${esc(q)}”</blockquote><footer><span class="av" style="background:${c}" aria-hidden="true">${n[0]}</span><span><b>${n}</b><small>${from}</small></span></footer></li>`).join('');
  const page = (dir) => { const card = $('.rev', track); const w = card ? card.getBoundingClientRect().width + 24 : 300; track.scrollBy({ left: dir * w, behavior: reduce.matches ? 'auto' : 'smooth' }); };
  $('[data-rprev]').addEventListener('click', () => page(-1));
  $('[data-rnext]').addEventListener('click', () => page(1));
  const navState = () => { const max = track.scrollWidth - track.clientWidth - 4; $('[data-rprev]').disabled = track.scrollLeft <= 4; $('[data-rnext]').disabled = track.scrollLeft >= max; };
  track.addEventListener('scroll', () => requestAnimationFrame(navState), { passive: true });
  addEventListener('resize', navState, { passive: true });
  navState();

  /* ------------------------------------------------------------------ reveal */
  const rise = $$('[data-rise]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    rise.forEach((el) => io.observe(el));
  } else rise.forEach((el) => el.classList.add('is-in'));
})();

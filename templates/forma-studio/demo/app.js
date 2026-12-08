/* Forma demo: menu, the scroll-driven build (3D with an SVG fallback), design-idea hotspots,
   project index with before/after and plans, process timeline, estimator, consultation form,
   team and journal. Nothing on this page sends data anywhere. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const Art = window.FormaArt;
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const ARROW = '<svg aria-hidden="true"><use href="#i-arrow"/></svg>';

  /* ------------------------------------------------------------------ toast */
  const toastEl = $('[data-toast]'); let toastT = 0;
  const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 3600); };

  /* ------------------------------------------------------------------ menu */
  const burger = $('.burger'), nav = $('#menu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) nav.style.setProperty('--menu-top', Math.max(0, $('.hd').getBoundingClientRect().bottom) + 'px');
    nav.classList.toggle('is-open', open); document.documentElement.classList.toggle('menu-open', open);
    if (open) $('a', nav).focus();
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (burger.getAttribute('aria-expanded') !== 'true') return;
    if (e.key === 'Escape') { setMenu(false); burger.focus(); }
    if (e.key === 'Tab') {
      const f = [burger, ...$$('a', nav)], i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  matchMedia('(min-width:981px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ------------------------------------------------------------------ the build */
  const build = $('[data-build]'), stage = $('[data-stage]'), fb = $('[data-fb]'), hud = $('[data-hud]');
  const caps = $$('[data-cap]'), stepBtns = $$('[data-go]');
  const RANGES = [[0, 0.08], [0.08, 0.2], [0.2, 0.44], [0.44, 0.66], [0.66, 0.84], [0.84, 1.0001]];
  const TARGET = { 1: 0.14, 2: 0.43, 3: 0.65, 4: 0.83, 5: 1 };
  const IDEAS = [
    { id: 'court', label: 'Courtyard', t: 'A courtyard that holds the evening air', p: 'The house wraps around an open court, six metres square, with a tree and shallow water. Cooler evening air settles here and is drawn into the rooms on both floors; by day it is a shaded room without a roof.', f: 'Every room opens onto the court on at least one side.', fb: [50, 39.5] },
    { id: 'vent', label: 'Cross-ventilation', t: 'Openings on opposite sides', p: 'Tall slots in the east wall line up with the courtyard glass, so the breeze crosses the plan instead of stalling. Warm air rises and leaves through the open court, like a chimney.', f: 'Illustrative for this demo: no room is more than 7 m from an opening.', fb: [88, 71] },
    { id: 'shade', label: 'Deep shade', t: 'A roof that shades the glass', p: 'The roof slab reaches 1.5 m past the walls. At midday in summer the sun is almost overhead, so the overhang keeps the glazing in shadow exactly when it would otherwise heat the rooms.', f: 'In 3D, the sun moves to midday while this idea is open.', fb: [88, 42] },
    { id: 'screen', label: 'Mashrabiya', t: 'Screens for privacy and light', p: 'Lattice panels drawn for this house slide on tracks, so each room can open to the view or close for privacy. They throw patterned light across the floor instead of glare.', f: 'Thirteen panels, each on its own track.', fb: [33, 52] },
  ];
  let mode = '', p = 0, cur = -1, api = null, use3d = false, openIdea = null, ideaFrom = null, stepsCap = 0, stepsSel = 5;

  // hotspot buttons for both the 3D view and the drawn fallback
  const glSpots = $('[data-spots]'), fbSpots = $('.fb-spots');
  const spotBtn = (d) => `<button class="hs" type="button" aria-expanded="false" aria-controls="idea-panel" data-spot="${d.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>${d.label}</span></button>`;
  glSpots.innerHTML = IDEAS.map(spotBtn).join('');
  fbSpots.innerHTML = IDEAS.map(spotBtn).join('');
  IDEAS.forEach((d) => { const b = $(`[data-spot="${d.id}"]`, fbSpots); b.style.left = d.fb[0] + '%'; b.style.top = d.fb[1] + '%'; });
  const glBtn = Object.fromEntries(IDEAS.map((d) => [d.id, $(`[data-spot="${d.id}"]`, glSpots)]));
  glSpots.hidden = true;

  const panel = $('[data-panel]'); panel.id = 'idea-panel';
  function showIdea(id, from) {
    const i = IDEAS.findIndex((d) => d.id === id), d = IDEAS[i];
    openIdea = id; ideaFrom = from || ideaFrom;
    $('[data-panel-n]').textContent = `Design idea 0${i + 1} / 04`;
    $('[data-panel-h]').textContent = d.t;
    $('[data-panel-p]').textContent = d.p;
    $('[data-panel-f]').textContent = d.f;
    $('[data-panel-art]').innerHTML = Art.idea(d.id, `Diagram: ${d.label}`);
    panel.hidden = false; stage.classList.add('panel-on');
    $$('.hs').forEach((b) => b.setAttribute('aria-expanded', b.dataset.spot === id));
    api && api.focus(id);
    $('[data-panel-h]').focus({ preventScroll: true });
  }
  function hideIdea(restore = true) {
    if (!openIdea) return;
    const id = openIdea; openIdea = null;
    panel.hidden = true; stage.classList.remove('panel-on');
    $$('.hs').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    api && api.focus(null);
    if (restore) { const b = (use3d ? glSpots : fbSpots).querySelector(`[data-spot="${id}"]`); b && b.focus({ preventScroll: true }); }
  }
  stage.addEventListener('click', (e) => {
    const b = e.target.closest('.hs'); if (!b) return;
    if (openIdea === b.dataset.spot) hideIdea(); else showIdea(b.dataset.spot, b);
  });
  $('[data-panel-x]').addEventListener('click', () => hideIdea());
  const stepIdea = (k) => { const i = IDEAS.findIndex((d) => d.id === openIdea); showIdea(IDEAS[(i + k + IDEAS.length) % IDEAS.length].id); };
  $('[data-panel-next]').addEventListener('click', () => stepIdea(1));
  $('[data-panel-prev]').addEventListener('click', () => stepIdea(-1));
  stage.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openIdea) hideIdea(); });

  function render() {
    const idx = mode === 'steps' ? stepsCap : RANGES.findIndex(([a, b]) => p >= a && p < b);
    const sIdx = mode === 'steps' ? stepsSel : Math.max(1, idx);
    if (idx !== cur) { cur = idx; caps.forEach((c, i) => c.classList.toggle('is-on', i === idx)); }
    stepBtns.forEach((b, i) => {
      const n = i + 1;
      if (n === sIdx) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      const [a, z] = RANGES[n];
      b.style.setProperty('--fill', mode === 'steps' ? (n <= sIdx ? 1 : 0) : clamp((p - a) / (z - a)).toFixed(3));
    });
    stage.style.setProperty('--dusk', ss(0.66, 0.8, p).toFixed(3));
    stage.classList.toggle('is-dusk', p > 0.73);
    const spotsOn = p > 0.86;
    stage.classList.toggle('spots-on', spotsOn);
    if (!spotsOn && openIdea) hideIdea(false);
    for (let n = 2; n <= 5; n++) fb.classList.toggle('s' + n, sIdx >= n);
    hud.innerHTML = `Stage 0${sIdx} / 05 · ${Math.round(p * 100)}%<br>23.6°N 58.4°E · Scale 1:200`;
    api && api.setProgress(p);
  }

  function readScroll() {
    const r = build.getBoundingClientRect(), hd = 64, sh = stage.offsetHeight;
    p = clamp((hd - r.top) / Math.max(1, r.height - sh));
    render();
  }
  let ticking = false;
  const onScroll = () => { if (mode !== 'scroll' || ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; readScroll(); }); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });

  function setMode() {
    const m = reduce.matches ? 'steps' : 'scroll';
    if (m === mode) return;
    mode = m;
    build.classList.toggle('steps', m === 'steps');
    if (m === 'steps') { p = 1; stepsCap = 0; stepsSel = 5; cur = -1; render(); }
    else { cur = -1; readScroll(); }
  }
  stepBtns.forEach((b) => b.addEventListener('click', () => {
    const n = +b.dataset.go;
    if (mode === 'steps') { stepsCap = n; stepsSel = n; p = TARGET[n]; render(); return; }
    const top = build.getBoundingClientRect().top + scrollY - 64;
    const span = build.offsetHeight - stage.offsetHeight;
    scrollTo({ top: top + TARGET[n] * span + (n === 5 ? -2 : 0), behavior: 'smooth' });
  }));
  reduce.addEventListener('change', setMode);
  setMode();

  // 3D: only when WebGL works; otherwise the drawn elevation stays
  const glOK = (() => { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (_) { return false; } })();
  const noGL = /[?&]nogl\b/.test(location.search);
  const fail = () => { use3d = false; api = null; stage.classList.remove('is-3d'); glSpots.hidden = true; fbSpots.hidden = false; };
  if (glOK && !noGL) {
    import('/templates/forma-studio/demo/building.js').then((m) => {
      api = m.startBuilding({
        canvas: $('[data-gl]'), host: stage, reduce,
        onReady: () => { use3d = true; stage.classList.add('is-3d'); glSpots.hidden = false; fbSpots.hidden = true; if (openIdea) api.focus(openIdea); },
        onFail: fail,
        onFrame: ({ spots }) => {
          for (const s of spots) {
            const b = glBtn[s.id];
            b.style.transform = `translate3d(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px,0)`;
            b.style.display = s.on ? '' : 'none';
          }
        },
      });
      if (api) api.setProgress(p); else fail();
    }).catch(fail);
  }

  /* ------------------------------------------------------------------ stats count-up */
  const counters = $$('[data-count]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      if (reduce.matches) return;
      const el = e.target, to = +el.dataset.count, t0 = performance.now();
      const step = (now) => { const t = clamp((now - t0) / 1400), k = 1 - Math.pow(1 - t, 3); el.textContent = Math.round(to * k); if (t < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    counters.forEach((c) => io.observe(c));
  }

  /* ------------------------------------------------------------------ projects */
  const PROJECTS = [
    { id: 'courtyard', name: 'Courtyard House', cats: ['residential'], type: 'Residential', loc: 'Al Khuwair', year: 2024, area: 640, status: 'Completed', lead: 'Maryam S.', est: 'villa',
      before: 'The 1986 villa on the plot', after: 'The new house, south elevation',
      text: ['A family of six wanted space for three generations on a tight corner plot. We replaced a dark 1980s villa with a two-storey house wrapped around a six-metre court.', 'Solid walls face the afternoon sun; every room opens to the courtyard. The upper floor hides behind sliding screens, so bedrooms stay private from the street.'],
      ideas: ['Central courtyard', 'Cross-ventilation', 'Sliding mashrabiya', '1.5 m roof overhang'] },
    { id: 'sidr', name: 'Sidr Villas', cats: ['residential'], type: 'Residential', loc: 'Bausher', year: 2023, area: 1120, status: 'Completed', lead: 'Tariq H.', est: 'villa',
      before: 'The surveyed plot, 2021', after: 'Four villas around a shared garden',
      text: ['Four 280 m² homes for one extended family, each with its own patio and front door, sharing one shaded garden behind a low wall.', 'Alternating two- and one-storey volumes let the sea breeze reach every patio and give each villa a roof terrace.'],
      ideas: ['Stepped massing', 'Private patios', 'Shared garden', 'Roof terraces'] },
    { id: 'rimal', name: 'Rimal Guesthouse', cats: ['hospitality'], type: 'Hospitality', loc: 'Al Seeb', year: 2022, area: 1850, status: 'Completed', lead: 'Maryam S.', est: 'hosp',
      before: 'A 1979 warehouse on the site', after: 'Twenty rooms behind an arcade',
      text: ['A 1970s warehouse became a twenty-room guesthouse around a planted courtyard. The old steel frame was kept and wrapped in new lime-rendered walls.', 'A deep arcade along the street gives shade to arriving guests; screens on the upper floor keep rooms calm and private.'],
      ideas: ['Adaptive reuse', 'Shaded arcade', 'Planted courtyard', 'Roof pergola'] },
    { id: 'roastery', name: 'Harbour Roastery', cats: ['hospitality', 'interiors'], type: 'Hospitality · Interiors', loc: 'Muttrah', year: 2025, area: 210, status: 'Completed', lead: 'Noor A.', est: 'interior',
      before: 'The bare shell, 2024', after: 'Counter, roaster and arched window',
      text: ['A small coffee roaster moved into a bare shell near the harbour. We opened up an old arched window and put the roasting machine on show behind glass.', 'A single oak counter runs the length of the room. Pendant lamps in terracotta glass give the room its colour after dark.'],
      ideas: ['Show roastery', 'Restored arch', 'Oak counter', 'Warm night lighting'] },
    { id: 'ledger', name: 'Ledger House', cats: ['workplace'], type: 'Workplace', loc: 'Azaiba', year: 2023, area: 2400, status: 'Completed', lead: 'Tariq H.', est: 'hosp',
      before: 'A corner car park', after: 'Four floors behind vertical fins',
      text: ['A four-storey office for a growing accounting firm on what was a corner car park. Vertical fins, angled to the sun, shade every desk without blocking the view.', 'A recessed glass lobby opens to the street, and a planted roof gives staff a shaded place to meet in the cooler months.'],
      ideas: ['Solar fins', 'Open studio floors', 'Planted roof', 'Daylight to every desk'] },
    { id: 'gallery', name: 'Gallery Apartment', cats: ['interiors'], type: 'Interiors', loc: 'Shatti Al Qurum', year: 2024, area: 320, status: 'Completed', lead: 'Noor A.', est: 'interior',
      before: 'The 1998 layout', after: 'One long room facing the sea',
      text: ['A collector’s flat with small rooms and a low false ceiling. We took out two partitions and the ceiling to make one long room that ends at the sea view.', 'Arched niches hold ceramics; a low sofa and soft rug keep the room quiet so the art and the horizon do the talking.'],
      ideas: ['Open plan', 'Arched niches', 'Gallery lighting', 'Sea view framed'] },
  ];
  PROJECTS.forEach((pr, i) => { pr.n = String(i + 1).padStart(2, '0'); });
  const after = (pr) => Art.DRAW(pr.id + 'After', `${pr.name}: ${pr.after}`);
  const grid = $('[data-grid]'), tbody = $('[data-tbody]'), table = $('[data-table]');
  grid.innerHTML = PROJECTS.map((pr) => `<article class="pc" data-cats="${pr.cats.join(' ')}" data-id="${pr.id}">
    <div class="pc-art">${after(pr)}</div>
    <span class="pc-go" aria-hidden="true">View project →</span>
    <div class="pc-body"><span class="pc-n" aria-hidden="true">${pr.n}</span><h3><button type="button" data-open="${pr.id}">${pr.name}</button></h3>
    <p class="pc-meta">${pr.type} · ${pr.loc} · ${pr.year} · ${fmt(pr.area)} m²</p></div></article>`).join('');
  tbody.innerHTML = PROJECTS.map((pr) => `<tr data-cats="${pr.cats.join(' ')}" data-id="${pr.id}"><td>${pr.n}</td><td><button type="button" data-open="${pr.id}">${pr.name}</button></td><td>${pr.type}</td><td>${pr.loc}</td><td>${pr.year}</td><td>${fmt(pr.area)} m²</td></tr>`).join('');

  let filter = 'all';
  const countOut = $('[data-count-out]');
  $('[data-filters]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filter = b.dataset.f;
    $$('[data-f]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    let n = 0;
    $$('.pc, [data-tbody] tr').forEach((el) => {
      const show = filter === 'all' || el.dataset.cats.split(' ').includes(filter);
      el.hidden = !show;
      if (show && el.classList.contains('pc')) { n++; el.classList.remove('is-in'); void el.offsetWidth; el.classList.add('is-in'); }
    });
    countOut.textContent = `Showing ${n} project${n === 1 ? '' : 's'}${filter === 'all' ? '' : ' · ' + b.firstChild.textContent}`;
  });
  $$('[data-view]').forEach((b) => b.addEventListener('click', () => {
    const idx = b.dataset.view === 'index';
    $$('[data-view]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    grid.hidden = idx; table.hidden = !idx;
  }));
  // index view: a drawing follows the pointer
  const peek = $('[data-peek]');
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let pid = '';
    tbody.addEventListener('pointermove', (e) => {
      const tr = e.target.closest('tr'); if (!tr) return;
      if (tr.dataset.id !== pid) { pid = tr.dataset.id; peek.innerHTML = after(PROJECTS.find((x) => x.id === pid)); }
      const x = Math.min(e.clientX + 24, innerWidth - 340), y = Math.min(e.clientY + 18, innerHeight - 210);
      peek.style.transform = `translate3d(${x}px,${y}px,0)`; peek.classList.add('on');
    }, { passive: true });
    tbody.addEventListener('pointerleave', () => peek.classList.remove('on'));
  }

  // project view
  const pv = $('[data-pv]');
  let pvIdx = 0, pvFrom = null, baX = 50;
  const ba = $('[data-ba]'), baH = $('[data-ba-h]');
  const setBA = (v) => { baX = clamp(v, 0, 100); ba.style.setProperty('--x', baX + '%'); baH.setAttribute('aria-valuenow', Math.round(baX)); baH.setAttribute('aria-valuetext', `${Math.round(100 - baX)}% after shown`); };
  function fillPV(i) {
    pvIdx = (i + PROJECTS.length) % PROJECTS.length;
    const pr = PROJECTS[pvIdx];
    $('[data-pv-n]').textContent = `Project ${pr.n} / 06`;
    $('[data-pv-h]').textContent = pr.name;
    $('[data-ba-before]').innerHTML = Art.DRAW(pr.id + 'Before', `Before: ${pr.before}`);
    $('[data-ba-after]').innerHTML = after(pr);
    $('[data-ba-after]').className = 'ba-after';
    $('[data-ba-cap]').textContent = `Before: ${pr.before}. After: ${pr.after}. Drag, or use the arrow keys, to compare.`;
    setBA(50);
    const plans = Art.PLANS[pr.id];
    const tabs = $('[data-plan-tabs]'), box = $('[data-plan-box]');
    tabs.innerHTML = plans.map(([name], k) => `<button type="button" role="tab" id="pt-${k}" aria-controls="plan-box" aria-selected="${k === 0}" tabindex="${k === 0 ? 0 : -1}" data-plan="${k}">${name}</button>`).join('');
    box.id = 'plan-box';
    const showPlan = (k) => {
      $$('[data-plan]', tabs).forEach((b, j) => { b.setAttribute('aria-selected', j === k); b.tabIndex = j === k ? 0 : -1; });
      box.setAttribute('aria-labelledby', 'pt-' + k);
      box.innerHTML = Art.plan(plans[k][1], `${pr.name}, ${plans[k][0].toLowerCase()} plan`);
    };
    tabs.onclick = (e) => { const b = e.target.closest('[data-plan]'); if (b) showPlan(+b.dataset.plan); };
    tabs.onkeydown = (e) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const bs = $$('[data-plan]', tabs), k = bs.indexOf(document.activeElement); if (k < 0) return;
      const n = (k + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length; showPlan(n); bs[n].focus();
    };
    showPlan(0);
    $('[data-facts]').innerHTML = [['Area', `${fmt(pr.area)} <small>m²</small>`], ['Year', pr.year], ['Location', `${pr.loc}<small>, Muscat</small>`], ['Type', pr.type], ['Status', pr.status], ['Partner', pr.lead]].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
    $('[data-pv-text]').innerHTML = pr.text.map((t) => `<p>${t}</p>`).join('');
    $('[data-pv-ideas]').innerHTML = pr.ideas.map((t) => `<li>${t}</li>`).join('');
    pv.scrollTop = 0;
  }
  function openPV(id, from) {
    pvFrom = from; fillPV(PROJECTS.findIndex((x) => x.id === id));
    document.documentElement.classList.add('dlg-open');
    if (pv.showModal) pv.showModal(); else pv.setAttribute('open', '');
    $('[data-pv-x]').focus();
  }
  pv.addEventListener('close', () => { document.documentElement.classList.remove('dlg-open'); pvFrom && pvFrom.focus(); });
  pv.addEventListener('click', (e) => { if (e.target === pv) pv.close(); });
  $('[data-pv-x]').addEventListener('click', () => pv.close());
  $('[data-pv-prev]').addEventListener('click', () => fillPV(pvIdx - 1));
  $('[data-pv-next]').addEventListener('click', () => fillPV(pvIdx + 1));
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openPV(b.dataset.open, b); });
  // before / after drag
  let dragging = false;
  const fromEvent = (e) => { const r = ba.getBoundingClientRect(); setBA((e.clientX - r.left) / r.width * 100); };
  ba.addEventListener('pointerdown', (e) => { dragging = true; ba.setPointerCapture(e.pointerId); fromEvent(e); });
  ba.addEventListener('pointermove', (e) => { if (dragging) fromEvent(e); });
  const endDrag = () => { dragging = false; };
  ba.addEventListener('pointerup', endDrag); ba.addEventListener('pointercancel', endDrag);
  baH.addEventListener('keydown', (e) => {
    const k = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 }[e.key];
    if (k) { e.preventDefault(); setBA(baX + k); }
    if (e.key === 'Home') { e.preventDefault(); setBA(0); }
    if (e.key === 'End') { e.preventDefault(); setBA(100); }
  });

  /* ------------------------------------------------------------------ process */
  const STEPS = [
    { k: 'Concept', w: [0, 4], h: 'Concept', p: 'We walk the site at different times of day, track the sun and wind, and listen. Then two or three loose concepts, drawn and modelled, so you react to real options rather than a brief.', get: ['Site and climate study', '2–3 concept options', 'Massing model'], you: ['The direction that feels right', 'A budget band'] },
    { k: 'Design', w: [4, 16], h: 'Design', p: 'The chosen idea becomes plans, sections and a 3D model. Materials are sampled, joinery is drawn and the engineers join in. You walk through the house, room by room, before anything is priced.', get: ['Plans, sections, elevations', 'Material board', 'Engineers’ coordination'], you: ['Room sizes and layout', 'Finishes and fittings'] },
    { k: 'Permits', w: [13, 23], h: 'Permits', p: 'We prepare and submit the drawings for municipal approval and answer every question. In parallel, tender drawings go out so contractors price exactly the same building.', get: ['Approval drawing set', 'Tender package', 'Contractor shortlist'], you: ['Which contractor', 'Contract and start date'] },
    { k: 'Build', w: [23, 62], h: 'Build', p: 'Weekly site visits, a monthly report with photos, and quick answers when something on site needs a decision. We check the quality of the work before every payment is released.', get: ['Weekly site visits', 'Monthly progress report', 'Payment certificates'], you: ['Small on-site choices', 'Approving any changes'] },
    { k: 'Handover', w: [62, 66], h: 'Handover', p: 'A room-by-room snagging list, a final clean, a manual for the house, and the keys. We come back after the first summer to check everything works as drawn.', get: ['Snagging and fixes', 'House manual', 'First-summer review'], you: ['Your move-in date'] },
  ];
  const ptabs = $('[data-ptabs]'), ppanels = $('[data-ppanels]'), grows = $('[data-grows]');
  ptabs.innerHTML = STEPS.map((s, i) => `<button class="ptab" type="button" role="tab" id="ptab-${i}" aria-controls="ppanel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><b>0${i + 1}</b><span>${s.k}</span><small>Weeks ${s.w[0] + 1}–${s.w[1]}</small></button>`).join('');
  ppanels.innerHTML = STEPS.map((s, i) => `<div class="ppanel" role="tabpanel" id="ppanel-${i}" aria-labelledby="ptab-${i}" ${i ? 'hidden' : ''} tabindex="0">
    <div><p class="mono" style="color:var(--terra-lt)">Stage 0${i + 1} · Weeks ${s.w[0] + 1}–${s.w[1]}</p><h3 style="margin-top:12px">${s.h}</h3><p>${s.p}</p>
    <div class="plist"><div><h4 class="mono">You receive</h4><ul>${s.get.map((x) => `<li>${x}</li>`).join('')}</ul></div><div><h4 class="mono">You decide</h4><ul>${s.you.map((x) => `<li>${x}</li>`).join('')}</ul></div></div></div>
    <div>${Art.step(i, `Sketch: ${s.h.toLowerCase()} stage`)}</div></div>`).join('');
  const TOTAL = 66;
  $('[data-gscale]').innerHTML = [0, 8, 16, 24, 32, 40, 48, 56, 64].map((w) => `<span style="left:${w / TOTAL * 100}%">${w}</span>`).join('');
  grows.innerHTML = STEPS.map((s, i) => `<div class="g-row${i ? '' : ' on'}" data-grow="${i}"><button type="button" tabindex="-1" aria-hidden="true" data-gsel="${i}"><span class="g-l">${s.k}</span><span class="g-track"><i class="g-bar" style="left:${s.w[0] / TOTAL * 100}%;width:${(s.w[1] - s.w[0]) / TOTAL * 100}%"></i></span></button></div>`).join('');
  function selStep(i, focus) {
    $$('.ptab').forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
    $$('.ppanel').forEach((pn, j) => { pn.hidden = j !== i; if (j === i) { pn.classList.remove('is-in'); void pn.offsetWidth; pn.classList.add('is-in'); } });
    $$('.g-row').forEach((r, j) => r.classList.toggle('on', j === i));
    if (focus) $$('.ptab')[i].focus();
  }
  ptabs.addEventListener('click', (e) => { const t = e.target.closest('.ptab'); if (t) selStep($$('.ptab').indexOf(t)); });
  ptabs.addEventListener('keydown', (e) => {
    const tabs = $$('.ptab'), i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === undefined) return; e.preventDefault(); selStep((n + tabs.length) % tabs.length, true);
  });
  grows.addEventListener('click', (e) => { const b = e.target.closest('[data-gsel]'); if (b) selStep(+b.dataset.gsel); });

  /* ------------------------------------------------------------------ estimator */
  const est = $('[data-est]');
  const RATES = { villa: [190, 270, 390], reno: [120, 180, 280], interior: [95, 160, 260], hosp: [230, 330, 480] };
  const PCT = { villa: 0.085, reno: 0.1, interior: 0.12, hosp: 0.075 };
  const TYPE_N = { villa: 'new home', reno: 'renovation', interior: 'interior fit-out', hosp: 'hospitality or workplace project' };
  const FIN_N = ['essential', 'considered', 'bespoke'];
  const TIME = { relaxed: [0.95, 1.15, 'relaxed'], standard: [1, 1, 'standard'], fast: [1.12, 0.82, 'fast-track'] };
  const SPLIT = [['Concept', 15], ['Design', 35], ['Permits', 10], ['Build', 35], ['Handover', 5]];
  const sizeR = $('[data-size-r]'), sizeN = $('[data-size-n]');
  const shown = { lo: 0, hi: 0 }; let anim = 0, liveT = 0, last = null;
  const round = (v, s) => Math.round(v / s) * s;
  function calc() {
    const type = est.type.value, fin = +est.finish.value, time = est.time.value;
    const m2 = clamp(+sizeN.value || 60, 60, 3000);
    const rate = RATES[type][fin];
    const pct = PCT[type] * (m2 > 1000 ? 0.9 : 1) * (m2 < 150 ? 1.2 : 1);
    const fee = m2 * rate * pct * TIME[time][0];
    const build = m2 * rate;
    const months = Math.round(((type === 'interior' ? 2 : 5) + Math.min(6, m2 / 400) + (type === 'interior' ? 3 + m2 / 200 : 7 + Math.min(14, m2 / 150))) * TIME[time][1]);
    return { type, fin, time, m2, lo: round(fee * 0.88, 50), hi: round(fee * 1.12, 50), bLo: round(build * 0.9, 1000), bHi: round(build * 1.15, 1000), months };
  }
  const k = (v) => v >= 1e6 ? (v / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'm' : Math.round(v / 1000) + 'k';
  const describe = (r) => `${TYPE_N[r.type]}, ${fmt(r.m2)} m², ${FIN_N[r.fin]} finish, ${TIME[r.time][2]} timeline`;
  function update() {
    const r = calc(); last = r;
    const pctV = (r.m2 - 60) / (3000 - 60) * 100; sizeR.style.setProperty('--v', pctV + '%');
    $('[data-fee-sub]').textContent = `For ${r.type === 'interior' ? 'an' : 'a'} ${describe(r)}.`;
    $('[data-build-cost]').textContent = `OMR ${k(r.bLo)} – ${k(r.bHi)}`;
    $('[data-months]').textContent = `≈ ${r.months} months`;
    $('[data-legend]').innerHTML = SPLIT.map(([n, v]) => `<span>${n} <b>${fmt(round((r.lo + r.hi) / 2 * v / 100, 10))}</b></span>`).join('');
    $('[data-summary]').textContent = `Estimate attached: ${describe(r)} · OMR ${fmt(r.lo)} – ${fmt(r.hi)} design fee (indicative).`;
    const from = { ...shown }, t0 = performance.now(); cancelAnimationFrame(anim);
    const fee = $('[data-fee]');
    const tick = (now) => {
      const t = reduce.matches ? 1 : clamp((now - t0) / 500), e = 1 - Math.pow(1 - t, 3);
      shown.lo = from.lo + (r.lo - from.lo) * e; shown.hi = from.hi + (r.hi - from.hi) * e;
      fee.textContent = `${fmt(round(shown.lo, 50))} – ${fmt(round(shown.hi, 50))}`;
      if (t < 1) anim = requestAnimationFrame(tick);
    };
    anim = requestAnimationFrame(tick);
    clearTimeout(liveT); liveT = setTimeout(() => { $('[data-est-live]').textContent = `Indicative design fee OMR ${fmt(r.lo)} to ${fmt(r.hi)}.`; }, 700);
  }
  sizeR.addEventListener('input', () => { sizeN.value = sizeR.value; update(); });
  sizeN.addEventListener('input', () => { const v = +sizeN.value; if (v >= 60 && v <= 3000) { sizeR.value = v; update(); } });
  sizeN.addEventListener('change', () => { sizeN.value = clamp(Math.round(+sizeN.value / 10) * 10 || 450, 60, 3000); sizeR.value = sizeN.value; update(); });
  est.addEventListener('change', (e) => { if (e.target.type === 'radio') update(); });
  update();
  $('[data-to-consult]').addEventListener('click', () => setTimeout(() => $('#f-name').focus({ preventScroll: true }), reduce.matches ? 0 : 700));
  $('[data-pv-plan]').addEventListener('click', () => {
    const pr = PROJECTS[pvIdx];
    est.type.value = pr.est; const a = clamp(pr.area, 60, 3000); sizeN.value = a; sizeR.value = a; update();
    pvFrom = null; pv.close();
    $('#plan').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
    toast(`Estimator set to a ${TYPE_N[pr.est]} of ${fmt(a)} m², like ${pr.name}.`);
  });

  /* ------------------------------------------------------------------ consultation form */
  const form = $('[data-form]'), done = $('[data-done]');
  const fieldErr = (input, msg) => { input.closest('.field').classList.toggle('bad', !!msg); $('#' + input.getAttribute('aria-describedby')).textContent = msg; input.setAttribute('aria-invalid', !!msg); };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim(), mail = form.email.value.trim();
    const eN = name ? '' : 'Please add your name.';
    const eM = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) ? '' : 'Please add a valid email address.';
    fieldErr(form.name, eN); fieldErr(form.email, eM);
    if (eN) { form.name.focus(); return; }
    if (eM) { form.email.focus(); return; }
    [...form.children].forEach((c) => { if (c !== done) c.hidden = true; });
    $('[data-done-h]').textContent = `Thank you, ${name.split(' ')[0]}.`;
    $('[data-done-p]').textContent = `On a live site, your request and estimate (${describe(last)}, OMR ${fmt(last.lo)} – ${fmt(last.hi)}) would go to the studio, you would get a confirmation email at ${mail}, and an architect would call within two working days to book a 30-minute consultation.`;
    done.hidden = false; done.focus();
  });
  $('[data-again]').addEventListener('click', () => {
    form.reset(); [...form.children].forEach((c) => { c.hidden = c === done; }); update(); form.name.focus();
  });

  /* ------------------------------------------------------------------ team */
  const TEAM = [
    { id: 'maryam', name: 'Maryam S.', role: 'Founding partner · Architect', bio: 'Leads every house from the first site walk to the day the keys are handed over.', ask: 'Courtyards, and how to make a small plot feel twice its size.' },
    { id: 'tariq', name: 'Tariq H.', role: 'Partner · Technical director', bio: 'Structure, services and the details that keep heat and water out.', ask: 'Insulation, shading, and why most air-conditioning is oversized.' },
    { id: 'noor', name: 'Noor A.', role: 'Partner · Interiors', bio: 'Joinery, lighting and materials that feel good in the hand.', ask: 'Choosing stone, and how to light a majlis.' },
    { id: 'idris', name: 'Idris M.', role: 'Site and permits lead', bio: 'Approvals, tenders and weekly site visits until the last snag is fixed.', ask: 'Permits, contractors and realistic programmes.' },
  ];
  $('[data-team]').innerHTML = TEAM.map((t) => `<article class="tm">
    <div class="tm-art">${Art.portrait(t.id, `Illustrated portrait of ${t.name}`)}</div>
    <h3>${t.name}</h3><p class="role mono">${t.role}</p><p>${t.bio}</p>
    <div class="tm-ask" id="ask-${t.id}"><span class="mono">Ask me about</span>${t.ask}</div>
    <button class="tm-t" type="button" aria-expanded="false" aria-controls="ask-${t.id}"><span class="sr">What to ask ${t.name}</span></button></article>`).join('');
  $('[data-team]').addEventListener('click', (e) => {
    const b = e.target.closest('.tm-t'); if (!b) return;
    const on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); b.closest('.tm').classList.toggle('open', on);
  });

  /* ------------------------------------------------------------------ journal */
  const POSTS = [
    { d: 'Oct 2026', r: '6 min read', t: 'The courtyard is still the best air-conditioner in town', x: 'Old Muscat houses cooled themselves with a hole in the middle. We measured how a modern courtyard behaves through a summer night, and what we would change next time (illustrative notes for this demo).' },
    { d: 'Aug 2026', r: '4 min read', t: 'Mashrabiya, redrawn for a 48°C afternoon', x: 'A screen is a sun-control device first and an ornament second. How we pick the hole size, depth and spacing for each façade, and why the pattern is never just decoration.' },
    { d: 'May 2026', r: '5 min read', t: 'What a building permit involves, step by step', x: 'From the first drawing set to the approval stamp: the documents, the usual questions, and the time we plan for each step, so clients know what to expect.' },
  ];
  $('[data-journal]').innerHTML = POSTS.map((p0, i) => `<article class="jc"><div class="jc-art">${Art.journal(i, `Sketch for: ${p0.t}`)}</div>
    <p class="mono"><span>${p0.d}</span><span>${p0.r}</span></p><h3>${p0.t}</h3>
    <button class="jc-more" type="button" aria-expanded="false" aria-controls="jx-${i}">Read excerpt <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
    <p class="jc-x" id="jx-${i}" hidden>${p0.x}</p></article>`).join('');
  $('[data-journal]').addEventListener('click', (e) => {
    const b = e.target.closest('.jc-more'); if (!b) return;
    const on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); $('#' + b.getAttribute('aria-controls')).hidden = !on;
    b.firstChild.textContent = on ? 'Hide excerpt ' : 'Read excerpt ';
  });
})();

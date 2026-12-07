// Falak Airways: the page. Wires the scroll film, the seat selection, and the sections below it.
import { SEATS, ROWS, seatById, store, matches } from '/templates/falak-air/demo/seats.js';
import { $, $$, clamp, esc, reduced, ui, t, omr, onLang, setLang, toast, openModal, closeModal } from '/templates/falak-air/demo/ui.js';
import { initBooking } from '/templates/falak-air/demo/booking.js';
import { initSections } from '/templates/falak-air/demo/sections.js';

const html = document.documentElement, params = new URLSearchParams(location.search);
const stage = $('#stage'), filmEl = $('#film'), canvas = $('#film-canvas'), seatui = $('#seats'), panel = $('#seat-panel'), dock = $('#seat-dock'), head = $('.seat-head'), tip = $('#tip');
const isPhone = () => innerWidth <= 760;

/* ============ film timeline ============ */
const ORDER = ['hero', 'glide', 'window', 'suite', 'economy', 'seats', 'view'];
const CH = { hero: 0, glide: 0.2, window: 0.385, suite: 0.525, economy: 0.67, seats: 0.82, view: 1 };
const WIN = { hero: [-1, 0.07], glide: [0.13, 0.27], window: [0.31, 0.41], suite: [0.49, 0.6], economy: [0.62, 0.71], seats: [0.745, 0.9], view: [0.95, 2] };
const EDGE = [0.1, 0.29, 0.45, 0.61, 0.725, 0.925];
let film = null, stepped = reduced.matches, stepIdx = 0, focusP = 0, pendingFocus = false;
const scrollP = () => { const r = filmEl.getBoundingClientRect(), span = r.height - stage.offsetHeight; return span > 4 ? clamp(-r.top / span) : 0; };
const getP = () => (stepped ? CH[ORDER[stepIdx]] : scrollP());
const chapEls = $$('[data-chap]').filter((el) => el !== seatui), navBtns = $$('#film-nav [data-goto]');

function goto(key, smooth = true) {
  const i = Math.max(0, ORDER.indexOf(key));
  if (stepped) {
    stepIdx = i;
    if (film) film.jump();
    const r = stage.getBoundingClientRect();
    if (r.top < -8 || r.top > innerHeight * 0.5) scrollTo({ top: scrollY + r.top - 44, behavior: 'auto' });
  } else {
    const r = filmEl.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + CH[key] * (r.height - stage.offsetHeight), behavior: smooth && !reduced.matches ? 'smooth' : 'auto' });
  }
  kick();
}
function openSeats3D(filter, focusSeat) {
  if (filter !== undefined) store.set({ filter }, 'ui');
  pendingFocus = !!focusSeat && !!store.selected;
  if (!pendingFocus) store.set({ focus: false }, 'ui');
  goto('seats');
  setTimeout(() => { const b = $('.seat[tabindex="0"]', dock); if (b && !panel.contains(document.activeElement)) b.focus({ preventScroll: true }); }, stepped ? 60 : 900);
}

const view = { cap: undefined, nav: -1, seatsOn: null, panelOn: null, off: -1 };
let raf = 0, stageVisible = true;
function frame() {
  raf = 0;
  const p = film ? film.progress : getP();
  // release a focused seat when the visitor scrolls on
  if (store.focus && store.selected) {
    if (p < 0.475 || p > 0.925 || (!stepped && Math.abs(scrollP() - focusP) > 0.045)) store.set({ focus: false }, 'ui');
  } else if (pendingFocus && Math.abs(p - CH.seats) < 0.012) { pendingFocus = false; if (store.selected) store.set({ focus: true }, 'ui'); }
  const panelOn = !!(store.focus && store.selected), seatsOn = p >= WIN.seats[0] && p <= WIN.seats[1];
  let cap = '';
  for (const k of ORDER) if (p >= WIN[k][0] && p <= WIN[k][1]) cap = k;
  if (panelOn && cap !== 'seats') cap = '';
  if (cap !== view.cap) {
    view.cap = cap; stage.dataset.ch = cap;
    for (const el of chapEls) { const on = el.dataset.chap === cap; el.classList.toggle('is-on', on); el.inert = !on; }
  }
  let nav = 0; for (const e of EDGE) if (p > e) nav++;
  if (nav !== view.nav) {
    view.nav = nav;
    navBtns.forEach((b, i) => { if (i === nav) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    $('#fn-prev').disabled = nav === 0; $('#fn-next').disabled = nav === ORDER.length - 1;
  }
  if (seatsOn !== view.seatsOn || panelOn !== view.panelOn) {
    view.seatsOn = seatsOn; view.panelOn = panelOn;
    const on = seatsOn || panelOn;
    seatui.classList.toggle('is-on', on); seatui.inert = !on;
    seatui.classList.toggle('has-panel', panelOn); seatui.classList.toggle('only-panel', panelOn && !seatsOn);
    head.hidden = dock.hidden = !seatsOn || panelOn;
    panel.hidden = !panelOn;
    insets();
  }
  const r = stage.getBoundingClientRect(), off = Math.round(clamp(r.bottom - innerHeight, 0, 60));
  if (off !== view.off) { view.off = off; stage.style.setProperty('--off', off + 'px'); }
  if (stageVisible) raf = requestAnimationFrame(frame);
}
const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
new IntersectionObserver((es) => { stageVisible = es[0].isIntersecting; kick(); }, { rootMargin: '60px' }).observe(stage);

function insets() {
  if (!film) return;
  const H = stage.offsetHeight, sr = stage.getBoundingClientRect();
  let r = 0, top = 0, bot = 0;
  if (view.panelOn) {
    if (isPhone()) bot = H - (panel.getBoundingClientRect().top - sr.top);
    else r = panel.offsetWidth + 40;
  } else if (view.seatsOn) {
    top = head.getBoundingClientRect().bottom - sr.top; bot = H - (dock.getBoundingClientRect().top - sr.top);
  }
  film.setInsets(r, bot - top + (view.seatsOn && !view.panelOn && !isPhone() ? stage.offsetWidth * 0.02 : 0), view.seatsOn && !view.panelOn ? Math.max(120, H - top - bot - 16) : 0);
}
new ResizeObserver(() => { insets(); kick(); }).observe(stage);
addEventListener('scroll', () => { kick(); const hdEl = $('#hd'); hdEl.classList.toggle('is-solid', filmEl.getBoundingClientRect().bottom < hdEl.offsetHeight + 30); }, { passive: true });

document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-goto]');
  if (g) { goto(g.dataset.goto); return; }
  const s = e.target.closest('[data-seats]');
  if (s) { openSeats3D(s.dataset.seats); return; }
  const a = e.target.closest('a[href="#seats"]');
  if (a) { e.preventDefault(); if (!$('#mnav').hidden) closeModal(); openSeats3D(); }
});
$('#fn-prev').addEventListener('click', () => goto(ORDER[Math.max(0, view.nav - 1)]));
$('#fn-next').addEventListener('click', () => goto(ORDER[Math.min(ORDER.length - 1, view.nav + 1)]));

/* ============ seat maps ============ */
const SLOT = {
  h: { economy: { F: 2, E: 3, D: 4, C: 6, B: 7, A: 8 }, business: { K: 2, G: 4, D: 5, A: 7 } },
  v: { economy: { A: 2, B: 3, C: 4, D: 6, E: 7, F: 8 }, business: { A: 2, D: 4, G: 5, K: 7 } }
};
const seatType = (s) => (s.cabin === 'business' ? t('kind.suite') : t('kind.' + s.kind) + (s.extra ? ', ' + t('extra') : ''));
const seatAria = (s) => (s.taken ? t('takenAria', s.id) : t('seatAria', s.id, seatType(s) + (s.price ? ', ' + omr(s.price) : '')));
const maps = [];
function buildMap(host, vertical, pickFocus) {
  const btns = new Map(), slot = SLOT[vertical ? 'v' : 'h'], prop = vertical ? 'gridColumn' : 'gridRow';
  const mk = (cls, txt) => { const d = document.createElement('div'); d.className = cls; if (txt != null) d.textContent = txt; return d; };
  host.setAttribute('role', 'group');
  for (const cab of ['business', 'economy']) {
    const g = mk('sm-cabin ' + (cab === 'business' ? 'sm-biz' : 'sm-eco')); g.setAttribute('role', 'group'); g.dataset.cab = cab;
    const letters = mk('sm-row sm-letters'); letters.setAttribute('aria-hidden', 'true');
    for (const [l, n] of Object.entries(slot[cab])) { const sp = document.createElement('span'); sp.textContent = l; sp.style[prop] = n; letters.append(sp); }
    g.append(letters);
    for (const row of ROWS.filter((r) => r.cabin === cab)) {
      const el = mk('sm-row' + (row.extra ? ' is-xl' : '')); el.setAttribute('role', 'group'); el.dataset.row = row.row;
      const n = document.createElement('span'); n.className = 'sm-n'; n.textContent = row.row; n.setAttribute('aria-hidden', 'true'); el.append(n);
      for (const s of SEATS.filter((q) => q.row === row.row)) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'seat'; b.dataset.id = s.id; b.tabIndex = -1; b.style[prop] = slot[cab][s.letter];
        if (s.taken) b.setAttribute('aria-disabled', 'true'); else b.setAttribute('aria-pressed', 'false');
        el.append(b); btns.set(s.id, b);
      }
      g.append(el);
    }
    host.append(g);
    if (cab === 'business') { const d = mk('sm-div'); d.setAttribute('aria-hidden', 'true'); host.append(d); }
  }
  const setTab = (id) => { for (const [k, b] of btns) b.tabIndex = k === id ? 0 : -1; };
  let tabId = (SEATS.find((s) => !s.taken) || SEATS[0]).id;
  host.addEventListener('click', (e) => {
    const b = e.target.closest('.seat'); if (!b) return;
    const s = seatById(b.dataset.id); tabId = s.id; setTab(tabId);
    if (s.taken) { toast(t('taken', s.id)); return; }
    store.set({ selected: s.id, focus: pickFocus && !!film, hover: null }, 'map');
    if (pickFocus) { focusP = scrollP(); requestAnimationFrame(() => requestAnimationFrame(() => { if (!panel.hidden) panel.focus({ preventScroll: true }); })); }
  });
  host.addEventListener('keydown', (e) => {
    const b = e.target.closest('.seat'); if (!b) return;
    const s = seatById(b.dataset.id), k = e.key; let dz = 0, dx = 0;
    if (vertical) { dz = k === 'ArrowDown' ? 1 : k === 'ArrowUp' ? -1 : 0; dx = k === 'ArrowRight' ? 1 : k === 'ArrowLeft' ? -1 : 0; } else { dz = k === 'ArrowRight' ? 1 : k === 'ArrowLeft' ? -1 : 0; dx = k === 'ArrowUp' ? 1 : k === 'ArrowDown' ? -1 : 0; }
    if (!dz && !dx) return;
    e.preventDefault();
    let to = null;
    if (dz) { const row = ROWS[ROWS.findIndex((r) => r.row === s.row) + dz]; if (row) to = SEATS.filter((q) => q.row === row.row).sort((a, c) => Math.abs(a.x - s.x) - Math.abs(c.x - s.x))[0]; } else { const inRow = SEATS.filter((q) => q.row === s.row).sort((a, c) => a.x - c.x); to = inRow[inRow.indexOf(s) + dx]; }
    if (to) { tabId = to.id; setTab(tabId); btns.get(to.id).focus(); }
  });
  const hov = (e) => { const b = e.target.closest && e.target.closest('.seat'); const s = b && seatById(b.dataset.id); store.set({ hover: s && !s.taken ? s.id : null }, 'map'); };
  host.addEventListener('pointerover', hov); host.addEventListener('focusin', hov);
  host.addEventListener('pointerleave', () => store.set({ hover: null }, 'map')); host.addEventListener('focusout', () => store.set({ hover: null }, 'map'));
  const api = {
    host, btns,
    labels() { host.setAttribute('aria-label', $('.dock-title').textContent); for (const g of $$('.sm-cabin', host)) g.setAttribute('aria-label', t('cabin.' + g.dataset.cab)); for (const r of $$('.sm-row[data-row]', host)) r.setAttribute('aria-label', t('rowAria', r.dataset.row)); for (const [id, b] of btns) b.setAttribute('aria-label', seatAria(seatById(id))); },
    refresh() {
      if (store.selected) tabId = store.selected;
      for (const [id, b] of btns) {
        const s = seatById(id);
        if (!s.taken) b.setAttribute('aria-pressed', String(store.selected === id));
        b.classList.toggle('is-dim', !matches(s, store.filter) && store.selected !== id);
        b.classList.toggle('is-hover', store.hover === id);
        b.tabIndex = id === tabId ? 0 : -1;
      }
    },
    reveal(id) { const b = btns.get(id), sc = host.parentElement; if (b && sc.scrollWidth > sc.clientWidth + 4) sc.scrollTo({ left: b.offsetLeft + b.parentElement.offsetLeft - sc.clientWidth / 2, behavior: reduced.matches ? 'auto' : 'smooth' }); }
  };
  maps.push(api); api.labels(); api.refresh();
  return api;
}
const dockMap = buildMap($('#smap'), false, true);
const dlgMap = buildMap($('#smap2'), true, false);
// on small screens the plan scrolls sideways and the 3D cabin follows it
const sc = $('#smap-scroll');
sc.addEventListener('scroll', () => { if (!film || sc.scrollWidth <= sc.clientWidth + 4) return; film.setMapZ(2.4 + (sc.scrollLeft / (sc.scrollWidth - sc.clientWidth)) * 14); }, { passive: true });

/* ----- filters ----- */
const chips = $$('.chip[data-filter]');
for (const c of chips) c.addEventListener('click', () => {
  const f = store.filter === c.dataset.filter ? null : c.dataset.filter;
  store.set({ filter: f }, 'ui');
  const first = f && SEATS.find((s) => matches(s, f) && !s.taken);
  if (first) { dockMap.reveal(first.id); if (film) film.setMapZ(first.z); }
});

/* ----- the open seat ----- */
let mode = 'relax';
function features(s) {
  const f = t('feat');
  return s.cabin === 'business' ? [f.bed, s.window ? f.suiteWin : f.suiteMid, f.aisleAccess, f.kit] : [s.kind === 'window' ? f.win : s.kind === 'aisle' ? f.aisle : f.middle, s.extra ? f.xl : f.pitch, f.screen, f.meal];
}
function renderPanel() {
  const s = store.selected && seatById(store.selected);
  if (!s) { panel.innerHTML = ''; return; }
  const biz = s.cabin === 'business', modes = biz ? ['seat', 'dine', 'bed'] : ['seat', 'relax', 'dine'];
  if (!modes.includes(mode)) mode = biz ? 'bed' : 'relax';
  panel.tabIndex = -1;
  panel.innerHTML = `<div class="sp-top"><div><p class="sp-kicker">${esc(t('cabin.' + s.cabin))}${s.extra ? ' · ' + esc(t('extra')) : ''}</p><h2 class="sp-id" id="sp-id">${s.id}</h2><p class="sp-type">${esc(biz ? t('kind.suite') : t('kind.' + s.kind))}</p></div>
    <button class="tool sp-x" type="button" data-act="back" aria-label="${esc(t('close'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
    <ul class="sp-feats">${features(s).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="sp-price"><span>${esc(biz ? t('priceBiz') : t('priceEco'))}<br><small>${esc(biz ? '' : t('freeFlex'))}</small></span><b>${esc(biz ? t('included') : omr(s.price))}</b></p>
    ${film && film.setMode ? `<div class="sp-modes"><p>${esc(t('modes'))}</p><div class="seg" role="group" aria-label="${esc(t('modes'))}">${modes.map((m) => `<button type="button" data-mode="${m}" aria-pressed="${m === mode}">${esc(t('mode.' + (m === 'dine' && !biz ? 'tray' : m)))}</button>`).join('')}</div></div>` : ''}
    <div class="sp-act"><button class="btn btn-gold" type="button" data-act="keep">${esc(t('keep'))}</button><button class="btn btn-line" type="button" data-act="back">${esc(t('back'))}</button></div>`;
}
panel.addEventListener('click', (e) => {
  const m = e.target.closest('[data-mode]');
  if (m) { mode = m.dataset.mode; if (film) film.setMode(mode); for (const b of $$('[data-mode]', panel)) b.setAttribute('aria-pressed', String(b === m)); return; }
  const a = e.target.closest('[data-act]'); if (!a) return;
  const id = store.selected;
  if (a.dataset.act === 'keep') { store.set({ focus: false }, 'ui'); toast(t('kept', id)); $('#book').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth' }); $('#bk-main').focus({ preventScroll: true }); } else {
    store.set({ focus: false }, 'ui');
    requestAnimationFrame(() => requestAnimationFrame(() => { const b = dockMap.btns.get(id); if (b && !dock.hidden) b.focus({ preventScroll: true }); }));
  }
});
panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); $('[data-act="back"]', panel).click(); } });

const hint = $('#seat-hint');
let prev = { selected: null, focus: false, filter: null };
store.on((st, src) => {
  for (const m of maps) m.refresh();
  if (st.selected !== prev.selected) { mode = st.selected && seatById(st.selected).cabin === 'business' ? 'bed' : 'relax'; renderPanel(); if (st.selected && src !== 'map') dockMap.reveal(st.selected); if (st.selected) hint.textContent = t('yours', st.selected); booking.refresh(); dlgInfo(); }
  if (st.focus && !prev.focus) { focusP = scrollP(); if (st.selected === prev.selected) { mode = seatById(st.selected).cabin === 'business' ? 'bed' : 'relax'; renderPanel(); } }
  if (st.filter !== prev.filter) for (const c of chips) c.setAttribute('aria-pressed', String(c.dataset.filter === st.filter));
  prev = { selected: st.selected, focus: st.focus, filter: st.filter };
  // tooltip over the 3D cabin
  const h = st.hover && src === 'film' ? seatById(st.hover) : null;
  tip.classList.toggle('is-on', !!h);
  if (h) tip.textContent = `${h.id} · ${seatType(h)}${h.price ? ' · ' + omr(h.price) : ''}`;
  kick();
});
stage.addEventListener('pointermove', (e) => { if (!tip.classList.contains('is-on')) return; const r = stage.getBoundingClientRect(); tip.style.transform = `translate(${Math.min(e.clientX - r.left + 16, r.width - 230)}px, ${e.clientY - r.top + 18}px)`; }, { passive: true });

/* ----- seat plan dialog (used from the booking) ----- */
function dlgInfo() { const s = store.selected && seatById(store.selected); $('#seat-dlg-info').textContent = s ? t('seatIs', s.id, seatType(s)) + (s.price ? ' · ' + omr(s.price) : '') : t('noSeat'); }
function openSeatDialog(opener) { dlgInfo(); openModal($('#seat-dlg'), opener); const b = $('.seat[tabindex="0"]', $('#smap2')); if (b) b.focus(); }

/* ============ sections ============ */
const booking = initBooking({ openSeats3D, openSeatDialog });
initSections({ booking, openSeats3D });

/* ============ header: menu, language, sound ============ */
const burger = $('#burger'), mnav = $('#mnav');
burger.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'true'); openModal(mnav, burger, () => burger.setAttribute('aria-expanded', 'false')); });
mnav.addEventListener('click', (e) => { if (e.target.closest('a') && !mnav.hidden) closeModal(); });

const langBtn = $('#lang');
langBtn.addEventListener('click', () => setLang(ui.lang === 'en' ? 'ar' : 'en'));
onLang((lang) => {
  langBtn.textContent = t('langBtn'); langBtn.setAttribute('aria-label', t('langLabel')); langBtn.lang = lang === 'en' ? 'ar' : 'en';
  for (const m of maps) m.labels();
  renderPanel(); dlgInfo();
  if (film && film.refit) requestAnimationFrame(() => film.refit());
  hint.textContent = store.selected ? t('yours', store.selected) : hint.textContent;
});

let actx = null, master = null;
const soundBtn = $('#sound');
soundBtn.addEventListener('click', () => {
  const on = soundBtn.getAttribute('aria-pressed') !== 'true';
  soundBtn.setAttribute('aria-pressed', String(on));
  try {
    if (on && !actx) {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      const len = actx.sampleRate * 3, buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
      let b = 0; for (let i = 0; i < len; i++) { b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = b * 3.2; }
      for (let i = 0; i < 2000; i++) { const k = i / 2000; d[i] = d[i] * k + d[len - 2000 + i] * (1 - k); }
      const src = actx.createBufferSource(); src.buffer = buf; src.loop = true; src.loopEnd = (len - 2000) / actx.sampleRate;
      const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
      const hum = actx.createOscillator(); hum.frequency.value = 92; const hg = actx.createGain(); hg.gain.value = 0.02;
      master = actx.createGain(); master.gain.value = 0;
      src.connect(lp).connect(master); hum.connect(hg).connect(master); master.connect(actx.destination); src.start(); hum.start();
    }
    if (actx) { if (on) actx.resume(); master.gain.cancelScheduledValues(actx.currentTime); master.gain.setTargetAtTime(on ? 0.5 : 0, actx.currentTime, 0.5); if (!on) setTimeout(() => { if (soundBtn.getAttribute('aria-pressed') !== 'true') actx.suspend(); }, 1800); }
  } catch (err) { /* no audio available: the toggle simply stays silent */ }
  toast(t(on ? 'soundOn' : 'soundOff'));
});
document.addEventListener('visibilitychange', () => { if (actx && soundBtn.getAttribute('aria-pressed') === 'true') { if (document.hidden) actx.suspend(); else actx.resume(); } });

/* ============ start ============ */
function applyStepped() {
  stepped = reduced.matches;
  html.classList.toggle('is-stepped', stepped);
  if (stepped) { let n = 0; const p = scrollP(); for (const e of EDGE) if (p > e) n++; stepIdx = n; }
  if (film) { film.setCalm(stepped); film.jump(); }
  kick();
}
reduced.addEventListener('change', applyStepped);

async function useStills() {
  html.classList.add('no-gl');
  const m = await import('/templates/falak-air/demo/stills.js');
  film = m.initStills({ host: $('#stills'), stage, calm: stepped });
  film.setProgressSource(getP); film.start();
  stage.classList.add('is-ready');
  renderPanel(); insets(); kick();
}
async function boot() {
  html.classList.toggle('is-stepped', stepped);
  setLang(params.get('lang') === 'ar' ? 'ar' : 'en');
  kick();
  let gl = !params.has('nogl');
  if (gl) { try { const c = document.createElement('canvas'), ctx = c.getContext('webgl2'); gl = !!ctx; const lose = ctx && ctx.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); } catch (e) { gl = false; } }
  if (gl) {
    try {
      const m = await import('/templates/falak-air/demo/film.js');
      const mobile = matchMedia('(max-width: 820px)').matches || (matchMedia('(pointer: coarse)').matches && innerWidth < 1100);
      film = m.initFilm({ canvas, stage, mobile, calm: stepped, onTaken: (s) => toast(t('taken', s.id)), onReady: () => stage.classList.add('is-ready') });
      film.setProgressSource(getP); film.jump(); film.start();
      stage.addEventListener('falak:glfail', () => { film = null; useStills(); toast(t('glFail')); }, { once: true });
    } catch (e) { film = null; }
  }
  if (!film) await useStills();
  insets(); kick();
  if (location.hash === '#seats') openSeats3D();
}
boot();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (film && film.refit) film.refit(); });

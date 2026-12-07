/* Mirage Fest — line-up, timetable and my schedule, tickets, merch, cart, checkout, site map. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const FX = window.MirageFX;
  const ART = window.MirageArt;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* private mode: keep it in memory */ } },
  };
  const omr = (n) => `${n.toFixed(3)} OMR`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const starSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9Z"/></svg>';
  const playSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  const pauseSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>';
  const heartSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
  const xSVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13"/></svg>';

  /* ================================================================ toasts */
  const toastBox = $('[data-toasts]');
  function toast(msg, warn) {
    const host = $('dialog[open]') || document.body;
    if (toastBox.parentElement !== host) host.append(toastBox);
    const t = document.createElement('div');
    t.className = 'toast' + (warn ? ' warn' : '');
    t.innerHTML = `<i aria-hidden="true"></i><span></span>`;
    t.querySelector('span').textContent = msg;
    toastBox.append(t);
    setTimeout(() => t.remove(), warn ? 5200 : 3200);
    while (toastBox.children.length > 3) toastBox.firstChild.remove();
  }

  /* ================================================================ data */
  const STAGES = {
    dune: { name: 'Dune Stage', short: 'Dune', c: '#c9b8ff', note: 'Main stage' },
    tide: { name: 'Tide Tent', short: 'Tide', c: '#3ef2d0', note: 'By the water' },
    halo: { name: 'Halo Dome', short: 'Halo', c: '#ff8fd0', note: 'Light and ambient' },
  };
  const NIGHTS = { thu: 'Thu 18 Feb', fri: 'Fri 19 Feb' };
  const GENRE = { house: 'Liquid house', techno: 'Techno', ambient: 'Ambient', disco: 'Disco', breaks: 'Breaks', dub: 'Dub' };
  const raw = [
    ['thu', 'dune', 'Ghaf Radio', '17:30', '18:45', 'disco'], ['thu', 'dune', 'Opal Tide Collective', '19:15', '20:30', 'house'],
    ['thu', 'dune', 'Velvet Haboob', '21:00', '22:30', 'techno'], ['thu', 'dune', 'Neon Dhow', '23:00', '01:00', 'house', 1],
    ['thu', 'tide', 'Sabkha Sound System', '17:00', '18:00', 'dub'], ['thu', 'tide', 'Kite & Comet', '18:15', '19:30', 'breaks'],
    ['thu', 'tide', 'Prism Falaj', '19:45', '21:00', 'disco'], ['thu', 'tide', 'Lantern Fish Choir', '21:15', '22:45', 'ambient'],
    ['thu', 'tide', 'Mirrorsand', '23:00', '00:30', 'techno'], ['thu', 'tide', 'Low Tide Lovers', '00:45', '02:00', 'dub'],
    ['thu', 'halo', 'Frankincense Orbit', '18:00', '19:30', 'ambient'], ['thu', 'halo', 'Salt & Satellite', '20:00', '21:30', 'ambient'],
    ['thu', 'halo', 'Moon Majlis', '22:00', '23:30', 'dub'], ['thu', 'halo', 'Pearl Diver Drone', '00:00', '02:00', 'ambient'],
    ['fri', 'dune', 'Sunfade Twins', '17:30', '18:45', 'disco'], ['fri', 'dune', 'Coral Static', '19:15', '20:30', 'breaks'],
    ['fri', 'dune', 'Juniper Voltage', '21:00', '22:30', 'house'], ['fri', 'dune', 'Halcyon Wadi', '23:00', '01:00', 'techno', 1],
    ['fri', 'tide', 'Dhow Disco Club', '17:00', '18:15', 'disco'], ['fri', 'tide', 'Basalt Bloom', '18:30', '19:45', 'breaks'],
    ['fri', 'tide', 'Zephyr Loop', '20:00', '21:15', 'house'], ['fri', 'tide', 'Iris Khareef', '21:30', '23:00', 'techno'],
    ['fri', 'tide', 'Tidal Archive', '23:15', '00:30', 'dub'], ['fri', 'tide', 'Night Souq Sound', '00:45', '02:00', 'house'],
    ['fri', 'halo', 'Glasswing', '18:00', '19:30', 'ambient'], ['fri', 'halo', 'Loom of Dunes', '20:00', '21:30', 'ambient'],
    ['fri', 'halo', 'Sable Orchid', '22:00', '23:30', 'dub'], ['fri', 'halo', 'Last Light Ensemble', '00:00', '02:00', 'ambient'],
  ];
  const mins = (hm) => { const [h, m] = hm.split(':').map(Number); return ((h < 12 ? h + 24 : h) - 17) * 60 + m; };
  const ACTS = raw.map(([night, stage, name, a, b, style, head], i) => {
    const r = ART.seeded(name);
    return { id: 'a' + i, night, stage, name, a, b, s: mins(a), e: mins(b), style, head: !!head, tr: Math.floor(r() * 5) - 2 };
  });
  const byId = Object.fromEntries(ACTS.map((x) => [x.id, x]));
  const BLURB = {
    'Neon Dhow': 'Closes Thursday with two hours of warm, rolling house under the chrome canopy.',
    'Halcyon Wadi': 'Closes Friday with hypnotic techno and a laser show aimed at the mountains.',
  };

  /* ================================================================ audio UI */
  const nowEl = $('[data-now]');
  let lastAudio = null;
  document.addEventListener('mf:audio', (e) => { lastAudio = e.detail; });
  function syncAudioUI(d) {
    const playing = d ? d.playing : (FX && FX.playing);
    const style = d ? d.style : (FX ? FX.style : 'house');
    const label = d ? d.label : '';
    $$('[data-listen]').forEach((b) => b.setAttribute('aria-pressed', String(!!playing)));
    $$('[data-listen-text]').forEach((s) => { s.textContent = playing ? 'Pause' : 'Listen'; });
    $$('[data-style]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.style === style)));
    $$('.pv').forEach((b) => {
      const on = !!playing && label === byId[b.dataset.act].name;
      b.setAttribute('aria-pressed', String(on));
      b.innerHTML = (on ? pauseSVG : playSVG) + `<span>${on ? 'Playing' : 'Preview'}</span>`;
      const card = b.closest('.lu, .hl'); if (card) card.classList.toggle('playing', on);
    });
    $$('.set').forEach((b) => b.classList.toggle('now-playing', !!playing && label === byId[b.dataset.act].name));
    if (nowEl) {
      if (playing && d) nowEl.innerHTML = `Now playing <b>${esc(d.styleName)}</b> · ${d.bpm} BPM${label ? `, a loop in the style of <b>${esc(label)}</b>` : ''}. Made live in your browser.`;
      else nowEl.textContent = 'Sound is off. Press listen for a synth loop made live in your browser.';
    }
  }
  document.addEventListener('mf:audio', (e) => syncAudioUI(e.detail));
  async function startAudio(style, label, tr) {
    if (!FX) return;
    const ok = await FX.play(style, label, tr);
    if (!ok) toast('This browser cannot play generated sound, but everything else works.', true);
  }
  $$('[data-listen]').forEach((b) => b.addEventListener('click', () => {
    if (!FX) return;
    if (FX.playing) FX.stop(); else startAudio(FX.style);
  }));
  $$('[data-style]').forEach((b) => b.addEventListener('click', () => startAudio(b.dataset.style)));
  const vol = $('[data-vol]');
  if (vol) vol.addEventListener('input', () => FX && FX.setVolume(vol.value / 100));
  function preview(act) {
    if (!FX) return;
    if (FX.playing && FX.label === act.name) { FX.stop(); return; }
    startAudio(act.style, act.name, act.tr);
  }

  /* ================================================================ schedule state */
  let starred = new Set(store.get('mf-sched', []).filter((x) => byId[x]));
  function clashes() {
    const out = {};
    const list = [...starred].map((x) => byId[x]);
    list.forEach((a) => list.forEach((b) => {
      if (a !== b && a.night === b.night && a.s < b.e && b.s < a.e) (out[a.id] = out[a.id] || []).push(b);
    }));
    return out;
  }
  function toggleStar(id) {
    const act = byId[id];
    if (starred.has(id)) { starred.delete(id); toast(`Removed ${act.name} from my schedule`); }
    else {
      starred.add(id);
      const c = clashes()[id];
      if (c) toast(`Clash: ${act.name} overlaps ${c.map((x) => x.name).join(' and ')}`, true);
      else toast(`Added ${act.name} to my schedule`);
    }
    store.set('mf-sched', [...starred]);
    renderStars(); renderTT(); renderSchedule();
    const pop = $$(`.star[data-act="${id}"]`); pop.forEach((b) => { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); });
  }
  function renderStars() {
    $$('.star[data-act]').forEach((b) => {
      const on = starred.has(b.dataset.act);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  /* ================================================================ line-up */
  const luGrid = $('[data-lu-grid]');
  const lu = { day: 'all', stage: 'all' };
  function actButtons(a) {
    return `<div class="card-act"><button type="button" class="pv" data-act="${a.id}" aria-pressed="false" aria-label="Preview a loop in the style of ${esc(a.name)}">${playSVG}<span>Preview</span></button>`
      + `<button type="button" class="star" data-act="${a.id}" aria-pressed="false" aria-label="Star ${esc(a.name)} for my schedule">${starSVG}</button></div>`;
  }
  function artHTML(a) {
    return `<div class="art" style="--g:${ART.artist(a.name)}"><svg aria-hidden="true"><use href="#ripple"/></svg><span class="mono" aria-hidden="true">${esc(ART.initials(a.name))}</span><span class="genre">${GENRE[a.style]}</span></div>`;
  }
  function renderHeadliners() {
    $('[data-headliners]').innerHTML = ACTS.filter((a) => a.head).map((a) => `<article class="hl">${artHTML(a)}<div><p class="hl-day">Headliner · ${NIGHTS[a.night]} · ${STAGES[a.stage].short} ${a.a}</p><h3>${esc(a.name)}</h3><p>${esc(BLURB[a.name] || '')}</p>${actButtons(a)}</div></article>`).join('');
  }
  function renderLineup() {
    const list = ACTS.filter((a) => !a.head && (lu.day === 'all' || a.night === lu.day) && (lu.stage === 'all' || a.stage === lu.stage));
    luGrid.innerHTML = list.length ? list.map((a) => `<li class="lu">${artHTML(a)}<h3>${esc(a.name)}</h3><p class="slot">${NIGHTS[a.night].slice(0, 6)} · ${STAGES[a.stage].short} · ${a.a}–${a.b}</p>${actButtons(a)}</li>`).join('')
      : '<li class="lu-empty">No acts match. Try another night or stage.</li>';
    const heads = ACTS.filter((a) => a.head && (lu.day === 'all' || a.night === lu.day) && (lu.stage === 'all' || a.stage === lu.stage)).length;
    $('[data-lu-count]').textContent = `Showing ${list.length + heads} of ${ACTS.length} acts`;
    renderStars(); syncAudioUI(lastAudio);
  }
  $$('[data-lu-day]').forEach((b) => b.addEventListener('click', () => {
    lu.day = b.dataset.luDay; $$('[data-lu-day]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); renderLineup();
  }));
  $$('[data-lu-stage]').forEach((b) => b.addEventListener('click', () => {
    lu.stage = b.dataset.luStage; $$('[data-lu-stage]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); renderLineup();
  }));
  document.addEventListener('click', (e) => {
    const pv = e.target.closest('.pv'); if (pv) { preview(byId[pv.dataset.act]); return; }
    const st = e.target.closest('.star[data-act]'); if (st) { toggleStar(st.dataset.act); return; }
    const set = e.target.closest('.set'); if (set) { toggleStar(set.dataset.act); const again = $(`.set[data-act="${set.dataset.act}"]`); if (again) again.focus(); }
  });

  /* ================================================================ timetable */
  const tt = $('[data-tt]');
  let ttNight = 'thu';
  function renderTT() {
    const cl = clashes();
    let h = '<div class="tt-st" style="grid-row:1;grid-column:1"><span>Stage</span></div>';
    for (let k = 0; k < 9; k++) h += `<div class="tt-hr" style="grid-column:${2 + k * 4} / span 4">${String((17 + k) % 24).padStart(2, '0')}:00</div>`;
    Object.entries(STAGES).forEach(([key, st], r) => {
      const row = r + 2;
      h += `<div class="tt-st" style="grid-row:${row}"><b>${st.name}</b><span>${st.note}</span></div><div class="tt-lane" style="grid-row:${row}" aria-hidden="true"></div>`;
      ACTS.filter((a) => a.night === ttNight && a.stage === key).forEach((a) => {
        const on = starred.has(a.id), c = cl[a.id];
        const cls = 'set' + (c ? ' clash' : '');
        h += `<button type="button" class="${cls}" style="grid-row:${row};grid-column:${2 + a.s / 15} / ${2 + a.e / 15};--c:${st.c}" data-act="${a.id}" aria-pressed="${on}">`
          + `<b>${esc(a.name)}</b><span>${a.a}–${a.b}</span>${starSVG.replace('<svg', '<svg class="st-ico"')}`
          + `<span class="sr">, ${st.name}. ${c ? `Clashes with ${esc(c.map((x) => x.name).join(' and '))}.` : ''}</span></button>`;
      });
    });
    tt.innerHTML = h;
    if (lastAudio) syncAudioUI(lastAudio);
  }
  const ttTabs = $$('[data-tt-night]');
  function selectNight(b, focus) {
    ttNight = b.dataset.ttNight;
    ttTabs.forEach((x) => { const on = x === b; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; });
    $('#tt-panel').setAttribute('aria-labelledby', b.id);
    if (focus) b.focus();
    renderTT();
  }
  ttTabs.forEach((b, i) => {
    b.addEventListener('click', () => selectNight(b));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); selectNight(ttTabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + ttTabs.length) % ttTabs.length], true); }
    });
  });

  /* ================================================================ my schedule */
  function renderSchedule() {
    const cl = clashes();
    const list = [...starred].map((x) => byId[x]).sort((a, b) => (a.night === b.night ? a.s - b.s : a.night === 'thu' ? -1 : 1));
    const n = Object.keys(cl).length;
    const pairs = new Set(); Object.entries(cl).forEach(([a, bs]) => bs.forEach((b) => pairs.add([a, b.id].sort().join())));
    $('[data-ms-sum]').textContent = list.length ? `${list.length} set${list.length > 1 ? 's' : ''} starred${pairs.size ? ` · ${pairs.size} clash${pairs.size > 1 ? 'es' : ''} to sort out` : ' · no clashes'}` : '';
    $('[data-ms-clear]').hidden = !list.length;
    const box = $('[data-ms-list]');
    if (!list.length) { box.innerHTML = '<p class="ms-empty">Nothing starred yet. Tap a set in the grid or the star on an artist card. Try starring two sets that overlap to see a clash warning.</p>'; return; }
    let h = '';
    ['thu', 'fri'].forEach((nt) => {
      const items = list.filter((a) => a.night === nt); if (!items.length) return;
      h += `<p class="ms-night">${NIGHTS[nt]}</p><ul class="ms-list">`;
      items.forEach((a) => {
        const c = cl[a.id];
        h += `<li class="ms-item${c ? ' clash' : ''}"><time>${a.a}</time><div><b>${esc(a.name)}</b><small>${STAGES[a.stage].name} · until ${a.b}</small>${c ? `<span class="warn">Clashes with ${esc(c.map((x) => x.name).join(', '))}</span>` : ''}</div><button type="button" class="ms-x" data-unstar="${a.id}" aria-label="Remove ${esc(a.name)} from my schedule">${xSVG}</button></li>`;
      });
      h += '</ul>';
    });
    box.innerHTML = h;
    void n;
  }
  $('[data-ms-list]').addEventListener('click', (e) => { const b = e.target.closest('[data-unstar]'); if (b) toggleStar(b.dataset.unstar); });
  $('[data-ms-clear]').addEventListener('click', () => { starred.clear(); store.set('mf-sched', []); renderStars(); renderTT(); renderSchedule(); toast('My schedule cleared'); $('#ms-title').setAttribute('tabindex', '-1'); $('#ms-title').focus(); });

  /* ================================================================ cart state */
  let cart = store.get('mf-cart', []).filter((x) => x && x.key && x.qty > 0);
  let promo = store.get('mf-promo', '');
  const PROMOS = { MIRAGE10: { pct: 10, label: '10% off your order' } };
  const FREE_OVER = 20, DELIVERY = 1.5;
  const saveCart = () => { store.set('mf-cart', cart); store.set('mf-promo', promo); };
  function addToCart(item) {
    const found = cart.find((x) => x.key === item.key);
    if (found) found.qty = Math.min(found.max || 10, found.qty + item.qty); else cart.push(item);
    saveCart(); renderCart(); bumpBadge();
    toast(`Added ${item.qty} × ${item.name}${item.variant ? ` (${item.variant})` : ''} to your cart`);
  }
  function totals(method) {
    const sub = cart.reduce((s, x) => s + x.price * x.qty, 0);
    const merchSub = cart.filter((x) => x.type === 'merch').reduce((s, x) => s + x.price * x.qty, 0);
    const p = PROMOS[promo];
    const disc = p ? Math.round(sub * p.pct) / 100 : 0;
    const hasMerch = merchSub > 0;
    const del = hasMerch && method === 'deliver' && merchSub < FREE_OVER ? DELIVERY : 0;
    return { sub, merchSub, disc, del, hasMerch, hasTickets: cart.some((x) => x.type !== 'merch'), total: Math.max(0, sub - disc + del), count: cart.reduce((s, x) => s + x.qty, 0) };
  }
  function bumpBadge() { $$('[data-cart-count]').forEach((b) => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }); }
  const cartDlg = $('#cart');
  function picFor(x) {
    if (x.type === 'merch') { const p = MERCH.find((m) => m.id === x.id); return `<div class="ci-pic" aria-hidden="true">${ART.merch(p, x.hex)}</div>`; }
    const ico = x.type === 'ticket' ? '<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4Z"/><path d="M14 7v10" stroke-dasharray="2 2"/>' : ADDON_ICONS[x.id];
    return `<div class="ci-pic tk" aria-hidden="true"><svg viewBox="0 0 24 24">${ico}</svg></div>`;
  }
  function renderCart() {
    const t = totals('collect');
    $$('[data-cart-count]').forEach((b) => { b.textContent = t.count; });
    $$('[data-open-cart].hb-cart').forEach((b) => b.setAttribute('aria-label', `Open cart, ${t.count} item${t.count === 1 ? '' : 's'}`));
    const body = $('[data-cart-body]'), foot = $('[data-cart-foot]');
    if (!cart.length) {
      body.innerHTML = `<div class="empty"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 4h2.6l2.3 11h9.8l2.1-8H7.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="10" cy="19.5" r="1.4" fill="currentColor"/><circle cx="17" cy="19.5" r="1.4" fill="currentColor"/></svg><p>Your cart is empty.</p><a class="btn btn-iri btn-sm" href="#tickets" data-close-cart>Find tickets</a></div>`;
      foot.innerHTML = '';
      return;
    }
    body.innerHTML = cart.map((x, i) => `<div class="ci">${picFor(x)}<div><h3>${esc(x.name)}</h3><small>${esc(x.variant || '')}</small><div class="qty" role="group" aria-label="Quantity for ${esc(x.name)}"><button type="button" data-ci-dec="${i}" aria-label="One less" ${x.qty <= 1 ? 'disabled' : ''}>−</button><span aria-live="polite">${x.qty}</span><button type="button" data-ci-inc="${i}" aria-label="One more" ${x.qty >= (x.max || 10) ? 'disabled' : ''}>+</button></div></div><div class="ci-r"><b>${omr(x.price * x.qty)}</b><button type="button" class="rm" data-ci-rm="${i}">Remove<span class="sr"> ${esc(x.name)}</span></button></div></div>`).join('');
    const pct = t.hasMerch ? Math.min(100, (t.merchSub / FREE_OVER) * 100) : 0;
    foot.innerHTML = `<form class="promo" data-promo novalidate><label class="sr" for="promo-in">Promo code</label><input id="promo-in" placeholder="Promo code (try MIRAGE10)" value="${esc(promo)}" autocomplete="off"><button class="btn btn-ghost btn-sm" type="submit">Apply</button></form>
<p class="promo-msg" data-promo-msg aria-live="polite">${PROMOS[promo] ? `${promo} applied: ${PROMOS[promo].label}` : ''}</p>
${t.hasMerch ? `<div class="free-bar">${t.merchSub >= FREE_OVER ? 'Your merch qualifies for free delivery in Muscat.' : `Add ${omr(FREE_OVER - t.merchSub)} more merch for free delivery, or collect free at the merch tent.`}<div class="bar"><i style="--p:${pct}%"></i></div></div>` : ''}
<div class="sums"><div><span>Subtotal</span><span>${omr(t.sub)}</span></div>${t.disc ? `<div class="disc"><span>Promo ${esc(promo)}</span><span>−${omr(t.disc)}</span></div>` : ''}<div><span>${t.hasMerch ? 'Delivery' : 'E-tickets'}</span><span>${t.hasMerch ? 'Chosen at checkout' : 'Free'}</span></div><div class="tot"><span>Total</span><span>${omr(t.total)}</span></div></div>
<button class="btn btn-iri" type="button" data-checkout>Checkout</button>`;
  }
  cartDlg.addEventListener('click', (e) => {
    if (e.target === cartDlg) { cartDlg.close(); return; }
    const d = e.target.closest('[data-ci-dec]'), inc = e.target.closest('[data-ci-inc]'), rm = e.target.closest('[data-ci-rm]');
    if (d) { cart[+d.dataset.ciDec].qty--; saveCart(); renderCart(); focusAfter(`[data-ci-dec="${d.dataset.ciDec}"]`); }
    if (inc) { const x = cart[+inc.dataset.ciInc]; x.qty = Math.min(x.max || 10, x.qty + 1); saveCart(); renderCart(); focusAfter(`[data-ci-inc="${inc.dataset.ciInc}"]`); }
    if (rm) { const x = cart.splice(+rm.dataset.ciRm, 1)[0]; saveCart(); renderCart(); toast(`Removed ${x.name}`); const c = $('#cart .x'); if (c) c.focus(); }
    if (e.target.closest('[data-checkout]')) { cartDlg.close(); openCheckout(); }
    if (e.target.closest('[data-close-cart]')) cartDlg.close();
  });
  function focusAfter(sel) { const el = $(sel, cartDlg); if (el && !el.disabled) el.focus(); else { const c = $('#cart .x'); if (c) c.focus(); } }
  cartDlg.addEventListener('submit', (e) => {
    if (!e.target.matches('[data-promo]')) return;
    e.preventDefault();
    const code = $('#promo-in').value.trim().toUpperCase();
    const msg = () => $('[data-promo-msg]');
    if (!code) { promo = ''; saveCart(); renderCart(); return; }
    if (PROMOS[code]) { promo = code; saveCart(); renderCart(); $('#promo-in').focus(); }
    else { const m = msg(); m.textContent = `“${code}” is not a valid code. Try MIRAGE10.`; m.classList.add('err'); }
  });
  $$('[data-open-cart]').forEach((b) => b.addEventListener('click', () => { closeMenu(); renderCart(); cartDlg.showModal(); }));
  $$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) d.close(); if (e.target === d && d !== cartDlg) d.close(); }));

  /* ================================================================ tickets */
  const TIERS = [
    { id: 'early', name: 'Early bird', sub: '2-night pass', price: 24, sold: 100, out: true, tag: 'Sold out', perks: ['Both nights', 'Released in October', 'Gone in 3 days'] },
    { id: 'ga', name: 'General', sub: 'one night', price: 15, sold: 68, night: true, tag: 'Selling fast', perks: ['Entry for one night', 'All three stages', 'Free water refills'] },
    { id: 'pass', name: '2-night pass', sub: 'Thu + Fri', price: 26, sold: 54, feat: true, tag: 'Best value', perks: ['Both nights', 'Re-entry until 22:00', 'Save 4 OMR'] },
    { id: 'vip', name: 'VIP', sub: 'one night', price: 42, sold: 81, night: true, tag: 'Few left', perks: ['Raised deck by the Dune Stage', 'Fast lane and shaded lounge', 'Two mocktail tokens'] },
    { id: 'group', name: 'Group of 4', sub: '4 × 2-night pass', price: 92, sold: 47, max: 3, tag: 'Squad deal', perks: ['Four 2-night passes', 'One order, four e-tickets', 'Save 12 OMR'] },
  ];
  const ADDON_ICONS = {
    parking: '<path d="M5 16V11l2-5h10l2 5v5M5 16h14M5 16v2M19 16v2M5 11h14" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8" cy="13.5" r="1"/><circle cx="16" cy="13.5" r="1"/>',
    shuttle: '<rect x="4" y="4" width="16" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 11h16M8 17v2M16 17v2" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    pod: '<path d="M3 19 12 5l9 14ZM12 5v14M9 19l3-5 3 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  };
  const ADDONS = [
    { id: 'parking', name: 'Parking', price: 3, unit: 'per car, per night', night: true, desc: 'A numbered bay in the main car park, two minutes from the gate.' },
    { id: 'shuttle', name: 'Shuttle from Qurum', price: 2.5, unit: 'per person, return', night: true, desc: 'Every 20 minutes from 16:30. Last bus back leaves at 02:30.' },
    { id: 'pod', name: 'Camping pod', price: 28, unit: 'sleeps 2, both nights', sold: 62, desc: 'A lockable pod with a fan and light, showers and a sunrise breakfast.' },
  ];
  const tq = {};
  function qtyHTML(key, n, max, label) {
    return `<div class="qty" role="group" aria-label="${label}"><button type="button" data-q="${key}" data-d="-1" aria-label="One less" ${n <= 1 ? 'disabled' : ''}>−</button><output aria-live="polite" data-qv-out="${key}">${n}</output><button type="button" data-q="${key}" data-d="1" aria-label="One more" ${n >= max ? 'disabled' : ''}>+</button></div>`;
  }
  function renderTiers() {
    $('[data-tiers]').innerHTML = TIERS.map((t) => {
      tq[t.id] = tq[t.id] || { n: 1, night: 'thu' };
      return `<article class="tier${t.feat ? ' feat' : ''}${t.out ? ' out' : ''}"><span class="t-tag">${t.tag}</span><div><h3>${t.name}</h3><p class="note">${t.sub}</p></div>
<p class="t-price"><b>${t.price}</b><span>OMR${t.id === 'group' ? ' for four' : ''}</span></p>
<ul class="t-perks">${t.perks.map((p) => `<li>${p}</li>`).join('')}</ul>
<div class="stock"><div class="stock-top"><span>${t.out ? 'All gone' : t.sold > 75 ? 'Only a few left' : 'Available'}</span><b>${t.sold}% sold</b></div><div class="bar" role="img" aria-label="${t.sold}% sold"><i style="--p:${t.sold}%"></i></div></div>
${t.night ? `<div class="t-night" role="group" aria-label="Night for ${t.name}">${Object.entries(NIGHTS).map(([k, v]) => `<button type="button" class="chip" data-tn="${t.id}" data-night="${k}" aria-pressed="${tq[t.id].night === k}">${v.slice(0, 6)}</button>`).join('')}</div>` : ''}
${t.out ? '<div class="t-buy"><button class="btn btn-ghost" type="button" disabled>Sold out</button></div>'
    : `<div class="t-buy">${qtyHTML(t.id, tq[t.id].n, t.max || 8, `Number of ${t.name} tickets`)}<button class="btn btn-iri" type="button" data-add-tier="${t.id}">Add</button></div>`}</article>`;
    }).join('');
    $('[data-addons]').innerHTML = ADDONS.map((a) => {
      tq[a.id] = tq[a.id] || { n: 1, night: 'thu' };
      return `<article class="addon"><div class="ad-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ADDON_ICONS[a.id]}</svg></div><div><h4>${a.name}</h4><p>${a.desc} <span class="note">${a.sold ? `${a.sold}% booked.` : ''}</span></p>
<div class="ad-row"><span class="price">${omr(a.price)}<span class="sr"> ${a.unit}</span></span>${a.night ? `<label class="sr" for="an-${a.id}">Night for ${a.name}</label><select id="an-${a.id}" data-an="${a.id}"><option value="thu">Thu 18</option><option value="fri">Fri 19</option></select>` : ''}
${qtyHTML(a.id, tq[a.id].n, 6, `Number for ${a.name}`)}<button class="btn btn-iri btn-sm" type="button" data-add-addon="${a.id}">Add</button></div><p class="note" style="margin:6px 0 0">${a.unit}</p></div></article>`;
    }).join('');
  }
  const tkSec = $('#tickets');
  tkSec.addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]');
    if (q) {
      const k = q.dataset.q, t = TIERS.find((x) => x.id === k), max = t ? (t.max || 8) : 6;
      tq[k].n = Math.max(1, Math.min(max, tq[k].n + Number(q.dataset.d)));
      const grp = q.parentElement; grp.querySelector('output').textContent = tq[k].n;
      const [dec, inc] = grp.querySelectorAll('button'); dec.disabled = tq[k].n <= 1; inc.disabled = tq[k].n >= max;
      if (q.disabled) (q === dec ? inc : dec).focus();
      return;
    }
    const tn = e.target.closest('[data-tn]');
    if (tn) { tq[tn.dataset.tn].night = tn.dataset.night; $$(`[data-tn="${tn.dataset.tn}"]`).forEach((b) => b.setAttribute('aria-pressed', String(b === tn))); return; }
    const at = e.target.closest('[data-add-tier]');
    if (at) {
      const t = TIERS.find((x) => x.id === at.dataset.addTier), st = tq[t.id];
      const variant = t.night ? NIGHTS[st.night] : t.id === 'group' ? 'Thu + Fri, four people' : 'Thu + Fri';
      addToCart({ key: `t:${t.id}:${t.night ? st.night : 'both'}`, type: 'ticket', id: t.id, name: `${t.name} ticket`, variant, price: t.price, qty: st.n, max: t.max || 8, nights: t.night ? NIGHTS[st.night] : 'Thu 18 + Fri 19 Feb' });
      return;
    }
    const aa = e.target.closest('[data-add-addon]');
    if (aa) {
      const a = ADDONS.find((x) => x.id === aa.dataset.addAddon), st = tq[a.id];
      const night = a.night ? $(`[data-an="${a.id}"]`).value : 'both';
      addToCart({ key: `x:${a.id}:${night}`, type: 'addon', id: a.id, name: a.name, variant: a.night ? `${NIGHTS[night]} · ${a.unit}` : a.unit, price: a.price, qty: st.n, max: 6 });
    }
  });

  /* ================================================================ merch */
  const C = { night: { n: 'Night', hex: '#1b1238' }, sand: { n: 'Sand', hex: '#e8d6b5' }, lilac: { n: 'Lilac', hex: '#c9b8ff' }, white: { n: 'Cloud', hex: '#f2eefc' }, teal: { n: 'Lagoon', hex: '#2bb39b' }, chrome: { n: 'Chrome', hex: '#cfc8f0' }, deep: { n: 'Deep', hex: '#2a1d52' }, mint: { n: 'Mint', hex: '#3ef2d0' }, rose: { n: 'Rose', hex: '#b02a78' }, frost: { n: 'Frost', hex: '#e9e4ff' }, gold: { n: 'Gold', hex: '#ffc85a' } };
  const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
  const MERCH = [
    { id: 'tee-sun', name: 'Mirage Sun Tee', cat: 'apparel', price: 9.5, draw: 'tee', variant: 'sun', colours: [C.night, C.sand, C.lilac], sizes: SIZES, out: ['XXL'], stock: 24, flag: 'New', desc: 'Heavy cotton tee with the melting sun printed in iridescent ink. Relaxed fit.' },
    { id: 'tee-haze', name: 'Heat Haze Tee', cat: 'apparel', price: 11, draw: 'tee', variant: 'haze', colours: [C.night, C.white], sizes: SIZES, stock: 18, desc: 'All-over wave print that shifts colour as you move. Soft and breathable for a beach night.' },
    { id: 'tee-lineup', name: 'Line-up Tee', cat: 'apparel', price: 10, draw: 'tee', variant: 'lineup', colours: [C.night, C.sand], sizes: SIZES, out: ['S'], stock: 30, flag: 'Bestseller', desc: 'Every act on the back, the logo on the front. The one everyone asks about.' },
    { id: 'hoodie', name: 'Chrome Hoodie', cat: 'apparel', price: 19, draw: 'hoodie', colours: [C.night, C.deep], sizes: SIZES, stock: 5, desc: 'Brushed fleece for 2am by the sea, with a liquid chrome chest print.' },
    { id: 'cap', name: 'Liquid Chrome Cap', cat: 'headwear', price: 7, draw: 'cap', colours: [C.night, C.sand, C.teal], stock: 40, desc: 'Six-panel cap with an embroidered sun and a chrome top button.' },
    { id: 'bucket', name: 'Dune Bucket Hat', cat: 'headwear', price: 8, draw: 'bucket', colours: [C.sand, C.lilac], stock: 16, desc: 'Wide brim for the afternoon sets, with an iridescent band.' },
    { id: 'bottle', name: 'Steel Bottle 750 ml', cat: 'drinkware', price: 8.5, draw: 'bottle', colours: [C.chrome, C.deep, C.mint], stock: 50, flag: 'Refill free', desc: 'Keeps water cold for 12 hours. Fill it free at any water point on site.' },
    { id: 'frost', name: 'Glow Bottle 500 ml', cat: 'drinkware', price: 5, draw: 'bottle', variant: 'frost', colours: [C.frost], stock: 34, desc: 'Light frosted bottle with a glow-in-the-dark base. Festival legal: no glass.' },
    { id: 'poster-one', name: 'Night One Poster', cat: 'posters', price: 6, draw: 'poster', variant: 'one', stock: 20, desc: 'A2 print on heavy matte paper. The Thursday sunset, in liquid colour.' },
    { id: 'poster-sun', name: 'Mirage Sunrise Poster', cat: 'posters', price: 6, draw: 'poster', variant: 'sunrise', stock: 20, desc: 'A2 print of the Yiti mountains at first light, after the last set.' },
    { id: 'poster-lineup', name: 'Foil Line-up Poster', cat: 'posters', price: 9, draw: 'poster', variant: 'lineup', stock: 3, flag: 'Limited', desc: 'A2 with an iridescent foil logo. Numbered, 200 made.' },
    { id: 'tote', name: 'Sand Tote', cat: 'extras', price: 4.5, draw: 'tote', colours: [C.sand, C.night], stock: 44, desc: 'Strong canvas tote that fits a towel, a bottle and a hoodie.' },
    { id: 'shades', name: 'Mirage Shades', cat: 'extras', price: 6.5, draw: 'shades', stock: 26, desc: 'Iridescent lenses with UV400 protection. The whole world goes mirage.' },
    { id: 'pins', name: 'Enamel Pin Set', cat: 'extras', price: 4, draw: 'pins', stock: 60, desc: 'Three hard enamel pins: the sun, the dhow sail and the wave.' },
    { id: 'bandana', name: 'Haze Bandana', cat: 'extras', price: 3.5, draw: 'bandana', colours: [C.night, C.rose], stock: 38, desc: 'Cotton bandana for sand, sun and wind off the sea.' },
    { id: 'fan', name: 'Folding Hand Fan', cat: 'extras', price: 2.5, draw: 'fan', colours: [C.night, C.gold], stock: 70, desc: 'Paper fan that snaps open. A friend in the Tide Tent at midnight.' },
    { id: 'glow', name: 'Glow Ring Pack', cat: 'extras', price: 3, draw: 'glow', stock: 0, desc: 'Four glow rings for the light garden. Back in stock in January.' },
  ];
  const CAT = { apparel: 'Apparel', headwear: 'Headwear', drinkware: 'Bottles', posters: 'Posters', extras: 'Extras' };
  let wish = new Set(store.get('mf-wish', []).filter((x) => MERCH.some((m) => m.id === x)));
  const ms = { cat: 'all', q: '', sort: 'featured', wish: false };
  const mGrid = $('[data-m-grid]');
  function renderMerch() {
    const q = ms.q.trim().toLowerCase();
    let list = MERCH.filter((p) => (ms.cat === 'all' || p.cat === ms.cat) && (!ms.wish || wish.has(p.id)) && (!q || (p.name + ' ' + CAT[p.cat] + ' ' + p.desc).toLowerCase().includes(q)));
    if (ms.sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (ms.sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (ms.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    mGrid.innerHTML = list.length ? list.map((p) => {
      const low = p.stock > 0 && p.stock <= 5, out = p.stock === 0;
      const flag = out ? '<span class="mi-flag low">Sold out</span>' : low ? `<span class="mi-flag low">Only ${p.stock} left</span>` : p.flag ? `<span class="mi-flag">${p.flag}</span>` : '';
      const opts = p.sizes || (p.colours && p.colours.length > 1);
      return `<li class="mi"><button type="button" class="heart" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Save ${esc(p.name)} to wishlist">${heartSVG}</button>
<button type="button" class="mi-pic" data-qv-open="${p.id}" aria-label="Quick view: ${esc(p.name)}">${ART.merch(p)}${flag}</button>
<div class="mi-b"><span class="cat">${CAT[p.cat]}</span><h3>${esc(p.name)}</h3><div class="mi-row"><b>${omr(p.price)}</b>${out ? '<button class="btn btn-ghost" type="button" disabled>Sold out</button>' : opts ? `<button class="btn btn-ghost" type="button" data-qv-open="${p.id}">Options<span class="sr"> for ${esc(p.name)}</span></button>` : `<button class="btn btn-iri" type="button" data-quick-add="${p.id}">Add<span class="sr"> ${esc(p.name)}</span></button>`}</div></div></li>`;
    }).join('') : `<li class="lu-empty">${ms.wish ? 'Your wishlist is empty. Tap the heart on anything you like.' : 'Nothing matches that search. Try “tee”, “cap” or “poster”.'}</li>`;
    $('[data-m-count]').textContent = `${list.length} item${list.length === 1 ? '' : 's'}${ms.q ? ` for “${ms.q}”` : ''}`;
    $('[data-wish-count]').textContent = wish.size;
  }
  $$('[data-m-cat]').forEach((b) => b.addEventListener('click', () => { ms.cat = b.dataset.mCat; $$('[data-m-cat]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); renderMerch(); }));
  $('[data-m-search]').addEventListener('input', (e) => { ms.q = e.target.value; renderMerch(); });
  $('[data-m-sort]').addEventListener('change', (e) => { ms.sort = e.target.value; renderMerch(); });
  $('[data-m-wish]').addEventListener('click', (e) => { ms.wish = !ms.wish; e.currentTarget.setAttribute('aria-pressed', String(ms.wish)); renderMerch(); });
  function toggleWish(pid) {
    const p = MERCH.find((m) => m.id === pid);
    if (wish.has(pid)) { wish.delete(pid); toast(`Removed ${p.name} from your wishlist`); } else { wish.add(pid); toast(`Saved ${p.name} to your wishlist`); }
    store.set('mf-wish', [...wish]);
    $$(`[data-wish="${pid}"]`).forEach((b) => b.setAttribute('aria-pressed', String(wish.has(pid))));
    $('[data-wish-count]').textContent = wish.size;
    if (ms.wish) { renderMerch(); const h = $('[data-m-wish]'); h.focus(); }
  }
  function merchItem(p, colour, size, qty) {
    const variant = [colour && p.colours && p.colours.length ? colour.n : '', size || ''].filter(Boolean).join(' · ');
    return { key: `m:${p.id}:${colour ? colour.n : ''}:${size || ''}`, type: 'merch', id: p.id, name: p.name, variant, hex: colour ? colour.hex : '', price: p.price, qty, max: Math.min(10, p.stock) };
  }
  document.addEventListener('click', (e) => {
    const w = e.target.closest('[data-wish]'); if (w) { toggleWish(w.dataset.wish); return; }
    const o = e.target.closest('[data-qv-open]'); if (o) { openQV(o.dataset.qvOpen, o); return; }
    const a = e.target.closest('[data-quick-add]');
    if (a) { const p = MERCH.find((m) => m.id === a.dataset.quickAdd); addToCart(merchItem(p, p.colours ? p.colours[0] : null, null, 1)); }
  });

  /* quick view */
  const qv = $('#qv');
  let qvState = null, qvOpener = null;
  function openQV(pid, opener) {
    const p = MERCH.find((m) => m.id === pid);
    qvOpener = opener;
    const firstSize = p.sizes ? p.sizes.find((s) => !(p.out || []).includes(s)) : null;
    qvState = { p, colour: p.colours ? p.colours[0] : null, size: p.sizes ? (p.sizes.includes('M') && !(p.out || []).includes('M') ? 'M' : firstSize) : null, qty: 1 };
    renderQV();
    qv.showModal();
    const x = $('.x', qv); if (x) x.focus();
  }
  function stockLine() {
    const { p, size } = qvState;
    if (p.stock === 0) return ['out', 'Sold out. Back in stock in January.'];
    if (size && (p.out || []).includes(size)) return ['out', `Size ${size} is sold out.`];
    if (p.stock <= 5) return ['low', `Only ${p.stock} left`];
    return ['', 'In stock · ready to ship in Muscat or collect on the night'];
  }
  function renderQV() {
    const { p, colour, size, qty } = qvState;
    const [cls, txt] = stockLine();
    const max = Math.min(10, p.stock);
    $('[data-qv]', qv).innerHTML = `<div class="qv-in"><div class="qv-pic" data-qv-pic>${ART.merch(p, colour && colour.hex)}</div><div class="qv-b">
<div class="qv-top"><div><p class="cat">${CAT[p.cat]}</p><h2 id="qv-title">${esc(p.name)}</h2></div><button class="x" type="button" data-close aria-label="Close quick view">${xSVG}</button></div>
<p class="qv-price">${omr(p.price)}</p><p class="desc">${esc(p.desc)}</p>
${p.colours && p.colours.length > 1 ? `<fieldset class="opt"><legend>Colour: ${esc(colour.n)}</legend><div class="opt-row">${p.colours.map((c, i) => `<input type="radio" name="qv-col" id="qc${i}" value="${i}" ${c === colour ? 'checked' : ''}><label for="qc${i}"><span class="sw" style="--sw:${c.hex}"></span>${c.n}</label>`).join('')}</div></fieldset>` : ''}
${p.sizes ? `<fieldset class="opt"><legend>Size</legend><div class="opt-row">${p.sizes.map((s) => `<input type="radio" name="qv-size" id="qs${s}" value="${s}" ${s === size ? 'checked' : ''} ${(p.out || []).includes(s) ? 'disabled' : ''}><label for="qs${s}">${s}${(p.out || []).includes(s) ? '<span class="sr"> (sold out)</span>' : ''}</label>`).join('')}</div></fieldset>` : ''}
<p class="stock-st ${cls}" aria-live="polite">${txt}</p>
<div class="qv-buy">${qtyHTML('qv', qty, max || 1, 'Quantity')}<button class="btn btn-iri" type="button" data-qv-add ${cls === 'out' ? 'disabled' : ''}>Add to cart</button>
<button class="btn btn-ghost" type="button" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}">${wish.has(p.id) ? 'Saved' : 'Save'}<span class="sr"> ${esc(p.name)} to wishlist</span></button></div></div></div>`;
  }
  qv.addEventListener('change', (e) => {
    if (e.target.name === 'qv-col') { qvState.colour = qvState.p.colours[+e.target.value]; renderQV(); $(`#qc${e.target.value}`, qv).focus(); }
    if (e.target.name === 'qv-size') { qvState.size = e.target.value; renderQV(); $(`#qs${e.target.value}`, qv).focus(); }
  });
  qv.addEventListener('click', (e) => {
    const q = e.target.closest('[data-q="qv"]');
    if (q) { const max = Math.min(10, qvState.p.stock) || 1; qvState.qty = Math.max(1, Math.min(max, qvState.qty + Number(q.dataset.d))); const d = q.dataset.d; renderQV(); const nb = $(`[data-q="qv"][data-d="${d}"]`, qv); (nb.disabled ? $('[data-qv-add]', qv) : nb).focus(); }
    if (e.target.closest('[data-qv-add]')) { const { p, colour, size, qty } = qvState; addToCart(merchItem(p, colour, size, qty)); qv.close(); }
    const w = e.target.closest('[data-wish]'); if (w) { setTimeout(() => { renderQV(); const b = $('[data-wish]', qv); if (b) b.focus(); }, 0); }
  });
  qv.addEventListener('close', () => { if (qvOpener && document.contains(qvOpener)) qvOpener.focus(); });

  /* ================================================================ checkout */
  const co = $('#co'), coBody = $('[data-co-body]');
  const STEPS = ['details', 'delivery', 'payment', 'review'];
  const AREAS = ['Qurum', 'Al Khuwair', 'Madinat Sultan Qaboos', 'Bawshar', 'Al Mouj', 'Seeb', 'Muttrah', 'Al Amerat', 'Yiti'];
  const PAY = {
    cod: ['Cash on delivery', 'Pay the courier for merch. For e-tickets, pay at the box office window when you collect your wristband.'],
    cardod: ['Card on delivery', 'Tap your card on the courier’s reader, or at the box office for e-tickets.'],
    card: ['Pay by card (demo — no card details are asked)', 'On a live site you would go to a secure payment page. Nothing is charged here.'],
  };
  let cs = null;
  function openCheckout() {
    if (!cart.length) { toast('Your cart is empty'); return; }
    cs = cs && cs.step !== 'done' ? cs : { step: 'details', d: { name: '', email: '', phone: '', age: false }, method: 'collect', area: '', address: '', pay: 'cod' };
    cs.step = 'details';
    renderCo(); co.showModal();
    const f = $('input', coBody); if (f) f.focus();
  }
  function stepsUI() {
    const i = STEPS.indexOf(cs.step);
    $$('[data-co-steps] li').forEach((li, k) => { li.className = cs.step === 'done' ? 'done' : k < i ? 'done' : k === i ? 'on' : ''; if (k === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
  }
  const field = (id, label, type, val, extra = '') => `<div class="f ${extra.includes('full') ? 'full' : ''}"><label for="${id}">${label}</label><input id="${id}" type="${type}" value="${esc(val)}" aria-describedby="${id}-e" ${extra.replace('full', '')}><p class="err-msg" id="${id}-e"></p></div>`;
  function renderCo() {
    stepsUI();
    const t = totals(cs.method);
    let h = '';
    if (cs.step === 'details') {
      h = `<h3 tabindex="-1" data-step-h>Your details</h3><form data-co-form novalidate><div class="fields">
${field('c-name', 'Full name', 'text', cs.d.name, 'autocomplete="name" class="full"')}
${field('c-email', 'Email (for your e-tickets)', 'email', cs.d.email, 'autocomplete="email" placeholder="you@example.com"')}
${field('c-phone', 'Mobile number', 'tel', cs.d.phone, 'autocomplete="tel" placeholder="9xxx xxxx" inputmode="tel"')}
<div class="f full"><label class="check"><input type="checkbox" id="c-age" ${cs.d.age ? 'checked' : ''} aria-describedby="c-age-e"><span>Everyone on this order is 16 or over, and under 18s come with an adult.</span></label><p class="err-msg" id="c-age-e"></p></div>
</div><div class="co-nav"><button class="btn btn-ghost" type="button" data-close>Cancel</button><button class="btn btn-iri" type="submit">Continue to delivery</button></div></form>`;
    } else if (cs.step === 'delivery') {
      h = `<h3 tabindex="-1" data-step-h>Delivery</h3><form data-co-form novalidate><div class="radios">
${t.hasTickets ? '<p class="info-box"><b>E-tickets</b> go to your email and phone straight after you order. Swap them for a wristband at the box office by the main gate.</p>' : ''}
${t.hasMerch ? `<fieldset class="radios" style="border:0"><legend class="lbl" style="margin-bottom:8px;font-weight:600">How would you like your merch?</legend>
<label class="radio"><input type="radio" name="method" value="collect" ${cs.method === 'collect' ? 'checked' : ''}><span><b>Collect at the merch tent</b><small>Ready from 17:00 on your night. Show your order code.</small></span><span class="r-p">Free</span></label>
<label class="radio"><input type="radio" name="method" value="deliver" ${cs.method === 'deliver' ? 'checked' : ''}><span><b>Deliver in Muscat</b><small>2 to 3 working days. Free over ${FREE_OVER} OMR of merch.</small></span><span class="r-p">${t.merchSub >= FREE_OVER ? 'Free' : omr(DELIVERY)}</span></label></fieldset>
<div class="fields" ${cs.method === 'deliver' ? '' : 'hidden'} data-addr>
<div class="f"><label for="c-area">Area</label><select id="c-area" aria-describedby="c-area-e"><option value="">Choose your area</option>${AREAS.map((a) => `<option ${a === cs.area ? 'selected' : ''}>${a}</option>`).join('')}</select><p class="err-msg" id="c-area-e"></p></div>
<div class="f full"><label for="c-addr">Building, street and way number</label><textarea id="c-addr" aria-describedby="c-addr-e" autocomplete="street-address">${esc(cs.address)}</textarea><p class="err-msg" id="c-addr-e"></p></div></div>` : ''}
</div><div class="co-nav"><button class="btn btn-ghost" type="button" data-co-back>Back</button><button class="btn btn-iri" type="submit">Continue to payment</button></div></form>`;
    } else if (cs.step === 'payment') {
      h = `<h3 tabindex="-1" data-step-h>Payment</h3><form data-co-form novalidate><fieldset class="radios" style="border:0"><legend class="sr">Payment method</legend>
${Object.entries(PAY).map(([k, [n, s]]) => `<label class="radio"><input type="radio" name="pay" value="${k}" ${cs.pay === k ? 'checked' : ''}><span><b>${n}</b><small>${s}</small></span><span></span></label>`).join('')}</fieldset>
<p class="note" style="margin-top:12px">This demo never asks for card numbers or any payment details.</p>
<div class="co-nav"><button class="btn btn-ghost" type="button" data-co-back>Back</button><button class="btn btn-iri" type="submit">Review order</button></div></form>`;
    } else if (cs.step === 'review') {
      h = `<h3 tabindex="-1" data-step-h>Review your order</h3><div class="rv">
<div class="rv-sec"><h4>Items <button type="button" class="link-btn" data-edit-cart>Edit cart</button></h4><ul>${cart.map((x) => `<li><span>${x.qty} × ${esc(x.name)}${x.variant ? ` <small>(${esc(x.variant)})</small>` : ''}</span><span>${omr(x.price * x.qty)}</span></li>`).join('')}</ul></div>
<div class="rv-sec"><h4>Details <button type="button" class="link-btn" data-goto="details">Edit</button></h4><p>${esc(cs.d.name)} · ${esc(cs.d.email)} · ${esc(cs.d.phone)}</p></div>
<div class="rv-sec"><h4>Delivery <button type="button" class="link-btn" data-goto="delivery">Edit</button></h4><p>${t.hasTickets ? 'E-tickets to your email and phone. ' : ''}${t.hasMerch ? (cs.method === 'deliver' ? `Merch delivered to ${esc(cs.area)}: ${esc(cs.address)}` : 'Merch collected at the merch tent.') : ''}</p></div>
<div class="rv-sec"><h4>Payment <button type="button" class="link-btn" data-goto="payment">Edit</button></h4><p>${PAY[cs.pay][0]}</p></div>
<div class="sums"><div><span>Subtotal</span><span>${omr(t.sub)}</span></div>${t.disc ? `<div class="disc"><span>Promo ${esc(promo)}</span><span>−${omr(t.disc)}</span></div>` : ''}${t.hasMerch ? `<div><span>Delivery</span><span>${t.del ? omr(t.del) : 'Free'}</span></div>` : ''}<div class="tot"><span>Total</span><span>${omr(t.total)}</span></div></div>
</div><div class="co-nav"><button class="btn btn-ghost" type="button" data-co-back>Back</button><button class="btn btn-iri" type="button" data-place>Place order · ${omr(t.total)}</button></div>`;
    } else if (cs.step === 'done') {
      const tk = cs.order.items.filter((x) => x.type === 'ticket');
      h = `<div class="done-v"><h3 tabindex="-1" data-step-h>${tk.length ? 'You’re going to Mirage Fest!' : 'Order placed!'}</h3>
<p class="lede">Order <b>${cs.order.code}</b> · ${omr(cs.order.total)} · ${PAY[cs.order.pay][0].replace(' (demo — no card details are asked)', '')}</p>
<canvas class="ticket-cv" data-ticket role="img" aria-label="Decorative e-ticket for order ${cs.order.code}. Not a real ticket."></canvas>
<div><h4 style="font:700 16px/1.2 var(--f-d);margin-bottom:8px">On a live site, this would happen next</h4><ul class="live-list">
<li>An email and SMS with your e-tickets${tk.length > 1 || (tk[0] && tk[0].qty > 1) ? ' (one code per person)' : ''} and a receipt.</li>
<li>${cs.order.pay === 'card' ? 'The payment gateway would take your card payment on its secure page.' : 'Your payment would be collected on delivery or at the box office.'}</li>
${cs.order.items.some((x) => x.type === 'merch') ? `<li>${cs.order.method === 'deliver' ? 'A courier would message you with a delivery slot.' : 'Your merch would be bagged and waiting at the merch tent.'}</li>` : ''}
<li>A reminder the day before with the weather, shuttle times and your schedule.</li></ul></div>
<p class="demo-note">Demo: nothing is sent and no payment is taken.</p>
<div class="co-nav"><a class="btn btn-ghost" data-save-ticket download="mirage-fest-demo-ticket.png" href="#">Save ticket image</a><button class="btn btn-iri" type="button" data-close>Back to the festival</button></div></div>`;
    }
    coBody.innerHTML = h;
    if (cs.step === 'done') {
      const cv = $('[data-ticket]', coBody);
      const tk = cs.order.items.find((x) => x.type === 'ticket');
      const draw = () => ART.ticket(cv, { code: cs.order.code, name: cs.order.name, what: tk ? `${tk.qty} × ${tk.name}` : 'Merch collection pass', nights: tk ? tk.nights || tk.variant : 'Merch tent' });
      draw();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
      $('[data-save-ticket]', coBody).addEventListener('click', (e) => { try { e.currentTarget.href = cv.toDataURL('image/png'); } catch (_) { e.preventDefault(); } });
    }
  }
  function setErr(id, msg) {
    const el = $('#' + id, coBody); if (!el) return !msg;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    $('#' + id + '-e', coBody).textContent = msg || '';
    return !msg;
  }
  function goStep(s) { cs.step = s; renderCo(); const h = $('[data-step-h]', coBody); if (h) h.focus(); co.scrollTop = 0; }
  coBody.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cs.step === 'details') {
      cs.d.name = $('#c-name').value.trim(); cs.d.email = $('#c-email').value.trim(); cs.d.phone = $('#c-phone').value.trim(); cs.d.age = $('#c-age').checked;
      const ok = [
        setErr('c-name', cs.d.name.length < 2 ? 'Please enter your name.' : ''),
        setErr('c-email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cs.d.email) ? '' : 'Please enter an email like name@example.com.'),
        setErr('c-phone', /^(\+?968)?[79]\d{7}$/.test(cs.d.phone.replace(/[\s-]/g, '')) ? '' : 'Please enter an 8-digit Omani mobile starting with 7 or 9.'),
        setErr('c-age', cs.d.age ? '' : 'Please confirm the age rule.'),
      ];
      if (ok.every(Boolean)) goStep('delivery'); else { const bad = $('[aria-invalid="true"]', coBody); if (bad) bad.focus(); }
    } else if (cs.step === 'delivery') {
      const t = totals(cs.method);
      if (t.hasMerch && cs.method === 'deliver') {
        cs.area = $('#c-area').value; cs.address = $('#c-addr').value.trim();
        const ok = [setErr('c-area', cs.area ? '' : 'Please choose your area.'), setErr('c-addr', cs.address.length > 4 ? '' : 'Please add your building and street.')];
        if (!ok.every(Boolean)) { $('[aria-invalid="true"]', coBody).focus(); return; }
      }
      goStep('payment');
    } else if (cs.step === 'payment') {
      cs.pay = ($('input[name="pay"]:checked', coBody) || {}).value || 'cod';
      goStep('review');
    }
  });
  coBody.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') setErr(e.target.id, ''); });
  coBody.addEventListener('change', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true') setErr(e.target.id, '');
    if (e.target.name === 'method') { cs.method = e.target.value; const a = $('[data-addr]', coBody); if (a) a.hidden = cs.method !== 'deliver'; }
    if (e.target.name === 'pay') cs.pay = e.target.value;
  });
  coBody.addEventListener('click', (e) => {
    if (e.target.closest('[data-co-back]')) { const i = STEPS.indexOf(cs.step); goStep(STEPS[Math.max(0, i - 1)]); }
    const g = e.target.closest('[data-goto]'); if (g) goStep(g.dataset.goto);
    if (e.target.closest('[data-edit-cart]')) { co.close(); renderCart(); cartDlg.showModal(); }
    if (e.target.closest('[data-place]')) {
      const t = totals(cs.method);
      const r = ART.seeded(cs.d.email + Date.now());
      cs.order = { code: 'MF27-' + Math.floor(100000 + r() * 899999), total: t.total, pay: cs.pay, method: cs.method, name: cs.d.name, items: cart.map((x) => ({ ...x })) };
      cart = []; promo = ''; saveCart(); renderCart();
      goStep('done');
    }
  });

  /* ================================================================ site map */
  const PINS = [
    { id: 'dune', cat: 'stage', big: 1, x: 52, y: 36, name: 'Dune Stage', d: 'The main stage, facing the mountains. Headliners close here at 01:00.', hours: '17:30 – 01:00', near: 'Water point 2 (60 m)' },
    { id: 'tide', cat: 'stage', big: 1, x: 80, y: 58, name: 'Tide Tent', d: 'A shaded tent on the shoreline. Six sets a night, last one until 02:00.', hours: '17:00 – 02:00', near: 'Water point 3 (90 m)' },
    { id: 'halo', cat: 'stage', big: 1, x: 26, y: 58, name: 'Halo Dome', d: 'Ambient sets inside a dome of slow light. Beanbags, no phones on loud.', hours: '18:00 – 02:00', near: 'Water point 4 (70 m)' },
    { id: 'souq', cat: 'food', x: 64, y: 27, name: 'Night Souq food court', d: 'Twelve stalls: grills, shawarma, rice bowls, vegan plates and sweets.', hours: '17:00 – 01:30', near: 'Toilets (40 m)' },
    { id: 'karak', cat: 'food', x: 38, y: 24, name: 'Karak and coffee cart', d: 'Karak, Omani coffee with dates and cold brew all night.', hours: '17:00 – 02:00', near: 'Lockers (30 m)' },
    { id: 'juice', cat: 'food', x: 90, y: 40, name: 'Juice bar', d: 'Fresh lemon mint, mango and watermelon, poured over ice.', hours: '17:00 – 01:00', near: 'Prayer area (50 m)' },
    { id: 'w1', cat: 'water', x: 36, y: 44, name: 'Water point 1', d: 'Free chilled water refills. Bring any bottle.', hours: 'All night', near: 'Halo Dome' },
    { id: 'w2', cat: 'water', x: 62, y: 46, name: 'Water point 2', d: 'Free chilled water refills beside the Dune Stage.', hours: 'All night', near: 'Dune Stage' },
    { id: 'w3', cat: 'water', x: 70, y: 74, name: 'Water point 3', d: 'Free chilled water refills on the beach walk.', hours: 'All night', near: 'Tide Tent' },
    { id: 'w4', cat: 'water', x: 16, y: 74, name: 'Water point 4', d: 'Free chilled water refills near the Halo Dome.', hours: 'All night', near: 'First aid (120 m)' },
    { id: 'aid', cat: 'aid', x: 45, y: 66, name: 'Medical tent', d: 'Nurses and a doctor on site. Sun cream, plasters, ear plugs and a quiet space.', hours: '16:30 – 03:00', near: 'Water point 1 (90 m)' },
    { id: 'aid2', cat: 'aid', x: 88, y: 74, name: 'First aid point', d: 'Roaming medics meet here. Ask any crew member in a teal vest for help.', hours: '17:00 – 02:30', near: 'Tide Tent' },
    { id: 'gate', cat: 'fac', x: 17, y: 30, name: 'Main gate and box office', d: 'Show your e-ticket and swap it for a wristband. Bag checks here.', hours: 'Opens 16:30', near: 'Shuttle stop' },
    { id: 'shuttle', cat: 'fac', x: 24, y: 10, name: 'Shuttle stop', d: 'Return buses to Qurum every 20 minutes. Last bus 02:30.', hours: '16:30 – 02:30', near: 'Main gate' },
    { id: 'park', cat: 'fac', x: 7, y: 11, name: 'Car park', d: 'Pre-booked bays only. Follow the lilac lights to the gate.', hours: '16:00 – 03:00', near: 'Main gate (3 min walk)' },
    { id: 'merch', cat: 'fac', x: 74, y: 21, name: 'Merch tent', d: 'Collect online orders here with your order code. Cards and cash.', hours: '17:00 – 01:30', near: 'Night Souq' },
    { id: 'pods', cat: 'fac', x: 88, y: 14, name: 'Camping pods', d: 'Pod village with showers. Pod holders only after 22:00.', hours: 'Open all weekend', near: 'Juice bar' },
    { id: 'wc1', cat: 'fac', x: 56, y: 17, name: 'Toilets (north)', d: 'Clean, lit and checked every hour. Accessible cabins.', hours: 'All night', near: 'Night Souq' },
    { id: 'wc2', cat: 'fac', x: 10, y: 50, name: 'Toilets (west)', d: 'Clean, lit and checked every hour. Accessible cabins.', hours: 'All night', near: 'Halo Dome' },
    { id: 'lock', cat: 'fac', x: 46, y: 18, name: 'Lockers and charging', d: 'Lock your bag and charge your phone. 1 OMR a night.', hours: '16:30 – 02:30', near: 'Karak cart' },
    { id: 'pray', cat: 'fac', x: 95, y: 52, name: 'Prayer area', d: 'Quiet, carpeted space with washing facilities, away from the stages.', hours: 'All night', near: 'Juice bar' },
  ];
  const CATN = { stage: 'Stage', food: 'Food and drink', water: 'Water', aid: 'First aid', fac: 'Facilities' };
  const ICO = {
    stage: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    food: '<path d="M7 3v8a2 2 0 0 0 4 0V3M9 3v18M17 3c-2 2-2 7 0 9v9"/>',
    water: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11Z"/>',
    aid: '<path d="M12 5v14M5 12h14"/>',
    fac: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v6M12 7.5v.5"/>',
  };
  const mapEl = $('[data-map]'), info = $('[data-map-info]');
  const mapOn = { stage: true, food: true, water: true, aid: true, fac: true };
  let pinSel = null;
  mapEl.innerHTML = ART.mapSVG() + PINS.map((p) => `<button type="button" class="pin p-${p.cat}${p.big ? ' big' : ''}" style="--x:${p.x}%;--y:${p.y}%" data-pin="${p.id}" aria-pressed="false" aria-label="${esc(p.name)}, ${CATN[p.cat]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[p.cat]}</svg></button>`).join('');
  function renderInfo() {
    const p = PINS.find((x) => x.id === pinSel);
    $$('.pin', mapEl).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pin === pinSel)));
    if (!p) {
      const vis = PINS.filter((x) => mapOn[x.cat]);
      info.innerHTML = `<p class="mi-kind">Festival grounds</p><h3>Tap a pin</h3><p>${vis.length} places shown. Or pick one from the list.</p><ul class="map-list">${vis.map((x) => `<li><button type="button" data-pick="${x.id}"><i style="--k:var(--${{ stage: 'lilac', food: 'gold', water: 'teal', aid: 'red', fac: 'text' }[x.cat]})" aria-hidden="true"></i>${esc(x.name)}</button></li>`).join('')}</ul>`;
      return;
    }
    info.innerHTML = `<p class="mi-kind"><i style="--k:var(--${{ stage: 'lilac', food: 'gold', water: 'teal', aid: 'red', fac: 'text' }[p.cat]})" aria-hidden="true"></i>${CATN[p.cat]}</p><h3>${esc(p.name)}</h3><p>${esc(p.d)}</p><dl><dt>Open</dt><dd>${p.hours}</dd><dt>Nearby</dt><dd>${esc(p.near)}</dd></dl><p style="margin-top:14px"><button type="button" class="link-btn" data-pick="">Show all places</button></p>`;
  }
  mapEl.addEventListener('click', (e) => { const b = e.target.closest('[data-pin]'); if (b) { pinSel = pinSel === b.dataset.pin ? null : b.dataset.pin; renderInfo(); } });
  info.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pick]'); if (!b) return;
    pinSel = b.dataset.pick || null; renderInfo();
    if (pinSel) { const pin = $(`[data-pin="${pinSel}"]`, mapEl); pin.focus({ preventScroll: true }); const sc = $('.map-scroll'); const r = pin.getBoundingClientRect(), sr = sc.getBoundingClientRect(); if (r.left < sr.left || r.right > sr.right) sc.scrollBy({ left: r.left - sr.left - sr.width / 2, behavior: 'smooth' }); }
  });
  $$('[data-map-cat]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.mapCat; mapOn[k] = !mapOn[k]; b.setAttribute('aria-pressed', String(mapOn[k]));
    $$('.pin', mapEl).forEach((p) => { p.hidden = !mapOn[PINS.find((x) => x.id === p.dataset.pin).cat]; });
    if (pinSel && !mapOn[PINS.find((x) => x.id === pinSel).cat]) pinSel = null;
    renderInfo();
  }));

  /* ================================================================ countdown */
  const GATES = Date.UTC(2027, 1, 18, 13, 0, 0); // 17:00 in Muscat (UTC+4)
  const cd = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
  function tickCD() {
    let left = Math.max(0, GATES - Date.now()) / 1000;
    const d = Math.floor(left / 86400); left -= d * 86400;
    const h = Math.floor(left / 3600); left -= h * 3600;
    const m = Math.floor(left / 60); const s = Math.floor(left - m * 60);
    cd.d.textContent = d; cd.h.textContent = String(h).padStart(2, '0'); cd.m.textContent = String(m).padStart(2, '0'); cd.s.textContent = String(s).padStart(2, '0');
    $('.count').setAttribute('aria-label', `${d} days, ${h} hours and ${m} minutes until the gates open`);
  }
  tickCD(); setInterval(tickCD, 1000);

  /* ================================================================ nav */
  const menuBtn = $('[data-menu]'), mnav = $('#mnav');
  function closeMenu() { if (!mnav.hidden) { mnav.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); } }
  menuBtn.addEventListener('click', () => {
    const open = mnav.hidden; mnav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) $('a', mnav).focus();
  });
  mnav.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mnav.hidden) { closeMenu(); menuBtn.focus(); } });
  document.addEventListener('click', (e) => { if (!mnav.hidden && !e.target.closest('#mnav') && !e.target.closest('[data-menu]')) closeMenu(); });
  if ('IntersectionObserver' in window) {
    const links = $$('.nav a');
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => { if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    }), { rootMargin: '-40% 0px -55% 0px' });
    ['lineup', 'timetable', 'tickets', 'merch', 'map', 'faq'].forEach((s) => io.observe($('#' + s)));
  }

  /* ================================================================ newsletter */
  $('[data-news]').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#n-email'), msg = $('[data-news-msg]');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim())) { msg.textContent = 'Please enter a valid email address.'; msg.classList.add('err'); inp.setAttribute('aria-invalid', 'true'); inp.focus(); return; }
    inp.removeAttribute('aria-invalid'); msg.classList.remove('err');
    msg.textContent = 'You’re on the list. A live site would send a welcome email now.'; inp.value = '';
  });

  /* ================================================================ start */
  renderHeadliners(); renderLineup(); renderTT(); renderSchedule(); renderTiers(); renderMerch(); renderCart(); renderInfo();
  syncAudioUI(null);
})();

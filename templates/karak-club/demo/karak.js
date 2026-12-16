/* Karak Club demo: menu, mixer, tray and pickup order, stamps, deal wheel,
   draggable desktop windows, events, branches in Muscat time and the feed.
   Everything runs in the page. Nothing is sent anywhere. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const omr = (n) => (Math.round(n * 1000) / 1000).toFixed(3);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem('karak-club:' + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem('karak-club:' + k, JSON.stringify(v)); } catch (_) { /* storage is optional */ } },
  };

  /* toast */
  const toastEl = $('[data-toast]');
  let toastT;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  };

  /* header + mobile nav */
  const burger = $('.burger'), nav = $('#nav');
  const setNav = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close site navigation' : 'Open site navigation');
    nav.classList.toggle('is-open', open);
  };
  burger.addEventListener('click', () => setNav(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); burger.focus(); } });
  document.addEventListener('click', (e) => { if (nav.classList.contains('is-open') && !e.target.closest('.top')) setNav(false); });

  /* reveal on scroll */
  const rise = $$('[data-rise]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    rise.forEach((el) => io.observe(el));
  } else rise.forEach((el) => el.classList.add('is-in'));

  /* ---------- Muscat time ---------- */
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const muscat = () => {
    // Muscat is UTC+4 all year (no daylight saving).
    const d = new Date(Date.now() + 4 * 3600000);
    return { day: d.getUTCDay(), mins: d.getUTCHours() * 60 + d.getUTCMinutes(), date: d.getUTCDate(), month: d.getUTCMonth(), ms: d.getTime() };
  };
  const clockLabel = (m) => {
    m = ((m % 1440) + 1440) % 1440;
    const h = Math.floor(m / 60), mm = m % 60;
    const ap = h < 12 ? 'am' : 'pm';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${String(mm).padStart(2, '0')} ${ap}`;
  };

  /* ---------- branches ---------- */
  const BRANCHES = [
    { id: 'seeb', n: 1, name: 'Al Seeb', area: 'Al Seeb, Muscat', tag: 'The night owl', bg: 'var(--pink)', hours: () => [960, 1620], feats: ['Open-mic stage', 'Drive-up pickup', 'Late kitchen'] },
    { id: 'khuwair', n: 2, name: 'Al Khuwair', area: 'Al Khuwair, Muscat', tag: 'The big one', bg: 'var(--saffron)', hours: (d) => (d === 5 ? [750, 1560] : [390, 1560]), feats: ['Biggest stage', 'Board games', 'Study tables'] },
    { id: 'qurum', n: 3, name: 'Qurum', area: 'Qurum, Muscat', tag: 'The beach one', bg: 'var(--cardamom)', hours: () => [420, 1440], feats: ['5 min to the beach', 'Vinyl breakfasts', 'Kids corner'] },
  ];
  const openAt = (b, day, m) => {
    const [o, c] = b.hours(day);
    if (m >= o && m < c) return true;
    const [, pc] = b.hours((day + 6) % 7);
    return pc > 1440 && m < pc - 1440;
  };
  const statusOf = (b, now = muscat()) => {
    const { day, mins } = now;
    const [o, c] = b.hours(day);
    if (mins >= o && mins < c) return { open: true, text: `Open now · until ${clockLabel(c)}` };
    const [, pc] = b.hours((day + 6) % 7);
    if (pc > 1440 && mins < pc - 1440) return { open: true, text: `Open now · until ${clockLabel(pc)}` };
    if (mins < o) return { open: false, text: `Closed · opens ${clockLabel(o)}` };
    return { open: false, text: `Closed · opens ${clockLabel(b.hours((day + 1) % 7)[0])} tomorrow` };
  };
  const hoursText = (b, day) => { const [o, c] = b.hours(day); return `${clockLabel(o)} – ${clockLabel(c)}`; };

  const brList = $('[data-branches]');
  const renderBranches = () => {
    const now = muscat();
    brList.innerHTML = BRANCHES.map((b) => {
      const s = statusOf(b, now);
      return `<li class="br" data-br="${b.id}" tabindex="-1"><img class="location" src="photos/${b.id}.jpg" loading="lazy" alt="">
        <span class="br-n" style="--bg:${b.bg}" aria-hidden="true">${b.n}</span>
        <div class="br-h"><h3>${b.name}</h3><span class="status ${s.open ? 'open' : 'closed'}">${s.text}</span></div>
        <p class="br-addr">${b.area} · ${b.tag}<small>Fictional address for this demo</small></p>
        <div class="br-body">
          <p class="br-hours"><span><svg aria-hidden="true"><use href="#i-clock"/></svg>Today ${hoursText(b, now.day)}</span>${b.id === 'khuwair' ? '<span>Fridays from 12:30 pm</span>' : '<span>Every day</span>'}</p>
          <p class="br-feats">${b.feats.map((f) => `<span>${f}</span>`).join('')}</p>
          <div class="br-foot"><button type="button" class="btn btn-cream btn-sm" data-pick="${b.id}">Order from ${b.name}</button></div>
        </div>
      </li>`;
    }).join('');
  };
  renderBranches();
  BRANCHES.forEach(branch => {
    const pin = $(`[data-pin="${branch.id}"]`);
    const showBranch = () => {
      const card = $(`[data-br="${branch.id}"]`);
      card.focus({preventScroll:true});
      card.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
      if (!reduce.matches) card.animate([{background:'#ffcb50'},{background:'var(--cream)'}],1200);
    };
    pin.onclick = showBranch;
  });
  brList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pick]');
    if (!btn) return;
    const r = $(`input[name="branch"][value="${btn.dataset.pick}"]`);
    r.checked = true;
    onBranch();
    $('#order').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
    setTimeout(() => r.focus({ preventScroll: true }), reduce.matches ? 0 : 600);
  });
  const hot = (id, on) => { const p = $(`[data-pin="${id}"]`); if (p) p.classList.toggle('is-hot', on); };
  brList.addEventListener('pointerover', (e) => { const li = e.target.closest('[data-br]'); $$('[data-pin]').forEach((p) => p.classList.toggle('is-hot', !!li && p.dataset.pin === li.dataset.br)); });
  brList.addEventListener('pointerleave', () => $$('[data-pin]').forEach((p) => p.classList.remove('is-hot')));
  brList.addEventListener('focusin', (e) => { const li = e.target.closest('[data-br]'); if (li) { $$('[data-pin]').forEach((p) => p.classList.remove('is-hot')); hot(li.dataset.br, true); } });

  const clockEl = $('[data-clock]');
  const tickClock = () => { const n = muscat(); clockEl.textContent = `It’s ${DAYS[n.day]} ${clockLabel(n.mins)} in Muscat`; };
  tickClock();

  /* ---------- menu ---------- */
  const MENU = {
    karak: [
      ['k1', 'Classic karak', 'Black tea boiled with cardamom and evaporated milk until it turns the colour of toffee.', 0.3, 'v gf', 'cup', 'Best seller'],
      ['k2', 'Saffron karak', 'Our classic with a pinch of real saffron threads. Golden, floral, a little fancy.', 0.5, 'v gf', 'cup'],
      ['k3', 'Ginger karak', 'Fresh ginger simmered in with the tea. Warming with a small kick.', 0.4, 'v gf', 'cup'],
      ['k7', 'Cinnamon karak', 'Black tea simmered with cinnamon bark and milk for a warm, gently spiced finish.', 0.4, 'v gf', 'cup'],
      ['k4', 'Double-brew karak', 'Twice the tea for long nights and very early mornings.', 0.45, 'v gf', 'cup'],
      ['k5', 'Oat karak', 'Made with oat milk, still slow-boiled, still strong.', 0.55, 'v vg gf', 'cup'],
      ['k6', 'Karak flask', 'One litre with six paper cups. For the office, the beach or the majlis.', 2.8, 'v gf', 'flask', 'Share it'],
    ],
    coffee: [
      ['c1', 'Kahwa and dates', 'Light-roast coffee with cardamom and rosewater, served with three dates.', 0.8, 'v vg gf', 'coffee'],
      ['c2', 'Cardamom cortado', 'Double espresso, warm milk and a whisper of cardamom.', 1.2, 'v gf', 'coffee'],
      ['c3', 'Spanish latte', 'Espresso with sweetened condensed milk. Smooth and very easy to like.', 1.4, 'v gf', 'coffee'],
      ['c4', 'Saffron flat white', 'Silky milk steamed with saffron over a double shot.', 1.6, 'v gf', 'coffee', 'New'],
      ['c5', 'Filter coffee', 'A big mug of the house blend. Refill for 0.300 OMR.', 0.9, 'v vg gf', 'coffee'],
    ],
    cold: [
      ['d1', 'Iced karak', 'Our classic, chilled overnight and poured over ice.', 0.9, 'v gf', 'cold', 'Summer hit'],
      ['d2', 'Karak milkshake', 'Karak ice cream blended with milk and topped with crushed biscuit.', 1.6, 'v', 'cold'],
      ['d3', 'Lemon mint cooler', 'Fresh lemon, a fistful of mint and crushed ice.', 0.9, 'v vg gf cf', 'cold'],
      ['d4', 'Rose milk', 'Cold milk with rose syrup and basil seeds.', 1.0, 'v gf cf', 'cold'],
      ['d5', 'Mango lassi', 'Yoghurt and mango, blended thick.', 1.1, 'v gf cf', 'cold'],
      ['d6', 'Iced saffron latte', 'Saffron milk and espresso over ice.', 1.7, 'v gf', 'cold'],
    ],
    snacks: [
      ['s1', 'Chilli chip sandwich', 'Soft roll, cream cheese, chilli sauce and a handful of crushed crisps. The Muscat classic, our way.', 0.6, 'v cf', 'sand', 'Cult'],
      ['s2', 'Egg paratha roll', 'Flaky paratha with masala omelette and a little green chutney.', 0.7, 'v cf', 'paratha'],
      ['s3', 'Cheese and honey paratha', 'Melty white cheese, local honey, folded and griddled.', 0.8, 'v cf', 'paratha'],
      ['s4', 'Veg samosa trio', 'Spiced potato and pea, with tamarind dip.', 0.5, 'v vg cf', 'samosa'],
      ['s5', 'Chicken samosa trio', 'Minced chicken with onion and coriander.', 0.6, 'cf', 'samosa'],
      ['s6', 'Za’atar manakeesh', 'Flatbread with za’atar and olive oil, straight from the oven.', 0.7, 'v vg cf', 'paratha'],
      ['s7', 'Falafel wrap', 'Falafel, pickles, tahini and salad in thin bread.', 0.9, 'v vg cf', 'wrap'],
      ['s8', 'Masala potato chaat', 'Crispy potatoes, chickpeas, yoghurt and three chutneys.', 0.7, 'v gf cf', 'sweet'],
      ['s9', 'Luqaimat', 'Six crisp dumplings with date syrup and sesame.', 1.0, 'v vg cf', 'sweet'],
    ],
  };
  const TAGN = { v: 'V', vg: 'VG', gf: 'GF', cf: 'CF' };
  const TAGL = { v: 'vegetarian', vg: 'vegan', gf: 'gluten-free', cf: 'caffeine-free' };
  const ITEMS = {};
  Object.entries(MENU).forEach(([cat, list]) => list.forEach(([id, name, desc, price, tags, icon, badge]) => { ITEMS[id] = { id, cat, name, desc, price, tags: tags.split(' '), icon, badge }; }));

  let tab = 'karak';
  const filters = new Set();
  const grid = $('#menu-panel');
  const renderMenu = () => {
    const list = MENU[tab].map((r) => ITEMS[r[0]]).filter((it) => [...filters].every((f) => it.tags.includes(f)));
    grid.setAttribute('aria-labelledby', `tab-${tab}`);
    if (!list.length) {
      grid.innerHTML = `<p class="menu-empty">Nothing in ${tab === 'snacks' ? 'Snacks' : tab[0].toUpperCase() + tab.slice(1)} matches those filters. Try removing one.</p>`;
      return;
    }
    grid.innerHTML = list.map((it, i) => `<article class="item" style="--i:${i}">
      ${it.badge ? `<span class="badge-pop">${it.badge}</span>` : ''}
      <div class="item-art"><img src="photos/${it.id}.jpg" alt="" loading="lazy" width="410" height="410"></div>
      <div class="item-top">
        <div><h3>${esc(it.name)}</h3><p>${esc(it.desc)}</p>
        <p class="item-tags">${it.tags.filter((t) => t !== '').map((t) => `<span title="${TAGL[t]}"><span class="sr">${TAGL[t]}</span><span aria-hidden="true">${TAGN[t]}</span></span>`).join('')}</p></div>
      </div>
      <div class="item-foot"><p class="price">${omr(it.price)}<small>OMR</small></p><button type="button" class="add" data-add="${it.id}" aria-label="Add ${esc(it.name)} to tray">+ Add</button></div>
    </article>`).join('');
  };
  renderMenu();
  const tabs = $$('[role=tab]');
  const selectTab = (btn, focus) => {
    tabs.forEach((t) => { const on = t === btn; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    tab = btn.dataset.tab;
    renderMenu();
    if (focus) btn.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', (e) => {
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); selectTab(tabs[j], true); }
    });
  });
  $$('[data-filter]').forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter, on = !filters.has(f);
    on ? filters.add(f) : filters.delete(f);
    b.setAttribute('aria-pressed', String(on));
    renderMenu();
  }));
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    const it = ITEMS[b.dataset.add];
    addLine({ id: it.id, name: it.name, price: it.price, karak: it.cat === 'karak' }, 1, false);
    b.classList.add('is-done');
    b.textContent = 'Added';
    setTimeout(() => { b.classList.remove('is-done'); b.textContent = '+ Add'; }, 1400);
  });

  /* ---------- tray (cart) ---------- */
  let cart = store.get('cart', []);
  if (!Array.isArray(cart)) cart = [];
  let promo = null;
  const PRIZES = {
    'SPIN-SAMOSA': { id: 'prize-samosa', name: 'Veg samosa trio', note: 'Spin prize', price: 0 },
    'SPIN-LUQ': { id: 'prize-luq', name: 'Luqaimat', note: 'Spin prize', price: 0 },
    'SPIN-GINGER': { id: 'prize-ginger', name: 'Ginger shot', note: 'Spin prize', price: 0 },
  };
  const karakCount = () => cart.reduce((n, l) => n + (l.karak ? l.qty : 0), 0);
  const subtotal = () => cart.reduce((n, l) => n + l.price * l.qty, 0);
  const PROMOS = {
    CLUB10: { label: 'CLUB10 · 10% off', calc: (s) => s * 0.1 },
    'SPIN-10OFF': { label: 'Spin deal · 10% off', calc: (s) => s * 0.1 },
    'SPIN-100BZ': { label: 'Spin deal · 100 baisa off each karak', calc: () => karakCount() * 0.1, need: 'Add a karak to use this deal.' },
    'SPIN-HALF': { label: 'Spin deal · second karak half price', calc: () => { const p = cart.filter((l) => l.karak).flatMap((l) => Array(l.qty).fill(l.price)).sort((a, b) => a - b); return p.length >= 2 ? p[0] / 2 : 0; }, need: 'Add two karaks to use this deal.' },
    'SPIN-SAFFRON': { label: 'Spin deal · free saffron upgrade', calc: () => (karakCount() ? 0.15 : 0), need: 'Add a karak to use this deal.' },
    'SPIN-DOUBLE': { label: 'Spin deal · double stamps', calc: () => 0 },
    'SPIN-SAMOSA': { label: 'Spin deal · free samosa trio', calc: () => 0 },
    'SPIN-LUQ': { label: 'Spin deal · free luqaimat', calc: () => 0 },
    'SPIN-GINGER': { label: 'Spin deal · free ginger shot', calc: () => 0 },
  };
  const discount = () => (promo ? Math.min(subtotal(), PROMOS[promo].calc(subtotal())) : 0);
  const count = () => cart.reduce((n, l) => n + l.qty, 0);

  const trayEl = $('[data-tray]'), trayEmpty = $('[data-tray-empty]'), trayLive = $('[data-tray-live]');
  const fab = $('[data-fab]'), fabText = $('[data-fab-text]');
  let orderVisible = false;
  const renderTray = () => {
    store.set('cart', cart);
    trayEl.innerHTML = cart.map((l, i) => `<li>
      <span class="t-name">${ITEMS[l.id] ? `<img loading="lazy" src="photos/${ITEMS[l.id].id}.jpg" alt="">` : ''}${esc(l.name)}${l.note ? `<span class="t-note">${esc(l.note)}</span>` : ''}</span>
      <span class="t-price">${l.price ? omr(l.price * l.qty) : 'Free'}</span>
      <div class="qty" role="group" aria-label="Quantity of ${esc(l.name)}">
        <button type="button" data-q="-1" data-i="${i}" aria-label="One less ${esc(l.name)}">−</button>
        <output aria-live="off">${l.qty}</output>
        <button type="button" data-q="1" data-i="${i}" aria-label="One more ${esc(l.name)}" ${l.price === 0 ? 'disabled hidden' : ''}>+</button>
        <button type="button" class="rm" data-rm="${i}" aria-label="Remove ${esc(l.name)}">Remove</button>
      </div></li>`).join('');
    trayEmpty.hidden = cart.length > 0;
    const sub = subtotal(), d = discount();
    $('[data-sub]').textContent = `${omr(sub)} OMR`;
    $('[data-disc-row]').hidden = !promo;
    $('[data-disc-label]').textContent = promo ? PROMOS[promo].label : 'Discount';
    $('[data-disc]').textContent = `−${omr(d)} OMR`;
    $('[data-total]').textContent = `${omr(Math.max(0, sub - d))} OMR`;
    const c = count();
    $('[data-count]').textContent = c;
    fabText.textContent = `Tray · ${c} · ${omr(Math.max(0, sub - d))} OMR`;
    fab.hidden = !c || orderVisible;
    if (promo && PROMOS[promo].need && d === 0 && sub > 0) setPromoMsg(PROMOS[promo].need, false);
  };
  const bump = () => { const b = $('.top-cta'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
  const addLine = (line, qty = 1, showToast = true) => {
    const ex = cart.find((l) => l.id === line.id);
    if (ex) { if (line.price !== 0) ex.qty += qty; } else cart.push({ ...line, qty });
    renderTray();
    bump();
    trayLive.textContent = `${line.name} added. ${count()} in your tray.`;
    if (showToast) toast(`${line.name} added to your tray`);
  };
  trayEl.addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) {
      const l = cart[+q.dataset.i];
      l.qty += +q.dataset.q;
      let msg = `${l.name}: ${l.qty}`;
      if (l.qty <= 0) { cart.splice(+q.dataset.i, 1); msg = `${l.name} removed`; }
      renderTray();
      trayLive.textContent = msg;
      const again = $(`[data-i="${q.dataset.i}"][data-q="${q.dataset.q}"]`, trayEl);
      (again || $('[data-place]')).focus();
    } else if (rm) {
      const [l] = cart.splice(+rm.dataset.rm, 1);
      renderTray();
      trayLive.textContent = `${l.name} removed`;
      $('[data-place]').focus();
    }
  });
  $('[data-quick-add]').addEventListener('click', () => { const it = ITEMS.k1; addLine({ id: it.id, name: it.name, price: it.price, karak: true }); $('[data-place]').focus(); });

  // FAB visible when the tray has items and the order section is off screen
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { orderVisible = es[0].isIntersecting; fab.hidden = !count() || orderVisible; }, { threshold: 0.12 }).observe($('#order'));
  }

  /* promo codes */
  const promoIn = $('[data-promo]'), promoMsg = $('[data-promo-msg]');
  const setPromoMsg = (t, ok) => { promoMsg.textContent = t; promoMsg.classList.toggle('ok', !!ok); };
  const applyPromo = (raw, quiet) => {
    const code = String(raw || '').trim().toUpperCase();
    if (!code) { promo = null; setPromoMsg('', false); renderTray(); return false; }
    if (!PROMOS[code]) { setPromoMsg(`“${code}” isn’t a code we know. Try CLUB10 or spin the cardamom.`, false); promoIn.setAttribute('aria-invalid', 'true'); return false; }
    promoIn.removeAttribute('aria-invalid');
    // remove prizes from an earlier code
    if (promo && promo !== code && PRIZES[promo]) cart = cart.filter((l) => l.id !== PRIZES[promo].id);
    promo = code;
    promoIn.value = code;
    if (PRIZES[code] && !cart.some((l) => l.id === PRIZES[code].id)) cart.push({ ...PRIZES[code], qty: 1 });
    renderTray();
    setPromoMsg(`${PROMOS[code].label} applied.`, true);
    if (!quiet) toast(`${PROMOS[code].label} applied`);
    return true;
  };
  $('[data-welcome]').onclick = () => {
    if (applyPromo('CLUB10')) $('#order').scrollIntoView();
  };
  $('[data-promo-apply]').addEventListener('click', () => applyPromo(promoIn.value));
  promoIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); applyPromo(promoIn.value); } });

  /* branch picker + pickup times */
  const pick = $('[data-branch-pick]'), timeSel = $('[data-time]'), timeHint = $('[data-time-hint]');
  const renderPick = () => {
    const now = muscat();
    const firstOpen = (BRANCHES.find((b) => statusOf(b, now).open) || BRANCHES[1]).id;
    const cur = ($('input[name="branch"]:checked') || {}).value || firstOpen;
    pick.innerHTML = BRANCHES.map((b) => { const s = statusOf(b, now); return `<label class="bp"><input type="radio" name="branch" value="${b.id}" ${b.id === cur ? 'checked' : ''}><span><img src="photos/${b.id}.jpg" alt="" loading="lazy"><b>${b.name}</b><span class="status ${s.open ? 'open' : 'closed'}">${s.open ? 'Open now' : 'Closed now'}</span><small>${s.text.replace(/^(Open now|Closed) · /, (m) => (m.startsWith('Open') ? 'Until ' : 'Opens ')).replace(/^Until until /, 'Until ').replace(/^Opens opens /, 'Opens ')}</small></span></label>`; }).join('');
  };
  const slotsFor = (b) => {
    const now = muscat();
    const out = [];
    const st = statusOf(b, now);
    if (st.open) out.push({ v: 'asap', t: 'ASAP, about 10 minutes' });
    let a = Math.ceil((now.mins + 15) / 10) * 10;
    for (; a < now.mins + 1440 * 2 && out.length < 18; a += 10) {
      const off = Math.floor(a / 1440), day = (now.day + off) % 7, m = a % 1440;
      if (!openAt(b, day, m)) continue;
      // keep a few minutes before closing
      const label = `${off === 0 ? 'Today' : off === 1 ? 'Tomorrow' : DAYS[day]} ${clockLabel(m)}`;
      out.push({ v: String(a), t: label });
    }
    return { out, st };
  };
  const curBranch = () => BRANCHES.find((b) => b.id === ($('input[name="branch"]:checked') || {}).value) || BRANCHES[0];
  const onBranch = () => {
    const b = curBranch();
    const { out, st } = slotsFor(b);
    timeSel.innerHTML = out.map((o) => `<option value="${o.v}">${o.t}</option>`).join('');
    timeHint.textContent = st.open ? `${b.name} is open now. Pick ASAP or a later time.` : `${b.name} is closed right now, so these are pre-orders for when it opens.`;
  };
  renderPick();
  onBranch();
  pick.addEventListener('change', onBranch);
  setInterval(() => { if (document.hidden) return; tickClock(); renderBranches(); const keep = timeSel.value; renderPick(); onBranch(); if ([...timeSel.options].some((o) => o.value === keep)) timeSel.value = keep; }, 60000);

  /* place order */
  const nameIn = $('[data-cupname]'), nameErr = $('[data-name-err]'), orderErr = $('[data-order-err]');
  const receipt = $('[data-receipt]'), ticket = $('[data-ticket]');
  let progT = [];
  nameIn.addEventListener('input', () => { if (nameIn.value.trim()) { nameIn.removeAttribute('aria-invalid'); nameErr.textContent = ''; } });
  $('[data-order]').addEventListener('submit', (e) => e.preventDefault());
  $('[data-place]').addEventListener('click', () => {
    orderErr.textContent = '';
    if (!cart.length) { orderErr.textContent = 'Your tray is empty. Add something from the menu first.'; return; }
    const nm = nameIn.value.trim();
    if (!nm) {
      nameIn.setAttribute('aria-invalid', 'true');
      nameErr.textContent = 'Please add a name so we can write it on your cup.';
      orderErr.textContent = 'One more thing: a name for the cup (step 3).';
      nameIn.focus();
      return;
    }
    const b = curBranch();
    const code = `K-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = Math.max(0, subtotal() - discount());
    const timeLabel = timeSel.options[timeSel.selectedIndex] ? timeSel.options[timeSel.selectedIndex].text : 'As soon as possible';
    let earned = karakCount() * (promo === 'SPIN-DOUBLE' ? 2 : 1);
    $('[data-code]').textContent = code;
    $('[data-t-branch]').textContent = `${b.name}, Muscat`;
    $('[data-t-time]').textContent = timeLabel.replace('ASAP, about 10 minutes', 'In about 10 minutes');
    $('[data-t-name]').textContent = nm;
    $('[data-t-total]').textContent = `${omr(total)} OMR`;
    if (earned) {
      const before = stamps;
      stamps = Math.min(10, stamps + earned);
      earned = stamps - before;
      renderStamps();
      $('[data-t-stamps]').textContent = earned ? `${earned} stamp${earned > 1 ? 's' : ''} added to your card (${stamps} of 10).${stamps >= 10 ? ' Your next karak is free!' : ''}` : 'Your stamp card is already full. Redeem your free cup next time.';
    } else $('[data-t-stamps]').textContent = 'Tip: every karak earns a stamp on your card.';
    receipt.hidden = true;
    ticket.hidden = false;
    $('[data-ticket-h]').textContent = 'Order received';
    const steps = $$('[data-progress] li');
    steps.forEach((s, i) => s.classList.toggle('is-on', i === 0));
    progT.forEach(clearTimeout);
    progT = [
      setTimeout(() => { steps[1].classList.add('is-on'); $('[data-ticket-h]').textContent = 'Brewing your order'; }, 2200),
      setTimeout(() => { steps[2].classList.add('is-on'); $('[data-ticket-h]').textContent = 'Ready on the counter (demo)'; }, 5200),
    ];
    ticket.focus();
    cart = [];
    promo = null;
    promoIn.value = '';
    setPromoMsg('', false);
    renderTray();
  });
  $('[data-new-order]').addEventListener('click', () => {
    progT.forEach(clearTimeout);
    ticket.hidden = true;
    receipt.hidden = false;
    $('#tray-h').setAttribute('tabindex', '-1');
    $('#tray-h').focus();
  });

  /* ---------- mixer ---------- */
  const mixForm = $('[data-mixer]');
  const SIZES = { s: { p: 0.3, lv: 0.5, n: 'Small' }, m: { p: 0.45, lv: 0.68, n: 'Regular' }, l: { p: 0.6, lv: 0.84, n: 'Large' } };
  const STRENGTH = ['Light', 'Classic', 'Strong', 'Double brew'];
  const SUGAR = ['No sugar', 'A little', 'Normal', 'Sweet', 'Very sweet'];
  const TEA = ['#c06a24', '#a14d12', '#7e360a', '#5a2405'];
  const MILK = { evap: { c: '#f9dcaa', a: 0.28, p: 0, n: 'Evaporated' }, fresh: { c: '#fdecd0', a: 0.36, p: 0, n: 'Fresh' }, oat: { c: '#efdcb8', a: 0.33, p: 0.15, n: 'Oat' }, cond: { c: '#f7d394', a: 0.3, p: 0, n: 'Condensed' } };
  const SPICE = { cardamom: 0, saffron: 0.15, ginger: 0.05, cinnamon: 0.05 };
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const toHex = (a) => '#' + a.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = hex(a), y = hex(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };
  const lum = (h) => { const [r, g, b] = hex(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const level = $('[data-level]'), sugarG = $('[data-sugar]'), stopTop = $('[data-stop="top"]'), stopBot = $('[data-stop="bot"]');
  const mixPrice = $('[data-mix-price]'), mixName = $('[data-mix-name]');
  let lastMix = null, lastSugar = -1;
  const readMix = () => {
    const fd = new FormData(mixForm);
    return { size: fd.get('size') || 'm', strength: +fd.get('strength'), sugar: +fd.get('sugar'), milk: fd.get('milk') || 'evap', spices: fd.getAll('spice') };
  };
  const nick = (m) => {
    const has = (s) => m.spices.includes(s);
    if (m.strength === 4) return 'The Night Shift';
    if (has('saffron') && m.milk === 'cond') return 'The Golden Majlis';
    if (has('saffron')) return 'The Saffron Sunset';
    if (has('ginger') && has('cinnamon')) return 'The Spice Souq';
    if (has('ginger')) return 'The Ginger Kick';
    if (m.sugar === 0) return 'The Purist';
    if (m.sugar === 4) return 'The Sugar Rush';
    if (m.milk === 'oat') return 'The Oat-standing';
    if (m.strength === 1) return 'The Easy Breeze';
    return 'The Club Classic';
  };
  const stream = $('.tea-stream');
  const pourTea = () => {
    if (reduce.matches) return;
    stream.getAnimations().forEach(a => a.cancel());
    stream.animate([{opacity:0}, {opacity:1,offset:.12}, {opacity:1,offset:.7}, {opacity:0}], 850);
  };
  const updateMix = () => {
    const m = readMix();
    const previous = lastMix;
    lastMix = m;
    // colour
    let c = mix(TEA[m.strength - 1], MILK[m.milk].c, MILK[m.milk].a);
    if (m.spices.includes('saffron')) c = mix(c, '#e3a13a', 0.2);
    if (m.spices.includes('ginger')) c = mix(c, '#d9b44a', 0.06);
    if (m.spices.includes('cinnamon')) c = mix(c, '#7a3a12', 0.08);
    stopTop.setAttribute('stop-color', mix(c, MILK[m.milk].c, 0.16));
    stopBot.setAttribute('stop-color', mix(c, '#351707', 0.18));
    $('[data-swatch]').style.backgroundColor = c;
    const L = lum(c);
    const cname = L > 0.36 ? 'milky beige' : L > 0.24 ? 'caramel' : L > 0.15 ? 'toffee' : L > 0.09 ? 'chestnut' : 'midnight brew';
    $('[data-colour]').textContent = `Colour: ${cname}`;
    // level
    const y = 346 - SIZES[m.size].lv * 236;
    level.style.transform = `translateY(${y}px)`;
    const stage = $('.mix-stage');
    stage.style.setProperty('--tea-y', y + 'px');
    stage.style.setProperty('--tea', c);
    const pourMore = previous && SIZES[m.size].lv > SIZES[previous.size].lv;
    if (pourMore) pourTea();
    $('#mx-strength').setAttribute('aria-valuetext', STRENGTH[m.strength - 1]);
    $('#mx-sugar').setAttribute('aria-valuetext', SUGAR[m.sugar]);
    // spices
    $$('[data-spice]').forEach((g) => g.classList.toggle('off', !m.spices.includes(g.dataset.spice)));
    // sugar cubes on the saucer
    if (m.sugar !== lastSugar) {
      const pos = [[44, 340], [64, 342], [54, 324], [84, 344]];
      sugarG.innerHTML = pos.slice(0, m.sugar).map(([x, yy], i) => `<rect x="${x}" y="${yy}" width="18" height="18" rx="3" fill="#fffdf7" stroke="#351707" stroke-width="3" style="animation-delay:${i * 60}ms"/>`).join('');
      lastSugar = m.sugar;
    }
    // outputs
    $('[data-out="strength"]').textContent = STRENGTH[m.strength - 1];
    $('[data-out="sugar"]').textContent = SUGAR[m.sugar];
    $$('.range', mixForm).forEach((r) => r.style.setProperty('--p', `${((r.value - r.min) / (r.max - r.min)) * 100}%`));
    // price
    const p = SIZES[m.size].p + (m.strength === 4 ? 0.05 : 0) + MILK[m.milk].p + m.spices.reduce((n, s) => n + SPICE[s], 0);
    const txt = omr(p);
    if (mixPrice.textContent !== txt) { mixPrice.textContent = txt; mixPrice.classList.remove('pop'); void mixPrice.offsetWidth; mixPrice.classList.add('pop'); setTimeout(() => mixPrice.classList.remove('pop'), 300); }
    mixName.textContent = nick(m);
    $('[data-mix-title]').textContent = `Your karak: ${SIZES[m.size].n}, ${STRENGTH[m.strength - 1].toLowerCase()} strength, ${SUGAR[m.sugar].toLowerCase()}, ${MILK[m.milk].n.toLowerCase()} milk${m.spices.length ? ', with ' + m.spices.join(', ') : ', no spices'}. Colour ${cname}.`;
    return p;
  };
  mixForm.addEventListener('input', updateMix);
  mixForm.addEventListener('change', updateMix);
  updateMix();
  let fillAnimation;
  const replayPour = () => {
    if (reduce.matches) return;
    fillAnimation?.cancel();
    const frames = [{transform:'translateY(352px)'},{transform:level.style.transform}];
    const timing = {duration:850,easing:'ease-out'};
    pourTea();
    fillAnimation = level.animate(frames, timing);
    stream.animate(frames, timing);
  };
  $('.replay').addEventListener('click', replayPour);
  mixForm.addEventListener('input', () => {
    if (fillAnimation?.playState === 'running') {
      fillAnimation.cancel();
      stream.getAnimations().forEach(a => a.cancel());
    }
  }, true);
  const previewObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    previewObserver.disconnect();
    replayPour();
  }, {threshold:.35});
  previewObserver.observe($('.mix-svg'));
  $('[data-surprise]').addEventListener('click', () => {
    const r = (n) => Math.floor(Math.random() * n);
    $$('input[name=size]', mixForm)[r(3)].checked = true;
    $$('input[name=milk]', mixForm)[r(4)].checked = true;
    $('#mx-strength').value = 1 + r(4);
    $('#mx-sugar').value = r(5);
    $$('input[name=spice]', mixForm).forEach((c) => { c.checked = Math.random() < 0.45; });
    updateMix();
    replayPour();
    $('[data-mix-live]').textContent = `Surprise: ${$('[data-mix-title]').textContent} ${mixPrice.textContent} OMR.`;
  });
  mixForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const p = updateMix(), m = lastMix;
    const id = `mix-${m.size}${m.strength}${m.sugar}${m.milk}${m.spices.slice().sort().join('')}`;
    const note = `${SIZES[m.size].n} · ${STRENGTH[m.strength - 1]} · ${SUGAR[m.sugar]} · ${MILK[m.milk].n} milk${m.spices.length ? ' · ' + m.spices.join(', ') : ''}`;
    addLine({ id, name: nick(m), note, price: Math.round(p * 1000) / 1000, karak: true });
    $('[data-mix-live]').textContent = `${nick(m)} added to your tray for ${omr(p)} OMR.`;
  });

  // Featured drinks use the same item IDs and prices as the menu.
  const hero = $('.hero'), pour = $('.pour'), photo = $('.brew-photo');
  const flavours = $$('.flavours button');
  const accents = ['#ffbc14', '#dab4f6', '#b2cf61', '#ff8996'];
  let current = 0;
  const selectBrew = (index) => {
    current = (index + flavours.length) % flavours.length;
    const button = flavours[current], item = ITEMS[button.dataset.brew];
    hero.dataset.index = current;
    hero.style.setProperty('--accent', accents[current]);
    photo.style.setProperty('--pos', button.style.getPropertyValue('--pos'));
    photo.setAttribute('aria-label', item.name);
    $('.origin span', hero).textContent = '0' + (current + 1) + ' / 04';
    $('h1 span', hero).textContent = button.textContent;
    $('.lede', hero).textContent = item.desc;
    $('.hero-cta span').textContent = omr(item.price) + ' OMR';
    flavours.forEach((el, i) => el.setAttribute('aria-pressed', String(i === current)));
    if (!reduce.matches) {
      photo.animate([{ transform: 'scale(1.09)', opacity: .55 }, { transform: 'none', opacity: 1 }], {duration: 380, easing:'ease-out'});
    }
  };
  flavours.forEach((button, i) => {
    button.style.setProperty('--pos', (i % 2 * 100) + '% ' + (i > 1 ? 100 : 0) + '%');
    button.addEventListener('click', () => selectBrew(i));
  });
  selectBrew(0);
  const rotation = $('.rotation', hero);
  let rotating = !reduce.matches, rotationTimer;
  rotation.hidden = false;
  const setRotation = enabled => {
    rotating = enabled;
    clearInterval(rotationTimer);
    rotation.setAttribute('aria-label', enabled ? 'Pause slideshow' : 'Play slideshow');
    rotation.classList.toggle('paused', !enabled);
    $('.hero-copy [aria-live]').setAttribute('aria-live', enabled ? 'off' : 'polite');
    if (enabled) rotationTimer = setInterval(() => {
      if (!document.hidden && hero.getBoundingClientRect().bottom > 120 &&
          !$('.hero-cta button').matches(':hover')) selectBrew(current + 1);
    }, 2500);
  };
  setRotation(rotating);
  rotation.onclick = () => setRotation(!rotating);
  const pauseForChoice = e => {
    if (rotating && e.target !== rotation) setRotation(false);
  };
  hero.addEventListener('pointerdown', pauseForChoice);
  hero.addEventListener('focusin', pauseForChoice);
  reduce.addEventListener('change', () => setRotation(!reduce.matches));
  $('.prev', hero).onclick = () => selectBrew(current - 1);
  $('.next', hero).onclick = () => selectBrew(current + 1);
  hero.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    setRotation(false);
    selectBrew(current + (e.key === 'ArrowLeft' ? -1 : 1));
    if (e.target.matches('[data-brew]')) flavours[current].focus();
  });
  let startX;
  pour.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0 || e.target !== pour) return;
    startX = e.clientX;
    pour.setPointerCapture(e.pointerId);
  };
  pour.onpointerup = e => {
    if (startX == null || !e.isPrimary) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 35) selectBrew(current + (dx < 0 ? 1 : -1));
  };
  pour.onpointercancel = () => { startX = null; };
  $('.hero-cta button').onclick = () => {
    const {id,name,price} = ITEMS[flavours[current].dataset.brew];
    addLine({id,name,price,karak:true});
  };

  /* ---------- stamps ---------- */
  const stampsEl = $('[data-stamps]'), stampMsg = $('[data-stamp-msg]'), stampBtn = $('[data-stamp]');
  let stamps = Math.min(10, Math.max(0, +store.get('stamps', 3) || 0));
  const STAMP_SVG = '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="none" stroke="#b4500a" stroke-width="3" stroke-dasharray="4 3"/><circle cx="30" cy="30" r="20" fill="#f7931e" opacity=".9"/><use href="#i-cup" x="14" y="13" width="32" height="32"/></svg>';
  const renderStamps = () => {
    store.set('stamps', stamps);
    stampsEl.innerHTML = Array.from({ length: 10 }, (_, i) => {
      const on = i < stamps, free = i === 9;
      const label = free ? (on ? 'Reward unlocked' : 'Tenth stamp unlocks a free cup') : `Stamp ${i + 1} of 10, ${on ? 'stamped' : 'empty'}`;
      return `<li><button type="button" class="stamp${on ? ' is-on' : ''}${free ? ' free' : ''}" data-slot="${i}" aria-label="${label}" style="transform:rotate(${((i * 37) % 21) - 10}deg)">${on && !free ? STAMP_SVG : free ? (on ? '★<br>FREE' : 'FREE<br>CUP') : i + 1}</button></li>`;
    }).join('');
    $('[data-stamp-count]').textContent = `${stamps} / 10`;
    $('.stamp-card progress').value = stamps;
    $('[data-remaining]').textContent = stamps === 10 ? 'Your free karak is ready!' : (10-stamps) + ' more for a free karak';
    stampBtn.textContent = stamps >= 10 ? 'Redeem free cup' : 'Stamp a cup';
  };
  const confetti = (host) => {
    if (reduce.matches) return;
    const cols = ['#f7931e', '#8db64a', '#ff9fc0', '#ffd28a', '#fff4de'];
    const r = host.getBoundingClientRect();
    for (let i = 0; i < 28; i++) {
      const s = document.createElement('span');
      s.className = 'confetti';
      s.style.background = cols[i % cols.length];
      s.style.left = `${r.width / 2}px`;
      s.style.top = `${r.height / 2}px`;
      host.append(s);
      const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 140;
      s.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 40}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => s.remove();
    }
  };
  const doStamp = () => {
    if (stamps >= 10) {
      stamps = 0;
      renderStamps();
      addLine({ id: 'free-karak', name: 'Classic karak', note: 'Stamp reward', price: 0, karak: false });
      stampMsg.textContent = 'Free karak added to your tray. Your card starts again.';
      stampBtn.focus();
      return;
    }
    stamps += 1;
    renderStamps();
    if (stamps === 10) {
      stampMsg.textContent = 'Ten stamps! Your next karak is free. Press Redeem free cup.';
      confetti($('.w-stamps .stamp-card'));
    } else stampMsg.textContent = `Stamped. ${stamps} of 10, ${10 - stamps} to go until a free cup.`;
  };
  stampsEl.addEventListener('click', (e) => { if (e.target.closest('[data-slot]')) { doStamp(); const nxt = $(`[data-slot="${Math.min(stamps, 9)}"]`, stampsEl); if (nxt) nxt.focus(); } });
  stampBtn.addEventListener('click', doStamp);
  $('[data-stamp-reset]').addEventListener('click', () => { stamps = 0; renderStamps(); stampMsg.textContent = 'Card cleared. Demo card: stamps are kept in this browser only.'; });
  renderStamps();

  /* ---------- deal wheel ---------- */
  const SEGS = [
    { code: 'SPIN-10OFF', l: '10% OFF', msg: '10% off your whole order', bg: '#f7931e', fg: '#351707' },
    { code: 'SPIN-SAMOSA', l: 'FREE SAMOSA', msg: 'a free veg samosa trio', bg: '#fff4de', fg: '#351707' },
    { code: 'SPIN-HALF', l: '2ND CUP HALF', msg: 'your second karak at half price', bg: '#c4dd8f', fg: '#351707' },
    { code: 'SPIN-DOUBLE', l: '2× STAMPS', msg: 'double stamps on this order', bg: '#351707', fg: '#fff4de' },
    { code: 'SPIN-SAFFRON', l: 'FREE SAFFRON', msg: 'a free saffron upgrade', bg: '#ff9fc0', fg: '#351707' },
    { code: 'SPIN-LUQ', l: 'LUQAIMAT', msg: 'free luqaimat', bg: '#ffd28a', fg: '#351707' },
    { code: 'SPIN-100BZ', l: '−100 BAISA', msg: '100 baisa off every karak', bg: '#2e5b20', fg: '#fff4de' },
    { code: 'SPIN-GINGER', l: 'GINGER SHOT', msg: 'a free ginger shot', bg: '#fff4de', fg: '#351707' },
  ];
  const wheel = $('[data-wheel]'), pod = $('[data-wheel-pod]'), spinBtn = $('[data-spin]'), applyBtn = $('[data-apply]'), spinMsg = $('[data-spin-msg]');
  const pt = (deg, r) => { const a = ((deg - 90) * Math.PI) / 180; return [150 + Math.cos(a) * r, 150 + Math.sin(a) * r]; };
  wheel.innerHTML = SEGS.map((s, i) => {
    const a0 = i * 45 - 22.5, a1 = a0 + 45;
    const [x0, y0] = pt(a0, 140), [x1, y1] = pt(a1, 140);
    return `<g><path d="M150 150L${x0.toFixed(1)} ${y0.toFixed(1)}A140 140 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${s.bg}" stroke="#351707" stroke-width="3"/>
      <g transform="rotate(${i * 45} 150 150)" fill="${s.fg}"><text transform="rotate(-90 150 62)" x="150" y="62" text-anchor="middle" dominant-baseline="central">${s.l}</text></g></g>`;
  }).join('') + Array.from({ length: 8 }, (_, i) => { const [x, y] = pt(i * 45 - 22.5, 128); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#fff4de" stroke="#351707" stroke-width="2"/>`; }).join('');
  let rot = 0, won = null, spinning = false;
  const pointer = $('.wheel-pointer');
  spinBtn.addEventListener('click', () => {
    if (spinning) return;
    spinning = true;
    spinBtn.disabled = true;
    applyBtn.hidden = true;
    const i = Math.floor(Math.random() * SEGS.length);
    const target = (360 - i * 45) % 360;
    const jitter = Math.random() * 26 - 13;
    rot += 360 * 5 + ((target - (rot % 360) + 360) % 360) + jitter;
    const finish = () => {
      spinning = false;
      spinBtn.disabled = false;
      spinBtn.textContent = 'Spin again';
      pod.classList.remove('spinning');
      won = SEGS[i];
      spinMsg.textContent = `You won ${won.msg}! Code ${won.code}. `;
      applyBtn.hidden = false;
      rot -= jitter; // keep the next spin aligned
      wheel.style.transition = 'none';
      wheel.style.transform = `rotate(${rot + jitter}deg)`;
      requestAnimationFrame(() => { wheel.style.transition = ''; });
      rot += jitter;
    };
    spinMsg.textContent = 'Spinning…';
    if (reduce.matches) { wheel.style.transform = `rotate(${rot}deg)`; finish(); return; }
    pod.classList.add('spinning');
    wheel.style.transform = `rotate(${rot}deg)`;
    let ticks = 0;
    const tickIv = setInterval(() => { pointer.classList.remove('tick'); void pointer.getBoundingClientRect(); pointer.classList.add('tick'); if (++ticks > 22) clearInterval(tickIv); }, 120 + ticks * 8);
    setTimeout(() => { clearInterval(tickIv); finish(); }, 4300);
  });
  applyBtn.addEventListener('click', () => {
    if (!won) return;
    applyPromo(won.code, true);
    toast(`${PROMOS[won.code].label}: added to your tray`);
    spinMsg.textContent = `${won.code} is applied to your tray. Head to Order ahead to use it.`;
  });

  /* ---------- draggable desktop windows ---------- */
  const desk = $('[data-desk]'), wins = $$('[data-win]', desk);
  const big = matchMedia('(min-width:1100px)');
  let zTop = 5;
  const pos = new Map(wins.map((w) => [w, { x: 0, y: 0 }]));
  const place = (w, x, y) => {
    const maxX = desk.clientWidth - w.offsetWidth - w.offsetLeft, minX = -w.offsetLeft;
    const maxY = desk.clientHeight - w.offsetHeight - w.offsetTop, minY = -w.offsetTop;
    x = Math.max(minX, Math.min(maxX, x));
    y = Math.max(minY, Math.min(maxY, y));
    pos.set(w, { x, y });
    w.style.transform = x || y ? `translate3d(${x}px,${y}px,0)` : '';
  };
  const front = (w) => { w.style.zIndex = ++zTop; };
  wins.forEach((w) => {
    const handle = $('[data-handle]', w);
    let sx = 0, sy = 0, ox = 0, oy = 0, raf = 0, nx = 0, ny = 0, drag = false;
    w.addEventListener('pointerdown', () => { if (big.matches) front(w); });
    w.addEventListener('focusin', () => { if (big.matches) front(w); });
    handle.addEventListener('pointerdown', (e) => {
      if (!big.matches || e.button !== 0 || e.target.closest('button')) return;
      drag = true;
      const p = pos.get(w);
      sx = e.clientX; sy = e.clientY; ox = p.x; oy = p.y;
      handle.setPointerCapture(e.pointerId);
      w.classList.add('is-drag');
      e.preventDefault();
    });
    handle.addEventListener('pointermove', (e) => {
      if (!drag) return;
      nx = ox + e.clientX - sx; ny = oy + e.clientY - sy;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; place(w, nx, ny); });
    }, { passive: true });
    const end = () => { if (!drag) return; drag = false; w.classList.remove('is-drag'); };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
    $('[data-move]', w).addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 60 : 20;
      const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
      if (!d) return;
      e.preventDefault();
      const p = pos.get(w);
      place(w, p.x + d[0], p.y + d[1]);
    });
  });
  const tidy = () => wins.forEach((w) => { pos.set(w, { x: 0, y: 0 }); w.style.transform = ''; w.style.zIndex = ''; });
  $('[data-tidy]').addEventListener('click', tidy);
  big.addEventListener('change', tidy);
  addEventListener('resize', () => { if (big.matches) wins.forEach((w) => { const p = pos.get(w); place(w, p.x, p.y); }); }, { passive: true });

  /* ---------- club radio ---------- */
  const TRACKS = [['Cardamom Dreams', 'The Kettle Collective'], ['Saffron Disco', 'Muttrah Midnight Band'], ['Second Cup Shuffle', 'DJ Istikana'], ['Wadi Wave', 'The Paratha Boys']];
  let ti = 0;
  const playBtn = $('[data-play]'), eq = $('[data-eq]');
  // Render a seamless four-bar loop locally. Audio starts only from a Play gesture.
  let audio, source;
  const grooves = [
    [84, 50, [0,7,10,14, 5,12,15,19, 3,10,14,17, 7,14,17,22]],
    [112, 45, [0,12,15,19, 5,17,21,24, 7,19,22,26, 3,15,19,22]],
    [94, 48, [0,4,7,11, -3,4,7,12, 2,5,9,12, -5,2,5,11]],
    [76, 47, [0,7,10,14, 3,10,14,17, 5,12,15,19, 2,9,12,18]]
  ];
  const playLoop = () => {
    source?.stop();
    const [tempo, root, notes] = grooves[ti];
    const rate = audio.sampleRate, beat = 60 / tempo;
    const loop = audio.createBuffer(1, Math.round(16 * beat * rate), rate);
    const channel = loop.getChannelData(0);
    const tone = (when, pitch, duration, volume) => {
      const offset = Math.round(when * rate * beat);
      const omega = 2 * Math.PI * 440 * 2 ** ((pitch - 69) / 12);
      for (let i = 0; i < duration * rate; i++) {
        const t = i / rate, envelope = Math.min(1,t*95) * (1-t/duration)**3;
        channel[(offset+i)%channel.length] += volume * envelope * (Math.sin(omega*t)+.16*Math.sin(omega*2*t));
      }
    };
    notes.forEach((n,i) => {
      if (i%4===0) {
        tone(i,root+n-12,beat*3,.15);
        notes.slice(i,i+4).forEach(pitch=>tone(i+.04,root+pitch,beat*4,.045));
      }
      if (i%4!==3) tone(i+(i%2?.55:0),root+n+12,beat*1.6,.078);
      if (i%4===2) tone(i+1.55,root+n+7,beat,.052);
    });
    source = audio.createBufferSource();
    source.buffer = loop;
    source.loop = true;
    source.connect(audio.destination);
    source.start();
  };
  const setPlaying = async on => {
    if (on) {
      try {
        audio ||= new AudioContext();
        await audio.resume();
        if (!source) playLoop();
      } catch { toast('Audio unavailable in this browser.'); return; }
    } else await audio?.suspend();
    playBtn.setAttribute('aria-pressed', String(on));
    playBtn.textContent = on ? 'Pause' : 'Play';
    eq.classList.toggle('paused', !on);
  };
  playBtn.onclick = () => setPlaying(playBtn.getAttribute('aria-pressed') !== 'true');
  $('[data-next]').onclick = () => {
    ti = (ti+1)%TRACKS.length;
    $('[data-track]').textContent = TRACKS[ti][0];
    $('[data-artist]').textContent = TRACKS[ti][1];
    if (source) playLoop();
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && audio) setPlaying(false);
  });

  /* ---------- events ---------- */
  const EVENTS = [
    { id: 'mic', name: 'Open Mic Thursday', day: 4, at: 1260, where: 'Al Khuwair', text: 'Five-minute slots, one mic and a very patient kettle. Karak free for performers.', bg: 'var(--saffron)', r: '-1.5deg', seats: 26, art: '<svg class="ev-art" viewBox="0 0 64 64" aria-hidden="true"><rect x="22" y="4" width="20" height="30" rx="10" fill="#fff4de" stroke="#351707" stroke-width="3.5"/><path d="M22 14h20M22 22h20" stroke="#351707" stroke-width="2.5"/><path d="M14 28a18 18 0 0 0 36 0M32 46v12M22 58h20" fill="none" stroke="#351707" stroke-width="3.5" stroke-linecap="round"/></svg>' },
    { id: 'carrom', name: 'Carrom and Karak League', day: 6, at: 1200, where: 'Al Seeb', text: 'Weekly doubles league. Bring a partner or find one at the counter.', bg: 'var(--cardamom-2)', r: '1.2deg', seats: 16, art: '<svg class="ev-art" viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="6" width="52" height="52" rx="6" fill="#ffd28a" stroke="#351707" stroke-width="3.5"/><circle cx="32" cy="32" r="9" fill="none" stroke="#351707" stroke-width="3"/><circle cx="14" cy="14" r="4" fill="#351707"/><circle cx="50" cy="14" r="4" fill="#351707"/><circle cx="14" cy="50" r="4" fill="#351707"/><circle cx="50" cy="50" r="4" fill="#351707"/><circle cx="26" cy="42" r="4" fill="#ff9fc0" stroke="#351707" stroke-width="2"/></svg>' },
    { id: 'poetry', name: 'Poetry and Paratha', day: 2, at: 1230, where: 'Qurum', text: 'Read your own or someone else’s. Every reader gets a cheese and honey paratha.', bg: 'var(--pink-2)', r: '-1deg', seats: 30, art: '<svg class="ev-art" viewBox="0 0 64 64" aria-hidden="true"><use href="#i-paratha"/></svg>' },
    { id: 'vinyl', name: 'Vinyl Breakfast', day: 5, at: 480, where: 'Qurum', text: 'Bring a record and we play one side. Karak and egg paratha until noon.', bg: 'var(--cream)', r: '1.6deg', seats: 20, art: '<svg class="ev-art" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="#351707"/><circle cx="32" cy="32" r="18" fill="none" stroke="#6e3413" stroke-width="2"/><circle cx="32" cy="32" r="9" fill="#f7931e" stroke="#fff4de" stroke-width="2"/><circle cx="32" cy="32" r="2" fill="#fff4de"/></svg>' },
  ];
  const nextDate = (ev) => {
    const n = muscat();
    let add = (ev.day - n.day + 7) % 7;
    if (add === 0 && n.mins > ev.at + 120) add = 7;
    const d = new Date(n.ms + add * 86400000);
    return { add, txt: `<span>${add === 0 ? 'TODAY' : DAYS[d.getUTCDay()].toUpperCase()} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()].toUpperCase()}</span><span>${clockLabel(ev.at).toUpperCase()}</span>`, short: `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}` };
  };
  const saved = new Set(store.get('rsvp', []));
  const evGrid = $('[data-events]');
  const renderEvents = () => {
    evGrid.innerHTML = [...EVENTS].sort((a,b) => nextDate(a).add - nextDate(b).add || a.at - b.at).map((ev) => {
      const nd = nextDate(ev), on = saved.has(ev.id);
      const left = ev.seats - (on ? 1 : 0);
      return `<article class="ev" style="--bg:${ev.bg};--r:${ev.r}" data-rise>
        <div class="event-photo"><img src="photos/${ev.id==='mic'?'stage':ev.id}.jpg" alt="" loading="lazy"></div><div class="ev-top"><p class="ev-date">${nd.txt}</p><h3>${ev.name}</h3><p>${ev.text}</p></div>
        <div class="ev-bot"><span class="ev-where">${ev.where} · ${left} seats left</span><button type="button" class="ev-btn" data-rsvp="${ev.id}" aria-pressed="${on}" aria-label="Save my seat at ${ev.name}">${on ? 'Seat saved' : 'Save my seat'}</button></div>
      </article>`;
    }).join('');
    $$('.ev', evGrid).forEach((el) => el.classList.add('is-in'));
  };
  renderEvents();
  evGrid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rsvp]');
    if (!b) return;
    const ev = EVENTS.find((x) => x.id === b.dataset.rsvp);
    const on = !saved.has(ev.id);
    on ? saved.add(ev.id) : saved.delete(ev.id);
    store.set('rsvp', [...saved]);
    renderEvents();
    $(`[data-rsvp="${ev.id}"]`).focus();
    toast(on ? `Seat saved for ${ev.name}, ${nextDate(ev).short}. Saved on this device.` : `Seat released for ${ev.name}.`);
  });
  const micForm = $('[data-mic]'), micName = $('[data-mic-name]'), micMsg = $('[data-mic-msg]');
  let micN = 6;
  micForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nm = micName.value.trim();
    if (!nm) { micName.setAttribute('aria-invalid', 'true'); micMsg.textContent = 'Please add a stage name so we can call you up.'; micName.focus(); return; }
    micName.removeAttribute('aria-invalid');
    micN += 1;
    micMsg.textContent = `${nm}, you are number ${micN} on the list for Open Mic Thursday (${nextDate(EVENTS[0]).short}) with ${$('[data-mic-act]').value.toLowerCase()}. Demo only.`;
    micName.value = '';
  });

  /* ---------- feed ---------- */
  const POSTS = [
    ['Golden hour', 1240, 'toast'], ['Samosa break', 980, 's4'], ['Honey paratha', 760, 's3'],
    ['Thursday open mic', 1530, 'mic'], ['Tea break', 2100, 'biscuit'], ['The pour', 890, 'pour'],
    ['Saffron mornings', 1340, 'c4'], ['Green cardamom', 640, 'pods'], ['Midnight luqaimat', 1720, 's9']
  ];
  const liked = new Set(store.get('likes', []));
  const gram = $('[data-gram]');
  gram.innerHTML = POSTS.map(([cap, n, art], i) => `<li><button type="button" class="post" data-post="${i}" aria-pressed="${liked.has(i)}" aria-label="Like post: ${esc(cap)}"><img src="photos/${art}.jpg" loading="lazy" alt=""><span class="post-over" aria-hidden="true"><span>${esc(cap)}</span><span class="likes"><svg><use href="#i-heart"/></svg><b data-likes>${(n + (liked.has(i) ? 1 : 0)).toLocaleString('en-US')}</b></span></span></button></li>`).join('');
  gram.addEventListener('click', (e) => {
    const b = e.target.closest('[data-post]');
    if (!b) return;
    const i = +b.dataset.post, on = !liked.has(i);
    on ? liked.add(i) : liked.delete(i);
    store.set('likes', [...liked]);
    b.setAttribute('aria-pressed', String(on));
    $('[data-likes]', b).textContent = (POSTS[i][1] + (on ? 1 : 0)).toLocaleString('en-US');
    if (on && !reduce.matches) {
      const h = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      h.setAttribute('viewBox', '0 0 24 24');
      h.setAttribute('class', 'heart-pop');
      h.setAttribute('aria-hidden', 'true');
      h.innerHTML = '<use href="#i-heart"/>';
      b.append(h);
      setTimeout(() => h.remove(), 900);
    }
  });

  renderTray();
})();

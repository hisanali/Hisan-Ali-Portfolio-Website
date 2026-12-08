/* Falaj Pay — a fictional finance app demo. Everything here is sample data; nothing is sent anywhere. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const reduce = () => RM.matches;
  const nf3 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const nf0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const money = (n) => 'OMR ' + nf3.format(Math.abs(n));
  const money0 = (n) => 'OMR ' + nf0.format(Math.round(Math.abs(n)));
  const moneyG = (n) => (Math.abs(n - Math.round(n)) < 1e-9 ? money0(n) : money(n));
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ico = (id, cls = '') => `<svg class="i ${cls}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;
  const parseAmt = (s) => { const v = parseFloat(String(s).replace(/,/g, '').replace(/[^0-9.]/g, '')); return Number.isFinite(v) ? r3(v) : 0; };
  const wait = (ms) => new Promise((r) => setTimeout(r, reduce() ? 0 : ms));

  /* ---------- sample data ---------- */
  const CATS = {
    food: { label: 'Food & drink', icon: 'food', c: '#f26b4f', bg: '#ffe4dc', fg: '#a8391f' },
    groceries: { label: 'Groceries', icon: 'basket', c: '#14a899', bg: '#d4f4ee', fg: '#0a6b61' },
    transport: { label: 'Transport', icon: 'car', c: '#5b63e8', bg: '#e2e4ff', fg: '#3c42b8' },
    bills: { label: 'Bills', icon: 'bolt', c: '#8b5cf6', bg: '#ece4ff', fg: '#5b33c4' },
    shopping: { label: 'Shopping', icon: 'bag', c: '#e0468f', bg: '#ffe0ee', fg: '#a3245f' },
    fun: { label: 'Fun', icon: 'ticket', c: '#e8a10c', bg: '#fff0c9', fg: '#7a4a00' },
    health: { label: 'Health', icon: 'heart', c: '#0ea5e9', bg: '#d9f1fd', fg: '#0b6a96' },
    income: { label: 'Money in', icon: 'in', c: '#0d9488', bg: '#d4f3ee', fg: '#0a6b61' },
    transfer: { label: 'Transfers', icon: 'swap', c: '#6d4cf0', bg: '#e7e1ff', fg: '#4a2fc0' },
    savings: { label: 'Savings', icon: 'coins', c: '#f08a4b', bg: '#ffe6d6', fg: '#9a4317' },
  };
  const SPEND = ['food', 'groceries', 'transport', 'bills', 'shopping', 'fun', 'health'];
  const CONTACTS = [
    { id: 'noor', name: 'Noor H.', tag: '@noor.h', av: 'linear-gradient(135deg,#0f766e,#3346b0)' },
    { id: 'khalid', name: 'Khalid R.', tag: '@khalid.r', av: 'linear-gradient(135deg,#c2410c,#be185d)' },
    { id: 'mariam', name: 'Mariam S.', tag: '@mariam.s', av: 'linear-gradient(135deg,#6d28d9,#be185d)' },
    { id: 'yusuf', name: 'Yusuf A.', tag: '@yusuf.a', av: 'linear-gradient(135deg,#0369a1,#4338ca)' },
    { id: 'huda', name: 'Huda K.', tag: '@huda.k', av: 'linear-gradient(135deg,#b45309,#b91c1c)' },
    { id: 'omar', name: 'Omar T.', tag: '@omar.t', av: 'linear-gradient(135deg,#047857,#155e75)' },
    { id: 'layla', name: 'Layla M.', tag: '@layla.m', av: 'linear-gradient(135deg,#7e22ce,#4338ca)' },
    { id: 'saif', name: 'Saif B.', tag: '@saif.b', av: 'linear-gradient(135deg,#be123c,#c2410c)' },
  ];
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).join('').replace(/\W/g, '').slice(0, 2).toUpperCase();
  const RC = { teal: ['#0d9488', '#0a6b61'], violet: ['#7c3aed', '#5b33c4'], peach: ['#f97316', '#9a4317'], pink: ['#db2777', '#a3245f'], sky: ['#0284c7', '#0b6a96'] };
  const GOAL_ICONS = ['plane', 'laptop', 'shield', 'gift', 'car', 'house', 'book'];
  const ICON_NAMES = { plane: 'Travel', laptop: 'Tech', shield: 'Safety net', gift: 'Gifts', car: 'Car', house: 'Home', book: 'Study' };
  // Spending per category for the last six months (oldest first). Sample data.
  const SP = [
    { food: 98, groceries: 132, transport: 54, bills: 88, shopping: 76, fun: 30, health: 22 },
    { food: 112, groceries: 141, transport: 61, bills: 92, shopping: 120, fun: 44, health: 18 },
    { food: 87, groceries: 128, transport: 49, bills: 95, shopping: 64, fun: 52, health: 35 },
    { food: 121, groceries: 150, transport: 58, bills: 90, shopping: 98, fun: 38, health: 26 },
    { food: 104, groceries: 137, transport: 66, bills: 93, shopping: 141, fun: 61, health: 20 },
    { food: 126, groceries: 118, transport: 41, bills: 86, shopping: 74, fun: 46, health: 18 },
  ];
  const now = new Date();
  const MONTHS = SP.map((_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (SP.length - 1 - i), 1);
    return { short: d.toLocaleString('en-GB', { month: 'short' }), long: d.toLocaleString('en-GB', { month: 'long' }), year: d.getFullYear(), days: new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() };
  });
  const monthTotal = (i) => SPEND.reduce((s, k) => s + SP[i][k], 0);

  const TX0 = [
    [0, '14:05', 'Noor H.', 'transfer', 15, 0, 'Shared taxi back'],
    [0, '12:40', 'Wadi Market', 'groceries', -18.45, 1],
    [0, '08:12', 'Corniche Café', 'food', -2.8, 1],
    [1, '18:45', 'Seeb Fuel Stop', 'transport', -9, 1],
    [1, '11:00', 'Electricity and water', 'bills', -27.3, 0],
    [1, '09:30', 'Qurum Taxi Co.', 'transport', -4.2, 1],
    [2, '21:10', 'Bawshar Cinema Club', 'fun', -7, 1],
    [2, '16:20', 'Mutrah Spice House', 'shopping', -6.75, 1],
    [3, '19:30', 'Ruwi Pharmacy', 'health', -5.6, 1],
    [3, '07:00', 'Salary · Harbour Studio', 'income', 1150, 0],
    [4, '20:15', 'Datebox Delivery', 'food', -11.9, 1],
    [4, '08:05', 'Karak Corner', 'food', -1.2, 1],
    [5, '17:40', 'Dune Sports', 'shopping', -32.5, 1],
    [5, '10:00', 'Mobile plan', 'bills', -10, 0],
    [6, '09:15', 'Ghubra Bakery', 'food', -3.4, 1],
    [7, '12:00', 'Top up · linked account', 'income', 200, 0],
    [8, '15:45', 'Azaiba Laundry', 'bills', -4.5, 1],
    [9, '10:30', 'Qantab Kayak Hire', 'fun', -15, 1],
    [10, '13:20', 'Khalid R.', 'transfer', -12, 0, 'Lunch'],
    [11, '19:00', 'Sea Breeze Grill', 'food', -22.4, 1],
    [12, '18:10', 'Mariam S.', 'transfer', -8.5, 0, 'Cinema tickets'],
  ];
  const GOALS0 = [
    { id: 'g1', name: 'Salalah khareef trip', icon: 'plane', col: 'teal', saved: 420, target: 600, by: 'Jul 2027' },
    { id: 'g2', name: 'New laptop', icon: 'laptop', col: 'violet', saved: 180, target: 450, by: 'Mar 2027' },
    { id: 'g3', name: 'Emergency fund', icon: 'shield', col: 'peach', saved: 1250, target: 3000, by: 'Dec 2027' },
    { id: 'g4', name: 'Eid gifts', icon: 'gift', col: 'pink', saved: 64, target: 120, by: 'Mar 2027' },
  ];
  const fresh = () => ({
    balance: 2486.35, hidden: false, monthIn: 1365, monthOut: 509.15,
    tx: TX0.map(([d, t, m, cat, amt, card, note], i) => ({ id: i + 1, d, t, m, cat, amt, card: !!card, note: note || '' })),
    goals: GOALS0.map((g) => ({ ...g })),
    card: { frozen: false, flipped: false, color: 'aurora', limit: 600, spent: 312.4, ctrl: { online: true, contactless: true, atm: true, intl: false } },
    budgets: { food: 120, groceries: 150, transport: 60, bills: 90, shopping: 100, fun: 50, health: 40 },
    month: SP.length - 1, filter: 'all', q: '', showAll: false, unread: 3,
    send: { to: null, amt: '', note: '' },
  });
  let S = fresh();
  let nextId = 1000;

  /* ---------- helpers ---------- */
  function tween(el, to, f = money, dur = 900, html = false) {
    if (!el) return;
    const from = el._v ?? 0;
    el._v = to;
    cancelAnimationFrame(el._raf);
    const set = (v) => { if (html) el.innerHTML = f(v); else el.textContent = f(v); };
    if (reduce() || from === to || document.hidden) { set(to); return; }
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      set(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) el._raf = requestAnimationFrame(step);
    };
    el._raf = requestAnimationFrame(step);
  }
  function toast(msg, icon = 'check') {
    const box = $('#toasts');
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = ico(icon) + `<span>${esc(msg)}</span>`;
    box.append(t);
    while (box.children.length > 3) box.firstElementChild.remove();
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 4200);
  }
  const hhmm = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const dateOf = (d) => { const x = new Date(now); x.setDate(x.getDate() - d); return x; };
  const dayLabel = (d) => (d === 0 ? 'Today' : d === 1 ? 'Yesterday' : dateOf(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' }));
  const txTitle = (t) => (t.cat === 'transfer' ? (t.amt < 0 ? 'To ' : 'From ') + t.m : t.m);
  function addTx(o) {
    const t = { id: ++nextId, d: 0, t: hhmm(), card: false, note: '', ...o };
    S.tx.unshift(t);
    S.tx.sort((a, b) => a.d - b.d || b.t.localeCompare(a.t));
    return t;
  }
  function burst(box, n = 12) {
    const cols = ['#5b3fd6', '#0d9488', '#fb9a6b', '#e0468f', '#2dd4bf', '#8b5cf6'];
    let h = '';
    for (let i = 0; i < n; i++) h += `<i class="drop" style="--a:${Math.round((360 / n) * i + (i % 2) * 10)}deg;--dc:${cols[i % cols.length]};--dd:${(i % 3) * 0.04}s"></i>`;
    return h;
  }

  /* ---------- sheets ---------- */
  function openSheet(id, opener) {
    const d = document.getElementById(id);
    if (!d || d.open) return;
    d._opener = opener || document.activeElement;
    d.style.transition = '';
    d.style.transform = '';
    d.showModal();
    d.scrollTop = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-in')));
  }
  function closeSheet(d, restore = true) {
    return new Promise((res) => {
      if (!d || !d.open) { res(); return; }
      d.style.transition = '';
      d.style.transform = '';
      d.classList.remove('is-in');
      const fin = () => {
        d.close();
        if (restore) {
          const o = d._opener;
          if (o && document.contains(o) && !o.disabled && o.offsetParent !== null) o.focus({ preventScroll: true });
          else $('#title').focus({ preventScroll: true });
        }
        res();
      };
      if (reduce()) fin(); else setTimeout(fin, 340);
    });
  }
  $$('dialog.sheet').forEach((d) => {
    d.addEventListener('cancel', (e) => { e.preventDefault(); closeSheet(d); });
    d.addEventListener('click', (e) => {
      if (e.target === d || e.target.closest('[data-close]')) closeSheet(d);
    });
    const z = $('.grab-zone', d);
    let y0 = null, dy = 0;
    z.addEventListener('pointerdown', (e) => {
      if (innerWidth > 600 || e.target.closest('button')) return;
      y0 = e.clientY; dy = 0;
      z.setPointerCapture(e.pointerId);
      d.style.transition = 'none';
    });
    z.addEventListener('pointermove', (e) => {
      if (y0 == null) return;
      dy = Math.max(0, e.clientY - y0);
      d.style.transform = `translate3d(0,${dy}px,0)`;
    });
    const end = () => {
      if (y0 == null) return;
      y0 = null;
      d.style.transition = '';
      if (dy > 110) closeSheet(d); else d.style.transform = '';
    };
    z.addEventListener('pointerup', end);
    z.addEventListener('pointercancel', end);
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-sheet]');
    if (!b) return;
    const id = b.dataset.sheet;
    if (id === 'split') prepSplit();
    if (id === 'topup') prepTopup();
    if (id === 'notifs') renderNotifs();
    openSheet('sh-' + id, b);
  });
  const anyOpen = () => !!$('dialog[open]');
  // keep Tab inside the open sheet (wraps at both ends)
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const d = $('dialog[open]');
    if (!d) return;
    const f = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', d).filter((el) => !el.disabled && !el.closest('[hidden]') && el.getClientRects().length && !(el.type === 'radio' && !el.checked));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1], a = document.activeElement;
    if (e.shiftKey && (a === first || !d.contains(a))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (a === last || !d.contains(a))) { e.preventDefault(); first.focus(); }
  });

  /* ---------- navigation ---------- */
  const TABS = ['home', 'cards', 'send', 'goals', 'insights'];
  const TITLES = { home: 'Home', cards: 'Cards', send: 'Send money', goals: 'Goals', insights: 'Insights' };
  const greet = () => { const h = new Date().getHours(); return (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', Reem'; };
  const SUBS = { home: greet, cards: () => 'Virtual card •••• 0000', send: () => 'Instant transfers, no fees', goals: () => 'Saving for what matters', insights: () => 'Sample data · last six months' };
  let cur = null;
  function go(tab, { push = true, focus = false } = {}) {
    if (!TABS.includes(tab)) tab = 'home';
    if (tab === cur) { if (focus) window.scrollTo(0, 0); return; }
    const prev = cur;
    cur = tab;
    $$('[data-screen]').forEach((s) => { s.hidden = s.dataset.screen !== tab; s.classList.remove('in-l', 'in-r'); });
    const scr = $(`[data-screen="${tab}"]`);
    if (prev && !reduce()) { void scr.offsetWidth; scr.classList.add(TABS.indexOf(tab) > TABS.indexOf(prev) ? 'in-r' : 'in-l'); }
    $$('.tab').forEach((a) => (a.dataset.tabLink === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    $('#title').textContent = TITLES[tab];
    $('#hello').textContent = SUBS[tab]();
    if (push) history.pushState({ tab }, '', '#' + tab);
    if (prev) window.scrollTo(0, 0);
    if (focus) $('#title').focus({ preventScroll: true });
    if (tab === 'insights') showInsights();
    if (tab === 'goals') { S.goals.forEach((g) => (g._shown = 0)); renderGoals(); }
    if (tab === 'home' && S.flash) { renderTx(S.flash); S.flash = null; }
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-tab-link]');
    if (!a) return;
    e.preventDefault();
    go(a.dataset.tabLink, { focus: true });
  });
  addEventListener('popstate', () => go(location.hash.slice(1) || 'home', { push: false }));

  /* ---------- balance ---------- */
  const balHTML = (v) => { const [i, d] = nf3.format(v).split('.'); return `<span class="cur">OMR</span>${i}<span class="dec">.${d}</span>`; };
  function renderBalance() {
    $$('[data-balance]').forEach((el) => {
      const big = el.dataset.balance === 'big';
      if (S.hidden) {
        cancelAnimationFrame(el._raf);
        el._v = S.balance;
        el.innerHTML = '<span class="sr">Balance hidden</span><span aria-hidden="true">' + (big ? '<span class="cur">OMR</span>••••<span class="dec">.•••</span>' : 'OMR ••••') + '</span>';
      } else tween(el, S.balance, big ? balHTML : money, 1100, big);
    });
    tween($('#monthIn'), S.monthIn, money, 1100);
    tween($('#monthOut'), S.monthOut, money, 1100);
  }
  $('#eyeBtn').addEventListener('click', (e) => {
    S.hidden = !S.hidden;
    const b = e.currentTarget;
    b.setAttribute('aria-pressed', S.hidden);
    $('use', b).setAttribute('href', S.hidden ? '#i-eyeoff' : '#i-eye');
    renderBalance();
  });
  function renderSpark() {
    const pts = [];
    let v = 1460;
    for (let i = 0; i < 30; i++) {
      v += Math.sin(i * 1.7) * 38 - 24 + (i === 26 ? 1150 : 0) + (i === 22 ? 200 : 0);
      pts.push(v);
    }
    const mn = Math.min(...pts), mx = Math.max(...pts);
    const xy = pts.map((p, i) => [(i / 29) * 300, 50 - ((p - mn) / (mx - mn)) * 42]);
    let d = `M${xy[0][0]} ${xy[0][1]}`;
    for (let i = 1; i < xy.length; i++) {
      const [x0, y0] = xy[i - 1], [x1, y1] = xy[i];
      const cx = (x0 + x1) / 2;
      d += ` C${cx} ${y0} ${cx} ${y1} ${x1} ${y1}`;
    }
    $('#spark').innerHTML = `<defs><linearGradient id="spk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="${d} L300 56 L0 56Z" fill="url(#spk)"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linecap="round"/>`;
  }

  /* ---------- activity ---------- */
  const FILTERS = [['all', 'All'], ['in', 'Money in'], ...SPEND.map((k) => [k, CATS[k].label]), ['transfer', 'Transfers'], ['savings', 'Savings']];
  $('#txChips').innerHTML = FILTERS.map(([k, l]) => `<button class="chip" type="button" data-filter="${k}" aria-pressed="${k === 'all'}">${esc(l)}</button>`).join('');
  const txMatch = (t) => {
    if (S.filter === 'in' && t.amt <= 0) return false;
    if (!['all', 'in'].includes(S.filter) && t.cat !== S.filter) return false;
    const q = S.q.trim().toLowerCase();
    return !q || (txTitle(t) + ' ' + CATS[t.cat].label + ' ' + t.note).toLowerCase().includes(q);
  };
  function txRow(t, isNew) {
    const c = CATS[t.cat];
    const sub = c.label + (t.note ? ' · ' + t.note : '') + ' · ' + t.t;
    return `<button class="tx${isNew ? ' is-new' : ''}" type="button" data-tx="${t.id}"><span class="cico" style="background:${c.bg};color:${c.fg}">${ico(c.icon)}</span><span style="min-width:0"><b>${esc(txTitle(t))}</b><small>${esc(sub)}</small></span><span class="amt${t.amt > 0 ? ' in' : ''}">${t.amt > 0 ? '+' : '−'}${money(t.amt)}</span></button>`;
  }
  function renderTx(newId) {
    let list = S.tx.filter(txMatch);
    const total = list.length;
    const cut = !S.showAll && S.filter === 'all' && !S.q.trim() && total > 10;
    if (cut) list = list.slice(0, 10);
    let h = '', last = -1;
    for (const t of list) {
      if (t.d !== last) { h += `<h3 class="day">${dayLabel(t.d)}</h3>`; last = t.d; }
      h += txRow(t, t.id === newId);
    }
    if (!total) h = `<p class="empty">No activity matches${S.q.trim() ? ` “${esc(S.q.trim())}”` : ''}. Try another word or filter.</p>`;
    if (cut) h += `<button class="btn btn-glass btn-block" type="button" id="txMore" style="margin-top:12px">Show all ${total} payments</button>`;
    $('#txList').innerHTML = h;
    $('#txCount').textContent = total ? `${total} payment${total === 1 ? '' : 's'} shown` : 'No payments match';
    // card + transfer lists
    $('#cardTx').innerHTML = S.tx.filter((t) => t.card).slice(0, 6).map((t) => txRow(t)).join('');
    const tr = S.tx.filter((t) => t.cat === 'transfer').slice(0, 5);
    $('#recentTx').innerHTML = tr.map((t) => txRow(t, t.id === newId)).join('') || '<p class="empty">No transfers yet.</p>';
  }
  $('#txChips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    S.filter = b.dataset.filter;
    $$('#txChips .chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
    renderTx();
  });
  $('#q').addEventListener('input', (e) => { S.q = e.target.value; renderTx(); });
  $('#txList').addEventListener('click', (e) => {
    if (e.target.closest('#txMore')) { S.showAll = true; renderTx(); const f = $$('#txList .tx')[10]; if (f) f.focus(); }
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tx]');
    if (b) openTx(+b.dataset.tx, b);
  });
  function openTx(id, opener) {
    const t = S.tx.find((x) => x.id === id);
    if (!t) return;
    const c = CATS[t.cat];
    const when = dateOf(t.d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' }) + ', ' + t.t;
    const canSplit = t.amt < 0 && t.cat !== 'savings' && t.cat !== 'transfer';
    $('#txBody').innerHTML = `<div class="tx-hero"><span class="cico" style="background:${c.bg};color:${c.fg}">${ico(c.icon)}</span><b style="font:800 19px/1.2 var(--fd)">${esc(txTitle(t))}</b><span class="amt${t.amt > 0 ? ' in' : ''}">${t.amt > 0 ? '+' : '−'}${money(t.amt)}</span></div>
      <ul class="kv"><li><span>When</span><b>${esc(when)}</b></li><li><span>Category</span><b>${esc(c.label)}</b></li><li><span>${t.amt > 0 ? 'Paid into' : 'Paid with'}</span><b>${t.card ? 'Virtual card •••• 0000' : 'Main balance'}</b></li>${t.note ? `<li><span>Note</span><b>${esc(t.note)}</b></li>` : ''}<li><span>Status</span><b>Completed</b></li><li><span>Reference</span><b>FP-DEMO-${String(t.id).padStart(4, '0')}</b></li></ul>
      <div class="sheet-actions">${canSplit ? `<button class="btn btn-pri" type="button" data-split-tx="${t.id}">${ico('split')}Split this bill</button>` : ''}<button class="btn btn-glass" type="button" id="txReport">Report a problem</button></div>
      <p class="demo-note"><b>Sample data.</b> The shop and the payment are fictional.</p>`;
    openSheet('sh-tx', opener);
  }
  $('#sh-tx').addEventListener('click', async (e) => {
    const s = e.target.closest('[data-split-tx]');
    if (s) {
      const t = S.tx.find((x) => x.id === +s.dataset.splitTx);
      const d = $('#sh-tx');
      const opener = d._opener;
      await closeSheet(d, false);
      prepSplit(Math.abs(t.amt), txTitle(t));
      openSheet('sh-split', opener);
    }
    if (e.target.closest('#txReport')) toast('Report noted. A live app would open a chat with support. Demo: nothing is sent.', 'info');
  });

  /* pull to refresh (phone, home) */
  const ptr = $('#ptr');
  let py0 = null, pd = 0;
  addEventListener('touchstart', (e) => { if (cur !== 'home' || scrollY > 0 || anyOpen() || innerWidth > 600) return; py0 = e.touches[0].clientY; pd = 0; }, { passive: true });
  addEventListener('touchmove', (e) => {
    if (py0 == null) return;
    pd = scrollY > 0 ? 0 : Math.max(0, e.touches[0].clientY - py0);
    ptr.style.opacity = Math.min(1, pd / 110);
    ptr.style.transform = `translateY(${Math.min(pd * 0.5, 70) - 60}px) rotate(${pd * 2}deg)`;
  }, { passive: true });
  addEventListener('touchend', () => {
    if (py0 == null) return;
    py0 = null;
    if (pd > 120) {
      ptr.classList.add('spin');
      ptr.style.transform = 'translateY(10px)';
      setTimeout(() => {
        ptr.classList.remove('spin');
        ptr.style.opacity = 0; ptr.style.transform = '';
        $('#updated').textContent = 'Updated just now';
        toast('Up to date. This is sample data, so nothing new came in.', 'reset');
      }, reduce() ? 0 : 900);
    } else { ptr.style.opacity = 0; ptr.style.transform = ''; }
  }, { passive: true });

  /* ---------- home side panels ---------- */
  function renderMonth() {
    const d = SP[SP.length - 1];
    const tot = monthTotal(SP.length - 1);
    tween($('#monthTot'), tot, money0, 1000);
    $('#stackBar').innerHTML = SPEND.map((k, i) => `<i style="flex:${d[k]};background:${CATS[k].c};animation-delay:${i * 60}ms"></i>`).join('');
    $('#top3').innerHTML = [...SPEND].sort((a, b) => d[b] - d[a]).slice(0, 3).map((k) => `<li><span class="cico" style="background:${CATS[k].bg};color:${CATS[k].fg}">${ico(CATS[k].icon)}</span><span>${CATS[k].label}</span><b class="amt">${money0(d[k])}</b></li>`).join('');
  }
  const C52 = 2 * Math.PI * 52;
  function ringSVG(pct, sw) {
    return `<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="rb" cx="60" cy="60" r="52" stroke-width="${sw}"/><circle class="rf" cx="60" cy="60" r="52" stroke-width="${sw}" stroke-dasharray="${C52}" style="stroke-dashoffset:${C52 * (1 - pct)}"/></svg>`;
  }
  function renderGoalsMini() {
    $('#gmRow').innerHTML = S.goals.map((g) => {
      const p = Math.min(1, g.saved / g.target);
      const [rc, rk] = RC[g.col];
      return `<button class="gm" type="button" data-addgoal="${g.id}"><span class="ring mini-ring" style="--rc:${rc};--rk:${rk}">${ringSVG(g._mini ?? 0, 12)}<span class="rin">${Math.round(p * 100)}%</span></span><span><b>${esc(g.name)}</b><small>${moneyG(g.saved)} of ${money0(g.target)}${p >= 1 ? ' · reached' : ''}</small></span></button>`;
    }).join('');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      $$('#gmRow .rf').forEach((c, i) => { const g = S.goals[i]; const p = Math.min(1, g.saved / g.target); g._mini = p; c.style.strokeDashoffset = C52 * (1 - p); });
    }));
  }

  /* ---------- cards ---------- */
  const COLORS = [['aurora', 'Aurora'], ['lagoon', 'Lagoon'], ['dusk', 'Dusk'], ['graphite', 'Graphite']];
  $('#swatches').innerHTML = COLORS.map(([k, l]) => `<label class="swatch" data-color="${k}"><input type="radio" name="cardcol" value="${k}"${k === 'aurora' ? ' checked' : ''}><i></i><span>${l}</span></label>`).join('');
  $('#swatches').addEventListener('change', (e) => {
    S.card.color = e.target.value;
    renderCard();
  });
  const CTRL = [
    ['online', 'cart', 'Online payments', 'Shop on websites and in apps'],
    ['contactless', 'wifi', 'Tap to pay', 'Contactless payments in shops'],
    ['atm', 'cash', 'Cash withdrawals', 'At cash machines'],
    ['intl', 'globe', 'Payments abroad', 'Spending outside Oman'],
  ];
  $('#ctrlList').innerHTML = CTRL.map(([k, i, t, s]) => `<li><span class="cico" aria-hidden="true">${ico(i)}</span><div><b id="cl-${k}">${t}</b><small>${s}</small></div><button class="sw" type="button" role="switch" aria-checked="false" aria-labelledby="cl-${k}" data-ctrl="${k}"></button></li>`).join('');
  $('#ctrlList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ctrl]');
    if (!b || b.disabled) return;
    const k = b.dataset.ctrl;
    S.card.ctrl[k] = !S.card.ctrl[k];
    renderCard();
    const name = CTRL.find((c) => c[0] === k)[2];
    toast(`${name} ${S.card.ctrl[k] ? 'on' : 'off'}. A live app would update the card straight away.`, 'card');
  });
  function renderCard() {
    const c = S.card;
    $('#card3d').dataset.color = c.color;
    $('#miniCard').dataset.color = c.color;
    $('#tilt').classList.toggle('is-frozen', c.frozen);
    $('#miniCard').classList.toggle('is-frozen', c.frozen);
    $('#tilt').classList.toggle('is-flipped', c.flipped);
    const fb = $('#freezeBtn');
    fb.setAttribute('aria-pressed', c.frozen);
    $('span', fb).textContent = c.frozen ? 'Unfreeze card' : 'Freeze card';
    const pb = $('#flipBtn');
    pb.setAttribute('aria-pressed', c.flipped);
    $('span', pb).textContent = c.flipped ? 'Show front' : 'Show back';
    $('#cardState').innerHTML = c.frozen ? 'Virtual card •••• 0000 is <b>frozen</b>. Card payments are paused.' : 'Virtual card •••• 0000 is <b>active</b>';
    $$('[data-ctrl]').forEach((b) => { b.setAttribute('aria-checked', !!c.ctrl[b.dataset.ctrl]); b.disabled = c.frozen; });
    const r = $(`#swatches input[value="${c.color}"]`);
    if (r && !r.checked) r.checked = true;
    renderLimit();
  }
  function renderLimit() {
    const { limit: L, spent: sp } = S.card;
    const el = $('#limit');
    if (+el.value !== L) el.value = L;
    el.style.setProperty('--p', ((L - 50) / 1950) * 100 + '%');
    el.setAttribute('aria-valuetext', `${money0(L)} a month`);
    $('#limitOut').textContent = money0(L);
    const over = sp > L;
    const pct = Math.min(100, (sp / L) * 100) + '%';
    [$('#limitMeter'), $('#miniMeter')].forEach((m) => { m.classList.toggle('warn', over); $('i', m).style.width = pct; });
    const h = $('#limitHelp');
    h.classList.toggle('warn', over);
    h.textContent = over
      ? `You have spent ${money(sp)} this month, more than this limit. New card payments would be declined until next month.`
      : `Spent ${money(sp)} of ${money0(L)} this month. ${money(L - sp)} left.`;
    $('#miniSpent').textContent = money(sp);
    $('#miniLimit').textContent = money0(L);
  }
  $('#limit').addEventListener('input', (e) => { S.card.limit = +e.target.value; renderLimit(); });
  $('#freezeBtn').addEventListener('click', () => {
    S.card.frozen = !S.card.frozen;
    renderCard();
    toast(S.card.frozen ? 'Card frozen. A live app would block new card payments instantly.' : 'Card unfrozen. You can pay with it again.', 'snow');
  });
  $('#flipBtn').addEventListener('click', () => { S.card.flipped = !S.card.flipped; renderCard(); });
  // 3D tilt that follows the pointer
  (() => {
    const stage = $('#stage'), tilt = $('#tilt');
    let tx = 0, ty = 0, cx = 0, cy = 0, g = 0, gt = 0, raf = 0;
    const loop = () => {
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12; g += (gt - g) * 0.12;
      tilt.style.transform = `rotateX(${cy.toFixed(2)}deg) rotateY(${cx.toFixed(2)}deg)`;
      tilt.style.setProperty('--go', g.toFixed(3));
      raf = Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02 || Math.abs(gt - g) > 0.005 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    stage.addEventListener('pointermove', (e) => {
      const r = tilt.getBoundingClientRect();
      const px = clamp((e.clientX - r.left) / r.width, 0, 1), py = clamp((e.clientY - r.top) / r.height, 0, 1);
      tx = (px - 0.5) * 30; ty = -(py - 0.5) * 24; gt = 1;
      tilt.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      tilt.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      kick();
    }, { passive: true });
    const rest = () => { tx = 0; ty = 0; gt = 0; kick(); };
    stage.addEventListener('pointerleave', rest);
    stage.addEventListener('pointercancel', rest);
  })();

  /* ---------- send ---------- */
  const ctBox = $('#contacts');
  ctBox.innerHTML = CONTACTS.map((c) => `<button class="ct" type="button" data-ct="${c.id}" aria-pressed="false"><span class="avatar" style="--av:${c.av}" aria-hidden="true">${initials(c.name)}</span><span><span class="ct-name">${esc(c.name)}</span><small>${c.tag}</small></span></button>`).join('');
  ctBox.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ct]');
    if (!b) return;
    S.send.to = S.send.to === b.dataset.ct ? null : b.dataset.ct;
    renderSend();
  });
  $('#ctq').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    let n = 0;
    $$('.ct', ctBox).forEach((b) => { const c = CONTACTS.find((x) => x.id === b.dataset.ct); const on = !q || (c.name + ' ' + c.tag).toLowerCase().includes(q); b.hidden = !on; n += on; });
    $('#ctEmpty').hidden = n > 0;
  });
  const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'];
  $('#keypad').innerHTML = KEYS.map((k) => `<button class="key" type="button" data-key="${k}"${k === '.' ? ' aria-label="Decimal point"' : k === 'del' ? ' aria-label="Delete last digit"' : ''}>${k === 'del' ? ico('del') : k}</button>`).join('');
  $('#quick').innerHTML = [5, 10, 20, 50].map((v) => `<button class="chip" type="button" data-quick="${v}">${money0(v)}</button>`).join('');
  $('#noteChips').innerHTML = ['Dinner', 'Taxi', 'Rent share', 'Gift', 'Groceries'].map((v) => `<button class="chip" type="button" data-note="${v}">${v}</button>`).join('');
  function keyIn(k) {
    let a = S.send.amt;
    const bump = () => { const b = $('#amountBox'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
    if (k === 'del') a = a.slice(0, -1);
    else if (k === '.') { if (a.includes('.')) return bump(); a = (a || '0') + '.'; }
    else {
      if (a.includes('.') && a.split('.')[1].length >= 3) return bump();
      if (!a.includes('.') && a.replace(/^0+/, '').length >= 4) return bump();
      a = a === '0' ? k : a + k;
    }
    S.send.amt = a;
    renderSend();
  }
  $('#keypad').addEventListener('click', (e) => { const b = e.target.closest('[data-key]'); if (b) keyIn(b.dataset.key); });
  $('#quick').addEventListener('click', (e) => { const b = e.target.closest('[data-quick]'); if (b) { S.send.amt = b.dataset.quick; renderSend(); } });
  $('#noteChips').addEventListener('click', (e) => { const b = e.target.closest('[data-note]'); if (b) { $('#note').value = b.dataset.note; S.send.note = b.dataset.note; } });
  $('#note').addEventListener('input', (e) => { S.send.note = e.target.value; });
  document.addEventListener('keydown', (e) => {
    if (cur !== 'send' || anyOpen() || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest('input, textarea, select')) return;
    let k = null;
    if (/^[0-9]$/.test(e.key)) k = e.key;
    else if (e.key === '.' || e.key === ',') k = '.';
    else if (e.key === 'Backspace') k = 'del';
    if (!k) return;
    e.preventDefault();
    keyIn(k);
    const kb = $(`[data-key="${k}"]`);
    if (kb) { kb.classList.add('is-hit'); setTimeout(() => kb.classList.remove('is-hit'), 140); }
  });
  let liveT = 0;
  const amtNum = () => parseFloat(S.send.amt || '0') || 0;
  function renderSend() {
    const a = S.send.amt;
    const [i, d] = a.split('.');
    $('#amtVal').textContent = (i ? nf0.format(+i) : '0') + (a.includes('.') ? '.' + (d || '') : '');
    clearTimeout(liveT);
    liveT = setTimeout(() => { $('#amtLive').textContent = `Amount: ${money(amtNum())}`; }, 700);
    const c = CONTACTS.find((x) => x.id === S.send.to);
    $$('.ct', ctBox).forEach((b) => b.setAttribute('aria-pressed', b.dataset.ct === S.send.to));
    $('#toLine').innerHTML = c ? `<span class="avatar" style="--av:${c.av}" aria-hidden="true">${initials(c.name)}</span><span>Paying <b>${esc(c.name)}</b></span>` : 'Choose someone to pay';
    const v = amtNum();
    let msg, ok = false, err = false;
    if (!c && !v) msg = 'Pick a person and enter an amount.';
    else if (!c) msg = 'Now pick who to pay.';
    else if (!v) msg = 'Enter an amount with the keypad or your keyboard.';
    else if (v > S.balance) { msg = `That is more than your balance of ${money(S.balance)}.`; err = true; }
    else if (v > 1000) { msg = 'This demo allows up to OMR 1,000 per payment.'; err = true; }
    else { msg = `No fee. ${c.name.split(' ')[0]} gets it instantly.`; ok = true; }
    const h = $('#sendHelp');
    h.textContent = msg;
    h.classList.toggle('err', err);
    $('#reviewBtn').disabled = !ok;
  }
  $('#reviewBtn').addEventListener('click', (e) => {
    const c = CONTACTS.find((x) => x.id === S.send.to);
    const v = amtNum();
    const av = $('#cfAv');
    av.style.setProperty('--av', c.av);
    av.textContent = initials(c.name);
    $('#cfAmt').textContent = money(v);
    $('#cfName').textContent = c.name;
    $('#cfNote').textContent = S.send.note.trim() || '—';
    $('#thumbLbl').textContent = `Send ${money(v)} to ${c.name}`;
    $('#cfH').textContent = 'Confirm payment';
    $('#cfView').hidden = false;
    $('#doneView').hidden = true;
    resetSlide();
    openSheet('sh-confirm', e.currentTarget);
  });
  // slide to send
  const slide = $('#slide'), thumb = $('#thumb'), sfill = $('#slideFill'), slbl = $('.slide-lbl', slide);
  let sx = null, sv = 0, dragged = false, busy = false;
  const maxX = () => slide.clientWidth - thumb.offsetWidth - 12;
  function setX(x) {
    sv = x;
    thumb.style.transform = `translate3d(${x}px,0,0)`;
    sfill.style.transform = `scaleX(${x <= 0 ? 0 : (x + thumb.offsetWidth + 6) / slide.clientWidth})`;
    slbl.style.opacity = String(clamp(1 - (x / Math.max(1, maxX())) * 1.3, 0, 1));
  }
  function resetSlide() {
    busy = false;
    slide.classList.remove('is-busy');
    $('#slideTxt').textContent = 'Slide to send';
    thumb.classList.remove('snap');
    setX(0);
  }
  thumb.addEventListener('pointerdown', (e) => {
    if (busy) return;
    sx = e.clientX - sv;
    dragged = false;
    thumb.classList.remove('snap');
    sfill.style.transition = 'none';
    thumb.setPointerCapture(e.pointerId);
  });
  thumb.addEventListener('pointermove', (e) => {
    if (sx == null) return;
    const x = clamp(e.clientX - sx, 0, maxX());
    if (Math.abs(x - sv) > 2) dragged = true;
    setX(x);
  });
  const release = () => {
    if (sx == null) return;
    sx = null;
    sfill.style.transition = '';
    if (sv >= maxX() * 0.85) { setX(maxX()); doSend(); }
    else { thumb.classList.add('snap'); setX(0); }
  };
  thumb.addEventListener('pointerup', release);
  thumb.addEventListener('pointercancel', release);
  thumb.addEventListener('click', (e) => {
    if (busy) return;
    if (e.detail === 0) { thumb.classList.add('snap'); setX(maxX()); doSend(); }
    else if (!dragged) {
      slide.classList.remove('hint'); void slide.offsetWidth; slide.classList.add('hint');
      $('#slideTxt').textContent = 'Slide all the way';
      setTimeout(() => { if (!busy) $('#slideTxt').textContent = 'Slide to send'; }, 1600);
    }
    dragged = false;
  });
  thumb.addEventListener('keydown', (e) => {
    if (busy) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      thumb.classList.add('snap');
      setX(clamp(sv + (e.key === 'ArrowRight' ? 1 : -1) * maxX() / 4, 0, maxX()));
      if (sv >= maxX() - 1) doSend();
    }
  });
  async function doSend() {
    if (busy) return;
    busy = true;
    slide.classList.add('is-busy');
    $('#slideTxt').textContent = 'Sending…';
    await wait(900);
    const c = CONTACTS.find((x) => x.id === S.send.to);
    const v = amtNum();
    S.balance = r3(S.balance - v);
    S.monthOut = r3(S.monthOut + v);
    const t = addTx({ m: c.name, cat: 'transfer', amt: -v, note: S.send.note.trim() });
    S.flash = t.id;
    renderBalance();
    renderTx(t.id);
    $('#burst').innerHTML = `<svg viewBox="0 0 120 120"><circle class="bglow" cx="60" cy="60" r="46"/><circle class="bring" cx="60" cy="60" r="50"/><path class="btick" d="M38 62l15 15 30-32"/></svg>` + burst($('#burst'));
    $('#doneH').textContent = 'Sent';
    $('#doneTxt').textContent = `${money(v)} to ${c.name}${t.note ? ` for “${t.note}”` : ''}. Your new balance is ${money(S.balance)}.`;
    $('#cfH').textContent = 'Payment sent';
    $('#cfView').hidden = true;
    $('#doneView').hidden = false;
    $('#doneH').focus();
    S.send = { to: null, amt: '', note: '' };
    $('#note').value = '';
    renderSend();
  }
  $('#doneHome').addEventListener('click', async () => {
    await closeSheet($('#sh-confirm'), false);
    go('home', { focus: true });
  });

  /* ---------- split a bill ---------- */
  const SPL = { ppl: 4, tip: 0.1, round: false };
  $('#tipChips').innerHTML = [0, 5, 10, 15].map((v) => `<button class="chip" type="button" data-tip="${v}" aria-pressed="${v === 10}">${v ? v + '%' : 'None'}</button>`).join('');
  function prepSplit(total, label) {
    $('#splitDone').hidden = true;
    if (total) { $('#splitTotal').value = nf3.format(total); $('#splitFor').textContent = `Splitting ${label}.`; }
    else $('#splitFor').textContent = 'Work out everyone’s share in seconds.';
    calcSplit();
  }
  function calcSplit() {
    const raw = $('#splitTotal').value;
    const total = parseAmt(raw);
    const ok = total > 0 && total <= 100000;
    $('#splitErr').hidden = ok || !raw.trim();
    $('#ppl').textContent = SPL.ppl;
    $('#pplDown').disabled = SPL.ppl <= 2;
    $('#pplUp').disabled = SPL.ppl >= 20;
    $$('#tipChips .chip').forEach((c) => c.setAttribute('aria-pressed', +c.dataset.tip / 100 === SPL.tip));
    $('#rndSw').setAttribute('aria-checked', SPL.round);
    const tip = ok ? r3(total * SPL.tip) : 0;
    const all = r3((ok ? total : 0) + tip);
    let each = all / SPL.ppl;
    each = SPL.round ? Math.ceil(each * 10 - 1e-9) / 10 : r3(each);
    tween($('#splitEach'), each, money, 500);
    $('#splitNote').textContent = `${SPL.ppl} people · ${SPL.tip ? Math.round(SPL.tip * 100) + '% tip' : 'no tip'}${SPL.round ? ' · rounded up' : ''}`;
    $('#bdBill').textContent = money(ok ? total : 0);
    $('#bdTip').textContent = money(tip);
    $('#bdTotal').textContent = money(all);
    const sb = $('#splitSend');
    sb.disabled = !ok;
    sb.textContent = ok ? `Request ${money(each)} from ${SPL.ppl - 1} ${SPL.ppl - 1 === 1 ? 'person' : 'people'}` : 'Request shares';
    SPL.each = each;
  }
  $('#splitTotal').addEventListener('input', () => { $('#splitDone').hidden = true; calcSplit(); });
  $('#pplDown').addEventListener('click', () => { SPL.ppl = Math.max(2, SPL.ppl - 1); calcSplit(); });
  $('#pplUp').addEventListener('click', () => { SPL.ppl = Math.min(20, SPL.ppl + 1); calcSplit(); });
  $('#tipChips').addEventListener('click', (e) => { const b = e.target.closest('[data-tip]'); if (b) { SPL.tip = +b.dataset.tip / 100; calcSplit(); } });
  $('#rndSw').addEventListener('click', () => { SPL.round = !SPL.round; calcSplit(); });
  $('#splitSend').addEventListener('click', () => {
    const n = SPL.ppl - 1;
    const m = $('#splitDone');
    m.hidden = false;
    m.textContent = `Requests ready: ${money(SPL.each)} from each of ${n} ${n === 1 ? 'person' : 'people'}. A live app would send each one a payment request. Demo: nothing is sent.`;
    toast('Split requests ready. Demo: nothing is sent.', 'split');
  });

  /* ---------- top up ---------- */
  let tuAmt = 25;
  $('#tuChips').innerHTML = [10, 25, 50, 100].map((v) => `<button class="chip" type="button" data-tu="${v}" aria-pressed="${v === 25}">${v}</button>`).join('');
  function prepTopup() { tuAmt = 25; $('#tuCustom').value = ''; $('#tuErr').hidden = true; renderTopup(); }
  function renderTopup() {
    const custom = $('#tuCustom').value.trim();
    $$('#tuChips .chip').forEach((c) => c.setAttribute('aria-pressed', !custom && +c.dataset.tu === tuAmt));
    $('#tuGo').textContent = `Add ${money(custom ? parseAmt(custom) : tuAmt)}`;
  }
  $('#tuChips').addEventListener('click', (e) => { const b = e.target.closest('[data-tu]'); if (b) { tuAmt = +b.dataset.tu; $('#tuCustom').value = ''; $('#tuErr').hidden = true; renderTopup(); } });
  $('#tuCustom').addEventListener('input', () => { $('#tuErr').hidden = true; renderTopup(); });
  $('#tuGo').addEventListener('click', async () => {
    const custom = $('#tuCustom').value.trim();
    const a = custom ? parseAmt(custom) : tuAmt;
    if (!(a >= 1 && a <= 2000)) { $('#tuErr').hidden = false; $('#tuCustom').focus(); return; }
    const from = $('input[name="tuFrom"]:checked').value === 'salary' ? 'salary account' : 'linked account';
    S.balance = r3(S.balance + a);
    S.monthIn = r3(S.monthIn + a);
    const t = addTx({ m: `Top up · ${from}`, cat: 'income', amt: a });
    await closeSheet($('#sh-topup'));
    renderBalance();
    renderTx(t.id);
    toast(`Added ${money(a)} to your balance. Demo: no money moved.`, 'topup');
  });

  /* ---------- goals ---------- */
  function goalCard(g) {
    const p = Math.min(1, g.saved / g.target);
    const [rc, rk] = RC[g.col];
    const shown = g._shown ?? 0;
    return `<article class="panel goal${p >= 1 ? ' is-done' : ''}${g._new ? ' is-new' : ''}" data-goal="${g.id}" aria-labelledby="gh-${g.id}">
      <div class="ring goal-ring" style="--rc:${rc};--rk:${rk}">${ringSVG(shown, 10)}<div class="rin">${ico(g.icon)}<b class="num" data-pct>${Math.round(shown * 100)}%</b></div></div>
      <div><h3 id="gh-${g.id}">${esc(g.name)}</h3><p class="gv"><b class="num">${moneyG(g.saved)}</b> of ${money0(g.target)}</p><p class="gd">${p >= 1 ? 'Goal reached. Well saved!' : `${moneyG(g.target - g.saved)} to go · by ${g.by}`}</p></div>
      <button class="btn btn-glass btn-block" type="button" data-addgoal="${g.id}">${ico('plus')}Add money<span class="sr"> to ${esc(g.name)}</span></button>
      <p class="done-pill">${ico('check')}Goal reached</p></article>`;
  }
  function renderGoals() {
    $('#goalGrid').innerHTML = S.goals.map(goalCard).join('') + `<button class="goal-new" type="button" id="newGoalBtn"><span class="qi">${ico('plus')}</span>New goal</button>`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      S.goals.forEach((g) => {
        const el = $(`[data-goal="${g.id}"]`);
        if (!el) return;
        const p = Math.min(1, g.saved / g.target);
        $('.rf', el).style.strokeDashoffset = C52 * (1 - p);
        const pe = $('[data-pct]', el);
        pe._v = Math.round((g._shown ?? 0) * 100);
        tween(pe, Math.round(p * 100), (v) => Math.round(v) + '%', 1100);
        g._shown = p;
        g._new = false;
      });
    }));
    const saved = S.goals.reduce((s, g) => s + g.saved, 0), target = S.goals.reduce((s, g) => s + g.target, 0);
    tween($('#gsTotal'), saved, moneyG, 1000);
    $('#gsOf').textContent = `of ${money0(target)} in targets`;
    $('#gsPct').textContent = Math.round((saved / target) * 100) + '%';
    $('#gsCount').textContent = `${S.goals.length} goals`;
    requestAnimationFrame(() => { $('#gsMeter i').style.width = (saved / target) * 100 + '%'; });
    renderGoalsMini();
  }
  // add money to a goal
  let agId = null, agAmt = 10;
  $('#agChips').innerHTML = [5, 10, 25, 50].map((v) => `<button class="chip" type="button" data-ag="${v}" aria-pressed="${v === 10}">${v}</button>`).join('');
  function renderAg() {
    const custom = $('#agCustom').value.trim();
    $$('#agChips .chip').forEach((c) => c.setAttribute('aria-pressed', !custom && +c.dataset.ag === agAmt));
    $('#agGo').textContent = `Add ${money(custom ? parseAmt(custom) : agAmt)}`;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-addgoal]');
    if (!b) return;
    const g = S.goals.find((x) => x.id === b.dataset.addgoal);
    if (!g) return;
    agId = g.id; agAmt = 10;
    $('#agCustom').value = '';
    $('#agErr').hidden = true;
    $('#agH').textContent = 'Add money';
    $('#agFor').textContent = g.saved >= g.target ? `${g.name} is already reached. You can still add to it.` : `To ${g.name}: ${moneyG(g.target - g.saved)} to go.`;
    renderAg();
    openSheet('sh-addgoal', b);
  });
  $('#agChips').addEventListener('click', (e) => { const b = e.target.closest('[data-ag]'); if (b) { agAmt = +b.dataset.ag; $('#agCustom').value = ''; $('#agErr').hidden = true; renderAg(); } });
  $('#agCustom').addEventListener('input', () => { $('#agErr').hidden = true; renderAg(); });
  $('#agGo').addEventListener('click', async () => {
    const g = S.goals.find((x) => x.id === agId);
    const custom = $('#agCustom').value.trim();
    const a = custom ? parseAmt(custom) : agAmt;
    const err = $('#agErr');
    if (!(a > 0)) { err.textContent = 'Enter an amount above zero.'; err.hidden = false; return; }
    if (a > S.balance) { err.textContent = `That is more than your balance of ${money(S.balance)}.`; err.hidden = false; return; }
    const wasDone = g.saved >= g.target;
    S.balance = r3(S.balance - a);
    S.monthOut = r3(S.monthOut + a);
    g.saved = r3(g.saved + a);
    addTx({ m: `Goal · ${g.name}`, cat: 'savings', amt: -a });
    await closeSheet($('#sh-addgoal'));
    renderBalance();
    renderTx();
    renderGoals();
    const done = !wasDone && g.saved >= g.target;
    toast(done ? `${g.name} reached! Well saved.` : `Added ${money(a)} to ${g.name}.`, done ? 'spark' : 'coins');
    if (done && cur === 'goals') {
      setTimeout(() => {
        const ring = $(`[data-goal="${g.id}"] .goal-ring`);
        if (ring) { const s = document.createElement('span'); s.style.cssText = 'position:absolute;inset:0'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = burst(null, 14); ring.append(s); setTimeout(() => s.remove(), 1600); }
      }, 400);
    }
  });
  // new goal
  $('#ngIcons').innerHTML = GOAL_ICONS.map((k, i) => `<label><input type="radio" name="ngIcon" value="${k}"${i === 0 ? ' checked' : ''}>${ico(k)}<span class="sr">${ICON_NAMES[k]}</span></label>`).join('');
  $('#ngCols').innerHTML = Object.keys(RC).map((k, i) => `<label style="--sc:${RC[k][0]}"><input type="radio" name="ngCol" value="${k}"${i === 1 ? ' checked' : ''}><i></i><span class="sr">${k[0].toUpperCase() + k.slice(1)}</span></label>`).join('');
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#newGoalBtn');
    if (!b) return;
    $('#ngForm').reset();
    $('#ngNameErr').hidden = true;
    $('#ngTargetErr').hidden = true;
    $('#ngName').removeAttribute('aria-invalid');
    $('#ngTarget').removeAttribute('aria-invalid');
    openSheet('sh-newgoal', b);
  });
  $('#ngForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('#ngName').value.trim();
    const target = parseAmt($('#ngTarget').value);
    const okN = !!name, okT = target >= 10 && target <= 50000;
    $('#ngNameErr').hidden = okN;
    $('#ngTargetErr').hidden = okT;
    $('#ngName').toggleAttribute('aria-invalid', !okN);
    $('#ngTarget').toggleAttribute('aria-invalid', !okT);
    if (!okN) { $('#ngName').focus(); return; }
    if (!okT) { $('#ngTarget').focus(); return; }
    const by = new Date(now.getFullYear(), now.getMonth() + 6, 1).toLocaleString('en-GB', { month: 'short', year: 'numeric' });
    const g = { id: 'g' + ++nextId, name, target, saved: 0, icon: $('input[name="ngIcon"]:checked').value, col: $('input[name="ngCol"]:checked').value, by, _new: true, _shown: 0 };
    S.goals.push(g);
    await closeSheet($('#sh-newgoal'), false);
    renderGoals();
    requestAnimationFrame(() => { const btn = $(`[data-goal="${g.id}"] .btn`); if (btn) btn.focus({ preventScroll: true }); $(`[data-goal="${g.id}"]`)?.scrollIntoView({ block: 'center', behavior: reduce() ? 'auto' : 'smooth' }); });
    toast(`New goal: ${name}. Add money whenever you like.`, 'target');
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-sw]');
    if (!b) return;
    const on = b.getAttribute('aria-checked') !== 'true';
    b.setAttribute('aria-checked', on);
    toast(b.dataset.sw === 'roundups' ? `Round-ups ${on ? 'on' : 'off'}.` : `Payday boost ${on ? 'on: OMR 25 moves to your goals each payday (demo)' : 'off'}.`, 'coins');
  });

  /* ---------- insights ---------- */
  const budgetTotal = () => SPEND.reduce((s, k) => s + S.budgets[k], 0);
  function renderBars(animate) {
    const box = $('#bars');
    const W = box.clientWidth, H = box.clientHeight;
    if (!W) return;
    const padT = 30, padB = 34, n = SP.length, colW = W / n, barW = Math.min(58, colW * 0.56), r = Math.min(12, barW / 2.5);
    const max = Math.ceil((Math.max(budgetTotal(), ...SP.map((_, i) => monthTotal(i))) * 1.22) / 100) * 100;
    const y = (v) => padT + (H - padT - padB) * (1 - v / max);
    const y0 = y(0);
    let s = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
    [200, 400, 600, 800].filter((v) => v < max).forEach((v) => { s += `<line class="grid-l" x1="0" x2="${W}" y1="${y(v)}" y2="${y(v)}"/>`; });
    s += `<line x1="0" x2="${W}" y1="${y0}" y2="${y0}" stroke="rgba(21,25,58,.18)"/>`;
    SP.forEach((_, i) => {
      const v = monthTotal(i), x = i * colW + (colW - barW) / 2, top = y(v), sel = i === S.month;
      s += `<path class="bar" style="transition-delay:${i * 70}ms" fill="${sel ? 'url(#barg)' : 'rgba(91,63,214,.26)'}" d="M${x} ${y0}V${top + r}Q${x} ${top} ${x + r} ${top}H${x + barW - r}Q${x + barW} ${top} ${x + barW} ${top + r}V${y0}Z"/>`;
      s += `<text class="vlab${sel ? ' sel' : ''}" x="${x + barW / 2}" y="${top - 8}" text-anchor="middle">${nf0.format(v)}</text>`;
    });
    const B = budgetTotal(), yb = y(B);
    s += `<line class="bud" x1="0" x2="${W}" y1="${yb}" y2="${yb}"/><text class="bud-t" x="4" y="${yb - 7}" text-anchor="start">Budget ${money0(B)}</text></svg>`;
    s += MONTHS.map((m, i) => `<button class="mbtn" type="button" data-m="${i}" style="left:${i * colW}px;width:${colW}px" aria-pressed="${i === S.month}" aria-label="${m.long} ${m.year}: ${money0(monthTotal(i))} spent">${m.short}</button>`).join('');
    const focused = document.activeElement?.dataset?.m;
    box.innerHTML = s;
    if (focused != null) box.querySelector(`[data-m="${focused}"]`)?.focus();
    if (animate) { box.classList.remove('grown'); void box.offsetWidth; requestAnimationFrame(() => box.classList.add('grown')); }
  }
  $('#bars').addEventListener('click', (e) => {
    const b = e.target.closest('[data-m]');
    if (!b) return;
    S.month = +b.dataset.m;
    renderBars();
    renderInsights();
  });
  const CD = 2 * Math.PI * 80;
  function renderDonut(fromZero) {
    const svg = $('#donutSvg');
    if (!svg._built) {
      svg.innerHTML = `<circle cx="100" cy="100" r="80" fill="none" stroke="rgba(21,25,58,.07)" stroke-width="22"/>` + SPEND.map((k) => `<circle class="seg" data-k="${k}" cx="100" cy="100" r="80" stroke="${CATS[k].c}" style="stroke-dasharray:0 ${CD}"/>`).join('');
      svg._built = true;
    }
    const d = SP[S.month], tot = monthTotal(S.month);
    const segs = SPEND.map((k) => $(`[data-k="${k}"]`, svg));
    if (fromZero) segs.forEach((c) => { c.style.transition = 'none'; c.style.strokeDasharray = `0 ${CD}`; c.style.strokeDashoffset = '0'; });
    void svg.getBoundingClientRect();
    requestAnimationFrame(() => {
      let off = 0;
      SPEND.forEach((k, i) => {
        const len = (d[k] / tot) * CD;
        const c = segs[i];
        c.style.transition = '';
        c.style.strokeDasharray = `${Math.max(0, len - 3)} ${CD}`;
        c.style.strokeDashoffset = String(-off);
        off += len;
      });
    });
    tween($('#dnTot'), tot, money0, 900);
    $('#dnLbl').textContent = `spent in ${MONTHS[S.month].long}`;
    $('#legend').innerHTML = [...SPEND].sort((a, b) => d[b] - d[a]).map((k) => `<li data-lk="${k}"><i class="dot" style="background:${CATS[k].c}"></i><span>${CATS[k].label}</span><b>${money0(d[k])}</b><em>${Math.round((d[k] / tot) * 100)}%</em></li>`).join('');
  }
  $('#legend').addEventListener('pointerover', (e) => { const li = e.target.closest('[data-lk]'); $$('#donutSvg .seg').forEach((c) => c.classList.toggle('hl', !!li && c.dataset.k === li.dataset.lk)); });
  $('#legend').addEventListener('pointerleave', () => $$('#donutSvg .seg').forEach((c) => c.classList.remove('hl')));
  function alertState(k) {
    const v = SP[S.month][k], b = S.budgets[k], r = v / b;
    return { v, b, r, st: r >= 1 ? 'over' : r >= 0.85 ? 'near' : 'ok' };
  }
  const PILL = { over: 'Over budget', near: 'Close to limit', ok: 'On track' };
  function alertLine(k) {
    const { v, b, st } = alertState(k);
    return `${money0(v)} of ${money0(b)} · ${st === 'over' ? money0(v - b) + ' over' : money0(b - v) + ' left'}`;
  }
  function renderAlerts() {
    const items = SPEND.map((k) => ({ k, ...alertState(k) })).sort((a, b) => b.r - a.r);
    $('#alerts').innerHTML = items.map(({ k, r, st, b }) => {
      const c = CATS[k];
      return `<li data-al="${k}"><span class="cico" style="background:${c.bg};color:${c.fg}">${ico(c.icon)}</span><div><p class="al-t"><b>${c.label}</b><span class="pill ${st}">${PILL[st]}</span></p><div class="meter${st === 'over' ? ' warn' : ''}"><i style="width:0"></i></div><div class="al-b"><span data-line>${alertLine(k)}</span><span class="step" role="group" aria-label="${c.label} budget"><button type="button" data-bud="${k}" data-dir="-1" aria-label="Lower the ${c.label} budget by OMR 10">−</button><span data-bv>${money0(b)}</span><button type="button" data-bud="${k}" data-dir="1" aria-label="Raise the ${c.label} budget by OMR 10">+</button></span></div></div></li>`;
    }).join('');
    requestAnimationFrame(() => requestAnimationFrame(() => items.forEach(({ k, r }) => { $(`[data-al="${k}"] .meter i`).style.width = Math.min(100, r * 100) + '%'; })));
    renderBanner();
  }
  function renderBanner() {
    let over = 0, near = 0;
    SPEND.forEach((k) => { const { st } = alertState(k); over += st === 'over'; near += st === 'near'; });
    const b = $('#alBanner'), m = MONTHS[S.month].long;
    b.className = 'al-banner' + (over ? ' over' : near ? '' : ' ok');
    const parts = [];
    if (over) parts.push(`${over} over budget`);
    if (near) parts.push(`${near} close to the limit`);
    b.innerHTML = ico(over || near ? 'alert' : 'check') + `<span>${parts.length ? parts.join(', ') + ` in ${m}` : `Every budget on track in ${m}`}</span>`;
  }
  $('#alerts').addEventListener('click', (e) => {
    const b = e.target.closest('[data-bud]');
    if (!b) return;
    const k = b.dataset.bud;
    S.budgets[k] = clamp(S.budgets[k] + 10 * +b.dataset.dir, 10, 500);
    const li = $(`[data-al="${k}"]`);
    const { r, st } = alertState(k);
    $('[data-bv]', li).textContent = money0(S.budgets[k]);
    $('[data-line]', li).textContent = alertLine(k);
    const p = $('.pill', li);
    p.className = 'pill ' + st;
    p.textContent = PILL[st];
    const m = $('.meter', li);
    m.classList.toggle('warn', st === 'over');
    $('i', m).style.width = Math.min(100, r * 100) + '%';
    renderBanner();
    renderBars();
  });
  function renderInsights() {
    const i = S.month, tot = monthTotal(i), m = MONTHS[i];
    $('#stMonth').textContent = m.long;
    tween($('#stSpent'), tot, money0, 900);
    const dEl = $('#stDelta');
    if (i > 0) {
      const prev = monthTotal(i - 1), pct = Math.round(((tot - prev) / prev) * 100);
      dEl.className = 'num ' + (pct > 0 ? 'up' : 'down');
      dEl.textContent = pct === 0 ? 'Same' : `${Math.abs(pct)}% ${pct > 0 ? 'more' : 'less'}`;
    } else { dEl.className = 'num'; dEl.textContent = '—'; }
    tween($('#stAvg'), tot / m.days, (v) => 'OMR ' + v.toFixed(1), 900);
    const top = [...SPEND].sort((a, b) => SP[i][b] - SP[i][a])[0];
    $('#stTop').textContent = CATS[top].label;
    renderDonut(false);
    renderAlerts();
  }
  function showInsights() {
    requestAnimationFrame(() => { renderBars(true); renderInsights(); renderDonut(true); });
  }
  let rsT = 0;
  new ResizeObserver(() => { clearTimeout(rsT); rsT = setTimeout(() => { if (cur === 'insights') renderBars(); }, 80); }).observe($('#bars'));

  /* ---------- notifications, profile, lock ---------- */
  const NOTIFS = [
    ['alert', 'bills', 'Food & drink is over budget', 'You have spent OMR 126 of your OMR 120 budget this month.', '2 hours ago'],
    ['in', 'income', 'Noor H. sent you OMR 15.000', '“Shared taxi back”', 'Today'],
    ['target', 'transfer', 'Salalah khareef trip is 70% there', 'OMR 180 to go. Add a little today?', 'Yesterday'],
    ['card', 'groceries', 'Card controls updated', 'Payments abroad are switched off.', 'Monday'],
  ];
  function renderNotifs() {
    $('#nfList').innerHTML = NOTIFS.map(([i, c, t, p, w], n) => `<li${n < S.unread ? ' class="unread"' : ''}><span class="cico" style="background:${CATS[c].bg};color:${CATS[c].fg}">${ico(i)}</span><div><b>${esc(t)}${n < S.unread ? '<span class="sr"> (unread)</span>' : ''}</b><p>${esc(p)}</p><small>${w}</small></div></li>`).join('');
    $('#nfRead').disabled = !S.unread;
  }
  function renderBadge() {
    $('#badge').hidden = !S.unread;
    $('#badge').textContent = S.unread;
    $('#bellBtn').setAttribute('aria-label', S.unread ? `Notifications, ${S.unread} unread` : 'Notifications');
  }
  $('#nfRead').addEventListener('click', () => { S.unread = 0; renderBadge(); renderNotifs(); toast('All caught up.', 'bell'); $('#sh-notifs .close').focus(); });
  $('#resetBtn').addEventListener('click', async () => {
    S = fresh();
    await closeSheet($('#sh-profile'));
    $('#q').value = '';
    $('#note').value = '';
    $$('#txChips .chip').forEach((c) => c.setAttribute('aria-pressed', c.dataset.filter === 'all'));
    $('#eyeBtn').setAttribute('aria-pressed', 'false');
    $('#eyeBtn use').setAttribute('href', '#i-eye');
    renderAll();
    toast('Demo data reset.', 'reset');
  });
  const lock = $('#sh-lock');
  $('#lockBtn').addEventListener('click', async () => {
    await closeSheet($('#sh-profile'), false);
    $('#unlockRing').style.setProperty('--u', '0%');
    $('#unlockBtn').disabled = false;
    lock.showModal();
    requestAnimationFrame(() => requestAnimationFrame(() => lock.classList.add('is-in')));
    $('#unlockBtn').focus();
  });
  async function unlock() {
    const btn = $('#unlockBtn');
    if (btn.disabled) return;
    btn.disabled = true;
    const ring = $('#unlockRing'), t0 = performance.now(), dur = reduce() ? 1 : 700;
    await new Promise((res) => {
      const step = (t) => { const p = Math.min(1, (t - t0) / dur); ring.style.setProperty('--u', p * 100 + '%'); if (p < 1) requestAnimationFrame(step); else res(); };
      requestAnimationFrame(step);
    });
    lock.classList.remove('is-in');
    await wait(300);
    lock.close();
    $('#title').focus({ preventScroll: true });
    toast('Welcome back, Reem. Demo account unlocked.', 'lock');
  }
  $('#unlockBtn').addEventListener('click', unlock);
  lock.addEventListener('cancel', (e) => { e.preventDefault(); unlock(); });

  /* ---------- boot ---------- */
  function renderAll() {
    renderBalance();
    renderTx();
    renderMonth();
    renderCard();
    renderSend();
    renderGoals();
    renderBadge();
    calcSplit();
    if (cur === 'insights') showInsights();
  }
  renderSpark();
  renderAll();
  const start = location.hash.slice(1);
  go(TABS.includes(start) ? start : 'home', { push: false });
  history.replaceState({ tab: cur }, '', TABS.includes(start) ? '#' + start : location.pathname + location.search);
})();

/* Lulu — salon & spa booking app (template demo). Everything here is sample data; nothing is sent. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');
  const phoneQ = matchMedia('(max-width: 600px)');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => 'OMR ' + n.toFixed(3);
  const ic = (id) => `<svg class="i" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  /* ---------- Muscat time ---------- */
  function muscatNow() {
    const p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Muscat', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach((x) => { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, mi: +p.minute };
  }
  const NOW = muscatNow();
  const DAY = 864e5;
  const BASE = Date.UTC(NOW.y, NOW.m - 1, NOW.d);
  const nowMin = NOW.h * 60 + NOW.mi;
  const dayKey = (off) => new Date(BASE + off * DAY).toISOString().slice(0, 10);
  const keyDate = (k) => new Date(k + 'T00:00:00Z');
  const dayOff = (k) => Math.round((keyDate(k) - BASE) / DAY);
  const dow = (k) => keyDate(k).getUTCDay();
  const fd = (k, o) => keyDate(k).toLocaleDateString('en-GB', Object.assign({ timeZone: 'UTC' }, o));
  const fmtTime = (m) => { const h = Math.floor(m / 60), mm = m % 60; return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
  const relDay = (k) => { const o = dayOff(k); return o === 0 ? 'Today' : o === 1 ? 'Tomorrow' : fd(k, { weekday: 'short', day: 'numeric', month: 'short' }); };
  const longDay = (k) => fd(k, { weekday: 'long', day: 'numeric', month: 'long' });
  const hours = (k) => ({ open: dow(k) === 5 ? 14 * 60 : 10 * 60, close: 22 * 60 });
  const durTxt = (m) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) + ' min' : ''}` : `${m} min`);

  /* ---------- colour helpers ---------- */
  const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const rgb2hex = (a) => '#' + a.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = hex2rgb(a), y = hex2rgb(b); return rgb2hex(x.map((v, i) => v + (y[i] - v) * t)); };

  /* ---------- data ---------- */
  const CATS = [
    { id: 'all', name: 'All' },
    { id: 'hair', name: 'Hair', dot: '#b49cf0' },
    { id: 'nails', name: 'Nails', dot: '#f19ab5' },
    { id: 'brows', name: 'Brows & lashes', dot: '#ffb48c' },
    { id: 'spa', name: 'Massage & spa', dot: '#7fd3b2' },
    { id: 'bridal', name: 'Bridal & makeup', dot: '#f2c45a' },
  ];
  const CAT = Object.fromEntries(CATS.map((c) => [c.id, c]));
  const CAT_ART = {
    hair: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="9" cy="23" r="5" fill="none" stroke="#6a4bd1" stroke-width="3"/><circle cx="23" cy="23" r="5" fill="none" stroke="#6a4bd1" stroke-width="3"/><path d="M12 19 24 4M20 19 8 4" stroke="#8f74e6" stroke-width="3" stroke-linecap="round"/></svg>',
    nails: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="12" y="2" width="8" height="10" rx="2.5" fill="#6b3a5c"/><rect x="7" y="11" width="18" height="18" rx="6" fill="#e7769b"/><ellipse cx="12" cy="17" rx="2" ry="4" fill="#fff" opacity=".6"/></svg>',
    brows: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12q11-8 22 0" fill="none" stroke="#8a4a2a" stroke-width="3.4" stroke-linecap="round"/><path d="M6 20q10 7 20 0" fill="none" stroke="#c4683a" stroke-width="2.6" stroke-linecap="round"/><path d="M10 23l-1 3M16 25v3M22 23l1 3" stroke="#c4683a" stroke-width="2" stroke-linecap="round"/></svg>',
    spa: '<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="25" rx="11" ry="4.5" fill="#5fb894"/><ellipse cx="16" cy="18" rx="8" ry="3.8" fill="#8fd6b8"/><ellipse cx="16" cy="11.5" rx="5" ry="3" fill="#b7ead3"/><circle cx="21" cy="6" r="2.2" fill="#f7b7c9"/></svg>',
    bridal: '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#f5b38f"><circle cx="16" cy="8" r="5"/><circle cx="23.5" cy="13.5" r="5"/><circle cx="20.6" cy="22.4" r="5"/><circle cx="11.4" cy="22.4" r="5"/><circle cx="8.5" cy="13.5" r="5"/></g><circle cx="16" cy="16" r="4.4" fill="#f2c45a"/><circle cx="14.6" cy="14.6" r="1.4" fill="#fff" opacity=".7"/></svg>',
  };
  const SERVICES = [
    ['h-blow', 'hair', 'Wash & blow-dry', 45, 12, 'Bouncy waves or sleek and straight.'],
    ['h-cut', 'hair', 'Haircut & finish', 60, 18, 'Consultation, cut and a soft blow-dry.'],
    ['h-updo', 'hair', 'Occasion updo', 60, 20, 'Buns, braids and pinned waves for events.'],
    ['h-root', 'hair', 'Root colour', 90, 28, 'Regrowth covered in one matched shade.'],
    ['h-colour', 'hair', 'Full colour & gloss', 120, 38, 'All-over colour finished with a shine gloss.'],
    ['h-balayage', 'hair', 'Balayage', 180, 65, 'Hand-painted, soft and sun-kissed.'],
    ['h-keratin', 'hair', 'Keratin smoothing', 150, 55, 'Calms frizz for up to three months, even in August humidity.'],
    ['n-classic', 'nails', 'Classic manicure', 40, 9, 'Shape, cuticle care and a polish of your choice.'],
    ['n-gel', 'nails', 'Gel manicure', 60, 14, 'Two weeks of chip-free shine.'],
    ['n-ext', 'nails', 'Builder gel extensions', 90, 24, 'Length and shape: almond, coffin or stiletto.'],
    ['n-pedi', 'nails', 'Spa pedicure', 50, 13, 'Soak, scrub, massage and polish.'],
    ['b-shape', 'brows', 'Brow shape & tint', 30, 8, 'Threading, shaping and a soft tint.'],
    ['b-lam', 'brows', 'Brow lamination', 45, 16, 'Brushed-up, fluffy brows for six weeks.'],
    ['b-lash', 'brows', 'Lash lift & tint', 60, 18, 'Curled, darker lashes without extensions.'],
    ['s-swedish', 'spa', 'Swedish massage', 60, 25, 'Long, calming strokes. Light to medium pressure.'],
    ['s-stone', 'spa', 'Hot stone massage', 75, 32, 'Warm basalt stones melt away tight shoulders.'],
    ['s-hammam', 'spa', 'Moroccan bath', 60, 22, 'Black soap, kessa scrub and a warm rinse.'],
    ['s-facial', 'spa', 'Frankincense facial', 60, 26, 'Frankincense oil, steam and a calming mask.'],
    ['br-makeup', 'bridal', 'Party makeup', 60, 22, 'Soft glam or full glam for an evening out.'],
    ['br-henna', 'bridal', 'Henna night look', 90, 35, 'Hair, makeup and henna-friendly nails.'],
    ['br-trial', 'bridal', 'Bridal trial', 120, 45, 'Try your wedding hair and makeup, calmly.'],
    ['br-day', 'bridal', 'Bridal day package', 240, 160, 'Hair, makeup and nails, with a private room for you and two guests.'],
  ].map(([id, cat, name, mins, price, desc]) => ({ id, cat, name, mins, price, desc }));
  const SVC = Object.fromEntries(SERVICES.map((s) => [s.id, s]));
  const ADDONS = [
    ['a-karak', ['all'], 'Karak and dates on arrival', 0, 0, 'On the house, always.'],
    ['a-art', ['nails'], 'Nail art on two nails', 10, 3, 'A pearl, a line or a tiny flower.'],
    ['a-paraffin', ['nails', 'spa'], 'Paraffin hand mask', 15, 4, 'Warm wax for soft, smooth hands.'],
    ['a-scalp', ['hair', 'spa'], 'Scalp massage', 15, 5, 'Ten quiet minutes at the basin.'],
    ['a-gloss', ['hair', 'bridal'], 'Pearl gloss treatment', 15, 6, 'Mirror shine that lasts four weeks.'],
    ['a-tint', ['brows', 'bridal'], 'Lash tint top-up', 10, 4, 'Darker lashes for the week.'],
    ['a-oil', ['spa'], 'Frankincense oil upgrade', 0, 3, 'Warm oil blended for your massage.'],
  ].map(([id, cats, name, mins, price, desc]) => ({ id, cats, name, mins, price, desc }));
  const ADD = Object.fromEntries(ADDONS.map((a) => [a.id, a]));
  const STYLISTS = [
    { id: 'noor', name: 'Noor', role: 'Nail artist', skills: ['nails', 'brows'], off: 5, note: 'Almond gel and tiny pearl art', av: { skin: '#e2ad87', scarf: '#b9a2ee', top: '#f7b7c9', bg: '#f6e6f8' } },
    { id: 'layla', name: 'Layla', role: 'Colour specialist', skills: ['hair'], off: 6, note: 'Soft balayage and glossy brunettes', av: { skin: '#f1caa8', hair: '#6b3a26', top: '#c8b4f4', bg: '#fdeee4' } },
    { id: 'shamsa', name: 'Shamsa', role: 'Hair & brows', skills: ['hair', 'brows'], off: 1, note: 'Sleek bobs and fluffy brows', av: { skin: '#c98d62', scarf: '#8fd6b8', top: '#ffc4a3', bg: '#efe8fd' } },
    { id: 'hessa', name: 'Hessa', role: 'Bridal & makeup artist', skills: ['bridal', 'hair', 'brows'], off: 2, note: 'Calm brides and long-lasting glam', av: { skin: '#a8714e', scarf: '#ffb48c', top: '#b2e8d2', bg: '#fff1e6' } },
    { id: 'amani', name: 'Amani', role: 'Spa therapist', skills: ['spa', 'nails'], off: 0, note: 'Hot stones and frankincense facials', av: { skin: '#7d5036', hair: '#1d1716', top: '#f7b7c9', bg: '#e4f6ee' } },
  ];
  const STY = Object.fromEntries(STYLISTS.map((s) => [s.id, s]));
  const DAYS = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'];
  const OFFERS = [
    { id: 'o-mani', cls: 'o-lilac', tag: 'Midweek', title: 'Mani-pedi duo', text: 'Gel manicure and spa pedicure, 20% off together.', svcs: ['n-gel', 'n-pedi'], pct: 0.2 },
    { id: 'o-facial', cls: 'o-mint', tag: 'New', title: 'First frankincense facial', text: 'Try our signature facial for 25% less.', svcs: ['s-facial'], pct: 0.25 },
    { id: 'o-bridal', cls: 'o-peach', tag: 'Wedding season', title: 'Bridal trial', text: 'Book a trial this month and save 15%.', svcs: ['br-trial'], pct: 0.15 },
    { id: 'o-friend', cls: 'o-rose', tag: 'Pearls', title: 'Bring a friend', text: 'You both earn a loyalty pearl on your first visit together.', svcs: null },
  ];
  const OFF = Object.fromEntries(OFFERS.map((o) => [o.id, o]));

  /* try-a-look options */
  const SKINS = [['Porcelain', '#f7dcc8'], ['Light', '#efc4a4'], ['Warm beige', '#dca57f'], ['Golden tan', '#c08359'], ['Deep bronze', '#8f5b3b'], ['Rich espresso', '#5e3a26']];
  const NAILS = [['blush', 'Pearl blush', '#f2c1ca'], ['lilac', 'Lilac mist', '#b9a2ee'], ['peach', 'Peach sorbet', '#ffaf8a'], ['mint', 'Mint frost', '#94d8bd'], ['henna', 'Rose henna', '#c4506b'], ['karak', 'Karak caramel', '#9a5636'], ['plum', 'Midnight plum', '#4b2453'], ['red', 'Muscat red', '#c62a3a'], ['white', 'Pure pearl', '#f7f2ee']];
  const SHAPES = [['round', 'Round', 1.08], ['square', 'Square', 1.16], ['almond', 'Almond', 1.72], ['stiletto', 'Stiletto', 2.16], ['coffin', 'Coffin', 1.9]];
  const FINISHES = [['gloss', 'Glossy'], ['matte', 'Matte'], ['pearl', 'Pearl shimmer'], ['french', 'French tip']];
  const HAIRS = [['espresso', 'Espresso', '#3a2420'], ['jet', 'Jet black', '#1d1716'], ['chestnut', 'Chestnut', '#6b3a26'], ['honey', 'Honey', '#b9783a'], ['copper', 'Copper', '#b5532c'], ['rosegold', 'Rose gold', '#d99a8c'], ['lilac', 'Pastel lilac', '#b9a2e6']];
  const STYLES = [['waves', 'Long waves'], ['bob', 'Sleek bob'], ['bun', 'Bridal bun']];
  const LIPS = [['nude', 'Nude', '#c98a7a'], ['rose', 'Rose', '#d66a82'], ['coral', 'Coral', '#ee6f5c'], ['berry', 'Berry', '#8e2b4e'], ['red', 'Classic red', '#b8202f'], ['plum', 'Plum', '#6a2a4a']];
  const BROWS = [['natural', 'Natural'], ['lifted', 'Lifted'], ['bold', 'Bold']];
  const byId = (arr, id) => arr.find((x) => x[0] === id) || arr[0];
  const NAIL_PATH = {
    round: 'M-.5,0 L-.5,-.62 C-.5,-.98 -.26,-1.08 0,-1.08 C.26,-1.08 .5,-.98 .5,-.62 L.5,0 Q0,.2 -.5,0Z',
    square: 'M-.5,0 L-.5,-1.06 Q-.5,-1.16 -.4,-1.16 L.4,-1.16 Q.5,-1.16 .5,-1.06 L.5,0 Q0,.2 -.5,0Z',
    almond: 'M-.5,0 L-.49,-.74 C-.47,-1.2 -.22,-1.6 0,-1.72 C.22,-1.6 .47,-1.2 .49,-.74 L.5,0 Q0,.2 -.5,0Z',
    stiletto: 'M-.5,0 L-.48,-.7 C-.44,-1.3 -.18,-1.86 0,-2.16 C.18,-1.86 .44,-1.3 .48,-.7 L.5,0 Q0,.2 -.5,0Z',
    coffin: 'M-.5,0 L-.47,-.9 L-.27,-1.82 Q-.25,-1.9 -.17,-1.9 L.17,-1.9 Q.25,-1.9 .27,-1.82 L.47,-.9 L.5,0 Q0,.2 -.5,0Z',
  };
  const SHAPE_ICON = (id) => `<svg viewBox="-.7 -2.3 1.4 2.6" aria-hidden="true"><path d="${NAIL_PATH[id]}" fill="currentColor" opacity=".9" style="fill:currentColor"/></svg>`;
  const DEFAULT_LOOK = { skin: 1, nail: 'blush', shape: 'almond', finish: 'pearl', accent: true, hair: 'espresso', style: 'waves', lip: 'rose', brow: 'natural', ear: true };
  const BEFORE = { nail: 'bare', shape: 'round', finish: 'matte', accent: false, hair: 'espresso', style: 'waves', lip: 'nude', brow: 'natural' };

  /* ---------- avatars ---------- */
  function avatar(p) {
    const sd = mix(p.skin, '#3b1d16', 0.25);
    let s = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="32" fill="${p.bg}"/><circle cx="22" cy="18" r="16" fill="#fff" opacity=".45"/>`;
    s += `<path d="M9,66 C11,51 21,46 32,46 C43,46 53,51 55,66Z" fill="${p.top}"/>`;
    if (p.scarf) s += `<path d="M14,40 C11,53 19,61 32,61 C45,61 53,53 50,40Z" fill="${mix(p.scarf, '#3b2a55', 0.12)}"/><path d="M32,9 C18,9 11,21 12,34 C13,46 20,52 32,54 C44,52 51,46 52,34 C53,21 46,9 32,9Z" fill="${p.scarf}"/>`;
    else s += `<path d="M32,10 C19,10 13,20 13,32 C13,42 11,48 15,53 L49,53 C53,48 51,42 51,32 C51,20 45,10 32,10Z" fill="${p.hair}"/>`;
    s += `<rect x="27" y="40" width="10" height="9" fill="${sd}"/><ellipse cx="32" cy="31" rx="12.5" ry="14.5" fill="${p.skin}"/>`;
    if (p.scarf) s += `<path d="M19,29 C19,19 25,15 32,15 C39,15 45,19 45,29 C42,22.5 37,20.5 32,20.5 C27,20.5 22,22.5 19,29Z" fill="${p.scarf}"/><path d="M22,17 q10,-6 20,0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".35" stroke-linecap="round"/>`;
    else s += `<path d="M19.5,29 C19,19 25,15.5 32,15.5 C40,15.5 45,20 44.5,29 C41,23 36,21 31,21.5 C27,23 23,26 19.5,29Z" fill="${p.hair}"/>`;
    s += `<path d="M25,31 q2.5,2.2 5,0 M34,31 q2.5,2.2 5,0" stroke="#3a2430" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M28.5,37.5 q3.5,2.6 7,0" stroke="#a0405a" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="23.5" cy="35.5" r="2.8" fill="#ff8fa3" opacity=".35"/><circle cx="40.5" cy="35.5" r="2.8" fill="#ff8fa3" opacity=".35"/></svg>`;
    return s;
  }
  const TEAM_AV = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="32" fill="#ece3fd"/><circle cx="24" cy="36" r="13" fill="#c8b4f4"/><circle cx="40" cy="38" r="11" fill="#ffc4a3"/><circle cx="33" cy="22" r="10" fill="#b2e8d2"/><circle cx="20" cy="31" r="4" fill="#fff" opacity=".6"/><circle cx="36" cy="34" r="3.4" fill="#fff" opacity=".6"/><circle cx="30" cy="18" r="3" fill="#fff" opacity=".6"/></svg>';
  const ME_AV = { skin: '#d9a47e', scarf: '#c8b4f4', top: '#ffc4a3', bg: '#fff1e8' };
  const GUEST_AV = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="32" fill="#ece3fd"/><circle cx="32" cy="26" r="10" fill="#b9a2ee"/><path d="M14,54 C17,42 24,38 32,38 C40,38 47,42 50,54Z" fill="#b9a2ee"/></svg>';
  const avOf = (id) => (id === 'team' || id === 'any' ? TEAM_AV : avatar(STY[id].av));
  const nameOf = (id) => (id === 'team' || id === 'any' ? 'the Lulu team' : STY[id].name);

  /* ---------- state ---------- */
  const KEY = 'lulu-demo-v1';
  function seedVisits() {
    return [
      { id: 'v1', svcs: ['n-gel'], addons: ['a-art', 'a-karak'], sty: 'noor', day: dayKey(3), time: 17 * 60 + 30, status: 'up', note: '' },
      { id: 'v2', svcs: ['s-facial'], addons: ['a-karak'], sty: 'amani', day: dayKey(10), time: 11 * 60, status: 'up', note: '' },
      { id: 'v3', svcs: ['b-lam'], addons: [], sty: 'shamsa', day: dayKey(-12), time: 16 * 60, status: 'done', rating: 5 },
      { id: 'v4', svcs: ['h-blow'], addons: ['a-scalp'], sty: 'layla', day: dayKey(-33), time: 19 * 60, status: 'done', rating: 0 },
      { id: 'v5', svcs: ['n-pedi'], addons: ['a-paraffin'], sty: 'amani', day: dayKey(-61), time: 12 * 60 + 30, status: 'done', rating: 4 },
    ].map(withTotals);
  }
  function fresh() {
    return {
      user: { name: 'Maha' }, visits: seedVisits(), pearls: 7, rewards: 0, guestNoticed: false,
      looks: [{ id: 'l1', name: 'Eid glam', look: { skin: 1, nail: 'henna', shape: 'coffin', finish: 'gloss', accent: true, hair: 'chestnut', style: 'bun', lip: 'berry', brow: 'lifted', ear: true } }],
      prefs: { remind: true, quiet: false, offers: true, patch: true, fav: 'noor' },
      look: { ...DEFAULT_LOOK },
      gift: { design: 'pearl', amt: 30, to: '', from: 'Maha', msg: 'A little time just for you.' },
    };
  }
  let S = fresh();
  try { const raw = localStorage.getItem(KEY); if (raw) { const o = JSON.parse(raw); if (o && Array.isArray(o.visits)) S = Object.assign(fresh(), o); } } catch (e) { /* storage optional */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage optional */ } };
  S.look = Object.assign({ ...DEFAULT_LOOK }, S.look);

  function totals(svcs, addons, offer) {
    let mins = 0, price = 0;
    svcs.forEach((id) => { mins += SVC[id].mins; price += SVC[id].price; });
    addons.forEach((id) => { mins += ADD[id].mins; price += ADD[id].price; });
    let disc = 0;
    const o = offer && OFF[offer];
    if (o && o.svcs && o.svcs.every((id) => svcs.includes(id))) disc = Math.round(o.svcs.reduce((a, id) => a + SVC[id].price, 0) * o.pct * 1000) / 1000;
    return { mins, price, disc, total: price - disc };
  }
  function withTotals(v) { const t = totals(v.svcs, v.addons || [], v.offer); v.dur = t.mins; v.total = t.total; return v; }
  const isUp = (v) => v.status === 'up' && (dayOff(v.day) > 0 || (dayOff(v.day) === 0 && v.time > nowMin));
  const upcoming = () => (S.user ? S.visits.filter(isUp).sort((a, b) => a.day.localeCompare(b.day) || a.time - b.time) : []);
  const pastVisits = () => (S.user ? S.visits.filter((v) => !isUp(v)).sort((a, b) => b.day.localeCompare(a.day) || b.time - a.time) : []);
  const svcNames = (v) => v.svcs.map((id) => SVC[id].name).join(' + ');

  /* ---------- availability ---------- */
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function blockBooked(sid, k, t) {
    const d = dow(k);
    if (STY[sid].off === d) return true;
    let rate = 26;
    if (t >= 17 * 60) rate += 14;
    if (d === 4 || d === 5) rate += 10;
    if (dayOff(k) === 0) rate += 14;
    return hash(sid + k + t) % 100 < rate;
  }
  const overlaps = (a, ad, b, bd) => a < b + bd && b < a + ad;
  function stylistFree(sid, k, t, dur, excl) {
    for (let b = t - (t % 30); b < t + dur; b += 30) if (blockBooked(sid, k, b)) return false;
    return !S.visits.some((v) => v.id !== excl && v.status === 'up' && v.sty === sid && v.day === k && overlaps(t, dur, v.time, v.dur));
  }
  const userBusy = (k, t, dur, excl) => S.user && S.visits.some((v) => v.id !== excl && v.status === 'up' && v.day === k && overlaps(t, dur, v.time, v.dur));
  const catsOf = (svcs) => [...new Set(svcs.map((id) => SVC[id].cat))];
  const canDo = (sid, svcs) => catsOf(svcs).every((c) => STY[sid].skills.includes(c));
  const eligible = (svcs) => STYLISTS.filter((s) => canDo(s.id, svcs)).map((s) => s.id);
  const sidsFor = (svcs, sty) => (sty && sty !== 'any' ? [sty] : (eligible(svcs).length ? eligible(svcs) : STYLISTS.map((s) => s.id)));
  const isTeam = (svcs) => svcs.length && !eligible(svcs).length;

  function dayStates(k, dur, sids, excl) {
    const { open, close } = hours(k);
    const out = [];
    for (let t = open; t + dur <= close; t += 30) {
      let s;
      let free = [];
      if (dayOff(k) === 0 && t < nowMin + 30) s = 'past';
      else if (userBusy(k, t, dur, excl)) s = 'mine';
      else { free = sids.filter((id) => stylistFree(id, k, t, dur, excl)); s = free.length ? 'free' : 'full'; if (free.length === 1 && sids.length > 2) s = 'last'; }
      out.push({ t, s, free });
    }
    if (sids.length <= 2) { const n = out.filter((x) => x.s === 'free').length; if (n && n <= 3) out.forEach((x) => { if (x.s === 'free') x.s = 'last'; }); }
    return out;
  }
  function earliest(svcs, addons, sty, excl) {
    const dur = totals(svcs, addons).mins;
    const sids = sidsFor(svcs, sty);
    for (let o = 0; o < 14; o++) {
      const k = dayKey(o);
      const hit = dayStates(k, dur, sids, excl).find((x) => x.s === 'free' || x.s === 'last');
      if (hit) return { day: k, time: hit.t, sty: sty !== 'any' ? sty : (isTeam(svcs) ? 'team' : hit.free[0]) };
    }
    return null;
  }
  const STATE_TXT = { free: 'free', last: 'last one left', full: 'booked', past: 'already gone', mine: 'you have a visit then' };
  function stripHTML(sel, dur, sids, excl) {
    let h = '';
    for (let o = 0; o < 14; o++) {
      const k = dayKey(o);
      const n = dur ? dayStates(k, dur, sids, excl).filter((x) => x.s === 'free' || x.s === 'last').length : 8;
      const cls = n >= 6 ? '' : n > 0 ? 'some' : 'none';
      const lbl = `${longDay(k)}, ${n ? n + ' times free' : 'fully booked'}`;
      h += `<button class="day" type="button" data-day="${k}" aria-pressed="${sel === k}" aria-label="${lbl}"><small>${o === 0 ? 'Today' : fd(k, { weekday: 'short' })}</small><b>${fd(k, { day: 'numeric' })}</b><i class="${cls}"></i></button>`;
    }
    return h;
  }
  function slotsHTML(k, dur, sids, sel, excl) {
    if (!k) return '<p class="none-msg">Pick a day to see times.</p>';
    if (sids.length === 1 && STY[sids[0]] && STY[sids[0]].off === dow(k)) return `<p class="none-msg">${STY[sids[0]].name} is off on ${DAYS[dow(k)]}. Try another day or choose “Any stylist”.</p>`;
    const list = dayStates(k, dur, sids, excl);
    if (!list.length) return '<p class="none-msg">No time fits a visit this long on this day. Try another day.</p>';
    const groups = [['Morning', (t) => t < 720], ['Afternoon', (t) => t >= 720 && t < 1020], ['Evening', (t) => t >= 1020]];
    let h = '';
    groups.forEach(([name, f]) => {
      const g = list.filter((x) => f(x.t));
      if (!g.length) return;
      h += `<div class="slot-g" role="group" aria-label="${name}"><h3>${name}</h3><div class="slot-row">`;
      g.forEach((x) => {
        const dis = x.s === 'full' || x.s === 'past' || x.s === 'mine';
        h += `<button class="slot ${x.s}" type="button" data-t="${x.t}" aria-pressed="${sel === x.t}" aria-label="${fmtTime(x.t)}, ${STATE_TXT[x.s]}"${dis ? ' disabled' : ''}>${fmtTime(x.t)}</button>`;
      });
      h += '</div></div>';
    });
    if (!list.some((x) => x.s === 'free' || x.s === 'last')) h = '<p class="none-msg">Fully booked on this day. The dots on each day show how busy it is.</p>' + h;
    return h;
  }

  /* ---------- toasts ---------- */
  const toasts = $('#toasts');
  function toast(msg, opt = {}) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<p>${esc(msg)}</p>${opt.action ? `<button type="button">${esc(opt.action)}</button>` : ''}`;
    toasts.append(t);
    while (toasts.children.length > 2) toasts.firstChild.remove();
    const kill = () => { if (!t.isConnected) return; t.classList.add('out'); setTimeout(() => t.remove(), reduceQ.matches ? 0 : 300); };
    if (opt.action) t.querySelector('button').addEventListener('click', () => { opt.onAction(); kill(); });
    setTimeout(kill, opt.ms || (opt.action ? 6500 : 4200));
  }

  /* ---------- squash ---------- */
  function boing(el) {
    if (!el || reduceQ.matches) return;
    el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing');
    el.addEventListener('animationend', () => el.classList.remove('boing'), { once: true });
  }

  /* ---------- sheets ---------- */
  function openSheet(d, opener) {
    d._opener = opener || document.activeElement;
    d.classList.remove('closing');
    if (!d.open) d.showModal();
    const body = d.querySelector('.sh-body'); if (body) body.scrollTop = 0;
  }
  function closeSheet(d) {
    if (!d.open || d.classList.contains('closing')) return;
    const done = () => {
      d.classList.remove('closing'); d.style.transform = ''; d.close();
      const o = d._opener; if (o && o.isConnected && o.offsetParent !== null) o.focus({ preventScroll: true });
      if (d._onClose) { const f = d._onClose; d._onClose = null; f(); }
    };
    if (reduceQ.matches) return done();
    d.classList.add('closing');
    setTimeout(done, 260);
  }
  $$('dialog.sheet').forEach((d) => {
    d.addEventListener('cancel', (e) => { e.preventDefault(); closeSheet(d); });
    d.addEventListener('click', (e) => { if (e.target === d) closeSheet(d); else if (e.target.closest('[data-close]')) closeSheet(d); });
    // drag down to dismiss (phones)
    const zone = d.querySelector('.grab');
    const head = d.querySelector('.sh-head');
    let y0 = null, dy = 0;
    const down = (e) => { if (e.target.closest('button') || window.innerWidth >= 900) return; y0 = e.clientY; dy = 0; d.style.transition = 'none'; e.currentTarget.setPointerCapture(e.pointerId); };
    const move = (e) => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); d.style.transform = `translateY(${dy}px)`; };
    const up = () => { if (y0 === null) return; y0 = null; d.style.transition = 'transform .35s cubic-bezier(.34,1.5,.64,1)'; if (dy > 90) { d.style.transform = ''; d.style.transition = ''; closeSheet(d); } else d.style.transform = ''; setTimeout(() => { d.style.transition = ''; }, 360); };
    [zone, head].forEach((z) => { if (!z) return; z.addEventListener('pointerdown', down); z.addEventListener('pointermove', move); z.addEventListener('pointerup', up); z.addEventListener('pointercancel', up); });
  });

  /* ---------- router ---------- */
  const TITLES = { home: 'Home', book: 'Book', try: 'Try a look', visits: 'Visits', profile: 'Profile' };
  let tab = 'home';
  function go(t, opt = {}) {
    if (!TITLES[t]) t = 'home';
    const changed = t !== tab;
    tab = t;
    $$('.tab').forEach((b) => { if (b.dataset.tab === t) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    $$('.screen').forEach((s) => { s.hidden = s.dataset.screen !== t; });
    $('#scrTitle').textContent = TITLES[t];
    document.body.classList.toggle('book-on', t === 'book');
    const scr = $(`.screen[data-screen="${t}"]`);
    if (changed && !reduceQ.matches) { scr.classList.remove('enter'); void scr.offsetWidth; scr.classList.add('enter'); }
    try { history.replaceState(null, '', '#' + t); } catch (e) { /* file:// */ }
    if (t === 'book') renderBook();
    if (t === 'visits') renderVisits();
    if (t === 'profile') renderProfile();
    if (t === 'home') renderHome();
    if (t === 'try') renderLooks();
    if (changed && !opt.keepScroll) window.scrollTo({ top: 0, behavior: 'auto' });
    if (opt.focus) { const h = scr.querySelector(opt.focus); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  document.addEventListener('click', (e) => {
    const tb = e.target.closest('[data-tab]');
    if (tb) { go(tb.dataset.tab); if (tb.classList.contains('tab')) boing(tb.querySelector('.ti')); return; }
    const g = e.target.closest('[data-go]');
    if (g) { if (g.dataset.go === 'book') { draft.step = draft.svcs.length ? draft.step : 1; } go(g.dataset.go); return; }
    const tt = e.target.closest('[data-toast]');
    if (tt) { toast(tt.dataset.toast); boing(tt); }
  });
  // spring back after every press
  document.addEventListener('pointerup', (e) => {
    const b = e.target.closest('.btn,.chip,.icon-btn,.svc,.sty,.addon,.day,.slot,.bl-item');
    if (b && !b.disabled) boing(b);
  }, { passive: true });

  /* ---------- greeting & header ---------- */
  function renderHeader() {
    const part = NOW.h < 12 ? 'Good morning' : NOW.h < 17 ? 'Good afternoon' : 'Good evening';
    $('#hello').textContent = S.user ? `${part}, ${S.user.name}` : `${part}, welcome to Lulu`;
    const av = S.user ? avatar(ME_AV) : GUEST_AV;
    $('#abAv').innerHTML = av; $('#meAv').innerHTML = av;
    $('#meName').textContent = S.user ? S.user.name : 'Guest';
    $('#meSub').textContent = S.user ? 'Demo account' : 'Not signed in';
    const n = upcoming().length;
    const b = $('#visitBadge'); b.hidden = !n; b.textContent = n;
    b.setAttribute('aria-label', `${n} upcoming`);
  }

  function signIn(silent) {
    if (S.user) return;
    S.user = { name: 'Maha' };
    if (!S.visits.length) S.visits = seedVisits();
    save(); renderAll();
    if (!silent) toast('Signed in to the demo account. No password, sample data only.');
  }
  function signOut() {
    S.user = null; save(); renderAll();
    toast('Signed out. You are browsing as a guest.');
  }

  /* ---------- HOME ---------- */
  const dateBlob = (k) => `<span class="date-blob" aria-hidden="true"><span><small>${fd(k, { month: 'short' })}</small><b>${fd(k, { day: 'numeric' })}</b></span></span>`;
  function renderHome() {
    const nx = upcoming()[0];
    const nc = $('#nextCard');
    if (nx) {
      const o = dayOff(nx.day);
      const cd = o === 0 ? 'Today' : o === 1 ? 'Tomorrow' : `In ${o} days`;
      nc.innerHTML = `<div class="nc-top"><h2 id="nextH">Next appointment</h2><span class="count-pill">${cd}</span></div>
        <div class="nc-when">${dateBlob(nx.day)}<div><p class="nc-svc">${esc(svcNames(nx))}</p><p class="nc-meta">${relDay(nx.day)}, ${fmtTime(nx.time)} · ${durTxt(nx.dur)}</p></div></div>
        <div class="with"><span class="av">${avOf(nx.sty)}</span><p>With <b>${nameOf(nx.sty)}</b><br><span class="muted">${nx.sty === 'team' ? 'Specialists paired for your visit' : STY[nx.sty].role}</span></p></div>
        <div class="row"><button class="btn btn-soft btn-sm" type="button" data-resched="${nx.id}">${ic('refresh')}Reschedule</button><button class="btn btn-soft btn-sm" type="button" data-cal="${nx.id}">${ic('cal-plus')}Add to calendar</button></div>`;
    } else {
      nc.innerHTML = `<h2 id="nextH">Next appointment</h2><div class="empty"><p>${S.user ? 'Nothing booked yet. Your next glow is three taps away.' : 'Sign in with the demo account to see sample visits, or book as a guest.'}</p>
        <div class="row"><button class="btn btn-primary btn-sm" type="button" data-go="book">Book a visit</button>${S.user ? '' : '<button class="btn btn-soft btn-sm" type="button" data-signin>Use demo account</button>'}</div></div>`;
    }
    const pm = $('#pearlMini');
    if (S.user) {
      pm.innerHTML = `<h2 id="pmH">Lulu pearls</h2><p class="muted sm">${S.pearls} of 10 · a free brow shape and tint at 10</p>
        <div class="pearl-row" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="pearl${i < S.pearls ? ' on' : ''}"></i>`).join('')}</div>
        <button class="link" type="button" data-tab="profile">See your card</button>`;
    } else {
      pm.innerHTML = `<h2 id="pmH">Lulu pearls</h2><p class="muted sm">Earn a pearl every visit. Ten pearls, one free treat.</p><div class="pearl-row" aria-hidden="true">${'<i class="pearl"></i>'.repeat(10)}</div><button class="btn btn-soft btn-sm" type="button" data-signin>Join with the demo account</button>`;
    }
    $('#offerRail').innerHTML = OFFERS.map((o) => `<li class="offer ${o.cls}"><span class="blob" aria-hidden="true"></span><span class="tag">${o.tag}</span><h3>${o.title}</h3><p>${o.text}</p>${o.svcs ? `<button class="btn btn-soft btn-sm" type="button" data-offer="${o.id}">Book offer</button>` : `<button class="btn btn-soft btn-sm" type="button" data-toast="A live app would open your phone's share sheet with an invite link. Demo: nothing is sent.">Invite a friend</button>`}</li>`).join('');
    renderLooks();
    const k = dayKey(0);
    $('#teamRow').innerHTML = STYLISTS.map((s) => {
      let txt;
      if (s.off === dow(k)) txt = 'Off today';
      else {
        const f = dayStates(k, 60, [s.id]).find((x) => x.s === 'free' || x.s === 'last');
        txt = f ? `Free at ${fmtTime(f.t)}` : 'Fully booked today';
      }
      return `<li class="tm"><span class="av">${avatar(s.av)}</span><b>${s.name}</b><small>${s.role}</small><small><strong>${txt}</strong></small><button class="btn btn-soft" type="button" data-pick="${s.id}" aria-label="Book with ${s.name}">Book</button></li>`;
    }).join('');
    renderHeader();
  }
  document.addEventListener('click', (e) => {
    const t = e.target;
    const si = t.closest('[data-signin]'); if (si) { signIn(); return; }
    const of = t.closest('[data-offer]');
    if (of) { const o = OFF[of.dataset.offer]; draft.svcs = [...o.svcs]; draft.offer = o.id; draft.time = null; draft.step = 2; if (draft.sty !== 'any' && !canDo(draft.sty, draft.svcs)) draft.sty = 'any'; go('book'); toast(`${o.title} added. Offer price shows in your total.`); return; }
    const pk = t.closest('[data-pick]');
    if (pk) { draft.sty = pk.dataset.pick; draft.time = null; if (draft.svcs.length && !canDo(draft.sty, draft.svcs)) draft.svcs = []; draft.step = draft.svcs.length ? 3 : 1; if (!draft.svcs.length) draft.cat = STY[draft.sty].skills[0]; go('book'); toast(`${STY[draft.sty].name} is your stylist. ${draft.svcs.length ? 'Pick a time.' : 'Now pick a treatment.'}`); return; }
    const rs = t.closest('[data-resched]'); if (rs) { openResched(rs.dataset.resched, rs); return; }
    const cx = t.closest('[data-cancel]'); if (cx) { openCancel(cx.dataset.cancel, cx); return; }
    const ca = t.closest('[data-cal]'); if (ca) { toast('A live app would add this visit to your phone calendar. Demo: nothing is added.'); return; }
    const rb = t.closest('[data-rebook]'); if (rb) { rebook(rb.dataset.rebook); return; }
  });

  /* ---------- BOOK ---------- */
  const draft = { svcs: [], sty: 'any', day: null, time: null, addons: ['a-karak'], offer: null, note: '', step: 1, cat: 'all' };
  const STEPS = ['Treatments', 'Stylist', 'Time', 'Extras'];
  const maxStep = () => (!draft.svcs.length ? 1 : draft.time === null ? 3 : 4);
  function renderBook() {
    if (draft.step > maxStep()) draft.step = maxStep();
    $('#stepper').innerHTML = STEPS.map((n, i) => {
      const s = i + 1;
      const cur = s === draft.step;
      return `<li class="${s < draft.step ? 'done' : ''}"><button type="button" data-step-go="${s}"${cur ? ' aria-current="step"' : ''}${s > maxStep() ? ' disabled' : ''}>${s}. ${n}</button></li>`;
    }).join('');
    $$('.step').forEach((el) => { el.hidden = +el.dataset.step !== draft.step; });
    if (draft.step === 1) renderSvcs();
    if (draft.step === 2) renderSty();
    if (draft.step === 3) renderTime();
    if (draft.step === 4) renderAddons();
    renderSummary();
  }
  function renderSvcs() {
    $('#catChips').innerHTML = CATS.map((c) => `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${draft.cat === c.id}">${c.dot ? `<i class="cdot" style="background:${c.dot}" aria-hidden="true"></i>` : ''}${c.name}</button>`).join('');
    const list = SERVICES.filter((s) => draft.cat === 'all' || s.cat === draft.cat);
    $('#svcList').innerHTML = list.map((s) => {
      const on = draft.svcs.includes(s.id);
      return `<li><button class="svc" type="button" data-svc="${s.id}" aria-pressed="${on}"><span class="svc-ic ic-${s.cat}">${CAT_ART[s.cat]}</span><span class="svc-t"><b>${s.name}</b><small>${s.desc}</small><span class="meta"><span>${durTxt(s.mins)}</span><span>${fmt(s.price)}</span></span></span><span class="tick">${ic('check')}</span></button></li>`;
    }).join('');
  }
  function nextFreeTxt(sid) {
    const e = earliest(draft.svcs.length ? draft.svcs : ['n-classic'], [], sid);
    return e ? `Next free: ${relDay(e.day)}, ${fmtTime(e.time)}` : 'Fully booked for two weeks';
  }
  function renderSty() {
    const team = isTeam(draft.svcs);
    $('#styHint').textContent = team ? 'Your visit mixes treatments no single stylist does, so we pair two specialists.' : 'Pick someone, or let us match you with whoever is free first.';
    if (team) draft.sty = 'any';
    let h = `<li><button class="sty" type="button" data-sty="any" aria-pressed="${draft.sty === 'any'}"><span class="av">${TEAM_AV}</span><span class="sty-t"><b>${team ? 'The Lulu team' : 'Any stylist'}</b><small>${team ? 'Specialists paired for your mixed visit' : 'The first free stylist who does all of it'}</small><span class="nf">${nextFreeTxt('any')}</span></span><span class="tick">${ic('check')}</span></button></li>`;
    h += STYLISTS.map((s) => {
      const ok = canDo(s.id, draft.svcs);
      const why = ok ? nextFreeTxt(s.id) : `Doesn't do ${catsOf(draft.svcs).filter((c) => !s.skills.includes(c)).map((c) => CAT[c].name.toLowerCase()).join(' or ')}`;
      return `<li><button class="sty${ok ? '' : ' is-na'}" type="button" data-sty="${s.id}" aria-pressed="${draft.sty === s.id}"${ok ? '' : ' disabled'}><span class="av">${avatar(s.av)}</span><span class="sty-t"><b>${s.name}</b><small>${s.role} · ${s.note}</small><span class="nf${ok ? '' : ' no'}">${why}</span></span><span class="tick">${ic('check')}</span></button></li>`;
    }).join('');
    $('#styList').innerHTML = h;
  }
  function renderTime() {
    const dur = totals(draft.svcs, draft.addons).mins;
    const sids = sidsFor(draft.svcs, draft.sty);
    if (!draft.day) { const e = earliest(draft.svcs, draft.addons, draft.sty); draft.day = e ? e.day : dayKey(0); }
    $('#timeHint').textContent = `${durTxt(dur)} with ${draft.sty === 'any' ? (isTeam(draft.svcs) ? 'the Lulu team' : 'any stylist') : STY[draft.sty].name}. Live availability for two weeks, in Muscat time.`;
    $('#dayStrip').innerHTML = stripHTML(draft.day, dur, sids);
    $('#slots').innerHTML = slotsHTML(draft.day, dur, sids, draft.time);
    const sel = $('#dayStrip [aria-pressed="true"]');
    if (sel) sel.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  function relevantAddons() {
    const cats = catsOf(draft.svcs);
    return ADDONS.filter((a) => a.cats.includes('all') || a.cats.some((c) => cats.includes(c)));
  }
  function renderAddons() {
    $('#addonList').innerHTML = relevantAddons().map((a) => `<li><button class="addon" type="button" data-addon="${a.id}" aria-pressed="${draft.addons.includes(a.id)}"><span class="svc-t"><b>${a.name}</b><small>${a.desc}</small></span><span class="svc-p">${a.price ? '+' + fmt(a.price) : 'Free'}${a.mins ? `<small class="muted" style="display:block;font-weight:500">+${a.mins} min</small>` : ''}</span><span class="tick">${ic('check')}</span></button></li>`).join('');
    $('#bkNote').value = draft.note;
  }
  function renderSummary() {
    const t = totals(draft.svcs, draft.addons, draft.offer);
    let h = '';
    if (!draft.svcs.length) h = '<p class="sum-empty">Pick a treatment to start. Your time and total build up here.</p>';
    else {
      h += draft.svcs.map((id) => `<div class="sum-line"><span>${SVC[id].name}<small>${durTxt(SVC[id].mins)}</small></span><b>${fmt(SVC[id].price)}<button class="x" type="button" data-unsvc="${id}" aria-label="Remove ${SVC[id].name}">${ic('close')}</button></b></div>`).join('');
      h += draft.addons.filter((id) => relevantAddons().some((a) => a.id === id)).map((id) => `<div class="sum-line"><span>${ADD[id].name}</span><b>${ADD[id].price ? fmt(ADD[id].price) : 'Free'}</b></div>`).join('');
      if (t.disc) h += `<div class="sum-line disc"><span>${OFF[draft.offer].title} offer</span><b>−${fmt(t.disc)}</b></div>`;
      const sty = draft.sty === 'any' ? (isTeam(draft.svcs) ? 'team' : 'any') : draft.sty;
      h += `<div class="sum-who"><span class="av">${avOf(sty)}</span><span><b>${sty === 'any' ? 'Any stylist' : sty === 'team' ? 'The Lulu team' : STY[sty].name}</b><br>${draft.time !== null ? `${relDay(draft.day)}, ${fmtTime(draft.time)} · ${durTxt(t.mins)}` : `${durTxt(t.mins)} · time not picked yet`}</span></div>`;
    }
    $('#sumBody').innerHTML = h;
    $('#sumTotal').textContent = fmt(t.total);
    $('#bbTotal').textContent = fmt(t.total);
    $('#bbMeta').textContent = !draft.svcs.length ? 'Pick a treatment' : `${draft.svcs.length} treatment${draft.svcs.length > 1 ? 's' : ''} · ${durTxt(t.mins)}${draft.time !== null ? ' · ' + relDay(draft.day) + ' ' + fmtTime(draft.time) : ''}`;
    const lbl = draft.step === 4 ? 'Review & book' : draft.step === 3 && draft.time === null ? 'Pick a time' : 'Continue';
    const dis = (draft.step === 1 && !draft.svcs.length) || (draft.step === 3 && draft.time === null);
    [$('#sumNext'), $('#bbNext')].forEach((b) => { b.textContent = lbl; b.disabled = dis; });
    $('#bbBack').hidden = draft.step === 1;
    renderMiniCal();
  }
  function renderMiniCal() {
    const k0 = draft.day || dayKey(0);
    const d0 = keyDate(k0);
    const y = d0.getUTCFullYear(), m = d0.getUTCMonth();
    const first = new Date(Date.UTC(y, m, 1)).getUTCDay();
    const n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    let h = `<div class="mc-h"><span>${d0.toLocaleDateString('en-GB', { timeZone: 'UTC', month: 'long', year: 'numeric' })}</span><span class="muted">${draft.time !== null ? fmtTime(draft.time) : ''}</span></div><div class="cal" aria-label="Bookable days this month">`;
    ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach((d) => { h += `<span class="dow" aria-hidden="true">${d}</span>`; });
    for (let i = 0; i < first; i++) h += '<span aria-hidden="true"></span>';
    for (let d = 1; d <= n; d++) {
      const k = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const o = dayOff(k);
      const cls = k === draft.day ? 'sel' : o >= 0 && o < 14 ? 'open' : 'closed';
      h += `<span class="d ${cls}">${d}</span>`;
    }
    $('#miniCal').innerHTML = h + '</div>';
    $('#miniCal').setAttribute('aria-hidden', 'true');
  }
  function stepNext() {
    if (draft.step === 1 && !draft.svcs.length) return;
    if (draft.step === 3 && draft.time === null) return;
    if (draft.step === 4) { openConfirm(); return; }
    draft.step++;
    renderBook();
    window.scrollTo({ top: 0, behavior: reduceQ.matches ? 'auto' : 'smooth' });
    const h = $(`.step[data-step="${draft.step}"] h2`); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  $('#sumNext').addEventListener('click', stepNext);
  $('#bbNext').addEventListener('click', stepNext);
  $('#bbBack').addEventListener('click', () => { if (draft.step > 1) { draft.step--; renderBook(); } });
  $('#bkNote').addEventListener('input', (e) => { draft.note = e.target.value; });
  $('.screen[data-screen="book"]').addEventListener('click', (e) => {
    const t = e.target;
    const sg = t.closest('[data-step-go]'); if (sg) { draft.step = +sg.dataset.stepGo; renderBook(); return; }
    const c = t.closest('[data-cat]'); if (c) { draft.cat = c.dataset.cat; renderSvcs(); $(`[data-cat="${draft.cat}"]`).focus(); return; }
    const s = t.closest('[data-svc]');
    if (s) {
      const id = s.dataset.svc;
      draft.svcs = draft.svcs.includes(id) ? draft.svcs.filter((x) => x !== id) : [...draft.svcs, id];
      if (draft.sty !== 'any' && draft.svcs.length && !canDo(draft.sty, draft.svcs)) { toast(`${STY[draft.sty].name} doesn't do ${CAT[SVC[id].cat].name.toLowerCase()}, so we switched to any stylist.`); draft.sty = 'any'; }
      draft.time = null;
      s.setAttribute('aria-pressed', String(draft.svcs.includes(id)));
      renderSummary(); renderBook_stepperOnly();
      return;
    }
    const st = t.closest('[data-sty]'); if (st && !st.disabled) { draft.sty = st.dataset.sty; draft.time = null; $$('[data-sty]').forEach((b) => b.setAttribute('aria-pressed', String(b === st))); renderSummary(); renderBook_stepperOnly(); return; }
    const d = t.closest('[data-day]'); if (d && d.closest('#dayStrip')) { draft.day = d.dataset.day; draft.time = null; renderTime(); renderSummary(); renderBook_stepperOnly(); $(`#dayStrip [data-day="${draft.day}"]`).focus({ preventScroll: true }); return; }
    const sl = t.closest('.slot'); if (sl && sl.closest('#slots') && !sl.disabled) { draft.time = +sl.dataset.t; $$('#slots .slot').forEach((b) => b.setAttribute('aria-pressed', String(b === sl))); renderSummary(); renderBook_stepperOnly(); return; }
    const a = t.closest('[data-addon]'); if (a) { const id = a.dataset.addon; draft.addons = draft.addons.includes(id) ? draft.addons.filter((x) => x !== id) : [...draft.addons, id]; a.setAttribute('aria-pressed', String(draft.addons.includes(id))); if (draft.time !== null) { const e2 = totals(draft.svcs, draft.addons).mins; const ok = dayStates(draft.day, e2, sidsFor(draft.svcs, draft.sty)).find((x) => x.t === draft.time); if (!ok || !(ok.s === 'free' || ok.s === 'last')) { draft.time = null; toast('That add-on makes the visit too long for your time, so pick a new time.'); draft.step = 3; renderBook(); return; } } renderSummary(); return; }
    const un = t.closest('[data-unsvc]'); if (un) { draft.svcs = draft.svcs.filter((x) => x !== un.dataset.unsvc); draft.time = null; renderBook(); return; }
  });
  function renderBook_stepperOnly() {
    $$('#stepper button').forEach((b) => { b.disabled = +b.dataset.stepGo > maxStep(); });
  }

  /* confirm sheet */
  const cf = $('#sh-confirm');
  let pending = null;
  function lineList(svcs, addons, offer) {
    const t = totals(svcs, addons, offer);
    let h = '<div class="cf-lines">' + svcs.map((id) => `<div class="sum-line"><span>${SVC[id].name}<small>${durTxt(SVC[id].mins)}</small></span><b>${fmt(SVC[id].price)}</b></div>`).join('');
    h += addons.map((id) => `<div class="sum-line"><span>${ADD[id].name}</span><b>${ADD[id].price ? fmt(ADD[id].price) : 'Free'}</b></div>`).join('');
    if (t.disc) h += `<div class="sum-line disc"><span>${OFF[offer].title} offer</span><b>−${fmt(t.disc)}</b></div>`;
    return h + `</div><p class="cf-total"><span>Total, paid at the salon</span><b>${fmt(t.total)}</b></p>`;
  }
  function openConfirm() {
    const addons = draft.addons.filter((id) => relevantAddons().some((a) => a.id === id));
    const sids = sidsFor(draft.svcs, draft.sty);
    const dur = totals(draft.svcs, addons).mins;
    const st = dayStates(draft.day, dur, sids).find((x) => x.t === draft.time);
    if (!st || !(st.s === 'free' || st.s === 'last')) { toast('That time was just taken. Please pick another.'); draft.time = null; draft.step = 3; renderBook(); return; }
    const sty = draft.sty !== 'any' ? draft.sty : isTeam(draft.svcs) ? 'team' : st.free[0];
    pending = { svcs: [...draft.svcs], addons, sty, day: draft.day, time: draft.time, note: draft.note, offer: draft.offer, from: 'book' };
    $('#cfH').textContent = 'Confirm your visit';
    $('#cfBody').innerHTML = confirmHTML(pending);
    openSheet(cf, document.activeElement);
  }
  function confirmHTML(p) {
    return `<div class="cf-who"><span class="av">${avOf(p.sty)}</span><p><b>${longDay(p.day)}, ${fmtTime(p.time)}</b>With ${nameOf(p.sty)}${draft.sty === 'any' && p.sty !== 'team' && p.from === 'book' ? ' (first free)' : ''} · ${durTxt(totals(p.svcs, p.addons).mins)}</p></div>
      ${lineList(p.svcs, p.addons, p.offer)}
      ${p.note ? `<p class="muted sm">Note: “${esc(p.note)}”</p>` : ''}
      <label class="switch-row"><span>Remind me the day before<small>By text message on a live app</small></span><input type="checkbox" role="switch" id="cfRemind" ${S.prefs.remind ? 'checked' : ''}></label>
      <div class="cf-acts"><button class="btn btn-primary btn-lg btn-block" type="button" id="cfGo">${S.user ? 'Confirm booking' : 'Confirm with demo account'}</button>
      ${S.user ? '' : '<p class="tiny muted" style="text-align:center">One tap signs you in to the sample account. No password.</p>'}</div>`;
  }
  function makeVisit(p) {
    const v = withTotals({ id: 'v' + Date.now().toString(36), svcs: p.svcs, addons: p.addons, sty: p.sty, day: p.day, time: p.time, note: p.note || '', offer: p.offer || null, status: 'up' });
    S.visits.push(v); save();
    return v;
  }
  function successHTML(v, remind) {
    return `<div class="done-art">${ic('check')}</div><p class="done-h">You're booked!</p>
      <p class="done-sub">${esc(svcNames(v))}<br>${longDay(v.day)}, ${fmtTime(v.time)} with ${nameOf(v.sty)}</p>
      <div class="live-box"><b>On a live app</b>Lulu would hold this slot in the salon calendar, send a confirmation by text and WhatsApp${remind ? ', and remind you the day before' : ''}. You'd earn a pearl when you check in.<span class="demo">Demo: nothing is sent.</span></div>
      <div class="cf-acts"><button class="btn btn-primary btn-block" type="button" id="cfSee">See my visits</button><button class="btn btn-soft btn-block" type="button" data-close>Done</button></div>`;
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('#cfGo')) {
      if (!pending) return;
      const remind = $('#cfRemind') ? $('#cfRemind').checked : true;
      if (!S.user) signIn(true);
      const v = makeVisit(pending);
      pending = null;
      if (v && draftFromBook) resetDraft();
      draftFromBook = true;
      $('#cfH').textContent = 'All set';
      $('#cfBody').innerHTML = successHTML(v, remind);
      lastBooked = v.id;
      $('#cfSee').focus();
      renderAll();
      return;
    }
    if (e.target.closest('#cfSee')) { cf._onClose = () => { selVisit = lastBooked; vTab = 'up'; go('visits'); }; closeSheet(cf); }
  });
  let lastBooked = null, draftFromBook = true;
  function resetDraft() { Object.assign(draft, { svcs: [], sty: 'any', day: null, time: null, addons: ['a-karak'], offer: null, note: '', step: 1, cat: 'all' }); }

  /* ---------- VISITS ---------- */
  let vTab = 'up', selVisit = null, calM = null, selDay = null;
  function visitItem(v, past) {
    const st = v.status === 'cx' ? '<span class="st st-cx">Cancelled</span>' : past ? '<span class="st st-done">Completed</span>' : '<span class="st st-up">Confirmed</span>';
    let acts = '';
    if (!past) acts = `<button class="btn btn-soft btn-sm" type="button" data-resched="${v.id}">${ic('refresh')}Reschedule</button><button class="btn btn-soft btn-sm" type="button" data-cancel="${v.id}">${ic('close')}Cancel</button><button class="btn btn-soft btn-sm" type="button" data-cal="${v.id}" aria-label="Add to calendar">${ic('cal-plus')}</button>`;
    else {
      acts = `<button class="btn btn-soft btn-sm" type="button" data-rebook="${v.id}">${ic('refresh')}Book again</button>`;
      if (v.status === 'done') acts += `<div class="stars" role="group" aria-label="Rate this visit">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-rate="${v.id}:${n}" aria-pressed="${v.rating === n}" class="${v.rating >= n ? 'lit' : ''}" aria-label="${n} star${n > 1 ? 's' : ''}">${ic('star')}</button>`).join('')}</div>`;
    }
    return `<li class="vi${past ? ' past' : ''}${selVisit === v.id ? ' sel' : ''}" data-vid="${v.id}"><button class="vi-main" type="button" data-sel="${v.id}" aria-label="${esc(svcNames(v))}, ${longDay(v.day)} at ${fmtTime(v.time)}. Show details">${dateBlob(v.day)}<span class="vi-t"><b>${esc(svcNames(v))}</b><small>${relDay(v.day)}, ${fmtTime(v.time)} · ${durTxt(v.dur)} · with ${nameOf(v.sty)}</small>${st}</span></button><div class="vi-acts">${acts}</div></li>`;
  }
  function renderVisits() {
    const up = upcoming(), past = pastVisits();
    $('#upCount').textContent = up.length || '';
    $('#vt-up').setAttribute('aria-selected', String(vTab === 'up')); $('#vt-up').tabIndex = vTab === 'up' ? 0 : -1;
    $('#vt-past').setAttribute('aria-selected', String(vTab === 'past')); $('#vt-past').tabIndex = vTab === 'past' ? 0 : -1;
    $('#vp-list').setAttribute('aria-labelledby', vTab === 'up' ? 'vt-up' : 'vt-past');
    const list = vTab === 'up' ? up : past;
    if (!S.user) $('#vList').innerHTML = `<li class="v-empty">${TEAM_AV.replace('<svg', '<svg width="72" height="72"')}<p>Sign in with the demo account to see sample visits, or book one as a guest.</p><button class="btn btn-primary btn-sm" type="button" data-signin>Use demo account</button></li>`;
    else if (!list.length) $('#vList').innerHTML = `<li class="v-empty"><p>${vTab === 'up' ? 'No upcoming visits. Treat yourself?' : 'No past visits yet.'}</p><button class="btn btn-primary btn-sm" type="button" data-go="book">Book a visit</button></li>`;
    else $('#vList').innerHTML = list.map((v) => visitItem(v, vTab === 'past')).join('');
    if (!selVisit || !S.visits.some((v) => v.id === selVisit)) selVisit = (list[0] || up[0] || {}).id || null;
    const sv = S.user && S.visits.find((v) => v.id === selVisit);
    if (calM === null) { const k = sv ? sv.day : dayKey(0); calM = k.slice(0, 7); }
    renderCal(sv);
    renderDetail(sv);
  }
  function renderCal(sv) {
    const [y, m] = calM.split('-').map(Number);
    const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
    const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
    $('#calTitle').textContent = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-GB', { timeZone: 'UTC', month: 'long', year: 'numeric' });
    let h = '';
    ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach((d) => { h += `<span class="dow" aria-hidden="true">${d.slice(0, 2)}</span>`; });
    for (let i = 0; i < first; i++) h += '<span aria-hidden="true"></span>';
    const vs = S.user ? S.visits.filter((v) => v.status !== 'cx') : [];
    for (let d = 1; d <= n; d++) {
      const k = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const on = vs.filter((v) => v.day === k);
      const cls = [dayOff(k) === 0 ? 'today' : '', on.length ? 'has' : '', on.length && dayOff(k) < 0 ? 'pastv' : ''].join(' ');
      const pressed = selDay ? selDay === k : sv && sv.day === k;
      h += `<button type="button" class="${cls}" data-cday="${k}" aria-pressed="${!!pressed}" aria-label="${longDay(k)}${on.length ? `, ${on.length} visit${on.length > 1 ? 's' : ''}` : ''}">${d}</button>`;
    }
    $('#cal').innerHTML = h;
  }
  function renderDetail(sv) {
    const el = $('#vDetail');
    if (selDay && !(sv && sv.day === selDay)) {
      const o = dayOff(selDay);
      const can = o >= 0 && o < 14;
      el.innerHTML = `<h2>${longDay(selDay)}</h2><p class="muted">No visits on this day.</p>${can ? `<button class="btn btn-primary btn-sm" type="button" data-bookday="${selDay}">Book this day</button>` : '<p class="tiny muted">Bookings open two weeks ahead.</p>'}`;
      return;
    }
    if (!sv) { el.innerHTML = `<h2>Visit details</h2><p class="muted">Pick a visit or a day on the calendar.</p>`; return; }
    const t = totals(sv.svcs, sv.addons || [], sv.offer);
    el.innerHTML = `<h2>${esc(svcNames(sv))}</h2><p class="muted">${longDay(sv.day)}, ${fmtTime(sv.time)} to ${fmtTime(sv.time + sv.dur)}</p>
      <div class="with"><span class="av">${avOf(sv.sty)}</span><p>With <b>${nameOf(sv.sty)}</b><br><span class="muted">${sv.sty === 'team' ? 'Specialists paired for your visit' : STY[sv.sty].role}</span></p></div>
      <div class="vd-lines">${sv.svcs.map((id) => `<p><span>${SVC[id].name}</span><b>${fmt(SVC[id].price)}</b></p>`).join('')}${(sv.addons || []).map((id) => `<p><span>${ADD[id].name}</span><b>${ADD[id].price ? fmt(ADD[id].price) : 'Free'}</b></p>`).join('')}${t.disc ? `<p><span>Offer</span><b>−${fmt(t.disc)}</b></p>` : ''}<p><span><b>Total</b></span><b>${fmt(t.total)}</b></p></div>
      ${sv.note ? `<p class="muted sm">Your note: “${esc(sv.note)}”</p>` : ''}
      <p class="tiny muted">Lulu Salon &amp; Spa, Shatti Al Qurum, Muscat (fictional address for this demo).</p>`;
  }
  $('.screen[data-screen="visits"]').addEventListener('click', (e) => {
    const t = e.target;
    const tb = t.closest('[role="tab"]'); if (tb) { vTab = tb.id === 'vt-up' ? 'up' : 'past'; selVisit = null; selDay = null; calM = null; renderVisits(); $(`#${tb.id}`).focus(); return; }
    const s = t.closest('[data-sel]'); if (s) { selVisit = s.dataset.sel; selDay = null; const v = S.visits.find((x) => x.id === selVisit); calM = v.day.slice(0, 7); renderVisits(); const b = $(`[data-sel="${selVisit}"]`); if (b) b.focus({ preventScroll: true }); if (window.innerWidth < 900) $('#vDetail').scrollIntoView({ behavior: reduceQ.matches ? 'auto' : 'smooth', block: 'center' }); return; }
    const cd = t.closest('[data-cday]'); if (cd) { const k = cd.dataset.cday; const v = S.user && S.visits.filter((x) => x.status !== 'cx').find((x) => x.day === k); selDay = k; if (v) { selVisit = v.id; selDay = null; vTab = isUp(v) ? 'up' : 'past'; } renderVisits(); const b = $(`[data-cday="${k}"]`); if (b) b.focus(); return; }
    const bd = t.closest('[data-bookday]'); if (bd) { draft.day = bd.dataset.bookday; draft.time = null; draft.step = draft.svcs.length ? 3 : 1; go('book'); if (!draft.svcs.length) toast(`${relDay(draft.day)} is set. Pick a treatment first.`); return; }
    const rt = t.closest('[data-rate]'); if (rt) { const [id, n] = rt.dataset.rate.split(':'); const v = S.visits.find((x) => x.id === id); v.rating = +n; save(); renderVisits(); $(`[data-rate="${id}:${n}"]`).focus(); toast(`Thanks! ${n} star${n > 1 ? 's' : ''} for ${nameOf(v.sty)}. A live app would share it with the salon.`); return; }
  });
  $('.seg').addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); vTab = vTab === 'up' ? 'past' : 'up'; selVisit = null; calM = null; renderVisits(); $(vTab === 'up' ? '#vt-up' : '#vt-past').focus(); } });
  $('#calPrev').addEventListener('click', () => { const [y, m] = calM.split('-').map(Number); const d = new Date(Date.UTC(y, m - 2, 1)); calM = d.toISOString().slice(0, 7); renderCal(S.user && S.visits.find((v) => v.id === selVisit)); });
  $('#calNext').addEventListener('click', () => { const [y, m] = calM.split('-').map(Number); const d = new Date(Date.UTC(y, m, 1)); calM = d.toISOString().slice(0, 7); renderCal(S.user && S.visits.find((v) => v.id === selVisit)); });

  function rebook(id) {
    const v = S.visits.find((x) => x.id === id);
    draft.svcs = [...v.svcs]; draft.addons = [...new Set(['a-karak', ...(v.addons || [])])]; draft.sty = v.sty === 'team' ? 'any' : v.sty; draft.day = null; draft.time = null; draft.offer = null; draft.step = 3;
    go('book');
    toast(`Same as last time with ${nameOf(v.sty)}. Just pick a time.`);
  }

  /* reschedule */
  const rsD = $('#sh-resched');
  let rs = null;
  function openResched(id, opener) {
    const v = S.visits.find((x) => x.id === id);
    if (!v) return;
    rs = { id, day: v.day, time: null };
    $('#rsNow').textContent = `Now: ${longDay(v.day)}, ${fmtTime(v.time)} with ${nameOf(v.sty)}. Pick a new time with the same stylist.`;
    renderRs();
    openSheet(rsD, opener);
  }
  function renderRs() {
    const v = S.visits.find((x) => x.id === rs.id);
    const sids = v.sty === 'team' ? STYLISTS.map((s) => s.id) : [v.sty];
    $('#rsStrip').innerHTML = stripHTML(rs.day, v.dur, sids, v.id);
    $('#rsSlots').innerHTML = slotsHTML(rs.day, v.dur, sids, rs.time, v.id);
    const b = $('#rsGo');
    b.disabled = rs.time === null;
    b.textContent = rs.time === null ? 'Pick a new time' : `Move to ${relDay(rs.day)}, ${fmtTime(rs.time)}`;
  }
  rsD.addEventListener('click', (e) => {
    const d = e.target.closest('[data-day]'); if (d) { rs.day = d.dataset.day; rs.time = null; renderRs(); $(`#rsStrip [data-day="${rs.day}"]`).focus(); return; }
    const s = e.target.closest('.slot'); if (s && !s.disabled) { rs.time = +s.dataset.t; renderRs(); $(`#rsSlots [data-t="${rs.time}"]`).focus(); }
  });
  $('#rsGo').addEventListener('click', () => {
    const v = S.visits.find((x) => x.id === rs.id);
    const old = { day: v.day, time: v.time };
    v.day = rs.day; v.time = rs.time; save();
    closeSheet(rsD); renderAll();
    toast(`Moved to ${relDay(v.day)}, ${fmtTime(v.time)}. Demo: nothing is sent.`, { action: 'Undo', onAction: () => { v.day = old.day; v.time = old.time; save(); renderAll(); toast('Moved back.'); } });
  });

  /* cancel */
  const cxD = $('#sh-cancel');
  let cxId = null;
  function openCancel(id, opener) {
    const v = S.visits.find((x) => x.id === id);
    cxId = id;
    $('#cxTxt').innerHTML = `<b>${esc(svcNames(v))}</b> on ${longDay(v.day)} at ${fmtTime(v.time)} with ${nameOf(v.sty)}.`;
    openSheet(cxD, opener);
  }
  $('#cxGo').addEventListener('click', () => {
    const v = S.visits.find((x) => x.id === cxId);
    v.status = 'cx'; save();
    cxD._opener = null;
    closeSheet(cxD); renderAll();
    const h = $('#scrTitle'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
    toast('Visit cancelled. The slot is free for someone else.', { action: 'Undo', onAction: () => { v.status = 'up'; save(); renderAll(); toast('Restored. See you then!'); } });
  });

  /* notifications */
  $('#bellBtn').addEventListener('click', (e) => {
    const nx = upcoming()[0];
    const items = [];
    if (nx) items.push(['clock', `Reminder: ${svcNames(nx)}`, `${relDay(nx.day)} at ${fmtTime(nx.time)} with ${nameOf(nx.sty)}`]);
    items.push(['gift', 'Mani-pedi duo is 20% off this week', 'Sample offer · tap Home to book it']);
    items.push(['spark', 'New in the studio: Pearl shimmer finish', 'Try it on your nails in Try a look']);
    $('#nfList').innerHTML = items.map(([i, t, s]) => `<li><span class="nf-ic">${ic(i)}</span><span><b>${esc(t)}</b><small>${esc(s)}</small></span></li>`).join('');
    $('#bellDot').hidden = true;
    $('#bellBtn').setAttribute('aria-label', 'Notifications');
    openSheet($('#sh-notifs'), e.currentTarget);
  });
  $('#gaSend').addEventListener('click', () => toast('A live site would text you a link to download the Lulu app. Demo: nothing is sent.'));

  /* ---------- PROFILE ---------- */
  function renderProfile() {
    const ac = $('#acct');
    if (S.user) {
      ac.className = 'card acct';
      ac.innerHTML = `<span class="av">${avatar(ME_AV)}</span><span class="acct-t"><b>${esc(S.user.name)}</b><small>Demo account · sample data</small><small>Member since 2024 · ${S.visits.filter((v) => v.status === 'done').length} past visits</small></span><button class="btn btn-soft btn-sm" type="button" id="signOut">Sign out</button>`;
    } else {
      ac.className = 'card acct guest';
      ac.innerHTML = `<h2>You're browsing as a guest</h2><p class="muted">Use the demo account to see visits, pearls and saved looks. One tap, no password, sample data only.</p><button class="btn btn-primary" type="button" data-signin>${ic('user')}Use demo account</button>`;
    }
    const lo = $('#loyal');
    const n = S.user ? S.pearls : 0;
    lo.innerHTML = `<h2 id="loyH">Lulu pearls</h2><p class="sub">${S.user ? 'A pearl for every visit. Ten pearls and your next brow shape and tint is on us.' : 'Join with the demo account to start collecting pearls.'}</p>
      <div class="lp-grid" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="pearl${i < n ? ' on' : ''}" data-p="${i}"></i>`).join('')}</div>
      <div class="lp-meter" role="progressbar" aria-label="Pearls collected" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${n}"><i style="width:${n * 10}%"></i></div>
      <div class="lp-foot"><p>${n} of 10 pearls</p>${S.user ? '<button class="btn btn-primary btn-sm" type="button" id="checkIn">Check in (demo)</button>' : '<button class="btn btn-primary btn-sm" type="button" data-signin>Join</button>'}</div>
      ${S.rewards ? `<p class="reward">${ic('gift')}${S.rewards} free brow shape &amp; tint ready</p>` : ''}`;
    $$('[data-pref]').forEach((i) => { i.checked = !!S.prefs[i.dataset.pref]; });
    $('#favSty').innerHTML = STYLISTS.map((s) => `<option value="${s.id}"${S.prefs.fav === s.id ? ' selected' : ''}>${s.name} · ${s.role}</option>`).join('');
    renderGift();
    renderLooks();
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('#signOut')) { signOut(); $('#scrTitle').setAttribute('tabindex', '-1'); $('#scrTitle').focus(); return; }
    if (e.target.closest('#checkIn')) {
      S.pearls++;
      let msg = `Checked in. Pearl ${S.pearls} of 10 added.`;
      if (S.pearls >= 10) { S.pearls = 0; S.rewards++; msg = 'Ten pearls! Your free brow shape and tint is ready. Card reset to zero.'; }
      save(); renderProfile(); renderHome();
      const p = $(`#loyal .pearl[data-p="${Math.max(0, S.pearls - 1)}"]`); if (p && S.pearls) p.classList.add('pop');
      $('#checkIn').focus();
      toast(msg + ' Demo only.');
    }
  });
  $$('[data-pref]').forEach((i) => i.addEventListener('change', () => { S.prefs[i.dataset.pref] = i.checked; save(); toast('Preference saved on this device.'); }));
  $('#favSty').addEventListener('change', (e) => { S.prefs.fav = e.target.value; save(); toast(`${STY[e.target.value].name} is your favourite. A live app would suggest her first.`); });
  $('#resetDemo').addEventListener('click', () => {
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    S = fresh(); resetDraft(); applyLook(); buildControls(); renderAll(); renderProfile();
    toast('Demo data reset to the sample account.');
  });

  /* gift card */
  const DESIGNS = [['pearl', 'Pearl', '#f2e9ee'], ['lilac', 'Lilac bloom', '#c9b5f5'], ['peach', 'Peach clay', '#ffbe9b'], ['mint', 'Mint', '#a9e3cc']];
  const AMTS = [10, 20, 30, 50, 75];
  let giftBuilt = false;
  function renderGift() {
    const g = S.gift;
    if (!giftBuilt) {
      $('#gcDesigns').innerHTML = DESIGNS.map(([id, n, c]) => `<label class="sw"><input type="radio" name="gcd" value="${id}"${g.design === id ? ' checked' : ''}><span style="--c:${c}"></span><span class="sr">${n}</span></label>`).join('');
      $('#gcAmts').innerHTML = AMTS.map((a) => `<label class="pill"><input type="radio" name="gca" value="${a}"${g.amt === a ? ' checked' : ''}><span>OMR ${a}</span></label>`).join('');
      $('#gcToIn').value = g.to; $('#gcFromIn').value = g.from; $('#gcMsgIn').value = g.msg;
      giftBuilt = true;
    }
    const card = $('#gcard');
    card.dataset.design = g.design;
    $('#gcAmt').textContent = `OMR ${g.amt}`;
    $('#gcTo').textContent = g.to ? `For ${g.to}` : 'For someone lovely';
    $('#gcMsg').textContent = g.msg || ' ';
    $('#gcFrom').textContent = g.from ? `From ${g.from}` : '';
    $('#gcCount').textContent = `${g.msg.length}/90`;
  }
  $('#gcForm').addEventListener('input', (e) => {
    const t = e.target, g = S.gift;
    if (t.name === 'gcd') { g.design = t.value; boing($('#gcard')); }
    if (t.name === 'gca') { g.amt = +t.value; boing($('#gcAmt')); }
    if (t.id === 'gcToIn') { g.to = t.value.trim(); if (g.to) $('#gcErr').textContent = ''; }
    if (t.id === 'gcFromIn') g.from = t.value.trim();
    if (t.id === 'gcMsgIn') g.msg = t.value;
    save(); renderGift();
  });
  $('#gcForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const g = S.gift;
    if (!g.to) { $('#gcErr').textContent = 'Add who the gift card is for.'; $('#gcToIn').setAttribute('aria-invalid', 'true'); $('#gcToIn').focus(); return; }
    $('#gcToIn').removeAttribute('aria-invalid');
    const code = 'LULU-' + (hash(g.to + g.amt + Date.now()) % 9000 + 1000) + '-' + 'PRLS'.split('').sort(() => 0.5 - Math.random()).join('');
    $('#gsBody').innerHTML = `<div class="done-art">${ic('gift')}</div><p class="done-h">OMR ${g.amt} for ${esc(g.to)}</p><p class="done-sub">“${esc(g.msg)}”${g.from ? `<br>From ${esc(g.from)}` : ''}</p>
      <p class="gs-code" aria-label="Sample gift code">${code}</p>
      <div class="live-box"><b>On a live app</b>Lulu would take payment on its secure payment page, then send this card to ${esc(g.to)} by text or email with a code to use at the salon.<span class="demo">Demo: nothing is sent and no payment is taken.</span></div>
      <div class="cf-acts"><button class="btn btn-primary btn-block" type="button" data-close>Done</button></div>`;
    openSheet($('#sh-gift'), e.submitter || document.activeElement);
  });
  // tilt the gift card toward the pointer
  (() => {
    const wrap = $('.gc-wrap'), card = $('#gcard');
    let raf = 0;
    wrap.addEventListener('pointermove', (e) => {
      if (reduceQ.matches || e.pointerType !== 'mouse') return;
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { card.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`; });
    }, { passive: true });
    wrap.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); card.style.transform = ''; });
  })();

  /* ---------- TRY A LOOK ---------- */
  const FINGERS = [
    { x: 150, y: 266, len: 168, w: 45, r: -9 },
    { x: 198, y: 256, len: 190, w: 47, r: -2 },
    { x: 246, y: 264, len: 174, w: 45, r: 5 },
    { x: 290, y: 286, len: 134, w: 39, r: 13 },
    { x: 128, y: 342, len: 118, w: 50, r: -52 },
  ];
  function handSVG() {
    let fingers = '', nails = '', clips = '';
    FINGERS.forEach((f, i) => {
      fingers += `<g transform="translate(${f.x} ${f.y}) rotate(${f.r})"><rect x="${-f.w / 2}" y="${-f.len}" width="${f.w}" height="${f.len + 40}" rx="${f.w / 2}" style="fill:url(#h-skin)"/><rect x="${-f.w / 2 + 7}" y="${-f.len + 12}" width="${f.w * 0.22}" height="${f.len * 0.55}" rx="${f.w * 0.11}" fill="#fff" opacity=".22"/><path d="M${-f.w * 0.22},${-f.len * 0.42} q${f.w * 0.22},5 ${f.w * 0.44},0" fill="none" style="stroke:var(--skin-d)" stroke-width="2.2" stroke-linecap="round" opacity=".55"/></g>`;
      const nw = f.w * 0.64;
      clips += `<clipPath id="h-nc${i}"><path class="nc" d=""/></clipPath>`;
      nails += `<g transform="translate(${f.x} ${f.y}) rotate(${f.r}) translate(0 ${-f.len + f.w * 0.98}) scale(${nw})"><g class="nail-pop" data-i="${i}">
        <path class="nb" d="" style="fill:var(--nail)" stroke="rgba(60,20,40,.16)" stroke-width=".04"/>
        <rect class="french" x="-1" y="-3" width="2" height="1" clip-path="url(#h-nc${i})" fill="#fffaf6"/>
        <path class="sheen" d="" style="fill:url(#h-sheen)" opacity=".7"/>
        <path class="gloss" d="" fill="none" stroke="#fff" stroke-width=".1" stroke-linecap="round" opacity=".75"/>
        <circle class="gloss" cx=".18" cy="-.3" r=".06" fill="#fff" opacity=".6"/>
        ${i === 2 ? '<g class="gem"><circle cx="0" cy="-.46" r=".22" fill="url(#h-pearl)" stroke="rgba(80,50,90,.2)" stroke-width=".03"/><circle cx="-.07" cy="-.53" r=".06" fill="#fff"/></g>' : ''}
      </g></g>`;
    });
    return `<svg viewBox="0 0 400 470" role="img" aria-labelledby="handT"><title id="handT">Hand with painted nails</title><defs>
      <linearGradient id="h-skin" x1="0" x2="1"><stop offset="0" style="stop-color:var(--skin-l)"/><stop offset=".55" style="stop-color:var(--skin)"/><stop offset="1" style="stop-color:var(--skin-d)"/></linearGradient>
      <radialGradient id="h-palm" cx=".42" cy=".38" r=".7"><stop offset="0" style="stop-color:var(--skin-l)"/><stop offset=".6" style="stop-color:var(--skin)"/><stop offset="1" style="stop-color:var(--skin-d)"/></radialGradient>
      <radialGradient id="h-pearl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#fbf4f1"/><stop offset=".75" stop-color="#e8d8e4"/><stop offset="1" stop-color="#c9b2cf"/></radialGradient>
      <linearGradient id="h-sheen" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="#ffe1f1" stop-opacity=".75"/><stop offset=".55" stop-color="#d6ecff" stop-opacity=".8"/><stop offset=".75" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#e7dcff" stop-opacity=".4"/></linearGradient>
      <radialGradient id="h-disc" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fffaf7"/><stop offset=".7" stop-color="#efe5fb"/><stop offset="1" stop-color="#dccdf6"/></radialGradient>
      <linearGradient id="h-sleeve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c8fb"/><stop offset="1" stop-color="#a98be9"/></linearGradient>
      <filter id="h-blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
      ${clips}</defs>
      <circle cx="205" cy="250" r="176" fill="url(#h-disc)"/><circle cx="150" cy="150" r="70" fill="#fff" opacity=".35"/>
      <ellipse cx="215" cy="452" rx="120" ry="16" fill="#5b3a8a" opacity=".16" filter="url(#h-blur)"/>
      ${fingers}
      <path d="M116,296 C114,260 132,240 162,238 L292,252 C320,256 334,280 330,314 C326,352 312,384 286,402 L184,404 C150,390 118,350 116,296Z" style="fill:url(#h-palm)"/>
      <g fill="#fff" opacity=".16"><ellipse cx="152" cy="262" rx="15" ry="8"/><ellipse cx="200" cy="254" rx="16" ry="8"/><ellipse cx="246" cy="262" rx="15" ry="8"/><ellipse cx="287" cy="280" rx="12" ry="7"/></g>
      <path d="M188,386 L184,470 L284,470 L280,386Z" style="fill:var(--skin)"/>
      <path d="M162,436 C200,426 262,426 300,436 L308,470 L156,470Z" fill="url(#h-sleeve)"/><path d="M166,440 C204,431 260,431 296,440" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/>
      ${nails}</svg>`;
  }
  function faceSVG() {
    return `<svg viewBox="0 0 400 470" role="img" aria-labelledby="faceT"><title id="faceT">Face with hair, brows and lips</title><defs>
      <radialGradient id="f-disc" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff8f3"/><stop offset=".7" stop-color="#ffe5d6"/><stop offset="1" stop-color="#f8cdb8"/></radialGradient>
      <radialGradient id="f-face" cx=".42" cy=".36" r=".72"><stop offset="0" style="stop-color:var(--skin-l)"/><stop offset=".62" style="stop-color:var(--skin)"/><stop offset="1" style="stop-color:var(--skin-d)"/></radialGradient>
      <linearGradient id="f-hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--hair-l)"/><stop offset=".5" style="stop-color:var(--hair)"/><stop offset="1" style="stop-color:var(--hair-d)"/></linearGradient>
      <linearGradient id="f-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4d8fd"/><stop offset="1" stop-color="#a98be9"/></linearGradient>
      <radialGradient id="f-pearl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#fbf4f1"/><stop offset=".75" stop-color="#e8d8e4"/><stop offset="1" stop-color="#c9b2cf"/></radialGradient>
      <filter id="f-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>
    <circle cx="200" cy="236" r="178" fill="url(#f-disc)"/><circle cx="140" cy="130" r="64" fill="#fff" opacity=".35"/>
    <g class="hair-l" style="fill:url(#f-hair)">
      <path data-hs="waves" d="M200,92 C128,90 92,138 93,206 C94,252 82,282 79,320 C76,356 88,384 78,414 C98,432 128,430 148,418 C142,392 152,370 162,350 L238,350 C248,370 258,392 252,418 C272,430 302,432 322,414 C312,384 324,356 321,320 C318,282 306,252 307,206 C308,138 272,94 200,92Z"/>
      <path data-hs="bob" d="M200,96 C134,94 100,140 100,206 C100,250 96,284 104,318 C124,332 150,330 166,320 L234,320 C250,330 276,332 296,318 C304,284 300,250 300,206 C300,140 266,98 200,96Z"/>
      <g data-hs="bun"><circle class="h" cx="200" cy="86" r="42"/><path d="M200,100 C146,100 114,144 116,204 L284,204 C286,144 254,100 200,100Z"/></g>
    </g>
    <path d="M172,288 L172,344 L200,392 L228,344 L228,288Z" style="fill:var(--skin)"/>
    <ellipse cx="200" cy="300" rx="32" ry="12" style="fill:var(--skin-d)" opacity=".6"/>
    <path d="M56,470 C62,404 104,368 170,344 L200,392 L230,344 C296,368 338,404 344,470Z" fill="url(#f-robe)"/>
    <path d="M170,344 L200,392 L230,344" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" opacity=".6"/>
    <ellipse cx="124" cy="222" rx="11" ry="17" style="fill:var(--skin)"/><ellipse cx="276" cy="222" rx="11" ry="17" style="fill:var(--skin)"/>
    <path d="M200,114 C152,114 124,152 124,208 C124,264 160,312 200,312 C240,312 276,264 276,208 C276,152 248,114 200,114Z" style="fill:url(#f-face)"/>
    <ellipse cx="176" cy="168" rx="34" ry="20" fill="#fff" opacity=".22" filter="url(#f-blur)"/>
    <ellipse cx="160" cy="252" rx="20" ry="11" fill="#ff7f98" opacity=".3" filter="url(#f-blur)"/><ellipse cx="240" cy="252" rx="20" ry="11" fill="#ff7f98" opacity=".3" filter="url(#f-blur)"/>
    <g fill="none" stroke="#3a2430" stroke-width="3" stroke-linecap="round"><path d="M154,214 Q170,226 186,214"/><path d="M214,214 Q230,226 246,214"/><path d="M158,218 l-5,5 M164,222 l-3,6 M171,223 l-1,7 M178,222 l1,6 M242,218 l5,5 M236,222 l3,6 M229,223 l1,7 M222,222 l-1,6" stroke-width="2"/></g>
    <g class="brow" style="stroke:var(--brow)" fill="none" stroke-linecap="round">
      <g data-b="natural" stroke-width="6.5"><path d="M150,193 Q168,182 189,190"/><path d="M211,190 Q232,182 250,193"/></g>
      <g data-b="lifted" stroke-width="6.5"><path d="M150,196 Q172,174 191,185"/><path d="M209,185 Q228,174 250,196"/></g>
      <g data-b="bold" stroke-width="10"><path d="M150,194 Q168,181 189,189"/><path d="M211,189 Q232,181 250,194"/></g>
    </g>
    <path d="M201,224 Q195,244 205,248" fill="none" style="stroke:var(--skin-d)" stroke-width="3" stroke-linecap="round"/>
    <g class="lips" style="fill:var(--lip)"><path d="M176,268 C184,262 192,258 200,263 C208,258 216,262 224,268 C214,273 186,273 176,268Z"/><path d="M176,268 C186,273 214,273 224,268 C220,284 208,291 200,291 C192,291 180,284 176,268Z"/></g>
    <path d="M178,268 C188,272 212,272 222,268" fill="none" stroke="#4a1a2a" stroke-width="1.6" opacity=".35"/>
    <ellipse cx="207" cy="279" rx="8" ry="3.2" fill="#fff" opacity=".42"/>
    <g class="hair-l" style="fill:url(#f-hair)">
      <g data-hs="waves"><path d="M124,214 C116,150 150,108 206,106 C262,106 290,150 278,222 C270,186 258,166 236,152 C214,176 168,190 124,214Z"/><path d="M126,196 C114,246 120,296 102,338 C126,320 140,272 138,214Z"/><path d="M274,200 C286,248 282,300 298,340 C276,322 262,276 262,214Z"/><path d="M150,150 C170,128 210,120 246,136" fill="none" stroke="#fff" stroke-width="4" opacity=".22" stroke-linecap="round"/></g>
      <g data-hs="bob"><path d="M200,108 C150,108 122,146 120,206 C118,250 116,290 108,318 C132,304 140,262 144,222 C150,170 172,130 200,112Z"/><path d="M200,108 C250,108 278,146 280,206 C282,250 284,290 292,318 C268,304 260,262 256,222 C250,170 228,130 200,112Z"/><path d="M146,170 C158,140 178,124 196,118 M254,170 C242,140 222,124 204,118" fill="none" stroke="#fff" stroke-width="4" opacity=".22" stroke-linecap="round"/></g>
      <g data-hs="bun"><path d="M122,206 C118,142 156,104 200,104 C244,104 282,142 278,206 C266,166 236,146 200,146 C164,146 134,166 122,206Z"/><path d="M150,138 C168,122 190,116 214,118 M178,70 C190,60 214,60 226,72" fill="none" stroke="#fff" stroke-width="4" opacity=".22" stroke-linecap="round"/><g fill="url(#f-pearl)" stroke="rgba(80,50,90,.18)"><circle cx="164" cy="124" r="6"/><circle cx="182" cy="113" r="6"/><circle cx="200" cy="110" r="6.5"/><circle cx="218" cy="113" r="6"/><circle cx="236" cy="124" r="6"/></g></g>
    </g>
    <g id="earG"><path d="M124,236 v10 M276,236 v10" stroke="#d9c6d6" stroke-width="2.5"/><circle cx="124" cy="254" r="8.5" fill="url(#f-pearl)" stroke="rgba(80,50,90,.2)"/><circle cx="276" cy="254" r="8.5" fill="url(#f-pearl)" stroke="rgba(80,50,90,.2)"/><circle cx="121" cy="251" r="2.4" fill="#fff"/><circle cx="273" cy="251" r="2.4" fill="#fff"/></g>
    </svg>`;
  }
  $('#artHand').insertAdjacentHTML('afterbegin', handSVG());
  $('#artFace').insertAdjacentHTML('afterbegin', faceSVG());
  const stage = $('#stage');

  function applyLook(L = S.look, opts = {}) {
    const skin = SKINS[L.skin][1];
    stage.style.setProperty('--skin', skin);
    stage.style.setProperty('--skin-l', mix(skin, '#ffffff', 0.28));
    stage.style.setProperty('--skin-d', mix(skin, '#4a2016', 0.3));
    const nail = L.nail === 'bare' ? mix(skin, '#f4b9b4', 0.45) : byId(NAILS, L.nail)[2];
    stage.style.setProperty('--nail', nail);
    const hair = byId(HAIRS, L.hair)[2];
    stage.style.setProperty('--hair', hair);
    stage.style.setProperty('--hair-l', mix(hair, '#ffffff', 0.3));
    stage.style.setProperty('--hair-d', mix(hair, '#000000', 0.35));
    const pastel = ['rosegold', 'lilac', 'honey'].includes(L.hair);
    stage.style.setProperty('--brow', pastel ? mix(hair, '#3a2420', 0.6) : mix(hair, '#000000', 0.15));
    stage.style.setProperty('--lip', byId(LIPS, L.lip)[2]);
    const sh = byId(SHAPES, L.shape);
    const len = sh[2];
    const d = NAIL_PATH[sh[0]];
    $$('#artHand .nb, #artHand .nc, #artHand .sheen').forEach((p) => p.setAttribute('d', d));
    $$('#artHand path.gloss').forEach((p) => p.setAttribute('d', `M-.26,-.16 Q-.33,${(-len * 0.45).toFixed(2)} -.16,${(-len * 0.78).toFixed(2)}`));
    const tip = len > 1.5 ? 0.5 : 0.32;
    $$('#artHand .french').forEach((r) => { r.setAttribute('y', (-len - 0.2).toFixed(2)); r.setAttribute('height', (tip + 0.2).toFixed(2)); });
    const fin = L.finish;
    $$('#artHand .gloss').forEach((g) => { g.style.display = fin === 'matte' ? 'none' : ''; });
    $$('#artHand .sheen').forEach((g) => { g.style.display = fin === 'pearl' ? '' : 'none'; });
    $$('#artHand .french').forEach((g) => { g.style.display = fin === 'french' ? '' : 'none'; });
    $$('#artHand .gem').forEach((g) => { g.style.display = L.accent ? '' : 'none'; });
    $$('#artFace [data-hs]').forEach((g) => { g.style.display = g.dataset.hs === L.style ? '' : 'none'; });
    $$('#artFace [data-b]').forEach((g) => { g.style.display = g.dataset.b === L.brow ? '' : 'none'; });
    $('#earG').style.display = L.ear === false ? 'none' : '';
    if (opts.pop && !reduceQ.matches) {
      $$('#artHand .nail-pop').forEach((g, i) => { g.classList.remove('pop-anim'); void g.getBoundingClientRect(); g.style.animationDelay = `${i * 45}ms`; g.classList.add('pop-anim'); });
    }
    if (!opts.temp) describe();
  }
  function lookText(L) {
    const n = byId(NAILS, L.nail)[1], sh = byId(SHAPES, L.shape)[1].toLowerCase(), fi = byId(FINISHES, L.finish)[1].toLowerCase();
    return `${sh[0].toUpperCase() + sh.slice(1)} nails in ${n}, ${fi}${L.accent ? ', pearl accent' : ''}. ${byId(HAIRS, L.hair)[1]} ${byId(STYLES, L.style)[1].toLowerCase()}, ${byId(LIPS, L.lip)[1].toLowerCase()} lips, ${byId(BROWS, L.brow)[1].toLowerCase()} brows.`;
  }
  const sameLook = (a, b) => ['skin', 'nail', 'shape', 'finish', 'accent', 'hair', 'style', 'lip', 'brow'].every((k) => a[k] === b[k]);
  function describe() {
    $('#lookDesc').textContent = lookText(S.look);
    const m = S.looks.find((l) => sameLook(l.look, S.look));
    $('#lookTitle').textContent = m ? m.name : 'Your look';
  }
  function radios(el, name, items, cur, kind) {
    el.innerHTML = items.map((it) => {
      const [id, label, c] = it;
      if (kind === 'sw') return `<label class="sw"><input type="radio" name="${name}" value="${id}"${cur === id ? ' checked' : ''}><span style="--c:${c}"></span><span class="sr">${label}</span></label>`;
      return `<label class="pill"><input type="radio" name="${name}" value="${id}"${cur === id ? ' checked' : ''}><span>${kind === 'shape' ? SHAPE_ICON(id) : ''}${label}</span></label>`;
    }).join('');
  }
  function buildControls() {
    const L = S.look;
    radios($('#nailColors'), 'nail', NAILS, L.nail, 'sw');
    radios($('#nailShapes'), 'shape', SHAPES, L.shape, 'shape');
    radios($('#nailFinish'), 'finish', FINISHES, L.finish);
    radios($('#hairColors'), 'hair', HAIRS, L.hair, 'sw');
    radios($('#hairStyles'), 'style', STYLES, L.style);
    radios($('#lipColors'), 'lip', LIPS, L.lip, 'sw');
    radios($('#browStyles'), 'brow', BROWS, L.brow);
    radios($('#skinTones'), 'skin', SKINS.map((s, i) => [String(i), s[0], s[1]]), String(L.skin), 'sw');
    $('#nailAccent').checked = !!L.accent;
    $('#earrings').checked = L.ear !== false;
    names();
  }
  function names() {
    $('#nailCName').textContent = byId(NAILS, S.look.nail)[1];
    $('#hairCName').textContent = byId(HAIRS, S.look.hair)[1];
    $('#lipName').textContent = byId(LIPS, S.look.lip)[1];
  }
  const ctlView = { nails: 'hand', hair: 'face', face: 'face' };
  function setView(v) { $('#stageArt').dataset.view = v; }
  $('.controls').addEventListener('change', (e) => {
    const t = e.target, L = S.look;
    if (t.name === 'skin') L.skin = +t.value;
    else if (['nail', 'shape', 'finish', 'hair', 'style', 'lip', 'brow'].includes(t.name)) L[t.name] = t.value;
    else if (t.id === 'nailAccent') L.accent = t.checked;
    else if (t.id === 'earrings') L.ear = t.checked;
    else return;
    const handPart = ['nail', 'shape', 'finish'].includes(t.name) || t.id === 'nailAccent';
    if (handPart) setView('hand');
    else if (t.name !== 'skin') setView('face');
    applyLook(L, { pop: handPart });
    if (!handPart && t.name !== 'skin' && !reduceQ.matches) boing($('#artFace svg'));
    names(); save();
  });
  // tabs (Nails / Hair / Lips & brows)
  const ctabs = $$('.ctl-tabs [role="tab"]');
  function selCtl(btn, focus) {
    ctabs.forEach((b) => { const on = b === btn; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; $('#' + b.getAttribute('aria-controls')).hidden = !on; });
    setView(ctlView[btn.id.slice(3)]);
    if (focus) btn.focus();
  }
  ctabs.forEach((b, i) => {
    b.addEventListener('click', () => selCtl(b));
    b.addEventListener('keydown', (e) => {
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % ctabs.length; else if (e.key === 'ArrowLeft') j = (i - 1 + ctabs.length) % ctabs.length; else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = ctabs.length - 1;
      if (j !== null) { e.preventDefault(); selCtl(ctabs[j], true); }
    });
  });
  // hold to compare
  (() => {
    const b = $('#cmpBtn');
    let on = false;
    const start = (e) => { if (on) return; if (e && e.type === 'keydown' && e.key !== ' ' && e.key !== 'Enter') return; if (e && e.type === 'keydown') e.preventDefault(); on = true; b.setAttribute('aria-pressed', 'true'); stage.classList.add('comparing'); applyLook(Object.assign({}, S.look, BEFORE), { temp: true }); $('#lookDesc').textContent = 'Before: natural nails, nude lips, your own hair.'; };
    const end = () => { if (!on) return; on = false; b.setAttribute('aria-pressed', 'false'); stage.classList.remove('comparing'); applyLook(S.look, { pop: true }); };
    b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); start(e); });
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); b.addEventListener('lostpointercapture', end);
    b.addEventListener('keydown', start); b.addEventListener('keyup', end); b.addEventListener('blur', end);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  })();

  /* saved looks */
  function lookSw(L) { return `<span class="look-sw" aria-hidden="true"><i style="background:${byId(NAILS, L.nail)[2]}"></i><i style="background:${byId(HAIRS, L.hair)[2]}"></i><i style="background:${byId(LIPS, L.lip)[2]}"></i></span>`; }
  function lookItem(l, opts) {
    const L = l.look;
    return `<li class="look-item">${lookSw(L)}<span class="look-t"><b>${esc(l.name)}</b><small>${byId(SHAPES, L.shape)[1]} ${byId(NAILS, L.nail)[1].toLowerCase()} · ${byId(HAIRS, L.hair)[1].toLowerCase()} ${byId(STYLES, L.style)[1].toLowerCase()}</small></span>
      <span class="look-btns"><button class="btn btn-soft btn-sm" type="button" data-wear="${l.id}" aria-label="Try on ${esc(l.name)}">Try on</button>
      <button class="btn btn-primary btn-sm" type="button" data-booklook="${l.id}" aria-label="Book ${esc(l.name)}">Book</button>
      ${opts.del ? `<button class="icon-btn" type="button" data-dellook="${l.id}" aria-label="Delete ${esc(l.name)}">${ic('trash')}</button>` : ''}</span></li>`;
  }
  function renderLooks() {
    const empty = '<li class="look-empty">No saved looks yet. Mix one in the studio and tap Save look.</li>';
    const all = S.looks.slice().reverse();
    $('#homeLooks').innerHTML = all.length ? all.slice(0, 3).map((l) => lookItem(l, {})).join('') : empty;
    $('#tryLooks').innerHTML = all.length ? all.map((l) => lookItem(l, { del: true })).join('') : empty;
    $('#profLooks').innerHTML = all.length ? all.map((l) => lookItem(l, { del: true })).join('') : empty;
  }
  document.addEventListener('click', (e) => {
    const w = e.target.closest('[data-wear]');
    if (w) { const l = S.looks.find((x) => x.id === w.dataset.wear); S.look = Object.assign({ ...DEFAULT_LOOK }, l.look); save(); buildControls(); applyLook(S.look, { pop: true }); go('try'); toast(`Wearing “${l.name}”.`); return; }
    const bl = e.target.closest('[data-booklook]');
    if (bl) { const l = S.looks.find((x) => x.id === bl.dataset.booklook); openBookLook(l.look, l.name, bl); return; }
    const dl = e.target.closest('[data-dellook]');
    if (dl) { const i = S.looks.findIndex((x) => x.id === dl.dataset.dellook); const [gone] = S.looks.splice(i, 1); save(); renderLooks(); describe(); toast(`Deleted “${gone.name}”.`, { action: 'Undo', onAction: () => { S.looks.splice(i, 0, gone); save(); renderLooks(); describe(); } }); }
  });
  const svD = $('#sh-save');
  $('#saveLook').addEventListener('click', (e) => {
    $('#svPrev').innerHTML = `${lookSw(S.look)}<p>${esc(lookText(S.look))}</p>`;
    const ideas = ['Eid glam', 'Wedding guest', 'Office soft', 'Weekend brunch', 'Henna night'];
    $('#svIdeas').innerHTML = ideas.map((n) => `<button class="pill" type="button" data-idea="${n}"><span>${n}</span></button>`).join('');
    $('#svName').value = '';
    openSheet(svD, e.currentTarget);
    $('#svName').focus();
  });
  $('#svIdeas').addEventListener('click', (e) => { const b = e.target.closest('[data-idea]'); if (b) { $('#svName').value = b.dataset.idea; $('#svName').focus(); } });
  $('#svForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#svName').value.trim() || 'My look';
    S.looks.push({ id: 'l' + Date.now().toString(36), name, look: { ...S.look } });
    save(); renderLooks(); describe(); closeSheet(svD);
    toast(`Saved “${name}”. Book it any time from Home.`);
  });

  /* book this look */
  const blD = $('#sh-look');
  let bl = null;
  function lookServices(L) {
    const items = [];
    const long = ['almond', 'stiletto', 'coffin'].includes(L.shape);
    items.push({ key: 'nails', svc: long ? 'n-ext' : 'n-gel', addons: L.accent ? ['a-art'] : [], on: true, what: `${byId(SHAPES, L.shape)[1]} ${byId(NAILS, L.nail)[1].toLowerCase()}, ${byId(FINISHES, L.finish)[1].toLowerCase()}${L.accent ? ' + pearl accent' : ''}` });
    if (L.hair !== 'espresso' && L.hair !== 'jet') items.push({ key: 'colour', svc: 'h-colour', addons: [], on: true, what: `${byId(HAIRS, L.hair)[1]} colour` });
    items.push({ key: 'style', svc: L.style === 'bob' ? 'h-cut' : L.style === 'bun' ? 'h-updo' : 'h-blow', addons: [], on: L.style !== 'waves' || L.hair === 'espresso' || L.hair === 'jet', what: byId(STYLES, L.style)[1] });
    if (L.brow !== 'natural') items.push({ key: 'brow', svc: L.brow === 'lifted' ? 'b-lam' : 'b-shape', addons: [], on: true, what: `${byId(BROWS, L.brow)[1]} brows` });
    items.push({ key: 'lip', svc: 'br-makeup', addons: [], on: false, what: `${byId(LIPS, L.lip)[1]} lips` });
    return items;
  }
  function openBookLook(L, name, opener) {
    bl = { L, name, items: lookServices(L) };
    $('#blH').textContent = name ? `Book “${name}”` : 'Book this look';
    renderBl();
    openSheet(blD, opener);
  }
  function blPlan() {
    const on = bl.items.filter((x) => x.on);
    const svcs = [...new Set(on.map((x) => x.svc))];
    const addons = ['a-karak', ...new Set(on.flatMap((x) => x.addons))];
    const team = isTeam(svcs);
    let best = null;
    if (svcs.length) {
      const fav = S.prefs.fav;
      const cands = team ? ['any'] : (canDo(fav, svcs) ? [fav, 'any'] : ['any']);
      for (const c of cands) { const e = earliest(svcs, addons, c); if (e && (!best || e.day < best.day || (e.day === best.day && e.time < best.time))) best = e; }
    }
    return { svcs, addons, best };
  }
  function renderBl() {
    const p = blPlan();
    const t = totals(p.svcs, p.addons);
    let h = `<div class="sv-prev">${lookSw(bl.L)}<p>${esc(lookText(bl.L))}</p></div><p class="muted sm" style="margin-top:12px">We picked the treatments for this look. Tap to add or remove.</p>`;
    h += bl.items.map((x, i) => `<button class="bl-item" type="button" data-bli="${i}" aria-pressed="${x.on}"><span class="svc-ic ic-${SVC[x.svc].cat}">${CAT_ART[SVC[x.svc].cat]}</span><span class="svc-t"><b>${SVC[x.svc].name}</b><small>${esc(x.what)} · ${durTxt(SVC[x.svc].mins)}</small></span><span class="svc-p">${fmt(SVC[x.svc].price)}</span><span class="tick">${ic('check')}</span></button>`).join('');
    if (!p.svcs.length) h += '<p class="none-msg" style="margin-top:14px;padding:14px;border-radius:18px;background:var(--pearl-2)">Pick at least one treatment.</p>';
    else if (!p.best) h += '<p class="muted" style="margin-top:14px">Fully booked for two weeks. Try fewer treatments.</p>';
    else {
      h += `<div class="bl-when"><span class="av" style="width:48px;height:48px;flex:none">${avOf(p.best.sty)}</span><p><b>Earliest: ${longDay(p.best.day)}, ${fmtTime(p.best.time)}</b><br>With ${nameOf(p.best.sty)} · ${durTxt(t.mins)} · ${fmt(t.total)}</p></div>
        <div class="cf-acts"><button class="btn btn-primary btn-lg btn-block" type="button" id="blGo">${ic('spark')}Book for ${relDay(p.best.day)}, ${fmtTime(p.best.time)}</button><button class="btn btn-ghost cf-link" type="button" id="blOther">Choose another time</button></div>
        <p class="tiny muted" style="text-align:center;margin-top:6px">${S.user ? 'Pay at the salon. Free changes up to 6 hours before.' : 'One tap signs you in to the sample demo account. No password.'}</p>`;
    }
    $('#blBody').innerHTML = h;
  }
  blD.addEventListener('click', (e) => {
    const it = e.target.closest('[data-bli]');
    if (it) { const i = +it.dataset.bli; bl.items[i].on = !bl.items[i].on; renderBl(); $(`[data-bli="${i}"]`).focus(); return; }
    if (e.target.closest('#blGo')) {
      const p = blPlan();
      if (!p.best) return;
      if (!S.user) signIn(true);
      const v = makeVisit({ svcs: p.svcs, addons: p.addons, sty: p.best.sty, day: p.best.day, time: p.best.time, note: bl.name ? `Look: ${bl.name}` : 'Look from the studio' });
      lastBooked = v.id;
      $('#blH').textContent = 'All set';
      $('#blBody').innerHTML = successHTML(v, S.prefs.remind).replace('id="cfSee"', 'id="blSee"');
      $('#blSee').focus();
      renderAll();
      return;
    }
    if (e.target.closest('#blSee')) { blD._onClose = () => { selVisit = lastBooked; vTab = 'up'; go('visits'); }; closeSheet(blD); return; }
    if (e.target.closest('#blOther')) {
      const p = blPlan();
      Object.assign(draft, { svcs: p.svcs, addons: p.addons, sty: p.best && p.best.sty !== 'team' && bl.items.length ? (isTeam(p.svcs) ? 'any' : p.best.sty) : 'any', day: p.best ? p.best.day : null, time: null, offer: null, note: bl.name ? `Look: ${bl.name}` : '', step: 3 });
      blD._onClose = () => go('book');
      closeSheet(blD);
    }
  });
  $('#bookLook').addEventListener('click', (e) => { const m = S.looks.find((l) => sameLook(l.look, S.look)); openBookLook({ ...S.look }, m ? m.name : '', e.currentTarget); });

  /* ---------- welcome (phones) ---------- */
  const wl = $('#welcome');
  const clay = $('#clay3d');
  let wlOn = false;
  function showWelcome() {
    wlOn = true;
    wl.hidden = false;
    $('#wlStage').append(clay);
    $('#app').inert = true;
    document.documentElement.classList.add('lock');
    wl.focus({ preventScroll: true });
  }
  function hideWelcome() {
    if (!wlOn) return;
    wlOn = false;
    try { sessionStorage.setItem('lulu-welcomed', '1'); } catch (e) { /* optional */ }
    const done = () => { wl.hidden = true; wl.classList.remove('out'); $('#heroStage').append(clay); $('#app').inert = false; document.documentElement.classList.remove('lock'); };
    if (reduceQ.matches || !phoneQ.matches) done(); else { wl.classList.add('out'); setTimeout(done, 480); }
  }
  $('#wlGo').addEventListener('click', () => { signIn(true); hideWelcome(); setTimeout(() => toast('Signed in to the demo account. No password, sample data only.'), 300); setTimeout(() => { const b = $('.tab[aria-current="page"]'); if (b) b.focus({ preventScroll: true }); }, 520); });
  $('#wlGuest').addEventListener('click', () => { if (S.user) { S.user = null; save(); renderAll(); } hideWelcome(); setTimeout(() => { const b = $('.tab[aria-current="page"]'); if (b) b.focus({ preventScroll: true }); }, 520); });
  wl.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { hideWelcome(); return; }
    if (e.key === 'Tab') { const f = [$('#wlGo'), $('#wlGuest')]; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[1].focus(); } else if (!e.shiftKey && document.activeElement === f[1]) { e.preventDefault(); f[0].focus(); } }
  });
  phoneQ.addEventListener('change', () => { if (!phoneQ.matches) hideWelcome(); });

  /* ---------- boot ---------- */
  function renderAll() {
    renderHeader();
    renderHome();
    if (tab === 'book') renderBook();
    if (tab === 'visits') renderVisits();
    if (tab === 'profile') renderProfile();
    renderLooks();
  }
  buildControls();
  applyLook();
  renderHeader();
  const start = (location.hash || '').slice(1);
  go(TITLES[start] ? start : 'home', { keepScroll: true });
  if (start === 'book') renderBook();
  let welcomed = false;
  try { welcomed = sessionStorage.getItem('lulu-welcomed') === '1'; } catch (e) { /* optional */ }
  if (phoneQ.matches && !welcomed && !TITLES[start]) showWelcome();
  // live clock tick: refresh "past" slots and greetings every minute while open
  setInterval(() => { if (document.hidden) return; renderHeader(); }, 60000);
})();

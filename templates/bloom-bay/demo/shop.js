/* Bloom & Bay: the shop, bouquet studio, subscription, care guide and page interactions.
   Everything runs in the page. Nothing is sent anywhere and no payment is taken. */
(() => {
  'use strict';
  const F = window.Flora;
  if (!F) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const omr = (n) => `OMR ${(Math.round(n * 1000) / 1000).toFixed(3)}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = () => F.reduceMQ.matches;
  const plural = (n, w, p = `${w}s`) => `${n} ${n === 1 ? w : p}`;

  document.body.insertAdjacentHTML('afterbegin', F.sprite());

  /* ---------------- catalogue ---------------- */
  const B = (recipe, wrap, ribbon, seed, size = 'grand') => ({ recipe, wrap, ribbon, seed, size });
  const PRODUCTS = [
    { id: 'blush-morning', n: 'Blush Morning', cat: 'bouquet', occ: ['love', 'birthday', 'sorry'], p: 14.5, bq: B([['rose-blush', 5], ['peony', 2], ['eucalyptus', 3], ['gyp', 3]], 'kraft', 'blush', 11), d: "Blush garden roses and peonies with eucalyptus and baby's breath, tied in kraft paper.", bg: '#fbe8e1', badge: 'Bestseller', rank: 1, added: 8, same: true },
    { id: 'desert-sunset', n: 'Desert Sunset', cat: 'bouquet', occ: ['birthday', 'love'], p: 16, bq: B([['desert', 4], ['ranunculus', 4], ['bougain', 3], ['eucalyptus', 2]], 'terra', 'ivory', 5), d: 'Desert roses, apricot ranunculus and bougainvillea: the colours of a Muscat evening.', bg: '#f6e3c2', badge: 'New', rank: 2, added: 15, same: true },
    { id: 'white-garden', n: 'White Garden', cat: 'bouquet', occ: ['baby', 'sorry', 'eid'], p: 18.5, bq: B([['lily', 3], ['rose-white', 5], ['jasmine', 3], ['eucalyptus', 3]], 'ivory', 'sage', 9), d: 'Oriental lilies, white roses and Arabian jasmine. Calm, fragrant and generous.', bg: '#eef2e8', rank: 4, added: 6, same: true },
    { id: 'peony-cloud', n: 'Peony Cloud', cat: 'bouquet', occ: ['love', 'birthday'], p: 22, bq: B([['peony', 7], ['gyp', 4], ['eucalyptus', 2]], 'blush', 'blush', 3), d: 'An armful of soft pink peonies in blush tissue. A short season and a big smile.', bg: '#fbe8e1', badge: 'Seasonal', rank: 3, added: 12, same: true, stock: [3, 2, 0] },
    { id: 'tulip-tide', n: 'Tulip Tide', cat: 'bouquet', occ: ['birthday', 'sorry'], p: 12, bq: B([['tulip', 9], ['eucalyptus', 3]], 'news', 'terra', 7), d: 'Coral tulips wrapped in newsprint. Cheerful, simple and never wrong.', bg: '#f6dccf', rank: 6, added: 10, same: true },
    { id: 'red-promise', n: 'Red Promise', cat: 'bouquet', occ: ['love'], p: 19.5, bq: B([['rose-red', 12], ['gyp', 4]], 'kraft', 'ink', 2), d: "Twelve deep red roses with a cloud of baby's breath, tied with an ink ribbon.", bg: '#fbe8e1', rank: 5, added: 4, same: true },
    { id: 'little-hello', n: 'Little Hello', cat: 'bouquet', occ: ['birthday', 'baby', 'sorry'], p: 7.5, bq: B([['ranunculus', 3], ['jasmine', 2], ['gyp', 2]], 'sage', 'ivory', 13), d: 'A small posy that says a lot. Just right for a desk or a bedside table.', bg: '#eef2e8', rank: 8, added: 14, same: true },
    { id: 'snake-plant', n: 'Snake Plant', cat: 'plant', occ: ['birthday', 'baby'], p: 9, art: 'snake', d: 'Upright, tough and happy in air conditioning. In a hand-painted terracotta pot.', bg: '#eef2e8', rank: 10, added: 5, same: true },
    { id: 'moth-orchid', n: 'White Moth Orchid', cat: 'plant', occ: ['eid', 'sorry', 'love', 'baby'], p: 15.5, art: 'orchid', d: 'Two arching stems of white orchids that keep flowering for weeks.', bg: '#fbe8e1', badge: 'Bestseller', rank: 7, added: 9, same: true },
    { id: 'olive-tree', n: 'Little Olive Tree', cat: 'plant', occ: ['eid', 'birthday'], p: 13, art: 'olive', d: 'A silver-leaved olive for a bright corner. Grows slowly and lives long.', bg: '#eef2e8', rank: 12, added: 11, same: false },
    { id: 'desert-trio', n: 'Desert Trio', cat: 'plant', occ: ['birthday', 'sorry'], p: 8.5, art: 'succulents', d: 'Echeveria, aloe and a flowering cactus in three small pots.', bg: '#f6e3c2', rank: 11, added: 13, same: true, stock: [2, 6] },
    { id: 'monstera', n: 'Monstera', cat: 'plant', occ: ['baby', 'birthday'], p: 16.5, art: 'monstera', d: 'Big split leaves in a glazed charcoal pot. A whole living room in one plant.', bg: '#eef2e8', rank: 14, added: 3, same: false },
    { id: 'eid-hatbox', n: 'Eid Hat Box', cat: 'box', occ: ['eid'], p: 24, art: 'hatbox', d: 'A sage hat box filled with white and blush roses, desert rose and jasmine, with a crescent tag.', bg: '#eef2e8', badge: 'For Eid', rank: 9, added: 16, same: true },
    { id: 'baby-box', n: 'Welcome Baby Box', cat: 'box', occ: ['baby'], p: 21, art: 'babybox', d: 'Soft blooms and a knitted bunny in a powder-blue keepsake box.', bg: '#e6eff2', rank: 13, added: 7, same: true },
    { id: 'roses-truffles', n: 'Roses & Truffles', cat: 'box', occ: ['love', 'sorry'], p: 17.5, art: 'chocbox', d: 'Red roses in a blush box with six handmade date-caramel truffles.', bg: '#fbe8e1', rank: 15, added: 2, same: true },
    { id: 'dates-tray', n: 'Dates & Jasmine Tray', cat: 'box', occ: ['eid', 'baby'], p: 13.5, art: 'datestray', d: 'Plump dates on a brass tray with jasmine sprigs and a little lantern.', bg: '#f6e3c2', rank: 16, added: 1, same: false },
  ];
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const SIZEOPTS = {
    bouquet: [{ n: 'Classic', add: 0, sz: 'classic' }, { n: 'Grand', add: 5.5, sz: 'grand' }, { n: 'Luxe', add: 11, sz: 'luxe' }],
    plant: [{ n: 'Small pot', add: 0 }, { n: 'Large pot', add: 6 }],
    box: [{ n: 'Standard', add: 0 }, { n: 'Deluxe', add: 8 }],
  };
  const VASES = [{ id: '', n: 'No vase', add: 0 }, { id: 'glass', n: 'Glass bud vase', add: 3 }, { id: 'ceramic', n: 'Hand-thrown ceramic vase', add: 6.5 }];
  const CATN = { bouquet: 'Bouquet', plant: 'Plant', box: 'Gift box' };
  const OCCN = { birthday: 'Birthday', eid: 'Eid', baby: 'New baby', sorry: 'Sorry', love: 'Love' };
  const stockOf = (p, si) => (p.stock ? p.stock[si] : [14, 9, 6][si]);
  const sizesOf = (p) => SIZEOPTS[p.cat];
  const unitPrice = (p, si, vase) => p.p + sizesOf(p)[si].add + ((VASES.find((v) => v.id === (vase || '')) || VASES[0]).add);

  const photo = p => `<img class="product-photo" src="photos/${p.id}.webp" loading="lazy" width="410" height="410" alt="${esc(p.n)}">`;
  const artCache = {};
  function artOf(p, o = {}) {
    const key = `${p.id}|${o.size || ''}|${o.vase || ''}|${o.label ? 1 : 0}`;
    if (artCache[key]) return artCache[key];
    let s;
    s = F.bouquetSVG({ ...p.bq, size: o.size || p.bq.size, vase: o.vase, label: o.label });
    artCache[key] = s;
    return s;
  }

  /* ---------------- state ---------------- */
  const KEY = 'bloom-bay:v1';
  let S = { cart: [], wish: [], promo: '' };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const o = JSON.parse(raw);
      if (o && Array.isArray(o.cart)) {
        S.cart = o.cart.filter((l) => l && l.qty > 0 && (l.custom ? typeof l.custom.svg === 'string' : byId[l.id] && sizesOf(byId[l.id])[l.si]));
        S.wish = (o.wish || []).filter((id) => byId[id]);
        S.promo = typeof o.promo === 'string' ? o.promo : '';
      }
    }
  } catch (_) { /* storage is optional */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { /* ignore */ } };

  /* ---------------- toasts + petal burst ---------------- */
  const toasts = $('#toasts');
  function toast(msg, action) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<span>${esc(msg)}</span>`;
    if (action) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = action.label;
      b.addEventListener('click', () => { t.remove(); action.fn(); });
      t.append(b);
    }
    const host = document.querySelector('dialog[open]') || document.body;
    if (toasts.parentNode !== host) host.append(toasts);
    toasts.append(t);
    while (toasts.children.length > 3) toasts.firstChild.remove();
    setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 420); }, 4200);
  }
  const PETAL_C = ['#f6c0b2', '#e66e8f', '#f8b57e', '#a9c2b5', '#f6aabd', '#fffaf1'];
  function burst(from) {
    if (reduced() || !from || !from.getBoundingClientRect) return;
    const r = from.getBoundingClientRect();
    const host = document.querySelector('dialog[open]') || document.body;
    for (let i = 0; i < 12; i++) {
      const p = document.createElement('i');
      p.className = 'burst';
      p.style.left = `${r.left + r.width / 2}px`;
      p.style.top = `${r.top + r.height / 2}px`;
      p.style.background = PETAL_C[i % PETAL_C.length];
      p.style.border = '1px solid rgba(51,41,31,.5)';
      host.append(p);
      const a = (i / 12) * Math.PI * 2 + Math.random() * 0.4;
      const d = 50 + Math.random() * 70;
      p.animate([
        { transform: 'translate(-50%,-50%) rotate(0) scale(.4)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 20}px)) rotate(${Math.random() * 360}deg) scale(1)`, opacity: 1, offset: 0.55 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.2}px), calc(-50% + ${Math.sin(a) * d + 40}px)) rotate(${Math.random() * 540}deg) scale(.8)`, opacity: 0 },
      ], { duration: 900 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => p.remove();
    }
  }
  const bump = (btn) => { btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump'); };

  /* ---------------- header ---------------- */
  const hd = $('#hd');
  const nav = $('#nav');
  const burger = $('.burger');
  const setMenu = (open) => {
    nav.style.setProperty('--nav-top', `${Math.max(0, hd.getBoundingClientRect().bottom)}px`);
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  document.addEventListener('click', (e) => { if (nav.classList.contains('is-open') && !e.target.closest('#nav') && !e.target.closest('.burger')) setMenu(false); });
  $('#openSearch').addEventListener('click', () => {
    $('#shop').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });
    setTimeout(() => $('#q').focus({ preventScroll: true }), reduced() ? 0 : 450);
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('[data-rise]').forEach((el) => io.observe(el));
  } else $$('[data-rise]').forEach((el) => el.classList.add('is-in'));

  /* ---------------- Muscat time, cut-off and slots ---------------- */
  const SLOTS = [{ id: 'm', n: '9am – 12pm', start: 9 }, { id: 'n', n: '12 – 3pm', start: 12 }, { id: 'a', n: '3 – 6pm', start: 15 }, { id: 'e', n: '6 – 9pm', start: 18 }];
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DOWL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const muscat = () => new Date(Date.now() + 4 * 3600e3);
  const CUTOFF = 14;
  function deliveryDays(nextDayOnly) {
    const now = muscat();
    const h = now.getUTCHours() + now.getUTCMinutes() / 60;
    const out = [];
    for (let i = 0; i < 8; i++) {
      const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + i));
      const dow = d.getUTCDay();
      const slots = SLOTS.map((s) => {
        let why = '';
        if (dow === 5 && s.start < 15) why = 'Fridays from 3pm';
        else if (i === 0) {
          if (nextDayOnly) why = 'Needs a day’s notice';
          else if (h >= CUTOFF) why = 'Past the 2pm cut-off';
          else if (s.start < h + 2) why = 'Too soon to wrap';
        }
        return { ...s, ok: !why, why };
      });
      out.push({ i, d, dow, slots, ok: slots.some((s) => s.ok), label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DOW[dow], date: `${d.getUTCDate()} ${MON[d.getUTCMonth()]}` });
    }
    return out;
  }
  const earliest = (nextDayOnly) => {
    for (const day of deliveryDays(nextDayOnly)) { const s = day.slots.find((x) => x.ok); if (s) return { day, s }; }
    return null;
  };
  function cutoffText() {
    const now = muscat();
    const mins = CUTOFF * 60 - (now.getUTCHours() * 60 + now.getUTCMinutes());
    const e = earliest(false);
    if (mins > 0 && e && e.day.i === 0) {
      const hh = Math.floor(mins / 60);
      const mm = mins % 60;
      return `<b>Order in the next ${hh ? `${hh}h ` : ''}${mm}m</b> for delivery today, ${e.s.n} (Muscat time).`;
    }
    return e ? `Same-day orders close at 2pm. <b>Order now for ${e.day.i < 2 ? e.day.label.toLowerCase() : DOWL[e.day.dow]}, ${e.s.n}.</b>` : 'Same-day delivery across Muscat when you order by 2pm.';
  }
  const cutEl = $('[data-cutoff]');
  const tickCut = () => { cutEl.innerHTML = cutoffText(); };
  tickCut();
  setInterval(tickCut, 30000);

  /* ---------------- hero: live bouquet + drifting petals ---------------- */
  const bouquetArea = $('.hero-art');
  const heroBq = new F.Bouquet($('#heroBq'), { size: 'luxe', wind: bouquetArea });
  const picks = PRODUCTS.slice(0, 4);
  const featured = $('[data-feature]');
  const cycle = $('.cycle');
  let slide = 0, timer, paused = reduced();
  function showFlowers(index) {
    slide = (index + picks.length) % picks.length;
    const p = picks[slide], b = p.bq;
    heroBq.wrap = b.wrap;
    heroBq.ribbon = b.ribbon;
    heroBq.seed = b.seed;
    heroBq.paintWrap();
    heroBq.setRecipe(b.recipe, reduced());
    featured.dataset.qv = p.id;
    $('strong', featured).textContent = p.n;
    $('small', featured).textContent = 'From ' + omr(p.p);
    $('#heroBq').setAttribute('aria-label',p.n + '. ' + p.d);
    bouquetArea.dataset.slide = slide;
    if (!reduced()) featured.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],420);
  }
  function setPaused(value) {
    paused = value;
    clearInterval(timer);
    cycle.classList.toggle('paused', value);
    cycle.setAttribute('aria-label',value ? 'Play bouquet rotation' : 'Pause bouquet rotation');
    if (!value) timer = setInterval(() => {
      if (heroBq.visible && !document.hidden && !$('dialog[open]') && !featured.matches(':hover')) showFlowers(slide+1);
    },5200);
  }
  showFlowers(0);
  setPaused(paused);
  F.reduceMQ.addEventListener('change', () => setPaused(reduced()));
  cycle.onclick = () => setPaused(!paused);
  bouquetArea.addEventListener('focusin', e => { if(e.target!==cycle) setPaused(true); });
  $$('[data-step]',bouquetArea).forEach(b => b.onclick = () => {
    setPaused(true);
    showFlowers(slide+Number(b.dataset.step));
  });
  let touchX;
  $('#heroBq').addEventListener('pointerdown', e => {
    touchX = e.clientX;
    if (!reduced()) {
      const point = heroBq.local(e);
      heroBq.stems.forEach(s => { s.va += (s.ang - (point.x-200)*.3) * 1.8; s.vl+=65; });
      heroBq.kick();
    }
  });
  $('#heroBq').addEventListener('pointerup', e => {
    if(touchX!=null && Math.abs(touchX-e.clientX)>45) {
      setPaused(true);
      showFlowers(slide+Math.sign(touchX-e.clientX));
    }
    touchX=null;
  });
  $('#heroBq').addEventListener('pointercancel',()=>{touchX=null;});
  (function petals() {
    const cv = $('.hero .petals');
    const hero = $('.hero');
    const ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return;
    let W = 0;
    let H = 0;
    let on = true;
    let running = false;
    const ps = [];
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = hero.clientWidth;
      H = hero.clientHeight - $('.benefits').offsetHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = (p, top) => {
      p.x = Math.random() * W;
      p.y = top ? -20 - Math.random() * H * 0.3 : Math.random() * H;
      p.s = 6 + Math.random() * 7;
      p.vy = 14 + Math.random() * 22;
      p.vx = 6 + Math.random() * 14;
      p.r = Math.random() * 6.28;
      p.vr = (Math.random() - 0.5) * 2;
      p.ph = Math.random() * 6.28;
      p.c = PETAL_C[Math.floor(Math.random() * 5)];
      p.flip = Math.random() * 6.28;
      return p;
    };
    const count = () => (W < 600 ? 9 : 18);
    resize();
    for (let i = 0; i < 18; i++) ps.push(spawn({}, false));
    hero.addEventListener('pointermove', e => {
      if (reduced()) return;
      const rect = cv.getBoundingClientRect();
      ps.forEach(p => {
        const dx = p.x - e.clientX + rect.left, dy = p.y - e.clientY + rect.top;
        const distance = Math.hypot(dx,dy);
        if (distance < 115) {
          const force = (115-distance) / Math.max(18,distance);
          p.gustX = dx*force*2;
          p.gustY = dy*force*2;
        }
      });
    },{passive:true});
    let last = 0;
    const frame = (t) => {
      if (!on || document.hidden || reduced()) { running = false; ctx.clearRect(0, 0, W, H); return; }
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      ctx.clearRect(0, 0, W, H);
      const n = count();
      for (let i = 0; i < n; i++) {
        const p = ps[i];
        p.ph += dt;
        const drag = Math.exp(-4*dt);
        p.gustX = (p.gustX || 0)*drag;
        p.gustY = (p.gustY || 0)*drag;
        p.y += (p.vy + p.gustY)*dt;
        p.x += p.gustX*dt;
        p.x += (p.vx + Math.sin(p.ph * 1.3) * 18) * dt;
        p.r += p.vr * dt;
        p.flip += dt * 2.2;
        if (p.y > H + 20 || p.x > W + 20 || p.x < -20) spawn(p, true);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.scale(1, 0.35 + Math.abs(Math.sin(p.flip)) * 0.65);
        ctx.beginPath();
        ctx.moveTo(0, -p.s);
        ctx.bezierCurveTo(p.s * 0.9, -p.s * 0.6, p.s * 0.7, p.s * 0.7, 0, p.s);
        ctx.bezierCurveTo(-p.s * 0.7, p.s * 0.7, -p.s * 0.9, -p.s * 0.6, 0, -p.s);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = 0.9;
        ctx.fill();
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = '#3b2c22';
        ctx.stroke();
        ctx.restore();
      }
      requestAnimationFrame(frame);
    };
    const start = () => { if (running || !on || document.hidden || reduced()) return; running = true; last = performance.now(); requestAnimationFrame(frame); };
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { on = es[0].isIntersecting; start(); }).observe(hero);
    document.addEventListener('visibilitychange', start);
    F.reduceMQ.addEventListener && F.reduceMQ.addEventListener('change', start);
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); }, { passive: true });
    start();
  })();

  /* ---------------- shop grid ---------------- */
  const grid = $('#grid');
  const FS = { cat: 'all', occ: 'all', q: '', max: 30, same: false, sort: 'featured' };
  const cardEls = {};
  const heartSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.1A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/></svg>';
  PRODUCTS.forEach((p) => {
    const li = document.createElement('li');
    li.className = 'pc paper';
    const low = sizesOf(p).every((s, i) => stockOf(p, i) <= 3);
    li.innerHTML = `<div class="pc-art" style="--bg:${p.bg}"><button class="qv" type="button" data-qv="${p.id}" aria-label="Quick view: ${esc(p.n)}">${photo(p)}<span class="qv-lab" aria-hidden="true">Quick view</span></button>`
      + `<button class="heart" type="button" data-wish="${p.id}" aria-pressed="false" aria-label="Save ${esc(p.n)} to wishlist">${heartSVG}</button>`
      + (low ? '<span class="badge low">Only a few left</span>' : p.badge ? `<span class="badge">${p.badge}</span>` : '')
      + `</div><div class="pc-body"><p class="pc-meta">${CATN[p.cat]}${p.same ? ' · same-day' : ' · next-day'}</p><h3><button type="button" data-qv="${p.id}">${esc(p.n)}</button></h3><p class="pc-desc">${esc(p.d)}</p>`
      + `<div class="pc-foot"><span class="price"><small>from</small>${omr(p.p)}</span><button class="add" type="button" data-quick-add="${p.id}" aria-label="Add ${esc(p.n)}, ${sizesOf(p)[0].n.toLowerCase()}, to cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Add</button></div></div>`;
    cardEls[p.id] = li;
  });
  const countEl = $('[data-count]');
  function applyFilters() {
    const q = FS.q.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (FS.cat !== 'all' && p.cat !== FS.cat) return false;
      if (FS.occ !== 'all' && !p.occ.includes(FS.occ)) return false;
      if (p.p > FS.max) return false;
      if (FS.same && !p.same) return false;
      if (q) {
        const hay = `${p.n} ${p.d} ${CATN[p.cat]} ${p.occ.map((o) => OCCN[o]).join(' ')} ${p.bq ? p.bq.recipe.map(([t]) => F.FL[t].name).join(' ') : ''}`.toLowerCase();
        return q.split(/\s+/).every((w) => hay.includes(w));
      }
      return true;
    });
    const sorters = { featured: (a, b) => a.rank - b.rank, low: (a, b) => a.p - b.p, high: (a, b) => b.p - a.p, new: (a, b) => b.added - a.added, az: (a, b) => a.n.localeCompare(b.n) };
    list = list.sort(sorters[FS.sort]);
    const shown = new Set(list.map((p) => p.id));
    list.forEach((p,i) => {
      const card = cardEls[p.id];
      grid.append(card);
      if (!reduced()) card.animate([{opacity:0, transform:'translateY(14px)'},{opacity:1,transform:'none'}], {duration:420,delay:(i%4)*55,fill:'backwards'});
    });
    PRODUCTS.forEach((p) => { const el = cardEls[p.id]; if (!shown.has(p.id)) { el.hidden = true; if (!el.parentNode) grid.append(el); } else el.hidden = false; });
    countEl.textContent = list.length === PRODUCTS.length ? `All ${PRODUCTS.length} gifts` : `${plural(list.length, 'gift')} of ${PRODUCTS.length}`;
    $('[data-empty]').hidden = list.length > 0;
    const dirty = FS.cat !== 'all' || FS.occ !== 'all' || FS.q || FS.max < 30 || FS.same;
    $$('[data-reset]').forEach((b) => { if (b.closest('.res-line')) b.hidden = !dirty; });
    $('[data-clear-q]').hidden = !FS.q;
  }
  const setGroup = (name, v) => {
    FS[name] = v;
    $$(`[data-f="${name}"] .chip`).forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.v === v)));
  };
  $$('[data-f]').forEach((g) => g.addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (!c) return;
    setGroup(g.dataset.f, c.dataset.v);
    applyFilters();
  }));
  const qIn = $('#q');
  qIn.addEventListener('input', () => { FS.q = qIn.value; applyFilters(); });
  $('[data-clear-q]').addEventListener('click', () => { qIn.value = ''; FS.q = ''; applyFilters(); qIn.focus(); });
  $('#sort').addEventListener('change', (e) => { FS.sort = e.target.value; applyFilters(); });
  const pmax = $('#pmax');
  pmax.addEventListener('input', () => { FS.max = +pmax.value; $('[data-pmax]').textContent = `OMR ${pmax.value}`; applyFilters(); });
  $('#sameday').addEventListener('change', (e) => { FS.same = e.target.checked; applyFilters(); });
  function resetFilters() {
    setGroup('cat', 'all'); setGroup('occ', 'all');
    FS.q = ''; qIn.value = ''; FS.max = 30; pmax.value = 30; $('[data-pmax]').textContent = 'OMR 30';
    FS.same = false; $('#sameday').checked = false;
    applyFilters();
  }
  $$('[data-reset]').forEach((b) => b.addEventListener('click', () => { resetFilters(); qIn.focus(); }));
  const filtBtn = $('.filt-btn');
  filtBtn.addEventListener('click', () => {
    const open = !$('#filters').classList.contains('is-open');
    $('#filters').classList.toggle('is-open', open);
    filtBtn.setAttribute('aria-expanded', String(open));
  });
  // occasions
  Object.keys(OCCN).forEach((o) => { const n = PRODUCTS.filter((p) => p.occ.includes(o)).length; const el = $(`[data-occ-n="${o}"]`); if (el) el.textContent = `${n} gifts`; });
  $$('[data-occ]').forEach((b) => b.addEventListener('click', () => {
    resetFilters();
    setGroup('occ', b.dataset.occ);
    applyFilters();
    $('#shop').scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' });
    toast(`Showing gifts for ${OCCN[b.dataset.occ].toLowerCase()}.`);
  }));
  applyFilters();

  /* ---------------- wishlist ---------------- */
  const wishBtn = $('#openWish');
  function syncWish() {
    $$('[data-wish]').forEach((b) => {
      const on = S.wish.includes(b.dataset.wish);
      b.setAttribute('aria-pressed', String(on));
      const p = byId[b.dataset.wish];
      if (b.classList.contains('heart')) b.setAttribute('aria-label', `${on ? 'Remove' : 'Save'} ${p.n} ${on ? 'from' : 'to'} wishlist`);
    });
    const n = S.wish.length;
    const c = $('[data-wish-n]');
    c.textContent = n || '';
    c.toggleAttribute('data-zero', !n);
    wishBtn.setAttribute('aria-label', `Wishlist, ${plural(n, 'item')}`);
    if (wishDlg.open) renderWish();
  }
  function toggleWish(id, btn) {
    const i = S.wish.indexOf(id);
    if (i >= 0) S.wish.splice(i, 1); else S.wish.push(id);
    save();
    syncWish();
    if (btn) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
    bump(wishBtn);
    toast(i >= 0 ? `${byId[id].n} removed from your wishlist.` : `${byId[id].n} saved to your wishlist.`, i >= 0 ? null : { label: 'View', fn: openWish });
  }
  const wishDlg = $('#wishDlg');
  const closeSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function renderWish() {
    const items = S.wish.map((id) => byId[id]);
    wishDlg.innerHTML = `<div class="drawer-in"><button class="dlg-x" type="button" data-close aria-label="Close wishlist">${closeSVG}</button><div class="drawer-h"><h2 id="wishTitle">Wishlist</h2><p class="note">${items.length ? `${plural(items.length, 'saved gift')}. Saved in this browser only.` : ''}</p></div><div class="drawer-b">`
      + (items.length ? items.map((p) => `<div class="line"><div class="line-art" style="--bg:${p.bg}">${photo(p)}</div><div><b>${esc(p.n)}</b><small>${CATN[p.cat]} · from ${omr(p.p)}</small><button class="rm" type="button" data-wish="${p.id}" aria-pressed="true" aria-label="Remove ${esc(p.n)} from wishlist">Remove</button></div><div class="line-r"><button class="btn btn-line btn-sm" type="button" data-qv="${p.id}">View</button></div></div>`).join('')
        : `<div class="empty-cart"><svg viewBox="0 0 120 100" aria-hidden="true"><path d="M60,84C42,70 26,58 28,42c2,-14 20,-18 32,-4c12,-14 30,-10 32,4c2,16 -14,28 -32,42z" fill="#fbe8e1" stroke="#33291f" stroke-width="1.8" stroke-dasharray="5 5"/></svg><b class="price">Nothing saved yet</b><p class="note">Tap the heart on any gift to keep it here.</p></div>`)
      + '</div></div>';
  }
  function openWish() {
    renderWish();
    if (!wishDlg.open) { closeAll(); openDlg(wishDlg, wishBtn); }
  }
  wishBtn.addEventListener('click', openWish);

  /* ---------------- dialogs ---------------- */
  const openers = new WeakMap();
  function openDlg(d, opener) {
    openers.set(d, opener || document.activeElement);
    d.showModal();
    const first = d.querySelector('h2[tabindex], [autofocus]') || d.querySelector('.dlg-x');
    if (first) first.focus();
  }
  function closeAll() { $$('dialog[open]').forEach((d) => d.close()); }
  $$('dialog').forEach((d) => {
    d.addEventListener('click', (e) => {
      if (e.target === d) d.close();
      if (e.target.closest('[data-close]')) d.close();
    });
    d.addEventListener('close', () => {
      if (toasts.parentNode === d) document.body.append(toasts);
      const o = openers.get(d);
      if (o && document.contains(o) && !document.querySelector('dialog[open]')) o.focus({ preventScroll: true });
    });
  });

  /* ---------------- quick view ---------------- */
  const qvDlg = $('#qvDlg');
  let QV = null;
  function openQV(id, opener) {
    const p = byId[id];
    if (!p) return;
    const sizes = sizesOf(p);
    const si = sizes.findIndex((s, i) => stockOf(p, i) > 0);
    QV = { p, si: si < 0 ? 0 : si, vase: '', qty: 1 };
    renderQV();
    if (!qvDlg.open) { closeAll(); openDlg(qvDlg, opener); }
  }
  function qvArt() {
    const { p, si, vase } = QV;
    if (!QV.sketch || !p.bq) return photo(p);
    return artOf(p, { size: sizesOf(p)[si].sz, vase, label: `${p.n}, arrangement preview${vase ? ' with a vase' : ''}` });
  }
  function renderQV() {
    const { p, si } = QV;
    const sizes = sizesOf(p);
    const st = stockOf(p, si);
    const stTxt = st <= 0 ? `Sold out in ${sizes[si].n}` : st <= 3 ? `Only ${st} left in ${sizes[si].n}` : 'In stock, wrapped to order';
    const e = earliest(!p.same);
    const when = (x) => (x.day.i < 2 ? x.day.label.toLowerCase() : DOWL[x.day.dow]);
    qvDlg.innerHTML = `<button class="dlg-x" type="button" data-close aria-label="Close quick view">${closeSVG}</button><div class="qv"><div class="qv-art" style="--bg:${p.bg}" ><div data-qv-art>${qvArt()}</div>${p.bq ? '<button class="chip sketch" type="button">Preview arrangement</button>' : ''}</div><div class="qv-info">`
      + `<p class="pc-meta">${CATN[p.cat]} · ${p.occ.map((o) => OCCN[o]).join(', ')}</p><h2 id="qvTitle" tabindex="-1">${esc(p.n)}</h2><p class="price" data-qv-price style="font-size:28px;color:var(--terra)">${omr(unitPrice(p, si, QV.vase))}</p><p class="lede">${esc(p.d)}</p>`
      + `<fieldset><legend class="legend">Size</legend><div class="opt-row" style="margin-top:8px">${sizes.map((s, i) => `<label class="opt"><input type="radio" name="qv-size" value="${i}" ${i === si ? 'checked' : ''} ${stockOf(p, i) <= 0 ? 'disabled' : ''}>${s.n}${s.add ? `<small>+${s.add.toFixed(3)}</small>` : ''}${stockOf(p, i) <= 0 ? '<small>sold out</small>' : ''}</label>`).join('')}</div></fieldset>`
      + (p.cat === 'bouquet' ? `<fieldset><legend class="legend">Add a vase</legend><div class="opt-row" style="margin-top:8px">${VASES.map((v) => `<label class="opt"><input type="radio" name="qv-vase" value="${v.id}" ${v.id === QV.vase ? 'checked' : ''}>${v.n}${v.add ? `<small>+${v.add.toFixed(3)}</small>` : ''}</label>`).join('')}</div></fieldset>` : '')
      + `<p class="stock ${st <= 0 ? 'out' : st <= 3 ? 'low' : ''}" data-qv-stock aria-live="polite">${stTxt}</p>`
      + `<div class="buy"><div class="qty" role="group" aria-label="Quantity"><button type="button" data-qq="-1" aria-label="One fewer">−</button><output data-qq-n aria-live="polite">${QV.qty}</output><button type="button" data-qq="1" aria-label="One more">+</button></div><button class="btn btn-terra" type="button" data-qv-add ${st <= 0 ? 'disabled' : ''}>Add to cart</button></div>`
      + `<button class="qv-wish" type="button" data-wish="${p.id}" aria-pressed="${S.wish.includes(p.id)}">${heartSVG}Save to wishlist</button>`
      + `<div class="facts"><span><b>Delivery:</b> ${p.same ? 'same-day if you order by 2pm' : 'needs a day’s notice'}${e ? `, earliest ${when(e)} ${e.s.n}` : ''}.</span>${p.bq ? `<span><b>Flowers:</b> ${p.bq.recipe.map(([t, n]) => `${n} ${F.FL[t].name.toLowerCase()}`).join(', ')}.</span>` : ''}<span><b>Included:</b> a handwritten card and a care sheet.</span></div>`
      + '</div></div>';
  }
  const qvPrice = () => { const u = unitPrice(QV.p, QV.si, QV.vase); $('[data-qv-price]', qvDlg).textContent = QV.qty > 1 ? `${omr(u * QV.qty)} for ${QV.qty} (${omr(u)} each)` : omr(u); };
  function updatePreview(sketch) {
    QV.sketch = sketch;
    const toggle = $('.sketch',qvDlg);
    if (toggle) toggle.textContent = sketch ? 'View photo' : 'Preview arrangement';
    $('[data-qv-art]',qvDlg).innerHTML = qvArt();
  }
  qvDlg.addEventListener('click', e => {
    if (e.target.closest('.sketch')) updatePreview(!QV.sketch);
  });
  qvDlg.addEventListener('change', (e) => {
    if (!QV) return;
    if (e.target.name === 'qv-size') QV.si = +e.target.value;
    if (e.target.name === 'qv-vase') QV.vase = e.target.value;
    QV.qty = Math.min(QV.qty, Math.max(1, stockOf(QV.p, QV.si)));
    const { p, si } = QV;
    updatePreview(true);
    qvPrice();
    const st = stockOf(p, si);
    const sEl = $('[data-qv-stock]', qvDlg);
    sEl.className = `stock ${st <= 0 ? 'out' : st <= 3 ? 'low' : ''}`;
    sEl.textContent = st <= 0 ? `Sold out in ${sizesOf(p)[si].n}` : st <= 3 ? `Only ${st} left in ${sizesOf(p)[si].n}` : 'In stock, wrapped to order';
    $('[data-qq-n]', qvDlg).textContent = QV.qty;
  });
  qvDlg.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qq]');
    if (q && QV) {
      const max = stockOf(QV.p, QV.si);
      const nq = Math.max(1, Math.min(max, QV.qty + +q.dataset.qq));
      if (nq === QV.qty && +q.dataset.qq > 0) toast(`That’s all we have in ${sizesOf(QV.p)[QV.si].n} today.`);
      QV.qty = nq;
      $('[data-qq-n]', qvDlg).textContent = QV.qty;
      qvPrice();
    }
    if (e.target.closest('[data-qv-add]') && QV) {
      addToCart(QV.p.id, QV.si, QV.vase, QV.qty, e.target.closest('[data-qv-add]'));
      qvDlg.close();
    }
  });

  /* ---------------- cart ---------------- */
  const cartBtn = $('#openCart');
  const cartDlg = $('#cartDlg');
  const PROMOS = { BLOOM10: '10% off your flowers', FREEBAY: 'free delivery', EID15: '15% off gift boxes' };
  const lineInfo = (l) => {
    if (l.custom) return { name: l.custom.name, sub: l.custom.desc, unit: l.custom.price, art: l.custom.svg, bg: '#fbe8e1', cat: 'bouquet', same: true };
    const p = byId[l.id];
    const v = VASES.find((x) => x.id === (l.vase || ''));
    return { name: p.n, sub: [sizesOf(p)[l.si].n, v && v.id ? v.n.toLowerCase() : ''].filter(Boolean).join(' · '), unit: unitPrice(p, l.si, l.vase), art: photo(p), bg: p.bg, cat: p.cat, same: p.same };
  };
  function totals() {
    let items = 0;
    let boxes = 0;
    let n = 0;
    S.cart.forEach((l) => { const i = lineInfo(l); items += i.unit * l.qty; n += l.qty; if (i.cat === 'box') boxes += i.unit * l.qty; });
    let disc = 0;
    if (S.promo === 'BLOOM10') disc = items * 0.1;
    if (S.promo === 'EID15') disc = boxes * 0.15;
    const after = items - disc;
    const free = after >= 20 || S.promo === 'FREEBAY';
    const delivery = n ? (free ? 0 : 2) : 0;
    return { items, disc, after, delivery, total: after + delivery, n, need: Math.max(0, 20 - after), nextDay: S.cart.some((l) => !lineInfo(l).same) };
  }
  function syncCart() {
    const T = totals();
    const c = $('[data-cart-n]');
    c.textContent = T.n || '';
    c.toggleAttribute('data-zero', !T.n);
    cartBtn.setAttribute('aria-label', `Cart, ${plural(T.n, 'item')}`);
    if (cartDlg.open) renderCart();
  }
  function addToCart(id, si, vase, qty, from) {
    const p = byId[id];
    const key = `${id}|${si}|${vase || ''}`;
    const ex = S.cart.find((l) => l.key === key);
    const max = stockOf(p, si);
    if (ex) ex.qty = Math.min(max, ex.qty + qty); else S.cart.push({ key, id, si, vase: vase || '', qty: Math.min(max, qty) });
    save();
    syncCart();
    burst(from);
    bump(cartBtn);
    toast(`${p.n} (${sizesOf(p)[si].n}) added to your cart.`, { label: 'View cart', fn: openCart });
  }
  function renderCart(focusPromo) {
    const T = totals();
    const e = earliest(T.nextDay);
    const lines = S.cart.map((l) => {
      const i = lineInfo(l);
      return `<div class="line"><div class="line-art" style="--bg:${i.bg}">${i.art}</div><div><b>${esc(i.name)}</b><small>${esc(i.sub)}</small><small>${omr(i.unit)} each</small><button class="rm" type="button" data-rm="${esc(l.key)}">Remove<span class="sr"> ${esc(i.name)}</span></button></div><div class="line-r"><span class="price" style="font-size:17px">${omr(i.unit * l.qty)}</span><div class="qty" role="group" aria-label="Quantity of ${esc(i.name)}"><button type="button" data-lq="-1" data-k="${esc(l.key)}" aria-label="One fewer">−</button><output aria-live="polite">${l.qty}</output><button type="button" data-lq="1" data-k="${esc(l.key)}" aria-label="One more">+</button></div></div></div>`;
    }).join('');
    const pct = Math.min(100, (T.after / 20) * 100);
    cartDlg.innerHTML = `<div class="drawer-in"><button class="dlg-x" type="button" data-close aria-label="Close cart">${closeSVG}</button><div class="drawer-h"><h2 id="cartTitle">Your cart</h2><p class="note">${T.n ? plural(T.n, 'item') : ''}</p></div><div class="drawer-b">`
      + (T.n ? `<div class="free">${T.delivery === 0 ? '<b>Free delivery unlocked.</b> Your flowers travel for free.' : `You are <b>${omr(T.need)}</b> away from free delivery.`}<div class="meter" aria-hidden="true"><i style="--w:${T.delivery === 0 ? 100 : pct}%"></i></div></div>`
        + (e ? `<p class="slot-hint"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="17" r="12" fill="#fffaf3" stroke="#33291f" stroke-width="1.6"/><path d="M16 10v7l5 3" fill="none" stroke="#9c4327" stroke-width="2.2" stroke-linecap="round"/></svg><span>Earliest delivery: <b>${e.day.label}, ${e.s.n}</b>${T.nextDay ? ' (some items need a day’s notice)' : ''}. You choose the slot at checkout.</span></p>` : '')
        + lines
        : `<div class="empty-cart"><svg viewBox="0 0 140 110" aria-hidden="true"><path d="M30,40h80l-8,60H38z" fill="#f3d4c8" stroke="#33291f" stroke-width="1.8" stroke-linejoin="round"/><path d="M50,40c0,-18 40,-18 40,0" fill="none" stroke="#33291f" stroke-width="1.8"/><path d="M70,70c-4,-6 -12,-3 -10,3c2,4 10,8 10,8s8,-4 10,-8c2,-6 -6,-9 -10,-3z" fill="#fffaf3" stroke="#33291f" stroke-width="1.4"/></svg><b class="price">Your cart is empty</b><p class="note">Start with a ready bouquet, or build your own.</p><a class="btn btn-terra btn-sm" href="#studio" data-close>Build a bouquet</a></div>`)
      + '</div>'
      + (T.n ? `<div class="drawer-f"><details class="promo-d" ${S.promo || focusPromo ? 'open' : ''}><summary>${S.promo ? `Promo ${esc(S.promo)} applied` : 'Have a promo code?'}</summary><form class="promo" data-promo novalidate><label class="sr" for="promoIn">Promo code</label><input id="promoIn" placeholder="Promo code" value="${esc(S.promo)}" autocomplete="off"><button class="btn btn-line btn-sm" type="submit">${S.promo ? 'Update' : 'Apply'}</button></form><p class="p-msg ${S.promo ? 'ok' : ''}" data-pmsg aria-live="polite">${S.promo ? `${S.promo}: ${PROMOS[S.promo]} applied.` : 'Try BLOOM10, FREEBAY or EID15 in this demo.'}</p></details>`
        + `<div class="totals"><div><span>Subtotal</span><span>${omr(T.items)}</span></div>${T.disc ? `<div><span>Discount (${S.promo})</span><span>−${omr(T.disc)}</span></div>` : ''}<div><span>Delivery in Muscat</span><span>${T.delivery ? omr(T.delivery) : 'Free'}</span></div><div class="grand"><span>Total</span><b>${omr(T.total)}</b></div></div>`
        + '<button class="btn btn-terra btn-block" type="button" data-checkout>Checkout</button></div>' : '')
      + '</div>';
    if (focusPromo) { const pi = $('#promoIn', cartDlg); if (pi) pi.focus(); }
  }
  function openCart() {
    renderCart();
    if (!cartDlg.open) { closeAll(); openDlg(cartDlg, cartBtn); }
  }
  cartBtn.addEventListener('click', openCart);
  cartDlg.addEventListener('click', (e) => {
    const q = e.target.closest('[data-lq]');
    if (q) {
      const l = S.cart.find((x) => x.key === q.dataset.k);
      if (!l) return;
      const max = l.custom ? 20 : stockOf(byId[l.id], l.si);
      const nq = l.qty + +q.dataset.lq;
      if (nq > max) { toast('That’s all we have in that size today.'); return; }
      if (nq <= 0) S.cart.splice(S.cart.indexOf(l), 1); else l.qty = nq;
      save(); syncCart();
      const again = $(`[data-lq="${q.dataset.lq}"][data-k="${CSS.escape(q.dataset.k)}"]`, cartDlg);
      (again || $('.dlg-x', cartDlg)).focus();
      return;
    }
    const rm = e.target.closest('[data-rm]');
    if (rm) {
      const i = S.cart.findIndex((x) => x.key === rm.dataset.rm);
      const name = i >= 0 ? lineInfo(S.cart[i]).name : '';
      if (i >= 0) S.cart.splice(i, 1);
      save(); syncCart();
      ($('[data-rm]', cartDlg) || $('.dlg-x', cartDlg)).focus();
      toast(`${name} removed.`);
      return;
    }
    if (e.target.closest('[data-checkout]')) { cartDlg.close(); openCheckout(); }
  });
  cartDlg.addEventListener('submit', (e) => {
    if (!e.target.matches('[data-promo]')) return;
    e.preventDefault();
    const v = $('#promoIn', cartDlg).value.trim().toUpperCase();
    if (!v) { S.promo = ''; save(); renderCart(true); return; }
    if (!PROMOS[v]) {
      const m = $('[data-pmsg]', cartDlg);
      m.className = 'p-msg bad';
      m.textContent = `“${v}” isn’t a code we know. Try BLOOM10, FREEBAY or EID15.`;
      return;
    }
    S.promo = v;
    save();
    renderCart(true);
    if (v === 'EID15' && !S.cart.some((l) => lineInfo(l).cat === 'box')) toast('EID15 takes 15% off gift boxes. Add one to see it work.');
  });

  /* ---------------- checkout ---------------- */
  const coDlg = $('#coDlg');
  const AREAS = ['Al Khuwair', 'Al Mouj', 'Azaiba', 'Bawshar', 'Ghubrah', 'Madinat Sultan Qaboos', 'Muttrah', 'Qurum', 'Ruwi', 'Seeb', 'Shatti Al Qurum'];
  const PAYS = [
    { id: 'cod', n: 'Cash on delivery', d: 'Pay the driver in cash when the flowers arrive.', ic: '<svg viewBox="0 0 44 36" aria-hidden="true"><rect x="3" y="8" width="38" height="22" rx="3" fill="#dfe7d6" stroke="#33291f" stroke-width="1.5"/><circle cx="22" cy="19" r="6" fill="#fffaf3" stroke="#33291f" stroke-width="1.5"/><path d="M8,13h4M32,25h4" stroke="#33291f" stroke-width="1.5" stroke-linecap="round"/></svg>' },
    { id: 'cardod', n: 'Card on delivery', d: 'The driver brings a card machine. Tap or insert your card at the door.', ic: '<svg viewBox="0 0 44 36" aria-hidden="true"><rect x="12" y="3" width="20" height="30" rx="3" fill="#f3d4c8" stroke="#33291f" stroke-width="1.5"/><rect x="16" y="7" width="12" height="8" rx="1" fill="#fffaf3" stroke="#33291f" stroke-width="1.2"/><path d="M17,20h2M21,20h2M25,20h2M17,24h2M21,24h2M25,24h2" stroke="#33291f" stroke-width="1.5" stroke-linecap="round"/></svg>' },
    { id: 'online', n: 'Pay by card (demo — no card details are asked)', d: 'On a live site you would be sent to the bank’s secure payment page. This demo asks for nothing.', ic: '<svg viewBox="0 0 44 36" aria-hidden="true"><rect x="3" y="7" width="38" height="24" rx="3" fill="#f6e3c2" stroke="#33291f" stroke-width="1.5"/><path d="M3,13h38" stroke="#33291f" stroke-width="4"/><path d="M8,23h10" stroke="#33291f" stroke-width="1.5" stroke-linecap="round"/><path d="M30,21l3,3l5,-6" fill="none" stroke="#46604a" stroke-width="2" stroke-linecap="round"/></svg>' },
  ];
  const STEPN = ['Details', 'Delivery', 'Payment', 'Review'];
  let CO = null;
  const customCard = () => { const c = S.cart.find((l) => l.custom && l.custom.card); return c ? c.custom.card : null; };
  function openCheckout() {
    if (!S.cart.length) { openCart(); return; }
    const T = totals();
    const e = earliest(T.nextDay);
    CO = CO || { name: '', phone: '', email: '', rname: '', rphone: '', card: '', anon: false, area: 'Qurum', addr: '', note: '', pay: 'cod' };
    CO.step = 0;
    CO.day = e ? e.day.i : 1;
    CO.slot = e ? e.s.id : 'a';
    renderCO();
    closeAll();
    openDlg(coDlg, cartBtn);
  }
  const fieldH = (id, label, v, o = {}) => `<div class="field"><label for="${id}">${label}${o.opt ? ' <span class="note">(optional)</span>' : ''}</label>${o.area ? `<textarea id="${id}" maxlength="${o.max || 200}" ${o.ph ? `placeholder="${o.ph}"` : ''}>${esc(v)}</textarea>` : `<input id="${id}" value="${esc(v)}" ${o.type ? `type="${o.type}"` : ''} ${o.ac ? `autocomplete="${o.ac}"` : ''} ${o.ph ? `placeholder="${o.ph}"` : ''} ${o.im ? `inputmode="${o.im}"` : ''} aria-describedby="${id}-e">`}<p class="err" id="${id}-e"></p></div>`;
  function renderCO() {
    const T = totals();
    const steps = `<ol class="co-steps">${STEPN.map((s, i) => `<li class="${i === CO.step ? 'on' : i < CO.step ? 'ok' : ''}" ${i === CO.step ? 'aria-current="step"' : ''}>${s}</li>`).join('')}</ol>`;
    const nav = (back, next, note = 'Demo: nothing is sent.') => `<p class="note">${note}</p><div class="co-nav">${back ? '<button class="btn btn-line btn-sm" type="button" data-co-back>Back</button>' : '<span></span>'}<button class="btn btn-terra" type="submit">${next}</button></div>`;
    let body = '';
    if (CO.step === 0) {
      const cc = customCard();
      body = `<form class="co-form" data-co="0" novalidate><h3 tabindex="-1" data-co-h>About you</h3><div class="two">${fieldH('coName', 'Your name', CO.name, { ac: 'name' })}${fieldH('coPhone', 'Your mobile (+968)', CO.phone, { type: 'tel', ac: 'tel-national', ph: '9123 4567', im: 'tel' })}</div>${fieldH('coEmail', 'Email for the receipt', CO.email, { type: 'email', ac: 'email', opt: true, ph: 'you@example.com' })}`
        + `<h3>Who is it for?</h3><div class="two">${fieldH('coRName', 'Recipient’s name', CO.rname)}${fieldH('coRPhone', 'Recipient’s mobile (+968)', CO.rphone, { type: 'tel', ph: '7123 4567', im: 'tel' })}</div>`
        + (cc ? `<p class="facts"><span><b>Card message</b> from your custom bouquet: “${esc(cc.msg)}”</span></p>` : fieldH('coCard', 'Card message', CO.card, { area: true, opt: true, max: 180, ph: 'We write it by hand on a little card.' }))
        + `<label class="toggle"><input type="checkbox" id="coAnon" ${CO.anon ? 'checked' : ''}>Keep it anonymous (we won’t say who sent it)</label>${nav(false, 'Continue to delivery')}</form>`;
    } else if (CO.step === 1) {
      const days = deliveryDays(T.nextDay);
      const day = days.find((d) => d.i === CO.day) || days.find((d) => d.ok);
      if (!day.ok) CO.day = days.find((d) => d.ok).i;
      const cur = days.find((d) => d.i === CO.day);
      if (!cur.slots.find((s) => s.id === CO.slot && s.ok)) CO.slot = cur.slots.find((s) => s.ok).id;
      body = `<form class="co-form" data-co="1" novalidate><h3 tabindex="-1" data-co-h>Where to?</h3><div class="two"><div class="field"><label for="coArea">Area</label><select id="coArea">${AREAS.map((a) => `<option ${a === CO.area ? 'selected' : ''}>${a}</option>`).join('')}</select></div>${fieldH('coAddr', 'Building, way and landmark', CO.addr, { ph: 'Villa 12, Way 3021, near the park' })}</div>`
        + `<fieldset><legend class="legend">Delivery day</legend><div class="days" role="radiogroup" aria-label="Delivery day">${days.map((d) => `<label class="day"><input type="radio" name="coDay" value="${d.i}" ${d.i === CO.day ? 'checked' : ''} ${d.ok ? '' : 'disabled'}><small>${d.label}</small><b>${d.d.getUTCDate()}</b><span>${d.ok ? MON[d.d.getUTCMonth()] : d.i === 0 ? 'closed' : 'full'}</span></label>`).join('')}</div></fieldset>`
        + `<fieldset><legend class="legend">Time slot</legend><div class="slots" style="margin-top:8px">${cur.slots.map((s) => `<label class="slot"><input type="radio" name="coSlot" value="${s.id}" ${s.id === CO.slot ? 'checked' : ''} ${s.ok ? '' : 'disabled'}>${s.n}<small>${s.ok ? (cur.i === 0 ? 'today' : 'available') : s.why}</small></label>`).join('')}</div></fieldset>`
        + `<p class="slot-hint"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="17" r="12" fill="#fffaf3" stroke="#33291f" stroke-width="1.6"/><path d="M16 10v7l5 3" fill="none" stroke="#9c4327" stroke-width="2.2" stroke-linecap="round"/></svg><span>Same-day orders close at 2pm Muscat time and need two hours to wrap. Fridays deliver from 3pm.${T.nextDay ? ' Plants and trays in your cart need a day’s notice.' : ''}</span></p>`
        + fieldH('coNote', 'Note for the driver', CO.note, { opt: true, ph: 'Call the recipient on arrival' }) + nav(true, 'Continue to payment') + '</form>';
    } else if (CO.step === 2) {
      body = `<form class="co-form" data-co="2" novalidate><h3 tabindex="-1" data-co-h>How would you like to pay?</h3><fieldset><legend class="sr">Payment method</legend><div class="pays">${PAYS.map((p) => `<label class="pay"><input type="radio" name="coPay" value="${p.id}" ${p.id === CO.pay ? 'checked' : ''}>${p.ic}<b>${p.n}</b><span>${p.d}</span></label>`).join('')}</div></fieldset><p class="facts"><span>No card numbers or payment details are collected anywhere in this demo.</span></p>${nav(true, 'Review order')}</form>`;
    } else if (CO.step === 3) {
      const days = deliveryDays(T.nextDay);
      const day = days.find((d) => d.i === CO.day);
      const slot = SLOTS.find((s) => s.id === CO.slot);
      const cc = customCard();
      const lines = S.cart.map((l) => { const i = lineInfo(l); return `<div style="display:flex;justify-content:space-between;gap:10px"><span>${l.qty} × ${esc(i.name)} <span class="note">${esc(i.sub)}</span></span><b>${omr(i.unit * l.qty)}</b></div>`; }).join('');
      body = `<form class="co-form" data-co="3" novalidate><h3 tabindex="-1" data-co-h>Check everything</h3><div class="review">`
        + `<div class="box"><button class="edit" type="button" data-co-go="0">Edit</button><b>From ${esc(CO.name)} to ${esc(CO.rname)}</b>+968 ${esc(CO.phone)} · recipient +968 ${esc(CO.rphone)}${CO.anon ? ' · anonymous' : ''}<br>Card: “${esc(cc ? cc.msg : CO.card || 'No message, just a signed card')}”</div>`
        + `<div class="box"><button class="edit" type="button" data-co-go="1">Edit</button><b>${day.label}, ${day.date} · ${slot.n}</b>${esc(CO.addr)}, ${esc(CO.area)}, Muscat${CO.note ? `<br>Driver: ${esc(CO.note)}` : ''}</div>`
        + `<div class="box"><button class="edit" type="button" data-co-go="2">Edit</button><b>${PAYS.find((p) => p.id === CO.pay).n}</b></div>`
        + `<div class="box">${lines}<div class="totals" style="margin:10px 0 0">${T.disc ? `<div><span>Discount (${S.promo})</span><span>−${omr(T.disc)}</span></div>` : ''}<div><span>Delivery</span><span>${T.delivery ? omr(T.delivery) : 'Free'}</span></div><div class="grand"><span>Total</span><b>${omr(T.total)}</b></div></div></div>`
        + `</div>${nav(true, `Place order · ${omr(T.total)}`, 'Demo: nothing is sent and no payment is taken.')}</form>`;
    }
    coDlg.innerHTML = `<button class="dlg-x" type="button" data-close aria-label="Close checkout">${closeSVG}</button><div class="co"><h2 id="coTitle">Checkout</h2>${steps}${body}</div>`;
  }
  const phoneOk = (v) => /^[79]\d{7}$/.test(v.replace(/[\s-]/g, ''));
  function check(id, ok, msg) {
    const el = $(`#${id}`, coDlg);
    const er = $(`#${id}-e`, coDlg);
    el.setAttribute('aria-invalid', String(!ok));
    er.textContent = ok ? '' : msg;
    return ok;
  }
  function focusStep() { const h = $('[data-co-h]', coDlg); if (h) h.focus(); coDlg.scrollTop = 0; }
  coDlg.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const step = +f.dataset.co;
    if (step === 0) {
      CO.name = $('#coName', coDlg).value.trim();
      CO.phone = $('#coPhone', coDlg).value.trim();
      CO.email = $('#coEmail', coDlg).value.trim();
      CO.rname = $('#coRName', coDlg).value.trim();
      CO.rphone = $('#coRPhone', coDlg).value.trim();
      const card = $('#coCard', coDlg);
      if (card) CO.card = card.value.trim();
      CO.anon = $('#coAnon', coDlg).checked;
      const ok = [check('coName', CO.name.length > 1, 'Please tell us your name.'), check('coPhone', phoneOk(CO.phone), 'Enter an 8-digit Omani mobile, like 9123 4567.'), check('coEmail', !CO.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CO.email), 'That email doesn’t look right.'), check('coRName', CO.rname.length > 1, 'Who should we deliver to?'), check('coRPhone', phoneOk(CO.rphone), 'We call the recipient before we arrive. Enter an 8-digit mobile.')];
      if (ok.includes(false)) { const bad = $('[aria-invalid="true"]', coDlg); if (bad) bad.focus(); return; }
    } else if (step === 1) {
      CO.area = $('#coArea', coDlg).value;
      CO.addr = $('#coAddr', coDlg).value.trim();
      CO.note = $('#coNote', coDlg).value.trim();
      const d = $('input[name="coDay"]:checked', coDlg);
      const s = $('input[name="coSlot"]:checked', coDlg);
      if (d) CO.day = +d.value;
      if (s) CO.slot = s.value;
      if (!check('coAddr', CO.addr.length > 3, 'Add a building, way or landmark so the driver can find it.')) { $('#coAddr', coDlg).focus(); return; }
    } else if (step === 2) {
      const p = $('input[name="coPay"]:checked', coDlg);
      CO.pay = p ? p.value : 'cod';
    } else if (step === 3) { placeOrder(); return; }
    CO.step = step + 1;
    renderCO();
    focusStep();
  });
  coDlg.addEventListener('change', (e) => {
    if (e.target.name === 'coDay') {
      CO.area = $('#coArea', coDlg).value; CO.addr = $('#coAddr', coDlg).value; CO.note = $('#coNote', coDlg).value;
      CO.day = +e.target.value;
      renderCO();
      const r = $(`input[name="coDay"][value="${CO.day}"]`, coDlg);
      if (r) r.focus();
    }
  });
  coDlg.addEventListener('click', (e) => {
    if (e.target.closest('[data-co-back]')) { CO.step--; renderCO(); focusStep(); }
    const go = e.target.closest('[data-co-go]');
    if (go) { CO.step = +go.dataset.coGo; renderCO(); focusStep(); }
  });
  function placeOrder() {
    const T = totals();
    const day = deliveryDays(T.nextDay).find((d) => d.i === CO.day);
    const slot = SLOTS.find((s) => s.id === CO.slot);
    const no = `BB-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const payLine = { cod: `The driver would collect ${omr(T.total)} in cash at the door.`, cardod: `The driver would bring a card machine for ${omr(T.total)}.`, online: 'You would be sent to the bank’s secure payment page to pay. This demo asks for no card details.' }[CO.pay];
    coDlg.innerHTML = `<button class="dlg-x" type="button" data-close aria-label="Close">${closeSVG}</button><div class="co"><div class="confirm">`
      + `<svg viewBox="0 0 400 480" aria-hidden="true">${F.bouquetSVG({ recipe: [['rose-blush', 4], ['peony', 2], ['eucalyptus', 3], ['gyp', 3]], wrap: 'kraft', ribbon: 'terra', seed: 4, size: 'grand' }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`
      + `<p class="order-no">Order ${no}</p><h2 id="coTitle" tabindex="-1">Thank you, ${esc(CO.name.split(/\s+/)[0])}. It’s being wrapped.</h2>`
      + `<p>${esc(CO.rname.split(/\s+/)[0])} gets their flowers <b>${day.i < 2 ? day.label.toLowerCase() : DOWL[day.dow]}, ${day.date}, ${slot.n}</b> in ${esc(CO.area)}.</p>`
      + `<ul><li>On a live site you would get an SMS and${CO.email ? ' an email' : ' a WhatsApp'} confirmation with your order number.</li><li>${payLine}</li><li>The florist would send you a photo of the finished ${S.cart.some((l) => l.custom) ? 'bouquet' : 'order'} before it leaves the studio.</li><li>The driver would call ${esc(CO.rname.split(/\s+/)[0])} on +968 ${esc(CO.rphone)} before arriving${CO.anon ? ', without saying who sent it' : ''}.</li></ul>`
      + '<p class="demo-note">Demo: nothing is sent and no payment is taken.</p><button class="btn btn-terra" type="button" data-close>Back to the shop</button></div></div>';
    S.cart = [];
    S.promo = '';
    CO = null;
    save();
    syncCart();
    $('#coTitle', coDlg).focus();
  }

  /* ---------------- delegated product actions ---------------- */
  document.addEventListener('click', (e) => {
    const qv = e.target.closest('[data-qv]');
    if (qv) { openQV(qv.dataset.qv, qv.closest('dialog') ? wishBtn : qv); return; }
    const w = e.target.closest('[data-wish]');
    if (w) { toggleWish(w.dataset.wish, w); return; }
    const qa = e.target.closest('[data-quick-add]');
    if (qa) {
      const p = byId[qa.dataset.quickAdd];
      const si = sizesOf(p).findIndex((s, i) => stockOf(p, i) > 0);
      addToCart(p.id, si, '', 1, qa);
    }
  });

  /* ---------------- bouquet studio ---------------- */
  const sBq = new F.Bouquet($('#studioBq'), { interactive: true, size: 'grand', wrap: 'kraft', ribbon: 'sage', seed: 21, onChange: () => updateStudio() });
  const flGrid = $('#flGrid');
  const STUDIO_FL = Object.keys(F.FL);
  flGrid.innerHTML = STUDIO_FL.map((t) => { const d = F.FL[t]; return `<div class="fl" data-fl="${t}">${F.icon(t)}<b>${d.name}</b><small>${omr(d.price)} a stem</small><div class="stepper"><button type="button" data-fl-rm="${t}" aria-label="Remove one ${d.name.toLowerCase()}">−</button><output aria-live="polite" aria-label="${d.name} stems" data-fl-n="${t}">0</output><button type="button" data-fl-add="${t}" aria-label="Add one ${d.name.toLowerCase()}">+</button></div></div>`; }).join('');
  const swHTML = (name, obj, cur, priceKey) => Object.keys(obj).map((k) => `<label class="sw"><input type="radio" name="${name}" value="${k}" ${k === cur ? 'checked' : ''}><i style="--c:${obj[k].front || obj[k].c}"></i>${obj[k].name}${priceKey && obj[k].price ? `<small>+${obj[k].price.toFixed(3)}</small>` : ''}</label>`).join('');
  $('#wrapSw').innerHTML = swHTML('wrap', F.WRAPS, 'kraft', true);
  $('#ribSw').innerHTML = swHTML('ribbon', F.RIBBONS, 'sage');
  const sizeIcon = (n) => `<svg viewBox="0 0 34 30" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<circle cx="${17 + (i - (n - 1) / 2) * 7}" cy="${10 + Math.abs(i - (n - 1) / 2) * 2}" r="5" fill="#f6c0b2" stroke="#33291f" stroke-width="1.2"/>`).join('')}<path d="M11,16L17,28L23,16" fill="#c99a6a" stroke="#33291f" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
  $('#sizeSw').innerHTML = Object.keys(F.SIZES).map((k, i) => { const s = F.SIZES[k]; return `<label class="size"><input type="radio" name="bqsize" value="${k}" ${k === 'grand' ? 'checked' : ''}>${sizeIcon(i + 2)}<b>${s.name}</b><span>Up to ${s.max} stems · wrapping ${omr(s.base)}</span></label>`; }).join('');
  const CARDC = { ivory: { name: 'Ivory', c: '#fffaf1' }, blush: { name: 'Blush', c: '#fbe3da' }, sage: { name: 'Sage', c: '#e5ecdd' } };
  $('#cardSw').innerHTML = swHTML('cardc', CARDC, 'ivory');
  const PRESETS = {
    blush: { r: [['rose-blush', 5], ['peony', 2], ['eucalyptus', 3], ['gyp', 3]], wrap: 'kraft', ribbon: 'blush' },
    sunset: { r: [['desert', 4], ['ranunculus', 3], ['bougain', 3], ['eucalyptus', 2]], wrap: 'terra', ribbon: 'ivory' },
    white: { r: [['lily', 2], ['rose-white', 5], ['jasmine', 3], ['eucalyptus', 3]], wrap: 'ivory', ribbon: 'sage' },
  };
  const setRadio = (name, v) => { const r = $(`input[name="${name}"][value="${v}"]`); if (r) r.checked = true; };
  function preset(k) {
    let p = PRESETS[k];
    if (k === 'random') {
      const R = Math.random;
      const pick = STUDIO_FL.filter(() => R() > 0.55).slice(0, 4);
      if (pick.length < 2) pick.push('rose-blush', 'eucalyptus');
      const wraps = Object.keys(F.WRAPS);
      const ribs = Object.keys(F.RIBBONS);
      const max = F.SIZES[sBq.size].max;
      let left = Math.min(max, 10 + Math.floor(R() * 5));
      const r = pick.map((t, i) => { const n = i === pick.length - 1 ? left : Math.max(1, Math.min(left - (pick.length - i - 1), 1 + Math.floor(R() * 5))); left -= n; return [t, n]; }).filter(([, n]) => n > 0);
      p = { r, wrap: wraps[Math.floor(R() * wraps.length)], ribbon: ribs[Math.floor(R() * ribs.length)] };
    }
    sBq.wrap = p.wrap; sBq.ribbon = p.ribbon; sBq.paintWrap();
    setRadio('wrap', p.wrap); setRadio('ribbon', p.ribbon);
    const max = F.SIZES[sBq.size].max;
    let total = 0;
    const r = p.r.map(([t, n]) => { const m = Math.max(0, Math.min(n, max - total)); total += m; return [t, m]; }).filter(([, n]) => n);
    sBq.setRecipe(r, reduced());
  }
  const studioPrice = () => {
    const c = sBq.counts();
    const stems = Object.keys(c).reduce((a, t) => a + F.FL[t].price * c[t], 0);
    const size = F.SIZES[sBq.size];
    const wrap = F.WRAPS[sBq.wrap].price;
    return { c, stems, size, wrap, n: sBq.count, total: sBq.count ? size.base + stems + wrap : 0 };
  };
  const limitEl = $('[data-limit]');
  function updateStudio() {
    const P = studioPrice();
    const max = P.size.max;
    STUDIO_FL.forEach((t) => {
      const n = P.c[t] || 0;
      $(`[data-fl-n="${t}"]`).textContent = n;
      $(`[data-fl="${t}"]`).classList.toggle('has', n > 0);
      $(`[data-fl-rm="${t}"]`).disabled = n === 0;
      $(`[data-fl-add="${t}"]`).disabled = P.n >= max;
    });
    $('[data-stage-count]').textContent = `${plural(P.n, 'stem')} · ${P.size.name}`;
    $('[data-stage-price]').textContent = omr(P.total);
    $('[data-stage-empty]').hidden = P.n > 0;
    const left = max - P.n;
    $('[data-stem-left]').textContent = left >= 0 ? `${plural(left, 'stem')} left` : `${-left} too many`;
    limitEl.textContent = left < 0 ? `${P.size.name} holds up to ${max} stems. Remove ${-left} or choose a bigger size.` : left === 0 ? `${P.size.name} is full. Choose a bigger size for more stems.` : '';
    const rows = Object.keys(P.c).map((t) => `<div><dt>${P.c[t]} × ${F.FL[t].name.toLowerCase()}</dt><dd>${omr(F.FL[t].price * P.c[t])}</dd></div>`).join('');
    $('[data-sum]').innerHTML = rows + `<div><dt>${P.size.name} wrapping, ${F.WRAPS[sBq.wrap].name.toLowerCase()}</dt><dd>${omr(P.size.base + P.wrap)}</dd></div><div><dt>${F.RIBBONS[sBq.ribbon].name} ribbon and card</dt><dd>Free</dd></div>`;
    $('[data-total]').textContent = omr(P.total);
    $('[data-add-custom]').disabled = P.n === 0 || left < 0;
  }
  flGrid.addEventListener('click', (e) => {
    const a = e.target.closest('[data-fl-add]');
    const r = e.target.closest('[data-fl-rm]');
    if (a) {
      if (sBq.count >= F.SIZES[sBq.size].max) return;
      sBq.add(a.dataset.flAdd);
    } else if (r) sBq.removeType(r.dataset.flRm);
  });
  $$('.presets [data-preset]').forEach((b) => b.addEventListener('click', () => preset(b.dataset.preset)));
  $('#wrapSw').addEventListener('change', (e) => sBq.setWrap(e.target.value));
  $('#ribSw').addEventListener('change', (e) => sBq.setRibbon(e.target.value));
  $('#sizeSw').addEventListener('change', (e) => sBq.setSize(e.target.value));
  $('[data-tidy]').addEventListener('click', () => sBq.tidy());
  $('[data-clear]').addEventListener('click', () => { sBq.clear(); limitEl.textContent = ''; });
  // card
  const cTo = $('#cTo');
  const cMsg = $('#cMsg');
  const cFrom = $('#cFrom');
  const cardPrev = $('#cardPrev');
  function updateCard() {
    $('[data-c-to]').textContent = cTo.value.trim() ? `For ${cTo.value.trim()},` : '';
    $('[data-c-msg]').textContent = cMsg.value || 'Your message appears here, written by hand.';
    $('[data-c-from]').textContent = cFrom.value.trim() ? `with love, ${cFrom.value.trim()}` : '';
    $('#cMsgN').textContent = `${cMsg.value.length} / 180`;
  }
  [cTo, cMsg, cFrom].forEach((i) => i.addEventListener('input', updateCard));
  $('#cardSw').addEventListener('change', (e) => cardPrev.style.setProperty('--cc', CARDC[e.target.value].c));
  updateCard();
  let customN = 0;
  $('[data-add-custom]').addEventListener('click', (e) => {
    const P = studioPrice();
    if (!P.n) return;
    const parts = Object.keys(P.c).map((t) => `${P.c[t]} ${F.FL[t].name.toLowerCase()}`).join(', ');
    const card = { to: cTo.value.trim(), msg: cMsg.value.trim() || 'No message', from: cFrom.value.trim() };
    S.cart.push({ key: `custom-${Date.now()}-${++customN}`, qty: 1, custom: { name: `Your ${P.size.name.toLowerCase()} bouquet`, desc: `${parts} · ${F.WRAPS[sBq.wrap].name.toLowerCase()} paper, ${F.RIBBONS[sBq.ribbon].name.toLowerCase()} ribbon${card.to ? ` · card for ${card.to}` : ''}`, price: P.total, svg: sBq.snapshot(), card } });
    save();
    syncCart();
    burst(e.currentTarget);
    bump(cartBtn);
    toast(`Your bouquet (${omr(P.total)}) is in the cart.`, { label: 'View cart', fn: openCart });
  });
  sBq.setRecipe(PRESETS.blush.r.map(([t, n]) => [t, n]), true);
  sBq.setRibbon('sage');
  updateStudio();

  /* ---------------- subscription ---------------- */
  const PLANS = [
    { id: 'weekly', n: 'Every week', d: 'Fresh on the same day every week', p: 12, every: 7, save: 'Best value' },
    { id: 'fortnight', n: 'Every two weeks', d: 'A lighter rhythm, still always fresh', p: 13.5, every: 14 },
    { id: 'monthly', n: 'Once a month', d: 'A treat at the start of each month', p: 15, every: 28 },
  ];
  $('#plans').innerHTML = PLANS.map((p, i) => `<label class="plan">${p.save ? `<span class="save">${p.save}</span>` : ''}<input type="radio" name="plan" value="${p.id}" ${i === 0 ? 'checked' : ''}><i aria-hidden="true"></i><b>${p.n}</b><span>${p.d}</span><span class="price">${omr(p.p)}<small>per delivery</small></span></label>`).join('');
  const STYLES = {
    seasonal: { n: 'Seasonal surprise', weeks: [[['ranunculus', 4], ['eucalyptus', 2], ['gyp', 2]], [['tulip', 5], ['eucalyptus', 2]], [['desert', 3], ['bougain', 2], ['eucalyptus', 2]], [['peony', 3], ['gyp', 3]]], wraps: ['kraft', 'news', 'terra', 'blush'] },
    pastel: { n: 'Soft pastels', weeks: [[['rose-blush', 4], ['gyp', 3]], [['peony', 3], ['eucalyptus', 2]], [['ranunculus', 3], ['rose-white', 2], ['gyp', 2]], [['rose-blush', 3], ['jasmine', 2], ['eucalyptus', 2]]], wraps: ['blush', 'ivory', 'blush', 'sage'] },
    bold: { n: 'Bold and bright', weeks: [[['rose-red', 5], ['eucalyptus', 2]], [['bougain', 3], ['desert', 3]], [['tulip', 5], ['ranunculus', 2]], [['desert', 3], ['rose-red', 3]]], wraps: ['terra', 'kraft', 'news', 'kraft'] },
    green: { n: 'Mostly green', weeks: [[['eucalyptus', 5], ['gyp', 2]], [['eucalyptus', 4], ['rose-white', 2]], [['eucalyptus', 4], ['jasmine', 3]], [['eucalyptus', 4], ['lily', 1]]], wraps: ['sage', 'ivory', 'sage', 'news'] },
  };
  let subStyle = 'seasonal';
  $('#subStyle').innerHTML = Object.keys(STYLES).map((k) => `<button class="chip" type="button" data-style="${k}" aria-pressed="${k === subStyle}">${STYLES[k].n}</button>`).join('');
  const weekCache = {};
  function subState() {
    const plan = PLANS.find((p) => p.id === ($('input[name="plan"]:checked') || {}).value) || PLANS[0];
    const big = $('#subSize').value === 'abundant';
    const dow = +$('#subDay').value;
    const now = muscat();
    let first = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 2));
    while (first.getUTCDay() !== dow) first = new Date(first.getTime() + 864e5);
    const dates = [0, 1, 2, 3].map((i) => new Date(first.getTime() + i * plan.every * 864e5));
    return { plan, big, dates, price: plan.p + (big ? 6 : 0) };
  }
  function renderSubs() {
    const st = subState();
    const sty = STYLES[subStyle];
    $('#weeks').innerHTML = st.dates.map((d, i) => {
      const k = `${subStyle}-${i}-${st.big}`;
      if (!weekCache[k]) weekCache[k] = F.bouquetSVG({ recipe: sty.weeks[i].map(([t, n]) => [t, st.big ? n * 2 : n]), wrap: sty.wraps[i], ribbon: ['blush', 'sage', 'terra', 'gold'][i], seed: 30 + i, size: st.big ? 'grand' : 'classic' });
      return `<li class="wk">${weekCache[k]}<b>${DOW[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}</b><span>${sty.weeks[i].map(([t]) => F.FL[t].name.toLowerCase()).join(', ')}</span></li>`;
    }).join('');
    $('[data-sub-price]').textContent = omr(st.price);
    $('[data-sub-line]').textContent = `per delivery, ${st.plan.n.toLowerCase()}. Delivery is free. Skip or pause any time.`;
  }
  $('#subsForm').addEventListener('change', () => { $('[data-sub-done]').innerHTML = ''; renderSubs(); });
  $('#subsForm').addEventListener('submit', (e) => e.preventDefault());
  $('#subStyle').addEventListener('click', (e) => {
    const b = e.target.closest('[data-style]');
    if (!b) return;
    subStyle = b.dataset.style;
    $$('#subStyle .chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
    $('[data-sub-done]').innerHTML = '';
    renderSubs();
  });
  $('[data-sub-go]').addEventListener('click', (e) => {
    const st = subState();
    const d = st.dates[0];
    $('[data-sub-done]').innerHTML = `<div class="done"><b>Your first flowers arrive ${DOWL[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]}.</b><p>On a live site this would set up your subscription (${st.plan.n.toLowerCase()}, ${omr(st.price)} per delivery), send a confirmation by email and SMS, and remind you two days before each delivery so you can skip it. You would pay on delivery or by card on a secure payment page.</p><p class="demo-note">Demo: nothing is sent and no payment is taken.</p></div>`;
    burst(e.currentTarget);
  });
  renderSubs();

  /* ---------------- care tabs + vase life ---------------- */
  const tabs = $$('[role="tab"]');
  const selTab = (t, focus) => {
    tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $(`#${x.getAttribute('aria-controls')}`).hidden = !on; });
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selTab(t));
    t.addEventListener('keydown', (e) => {
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); selTab(tabs[j], true); }
    });
  });
  const LIFE = {
    'rose-blush': ['Roses', 'Re-cut every two days and they open beautifully.'],
    tulip: ['Tulips', 'Tulips keep growing in the vase and bend towards light. Turn the vase daily.'],
    peony: ['Peonies', 'Peonies open fully on day two or three. Enjoy the show.'],
    lily: ['Lilies', 'Pinch off the orange pollen as each flower opens, it stains.'],
    desert: ['Desert rose', 'Our local favourite. Keep it cool and out of direct sun.'],
    eucalyptus: ['Eucalyptus', 'Lasts longest of all, and dries beautifully afterwards.'],
    jasmine: ['Jasmine', 'Short-lived but the scent fills a whole room. Mist the buds.'],
  };
  const lifePick = $('#lifePick');
  lifePick.innerHTML = Object.keys(LIFE).map((k) => `<button class="chip" type="button" data-life="${k}" aria-pressed="${k === 'peony'}">${LIFE[k][0]}</button>`).join('');
  const setLife = (k) => {
    const [a, b] = F.FL[k].life;
    $('[data-life-days]').textContent = `${a}–${b} days`;
    $('[data-life-bar]').style.setProperty('--w', `${(b / 18) * 100}%`);
    $('[data-life-tip]').textContent = LIFE[k][1];
    $('#lifeIcon use').setAttribute('href', `#fh-${k}`);
    $$('#lifePick .chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.life === k)));
  };
  lifePick.addEventListener('click', (e) => { const b = e.target.closest('[data-life]'); if (b) setLife(b.dataset.life); });
  setLife('peony');

  const mapSwitch = $('.map-switch');
  mapSwitch.onclick = () => {
    const open = $('.map').classList.toggle('show-map');
    mapSwitch.setAttribute('aria-pressed', String(open));
    mapSwitch.textContent = open ? 'View studio ↗︎' : 'View map ↗︎';
  };
  const reveal = (nodes) => {
    if (reduced()) return;
    nodes.forEach((node,i) => node.animate([
      {opacity:0,transform:'translateY(14px) scale(.94)'},
      {opacity:1,transform:'none'}
    ], {duration:480,delay:i*65,fill:'backwards',easing:'ease-out'}));
  };
  new MutationObserver(() => reveal($$('.wk'))).observe($('#weeks'),{childList:true});
  lifePick.addEventListener('click',()=>reveal([$('#lifeIcon'),$('.life-out p')]));
  $$('.tab').forEach(tab=>tab.addEventListener('click',()=>reveal($$('[role="tabpanel"]:not([hidden]) li'))));
  const entrance = new IntersectionObserver(entries => entries.forEach(entry=>{
    if (!entry.isIntersecting) return;
    entrance.unobserve(entry.target);
    reveal(Array.from(entry.target.children));
  }),{threshold:.08});
  $$('.occ-grid,.how,.trust,.fl-grid,.foot-grid,#weeks').forEach(el=>entrance.observe(el));

  /* ---------------- newsletter ---------------- */
  $('#news').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#newsEmail').value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    $('#newsEmail').setAttribute('aria-invalid', String(!ok));
    $('[data-news-msg]').textContent = ok ? `Thank you. On a live site, ${v} would get next month’s letter from the studio. Demo: nothing is sent.` : 'Please enter a full email address, like name@example.com.';
  });

  syncWish();
  syncCart();
})();

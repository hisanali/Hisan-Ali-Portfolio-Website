// Saat Atelier: the page. Language, chapters, the configurator panel, the shop, the bag, checkout and forms.
(() => {
  const SA = window.SA, html = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { /* private mode: fine */ } },
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let lang = 'en';
  const S = () => SA.STR[lang];
  const ar = () => lang === 'ar';
  const money = (n) => SA.fmt(n, lang);
  const nm = (o) => (ar() ? o.ar : o.en);
  SA.labelName = (id) => (SA.LABS[id] ? SA.LABS[id][ar() ? 1 : 0] : id);
  const narrow = matchMedia('(max-width: 600px)');
  const labText = () => document.querySelectorAll('.lab').forEach((el) => { const t = (narrow.matches ? SA.LABS_S : SA.LABS)[el.dataset.lab]; el.textContent = t ? t[ar() ? 1 : 0] : el.dataset.lab; });
  narrow.addEventListener('change', () => labText());

  /* ================= language ================= */
  const EN = {};
  $$('[data-i]').forEach((el) => { if (!(el.dataset.i in EN)) EN[el.dataset.i] = el.innerHTML; });
  $$('[data-ia]').forEach((el) => el.dataset.ia.split(',').forEach((pair) => { const [a, k] = pair.split(':'); if (!(k in EN)) EN[k] = el.getAttribute(a) || ''; }));
  const tr = (k) => (ar() && SA.AR[k] != null ? SA.AR[k] : EN[k]);
  function applyLang() {
    html.lang = lang; html.dir = ar() ? 'rtl' : 'ltr';
    $$('[data-i]').forEach((el) => { const v = tr(el.dataset.i); if (v != null && el.innerHTML !== v) el.innerHTML = v; });
    $$('[data-ia]').forEach((el) => el.dataset.ia.split(',').forEach((pair) => { const [a, k] = pair.split(':'); el.setAttribute(a, tr(k)); }));
    const lt = $('#lang-t'); lt.textContent = ar() ? 'English' : 'العربية'; lt.lang = ar() ? 'en' : 'ar';
    $('#lang').setAttribute('aria-label', S().langTo);
    labText();
    setMenu(false);
    buildRail(); buildOptions(); renderCaption(true); renderGrid(); renderBag(); updatePrice(); estimate(); fillTimes();
    if (SA.gl === false) drawFallback(true);
    SA.emit('lang', lang);
  }
  $('#lang').addEventListener('click', () => { lang = ar() ? 'en' : 'ar'; store.set('saat-lang', lang); applyLang(); });

  /* ================= header ================= */
  const hd = $('#hd'), burger = $('#burger'), nav = $('#nav');
  function setMenu(open) {
    hd.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? S().menuC : S().menuO);
    document.body.classList.toggle('lock', open);
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && hd.classList.contains('menu-open')) { setMenu(false); burger.focus(); } });
  // the part of the pinned stage still below the screen (the demo bar pushes it down at the very top)
  let cutPx = -1;
  const onScrollHd = () => {
    hd.classList.toggle('is-solid', scrollY > 40);
    const st = document.getElementById('stage'), c = Math.max(0, Math.round(st.getBoundingClientRect().bottom - innerHeight));
    const v = Math.min(c, 60); if (v !== cutPx) { cutPx = v; st.style.setProperty('--cut', v + 'px'); }
  };
  addEventListener('resize', onScrollHd);
  addEventListener('scroll', onScrollHd, { passive: true }); onScrollHd();
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]'); if (!g) return;
    e.preventDefault(); setMenu(false); goChapter(+g.dataset.go);
  });

  /* ================= toast ================= */
  const toastEl = $('#toast'); let toastT = 0;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2600); }

  /* ================= chapters, captions, rail ================= */
  const stage = $('#stage'), film = $('#film');
  // the configurator sheet's height, so the step control can sit just above it on phones
  if (window.ResizeObserver) new ResizeObserver(() => stage.style.setProperty('--sheet', $('#cfg').offsetHeight + 'px')).observe($('#cfg'));
  let chapter = 0;
  function buildRail() {
    $('#rail').innerHTML = SA.chapters.map((c, i) => `<li><button type="button" data-ch="${i}"${i === chapter ? ' aria-current="step"' : ''}><span>${ar() ? c.ar : c.name}</span><i aria-hidden="true"></i></button></li>`).join('');
  }
  $('#rail').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) goChapter(+b.dataset.ch); });
  $('#st-prev').addEventListener('click', () => goChapter(chapter - 1));
  $('#st-next').addEventListener('click', () => goChapter(chapter + 1));
  $('#start-film').addEventListener('click', () => goChapter(1));
  function goChapter(i) {
    i = Math.max(0, Math.min(SA.chapters.length - 1, i));
    if (SA.film) SA.film.go(i);
    if (html.classList.contains('film-stepped') || SA.gl === false) { const r = film.getBoundingClientRect(); if (r.top < -2 || r.top > 80) film.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); }
  }
  function renderCaption(force) {
    const c = SA.chapters[chapter], cap = SA.CAPS[c.id][lang];
    const set = () => { $('#cap-k').textContent = `${String(chapter + 1).padStart(2, '0')} · ${cap[0]}`; $('#cap-t').textContent = cap[1]; $('#cap-x').textContent = cap[2]; };
    const capEl = $('#cap');
    if (force || reduce.matches) set();
    else { capEl.classList.add('swap'); clearTimeout(capEl._t); capEl._t = setTimeout(() => { set(); capEl.classList.remove('swap'); }, 180); }
    $$('#rail button').forEach((b, i) => { if (i === chapter) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    $('#st-l').textContent = `${chapter + 1} / ${SA.chapters.length}`;
    $('#st-prev').disabled = chapter === 0; $('#st-next').disabled = chapter === SA.chapters.length - 1;
    stage.dataset.ch = c.id;
    const open = c.id === 'build', cfg = $('#cfg');
    cfg.dataset.open = open ? '1' : '0'; cfg.inert = !open;
  }
  document.addEventListener('sa:chapter', (e) => { if (e.detail.index !== chapter) { chapter = e.detail.index; renderCaption(); } });
  // the hero clock: Muscat time
  const clock = () => { const d = new Date(Date.now() + 4 * 3600e3); $('#hero-clock').textContent = `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`; };
  clock(); setInterval(clock, 15000);

  /* ================= the illustrated film (no WebGL) ================= */
  const fb = $('#fb');
  let fbView = 'front', fbKey = '';
  function drawFallback(force) {
    const c = SA.chapters[chapter], key = `${c.id}|${fbView}|${JSON.stringify(SA.cfg)}|${lang}`;
    if (!force && key === fbKey) return; fbKey = key;
    const wasSame = fb.dataset.ch === c.id;
    fb.innerHTML = SA.art.scene(c.id, SA.cfg, fbView);
    fb.dataset.ch = c.id;
    if (!wasSame && !reduce.matches) { fb.classList.remove('in'); void fb.offsetWidth; fb.classList.add('in'); }
  }
  function startFallback() {
    if (SA.film && SA.gl !== false) return;
    html.classList.add('no-gl'); html.classList.remove('gl-on');
    const qs = new URLSearchParams(location.search);
    let p = qs.has('p') ? Math.min(1, Math.max(0, parseFloat(qs.get('p')) || 0)) : 0;
    const nearest = () => { let b = 0, bd = 9; SA.chapters.forEach((c, i) => { const d = Math.abs(c.p - p); if (d < bd) { bd = d; b = i; } }); return b; };
    const sync = () => { const i = nearest(); stage.style.setProperty('--p', p.toFixed(3)); if (i !== chapter) { chapter = i; renderCaption(); SA.emit('chapter', { index: i, id: SA.chapters[i].id }); } drawFallback(); };
    SA.film = {
      p: () => p,
      setP(v) { p = Math.min(1, Math.max(0, v)); sync(); },
      go(i) { p = SA.chapters[Math.max(0, Math.min(SA.chapters.length - 1, i))].p; sync(); },
      turn(dx) { if (Math.abs(dx) > 0.01) { fbView = fbView === 'back' ? 'front' : 'back'; syncViews(fbView); drawFallback(); } },
      view(v) { fbView = v === 'free' ? fbView : v; drawFallback(); },
      wrist() { drawFallback(true); },
      render() { drawFallback(); },
    };
    sync(); drawFallback(true);
  }
  document.addEventListener('sa:gl', (e) => { if (e.detail === false) startFallback(); });
  document.addEventListener('sa:config', () => { if (SA.gl === false) drawFallback(); });
  if (SA.gl === false) startFallback();
  // if the 3D module never starts at all (blocked script, very old browser), fall back after load
  addEventListener('load', () => setTimeout(() => { if (!SA.film) { SA.gl = false; startFallback(); } }, 2500));

  /* ================= tabs (configurator and care guide) ================= */
  function tabs(list) {
    const ts = $$('[role="tab"]', list), vert = list.getAttribute('aria-orientation') === 'vertical';
    const pick = (t, focus) => {
      ts.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
      if (focus) t.focus();
    };
    ts.forEach((t, i) => {
      t.type = 'button';
      t.addEventListener('click', () => pick(t));
      t.addEventListener('keydown', (e) => {
        const rtl = ar() && !vert;
        const nextK = vert ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight', prevK = vert ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';
        let j = -1;
        if (e.key === nextK) j = (i + 1) % ts.length; else if (e.key === prevK) j = (i - 1 + ts.length) % ts.length;
        else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = ts.length - 1;
        if (j >= 0) { e.preventDefault(); pick(ts[j], true); }
      });
    });
  }
  $$('[role="tablist"]').forEach(tabs);

  /* ================= configurator ================= */
  function buildOptions() {
    $$('#cfg .opt[data-opt]').forEach((fs) => {
      const key = fs.dataset.opt, legend = fs.querySelector('legend').outerHTML;
      const sw = SA.OPT[key].some((o) => o.sw);
      fs.innerHTML = legend + `<div class="ops${sw ? ' ops-sw' : ''}">` + SA.OPT[key].map((o) => {
        const id = `o-${key}-${o.id}`, on = String(SA.cfg[key]) === String(o.id);
        const add = o.add ? `<small>+${money(o.add).replace('OMR ', '')}</small>` : '';
        return `<input type="radio" class="sr-r" name="o-${key}" id="${id}" value="${o.id}"${on ? ' checked' : ''}><label for="${id}" class="op">${o.sw ? `<i style="--c:${o.sw}" aria-hidden="true"></i>` : ''}<span>${ar() ? o.ar : o.en}</span>${add}</label>`;
      }).join('') + '</div>';
    });
  }
  $('#cfg').addEventListener('change', (e) => {
    const r = e.target; if (r.type !== 'radio' || !r.name.startsWith('o-')) return;
    const key = r.name.slice(2); SA.set({ [key]: key === 'size' ? +r.value : r.value });
    if (key === 'strap' || key === 'metal' || key === 'size') { /* keep the current view */ }
  });
  function updatePrice() { $('#cfg-price').textContent = money(SA.priceOf(SA.cfg)); }
  document.addEventListener('sa:config', updatePrice);
  // engraving: type, and the watch turns over to show it
  let engT = 0;
  $('#eng-in').addEventListener('input', (e) => { clearTimeout(engT); const v = e.target.value; engT = setTimeout(() => SA.set({ engraving: v }), 160); setView('back'); });
  // views
  function syncViews(v) { $$('.vb').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v))); $('#wrist-row').hidden = v !== 'wrist'; }
  function setView(v) { if (SA.film) SA.film.view(v); syncViews(v); }
  $$('.vb').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
  $('#turn-l').addEventListener('click', () => { if (SA.film) SA.film.turn(-0.6, 0); });
  $('#turn-r').addEventListener('click', () => { if (SA.film) SA.film.turn(0.6, 0); });
  const wristIn = $('#wrist-in');
  wristIn.addEventListener('input', () => { const v = +wristIn.value; $('#wrist-out').textContent = S().wrist(v); if (SA.film) SA.film.wrist(v); });
  $('#cfg-fold').addEventListener('click', (e) => {
    const b = e.currentTarget, open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open)); $('#cfg').classList.toggle('folded', !open);
  });
  $('#cfg-add').addEventListener('click', () => {
    const cfg = { ...SA.cfg };
    addLine({ id: 'bespoke', v: 'cfg', cfg, qty: 1, key: 'bespoke:' + JSON.stringify(cfg) });
    toast(S().addedCfg); openBag();
  });

  /* ================= shop ================= */
  const P = SA.PRODUCTS, byId = Object.fromEntries(P.map((p) => [p.id, p]));
  let saved = new Set(store.get('saat-saved', [])), cat = 'all', q = '', sort = 'feat', savedOnly = false;
  const varOf = (p, v) => (p.vars ? p.vars.find((x) => x[0] === v) || p.vars[0] : null);
  const cfgOf = (p, v) => ({ ...p.cfg, ...(p.cat === 'watch' && v && !p.bespoke ? { dial: v } : {}) });
  function priceOf(p, v) {
    if (p.cat === 'watch') return SA.priceOf(cfgOf(p, v));
    const x = varOf(p, v); return x && x[4] ? x[4] : p.price;
  }
  const stockOf = (p, v) => { const x = varOf(p, v); return x ? x[3] : 0; };
  function stockText(p, v) {
    const n = stockOf(p, v);
    if (p.cat === 'watch') return n === 0 ? { t: S().made, k: 'made' } : n <= 2 ? { t: S().low(n), k: 'low' } : { t: S().inStock, k: 'ok' };
    if (n === 0) return { t: S().out, k: 'out' };
    return n <= 3 ? { t: S().low(n), k: 'low' } : { t: S().inStock, k: 'ok' };
  }
  const canBuy = (p, v) => p.cat === 'watch' || stockOf(p, v) > 0;
  const maxQty = (p, v) => (p.cat === 'watch' ? 3 : Math.min(10, stockOf(p, v)));
  const ACC_COL = { walnut: '#5a3b26', black: '#1f1c1a', cognac: '#94532a', navy: '#1e2b45' };
  function artOf(p, v, small) {
    const A = SA.art, x = varOf(p, v);
    if (p.cat === 'watch') return A.watch(p.bespoke && v === 'cfg' ? SA.cfg : cfgOf(p, x && x[0]), { vb: small ? '-25 -32 50 64' : '-31 -48 62 96' });
    switch (p.art) {
      case 'strap': return A.ACC.strap(A.STRAP[x[0]] || '#4a2c1d');
      case 'winder': case 'roll': return A.ACC[p.art](ACC_COL[x[0]] || '#5a3b26');
      case 'gift': return A.ACC.gift(x[4]);
      default: return A.ACC[p.art]();
    }
  }
  function visible() {
    const s = q.trim().toLowerCase();
    let list = P.filter((p) => (cat === 'all' || p.cat === cat) && (!savedOnly || saved.has(p.id)) && (!s || (p.en.join(' ') + ' ' + p.ar.join(' ') + ' ' + p.cat).toLowerCase().includes(s)));
    if (sort === 'lo') list.sort((a, b) => priceOf(a) - priceOf(b));
    else if (sort === 'hi') list.sort((a, b) => priceOf(b) - priceOf(a));
    else if (sort === 'name') list.sort((a, b) => nm(a)[0].localeCompare(nm(b)[0], lang));
    else list.sort((a, b) => a.feat - b.feat);
    return list;
  }
  function renderGrid() {
    const list = visible();
    $('#grid').innerHTML = list.map((p) => {
      const n = nm(p), v = p.vars ? p.vars[0][0] : null, st = stockText(p, v), on = saved.has(p.id);
      const pr = p.bespoke ? `<span class="from">${S().from}</span> ${money(SA.BASE)}` : (p.id === 'giftcard' ? `<span class="from">${S().from}</span> ${money(priceOf(p))}` : money(priceOf(p, v)));
      return `<li class="card" data-id="${p.id}">
        <div class="card-art${p.cat === 'watch' ? ' is-w' : ''}">${artOf(p, v)}</div>
        <button type="button" class="heart" data-save="${p.id}" aria-pressed="${on}" aria-label="${S().save(n[0])}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16.5s-6.5-3.9-6.5-8.3A3.6 3.6 0 0 1 10 6a3.6 3.6 0 0 1 6.5 2.2c0 4.4-6.5 8.3-6.5 8.3Z"/></svg></button>
        <div class="card-b">
          <h3>${n[0]}</h3>
          <p class="card-d">${n[1]}</p>
          <p class="card-p">${pr}</p>
          <p class="stock st-${st.k}">${p.bespoke ? S().made : st.t}</p>
          <div class="card-a">
            ${p.bespoke ? `<button type="button" class="btn btn-gold btn-s" data-go="8">${S().build}</button>` : `<button type="button" class="btn btn-ghost btn-s" data-qv="${p.id}" aria-label="${S().quick}: ${n[0]}">${S().quick}</button><button type="button" class="btn btn-gold btn-s" data-add="${p.id}"${canBuy(p, v) ? '' : ' disabled'} aria-label="${S().add}: ${n[0]}">${S().add}</button>`}
          </div>
        </div></li>`;
    }).join('');
    $('#empty').hidden = list.length > 0;
    $('#count').textContent = S().count(list.length);
    $('#saved-n').textContent = saved.size;
  }
  $('#q').addEventListener('input', (e) => { q = e.target.value; renderGrid(); });
  $('#sort').addEventListener('change', (e) => { sort = e.target.value; renderGrid(); });
  $$('.chip[data-cat]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.cat; $$('.chip[data-cat]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); renderGrid(); }));
  $('#saved-only').addEventListener('click', (e) => { savedOnly = !savedOnly; e.currentTarget.setAttribute('aria-pressed', String(savedOnly)); renderGrid(); });
  $('#clear-f').addEventListener('click', () => {
    cat = 'all'; q = ''; savedOnly = false; $('#q').value = ''; $('#saved-only').setAttribute('aria-pressed', 'false');
    $$('.chip[data-cat]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.cat === 'all'))); renderGrid(); $('#q').focus();
  });
  $('#grid').addEventListener('click', (e) => {
    const h = e.target.closest('[data-save]'), a = e.target.closest('[data-add]'), qv = e.target.closest('[data-qv]');
    if (h) {
      const id = h.dataset.save; if (saved.has(id)) saved.delete(id); else saved.add(id);
      store.set('saat-saved', [...saved]); h.setAttribute('aria-pressed', String(saved.has(id))); $('#saved-n').textContent = saved.size;
      toast(saved.has(id) ? S().savedT : S().unsavedT);
      if (savedOnly) { renderGrid(); $('#saved-only').focus(); }
    } else if (a) {
      const p = byId[a.dataset.add], v = p.vars[0][0];
      addLine({ id: p.id, v, qty: 1, key: p.id + ':' + v }); toast(S().added(nm(p)[0])); bump();
    } else if (qv) openQV(byId[qv.dataset.qv], qv);
  });

  /* ================= dialogs ================= */
  function openDlg(d) { if (!d.open) { d.showModal(); document.body.classList.add('lock'); } }
  function closeDlg(d) { if (d.open) d.close(); }
  $$('dialog').forEach((d) => {
    d.addEventListener('close', () => { if (!$$('dialog').some((x) => x.open)) document.body.classList.remove('lock'); if (d._ret && document.contains(d._ret)) d._ret.focus(); });
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) closeDlg(d); });
  });

  /* quick view */
  const qvD = $('#qv'); let qvP = null, qvV = null, qvQ = 1;
  function openQV(p, from) {
    qvP = p; qvV = p.vars ? p.vars[0][0] : null; qvQ = 1; qvD._ret = from;
    renderQV(); openDlg(qvD);
  }
  function renderQV() {
    const p = qvP, n = nm(p), st = stockText(p, qvV);
    $('#qv-art').innerHTML = artOf(p, qvV); $('#qv-art').classList.toggle('is-w', p.cat === 'watch');
    $('#qv-k').textContent = tr({ watch: 'cWatch', strap: 'cStrap', acc: 'cAcc', gift: 'cGift' }[p.cat]).replace('&amp;', '&');
    $('#qv-t').textContent = n[0]; $('#qv-d').textContent = n[1];
    $('#qv-p').textContent = money(priceOf(p, qvV) * qvQ);
    $('#qv-vl').textContent = S().variant[p.cat];
    $('#qv-var').innerHTML = `<legend id="qv-vl">${S().variant[p.cat]}</legend><div class="ops ops-sw">` + p.vars.map((x) => {
      const id = `qv-${x[0]}`, sw = p.cat === 'watch' ? SA.art.DIAL[x[0]][0] : SA.art.STRAP[x[0]] || ACC_COL[x[0]] || '';
      return `<input type="radio" class="sr-r" name="qv-v" id="${id}" value="${x[0]}"${x[0] === qvV ? ' checked' : ''}><label class="op" for="${id}">${sw ? `<i style="--c:${sw}" aria-hidden="true"></i>` : ''}<span>${ar() ? x[2] : x[1]}</span>${!canBuy(p, x[0]) ? `<small>${S().outShort}</small>` : ''}</label>`;
    }).join('') + '</div>';
    $('#qv-s').textContent = st.t; $('#qv-s').className = `stock st-${st.k}`;
    $('#qv-q').textContent = qvQ;
    $('#qv-m').disabled = qvQ <= 1; $('#qv-pl').disabled = qvQ >= maxQty(p, qvV);
    $('#qv-add').disabled = !canBuy(p, qvV);
    $('#qv-3d').hidden = p.cat !== 'watch';
  }
  $('#qv-var').addEventListener('change', (e) => { if (e.target.name === 'qv-v') { qvV = e.target.value; qvQ = Math.max(1, Math.min(qvQ, maxQty(qvP, qvV) || 1)); renderQV(); $('#qv-' + qvV).focus(); } });
  $('#qv-m').addEventListener('click', () => { qvQ = Math.max(1, qvQ - 1); renderQV(); });
  $('#qv-pl').addEventListener('click', () => { qvQ = Math.min(maxQty(qvP, qvV), qvQ + 1); renderQV(); });
  $('#qv-add').addEventListener('click', () => { addLine({ id: qvP.id, v: qvV, qty: qvQ, key: qvP.id + ':' + qvV }); toast(S().added(nm(qvP)[0])); closeDlg(qvD); bump(); });
  $('#qv-3d').addEventListener('click', () => { qvD._ret = null; SA.set(cfgOf(qvP, qvV)); buildOptions(); closeDlg(qvD); goChapter(8); });

  /* ================= bag ================= */
  let lines = store.get('saat-bag', []).filter((l) => byId[l.id]);
  let promo = store.get('saat-promo', false), dlvMode = 'courier';
  const bagD = $('#bag');
  const unit = (l) => (l.cfg ? SA.priceOf(l.cfg) : priceOf(byId[l.id], l.v));
  const saveBag = () => { store.set('saat-bag', lines); store.set('saat-promo', promo); };
  function addLine(l) {
    const ex = lines.find((x) => x.key === l.key), p = byId[l.id];
    if (ex) ex.qty = Math.min(l.cfg ? 3 : maxQty(p, l.v), ex.qty + l.qty); else lines.push(l);
    saveBag(); renderBag();
  }
  function totals(mode = dlvMode) {
    const sub = lines.reduce((s, l) => s + unit(l) * l.qty, 0), disc = promo ? Math.round(sub * 0.1) : 0;
    const dlv = !lines.length || mode === 'pickup' || sub - disc >= 300 ? 0 : 4;
    return { sub, disc, dlv, total: sub - disc + dlv };
  }
  function sumHTML(t, mode) {
    return `<div><dt>${S().sub}</dt><dd>${money(t.sub)}</dd></div>` + (t.disc ? `<div class="disc"><dt>${S().disc}</dt><dd>− ${money(t.disc)}</dd></div>` : '') +
      `<div><dt>${mode === 'pickup' ? S().pickup : S().dlv}</dt><dd>${t.dlv ? money(t.dlv) : S().dlvFree}</dd></div><div class="tot"><dt>${S().total}</dt><dd>${money(t.total)}</dd></div>`;
  }
  function lineName(l) {
    const p = byId[l.id];
    if (l.cfg) { const m = SA.OPT.metal.find((o) => o.id === l.cfg.metal); return S().pTitle(`${ar() ? m.ar : m.en} ${l.cfg.size}`); }
    return nm(p)[0];
  }
  function lineSub(l) {
    if (l.cfg) {
      const c = l.cfg, f = (k) => { const o = SA.OPT[k].find((x) => String(x.id) === String(c[k])); return o ? (ar() ? o.ar : o.en) : ''; };
      return [f('dial'), f('texture'), f('numerals'), f('hands'), f('strap')].join(' · ') + (c.engraving ? ` · ${S().engr}: “${c.engraving.replace(/[<>&"]/g, '')}”` : '');
    }
    const x = varOf(byId[l.id], l.v); return x ? (ar() ? x[2] : x[1]) : '';
  }
  function renderBag() {
    const n = lines.reduce((s, l) => s + l.qty, 0);
    $('#bag-n').textContent = n; $('#bag-n').classList.toggle('on', n > 0);
    $('#bag-open').setAttribute('aria-label', S().bagA(n));
    $('#bag-empty').hidden = lines.length > 0; $('#bag-ft').hidden = !lines.length;
    $('#lines').innerHTML = lines.map((l, i) => {
      const p = byId[l.id], name = lineName(l), max = l.cfg ? 3 : maxQty(p, l.v);
      return `<li class="line"><div class="line-art${p.cat === 'watch' ? ' is-w' : ''}">${l.cfg ? SA.art.watch(l.cfg, { vb: '-25 -32 50 64' }) : artOf(p, l.v, true)}</div>
        <div class="line-b"><p class="line-n">${name}</p><p class="line-v">${lineSub(l)}</p>
        <div class="line-r"><div class="qty qty-s" role="group" aria-label="${S().qty}: ${name}"><button type="button" data-q="${i}" data-d="-1" aria-label="${S().less(name)}"${l.qty <= 1 ? ' disabled' : ''}>−</button><output>${l.qty}</output><button type="button" data-q="${i}" data-d="1" aria-label="${S().more(name)}"${l.qty >= max ? ' disabled' : ''}>+</button></div>
        <p class="line-p">${money(unit(l) * l.qty)}</p></div>
        <button type="button" class="lnk line-x" data-rm="${i}" aria-label="${S().remove(name)}">${ar() ? 'إزالة' : 'Remove'}</button></div></li>`;
    }).join('');
    const t = totals('courier');
    $('#sum').innerHTML = sumHTML(t, 'courier');
    const left = 300 - (t.sub - t.disc);
    $('#free').textContent = left > 0 ? S().freeLeft(money(left)) : S().freeOk;
    $('#promo-in').value = promo ? 'SAAT10' : $('#promo-in').value;
  }
  $('#lines').addEventListener('click', (e) => {
    const q1 = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q1) { const i = +q1.dataset.q, d = +q1.dataset.d; lines[i].qty += d; saveBag(); renderBag(); const again = $(`[data-q="${i}"][data-d="${d}"]`); (again && !again.disabled ? again : $(`[data-q="${i}"][data-d="${-d}"]`))?.focus(); }
    if (rm) { lines.splice(+rm.dataset.rm, 1); saveBag(); renderBag(); ($('#lines button') || $('#bag .x')).focus(); }
  });
  $('#promo').addEventListener('submit', (e) => {
    e.preventDefault(); const v = $('#promo-in').value.trim().toUpperCase();
    if (!v && promo) { promo = false; $('#promo-m').textContent = S().promoOff; }
    else if (v === 'SAAT10') { promo = true; $('#promo-m').textContent = S().promoOk; }
    else { promo = false; $('#promo-m').textContent = S().promoBad; }
    saveBag(); renderBag();
  });
  function openBag() { bagD._ret = $('#bag-open'); renderBag(); openDlg(bagD); }
  $('#bag-open').addEventListener('click', openBag);
  function bump() { const b = $('#bag-open'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }

  /* ================= checkout ================= */
  const coD = $('#co'), coF = $('#co-form');
  let step = 1;
  const tomorrow = () => { const d = new Date(Date.now() + 4 * 3600e3 + 864e5); return d.toISOString().slice(0, 10); };
  const SLOTS = ['10:00', '10:45', '11:30', '12:15', '16:30', '17:15', '18:00', '18:45', '19:30', '20:15'];
  function fillTimes() { ['#ft-time', '#co-time'].forEach((s) => { const el = $(s), v = el.value; el.innerHTML = SLOTS.map((t) => `<option>${t}</option>`).join(''); if (v) el.value = v; }); }
  ['#ft-date', '#co-date'].forEach((s) => { $(s).min = tomorrow(); });
  $('#to-co').addEventListener('click', () => { closeDlg(bagD); coD._ret = $('#bag-open'); step = 1; coF.hidden = false; $('#co-done').hidden = true; showStep(); openDlg(coD); });
  coF.addEventListener('change', (e) => { if (e.target.name === 'dlv') { dlvMode = e.target.value; $('#dlv-courier').hidden = dlvMode !== 'courier'; $('#dlv-pickup').hidden = dlvMode !== 'pickup'; } });
  function showStep() {
    $$('.co-p', coF).forEach((p) => { p.hidden = +p.dataset.step !== step; });
    $$('#co-steps li').forEach((li, i) => { if (i + 1 === step) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); li.classList.toggle('done', i + 1 < step); });
    $('#co-back').hidden = step === 1;
    $('#co-next').textContent = step === 4 ? S().place : S().next;
    $('#co-err').hidden = true;
    if (step === 4) review();
    const first = $(`.co-p[data-step="${step}"] input, .co-p[data-step="${step}"] select`, coF);
    if (first && coD.open) first.focus();
  }
  $('#co-back').addEventListener('click', () => { step = Math.max(1, step - 1); showStep(); });
  function check(fields, errEl) {
    let bad = null, msg = S().req;
    fields.forEach((el) => {
      let ok = el.value.trim() !== '';
      if (ok && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) { ok = false; msg = S().mail; }
      if (ok && el.type === 'tel' && el.value.replace(/\D/g, '').length < 8) { ok = false; msg = S().phone; }
      if (ok && el.type === 'date' && el.min && el.value < el.min) { ok = false; msg = S().date; }
      el.setAttribute('aria-invalid', String(!ok)); if (!ok && !bad) bad = el;
    });
    if (bad) { errEl.textContent = msg; errEl.hidden = false; bad.focus(); return false; }
    errEl.hidden = true; return true;
  }
  function review() {
    const t = totals(), pay = $('input[name="pay"]:checked', coF), payTxt = pay.closest('label').querySelector('b').textContent;
    const where = dlvMode === 'courier' ? `${S().rvTo}: ${$('#co-addr').value.replace(/[<>&]/g, '')}, ${$('#co-area').value}` : `${S().rvPick}: ${$('#co-date').value} · ${$('#co-time').value}`;
    $('#review').innerHTML = `<h3>${S().rvItems}</h3><ul>${lines.map((l) => `<li><span>${l.qty} × ${lineName(l)}</span><span>${money(unit(l) * l.qty)}</span></li>`).join('')}</ul>
      <dl class="sum">${sumHTML(t, dlvMode)}</dl>
      <p>${where}</p><p>${S().rvPay}: ${payTxt}</p>`;
  }
  coF.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('#co-err');
    if (step === 1 && !check([$('#co-name'), $('#co-phone'), $('#co-mail')], err)) return;
    if (step === 2) {
      if (dlvMode === 'courier' && !check([$('#co-addr')], err)) return;
      if (dlvMode === 'pickup' && !check([$('#co-date')], err)) return;
    }
    if (step < 4) { step++; showStep(); return; }
    const o = 'SA-' + String(Math.floor(Date.now() / 1000) % 100000).padStart(5, '0');
    const name = $('#co-name').value.trim().replace(/[<>&"]/g, '');
    const how = dlvMode === 'courier' ? S().howCourier : S().howPickup($('#co-date').value, $('#co-time').value);
    coF.hidden = true; const done = $('#co-done'); done.innerHTML = S().done(o, name, how); done.hidden = false; done.focus();
    $$('#co-steps li').forEach((li) => { li.classList.add('done'); li.removeAttribute('aria-current'); });
    lines = []; promo = false; saveBag(); renderBag(); coF.reset(); dlvMode = 'courier'; $('#dlv-courier').hidden = false; $('#dlv-pickup').hidden = true;
  });

  /* ================= service estimate and request ================= */
  const BASEP = { full: [85, 110, 21], reg: [20, 25, 3], polish: [35, 45, 7], glass: [40, 55, 5] };
  function estimate() {
    const m = $('#sv-model').value, t = $('#sv-type').value, fast = $('#sv-fast').checked, war = $('#sv-war');
    war.disabled = m !== 'sa'; if (m !== 'sa') war.checked = false;
    const b = BASEP[t]; let price = b[m === 'sa' ? 0 : 1], days = b[2];
    if (fast) { price = Math.round(price * 1.3); days = Math.ceil(days / 2); }
    const covered = war.checked && (t === 'full' || t === 'reg');
    const d = days >= 14 ? S().weeks(Math.round(days / 7)) : S().days(days);
    $('#est-out').innerHTML = S().est(money(price), d, covered);
  }
  ['#sv-model', '#sv-type', '#sv-fast', '#sv-war'].forEach((s) => $(s).addEventListener('change', estimate));
  $('#svc-form').addEventListener('submit', (e) => {
    e.preventDefault(); if (!check([$('#sv-name'), $('#sv-phone')], $('#svc-err'))) return;
    const ok = $('#svc-ok'); ok.innerHTML = S().svcOk($('#sv-name').value.trim().replace(/[<>&"]/g, '')); ok.hidden = false; ok.focus();
  });
  $('#fit-form').addEventListener('submit', (e) => {
    e.preventDefault(); if (!check([$('#ft-date'), $('#ft-name'), $('#ft-phone')], $('#fit-err'))) return;
    const ok = $('#fit-ok'); ok.innerHTML = S().fitOk($('#ft-name').value.trim().replace(/[<>&"]/g, ''), $('#ft-date').value, $('#ft-time').value); ok.hidden = false; ok.focus();
  });

  /* ================= the calibre drawing ================= */
  $('#cal-art').innerHTML = `<svg viewBox="-20 -20 40 40" aria-hidden="true" focusable="false"><circle r="19.4" fill="#2a2724"/><circle r="18.6" fill="#8f949a"/>${SA.art.movement('cal', true)}</svg>`;

  /* ================= start ================= */
  lang = store.get('saat-lang', 'en') === 'ar' ? 'ar' : 'en';
  if (new URLSearchParams(location.search).get('lang') === 'ar') lang = 'ar';
  applyLang();
  $('#wrist-out').textContent = S().wrist(+wristIn.value);
})();

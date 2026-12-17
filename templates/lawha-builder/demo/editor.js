/* Lawha — the editor. The site is plain data (see blocks.js); every change edits that data,
   records one history step, saves to this browser and redraws the page inside the frame. */
(function () {
  'use strict';
  var B = window.LawhaBlocks;
  var sharedCode = new URLSearchParams(location.search).get('d');
  var shared = sharedCode !== null;
  var KEY = 'lawha:site:v1', SEEN = 'lawha:coach:v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var escA = function (s) { return esc(s).replace(/"/g, '&quot;'); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var SAFE = /^(https?:|mailto:|tel:|#|\/)/i;

  var frame = $('#frame'), holder = $('#holder'), stage = $('#stage');
  var doc, win, root, bar, ibar, addBtn, dropEl, dropB, txt;
  var site, cur = 0, renaming = null, themeEl, fontEl, sel = null, selB = null, selPic = null, mode = 'edit', device = 'desktop', scale = 1, insertAt = null;
  var hist = { s: [], i: -1 }, commitT = 0;

  var I = {
    grip: '<svg viewBox="0 0 12 16"><circle cx="3" cy="3" r="1.4"/><circle cx="9" cy="3" r="1.4"/><circle cx="3" cy="8" r="1.4"/><circle cx="9" cy="8" r="1.4"/><circle cx="3" cy="13" r="1.4"/><circle cx="9" cy="13" r="1.4"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    dup: '<svg viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 5.5v-1a1 1 0 0 0-1-1h-9a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h1"/></svg>',
    del: '<svg viewBox="0 0 24 24"><path d="M4.5 7h15M10 11v6M14 11v6M6.5 7l.8 11.2a2 2 0 0 0 2 1.8h5.4a2 2 0 0 0 2-1.8L17.5 7M9 7V4.8a.8.8 0 0 1 .8-.8h4.4a.8.8 0 0 1 .8.8V7"/></svg>',
    set: '<svg viewBox="0 0 24 24"><path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24"><path d="M4 4l16 16M9.9 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a15 15 0 0 1-2.7 3.4M6.3 7.6A15 15 0 0 0 2.5 12S6 18.5 12 18.5c1.500 0 2.900-.4 4.100-1"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
    photo: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="M4 17l4.5-4.500 3.500 3.500 3-3 5 5"/></svg>',
    upload: '<svg viewBox="0 0 24 24"><path d="M12 16V5M7.5 9.5 12 5l4.5 4.500M5 19h14"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M4 9a8 8 0 0 1 14-3.5L20 8M20 4v4h-4M20 15a8 8 0 0 1-14 3.500L4 16M4 20v-4h4"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/></svg>',
    text: '<svg viewBox="0 0 24 24"><path d="M5 7V5h14v2M12 5v14M9 19h6"/></svg>',
    drag: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M12 3 9 6M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg>',
    layout: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M10 10v10"/></svg>',
    b_heading: '<svg viewBox="0 0 24 24"><path d="M6 5v14M18 5v14M6 12h12"/></svg>',
    b_text: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    b_button: '<svg viewBox="0 0 24 24"><rect x="3" y="7.5" width="18" height="9" rx="4.5"/><path d="M9 12h6"/></svg>',
    b_list: '<svg viewBox="0 0 24 24"><path d="M9 7h11M9 12h11M9 17h11M4 7l1 1 1.5-2M4 12l1 1 1.5-2M4 17l1 1 1.5-2"/></svg>',
    b_divider: '<svg viewBox="0 0 24 24"><path d="M3 12h18M7 7h10M7 17h10"/></svg>',
    b_space: '<svg viewBox="0 0 24 24"><path d="M4 5h16M4 19h16M12 8v8M9.5 10.5 12 8l2.5 2.500M9.5 13.5 12 16l2.5-2.500"/></svg>'
  };
  I.b_picture = I.photo;
  I.pen = '<svg viewBox="0 0 24 24"><path d="M4 20l1-4.500L16.500 4a1.800 1.800 0 0 1 2.500 0l1 1a1.800 1.800 0 0 1 0 2.500L8.500 19 4 20ZM14.500 6l3.500 3.500"/></svg>';

  /* ── data ──────────────────────────────────────────────────── */
  var secs = function () { return site.pages[cur].sections; };
  var byId = function (id) { return secs().filter(function (s) { return s.id === id; })[0]; };
  var indexOf = function (id) { return secs().map(function (s) { return s.id; }).indexOf(id); };
  var defOf = function (s) { return B.defs[s.type]; };
  // The rows a section may sit in: after a pinned header, before a pinned footer.
  function range() {
    var l = secs(), a = 0, b = l.length;
    if (l[0] && defOf(l[0]).pinned === 'top') a = 1;
    if (l[b - 1] && defOf(l[b - 1]).pinned === 'bottom') b -= 1;
    return [a, b];
  }
  function valid(d) {
    try {
      return d && d.v === 1 && Array.isArray(d.pages) && d.pages.length > 0 && d.pages.every(function (p) {
        return p && p.id && Array.isArray(p.sections) && p.sections.length > 1 && p.sections.every(function (x) { return x && x.id && B.defs[x.type] && x.props; });
      });
    } catch (e) { return false; }
  }
  // Every page shows the same header and footer: after reading saved data, point them all at one object again.
  function link(d) {
    var a = d.pages[0].sections, h = a[0], f = a[a.length - 1];
    d.pages.forEach(function (p) { p.sections[0] = h; p.sections[p.sections.length - 1] = f; });
    return d;
  }
  // Sites saved by an earlier version get the fields that were added since.
  function upgrade(d) {
    if (!d.logo) d.logo = { img: null, h: 40 };
    d.theme = Object.assign(B.theme0(), d.theme || {});
    if (!d.tpl) d.tpl = 'sahab';
    d.pages.forEach(function (p) {
      if (!p.name) p.name = 'Page';
      p.sections.forEach(function (x) {
        var f = B.defs[x.type];
        if (f.pinned || x.type === 'contact') x.props = Object.assign(f.defaults(), x.props);
        if (x.type === 'quotes') B.prepareQuotes(x.props);
        if (x.type === 'hero') prepareHero(x, x.variant, d);
        if (!f.variants.some(function (v) { return v.id === x.variant; })) x.variant = f.variants[0].id;
      });
    });
    return d;
  }
  function load() { try { var d = JSON.parse(localStorage.getItem(KEY)); return valid(d) ? upgrade(link(d)) : null; } catch (e) { return null; } }
  var draftFailed = false, pictureFailures = new Set(), pendingPictures = new Set();
  function saveStatus() {
    var ids = Safe.pictures(site);
    var failed = draftFailed || ids.some(function (id) { return pictureFailures.has(id); });
    var pending = commitT || ids.some(function (id) { return pendingPictures.has(id); });
    $('#save-warning').hidden = !failed;
    statusEl.classList.toggle('is-busy', !!pending);
    statusEl.classList.toggle('is-error', failed);
    $('span', statusEl).textContent = failed ? 'Not saved' : pending ? 'Saving…' : 'Saved on this device';
  }
  function store(j) {
    if (shared) return;
    try { localStorage.setItem(KEY, j); draftFailed = false; }
    catch (e) { draftFailed = true; }
    saveStatus();
  }
  function setPath(o, path, v) { var k = path.split('.'); for (var i = 0; i < k.length - 1; i++) o = o[k[i]]; o[k[k.length - 1]] = v; }
  function getPath(o, path) { return path.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); }

  /* ── uploaded pictures: kept in this browser, outside the undo history ── */
  var Media = (function () {
    var db = null;
    function open() {
      return new Promise(function (res) {
        try {
          var r = indexedDB.open('lawha', 1);
          r.onupgradeneeded = function () { r.result.createObjectStore('media'); };
          r.onsuccess = function () { db = r.result; res(); };
          r.onerror = r.onblocked = function () { res(); };
        } catch (e) { res(); }
      });
    }
    function all() {
      return new Promise(function (res) {
        if (!db) return res([]);
        try {
          var out = [], c = db.transaction('media').objectStore('media').openCursor();
          c.onsuccess = function () { var k = c.result; if (k) { out.push([k.key, k.value]); k.continue(); } else res(out); };
          c.onerror = function () { res(out); };
        } catch (e) { res([]); }
      });
    }
    function put(id, blob) {
      B.media[id] = URL.createObjectURL(blob);
      pendingPictures.add(id);
      function finish(ok) {
        pendingPictures.delete(id);
        if (!ok) pictureFailures.add(id);
        saveStatus();
      }
      try {
        var tx = db.transaction('media', 'readwrite');
        tx.oncomplete = function () { finish(true); };
        tx.onabort = function () { finish(false); };
        tx.objectStore('media').put(blob, id);
      } catch (e) { finish(false); }
    }
    function drop(id) { if (db) try { db.transaction('media', 'readwrite').objectStore('media').delete(id); } catch (e) {} }
    return { open: open, all: all, put: put, drop: drop };
  })();
  // Shrink a photo to a sensible size before keeping it.
  function shrink(file, max, square) {
    return new Promise(function (res, rej) {
      if (!/^image\//.test(file.type)) return rej();
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var w = im.naturalWidth, h = im.naturalHeight;
        if (!w || !h) { URL.revokeObjectURL(url); return rej(); }
        var k = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
        var width = c.width, height = c.height;
        if (square) c.width = c.height = Math.max(width, height);
        c.getContext('2d').drawImage(im, (c.width-width)/2, (c.height-height)/2, width, height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { if (b) res(b); else rej(); }, 'image/webp', 0.86);
      };
      im.onerror = function () { URL.revokeObjectURL(url); rej(); };
      im.src = url;
    });
  }
  var picker = document.createElement('input');
  picker.type = 'file'; picker.accept = 'image/*'; picker.hidden = true; picker.id = 'lw-file'; document.body.appendChild(picker);
  var pickFn = null;
  picker.addEventListener('change', function () { var f = picker.files[0]; picker.value = ''; if (f && pickFn) pickFn(f); });
  function pick(fn) { pickFn = fn; picker.click(); }
  function keep(file, max, square) {
    return shrink(file, max, square).then(function (blob) { var id = 'm' + Math.random().toString(36).slice(2, 10); Media.put(id, blob); return id; },
      function () { toast('That file could not be read as a picture'); return null; });
  }
  function setPic(sid, key, file) {
    return keep(file, 1800).then(function (id) {
      var s = id && byId(sid); if (!s) return;
      var old = getPath(s.props, key) || {};
      setPath(s.props, key, { art: old.art || 0, img: id, x: 50, y: 50, z: 1, alt: old.sample ? '' : old.alt || '' });
      commit(); render(); dismissCoach();
    });
  }
  function setLogo(file) { return keep(file, 800).then(function (id) { if (!id) return; site.logo = { img: id, h: (site.logo && site.logo.h) || 40 }; commit(); render(); }); }

  /* ── history and saving ────────────────────────────────────── */
  var statusEl = $('#status');
  function busy() { statusEl.classList.add('is-busy'); $('span', statusEl).textContent = 'Saving…'; }
  function commit() {
    clearTimeout(commitT); commitT = 0;
    var j = JSON.stringify(site);
    if (j !== hist.s[hist.i]) {
      hist.s.length = hist.i + 1; hist.s.push(j);
      if (hist.s.length > 120) hist.s.shift();
      hist.i = hist.s.length - 1;
      store(j);
    }
    saveStatus(); histUI();
  }
  function soon() { busy(); clearTimeout(commitT); commitT = setTimeout(commit, 700); }
  function flush() { if (commitT) commit(); }
  function step(d) {
    flush();
    var n = hist.i + d;
    if (n < 0 || n >= hist.s.length) return;
    var old = site, was = old.pages[cur] ? old.pages[cur].id : '';
    hist.i = n; site = link(JSON.parse(hist.s[n])); store(hist.s[n]);
    var to = pageAfter(old, site, was);
    if (to !== cur) { cur = to; goal = null; win.scrollTo(0, 0); }
    renaming = null;
    if (sel && !byId(sel)) sel = null;
    selB = null; selPic = null;
    hideToast(); render(); histUI(); syncName();
  }
  // After undo or redo, show the page where something changed.
  function pageAfter(a, b, was) {
    var mid = function (p) { return JSON.stringify([p.name, p.sections.slice(1, -1)]); }, old = {}, here = -1, changed = -1;
    a.pages.forEach(function (p) { old[p.id] = mid(p); });
    b.pages.forEach(function (p, i) { if (p.id === was) here = i; if (changed < 0 && old[p.id] !== mid(p)) changed = i; });
    if (here > -1 && (changed < 0 || old[was] !== mid(b.pages[here]))) return here;
    return changed > -1 ? changed : Math.min(cur, b.pages.length - 1);
  }
  function histUI() { $('#undo').disabled = hist.i <= 0; $('#redo').disabled = hist.i >= hist.s.length - 1; }

  /* ── drawing the page ──────────────────────────────────────── */
  var slidePositions = {}, previewPositions = {}, unmountControls;
  var editorTitle = document.title, editorIcon = $('link[rel="icon"]').href;
  function draw() {
    document.title = mode === 'preview' ? window.LawhaExport.tabTitle(site, cur) : editorTitle;
    var icon = $('link[rel="icon"]'), src = mode === 'preview' && site.favicon && B.media[site.favicon.img];
    if (icon.href !== (src || editorIcon)) icon.href = src || editorIcon;
    var empty = mode === 'edit' && secs().every(function (s) { return s.hidden; });
    $('#first-add').hidden = !empty;
    document.body.classList.toggle('blank-start', empty && site.pages.length === 1 && secs().length === 2);
    if (unmountControls) unmountControls();
    var ctx = B.context(site, cur), y = goal && performance.now() - goal.t < 800 ? goal.y : win.scrollY;
    applyTheme();
    var targets = mode === 'preview' && B.linkTargets(site);
    root.innerHTML = secs().map(function (s) {
      if (targets && s.hidden) return '';
      var html = B.html(s, ctx);
      return targets ? B.visitorLinks(html, targets) : html;
    }).join('');
    unmountControls = window.LawhaInteractions(root, {
      edit: mode === 'edit', positions: mode === 'edit' ? slidePositions : previewPositions,
      changed: function (id) { if (mode === 'edit') select(id); }
    });
    decorate();
    win.scrollTo(0, y);
    chrome();
  }
  function render() { draw(); if (!shared) { pagesUI(); layers(); inspector(); styleUI(); } }
  function applyTheme() {
    var css = ':root{' + B.themeCSS(site.theme) + '}', u = B.fontURL(site.theme);
    if (themeEl.textContent !== css) themeEl.textContent = css;
    var ar = site.theme.dir === 'rtl', de = doc.documentElement;
    if (de.dir !== (ar ? 'rtl' : 'ltr')) { de.dir = ar ? 'rtl' : 'ltr'; de.lang = ar ? 'ar' : 'en'; }
    if (fontEl.getAttribute('href') !== u) { fontEl.setAttribute('href', u); fontEl.onload = function () { if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(chrome); }; }
  }
  // A smooth scroll that survives the page being redrawn while it is still moving.
  var goal = null;
  function glide(top) {
    top = Math.max(0, Math.round(top));
    goal = { y: top, t: performance.now() };
    win.scrollTo({ top: top, behavior: reduced() ? 'auto' : 'smooth' });
  }
  function decorate() {
    if (shared) $$('a[href]', root).forEach(function (a) {
      if (!a.getAttribute('href').startsWith('#')) a.rel = 'ugc nofollow noopener noreferrer';
    });
    var edit = mode === 'edit';
    $$('[data-edit]', root).forEach(function (el) {
      if (edit) { el.setAttribute('contenteditable', 'true'); el.spellcheck = false; } else el.removeAttribute('contenteditable');
    });
    $$('a, svg', root).forEach(function (el) { el.setAttribute('draggable', 'false'); });
    if (edit) $$('.pic', root).forEach(function (f) {
      var b = doc.createElement('button');
      b.type = 'button'; b.className = 'lw-ui lw-swap'; b.setAttribute('contenteditable', 'false');
      b.innerHTML = I.photo + '<span>Change picture</span>';
      f.appendChild(b);
    });
    marks();
  }
  function secEl(id) { return root.querySelector('[data-sid="' + id + '"]'); }
  function itemEl(sid, path, i) { var s = secEl(sid); return s && s.querySelector('[data-stack="' + path + '"] > [data-i="' + i + '"]'); }
  function picEl(sid, key) { var s = secEl(sid); return s && s.querySelector('[data-pic="' + key + '"]'); }
  function marks() {
    $$('.is-sel, .is-blk, .is-pic', root).forEach(function (n) { n.classList.remove('is-sel', 'is-blk', 'is-pic'); });
    if (mode !== 'edit' || !sel) return;
    var el = secEl(sel); if (el) el.classList.add('is-sel');
    var it = selB && itemEl(sel, selB.path, selB.i); if (it) it.classList.add('is-blk');
    var p = selPic && picEl(sel, selPic); if (p) p.classList.add('is-pic');
  }

  // The floating bars that sit on the selected section and the selected item.
  function chrome() {
    var el = mode === 'edit' && sel && secEl(sel), s = el && byId(sel);
    if (!el || s.hidden) { bar.hidden = addBtn.hidden = ibar.hidden = true; return; }
    var d = defOf(s), i = indexOf(sel), r = range();
    bar.hidden = false;
    bar.classList.toggle('is-pinned', !!d.pinned);
    $('.lw-name', bar).textContent = d.name;
    $('[data-a=up]', bar).disabled = i <= r[0];
    $('[data-a=down]', bar).disabled = i >= r[1] - 1;
    var short = el.offsetHeight < 150, above = d.pinned === 'bottom';
    bar.style.top = (short ? el.offsetTop + el.offsetHeight + (above ? 8 : 24) : el.offsetTop + 12) + 'px';
    if (short && above) bar.style.top = Math.max(0, el.offsetTop - 52) + 'px';
    addBtn.hidden = false;
    addBtn.dataset.at = above ? i : i + 1;
    addBtn.style.top = (above ? el.offsetTop : el.offsetTop + el.offsetHeight) + 'px';

    var it = selB && itemEl(sel, selB.path, selB.i);
    if (!it) { ibar.hidden = true; return; }
    var l = getPath(s.props, selB.path) || [], lim = limits(s, selB.path), b = it.getBoundingClientRect();
    ibar.hidden = false;
    $('.lw-name', ibar).textContent = itemName(s, selB.path, selB.i);
    $('[data-a=prev]', ibar).disabled = selB.i <= 0;
    $('[data-a=next]', ibar).disabled = selB.i >= l.length - 1;
    $('[data-a=dup]', ibar).disabled = l.length >= lim[1];
    $('[data-a=del]', ibar).disabled = l.length <= lim[0];
    // Measure after canvas scaling. The item toolbar is anchored at its bottom edge.
    var section = bar.getBoundingClientRect(), item = ibar.getBoundingClientRect(), gap = 8;
    var left = Math.max(gap, Math.min(b.left, doc.documentElement.clientWidth - item.width - gap));
    var bottom = Math.max(b.top - gap, item.height + gap - win.scrollY);
    if (left + item.width + gap > section.left && bottom + gap > section.top &&
        bottom - item.height < section.bottom + gap) {
      var beside = section.left - item.width - gap;
      if (beside >= gap && beside + item.width > b.left + gap) left = beside;
      else bottom = section.bottom + gap + item.height;
    }
    ibar.style.left = left + 'px';
    ibar.style.top = (bottom + win.scrollY) + 'px';
  }

  function select(id, o) {
    o = o || {};
    if (id && !byId(id)) id = null;
    var changed = sel !== id;
    sel = id; selB = id && o.b ? o.b : null; selPic = id && o.pic ? o.pic : null;
    if (changed) setTarget(null);
    marks();
    if (o.show && sel) reveal(sel);
    chrome(); if (changed) layers(); inspector(o.pic || o.b ? 'content' : o.tab);
    $('#dock-inspect').disabled = !sel;
  }
  function reveal(id) {
    var el = secEl(id); if (!el) return;
    var r = el.getBoundingClientRect(), vh = win.innerHeight;
    if (r.top < 0 || r.top > vh * 0.6) glide(el.offsetTop - 70);
  }
  var reduced = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /* ── changes to sections ───────────────────────────────────── */
  function add(type, at, variant) {
    var r = range(), l = secs();
    if (at == null) at = sel && !defOf(byId(sel)).pinned ? indexOf(sel) + 1 : sel && indexOf(sel) === 0 ? r[0] : r[1];
    at = Math.max(r[0], Math.min(r[1], at));
    var prev = l[at - 1], s = B.fresh(type, site);
    if (type === 'quotes') { B.prepareQuotes(s.props); if (!variant) variant = 'portraits'; }
    if (type === 'contact' && !variant) variant = 'enquiry';
    if (variant) { s.variant = variant; if (type === 'hero') prepareHero(s, variant, site); }
    if (type === 'hero' && variant === 'panorama') {
      Object.assign(s.props, { eyebrow: 'Island escapes · Mallorca', title: 'Wild <i>Coast</i>',
        text: 'Private walks along the cliffs and hidden coves of the Tramuntana.', cta: 'Plan a walk',
        cta2: 'View gallery', note: '', pic: B.samplePicture('coast-trail') });
    }
    if (type === 'hero' && variant === 'product') {
      s.background = '#d1fa39';
      Object.assign(s.props, { title:'VOLT', text:'Aero Flux 01', eyebrow:'Performance running   /   001',
        note:'Silver mesh  ·  Citrus', cta:'Reserve a pair ↗︎', cta2:'View details', pic:B.samplePicture('volt') });
    }
    if (type === 'hero' && variant === 'kinetic') {
      Object.assign(s.props, { title:'Printed<br>still.', text:'Now set<br>in motion.', eyebrow:'Nine independent poster editions.',
        note:'Available as limited prints.', cta:'Contact studio ↗︎', cta2:'Explore prints ↓', pic:B.samplePicture('print0') });
    }
    if (type === 'hero' && variant === 'estate') {
      Object.assign(s.props, { eyebrow: 'Private residence  /  Mallorca', title: 'Casa Sol',
        text: 'A retreat on the Mediterranean', note: 'Deià, Spain   ·   2026', cta: 'Enquire',
        cta2: 'View gallery', pic: B.samplePicture('villa') });
    }
    if (type === 'hero' && variant === 'campaign') {
      Object.assign(s.props, { eyebrow: 'Orris   /   Paris', title: 'Ambre <i>Noir</i>',
        text: 'Smoked cedar, black iris and amber.', cta: 'Discover the scent',
        cta2: 'Collection', note: 'Eau de parfum   ·   100 ml', pic: B.samplePicture('orris') });
    }
    // alternate the background with the section above, so a new one is easy to tell apart
    s.tone = prev && prev.tone === 'paper' && type !== 'stats' ? 'tint' : 'paper';
    l.splice(at, 0, s);
    commit(); sel = s.id; selB = selPic = null; setTarget(null); render();
    var el = secEl(s.id); el.classList.add('is-new'); reveal(s.id);
    $('#dock-inspect').disabled = false;
    return s;
  }
  function move(id, to) {
    var l = secs(), from = indexOf(id), r = range();
    to = Math.max(r[0], Math.min(r[1] - 1, to));
    if (from < 0 || to === from || defOf(l[from]).pinned) return;
    l.splice(to, 0, l.splice(from, 1)[0]);
    commit(); render(); reveal(id);
  }
  function dup(id) {
    var s = byId(id); if (!s || defOf(s).pinned) return;
    var c = clone(s); c.id = B.uid();
    secs().splice(indexOf(id) + 1, 0, c);
    commit(); sel = c.id; selB = selPic = null; render(); secEl(c.id).classList.add('is-new'); reveal(c.id);
  }
  function del(id) {
    var s = byId(id); if (!s || defOf(s).pinned) return;
    var i = indexOf(id), l = secs(), r;
    l.splice(i, 1); r = range();
    var next = l[Math.min(i, r[1] - 1)];
    sel = next && !defOf(next).pinned ? next.id : null; selB = selPic = null;
    commit(); render();
    toast(defOf(s).name + ' removed', 'Undo', function () { step(-1); });
    $('#dock-inspect').disabled = !sel;
  }
  function hide(id) { var s = byId(id); if (!s) return; s.hidden = !s.hidden; commit(); render(); }
  function makeSlide(design, i) {
    var gallery = B.fresh('gallery', design).props;
    var item = gallery.items[i % gallery.items.length];
    return { eyebrow: gallery.eyebrow, title: item.title, text: item.meta, pic: clone(item.pic) };
  }
  // Keep the opening slide in the original hero fields, so any layout can reuse it.
  function prepareHero(s, variant, design) {
    if (B.isSlideshow(variant)) {
      var extra = Array.isArray(s.props.slides) ? s.props.slides.filter(function (p) { return p && typeof p === 'object' && !Array.isArray(p); }).slice(0, 7) : [];
      s.props.slides = extra.length ? extra : [makeSlide(design, 0), makeSlide(design, 1)];
    }
    if (variant === 'diptych' && !s.props.secondPic) s.props.secondPic = makeSlide(design, 1).pic;
    B.prepareHeroPictures(s.props, variant);
  }
  function editSlides(s, action) {
    var p = s.props, opening = { eyebrow: p.eyebrow, title: p.title, text: p.text, pic: p.pic };
    var all = [opening].concat(p.slides), i = slidePositions[s.id] || 0;
    if (action === 'add' && all.length < 8) { all.push(makeSlide(site, all.length - 1)); i = all.length - 1; }
    else if (action === 'remove' && all.length > 2) { all.splice(i, 1); i = Math.min(i, all.length - 1); }
    else if (action === 'earlier' && i > 0) { all.splice(i - 1, 0, all.splice(i, 1)[0]); i--; }
    else if (action === 'later' && i < all.length - 1) { all.splice(i + 1, 0, all.splice(i, 1)[0]); i++; }
    else return;
    Object.assign(p, all.shift());
    p.slides = all;
    slidePositions[s.id] = i;
    selB = selPic = null;
    commit(); render();
  }
  function patch(id, k, v) {
    var s = byId(id); if (!s || s[k] === v) return;
    if (s.type === 'custom' && k === 'variant') {   // fewer columns: fold the extra ones into the last that stays
      var n = v === 'one' ? 1 : v === 'three' ? 3 : 2, c = s.props.cols;
      for (var j = c.length - 1; j >= n; j--) { c[n - 1] = c[n - 1].concat(c[j]); c[j] = []; }
      while (c.length < 3) c.push([]);
      selB = null;
    }
    if (s.type === 'hero' && k === 'variant') { prepareHero(s, v, site); selB = selPic = null; }
    if (s.type === 'quotes' && k === 'variant') { B.prepareQuotes(s.props); selB = selPic = null; }
    if ((s.type === 'contact' || s.type === 'footer') && k === 'variant') selPic = null;
    s[k] = v; commit(); render();
  }
  function items(id, d) {
    var s = byId(id), f = defOf(s), l = s.props.items;
    if (!f.item || !l) return;
    if (d > 0 && l.length < f.max) l.push(f.item(l.length, site));
    else if (d < 0 && l.length > f.min) l.pop();
    else return;
    if (s.type === 'quotes' && s.variant === 'portrait-slider') slidePositions[id] = d > 0 ? l.length - 1 : Math.min(slidePositions[id] || 0, l.length - 1);
    selB = selPic = null; commit(); render();
  }

  /* ── items and blocks inside a section ─────────────────────── */
  var isBlockStack = function (path) { return path === 'extra' || /^cols\.\d$/.test(path); };
  // [fewest, most, how to make a new one]
  function limits(s, path) {
    var d = defOf(s);
    if (path === 'items') return [d.min || 1, d.max || 12, function (i) { return d.item(i, site); }];
    if (/\.rows$/.test(path)) return [1, 12, function () { return { t: B.word(site, 'New point') }; }];
    return [0, 40, null];
  }
  function itemName(s, path, i) {
    if (isBlockStack(path)) { var b = (getPath(s.props, path) || [])[i]; return b && B.blocks[b.type] ? B.blocks[b.type].name : 'Block'; }
    if (/\.rows$/.test(path)) return 'Point';
    return { services: 'Service', steps: 'Step', stats: 'Number', gallery: 'Picture', prices: 'Package', quotes: 'Quote', faq: 'Question', team: 'Person', logos: 'Client', schedule: 'Session' }[s.type] || 'Item';
  }
  // The block a selection belongs to (a list row belongs to its list).
  function selBlock() {
    var s = sel && byId(sel); if (!s || !selB) return null;
    var path = selB.path, i = selB.i, m = /^(.*)\.(\d+)\.rows$/.exec(path);
    if (m) { path = m[1]; i = +m[2]; }
    if (!isBlockStack(path)) return null;
    var b = (getPath(s.props, path) || [])[i];
    return b ? { b: b, path: path, i: i } : null;
  }
  function bMove(d) {
    var s = byId(sel), l = getPath(s.props, selB.path), j = selB.i + d;
    if (!l || j < 0 || j >= l.length) return;
    l.splice(j, 0, l.splice(selB.i, 1)[0]); selB = { path: selB.path, i: j }; selPic = null;
    if (s.type === 'quotes' && selB.path === 'items') slidePositions[s.id] = j;
    commit(); render();
  }
  function bDup() {
    var s = byId(sel), l = getPath(s.props, selB.path), lim = limits(s, selB.path);
    if (!l || l.length >= lim[1]) return;
    var c = clone(l[selB.i]); if (c.id) c.id = B.uid(); if (c.key) c.key = false;
    l.splice(selB.i + 1, 0, c); selB = { path: selB.path, i: selB.i + 1 }; selPic = null;
    if (s.type === 'quotes' && selB.path === 'items') slidePositions[s.id] = selB.i;
    commit(); render();
  }
  function bDel() {
    var s = byId(sel), l = getPath(s.props, selB.path), lim = limits(s, selB.path);
    if (!l || l.length <= lim[0]) return;
    var name = itemName(s, selB.path, selB.i);
    l.splice(selB.i, 1); selB = null; selPic = null;
    commit(); render();
    toast(name + ' removed', 'Undo', function () { step(-1); });
  }
  // Where a block added by a click should go.
  function blockHome() {
    var s = sel && byId(sel), blk = selBlock();
    if (blk) return { sid: sel, path: blk.path, i: blk.i + 1 };
    if (!s || defOf(s).pinned) { var r = range(); s = secs()[r[1] - 1]; if (!s || defOf(s).pinned) return null; }
    var path = s.type === 'custom' ? 'cols.0' : 'extra';
    return { sid: s.id, path: path, i: (getPath(s.props, path) || []).length };
  }
  function putBlock(b, to) {
    var s = byId(to.sid); if (!s) return;
    if (to.path === 'extra' && !s.props.extra) s.props.extra = [];
    var l = getPath(s.props, to.path); if (!l) return;
    var i = Math.max(0, Math.min(l.length, to.i));
    l.splice(i, 0, b);
    sel = to.sid; selB = { path: to.path, i: i }; selPic = null;
    commit(); render();
    var el = itemEl(sel, to.path, i);
    if (el) { el.classList.add('is-new'); var r = el.getBoundingClientRect(); if (r.top < 60 || r.bottom > win.innerHeight - 40) glide(r.top + win.scrollY - win.innerHeight / 3); }
    $('#dock-inspect').disabled = false;
  }

  /* ── text ──────────────────────────────────────────────────── */
  // Keep only what a text field may hold: words, line breaks, bold, italic and safe links.
  function clean(node, plain) {
    if (plain) return esc(node.textContent.replace(/\s*\n\s*/g, ' '));
    var out = '';
    node.childNodes.forEach(function (n) {
      if (n.nodeType === 3) { out += esc(n.nodeValue); return; }
      if (n.nodeType !== 1 || n.classList.contains('lw-ui')) return;
      var t = n.tagName, inner = t === 'BR' ? '' : clean(n);
      if (t === 'BR') out += '<br>';
      else if (t === 'B' || t === 'STRONG') out += inner ? '<b>' + inner + '</b>' : '';
      else if (t === 'I' || t === 'EM') out += inner ? '<i>' + inner + '</i>' : '';
      else if (t === 'A') { var h = n.getAttribute('href') || ''; out += SAFE.test(h) ? '<a href="' + escA(h) + '">' + inner + '</a>' : inner; }
      else if (t === 'DIV' || t === 'P') out += (out ? '<br>' : '') + inner;
      else out += inner;
    });
    return out;
  }
  function onInput(e) {
    var el = e.target.closest && e.target.closest('[data-edit]'); if (!el) return;
    var sEl = el.closest('[data-sid]'), s = sEl && byId(sEl.dataset.sid); if (!s) return;
    var v = clean(el, el.hasAttribute('data-plain')).replace(/(<br>)+$/, '');
    if (!v && el.firstChild) el.textContent = '';   // drop the stray <br> an emptied field keeps, so the hint shows
    setPath(s.props, el.dataset.edit, v);
    if (el.matches('.product-stage > .h1')) el.parentNode.classList.toggle('long-title', B.strip(v).length > 4);
    soon(); chrome(); layersSoon(); dismissCoach();
  }
  function onKey(e) {
    if (mode === 'preview') return keys(e);
    var el = e.target.closest && e.target.closest('[data-edit]');
    if (el) {
      var mod = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
      if (e.key === 'Enter') {
        e.preventDefault();
        if (el.hasAttribute('data-multi') && !e.isComposing) doc.execCommand('insertLineBreak'); else el.blur();
      } else if (e.key === 'Escape') { el.blur(); win.getSelection().removeAllRanges(); }
      else if (mod && (k === 'b' || k === 'i' || k === 'u') && (el.hasAttribute('data-plain') || k === 'u')) e.preventDefault();
    }
    keys(e);
  }
  function onPaste(e) {
    var el = e.target.closest && e.target.closest('[data-edit]'); if (!el) return;
    e.preventDefault();
    var t = (e.clipboardData || window.clipboardData).getData('text/plain') || '';
    t = el.hasAttribute('data-multi') ? t.replace(/\r/g, '') : t.replace(/\s*[\r\n]+\s*/g, ' ');
    doc.execCommand('insertText', false, t);
  }

  // The little bar that appears over selected words.
  var txtRange = null;
  function txtField() {
    var s = win.getSelection(); if (!s.rangeCount || s.isCollapsed) return null;
    var n = s.anchorNode, el = n && (n.nodeType === 1 ? n : n.parentElement); el = el && el.closest('[data-edit]');
    return el && !el.hasAttribute('data-plain') && el.contains(s.focusNode) ? el : null;
  }
  function txtShow() {
    if (mode !== 'edit' || txt.classList.contains('is-link')) return;
    var el = txtField(); if (!el) { txt.hidden = true; return; }
    var r = win.getSelection().getRangeAt(0).getBoundingClientRect();
    if (!r.width && !r.height) { txt.hidden = true; return; }
    txt.hidden = false;
    var half = txt.offsetWidth * (parseFloat(getComputedStyle(doc.documentElement).getPropertyValue('--inv')) || 1) / 2 + 8;
    txt.style.left = Math.max(half, Math.min(doc.documentElement.clientWidth - half, r.left + r.width / 2)) + 'px';
    txt.style.top = (r.top + win.scrollY - 10) + 'px';
    $('[data-c=bold]', txt).setAttribute('aria-pressed', doc.queryCommandState('bold'));
    $('[data-c=italic]', txt).setAttribute('aria-pressed', doc.queryCommandState('italic'));
    $('[data-c=link]', txt).setAttribute('aria-pressed', !!linkAt());
  }
  function linkAt() { var s = win.getSelection(), n = s.anchorNode; n = n && (n.nodeType === 1 ? n : n.parentElement); return n && n.closest('a[href]:not([data-edit])'); }
  function txtLink(open) {
    txt.classList.toggle('is-link', open);
    $('.lw-tools', txt).hidden = open; $('.lw-linker', txt).hidden = !open;
    if (open) { var a = linkAt(), inp = $('input', txt); inp.value = a ? a.getAttribute('href') : ''; inp.focus(); }
  }
  function fixUrl(v) { v = String(v || '').trim(); if (v && !SAFE.test(v)) v = /@/.test(v) && !/\s/.test(v) ? 'mailto:' + v : 'https://' + v; return v; }
  function txtApply() {
    var v = fixUrl($('input', txt).value), s = win.getSelection();
    txtLink(false);
    if (!txtRange) return;
    s.removeAllRanges(); s.addRange(txtRange);
    if (v) doc.execCommand('createLink', false, v); else doc.execCommand('unlink');
    txtShow();
  }

  /* ── keys (same shortcuts whether focus is in the page or the panels) ── */
  function keys(e) {
    if (mode === 'preview') {
      if (!shared && e.key === 'Escape') setMode('edit');
      return;
    }
    var mod = e.metaKey || e.ctrlKey, k = e.key.toLowerCase(), t = e.target;
    var typing = t.closest && (t.closest('[data-edit]') || t.closest('input, textarea, select'));
    var field = t.closest && t.closest('input, textarea, select') && !t.closest('.lw-txt');
    if (mod && k === 'z' && !field) { e.preventDefault(); if (t.blur && t.closest('[data-edit]')) t.blur(); step(e.shiftKey ? 1 : -1); return; }
    if (mod && k === 'y' && !field) { e.preventDefault(); step(1); return; }
    if (typing || mode !== 'edit') return;
    if (e.key === 'Escape') { if (document.body.dataset.sheet) sheet(null); else if (selB || selPic) select(sel); else select(null); return; }
    if (!sel) return;
    var back = e.key === 'ArrowUp' || e.key === 'ArrowLeft', fwd = e.key === 'ArrowDown' || e.key === 'ArrowRight';
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); if (selB) bDel(); else del(sel); }
    else if (mod && k === 'd') { e.preventDefault(); if (selB) bDup(); else dup(sel); }
    else if (e.altKey && (back || fwd)) { e.preventDefault(); if (selB) bMove(back ? -1 : 1); else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') move(sel, indexOf(sel) + (back ? -1 : 1)); }
  }

  /* ── dragging ──────────────────────────────────────────────── */
  // Where would a section land if dropped at this height of the frame's window?
  function dropAt(y, skip) {
    var l = secs(), r = range(), kids = root.children;
    for (var i = r[0]; i < r[1]; i++) {
      if (l[i].hidden || l[i].id === skip) continue;
      var b = kids[i].getBoundingClientRect();
      if (y < b.top + b.height / 2) return i;
    }
    return r[1];
  }
  function dropShow(i, label) {
    if (i == null) { dropEl.hidden = true; return; }
    var l = secs(), kids = root.children, j = i;
    while (j < l.length && l[j].hidden) j++;
    var top = j < kids.length ? kids[j].offsetTop : root.offsetHeight;
    dropEl.hidden = false; dropEl.style.top = top + 'px';
    $('span', dropEl).textContent = label;
  }
  // Where would a block or an item land? `src` says what is being carried.
  function slotAt(x, y, src) {
    var st, sE;
    if (src.kind === 'item') { sE = secEl(src.sid); st = sE && sE.querySelector('[data-stack="' + src.path + '"]'); }
    else {
      var hit = doc.elementFromPoint(x, y); sE = hit && hit.closest('[data-sid]');
      if (!sE) return null;
      st = hit.closest('[data-stack][data-accept="block"]');
      if (!st) {
        var cols = $$('.stack.col', sE);
        if (cols.length) st = cols.reduce(function (a, c) { var r = c.getBoundingClientRect(), d = Math.abs(x - (r.left + r.width / 2)); return !a || d < a[1] ? [c, d] : a; }, null)[0];
        else st = sE.querySelector('.extra > .stack');
      }
    }
    if (!st) return null;
    var kids = Array.prototype.filter.call(st.children, function (k) { return k.hasAttribute('data-i') && k !== src.el; });
    var out = { sid: sE.dataset.sid, path: st.dataset.stack };
    if (!kids.length) {
      var r0 = st.getBoundingClientRect();
      if (r0.height < 4) { var w = sE.querySelector('.wrap').getBoundingClientRect(), sr = sE.getBoundingClientRect(); r0 = { left: w.left + 20, top: sr.bottom - 26, width: w.width - 40, height: 0 }; }
      out.i = 0; out.box = [r0.left, r0.top + r0.height / 2 - 1, r0.width, 3]; return out;
    }
    var best = null, bd = 1e9;
    kids.forEach(function (k) {
      var r = k.getBoundingClientRect(), dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = k; }
    });
    var b = best.getBoundingClientRect();
    var row = kids.some(function (k) { if (k === best) return false; var r = k.getBoundingClientRect(); return Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top) > Math.min(r.height, b.height) * 0.5; });
    var before = row ? x < b.left + b.width / 2 : y < b.top + b.height / 2;
    out.i = +best.dataset.i + (before ? 0 : 1);
    out.box = row ? [before ? b.left - 9 : b.right + 6, b.top, 3, b.height] : [b.left, before ? b.top - 10 : b.bottom + 7, b.width, 3];
    return out;
  }
  function slotShow(t) {
    if (!t) { dropB.hidden = true; return; }
    dropB.hidden = false;
    dropB.style.left = t.box[0] + 'px'; dropB.style.top = (t.box[1] + win.scrollY) + 'px'; dropB.style.width = t.box[2] + 'px'; dropB.style.height = t.box[3] + 'px';
  }
  var edgeY = null, edgeRaf = 0, edgeMove = null;
  function edgeScroll() {
    edgeRaf = 0; if (edgeMove == null) return;
    if (edgeY != null) {
      var vh = win.innerHeight, z = 90, v = 0;
      if (edgeY < z) v = -(z - edgeY) / z; else if (edgeY > vh - z) v = (edgeY - (vh - z)) / z;
      if (v) { win.scrollBy(0, Math.max(-1, Math.min(1, v)) * 18); edgeMove(); }
    }
    edgeRaf = requestAnimationFrame(edgeScroll);
  }
  function edgeStart(fn) { edgeMove = fn; if (!edgeRaf) edgeRaf = requestAnimationFrame(edgeScroll); }
  function edgeStop() { edgeY = null; edgeMove = null; cancelAnimationFrame(edgeRaf); edgeRaf = 0; }
  function ghostIn(label) { var g = doc.createElement('div'); g.className = 'lw-ui lw-ghost'; g.textContent = label; doc.body.appendChild(g); return g; }
  function ghostAt(g, x, y) { g.style.transform = 'translate(' + (x + 14) + 'px,' + (y + 12) + 'px) scale(' + Math.min(1.6, 1 / scale) + ')'; }
  // A press that turns into a drag once the pointer has travelled a little.
  function press(e, el, o) {
    var x0 = e.clientX, y0 = e.clientY, on = false;
    if (o.capture !== false) el.setPointerCapture(e.pointerId);
    function mv(ev) {
      if (!on) { if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < (o.slop || 5)) return; on = true; if (o.capture === false) el.setPointerCapture(e.pointerId); o.start(ev); }
      o.move(ev);
    }
    function up(ev) {
      el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      if (on) o.end(ev.type === 'pointercancel');
    }
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  }

  // 1. moving a section by its handle, inside the page
  function gripDown(e) {
    if (e.button || !sel || defOf(byId(sel)).pinned) return;
    var id = sel, ghost, at = null;
    press(e, e.currentTarget, {
      start: function () {
        doc.documentElement.classList.add('lw-dragging'); secEl(id).classList.add('is-moving');
        ghost = ghostIn(defOf(byId(id)).name); bar.hidden = addBtn.hidden = ibar.hidden = true;
        edgeStart(function () { at = dropAt(edgeY, id); dropShow(at, 'Move here'); });
      },
      move: function (ev) { ghostAt(ghost, ev.clientX, ev.clientY); edgeY = ev.clientY; at = dropAt(ev.clientY, id); dropShow(at, 'Move here'); },
      end: function (cancel) {
        edgeStop(); ghost.remove(); dropShow(null); doc.documentElement.classList.remove('lw-dragging');
        var el = secEl(id); if (el) el.classList.remove('is-moving');
        var from = indexOf(id), to = cancel || at == null ? from : at > from ? at - 1 : at;
        if (to !== from) move(id, to); else chrome();
      }
    });
  }
  // 2. moving an item or a block by its handle
  function itemDown(e) {
    if (e.button || !sel || !selB) return;
    var sid = sel, from = { path: selB.path, i: selB.i }, s = byId(sid), el = itemEl(sid, from.path, from.i), ghost, to = null, lastX = 0;
    if (!el) return;
    var src = isBlockStack(from.path) ? { kind: 'block', el: el } : { kind: 'item', sid: sid, path: from.path, el: el };
    function find(x, y) { to = slotAt(x, y, src); slotShow(to); }
    press(e, e.currentTarget, {
      start: function () {
        doc.documentElement.classList.add('lw-dragging'); el.classList.add('is-moving');
        ghost = ghostIn(itemName(s, from.path, from.i)); bar.hidden = addBtn.hidden = ibar.hidden = true;
        edgeStart(function () { find(lastX, edgeY); });
      },
      move: function (ev) { ghostAt(ghost, ev.clientX, ev.clientY); lastX = ev.clientX; edgeY = ev.clientY; find(ev.clientX, ev.clientY); },
      end: function (cancel) {
        edgeStop(); ghost.remove(); slotShow(null); doc.documentElement.classList.remove('lw-dragging'); el.classList.remove('is-moving');
        if (cancel || !to) { chrome(); return; }
        var same = to.sid === sid && to.path === from.path, i = to.i;
        if (same && (i === from.i || i === from.i + 1)) { chrome(); return; }
        var l = getPath(s.props, from.path), it = l.splice(from.i, 1)[0];
        if (same) { if (i > from.i) i--; l.splice(i, 0, it); selB = { path: from.path, i: i }; selPic = null; commit(); render(); }
        else putBlock(it, to);
      }
    });
  }
  // 3. bringing a new section or block in from the library
  var dragged = false;
  function cardDown(e) {
    if (e.button || e.pointerType === 'touch') return;   // on touch a tap adds; dragging would fight the scroll
    var card = e.currentTarget, type = card.dataset.type, blockType = card.dataset.block, ghost, at = null, to = null, over = false, fx = 0;
    var label = blockType ? '' : 'Drop ' + B.defs[type].name + ' here';
    function aim() { if (blockType) { to = slotAt(fx, edgeY, { kind: 'block' }); slotShow(to); } else { at = dropAt(edgeY); dropShow(at, label); } }
    press(e, card, {
      slop: 6, capture: false,
      start: function () {
        document.body.classList.add('is-dragging'); card.classList.add('is-lifted');
        ghost = card.cloneNode(true); ghost.classList.add('ghost'); ghost.classList.remove('is-lifted'); ghost.style.width = card.offsetWidth + 'px'; document.body.appendChild(ghost);
        bar.hidden = addBtn.hidden = ibar.hidden = true;
        edgeStart(function () { if (over) aim(); });
      },
      move: function (ev) {
        ghost.style.transform = 'translate(' + (ev.clientX - card.offsetWidth / 2) + 'px,' + (ev.clientY - card.offsetHeight / 2) + 'px) rotate(-2.5deg)';
        var r = frame.getBoundingClientRect();
        over = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
        if (!over) { edgeY = null; at = to = null; dropShow(null); slotShow(null); return; }
        fx = (ev.clientX - r.left) / scale; edgeY = (ev.clientY - r.top) / scale; aim();
      },
      end: function (cancel) {
        dragged = true; setTimeout(function () { dragged = false; }, 0);
        edgeStop(); ghost.remove(); dropShow(null); slotShow(null);
        document.body.classList.remove('is-dragging'); card.classList.remove('is-lifted');
        if (!cancel && over && blockType && to) { putBlock(B.block(blockType, site), to); dismissCoach(); }
        else if (!cancel && over && !blockType && at != null) { add(type, at, card.dataset.variant); dismissCoach(); }
        else chrome();
      }
    });
  }
  // 4. reordering in the page outline
  function rowDown(e) {
    var grip = e.target.closest('button.l-grip'); if (!grip || e.button) return;
    var li = grip.closest('li'), id = li.dataset.id, list = $('#layers'), at = null, line;
    press(e, grip, {
      slop: 4,
      start: function () { li.classList.add('is-moving'); line = document.createElement('div'); line.className = 'l-line'; list.appendChild(line); document.body.classList.add('is-dragging'); },
      move: function (ev) {
        var rows = $$('li', list), r = range(), lb = list.getBoundingClientRect();
        at = r[1];
        for (var i = r[0]; i < r[1]; i++) { var b = rows[i].getBoundingClientRect(); if (ev.clientY < b.top + b.height / 2) { at = i; break; } }
        var ref = rows[Math.min(at, rows.length - 1)].getBoundingClientRect();
        line.style.top = ((at < rows.length ? ref.top : ref.bottom) - lb.top) + 'px';
      },
      end: function (cancel) {
        document.body.classList.remove('is-dragging'); line.remove(); li.classList.remove('is-moving');
        var from = indexOf(id), to = cancel || at == null ? from : at > from ? at - 1 : at;
        if (to !== from) { sel = id; selB = selPic = null; move(id, to); }
      }
    });
  }

  /* ── panels ────────────────────────────────────────────────── */
  function openLayouts(type, fromLink) {
    var s = sel && byId(sel);
    if (!s || s.type !== type || s.hidden) s = secs().find(function (x) { return x.type === type && !x.hidden; });
    if (!s && type !== 'hero') {
      site.pages.some(function (page, i) {
        s = page.sections.find(function (x) { return x.type === type && !x.hidden; });
        if (s) goPage(i);
        return !!s;
      });
    }
    if (!s && !fromLink && B.defs[type].pinned) {
      s = secs().find(function (x) { return x.type === type; });
      if (s && s.hidden) hide(s.id);
    }
    if (!s && (fromLink || B.defs[type].pinned)) return;
    if (!s) s = add(type, range()[type === 'hero' ? 0 : 1]);
    select(s.id, { show: true, tab: 'design' }); dismissCoach();
    if (window.innerWidth <= 900 && !fromLink) sheet('inspect');
    $('#inspector').scrollTop = 0;
    if (!fromLink) refocus('[data-k="variant"][aria-checked="true"]');
  }
  $('#hero-layouts').addEventListener('click', function () { openLayouts('hero'); });
  $('#testimonial-layouts').addEventListener('click', function () { openLayouts('quotes'); });
  $('#header-layouts').addEventListener('click', function () { openLayouts('header'); });
  $('#footer-layouts').addEventListener('click', function () { openLayouts('footer'); });
  $('#contact-layouts').addEventListener('click', function () { openLayouts('contact'); });
  function library() {
    var groups = {}, order = [];
    B.order.forEach(function (t) { var g = B.defs[t].group; if (!groups[g]) { groups[g] = []; order.push(g); } groups[g].push(t); });
    var title = { Own: 'Start from nothing', Story: 'Tell your story', Proof: 'Show and prove', Sell: 'Get the enquiry' };
    $('#library').innerHTML = '<div class="lib-group"><h3>Blocks</h3><div class="chips">' + B.blockOrder.map(function (t) {
      return '<button type="button" class="card chip" data-block="' + t + '" title="Add a ' + B.blocks[t].name.toLowerCase() + ' to a section">' + I['b_' + t] + '<span>' + B.blocks[t].name + '</span></button>';
    }).join('') + '</div></div><div class="lib-rule"><span>Sections</span></div>' + order.map(function (g) {
      return '<div class="lib-group"><h3>' + title[g] + '</h3><div class="lib-grid">' + groups[g].map(function (t) {
        var d = B.defs[t];
        return '<button type="button" class="card" data-type="' + t + '" title="' + escA(d.about) + '">' + d.thumb + '<span>' + d.name + '</span></button>';
      }).join('') + '</div></div>';
    }).join('');
    $$('#library .card').forEach(function (c) {
      c.addEventListener('pointerdown', cardDown);
      c.addEventListener('click', function () {
        if (dragged) return;
        if (c.dataset.block) { var home = blockHome(); if (home) putBlock(B.block(c.dataset.block, site), home); else toast('Add a section first, then drop blocks into it'); }
        else add(c.dataset.type, insertAt, c.dataset.variant);
        dismissCoach(); if (document.body.dataset.sheet) sheet(null);
      });
    });
  }
  var picker = $('#sections-dialog');
  function openSectionPicker(at) {
    picker.dataset.at = at;
    var list = $('#first-sections');
    list.replaceChildren();
    ['header'].concat(B.order, ['footer']).forEach(function (type) {
      if (B.defs[type].pinned && secs().some(function (s) { return s.type === type && !s.hidden; })) return;
      var card = $('#library [data-type="' + type + '"]');
      var button = card ? card.cloneNode(true) : document.createElement('button');
      button.type = 'button';
      button.hidden = false;
      button.className = 'card';
      button.dataset.type = type;
      if (!card) button.textContent = B.defs[type].name;
      delete button.dataset.variant;
      list.appendChild(button);
      if (type === 'hero') {
        ['product', 'kinetic', 'estate', 'campaign', 'panorama'].forEach(function (id) {
          var layout = B.defs.hero.variants.find(function (v) { return v.id === id; });
          var choice = button.cloneNode(false);
          choice.dataset.variant = id;
          choice.innerHTML = layout.thumb + layout.name;
          list.appendChild(choice);
        });
      }
    });
    picker.showModal();
    picker.scrollTop = 0;
  }
  $('#first-add').addEventListener('click', function () { openSectionPicker(range()[0]); });
  $('#first-sections').addEventListener('click', function (event) {
    var button = event.target.closest('[data-type]');
    if (!button) return;
    picker.close();
    var type = button.dataset.type;
    if (B.defs[type].pinned) openLayouts(type);
    else add(type, Number(picker.dataset.at), button.dataset.variant);
  });
  var search = $('#library-search');
  search.addEventListener('input', function () {
    var query = search.value.toLowerCase().trim(), found = 0, sections = 0;
    var slideTerms = ['carousel', 'slider', 'sliding', 'slideshow'];
    $$('#library .card').forEach(function (card) {
      var d = card.dataset.type ? B.defs[card.dataset.type] : B.blocks[card.dataset.block];
      var variants = d.variants || [];
      var words = [d.name, d.about || ''].concat(variants.map(function (v) { return v.name; }));
      if (d.type === 'hero' || d.type === 'quotes') words = words.concat(slideTerms);
      var match = query && variants.find(function (v) { return v.name.toLowerCase() === query; });
      card.dataset.variant = match ? match.id : '';
      if (!match && slideTerms.includes(query)) {
        if (d.type === 'hero') card.dataset.variant = 'slideshow';
        if (d.type === 'quotes') card.dataset.variant = 'portrait-slider';
      }
      card.hidden = !words.join(' ').toLowerCase().includes(query);
      if (!card.hidden) { found++; if (card.dataset.type) sections++; }
    });
    $$('#library .lib-group').forEach(function (group) { group.hidden = !group.querySelector('.card:not([hidden])'); });
    $('#library .lib-rule').hidden = !sections;
    $('#library-empty').hidden = !!found;
  });
  // "Add" can be aimed at one exact gap in the page (from the + button on a section).
  function setTarget(at) {
    insertAt = at;
    var tip = $('#add-tip'), l = secs(), prev = at != null && l[at - 1];
    tip.classList.toggle('is-target', at != null);
    tip.textContent = at == null ? (window.innerWidth <= 900 ? 'Tap a block or a section to add it.' : 'Drag blocks and sections onto the page, or click to add them.') : 'Pick a section to add ' + (prev ? 'below ' + defOf(prev).name : 'at the top') + '.';
  }

  /* pages */
  var MAXP = 8;
  function goPage(i, anchor) {
    if (!site.pages[i]) return;
    flush();
    var same = i === cur;
    cur = i; renaming = null;
    if (!same) { sel = null; selB = selPic = null; setTarget(null); goal = null; }
    if (!same) { render(); win.scrollTo(0, 0); $('#dock-inspect').disabled = true; }
    var el = anchor && doc.getElementById(anchor);
    if (el) el.scrollIntoView({ behavior: same && !reduced() ? 'smooth' : 'auto', block: 'start' });
  }
  function pageIx(id) { return site.pages.map(function (p) { return p.id; }).indexOf(id); }
  function freeName(n) { var k = 1, out = n; while (site.pages.some(function (p) { return p.name.toLowerCase() === out.toLowerCase(); })) out = n + ' ' + (++k); return out; }
  function pageAdd(kind) {
    if (site.pages.length >= MAXP) return;
    flush();
    var first = site.pages.length === 1, p = B.page(kind, site);
    p.name = freeName(kind === 'blank' ? B.word(site, 'New page') : p.name);
    p.sections.forEach(function (x) { if (x.type === 'title' && x.props.eyebrow === 'Sahab Interiors') x.props.eyebrow = esc(site.name || p.name); });
    site.pages.push(p); commit();
    $('#kinds').hidden = true; $('#page-new').setAttribute('aria-expanded', 'false');
    goPage(site.pages.length - 1);
    if (document.body.dataset.sheet) sheet(null);
    var auto = secs()[0].props.auto !== false;
    toast(first && auto ? 'Page added. The menu now lists your pages.' : '\u201c' + p.name + '\u201d page added');
  }
  function pageDup(i) {
    if (site.pages.length >= MAXP) return;
    flush();
    var p = site.pages[i], l = p.sections, mid = clone(l.slice(1, -1));
    mid.forEach(function (x) { x.id = B.uid(); });
    site.pages.splice(i + 1, 0, { id: 'p' + B.uid().slice(1), name: freeName(p.name + ' copy'), sections: [l[0]].concat(mid, [l[l.length - 1]]) });
    commit(); goPage(i + 1);
  }
  function pageDel(i) {
    if (site.pages.length < 2) return;
    flush();
    var p = site.pages.splice(i, 1)[0];
    cur = Math.min(i, site.pages.length - 1); sel = null; selB = selPic = null; renaming = null; goal = null;
    commit(); render(); win.scrollTo(0, 0);
    toast('\u201c' + p.name + '\u201d page removed', 'Undo', function () { step(-1); });
  }
  function pageMove(i, d) {
    var to = i + d; if (to < 0 || to >= site.pages.length) return;
    flush();
    site.pages.splice(to, 0, site.pages.splice(i, 1)[0]);
    if (cur === i) cur = to; else if (cur === to) cur = i;
    commit(); render();
  }
  function pagesUI() {
    var n = site.pages.length, pb = function (a, icon, label, off) { return '<button type="button" class="mini" data-p="' + a + '" title="' + label + '" aria-label="' + label + '"' + (off ? ' disabled' : '') + '>' + icon + '</button>'; };
    $('#pages').innerHTML = site.pages.map(function (p, i) {
      var on = i === cur, c = p.sections.length - 2;
      return '<li data-i="' + i + '" class="' + (on ? 'is-cur' : '') + '">' + (renaming === i ?
        '<input class="inp pg-name" type="text" maxlength="24" value="' + escA(p.name) + '" aria-label="Page name">' :
        '<button type="button" class="pg-main"' + (on ? ' aria-current="page"' : '') + '><b>' + esc(p.name) + '</b><span>' + (i === 0 ? 'Home page \u00b7 ' : '') + c + (c === 1 ? ' section' : ' sections') + '</span></button>') +
        (on && renaming !== i ? '<div class="pg-acts">' + pb('ren', I.pen, 'Rename') + pb('up', I.up, 'Move up', i === 0) + pb('down', I.down, 'Move down', i === n - 1) +
          pb('dup', I.dup, 'Duplicate page', n >= MAXP) + pb('del', I.del, 'Delete page', n < 2) + '</div>' : '') + '</li>';
    }).join('');
    $('#page-new').disabled = n >= MAXP;
    $('#layers-h').textContent = 'On \u201c' + site.pages[cur].name + '\u201d';
    $('#page-pick').innerHTML = site.pages.map(function (p, i) { return '<option value="' + i + '"' + (i === cur ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + (n < MAXP ? '<option value="+">+ New page\u2026</option>' : '');
  }
  function renameDone(inp, keep) {
    var i = renaming; if (i == null) return;
    renaming = null;
    var v = inp.value.trim().replace(/\s+/g, ' ');
    if (keep && v && site.pages[i] && v !== site.pages[i].name) { site.pages[i].name = v; commit(); render(); } else pagesUI();
  }
  $('#pages').addEventListener('click', function (e) {
    var li = e.target.closest('li'); if (!li) return;
    var i = +li.dataset.i, a = e.target.closest('[data-p]');
    if (e.target.closest('.pg-main')) { var was = cur; goPage(i); var b = $('#pages li.is-cur .pg-main'); if (b) b.focus(); if (was !== i && document.body.dataset.sheet) sheet(null); return; }
    if (!a) return;
    a = a.dataset.p;
    if (a === 'ren') { renaming = i; pagesUI(); var inp = $('#pages .pg-name'); inp.focus(); inp.select(); }
    else if (a === 'up') pageMove(i, -1); else if (a === 'down') pageMove(i, 1); else if (a === 'dup') pageDup(i); else if (a === 'del') pageDel(i);
    if (a === 'up' || a === 'down') { var f = $('#pages li.is-cur [data-p=' + a + ']'); if (f && !f.disabled) f.focus(); else { f = $('#pages li.is-cur .pg-main'); if (f) f.focus(); } }
  });
  $('#pages').addEventListener('dblclick', function (e) { var li = e.target.closest('li'); if (!li || !e.target.closest('.pg-main')) return; renaming = +li.dataset.i; pagesUI(); var inp = $('#pages .pg-name'); inp.focus(); inp.select(); });
  $('#pages').addEventListener('keydown', function (e) {
    if (!e.target.matches('.pg-name')) return;
    e.stopPropagation();
    if (e.key === 'Enter') renameDone(e.target, true); else if (e.key === 'Escape') renameDone(e.target, false); else return;
    var b = $('#pages li.is-cur .pg-main'); if (b) b.focus();
  });
  $('#pages').addEventListener('focusout', function (e) { if (e.target.matches('.pg-name')) renameDone(e.target, true); });
  $('#kinds').innerHTML = B.pageKinds.map(function (k) { return '<button type="button" data-kind="' + k.id + '"><b>' + k.name + '</b><span>' + k.about + '</span></button>'; }).join('');
  function kinds(open) { $('#kinds').hidden = !open; $('#page-new').setAttribute('aria-expanded', open); if (open) $('#kinds button').focus(); }
  $('#page-new').addEventListener('click', function () { kinds($('#kinds').hidden); });
  $('#kinds').addEventListener('click', function (e) { var b = e.target.closest('[data-kind]'); if (b) pageAdd(b.dataset.kind); });
  $('#kinds').addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); kinds(false); $('#page-new').focus(); } });
  $('#page-pick').addEventListener('change', function (e) {
    var v = e.target.value;
    if (v === '+') { e.target.value = cur; tab('layers'); if (window.innerWidth <= 900) sheet('layers'); kinds(true); }
    else goPage(+v);
  });

  /* style: one look for the whole site */
  var looks = [
    { id: 'editorial', name: 'Editorial', settings: { palette: 'mono', fonts: 'gloock', shape: 'sharp', space: 'l' } },
    { id: 'modern', name: 'Modern', settings: { palette: 'cobalt', fonts: 'jakarta', shape: 'soft', space: 'm' } },
    { id: 'botanical', name: 'Botanical', settings: { palette: 'grove', fonts: 'cormorant', shape: 'round', space: 'l' } },
    { id: 'boutique', name: 'Boutique', settings: { palette: 'orchid', fonts: 'dm', shape: 'round', space: 'm' } }
  ];
  function styleUI() {
    var th = site.theme, pal = B.palettes.filter(function (x) { return x.id === th.palette; })[0] || B.palettes[0];
    var h = '<div class="field"><h3 id="st-look">Style presets</h3><div class="looks" aria-labelledby="st-look">' + looks.map(function (look) {
      var palette = B.palettes.find(function (p) { return p.id === look.settings.palette; });
      var font = B.fonts.find(function (f) { return f.id === look.settings.fonts; });
      var on = Object.keys(look.settings).every(function (k) { return th[k] === look.settings[k]; }) && !th.accent;
      return '<button type="button" data-look="' + look.id + '" aria-pressed="' + on + '"><i style="background:' + palette.c[7] + ';color:' + palette.c[5] + ';font-family:' + escA(font.d) + '">Aa</i><span>' + look.name + '</span></button>';
    }).join('') + '</div></div>';
    h += '<div class="field"><h3 id="st-pal">Colours · ' + B.palettes.length + ' palettes</h3><div class="pals" role="radiogroup" aria-labelledby="st-pal">' + B.palettes.map(function (q) {
      return '<button type="button" class="pal" role="radio" data-th="palette" data-v="' + q.id + '" aria-checked="' + (q.id === th.palette) + '"><span class="dots">' +
        [0, 1, 7, 5, 4].map(function (k) { return '<i style="background:' + q.c[k] + '"></i>'; }).join('') + '</span><b>' + q.name + '</b></button>';
    }).join('') + '</div><div class="accent"><label for="th-accent">Accent colour</label>' + (th.accent ? '<button type="button" class="linkb" data-th="accent" data-v="">Reset</button>' : '') +
      '<input type="color" id="th-accent" value="' + (th.accent || pal.c[5]) + '"></div></div>';
    h += '<div class="field"><h3 id="st-font">Fonts</h3><div class="fonts" role="radiogroup" aria-labelledby="st-font">' + B.fonts.map(function (f) {
      return '<button type="button" class="font" role="radio" data-th="fonts" data-v="' + f.id + '" aria-checked="' + (f.id === th.fonts) + '"><i style="font-family:' + escA(f.d) + ';font-weight:' + f.w + '">Aa</i><span><b>' + f.name + '</b><small>' + f.sub + '</small></span></button>';
    }).join('') + '</div></div>';
    h += seg('Corners', 'shape', [['sharp', 'Sharp'], ['soft', 'Soft'], ['round', 'Round']], th.shape, 'data-th') +
      seg('Spacing', 'space', [['s', 'Compact'], ['m', 'Regular'], ['l', 'Airy']], th.space, 'data-th') +
      seg('Text size', 'size', [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']], th.size, 'data-th') +
      seg('Language and direction', 'dir', [['ltr', 'English'], ['rtl', '\u0627\u0644\u0639\u0631\u0628\u064a\u0629']], th.dir || 'ltr', 'data-th') +
      '<p class="hint">Arabic turns the whole site right to left and loads Arabic fonts. Your words stay as you typed them.</p>';
    var box = $('#style');
    if (box.dataset.h !== h) {
      var previous = box.querySelector('.pals');
      var scroll = previous ? previous.scrollTop : 0;
      box.dataset.h = h;
      box.innerHTML = h;
      var grid = box.querySelector('.pals');
      grid.scrollTop = scroll;
      var selected = grid.querySelector('[aria-checked=true]');
      if (selected && grid.clientHeight) {
        var top = selected.offsetTop;
        if (top < scroll || top + selected.offsetHeight > scroll + grid.clientHeight) grid.scrollTop = top;
      }
    }
  }
  $('#style').addEventListener('click', function (e) {
    var preset = e.target.closest('[data-look]');
    if (preset) {
      var look = looks.find(function (item) { return item.id === preset.dataset.look; });
      Object.assign(site.theme, look.settings, { accent: null }); commit(); render();
      $('#style [data-look="' + look.id + '"]').focus({ preventScroll: true }); return;
    }
    var b = e.target.closest('[data-th]'); if (!b) return;
    var k = b.dataset.th, v = b.dataset.v || null;
    if (site.theme[k] === v) return;
    site.theme[k] = v; if (k === 'palette') site.theme.accent = null;
    commit(); render();
    var f = $('#style [data-th="' + k + '"][data-v="' + (v || '') + '"]') || $('#th-accent'); if (f) f.focus({ preventScroll: true });
  });
  $('#style').addEventListener('input', function (e) {
    if (e.target.id !== 'th-accent') return;
    site.theme.accent = e.target.value; soon(); applyTheme();
  });
  $('#style').addEventListener('change', function (e) { if (e.target.id === 'th-accent') { flush(); render(); var f = $('#th-accent'); if (f) f.focus({ preventScroll: true }); } });

  var layersT = 0;
  function layersSoon() { clearTimeout(layersT); layersT = setTimeout(layers, 250); }
  function layers() {
    var list = $('#layers');
    list.innerHTML = secs().map(function (s) {
      var d = defOf(s), p = s.props, c0 = p.cols && p.cols[0] && p.cols[0][0];
      var hint = B.strip(p.title || p.logo || (p.items && p.items[0] && (p.items[0].title || p.items[0].label || p.items[0].quote)) || (c0 && c0.text) || '');
      return '<li data-id="' + s.id + '" class="' + (s.id === sel ? 'is-sel ' : '') + (s.hidden ? 'is-off' : '') + '">' +
        (d.pinned ? '<span class="l-grip" disabled title="Stays at the ' + d.pinned + '">' + I.lock + '</span>' : '<button type="button" class="l-grip" aria-label="Drag to move ' + d.name + '">' + I.grip + '</button>') +
        '<button type="button" class="l-main"' + (s.id === sel ? ' aria-current="true"' : '') + '><b>' + d.name + '</b><span>' + esc(hint) + '</span></button>' +
        (d.pinned && site.tpl !== 'blank' ? '' : '<button type="button" class="l-eye" aria-pressed="' + !!s.hidden + '" title="' + (s.hidden ? 'Show on the page' : 'Hide from the page') + '">' + (s.hidden ? I.eyeOff : I.eye) + '<span class="sr">' + (s.hidden ? 'Show ' : 'Hide ') + d.name + '</span></button>') + '</li>';
    }).join('');
  }
  $('#layers').addEventListener('click', function (e) {
    var li = e.target.closest('li'); if (!li) return;
    if (e.target.closest('.l-eye')) { hide(li.dataset.id); return; }
    if (e.target.closest('.l-main')) { select(li.dataset.id, { show: true }); var b = $('#layers li[data-id="' + li.dataset.id + '"] .l-main'); if (b) b.focus(); if (document.body.dataset.sheet) sheet(null); }
  });

  /* inspector: small builders */
  function seg(label, key, opts, val, attr) {
    return '<div class="field"><h3>' + label + '</h3><div class="seg" role="radiogroup" aria-label="' + label + '">' + opts.map(function (o) {
      return '<button type="button" role="radio" ' + attr + '="' + key + '" data-v="' + o[0] + '" aria-checked="' + (val === o[0]) + '">' + o[1] + '</button>';
    }).join('') + '</div></div>';
  }
  function tog(label, key, on, hint) {
    return '<button type="button" class="tog" role="switch" aria-checked="' + !!on + '" data-tog="' + key + '"><span><b>' + label + '</b>' + (hint ? '<small>' + hint + '</small>' : '') + '</span><i></i></button>';
  }
  // A "where does this go" chooser: a section of the page, the top, or a web address.
  function target(val, set) {
    var anchors = { '#contact': 'contact', '#work': 'gallery', '#about': 'about', '#services': 'services', '#prices': 'prices' };
    if (anchors[val]) site.pages.some(function (p, n) {   // a ready-made link: point it at the real section, this page first
      var q = site.pages[(cur + n) % site.pages.length], hit = q.sections.filter(function (x) { return x.type === anchors[val] && !x.hidden; })[0];
      if (hit) val = 'sec:' + hit.id; return !!hit;
    });
    var known = val === '#top', sel1 = function (v) { if (v === val) { known = true; return ' selected'; } return ''; };
    var opts = function (p) { return p.sections.map(function (x) { var d = defOf(x); return d.pinned || x.hidden ? '' : '<option value="sec:' + x.id + '"' + sel1('sec:' + x.id) + '>' + d.name + ' section</option>'; }).join(''); };
    var h = '<option value="#top"' + (val === '#top' ? ' selected' : '') + '>Top of this page</option>';
    if (site.pages.length < 2) h += opts(site.pages[cur]);
    else {
      h += '<optgroup label="This page">' + opts(site.pages[cur]) + '</optgroup>';
      site.pages.forEach(function (p, n) { if (n !== cur) h += '<optgroup label="' + escA(p.name) + '"><option value="page:' + p.id + '"' + sel1('page:' + p.id) + '>' + esc(p.name) + ' page</option>' + opts(p) + '</optgroup>'; });
    }
    h = '<select class="inp" data-set="' + set + '" aria-label="Goes to">' + h + '<option value="url"' + (known ? '' : ' selected') + '>A web address\u2026</option></select>';
    if (!known) h += '<input class="inp" type="url" inputmode="url" data-set="' + set + '" data-url value="' + escA(/^(sec|page):/.test(val || '') ? '' : val || '') + '" placeholder="https://" aria-label="Web address">';
    return h;
  }
  function menuRows(s) {
    var p = s.props, auto = p.auto !== false;
    var many = site.pages.length > 1, h = tog(many ? 'Menu follows your pages' : 'Menu follows the page', 'auto', auto, many ? 'Every page gets a link' : 'Links appear as you add sections');
    if (auto) return h;
    h += '<ul class="rows">' + (p.menu || []).map(function (m, i) {
      return '<li><div class="row-top"><input class="inp" type="text" data-set="menu.' + i + '.label" value="' + escA(B.strip(m.label)) + '" aria-label="Link name" maxlength="30">' +
        '<button type="button" class="mini" data-row="up" data-i="' + i + '" aria-label="Move up"' + (i ? '' : ' disabled') + '>' + I.up + '</button>' +
        '<button type="button" class="mini" data-row="del" data-i="' + i + '" aria-label="Remove link">' + I.x + '</button></div>' + target(m.to, 'menu.' + i + '.to') + '</li>';
    }).join('') + '</ul><button type="button" class="addrow" data-row="add">' + I.plus + 'Add a link</button>';
    return h;
  }
  function logoField() {
    var L = site.logo || {}, has = L.img && B.media[L.img];
    return '<div class="field"><h3>Logo</h3>' + (has ? '<div class="logo-box"><img src="' + B.media[L.img] + '" alt=""></div>' +
      '<label class="range"><span>Size</span><input type="range" min="20" max="96" step="1" value="' + (L.h || 40) + '" data-logo-h aria-label="Logo size"></label>' : '') +
      '<div class="btns"><button type="button" class="btn2" data-logo="up">' + I.upload + (has ? 'Replace' : 'Upload a logo') + '</button>' + (has ? '<button type="button" class="btn2" data-logo="clear">Use text</button>' : '') + '</div>' +
      (has ? '' : '<p class="hint">Without a logo file, the name is shown as text. Click it on the page to change it.</p>') + '</div>';
  }
  function selectedPicture(s, forEdit) {
    var value = getPath(s.props, selPic);
    if (s.type === 'contact' && value && value.sample === 'layout') {
      value = B.contactPhoto(s, selPic);
      if (forEdit) setPath(s.props, selPic, value);
    }
    if (s.type === 'footer' && !value && ['photo', 'secondPhoto', 'thirdPhoto'].includes(selPic)) {
      value = B.footerPhoto(s.props, selPic, site.tpl);
      if (forEdit) setPath(s.props, selPic, value);
    }
    return value;
  }
  function picField(s) {
    var v = selectedPicture(s) || {}, has = B.pictureSource(v), f = picEl(s.id, selPic), r = f ? f.getBoundingClientRect() : { width: 4, height: 3 };
    var scenery = (s.type === 'contact' && (selPic === 'photo' || selPic === 'detailPhoto')) || (s.type === 'quotes' && selPic === 'backdrop');
    var heroPhoto = s.type === 'hero' && /^(pic|poster[1-8]|secondPic|thirdPic|beforePic|afterPic|slides\.\d+\.pic)$/.test(selPic);
    var footerPhoto = s.type === 'footer' && ['photo', 'secondPhoto', 'thirdPhoto'].includes(selPic);
    var choices = footerPhoto ? Object.keys(B.samples) : heroPhoto ? ['volt','print0','print1','print2','print3','print4','print5','print6','print7','print8','villa', 'orris', 'coast-trail', 'salon', 'courtyard', 'dining', 'studio', 'unfinished', 'fire-kitchen', 'mountain', 'clinic'].concat(B.portraits) : scenery ? ['courtyard', 'studio'] : s.type === 'quotes' && /^items\.\d+\.portrait$/.test(selPic) ? B.portraits : [];
    var samples = choices.length ? '<div class="sample-choices" role="group" aria-label="Sample photos">' + choices.map(function (key) {
      var sample = B.samples[key];
      return '<button type="button" data-sample="' + key + '" aria-pressed="' + (!v.img && v.sample === key) + '"><img src="' + sample.src + '" alt="">' + sample.name + '</button>';
    }).join('') + '</div>' : '';
    var ar = Math.max(0.5, Math.min(2.4, r.width / Math.max(1, r.height)));
    var x = v.x == null ? 50 : v.x, y = v.y == null ? 50 : v.y, z = v.z || 1;
    return '<div class="field pic-field"><h3>Picture</h3><div class="pan' + (has ? ' can-pan' : '') + '" id="pan" style="aspect-ratio:' + ar.toFixed(3) + '">' +
      (has ? '<img src="' + escA(has) + '" alt="" draggable="false" style="object-position:' + x + '% ' + y + '%;transform:scale(' + z + ');transform-origin:' + x + '% ' + y + '%">' : B.art(v.art || 0)) + '</div>' +
      (has ? '<p class="hint">Drag the picture to choose what shows.</p><label class="range"><span>Zoom</span><input type="range" min="1" max="3" step="0.01" value="' + z + '" data-zoom aria-label="Zoom"></label>' +
        '<div class="mobile-crop"><h3>Phone crop</h3><label>Horizontal <input type="range" data-mobile-crop="mx" min="0" max="100" value="' + (v.mx == null ? x : v.mx) + '"></label><label>Vertical <input type="range" data-mobile-crop="my" min="0" max="100" value="' + (v.my == null ? y : v.my) + '"></label></div><input class="inp" type="text" data-alt value="' + escA(B.pictureAlt(v, site.theme.dir === 'rtl')) + '" placeholder="Describe the picture (for screen readers)" aria-label="Description" maxlength="140">' : '') +
      '<div class="btns"><button type="button" class="btn2 btn2-main" data-pic="up">' + I.upload + (has ? 'Replace' : 'Upload a picture') + '</button>' +
      (has ? '<button type="button" class="btn2" data-pic="clear">Remove</button>' : '<button type="button" class="btn2" data-pic="art">' + I.swap + 'Next drawing</button>') + '</div>' + samples + '</div>';
  }
  function blockField(blk) {
    var b = blk.b, S = [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']], h = '<div class="in-head in-sub"><div><h2>' + B.blocks[b.type].name + '</h2><p>A block inside this section</p></div></div>';
    if (b.type === 'heading' || b.type === 'text' || b.type === 'space') h += seg('Size', 'size', S, b.size || 'm', 'data-bk');
    if (b.type === 'button') h += seg('Look', 'look', [['solid', 'Filled'], ['line', 'Outline'], ['text', 'Text']], b.look || 'solid', 'data-bk') + '<div class="field"><h3>Goes to</h3>' + target(b.to, '@to') + '</div>';
    if (b.type === 'picture') h += seg('Shape', 'ratio', [['4x3', 'Wide'], ['1x1', 'Square'], ['3x4', 'Tall'], ['round', 'Round']], b.ratio || '4x3', 'data-bk');
    if (b.type === 'list') h += seg('Marks', 'look', [['check', 'Ticks'], ['dot', 'Dots'], ['num', 'Numbers']], b.look || 'check', 'data-bk');
    if (b.type !== 'divider' && b.type !== 'space') h += seg('Position', 'align', [['start', 'Left'], ['center', 'Middle'], ['end', 'Right']], b.align || 'start', 'data-bk');
    return h + '<div class="acts acts-b"><button type="button" class="act" data-a="bdup">' + I.dup + 'Duplicate block</button><button type="button" class="act act-del" data-a="bdel">' + I.del + 'Remove block</button></div>';
  }

  var settingsTabs = ['content', 'design', 'advanced'];
  function settingsHTML(active, panels) {
    var tabs = settingsTabs.map(function (name) {
      return '<button type="button" role="tab" id="settings-' + name + '" data-settings="' + name +
        '" aria-controls="panel-' + name + '" aria-selected="' + (active === name) + '" tabindex="' +
        (active === name ? 0 : -1) + '">' + name[0].toUpperCase() + name.slice(1) + '</button>';
    }).join('');
    return '<div class="settings-tabs" role="tablist" aria-label="Section settings">' + tabs + '</div>' +
      settingsTabs.map(function (name) {
        return '<div role="tabpanel" id="panel-' + name + '" aria-labelledby="settings-' + name + '"' +
          (name === active ? '' : ' hidden') + '>' + panels[name] + '</div>';
      }).join('');
  }
  function switchSettings(name) {
    var box = $('#inspector');
    box.dataset.tab = name;
    settingsTabs.forEach(function (key) {
      var tab = $('#settings-' + key), selected = key === name;
      tab.setAttribute('aria-selected', selected);
      tab.tabIndex = selected ? 0 : -1;
      $('#panel-' + key).hidden = !selected;
    });
    box.scrollTop = 0;
    $('#settings-' + name).focus({ preventScroll: true });
  }
  $('#inspector').addEventListener('keydown', function (e) {
    if (!e.target.dataset.settings) return;
    var i = settingsTabs.indexOf(e.target.dataset.settings), n = settingsTabs.length;
    var keys = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 };
    if (!Object.hasOwn(keys, e.key)) return;
    e.preventDefault(); e.stopPropagation();
    switchSettings(settingsTabs[keys[e.key]]);
  });
  // Jump to the actual inline editor so formatted text and links stay intact.
  function textShortcuts(s) {
    if (s.hidden || mode !== 'edit') return '';
    var el = secEl(s.id);
    if (!el) return '';
    var fields = $$('[data-edit]', el), buttons = [];
    fields.forEach(function (field, i) {
      if (buttons.length >= 4 || field.closest('[aria-hidden="true"], [hidden]') || !field.getClientRects().length) return;
      if (!/^(H[1-6]|P)$/.test(field.tagName)) return;
      var label = field.textContent.trim() || 'Empty text';
      buttons.push('<button type="button" class="edit-copy" data-edit-copy="' + i + '" title="' + escA(label) +
        '">' + I.text + '<span>' + esc(label) + '</span></button>');
    });
    return buttons.length ? '<div class="field copy-list"><h3>Edit text on the page</h3>' + buttons.join('') + '</div>' : '';
  }

  function inspector(requested) {
    var box = $('#inspector'), s = sel && byId(sel), keepY = box.scrollTop;
    var sameSection = s && box.dataset.section === s.id;
    var activeTab = requested || (sameSection && box.dataset.tab) || 'content';
    if (!sameSection || requested) keepY = 0;
    box.dataset.tab = activeTab;
    var linksOpen = s && box.dataset.section === s.id && box.querySelector('.hero-targets[open]');
    box.dataset.section = s ? s.id : '';
    if (!s) {
      box.innerHTML = '<div class="empty"><h2>' + esc(site.name || 'Your site') + '</h2><p>' + secs().filter(function (x) { return !x.hidden; }).length + ' sections on ' + (site.pages.length > 1 ? 'the \u201c' + esc(site.pages[cur].name) + '\u201d page' : 'this page') + '. Select one to change its layout.</p><ul class="tips">' +
        '<li><i>' + I.text + '</i><div><b>Click any text</b><span>Type straight on the page. Select words for bold, italic or a link.</span></div></li>' +
        '<li><i>' + I.drag + '</i><div><b>Drag to arrange</b><span>Pull sections and blocks in from the left, or move them by their handles.</span></div></li>' +
        '<li><i>' + I.photo + '</i><div><b>Use your own pictures</b><span>Click a picture to upload one, or drop a file straight onto it.</span></div></li>' +
        '<li><i>' + I.layout + '</i><div><b>Switch the layout</b><span>Each section has a few arrangements, backgrounds and spacings.</span></div></li></ul>' +
        '<div class="keys"><div>Undo<kbd>Ctrl Z</kbd></div><div>Duplicate<kbd>Ctrl D</kbd></div><div>Move<kbd>Alt ↑ ↓</kbd></div><div>Remove<kbd>Delete</kbd></div></div></div>';
      return;
    }
    var d = defOf(s), p = s.props, n = p.items && p.items.length, h = '', blk = selBlock(), X = '<button type="button" class="sheet-x" data-close aria-label="Close">' + I.x + '</button>';
    if (selPic) h += picField(s);
    if (blk) h += blockField(blk);
    if (selB && s.type === 'prices' && selB.path === 'items' && p.items[selB.i]) h += '<div class="field">' + tog('Highlight this package', '@key', p.items[selB.i].key, 'Shown in the dark card') + '</div>';
    if (h) h = '<div class="in-focus">' + h + '</div>';
    var head = '<div class="in-head"><div><h2>' + d.name + '</h2><p>' +
      (d.about || 'Shared across all pages') + '</p></div>' + X + '</div>';
    var design = '', advanced = '';
    h += textShortcuts(s);
    if (d.pinned) h += logoField();
    if (d.variants.length > 1) design += '<div class="field"><h3 id="f-lay">Layout</h3><div class="opts' + (s.type === 'hero' || s.type === 'contact' || s.type === 'quotes' || s.type === 'footer' ? ' layout-options' : '') + '" role="radiogroup" aria-labelledby="f-lay">' + d.variants.map(function (v) {
      return '<button type="button" class="opt" role="radio" data-k="variant" data-v="' + v.id + '" aria-checked="' + (s.variant === v.id) + '">' + (v.thumb || '') + v.name + '</button>';
    }).join('') + '</div></div>';
    if (s.type === 'hero' && B.isSlideshow(s.variant)) {
      var active = slidePositions[s.id] || 0, list = [p].concat(p.slides);
      h += '<div class="field slide-settings"><h3>Slides</h3><div class="slide-list">' + list.map(function (slide, i) {
        return '<button type="button" data-slide="' + i + '" aria-pressed="' + (active === i) + '"><small>' + String(i + 1).padStart(2, '0') + '</small><span>' + esc(B.strip(slide.title) || 'Untitled slide') + '</span></button>';
      }).join('') + '</div><div class="slide-actions"><button type="button" data-slides="add"' + (list.length >= 8 ? ' disabled' : '') + '>' + I.plus + 'Add slide</button>' +
        '<button type="button" data-slides="earlier" aria-label="Move slide earlier"' + (!active ? ' disabled' : '') + '>' + I.up + '</button>' +
        '<button type="button" data-slides="later" aria-label="Move slide later"' + (active === list.length - 1 ? ' disabled' : '') + '>' + I.down + '</button>' +
        '<button type="button" data-slides="remove" aria-label="Remove selected slide"' + (list.length <= 2 ? ' disabled' : '') + '>' + I.del + '</button></div>' +
        '<label class="slide-choice">Transition<select class="inp" data-set="transition"><option value="slide">Slide</option><option value="fade"' + (p.transition === 'fade' ? ' selected' : '') + '>Fade</option></select></label>' +
        tog('Auto-advance', 'autoplay', p.autoplay, 'In Preview and on the website') +
        (p.autoplay ? '<label class="slide-choice">Time per slide<select class="inp" data-set="interval">' + [4, 6, 9].map(function (n) {
          return '<option value="' + n + '"' + (B.slideSeconds(p.interval) === n ? ' selected' : '') + '>' + n + ' seconds</option>';
        }).join('') + '</select></label>' : '') + '</div>';
    }
    if (s.type === 'hero') {
      var pictures = s.variant === 'reveal' ? [['beforePic', 'Before photo'], ['afterPic', 'After photo']] :
        [[active ? 'slides.' + (active - 1) + '.pic' : 'pic', B.isSlideshow(s.variant) ? 'Selected slide photo' : 'Main photo']];
      if (['diptych', 'mosaic', 'invitation'].includes(s.variant)) pictures.push(['secondPic', 'Second photo']);
      if (s.variant === 'mosaic') pictures.push(['thirdPic', 'Third photo']);
      h += '<div class="field"><h3>Pictures</h3><div class="btns">' + pictures.map(function (item) {
        return '<button type="button" class="btn2" data-picture-key="' + item[0] + '">' + item[1] + '</button>';
      }).join('') + '</div></div>';
    }
    if (s.type === 'quotes' && s.variant !== 'cards' && s.variant !== 'big') {
      h += '<div class="field"><h3>Pictures</h3><div class="quote-photo-list">' + (p.items || []).map(function (it, i) {
        return '<button type="button" class="btn2" data-picture-key="items.' + i + '.portrait">' + I.photo + esc(B.strip(it.name) || 'Portrait ' + (i + 1)) + '</button>';
      }).join('') + (s.variant === 'guestbook' ? '<button type="button" class="btn2" data-picture-key="backdrop">' + I.photo + 'Cover photo</button>' : '') + '</div></div>';
    }
    if (s.type === 'contact' && s.variant !== 'form' && s.variant !== 'map') {
      h += '<div class="field"><h3>Pictures</h3><div class="btns"><button type="button" class="btn2" data-picture-key="photo">Main photo</button>' +
        (s.variant === 'spread' ? '<button type="button" class="btn2" data-picture-key="detailPhoto">Inset photo</button>' : '') + '</div></div>';
    }
    if (s.type === 'footer' && !['bar', 'center', 'line'].includes(s.variant)) {
      var footerPictures = s.variant === 'gallery' ? [['photo', 'First photo'], ['secondPhoto', 'Second photo'], ['thirdPhoto', 'Third photo']] : [['photo', 'Footer photo']];
      h += '<div class="field"><h3>Pictures</h3><div class="btns">' + footerPictures.map(function (item) {
        return '<button type="button" class="btn2" data-picture-key="' + item[0] + '">' + item[1] + '</button>';
      }).join('') + '</div></div>';
      if (s.variant === 'booking') h += '<div class="field"><h3>Booking button destination</h3>' + target(B.footerDestination(p, B.context(site, cur)), 'ctaTo') + '</div>';
    }
    if (s.type === 'logos') h += '<div class="field"><h3>Client images</h3><div class="quote-photo-list">' + (p.items || []).map(function (it, i) {
      return '<button type="button" class="btn2" data-logo-upload="' + i + '">' + I.photo + esc(B.strip(it.name) || 'Client ' + (i + 1)) + (it.logo && it.logo.img ? ' · Replace' : ' · Upload') + '</button>';
    }).join('') + '</div></div>';
    if (s.type === 'comparison') h += '<div class="field"><h3>Pictures</h3><div class="btns"><button type="button" class="btn2" data-picture-key="beforePic">First picture</button><button type="button" class="btn2" data-picture-key="afterPic">Second picture</button></div></div>';
    var pc = (B.palettes.filter(function (x) { return x.id === site.theme.palette; })[0] || B.palettes[0]).c, tone = { paper: pc[0], tint: pc[1], sage: pc[7], dark: pc[4] };
    var custom = typeof s.background === 'string' && /^#[0-9a-f]{6}$/i.test(s.background) ? s.background.toLowerCase() : '';
    var current = custom || tone[s.tone] || pc[0];
    design += '<div class="field"><h3 id="f-bg">Background</h3><div class="swatches" role="radiogroup" aria-labelledby="f-bg">' + B.tones.map(function (t) {
      return '<button type="button" class="sw" role="radio" data-k="tone" data-v="' + t.id + '" aria-checked="' + (!custom && s.tone === t.id) + '"><i style="background:' + tone[t.id] + '"></i>' + t.name + '</button>';
    }).join('') + '<button type="button" role="radio" class="sw" data-custom-bg aria-checked="' + !!custom + '"><i style="background:' + (custom || 'linear-gradient(120deg,#ff8178,#ffda75,#70dac2,#829aff,#d391ee)') + '"></i>Custom</button></div>' +
      '<div class="bg-custom"' + (custom ? '' : ' hidden') + '><label>Custom <input id="bg-picker" type="color" value="' + current + '"></label>' +
      '<input id="bg-hex" aria-label="Background hex" type="text" spellcheck="false" value="' + current + '">' +
      '<button type="button" class="btn2" data-bg-reset>Reset</button></div></div>';
    design += '<div class="field"><h3>Background effect</h3><div class="seg bg-effects" role="radiogroup" aria-label="Background effect">' +
      [['solid','Solid'],['gradient','Gradient'],['image','Image']].map(function (v) { return '<button type="button" role="radio" data-bg-kind="' + v[0] + '" aria-checked="' + ((s.backgroundKind || 'solid') === v[0]) + '">' + v[1] + '</button>'; }).join('') + '</div>' +
      (s.backgroundKind === 'gradient' ? '<label class="bg-effect-field">Second colour <input type="color" id="bg-second" value="' + (/^#[a-f0-9]{6}$/i.test(s.backgroundSecond || '') ? s.backgroundSecond : '#284c68') + '"></label>' : '') +
      (s.backgroundKind === 'image' ? '<div class="bg-image-tools"><button type="button" class="btn2" data-bg-image="upload">Upload image</button><button type="button" class="btn2" data-bg-image="sample">Use sample</button>' + (s.backgroundPic ? '<button type="button" class="btn2" data-bg-image="clear">Remove</button>' : '') + '</div><label class="bg-effect-field">Overlay <input type="range" id="bg-overlay" min="0" max="90" step="5" value="' + (s.backgroundOverlay == null ? 55 : s.backgroundOverlay) + '"><output>' + (s.backgroundOverlay == null ? 55 : s.backgroundOverlay) + '%</output></label>' : '') + '</div>';
    design += '<div class="field"><h3>Typography</h3>' +
      '<label class="type-control">Headings <input type="range" data-type-size="headingSize" min="80" max="140" step="5" value="' + (s.headingSize || 100) + '"><output>' + (s.headingSize || 100) + '%</output></label>' +
      '<label class="type-control">Body text <input type="range" data-type-size="bodySize" min="85" max="125" step="5" value="' + (s.bodySize || 100) + '"><output>' + (s.bodySize || 100) + '%</output></label>' +
      '<label class="type-control">Phone headings <input type="range" data-type-size="mobileHeadingSize" min="70" max="140" step="5" value="' + (s.mobileHeadingSize || s.headingSize || 100) + '"><output>' + (s.mobileHeadingSize || s.headingSize || 100) + '%</output></label>' +
      '<label class="type-control">Phone body text <input type="range" data-type-size="mobileBodySize" min="80" max="130" step="5" value="' + (s.mobileBodySize || s.bodySize || 100) + '"><output>' + (s.mobileBodySize || s.bodySize || 100) + '%</output></label>' +
      '<button type="button" class="btn2" data-type-reset>Reset sizes</button></div>';
    if (!d.pinned) design += '<div class="field"><h3 id="f-pad">Space above and below</h3><div class="seg" role="radiogroup" aria-labelledby="f-pad">' + B.pads.map(function (q) {
      return '<button type="button" role="radio" data-k="pad" data-v="' + q.id + '" aria-checked="' + (s.pad === q.id) + '">' + q.name + '</button>';
    }).join('') + '</div></div>';
    if (d.item && n != null) h += '<div class="field"><h3>Items in this section</h3><div class="stepper"><span>' + n + (n === 1 ? ' item' : ' items') + '</span><div>' +
      '<button type="button" data-items="-1" aria-label="Remove the last item"' + (n <= d.min ? ' disabled' : '') + '>' + I.minus + '</button>' +
      '<button type="button" data-items="1" aria-label="Add an item"' + (n >= d.max ? ' disabled' : '') + '>' + I.plus + '</button></div></div></div>';
    if (s.type === 'hero') h += '<details class="field hero-targets"' + (linksOpen ? ' open' : '') + '><summary>Button destinations</summary><h3>First button</h3>' + target(p.ctaTo || '#contact', 'ctaTo') + '<h3>Second button</h3>' + target(p.secondaryTo || '#work', 'secondaryTo') + '</details>';
    if (s.type === 'header') h += '<div class="field"><h3>Button</h3>' + tog('Show the button', 'showCta', p.showCta !== false) + (p.showCta !== false ? target(p.ctaTo || '#contact', 'ctaTo') : '') + '</div>' +
      '<div class="field"><h3>Menu</h3>' + menuRows(s) + '</div>';
    if (s.type === 'header') advanced += '<div class="field">' + tog('Stay at the top while scrolling', 'sticky', p.sticky, 'Seen in Preview') + '</div>';
    if (s.type === 'footer') h += '<div class="field"><h3>Menu</h3>' + tog('Show the menu', 'showNav', p.showNav !== false) + (p.showNav !== false ? menuRows(s) : '') + '</div>' +
      '<div class="field"><h3>Social links</h3><ul class="rows">' + (p.social || []).map(function (x, i) {
        return '<li><div class="row-top"><select class="inp" data-set="social.' + i + '.k" aria-label="Network">' + Object.keys(B.social).map(function (k) { return '<option value="' + k + '"' + (x.k === k ? ' selected' : '') + '>' + B.social[k][0] + '</option>'; }).join('') + '</select>' +
          '<button type="button" class="mini" data-soc="del" data-i="' + i + '" aria-label="Remove">' + I.x + '</button></div><input class="inp" type="url" inputmode="url" data-set="social.' + i + '.u" data-url value="' + escA(x.u || '') + '" placeholder="https://" aria-label="Address"></li>';
      }).join('') + '</ul>' + ((p.social || []).length < 6 ? '<button type="button" class="addrow" data-soc="add">' + I.plus + 'Add a social link</button>' : '') + '</div>';
    if (!h) h = '<p class="settings-hint">Select text or a picture on the page to edit it. Use Add to insert a block.</p>';
    var limits = range(), pos = indexOf(s.id);
    if (!d.pinned) {
      advanced += '<div class="field"><h3>Section order</h3><div class="btns">' +
        '<button type="button" class="btn2" data-a="up"' + (pos <= limits[0] ? ' disabled' : '') + '>' + I.up + 'Move up</button>' +
        '<button type="button" class="btn2" data-a="down"' + (pos >= limits[1] - 1 ? ' disabled' : '') + '>' + I.down + 'Move down</button></div></div>';
    }
    advanced += '<div class="field"><h3>Visibility</h3>' +
      tog(d.pinned ? 'Show on all pages' : 'Show on this page', 'visible', !s.hidden) + '</div>';
    if (!d.pinned) advanced += '<div class="acts"><button type="button" class="act" data-a="dup">' + I.dup + 'Duplicate section<kbd>Ctrl D</kbd></button>' +
      '<button type="button" class="act act-del" data-a="del">' + I.del + 'Remove section<kbd>Del</kbd></button></div>';
    box.innerHTML = head + settingsHTML(activeTab, { content: h, design: design, advanced: advanced });
    box.scrollTop = keepY;
  }
  // The thing a setting writes to: `@key` means the selected block or item, anything else the section.
  function setOn(s, key, v) {
    if (key.charAt(0) === '@') {
      var blk = selBlock(), o = blk ? blk.b : selB && (getPath(s.props, selB.path) || [])[selB.i];
      if (!o) return;
      if (key === '@key' && v) getPath(s.props, selB.path).forEach(function (it) { it.key = false; });
      o[key.slice(1)] = v;
    } else setPath(s.props, key, v);
  }
  function refocus(q) { if (!q) return; var n = $(q, $('#inspector')); if (n && !n.disabled) n.focus({ preventScroll: true }); }
  $('#inspector').addEventListener('click', function (e) {
    var b = e.target.closest('button'), s = sel && byId(sel); if (!b || !s) return;
    var id = sel, D = b.dataset, p = s.props, q = null;
    if (D.settings) return switchSettings(D.settings);
    if (D.bgKind) { s.backgroundKind = D.bgKind; if (D.bgKind === 'image' && !s.backgroundPic) s.backgroundPic = B.samplePicture('courtyard'); commit(); render(); return; }
    if (D.logoUpload !== undefined) { var logoIndex = Number(D.logoUpload); pick(function (file) { setPic(id, 'items.' + logoIndex + '.logo', file); }); return; }
    if (D.bgImage) { if (D.bgImage === 'upload') pick(function (file) { setPic(id, 'backgroundPic', file); }); else { if (D.bgImage === 'sample') s.backgroundPic = B.samplePicture('courtyard'); else delete s.backgroundPic; commit(); render(); } return; }
    if (D.typeReset !== undefined) { delete s.headingSize; delete s.bodySize; delete s.mobileHeadingSize; delete s.mobileBodySize; commit(); render(); return; }
    if (D.editCopy !== undefined) {
      var field = $$('[data-edit]', secEl(id))[Number(D.editCopy)];
      if (!field) return;
      sheet(null);
      field.focus({ preventScroll: true });
      field.scrollIntoView({ block: 'center' });
      win.getSelection().selectAllChildren(field);
      return;
    }
    if (D.tog === 'visible') { hide(id); refocus('[data-tog="visible"]'); return; }
    if (D.slide !== undefined) {
      slidePositions[id] = Number(D.slide); selPic = selB = null; draw(); inspector(); q = '[data-slide="' + D.slide + '"]';
    } else if (D.slides) { editSlides(s, D.slides); q = '[data-slide="' + slidePositions[id] + '"]'; }
    else if (D.pictureKey) {
      if (s.type === 'quotes' && s.variant === 'portrait-slider') { slidePositions[id] = Number(D.pictureKey.split('.')[1]); draw(); }
      select(id, { pic: D.pictureKey }); $('#inspector').scrollTop = 0; q = '[data-pic="up"]'; }
    else if (D.customBg !== undefined) {
      $$('#inspector .swatches .sw').forEach(function (item) { item.setAttribute('aria-checked', item === b); });
      $('.bg-custom').hidden = false;
      $('#bg-hex').select();
    }
    else if (D.bgReset !== undefined || D.k === 'tone') {
      delete s.background; s.backgroundKind = 'solid';
      if (D.k === 'tone') s.tone = D.v;
      q = '[data-k="tone"][data-v="' + s.tone + '"]';
      commit(); render();
    }
    else if (D.k) { patch(id, D.k, D.v); q = '[data-k="' + D.k + '"][data-v="' + D.v + '"]'; }
    else if (D.bk) { var blk = selBlock(); if (blk && blk.b[D.bk] !== D.v) { blk.b[D.bk] = D.v; commit(); render(); } q = '[data-bk="' + D.bk + '"][data-v="' + D.v + '"]'; }
    else if (D.tog) {
      var on = b.getAttribute('aria-checked') !== 'true';
      if (D.tog === 'auto' && !on && !p.menu) {
        var cx = B.context(site, cur);
        p.menu = site.pages.length > 1 ? site.pages.map(function (q) { return { label: esc(q.name), to: 'page:' + q.id }; }) :
          cx.nav.map(function (n) { var t = secs().filter(function (x) { return cx.ids[x.id] === n.id; })[0]; return { label: n.label, to: t ? 'sec:' + t.id : '#top' }; });
      }
      setOn(s, D.tog, on); commit(); render(); q = '[data-tog="' + D.tog + '"]';
    }
    else if (D.items) { items(id, +D.items); q = '[data-items="' + D.items + '"]'; }
    else if (D.row) {
      var m = p.menu || (p.menu = []), i = +D.i;
      if (D.row === 'add') m.push({ label: B.word(site, 'New link'), to: '#top' }); else if (D.row === 'del') m.splice(i, 1); else if (D.row === 'up' && i > 0) m.splice(i - 1, 0, m.splice(i, 1)[0]);
      commit(); render(); q = D.row === 'add' ? '.rows li:last-child input' : null;
    }
    else if (D.soc) { var so = p.social || (p.social = []); if (D.soc === 'add') so.push({ k: Object.keys(B.social).filter(function (k) { return !so.some(function (x) { return x.k === k; }); })[0] || 'instagram', u: '' }); else so.splice(+D.i, 1); commit(); render(); }
    else if (D.logo === 'up') pick(setLogo);
    else if (D.logo === 'clear') { site.logo = { img: null, h: (site.logo && site.logo.h) || 40 }; commit(); render(); }
    else if (D.sample && Object.hasOwn(B.samples, D.sample) && selPic) {
      setPath(p, selPic, B.samplePicture(D.sample)); commit(); render(); q = '[data-sample="' + D.sample + '"]';
    }
    else if (D.pic === 'up') { var key = selPic; pick(function (f) { setPic(id, key, f); }); }
    else if (D.pic === 'art') { var v = getPath(p, selPic) || {}; setPath(p, selPic, { art: ((v.art || 0) + 1) % B.arts }); commit(); render(); q = '[data-pic=art]'; }
    else if (D.pic === 'clear') { var w = getPath(p, selPic) || {}; setPath(p, selPic, { art: w.art || 0 }); commit(); render(); }
    else if (D.a === 'dup') dup(id);
    else if (D.a === 'up' || D.a === 'down') {
      move(id, indexOf(id) + (D.a === 'up' ? -1 : 1));
      q = '[data-a="' + D.a + '"]';
    }
    else if (D.a === 'del') { del(id); if (document.body.dataset.sheet) sheet(null); }
    else if (D.a === 'bdup') { var c1 = selBlock(); if (c1) { selB = { path: c1.path, i: c1.i }; bDup(); } }
    else if (D.a === 'bdel') { var c2 = selBlock(); if (c2) { selB = { path: c2.path, i: c2.i }; bDel(); } }
    refocus(q);
  });
  // typed and chosen values
  function liveImg(v) {
    var x = v.x == null ? 50 : v.x, y = v.y == null ? 50 : v.y, z = v.z || 1, f = picEl(sel, selPic);
    var reel = f && f.closest('.story-reel'), preview = reel && reel.querySelector('[data-reel-jump="' + reel.dataset.index + '"] img');
    [f && f.querySelector('img'), preview, $('#pan img')].forEach(function (im) { if (!im) return; im.style.objectPosition = x + '% ' + y + '%'; im.style.transformOrigin = x + '% ' + y + '%'; im.style.transform = 'scale(' + z + ')'; });
  }
  $('#inspector').addEventListener('input', function (e) {
    var t = e.target, s = sel && byId(sel); if (!s) return;
    if (t.matches('[data-mobile-crop]')) { var crop = selectedPicture(s, true); if (crop) { crop[t.dataset.mobileCrop] = Number(t.value); soon(); draw(); } return; }
    if (t.id === 'bg-second') { s.backgroundSecond = t.value; soon(); draw(); return; }
    if (t.id === 'bg-overlay') { s.backgroundOverlay = Number(t.value); t.nextElementSibling.value = t.value + '%'; soon(); draw(); return; }
    if (t.matches('[data-type-size]')) { s[t.dataset.typeSize] = Number(t.value); t.nextElementSibling.value = t.value + '%'; soon(); draw(); return; }
    if (t.matches('#bg-picker, #bg-hex')) {
      var hex = t.value.trim().toLowerCase().replace(/^#/, '');
      if (!/^[a-f0-9]{6}$/.test(hex)) return;
      s.background = '#' + hex;
      $('#bg-picker').value = s.background;
      if (t.id === 'bg-picker') $('#bg-hex').value = s.background;
      $('[data-custom-bg] i').style.background = s.background;
      soon(); draw(); return;
    }
    if (t.matches('[data-zoom]')) { var v = selectedPicture(s, true); if (v) { v.z = +t.value; liveImg(v); soon(); } }
    else if (t.matches('[data-alt]')) { var a = selectedPicture(s, true); if (a) { a.alt = t.value; var img = picEl(s.id, selPic).querySelector('img'); if (img) img.alt = t.value; soon(); } }
    else if (t.matches('[data-logo-h]')) { site.logo.h = +t.value; $$('.logo-img img', root).forEach(function (im) { im.style.height = t.value + 'px'; }); soon(); chrome(); }
    else if (t.matches('input[data-set]')) { setOn(s, t.dataset.set, t.hasAttribute('data-url') ? t.value.trim() : esc(t.value)); soon(); draw(); }
  });
  $('#inspector').addEventListener('keydown', function (e) {
    if (e.target.id === 'bg-hex' && e.key === 'Enter') { e.preventDefault(); e.target.blur(); }
  });
  $('#inspector').addEventListener('focusout', function (e) {
    if (e.target.id !== 'bg-hex' || !$('#bg-picker')) return;
    var field = e.target, hex = field.value.trim().replace(/^#/, '');
    if (/^[a-f0-9]{3}$/i.test(hex)) {
      field.value = '#' + hex.replace(/./g, '$&$&');
      field.dispatchEvent(new Event('input', { bubbles: true }));
      flush();
    } else if (!/^[a-f0-9]{6}$/i.test(hex)) {
      toast('Use a hex colour like #056078 or #abc');
    }
    field.value = $('#bg-picker').value;
  });
  $('#inspector').addEventListener('change', function (e) {
    var t = e.target, s = sel && byId(sel); if (!s) return;
    if (t.matches('select[data-set]')) { setOn(s, t.dataset.set, t.value === 'url' ? 'https://' : t.value); commit(); render(); if (t.value === 'url') refocus('input[data-set="' + t.dataset.set + '"]'); }
    else if (t.matches('input[data-url]')) { setOn(s, t.dataset.set, fixUrl(t.value)); commit(); render(); }
    else if (t.matches('input')) flush();
  });
  // drag inside the little preview to choose which part of a photo shows
  $('#inspector').addEventListener('pointerdown', function (e) {
    var pan = e.target.closest('.pan.can-pan'), s = sel && byId(sel); if (!pan || !s || e.button) return;
    var v = selectedPicture(s); if (!v) return;
    e.preventDefault();
    var x0 = e.clientX, y0 = e.clientY, vx = v.x == null ? 50 : v.x, vy = v.y == null ? 50 : v.y, w = pan.offsetWidth, h = pan.offsetHeight;
    press(e, pan, {
      slop: 1,
      start: function () { v = selectedPicture(s, true); pan.classList.add('is-panning'); },
      move: function (ev) {
        var k = 100 / (v.z || 1);
        v.x = Math.round(Math.max(0, Math.min(100, vx - (ev.clientX - x0) / w * k)));
        v.y = Math.round(Math.max(0, Math.min(100, vy - (ev.clientY - y0) / h * k)));
        liveImg(v);
      },
      end: function () { pan.classList.remove('is-panning'); commit(); }
    });
  });

  /* ── toast, coach, sheets ──────────────────────────────────── */
  var toastT = 0, toastEl = $('#toast');
  function toast(msg, act, fn) {
    clearTimeout(toastT);
    toastEl.innerHTML = '<span>' + esc(msg) + '</span>' + (act ? '<button type="button">' + act + '</button>' : '');
    toastEl.classList.toggle('is-plain', !act);
    toastEl.hidden = false;
    if (act) $('button', toastEl).onclick = function () { hideToast(); fn(); };
    toastT = setTimeout(hideToast, 6000);
  }
  function hideToast() { clearTimeout(toastT); toastEl.hidden = true; }
  function dismissCoach() { var c = $('#coach'); if (c.hidden) return; c.hidden = true; try { localStorage.setItem(SEEN, '1'); } catch (e) {} }
  function sheet(name) {
    if (name) document.body.dataset.sheet = name; else delete document.body.dataset.sheet;
    $$('.dock button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.sheet === name); });
    if (name === 'add' || name === 'layers' || name === 'style') tab(name);
    if (!name) setTarget(null);
  }
  function tab(name) {
    ['add', 'layers', 'style'].forEach(function (t) { $('#tab-' + t).setAttribute('aria-selected', t === name); $('#pane-' + t).hidden = t !== name; });
    if (document.body.dataset.sheet && document.body.dataset.sheet !== 'inspect') document.body.dataset.sheet = name;
  }

  /* ── the frame: size, device and preview ───────────────────── */
  var SIZES = { phone: [390, 844], tablet: [820, 1180] };
  function fit() {
    var tiny = window.innerWidth <= 560;
    var cs = getComputedStyle(stage), aw = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), ah = stage.clientHeight - parseFloat(cs.paddingTop);
    if (aw <= 0 || ah <= 0) return;
    var w, h;
    if (tiny || mode === 'preview') { w = aw; h = ah; }
    else if (SIZES[device]) { w = SIZES[device][0]; h = SIZES[device][1]; }
    else { w = Math.max(aw, 1024); h = 0; }
    scale = Math.min(1, aw / w);
    h = h ? Math.min(h, ah / scale) : ah / scale;
    holder.style.width = Math.round(w * scale) + 'px'; holder.style.height = Math.round(h * scale) + 'px';
    frame.style.width = w + 'px'; frame.style.height = Math.round(h) + 'px'; frame.style.transform = scale < 1 ? 'scale(' + scale + ')' : 'none';
    if (doc) {
      doc.documentElement.style.setProperty('--inv', Math.min(1.6, 1 / scale).toFixed(3));
      doc.documentElement.classList.toggle('lw-small', window.innerWidth <= 900);
    }
  }
  function setDevice(d) {
    device = d;
    $$('.devices button').forEach(function (b) { b.setAttribute('aria-checked', b.dataset.device === d); b.tabIndex = b.dataset.device === d ? 0 : -1; });
    fit(); requestAnimationFrame(chrome);
  }
  function setMode(m) {
    flush(); mode = m; if (m === 'preview') previewPositions = {};
    document.body.classList.toggle('is-preview', m === 'preview');
    doc.documentElement.classList.toggle('lw-edit', m === 'edit');
    var p = $('#preview'); p.setAttribute('aria-pressed', m === 'preview'); $('span', p).textContent = m === 'preview' ? 'Back to editing' : 'Preview';
    txt.hidden = true; sheet(null); hideToast();
    fit(); render();
    $('#exit-preview').hidden = shared || m !== 'preview';
    if (m === 'preview') win.scrollTo(0, 0);
    else $('#preview').focus();
  }
  function syncName() { var n = $('#site-name'); if (document.activeElement !== n) n.value = site.name || ''; }

  /* ── start ─────────────────────────────────────────────────── */
  function init() {
    doc = frame.contentDocument; win = frame.contentWindow; root = doc.getElementById('page');
    themeEl = doc.getElementById('lw-theme'); fontEl = doc.getElementById('lw-fonts');
    doc.documentElement.classList.add('lw-edit');

    bar = doc.createElement('div'); bar.className = 'lw-ui lw-bar'; bar.hidden = true;
    bar.innerHTML = '<button type="button" class="lw-grip" title="Drag to move">' + I.grip + '<span class="lw-name"></span></button><i class="lw-m"></i>' +
      '<button type="button" class="lw-m" data-a="up" title="Move up">' + I.up + '</button><button type="button" class="lw-m" data-a="down" title="Move down">' + I.down + '</button>' +
      '<button type="button" class="lw-m" data-a="dup" title="Duplicate">' + I.dup + '</button><button type="button" class="lw-set" data-a="set" title="Section settings">' + I.set + '</button>' +
      '<button type="button" class="lw-m lw-del" data-a="del" title="Remove">' + I.del + '</button>';
    ibar = doc.createElement('div'); ibar.className = 'lw-ui lw-bar lw-ibar'; ibar.hidden = true;
    ibar.innerHTML = '<button type="button" class="lw-grip" title="Drag to move">' + I.grip + '<span class="lw-name"></span></button><i></i>' +
      '<button type="button" data-a="prev" title="Move back">' + I.prev + '</button><button type="button" data-a="next" title="Move forward">' + I.next + '</button>' +
      '<button type="button" data-a="dup" title="Duplicate">' + I.dup + '</button><button type="button" class="lw-del" data-a="del" title="Remove">' + I.del + '</button>';
    addBtn = doc.createElement('button'); addBtn.type = 'button'; addBtn.className = 'lw-ui lw-add'; addBtn.hidden = true; addBtn.innerHTML = I.plus + '<span>Add section</span>';
    dropEl = doc.createElement('div'); dropEl.className = 'lw-ui lw-drop'; dropEl.hidden = true; dropEl.innerHTML = '<span></span>';
    dropB = doc.createElement('div'); dropB.className = 'lw-ui lw-dropb'; dropB.hidden = true;
    txt = doc.createElement('div'); txt.className = 'lw-ui lw-txt'; txt.hidden = true;
    txt.innerHTML = '<div class="lw-tools" style="display:flex;gap:1px"><button type="button" data-c="bold" title="Bold" aria-pressed="false"><b>B</b></button><button type="button" data-c="italic" title="Italic" aria-pressed="false"><i style="font-family:Georgia,serif">I</i></button><button type="button" data-c="link" title="Link" aria-pressed="false">' + I.link + '</button></div>' +
      '<form class="lw-linker" style="display:flex;gap:3px" hidden><input type="text" placeholder="Paste a link, or leave empty to remove" aria-label="Link address"><button type="submit">Done</button></form>';
    [bar, ibar, addBtn, dropEl, dropB, txt].forEach(function (n) { doc.body.appendChild(n); });
    var st = doc.createElement('style'); st.textContent = '.lw-linker[hidden],.lw-tools[hidden]{display:none!important}'; doc.head.appendChild(st);

    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b || !sel) return;
      var a = b.dataset.a, i = indexOf(sel);
      if (a === 'up') move(sel, i - 1); else if (a === 'down') move(sel, i + 1); else if (a === 'dup') dup(sel); else if (a === 'del') del(sel); else if (a === 'set') sheet('inspect');
    });
    $('.lw-grip', bar).addEventListener('pointerdown', gripDown);
    ibar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b || !sel || !selB) return;
      var a = b.dataset.a;
      if (a === 'prev') bMove(-1); else if (a === 'next') bMove(1); else if (a === 'dup') bDup(); else if (a === 'del') bDel();
    });
    $('.lw-grip', ibar).addEventListener('pointerdown', itemDown);
    addBtn.addEventListener('click', function () {
      openSectionPicker(Number(addBtn.dataset.at));
    });
    txt.addEventListener('mousedown', function (e) { if (e.target.tagName !== 'INPUT') e.preventDefault(); });
    txt.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return;
      if (b.dataset.c === 'link') { txtRange = win.getSelection().getRangeAt(0).cloneRange(); txtLink(true); }
      else { doc.execCommand(b.dataset.c); txtShow(); }
    });
    $('.lw-linker', txt).addEventListener('submit', function (e) { e.preventDefault(); txtApply(); });
    $('input', txt).addEventListener('keydown', function (e) { if (e.key === 'Escape') { txtLink(false); txt.hidden = true; } e.stopPropagation(); });
    $('input', txt).addEventListener('blur', function () { setTimeout(function () { if (txt.classList.contains('is-link') && doc.activeElement !== $('input', txt)) { txtLink(false); txt.hidden = true; } }, 120); });

    doc.addEventListener('input', onInput);
    doc.addEventListener('keydown', onKey);
    doc.addEventListener('paste', onPaste);
    doc.addEventListener('selectionchange', txtShow);
    doc.addEventListener('focusout', function (e) {
      var field = e.target.closest && e.target.closest('[data-edit]');
      if (!field) return;
      flush();
      var shortcut = $('#inspector [data-edit-copy="' + $$('[data-edit]', field.closest('[data-sid]')).indexOf(field) + '"]');
      if (shortcut) shortcut.title = $('span', shortcut).textContent = field.textContent.trim() || 'Empty text';
      if (field.classList.contains('h1') && field.closest('.reel-slide') && sel) {
        var label = $('#inspector [data-slide="' + (slidePositions[sel] || 0) + '"] span');
        var title = field.textContent.trim() || 'Untitled slide';
        if (label) label.textContent = title;
        var jump = field.closest('.story-reel').querySelector('[data-reel-jump="' + (slidePositions[sel] || 0) + '"]');
        if (jump) {
          jump.setAttribute('aria-label', field.closest('.reel-slide').getAttribute('aria-label').split(' / ')[0] + ' · ' + title);
          var chapter = jump.querySelector('.hero-chapter-name');
          if (chapter) chapter.textContent = title;
        }
      }
      if (field.closest('.people') && field.dataset.edit.endsWith('.name')) {
        var words = field.textContent.trim().split(/\s+/);
        field.closest('li').querySelector('.monogram').textContent = words[0].charAt(0) + (words.length > 1 ? words[words.length - 1].charAt(0) : '');
      }
    });
    doc.addEventListener('focusin', function (e) {
      var s = e.target.closest && e.target.closest('[data-sid]'); if (!s || mode !== 'edit' || !e.target.closest('[data-edit]')) return;
      var it = e.target.closest('[data-i]'), b = it ? { path: it.closest('[data-stack]').dataset.stack, i: +it.dataset.i } : null;
      if (s.dataset.sid !== sel || (b ? !selB || selB.path !== b.path || selB.i !== b.i : !!selB) || selPic) select(s.dataset.sid, { b: b });
    });
    doc.addEventListener('dragstart', function (e) { e.preventDefault(); });
    // files dropped from the computer land on the picture under the pointer
    var overPic = null;
    function fileOver(e) {
      var has = e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') > -1; if (!has || mode !== 'edit') return null;
      e.preventDefault();
      var f = e.target.closest && e.target.closest('.pic');
      if (overPic && overPic !== f) overPic.classList.remove('is-over');
      overPic = f; if (f) { f.classList.add('is-over'); e.dataTransfer.dropEffect = 'copy'; } else e.dataTransfer.dropEffect = 'none';
      return f;
    }
    doc.addEventListener('dragover', fileOver);
    doc.addEventListener('dragleave', function (e) { if (overPic && !e.relatedTarget) { overPic.classList.remove('is-over'); overPic = null; } });
    doc.addEventListener('drop', function (e) {
      var f = fileOver(e); if (overPic) overPic.classList.remove('is-over'); overPic = null;
      var file = f && e.dataTransfer.files[0]; if (!file) return;
      var sE = f.closest('[data-sid]'); select(sE.dataset.sid, { pic: f.dataset.pic }); setPic(sE.dataset.sid, f.dataset.pic, file);
    });
    // a space typed into a question must not fold the answer shut
    doc.addEventListener('keyup', function (e) { if (e.key === ' ' && e.target.closest && e.target.closest('summary [data-edit]')) e.preventDefault(); });
    doc.addEventListener('submit', function (e) {
      if (e.target.closest('.lw-ui')) return;
      e.preventDefault();
      var n = e.target.querySelector('.form-note'); if (n && mode === 'preview') n.textContent = 'This is a preview, so nothing was sent.';
    });
    doc.addEventListener('click', function (e) {
      if (e.target.closest('.lw-bar, .lw-add, .lw-txt')) return;
      var a = e.target.closest('a');
      if (mode === 'preview') {
        var hd = e.target.closest('.s-header'), bg = e.target.closest('.burger');
        if (bg) { var open = hd.classList.toggle('nav-open'); bg.setAttribute('aria-expanded', open); return; }
        if (a) {
          var h = a.getAttribute('href') || '';
          e.preventDefault();
          if (h.indexOf('#page=') === 0) { var q = h.slice(6).split(':'), pi = pageIx(q[0]); if (pi > -1) goPage(pi, q[1]); }
          else if (h.charAt(0) === '#') {
            var t = h === '#top' || h === '#' ? doc.body : doc.getElementById(h.slice(1));
            if (t) t.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
            else site.pages.some(function (pg, n) {   // the section lives on another page
              var ids = B.context(site, n).ids, hit = Object.keys(ids).some(function (k) { return ids[k] === h.slice(1); });
              if (hit) goPage(n, h.slice(1)); return hit;
            });
          }
          else if (SAFE.test(h)) window.open(h, '_blank', shared ? 'noopener,noreferrer' : 'noopener');
          $$('.nav-open', root).forEach(function (n) { n.classList.remove('nav-open'); });
        }
        return;
      }
      if (a || e.target.closest('button') || (e.target.closest('summary') && e.target.closest('[data-edit]'))) e.preventDefault();
      var s = e.target.closest('[data-sid]');
      if (!s) { select(null); return; }
      var it = e.target.closest('[data-i]'), f = e.target.closest('.pic'), sw = e.target.closest('.lw-swap');
      select(s.dataset.sid, { b: it ? { path: it.closest('[data-stack]').dataset.stack, i: +it.dataset.i } : null, pic: f ? f.dataset.pic : null });
      if (sw) { dismissCoach(); if (window.innerWidth <= 900) sheet('inspect'); else { $('#inspector').scrollTop = 0; refocus('[data-pic=up]'); } return; }
      if (document.body.dataset.sheet) sheet(null);
    });
    doc.addEventListener('dblclick', function (e) { var f = mode === 'edit' && e.target.closest('.pic'); if (!f || e.target.closest('.lw-ui')) return; var sid = f.closest('[data-sid]').dataset.sid, key = f.dataset.pic; pick(function (file) { setPic(sid, key, file); }); });
    new ResizeObserver(function () { chrome(); }).observe(root);
    win.addEventListener('scroll', function () { if (!txt.hidden) txtShow(); }, { passive: true });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(chrome);

    hist.s = [JSON.stringify(site)]; hist.i = 0;
    if (shared) {
      document.title = site.name || 'Website';
      setMode('preview');
      document.documentElement.classList.add('lw-ready');
      fit();
      $('#viewer-state').hidden = true;
      return;
    }
    saveStatus();
    library(); setTarget(null); syncName(); fit(); render(); histUI();
    $('#header-layouts').disabled = $('#footer-layouts').disabled = $('#hero-layouts').disabled = $('#contact-layouts').disabled = $('#testimonial-layouts').disabled = search.disabled = false;
    try { if (site.tpl !== 'blank' && !localStorage.getItem(SEEN) && !document.documentElement.classList.contains('is-embedded')) $('#coach').hidden = false; } catch (e) {}
    if (window.innerWidth <= 900) $('#coach p').innerHTML = '<b>Tap any text</b> to rewrite it. Use <b>Add</b> below for new sections.';
    document.documentElement.classList.add('lw-ready');
    var params = new URLSearchParams(location.search);
    if (params.get('section') === 'footer') openLayouts('footer', true);
    else if (params.get('section') === 'hero') openLayouts('hero', true);
    else if (params.get('section') === 'contact') openLayouts('contact', true);
    else if (params.get('section') === 'testimonials') openLayouts('quotes', true);
  }

  // top bar and panels
  $('#undo').addEventListener('click', function () { step(-1); });
  $('#redo').addEventListener('click', function () { step(1); });
  $('#exit-preview').addEventListener('click', function () { setMode('edit'); });
  $('#preview').addEventListener('click', function () { setMode(mode === 'edit' ? 'preview' : 'edit'); });
  $('#reset').addEventListener('click', function () {
    flush(); cloudKeep(null); site = site.tpl === 'blank' ? blankSite() : B.template(site.tpl).build(); cur = 0; renaming = null; sel = null; selB = selPic = null; goal = null; commit(); render(); syncName(); win.scrollTo(0, 0);
    toast('Back to the starting site', 'Undo', function () { step(-1); });
  });
  /* templates: a small live preview of each, drawn with the real sections */
  var tplEl = $('#tpl'), tplBuilt = false;
  function tplOpen() {
    if (!tplBuilt) {
      tplBuilt = true;
      $('#tpl-grid').innerHTML = B.templates.map(function (t) {
        var d = t.build(), c = B.context(d, 0);
        var page = '<!doctype html><html lang="' + (d.theme.dir === 'rtl' ? 'ar" dir="rtl' : 'en') + '"><head><meta charset="utf-8"><link rel="stylesheet" href="' + escA(B.fontURL(d.theme)) + '"><link rel="stylesheet" href="/templates/lawha-builder/demo/site.css?v=bg3">' +
          '<style>:root{' + B.themeCSS(d.theme) + '}html{overflow:hidden}</style></head><body>' + d.pages[0].sections.slice(0, 4).map(function (x) { return B.html(x, c); }).join('') + '</body></html>';
        return '<article class="tpl-card' + (t.id === site.tpl ? ' is-on' : '') + '"><div class="tpl-shot"><iframe tabindex="-1" aria-hidden="true" scrolling="no" srcdoc="' + escA(page) + '"></iframe></div>' +
          '<div class="tpl-meta"><div><h3>' + t.name + '</h3><p>' + t.kind + ' \u00b7 ' + d.pages.length + (d.pages.length === 1 ? ' page' : ' pages') + '</p></div>' +
          '<button type="button" class="tb tb-main" data-tpl="' + t.id + '">Use this<span class="sr"> template: ' + t.name + '</span></button></div><p class="tpl-about">' + t.about + (t.from ? ' Follows the ' + t.from + ' design in the showroom.' : '') + '</p></article>';
      }).join('');
    }
    $$('.tpl-card', tplEl).forEach(function (c) { c.classList.toggle('is-on', $('[data-tpl]', c).dataset.tpl === site.tpl); });
    sheet(null);
    if (tplEl.showModal) tplEl.showModal(); else tplEl.setAttribute('open', '');
  }
  function tplClose() { if (tplEl.close) tplEl.close(); else tplEl.removeAttribute('open'); }
  function tplUse(id) {
    var t = B.template(id);
    flush(); if (mode !== 'edit') setMode('edit');
    site = t.build(); cur = 0; renaming = null; sel = null; selB = selPic = null; goal = null; cloudKeep(null);
    commit(); render(); syncName(); win.scrollTo(0, 0); tplClose(); dismissCoach();
    $('#dock-inspect').disabled = true;
    toast(t.name + ' is ready to edit', 'Undo', function () { step(-1); });
  }
  $('#tpl-open').addEventListener('click', tplOpen);
  $('#tpl-open2').addEventListener('click', tplOpen);
  $('#tpl-x').addEventListener('click', tplClose);
  tplEl.addEventListener('click', function (e) {
    if (e.target === tplEl) { tplClose(); return; }   // a click on the backdrop
    var b = e.target.closest('[data-tpl]'), c = !b && e.target.closest('.tpl-shot');
    if (c) b = $('[data-tpl]', c.parentNode);
    if (b) tplUse(b.dataset.tpl);
  });
  /* saving online: the design goes to the server and comes back as a link */
  var memoryRec, keyFailed = false, cloudGeneration = 0, CLOUD = 'lawha:cloud:v1', API = '/api/lawha/designs', Safe = window.LawhaSafe;
  function cloudRec() { if (memoryRec !== undefined) return memoryRec; try { var r = JSON.parse(localStorage.getItem(CLOUD)); return r && r.code && r.key ? r : null; } catch (e) { return null; } }
  function cloudKeep(r) {
    memoryRec = r;
    if (!r) { savedAs = null; cloudGeneration++; }
    try {
      if (r) localStorage.setItem(CLOUD, JSON.stringify(r));
      else localStorage.removeItem(CLOUD);
      keyFailed = false;
    } catch (e) { keyFailed = !!r; }
  }
  function shareURL(code) { return location.origin + '/templates/lawha-builder/demo/?d=' + code; }
  function ask(url, o) {
    return fetch(url, o).then(function (r) {
      return r.json().catch(function () { throw new Error('Online saving is unavailable on this server.'); }).then(function (j) { if (!r.ok) { var e = new Error(j.error || 'Saving did not work. Try again in a moment.'); e.status = r.status; throw e; } return j; });
    });
  }
  var saving = null;
  function cloudSave() {
    if (saving) return saving.then(function (result) { return savedAs === JSON.stringify(site) ? result : cloudSave(); });
    flush();
    var generation = cloudGeneration, body = JSON.stringify(site), rec = cloudRec(), J = { 'Content-Type': 'application/json' };
    var pictures = Safe.pictures(site);
    if (pictures.length > 24) return Promise.reject(new Error('Online designs support up to 24 uploaded pictures. Remove some or download the site instead.'));
    if (site.pages.some(function (p) { return p.sections.length > 40; })) return Promise.reject(new Error('Online designs support 40 sections per page. Move some to a new page.'));
    if (pictures.some(function (id) { return !B.media[id]; })) return Promise.reject(new Error('Replace missing pictures before saving online.'));
    var make = function () { return ask(API, { method: 'POST', headers: J, body: body }).then(function (j) { if (!j.code || !j.key) throw new Error('Could not confirm the online save.'); rec = { code: j.code, key: j.key, m: [] }; }); };
    savedAs = null;
    var first = rec ? ask(API + '/' + rec.code, { method: 'PUT', headers: Object.assign({ 'X-Lawha-Key': rec.key }, J), body: body }).catch(function (e) { if (e.status === 403 || e.status === 404) return make(); throw e; }) : make();
    saving = first.then(function () {
      rec.m = rec.m.filter(function (id) { return pictures.indexOf(id) >= 0; });
      var todo = pictures.filter(function (id) { return B.media[id] && rec.m.indexOf(id) < 0; });
      return todo.reduce(function (chain, id) {
        return chain.then(function () { return fetch(B.media[id]); }).then(function (r) { return r.blob(); })
          .then(function (blob) { return ask(API + '/' + rec.code + '/media/' + id, { method: 'PUT', headers: { 'X-Lawha-Key': rec.key, 'Content-Type': 'image/webp' }, body: blob }); })
          .then(function () { rec.m.push(id); });
      }, Promise.resolve());
    }).then(function () {
      if (generation !== cloudGeneration) throw new Error('The design changed. Save the current website again.');
      cloudKeep({ code: rec.code, key: rec.key, m: rec.m });
      savedAs = body;
      return { code: rec.code, url: shareURL(rec.code) };
    }, function (e) {
      if (generation === cloudGeneration && rec && rec.code) cloudKeep({ code: rec.code, key: rec.key, m: rec.m });
      throw e;
    }).finally(function () { saving = null; });
    return saving;
  }
  var savedAs = null;   // the exact design the link holds, to tell when it is behind
  // Shared sites never read or replace the visitor's editor draft or media database.
  function cloudOpen(code) {
    var state = $('#viewer-state');
    state.hidden = false;
    if (!/^[a-z0-9]{10}$/.test(code)) { state.textContent = 'Invalid website link.'; return; }
    ask(API + '/' + code, { cache: 'no-store' }).then(function (j) {
      var d = Safe.design(j.site);
      if (!d || !valid(d)) throw new Error('This website could not be opened.');
      site = upgrade(link(d));
      Safe.pictures(d).forEach(function (id) {
        B.media[id] = API + '/' + code + '/media/' + encodeURIComponent(id);
      });
      boot();
    }).catch(function (e) {
      state.textContent = e.message || 'This website could not be opened.';
    });
  }

  /* finishing: download the files, or hand the design over */
  var doneEl = $('#done');
  function brief(url) {
    var t = B.template(site.tpl), th = site.theme, pal = B.palettes.filter(function (x) { return x.id === th.palette; })[0] || B.palettes[0], f = B.fonts.filter(function (x) { return x.id === th.fonts; })[0] || B.fonts[0];
    return 'I designed a site in Webenvo and would like it built and launched.\n\n' +
      'Site name: ' + (site.name || 'not named yet') + '\nStarted from: ' + t.name + ' (' + t.kind + ')\n' +
      'Pages: ' + site.pages.map(function (p) { return B.strip(p.name); }).join(', ') + '\n' +
      'Look: ' + pal.name + (th.accent ? ' with accent ' + th.accent : '') + ', ' + f.name + ' ' + f.sub + ', ' + (th.dir === 'rtl' ? 'Arabic, right to left' : 'English, left to right') + '\n\n' +
      (url ? 'Open my design: ' + url + '\n\n' : 'I can send the downloaded files.\n\n') + 'About my business: ';
  }
  function brandPreview() {
    var src = site.favicon && B.media[site.favicon.img], icon = $('#brand-icon');
    $('#brand-title').textContent = window.LawhaExport.tabTitle(site, +$('#seo-page').value);
    icon.hidden = !src;
    if (src) icon.src = src;
    else icon.removeAttribute('src');
    $('#brand-upload').textContent = src ? 'Replace favicon' : 'Upload favicon';
    $('#brand-remove').hidden = !site.favicon;
    $('#brand-note').textContent = 'A square PNG with a simple mark works best.';
  }
  $('#brand-name').oninput = function (e) {
    site.tabBrand = e.target.value;
    soon(); brandPreview(); linkUI();
  };
  $('#brand-upload').onclick = function () { $('#brand-file').click(); };
  $('#brand-file').onchange = async function (e) {
    var owner = site, file = e.target.files[0];
    if (!file) return;
    e.target.value = '';
    $('#brand-upload').disabled = true;
    var id = await keep(file, 128, true);
    $('#brand-upload').disabled = false;
    if (owner !== site) return;
    if (!id) { $('#brand-note').textContent = 'Choose a readable image file.'; return; }
    site.favicon = { img: id };
    commit(); brandPreview(); linkUI();
  };
  $('#brand-remove').onclick = function () {
    delete site.favicon;
    commit(); brandPreview(); linkUI();
  };
  function seoPageUI() {
    var picker = $('#seo-page'), index = Number(picker.value);
    if (!site.pages[index]) index = cur;
    picker.innerHTML = site.pages.map(function (page, i) { return '<option value="' + i + '">' + esc(B.strip(page.name)) + '</option>'; }).join('');
    picker.value = String(index);
    brandPreview();
    $('#seo-title').value = site.pages[index].seoTitle || '';
    $('#seo-description').value = site.pages[index].seoDescription || '';
    var image = site.pages[index].sharePhoto, src = image && B.media[image.img];
    $('#seo-preview').hidden = !src;
    if (src) $('#seo-preview').src = src;
    else $('#seo-preview').removeAttribute('src');
    $('#seo-upload').textContent = src ? 'Replace image' : 'Upload image';
    $('#seo-remove').hidden = !image;
    $('#seo-error').textContent = '';
  }
  $('#seo-upload').onclick = function () { $('#seo-file').click(); };
  $('#seo-file').onchange = async function (e) {
    var page = site.pages[+$('#seo-page').value], file = e.target.files[0];
    if (!file) return;
    e.target.value = '';
    $('#seo-upload').disabled = true;
    $('#seo-error').textContent = 'Preparing image…';
    var id = await keep(file, 1600);
    $('#seo-upload').disabled = false;
    if (!id) { $('#seo-error').textContent = 'Choose a readable image file.'; return; }
    if (!site.pages.includes(page)) return;
    page.sharePhoto = { img: id };
    commit(); seoPageUI(); linkUI();
  };
  $('#seo-remove').onclick = function () {
    delete site.pages[+$('#seo-page').value].sharePhoto;
    commit(); seoPageUI(); linkUI();
  };
  $('#seo-base').oninput = function (e) {
    site.publishBase = e.target.value.trim();
    soon(); linkUI();
  };
  $('#seo-page').addEventListener('change', seoPageUI);
  ['title','description'].forEach(function (key) {
    $('#seo-' + key).addEventListener('input', function (event) {
      var page = site.pages[Number($('#seo-page').value)];
      page[key === 'title' ? 'seoTitle' : 'seoDescription'] = event.target.value;
      brandPreview(); linkUI();
      soon();
    });
  });
  function doneOpen() {
    flush(); sheet(null);
    var n = site.pages.length, files = window.LawhaExport.slugs(site), pics = Object.keys(B.media).filter(function (id) { return JSON.stringify(site).indexOf('"' + id + '"') > -1; }).length;
    $('#done-sum').textContent = (site.name || 'Your site') + ': ' + n + (n === 1 ? ' page' : ' pages') + (pics ? ', ' + pics + (pics === 1 ? ' uploaded picture' : ' uploaded pictures') : '') + '.';
    $('#seo-page').replaceChildren(new Option('', String(cur)));
    $('#brand-name').value = site.tabBrand || '';
    $('#seo-base').value = site.publishBase || '';
    seoPageUI();
    var targets = B.linkTargets(site), issues = new Set(), fixes = new Map();
    site.pages.forEach(function (page, i) {
      var context = B.context(site, i);
      page.sections.forEach(function (section) {
        if (section.hidden) return;
        B.visitorLinks(B.html(section, context), targets, function (href, label) {
          var target = href === '#contact' ? 'Contact' : href === '#work' ? 'Gallery' : href.slice(1) || 'destination';
          if (href === '#contact' || href === '#work') fixes.set(target, href === '#contact' ? 'contact' : 'gallery');
          issues.add(page.name + ' · ' + (label || section.type) + ' → ' + target);
        });
      });
    });
    $('#link-warning').textContent = issues.size ? 'Missing links are omitted from previews and downloads. Add the destination or change the link. ' + Array.from(issues).join(' • ') : '';
    fixes.forEach(function (type, name) {
      var button = document.createElement('button');
      button.type = 'button'; button.className = 'tb';
      button.textContent = '+ Add ' + name;
      button.onclick = function () {
        doneClose();
        var hidden = secs().find(function (s) { return s.type === type && s.hidden; });
        if (hidden) { hidden.hidden = false; commit(); render(); reveal(hidden.id); }
        else add(type, range()[1]);
      };
      $('#link-warning').append(' ', button);
    });
    $('#done-files').innerHTML = site.pages.map(function (p) { return '<li><code>' + files[p.id] + '</code><span>' + esc(B.strip(p.name)) + '</span></li>'; }).join('');
    linkUI();
    if (doneEl.showModal) doneEl.showModal(); else doneEl.setAttribute('open', '');
  }
  function linkUI(msg) {
    var rec = cloudRec(), box = $('#done-link'), fresh = rec && savedAs === JSON.stringify(site);
    box.hidden = !fresh; if (rec) $('#done-url').value = shareURL(rec.code);
    $('#done-save').textContent = !rec ? 'Save and get a link' : fresh ? 'Saved \u2713' : 'Save latest changes';
    $('#done-save').disabled = !!fresh;
    $('#done-msg').textContent = msg || (keyFailed ? 'This browser could not remember the editing key. Copy the link and download a backup before closing.' : rec && !fresh ? 'The link shows the design as it was last saved.' : '');
  }
  function saveClick() {
    var b = $('#done-save'); b.disabled = true; b.textContent = 'Saving\u2026';
    cloudSave().then(function () { linkUI(); if (!$('#done-link').hidden) { $('#done-url').focus(); $('#done-url').select(); } }, function (e) { linkUI(e.message); });
  }
  function copyLink() {
    var inp = $('#done-url'), done = function () { $('#done-copy').textContent = 'Copied \u2713'; setTimeout(function () { $('#done-copy').textContent = 'Copy'; }, 1600); };
    inp.focus(); inp.select();
    function fallback() {
      try { if (document.execCommand('copy')) return done(); } catch (e) {}
      $('#done-msg').textContent = 'Copy the selected link manually.';
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(inp.value).then(done, fallback);
    else fallback();
  }
  // Sending saves first, so the message carries a link to the real design. The tab is opened at once so it is not blocked.
  function send(wa) {
    var w = window.open('', '_blank');
    var go = function (url) {
      var b = brief(url), to = wa ? 'https://wa.me/96896110846?text=' + encodeURIComponent(b) : '/contact/?service=websites&from=/templates/lawha-builder/&brief=' + encodeURIComponent(b);
      if (w) { try { w.opener = null; } catch (e) {} w.location.href = to; } else location.href = to;
      linkUI();
    };
    cloudSave().then(function (r) { go(r.url); }, function (error) { if (w) w.close(); linkUI(error.message); });
  }
  function doneClose() { if (doneEl.close) doneEl.close(); else doneEl.removeAttribute('open'); }
  var lastZip = null;
  function download() {
    flush();
    var result = $('#zip-result');
    result.hidden = true;
    var btn = $('#done-zip'); btn.disabled = true; btn.textContent = 'Packing\u2026';
    return window.LawhaExport.build(site).then(function (z) {
      lastZip = z;
      var name = (B.strip(site.name || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'my-site') + '.zip';
      var a = document.createElement('a'), u = URL.createObjectURL(z.blob);
      a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
      btn.textContent = 'Downloaded \u2713'; setTimeout(function () { btn.disabled = false; btn.textContent = 'Download source code (.zip)'; }, 1800);
    }, function () { btn.disabled = false; btn.textContent = 'Download source code (.zip)'; result.hidden = false; result.textContent = 'The files could not be packed. Check your connection and try again.'; });
  }
  $('#done-open').addEventListener('click', doneOpen);
  $('#done-x').addEventListener('click', doneClose);
  $('#done-zip').addEventListener('click', download);
  $('#done-save').addEventListener('click', saveClick);
  $('#done-copy').addEventListener('click', copyLink);
  $('#done-send').addEventListener('click', function () { send(false); });
  $('#done-wa').addEventListener('click', function () { send(true); });
  doneEl.addEventListener('click', function (e) { if (e.target === doneEl) doneClose(); });

  $('#site-name').addEventListener('input', function (e) { site.name = e.target.value.trim(); soon(); if (!sel) inspector(); });
  $('#site-name').addEventListener('blur', function () { flush(); syncName(); });
  $('#site-name').addEventListener('keydown', function (e) { if (e.key === 'Enter') e.target.blur(); });
  $$('.devices button').forEach(function (b) { b.addEventListener('click', function () { setDevice(b.dataset.device); }); });
  $('.devices').addEventListener('keydown', function (e) {
    var l = ['desktop', 'tablet', 'phone'], i = l.indexOf(device);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') i = (i + 1) % 3; else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') i = (i + 2) % 3; else return;
    e.preventDefault(); setDevice(l[i]); $('.devices [data-device=' + l[i] + ']').focus();
  });
  $('#tab-add').addEventListener('click', function () { tab('add'); });
  $('#tab-layers').addEventListener('click', function () { tab('layers'); });
  $('#tab-style').addEventListener('click', function () { tab('style'); });
  $$('.dock button').forEach(function (b) { b.addEventListener('click', function () { sheet(document.body.dataset.sheet === b.dataset.sheet ? null : b.dataset.sheet); }); });
  document.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) sheet(null); });
  $('#coach-x').addEventListener('click', dismissCoach);
  $('#layers').addEventListener('pointerdown', rowDown);
  $('#layers').addEventListener('keydown', function (e) {
    var li = e.target.closest('li'); if (!li || !e.target.closest('.l-main')) return;
    var id = li.dataset.id, i = indexOf(id), d = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
    if (!d) return;
    e.preventDefault(); e.stopPropagation();
    if (e.altKey) { sel = id; selB = selPic = null; move(id, i + d); }
    var rows = $$('#layers li'), n = e.altKey ? indexOf(id) : Math.max(0, Math.min(rows.length - 1, i + d));
    var t = $('.l-main', rows[n]); if (t) t.focus();
  });
  stage.addEventListener('click', function (e) { if (e.target === stage && mode === 'edit') select(null); });
  // the frame is laid out wider than it is shown; never let focus or a caret slide it sideways
  [holder, stage].forEach(function (n) { n.addEventListener('scroll', function () { if (n.scrollLeft || n.scrollTop) { n.scrollLeft = 0; n.scrollTop = 0; } }); });
  document.addEventListener('keydown', keys);
  window.addEventListener('resize', function () { fit(); if (doc) chrome(); });
  new ResizeObserver(function () { fit(); if (doc) chrome(); }).observe(stage);
  window.addEventListener('pagehide', flush);
  window.addEventListener('beforeunload', function (e) {
    flush();
    if (!shared && (!$('#save-warning').hidden || pendingPictures.size)) {
      e.preventDefault(); e.returnValue = '';
    }
  });

  function blankSite() {
    return {
      v: 1, tpl: 'blank', name: 'Untitled site', theme: B.theme0(), logo: { img: null, h: 40 },
      pages: [{ id: 'home', name: 'Home', sections: [
        B.make('header', { hidden: true }), B.make('footer', { hidden: true, tone: 'dark' })
      ] }]
    };
  }
  site = shared ? blankSite() : load() || blankSite();
  function boot() {
    frame.addEventListener('load', init, { once: true });
    frame.srcdoc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<link id="lw-fonts" rel="stylesheet" href="' + escA(B.fontURL(site.theme)) + '"><link rel="stylesheet" href="/templates/lawha-builder/demo/site.css?v=bg3"><link rel="stylesheet" href="/templates/lawha-builder/demo/canvas.css?v=bars1">' +
      '<style id="lw-theme">:root{' + B.themeCSS(site.theme) + '}</style>' +
      '</head><body id="top"><main id="page"></main></body></html>';
  }
  // bring back this browser's uploaded pictures, and forget any the site no longer uses
  if (shared) {
    cloudOpen(sharedCode);
    return;
  }
  Media.open().then(Media.all).then(function (list) {
    var used = new Set(Safe.pictures(site)), saved = load();
    var canClean = saved && JSON.stringify(saved) === JSON.stringify(site);
    list.forEach(function (m) {
      if (used.has(m[0])) B.media[m[0]] = URL.createObjectURL(m[1]);
      else if (canClean) Media.drop(m[0]);
    });
  }).then(function () {
    Safe.pictures(site).forEach(function (id) { if (!B.media[id]) pictureFailures.add(id); });
    boot();
  }, boot);

  window.Lawha = { get site() { return site; }, get sel() { return sel; }, get selB() { return selB; }, get scale() { return scale; }, get page() { return cur; }, goPage: goPage, useTemplate: tplUse, get lastZip() { return lastZip; }, save: cloudSave, brief: brief, setPic: setPic, setLogo: setLogo };
})();

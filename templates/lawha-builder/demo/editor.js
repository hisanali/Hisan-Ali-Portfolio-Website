/* Lawha — the editor. The site is plain data (see blocks.js); every change edits that data,
   records one history step, saves to this browser and redraws the page inside the frame. */
(function () {
  'use strict';
  var B = window.LawhaBlocks;
  var KEY = 'lawha:site:v1', SEEN = 'lawha:coach:v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var escA = function (s) { return esc(s).replace(/"/g, '&quot;'); };
  var plainOf = function (h) { var d = document.createElement('div'); d.innerHTML = String(h == null ? '' : h).replace(/<br>/g, ' '); return d.textContent; };

  var frame = $('#frame'), holder = $('#holder'), stage = $('#stage');
  var doc, win, root, bar, addBtn, dropEl, txt;
  var site, sel = null, mode = 'edit', device = 'desktop', scale = 1, insertAt = null;
  var hist = { s: [], i: -1 }, commitT = 0, small = false;

  var I = {
    grip: '<svg viewBox="0 0 12 16"><circle cx="3" cy="3" r="1.4"/><circle cx="9" cy="3" r="1.4"/><circle cx="3" cy="8" r="1.4"/><circle cx="9" cy="8" r="1.4"/><circle cx="3" cy="13" r="1.4"/><circle cx="9" cy="13" r="1.4"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
    dup: '<svg viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 5.5v-1a1 1 0 0 0-1-1h-9a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h1"/></svg>',
    del: '<svg viewBox="0 0 24 24"><path d="M4.5 7h15M10 11v6M14 11v6M6.5 7l.8 11.2a2 2 0 0 0 2 1.8h5.4a2 2 0 0 0 2-1.8L17.500 7M9 7V4.800a.8.8 0 0 1 .8-.8h4.400a.8.8 0 0 1 .8.8V7"/></svg>',
    set: '<svg viewBox="0 0 24 24"><path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="2.800"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24"><path d="M4 4l16 16M9.900 5.800A8.700 8.700 0 0 1 12 5.500c6 0 9.500 6.500 9.500 6.500a15 15 0 0 1-2.700 3.400M6.300 7.600A15 15 0 0 0 2.500 12S6 18.500 12 18.500c1.500 0 2.900-.4 4.100-1"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5.500" y="10.500" width="13" height="9" rx="2"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M4 9a8 8 0 0 1 14-3.500L20 8M20 4v4h-4M20 15a8 8 0 0 1-14 3.500L4 16M4 20v-4h4"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/></svg>',
    text: '<svg viewBox="0 0 24 24"><path d="M5 7V5h14v2M12 5v14M9 19h6"/></svg>',
    drag: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M12 3 9 6M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg>',
    layout: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M10 10v10"/></svg>'
  };

  /* ── data ──────────────────────────────────────────────────── */
  var secs = function () { return site.pages[0].sections; };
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
      return d && d.v === 1 && d.pages && d.pages[0] && Array.isArray(d.pages[0].sections) && d.pages[0].sections.length &&
        d.pages[0].sections.every(function (s) { return s && s.id && B.defs[s.type] && s.props; });
    } catch (e) { return false; }
  }
  function load() { try { var d = JSON.parse(localStorage.getItem(KEY)); return valid(d) ? d : null; } catch (e) { return null; } }
  function store(j) { try { localStorage.setItem(KEY, j); } catch (e) { /* private mode: keep working without saving */ } }
  function setPath(o, path, v) { var k = path.split('.'); for (var i = 0; i < k.length - 1; i++) o = o[k[i]]; o[k[k.length - 1]] = v; }
  function getPath(o, path) { return path.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); }

  /* ── history and saving ────────────────────────────────────── */
  var statusEl = $('#status');
  function busy() { statusEl.classList.add('is-busy'); }
  function commit() {
    clearTimeout(commitT); commitT = 0;
    var j = JSON.stringify(site);
    if (j !== hist.s[hist.i]) {
      hist.s.length = hist.i + 1; hist.s.push(j);
      if (hist.s.length > 120) hist.s.shift();
      hist.i = hist.s.length - 1;
      store(j);
    }
    statusEl.classList.remove('is-busy'); histUI();
  }
  function soon() { busy(); clearTimeout(commitT); commitT = setTimeout(commit, 700); }
  function flush() { if (commitT) commit(); }
  function step(d) {
    flush();
    var n = hist.i + d;
    if (n < 0 || n >= hist.s.length) return;
    hist.i = n; site = JSON.parse(hist.s[n]); store(hist.s[n]);
    if (sel && !byId(sel)) sel = null;
    hideToast(); render(); histUI(); syncName();
  }
  function histUI() { $('#undo').disabled = hist.i <= 0; $('#redo').disabled = hist.i >= hist.s.length - 1; }

  /* ── drawing the page ──────────────────────────────────────── */
  function render() {
    var ctx = B.context(secs());
    var y = win.scrollY;
    root.innerHTML = secs().map(function (s) { return B.html(s, ctx); }).join('');
    decorate();
    win.scrollTo(0, y);
    chrome(); layers(); inspector();
  }
  function decorate() {
    var edit = mode === 'edit';
    $$('[data-edit]', root).forEach(function (el) {
      if (edit) { el.setAttribute('contenteditable', 'true'); el.spellcheck = false; } else el.removeAttribute('contenteditable');
    });
    $$('a, svg', root).forEach(function (el) { el.setAttribute('draggable', 'false'); });
    if (edit) $$('.pic', root).forEach(function (f) {
      var b = doc.createElement('button');
      b.type = 'button'; b.className = 'lw-ui lw-swap'; b.setAttribute('contenteditable', 'false');
      b.innerHTML = I.swap + '<span>Next picture</span>';
      f.appendChild(b);
    });
    var el = sel && secEl(sel);
    if (el && edit) el.classList.add('is-sel');
  }
  function secEl(id) { return root.querySelector('[data-sid="' + id + '"]'); }

  // The floating bar and the "add" button that sit on the selected section.
  function chrome() {
    var el = mode === 'edit' && sel && secEl(sel), s = el && byId(sel);
    if (!el || s.hidden) { bar.hidden = addBtn.hidden = true; return; }
    var d = defOf(s), i = indexOf(sel), r = range();
    bar.hidden = false;
    bar.classList.toggle('is-pinned', !!d.pinned);
    $('.lw-name', bar).textContent = d.name;
    $('[data-a=up]', bar).disabled = i <= r[0];
    $('[data-a=down]', bar).disabled = i >= r[1] - 1;
    var short = el.offsetHeight < 150;
    bar.style.top = (short ? el.offsetTop + el.offsetHeight + 8 : el.offsetTop + 12) + 'px';
    addBtn.hidden = false;
    var above = d.pinned === 'bottom';
    addBtn.dataset.at = above ? i : i + 1;
    addBtn.style.top = (above ? el.offsetTop : el.offsetTop + el.offsetHeight) + 'px';
    if (short && !above) bar.style.top = (el.offsetTop + el.offsetHeight + 24) + 'px';
  }

  function select(id, o) {
    o = o || {};
    if (id && !byId(id)) id = null;
    if (sel !== id) {
      var old = sel && secEl(sel); if (old) old.classList.remove('is-sel');
      sel = id;
      var el = sel && secEl(sel); if (el && mode === 'edit') el.classList.add('is-sel');
      setTarget(null);
    }
    if (o.show && sel) reveal(sel);
    chrome(); layers(); inspector();
    $('#dock-inspect').disabled = !sel;
  }
  function reveal(id) {
    var el = secEl(id); if (!el) return;
    var r = el.getBoundingClientRect(), vh = win.innerHeight;
    if (r.top < 0 || r.top > vh * 0.6) win.scrollTo({ top: Math.max(0, el.offsetTop - 70), behavior: reduced() ? 'auto' : 'smooth' });
  }
  var reduced = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /* ── changes ───────────────────────────────────────────────── */
  function add(type, at) {
    var r = range(), l = secs();
    if (at == null) at = sel && !defOf(byId(sel)).pinned ? indexOf(sel) + 1 : sel && indexOf(sel) === 0 ? r[0] : r[1];
    at = Math.max(r[0], Math.min(r[1], at));
    var prev = l[at - 1], s = B.make(type);
    // alternate the background with the section above, so a new one is easy to tell apart
    s.tone = prev && prev.tone === 'paper' && type !== 'stats' ? 'tint' : 'paper';
    l.splice(at, 0, s);
    commit(); sel = s.id; setTarget(null); render();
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
    var c = JSON.parse(JSON.stringify(s)); c.id = B.uid();
    secs().splice(indexOf(id) + 1, 0, c);
    commit(); sel = c.id; render(); secEl(c.id).classList.add('is-new'); reveal(c.id);
  }
  function del(id) {
    var s = byId(id); if (!s || defOf(s).pinned) return;
    var i = indexOf(id), l = secs(), r;
    l.splice(i, 1); r = range();
    var next = l[Math.min(i, r[1] - 1)];
    sel = next && !defOf(next).pinned ? next.id : null;
    commit(); render();
    toast(defOf(s).name + ' removed', 'Undo', function () { step(-1); });
    $('#dock-inspect').disabled = !sel;
  }
  function hide(id) { var s = byId(id); if (!s) return; s.hidden = !s.hidden; commit(); render(); }
  function patch(id, k, v) { var s = byId(id); if (!s || s[k] === v) return; s[k] = v; commit(); render(); }
  function items(id, d) {
    var s = byId(id), f = defOf(s), l = s.props.items;
    if (!f.item || !l) return;
    if (d > 0 && l.length < f.max) l.push(f.item(l.length));
    else if (d < 0 && l.length > f.min) l.pop();
    else return;
    commit(); render();
  }
  function nextPic(secId, key) {
    var s = byId(secId), v = getPath(s.props, key) || {};
    setPath(s.props, key, { art: ((v.art || 0) + 1) % B.arts });
    commit(); render();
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
      else if (t === 'A') { var h = n.getAttribute('href') || ''; out += /^(https?:|mailto:|tel:|#|\/)/i.test(h) ? '<a href="' + escA(h) + '">' + inner + '</a>' : inner; }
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
    soon(); chrome(); layersSoon(); dismissCoach();
  }
  function onKey(e) {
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
  function txtApply() {
    var v = $('input', txt).value.trim(), s = win.getSelection();
    if (v && !/^(https?:|mailto:|tel:|#|\/)/i.test(v)) v = /@/.test(v) && !/\s/.test(v) ? 'mailto:' + v : 'https://' + v;
    txtLink(false);
    if (!txtRange) return;
    s.removeAllRanges(); s.addRange(txtRange);
    if (v) doc.execCommand('createLink', false, v); else doc.execCommand('unlink');
    txtShow();
  }

  /* ── keys (same shortcuts whether focus is in the page or the panels) ── */
  function keys(e) {
    var mod = e.metaKey || e.ctrlKey, k = e.key.toLowerCase(), t = e.target;
    var typing = t.closest && (t.closest('[data-edit]') || t.closest('input, textarea'));
    var field = t.closest && t.closest('input, textarea') && !t.closest('.lw-txt');
    if (mod && k === 'z' && !field) { e.preventDefault(); if (t.blur && t.closest('[data-edit]')) t.blur(); step(e.shiftKey ? 1 : -1); return; }
    if (mod && k === 'y' && !field) { e.preventDefault(); step(1); return; }
    if (typing || mode !== 'edit') return;
    if (e.key === 'Escape') { if (document.body.dataset.sheet) sheet(null); else select(null); return; }
    if (!sel) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); del(sel); }
    else if (mod && k === 'd') { e.preventDefault(); dup(sel); }
    else if (e.altKey && e.key === 'ArrowUp') { e.preventDefault(); move(sel, indexOf(sel) - 1); }
    else if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); move(sel, indexOf(sel) + 1); }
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
  var edgeY = null, edgeRaf = 0;
  function edgeScroll() {
    edgeRaf = 0; if (edgeY == null) return;
    var vh = win.innerHeight, z = 90, v = 0;
    if (edgeY < z) v = -(z - edgeY) / z; else if (edgeY > vh - z) v = (edgeY - (vh - z)) / z;
    if (v) { win.scrollBy(0, Math.max(-1, Math.min(1, v)) * 18); if (edgeMove) edgeMove(); }
    edgeRaf = requestAnimationFrame(edgeScroll);
  }
  var edgeMove = null;
  function edgeStart(fn) { edgeMove = fn; if (!edgeRaf) edgeRaf = requestAnimationFrame(edgeScroll); }
  function edgeStop() { edgeY = null; edgeMove = null; cancelAnimationFrame(edgeRaf); edgeRaf = 0; }

  // 1. moving a section by its handle, inside the page
  function gripDown(e) {
    if (e.button || !sel || defOf(byId(sel)).pinned) return;
    var grip = e.currentTarget, id = sel, x0 = e.clientX, y0 = e.clientY, on = false, ghost, at = null;
    grip.setPointerCapture(e.pointerId);
    function mv(ev) {
      if (!on) {
        if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 5) return;
        on = true; doc.documentElement.classList.add('lw-dragging'); secEl(id).classList.add('is-moving');
        ghost = doc.createElement('div'); ghost.className = 'lw-ui lw-ghost'; ghost.textContent = defOf(byId(id)).name; doc.body.appendChild(ghost);
        bar.hidden = addBtn.hidden = true;
        edgeStart(function () { at = dropAt(edgeY, id); dropShow(at, 'Move here'); });
      }
      var inv = 1 / scale;
      ghost.style.transform = 'translate(' + (ev.clientX + 14) + 'px,' + (ev.clientY + 12) + 'px) scale(' + Math.min(1.6, inv) + ')';
      edgeY = ev.clientY; at = dropAt(ev.clientY, id); dropShow(at, 'Move here');
    }
    function up() {
      grip.removeEventListener('pointermove', mv); grip.removeEventListener('pointerup', up); grip.removeEventListener('pointercancel', up);
      if (!on) return;
      edgeStop(); ghost.remove(); dropShow(null); doc.documentElement.classList.remove('lw-dragging');
      var el = secEl(id); if (el) el.classList.remove('is-moving');
      var from = indexOf(id), to = at == null ? from : at > from ? at - 1 : at;
      if (to !== from) move(id, to); else chrome();
    }
    grip.addEventListener('pointermove', mv); grip.addEventListener('pointerup', up); grip.addEventListener('pointercancel', up);
  }

  // 2. bringing a new section in from the library
  var dragged = false;
  function cardDown(e) {
    if (e.button || e.pointerType === 'touch') return;   // on touch a tap adds; dragging would fight the scroll
    var card = e.currentTarget, type = card.dataset.type, x0 = e.clientX, y0 = e.clientY, on = false, ghost, at = null, over = false;
    function where(x, y) {
      var r = frame.getBoundingClientRect();
      over = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      if (!over) { edgeY = null; at = null; dropShow(null); return; }
      edgeY = (y - r.top) / scale; at = dropAt(edgeY); dropShow(at, 'Drop ' + B.defs[type].name + ' here');
    }
    function mv(ev) {
      if (!on) {
        if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 6) return;
        on = true; card.setPointerCapture(e.pointerId);
        document.body.classList.add('is-dragging'); card.classList.add('is-lifted');
        ghost = card.cloneNode(true); ghost.classList.add('ghost'); ghost.classList.remove('is-lifted'); document.body.appendChild(ghost);
        bar.hidden = addBtn.hidden = true;
        edgeStart(function () { if (over) { at = dropAt(edgeY); dropShow(at, 'Drop ' + B.defs[type].name + ' here'); } });
      }
      ghost.style.transform = 'translate(' + (ev.clientX - 66) + 'px,' + (ev.clientY - 40) + 'px) rotate(-2.5deg)';
      where(ev.clientX, ev.clientY);
    }
    function up() {
      card.removeEventListener('pointermove', mv); card.removeEventListener('pointerup', up); card.removeEventListener('pointercancel', up);
      if (!on) return;
      dragged = true; setTimeout(function () { dragged = false; }, 0);
      edgeStop(); ghost.remove(); dropShow(null);
      document.body.classList.remove('is-dragging'); card.classList.remove('is-lifted');
      if (over && at != null) { add(type, at); dismissCoach(); } else chrome();
    }
    card.addEventListener('pointermove', mv); card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up);
  }

  // 3. reordering in the page outline
  function rowDown(e) {
    if (e.button) return;
    var grip = e.currentTarget, li = grip.closest('li'), id = li.dataset.id, list = $('#layers'), y0 = e.clientY, on = false, at = null, line;
    grip.setPointerCapture(e.pointerId);
    function mv(ev) {
      if (!on) { if (Math.abs(ev.clientY - y0) < 4) return; on = true; li.classList.add('is-moving'); line = document.createElement('div'); line.className = 'l-line'; list.appendChild(line); document.body.classList.add('is-dragging'); }
      var rows = $$('li', list), r = range(), lb = list.getBoundingClientRect();
      at = r[1];
      for (var i = r[0]; i < r[1]; i++) { var b = rows[i].getBoundingClientRect(); if (ev.clientY < b.top + b.height / 2) { at = i; break; } }
      var ref = rows[Math.min(at, rows.length - 1)].getBoundingClientRect();
      line.style.top = ((at < rows.length ? ref.top : ref.bottom) - lb.top) + 'px';
    }
    function up() {
      grip.removeEventListener('pointermove', mv); grip.removeEventListener('pointerup', up); grip.removeEventListener('pointercancel', up);
      if (!on) return;
      document.body.classList.remove('is-dragging'); line.remove(); li.classList.remove('is-moving');
      var from = indexOf(id), to = at == null ? from : at > from ? at - 1 : at;
      if (to !== from) { sel = id; move(id, to); }
    }
    grip.addEventListener('pointermove', mv); grip.addEventListener('pointerup', up); grip.addEventListener('pointercancel', up);
  }

  /* ── panels ────────────────────────────────────────────────── */
  function library() {
    var groups = {}, order = [];
    B.order.forEach(function (t) { var g = B.defs[t].group; if (!groups[g]) { groups[g] = []; order.push(g); } groups[g].push(t); });
    var title = { Story: 'Tell your story', Proof: 'Show and prove', Sell: 'Get the enquiry' };
    $('#library').innerHTML = order.map(function (g) {
      return '<div class="lib-group"><h3>' + title[g] + '</h3><div class="lib-grid">' + groups[g].map(function (t) {
        var d = B.defs[t];
        return '<button type="button" class="card" data-type="' + t + '" title="' + escA(d.about) + '">' + d.thumb + '<span>' + d.name + '</span></button>';
      }).join('') + '</div></div>';
    }).join('');
    $$('.card').forEach(function (c) {
      c.addEventListener('pointerdown', cardDown);
      c.addEventListener('click', function () { if (dragged) return; add(c.dataset.type, insertAt); dismissCoach(); if (document.body.dataset.sheet) sheet(null); });
    });
  }
  // "Add" can be aimed at one exact gap in the page (from the + button on a section).
  function setTarget(at) {
    insertAt = at;
    var tip = $('#add-tip'), l = secs(), prev = at != null && l[at - 1];
    tip.classList.toggle('is-target', at != null);
    tip.textContent = at == null ? (small ? 'Tap a section to add it to the page.' : 'Drag a section onto the page, or click to add it.') : 'Pick a section to add ' + (prev ? 'below ' + defOf(prev).name : 'at the top') + '.';
  }

  var layersT = 0;
  function layersSoon() { clearTimeout(layersT); layersT = setTimeout(layers, 250); }
  function layers() {
    var list = $('#layers');
    list.innerHTML = secs().map(function (s) {
      var d = defOf(s), p = s.props, hint = plainOf(p.title || p.logo || (p.items && p.items[0] && (p.items[0].title || p.items[0].label || p.items[0].quote)) || '');
      return '<li data-id="' + s.id + '" class="' + (s.id === sel ? 'is-sel ' : '') + (s.hidden ? 'is-off' : '') + '">' +
        (d.pinned ? '<span class="l-grip" disabled title="Stays at the ' + d.pinned + '">' + I.lock + '</span>' : '<button type="button" class="l-grip" aria-label="Drag to move ' + d.name + '">' + I.grip + '</button>') +
        '<button type="button" class="l-main"' + (s.id === sel ? ' aria-current="true"' : '') + '><b>' + d.name + '</b><span>' + esc(hint) + '</span></button>' +
        (d.pinned ? '' : '<button type="button" class="l-eye" aria-pressed="' + !!s.hidden + '" title="' + (s.hidden ? 'Show on the page' : 'Hide from the page') + '">' + (s.hidden ? I.eyeOff : I.eye) + '<span class="sr">' + (s.hidden ? 'Show ' : 'Hide ') + d.name + '</span></button>') + '</li>';
    }).join('');
  }
  $('#layers').addEventListener('click', function (e) {
    var li = e.target.closest('li'); if (!li) return;
    if (e.target.closest('.l-eye')) { hide(li.dataset.id); return; }
    if (e.target.closest('.l-main')) { select(li.dataset.id, { show: true }); var b = $('#layers li[data-id="' + li.dataset.id + '"] .l-main'); if (b) b.focus(); if (document.body.dataset.sheet) sheet(null); }
  });
  // (pointer capture needs the real element as currentTarget, so bind per press)
  function rowDownProxy(e) { var g = e.target.closest('button.l-grip'); if (!g) return; rowDown({ button: e.button, clientY: e.clientY, pointerId: e.pointerId, currentTarget: g }); }

  function inspector() {
    var box = $('#inspector'), s = sel && byId(sel);
    if (!s) {
      box.innerHTML = '<div class="empty"><h2>' + esc(site.name || 'Your site') + '</h2><p>' + secs().filter(function (x) { return !x.hidden; }).length + ' sections on this page. Select one to change its layout.</p><ul class="tips">' +
        '<li><i>' + I.text + '</i><div><b>Click any text</b><span>Type straight on the page. Select words for bold, italic or a link.</span></div></li>' +
        '<li><i>' + I.drag + '</i><div><b>Drag to arrange</b><span>Pull a section in from the left, or move one by its handle.</span></div></li>' +
        '<li><i>' + I.layout + '</i><div><b>Switch the layout</b><span>Each section has a few arrangements, backgrounds and spacings.</span></div></li></ul>' +
        '<div class="keys"><div>Undo<kbd>Ctrl Z</kbd></div><div>Duplicate section<kbd>Ctrl D</kbd></div><div>Move section<kbd>Alt ↑ ↓</kbd></div><div>Remove section<kbd>Delete</kbd></div></div></div>';
      return;
    }
    var d = defOf(s), n = s.props.items && s.props.items.length;
    var h = '<div class="in-head"><div><h2>' + d.name + '</h2><p>' + (d.about || (d.pinned === 'top' ? 'Stays at the top of every page' : 'Stays at the bottom of every page')) + '</p></div>' +
      '<button type="button" class="sheet-x" data-close aria-label="Close">' + '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>';
    if (d.variants.length > 1) h += '<div class="field"><h3 id="f-lay">Layout</h3><div class="opts" role="radiogroup" aria-labelledby="f-lay">' + d.variants.map(function (v) {
      return '<button type="button" class="opt" role="radio" data-k="variant" data-v="' + v.id + '" aria-checked="' + (s.variant === v.id) + '">' + v.name + '</button>';
    }).join('') + '</div></div>';
    var tone = { paper: '#f8f5ef', tint: '#efe9de', sage: '#cfd8c8', dark: '#1d332d' };
    h += '<div class="field"><h3 id="f-bg">Background</h3><div class="swatches" role="radiogroup" aria-labelledby="f-bg">' + B.tones.map(function (t) {
      return '<button type="button" class="sw" role="radio" data-k="tone" data-v="' + t.id + '" aria-checked="' + (s.tone === t.id) + '"><i style="background:' + tone[t.id] + '"></i>' + t.name + '</button>';
    }).join('') + '</div></div>';
    if (!d.pinned) h += '<div class="field"><h3 id="f-pad">Space above and below</h3><div class="seg" role="radiogroup" aria-labelledby="f-pad">' + B.pads.map(function (p) {
      return '<button type="button" role="radio" data-k="pad" data-v="' + p.id + '" aria-checked="' + (s.pad === p.id) + '">' + p.name + '</button>';
    }).join('') + '</div></div>';
    if (d.item && n != null) h += '<div class="field"><h3>Items in this section</h3><div class="stepper"><span>' + n + (n === 1 ? ' item' : ' items') + '</span><div>' +
      '<button type="button" data-items="-1" aria-label="Remove the last item"' + (n <= d.min ? ' disabled' : '') + '>' + I.minus + '</button>' +
      '<button type="button" data-items="1" aria-label="Add an item"' + (n >= d.max ? ' disabled' : '') + '>' + I.plus + '</button></div></div></div>';
    if (!d.pinned) h += '<div class="acts"><button type="button" class="act" data-a="dup">' + I.dup + 'Duplicate<kbd>Ctrl D</kbd></button>' +
      '<button type="button" class="act" data-a="hide">' + (s.hidden ? I.eye : I.eyeOff) + (s.hidden ? 'Show on the page' : 'Hide from the page') + '</button>' +
      '<button type="button" class="act act-del" data-a="del">' + I.del + 'Remove<kbd>Del</kbd></button></div>';
    box.innerHTML = h;
  }
  $('#inspector').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !sel) return;
    var id = sel, keep = b.dataset.k ? '[data-k="' + b.dataset.k + '"][data-v="' + b.dataset.v + '"]' : b.dataset.items ? '[data-items="' + b.dataset.items + '"]' : null;
    if (b.dataset.k) patch(id, b.dataset.k, b.dataset.v);
    else if (b.dataset.items) items(id, +b.dataset.items);
    else if (b.dataset.a === 'dup') dup(id);
    else if (b.dataset.a === 'hide') hide(id);
    else if (b.dataset.a === 'del') { del(id); if (document.body.dataset.sheet) sheet(null); }
    if (keep) { var n = $(keep, $('#inspector')); if (n && !n.disabled) n.focus(); }
  });

  /* ── toast, coach, sheets ──────────────────────────────────── */
  var toastT = 0, toastEl = $('#toast');
  function toast(msg, act, fn) {
    clearTimeout(toastT);
    toastEl.innerHTML = '<span>' + esc(msg) + '</span>' + (act ? '<button type="button">' + act + '</button>' : '');
    toastEl.hidden = false;
    if (act) $('button', toastEl).onclick = function () { hideToast(); fn(); };
    toastT = setTimeout(hideToast, 6000);
  }
  function hideToast() { clearTimeout(toastT); toastEl.hidden = true; }
  function dismissCoach() { var c = $('#coach'); if (c.hidden) return; c.hidden = true; try { localStorage.setItem(SEEN, '1'); } catch (e) {} }
  function sheet(name) {
    if (name) document.body.dataset.sheet = name; else delete document.body.dataset.sheet;
    $$('.dock button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.sheet === name); });
    if (name === 'add' || name === 'layers') tab(name);
    if (!name) setTarget(null);
  }
  function tab(name) {
    $('#tab-add').setAttribute('aria-selected', name === 'add'); $('#tab-layers').setAttribute('aria-selected', name === 'layers');
    $('#pane-add').hidden = name !== 'add'; $('#pane-layers').hidden = name !== 'layers';
    if (document.body.dataset.sheet && document.body.dataset.sheet !== 'inspect') document.body.dataset.sheet = name;
  }

  /* ── the frame: size, device and preview ───────────────────── */
  var SIZES = { phone: [390, 844], tablet: [820, 1180] };
  function fit() {
    small = window.innerWidth <= 560;
    var cs = getComputedStyle(stage), aw = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), ah = stage.clientHeight - parseFloat(cs.paddingTop);
    if (aw <= 0 || ah <= 0) return;
    var w, h;
    if (small) { w = aw; h = ah; }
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
    flush(); mode = m;
    document.body.classList.toggle('is-preview', m === 'preview');
    doc.documentElement.classList.toggle('lw-edit', m === 'edit');
    var p = $('#preview'); p.setAttribute('aria-pressed', m === 'preview'); $('span', p).textContent = m === 'preview' ? 'Back to editing' : 'Preview';
    txt.hidden = true; sheet(null); hideToast();
    fit(); render();
    if (m === 'preview') win.scrollTo(0, 0);
  }
  function syncName() { var n = $('#site-name'); if (document.activeElement !== n) n.value = site.name || ''; }

  /* ── start ─────────────────────────────────────────────────── */
  function init() {
    doc = frame.contentDocument; win = frame.contentWindow; root = doc.getElementById('page');
    doc.documentElement.classList.add('lw-edit');

    bar = doc.createElement('div'); bar.className = 'lw-ui lw-bar'; bar.hidden = true;
    bar.innerHTML = '<button type="button" class="lw-grip" title="Drag to move">' + I.grip + '<span class="lw-name"></span></button><i class="lw-m"></i>' +
      '<button type="button" class="lw-m" data-a="up" title="Move up">' + I.up + '</button><button type="button" class="lw-m" data-a="down" title="Move down">' + I.down + '</button>' +
      '<button type="button" class="lw-m" data-a="dup" title="Duplicate">' + I.dup + '</button><button type="button" class="lw-set" data-a="set" title="Section settings">' + I.set + '</button>' +
      '<button type="button" class="lw-m lw-del" data-a="del" title="Remove">' + I.del + '</button>';
    addBtn = doc.createElement('button'); addBtn.type = 'button'; addBtn.className = 'lw-ui lw-add'; addBtn.hidden = true; addBtn.innerHTML = I.plus + '<span>Add section</span>';
    dropEl = doc.createElement('div'); dropEl.className = 'lw-ui lw-drop'; dropEl.hidden = true; dropEl.innerHTML = '<span></span>';
    txt = doc.createElement('div'); txt.className = 'lw-ui lw-txt'; txt.hidden = true;
    txt.innerHTML = '<div class="lw-tools" style="display:flex;gap:1px"><button type="button" data-c="bold" title="Bold" aria-pressed="false"><b>B</b></button><button type="button" data-c="italic" title="Italic" aria-pressed="false"><i style="font-family:Georgia,serif">I</i></button><button type="button" data-c="link" title="Link" aria-pressed="false">' + I.link + '</button></div>' +
      '<form class="lw-linker" style="display:flex;gap:3px" hidden><input type="text" placeholder="Paste a link, or leave empty to remove" aria-label="Link address"><button type="submit">Done</button></form>';
    [bar, addBtn, dropEl, txt].forEach(function (n) { doc.body.appendChild(n); });
    // `hidden` on a flex container needs help
    var st = doc.createElement('style'); st.textContent = '.lw-linker[hidden],.lw-tools[hidden]{display:none!important}'; doc.head.appendChild(st);

    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b || !sel) return;
      var a = b.dataset.a, i = indexOf(sel);
      if (a === 'up') move(sel, i - 1); else if (a === 'down') move(sel, i + 1); else if (a === 'dup') dup(sel); else if (a === 'del') del(sel); else if (a === 'set') sheet('inspect');
    });
    $('.lw-grip', bar).addEventListener('pointerdown', gripDown);
    addBtn.addEventListener('click', function () {
      setTarget(+addBtn.dataset.at); tab('add');
      if (window.innerWidth <= 900) sheet('add'); else { var c = $('.card'); if (c) c.focus({ preventScroll: true }); }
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
    doc.addEventListener('focusout', function (e) { if (e.target.closest && e.target.closest('[data-edit]')) flush(); });
    doc.addEventListener('focusin', function (e) { var s = e.target.closest && e.target.closest('[data-sid]'); if (s && mode === 'edit' && s.dataset.sid !== sel) select(s.dataset.sid); });
    doc.addEventListener('dragstart', function (e) { e.preventDefault(); });
    // a space typed into a question must not fold the answer shut
    doc.addEventListener('keyup', function (e) { if (e.key === ' ' && e.target.closest && e.target.closest('summary [data-edit]')) e.preventDefault(); });
    doc.addEventListener('submit', function (e) {
      if (e.target.closest('.lw-ui')) return;
      e.preventDefault();
      var n = e.target.querySelector('.form-note'); if (n && mode === 'preview') n.textContent = 'This is a preview, so nothing was sent.';
    });
    doc.addEventListener('click', function (e) {
      if (e.target.closest('.lw-bar, .lw-add, .lw-txt')) return;
      var sw = e.target.closest('.lw-swap');
      if (sw) { var f = sw.closest('.pic'), sE = sw.closest('[data-sid]'); select(sE.dataset.sid); nextPic(sE.dataset.sid, f.dataset.pic); dismissCoach(); return; }
      var a = e.target.closest('a');
      if (mode === 'preview') {
        if (a) { e.preventDefault(); var h = a.getAttribute('href') || '', t = h.charAt(0) === '#' && (h === '#top' ? doc.body : doc.getElementById(h.slice(1))); if (t) t.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); }
        return;
      }
      if (a || e.target.closest('button') || (e.target.closest('summary') && e.target.closest('[data-edit]'))) e.preventDefault();
      var s = e.target.closest('[data-sid]');
      select(s ? s.dataset.sid : null);
      if (document.body.dataset.sheet) sheet(null);
    });
    new ResizeObserver(function () { chrome(); }).observe(root);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(chrome);

    hist.s = [JSON.stringify(site)]; hist.i = 0;
    library(); setTarget(null); syncName(); fit(); render(); histUI();
    try { if (!localStorage.getItem(SEEN) && !document.documentElement.classList.contains('is-embedded')) $('#coach').hidden = false; } catch (e) {}
    if (window.innerWidth <= 900) $('#coach p').innerHTML = '<b>Tap any text</b> to rewrite it. Use <b>Add</b> below for new sections.';
    document.documentElement.classList.add('lw-ready');
  }

  // top bar and panels
  $('#undo').addEventListener('click', function () { step(-1); });
  $('#redo').addEventListener('click', function () { step(1); });
  $('#preview').addEventListener('click', function () { setMode(mode === 'edit' ? 'preview' : 'edit'); });
  $('#reset').addEventListener('click', function () {
    flush(); site = B.starter(); sel = null; commit(); render(); syncName(); win.scrollTo(0, 0);
    toast('Back to the starting site', 'Undo', function () { step(-1); });
  });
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
  $$('.dock button').forEach(function (b) { b.addEventListener('click', function () { sheet(document.body.dataset.sheet === b.dataset.sheet ? null : b.dataset.sheet); }); });
  document.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) sheet(null); });
  $('#coach-x').addEventListener('click', dismissCoach);
  $('#layers').addEventListener('pointerdown', rowDownProxy);
  $('#layers').addEventListener('keydown', function (e) {
    var li = e.target.closest('li'); if (!li || !e.target.closest('.l-main')) return;
    var id = li.dataset.id, i = indexOf(id), d = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
    if (!d) return;
    e.preventDefault(); e.stopPropagation();
    if (e.altKey) { sel = id; move(id, i + d); }
    var rows = $$('#layers li'), n = e.altKey ? indexOf(id) : Math.max(0, Math.min(rows.length - 1, i + d));
    var t = $('.l-main', $$('#layers li')[n]); if (t) t.focus();
  });
  stage.addEventListener('click', function (e) { if (e.target === stage && mode === 'edit') select(null); });
  document.addEventListener('keydown', keys);
  window.addEventListener('resize', function () { fit(); if (doc) chrome(); });
  new ResizeObserver(function () { fit(); if (doc) chrome(); }).observe(stage);
  window.addEventListener('beforeunload', flush);

  site = load() || B.starter();
  var fonts = $('#site-fonts').href;
  frame.addEventListener('load', init, { once: true });
  frame.srcdoc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<link rel="stylesheet" href="' + escA(fonts) + '"><link rel="stylesheet" href="/templates/lawha-builder/demo/site.css"><link rel="stylesheet" href="/templates/lawha-builder/demo/canvas.css">' +
    '</head><body id="top"><main id="page"></main></body></html>';

  window.Lawha = { get site() { return site; }, get sel() { return sel; }, get scale() { return scale; } };
})();

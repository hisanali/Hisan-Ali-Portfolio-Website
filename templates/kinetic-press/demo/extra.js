/* Kinetic Press extras. Sits beside studio.js and never touches its canvases. */
(function () {
  'use strict';
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, p) { return (p || document).querySelector(s); };
  var $$ = function (s, p) { return [].slice.call((p || document).querySelectorAll(s)); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var root = document.documentElement;

  /* loader */
  function ready() { root.classList.add('kx-ready'); }
  if (still) ready(); else {
    var num = $('#kx-n'), strip = $('#kx-strip'), t0 = performance.now();
    (function count(now) {
      var p = clamp((now - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
      num.textContent = Math.round(e * 100);
      strip.style.backgroundImage = 'url(print-' + (Math.floor(p * 17) % 9) + '.webp)';
      if (p < 1) requestAnimationFrame(count); else ready();
    })(t0);
    setTimeout(ready, 3500);
  }

  /* split text into letters, keeping line breaks; the heading keeps a plain label for screen readers */
  function split(el, seed) {
    var label = [], i = 0, out = [];
    [].slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType !== 3) { if (node.nodeName === 'BR') label.push(' '); return; }
      var frag = document.createDocumentFragment();
      label.push(node.textContent);
      node.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
        var w = document.createElement('span'); w.className = 'kx-w'; w.setAttribute('aria-hidden', 'true');
        part.split('').forEach(function (ch) { var u = document.createElement('u'); u.textContent = ch; u.style.setProperty('--i', i++); w.appendChild(u); out.push(u); });
        frag.appendChild(w);
      });
      el.replaceChild(frag, node);
    });
    return { letters: out, label: label.join('').replace(/\s+/g, ' ').trim() };
  }
  $$('[data-play]').forEach(function (el) { var s = split(el); var vh = document.createElement('span'); vh.className = 'kx-vh'; vh.textContent = s.label; el.appendChild(vh); });
  var scatters = still ? [] : $$('[data-scatter]').map(function (el, n) {
    var s = split(el), r = function (k) { var x = Math.sin((n + 1) * 99.7 + k * 12.9898) * 43758.5453; return x - Math.floor(x); };
    el.setAttribute('aria-label', s.label);
    return { el: el, last: -1, bits: s.letters.map(function (u, k) { return { u: u, x: (r(k) - .5) * 520, y: (r(k + 50) - .5) * 380, a: (r(k + 90) - .5) * 220, d: r(k + 130) * .55 }; }) };
  });

  /* rolling prices */
  var odos = $$('.kx-odo').map(function (el) {
    var a = el.dataset.a, b = el.dataset.b, n = Math.max(a.length, b.length), cols = [];
    var say = document.createElement('span'); say.className = 'kx-vh'; el.appendChild(say);
    for (var k = 0; k < n; k++) { var c = document.createElement('i'); c.setAttribute('aria-hidden', 'true'); c.style.setProperty('--k', n - 1 - k); for (var d = 0; d < 10; d++) { var x = document.createElement('b'); x.textContent = d; c.appendChild(x); } el.insertBefore(c, say); cols.push(c); }
    function show(v) {
      say.textContent = v;
      var pad = new Array(n - v.length + 1).join(' ') + v;
      cols.forEach(function (c, k) { var ch = pad.charAt(k); if (ch === ' ') { c.setAttribute('data-blank', ''); c.style.transform = 'translateY(0)'; } else { c.removeAttribute('data-blank'); c.style.transform = 'translateY(' + (-ch * 10) + '%)'; } });
    }
    return { show: show, a: a, b: b };
  });
  var qty = 'a', rolled = false;
  function roll() { odos.forEach(function (o) { o.show(o[qty]); }); }
  $$('[data-qty]').forEach(function (btn) {
    btn.addEventListener('click', function () { qty = btn.dataset.qty; $$('[data-qty]').forEach(function (x) { x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'); }); roll(); });
  });
  odos.forEach(function (o) { o.show(still ? o.a : '0'); });
  var prices = $('#prices');
  if (prices && 'IntersectionObserver' in window && !still) new IntersectionObserver(function (es, io) { if (es[0].isIntersecting) { rolled = true; roll(); io.disconnect(); } }, { threshold: .35 }).observe(prices); else roll();

  /* chapter rail */
  var rail = $('#kx-rail'), stops = [
    ['.hero', 'Start'], ['#library', 'Archive'], ['#scores', 'Scores'], ['#workshop', 'Workshop'], ['#lens', 'Surface'],
    ['#direction', 'Direction'], ['#screens', 'Screens'], ['#output', 'Output'], ['#editions', 'Formats'], ['#prices', 'Prices']
  ].map(function (s) {
    var el = $(s[0]); if (!el) return null;
    var a = document.createElement('a'); a.href = el.id ? '#' + el.id : '#top';
    a.innerHTML = '<span></span><i></i>'; a.firstChild.textContent = s[1]; a.setAttribute('aria-label', s[1]);
    rail.appendChild(a);
    return { el: el, a: a, top: 0, h: 1 };
  }).filter(Boolean);
  function measure() { stops.forEach(function (s) { var r = s.el.getBoundingClientRect(); s.top = r.top + window.scrollY; s.h = Math.max(1, r.height); }); }
  measure(); window.addEventListener('resize', measure); window.addEventListener('load', measure); setTimeout(measure, 1500);

  /* pointer dot and leaning buttons */
  var cur = $('#kx-cur'), px = -999, py = -999, cx = 0, cy = 0;
  if (fine && !still) {
    window.addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; }, { passive: true });
    document.addEventListener('pointerover', function (e) {
      var t = e.target, a = t.closest ? t.closest('a, button, input, select, label') : null, open = a && a.hasAttribute('data-open');
      var cv = !a && t.tagName === 'CANVAS' && t.closest('.chapter');
      cur.classList.toggle('is-big', !!(open || cv));
      cur.classList.toggle('is-mid', !!(a && !open));
      cur.firstChild.textContent = open ? 'open' : cv ? 'scroll' : '';
    });
    $$('[data-open], .hero-foot a, .kx-switch button').forEach(function (el) {
      el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); el.style.translate = ((e.clientX - r.left - r.width / 2) * .25) + 'px ' + ((e.clientY - r.top - r.height / 2) * .35) + 'px'; });
      el.addEventListener('pointerleave', function () { el.style.translate = ''; });
      el.style.transition = (getComputedStyle(el).transition || 'all 0s') + ', translate .5s cubic-bezier(.16,1,.3,1)';
    });
  }

  /* one loop for the rail, the scattering letters and the dot */
  var lastOn = null;
  function frame() {
    var y = window.scrollY, vh = window.innerHeight, mid = y + vh * .5, on = null;
    stops.forEach(function (s) { if (mid >= s.top) on = s; });
    stops.forEach(function (s) { s.a.style.setProperty('--p', s === on ? clamp((mid - s.top) / s.h).toFixed(3) : (on && s.top < on.top ? 1 : 0)); });
    if (on !== lastOn) { stops.forEach(function (s) { s.a.classList.toggle('is-on', s === on); if (s === on) s.a.setAttribute('aria-current', 'true'); else s.a.removeAttribute('aria-current'); }); lastOn = on; }

    scatters.forEach(function (sc) {
      var r = sc.el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 400) return;
      var p = clamp((vh * 1.02 - r.top) / (vh * .62));
      if (Math.abs(p - sc.last) < .002) return;
      sc.last = p;
      sc.bits.forEach(function (b) {
        var t = clamp((p * 1.55 - b.d) / 1), e = 1 - Math.pow(1 - t, 3), k = 1 - e;
        b.u.style.transform = k < .001 ? '' : 'translate(' + (b.x * k) + 'px,' + (b.y * k) + 'px) rotate(' + (b.a * k) + 'deg)';
        b.u.style.opacity = e < .999 ? (.05 + e * .95).toFixed(3) : '';
      });
    });

    if (cur && px > -900) { cx = lerp(cx, px, .24); cy = lerp(cy, py, .24); cur.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* direction cues: mark the chosen one, 1-3 on the keyboard; screens: say what each frame is for */
(function(){
  var cues=[].slice.call(document.querySelectorAll('[data-cue]'));
  cues.forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){cues.forEach(function(c){c.setAttribute('aria-pressed',c===b?'true':'false')})})});
  addEventListener('keydown',function(e){
    if(e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
    var i='123'.indexOf(e.key),d=document.getElementById('direction');if(i<0||!d||!cues[i])return;
    var r=d.getBoundingClientRect();if(r.top<=0&&r.bottom>=innerHeight)cues[i].click();
  });
  var spec=document.getElementById('kx-spec'),says={laptop:'Laptop, 16:10. For websites and screens in the shop.',tablet:'Tablet, 4:3. For counters, stands and lookbooks.',phone:'Phone, 9:16. For stories and reels.'};
  [].forEach.call(document.querySelectorAll('[data-device]'),function(b){b.addEventListener('click',function(){if(spec)spec.textContent=says[b.dataset.device];var r=document.querySelector('.kx-rig');if(r)r.dataset.kind=b.dataset.device})});
})();

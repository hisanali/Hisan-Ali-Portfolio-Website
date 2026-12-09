/* Kinetic Press: one animation loop reads the scroll position and the pointer, and everything else follows. */
(function () {
  'use strict';
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, p) { return (p || document).querySelector(s); };
  var $$ = function (s, p) { return [].slice.call((p || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var PATH = '/templates/kinetic-press/demo/print-';

  /* split headlines into letters, and the long paragraph into words */
  $$('[data-split]').forEach(function (el) {
    var words = el.textContent.split(' '), i = 0;
    el.textContent = '';
    words.forEach(function (w, n) {
      var ws = document.createElement('span'); ws.className = 'w';
      w.split('').forEach(function (ch) { var c = document.createElement('span'); c.className = 'c'; c.textContent = ch; c.style.setProperty('--i', i++); ws.appendChild(c); });
      el.appendChild(ws);
      if (n < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
  });
  var words = [];
  $$('[data-words]').forEach(function (el) {
    var parts = el.textContent.split(' ');
    el.textContent = '';
    parts.forEach(function (w, n) { var s = document.createElement('span'); s.className = 'wd'; s.textContent = w; el.appendChild(s); words.push(s); if (n < parts.length - 1) el.appendChild(document.createTextNode(' ')); });
  });

  /* loader: count to 100 while the prints flick past, then lift */
  var body = document.body;
  function ready() { body.classList.add('is-ready'); }
  if (still) ready(); else {
    var n = $('#loader-n'), strip = $('#loader-strip'), t0 = performance.now(), D = 1500;
    (function count(now) {
      var p = clamp((now - t0) / D), e = 1 - Math.pow(1 - p, 3);
      n.textContent = Math.round(e * 100);
      strip.style.backgroundImage = 'url(' + PATH + (Math.floor(p * 17) % 9) + '.webp)';
      if (p < 1) requestAnimationFrame(count); else ready();
    })(t0);
    setTimeout(ready, 4000);
  }

  /* things that rise in */
  $$('.rail-head, .ways h2, .work h2, .work li, .talk-pre, .talk-foot, .hero-foot').forEach(function (el) { el.setAttribute('data-rise', ''); });
  if ('IntersectionObserver' in window && !still) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('[data-rise]').forEach(function (el, i) { el.style.transitionDelay = (el.tagName === 'LI' ? (i % 5) * 70 : 0) + 'ms'; io.observe(el); });
  } else $$('[data-rise]').forEach(function (el) { el.classList.add('is-in'); });

  if (still) return;

  /* measurements */
  var vw = 0, vh = 0, M = {};
  var hero = $('#hero'), lines = $$('.hero .line'), fan = $('#fan'), cards = $$('#fan img');
  var belt = $('#belt'), say = $('#say'), rail = $('#archive'), track = $('#track'), figs = $$('#track img'), bar = $('#rail-bar'), railI = $('#rail-i');
  var ways = $$('.way'), talk = $('#talk'), stretch = $$('[data-stretch] .c'), peek = $('#peek'), peekImg = peek ? $('img', peek) : null, cur = $('#cur');
  function top(el) { return el.getBoundingClientRect().top + window.scrollY; }
  function measure() {
    vw = window.innerWidth; vh = window.innerHeight;
    track.style.transform = '';
    M.run = Math.max(0, track.scrollWidth - vw);
    rail.style.height = (vh + M.run) + 'px';
    M.rail = top(rail); M.say = top(say); M.sayH = say.offsetHeight; M.talk = top(talk); M.belt = belt.scrollWidth / 2;
  }
  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

  /* pointer */
  var px = -999, py = -999, cx = 0, cy = 0, kx = 0, ky = 0, tiltX = 0, tiltY = 0, overTalk = false, peekOn = false;
  if (fine) {
    window.addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; }, { passive: true });
    document.addEventListener('pointerover', function (e) {
      var a = e.target.closest ? e.target.closest('a, button') : null;
      cur.classList.toggle('is-big', !!(a && a.hasAttribute('data-cur')));
      cur.classList.toggle('is-mid', !!(a && !a.hasAttribute('data-cur')));
      cur.firstChild.textContent = a && a.getAttribute('data-cur') || '';
    });
    $$('#rows li').forEach(function (li) {
      li.addEventListener('pointerenter', function () { peekImg.src = PATH + li.dataset.img + '.webp'; peek.classList.add('is-on'); peekOn = true; });
      li.addEventListener('pointerleave', function () { peek.classList.remove('is-on'); peekOn = false; });
    });
    talk.addEventListener('pointerenter', function () { overTalk = true; });
    talk.addEventListener('pointerleave', function () { overTalk = false; });
    /* buttons lean toward the pointer */
    $$('[data-mag]').forEach(function (el) {
      el.style.display = el.style.display || 'inline-block';
      el.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
      el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .3) + 'px,' + ((e.clientY - r.top - r.height / 2) * .4) + 'px)'; });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* the loop */
  var s = window.scrollY, beltX = 0, heat = stretch.map(function () { return 0; }), lastI = '';
  function frame() {
    var y = window.scrollY;
    s = lerp(s, y, .11);
    if (Math.abs(y - s) < .05) s = y;
    var vel = y - s;

    // hero: lines slide apart, the fan lifts and leans to the pointer
    if (s < vh * 1.2) {
      lines.forEach(function (l) { l.style.transform = 'translate3d(' + (s * .22 * l.dataset.dir) + 'px,0,0)'; });
      if (fine && px > -900) { tiltX = lerp(tiltX, (py / vh - .5) * -16, .07); tiltY = lerp(tiltY, (px / vw - .5) * 22, .07); }
      var open = 1 + s / vh * 1.4;
      cards.forEach(function (c, i) {
        c.style.setProperty('--y', (-s * (.12 + i * .07)) + 'px');
        c.style.setProperty('--open', open);
        c.style.setProperty('--tx', tiltX + 'deg'); c.style.setProperty('--ty', tiltY + 'deg');
      });
    }

    // belt: runs on its own, faster and slanted when you scroll hard
    beltX -= 1.1 + Math.abs(vel) * .12;
    if (beltX < -M.belt) beltX += M.belt;
    belt.style.transform = 'translate3d(' + beltX + 'px,0,0) skewX(' + clamp(vel * -.12, -14, 14) + 'deg)';

    // paragraph lights up word by word
    var sp = clamp((s - (M.say - vh * .72)) / (M.sayH * .7));
    var lit = sp * (words.length + 3);
    for (var i = 0; i < words.length; i++) words[i].style.opacity = .14 + .86 * clamp(lit - i);

    // archive: vertical scroll becomes sideways travel
    var rp = M.run ? clamp((s - M.rail) / M.run) : 0;
    track.style.transform = 'translate3d(' + (-rp * M.run) + 'px,0,0) skewX(' + clamp(vel * -.035, -5, 5) + 'deg)';
    bar.style.transform = 'scaleX(' + rp + ')';
    var idx = '0' + (Math.round(rp * 8) + 1);
    if (idx !== lastI) { railI.textContent = idx; lastI = idx; }
    if (s > M.rail - vh && s < M.rail + M.run + vh) figs.forEach(function (im, k) { im.style.transform = 'translate3d(' + ((rp - k / 8) * 9) + '%,0,0)'; });

    // cards: each one shrinks back as the next slides over it
    for (var w = 0; w < ways.length - 1; w++) {
      var a = ways[w].getBoundingClientRect(), b = ways[w + 1].getBoundingClientRect();
      var over = clamp(1 - (b.top - a.top) / a.height);
      ways[w].style.transform = 'scale(' + (1 - over * .07) + ')';
      ways[w].style.filter = over > .01 ? 'brightness(' + (1 - over * .25) + ')' : '';
    }

    // the page turns to ink for the last screen
    body.classList.toggle('is-dark', s + vh * .5 > M.talk);

    // closing headline: letters fatten and widen near the pointer
    if (stretch.length) {
      for (var j = 0; j < stretch.length; j++) {
        var t = 0;
        if (overTalk) { var r = stretch[j].getBoundingClientRect(), dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height / 2); t = Math.exp(-(dx * dx + dy * dy) / (2 * 190 * 190)); }
        else if (!fine) t = .5 + .5 * Math.sin(performance.now() / 520 - j * .55);
        if (Math.abs(heat[j] - t) < .004) continue;
        heat[j] = lerp(heat[j], t, .14);
        stretch[j].style.setProperty('--wt', Math.round(300 + heat[j] * 600));
        stretch[j].style.setProperty('--wd', Math.round(72 + heat[j] * 56));
        stretch[j].style.setProperty('--hot', heat[j].toFixed(3));
      }
    }

    // pointer followers
    if (fine && px > -900) {
      cx = lerp(cx, px, .22); cy = lerp(cy, py, .22);
      cur.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      kx = lerp(kx, px, .1); ky = lerp(ky, py, .1);
      if (peekOn || Math.abs(kx - px) > .5) peek.style.transform = 'translate3d(' + kx + 'px,' + ky + 'px,0) rotate(' + clamp((px - kx) * .08, -12, 12) + 'deg)';
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

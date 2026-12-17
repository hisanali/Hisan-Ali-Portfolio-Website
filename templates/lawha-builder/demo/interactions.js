// The canvas and the downloaded site mount this same set of visitor controls.
window.LawhaInteractions = function mountInteractions(root, options) {
  'use strict';
  options = options || {};
  var doc = root.ownerDocument || root;
  var win = doc.defaultView;
  var reduce = win.matchMedia('(prefers-reduced-motion: reduce)');
  var cleanups = [];

  root.querySelectorAll('.story-reel, .testimonial-reel').forEach(function (reel) {
    var slides = Array.from(reel.querySelectorAll('.reel-slide'));
    var section = reel.closest('.s');
    var count = reel.querySelector('.reel-count');
    var track = reel.querySelector('.reel-track');
    var jumps = Array.from(reel.querySelectorAll('[data-reel-jump]'));
    var delay = ([4, 6, 9].includes(Number(reel.dataset.interval)) ? Number(reel.dataset.interval) : 6) * 1000;
    var play = reel.querySelector('[data-reel-play]');
    var rtl = doc.documentElement.dir === 'rtl';
    var index = Math.min(slides.length - 1, Math.max(0, (options.positions || {})[section.dataset.sid] || 0));
    var playing = !!play && !options.edit && !reduce.matches;
    var hovering = false, start = null, timer = null;

    function schedule() {
      win.clearTimeout(timer);
      if (play) {
        play.hidden = !!options.edit;
        play.innerHTML = playing ? 'Ⅱ' : '<svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="display:inline-block;vertical-align:-.125em;pointer-events:none" fill="currentColor"><path d="M5 3 21 12 5 21Z"/></svg>';
        play.setAttribute('aria-label', playing ? play.dataset.pauseLabel : play.dataset.playLabel);
        count.setAttribute('aria-live', playing ? 'off' : 'polite');
      }
      if (playing && !doc.hidden && !hovering) timer = win.setTimeout(function () { show(index + 1); }, delay);
    }
    function show(next) {
      index = (next + slides.length) % slides.length;
      track.style.transform = reel.dataset.transition === 'fade' ? '' : 'translateX(' + (rtl ? 1 : -1) * index * 100 + '%)';
      slides.forEach(function (slide, i) { slide.inert = i !== index; });
      jumps.forEach(function (button, i) { button.setAttribute('aria-current', String(i === index)); });
      reel.dataset.index = index;
      count.querySelector('b').textContent = String(index + 1).padStart(2, '0');
      if (options.positions) options.positions[section.dataset.sid] = index;
      schedule();
    }
    function advance(by) {
      playing = false;
      show(index + by);
      if (options.changed) options.changed(section.dataset.sid);
    }
    reel.querySelectorAll('[data-reel-step]').forEach(function (button) {
      button.addEventListener('click', function (event) { event.stopPropagation(); advance(Number(button.dataset.reelStep)); });
    });
    jumps.forEach(function (button, i) {
      button.addEventListener('click', function (event) { event.stopPropagation(); advance(i - index); });
    });
    reel.addEventListener('keydown', function (event) {
      if (event.altKey || event.metaKey || event.ctrlKey || event.target.isContentEditable) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      advance((event.key === 'ArrowRight' ? 1 : -1) * (rtl ? -1 : 1));
    });
    if (!options.edit) {
      reel.addEventListener('touchstart', function (event) {
        start = event.touches.length === 1 ? event.touches[0] : null;
      }, { passive: true });
      reel.addEventListener('touchcancel', function () { start = null; });
      reel.addEventListener('touchend', function (event) {
        if (!start) return;
        var end = event.changedTouches[0], dx = end.clientX - start.clientX, dy = end.clientY - start.clientY;
        start = null;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.5) advance((dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
      }, { passive: true });
    }
    if (play && !options.edit) {
      // Keyboard focus stops rotation until the visitor explicitly restarts it.
      var pointerPlay = null;
      play.addEventListener('pointerdown', function () { pointerPlay = playing; });
      play.addEventListener('click', function (event) {
        event.stopPropagation();
        playing = !(event.detail && pointerPlay !== null ? pointerPlay : playing);
        pointerPlay = null;
        schedule();
      });
      reel.addEventListener('focusin', function () { playing = false; schedule(); });
      reel.addEventListener('pointerenter', function (e) { hovering = e.pointerType === 'mouse'; schedule(); });
      reel.addEventListener('pointerleave', function () { hovering = false; schedule(); });
      function motionChange() { if (reduce.matches) { playing = false; schedule(); } }
      reduce.addEventListener('change', motionChange);
      doc.addEventListener('visibilitychange', schedule);
      cleanups.push(function () {
        win.clearTimeout(timer);
        doc.removeEventListener('visibilitychange', schedule);
        reduce.removeEventListener('change', motionChange);
      });
    }
    show(index);
  });

  root.querySelectorAll('.compare-range').forEach(function (range) {
    range.addEventListener('input', function () {
      range.parentElement.style.setProperty('--reveal', range.value + '%');
    });
  });
  return function unmount() { cleanups.forEach(function (cleanup) { cleanup(); }); };
};

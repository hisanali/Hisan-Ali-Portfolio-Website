/* /templates/pixenvo/: a fast, looping demo of Pixenvo turning a photo into a finished poster.
   The cut-out was made with Pixenvo's own on-device model; everything else is live CSS on real layers. */
(() => {
  const root = document.querySelector('[data-pxs]');
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const subject = $('.pxs-subject'), art = $('.pxs-art'), stage = $('.pxs-stage'), scan = $('.pxs-scan'), drag = $('.pxs-drag');
  const toast = $('.pxs-toast'), toastText = $('[data-pxs-toast]'), cursor = $('.pxs-cursor');
  const status = $('[data-pxs-status]'), hist = $('[data-pxs-hist]'), toolName = $('[data-pxs-tool]'), doc = $('[data-pxs-doc]'), size = $('[data-pxs-size]');
  const tools = $$('.pxs-tools i');
  const steps = [...document.querySelectorAll('[data-pxs-step]')];
  const sign = (v, d) => (v >= 0 ? '+' : '') + v.toFixed(d);
  const adj = {
    e: { name: 'Exposure', range: 2, to: .35, fmt: (v) => sign(v, 2) },
    c: { name: 'Contrast', range: 100, to: 28, fmt: (v) => sign(v, 0) },
    v: { name: 'Vibrance', range: 100, to: 30, fmt: (v) => sign(v, 0) },
    w: { name: 'Warmth', range: 100, to: 24, fmt: (v) => sign(v, 0) },
  };
  const order = ['e', 'c', 'v', 'w'];
  for (const k of order) {
    const a = adj[k];
    a.el = $(`[data-pxs-adj="${k}"]`); a.out = a.el.querySelector('output'); a.fill = a.el.querySelector('i'); a.knob = a.el.querySelector('b'); a.v = null;
  }
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const seg = (t, a, b) => ease((t - a) / (b - a));
  const lin = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

  function setAdj(k, v) {
    const a = adj[k];
    if (a.v === v) return;
    a.v = v;
    const pos = 50 + (v / a.range) * 50;
    a.out.textContent = a.fmt(v);
    a.knob.style.left = pos + '%';
    a.fill.style.left = Math.min(50, pos) + '%';
    a.fill.style.width = Math.abs(pos - 50) + '%';
  }
  const memo = {};
  const set = (key, fn, value) => { if (memo[key] !== value) { memo[key] = value; fn(value); } };
  const flag = (cls, on) => root.classList.toggle(cls, !!on);
  const say = (text) => set('say', (v) => { status.textContent = v; }, text);
  function tool(i, label) {
    set('tool', () => tools.forEach((el, n) => el.classList.toggle('on', n === i)), i);
    set('toolName', (v) => { toolName.textContent = v; }, label);
  }
  const step = (i) => set('step', () => steps.forEach((el, n) => el.classList.toggle('on', n === i)), i);
  const layers = Object.fromEntries($$('[data-pxs-layer]').map((el) => [el.dataset.pxsLayer, el]));
  function layer(shown, active) {
    set('layers', () => { for (const [k, el] of Object.entries(layers)) if (k !== 'photo') el.classList.toggle('in', shown.includes(k)); }, shown.join());
    set('active', () => { for (const [k, el] of Object.entries(layers)) el.classList.toggle('on', k === active); }, active);
  }
  const log = (list) => set('hist', () => { hist.innerHTML = list.slice(-4).map((x) => `<li>${x}</li>`).join(''); }, list.join('|'));
  function note(text, progress) {
    if (text) set('toast', (v) => { toastText.textContent = v; }, text);
    toast.classList.toggle('on', !!text);
    toast.classList.toggle('prog', progress != null);
    if (progress != null) toast.style.setProperty('--p', (progress * 100).toFixed(1) + '%');
  }

  /* the cursor eases quickly toward a point inside the editor */
  const cur = { x: 0, y: 0, ready: false };
  function at(el, fx = .5, fy = .5) {
    const r = el.getBoundingClientRect(), o = root.getBoundingClientRect();
    return { x: r.left - o.left + r.width * fx, y: r.top - o.top + r.height * fy };
  }
  function aim(p, press) {
    if (!cur.ready) { cur.x = p.x; cur.y = p.y; cur.ready = true; }
    else { cur.x += (p.x - cur.x) * .3; cur.y += (p.y - cur.y) * .3; }
    cursor.style.transform = `translate(${(cur.x - 5).toFixed(1)}px, ${(cur.y - 3).toFixed(1)}px)`;
    cursor.classList.toggle('press', !!press);
  }

  /* the subject's look: colour grade, selection glow, rim light and gradient mask */
  function look(t) {
    const g = (k) => adj[k].v / adj[k].to;
    let f = `brightness(${(1 + .12 * g('e')).toFixed(3)}) contrast(${(1 + .18 * g('c')).toFixed(3)}) saturate(${(1 + .25 * g('v')).toFixed(3)}) sepia(${(.18 * g('w')).toFixed(3)})`;
    if (t >= 1.1 && t < 2.1) {
      const pulse = .6 + .4 * Math.sin(t * 14);
      f += ` drop-shadow(0 0 1px #fff) drop-shadow(0 0 1px #fff) drop-shadow(0 0 ${(6 + 6 * pulse).toFixed(1)}px rgba(26,166,166,.95))`;
    }
    set('filter', (v) => { subject.style.filter = v; }, f);
    const m = seg(t, 4.35, 4.9);
    const mask = m > 0 ? `linear-gradient(180deg, #000 ${(100 - 30 * m).toFixed(1)}%, transparent ${(100 - 1 * m).toFixed(1)}%)` : 'none';
    set('mask', (v) => { subject.style.webkitMaskImage = v; subject.style.maskImage = v; }, mask);
  }

  const LOOP = 10.9;
  function frame(t) {
    order.forEach((k, i) => setAdj(k, adj[k].to * seg(t, 5.05 + i * .2, 5.35 + i * .2)));
    look(t);
    flag('is-sel', t >= 1.1 && t < 2.1);
    flag('is-cut', t >= 1.5);
    flag('is-board', t >= 2.1);
    flag('is-fill', t >= 2.6);
    flag('is-arch', t >= 3);
    flag('is-type', t >= 3.4);
    flag('is-drag', t >= 4.2 && t < 5);
    flag('is-head', t >= 6.1);
    flag('is-info', t >= 6.45);
    flag('is-badge', t >= 6.75);
    flag('is-fx', t >= 7);
    flag('is-final', t >= 8.7);
    flag('is-out', t >= 10.55);
    set('doc', (v) => { doc.textContent = v; }, t >= 2.1 ? 'poster.pxv' : 'studio-team.jpg');
    set('size', (v) => { size.textContent = v; }, t >= 2.1 ? '1080 × 1350 px' : '1400 × 788 px');

    const shown = [];
    if (t >= 1.5) shown.push('subject');
    if (t >= 2.6) shown.push('fill');
    if (t >= 3) shown.push('arch');
    if (t >= 3.4) shown.push('big');
    if (t >= 6.1) shown.push('head');
    if (t >= 6.45) shown.push('info');
    if (t >= 6.75) shown.push('badge');
    if (t >= 7) shown.push('fx');

    const done = ['Open'];
    if (t >= 1.1) done.push('Select subject');
    if (t >= 1.5) done.push('Remove background');
    if (t >= 2.1) done.push('Artboard 4:5');
    if (t >= 2.6) done.push('Paper fill');
    if (t >= 3) done.push('Arch');
    if (t >= 3.4) done.push('Type: 07 outline');
    if (t >= 4.9) done.push('Gradient mask');
    if (t >= 6) done.push('Colour grade');
    if (t >= 6.45) done.push('Type layers');
    if (t >= 6.75) done.push('Text on path');
    if (t >= 7) done.push('Paper grain');
    if (t >= 8.5) done.push('Export PNG');
    log(done);

    scan.style.opacity = t >= .5 && t < 1.15 ? 1 : 0;
    scan.style.left = (-20 + 130 * lin(t, .5, 1.1)) + '%';

    if (t < 2.1) {
      step(0);
      if (t < .35) { tool(0, 'Move'); say('studio-team.jpg'); layer(shown, 'photo'); note(''); aim(at(art, .7, .75)); }
      else if (t < 1.5) {
        tool(1, 'Select Subject · AI');
        say(t < 1.1 ? 'Finding the subject… AI runs on this device' : 'Subject selected');
        note(t < 1.1 ? '✦ Finding the subject…' : '✦ Subject found in 0.4 s');
        layer(shown, 'photo');
        aim(at(subject, .55, .3), t > .4 && t < .55);
      } else {
        tool(7, 'Remove background');
        say('Background removed');
        note('✦ Background removed');
        layer(shown, 'subject');
        aim(at(art, .2, .3), t > 1.55 && t < 1.7);
      }
    } else if (t < 3.4) {
      step(1); note('');
      if (t < 2.6) { tool(3, 'Artboard · 4:5'); say('Artboard 1080 × 1350'); layer(shown, 'subject'); aim(at(art, 1, 1)); }
      else if (t < 3) { tool(8, 'Fill'); say('Fill · Warm paper #E9E0CF'); layer(shown, 'fill'); aim(at(art, .5, .2), t < 2.75); }
      else { tool(10, 'Shape · Arch'); say('Arch 712 × 770 · Deep teal'); layer(shown, 'arch'); aim(at($('.pxs-arch'), .5, 0), t < 3.3); }
    } else if (t < 5) {
      step(2); note('');
      if (t < 4.2) { tool(9, 'Type · Funnel Display 480 pt · Outline'); say('Type: 07, behind the subject'); layer(shown, 'big'); aim(at($('.pxs-big'), .85, .8), t < 3.5); }
      else {
        tool(8, 'Layer mask · Gradient');
        say('Gradient mask on Subject');
        layer(shown, 'subject');
        const top = 62, len = 34 * seg(t, 4.3, 4.85);
        drag.style.top = top + '%';
        drag.style.height = len + '%';
        aim(at(stage, .5, (top + len) / 100), t > 4.3 && t < 4.85);
      }
    } else if (t < 7.6) {
      step(3); note('');
      if (t < 6.1) {
        tool(0, 'Adjustments · Subject');
        const i = Math.min(3, Math.max(0, Math.floor((t - 5.05) / .2)));
        const k = order[i];
        say(t < 5.8 ? `${adj[k].name} ${adj[k].fmt(adj[k].v)}` : 'Colour grade applied');
        layer(shown, 'subject');
        aim(at(adj[k].knob), t < 5.9);
      } else if (t < 7) {
        const badge = t >= 6.75;
        tool(badge ? 10 : 9, badge ? 'Type on a path' : 'Type · Funnel Display 180 pt');
        say(badge ? 'Badge: Free entry' : t < 6.45 ? 'Type: Muscat' : 'Type: Geist Mono details');
        layer(shown, badge ? 'badge' : t < 6.45 ? 'head' : 'info');
        aim(at($(badge ? '.pxs-badge' : t < 6.45 ? '.pxs-title' : '.pxs-foot'), .8, .6), t < 6.2 || (t > 6.45 && t < 6.55) || (t > 6.75 && t < 6.85));
      } else {
        tool(4, 'Effects · Paper grain');
        say('Effects: paper grain, vignette');
        layer(shown, 'fx');
        aim(at(art, .9, .08), t < 7.15);
      }
    } else {
      step(4);
      layer(shown, '');
      tool(0, 'Export');
      if (t < 8.5) { say('Exporting PNG · 2160 × 2700'); note('Exporting poster.png · 2160 × 2700', lin(t, 7.65, 8.45)); }
      else { say('Exported poster.png'); note(t < 9.7 ? '✓ Exported poster.png' : ''); }
      aim(at(root, .985, .985));
    }
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    /* no motion: show the finished poster */
    root.classList.add('no-anim');
    frame(10);
    return;
  }

  let start = 0, last = 0, running = false, visible = false, raf = 0;
  function tick(now) {
    const t = ((now - start) / 1000) % LOOP;
    if (t < last) {
      /* back to the start of the loop: jump there without animating backwards */
      root.classList.add('no-anim');
      frame(t);
      void root.offsetWidth;
      requestAnimationFrame(() => root.classList.remove('no-anim'));
    } else frame(t);
    last = t;
    raf = requestAnimationFrame(tick);
  }
  /* only play while the editor is on screen and the tab is open */
  function sync() {
    const go = visible && !document.hidden;
    if (go === running) return;
    running = go;
    if (go) { start = performance.now() - last * 1000; raf = requestAnimationFrame(tick); }
    else cancelAnimationFrame(raf);
  }
  new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; sync(); }, { threshold: .15 }).observe(root);
  document.addEventListener('visibilitychange', sync);
  frame(0);
})();

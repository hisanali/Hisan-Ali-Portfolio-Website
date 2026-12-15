/* /templates/pixenvo/: plays a short, looping photo edit in the Pixenvo mock-up.
   Every change on the photo comes from the slider values shown, applied as CSS filters. */
(() => {
  const root = document.querySelector('[data-pxs]');
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const after = $('.pxs-after'), photo = $('.pxs-photo'), wipe = $('.pxs-wipe');
  const toast = $('.pxs-toast'), cursor = $('.pxs-cursor'), status = $('[data-pxs-status]'), hist = $('[data-pxs-hist]'), toolName = $('[data-pxs-tool]');
  const tools = $$('.pxs-tools i');
  const steps = [...document.querySelectorAll('[data-pxs-step]')];
  const sign = (v, d) => (v >= 0 ? '+' : '') + v.toFixed(d);
  /* each slider: its range either side of zero, where it ends up, and how its value reads */
  const adj = {
    e: { name: 'Exposure', range: 2, to: .45, fmt: (v) => sign(v, 2) },
    c: { name: 'Contrast', range: 100, to: 22, fmt: (v) => sign(v, 0) },
    v: { name: 'Vibrance', range: 100, to: 36, fmt: (v) => sign(v, 0) },
    w: { name: 'Warmth', range: 100, to: 18, fmt: (v) => sign(v, 0) },
  };
  const order = ['e', 'c', 'v', 'w'];
  for (const k of order) {
    const a = adj[k];
    a.el = $(`[data-pxs-adj="${k}"]`); a.out = a.el.querySelector('output'); a.fill = a.el.querySelector('i'); a.knob = a.el.querySelector('b'); a.v = 0;
  }
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const seg = (t, a, b) => ease((t - a) / (b - a));

  function setAdj(k, v) {
    const a = adj[k];
    a.v = v;
    const pos = 50 + (v / a.range) * 50;
    a.out.textContent = a.fmt(v);
    a.knob.style.left = pos + '%';
    a.fill.style.left = Math.min(50, pos) + '%';
    a.fill.style.width = Math.abs(pos - 50) + '%';
  }
  /* the flat "before" look is brightness(.86) contrast(.88) saturate(.7); the sliders lift it */
  function paint() {
    const e = adj.e.v / adj.e.to, c = adj.c.v / adj.c.to, v = adj.v.v / adj.v.to, w = adj.w.v / adj.w.to;
    after.style.filter = `brightness(${(.86 * (1 + .2 * e)).toFixed(3)}) contrast(${(.88 * (1 + .22 * c)).toFixed(3)}) saturate(${(.7 * (1 + .75 * v)).toFixed(3)}) sepia(${(.16 * w).toFixed(3)})`;
  }
  let history = '';
  function log(list) {
    const key = list.join('|');
    if (key === history) return;
    history = key;
    hist.innerHTML = list.slice(-5).map((x) => `<li>${x}</li>`).join('');
  }
  let toolOn = -1;
  function tool(i, label) {
    if (i === toolOn && toolName.textContent === label) return;
    toolOn = i;
    tools.forEach((el, n) => el.classList.toggle('on', n === i));
    toolName.textContent = label;
  }
  const flag = (cls, on) => root.classList.toggle(cls, on);
  const layer = (name, on) => $(`[data-pxs-layer="${name}"]`).classList.toggle('in', on);
  let stepOn = -1;
  function step(i) {
    if (i === stepOn) return;
    stepOn = i;
    steps.forEach((el, n) => el.classList.toggle('on', n === i));
  }
  const say = (text) => { if (status.textContent !== text) status.textContent = text; };
  const crop = (k) => { root.style.setProperty('--cl', (20 * k) + '%'); root.style.setProperty('--cr', (35 * k) + '%'); };

  /* the cursor eases toward a point inside the editor */
  const cur = { x: 0, y: 0, ready: false };
  function at(el, fx = .5, fy = .5) {
    const r = el.getBoundingClientRect(), o = root.getBoundingClientRect();
    return { x: r.left - o.left + r.width * fx, y: r.top - o.top + r.height * fy };
  }
  function aim(p, press) {
    if (!cur.ready) { cur.x = p.x; cur.y = p.y; cur.ready = true; }
    else { cur.x += (p.x - cur.x) * .18; cur.y += (p.y - cur.y) * .18; }
    cursor.style.transform = `translate(${(cur.x - 5).toFixed(1)}px, ${(cur.y - 3).toFixed(1)}px)`;
    cursor.classList.toggle('press', !!press);
  }

  const LOOP = 17;
  function frame(t) {
    /* 0.8s to 5.2s: light and colour, one slider after another */
    const done = [];
    order.forEach((k, i) => {
      const a = .8 + i * 1.1;
      setAdj(k, adj[k].to * seg(t, a, a + .9));
      if (t >= a + .9) done.push(adj[k].name);
    });
    paint();
    layer('adj', t >= .9);
    layer('mask', t >= 10.6 && t < 16.6);
    log(['Open', ...done, ...(t >= 9.6 ? ['Select subject'] : []), ...(t >= 10.6 ? ['Layer mask'] : []), ...(t >= 14.4 ? ['Crop 4:5'] : [])]);

    if (t < 5.4) {
      step(0); tool(0, 'Adjustments');
      flag('is-compare', false); flag('is-select', false); flag('is-crop', false); crop(0);
      after.style.clipPath = '';
      const i = Math.min(3, Math.max(0, Math.floor((t - .6) / 1.1)));
      const k = order[i];
      say(`${adj[k].name} ${adj[k].fmt(adj[k].v)}`);
      aim(at(adj[k].knob), t > .8 + i * 1.1 && t < 1.7 + i * 1.1);
    } else if (t < 9) {
      /* before and after */
      step(1); tool(0, 'Compare'); say('Before / After');
      flag('is-compare', true);
      const x = 50 - 32 * Math.sin(((t - 5.4) / 3.6) * Math.PI * 2) * seg(t, 5.4, 6);
      after.style.clipPath = `inset(0 0 0 ${x.toFixed(2)}%)`;
      wipe.style.left = x + '%';
      aim(at(photo, x / 100, .5), t > 5.8 && t < 8.6);
    } else if (t < 13.4) {
      /* select the subject with AI */
      step(2); tool(1, 'Select Subject');
      flag('is-compare', false);
      after.style.clipPath = '';
      say(t < 9.6 ? 'Finding the subject… AI runs on this device' : 'Subject selected · 1 person');
      toast.textContent = t < 9.6 ? '✦ Finding the subject…' : '✦ Subject selected with AI';
      toast.classList.toggle('on', t > 9.1 && t < 12.6);
      flag('is-select', t >= 9.6);
      aim(at(photo, .45, .32), t > 9.2 && t < 9.5);
    } else {
      /* crop to 4:5 */
      step(3); tool(3, 'Crop · 4:5');
      flag('is-select', false); toast.classList.remove('on');
      flag('is-crop', t < 16.4);
      const k = seg(t, 13.6, 14.4);
      crop(k);
      say(t < 14.4 ? 'Crop · 4:5' : 'Cropped to 4:5');
      aim(at(photo, 1 - .35 * k, .96), t > 13.6 && t < 14.4);
    }
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    /* no motion: show the finished edit, split before and after */
    for (const k of order) setAdj(k, adj[k].to);
    paint();
    layer('adj', true);
    log(['Open', ...order.map((k) => adj[k].name)]);
    flag('is-compare', true);
    after.style.clipPath = 'inset(0 0 0 50%)';
    wipe.style.left = '50%';
    say('Before / After');
    return;
  }

  let start = 0, last = 0, running = false, visible = false, raf = 0;
  function tick(now) {
    last = ((now - start) / 1000) % LOOP;
    frame(last);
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

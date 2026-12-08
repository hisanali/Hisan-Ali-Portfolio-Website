/* Home page: the desk hero and the builds folder. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = matchMedia('(min-width: 981px)');
  const one = (selector, scope = document) => scope.querySelector(selector);
  const all = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  /* phones and tablets: services and websites come before the tools-and-games folder. The sections are moved
     in the page itself, so reading and keyboard order match what is on screen. */
  const phone = matchMedia('(max-width: 980px)');
  const builds = one('#builds');
  const lead = [one('#services'), one('#websites')];
  const order = () => {
    if (!builds || lead.some((section) => !section)) return;
    if (phone.matches) lead.forEach((section) => builds.before(section));
    else lead.forEach((section) => builds.after(section));
  };
  order();
  phone.addEventListener('change', order);

  /* fit the 1280px composition to the space available */
  const fit = one('[data-h-fit]');
  let scale = 1;
  if (fit) {
    const size = () => {
      const style = getComputedStyle(fit);
      const inner = fit.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      /* large monitors get a slightly larger desk, up to 1.2x */
      scale = wide.matches ? Math.min(innerWidth >= 1800 ? 1.2 : 1, inner / 1280) : 1;
      fit.style.setProperty('--s', scale.toFixed(4));
    };
    new ResizeObserver(size).observe(fit);
    size();
  }

  /* draggable windows, wide screens only */
  let top = 5;
  all('[data-drag]').forEach((item) => {
    let startX = 0, startY = 0, fromX = 0, fromY = 0, held = false;
    item.addEventListener('pointerdown', (event) => {
      item.style.zIndex = ++top;
      if (!wide.matches) return;
      const handle = one('.d-win-bar', item) || item;
      if (!handle.contains(event.target) || event.target.closest('a, button, [data-win-close]')) return;
      held = true;
      startX = event.clientX;
      startY = event.clientY;
      fromX = parseFloat(item.style.getPropertyValue('--dx')) || 0;
      fromY = parseFloat(item.style.getPropertyValue('--dy')) || 0;
      item.style.animation = 'none';
      item.classList.add('is-lifted');
      item.setPointerCapture(event.pointerId);
      item.closest('[data-h-board]')?.dispatchEvent(new Event('h-dragged'));
    });
    item.addEventListener('pointermove', (event) => {
      if (!held) return;
      item.style.setProperty('--dx', `${fromX + (event.clientX - startX) / scale}px`);
      item.style.setProperty('--dy', `${fromY + (event.clientY - startY) / scale}px`);
    });
    const release = () => { held = false; item.classList.remove('is-lifted'); };
    item.addEventListener('pointerup', release);
    item.addEventListener('pointercancel', release);
  });

  /* Google Ads calculator */
  const calc = one('[data-h-calc]');
  if (calc) {
    const field = (name) => one(`[data-c="${name}"]`, calc);
    const out = (name) => one(`[data-o="${name}"]`, calc);
    const run = () => {
      const budget = +field('budget').value, cpc = +field('cpc').value, rate = +field('rate').value / 100;
      const clicks = budget / cpc, leads = clicks * rate;
      out('budget').textContent = `OMR ${budget.toLocaleString('en')}`;
      out('cpc').textContent = `OMR ${cpc.toFixed(3)}`;
      out('rate').textContent = `${+field('rate').value}%`;
      out('clicks').textContent = Math.round(clicks).toLocaleString('en');
      out('leads').textContent = Math.round(leads).toLocaleString('en');
      out('cpl').textContent = (budget / leads).toFixed(3);
    };
    ['budget', 'cpc', 'rate'].forEach((name) => field(name).addEventListener('input', run));
    run();
  }

  /* campaign results: the figures count up as the window lands */
  const counts = all('[data-h-count]');
  if (counts.length && wide.matches && !reduce) {
    counts.forEach((node) => {
      const [, number, unit = ''] = node.dataset.hCount.match(/^([\d.]+)(\D*)$/) || [];
      if (!number) return;
      const target = +number, places = (number.split('.')[1] || '').length;
      const begin = performance.now() + 250;
      const tick = (now) => {
        const t = Math.min(1, Math.max(0, (now - begin) / 1300));
        node.textContent = `${(target * (1 - (1 - t) ** 3)).toFixed(places)}${unit}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      node.textContent = `${(0).toFixed(places)}${unit}`;
      requestAnimationFrame(tick);
    });
  }

  /* websites window: one site at a time, changes on its own while in view, dots to choose */
  const sites = one('[data-h-sites]');
  if (sites) {
    const slides = all(':scope > a', sites), url = one('[data-h-site-url]'), dots = one('[data-h-site-dots]', sites);
    let current = 0, paused = false, visible = true;
    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, n) => {
        const on = n === current;
        slide.classList.toggle('is-on', on);
        if (on) { slide.removeAttribute('tabindex'); slide.removeAttribute('aria-hidden'); }
        else { slide.tabIndex = -1; slide.setAttribute('aria-hidden', 'true'); }
      });
      if (url) url.textContent = slides[current].dataset.url;
      all('button', dots).forEach((dot, n) => dot.setAttribute('aria-pressed', String(n === current)));
    };
    slides.forEach((slide, n) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Show ${one('span', slide).lastChild.textContent.trim()}`);
      dot.addEventListener('click', () => { paused = true; show(n); });
      dots.append(dot);
    });
    dots.hidden = false;
    show(0);
    sites.addEventListener('pointerenter', () => { paused = true; });
    sites.addEventListener('pointerleave', () => { paused = false; });
    sites.addEventListener('focusin', () => { paused = true; });
    if (!reduce) {
      new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(sites);
      setInterval(() => { if (!paused && visible && !document.hidden && wide.matches) show(current + 1); }, 3600);
    }
  }

  /* first visit on a wide screen: a cursor picks up the results window, moves it and puts it back,
     so people see that the windows can be dragged. Shown once; skipped if they already dragged one. */
  const board = one('[data-h-board]');
  const demoWin = one('.h-w-res');
  const seenKey = 'h-drag-seen';
  const seen = () => { try { return localStorage.getItem(seenKey) === '1'; } catch { return true; } };
  const markSeen = () => { try { localStorage.setItem(seenKey, '1'); } catch {} };
  if (board && demoWin) board.addEventListener('h-dragged', markSeen);
  if (board && demoWin && wide.matches && !reduce && !seen()) {
    let stop = false;
    const cancel = () => { stop = true; };
    board.addEventListener('pointerdown', cancel, { once: true });
    addEventListener('scroll', () => { if (scrollY > 240) cancel(); }, { passive: true });
    const hand = document.createElement('div');
    hand.className = 'h-hand';
    hand.setAttribute('aria-hidden', 'true');
    hand.innerHTML = '<svg viewBox="0 0 26 26"><path d="M5 3.5v17.2l4.6-4.4 3 6.6 3.2-1.4-3-6.5 6.4-.3z" fill="#fff" stroke="#0d1122" stroke-width="1.6" stroke-linejoin="round"/></svg><span>Drag me</span>';
    board.append(hand);
    const wait = (ms) => new Promise((done) => setTimeout(done, ms));
    const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    const place = (x, y) => { hand.style.transform = `translate(${x}px, ${y}px)`; };
    const glide = (ms, step) => new Promise((done) => {
      const begin = performance.now();
      const frame = (now) => {
        if (stop) return done();
        const t = Math.min(1, (now - begin) / ms);
        step(ease(t));
        if (t < 1) requestAnimationFrame(frame); else done();
      };
      requestAnimationFrame(frame);
    });
    (async () => {
      await wait(1700);
      if (stop || document.hidden || seen()) return hand.remove();
      /* the bar of the results window, in board pixels */
      const barX = demoWin.offsetLeft + 300, barY = demoWin.offsetTop + 20;
      const fromX = barX + 70, fromY = barY + 110;
      place(fromX, fromY);
      hand.classList.add('is-on');
      await glide(650, (t) => place(fromX + (barX - fromX) * t, fromY + (barY - fromY) * t));
      if (stop) return hand.remove();
      hand.classList.add('is-down');
      demoWin.style.zIndex = ++top;
      demoWin.classList.add('is-lifted');
      await wait(260);
      const moveX = -70, moveY = 46;
      const drag = (x, y) => { demoWin.style.setProperty('--dx', `${x}px`); demoWin.style.setProperty('--dy', `${y}px`); place(barX + x, barY + y); };
      await glide(800, (t) => drag(moveX * t, moveY * t));
      if (!stop) await wait(500);
      if (!stop) { await glide(700, (t) => drag(moveX * (1 - t), moveY * (1 - t))); drag(0, 0); }
      demoWin.classList.remove('is-lifted');
      hand.classList.remove('is-down');
      markSeen();
      if (stop) return hand.remove();
      await wait(900);
      hand.classList.remove('is-on');
      await wait(400);
      hand.remove();
    })();
  }

  /* builds folder filter */
  const side = one('[data-h-side]');
  if (side) {
    const box = one('[data-h-files]');
    const files = all('[data-h-files] [data-k]');
    const more = all('[data-h-files] [data-more]');
    /* phones: Everything shows eight cards first, the rest one tap away (the button is only shown by CSS on phones) */
    const shown = files.filter((file) => !file.hasAttribute('data-extra')).length;
    box.dataset.view = 'all';
    if (shown > 8) {
      box.classList.add('is-short');
      const rest = document.createElement('button');
      rest.type = 'button';
      rest.className = 'h-files-rest';
      rest.textContent = `Show ${shown - 8} more`;
      box.after(rest);
      rest.addEventListener('click', () => {
        box.classList.remove('is-short');
        files.filter((file) => !file.hidden)[8]?.focus();
      });
    }
    side.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      const kind = button.dataset.f;
      box.dataset.view = kind;
      all('button', side).forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      files.forEach((file) => { file.hidden = kind === 'all' ? file.hasAttribute('data-extra') : file.dataset.k !== kind; });
      more.forEach((link) => { link.hidden = link.dataset.more !== kind; });
    });
  }
})();

/* Home page: the desk hero and the builds folder. */
(() => {
  const arabic = document.documentElement.lang === 'ar';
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
    /* the website builder spot always sits straight under the builds folder */
    const maker = one('.h-maker');
    if (maker) builds.after(maker);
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

  /* typing demo: a wrong key does not advance, as in the full trainer */
  const type = one('[data-h-type]');
  if (type) {
    const line = one('[data-h-type-line]', type), input = one('[data-h-type-input]', type);
    const wpm = one('[data-h-wpm]', type), accuracy = one('[data-h-acc]', type), note = one('[data-h-type-note]', type);
    const text = type.dataset.text;
    let position = 0, errors = 0, started = 0, finished = false;
    line.textContent = '';
    const letters = [...text].map((character) => { const span = document.createElement('span'); span.textContent = character; line.append(span); return span; });
    const paint = () => letters.forEach((span, index) => { span.className = index < position ? 'ok' : index === position && !finished ? 'at' : ''; });
    const stats = () => {
      const minutes = started ? (performance.now() - started) / 60000 : 0;
      wpm.textContent = minutes > 0 ? Math.round(position / 5 / minutes) : 0;
      accuracy.textContent = `${Math.round(position / Math.max(1, position + errors) * 100)}%`;
    };
    const press = (character) => {
      if (finished) { position = 0; errors = 0; started = 0; finished = false; note.textContent = arabic ? 'واصل الكتابة' : 'Keep going'; paint(); stats(); return; }
      if (!started) { started = performance.now(); note.textContent = arabic ? 'واصل الكتابة' : 'Keep going'; }
      if (character.toLowerCase() === text[position]) {
        position += 1;
        if (position === text.length) { finished = true; note.textContent = arabic ? 'أحسنت. اضغط أي مفتاح للمحاولة مجددًا' : 'Done. Any key to go again'; }
      } else {
        errors += 1;
        letters[position].classList.add('bad');
        setTimeout(paint, 160);
        stats();
        return;
      }
      paint();
      stats();
    };
    input.addEventListener('input', () => { const value = input.value; input.value = ''; if (value) press(value[value.length - 1]); });
    input.addEventListener('focus', () => { if (!started) note.textContent = arabic ? 'ابدأ الكتابة' : 'Start typing'; });
    paint();
  }

  /* Google Ads calculator */
  const calc = one('[data-h-calc]');
  if (calc) {
    const field = (name) => one(`[data-c="${name}"]`, calc);
    const out = (name) => one(`[data-o="${name}"]`, calc);
    const run = () => {
      const budget = +field('budget').value, cpc = +field('cpc').value, rate = +field('rate').value / 100;
      const clicks = budget / cpc, leads = clicks * rate;
      out('budget').textContent = arabic ? `${budget} ر.ع.` : `OMR ${budget.toLocaleString('en')}`;
      out('cpc').textContent = arabic ? `${cpc.toFixed(3)} ر.ع.` : `OMR ${cpc.toFixed(3)}`;
      out('rate').textContent = `${+field('rate').value}%`;
      out('clicks').textContent = Math.round(clicks).toLocaleString('en');
      out('leads').textContent = Math.round(leads).toLocaleString('en');
      out('cpl').textContent = (budget / leads).toFixed(3);
    };
    ['budget', 'cpc', 'rate'].forEach((name) => field(name).addEventListener('input', run));
    run();
  }

  /* cube: turns slowly on its own while in view, drag to spin it */
  const cubeWrap = one('[data-h-cube]');
  if (cubeWrap) {
    const cube = one('.h-cube', cubeWrap);
    let tiltX = -24, tiltY = 38, held = false, lastX = 0, lastY = 0, idle = true, visible = true;
    const set = () => { cube.style.setProperty('--cx', `${tiltX}deg`); cube.style.setProperty('--cy', `${tiltY}deg`); };
    cubeWrap.addEventListener('pointerdown', (event) => { held = true; idle = false; lastX = event.clientX; lastY = event.clientY; cubeWrap.setPointerCapture(event.pointerId); event.stopPropagation(); });
    cubeWrap.addEventListener('pointermove', (event) => {
      if (!held) return;
      tiltY += (event.clientX - lastX) * .7;
      tiltX = Math.max(-80, Math.min(80, tiltX - (event.clientY - lastY) * .7));
      lastX = event.clientX;
      lastY = event.clientY;
      set();
    });
    const release = () => { held = false; setTimeout(() => { if (!held) idle = true; }, 1800); };
    cubeWrap.addEventListener('pointerup', release);
    cubeWrap.addEventListener('pointercancel', release);
    set();
    if (!reduce) {
      new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(cubeWrap);
      const spin = () => { if (idle && visible && !document.hidden) { tiltY += .25; set(); } requestAnimationFrame(spin); };
      requestAnimationFrame(spin);
    }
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
      rest.textContent = arabic ? `عرض ${shown - 8} أعمال إضافية` : `Show ${shown - 8} more`;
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

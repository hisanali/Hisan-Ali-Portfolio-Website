/* Templates showroom: gallery filters, the hero gallery, the live preview sizes on
   detail pages, and a template_enquiry event when someone presses Start with this style. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Pixenvo's Install app buttons: Chrome and Edge 158+ install it straight from here (Web Install
  // API); other browsers open Pixenvo, which shows its own install button (pixenvo/install.js)
  const pxvButtons = $$('[data-pxv-install]');
  if (pxvButtons.length) {
    const note = $('[data-pxv-note]');
    if (note && !('install' in navigator) && !('onbeforeinstallprompt' in window) && /iPhone|iPad|Macintosh/.test(navigator.userAgent)) {
      note.textContent = 'On Safari, open Pixenvo, then choose Share › Add to Home Screen or Add to Dock. Chrome and Edge install it in one click.';
    }
    pxvButtons.forEach((pxv) => pxv.addEventListener('click', async (event) => {
      if (!('install' in navigator)) return;
      event.preventDefault();
      const label = pxv.innerHTML;
      try {
        pxv.textContent = 'Installing…';
        await navigator.install({ manifest: `${location.origin}/pixenvo/manifest.webmanifest`, manifestId: `${location.origin}/pixenvo/` });
        pxvButtons.forEach((b) => { b.textContent = 'Installed'; });
      } catch (error) {
        pxv.innerHTML = label;
        if (error?.name !== 'AbortError') location.href = pxv.href;
      }
    }));
  }

  // gallery filters: one type, one business and one style at a time
  const grid = $('[data-tp-grid]');
  if (grid) {
    const pick = { type: 'all', business: 'all', style: 'all' };
    const cards = $$('.tp-card', grid);
    const status = $('[data-tp-status]');
    const empty = $('[data-tp-empty]');
    const apply = () => {
      let shown = 0;
      cards.forEach((card) => {
        const ok = Object.keys(pick).every((group) => pick[group] === 'all' || card.dataset[group] === pick[group]);
        card.hidden = !ok;
        if (ok) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
      if (status) status.textContent = `${shown} ${shown === 1 ? 'template' : 'templates'} shown`;
    };
    const asked = new URLSearchParams(location.search);
    for (const group of ['type', 'business', 'style']) {
      const buttons = $$(`[data-tp-${group}]`);
      const choose = (button) => {
        pick[group] = button.getAttribute(`data-tp-${group}`);
        buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
        apply();
      };
      buttons.forEach((button) => button.addEventListener('click', () => choose(button)));
      // menu links such as /templates/?style=3d or ?type=shop open the gallery already filtered
      const preset = buttons.find((button) => button.getAttribute(`data-tp-${group}`) === asked.get(group));
      if (preset) choose(preset);
    }
  }

  const wall = $('#tpl-wall');
  if (wall) {
    const cards = [...wall.children];
    const motion = $('#tpl-motion');
    const mobile = matchMedia('(max-width:900px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let paused = reduced.matches, hovering = false, touching = false, visible = false;
    let position = 0, span = 0, previous = 0, resume = 0, frame = 0;
    function measure() {
      const axis = mobile.matches ? 'offsetLeft' : 'offsetTop';
      span = wall.children[cards.length][axis] - wall.children[0][axis];
      position = mobile.matches ? wall.scrollLeft : wall.scrollTop;
    }
    // Fetch just ahead of the scrolling strip, including after a shuffle.
    const previews = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting || !target.dataset.preview) continue;
        target.src = target.dataset.preview;
        delete target.dataset.preview;
        previews.unobserve(target);
      }
    }, {root: wall, rootMargin: '135px 300px'});
    function populate() {
      previews.disconnect();
      const copies = cards.map(card => {
        const copy = card.cloneNode(true);
        copy.tabIndex = -1;
        copy.setAttribute('aria-hidden', 'true');
        return copy;
      });
      wall.replaceChildren(...cards, ...copies);
      wall.scrollTo(0, 0);
      $$('img[data-preview]', wall).forEach(img => previews.observe(img));
      measure();
    }
    function tick(now) {
      const dt = Math.min(50, now - previous);
      previous = now;
      if (now >= resume && span) {
        const axis = mobile.matches ? 'scrollLeft' : 'scrollTop';
        if (Math.abs(wall[axis] - position) > 1) position = wall[axis];
        position = (position + dt * (mobile.matches ? .032 : .024)) % span;
        wall[axis] = position;
      }
      frame = requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (visible && !paused && !hovering && !touching && !wall.matches(':focus-within')) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
      motion.setAttribute('aria-label', paused ? 'Play previews' : 'Pause previews');
      $('path', motion).setAttribute('d', paused ? 'M7 5l11 7-11 7Z' : 'M8 5v14M16 5v14');
    }
    populate();
    update();
    new ResizeObserver(measure).observe(wall);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(wall);
    motion.onclick = () => { paused = !paused; resume = 0; update(); };
    reduced.onchange = () => { paused = reduced.matches; update(); };
    wall.onpointerenter = e => { hovering = e.pointerType === 'mouse'; update(); };
    wall.onpointerleave = () => { hovering = false; update(); };
    wall.ontouchstart = () => { touching = true; update(); };
    wall.ontouchend = wall.ontouchcancel = () => {
      touching = false;
      resume = performance.now() + 3500;
      update();
    };
    wall.onfocusin = e => {
      update();
      if (e.target.matches(':focus-visible')) e.target.scrollIntoView({block:'center',inline:'center'});
    };
    wall.onfocusout = () => queueMicrotask(update);
    $('.tpl-actions button').addEventListener('click', () => {
      const first = cards[0];
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
      if (cards[0] === first) cards.push(cards.shift());
      populate();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        cards.forEach((card, i) => card.animate(
          [{opacity: 0, transform: 'translateY(16px)'}, {opacity: 1, transform: 'none'}],
          {duration: 350, delay: i * 28, fill: 'backwards', easing: 'ease-out'}
        ));
      }
    });
  }

  // live preview: the demo renders at a real device width, scaled to fit the window
  const frame = $('[data-tp-frame]');
  if (frame) {
    const screen = $('.tp-screen', frame);
    const iframe = $('iframe', frame);
    // The builder has its own bottom toolbar inside the phone and tablet previews.
    const dock = document.querySelector('[data-d-dock]');
    if (dock && iframe.getAttribute('src')?.startsWith('/templates/lawha-builder/demo/')) {
      new IntersectionObserver(([entry]) => {
        dock.style.visibility = entry.isIntersecting ? 'hidden' : '';
      }, { rootMargin: '-50px 0px -45px' }).observe(screen);
    }
    const sizes = { laptop: [1280, 800], tablet: [820, 1180], phone: [390, 844] };
    const buttons = $$('[data-tp-size]');
    const fit = () => {
      const [w, h] = sizes[frame.dataset.size];
      const pad = parseFloat(getComputedStyle(frame).paddingLeft) * 2 + (frame.dataset.size === 'laptop' ? 0 : 24);
      const room = frame.clientWidth - pad;
      const tall = frame.dataset.size === 'laptop' ? Infinity : Math.max(520, Math.min(innerHeight * 0.82, 900));
      const scale = Math.min(1, room / w, tall / h);
      iframe.style.width = `${w}px`;
      iframe.style.height = `${h}px`;
      iframe.style.transform = `scale(${scale})`;
      screen.style.width = `${Math.round(w * scale)}px`;
      screen.style.height = `${Math.round(h * scale)}px`;
    };
    buttons.forEach((button) => button.addEventListener('click', () => {
      frame.dataset.size = button.dataset.tpSize;
      buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      fit();
    }));
    // phones start on the phone size: a scaled laptop would be too small to read
    if (innerWidth < 700) $('[data-tp-size="phone"]')?.click();
    fit();
    addEventListener('resize', fit, { passive: true });
  }

  // tell analytics which template someone asked about
  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-tp-enquire]');
    if (!link) return;
    const detail = { template: link.dataset.tpEnquire, place: 'details' };
    try {
      if (typeof window.gtag === 'function') window.gtag('event', 'template_enquiry', detail);
      else (window.dataLayer = window.dataLayer || []).push({ event: 'template_enquiry', ...detail });
    } catch (_) { /* analytics is optional */ }
  });
})();

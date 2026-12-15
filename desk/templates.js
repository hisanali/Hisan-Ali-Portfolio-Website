/* Templates showroom: gallery filters, the hero style switcher, the live preview sizes on
   detail pages, and a template_enquiry event when someone presses Start with this style. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Pixenvo's Install app button: Chrome and Edge 158+ install it straight from here (Web Install
  // API); other browsers open Pixenvo, which shows its own install button (pixenvo/install.js)
  const pxv = $('[data-pxv-install]');
  if (pxv) {
    const standalone = matchMedia('(display-mode: standalone)').matches;
    if (!('install' in navigator) && !('onbeforeinstallprompt' in window)) {
      // Safari and Firefox: no install prompt to offer, so the note explains how instead
      const note = $('[data-pxv-note]');
      if (note && /iPhone|iPad|Macintosh/.test(navigator.userAgent) && !standalone) note.textContent = 'On Safari, open Pixenvo, then choose Share › Add to Home Screen or Add to Dock. Chrome and Edge can install it in one click.';
    }
    pxv.addEventListener('click', async (event) => {
      if (!('install' in navigator)) return;
      event.preventDefault();
      const label = pxv.textContent;
      try {
        pxv.textContent = 'Installing…';
        await navigator.install({ manifest: `${location.origin}/pixenvo/manifest.webmanifest`, manifestId: `${location.origin}/pixenvo/` });
        pxv.textContent = 'Installed';
      } catch (error) {
        pxv.textContent = label;
        if (error?.name !== 'AbortError') location.href = pxv.href;
      }
    });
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

  // hero switcher: shows each style's preview, and moves on by itself until someone picks one
  const sw = $('[data-tp-switch]');
  if (sw) {
    const img = $('[data-tp-switch-img]', sw);
    const link = $('[data-tp-switch-link]', sw);
    const buttons = $$('[data-tp-pick]', sw);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = 0;
    const show = (button) => {
      const slug = button.dataset.tpPick;
      buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      link.href = `/templates/${slug}/`;
      const next = new Image();
      next.src = `/desk/img/device-tpl-${slug}.webp`;
      const swap = () => { img.src = next.src; img.alt = button.dataset.alt; link.classList.remove('is-swapping'); };
      if (still) return swap();
      link.classList.add('is-swapping');
      (next.decode ? next.decode() : Promise.resolve()).catch(() => {}).then(() => setTimeout(swap, 180));
    };
    buttons.forEach((button) => button.addEventListener('click', () => { clearInterval(timer); show(button); }));
    if (!still) {
      timer = setInterval(() => {
        if (document.hidden || sw.matches(':hover') || sw.contains(document.activeElement)) return;
        const at = buttons.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
        show(buttons[(at + 1) % buttons.length]);
      }, 4200);
    }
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

/* Open Desk shell: clock, theme, mobile menu, dock and scroll reveals. */
(() => {
  window.deskReady = true;
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  /* Muscat clock */
  const clocks = $$('[data-d-clock]');
  if (clocks.length) {
    const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Muscat' });
    const tick = () => { const now = format.format(new Date()); clocks.forEach((clock) => { clock.textContent = now; }); };
    tick();
    setInterval(tick, 20000);
  }

  /* theme: light unless the visitor chose dark */
  const paintTheme = () => {
    const dark = root.dataset.theme === 'dark';
    // articles moved from the earlier frame still key their night colours on .theme-dark
    if (root.hasAttribute('data-legacy-dark')) root.classList.toggle('theme-dark', dark);
    $$('[data-d-theme]').forEach((button) => {
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', root.lang === 'ar' ? (dark ? 'الوضع النهاري' : 'الوضع الليلي') : dark ? 'Switch to the light desk' : 'Switch to the night desk');
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#0a0d18' : '#e8ecf4';
  };
  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-d-theme]')) return;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('desk-theme', next); } catch (_) {}
    paintTheme();
  });
  paintTheme();

  /* desktop menus are CSS-only; Escape closes the open one */
  const nav = document.querySelector('[data-d-nav]');
  if (nav) {
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !nav.contains(document.activeElement)) return;
      nav.classList.add('is-shut');
      document.activeElement.blur();
    });
    nav.addEventListener('pointerenter', () => nav.classList.remove('is-shut'), true);
    nav.addEventListener('focusin', () => nav.classList.remove('is-shut'));
  }

  /* mobile menu */
  const sheet = document.querySelector('[data-d-sheet]');
  const burger = document.querySelector('[data-d-burger]');
  if (sheet && burger) {
    const setOpen = (open) => {
      sheet.classList.toggle('is-open', open);
      sheet.setAttribute('aria-hidden', String(!open));
      sheet.inert = !open;
      burger.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('d-locked', open);
      if (open) sheet.querySelector('[data-d-sheet-close]')?.focus();
      else burger.focus();
    };
    sheet.inert = true;
    burger.addEventListener('click', () => setOpen(true));
    sheet.addEventListener('click', (event) => {
      if (event.target.closest('[data-d-sheet-close]')) return setOpen(false);
      const toggle = event.target.closest('[data-d-sub]');
      if (toggle) {
        const sub = document.getElementById(toggle.getAttribute('aria-controls'));
        const open = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(open));
        if (sub) sub.hidden = !open;
      }
    });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && sheet.classList.contains('is-open')) setOpen(false); });
    matchMedia('(min-width: 981px)').addEventListener('change', (event) => { if (event.matches && sheet.classList.contains('is-open')) setOpen(false); });
  }

  /* dock: icons grow toward the cursor; the dock steps aside while reading down a page */
  const dock = document.querySelector('[data-d-dock]');
  if (dock) {
    const icons = $$('a', dock);
    if (!reduce && matchMedia('(hover: hover)').matches) {
      dock.addEventListener('pointermove', (event) => icons.forEach((icon) => {
        const box = icon.getBoundingClientRect();
        const distance = Math.abs(event.clientX - (box.left + box.width / 2));
        icon.style.setProperty('--z', (1 + Math.max(0, 1 - distance / 120) * .45).toFixed(3));
      }));
      dock.addEventListener('pointerleave', () => icons.forEach((icon) => icon.style.setProperty('--z', 1)));
    }
    let last = scrollY;
    let queued = false;
    addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const y = scrollY;
        const atEnd = innerHeight + y >= document.documentElement.scrollHeight - 180;
        if (Math.abs(y - last) < 8) return;
        dock.classList.toggle('is-away', y > last && y > 500 && !atEnd && !dock.contains(document.activeElement));
        last = y;
      });
    }, { passive: true });
    dock.addEventListener('focusin', () => dock.classList.remove('is-away'));
  }

  /* scroll reveals */
  const rising = $$('[data-rise]');
  if (rising.length && !reduce && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      seen.unobserve(entry.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rising.forEach((element) => seen.observe(element));
  }
})();

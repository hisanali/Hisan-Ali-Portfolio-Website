/* Open Desk shell: clock, theme, site search, mobile menu, dock, scroll reveals and window dots. */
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

  /* site search: Ctrl/⌘ K or the search button. desk/find.js and find.css load on first use. */
  const version = (document.currentScript?.src.match(/\?v=([\w-]+)/) || [])[1] || '';
  const mac = /Mac|iP(?:hone|ad|od)/.test(navigator.platform || navigator.userAgent);
  if (mac) $$('[data-d-find] kbd').forEach((key) => { key.textContent = '⌘K'; });
  let finder = null;
  const loadFinder = () => finder || (finder = new Promise((resolve, reject) => {
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = `/desk/find.css?v=${version}`;
    const script = document.createElement('script');
    script.src = `/desk/find.js?v=${version}`;
    let pending = 2;
    const done = () => { if (--pending === 0) resolve(); };
    sheet.onload = done;
    script.onload = done;
    sheet.onerror = script.onerror = () => { finder = null; sheet.remove(); script.remove(); reject(); };
    document.head.append(sheet, script);
  }));
  const openFinder = (from) => loadFinder().then(() => window.deskFind.open(from)).catch(() => {});
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-d-find]');
    if (button) openFinder(button);
  });
  $$('[data-d-find]').forEach((button) => ['pointerenter', 'focus'].forEach((type) => button.addEventListener(type, () => loadFinder().catch(() => {}), { once: true })));
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openFinder(document.activeElement);
    }
  });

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
    /* phones: the dock waits until the visitor is past the first screen, so it never covers the
       opening buttons; the Menu button covers navigation up there */
    const phone = matchMedia('(max-width: 980px)');
    const reveal = () => {
      const y = scrollY;
      const atEnd = innerHeight + y >= document.documentElement.scrollHeight - 180;
      dock.classList.toggle('is-shown', !phone.matches || y > innerHeight * 0.6 || atEnd || dock.contains(document.activeElement));
    };
    reveal();
    phone.addEventListener('change', reveal);
    addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const y = scrollY;
        const atEnd = innerHeight + y >= document.documentElement.scrollHeight - 180;
        reveal();
        if (Math.abs(y - last) < 8) return;
        dock.classList.toggle('is-away', y > last && y > 500 && !atEnd && !dock.contains(document.activeElement));
        last = y;
      });
    }, { passive: true });
    dock.addEventListener('focusin', () => { dock.classList.remove('is-away'); dock.classList.add('is-shown'); });
  }

  /* on phones the footer's link groups fold into rows that open on tap; wider screens and
     pages without this script show every link */
  const footGroups = $$('.d-foot nav').filter((group) => group.querySelector(':scope > h2'));
  if (footGroups.length) {
    const narrow = matchMedia('(max-width: 600px)');
    const fold = () => footGroups.forEach((group, i) => {
      const heading = group.querySelector(':scope > h2');
      const toggle = heading.querySelector('.d-foot-tog');
      if (narrow.matches && !toggle) {
        const list = document.createElement('div');
        list.className = 'd-foot-list';
        list.id = `d-foot-list-${i}`;
        list.append(...[...group.children].filter((child) => child !== heading));
        group.append(list);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'd-foot-tog';
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-controls', list.id);
        button.innerHTML = `<span>${heading.innerHTML}</span><svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
        button.addEventListener('click', () => {
          const open = button.getAttribute('aria-expanded') !== 'true';
          button.setAttribute('aria-expanded', String(open));
          group.classList.toggle('is-open', open);
        });
        heading.replaceChildren(button);
      } else if (!narrow.matches && toggle) {
        heading.innerHTML = toggle.querySelector('span').innerHTML;
        const list = group.querySelector(':scope > .d-foot-list');
        group.append(...list.childNodes);
        list.remove();
        group.classList.remove('is-open');
      }
    });
    fold();
    narrow.addEventListener('change', fold);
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

  /* wide tables, code and timelines that scroll sideways can be reached and scrolled by keyboard */
  const main = document.querySelector('main');
  if (main) {
    const focusable = 'a[href], button, input, select, textarea, [tabindex]:not([data-d-scroll])';
    const markScrollers = () => {
      $$('table, pre, [class*="table"], [class*="scroll"], [class*="timeline"]', main).forEach((box) => {
        const wide = box.scrollWidth > box.clientWidth && /auto|scroll/.test(getComputedStyle(box).overflowX);
        if (wide && !box.hasAttribute('tabindex') && !box.querySelector(focusable)) {
          box.tabIndex = 0;
          box.setAttribute('data-d-scroll', '');
        } else if (!wide && box.hasAttribute('data-d-scroll')) {
          box.removeAttribute('tabindex');
          box.removeAttribute('data-d-scroll');
        }
      });
    };
    let resizing = 0;
    if (document.readyState === 'complete') markScrollers();
    else addEventListener('load', markScrollers);
    // web fonts can widen a table after load
    document.fonts?.ready.then(() => setTimeout(markScrollers, 100));
    addEventListener('resize', () => { clearTimeout(resizing); resizing = setTimeout(markScrollers, 250); }, { passive: true });
  }
  /* offline app: sw.js keeps the pages you read and, from the Tools page, every tool (desk/offline.js) */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => {}); });
  }
  // the install button on the Tools page uses this; browsers that offer it fire it once per page
  addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    window.deskInstall = event;
    dispatchEvent(new Event('desk-install'));
  });

  /* a short notice when the connection drops or comes back */
  let notice;
  let hideNotice = 0;
  const tellConnection = (online) => {
    if (!notice) {
      notice = document.createElement('div');
      notice.className = 'd-net';
      notice.setAttribute('role', 'status');
      document.body.append(notice);
    }
    clearTimeout(hideNotice);
    const arabic = root.lang === 'ar';
    // set a moment after the region exists, so screen readers announce it
    setTimeout(() => {
      notice.dataset.state = online ? 'on' : 'off';
      notice.textContent = online
        ? (arabic ? 'عاد الاتصال بالإنترنت.' : 'Back online.')
        : (arabic ? 'لا يوجد اتصال بالإنترنت. الأدوات المحفوظة على جهازك تعمل كالمعتاد.' : 'You’re offline. Saved tools keep working.');
      notice.classList.add('is-on');
      hideNotice = setTimeout(() => { notice.classList.remove('is-on'); setTimeout(() => { if (!notice.classList.contains('is-on')) notice.textContent = ''; }, 400); }, online ? 3000 : 6000);
    }, 60);
  };
  addEventListener('offline', () => tellConnection(false));
  addEventListener('online', () => tellConnection(true));

  /* Window dots, desktop only: the red dot closes a window down to its title bar, like a
     window shade, and Reopen (or the red dot again) brings it back. Nothing leaves the page,
     so nothing around it moves. */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    root.classList.add('d-closable');
    const ar = root.lang === 'ar';
    const words = ar ? { close: 'إغلاق النافذة', open: 'إعادة فتح النافذة', reopen: 'إعادة الفتح' } : { close: 'Close window', open: 'Reopen window', reopen: 'Reopen' };
    const dotOf = (win) => win.querySelector(':scope > .d-win-bar > i:first-child');
    const ready = () => $$('.d-win').forEach((win) => {
      const dot = dotOf(win);
      if (!dot || dot.hasAttribute('data-win-close')) return;
      dot.setAttribute('data-win-close', '');
      dot.setAttribute('role', 'button');
      dot.setAttribute('tabindex', '0');
      dot.setAttribute('aria-label', words.close);
      dot.title = words.close;
    });
    ready();
    addEventListener('load', ready);
    const toggle = (win) => {
      const dot = dotOf(win), bar = dot.parentElement;
      const shut = !win.classList.contains('is-shut');
      const from = win.getBoundingClientRect().height;
      win.classList.toggle('is-shut', shut);
      dot.setAttribute('aria-label', shut ? words.open : words.close);
      dot.title = shut ? words.open : words.close;
      let reopen = bar.querySelector(':scope > .d-win-reopen');
      if (shut && !reopen) {
        reopen = document.createElement('button');
        reopen.type = 'button';
        reopen.className = 'd-win-reopen';
        reopen.textContent = words.reopen;
        bar.append(reopen);
      }
      if (!shut && reopen) reopen.remove();
      (shut ? reopen : dot).focus({ preventScroll: true });
      if (reduce || !win.animate) return;
      const to = win.getBoundingClientRect().height;
      win.animate([{ height: `${from}px`, overflow: 'hidden' }, { height: `${to}px`, overflow: 'hidden' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
    };
    document.addEventListener('click', (event) => {
      const hit = event.target.closest('[data-win-close], .d-win-reopen');
      if (!hit) return;
      const win = hit.closest('.d-win');
      if (!win) return;
      event.preventDefault();
      event.stopPropagation();
      toggle(win);
    }, true);
    document.addEventListener('keydown', (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && event.target.matches?.('[data-win-close]')) {
        event.preventDefault();
        toggle(event.target.closest('.d-win'));
      }
    });
  }
})();

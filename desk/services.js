/* Services: the brief composer, the Add buttons, the mixes and the brief tray.
   Picks persist in localStorage and hand off to /contact/ as ?service, ?goal and ?brief. */
(() => {
  const page = document.querySelector('.s-page');
  if (!page) return;

  const $ = (selector, root = page) => root.querySelector(selector);
  const $$ = (selector, root = page) => [...root.querySelectorAll(selector)];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  /* hero: before / after slider (a range input across the whole stage, so drag, tap and arrow keys all work) */
  const ba = $('[data-ba]');
  const baRange = ba && $('.ba-range', ba);
  if (ba && baRange) {
    const set = (value) => ba.style.setProperty('--ba', `${value}%`);
    baRange.addEventListener('input', () => { ba.dataset.touched = '1'; set(baRange.value); });
    /* a short sweep once it is on screen, to show that it moves */
    if (!reducedMotion.matches && 'IntersectionObserver' in window) {
      const sweep = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        sweep.disconnect();
        const keys = [[0, 50], [700, 78], [1500, 26], [2300, 50]];
        const startAt = performance.now();
        const tick = (now) => {
          if (ba.dataset.touched) return;
          const t = now - startAt;
          const i = keys.findIndex(([at]) => at > t);
          if (i === -1) { set(50); return; }
          const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
          const k = (t - t0) / (t1 - t0), ease = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
          const value = v0 + (v1 - v0) * ease;
          set(value); baRange.value = String(Math.round(value));
          requestAnimationFrame(tick);
        };
        setTimeout(() => requestAnimationFrame(tick), 500);
      }, { threshold: .5 });
      sweep.observe(ba);
    }
  }

  const data = JSON.parse($('#sv-data')?.textContent || '{"goals":{},"services":{},"tools":{},"colors":{}}');
  const STORE_KEY = 'sv-brief-v1';
  const store = {
    get: () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (_) { return null; } },
    set: (value) => { try { localStorage.setItem(STORE_KEY, JSON.stringify(value)); } catch (_) { /* storage unavailable */ } }
  };
  const CHECK = '<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const CLOSE = '<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const PLUS = '<svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

  /* Suggested services (auto) are kept apart from ones added by hand (manual),
     so changing the goal swaps the suggestion without dropping the visitor's own picks. */
  const goalKeys = Object.keys(data.goals);
  const saved = store.get() || {};
  const known = (list) => (Array.isArray(list) ? list.filter((id) => id in data.services) : []);
  const state = {
    committed: saved.goal in data.goals || known(saved.manual).length > 0,
    goal: saved.goal in data.goals ? saved.goal : null,
    when: typeof saved.when === 'string' ? saved.when : null,
    auto: new Set(known(saved.auto)),
    manual: new Set(known(saved.manual))
  };
  const view = { goal: state.goal || goalKeys[0], when: state.when || 'Within a month' };

  const picked = () => {
    const all = new Set([...state.manual, ...state.auto]);
    return Object.keys(data.services).filter((id) => all.has(id));
  };
  const persist = () => store.set({ goal: state.goal, when: state.when, auto: [...state.auto], manual: [...state.manual] });
  const cards = new Map($$('[data-sv-card]').map((card) => [card.dataset.svCard, card]));
  const logo = (key) => `<span class="s-logo" style="--brand:${data.colors[key] || '#333'}"><svg aria-hidden="true"><use href="#sv-l-${key}"/></svg></span>`;

  const arabic = document.documentElement.lang === 'ar' || new URLSearchParams(location.search).get('lang') === 'ar';
  const serviceNames = { strategy: 'الاستراتيجية والنمو', websites: 'المواقع وصفحات الهبوط', creative: 'التصميم الإبداعي', 'google-ads': 'إعلانات جوجل', 'meta-ads': 'إعلانات منصات التواصل', 'social-media': 'إدارة منصات التواصل', video: 'الفيديو والريلز', ai: 'الذكاء الاصطناعي والأتمتة', seo: 'تحسين محركات البحث', analytics: 'التحليلات والتتبّع' };
  const goalNames = { leads: 'زيادة الاستفسارات', launch: 'إطلاق مشروع جديد', sales: 'زيادة المبيعات الإلكترونية', found: 'تحسين الظهور في جوجل', social: 'تطوير الحضور على منصات التواصل', clarity: 'معرفة القنوات التي تحقّق نتائج', automate: 'توفير الوقت باستخدام الذكاء الاصطناعي' };
  const timeline = { 'As soon as possible': 'في أقرب وقت', 'Within a month': 'خلال شهر', 'This quarter': 'خلال هذا الربع', 'Just exploring': 'ما زلت أستكشف الخيارات' };

  const contactUrl = () => {
    const ids = picked();
    if (!ids.length && !state.goal && !state.when) return arabic ? '/ar/contact/' : '/contact/';
    const url = new URL(arabic ? '/ar/contact/' : '/contact/', location.origin);
    const goal = state.goal ? data.goals[state.goal] : null;
    url.searchParams.set('service', ids.length === 1 ? data.services[ids[0]].contact : 'consultation');
    url.searchParams.set('from', ids.length === 1 ? '/services/#' + ids[0] : '/services/');
    if (ids.length > 1) url.searchParams.set('mix', ids.join(','));
    if (goal?.goal) url.searchParams.set('goal', goal.goal);
    if (arabic) {
      const lines = ['مرحبًا حسان،', ''];
      if (state.goal) lines.push('هدفي: ' + goalNames[state.goal]);
      if (ids.length) lines.push('الخدمات التي أحتاج إليها: ' + ids.map(id => serviceNames[id]).join('، '));
      if (state.when && timeline[state.when]) lines.push('الموعد المناسب: ' + timeline[state.when]);
      lines.push('', 'نبذة عن مشروعي والتحدي الذي أواجهه: ');
      url.searchParams.set('draft', lines.join('\n'));
      return url.pathname + url.search + '#brief';
    }
    const lines = ['Hi Hisan,', ''];
    if (goal) lines.push(`What I need: ${goal.label.replace('’', "'")}`);
    if (ids.length) lines.push(`Services I'm interested in: ${ids.map((id) => data.services[id].name).join(', ')}`);
    if (state.when) lines.push(`Timeline: ${state.when}`);
    lines.push('', 'A bit about the business and what is getting in the way:', '');
    url.searchParams.set('brief', lines.join('\n'));
    return `${url.pathname}${url.search}`;
  };

  /* ---------- the sentence composer ---------- */
  const assembly = $('[data-sv-assembly]');
  const assemblyLabel = $('[data-sv-assembly-label]');
  const why = $('[data-sv-why]');
  const commitButton = $('[data-sv-commit]');
  const heroSend = $('[data-sv-hero-send]');
  const words = Object.fromEntries($$('[data-sv-word]').map((button) => [button.dataset.svWord, button]));
  const menuOf = (button) => document.getElementById(button.getAttribute('aria-controls'));
  const selectOption = (button, value) => {
    $$('[role="option"]', menuOf(button)).forEach((option) => option.setAttribute('aria-selected', String(option.dataset.value === value)));
  };
  const setWord = (button, text) => { const holder = $('[data-sv-word-text]', button); if (holder) holder.textContent = text; };

  const renderAssembly = () => {
    if (!assembly) return;
    const goal = data.goals[view.goal];
    const ids = picked();
    assembly.replaceChildren(...goal.services.map((id) => {
      const item = document.createElement('li');
      const tile = document.createElement(state.committed ? 'button' : 'div');
      tile.className = 's-tile';
      if (state.committed) {
        tile.type = 'button';
        tile.dataset.svAdd = id;
        tile.setAttribute('aria-pressed', String(ids.includes(id)));
      }
      tile.innerHTML = `<span class="s-tile-logos">${(data.tools[id] || []).slice(0, 2).map(logo).join('')}</span><span><b>${data.services[id].short}</b><small>${data.services[id].stage}</small></span>${state.committed ? `<span class="s-tile-state">${CHECK}</span>` : ''}`;
      item.append(tile);
      return item;
    }));
    if (why) why.textContent = goal.why;
    if (assemblyLabel) {
      const suggested = arabic ? 'الخدمات المناسبة لهدفك' : 'The team for that';
      const selected = arabic ? 'خدمات مشروعك · اضغط للتعديل' : 'Your team · tap to adjust';
      assemblyLabel.textContent = state.committed ? selected : suggested;
    }
    if (commitButton) commitButton.hidden = state.committed;
    if (heroSend) heroSend.hidden = !state.committed;
  };

  const commitGoal = (goal) => {
    state.committed = true;
    state.goal = goal;
    state.when = view.when;
    state.auto = new Set(data.goals[goal].services.filter((id) => !state.manual.has(id)));
  };

  if (state.goal && words.goal) { setWord(words.goal, data.goals[state.goal].phrase); selectOption(words.goal, state.goal); }
  if (state.when && words.when) {
    const option = $$('[role="option"]', menuOf(words.when)).find((item) => item.dataset.value === state.when);
    if (option) { setWord(words.when, option.textContent); selectOption(words.when, state.when); }
  }

  const menus = [];
  $$('[data-sv-word]').forEach((button) => {
    const menu = menuOf(button);
    const options = $$('[role="option"]', menu);
    const api = { button, menu };
    api.close = (refocus) => {
      menu.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      if (refocus) button.focus();
    };
    const open = () => {
      menus.forEach((other) => other !== api && other.close(false));
      menu.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      (options.find((option) => option.getAttribute('aria-selected') === 'true') || options[0]).focus({ preventScroll: true });
    };
    const choose = (option) => {
      const value = option.dataset.value;
      selectOption(button, value);
      if (button.dataset.svWord === 'goal') {
        view.goal = value;
        setWord(button, data.goals[value].phrase);
        commitGoal(value);
      } else {
        view.when = value;
        setWord(button, option.textContent);
        if (state.committed) state.when = value;
      }
      api.close(true);
      renderAssembly();
      render();
    };
    button.addEventListener('click', () => (menu.hidden ? open() : api.close(false)));
    button.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); open(); }
    });
    options.forEach((option, index) => {
      option.addEventListener('click', () => choose(option));
      option.addEventListener('keydown', (event) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (step) { event.preventDefault(); options[(index + step + options.length) % options.length].focus(); }
        else if (event.key === 'Home') { event.preventDefault(); options[0].focus(); }
        else if (event.key === 'End') { event.preventDefault(); options[options.length - 1].focus(); }
        else if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(option); }
        else if (event.key === 'Escape' || event.key === 'Tab') api.close(event.key === 'Escape');
      });
    });
    menus.push(api);
  });
  document.addEventListener('pointerdown', (event) => {
    menus.forEach((item) => {
      if (!item.menu.hidden && !item.menu.contains(event.target) && !item.button.contains(event.target)) item.close(false);
    });
  });

  commitButton?.addEventListener('click', () => {
    commitGoal(view.goal);
    if (words.goal) selectOption(words.goal, view.goal);
    renderAssembly();
    render();
    heroSend?.focus();
  });

  /* ---------- catalogue, mixes and the tray ---------- */
  const tray = $('[data-sv-tray]');
  const trayList = $('[data-sv-tray-list]');
  const trayCount = $('[data-sv-count]');
  const traySummary = $('[data-sv-summary]');
  const trayIcon = $('.s-tray-icon');
  let lastCount = picked().length;

  const render = () => {
    const ids = picked();
    cards.forEach((card, id) => {
      const on = ids.includes(id);
      card.classList.toggle('is-picked', on);
      card.classList.toggle('is-recommended', state.auto.has(id));
      const button = $('[data-sv-add]', card);
      if (button) {
        button.setAttribute('aria-pressed', String(on));
        button.querySelector('svg')?.remove();
        button.insertAdjacentHTML('afterbegin', on ? CHECK : PLUS);
        const add = arabic ? 'أضف' : 'Add';
        const added = arabic ? 'تمت الإضافة' : 'Added';
        $('span', button).textContent = on ? added : add;
        if (arabic) button.setAttribute('aria-label', on ? 'إزالة ' + serviceNames[id] + ' من ملخص المشروع' : 'إضافة ' + serviceNames[id] + ' إلى ملخص المشروع');
      }
    });
    $$('.s-tile[data-sv-add]').forEach((tile) => tile.setAttribute('aria-pressed', String(ids.includes(tile.dataset.svAdd))));

    if (tray) {
      tray.hidden = ids.length === 0;
      document.documentElement.classList.toggle('has-brief', ids.length > 0);
      trayCount.textContent = ids.length;
      if (traySummary) traySummary.textContent = arabic ? `عدد الخدمات المختارة: ${ids.length}` : `${ids.length} service${ids.length === 1 ? '' : 's'} in brief`;
      trayList.replaceChildren(...ids.map((id) => {
        const item = document.createElement('li');
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.dataset.svRemove = id;
        remove.setAttribute('aria-label', arabic ? 'إزالة ' + serviceNames[id] + ' من الطلب' : `Remove ${data.services[id].name} from brief`);
        remove.innerHTML = `${data.services[id].short}${CLOSE}`;
        item.append(remove);
        return item;
      }));
      if (ids.length > lastCount && trayIcon && !reducedMotion.matches) {
        trayIcon.classList.remove('is-bump');
        void trayIcon.offsetWidth;
        trayIcon.classList.add('is-bump');
      }
      lastCount = ids.length;
    }

    const href = contactUrl();
    $$('[data-sv-send]').forEach((link) => { link.href = href; });
    persist();
  };

  page.addEventListener('click', (event) => {
    const add = event.target.closest('[data-sv-add]');
    if (add) {
      const id = add.dataset.svAdd;
      if (picked().includes(id)) { state.manual.delete(id); state.auto.delete(id); }
      else state.manual.add(id);
      render();
      return;
    }
    const remove = event.target.closest('[data-sv-remove]');
    if (remove) {
      state.manual.delete(remove.dataset.svRemove);
      state.auto.delete(remove.dataset.svRemove);
      render();
      return;
    }
    const stack = event.target.closest('[data-sv-stack]');
    if (stack) {
      stack.dataset.svStack.split(' ').forEach((id) => { if (id in data.services) { state.manual.add(id); state.auto.delete(id); } });
      $$('.s-stack').forEach((item) => item.classList.toggle('is-used', item.contains(stack)));
      const label = stack.firstChild;
      if (label?.nodeType === Node.TEXT_NODE) {
        label.textContent = arabic ? 'أُضيفت إلى ملخص مشروعك ' : 'Added to your brief ';
        setTimeout(() => { label.textContent = arabic ? 'أضف هذه الخدمات ' : 'Use this mix '; }, 2200);
      }
      render();
      return;
    }
    if (event.target.closest('[data-sv-clear]')) {
      state.manual.clear();
      state.auto.clear();
      $$('.s-stack').forEach((item) => item.classList.remove('is-used'));
      render();
    }
  });

  const filters = $$('[data-sv-filter]');
  filters.forEach((button) => {
    button.addEventListener('click', () => {
      const stage = button.dataset.svFilter;
      filters.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      cards.forEach((card) => { card.hidden = !(stage === 'all' || card.dataset.svStage === stage); });
    });
  });

  renderAssembly();
  render();
})();

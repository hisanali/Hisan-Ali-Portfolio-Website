/* Site search (Ctrl/⌘ K). Loaded by desk.js the first time someone opens it, with
   desk/find.css. Searches desk/find.json (built by app/find-index.ts): pages, services,
   tools, games, worlds and every Insights guide. With an empty box it lists recently
   opened tools and games (see app/recent.ts), places to go and two quick actions.
   The results are a listbox of links, so Enter, a click or a middle click all work. */
(() => {
  const root = document.documentElement;
  const arabic = root.lang === 'ar';
  const words = arabic
    ? { label: 'البحث في الموقع', placeholder: 'ابحث عن أداة أو لعبة أو مقال…', recent: 'آخر ما فتحته', go: 'انتقل إلى', act: 'إجراءات', none: 'لا توجد نتائج. جرّب كلمة أخرى.', count: (n) => `${n} نتيجة`, close: 'إغلاق', night: 'تبديل الوضع الليلي', copy: 'نسخ رابط الصفحة', copied: 'تم نسخ الرابط', loading: 'جارٍ التحميل…', failed: 'تعذّر تحميل البحث. أعد المحاولة.' }
    : { label: 'Search the site', placeholder: 'Search tools, games, guides and pages…', recent: 'Pick up where you left off', go: 'Go to', act: 'Actions', none: 'Nothing found. Try another word.', count: (n) => `${n} result${n === 1 ? '' : 's'}`, close: 'Close', night: 'Switch between the light and night desk', copy: 'Copy the link to this page', copied: 'Link copied', loading: 'Loading…', failed: 'Search could not load. Try again.' };
  const places = [
    ['Tools', '/tools/', 'Page'], ['Play', '/games/', 'Page'], ['Insights', '/blog/', 'Page'], ['Services', '/services/', 'Page'],
    ['Work', '/work/', 'Page'], ['About', '/about/', 'Page'], ['Contact', '/contact/', 'Page'], ['Growth Check-up', '/growth-diagnostic/', 'Tool'],
  ];
  const order = { Page: 0, Service: 1, Tool: 2, Game: 3, World: 4, Roadmap: 5, GCC: 6, Calendar: 7, 'عربي': 8, Work: 9, Legal: 10, Guide: 11 };

  const fold = (text) => String(text).toLowerCase().normalize('NFKD').replace(/[̀-ًͯ-ٰٟ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

  let entries = null;
  let loading = null;
  const load = () => loading || (loading = fetch(arabic ? "/desk/locale/ar/find.json" : "/desk/find.json", { cache: 'no-cache' }).then((response) => {
    if (!response.ok) throw new Error(response.status);
    return response.json();
  }).then((list) => {
    entries = list.map(([title, url, kind, line, extra], index) => ({ title, url, kind, line, index, name: fold(title), all: ` ${fold(`${title} ${line} ${extra} ${kind}`)} ` }));
  }).catch((error) => { loading = null; throw error; }));

  /* every word must appear; names that start with the words come first */
  const search = (query) => {
    const q = fold(query);
    if (!q) return [];
    const terms = q.split(' ');
    const found = [];
    for (const entry of entries) {
      let score = 0;
      for (const term of terms) {
        const atStart = entry.all.includes(` ${term}`);
        if (!atStart && !entry.all.includes(term)) { score = -1; break; }
        score += atStart ? 4 : 1;
        if (entry.name.startsWith(term) || entry.name.includes(` ${term}`)) score += 12;
        else if (entry.name.includes(term)) score += 6;
      }
      if (score < 0) continue;
      if (entry.name === q) score += 60;
      else if (entry.name.startsWith(q)) score += 30;
      if (entry.kind !== 'Guide') score += 10;
      found.push({ entry, score });
    }
    found.sort((a, b) => b.score - a.score || (order[a.entry.kind] ?? 9) - (order[b.entry.kind] ?? 9) || a.entry.index - b.entry.index);
    return found.slice(0, 40).map((item) => item.entry);
  };

  const recent = () => {
    try {
      return JSON.parse(localStorage.getItem('desk-recent') || '[]')
        .filter((item) => item && typeof item.u === 'string' && /^\/[^/]/.test(item.u))
        .slice(0, 5).map((item) => ({ title: item.t, url: item.u, kind: item.k, line: '' }));
    } catch (_) { return []; }
  };

  /* the dialog */
  const dialog = document.createElement('dialog');
  dialog.className = 'd-find-box';
  dialog.setAttribute('aria-label', words.label);
  dialog.innerHTML = `<div class="d-find-top"><svg class="d-i" viewBox="0 0 24 24" aria-hidden="true"><use href="#d-search"/></svg><input type="search" role="combobox" aria-expanded="true" aria-controls="d-find-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" enterkeyhint="go"><button type="button" class="d-find-esc" data-find-close><span aria-hidden="true">Esc</span><span class="d-sr">${words.close}</span></button></div><div class="d-find-list" id="d-find-list" role="listbox" aria-label="${words.label}"></div><p class="d-find-foot d-mono" aria-live="polite"></p>`;
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('.d-find-list');
  const status = dialog.querySelector('.d-find-foot');
  input.placeholder = words.placeholder;
  input.setAttribute('aria-label', words.label);

  let options = [];
  let active = -1;
  let opener = null;

  const option = (item, id) => {
    const link = document.createElement(item.action ? 'button' : 'a');
    link.className = 'd-find-opt';
    link.id = id;
    link.setAttribute('role', 'option');
    link.tabIndex = -1;
    if (item.action) { link.type = 'button'; link.dataset.action = item.action; } else link.href = item.url;
    const text = document.createElement('span');
    const title = document.createElement('b');
    title.textContent = item.title;
    if (arabic && /^[A-Za-z]/.test(item.title)) title.lang = 'en';
    text.append(title);
    if (item.line) { const line = document.createElement('small'); line.textContent = item.line; text.append(line); }
    link.append(text);
    if (item.kind) {
      const kind = document.createElement('em');
      kind.className = 'd-mono';
      kind.textContent = item.kind;
      if (/^[A-Za-z]/.test(item.kind)) kind.lang = 'en';
      link.append(kind);
    }
    return link;
  };

  const group = (heading, items, start) => {
    const box = document.createElement('div');
    box.setAttribute('role', 'group');
    const label = document.createElement('p');
    label.className = 'd-find-h d-mono';
    label.id = `d-find-g${start}`;
    label.textContent = heading;
    box.setAttribute('aria-labelledby', label.id);
    box.append(label, ...items.map((item, i) => option(item, `d-find-o${start + i}`)));
    return box;
  };

  const setActive = (index) => {
    if (options[active]) options[active].removeAttribute('aria-selected');
    active = options.length ? (index + options.length) % options.length : -1;
    const current = options[active];
    if (current) {
      current.setAttribute('aria-selected', 'true');
      input.setAttribute('aria-activedescendant', current.id);
      current.scrollIntoView({ block: 'nearest' });
    } else input.removeAttribute('aria-activedescendant');
  };

  const render = () => {
    const query = input.value.trim();
    list.replaceChildren();
    if (!query) {
      const seen = recent();
      let n = 0;
      if (seen.length) { list.append(group(words.recent, seen, n)); n += seen.length; }
      list.append(group(words.go, places.map(([title, url, kind]) => ({ title, url, kind, line: '' })), n));
      n += places.length;
      list.append(group(words.act, [{ title: words.night, kind: '', action: 'theme' }, { title: words.copy, kind: '', action: 'copy' }], n));
      status.textContent = '';
    } else if (!entries) {
      status.textContent = words.loading;
    } else {
      const results = search(query);
      results.forEach((item, i) => list.append(option(item, `d-find-o${i}`)));
      status.textContent = results.length ? words.count(results.length) : words.none;
    }
    options = [...list.querySelectorAll('.d-find-opt')];
    active = -1;
    setActive(0);
  };

  const act = (target) => {
    if (target.dataset.action === 'theme') {
      document.querySelector('[data-d-theme]')?.click();
      return close();
    }
    if (target.dataset.action === 'copy') {
      navigator.clipboard?.writeText(location.href).then(() => { status.textContent = words.copied; }, () => {});
    }
  };

  const close = () => { if (dialog.open) dialog.close(); };
  dialog.addEventListener('close', () => {
    root.classList.remove('d-finding');
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-find-close]')) return close();
    const target = event.target.closest('.d-find-opt');
    if (target?.dataset.action) act(target);
  });
  input.addEventListener('input', render);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(active + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Home' && event.ctrlKey) setActive(0);
    else if (event.key === 'End' && event.ctrlKey) setActive(options.length - 1);
    else if (event.key === 'Enter') {
      const current = options[active];
      if (!current) return;
      event.preventDefault();
      if (current.dataset.action) act(current);
      else if (event.metaKey || event.ctrlKey) window.open(current.href, '_blank', 'noopener');
      else { close(); location.href = current.href; }
    }
  });
  list.addEventListener('pointermove', (event) => {
    const target = event.target.closest('.d-find-opt');
    if (target && options.indexOf(target) !== active) setActive(options.indexOf(target));
  });
  // closing before a same-page link (such as /games/#snake on Play) lets the page react to it
  list.addEventListener('click', (event) => { if (event.target.closest('a.d-find-opt')) close(); });

  window.deskFind = {
    open(from) {
      opener = from || document.activeElement;
      if (dialog.open) return input.select();
      root.classList.add('d-finding');
      dialog.showModal();
      input.value = '';
      render();
      input.focus();
      load().then(() => { if (input.value.trim()) render(); }).catch(() => { if (input.value.trim()) status.textContent = words.failed; });
    },
  };
})();

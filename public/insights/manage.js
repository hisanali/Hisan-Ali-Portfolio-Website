(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const demo = document.body.dataset.mode === 'demo';
  const stamp = (iso) =>
    new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Muscat',
    }).format(new Date(iso)) + ' Muscat';
  async function get(path, query = {}) {
    const url = '/admin/' + path + '/?' + new URLSearchParams({ ...query, ...(demo ? { demo: '1' } : {}) });
    const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(35000) });
    if (!response.ok) {
      const message = await response.json().catch(() => ({}));
      throw Object.assign(new Error(message.error || 'Source unavailable. Try again.'), { status: response.status });
    }
    return response.json();
  }
  if (document.body.dataset.view === 'connections') {
    const cards = [...document.querySelectorAll('[data-source]')],
      versions = new Map(),
      previous = new Map();
    const labels = {
      ready: 'Connected',
      attention: 'Review delivery',
      empty: 'No data',
      partial: 'Partial coverage',
      earlier: 'Earlier data',
      unavailable: 'Unavailable',
    };
    async function check(group, ids) {
      const version = Symbol();
      for (const id of ids) {
        versions.set(id, version);
        const c = cards.find((el) => el.dataset.source === id);
        c.setAttribute('aria-busy', 'true');
        c.querySelector('.source-state').textContent = 'Checking';
        c.querySelector('[data-retry]').disabled = true;
      }
      let results;
      try {
        results = (await get('connections', { source: group })).sources;
      } catch (e) {
        results = ids.map((id) => ({
          id,
          status: 'unavailable',
          detail: e.message,
          checkedAt: new Date().toISOString(),
          expired: e.status === 401,
        }));
      }
      for (const r of results) {
        if (versions.get(r.id) !== version) continue;
        const card = cards.find((el) => el.dataset.source === r.id);
        card.dataset.status = r.status;
        card.setAttribute('aria-busy', 'false');
        if (r.expired) previous.delete(r.id);
        const last = previous.get(r.id);
        card.querySelector('.reading').textContent = r.detail;
        card.querySelector('.source-state').textContent = labels[r.status];
        card.querySelector('.coverage').textContent = r.coverage || '';
        card.querySelector('.checked').textContent =
          'Checked ' +
          stamp(r.checkedAt) +
          (r.status === 'unavailable' && last
            ? ' · Last successful check ' + stamp(last.checkedAt) + ' · ' + last.detail
            : '');
        if (r.status !== 'unavailable') previous.set(r.id, r);
        card.querySelector('[data-retry]').disabled = false;
      }
      $('manage-status').textContent = cards.some((c) => c.getAttribute('aria-busy') === 'true')
        ? 'Checking sources…'
        : 'Source checks complete.';
    }
    const all = () => {
      check('storage', ['inbox', 'mirror']);
      check('google', ['sheet', 'ga', 'search']);
    };
    $('check-all').onclick = all;
    cards.forEach(
      (c) => (c.querySelector('[data-retry]').onclick = () => check(c.dataset.source, [c.dataset.source])),
    );
    all();
    return;
  }
  let snapshot,
    matching = [],
    page = 1,
    loading = false,
    failed = false;
  const size = 20,
    dialog = $('sheet-detail'),
    search = $('sheet-search');
  const node = (tag, value) => {
    const el = document.createElement(tag);
    if (value !== undefined) el.textContent = value;
    return el;
  };
  function selection() {
    const term = search.value.trim().toLocaleLowerCase();
    matching = (snapshot?.rows || [])
      .map((cells, i) => ({ cells, no: snapshot.rowNumbers[i] }))
      .reverse()
      .filter((r) => !term || [String(r.no), ...r.cells].some((v) => String(v).toLocaleLowerCase().includes(term)));
  }
  const title = (r) => r.cells[1] || r.cells[2] || 'Response ' + r.no;
  function detail(r) {
    $('response-row').textContent = 'Sheet row ' + r.no;
    $('response-title').textContent = title(r);
    const fields = $('response-fields');
    fields.replaceChildren();
    for (let i = 0; i < Math.max(snapshot.headers.length, r.cells.length); i++) {
      const value = r.cells[i];
      if (!value) continue;
      fields.append(node('dt', snapshot.headers[i] || 'Column ' + String.fromCharCode(65 + i)));
      const dd = node('dd', value);
      dd.dir = 'auto';
      fields.append(dd);
    }
    dialog.showModal();
  }
  function render() {
    const list = $('sheet-list');
    list.replaceChildren();
    list.setAttribute('aria-busy', String(loading));
    const pages = Math.max(1, Math.ceil(matching.length / size));
    page = Math.min(page, pages);
    $('sheet-count').textContent = snapshot
      ? matching.length.toLocaleString('en-GB') +
        ' matching of ' +
        snapshot.rows.length.toLocaleString('en-GB') +
        ' retrieved responses'
      : loading
        ? 'Loading responses…'
        : 'Response count unavailable';
    $('sheet-export').disabled = loading || failed || !matching.length;
    $('sheet-export').textContent =
      'Export ' +
      (snapshot
        ? matching.length.toLocaleString('en-GB') + ' matching ' + (matching.length === 1 ? 'row' : 'rows')
        : 'matching rows');
    $('sheet-refresh').disabled = loading;
    for (const r of matching.slice((page - 1) * size, page * size)) {
      const btn = node('button');
      btn.type = 'button';
      btn.className = 'archive-row';
      btn.dataset.sheetRow = String(r.no);
      const num = node('span', '#' + r.no);
      num.className = 'sheet-number';
      const body = node('span');
      body.className = 'archive-row-body';
      const name = node('strong', title(r)),
        brief = node('small', r.cells[5] || String(r.cells[7] || '').split('\n')[0] || r.cells[4] || '');
      name.dir = 'auto';
      brief.dir = 'auto';
      body.append(name, brief);
      const chevron = node('span');
      chevron.dataset.uiArrow = 'chevron-right';
      chevron.setAttribute('aria-hidden', 'true');
      btn.append(num, body, node('time', r.cells[0] || ''), chevron);
      btn.onclick = () => detail(r);
      list.append(btn);
    }
    if (!list.childElementCount)
      list.append(
        node(
          'p',
          loading
            ? 'Reading the sheet…'
            : !snapshot
              ? 'Refresh to try again.'
              : search.value.trim()
                ? 'No matching responses.'
                : 'The retrieved range contains no responses.',
        ),
      );
    $('sheet-pager').hidden = pages === 1;
    $('sheet-page').textContent = 'Page ' + page + ' of ' + pages;
    $('sheet-prev').disabled = page <= 1;
    $('sheet-next').disabled = page >= pages;
    $('sheet-fresh').textContent = snapshot ? 'Retrieved ' + stamp(snapshot.generatedAt) : '';
  }
  async function load() {
    if (loading) return;
    loading = true;
    failed = false;
    $('sheet-warning').hidden = true;
    render();
    try {
      const result = await get('sheet');
      snapshot = result;
      selection();
      if ($('sheet-reconnect')) $('sheet-reconnect').hidden = true;
    } catch (e) {
      failed = true;
      if (e.status === 401) {
        snapshot = null;
        matching = [];
        if (dialog.open) dialog.close();
        $('response-fields').replaceChildren();
        $('response-title').textContent = '';
      }
      $('sheet-warning').textContent = (snapshot ? 'Showing the last retrieved rows. ' : '') + e.message;
      $('sheet-warning').hidden = false;
      if ($('sheet-reconnect')) $('sheet-reconnect').hidden = false;
    } finally {
      loading = false;
      render();
    }
  }
  $('close-response').onclick = () => dialog.close();
  search.oninput = () => {
    selection();
    page = 1;
    render();
  };
  $('sheet-prev').onclick = () => {
    page--;
    render();
    $('sheet-list').querySelector('button')?.focus();
  };
  $('sheet-next').onclick = () => {
    page++;
    render();
    $('sheet-list').querySelector('button')?.focus();
  };
  $('sheet-refresh').onclick = load;
  $('sheet-export').onclick = () => {
    if (failed || loading || !matching.length) return;
    const n = Math.max(snapshot.headers.length, ...matching.map((r) => r.cells.length));
    const headers = Array.from(
      { length: n },
      (_, i) => snapshot.headers[i] || 'Column ' + String.fromCharCode(65 + i),
    );
    window.portfolioWorkspace.downloadCsv('portfolio-response-sheet.csv', [
      ['Sheet row', ...headers],
      ...matching.map((r) => [r.no, ...headers.map((_, i) => r.cells[i] || '')]),
    ]);
  };
  load();
})();

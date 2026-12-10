(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const { icon } = window.portfolioWorkspace;
  const demo = document.body.dataset.mode === 'demo';
  const escape = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const number = (n) => (typeof n === 'number' ? n.toLocaleString('en-GB') : '—');
  const shortDate = (d) =>
    new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Muscat',
    }).format(new Date(d + 'T12:00:00Z'));
  const sectionArt = {
    services: '/desk/img/device-craftory-480.webp',
    work: '/desk/img/thumb-staff-app.webp',
    templates: '/desk/img/device-tpl-kinetic-press-480.webp',
    insights: '/blog-cards/ai-search-clicks-leads-oman.webp',
    guides: '/blog-cards/blog-gcc-digital-marketing-playbook.webp',
    tools: '/desk/img/device-packaging-480.webp',
    play: '/games/thumbs/afterdark-wide.webp',
    other: '/desk/img/portrait-hero.webp',
  };
  const sectionIcons = {
    services: 'service',
    work: 'work',
    templates: 'pages',
    insights: 'insight',
    guides: 'region',
    tools: 'diagnostic',
    play: 'play',
    other: 'other',
  };
  let data,
    libraryRequest = 0,
    metricRequest = 0;
  const metricCache = new Map();
  const params = () => new URLSearchParams(location.search);
  const countFor = (path) => (data.counts === null ? null : data.counts[path] || 0);
  const plural = (n, one, many = one + 's') => number(n) + ' ' + (n === 1 ? one : many);
  function url(values = {}, inbox = false) {
    const p = params();
    const query = new URLSearchParams({
      ...(!inbox ? { view: 'content' } : {}),
      ...(demo ? { demo: '1' } : {}),
      days: String(data?.period.days || p.get('days') || 28),
    });
    const through = data?.period.end || p.get('through');
    if (through) query.set('through', through);
    for (const [key, value] of Object.entries(values))
      if (value != null && value !== '') query.set(key, String(value));
    return '/admin/?' + query;
  }
  const link = (values, text, cls = '') =>
    '<a data-route class="' + cls + '" href="' + escape(url(values)) + '">' + text + '</a>';
  function artwork(src, section) {
    const fallback = icon(sectionIcons[section] || 'pages');
    return src ? '<img alt="" loading="lazy" src="' + escape(src) + '">' + fallback : fallback;
  }
  document.addEventListener(
    'error',
    (event) => {
      if (event.target.matches?.('#library img')) event.target.remove();
    },
    true,
  );
  async function fetchData(path, query) {
    const response = await fetch(
      '/admin/' + path + '/?' + new URLSearchParams({ ...query, ...(demo ? { demo: '1' } : {}) }),
      { cache: 'no-store', signal: AbortSignal.timeout(18000) },
    );
    if (!response.ok)
      throw new Error(
        response.status === 401 ? 'Sign in again to load your private workspace.' : 'The report could not be loaded.',
      );
    return response.json();
  }
  function demoCounts(result) {
    try {
      const saved = JSON.parse(sessionStorage.getItem('portfolio-enquiries-demo-v3'));
      const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Muscat' }).format(new Date());
      if (saved?.day !== today || !Array.isArray(saved.rows)) return;
      const counts = {};
      for (const row of saved.rows) {
        const path = row.details.source_path || row.details.source_page;
        const bucket = result.aliases[path] || 'unassigned';
        if (
          window.portfolioWorkspace.matchesDemoScope(
            { ...row, content_bucket: bucket },
            { source: bucket, through: result.period.end, days: result.period.days },
          )
        )
          counts[bucket] = (counts[bucket] || 0) + 1;
      }
      result.counts = counts;
    } catch {}
  }
  async function load() {
    const request = ++libraryRequest;
    metricRequest++;
    metricCache.clear();
    data = null;
    const p = params();
    $('content-period').value = p.get('days') || '28';
    $('library').innerHTML = '<p class="empty">Loading content…</p>';
    $('summary').replaceChildren();
    $('browse-tools').hidden = true;
    $('coverage').hidden = true;
    $('library').setAttribute('aria-busy', 'true');
    try {
      const query = { days: p.get('days') || '28' };
      if (p.has('through')) query.through = p.get('through');
      const result = await fetchData('content', query);
      if (request !== libraryRequest) return;
      if (demo) demoCounts(result);
      data = result;
      render();
    } catch (error) {
      if (request !== libraryRequest) return;
      $('library').innerHTML =
        '<p class="empty">' + escape(error.message) + ' <button class="text-btn" data-retry>Retry</button></p>';
    } finally {
      if (request === libraryRequest) $('library').setAttribute('aria-busy', 'false');
    }
  }
  function syncView() {
    const p = params();
    if (
      !data ||
      String(data.period.days) !== (p.get('days') || '28') ||
      (p.has('through') && p.get('through') !== data.period.end)
    ) {
      load();
    } else {
      render();
    }
  }
  function visit(address, replace = false) {
    history[replace ? 'replaceState' : 'pushState']({}, '', address);
    syncView();
    if (!replace) {
      window.scrollTo(0, 0);
      $('library-title').focus({ preventScroll: true });
    }
  }
  function sections() {
    const total = data.counts && Object.values(data.counts).reduce((n, v) => n + v, 0);
    const unknown = countFor('unassigned');
    $('summary').innerHTML =
      '<div class="receipt-strip"><div><b>' +
      number(total) +
      '</b><span>Eligible enquiries</span></div><div><b>' +
      number(total === null ? null : total - unknown) +
      '</b><span>Attributed to content</span></div>' +
      link({ item: 'unassigned' }, '<b>' + number(unknown) + '</b><span>Unassigned <i data-ui-arrow="out" aria-hidden="true"></i></span>') +
      '</div>';
    return (
      '<h2 class="sr">Content sections</h2><div class="catalog-grid">' +
      Object.entries(data.sections)
        .map(([id, title]) => {
          const items = data.items.filter((i) => i.section === id),
            count = data.counts && items.reduce((n, i) => n + countFor(i.path), 0);
          return link(
            { section: id },
            '<span class="section-art">' +
              artwork(sectionArt[id], id) +
              '</span><span class="section-copy"><strong>' +
              escape(title) +
              '<em data-ui-arrow="out" aria-hidden="true"></em></strong><small>' +
              plural(items.length, 'item') +
              ' · ' +
              plural(count, 'enquiry', 'enquiries') +
              '</small></span>',
            'section-card',
          );
        })
        .join('') +
      '</div><p class="metric-note">Enquiry counts exclude spam and marked tests.</p>'
    );
  }
  function list(section, q) {
    const needle = q.trim().toLowerCase();
    const items = data.items.filter(
      (i) =>
        (!section || i.section === section) &&
        [i.title, i.path, i.kind, data.sections[i.section]].some((v) => v.toLowerCase().includes(needle)),
    );
    items.sort((a, b) => (countFor(b.path) || 0) - (countFor(a.path) || 0) || a.title.localeCompare(b.title));
    const pages = Math.max(1, Math.ceil(items.length / 18)),
      page = Math.min(pages, Math.max(1, Math.floor(Number(params().get('page'))) || 1));
    const rows = items
      .slice((page - 1) * 18, page * 18)
      .map((i) =>
        link(
          { section: i.section, item: i.path, q, page },
          '<span class="row-art">' +
            artwork(i.image, i.section) +
            '</span><span><strong dir="auto">' +
            escape(i.title) +
            '</strong><small>' +
            escape(i.path) +
            '</small></span><span class="row-total">' +
            plural(countFor(i.path), 'brief') +
            ' <i data-ui-arrow="chevron-right" aria-hidden="true"></i></span>',
          'library-row',
        ),
      )
      .join('');
    return (
      '<div class="result-heading"><h2>' +
      (q ? 'Search results' : 'Items') +
      '</h2><small>' +
      plural(items.length, 'item') +
      '</small></div>' +
      (rows
        ? '<div class="library-list">' + rows + '</div>'
        : '<p class="empty">No content matches this search.</p>') +
      (pages > 1
        ? '<nav class="library-pager" aria-label="Catalogue pages">' +
          (page > 1 ? link({ section, q, page: page - 1 }, '<i data-ui-arrow="left" aria-hidden="true"></i> Previous') : '') +
          '<span>' +
          page +
          ' / ' +
          pages +
          '</span>' +
          (page < pages ? link({ section, q, page: page + 1 }, 'Next <i data-ui-arrow="right" aria-hidden="true"></i>') : '') +
          '</nav>'
        : '')
    );
  }
  function detail(item) {
    const path = item?.path || 'unassigned',
      count = countFor(path);
    const related =
      '<a class="primary" href="' + escape(url({ source: path }, true)) + '">Open matching enquiries <i data-ui-arrow="right" aria-hidden="true"></i></a>';
    return (
      '<div class="item-summary"><div class="item-briefs"><h2>' +
      (item ? 'Attributed enquiries' : 'Unassigned enquiries') +
      '</h2><strong>' +
      number(count) +
      '</strong>' +
      related +
      '</div>' +
      (item
        ? '<div class="item-image">' +
          artwork(item.image, item.section) +
          '<a href="' +
          escape(item.path) +
          '" target="_blank" rel="noopener">Open public page <i data-ui-arrow="out" aria-hidden="true"></i></a></div>'
        : '') +
      '</div>' +
      (item
        ? '<p class="library-meta">' +
          escape(item.path) +
          '</p><section class="metric-section" aria-labelledby="metrics-title"><h2 id="metrics-title">Page performance</h2><div id="item-metrics" aria-live="polite">Loading page metrics…</div></section>'
        : '<p class="metric-note">These receipts have no matching catalogue item. The original referring page, when supplied, is available in each brief.</p>')
    );
  }
  const metrics = [
    ['views', 'Page views', 'GA4 · views on this page'],
    ['entries', 'Entry sessions', 'GA4 · sessions starting here'],
    ['contacts', 'Contact clicks', 'GA4 · WhatsApp, email or phone'],
    ['search', 'Search clicks', 'Google Search · clicks landing here'],
  ];
  async function showMetrics(item) {
    const req = ++metricRequest,
      key = data.period.start + data.period.end + item.path;
    let result = metricCache.get(key);
    try {
      if (!result) {
        result = await fetchData('content-metrics', {
          item: item.path,
          days: data.period.days,
          through: data.period.end,
        });
        if (req !== metricRequest) return;
        metricCache.set(key, result);
      }
      if (req !== metricRequest) return;
      const labels = {
        partial: 'Partial coverage',
        unavailable: 'Unavailable',
        unreported: 'No reported row',
        shared: 'Shared page',
      };
      const html = metrics
        .map(([key, title, help]) => {
          const m = result.metrics[key];
          return (
            '<div class="metric-cell"><h3>' +
            title +
            '</h3><strong>' +
            number(m.value) +
            '</strong><small>' +
            help +
            '</small>' +
            (m.status !== 'reported' ? '<small><b>' + labels[m.status] + '</b></small>' : '') +
            '</div>'
          );
        })
        .join('');
      $('item-metrics').innerHTML =
        '<div class="metric-grid">' +
        html +
        '</div>' +
        (!result.paths.length
          ? '<p class="metric-note">This item shares a page. Page-level traffic cannot be separated for this section.</p>'
          : '<p class="metric-note">GA4 through ' +
            shortDate(result.gaEnd) +
            ' · Google Search through ' +
            shortDate(result.searchEnd) +
            '.</p>' +
            (result.paths.length > 1 ? '<p class="metric-note">Includes the item page and its demo.</p>' : '') +
            '<p class="metric-note">Earlier contact-click totals may include shares.</p>') +
        (Object.values(result.metrics).some((m) => m.status === 'unavailable')
          ? '<button class="text-btn" data-retry-metrics>Retry metrics</button>'
          : '');
    } catch {
      if (req === metricRequest)
        $('item-metrics').innerHTML =
          '<p class="metric-note">Page metrics are unavailable. <button class="text-btn" data-retry-metrics>Retry metrics</button></p>';
    }
  }
  function render() {
    metricRequest++;
    const p = params(),
      q = p.get('q') || '',
      path = p.get('item'),
      item = data.items.find((i) => i.path === path);
    const section = item?.section || (Object.hasOwn(data.sections, p.get('section')) ? p.get('section') : '');
    const unknown = path === 'unassigned',
      invalid = !!path && !item && !unknown;
    const title =
      item?.title || (unknown ? 'Unassigned' : invalid ? 'Item unavailable' : data.sections[section] || 'Content');
    $('library-title').textContent = title;
    $('library-title').dir = 'auto';
    document.title = title + ' · Portfolio admin';
    $('trail').innerHTML =
      section || path
        ? link({}, 'Content') +
          (item ? ' / ' + link({ section, q, page: p.get('page') }, escape(data.sections[section])) : '')
        : '';
    $('period-label').textContent =
      shortDate(data.period.start) + ' – ' + shortDate(data.period.end) + ' · Muscat receipt dates';
    $('content-period').value = String(data.period.days);
    $('coverage').hidden = data.counts !== null;
    $('coverage').textContent = 'Enquiry counts are unavailable. Refresh to retry.';
    $('summary').replaceChildren();
    $('browse-tools').hidden = !!path;
    $('content-search').value = q;
    $('library').innerHTML = invalid
      ? '<p class="empty">This item is no longer in the catalogue. ' + link({}, 'Browse content') + '</p>'
      : item || unknown
        ? detail(item)
        : section || q
          ? list(section, q)
          : sections();
    if (item) showMetrics(item);
    $('announcement').textContent = title;
  }
  document.addEventListener('click', (e) => {
    const route = e.target.closest('a[data-route]');
    if (route && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      visit(route.href);
      return;
    }
    if (e.target.closest('[data-retry]')) load();
    if (e.target.closest('[data-retry-metrics]')) {
      metricCache.clear();
      render();
    }
  });
  $('content-period').onchange = () => {
    const p = params();
    p.set('view', 'content');
    p.set('days', $('content-period').value);
    p.delete('page');
    visit('/admin/?' + p);
  };
  $('content-search').oninput = () =>
    visit(url({ section: params().get('section'), q: $('content-search').value }), true);
  $('reload-content').onclick = load;
  window.addEventListener('popstate', syncView);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) load();
  });
  load();
})();

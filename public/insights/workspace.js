(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const icons = {
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 6.5v5.8l3.5 2"/>',
    overview: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="14" y="3" width="7" height="12" rx="1.5"/><rect x="3" y="14" width="8" height="7" rx="1.5"/><path d="M14 19h7"/>',
    WhatsApp: '<path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.6L3 20.5l1.3-4.4A8.5 8.5 0 1 1 20 11.5Z"/><path d="M8 8.3c.2 3.7 3.4 6.6 6.7 7l1.1-1.6-2.4-1.3-.9 1a8 8 0 0 1-3-3l.8-1.1L9.2 7Z"/>',
    Instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8" fill="currentColor"/>',
    Call: '<path d="M5 4h4l2 5-2.4 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    Referral: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0m0-10h6m-3-3 3 3-3 3"/>',
    inbox: '<path d="m3 13 3-7h12l3 7v6H3zM3 13h5l2 3h4l2-3h5"/>',
    desk: '<path d="M3.5 6h17v12h-17zM3.5 10h17"/>',
    followup: '<path d="M5 4h14v16H5zM9 9h6M9 13h4"/><path d="m14 16 1.5 1.5L19 14"/>',
    pages: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-7 0v11"/>',
    chart: '<path d="M4 4v15h16M8 15v-4m5 4V7m5 8v-6"/>',
    link: '<path d="m10 7 2-2a4 4 0 0 1 6 6l-3 3M14 17l-2 2a4 4 0 0 1-6-6l3-3m0 6 6-6"/>',
    sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 9v12"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    settings: '<path d="M4 6h4m4 0h8M4 12h10m4 0h2M4 18h2m4 0h10"/><circle cx="10" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
    theme: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10Z"/>',
    logout: '<path d="M9 4H4v16h5m0-8h12m-4-4 4 4-4 4"/>',
    refresh: '<path d="M20 10a8 8 0 1 0-2 8M20 4v6h-6"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
    back: '<path d="m13 5-7 7 7 7M6 12h14"/>',
    play: '<path d="M8 8h8c2 0 3 1 4 5l1 4c.5 2-2 3-3.5 1L15 15H9l-2.5 3c-1.5 2-4 1-3.5-1l1-4c1-4 2-5 4-5Z"/><path d="M6.5 11.5h4m-2-2v4m6.7-1.5h.1m2-2h.1"/>',
    service: '<path d="m4 17 5-6 4 3 7-9m-6 0h6v6"/>',
    mobile: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10 18.5h4"/>',
    tablet: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M10 18h4"/>',
    desktop: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-4 0h8"/>',
    diagnostic: '<path d="M2 12h5l3-7 4 14 3-7h5"/>',
    region: '<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="4" ry="8"/><path d="M4 12h16"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3"/>',
    insight: '<path d="M4 5h6l2 2 2-2h6v13h-6l-2 2-2-2H4zM12 7v13"/>',
    other: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  };
  // Solid navigation pictograms (the Desk's icon style); every other icon stays a line drawing.
  const solid = {
    clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 4h3v5.4l3.6 2.1-1.5 2.6-5.1-3z',
    desk: 'M2 3h20v5H2zM2 10h20v5H2zM2 17h20v4H2z',
    followup: 'M3 4h18v17H3zM5 9h14v10H5zM7 1h3v3H7zM14 1h3v3h-3zM8 13.5l1.5-1.5 2 2 4-4 1.5 1.5-5.5 5.5z',
    pages: 'M3 3h18v18H3zM5 9h14v10H5zM7 11h10v2H7zm0 4h6v2H7z',
    chart: 'M3 13h5v8H3zM10 3h4v18h-4zM16 8h5v13h-5z',
    settings: 'M3 5h4v2H3zM7 3h4v6H7zM11 5h10v2H11zM3 11h11v2H3zM14 9h4v6h-4zM18 11h3v2h-3zM3 17h2v2H3zM5 15h4v6H5zM9 17h12v2H9z',
    sheet: 'M3 3h18v18H3zM5 9h4v4H5zM11 9h8v4h-8zM5 15h4v4H5zM11 15h8v4h-8z',
    menu: 'M3 5h18v2.5H3zM3 11h18v2.5H3zM3 17h18v2.5H3z',
  };
  const icon = (name) =>
    Object.hasOwn(solid, name)
      ? '<svg aria-hidden="true" class="icon solid" viewBox="0 0 24 24"><path fill-rule="evenodd" d="' + solid[name] + '"/></svg>'
      : '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24">' + (Object.hasOwn(icons, name) ? icons[name] : icons.inbox) + '</svg>';
  document.querySelectorAll('[data-icon]').forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
  function closeMenu() {
    $('sidebar').classList.remove('open');
    $('menu').setAttribute('aria-expanded', 'false');
  }
  $('menu').onclick = () => {
    const v = $('sidebar').classList.toggle('open');
    $('menu').setAttribute('aria-expanded', String(v));
    if (v) $('sidebar').querySelector('nav a').focus();
  };
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#menu,#sidebar')) closeMenu();
  });
  const reportsJump = document.querySelector('#sidebar a[href="#investigate"]');
  reportsJump?.addEventListener('click', () => {
    closeMenu();
    $('investigate').focus();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.querySelector('dialog[open]') && $('sidebar').classList.contains('open')) {
      closeMenu();
      $('menu').focus();
      e.stopImmediatePropagation();
    }
  });
  const muscatDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Muscat' });
  function recordedOutcome(row, start, end) {
    // The workflow prepends events, including changes made at the same timestamp.
    return (row.history || [])
      .filter((event) => event.recorded_at && event.changes.status_to)
      .filter((event) => {
        const day = muscatDay.format(new Date(event.recorded_at));
        return day >= start && day <= end;
      })
      .sort((a, b) => Date.parse(b.recorded_at) - Date.parse(a.recorded_at))[0]?.changes.status_to;
  }
  function matchesDemoScope(row, scope) {
    const day = muscatDay.format(new Date(row.created_at));
    const start = new Date(scope.through + 'T12:00:00Z');
    start.setUTCDate(start.getUTCDate() + 1 - Number(scope.days));
    if (scope.report && scope.report !== 'receipts')
      return (
        row.status !== 'spam' &&
        recordedOutcome(row, start.toISOString().slice(0, 10), scope.through) === scope.report
      );
    return (
      row.status !== 'spam' &&
      day >= start.toISOString().slice(0, 10) &&
      day <= scope.through &&
      (scope.report === 'receipts' ||
        (row.content_bucket || row.details.source_path || row.details.source_page || 'unassigned') === scope.source)
    );
  }
  function downloadCsv(filename, lines) {
    function cell(value) {
      let text = String(value ?? '');
      if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
      return '"' + text.replaceAll('"', '""') + '"';
    }
    const csv = '\ufeff' + lines.map(line => line.map(cell).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function quoteValue(row) {
    return new Intl.NumberFormat('en-GB', {style:'currency', currency:row.quote_currency, currencyDisplay:'code'}).format(row.quote_amount);
  }
  function calendarDate(value) {
    return new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'}).format(new Date(value + 'T12:00:00Z'));
  }
  function sortQuotes(a, b) {
    return a.quote_sent_on.localeCompare(b.quote_sent_on) || a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id);
  }
  window.portfolioWorkspace = { quoteValue, calendarDate, quoteDate:calendarDate, sortQuotes, icon, closeMenu, matchesDemoScope, recordedOutcome, downloadCsv };
})();

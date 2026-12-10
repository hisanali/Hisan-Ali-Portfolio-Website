(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const demo = document.body.dataset.mode === 'demo';
  const dayFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Muscat' });
  const shortDate = (day, year = false) =>
    new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      ...(year ? { year: 'numeric' } : {}),
      timeZone: 'UTC',
    }).format(new Date(day + 'T12:00:00Z'));
  const count = new Intl.NumberFormat('en-GB');
  function duration(seconds) {
    if (seconds == null) return '—';
    if (seconds < 60) return '<1 min';
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return minutes + ' min';
    if (minutes < 1440) return Math.floor(minutes / 60) + 'h' + (minutes % 60 ? ' ' + (minutes % 60) + 'm' : '');
    return (
      Math.floor(minutes / 1440) +
      'd' +
      (Math.floor((minutes % 1440) / 60) ? ' ' + Math.floor((minutes % 1440) / 60) + 'h' : '')
    );
  }
  function sampleSummary({ rows, period, today }) {
    try {
      const saved = JSON.parse(sessionStorage.getItem('portfolio-enquiries-demo-v3'));
      if (saved?.day === today && Array.isArray(saved.rows)) rows = saved.rows;
    } catch {}
    const summary = {
        unanswered: 0,
        due: 0,
        won: 0,
        lost: 0,
        submitted: 0,
        replied: 0,
        medianSeconds: null,
        daily: {},
      },
      replyTimes = [];
    for (const row of rows) {
      if (row.status === 'spam') continue;
      if (['new', 'read'].includes(row.status) && !row.first_replied_at) summary.unanswered++;
      if (['new', 'read', 'contacted', 'qualified'].includes(row.status) && row.due_on && row.due_on <= today)
        summary.due++;
      const outcome = window.portfolioWorkspace.recordedOutcome(row, period.start, period.end);
      if (outcome === 'won' || outcome === 'lost') summary[outcome]++;
      const received = Date.parse(row.created_at),
        day = dayFormat.format(received);
      if (day < period.start || day > period.end) continue;
      summary.submitted++;
      summary.daily[day] = (summary.daily[day] || 0) + 1;
      const logged = (row.history || []).map((ev) => Date.parse(ev.changes.sent_at)).filter((t) => t >= received);
      if (logged.length) replyTimes.push((Math.min(...logged) - received) / 1000);
    }
    replyTimes.sort((a, b) => a - b);
    const n = replyTimes.length;
    summary.replied = n;
    if (n) summary.medianSeconds = (replyTimes[Math.floor((n - 1) / 2)] + replyTimes[Math.floor(n / 2)]) / 2;
    return summary;
  }
  function drawVolume(period, daily) {
    const steps = period.days > 31 ? 7 : 1,
      bins = [];
    for (let i = 0; i < period.days; i++) {
      const d = new Date(period.start + 'T12:00:00Z');
      d.setUTCDate(d.getUTCDate() + i);
      const date = d.toISOString().slice(0, 10);
      if (i % steps === 0) bins.push({ start: date, end: date, n: 0 });
      const bin = bins[bins.length - 1];
      bin.end = date;
      bin.n += daily[date] || 0;
    }
    const peak = Math.max(1, ...bins.map((b) => b.n));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 ' + bins.length * 10 + ' 48');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const details = document.createElement('details'),
      title = document.createElement('summary');
    title.textContent = steps === 1 ? 'Daily totals' : 'Weekly totals';
    details.append(title);
    const list = document.createElement('ul');
    bins.forEach((bin, i) => {
      const h = bin.n ? Math.max(2, (bin.n / peak) * 46) : 1;
      const rect = document.createElementNS(svg.namespaceURI, 'rect');
      for (const [k, v] of Object.entries({
        x: i * 10 + 1,
        y: 48 - h,
        width: 8,
        height: h,
        rx: 0.8,
        class: bin.n ? 'has-briefs' : 'no-briefs',
      }))
        rect.setAttribute(k, String(v));
      const label =
        shortDate(bin.start) +
        (bin.start !== bin.end ? ' – ' + shortDate(bin.end) : '') +
        ' · ' +
        count.format(bin.n);
      const tip = document.createElementNS(svg.namespaceURI, 'title');
      tip.textContent = label;
      rect.append(tip);
      svg.append(rect);
      const li = document.createElement('li');
      li.textContent = label;
      list.append(li);
    });
    details.append(list);
    $('volume-plot').replaceChildren(svg, details);
  }
  function setLinks(period) {
    for (const link of document.querySelectorAll('[data-receipts]')) {
      link.href =
        '/admin/?' +
        new URLSearchParams({
          report: link.dataset.receipts,
          days: String(period.days),
          through: period.end,
          ...(demo ? { demo: '1' } : {}),
        });
    }
  }
  function setReportLinks(days, through) {
    for (const link of document.querySelectorAll('[data-investigate]')) {
      const u = new URL(link.href);
      u.searchParams.set('days', days);
      if (through) u.searchParams.set('through', through);
      else u.searchParams.delete('through');
      link.href = u;
    }
  }
  const sources = [
    { id: 'ga', current: 'summary', previous: 'previous', keys: ['sessions', 'screenPageViews'] },
    { id: 'search', current: 'searchSummary', previous: 'searchPrevious', keys: ['clicks', 'impressions'] },
  ];
  function reading(dataset, key) {
    if (dataset?.status !== 'ok') return null;
    if (dataset.rows.length === 0) return 0;
    const value = dataset.rows[0][key];
    return Number.isFinite(value) && value >= 0 ? value : null;
  }
  function change(value, previous) {
    if (value === null || previous === null) return '';
    if (previous === 0) return value > 0 ? 'Previously 0' : 'No change';
    const diff = (value - previous) / previous;
    if (!diff) return 'No change';
    return diff.toLocaleString('en-GB', {style: 'percent', maximumFractionDigits: 1, signDisplay: 'always'});
  }
  async function loadWebsite(days, controller) {
    const query = new URLSearchParams({scope: 'overview', days, ...(demo ? {demo: '1'} : {})});
    $('comparison-label').textContent = 'vs previous ' + days + ' days';
    for (const source of sources) {
      $(source.id + '-period').textContent = 'Loading…';
      for (const key of source.keys) {
        document.querySelector('[data-google="' + key + '"]').textContent = '—';
        document.querySelector('[data-change="' + key + '"]').textContent = '';
      }
    }
    try {
      const response = await fetch('/admin/data/?' + query, {
        cache: 'no-store', signal: AbortSignal.any([controller.signal, AbortSignal.timeout(22000)]),
      });
      if (!response.ok) throw new Error(response.status === 401 ? 'Sign in again to see Google data.' : 'Data unavailable. Refresh to retry.');
      const {datasets, periods} = await response.json();
      if (controller.signal.aborted) return;
      for (const source of sources) {
        const current = datasets[source.current];
        const range = periods[source.id];
        const periodLabel = $(source.id + '-period');
        if (current?.status !== 'ok') {
          periodLabel.textContent = 'Data unavailable. Refresh to retry.';
          continue;
        }
        for (const key of source.keys) {
          const value = reading(current, key);
          document.querySelector('[data-google="' + key + '"]').textContent = value === null ? '—' : count.format(value);
          document.querySelector('[data-change="' + key + '"]').textContent = change(value, reading(datasets[source.previous], key));
        }
        periodLabel.textContent = shortDate(range.startDate) + ' – ' + shortDate(range.endDate, true) + (current.thresholded ? ' · Limited data' : '');
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      for (const source of sources) $(source.id + '-period').textContent = error.message.startsWith('Sign in') ? error.message : 'Data unavailable. Refresh to retry.';
    }
  }
  let liveRequest;
  async function loadLive() {
    if (document.hidden || liveRequest) return;
    liveRequest = true;
    try {
      const query = new URLSearchParams({scope: 'overview', ...(demo ? {demo: '1'} : {})});
      const response = await fetch('/admin/realtime/?' + query, {cache: 'no-store', signal: AbortSignal.timeout(20000)});
      if (!response.ok) throw new Error();
      const {datasets} = await response.json();
      const visitors = reading(datasets.realtime, 'activeUsers');
      if (visitors === null) throw new Error();
      $('live-users').textContent = count.format(visitors);
      $('live-note').textContent = 'GA4 · last 30 minutes';
    } catch {
      $('live-users').textContent = '—';
      $('live-note').textContent = 'Live data unavailable';
    } finally {
      liveRequest = false;
    }
  }
  let active;
  async function load() {
    active?.abort();
    const controller = new AbortController();
    active = controller;
    const params = new URLSearchParams(location.search);
    const days = ['7', '28', '90'].includes(params.get('days')) ? params.get('days') : '28';
    setReportLinks(days, params.get('through'));
    loadWebsite(days, controller);
    loadLive();
    $('report-days').value = days;
    $('report-error').hidden = true;
    $('report-status').textContent = 'Loading reports…';
    for (const el of document.querySelectorAll('[data-metric]')) el.textContent = '—';
    for (const el of document.querySelectorAll('[data-receipts]')) el.removeAttribute('href');
    $('period-label').textContent = '';
    $('reply-coverage').textContent = 'Loading reply history…';
    $('volume-plot').replaceChildren();
    $('plot-start').textContent = '';
    $('plot-end').textContent = '';
    const query = new URLSearchParams({
      days,
      ...(params.has('through') ? { through: params.get('through') } : {}),
      ...(demo ? { demo: '1' } : {}),
    });
    try {
      const response = await fetch('/admin/overview/?' + query, {
        cache: 'no-store',
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(18000)]),
      });
      if (!response.ok)
        throw new Error(
          response.status === 401
            ? 'Sign in again to see private enquiry totals.'
            : response.status === 400
              ? 'Choose a valid report period.'
              : 'Enquiry totals are unavailable. Refresh to retry.',
        );
      const data = await response.json();
      if (controller !== active) return;
      const { period } = data,
        summary = demo ? sampleSummary(data) : data.summary;
      for (const el of document.querySelectorAll('[data-metric]')) {
        const key = el.dataset.metric;
        el.textContent = key === 'median' ? duration(summary.medianSeconds) : count.format(summary[key]);
      }
      $('period-label').textContent =
        shortDate(period.start, period.start.slice(0, 4) !== period.end.slice(0, 4)) + ' – ' + shortDate(period.end, true) + ' · Muscat';
      $('reply-coverage').textContent =
        count.format(summary.replied) + ' of ' + count.format(summary.submitted) + ' briefs have a logged reply.';
      $('plot-start').textContent = shortDate(period.start);
      $('plot-end').textContent = shortDate(period.end);
      setLinks(period);
      drawVolume(period, summary.daily);
      $('report-status').textContent = 'Enquiry totals updated.';
    } catch (err) {
      if (controller !== active) return;
      $('report-error').textContent =
        err.name === 'TimeoutError' ? 'Enquiry totals timed out. Refresh to retry.' : err.message;
      $('report-error').hidden = false;
      $('reply-coverage').textContent = 'Reply history unavailable.';
      $('report-status').textContent = '';
    }
  }
  $('report-days').onchange = () => {
    const u = new URL(location.href);
    u.searchParams.set('days', $('report-days').value);
    history.pushState({}, '', u);
    load();
  };
  $('refresh-overview').onclick = load;
  window.addEventListener('popstate', load);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) load();
  });
  setInterval(loadLive, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loadLive(); });
  load();
})();

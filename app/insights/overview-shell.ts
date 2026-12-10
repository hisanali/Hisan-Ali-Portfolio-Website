import { reportGroups, reportHref } from './report-directory';
import { workspaceStart } from './workspace-shell';

export function overviewShell(mode: 'demo' | 'live') {
  const demo = mode === 'demo',
    suffix = demo ? '&amp;demo=1' : '';
  const groups = reportGroups
    .map(
      (group) =>
        `<section class="report-group"><h3><i data-icon="${group.icon}"></i>${group.title}</h3>${group.items.map(([id, name]) => `<a data-investigate href="${reportHref(id, demo)}">${name}<span data-ui-arrow="out" aria-hidden="true"></span></a>`).join('')}</section>`,
    )
    .join('');
  const metric = (key: string, label: string, report: string) =>
    `<a class="signal-metric" data-investigate href="${reportHref(report, demo)}"><span>${label} <i data-ui-arrow="chevron-right" aria-hidden="true"></i></span><strong data-google="${key}">—</strong><small data-change="${key}"></small></a>`;
  return (
    workspaceStart(mode, 'overview') +
    `
<div class="reports-head"><h1>Overview</h1><div class="overview-controls"><label><span class="sr">Reporting period</span><select id="report-days"><option value="7">Last 7 days</option><option value="28" selected>Last 28 days</option><option value="90">Last 90 days</option></select></label><button class="secondary" id="refresh-overview" aria-label="Refresh overview"><i data-icon="refresh"></i><span>Refresh</span></button></div></div>
<section aria-labelledby="work-title"><div class="report-subhead"><h2 id="work-title">Right now</h2><a class="section-link" href="/admin/?view=enquiries${suffix}">Open inbox <i data-ui-arrow="right" aria-hidden="true"></i></a></div>
<div class="work-grid">
<a class="work-card replies" href="/admin/?view=enquiries&amp;filter=needs-reply${suffix}"><span class="work-icon"><i data-icon="inbox"></i></span><span>Awaiting first reply</span><strong data-metric="unanswered">—</strong><small>Open enquiries <i data-ui-arrow="right" aria-hidden="true"></i></small></a>
<a class="work-card due" href="/admin/?view=followups${suffix}"><span class="work-icon"><i data-icon="clock"></i></span><span>Follow-ups due</span><strong data-metric="due">—</strong><small>Today and overdue <i data-ui-arrow="right" aria-hidden="true"></i></small></a>
<a class="work-card live-card" href="${reportHref('live', demo)}"><span class="work-icon"><i data-icon="diagnostic"></i></span><span>Live visitors</span><strong id="live-users">—</strong><small id="live-note">GA4 · last 30 minutes</small></a>
</div></section>
<p id="report-error" role="status" hidden></p>
<section aria-labelledby="website-title"><div class="report-subhead"><h2 id="website-title">Website performance</h2><span id="comparison-label">vs previous 28 days</span></div><div class="signal-grid">
<section class="signal-panel"><h3><i data-icon="chart"></i>Google Analytics</h3><div class="signal-readings">${metric('sessions', 'Sessions', 'traffic')}${metric('screenPageViews', 'Page views', 'pages')}</div><p id="ga-period" class="signal-period">Loading traffic…</p></section>
<section class="signal-panel"><h3><i data-icon="search"></i>Search Console</h3><div class="signal-readings">${metric('clicks', 'Search clicks', 'seo')}${metric('impressions', 'Impressions', 'seo')}</div><p id="search-period" class="signal-period">Loading search…</p></section>
</div></section>
<div class="overview-lists">
<section aria-labelledby="attention-title"><div class="report-subhead"><h2 id="attention-title">Next enquiries</h2></div><div id="attention-list" class="overview-list" aria-busy="true"><p>Loading enquiries…</p></div></section>
<section aria-labelledby="top-pages-title"><div class="report-subhead"><h2 id="top-pages-title">Pages bringing enquiries</h2></div><div id="top-pages-list" class="overview-list" aria-busy="true"><p>Loading pages…</p></div><p class="list-footnote" id="top-pages-note"></p></section>
</div>
<section aria-labelledby="results-title"><div class="report-subhead"><h2 id="results-title">Enquiry performance</h2><span id="period-label"></span></div>
<div class="performance-grid"><section class="receipt-plot"><a class="metric-link" data-receipts="receipts">Submitted briefs <span data-ui-arrow="out" aria-hidden="true"></span></a><strong data-metric="submitted">—</strong><div id="volume-plot" aria-live="off"></div><div class="plot-axis"><span id="plot-start"></span><span id="plot-end"></span></div></section>
<section class="outcome-box"><h3>Recorded outcomes</h3><a data-receipts="won"><span><i class="outcome-dot won"></i>Won</span><strong data-metric="won">—</strong><span data-ui-arrow="out" aria-hidden="true"></span></a><a data-receipts="lost"><span><i class="outcome-dot lost"></i>Lost</span><strong data-metric="lost">—</strong><span data-ui-arrow="out" aria-hidden="true"></span></a><small>Latest status change per brief in this period.</small></section>
<section class="reply-box"><h3>Median first reply</h3><strong data-metric="median">—</strong><span id="reply-coverage">Loading reply history…</span><small>From receipt to first logged reply.</small></section></div>
<p class="report-footnote">Receipt totals exclude spam and marked tests.</p></section>
<section aria-labelledby="investigate"><div class="report-subhead"><h2 id="investigate" tabindex="-1">All reports</h2></div><div class="report-directory">${groups}</div></section>
<span role="status" class="sr" id="report-status"></span></main></div></body></html>`
  );
}

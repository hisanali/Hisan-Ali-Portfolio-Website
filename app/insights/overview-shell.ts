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
  return (
    workspaceStart(mode, 'reports') +
    `
<div class="reports-head"><h1>Reports</h1><button class="secondary" id="refresh-overview"><i data-icon="refresh"></i>Refresh</button></div>
<p id="report-error" role="status" hidden></p>
<section aria-labelledby="work-title"><div class="report-subhead"><h2 id="work-title">Needs attention</h2><span>Open work today · Muscat</span></div>
<div class="work-grid">
<a class="work-card replies" href="/admin/?filter=needs-reply${suffix}"><span class="work-icon"><i data-icon="inbox"></i></span><span>Awaiting first reply</span><strong data-metric="unanswered">—</strong><small>Open enquiries <i data-ui-arrow="right" aria-hidden="true"></i></small></a>
<a class="work-card due" href="/admin/?view=followups${suffix}"><span class="work-icon"><i data-icon="clock"></i></span><span>Follow-ups due</span><strong data-metric="due">—</strong><small>Today and overdue <i data-ui-arrow="right" aria-hidden="true"></i></small></a>
</div></section>
<section aria-labelledby="results-title"><div class="report-subhead period-head"><div><h2 id="results-title">Enquiry performance</h2><span id="period-label"></span></div>
<label><span class="sr">Reporting period</span><select id="report-days"><option value="7">Last 7 days</option><option value="28" selected>Last 28 days</option><option value="90">Last 90 days</option></select></label></div>
<div class="performance-grid"><section class="receipt-plot"><a class="metric-link" data-receipts="receipts">Submitted briefs <span data-ui-arrow="out" aria-hidden="true"></span></a><strong data-metric="submitted">—</strong><div id="volume-plot" aria-live="off"></div><div class="plot-axis"><span id="plot-start"></span><span id="plot-end"></span></div></section>
<section class="outcome-box"><h3>Recorded outcomes</h3><a data-receipts="won"><span><i class="outcome-dot won"></i>Won</span><strong data-metric="won">—</strong><span data-ui-arrow="out" aria-hidden="true"></span></a><a data-receipts="lost"><span><i class="outcome-dot lost"></i>Lost</span><strong data-metric="lost">—</strong><span data-ui-arrow="out" aria-hidden="true"></span></a><small>Latest status change per brief in this period.</small></section>
<section class="reply-box"><h3>Median first reply</h3><strong data-metric="median">—</strong><span id="reply-coverage">Loading reply history…</span><small>From receipt to first logged reply.</small></section></div>
<p class="report-footnote">Receipt totals exclude spam and marked tests.</p></section>
<section aria-labelledby="investigate"><div class="report-subhead"><h2 id="investigate">Explore reports</h2></div><div class="report-directory">${groups}</div></section>
<span role="status" class="sr" id="report-status"></span></main></div></body></html>`
  );
}

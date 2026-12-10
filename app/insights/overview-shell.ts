import { manualChannels } from './manual-enquiry';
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
<div class="reports-head"><h1>Overview</h1><button type="button" class="primary" id="add-enquiry" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 4v12M4 10h12"/></svg>Enquiry</button><div class="overview-controls"><label><span class="sr">Reporting period</span><select id="report-days"><option value="7">7 days</option><option value="28" selected>28 days</option><option value="90">90 days</option></select></label><button class="secondary" id="refresh-overview" aria-label="Refresh overview"><i data-icon="refresh"></i><span>Refresh</span></button></div></div>
<p id="enquiry-saved" role="status" hidden>Enquiry saved. <a id="open-saved">Open enquiry</a></p>
<dialog id="capture-dialog" aria-labelledby="capture-title"><form id="capture-form">
<header><h2 id="capture-title">New enquiry</h2><button type="button" id="capture-close" aria-label="Close new enquiry"><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" stroke="currentColor" stroke-width="1.7"><path d="m5 5 10 10M15 5 5 15"/></svg></button></header>
<fieldset class="capture-channels"><legend>Channel</legend>${manualChannels.map((channel, index) => `<label><input type="radio" name="channel" value="${channel}" ${index === 0 ? 'checked' : ''}><span><i data-icon="${channel}"></i>${channel}</span></label>`).join('')}</fieldset>
<label>Name or handle<input name="name" dir="auto" maxlength="100" required autocomplete="off"></label>
<label>Request<textarea name="message" dir="auto" rows="2" maxlength="2000" required></textarea></label>
<label>Contact (optional)<input name="contact" dir="auto" maxlength="254" placeholder="Phone, email or @handle" autocomplete="off"></label>
<details id="capture-plan"><summary>Add a follow-up</summary><label>Next action<input name="next_action" dir="auto" maxlength="200"></label><label>Due date<input name="due_on" type="date"></label></details>
<p id="capture-error" role="alert"></p><footer><button class="primary" type="submit">Save enquiry</button></footer>
</form></dialog>
<div class="glance-grid" aria-label="Current enquiries and traffic">
<a class="glance-card replies" href="/admin/?view=enquiries&amp;filter=needs-reply${suffix}"><span><i data-icon="inbox"></i> Enquiries</span><strong data-metric="unanswered">—</strong><small>Awaiting first reply</small></a>
<a class="glance-card live-card" href="${reportHref('live', demo)}"><span><i data-icon="diagnostic"></i> Live visitors</span><strong id="live-users">—</strong><small id="live-note">Last 30 min · GA4</small></a>
</div>
<p id="report-error" role="status" hidden></p>
<div class="overview-focus">
<section class="traffic-summary signal-panel" aria-labelledby="traffic-title"><div class="traffic-head"><h2 id="traffic-title">Website traffic</h2><span id="comparison-label">vs previous 28 days</span></div><div class="signal-readings">${metric('sessions', 'Sessions', 'traffic')}${metric('screenPageViews', 'Page views', 'pages')}</div><p id="ga-period" class="signal-period">Loading traffic…</p></section>
<section class="priority-enquiries" aria-labelledby="attention-title"><div class="report-subhead"><h2 id="attention-title">Enquiry inbox</h2><select id="enquiry-order" aria-label="Enquiry order" aria-controls="attention-list"><option value="priority">Priority</option><option value="latest">Latest</option></select><a class="section-link" href="/admin/?view=enquiries${suffix}">Inbox <i data-ui-arrow="right" aria-hidden="true"></i></a></div><div id="attention-list" class="overview-list" aria-busy="true"><p>Loading enquiries…</p></div>
<p id="followup-result" class="followup-result" role="status"></p>
<dialog id="overview-followup" aria-labelledby="followup-heading">
<header><h2 id="followup-heading">Follow-up</h2><button id="followup-close" autofocus type="button" class="secondary" aria-label="Close follow-up">Close</button></header>
<p id="followup-person" dir="auto"></p><strong id="followup-task" dir="auto"></strong><p id="followup-due"></p>
<div id="followup-actions"><button type="button" class="primary" id="followup-complete">Mark complete</button><button type="button" class="secondary" id="followup-reschedule">Reschedule</button></div>
<form id="followup-form" hidden><label for="followup-date">New due date · Oman time</label>
<div class="followup-presets" role="group" aria-label="Suggested dates"><button type="button" data-days="1">Tomorrow</button><button type="button" data-days="3">In 3 days</button><button type="button" data-days="7">In 1 week</button></div>
<input type="date" id="followup-date" required><button class="primary" id="followup-save" type="submit">Save date</button></form>
<p id="followup-error" role="alert"></p><a id="followup-enquiry">Open enquiry <i data-ui-arrow="right" aria-hidden="true"></i></a></dialog>
<a class="due-link" href="/admin/?view=followups${suffix}"><i data-icon="clock"></i><span>Follow-ups due</span><b data-metric="due">—</b><i data-ui-arrow="chevron-right" aria-hidden="true"></i></a>
<section class="quote-queue" aria-labelledby="quotes-title"><div class="quote-heading"><h2 id="quotes-title">Quotes awaiting a decision</h2><a id="quotes-all" href="/admin/?view=enquiries&amp;filter=quotes${suffix}">View all</a></div><div id="quote-list" aria-busy="true"><p>Loading…</p></div></section></section>
<section class="recent-views" aria-labelledby="recent-title"><div class="report-subhead"><h2 id="recent-title">Recent page views</h2><a class="section-link" href="${reportHref('live', demo)}">Live <i data-ui-arrow="right" aria-hidden="true"></i></a></div>
<p class="recent-window">Last 30 minutes · Oman time</p><ul id="recent-page-list" aria-busy="true"><li>Loading page views…</li></ul></section>

</div>
<div class="overview-lists">
<section class="signal-panel search-summary" aria-labelledby="search-title"><h2 id="search-title">Search Console</h2><div class="signal-readings">${metric('clicks', 'Search clicks', 'seo')}${metric('impressions', 'Impressions', 'seo')}</div><p id="search-period" class="signal-period">Loading search…</p></section>
<section aria-labelledby="top-pages-title"><div class="report-subhead"><h2 id="top-pages-title">Pages bringing enquiries</h2></div><div id="top-pages-list" class="overview-list" aria-busy="true"><p>Loading pages…</p></div><p class="list-footnote" id="top-pages-note"></p></section>
</div>
<section aria-labelledby="results-title"><div class="report-subhead"><h2 id="results-title">Enquiry performance</h2><span id="period-label"></span></div>
<div class="performance-grid"><section class="receipt-plot"><a class="metric-link" data-receipts="receipts">Enquiries received <span data-ui-arrow="out" aria-hidden="true"></span></a><strong data-metric="submitted">—</strong><div id="volume-plot" aria-live="off"></div><div class="plot-axis"><span id="plot-start"></span><span id="plot-end"></span></div></section>
<section class="outcome-box"><h3>Recorded outcomes</h3><a data-receipts="won"><span><i class="outcome-dot won"></i>Won</span><strong data-metric="won">—</strong><span data-ui-arrow="out" aria-hidden="true"></span></a><a data-receipts="lost"><span><i class="outcome-dot lost"></i>Lost</span><strong data-metric="lost">—</strong><span data-ui-arrow="out" aria-hidden="true"></span></a><small>Latest status change per brief in this period.</small></section>
<section class="reply-box"><h3>Median first reply</h3><strong data-metric="median">—</strong><span id="reply-coverage">Loading reply history…</span><small>From receipt to first logged reply.</small></section></div>
<p class="report-footnote">Receipt totals exclude spam and marked tests.</p></section>
<section class="brief-funnel" aria-labelledby="funnel-title"><div class="report-subhead"><h2 id="funnel-title">Contact form funnel</h2></div><div id="brief-funnel" aria-busy="true"><p>Loading measured visits…</p></div><p class="list-footnote">Each opted-in visit counts once per step. A received brief counts when the visitor links it to that visit. Up to 30 days of activity are available.</p></section>
<section aria-labelledby="investigate"><div class="report-subhead"><h2 id="investigate" tabindex="-1">All reports</h2></div><div class="report-directory">${groups}</div></section>
<span role="status" class="sr" id="report-status"></span></main></div></body></html>`
  );
}

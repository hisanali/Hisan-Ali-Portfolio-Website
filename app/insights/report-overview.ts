import { contentItems, contentPeriod } from './content-catalog';
import { portfolioRestResponse } from './enquiries';
import { demoEnquiries } from './journey-demo';
import { muscatDate } from './followups';

export async function reportOverview(period: ReturnType<typeof contentPeriod>, demo: boolean) {
  const today = muscatDate();
  if (demo) return { period, today, rows: demoEnquiries().rows };
  const response = await portfolioRestResponse('rpc/portfolio_report_overview', 'POST', {
    p_start: period.start,
    p_end: period.end,
  });
  if (!response.ok) throw new Error('Report storage unavailable');
  return { period, today, summary: await response.json() };
}

type RecordedView = { page: string; device: string; os?: string | null; received_at: string };
export async function recentPageViews(demo: boolean) {
  const now = Date.now();
  let rows: RecordedView[];
  if (demo) {
    rows = [
      {page: '/contact/', device: 'mobile', os: 'iOS', received_at: new Date(now - 95000).toISOString()},
      {page: '/gcc/', device: 'mobile', os: 'Android', received_at: new Date(now - 180000).toISOString()},
      {page: '/seo-expert-oman/', device: 'desktop', os: 'Windows', received_at: new Date(now - 400000).toISOString()},
    ];
  } else {
    const query = new URLSearchParams({
      select: 'page,device,received_at,os:metadata->>os',
      event_name: 'eq.page_view',
      received_at: 'gte.' + new Date(now - 30 * 60000).toISOString(),
      or: '(metadata->>environment.is.null,metadata->>environment.neq.local-preview)',
      order: 'received_at.desc,id.desc',
      limit: '3',
    });
    const response = await portfolioRestResponse('portfolio_activity?' + query);
    if (!response.ok) throw new Error('Recent page views unavailable');
    rows = await response.json();
  }
  return { rows: rows.map(({page, device, os, received_at}) => ({
    page, device, os: os || null, received_at, title: contentItems.get(page)?.title || (page === '/' ? 'Home' : ''),
  })) };
}

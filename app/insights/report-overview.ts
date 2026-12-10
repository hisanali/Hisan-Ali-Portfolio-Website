import { contentPeriod } from './content-catalog';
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

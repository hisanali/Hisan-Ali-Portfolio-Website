import { contentItems, contentPaths, contentPeriod, sectionNames } from './content-catalog';
import { portfolioRestResponse } from './enquiries';
import { demoEnquiries } from './journey-demo';
import { muscatDate } from './followups';
import { configuration } from './security';
import { googlePost } from './google';

type Period = ReturnType<typeof contentPeriod>;
const receiptArgs = (period: Period) => ({
  p_start: period.start,
  p_end: period.end,
  p_catalogue: contentPaths,
});
async function receiptCounts(period: Period, demo: boolean) {
  let counts: Record<string, number> | null = null;
  if (demo) {
    const examples = demoEnquiries().rows;
    counts = {};
    for (const row of examples) {
      const day = muscatDate(new Date(row.created_at));
      if (row.status === 'spam' || day < period.start || day > period.end) continue;
      const details: Record<string, string | undefined> = row.details;
      const path = details.source_path || details.source_page || '';
      const bucket = contentPaths[path] || 'unassigned';
      counts[bucket] = (counts[bucket] || 0) + 1;
    }
  } else {
    try {
      const response = await portfolioRestResponse('rpc/portfolio_content_counts', 'POST', receiptArgs(period));
      if (response.ok) counts = await response.json();
    } catch {
      /* The catalogue remains available offline from receipt storage. */
    }
  }
  return counts;
}
export async function contentLibrary(period: Period, demo: boolean) {
  const counts = await receiptCounts(period, demo);
  return {
    period,
    items: [...contentItems.values()],
    sections: sectionNames,
    counts,
    ...(demo ? { aliases: contentPaths } : {}),
  };
}

type Value = { value: number | null; status: 'reported' | 'partial' | 'unavailable' | 'unreported' | 'shared' };
type MetricKey = 'views' | 'entries' | 'contacts' | 'search';
const keys: MetricKey[] = ['views', 'entries', 'contacts', 'search'];
function cutoff(period: Period, lag: number) {
  const date = new Date(muscatDate() + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() - lag);
  return [period.end, date.toISOString().slice(0, 10)].sort()[0];
}
export async function itemMetrics(period: Period, path: string, token: string | null, demo: boolean, selected: MetricKey[] = keys) {
  const gaEnd = cutoff(period, 1),
    searchEnd = cutoff(period, 3);
  const paths = Object.entries(contentPaths)
    .filter(([alias, key]) => key === path && !alias.includes('#'))
    .map(([key]) => key);
  const variants = [...new Set(paths.flatMap((p) => (p === '/' ? [p] : [p, p.slice(0, -1)])))];
  const config = configuration(),
    deadline = AbortSignal.timeout(12000);
  async function metric(key: MetricKey): Promise<Value> {
    const end = key === 'search' ? searchEnd : gaEnd;
    if (!paths.length) return { value: null, status: 'shared' };
    if (end < period.start) return { value: null, status: 'unreported' };
    if (demo) {
      const seed = Array.from(path).reduce((n, c) => n + c.charCodeAt(0), 0);
      if (key === 'search' && path.startsWith('/ar/')) return { value: null, status: 'unreported' };
      return {
        value: Math.floor(
          ((seed % 139) + 1) * period.days * { views: 0.74, entries: 0.31, contacts: 0.012, search: 0.16 }[key],
        ),
        status: 'reported',
      };
    }
    if (!token) return { value: null, status: 'unavailable' };
    try {
      if (key === 'search') {
        const escaped = variants.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        const request = {
          startDate: period.start,
          endDate: end,
          type: 'web',
          dataState: 'final',
          dimensions: [],
          dimensionFilterGroups: [
            {
              filters: [
                {
                  dimension: 'page',
                  operator: 'includingRegex',
                  expression: '^https?://(www\\.)?hisanali\\.com(' + escaped.join('|') + ')(\\?.*)?$',
                },
              ],
            },
          ],
        };
        const result = await googlePost(
          `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(config.site)}/searchAnalytics/query`,
          request,
          token,
          deadline,
        );
        const value = result.rows?.[0]?.clicks;
        return Number.isFinite(value) ? { value, status: 'reported' } : { value: null, status: 'unreported' };
      }
      const filter = (fieldName: string, values: string[]) => ({ filter: { fieldName, inListFilter: { values } } });
      const expressions = [
        filter('hostName', ['hisanali.com', 'www.hisanali.com']),
        filter(key === 'entries' ? 'landingPage' : 'pagePath', variants),
      ];
      if (key === 'contacts') expressions.push(filter('eventName', ['lead_whatsapp', 'lead_email', 'lead_phone']));
      const request = {
        dateRanges: [{ startDate: period.start, endDate: end }],
        metrics: [{ name: { views: 'screenPageViews', entries: 'sessions', contacts: 'eventCount' }[key] }],
        dimensionFilter: { andGroup: { expressions } },
      };
      const result = await googlePost(
        `https://analyticsdata.googleapis.com/v1beta/properties/${config.property}:runReport`,
        request,
        token,
        deadline,
      );
      const partial = !!(
        result.metadata?.subjectToThresholding ||
        result.metadata?.samplingMetadatas?.length ||
        result.metadata?.dataLossFromOtherRow
      );
      const raw = result.rows?.[0]?.metricValues?.[0]?.value;
      if (raw == null) {
        if (partial) return { value: null, status: 'partial' };
        const emptyReport = !result.rows?.length && result.metricHeaders?.[0]?.name === request.metrics[0].name;
        return emptyReport ? { value: 0, status: 'reported' } : { value: null, status: 'unavailable' };
      }
      const value = Number(raw);
      return Number.isFinite(value)
        ? { value, status: partial ? 'partial' : 'reported' }
        : { value: null, status: 'unavailable' };
    } catch {
      return { value: null, status: 'unavailable' };
    }
  }
  const results = await Promise.all(selected.map(metric));
  return {
    metrics: Object.fromEntries(selected.map((key, i) => [key, results[i]])),
    gaEnd,
    searchEnd,
    start: period.start,
    paths,
  };
}

export async function topEnquiryPages(period: Period, token: string | null, demo: boolean) {
  const counts = await receiptCounts(period, demo);
  if (!counts) throw new Error('Page attribution unavailable');
  const ranked = Object.entries(counts)
    .filter(([path, total]) => contentItems.has(path) && total > 0)
    .sort(([a, x], [b, y]) => y - x || a.localeCompare(b));
  // The local preview can edit its sample receipts in session storage.
  const pages = await Promise.all((demo ? ranked : ranked.slice(0, 3)).map(async ([path, total]) => {
    const { metrics } = await itemMetrics(period, path, token, demo, ['views']);
    return { path, title: contentItems.get(path)!.title, total, views: metrics.views };
  }));
  return {
    period, gaEnd: cutoff(period, 1), pages, unassigned: counts.unassigned || 0,
    ...(demo ? { aliases: contentPaths } : {}),
  };
}

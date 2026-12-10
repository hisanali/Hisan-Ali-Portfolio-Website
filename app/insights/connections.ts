import { enquiryResponse, readSheetValues, sheetSnapshot } from './enquiries';
import { googlePost } from './google';
import { periods, searchRequest } from './reports';
import { configuration } from './security';
import { demoEnquiries } from './journey-demo';

export const connectionIds = ['inbox', 'mirror', 'sheet', 'ga', 'search'] as const;
export type ConnectionId = (typeof connectionIds)[number];
const googleIds: ConnectionId[] = ['sheet', 'ga', 'search'];
export function connectionSelection(value: string | null): ConnectionId[] {
  if (value === 'storage') return ['inbox', 'mirror'];
  if (value === 'google') return googleIds;
  if (connectionIds.includes(value as ConnectionId)) return [value as ConnectionId];
  throw new Error('Unknown source.');
}
export const needsGoogle = (ids: ConnectionId[]) => ids.some((id) => googleIds.includes(id));
type Reading = {
  status: 'ready' | 'attention' | 'empty' | 'partial' | 'earlier' | 'unavailable';
  detail: string;
  coverage: string;
};
const format = (n: number) => n.toLocaleString('en-GB');
async function exactReceipts(filters: Record<string, string>) {
  const q = new URLSearchParams({ select: 'id', limit: '1', ...filters });
  const res = await enquiryResponse('?' + q, 'HEAD', undefined, 'count=exact');
  const match = res.headers.get('content-range')?.match(/\/(\d+)$/);
  if (!res.ok || !match) throw new Error('Receipt storage could not return a count. Check the Supabase connection.');
  return Number(match[1]);
}
export function demoSheet() {
  const headers = [
    'Timestamp',
    'Your Name',
    'Email Address',
    'Phone Number',
    'Service Interested in',
    'Subject',
    'Estimated Budget',
    'Your Message',
  ];
  const sample = demoEnquiries()
    .rows.filter((row) => row.sheet_delivery === 'accepted')
    .map((row) => [
      row.created_at,
      row.details.name,
      row.details.email,
      row.details.phone,
      row.details.service_name || row.details.service,
      row.details.subject,
      row.details.budget,
      row.details.message + '\n\nReceipt ID: ' + row.id,
    ]);
  return {
    ...sheetSnapshot([
      headers,
      [
        '2025-05-12',
        'Example Studio',
        'studio@example.test',
        '',
        'Design',
        'Catalogue design',
        '',
        'Please review our bilingual catalogue.',
      ],
      ...sample,
    ]),
    mode: 'demo',
  };
}
export async function checkConnections(ids: ConnectionId[], token: string | null, demo: boolean) {
  const { startDate: mirrorStart } = periods(28, 0);
  async function read(id: ConnectionId): Promise<Reading> {
    if (id === 'inbox') {
      const n = demo ? demoEnquiries().rows.length : await exactReceipts({});
      return {
        status: n ? 'ready' : 'empty',
        detail: format(n) + ' stored receipts',
        coverage: 'All dates, including spam and marked tests.',
      };
    }
    if (id === 'mirror') {
      const states = ['accepted', 'pending', 'unconfirmed'];
      const numbers = await Promise.all(
        states.map((state) =>
          demo
            ? demoEnquiries().rows.filter((r) => r.sheet_delivery === state).length
            : exactReceipts({ or: '(details->>source_type.is.null,details->>source_type.neq.manual)', sheet_delivery: 'eq.' + state, created_at: 'gte.' + mirrorStart + 'T00:00:00+04:00' }),
        ),
      );
      const [accepted, pending, unconfirmed] = numbers;
      return {
        status: pending || unconfirmed ? 'attention' : accepted ? 'ready' : 'empty',
        detail:
          format(accepted) + ' accepted · ' + format(pending) + ' pending · ' + format(unconfirmed) + ' unconfirmed',
        coverage:
          'Receipts since ' +
          mirrorStart +
          ' · Muscat. Confirm accepted requests by finding the receipt ID in the response sheet.',
      };
    }
    if (!demo && !token) throw new Error('Reconnect the owner Google account to check this source.');
    if (id === 'sheet') {
      const header = demo ? demoSheet().headers : (await readSheetValues(token!, 'A1:H1'))[0] || [];
      return {
        status: header.some(Boolean) ? 'ready' : 'empty',
        detail: header.some(Boolean) ? 'Response header readable' : 'Empty response header',
        coverage: 'Form responses 1 · columns A–H. The archive reads up to 4,999 responses.',
      };
    }
    const window = periods(7, id === 'ga' ? 1 : 3);
    const coverage =
      window.startDate +
      ' – ' +
      window.endDate +
      (id === 'ga' ? ' · GA4 property time' : ' · final web search, Pacific time');
    function reportedDay(date: string | undefined, empty: string, partial = false): Reading {
      const earlier = Boolean(date && date < window.endDate);
      return {
        status: partial ? 'partial' : earlier ? 'earlier' : date ? 'ready' : 'empty',
        detail: date ? 'Latest reported day ' + date : empty,
        coverage: coverage + (earlier ? ' · Later days have no reported rows.' : ''),
      };
    }
    if (demo) return { status: 'ready', detail: 'Latest reported day ' + window.endDate, coverage };
    if (id === 'ga') {
      const result = await googlePost(
        'https://analyticsdata.googleapis.com/v1beta/properties/' + configuration().property + ':runReport',
        {
          dateRanges: [{ startDate: window.startDate, endDate: window.endDate }],
          dimensions: [{ name: 'date' }],
          metrics: [{ name: 'sessions' }],
          dimensionFilter: {
            filter: { fieldName: 'hostName', inListFilter: { values: ['hisanali.com', 'www.hisanali.com'] } },
          },
          orderBys: [{ dimension: { dimensionName: 'date' }, desc: true }],
          limit: 1,
        },
        token!,
      );
      if (!Array.isArray(result.metricHeaders))
        throw new Error('GA4 returned an incomplete report. Retry the check.');
      const raw = result.rows?.[0]?.dimensionValues?.[0]?.value;
      const date =
        typeof raw === 'string' && /^\d{8}$/.test(raw) ? raw.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3') : null;
      const partial =
        result.metadata?.subjectToThresholding ||
        result.metadata?.samplingMetadatas?.length ||
        result.metadata?.dataLossFromOtherRow;
      return reportedDay(date || undefined, 'No reported sessions in this window', Boolean(partial));
    }
    const result = await googlePost(
      'https://www.googleapis.com/webmasters/v3/sites/' +
        encodeURIComponent(configuration().site) +
        '/searchAnalytics/query',
      searchRequest(['date'], { days: 7, country: '', device: '' }, window),
      token!,
    );
    const dates = (result.rows || [])
      .map((r: { keys?: string[] }) => r.keys?.[0])
      .filter((d: unknown) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d))
      .sort();
    return reportedDay(dates.at(-1), 'No reported search rows in this window');
  }
  return Promise.all(
    ids.map(async (id) => {
      let data: Reading;
      try {
        data = await read(id);
      } catch (error) {
        const fallback = googleIds.includes(id) ? 'Check Google access and retry.' : 'Check inbox storage and retry.';
        const message =
          error instanceof Error && !['TypeError', 'TimeoutError', 'AbortError'].includes(error.name)
            ? error.message
            : fallback;
        data = {
          status: 'unavailable',
          detail: message,
          coverage:
            id === 'inbox'
              ? 'All stored receipts'
              : id === 'mirror'
                ? 'Last 28 Muscat days'
                : id === 'sheet'
                  ? 'Form responses 1 · A1:H1'
                  : 'Seven completed reporting days',
        };
      }
      return { id, ...data, checkedAt: new Date().toISOString() };
    }),
  );
}

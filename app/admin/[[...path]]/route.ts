import { manualEnquiry, saveManualEnquiry } from '../../insights/manual-enquiry';
import { visitWorker } from '../../insights/visit-worker';
import { connectionsShell, sheetShell } from '../../insights/manage-shell';
import { checkConnections, connectionSelection, demoSheet, needsGoogle } from '../../insights/connections';
import { overviewShell } from '../../insights/overview-shell';
import { briefFunnel, recentPageViews, reportOverview } from '../../insights/report-overview';
import { reportItems } from '../../insights/report-directory';
import { contentItems, contentPeriod } from '../../insights/content-catalog';
import { contentLibrary, itemMetrics, topEnquiryPages } from '../../insights/content';
import { contentShell } from '../../insights/content-shell';
import { configuration, cookie, cookieValue, equal, getSession, localPreview, responseHeaders, seal, SESSION_COOKIE, SESSION_SECONDS, STATE_COOKIE, unseal } from '../../insights/security';
import { authorization, exchange, freshSession } from '../../insights/google';
import { filtersFrom, loadReports, loadRealtime } from '../../insights/reports';
import { demoReports, demoRealtime } from '../../insights/demo';
import { loadJourneys, loadActivity } from '../../insights/activity';
import { demoActivity, demoJourneys, demoEnquiries } from '../../insights/journey-demo';
import { loadEnquiries, updateEnquiry, loadSheet } from '../../insights/enquiries';
import { muscatDate, enquiryHistory, saveWorkflow, WorkflowError } from '../../insights/followups';
import { inboxShell } from '../../insights/inbox-shell';
import { settingsShell } from '../../insights/settings-shell';
import { attentionRows, pendingQuotes, inboxFilters, inboxScope, loadInboxPage } from '../../insights/inbox';
import { shell } from '../../insights/shell';
import { enquiryCodeScript } from '../../insights/enquiry-code';
import { canSendMail, sendReply } from '../../insights/gmail';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;
type Params = { params: { path?: string[] } };
const cache = new Map<string, { expires: number; value: Awaited<ReturnType<typeof loadReports>> }>();
const pending = new Map<string, Promise<Awaited<ReturnType<typeof loadReports>>>>();
let liveCache: { key: string; expires: number; value: Awaited<ReturnType<typeof loadRealtime>> } | undefined;
const livePending = new Map<string, Promise<Awaited<ReturnType<typeof loadRealtime>>>>();
function json(data: object, status = 200) { return Response.json(data, { status, headers: responseHeaders() }); }
function redirect(path: string, cookies: string[] = []) {
  const headers = new Headers({ ...responseHeaders(), Location: path });
  cookies.forEach(value => headers.append('Set-Cookie', value));
  return new Response(null, { status: 303, headers });
}
function returnQuery(url: URL) {
  // Always return to /admin/. Carry only workspace selections through the OAuth round trip.
  const selection = new URLSearchParams();
  for (const key of ['view', 'report', 'item', 'source', 'section', 'days', 'through', 'range', 'from', 'to', 'filter', 'visit', 'receipt', 'queue']) {
    const value = url.searchParams.get(key);
    if (value && value.length <= 240) selection.set(key, value);
  }
  return selection.toString();
}
export async function GET(request: Request, { params }: Params) {
  const route = (params.path || []).join('/'), url = new URL(request.url), config = configuration();
  const session = getSession(request), preview = localPreview(request), demo = preview && url.searchParams.get('demo') === '1';
  if (route === 'enquiry-code.js') return new Response(enquiryCodeScript, { headers: responseHeaders('application/javascript; charset=utf-8') });
  if (route === 'visit-worker.js') return new Response(visitWorker, { headers: responseHeaders('application/javascript; charset=utf-8') });
  if (route === 'visit-alerts') return json({ error: session ? 'Mobile notifications are available on the production website.' : 'Sign in to manage notifications.' }, session ? 503 : 401);
  if (!route) {
    const mode = demo ? 'demo' : session ? 'live' : 'login';
    const view = url.searchParams.get('view');
    if (mode !== 'login' && view === 'settings') return new Response(settingsShell(mode, mode === 'live' && canSendMail(session)), {headers:responseHeaders('text/html; charset=utf-8')});
    if (mode !== 'login' && ['sources', 'connections', 'sheet'].includes(view || '')) {
      const html = view === 'sheet' ? sheetShell(mode) : connectionsShell(mode);
      return new Response(html, { headers: responseHeaders('text/html; charset=utf-8') });
    }
    if (mode !== 'login' && (view === 'content' || view === 'pages')) {
      return new Response(contentShell(mode), { headers: responseHeaders('text/html; charset=utf-8') });
    }
    const inboxLink = ['filter', 'source', 'report', 'receipt'].some(key => url.searchParams.has(key));
    if (mode !== 'login' && (view === 'overview' || view === 'reports' || (!view && !inboxLink))) {
      return new Response(overviewShell(mode), { headers: responseHeaders('text/html; charset=utf-8') });
    }
    const requestedReport = view === 'report' ? url.searchParams.get('report') : view;
    const knownReport = reportItems.has(requestedReport || '') || (view === 'report' && requestedReport === 'sources');
    const report = mode !== 'login' && knownReport ? requestedReport : null;
    if (mode !== 'login' && view === 'report' && !report) return json({ error: 'Unknown report.' }, 400);
    let scope;
    try {
      if (mode !== 'login' && (!view || view === 'enquiries')) scope = inboxScope(url);
    } catch {
      return json({ error: 'Invalid content link.' }, 400);
    }
    const reports = Boolean(report);
    const html = mode !== 'login' && !reports
      ? inboxShell(mode, view === 'followups', scope, mode === 'demo' || canSendMail(session))
      : shell({ mode, report, returnQuery: returnQuery(url), ready: config.ready, preview, error: url.searchParams.get('error')?.slice(0, 200) });
    return new Response(html, {headers:responseHeaders('text/html; charset=utf-8')});
  }
  if (route === 'login') {
    if (!config.ready) return redirect('/admin/?error=Google+sign-in+is+not+configured+yet.');
    const auth = authorization();
    return redirect(auth.url, [cookie(STATE_COOKIE, seal({ state: auth.state, verifier: auth.verifier, next: returnQuery(url), expires: auth.expires }, STATE_COOKIE), 600)]);
  }
  if (route === 'callback') {
    const state = unseal<{ state: string; verifier: string; expires: number; next?: string }>(cookieValue(request, STATE_COOKIE), STATE_COOKIE);
    const clear = cookie(STATE_COOKIE, '', 0);
    const validState = state && equal(state.state, url.searchParams.get('state') || '');
    const selection = new URLSearchParams(validState ? state.next : '');
    const failed = (message: string) => {
      selection.set('error', message);
      return redirect('/admin/?' + selection, [clear]);
    };
    if (!validState || !url.searchParams.get('code')) return failed('Sign-in was cancelled or expired. Please try again.');
    try {
      const authenticated = await exchange(url.searchParams.get('code')!, state.verifier);
      return redirect('/admin/' + (state.next ? '?' + state.next : ''), [
        clear, cookie(SESSION_COOKIE, seal(authenticated, SESSION_COOKIE), SESSION_SECONDS),
      ]);
    } catch (error) {
      return failed(error instanceof Error ? error.message : 'Unable to sign in.');
    }
  }
  if (route === 'connections') {
    if (!demo && !session) return json({ error: 'Sign in again to check sources.' }, 401);
    let ids;
    try { ids = connectionSelection(url.searchParams.get('source')); }
    catch { return json({ error: 'Unknown source check.' }, 400); }
    let refreshed = session;
    if (!demo && session && needsGoogle(ids)) {
      try { refreshed = await freshSession(session); }
      catch { refreshed = null; }
    }
    const response = json({ sources: await checkConnections(ids, refreshed?.accessToken || null, demo) });
    if (refreshed && refreshed !== session) {
      const remaining = Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1000));
      response.headers.append('Set-Cookie', cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), remaining));
    }
    return response;
  }
  if (route === 'brief-funnel') {
    if (!demo && !session) return json({error:'Sign in to see the contact funnel.'}, 401);
    let period;
    try { period = contentPeriod(url); } catch { return json({error:'Invalid reporting period.'}, 400); }
    try { return json({period, rows:await briefFunnel(period, demo)}); }
    catch { return json({error:'Contact funnel unavailable.'}, 503); }
  }
  if (route === 'quotes') {
    if (!demo && !session) return json({error:'Sign in to see pending quotes.'}, 401);
    try { return json(demo ? {today:muscatDate(), rows:demoEnquiries().rows} : await pendingQuotes()); }
    catch { return json({error:'Pending quotes are unavailable.'}, 503); }
  }
  if (route === 'attention') {
    if (!demo && !session) return json({ error: 'Sign in to see priority enquiries.' }, 401);
    const order = url.searchParams.get('order') ?? 'priority';
    if (order !== 'priority' && order !== 'latest') return json({error:'Unknown enquiry order.'}, 400);
    const today = muscatDate();
    try { return json({today, rows: demo ? demoEnquiries().rows : await attentionRows(today, order)}); }
    catch { return json({error:'Enquiries are unavailable.'}, 503); }
  }
  if (route === 'recent-views') {
    if (!demo && !session) return json({error:'Sign in to see recent page views.'}, 401);
    try { return json(await recentPageViews(demo)); }
    catch { return json({error:'Recent page views are unavailable.'}, 503); }
  }
  if (route === 'overview') {
    if (!demo && !session) return json({ error: 'Sign in to view reports.' }, 401);
    let period;
    try { period = contentPeriod(url); }
    catch { return json({ error: 'Invalid reporting period.' }, 400); }
    try { return json(await reportOverview(period, demo)); }
    catch { return json({ error: 'Enquiry totals are unavailable.' }, 503); }
  }
  if (route === 'content' || route === 'content-metrics' || route === 'top-pages') {
    if (!demo && !session) return json({ error: 'Sign in to view content.' }, 401);
    let period;
    try {
      period = contentPeriod(url);
    } catch {
      return json({ error: 'Invalid content period.' }, 400);
    }
    if (route === 'content') return json(await contentLibrary(period, demo));
    const item = url.searchParams.get('item') || '';
    if (route === 'content-metrics' && !contentItems.has(item)) return json({ error: 'Unknown content item.' }, 400);
    let refreshed = session;
    if (!demo && session) {
      try { refreshed = await freshSession(session); }
      catch { refreshed = null; }
    }
    const token = refreshed?.accessToken || null;
    let response;
    try {
      response = json(route === 'top-pages' ? await topEnquiryPages(period, token, demo) : await itemMetrics(period, item, token, demo));
    } catch { return json({ error: 'Page figures are unavailable.' }, 503); }
    if (refreshed && refreshed !== session) {
      const remaining = Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1000));
      response.headers.append('Set-Cookie', cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), remaining));
    }
    return response;
  }
  if (route !== 'data' && route !== 'realtime' && route !== 'activity' && route !== 'journeys' && route !== 'enquiries' && route !== 'sheet' && route !== 'inbox' && route !== 'workflow') return json({ error: 'Not found.' }, 404);
  if (!session && !demo) return json({ error: 'Sign in to view analytics.' }, 401);
  if(route === 'workflow') {
    if(!session)return json({error:'Sign in to read enquiry history.'},401);
    try{return json(await enquiryHistory(url));}catch(error){return workflowFailure(error);}
  }
  if (route === 'inbox') {
    let filters;
    try { filters = inboxFilters(url); } catch { return json({error:'Invalid enquiry filters.'},400); }
    if (!session) return json({error:'Sign in to read the private inbox.'},401);
    try { return json(await loadInboxPage(filters)); }
    catch { return json({error:'The private inbox could not be read. Try refreshing.'},503); }
  }
  if (route === 'journeys' || route === 'enquiries') {
    if (demo) return json(route==='journeys'?demoJourneys(url.searchParams.get('id')):demoEnquiries());
    try { return json(route === 'journeys' ? await loadJourneys(url.searchParams.get('id')) : await loadEnquiries()); }
    catch { return json({error:'Private website data is temporarily unavailable.'},503); }
  }
  if (route === 'sheet') {
    if(demo)return json(demoSheet());
    try { const refreshed=await freshSession(session!);const response=json(await loadSheet(refreshed.accessToken));
      if(refreshed!==session)response.headers.append('Set-Cookie',cookie(SESSION_COOKIE,seal(refreshed,SESSION_COOKIE),Math.max(0,Math.floor((refreshed.expires-Date.now())/1000))));return response;
    }catch(error){return json({error:error instanceof Error?error.message:'Could not read the sheet.'},503);}
  }
  if (route === 'activity') {
    if (demo) return json(demoActivity());
    try { return json(await loadActivity()); }
    catch { return json({ error: 'Website activity is unavailable. Check storage connectivity; Google reports are separate.' }, 503); }
  }
  const summaryOnly = url.searchParams.get('scope') === 'overview';
  if (route === 'realtime') {
    if (demo) return json(demoRealtime());
    try {
      const refreshed = await freshSession(session!);
      const key = JSON.stringify([refreshed.email, config.property, summaryOnly]);
      if (!liveCache || liveCache.key !== key || liveCache.expires < Date.now()) {
        let work = livePending.get(key);
        if (!work) { work = loadRealtime(refreshed.accessToken, summaryOnly); livePending.set(key, work); }
        try { liveCache = { key, value: await work, expires: Date.now() + 25000 }; } finally { livePending.delete(key); }
      }
      const response = json(liveCache.value);
      if (refreshed !== session) response.headers.append('Set-Cookie', cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1000))));
      return response;
    } catch { return json({ error: 'Your Google session could not be refreshed. Please sign in again.' }, 401); }
  }
  let filters;
  try { filters = filtersFrom(url); } catch { return json({ error: 'Invalid report filters.' }, 400); }
  if (demo) return json(demoReports(filters));
  try {
    const refreshed = await freshSession(session!);
    const key = JSON.stringify([refreshed.email, config.property, filters, summaryOnly]);
    let report = cache.get(key);
    if (!report || report.expires < Date.now()) {
      let work = pending.get(key);
      if (!work) { work = loadReports(refreshed.accessToken, filters, summaryOnly); pending.set(key, work); }
      let value;
      try { value = await work; } finally { pending.delete(key); }
      report = { value, expires: Date.now() + 5 * 60 * 1000 };
      if (cache.size >= 12) cache.delete(cache.keys().next().value!);
      cache.set(key, report);
    }
    const response = json(report.value);
    if (refreshed !== session) response.headers.append('Set-Cookie', cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1000))));
    return response;
  } catch { return json({ error: 'Your Google session could not be refreshed. Please sign in again.' }, 401); }
}
function workflowFailure(error:unknown) {
  return error instanceof WorkflowError ? json({error:error.message},error.status) : json({error:'The enquiry service is unavailable.'},503);
}
export async function POST(request: Request, { params }: Params) {
  if ((params.path || []).join('/') === 'manual-enquiry') {
    const demo = localPreview(request) && new URL(request.url).searchParams.get('demo') === '1';
    if (!demo && !getSession(request)) return json({error:'Sign in to add an enquiry.'}, 401);
    const url = new URL(request.url);
    // Next normalizes loopback URLs internally. Match the browser-facing host for the local demo.
    const localHost = request.headers.get('host') || url.host;
    const origin = demo && /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(localHost)
      ? url.protocol + '//' + localHost : configuration().origin;
    if (request.headers.get('origin') !== origin) return json({error:'Invalid request origin.'}, 403);
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return json({error:'Send a JSON enquiry.'}, 415);
    try {
      const body = await request.text();
      if (body.length > 8000) return json({error:'Enquiry too large.'}, 413);
      const row = manualEnquiry(JSON.parse(body));
      return json(demo ? { id: row.id, row } : await saveManualEnquiry(row));
    } catch (error) {
      return error instanceof SyntaxError ? json({error:'Invalid enquiry.'}, 400) : workflowFailure(error);
    }
  }
  if((params.path || []).join('/')==='workflow') {
    if(!getSession(request))return json({error:'Sign in to manage enquiries.'},401);
    if(request.headers.get('origin')!==configuration().origin)return json({error:'Invalid request origin.'},403);
    try {
      const body=await request.text();
      if(body.length>6000)return json({error:'Update too large.'},413);
      return json(await saveWorkflow(JSON.parse(body)));
    } catch(error) {return error instanceof SyntaxError?json({error:'Invalid enquiry update.'},400):workflowFailure(error);}
  }
  if((params.path || []).join('/')==='send-reply') {
    const session=getSession(request);
    if(!session)return json({error:'Sign in to send replies.'},401);
    if(request.headers.get('origin')!==configuration().origin)return json({error:'Invalid request origin.'},403);
    if(request.headers.get('content-type')?.split(';')[0]!=='application/json')return json({error:'Send a JSON reply.'},415);
    let refreshed;
    try{refreshed=await freshSession(session);}
    catch{return json({error:'Your Google sign-in expired. Sign in again, then send.'},401);}
    try {
      const body=await request.text();
      if(body.length>16000)return json({error:'Reply too large.'},413);
      const response=json(await sendReply(JSON.parse(body),refreshed));
      if(refreshed!==session)response.headers.append('Set-Cookie',cookie(SESSION_COOKIE,seal(refreshed,SESSION_COOKIE),Math.max(0,Math.floor((refreshed.expires-Date.now())/1000))));
      return response;
    } catch(error) {return error instanceof SyntaxError?json({error:'Invalid reply.'},400):workflowFailure(error);}
  }
  if ((params.path || []).join('/') === 'enquiries') {
    if(!getSession(request))return json({error:'Sign in to manage enquiries.'},401);
    if(request.headers.get('origin')!==configuration().origin)return json({error:'Invalid request origin.'},403);
    try{ const body=await request.text();if(body.length>6000)return json({error:'Update too large.'},413);const rows=await updateEnquiry(JSON.parse(body));return rows.length?json({rows}):json({error:'This enquiry changed. Refresh it before editing again.'},409); }
    catch{return json({error:'Could not update the enquiry.'},400);}
  }
  if ((params.path || []).join('/') !== 'logout') return json({ error: 'Not found.' }, 404);
  if (request.headers.get('origin') !== configuration().origin) return json({ error: 'Invalid request origin.' }, 403);
  cache.clear();
  liveCache = undefined;
  return redirect('/admin/', [cookie(SESSION_COOKIE, '', 0), cookie(STATE_COOKIE, '', 0)]);
}

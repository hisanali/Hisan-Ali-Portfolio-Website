// app/insights/security.ts
import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from "node:crypto";
var SESSION_COOKIE = "hisan_admin";
var STATE_COOKIE = "hisan_oauth";
var SESSION_SECONDS = 8 * 60 * 60;
function configuration() {
  const clientId = process.env.GOOGLE_CLIENT_ID || "";
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET || "";
  const secret = process.env.ADMIN_SESSION_SECRET || "";
  const origin = process.env.ADMIN_ORIGIN || "http://localhost:4318";
  const email = (process.env.ADMIN_EMAIL || "hisanali73@gmail.com").trim().toLowerCase();
  const validOrigin = /^https:\/\/[^/?#]+$/.test(origin) || process.env.NODE_ENV !== "production" && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
  return { clientId, clientSecret, secret, origin, email, ready: !!(clientId && clientSecret && secret.length >= 32 && validOrigin), property: process.env.GA4_PROPERTY_ID || "515896463", site: "https://hisanali.com/" };
}
function seal(value, purpose, secret = configuration().secret) {
  if (secret.length < 32) throw new Error("Session secret is not configured.");
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", createHash("sha256").update(secret).digest(), iv);
  cipher.setAAD(Buffer.from(purpose));
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(value), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString("base64url");
}
function unseal(value, purpose, secret = configuration().secret) {
  try {
    if (!value || value.length > 6e3 || secret.length < 32) return null;
    const data = Buffer.from(value, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", createHash("sha256").update(secret).digest(), data.subarray(0, 12));
    decipher.setAAD(Buffer.from(purpose));
    decipher.setAuthTag(data.subarray(12, 28));
    const result = JSON.parse(Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]).toString("utf8"));
    return Number.isFinite(result.expires) && result.expires > Date.now() ? result : null;
  } catch {
    return null;
  }
}
function cookieValue(request, name) {
  return request.headers.get("cookie")?.split(";").map((value) => value.trim()).find((value) => value.startsWith(name + "="))?.slice(name.length + 1);
}
function getSession(request) {
  const session = unseal(cookieValue(request, SESSION_COOKIE), SESSION_COOKIE);
  return configuration().ready && session?.email === configuration().email && typeof session.accessToken === "string" ? session : null;
}
function cookie(name, value, maxAge) {
  return `${name}=${value}; Path=/admin; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${configuration().origin.startsWith("https:") ? "; Secure" : ""}`;
}
function equal(a, b) {
  const left = Buffer.from(a), right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}
function localPreview(request) {
  return process.env.NODE_ENV === "development" && ["localhost", "127.0.0.1", "[::1]"].includes(new URL(request.url).hostname);
}
function responseHeaders(contentType = "application/json; charset=utf-8") {
  return {
    "Content-Type": contentType,
    "Cache-Control": "private, no-store, max-age=0",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
    "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; font-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"
  };
}

// app/insights/google.ts
import { createHash as createHash2, randomBytes as randomBytes2 } from "node:crypto";
var scopes = ["openid", "email", "https://www.googleapis.com/auth/analytics.readonly", "https://www.googleapis.com/auth/webmasters.readonly", "https://www.googleapis.com/auth/spreadsheets.readonly"];
function authorization() {
  const config = configuration();
  const state = randomBytes2(32).toString("base64url");
  const verifier = randomBytes2(48).toString("base64url");
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({ client_id: config.clientId, redirect_uri: config.origin + "/admin/callback/", response_type: "code", scope: scopes.join(" "), state, code_challenge: createHash2("sha256").update(verifier).digest("base64url"), code_challenge_method: "S256", access_type: "offline", prompt: "consent", login_hint: config.email }).toString();
  return { url: url.toString(), state, verifier, expires: Date.now() + 10 * 60 * 1e3 };
}
async function tokenRequest(fields) {
  const config = configuration();
  const response = await fetch("https://oauth2.googleapis.com/token", { method: "POST", cache: "no-store", signal: AbortSignal.timeout(15e3), headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ client_id: config.clientId, client_secret: config.clientSecret, ...fields }) });
  if (!response.ok) throw new Error("Google sign-in expired or could not be completed. Please reconnect.");
  const value = await response.json();
  if (typeof value.access_token !== "string") throw new Error("Google did not return an access token.");
  return value;
}
async function exchange(code, verifier) {
  const token = await tokenRequest({ code, code_verifier: verifier, grant_type: "authorization_code", redirect_uri: configuration().origin + "/admin/callback/" });
  const response = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: `Bearer ${token.access_token}` }, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!response.ok) throw new Error("Unable to verify the Google account.");
  const user = await response.json();
  if (user.email_verified !== true || user.email?.toLowerCase() !== configuration().email) throw new Error("This Google account is not authorized for the admin dashboard.");
  return { email: configuration().email, accessToken: token.access_token, refreshToken: token.refresh_token, tokenExpires: Date.now() + Number(token.expires_in || 3600) * 1e3, expires: Date.now() + 8 * 60 * 60 * 1e3 };
}
async function freshSession(session) {
  if (session.tokenExpires > Date.now() + 6e4) return session;
  if (!session.refreshToken) throw new Error("Your Google session has expired. Please reconnect.");
  const token = await tokenRequest({ refresh_token: session.refreshToken, grant_type: "refresh_token" });
  return { ...session, accessToken: token.access_token, tokenExpires: Date.now() + Number(token.expires_in || 3600) * 1e3 };
}
async function googlePost(url, body, accessToken, deadline) {
  const signal = deadline ? AbortSignal.any([deadline, AbortSignal.timeout(15e3)]) : AbortSignal.timeout(15e3);
  const response = await fetch(url, { method: "POST", cache: "no-store", signal, headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!response.ok) {
    if (response.status === 403) throw new Error("Access unavailable. Check the enabled API and your property permissions.");
    if (response.status === 401) throw new Error("Google authorization expired. Reconnect your account.");
    if (response.status === 429) throw new Error("Google quota reached. Please try again later.");
    if (response.status === 400) throw new Error("This report is unavailable for the property. Check its dimensions and configuration.");
    throw new Error("Google could not load this report. Please try again later.");
  }
  return response.json();
}

// app/insights/reports.ts
var contacts = ["lead_whatsapp", "lead_email", "lead_phone", "lead_form"];
var trackedEvents = [...contacts, "cta_contact", "file_download", "share"];
var countryCodes = { OM: "omn", AE: "are", SA: "sau", QA: "qat", KW: "kwt", BH: "bhr", IN: "ind" };
var periodOptions = [7, 28, 90, 180, 365];
function filtersFrom(url) {
  const days = Number(url.searchParams.get("days") || 28), country = url.searchParams.get("country") || "", device = url.searchParams.get("device") || "";
  if (!periodOptions.includes(days) || country && !Object.prototype.hasOwnProperty.call(countryCodes, country) || !["", "desktop", "mobile", "tablet"].includes(device)) throw new Error("Invalid report filters.");
  return { days, country, device };
}
function periods(days, delay, now = /* @__PURE__ */ new Date()) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Muscat", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  const end = /* @__PURE__ */ new Date(today + "T00:00:00Z");
  end.setUTCDate(end.getUTCDate() - delay);
  const shift = (value, amount) => {
    const result = new Date(value);
    result.setUTCDate(result.getUTCDate() + amount);
    return result.toISOString().slice(0, 10);
  };
  return { startDate: shift(end, 1 - days), endDate: shift(end, 0), previousStart: shift(end, 1 - 2 * days), previousEnd: shift(end, -days) };
}
var summaryMetrics = ["activeUsers", "newUsers", "sessions", "engagedSessions", "screenPageViews", "engagementRate", "userEngagementDuration", "averageSessionDuration", "screenPageViewsPerSession", "bounceRate"];
var trafficMetrics = ["sessions", "activeUsers", "engagementRate"];
var definitions = [
  { id: "summary", dimensions: [], metrics: summaryMetrics },
  { id: "previous", dimensions: [], metrics: summaryMetrics, previous: true },
  { id: "daily", dimensions: ["date"], metrics: ["sessions", "activeUsers", "screenPageViews"] },
  { id: "dailyPrevious", dimensions: ["date"], metrics: ["sessions"], previous: true },
  { id: "channels", dimensions: ["sessionDefaultChannelGroup"], metrics: trafficMetrics },
  { id: "channelsPrevious", dimensions: ["sessionDefaultChannelGroup"], metrics: ["sessions"], previous: true },
  { id: "sources", dimensions: ["sessionSourceMedium"], metrics: trafficMetrics },
  { id: "sourcesPrevious", dimensions: ["sessionSourceMedium"], metrics: ["sessions"], previous: true },
  { id: "countries", dimensions: ["country", "countryId"], metrics: trafficMetrics, limit: 250 },
  { id: "countriesPrevious", dimensions: ["country", "countryId"], metrics: ["sessions"], previous: true, limit: 250 },
  { id: "regions", dimensions: ["region", "country"], metrics: trafficMetrics },
  { id: "cities", dimensions: ["city", "country", "countryId"], metrics: trafficMetrics, limit: 250 },
  { id: "devices", dimensions: ["deviceCategory"], metrics: trafficMetrics },
  { id: "browsers", dimensions: ["browser"], metrics: trafficMetrics },
  { id: "os", dimensions: ["operatingSystem"], metrics: trafficMetrics },
  { id: "languages", dimensions: ["language"], metrics: ["activeUsers", "sessions"] },
  { id: "newReturning", dimensions: ["newVsReturning"], metrics: ["activeUsers", "sessions", "engagementRate"] },
  { id: "hourly", dimensions: ["dayOfWeek", "hour"], metrics: ["sessions"], limit: 200 },
  // Demographics need Google signals in GA4; each report fails independently when unavailable or thresholded.
  { id: "ageGroups", dimensions: ["userAgeBracket"], metrics: ["activeUsers"] },
  { id: "genders", dimensions: ["userGender"], metrics: ["activeUsers"] },
  { id: "interests", dimensions: ["brandingInterest"], metrics: ["activeUsers"], limit: 20 },
  { id: "brands", dimensions: ["mobileDeviceBranding"], metrics: ["sessions", "activeUsers"] },
  { id: "screens", dimensions: ["screenResolution"], metrics: ["sessions"], limit: 20 },
  { id: "firstSources", dimensions: ["firstUserSourceMedium"], metrics: ["newUsers", "activeUsers"] },
  { id: "referrers", dimensions: ["pageReferrer"], metrics: ["screenPageViews", "activeUsers"], limit: 150 },
  { id: "journeys", dimensions: ["sessionSourceMedium", "landingPage"], metrics: ["sessions", "engagementRate"], limit: 150 },
  { id: "campaigns", dimensions: ["sessionCampaignName"], metrics: trafficMetrics },
  { id: "pages", dimensions: ["pagePath"], metrics: ["screenPageViews", "activeUsers", "userEngagementDuration"], limit: 250 },
  { id: "pagesPrevious", dimensions: ["pagePath"], metrics: ["screenPageViews"], previous: true, limit: 250 },
  { id: "landing", dimensions: ["landingPage"], metrics: ["sessions", "engagementRate", "bounceRate"], limit: 250 },
  { id: "events", dimensions: ["eventName"], metrics: ["eventCount", "totalUsers"], eventFilter: trackedEvents },
  { id: "eventsPrevious", dimensions: ["eventName"], metrics: ["eventCount"], eventFilter: trackedEvents, previous: true },
  { id: "allEvents", dimensions: ["eventName"], metrics: ["eventCount", "totalUsers"], limit: 60 },
  { id: "eventsToday", dimensions: ["eventName"], metrics: ["eventCount"], eventFilter: trackedEvents, range: "today", unfiltered: true },
  { id: "eventsLastSeen", dimensions: ["eventName", "date"], metrics: ["eventCount"], eventFilter: trackedEvents, range: "year", unfiltered: true, limit: 500 },
  { id: "leadDaily", dimensions: ["date"], metrics: ["eventCount"], eventFilter: contacts },
  { id: "leadPages", dimensions: ["pagePath", "eventName"], metrics: ["eventCount"], eventFilter: contacts, limit: 250 },
  { id: "leadSources", dimensions: ["sessionSourceMedium", "eventName"], metrics: ["eventCount"], eventFilter: contacts }
];
function gaRequest(definition, filters, period) {
  const expressions = [{ filter: { fieldName: "hostName", inListFilter: { values: ["hisanali.com", "www.hisanali.com"] } } }];
  if (filters.country && !definition.unfiltered) expressions.push({ filter: { fieldName: "countryId", stringFilter: { value: filters.country, matchType: "EXACT" } } });
  if (filters.device && !definition.unfiltered) expressions.push({ filter: { fieldName: "deviceCategory", stringFilter: { value: filters.device, matchType: "EXACT" } } });
  if (definition.eventFilter) expressions.push({ filter: { fieldName: "eventName", inListFilter: { values: definition.eventFilter } } });
  return {
    dateRanges: [definition.range === "today" ? { startDate: "today", endDate: "today" } : definition.range === "year" ? { startDate: "365daysAgo", endDate: "today" } : { startDate: definition.previous ? period.previousStart : period.startDate, endDate: definition.previous ? period.previousEnd : period.endDate }],
    dimensions: definition.dimensions.map((name) => ({ name })),
    metrics: definition.metrics.map((name) => ({ name })),
    ...expressions.length ? { dimensionFilter: { andGroup: { expressions } } } : {},
    orderBys: definition.dimensions.includes("date") ? [{ dimension: { dimensionName: "date" }, desc: definition.range === "year" }] : [{ metric: { metricName: definition.metrics[0] }, desc: true }],
    limit: definition.limit || 100,
    returnPropertyQuota: true
  };
}
function gaRows(result) {
  const dimensions = result.dimensionHeaders || [], metrics = result.metricHeaders || [];
  const rows = (result.rows || []).map((row) => Object.fromEntries([
    ...dimensions.map((header, index) => [header.name, row.dimensionValues[index].value]),
    ...metrics.map((header, index) => [header.name, Number(row.metricValues[index].value)])
  ]));
  return { rows, status: "ok", totalRows: result.rowCount || rows.length, limited: result.rowCount > rows.length, thresholded: result.metadata?.subjectToThresholding || !!result.metadata?.samplingMetadatas?.length || result.metadata?.dataLossFromOtherRow };
}
var realtimeDefinitions = [
  { id: "realtime", dimensions: [], metrics: ["activeUsers", "screenPageViews", "eventCount"] },
  { id: "liveMinutes", dimensions: ["minutesAgo"], metrics: ["activeUsers", "eventCount"] },
  { id: "livePages", dimensions: ["unifiedScreenName"], metrics: ["screenPageViews", "activeUsers"] },
  { id: "liveEvents", dimensions: ["eventName"], metrics: ["eventCount"] },
  { id: "liveCountries", dimensions: ["country", "countryId"], metrics: ["activeUsers"] },
  { id: "liveCities", dimensions: ["city", "country", "countryId"], metrics: ["activeUsers"] },
  { id: "liveDevices", dimensions: ["deviceCategory"], metrics: ["activeUsers"] }
];
async function loadRealtime(accessToken) {
  const deadline = AbortSignal.timeout(18e3);
  const entries = await limited(realtimeDefinitions.map((definition) => async () => [definition.id, await safe(async () => gaRows(await googlePost(
    `https://analyticsdata.googleapis.com/v1beta/properties/${configuration().property}:runRealtimeReport`,
    { dimensions: definition.dimensions.map((name) => ({ name })), metrics: definition.metrics.map((name) => ({ name })), minuteRanges: [{ startMinutesAgo: 29, endMinutesAgo: 0 }], limit: 100, returnPropertyQuota: true },
    accessToken,
    deadline
  )))]));
  return { mode: "live", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), datasets: Object.fromEntries(entries) };
}
function searchRequest(dimensions, filters, period, previous = false) {
  const rules = [];
  if (filters.country) rules.push({ dimension: "country", operator: "equals", expression: countryCodes[filters.country] });
  if (filters.device) rules.push({ dimension: "device", operator: "equals", expression: filters.device.toUpperCase() });
  return { startDate: previous ? period.previousStart : period.startDate, endDate: previous ? period.previousEnd : period.endDate, dimensions, type: "web", dataState: "final", rowLimit: 250, ...rules.length ? { dimensionFilterGroups: [{ filters: rules }] } : {} };
}
async function safe(run) {
  try {
    return await run();
  } catch (error) {
    return { rows: [], status: "error", error: error instanceof Error ? error.message : "Report unavailable." };
  }
}
async function limited(jobs, concurrency = 3) {
  let cursor = 0;
  const results = [];
  await Promise.all(Array.from({ length: Math.min(concurrency, jobs.length) }, async () => {
    while (cursor < jobs.length) {
      const index = cursor++;
      results[index] = await jobs[index]();
    }
  }));
  return results;
}
async function loadReports(accessToken, filters) {
  const config = configuration(), gaPeriod = periods(filters.days, 1), searchPeriod = periods(filters.days, 3);
  const deadline = AbortSignal.timeout(42e3);
  const gaWork = limited(definitions.map((definition) => async () => [definition.id, await safe(async () => gaRows(await googlePost(`https://analyticsdata.googleapis.com/v1beta/properties/${config.property}:runReport`, gaRequest(definition, filters, gaPeriod), accessToken, deadline)))]), 4);
  const searchDefinitions = [["searchSummary", []], ["searchPrevious", [], true], ["searchDaily", ["date"]], ["queries", ["query"]], ["queriesPrevious", ["query"], true], ["searchPages", ["page"]], ["searchPagesPrevious", ["page"], true], ["searchCountries", ["country"]], ["searchDevices", ["device"]]];
  const searchWork = limited(searchDefinitions.map(([id, dimensions, previous]) => async () => [id, await safe(async () => {
    const result = await googlePost(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(config.site)}/searchAnalytics/query`, searchRequest(dimensions, filters, searchPeriod, previous), accessToken, deadline);
    return { status: "ok", rows: (result.rows || []).map((row) => ({ ...Object.fromEntries(dimensions.map((key, index) => [key, row.keys[index]])), clicks: row.clicks, impressions: row.impressions, ctr: row.ctr, position: row.position })), limited: result.rows?.length === 250 };
  })]));
  const [entries, searchEntries] = await Promise.all([gaWork, searchWork]);
  return { mode: "live", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), filters, periods: { ga: gaPeriod, search: searchPeriod }, datasets: Object.fromEntries([...entries, ...searchEntries]) };
}

// app/insights/demo.ts
var countryNames = { OM: "Oman", AE: "United Arab Emirates", SA: "Saudi Arabia", QA: "Qatar", KW: "Kuwait", BH: "Bahrain", IN: "India" };
function demoReports(filters) {
  const ga = periods(filters.days, 1), search = periods(filters.days, 3);
  const scale = (filters.country ? 0.57 : 1) * (filters.device ? 0.64 : 1);
  const daily = Array.from({ length: filters.days }, (_, i) => {
    const date = /* @__PURE__ */ new Date(ga.startDate + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() + i);
    const sessions2 = Math.round((94 + i * 0.9 + 32 * Math.sin(i * 0.8) + (i % 7 === 4 ? 41 : 0)) * scale);
    return { date: date.toISOString().slice(0, 10).replaceAll("-", ""), sessions: sessions2, activeUsers: Math.round(sessions2 * 0.82), screenPageViews: Math.round(sessions2 * 1.83) };
  });
  const sessions = daily.reduce((total, row) => total + row.sessions, 0), views = daily.reduce((total, row) => total + row.screenPageViews, 0);
  const split = (total, shares2) => {
    let used = 0;
    return shares2.map((share, i) => {
      const value = i === shares2.length - 1 ? total - used : Math.round(total * share);
      used += value;
      return value;
    });
  };
  const datasets = {};
  const add = (id, rows) => {
    datasets[id] = { rows, status: "ok" };
  };
  const growth = [1.19, 1.42, 0.86, 1.05, 2.1, 0.74, 1.3, 0.95, 1.6];
  const summary = { activeUsers: Math.round(sessions * 0.76), newUsers: Math.round(sessions * 0.61), sessions, engagedSessions: Math.round(sessions * 0.682), screenPageViews: views, engagementRate: 0.682, userEngagementDuration: sessions * 74, averageSessionDuration: 118.4, screenPageViewsPerSession: views / sessions, bounceRate: 0.318 };
  add("summary", [summary]);
  add("previous", [{ ...summary, activeUsers: Math.round(summary.activeUsers / 1.16), newUsers: Math.round(summary.newUsers / 1.22), sessions: Math.round(sessions / 1.19), screenPageViews: Math.round(views / 1.14), engagementRate: 0.632, averageSessionDuration: 104.2, screenPageViewsPerSession: 1.76, bounceRate: 0.368 }]);
  add("daily", daily);
  add("dailyPrevious", daily.map((row, i) => {
    const date = /* @__PURE__ */ new Date(ga.previousStart + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() + i);
    return { date: date.toISOString().slice(0, 10).replaceAll("-", ""), sessions: Math.round(Number(row.sessions) / 1.19) };
  }));
  const breakdown = (id, field, labels, shares2, extra = () => ({})) => {
    const counts2 = split(sessions, shares2);
    add(id, counts2.map((count, i) => ({ [field]: labels[i], ...extra(i), sessions: count, activeUsers: Math.round(count * 0.83), engagementRate: 0.54 + i * 0.035 })));
    return counts2;
  };
  const previousOf = (id, field, labels, counts2, extra = () => ({})) => add(id, counts2.map((count, i) => ({ [field]: labels[i], ...extra(i), sessions: Math.round(count / growth[i % growth.length]) })));
  const channelLabels = ["Organic Search", "Direct", "Organic Social", "Referral", "Paid Search"];
  previousOf("channelsPrevious", "sessionDefaultChannelGroup", channelLabels, breakdown("channels", "sessionDefaultChannelGroup", channelLabels, [0.48, 0.24, 0.14, 0.09, 0.05]));
  const sourceLabels = ["google / organic", "(direct) / (none)", "instagram / social", "linkedin.com / referral", "google / cpc", "chatgpt.com / referral"];
  previousOf("sourcesPrevious", "sessionSourceMedium", sourceLabels, breakdown("sources", "sessionSourceMedium", sourceLabels, [0.46, 0.24, 0.14, 0.08, 0.05, 0.03]));
  const countryIds = filters.country ? [filters.country] : ["OM", "AE", "SA", "IN", "QA", "GB", "US", "KW", "BH", "DE"];
  const countryLabels = countryIds.map((id) => countryNames[id] || { GB: "United Kingdom", US: "United States", DE: "Germany" }[id]);
  const countryShares = filters.country ? [1] : [0.5, 0.14, 0.1, 0.09, 0.04, 0.04, 0.03, 0.02, 0.02, 0.02];
  previousOf("countriesPrevious", "country", countryLabels, breakdown("countries", "country", countryLabels, countryShares, (i) => ({ countryId: countryIds[i] })), (i) => ({ countryId: countryIds[i] }));
  breakdown("regions", "region", ["Muscat", "Dubai", "Riyadh Region", "Kerala", "Al Batinah North", "Doha"], [0.36, 0.14, 0.1, 0.09, 0.18, 0.13], (i) => ({ country: ["Oman", "United Arab Emirates", "Saudi Arabia", "India", "Oman", "Qatar"][i] }));
  const cities = [["Muscat", "Oman", "OM"], ["Seeb", "Oman", "OM"], ["Dubai", "United Arab Emirates", "AE"], ["Riyadh", "Saudi Arabia", "SA"], ["Sohar", "Oman", "OM"], ["Kozhikode", "India", "IN"], ["Doha", "Qatar", "QA"], ["London", "United Kingdom", "GB"], ["Abu Dhabi", "United Arab Emirates", "AE"], ["Bengaluru", "India", "IN"]];
  breakdown("cities", "city", cities.map((c) => c[0]), [0.3, 0.12, 0.11, 0.09, 0.08, 0.07, 0.06, 0.06, 0.06, 0.05], (i) => ({ country: cities[i][1], countryId: cities[i][2] }));
  breakdown("devices", "deviceCategory", filters.device ? [filters.device] : ["mobile", "desktop", "tablet"], filters.device ? [1] : [0.64, 0.32, 0.04]);
  breakdown("browsers", "browser", ["Chrome", "Safari", "Edge", "Firefox", "Samsung Internet"], [0.55, 0.29, 0.08, 0.04, 0.04]);
  breakdown("os", "operatingSystem", ["Android", "iOS", "Windows", "Macintosh", "Linux"], [0.41, 0.3, 0.19, 0.08, 0.02]);
  breakdown("campaigns", "sessionCampaignName", ["(organic)", "(direct)", "portfolio-launch", "oman-seo-guide"], [0.48, 0.24, 0.18, 0.1]);
  add("languages", split(sessions, [0.74, 0.15, 0.04, 0.04, 0.03]).map((count, i) => ({ language: ["English", "Arabic", "Hindi", "Malayalam", "French"][i], sessions: count, activeUsers: Math.round(count * 0.82) })));
  add("newReturning", split(sessions, [0.63, 0.37]).map((count, i) => ({ newVsReturning: ["new", "returning"][i], sessions: count, activeUsers: Math.round(count * (i ? 0.55 : 0.9)), engagementRate: i ? 0.78 : 0.62 })));
  add("hourly", Array.from({ length: 7 * 24 }, (_, i) => {
    const day = Math.floor(i / 24), hour = i % 24;
    const curve = Math.max(0.05, Math.exp(-((hour - 10) ** 2) / 8) + 0.8 * Math.exp(-((hour - 21) ** 2) / 6) + 0.12);
    return { dayOfWeek: String(day), hour: String(hour).padStart(2, "0"), sessions: Math.round(sessions / 168 * curve * (day === 5 ? 0.55 : day === 6 ? 0.75 : 1.12) * 1.6) };
  }));
  add("ageGroups", split(summary.activeUsers, [0.09, 0.38, 0.29, 0.14, 0.07, 0.03]).map((activeUsers, i) => ({ userAgeBracket: ["18-24", "25-34", "35-44", "45-54", "55-64", "65+"][i], activeUsers })));
  add("genders", split(summary.activeUsers, [0.66, 0.34]).map((activeUsers, i) => ({ userGender: ["male", "female"][i], activeUsers })));
  add("interests", ["Technology/Technophiles", "Business Professionals", "Shoppers/Value Shoppers", "Media & Entertainment/Movie Lovers", "Travel/Business Travelers", "Food & Dining/Coffee Shop Regulars", "Sports & Fitness/Health & Fitness Buffs", "Lifestyles & Hobbies/Business Professionals"].map((brandingInterest, i) => ({ brandingInterest, activeUsers: Math.round(summary.activeUsers * (0.34 - i * 0.035)) })));
  breakdown("brands", "mobileDeviceBranding", ["Apple", "Samsung", "Xiaomi", "Huawei", "Google", "OnePlus"], [0.42, 0.27, 0.12, 0.08, 0.06, 0.05]);
  breakdown("screens", "screenResolution", ["390x844", "1920x1080", "393x873", "1536x864", "412x915", "1440x900"], [0.24, 0.2, 0.17, 0.15, 0.13, 0.11]);
  add("firstSources", split(summary.activeUsers, [0.47, 0.26, 0.13, 0.09, 0.05]).map((activeUsers, i) => ({ firstUserSourceMedium: ["google / organic", "(direct) / (none)", "instagram / social", "linkedin.com / referral", "chatgpt.com / referral"][i], newUsers: Math.round(activeUsers * 0.8), activeUsers })));
  add("referrers", ["https://www.google.com/", "https://www.linkedin.com/", "https://l.instagram.com/", "https://chatgpt.com/", "https://www.bing.com/", "https://hisanali.com/", "https://www.facebook.com/", "https://duckduckgo.com/"].map((pageReferrer, i) => ({ pageReferrer, screenPageViews: Math.round(views * [0.3, 0.07, 0.06, 0.04, 0.03, 0.25, 0.02, 0.01][i]), activeUsers: Math.round(summary.activeUsers * [0.32, 0.06, 0.06, 0.04, 0.02, 0.2, 0.02, 0.01][i]) })));
  add("journeys", ["google / organic", "(direct) / (none)", "instagram / social", "linkedin.com / referral"].flatMap((source, i) => ["/", "/seo-expert-oman/", "/gcc/", "/blog/hire-digital-marketer-oman/"].map((landingPage, j) => ({ sessionSourceMedium: source, landingPage, sessions: Math.round(sessions * [0.46, 0.24, 0.14, 0.08][i] * [0.3, 0.35, 0.2, 0.15][(i + j) % 4]), engagementRate: 0.55 + (i * 3 + j) % 7 * 0.04 }))).sort((a, b) => b.sessions - a.sessions));
  const paths = ["/", "/seo-expert-oman/", "/gcc/", "/blog/hire-digital-marketer-oman/", "/contact/", "/resources/oman-marketing-calendar-2027/"];
  const shares = [0.29, 0.23, 0.18, 0.14, 0.1, 0.06];
  const pageViews = split(views, shares);
  add("pages", pageViews.map((count, i) => ({ pagePath: paths[i], screenPageViews: count, activeUsers: Math.round(count / 1.4), userEngagementDuration: count * (39 + i * 7) })));
  add("pagesPrevious", pageViews.map((count, i) => ({ pagePath: paths[i], screenPageViews: Math.round(count / growth[(i + 2) % growth.length]) })));
  add("landing", split(sessions, shares).map((count, i) => ({ landingPage: paths[i], sessions: count, engagementRate: 0.61 + i * 0.025, bounceRate: 0.39 - i * 0.025 })));
  const counts = [Math.round(sessions * 0.021), Math.round(sessions * 7e-3), Math.round(sessions * 4e-3), Math.round(sessions * 3e-3), Math.round(sessions * 0.024), Math.round(sessions * 0.016), Math.round(sessions * 9e-3)];
  add("events", trackedEvents.map((eventName, i) => ({ eventName, eventCount: counts[i], totalUsers: Math.round(counts[i] * 0.84) })));
  add("eventsPrevious", trackedEvents.map((eventName, i) => ({ eventName, eventCount: Math.round(counts[i] * 0.78) })));
  add("allEvents", [["page_view", views], ["user_engagement", Math.round(sessions * 1.4)], ["session_start", sessions], ["scroll", Math.round(views * 0.46)], ["first_visit", summary.newUsers], ["click", Math.round(sessions * 0.21)], ...trackedEvents.map((name, i) => [name, counts[i]])].map(([eventName, eventCount]) => ({ eventName, eventCount, totalUsers: Math.round(Number(eventCount) * 0.7) })).sort((a, b) => Number(b.eventCount) - Number(a.eventCount)));
  add("eventsToday", [{ eventName: "lead_whatsapp", eventCount: 2 }, { eventName: "cta_contact", eventCount: 3 }, { eventName: "file_download", eventCount: 1 }]);
  add("eventsLastSeen", trackedEvents.filter((name) => name !== "lead_phone").map((eventName, i) => ({ eventName, date: ga.endDate.replaceAll("-", ""), eventCount: 1 + i })));
  const leadCount = counts.slice(0, 4).reduce((a, b) => a + b, 0);
  add("leadDaily", split(leadCount, daily.map((row) => row.sessions / sessions)).map((eventCount, i) => ({ date: daily[i].date, eventCount })));
  add("leadPages", contacts.flatMap((eventName, i) => split(counts[i], shares).map((eventCount, j) => ({ pagePath: paths[j], eventName, eventCount }))));
  add("leadSources", contacts.flatMap((eventName, i) => split(counts[i], [0.52, 0.28, 0.2]).map((eventCount, j) => ({ sessionSourceMedium: ["google / organic", "(direct) / (none)", "instagram / social"][j], eventName, eventCount }))));
  const clicks = Math.round(sessions * 0.52), impressions = Math.round(clicks / 0.047);
  add("searchSummary", [{ clicks, impressions, ctr: clicks / impressions, position: 12.4 }]);
  add("searchPrevious", [{ clicks: Math.round(clicks / 1.24), impressions: Math.round(impressions / 1.17), ctr: 0.044, position: 15.1 }]);
  add("searchDaily", split(clicks, daily.map((row) => row.sessions / sessions)).map((count, i) => {
    const date = /* @__PURE__ */ new Date(search.startDate + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() + i);
    return { date: date.toISOString().slice(0, 10), clicks: count, impressions: Math.round(count / 0.047) };
  }));
  const searchRows = (field, labels, previous = false) => labels.map((label, i) => {
    const position = [3.1, 6.8, 1.2, 9.4, 14.2, 7.6, 18.5, 11.3, 4.4, 22.8][i % 10], ctr = [0.12, 0.028, 0.41, 0.018, 9e-3, 0.022, 6e-3, 0.011, 0.07, 4e-3][i % 10];
    const shown = Math.round(impressions * [0.08, 0.14, 0.02, 0.12, 0.09, 0.07, 0.1, 0.06, 0.04, 0.05][i % 10]), count = Math.round(shown * ctr);
    const factor = previous ? growth[(i + 4) % growth.length] : 1;
    return { [field]: label, clicks: Math.round(count / factor), impressions: Math.round(shown / factor), ctr, position: previous ? position + 2.4 - i % 3 : position };
  });
  const queries = ["digital marketing consultant oman", "seo expert oman", "hisan ali", "digital marketer muscat", "gcc digital marketing", "google ads agency oman", "social media marketing oman", "freelance marketer muscat", "oman marketing calendar 2027", "website design oman"];
  add("queries", searchRows("query", queries));
  add("queriesPrevious", searchRows("query", queries, true));
  add("searchPages", searchRows("page", paths.map((path) => "https://hisanali.com" + path)));
  add("searchPagesPrevious", searchRows("page", paths.map((path) => "https://hisanali.com" + path), true));
  add("searchCountries", searchRows("country", filters.country ? [filters.country] : ["omn", "are", "sau", "ind"]));
  add("searchDevices", searchRows("device", filters.device ? [filters.device] : ["MOBILE", "DESKTOP", "TABLET"]));
  return { mode: "demo", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), filters, periods: { ga, search }, datasets };
}
function demoRealtime() {
  const datasets = {};
  const add = (id, rows) => {
    datasets[id] = { status: "ok", rows };
  };
  add("realtime", [{ activeUsers: 9, screenPageViews: 27, eventCount: 74 }]);
  add("liveMinutes", [{ minutesAgo: "01", activeUsers: 3, eventCount: 12 }, { minutesAgo: "02", activeUsers: 2, eventCount: 10 }, { minutesAgo: "06", activeUsers: 3, eventCount: 17 }, { minutesAgo: "09", activeUsers: 1, eventCount: 4 }, { minutesAgo: "12", activeUsers: 2, eventCount: 15 }, { minutesAgo: "18", activeUsers: 2, eventCount: 12 }, { minutesAgo: "23", activeUsers: 1, eventCount: 6 }, { minutesAgo: "26", activeUsers: 1, eventCount: 10 }]);
  add("livePages", [{ unifiedScreenName: "Hisan Ali \u2014 Digital Marketing Consultant", screenPageViews: 12, activeUsers: 5 }, { unifiedScreenName: "SEO Expert Oman", screenPageViews: 8, activeUsers: 3 }, { unifiedScreenName: "GCC Digital Marketing", screenPageViews: 4, activeUsers: 2 }, { unifiedScreenName: "Contact", screenPageViews: 3, activeUsers: 1 }]);
  add("liveEvents", [{ eventName: "page_view", eventCount: 27 }, { eventName: "user_engagement", eventCount: 22 }, { eventName: "scroll", eventCount: 15 }, { eventName: "lead_whatsapp", eventCount: 5 }, { eventName: "lead_email", eventCount: 2 }]);
  add("liveCountries", [{ country: "Oman", countryId: "OM", activeUsers: 5 }, { country: "United Arab Emirates", countryId: "AE", activeUsers: 2 }, { country: "India", countryId: "IN", activeUsers: 1 }, { country: "United Kingdom", countryId: "GB", activeUsers: 1 }]);
  add("liveCities", [{ city: "Muscat", country: "Oman", countryId: "OM", activeUsers: 3 }, { city: "Seeb", country: "Oman", countryId: "OM", activeUsers: 1 }, { city: "Sohar", country: "Oman", countryId: "OM", activeUsers: 1 }, { city: "Dubai", country: "United Arab Emirates", countryId: "AE", activeUsers: 2 }, { city: "Kozhikode", country: "India", countryId: "IN", activeUsers: 1 }, { city: "London", country: "United Kingdom", countryId: "GB", activeUsers: 1 }]);
  add("liveDevices", [{ deviceCategory: "mobile", activeUsers: 6 }, { deviceCategory: "desktop", activeUsers: 3 }]);
  return { mode: "demo", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), datasets };
}

// app/insights/activity.ts
async function database(rpc, body) {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Activity storage is not configured.");
  const response = await fetch(`${url}/rest/v1/rpc/${rpc}`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(8e3), cache: "no-store" });
  if (!response.ok) throw new Error("Activity storage is temporarily unavailable.");
  return response.json();
}
async function loadActivity() {
  return database("portfolio_read_activity", {});
}
async function loadJourneys(visit) {
  if (visit && !/^[0-9a-f-]{36}$/i.test(visit)) throw new Error("Invalid visit.");
  return database("portfolio_read_journeys", { visit });
}

// app/templates-catalog.ts
var templates = [
  {
    slug: "lawha-builder",
    name: "Website Builder",
    type: "app",
    business: "software",
    kind: "Online tool",
    look: "Build your own site by drag and drop",
    style: "minimal",
    tags: ["Tool", "Drag and drop", "Saves online"],
    line: "A website builder that runs in the browser: drag sections and blocks onto the page, type straight on it, add pages, restyle everything, then download the site or share it by link.",
    text: "The page being built sits in the middle on a real phone, tablet or laptop frame, with sections and blocks to drag in on the left and settings on the right. Click any text to rewrite it where it stands, with bold, italic and links. Fourteen section types (hero, about, services, steps, gallery, reviews, numbers, questions, prices, contact and more) each come in a few layouts, and a blank section takes headings, text, buttons, pictures and lists in up to three columns. Pictures upload from the device and can be moved and zoomed inside their frame; a logo, the menu and the footer are shared by every page. A site can have up to eight pages that link to each other, and one Style panel changes colours, fonts, corners, spacing and text size everywhere, including a right-to-left Arabic mode. Five ready-made sites give a head start. Everything undoes, and the work is kept in the browser. When it is done, the site downloads as plain HTML files, or is saved online behind a private link that opens the same design on another device.",
    features: ["Drag sections and blocks onto the page, and reorder them by their handles", "Edit any text in place, with bold, italic and links", "Fourteen section types with several layouts each, plus free-form columns", "Upload pictures and a logo; move and zoom photos inside their frames", "Up to eight pages with a shared header, menu and footer", "Seven colour palettes, nine font pairs, corners, spacing and text size", "Arabic, right to left, with Arabic fonts", "Five ready-made sites to start from", "Preview on phone, tablet and laptop; undo and redo for everything", "Download as HTML files, or save online and share by link"],
    sections: ["Add", "Pages", "Style", "Templates", "Preview", "Finish"],
    palette: [["#f1f1ee", "Workbench"], ["#14171f", "Ink"], ["#2457f5", "Signal blue"], ["#ffffff", "Panel"]],
    fonts: [["Instrument Sans", "The editor"], ["Fraunces", "Default headings"], ["Figtree", "Default text"]],
    tone: "#f1f1ee",
    ink: "#2457f5"
  },
  {
    slug: "sidra-tailors",
    name: "Sidra Tailors",
    type: "app",
    business: "retail",
    kind: "Tailor shop",
    look: "Made-to-measure designer in 3D",
    style: "3d",
    tags: ["Tool", "Live 3D garment", "Live price"],
    line: "A dishdasha and abaya designer: pick the style, cloth and details, enter your measurements, and watch a 3D garment and the price change as you go.",
    text: "The garment stands on a tailor's form in a 3D tailor's shop (walnut shelves of folded cloth, a brass rail of finished pieces, a wool rug, window light through a carved screen) on one side and the order book sits on the other. Drag to turn it round. Every choice rebuilds it straight away: four dishdasha styles (Omani, Emirati, Saudi, Kuwaiti) and three abaya cuts, seven cloths, the colour, the embroidery and its thread, the tassel, cuffs, buttons and pockets, or sleeves, lace, crystals and a matching sheila. The camera moves in close to the part you are changing, and the cloth is cut to the numbers: real folds, real shadows, a woven surface. Measurements start from your height and build, then you fine-tune each one while a ruler shows where it is taken and the cut follows the numbers. The last step is a tailor's order slip with every line priced in OMR, a discount for three or more, express stitching, ready dates that skip Friday, and collection or delivery. The design is saved in the page link, so a customer can send it to the family before ordering.",
    features: ["A 3D garment built live from your choices, on a tailor's form you can turn", "Four dishdasha styles and three abaya cuts", "Cloth, colour, embroidery, tassel, cuffs, buttons, trims and a matching kumma or sheila", "Zooms to the neck, sleeve or hem as you change it", "Measurements from your height, then fine-tuned in cm or inches with a ruler on the garment", "A priced order slip in OMR with ready dates, express and delivery", "A link that brings the same design back", "Works on a phone with the garment pinned at the top"],
    sections: ["Style", "Cloth", "Details", "Fit", "Order"],
    palette: [["#e9e4da", "Plaster"], ["#1f1d1a", "Ink"], ["#1e4a3b", "Bottle green"], ["#8a6a3a", "Brass"]],
    fonts: [["Newsreader", "Headings"], ["Hanken Grotesk", "Everything else"], ["Noto Naskh Arabic", "Arabic name"]],
    tone: "#e9e4da",
    ink: "#1e4a3b"
  },
  {
    slug: "fanoos-home",
    name: "Fanoos Home",
    type: "app",
    business: "software",
    kind: "Smart home app",
    look: "Phone app beside a live 3D villa",
    style: "3d",
    tags: ["App", "Live 3D villa", "Day and night"],
    line: "A real-feeling smart home app on a phone, next to a 3D villa that changes the moment you tap.",
    text: "On a laptop the app sits in a phone beside a live 3D model of the villa; on a phone it is the whole screen, with the villa at the top of Home. The house is built like an architectural model: plaster walls with windows and linen curtains, oak and marble floors, a majlis with low seating and brass lanterns, beds, a kitchen, a sunken pool, a pergola, palms and a solar carport. Walls between you and the room you are looking at drop to a low section, so you can always see in. The app works like the one on your phone: device tiles you tap to switch and press to open, bottom sheets with a tall brightness slider, warm-to-daylight colour, an AC dial and curtain control, and scenes like Film or Goodnight that ripple through the house. Scrub the time of day and the sun moves, shadows turn, windows glow at dusk and the garden lights itself. Energy charts the day against the solar panels, Security has a drawn gate camera where a courier rings, and Install ends with an OMR quote and a home visit booking.",
    features: ["A live 3D villa: drag to look around, tap a room to go in", "Device tiles: tap to switch, press for a bottom sheet", "A tall brightness slider, light colour from candle to daylight, an AC dial with fan modes and curtains you open by the percent", "Scenes and five automations that run as the day plays", "A time of day control: the sun moves, shadows turn, rooms glow at night", "Energy against solar with the biggest users and a bill estimate", "Gate camera with a courier at the bell, door locks and a three-mode alarm", "Install planner with an OMR quote and a home visit booking"],
    sections: ["Home", "Automations", "Energy", "Security", "Install"],
    palette: [["#f3f2ef", "Warm white"], ["#1c1c1e", "Ink"], ["#d9761c", "Lantern orange"], ["#0a84ff", "Cool blue"]],
    fonts: [["Inter", "Everything in the app"]],
    tone: "#f3f2ef",
    ink: "#d9761c"
  },
  {
    slug: "nagham-keys",
    name: "Nagham Keys",
    type: "website",
    business: "education",
    kind: "Music school",
    look: "Toy keyboard you can play",
    style: "playful",
    tags: ["A piano you can play", "Records and teaches", "Six instrument sounds"],
    line: "A real piano on the page: six sounds, drum beats, recording, and tunes it teaches you key by key.",
    text: "The page is a chunky plastic school keyboard on a yellow poster, with a small green screen, faders and rubber buttons. Visitors play it with the mouse, the computer keyboard or several fingers on a phone, and every sound is made in the browser with no audio files to load. They can change the instrument, hold the sustain pedal, add room echo, light up a scale, turn one key into a chord, play over a drum beat, record a take and loop it, or let the page teach them a tune one glowing key at a time. Lessons and prices sit right under the keys.",
    features: ["A piano played by mouse, computer keyboard or many fingers at once", "Six sounds: grand piano, electric piano, organ, soft strings, music box, plucked", "Sustain pedal, room echo, octave shift and volume", "Scale lights (including Hijaz), one-key chords and key names", "Four drum beats, a metronome and a tempo slider", "Record, play back and loop, plus four tunes it can teach or play"],
    sections: ["The piano", "Lessons", "Visit"],
    palette: [["#f5c518", "Poster yellow"], ["#141414", "Ink"], ["#e9e6dc", "Keyboard plastic"], ["#d8361f", "Felt red"]],
    fonts: [["Bricolage Grotesque", "Headings"], ["Instrument Sans", "Text"], ["VT323", "Screen"], ["Caveat", "Handwritten notes"]],
    tone: "#f5c518",
    ink: "#141414"
  },
  {
    slug: "dawwar-clay",
    name: "Dawwar",
    type: "website",
    business: "leisure",
    kind: "Pottery studio",
    look: "3D pottery wheel",
    style: "3d",
    tags: ["3D you shape yourself", "Class booking", "Arabic switch"],
    line: "Throw a pot on a spinning 3D wheel, glaze it, fire it, then book a class with it.",
    text: "The page opens on a potter's wheel with wet clay turning on it. Drag the wall in or out, pull the rim up, and the pot changes under your hands while its height, width and volume are measured live. Lean it out too far and it collapses, as real clay does. Pick a glaze, fire it in three seconds and take the finished pot into a class booking.",
    features: ["A 3D wheel where visitors shape the clay by dragging it", "Live measurements: height, width, how much it holds, clay weight", "Wet clay that wobbles and collapses if it leans too far", "Six glazes with a kiln firing, and the pot shrinks as real stoneware does", "Class booking in OMR that carries the visitor's own pot", "English and Arabic switch, and a drawn version where 3D is not available"],
    sections: ["The wheel", "How it goes", "Classes", "Shapes to try", "Book", "Visit"],
    palette: [["#1d1815", "Studio dark"], ["#dfe9df", "Celadon page"], ["#2440b8", "Cobalt"], ["#f2a03d", "Kiln glow"]],
    fonts: [["Familjen Grotesk", "Headings and text"], ["Courier Prime", "Kiln tags"], ["IBM Plex Sans Arabic", "Arabic"]],
    tone: "#3a2418",
    ink: "#f2a03d"
  },
  {
    slug: "lujain-reef",
    name: "Lujain Reef",
    type: "website",
    business: "hospitality",
    kind: "Dive resort",
    look: "Cinematic 3D dive",
    style: "cinematic",
    tags: ["3D scroll film", "Pick your table", "Arabic switch"],
    line: "Dive from an island resort to a glass dome on the seabed, then pick your table.",
    text: "Scroll from golden hour above a turquoise lagoon, past the jetty and dive boat, down through the surface and along a living reef to a glass-domed restaurant fourteen metres down. Tap any table to sit at it and see its real view through the glass, then book dinner, dives and courses.",
    features: ["A 3D scroll film from above the island to a restaurant on the seabed", "A living reef with schools of fish, rays and light from the surface", "Tap a table in 3D and see its real view through the glass", "Dinner booking with sittings, menus and a live OMR total", "Dives and courses, villas, a dive site map and conditions by month", "English and Arabic switch"],
    sections: ["The dive", "Dine below", "Dives and courses", "Villas", "Dive sites", "Conditions"],
    palette: [["#04192b", "Abyss navy"], ["#2ec4c0", "Lagoon turquoise"], ["#f0a868", "Golden-hour coral"], ["#f4ede1", "Pearl sand"]],
    fonts: [["Gloock", "Headings"], ["Mulish", "Text"], ["El Messiri", "Arabic headings"], ["Vazirmatn", "Arabic text"]],
    tone: "#0b3a52",
    ink: "#2ec4c0"
  },
  {
    slug: "saat-atelier",
    name: "Saat Atelier",
    type: "shop",
    business: "retail",
    kind: "Watchmaker",
    look: "3D watch film and configurator",
    style: "3d",
    tags: ["Online shop", "3D configurator", "Arabic switch"],
    line: "Scroll in through the crystal to the ticking movement, then build your own watch.",
    text: "A watch rests on a leather tray under a spotlight. Scroll and the camera circles the case, pushes in through the sapphire crystal, lifts the dial to show the movement ticking, takes every layer apart and turns to the engraved rotor. Then build your own in 3D and check out.",
    features: ["A 3D scroll film from the case to the beating movement", "An exploded view of every part, layer by layer", "Build your watch in 3D: metal, dial, numerals, hands, strap", "Caseback engraving drawn onto the 3D watch, and a wrist view", "Shop, bag and checkout with boutique pickup and fitting", "English and Arabic switch, with Arabic-Indic numerals"],
    sections: ["The film", "Collection", "Build yours", "Calibre", "Servicing", "Visit"],
    palette: [["#0e0d0c", "Obsidian"], ["#efe7d8", "Parchment"], ["#c9a56a", "Champagne gold"], ["#16233f", "Midnight dial"]],
    fonts: [["Gilda Display", "Headings and numerals"], ["Work Sans", "Text"], ["Amiri", "Arabic"]],
    tone: "#1c1a17",
    ink: "#c9a56a"
  },
  {
    slug: "husn-noor",
    name: "Husn Al Noor",
    type: "website",
    business: "culture",
    kind: "Heritage museum",
    look: "3D heritage walk-through",
    style: "3d",
    tags: ["3D walk-through", "Timed tickets", "Arabic switch"],
    line: "Walk into a fort at golden hour and pick a piece of the collection up.",
    text: "Scroll across the oasis road as the light turns gold, through a carved teak gate that swings open, across the courtyard and up into a lantern-lit tower. Lift any piece out of its case and turn it in your hands, then climb to the roof as night falls and book a timed ticket.",
    features: ["A 3D walk from the desert approach to the rooftop at night", "Carved gate doors that swing open as you scroll", "Lift five objects out of their cases and turn them in 3D", "Timed tickets with guided tour or audio guide", "Events, school visits and a plan-your-visit guide", "English and Arabic switch, written for both"],
    sections: ["The walk", "Tickets", "Collection", "What's on", "Story", "Visit"],
    palette: [["#e8d2ae", "Sarooj plaster"], ["#9a4a26", "Fort clay"], ["#f2a93b", "Lantern amber"], ["#141833", "Night indigo"]],
    fonts: [["Alegreya", "Headings"], ["Alegreya Sans", "Text"], ["Amiri", "Arabic headings"], ["Noto Naskh Arabic", "Arabic text"]],
    tone: "#4a2a18",
    ink: "#f2a93b"
  },
  {
    slug: "tannour-table",
    name: "Tannour",
    type: "website",
    business: "food",
    kind: "Chef's table restaurant",
    look: "3D fire-lit kitchen",
    style: "cinematic",
    tags: ["3D scroll film", "3D tasting menu", "Seat booking"],
    line: "Walk from the street into a fire-lit kitchen, then watch each course plate itself.",
    text: "Scroll from a quiet Muscat street through a glowing door, across the dining room and past the pass to a clay tannour oven, where the first course plates itself. Step through a seven-course menu in 3D that changes for dietary needs, pick a seat at the ten-seat counter and reserve.",
    features: ["A 3D scroll film from the street to the open kitchen", "A seven-course tasting menu in 3D you can turn", "Dishes that change for vegetarian, no nuts or no shellfish", "Pick your seat at the ten-seat counter in 3D", "Reservation with sittings, pairings and a live OMR total", "English and Arabic switch"],
    sections: ["The film", "Tasting menu", "Reserve", "The tannour", "Private room", "Gift cards"],
    palette: [["#121315", "Basalt"], ["#f2ebe0", "Linen"], ["#a9482b", "Clay"], ["#c9a05a", "Brass"]],
    fonts: [["Gloock", "Headings"], ["Schibsted Grotesk", "Text"], ["Markazi Text", "Arabic"]],
    tone: "#2a1610",
    ink: "#e8833a"
  },
  {
    slug: "falak-air",
    name: "Falak Airways",
    type: "website",
    business: "travel",
    kind: "Airline",
    look: "Cinematic 3D flight",
    style: "3d",
    tags: ["3D scroll film", "Seat selection", "Booking flow"],
    line: "Scroll from the sky through a window into the cabin, then pick your seat.",
    text: "Scroll and the camera flies alongside the aircraft at dusk, glides in through a window and walks the Business and Economy cabins. In the cutaway cabin any seat can be tapped to open it in 3D, from flat bed to tray table, and the chosen seat carries into a four-step booking that ends in a boarding pass.",
    features: ["A 3D scroll film from above the clouds, through a window, into the cabin", "72 seats you can open in 3D or pick on an accessible seat plan", "Window, aisle, extra legroom and Business filters", "Booking with fares, passengers, review and a drawn boarding pass", "Route map, cabin experience, loyalty club and flight status", "English and Arabic switch"],
    sections: ["The film", "Book", "Destinations", "Experience", "Falak Club", "Flight status"],
    palette: [["#0a1030", "Midnight"], ["#1b2a6b", "Twilight"], ["#f4efe6", "Pearl"], ["#d8b97f", "Champagne"]],
    fonts: [["Encode Sans Expanded", "Headings"], ["Outfit", "Text"], ["Red Hat Mono", "Codes and prices"], ["Almarai", "Arabic"]],
    tone: "#1b2a6b",
    ink: "#d8b97f"
  },
  {
    slug: "manara-heights",
    name: "Manara Heights",
    type: "website",
    business: "property",
    kind: "Apartment building",
    look: "3D walk-in apartments",
    style: "3d",
    tags: ["3D walk-through", "Live availability", "Arabic switch"],
    line: "A glowing tower you scroll up, then walk into an apartment.",
    text: "Lit windows are homes still for sale. Scroll up the building at blue hour, glide through a lit window and walk room to room inside a furnished apartment, switching lights, finishes and day or night as you go. Then floor plans, a floor picker, a payment plan and viewing booking.",
    features: ["3D tower where lit windows are apartments for sale", "Scroll through the glass into a furnished apartment", "Light switches, day and night, curtains and three finishes", "Five apartment types with drawn floor plans and a floor picker", "Payment plan calculator and viewing booking", "English and Arabic switch"],
    sections: ["The tour", "Apartments", "Floors", "Payment plan", "Location", "Book a viewing"],
    palette: [["#0c1730", "Dusk navy"], ["#ede4d3", "Sand"], ["#1f6d69", "Lagoon teal"], ["#ffc47a", "Window glow"]],
    fonts: [["Outfit", "Headings"], ["Readex Pro", "Text and Arabic"]],
    tone: "#1a2a4a",
    ink: "#ffc47a"
  },
  {
    slug: "sahra-retreat",
    name: "Sahra Retreat",
    type: "website",
    business: "hospitality",
    kind: "Desert resort",
    look: "Cinematic and immersive",
    style: "cinematic",
    tags: ["3D scroll film", "Arabic switch", "Live booking"],
    line: "A desert camp site that plays like a film, from sunset to stars.",
    text: "Scroll and the sun sets over real-time 3D dunes, the stars come out and the camera glides into camp. Guests pick a tent or villa, add experiences, explore tonight\u2019s sky and book with a live price, in English or Arabic.",
    features: ["3D dunes that turn from sunset to starry night as you scroll", "Tent and villa picker with nightly rates and what\u2019s included", "Experiences and spa treatments you add to your stay", "Live star map of tonight\u2019s sky with Arabic star names", "Booking with a date calendar, availability and a live OMR total", "English and Arabic switch with right-to-left layout"],
    sections: ["The film", "Tents and villas", "Experiences", "Tonight\u2019s sky", "Dining", "Spa", "Booking"],
    palette: [["#f3a86f", "Apricot dusk"], ["#1d1a4a", "Indigo night"], ["#0b0a22", "Midnight"], ["#f7f0e3", "Starlight"]],
    fonts: [["Italiana", "Headings"], ["Albert Sans", "Text"], ["Reem Kufi", "Arabic headings"], ["Tajawal", "Arabic text"]],
    tone: "#3a2440",
    ink: "#f3a86f"
  },
  {
    slug: "lulu-salon",
    name: "Lulu",
    type: "app",
    business: "beauty",
    kind: "Salon booking app",
    look: "Soft 3D clay",
    style: "clay",
    tags: ["App", "Try a look", "Booking"],
    line: "A squishy pastel salon app where you try a look, then book it.",
    text: "Clients try nail shapes, hair colours and lip shades on a drawn hand and face, then book that look in one tap with the right stylist and time. Glossy 3D clay shapes squish when tapped, and on a laptop it becomes a full web app.",
    features: ["Try a look: nails, hair, lips and brows that change live", "Book a saved look in one tap with the right stylist", "Services, stylists, a 14-day strip and real time slots", "Visits with reschedule, cancel and book again", "Loyalty pearls and a gift card designer", "3D clay shapes that squish when tapped"],
    sections: ["Welcome", "Home", "Book", "Try a look", "Visits", "Profile"],
    palette: [["#c8b4f4", "Lilac clay"], ["#ffc4a3", "Peach clay"], ["#b2e8d2", "Mint clay"], ["#fcf8f5", "Pearl"]],
    fonts: [["Bagel Fat One", "Headings and numbers"], ["Rubik", "App text"]],
    tone: "#e6dcfb",
    ink: "#6a4bd1"
  },
  {
    slug: "kinetic-press",
    name: "Kinetic Press",
    type: "app",
    business: "design",
    kind: "Motion studio",
    look: "Kinetic poster archive",
    style: "motion",
    tags: ["Poster archive", "Motion editor", "Video export"],
    line: "Turn a still print into a moving edition.",
    text: "Browse nine original poster editions, direct seven motion scores, import your own artwork and export a still or a four-second loop.",
    features: ["Nine original prints and seven motion scores", "Scroll-driven print archive and interactive optical effects", "Local image import, titles, paper colours and playback speed", "Square, portrait and widescreen PNG or motion exports", "Counting loader, chapter rail, and headings whose letters scatter and assemble", "Prices that roll like a counter when you switch quantity"],
    sections: ["Archive", "Motion scores", "Cutting table", "Direction desk", "Output room", "Prices"],
    palette: [["#f5f5f7", "Stock"], ["#171719", "Ink"], ["#ecff59", "Acid"]],
    fonts: [["Geist", "Display and interface"]],
    tone: "#f5f5f7",
    ink: "#171719"
  },
  {
    slug: "qamar-motors",
    name: "Qamar Motors",
    type: "website",
    business: "automotive",
    kind: "Car rental",
    look: "3D showroom",
    style: "3d",
    tags: ["3D configurator", "Rental builder", "Lease calculator"],
    line: "A night showroom where you spec a 3D car, then rent it.",
    text: "A real-time 3D car you can turn, repaint, change the wheels and switch the lights on. Below it, a fleet with compare, a step-by-step rental builder that totals the price in OMR as you go, and a lease calculator with an animated chart.",
    features: ["3D car you can turn, repaint and light up", "Wheels, interior and four camera views", "Fleet filters and a side-by-side compare", "Rental builder with insurance, extras and a live OMR total", "Lease calculator with an animated chart", "Branches with open-now status and a chat button"],
    sections: ["3D showroom", "Fleet and compare", "Rent", "Lease", "Branches", "Questions"],
    palette: [["#0b0d10", "Graphite"], ["#2a3038", "Gunmetal"], ["#d5dbe3", "Chrome silver"], ["#ff5b2e", "Ignition orange"]],
    fonts: [["Michroma", "Headings and prices"], ["Titillium Web", "Text"], ["Azeret Mono", "Specs and labels"]],
    tone: "#2a3038",
    ink: "#ff5b2e"
  },
  {
    slug: "mirage-fest",
    name: "Mirage Fest",
    type: "shop",
    business: "events",
    kind: "Music festival",
    look: "Psychedelic and generative",
    style: "psychedelic",
    tags: ["Visuals that react to music", "Tickets", "Merch"],
    line: "A festival shop where the whole site pulses to the music.",
    text: "A liquid chrome background follows your pointer and pulses to a music loop made live in the browser. Preview any act to change the sound, star sets to build your schedule, then buy tickets, add-ons and merch through a full checkout with an e-ticket.",
    features: ["Moving background that reacts to the pointer and the music", "A music loop made in the browser, with a preview for every act", "Timetable that builds My schedule and warns about clashes", "Tickets with stock bars, add-ons and a merch shop", "Checkout with promo codes and an e-ticket", "Festival map with tappable pins"],
    sections: ["Hero and countdown", "The festival", "Line-up and timetable", "Tickets", "Merch", "Map and questions"],
    palette: [["#0b0618", "Midnight ink"], ["#3ef2d0", "Mirage teal"], ["#c9b8ff", "Chrome lilac"], ["#ff4fb8", "Sunset magenta"]],
    fonts: [["Unbounded", "Headings"], ["Space Grotesk", "Text"], ["Syne Mono", "Labels and times"]],
    tone: "#2a0f3a",
    ink: "#3ef2d0"
  },
  {
    slug: "forma-studio",
    name: "Forma",
    type: "website",
    business: "design",
    kind: "Architecture studio",
    look: "Architectural monochrome",
    style: "monochrome",
    tags: ["3D build on scroll", "Before and after", "Fee estimator"],
    line: "An architect\u2019s site where a house builds itself as you scroll.",
    text: "Scrolling assembles a 3D courtyard house, from blueprint lines to a lit building at dusk, with markers that explain how it stays cool. Then a project index with before and after views, a process timeline and a fee estimator that leads into a consultation.",
    features: ["3D house that builds itself as you scroll", "Markers that explain shade, airflow and the courtyard", "Project index with drawn plans and a before and after slider", "Fee estimator in OMR that leads into a consultation", "Process timeline, team and journal"],
    sections: ["The build", "Studio", "Projects", "Process", "Plan your project", "Team", "Journal"],
    palette: [["#f2f0eb", "Chalk"], ["#d6d2ca", "Concrete"], ["#151514", "Graphite"], ["#b4532a", "Terracotta"]],
    fonts: [["Epilogue", "Headings and numerals"], ["Albert Sans", "Text"], ["Azeret Mono", "Blueprint labels"]],
    tone: "#d6d2ca",
    ink: "#151514"
  },
  {
    slug: "side-a",
    name: "Side A",
    type: "app",
    business: "leisure",
    kind: "Record studio",
    look: "Independent record workshop",
    style: "retro",
    tags: ["Beat machine", "Cover designer", "WAV export"],
    line: "Make a beat, design the sleeve and take the record home.",
    text: "Build a sixteen-step beat, audition it on a moving turntable, design a record sleeve and download your audio and cover artwork.",
    features: ["Four instruments and sixteen editable steps", "Three original starting grooves and sleeve illustrations", "Editable tempo, release title and artist", "Local session saving, WAV and PNG exports"],
    sections: ["Turntable", "Record crate", "Beat desk", "Pressing room"],
    palette: [["#f4f0df", "Paper"], ["#f05a31", "Persimmon"], ["#222620", "Vinyl"]],
    fonts: [["Geist", "Interface"], ["Georgia", "Display accent"]],
    tone: "#e4d4ae",
    ink: "#b13820"
  },
  {
    slug: "bloom-bay",
    name: "Bloom & Bay",
    type: "shop",
    business: "retail",
    kind: "Florist",
    look: "Organic and hand-made",
    style: "organic",
    tags: ["Bouquet builder", "Same-day slots", "Subscriptions"],
    line: "A florist shop where you build your own bouquet, stem by stem.",
    text: "Hand-drawn flowers that sway. Visitors build a bouquet by picking and dragging stems, choose paper, ribbon and size, and write the card, then check out with a same-day delivery slot. A full shop, weekly subscriptions and a care guide complete it.",
    features: ["Bouquet studio: pick, drag and arrange swaying flowers", "Card message with a live handwritten preview", "Shop with filters, search, wishlist and quick view", "Same-day delivery slots with a 2pm cut-off", "Checkout with cash or card on delivery", "Weekly flower subscriptions"],
    sections: ["Hero", "Occasions", "Shop", "Bouquet studio", "Subscriptions", "Care guide", "Visit"],
    palette: [["#f7f0e6", "Rice paper"], ["#f3d4c8", "Blush petal"], ["#46604a", "Deep sage"], ["#9c4327", "Terracotta"]],
    fonts: [["Young Serif", "Headings and prices"], ["Caveat", "Handwritten notes"], ["Karla", "Text"]],
    tone: "#f3d4c8",
    ink: "#9c4327"
  },
  {
    slug: "harf-learn",
    name: "Harf",
    type: "app",
    business: "education",
    kind: "Kids learning app",
    look: "Gamified and joyful",
    style: "gamified",
    tags: ["App", "Letter tracing", "Arabic and English"],
    line: "A learning app where kids trace letters and collect stickers.",
    text: "Kids trace Arabic letters and get stars for accuracy, match pictures to words and pick what they hear, along a winding lesson map. XP, streaks, a friendly league and a sticker book keep them coming back, and parents get progress and time limits.",
    features: ["Trace Arabic letters with a finger, scored with stars", "Matching and listening games in Arabic and English", "Lesson map, XP, daily streak and quests", "League, sticker book and a mascot that reacts", "Parents area with progress, time limits and plans"],
    sections: ["Welcome", "Learn", "Practice", "League", "Rewards", "Parents"],
    palette: [["#36a9f4", "Sky blue"], ["#ffc93c", "Sunflower"], ["#5bc94b", "Grass green"], ["#ff6f5b", "Coral"]],
    fonts: [["Lilita One", "Headings and buttons"], ["Lexend", "Text"], ["Lalezar", "Arabic letters"]],
    tone: "#cfeafd",
    ink: "#1c2b4b"
  },
  {
    slug: "orbit-audio",
    name: "Orbit Audio",
    type: "website",
    business: "retail",
    kind: "Product launch",
    look: "3D and futuristic",
    style: "3d",
    tags: ["Real-time 3D", "Colour configurator", "Pre-order"],
    line: "A product launch where the product turns in your hand.",
    text: "Headphones built in real-time 3D that you can drag around. As you scroll, the camera flies to each feature, the finish changes colour live, and the page ends in a pre-order.",
    features: ["3D product you can drag and turn", "Scroll story that flies to each feature", "Finish picker that recolours the 3D model live", "Pre-order with Muscat delivery areas and a live total", "Specs, comparison table and questions", "Drawn fallback when 3D is not available"],
    sections: ["3D hero", "Feature story", "Finishes", "In the box", "Specs", "Questions", "Pre-order"],
    palette: [["#0c0d10", "Graphite"], ["#191c22", "Carbon"], ["#6ae4ff", "Ion"], ["#e9ecf1", "Mist"]],
    fonts: [["Sora", "Headings"], ["Inter Tight", "Text"], ["JetBrains Mono", "Labels and specs"]],
    tone: "#1c2a33",
    ink: "#6ae4ff"
  },
  {
    slug: "mawj-eats",
    name: "Mawj Eats",
    type: "app",
    business: "food",
    kind: "Food delivery app",
    look: "Vibrant app",
    style: "vibrant",
    tags: ["App", "Live tracking", "Basket"],
    line: "A delivery app with a rider you can watch on the map.",
    text: "A full food delivery app: restaurants, menus with options, a basket and checkout, then a live map with the rider on the way. On a phone it is the app with a tab bar; on a laptop it becomes a three-column web app.",
    features: ["Phone app with a bottom tab bar and swipe-down sheets", "Restaurants with filters, menus and item options", "Basket with tips, notes, scheduling and promo codes", "Live map with the rider moving and an arrival countdown", "Order history, favourites and a working dark mode"],
    sections: ["Home feed", "Restaurant and menu", "Basket and checkout", "Live tracking", "Orders", "Favourites", "Profile"],
    palette: [["#ff5a3c", "Tomato"], ["#3b0f45", "Deep plum"], ["#ffb627", "Mango"], ["#fff5ef", "Cream"]],
    fonts: [["Gabarito", "Headings"], ["Onest", "App text"]],
    tone: "#ff5a3c",
    ink: "#3b0f45"
  },
  {
    slug: "loudhouse-studio",
    name: "Loudhouse Studio",
    type: "website",
    business: "agency",
    kind: "Creative agency",
    look: "Kinetic and loud",
    style: "motion",
    tags: ["Kinetic type", "Custom cursor", "Case studies"],
    line: "A studio site where the letters move towards your cursor.",
    text: "Giant letters that stretch towards the pointer, marquees that follow your scroll and a cursor that turns into \u201CView\u201D over the work. Visitors filter the projects, open full case studies and send a brief.",
    features: ["Headline letters that stretch towards the pointer", "Custom cursor that grows over the work", "Project filter with full-screen case studies", "Scroll-lit manifesto and a sideways services section", "Brief form with budget chips"],
    sections: ["Kinetic hero", "Selected work", "Manifesto", "What we make", "Services and prices", "Process", "Brief form"],
    palette: [["#f1eee6", "Paper"], ["#0d0d0d", "Ink"], ["#c6ff1a", "Volt"], ["#57544c", "Graphite"]],
    fonts: [["Anybody", "Moving headings"], ["Instrument Sans", "Text"], ["Space Mono", "Labels"]],
    tone: "#c6ff1a",
    ink: "#0d0d0d"
  },
  {
    slug: "souq-fresh",
    name: "Souq Fresh",
    type: "shop",
    business: "retail",
    kind: "Grocery store",
    look: "Fresh and friendly",
    style: "fresh",
    tags: ["Online shop", "Delivery slots", "Recipes"],
    line: "A grocery shop that delivers in 30 minutes.",
    text: "A cheerful grocery store with drawn produce, steppers on every card and items that fly into the basket. Shoppers pick their Muscat area, choose a delivery slot, add whole recipes in one tap and follow the order to the door.",
    features: ["Delivery area picker that updates time and fee", "Quantity steppers and fly-to-basket on every product", "Recipes that add all their ingredients in one tap", "Weekly basket builder with a saving", "Four-step checkout and an animated order tracker"],
    sections: ["Hero with delivery area", "Aisles", "Deals of the day", "Shop", "Weekly basket", "Recipes", "How it works"],
    palette: [["#ffffff", "Crisp white"], ["#1e7f45", "Leaf green"], ["#ffc23d", "Mango"], ["#e6452e", "Tomato"]],
    fonts: [["Bricolage Grotesque", "Headings"], ["Figtree", "Text"], ["Baloo Bhaijaan 2", "Arabic labels"]],
    tone: "#e3f3e6",
    ink: "#1e7f45"
  },
  {
    slug: "jelly-jump",
    name: "Jelly Jump",
    type: "website",
    business: "leisure",
    kind: "Family attraction",
    look: "Playful and fun",
    style: "playful",
    tags: ["Mini-game", "Party builder", "Tickets"],
    line: "A family fun site with a game that wins a discount.",
    text: "Bouncy jelly characters that giggle when tapped, and a 20-second catch game whose prize code works at checkout. Families plan a birthday party with a live price and book tickets for a time slot.",
    features: ["Characters that react when tapped", "Built-in game with a discount code prize", "Birthday party builder with a live OMR total", "Ticket booking by day and time slot", "Play zones filtered by age"],
    sections: ["Bouncy hero", "Play zones", "Bounce Catch game", "Party builder", "Tickets", "For parents", "Questions and visit"],
    palette: [["#ff5fa2", "Bubblegum"], ["#6a2cd8", "Grape"], ["#ffd23f", "Lemon"], ["#33d6a6", "Mint"]],
    fonts: [["Fredoka", "Headings and buttons"], ["Nunito", "Text"]],
    tone: "#ffd23f",
    ink: "#2b1650"
  },
  {
    "slug": "offset-press",
    "name": "Offset Press",
    "type": "app",
    "business": "design",
    "kind": "Poster studio",
    "look": "Two-ink print workshop",
    "style": "brutalist",
    "tags": [
      "Generative art",
      "Ink mixing",
      "PNG export"
    ],
    "line": "Pull a two-colour optical print of your own.",
    "text": "Choose a pair of inks, change the spacing of the optical waves and pull a poster-sized PNG from the press.",
    "features": [
      "Three two-colour ink pairs",
      "Continuously adjustable wave spacing",
      "Full-resolution PNG artwork",
      "Illustrated proof archive with loadable ink recipes"
    ],
    "sections": [
      "Print bench",
      "Print archive",
      "Press notes"
    ],
    "palette": [
      [
        "#f5ecd4",
        "Newsprint"
      ],
      [
        "#21221e",
        "Carbon"
      ],
      [
        "#f45336",
        "Vermilion"
      ],
      [
        "#3143a8",
        "Cobalt"
      ]
    ],
    "fonts": [
      [
        "Geist",
        "Studio interface"
      ],
      [
        "Monospace",
        "Print marks"
      ]
    ],
    "tone": "#f5ecd4",
    "ink": "#21221e"
  },
  {
    slug: "falaj-pay",
    name: "Falaj Pay",
    type: "app",
    business: "finance",
    kind: "Finance app",
    look: "Glass and fluid",
    style: "glass",
    tags: ["App", "3D card", "Charts"],
    line: "A money app made of frosted glass.",
    text: "Frosted glass panels over a slow aurora. People check their balance, tilt their virtual card, slide to send money, fill savings goals and read their spending charts. A phone app on small screens, a dashboard on large ones.",
    features: ["Virtual card that tilts in 3D, freezes and changes colour", "Slide-to-send payments that update the balance", "Savings goals with progress rings", "Spending charts, a category donut and budget alerts", "Bill splitter"],
    sections: ["Home", "Cards", "Send", "Goals", "Insights"],
    palette: [["#5b3fd6", "Violet"], ["#0d9488", "Lagoon teal"], ["#fb9a6b", "Aurora peach"], ["#15193a", "Midnight ink"]],
    fonts: [["Urbanist", "Headings and numbers"], ["Figtree", "App text"]],
    tone: "#dcd6ff",
    ink: "#5b3fd6"
  },
  {
    slug: "wadi-trails",
    name: "Wadi Trails",
    type: "website",
    business: "travel",
    kind: "Tour company",
    look: "Adventurous and immersive",
    style: "3d",
    tags: ["3D landscape", "Route map", "Trip builder"],
    line: "A tour site that flies you through a 3D wadi.",
    text: "A live 3D canyon with palms and turquoise pools opens the page. Travellers filter the tours, watch each route draw itself on the map, read the day-by-day plan and price their trip in rials.",
    features: ["Live 3D wadi landscape that follows the pointer", "Tour filters by landscape, effort and length", "Route map that draws each trip with its stops", "Day-by-day itineraries", "Trip builder with a live OMR price and group saving"],
    sections: ["3D hero", "Tours", "Route map", "Itinerary", "Trip builder", "Safety and packing", "Reviews"],
    palette: [["#1c140e", "Basalt"], ["#f2e5cf", "Dune sand"], ["#e07a3c", "Ochre"], ["#3fcfc1", "Wadi turquoise"]],
    fonts: [["Big Shoulders Display", "Headings"], ["Instrument Serif", "Accent words"], ["Hanken Grotesk", "Text"]],
    tone: "#3a2216",
    ink: "#e07a3c"
  },
  {
    slug: "oud-amber",
    name: "Oud & Amber",
    type: "shop",
    business: "retail",
    kind: "Perfume shop",
    look: "Luxury and sensual",
    style: "luxury",
    tags: ["Online shop", "Real-time 3D", "Scent finder"],
    line: "A perfume house with a 3D bottle you can turn.",
    text: "Candle-lit oxblood and gold, drifting smoke and a glass bottle in real-time 3D. Shoppers find their scent with a short quiz, engrave a gift with a live label preview and check out in four steps.",
    features: ["3D glass bottle you can turn, refilled when you pick a scent", "Scent finder quiz that adds its matches to the bag", "Shop with scent families, sizes and a scent pyramid", "Engraving and gift wrap with a live preview", "Bag with promo codes and a four-step checkout"],
    sections: ["3D hero", "Collections", "Shop", "Scent finder", "Gift studio", "Craft", "Boutique"],
    palette: [["#260910", "Oxblood"], ["#6a1a2c", "Wine"], ["#f0a64a", "Amber light"], ["#d9b36c", "Gold leaf"]],
    fonts: [["DM Serif Display", "Headings"], ["Jost", "Text"], ["Marcellus", "Engraved labels"]],
    tone: "#3a1018",
    ink: "#d9b36c"
  },
  {
    slug: "circuit-lab",
    name: "Circuit Lab",
    type: "shop",
    business: "retail",
    kind: "Electronics store",
    look: "Brutalist and techy",
    style: "brutalist",
    tags: ["Online shop", "Compare", "Setup builder"],
    line: "A loud electronics shop that reads like a spec sheet.",
    text: "Thick borders, hard shadows and every device drawn in code. Shoppers filter by real specs, compare three products side by side, build a desk setup for a bundle price and check out.",
    features: ["Product drop with a live countdown and stock bar", "Filters by brand, price and specs, with search as you type", "Compare up to three products, differences highlighted", "Desk setup builder with bundle discounts", "Product options, delivery dates and warranty add-ons"],
    sections: ["Drop hero", "Categories", "Catalog", "Desk builder", "The lab", "Visit"],
    palette: [["#efede6", "Paper"], ["#0e0e10", "Ink"], ["#ff5b14", "Signal orange"], ["#2433ff", "Electric blue"]],
    fonts: [["Archivo", "Headings"], ["IBM Plex Mono", "Specs and prices"]],
    tone: "#ff5b14",
    ink: "#0e0e10"
  },
  {
    slug: "karak-club",
    name: "Karak Club",
    type: "website",
    business: "food",
    kind: "Caf\xE9",
    look: "Retro and fun",
    style: "retro",
    tags: ["Drink builder", "Order ahead", "Stamp card"],
    line: "A retro caf\xE9 where you mix your own karak.",
    text: "Sunbursts, stickers and little retro computer windows. Guests mix their own karak and watch the cup change colour, spin for a daily deal, collect stamps and order ahead for pickup with a code.",
    features: ["Animated pouring-karak hero", "Build-your-karak mixer with a live price", "Order ahead for pickup with branch hours in Muscat time", "Stamp card and a deal wheel", "Events with seat saving"],
    sections: ["Hero", "Menu", "Build your karak", "The club", "Order ahead", "Events", "Branches"],
    palette: [["#351707", "Brew brown"], ["#f7931e", "Saffron"], ["#8db64a", "Cardamom"], ["#fff4de", "Cream"]],
    fonts: [["Shrikhand", "Headings"], ["DM Sans", "Text"], ["Silkscreen", "Retro labels"]],
    tone: "#f7931e",
    ink: "#351707"
  },
  {
    "slug": "meridian-house",
    "name": "Meridian House",
    "type": "website",
    "business": "retail",
    "kind": "Clock atelier",
    "look": "Horological editorial",
    "style": "luxury",
    "tags": [
      "World time",
      "Dial collection",
      "Live movement"
    ],
    "line": "Explore three working dials, each keeping time in a different city.",
    "text": "Travel between Muscat, Kyoto and Z\xFCrich through a collection of analog clocks. Each dial has its own finish, engraving and local time.",
    "features": [
      "Three custom instrument faces",
      "City-local date and digital time",
      "Keyboard-accessible collection selector",
      "Illustrated dial catalogue with movement notes"
    ],
    "sections": [
      "The atelier",
      "Dial collection",
      "Movement notes"
    ],
    "palette": [
      [
        "#29281f",
        "Olive black"
      ],
      [
        "#e4cfa1",
        "Champagne"
      ],
      [
        "#8c542f",
        "Bronze"
      ],
      [
        "#ede6d6",
        "Ivory"
      ]
    ],
    "fonts": [
      [
        "Georgia",
        "Collection titles"
      ],
      [
        "Geist",
        "Navigation"
      ]
    ],
    "tone": "#29281f",
    "ink": "#e4cfa1"
  },
  {
    slug: "atelier-noon",
    name: "Atelier Noon",
    type: "website",
    business: "retail",
    kind: "Fashion boutique",
    look: "Editorial and minimal",
    style: "editorial",
    tags: ["Lookbook", "Shop and bag", "Appointments"],
    line: "A boutique that reads like a fashion magazine.",
    text: "Fine serif type, drawn garments and lots of quiet space. The lookbook moves sideways as you scroll, the shop has quick view and a bag, and clients can book a private styling appointment.",
    features: ["Lookbook that scrolls sideways", "Shop with filters, sorting and colour swatches", "Quick view with sizes and sold-out sizes", "Bag with OMR totals and a free-delivery bar", "Private styling booking"],
    sections: ["Editorial hero", "Lookbook", "Shop", "The atelier", "Private styling", "Newsletter"],
    palette: [["#f4efe6", "Ivory"], ["#161412", "Ink"], ["#8b4a3a", "Clay"], ["#e8dfd0", "Sand"]],
    fonts: [["Bodoni Moda", "Headings"], ["Hanken Grotesk", "Text"]],
    tone: "#e8dfd0",
    ink: "#8b4a3a"
  },
  {
    slug: "tally-desk",
    name: "Tally Desk",
    type: "website",
    business: "software",
    kind: "Software company",
    look: "Clean Swiss minimal",
    style: "minimal",
    tags: ["Product demo", "Pricing", "Arabic switch"],
    line: "A software site with the product working in the hero.",
    text: "A strict grid, lots of white and one red accent. Visitors build a real invoice in the hero, switch the top of the page to Arabic, find their plan with a slider and work out the time they would save.",
    features: ["Invoice builder in the hero with VAT and Draft, Sent and Paid", "Arabic and English switch with right-to-left layout", "Pricing finder slider and comparison table", "Time-saved calculator", "Free trial and book-a-demo forms"],
    sections: ["Hero with live product", "Features", "Time saved", "Pricing", "Integrations", "What\u2019s new", "Questions", "Get started"],
    palette: [["#ffffff", "Paper white"], ["#111113", "Ink"], ["#d9230f", "Signal red"], ["#f4f4f1", "Fog"]],
    fonts: [["Geist", "Headings and text"], ["Geist Mono", "Labels and figures"], ["IBM Plex Sans Arabic", "Arabic"]],
    tone: "#f4f4f1",
    ink: "#d9230f"
  },
  {
    slug: "pulse-yard",
    name: "Pulse Yard",
    type: "website",
    business: "fitness",
    kind: "Gym",
    look: "Neon and energetic",
    style: "neon",
    tags: ["Live timetable", "Goal quiz", "Free trial"],
    line: "A gym site with a heartbeat and a class starting soon.",
    text: "Glowing neon on black, a live heartbeat and countdowns to the next classes in Muscat time. Members filter the week\u2019s timetable, reserve a spot, take a goal quiz and claim a free trial day.",
    features: ["Classes starting soon with live countdowns", "Weekly timetable with filters and reservations", "Three-question quiz that suggests a plan", "Monthly and yearly prices with a compare table", "Free trial day booking"],
    sections: ["Neon hero", "Timetable", "Find your plan", "Membership", "Coaches", "How busy it is", "Free trial", "Visit"],
    palette: [["#07080a", "Night floor"], ["#c6ff1a", "Acid lime"], ["#ff2e88", "Hot magenta"], ["#22e3ff", "Volt cyan"]],
    fonts: [["Big Shoulders Display", "Headings"], ["Barlow", "Text"], ["JetBrains Mono", "Times and labels"]],
    tone: "#1a1f0a",
    ink: "#c6ff1a"
  },
  {
    slug: "ember-saffron",
    name: "Ember & Saffron",
    type: "website",
    business: "food",
    kind: "Restaurant",
    look: "Bold and warm",
    style: "bold",
    tags: ["Menu filters", "WhatsApp booking"],
    line: "A charcoal grill with a menu that does the selling.",
    text: "Big, hungry type, drawn dishes and a menu you can filter. Guests pick a date, time and party size, and the booking lands in WhatsApp ready to send.",
    features: ["Menu tabs with vegetarian and spicy filters", "Open now status in Muscat time", "Table booking that ends in WhatsApp", "Opening hours with today highlighted", "Moving dish ticker"],
    sections: ["Hero with tonight\u2019s hours", "Signature dishes", "Full menu", "Story and the room", "Booking", "Hours and map"],
    palette: [["#1b1512", "Charcoal"], ["#f6ead7", "Cream"], ["#f2a516", "Saffron"], ["#d9431e", "Ember"]],
    fonts: [["Fraunces", "Headings"], ["Manrope", "Text"]],
    tone: "#f2a516",
    ink: "#1b1512"
  },
  {
    "slug": "tideline-radio",
    "name": "Tideline Radio",
    "type": "app",
    "business": "leisure",
    "kind": "Ambient sound mixer",
    "look": "Coastal field instrument",
    "style": "organic",
    "tags": [
      "Web Audio",
      "Three stations",
      "Live mixing"
    ],
    "line": "Build a coastal soundscape from surf, wind and a distant buoy.",
    "text": "Choose a listening station, balance three synthesized layers and watch a contour drawing change with the mix. Audio starts when you press Listen.",
    "features": [
      "Three coastal presets",
      "Independent surf, wind and buoy levels",
      "User-controlled audio playback",
      "Station field notes with one-click tuning"
    ],
    "sections": [
      "Listening station",
      "Mixing desk",
      "Station guide",
      "Inside the mix"
    ],
    "palette": [
      [
        "#0b3439",
        "Deep teal"
      ],
      [
        "#bdf4d5",
        "Sea glass"
      ],
      [
        "#f2ad75",
        "Buoy orange"
      ],
      [
        "#174c55",
        "Open water"
      ]
    ],
    "fonts": [
      [
        "Geist",
        "Station titles"
      ],
      [
        "Monospace",
        "Instrument labels"
      ]
    ],
    "tone": "#0b3439",
    "ink": "#bdf4d5"
  },
  {
    slug: "calma-dental",
    name: "Calma Dental",
    type: "website",
    business: "health",
    kind: "Dental clinic",
    look: "Clean and calm",
    style: "calm",
    tags: ["Online booking", "Price list"],
    line: "A clinic site that puts nervous patients at ease.",
    text: "Soft colours, plenty of space and prices shown up front. Patients book in three short steps and see the next free slot before they scroll.",
    features: ["Three-step booking with taken slots greyed out", "Next free slot in the hero", "Treatments with \u201Cfrom\u201D prices", "Team cards with languages spoken", "Questions that open and close"],
    sections: ["Hero with next free slot", "Treatments and prices", "Why choose us", "The team", "Booking", "Questions", "Visit"],
    palette: [["#f4faf8", "Mist"], ["#e3f3ee", "Mint"], ["#0f5c5a", "Deep teal"], ["#ff8a6b", "Coral"]],
    fonts: [["Plus Jakarta Sans", "Headings and text"]],
    tone: "#cdeae1",
    ink: "#0f5c5a"
  },
  {
    slug: "sablon-residences",
    name: "Sablon Residences",
    type: "website",
    business: "property",
    kind: "Real estate",
    look: "Dark and luxurious",
    style: "dark",
    tags: ["Floor plans", "Unit filters"],
    line: "A launch site for homes that sell on the view.",
    text: "Night colours, gold details and slow, quiet motion. Buyers filter the residences, explore each floor plan room by room, and request a private viewing.",
    features: ["Residences filtered by bedrooms and view", "Floor plans you explore room by room", "Payment plan by construction milestone", "Private viewing form linked to each home", "Drawn sunset skyline"],
    sections: ["Hero at sunset", "The idea", "Residences", "Floor plans", "Amenities", "Payment plan", "Location", "Private viewing"],
    palette: [["#0c0b0a", "Night"], ["#1c1915", "Stone"], ["#c9a96e", "Champagne"], ["#ece5d8", "Ivory"]],
    fonts: [["Cormorant", "Headings"], ["Manrope", "Text"]],
    tone: "#2a2420",
    ink: "#c9a96e"
  }
];
var templateCount = templates.length;

// app/insights/enquiry-sources.ts
var services = {
  seo: ["SEO & local search", "SEO Optimization"],
  "google-ads": ["Google Ads", "Google ADS management"],
  "meta-ads": ["Meta & social ads", "Social Media Marketing"],
  "social-media": ["Social media", "Social Media Marketing"],
  creative: ["Design & content", "Graphic Design"],
  video: ["Video & reels", "Other"],
  websites: ["Website", "Other"],
  analytics: ["Analytics & tracking", "Consultation"],
  ai: ["AI & automation", "Other"],
  strategy: ["Strategy", "Consultation"],
  consultation: ["Consultation", "Consultation"],
  apps: ["Apps & internal tools", "Other"],
  "other-project": ["Other project", "Other"],
  content: ["Design or video \xB7 legacy", "Graphic Design"],
  other: ["Unspecified / legacy", "Other"]
};
var serviceInfo = (id) => Object.hasOwn(services, id) ? services[id] : void 0;
var catalogue = /* @__PURE__ */ new Map();
function register(type, id, name, ...paths) {
  for (const path of paths)
    catalogue.set(path, { source_type: type, source_id: id, source_name: name, source_path: path });
}
for (const template of templates) {
  const path = "/templates/" + template.slug + "/";
  register("template", template.slug, template.name, path);
  catalogue.set(path + "demo/", catalogue.get(path));
}
register("template", "templates", "Template gallery", "/templates/");
register("work", "work", "Work portfolio", "/work/");
var offers = [
  "strategy",
  "websites",
  "creative",
  "google-ads",
  "meta-ads",
  "social-media",
  "video",
  "ai",
  "seo",
  "analytics"
];
for (const id of offers) register("service", id, services[id][0], "/services/#" + id);
register("service", "services", "Services", "/services/");
register("service", "seo", services.seo[0], "/seo-expert-oman/", "/ar/seo-oman/");
for (const id of ["google-ads", "social-media"])
  register("service", id, services[id][0], "/" + id + "-oman/", "/ar/" + id + "-oman/");
register("work", "kanakku", "Kanakku", "/work/#app-kanakku");
register("work", "showroom-staff-app", "Showroom staff app", "/work/showroom-staff-app/", "/work/#app-staff");
register(
  "work",
  "bella-oman-national-day",
  "Bella Oman National Day",
  "/work/bella-oman-national-day/",
  "/ar/work/bella-oman-national-day/"
);
register("work", "foundry", "Foundry", "/work/foundry/");
register("work", "noctiluca", "Noctiluca", "/work/noctiluca/");
register("diagnostic", "growth-diagnostic", "Growth check-up", "/growth-diagnostic/");
register(
  "tool",
  "google-ads-calculator",
  "Google Ads calculator",
  "/tools/google-ads-calculator/",
  "/ar/tools/google-ads-calculator/"
);
register("region", "gcc", "GCC guides", "/gcc/", "/ar/gcc/");
for (const [id, name] of Object.entries({
  oman: "Oman",
  uae: "United Arab Emirates",
  ksa: "Saudi Arabia",
  qatar: "Qatar",
  kuwait: "Kuwait",
  bahrain: "Bahrain"
})) {
  register("region", id, name, "/gcc/" + id + "/");
  if (id !== "oman") register("region", id, name, "/ar/" + id + "/");
}
function sourceFields(input, referrer) {
  const handoff = typeof input.source_item === "string" ? catalogue.get(input.source_item) : void 0;
  const source = handoff ?? catalogue.get(referrer);
  const result = source ? { ...source, source_basis: handoff ? "handoff" : "referrer" } : { source_type: "unknown" };
  if (source?.source_type === "service" && source.source_id === "services" && typeof input.service_mix === "string") {
    const ids = [...new Set(input.service_mix.split(","))];
    if (ids.length > 1 && ids.length <= offers.length && ids.every((id) => offers.includes(id)))
      result.service_mix = ids.join(",");
  }
  return result;
}

// app/insights/enquiries.ts
var SHEET_ID = "1DJQG8YA4keIZ7mB8Esd6zrrapjdUwPTZk9Xfioe7hNA";
var SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit#gid=599293004`;
var uuid = (v) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(v));
var text = (v, max) => String(v || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max);
var qaName = /^Website QA(?:$|\s*[-–—:])/i;
var qaMessage = /^(Setup test for Hisan[’']s private enquiry inbox|Synthetic migration verification only|QA TEST ONLY\b)/i;
function isTestEnquiry(details) {
  return qaName.test(details.name || "") || qaMessage.test(details.message || "");
}
async function portfolioRestResponse(resource, method = "GET", body, prefer) {
  const base = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!base || !key) throw new Error("Enquiry storage is not configured.");
  return fetch(`${base}/rest/v1/${resource}`, { method, headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...prefer ? { Prefer: prefer } : {} }, body: body ? JSON.stringify(body) : void 0, cache: "no-store", signal: AbortSignal.timeout(1e4) });
}
function enquiryResponse(path, method = "GET", body, prefer) {
  return portfolioRestResponse("portfolio_enquiries" + path, method, body, prefer);
}
async function enquiryStore(path, method = "GET", body, prefer) {
  const result = await enquiryResponse(path, method, body, prefer);
  if (!result.ok) throw new Error("Enquiry storage is temporarily unavailable.");
  return result.status === 204 ? null : result.json();
}
async function loadEnquiries() {
  return { generatedAt: (/* @__PURE__ */ new Date()).toISOString(), source: "Private website inbox", rows: (await enquiryStore("?select=*&order=created_at.desc&limit=500")).filter((row) => !isTestEnquiry(row.details || {})), limit: 500, sheetUrl: SHEET_URL };
}
async function updateEnquiry(input) {
  if (!uuid(input.id) || !["new", "read", "contacted", "qualified", "won", "lost", "spam"].includes(String(input.status))) throw new Error("Invalid enquiry update.");
  const query = new URLSearchParams({ id: "eq." + input.id });
  if (input.expectedUpdatedAt !== void 0) {
    const version = String(input.expectedUpdatedAt);
    if (!/^\d{4}-\d{2}-\d{2}T[0-9:.+-]+Z?$/.test(version) || !Number.isFinite(Date.parse(version))) throw new Error("Invalid enquiry version.");
    query.set("updated_at", "eq." + version);
  }
  return enquiryStore("?" + query, "PATCH", { status: input.status, notes: text(input.notes, 2e3), updated_at: (/* @__PURE__ */ new Date()).toISOString() }, "return=representation");
}
async function loadSheet(token) {
  const range = encodeURIComponent("'Form responses 1'!A1:H5000");
  const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!response.ok) throw new Error(response.status === 403 ? "Google Sheets read access is not connected. Enable the Sheets API and approve read-only Sheets access when reconnecting." : response.status === 401 ? "Sign in again to read the response sheet." : "The response sheet could not be read. Try again later.");
  const data = await response.json();
  return { generatedAt: (/* @__PURE__ */ new Date()).toISOString(), source: "Contacts Us 2 (Responses)", sheetUrl: SHEET_URL, headers: data.values?.[0] || [], rows: (data.values || []).slice(1).filter((row) => row.some((value) => String(value ?? "").trim() !== "")), limit: 4999 };
}

// app/insights/followups.ts
var uuid2 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var scheduleViews = ["due", "overdue", "today", "upcoming", "scheduled"];
function muscatDate(now = /* @__PURE__ */ new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Muscat",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(now);
}
var WorkflowError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
var invalid = (message) => {
  throw new WorkflowError(400, message);
};
function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const stamp = Date.parse(value + "T12:00:00Z");
  return Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === value;
}
function timestamp(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?(?:Z|[+-]\d{2}:\d{2})$/.test(value) && validDate(value.slice(0, 10)) && Number.isFinite(Date.parse(value));
}
async function saveWorkflow(input) {
  if (!input || !uuid2.test(String(input.id)) || !uuid2.test(String(input.requestId)) || !timestamp(input.expectedUpdatedAt))
    invalid("Invalid enquiry or version.");
  const raw = input.action;
  if (!raw || typeof raw !== "object") invalid("Choose an action.");
  let action;
  switch (raw.kind) {
    case "schedule": {
      const text2 = typeof raw.action === "string" ? raw.action.trim() : "";
      if (!text2 || text2.length > 200 || !validDate(raw.due_on)) invalid("Enter a next action and a valid date.");
      action = { kind: "schedule", action: text2, due_on: raw.due_on };
      break;
    }
    case "update": {
      if (!["new", "read", "contacted", "qualified", "won", "lost", "spam"].includes(String(raw.status)) || typeof raw.note !== "string" || raw.note.length > 2e3)
        invalid("Choose a status and keep the note within 2,000 characters.");
      action = { kind: "update", status: raw.status, note: String(raw.note).trim() };
      break;
    }
    case "reply":
      if (!["Email", "WhatsApp", "Phone", "Other"].includes(String(raw.channel)) || raw.sent_at != null && !timestamp(raw.sent_at))
        invalid("Choose a reply channel and valid sent time.");
      action = { kind: "reply", channel: raw.channel, sent_at: raw.sent_at ?? null };
      break;
    case "complete":
      action = { kind: "complete" };
      break;
    default:
      return invalid("Unknown action.");
  }
  const response = await portfolioRestResponse("rpc/portfolio_apply_enquiry_action", "POST", {
    p_id: input.id,
    p_request: input.requestId,
    p_expected: input.expectedUpdatedAt,
    p_action: action
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    if (["PT400", "PT409"].includes(error.code)) throw new WorkflowError(response.status, error.message);
    if (error.code === "P0002") throw new WorkflowError(404, "Enquiry no longer available.");
    throw new WorkflowError(503, "The change could not be confirmed. Retry to check it.");
  }
  const data = await response.json();
  return { row: Array.isArray(data) ? data[0] : data };
}
async function enquiryHistory(url) {
  const id = url.searchParams.get("id") || "", before = url.searchParams.get("before");
  if (!uuid2.test(id) || before !== null && !/^[1-9]\d{0,17}$/.test(before))
    invalid("Invalid enquiry history request.");
  const query = new URLSearchParams({
    select: "id,recorded_at,changes",
    enquiry_id: "eq." + id,
    order: "id.desc",
    limit: "26"
  });
  if (before) query.set("id", "lt." + before);
  const response = await portfolioRestResponse("portfolio_enquiry_events?" + query);
  if (!response.ok) throw new WorkflowError(503, "History could not be loaded.");
  const rows = await response.json();
  return { rows: rows.slice(0, 25), next: rows.length > 25 ? String(rows[24].id) : null };
}

// app/insights/journey-demo.ts
function demoJourneys(visit) {
  const now = Date.now(), id = "10101010-1010-4010-8010-101010101010", other = "20202020-2020-4020-8020-202020202020";
  const events = [["page_view", "/gcc/", "Page opened", 18e4], ["scroll_depth", "/gcc/", "75% of page", 15e4], ["cta_contact", "/gcc/", "Start a conversation", 1e5], ["page_view", "/contact/", "Page opened", 95e3], ["lead_form", "/contact/", "Contact brief sent", 15e3]].map(([event_name, page, label, age], i) => ({ id: String(i), session_id: id, event_name, page, label, target: "", received_at: new Date(now - Number(age)).toISOString() }));
  return { mode: "demo", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), sessions: [{ session_id: id, started_at: new Date(now - 18e4).toISOString(), last_seen: new Date(now - 1e3).toISOString(), current_page: "/contact/", last_action: "lead_form", device: "mobile", context: { state: "active", browser: "Safari", os: "iOS", language: "en-OM", city: "Muscat", country: "OM", source: "google", medium: "organic" }, page_views: 2, clicks: 4, leads: 1, frustration: 0, active_seconds: 125, max_scroll: 75 }, { session_id: other, started_at: new Date(now - 4e5).toISOString(), last_seen: new Date(now - 4e4).toISOString(), current_page: "/seo-expert-oman/", last_action: "site_click", device: "desktop", context: { state: "idle", browser: "Chrome", os: "Windows", language: "en", city: "Seeb", country: "OM", source: "linkedin", medium: "social" }, page_views: 3, clicks: 8, leads: 0, frustration: 1, active_seconds: 230, max_scroll: 100 }], events: visit === id ? events : [], popular: [{ page: "/gcc/", label: "Start a conversation", target: "/contact/", clicks: 4 }] };
}
function demoEnquiries() {
  const examples = [
    ["Alya N.", "Kinetic Press for our studio", "We\u2019re opening a small print and identity studio in Muscat. Could we use Kinetic Press for a bilingual portfolio?", "/templates/kinetic-press/", "websites", "OM", "en", "new"],
    ["Omar S.", "Google Ads for clinic bookings", "We want more appointment bookings. Could you review our search campaigns before we increase spend?", "/google-ads-oman/", "google-ads", "OM", "en", "read"],
    ["\u0645\u0631\u064A\u0645 \u0639.", "\u0645\u062A\u0627\u0628\u0639\u0629 \u062E\u0637\u0629 \u0627\u0644\u062A\u0633\u0648\u064A\u0642", "\u0623\u0643\u0645\u0644\u062A \u0641\u062D\u0635 \u0627\u0644\u062A\u0633\u0648\u064A\u0642 \u0648\u0623\u0631\u063A\u0628 \u0641\u064A \u0645\u0646\u0627\u0642\u0634\u0629 \u0623\u0648\u0644\u0648\u064A\u0627\u062A \u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0642\u0627\u062F\u0645. \u0623\u0641\u0636\u0651\u0644 \u0623\u0646 \u0646\u0628\u062F\u0623 \u0628\u062A\u062D\u0633\u064A\u0646 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u0645\u0648\u0642\u0639.", "/growth-diagnostic/", "strategy", "AE", "ar", "contacted"],
    ["Ravi K.", "A reporting app for our shops", "We have three shops and want to see visits and sales together. Could we build something like the showroom staff app?", "/work/showroom-staff-app/", "apps", "OM", "en", "qualified"],
    ["Hana A.", "Saudi launch campaign", "We are launching a new line in Riyadh and would like help with our first four weeks of paid social.", "/gcc/ksa/", "meta-ads", "SA", "en", "new"],
    ["Sam P.", "Local search for a new branch", "We would like our new branch to show up in map searches before opening week.", "", "seo", "", "en", "won"]
  ];
  const now = Date.now();
  const plans = { 1: ["Send campaign estimate", 1], 2: ["\u0645\u0631\u0627\u062C\u0639\u0629 \u0623\u0648\u0644\u0648\u064A\u0627\u062A \u0627\u0644\u062A\u0633\u0648\u064A\u0642", 0], 3: ["Call about the shop reporting brief", -1] };
  const rows = examples.map(([name, subject, message, source_page, service, market, language, status], i) => {
    const timestamp2 = new Date(now - (i * 690 + 15) * 6e4).toISOString();
    const plan = plans[i], due = plan ? muscatDate(new Date(now + plan[1] * 864e5)) : null;
    const replied = [2, 3].includes(i) ? new Date(Date.parse(timestamp2) + 6e5).toISOString() : null;
    const legacy = i === 1 ? "The clinic prefers an email estimate." : "";
    const history = [];
    if (plan) history.push({ recorded_at: new Date(Date.parse(timestamp2) + 9e5).toISOString(), changes: { next_action: plan[0], due_on: due, ...i === 3 ? { status_from: "contacted", status_to: "qualified" } : {} } });
    if (replied) history.push({ recorded_at: replied, changes: { channel: "Email", sent_at: replied, status_from: "read", status_to: "contacted" } });
    if (legacy) history.push({ recorded_at: null, changes: { legacy_note: legacy } });
    return {
      next_action: plan?.[0] || null,
      due_on: due,
      first_replied_at: replied,
      history,
      id: "30303030-3030-4030-8030-" + String(303030303030 + i),
      created_at: timestamp2,
      updated_at: history[0]?.recorded_at || timestamp2,
      details: { ...sourceFields({ source_item: i === 0 || i === 2 ? source_page : "" }, source_page), service_name: serviceInfo(service)?.[0], name, subject, message, source_page, service, market, language, email: ["alya", "omar", "maryam", "ravi", "hana", "sam"][i] + "@example.com", phone: "", reply: "Email", budget: i === 0 ? "OMR 800\u20131,200" : "" },
      status,
      notes: legacy,
      sheet_delivery: i === 4 ? "unconfirmed" : "accepted",
      session_id: i === 0 ? "10101010-1010-4010-8010-101010101010" : null
    };
  });
  return { mode: "demo", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), rows };
}

// app/insights/inbox-shell.ts
function inboxShell(mode, followups = false) {
  const demo = mode === "demo";
  const link = (view) => "/admin/?" + (demo ? "demo=1&amp;" : "") + "view=" + view;
  const name = followups ? "Follow-ups" : "Enquiries";
  const filters = followups ? [
    ["due", "Due now"],
    ["overdue", "Overdue"],
    ["today", "Today"],
    ["upcoming", "Upcoming"],
    ["scheduled", "All"]
  ] : [
    ["open", "Open"],
    ["needs-reply", "Needs reply"],
    ["new", "New"],
    ["closed", "Closed"],
    ["all", "All"]
  ];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${name} \xB7 Hisan Ali admin</title><link rel="icon" href="/desk/icons/icon-192.png"><link rel="stylesheet" href="/insights/inbox.css"><script src="/insights/theme.js"></script><script defer src="/insights/inbox.js"></script></head>
<body data-mode="${mode}" data-view="${followups ? "followups" : "enquiries"}"><a class="skip" href="#main">Skip to ${name.toLowerCase()}</a><div class="workspace">
<aside id="sidebar" aria-label="Admin navigation"><a class="brand" href="/admin/${demo ? "?demo=1" : ""}"><span class="mark">h.</span><span><b>Hisan Ali</b><small>Portfolio admin</small></span></a>
<nav aria-label="Workspace"><p>Workspace</p><a ${followups ? "" : 'class="active" aria-current="page"'} href="/admin/${demo ? "?demo=1" : ""}"><i data-icon="inbox"></i>Enquiries</a><a ${followups ? 'class="active" aria-current="page"' : ""} href="${link("followups")}"><i data-icon="clock"></i>Follow-ups</a><p>Performance</p><a href="${link("pages")}"><i data-icon="pages"></i>Content</a><a href="${link("overview")}"><i data-icon="chart"></i>Reports</a><p>Manage</p><a href="${link("sources")}"><i data-icon="link"></i>Connections</a><a href="${link("sheet")}"><i data-icon="sheet"></i>Response sheet</a></nav>
<div class="owner"><img src="/desk/img/portrait-sm.webp" alt=""><div><b>Hisan Ali</b><small>Workspace owner</small></div></div></aside>
<main id="main" tabindex="-1"><header class="top"><button id="menu" type="button" aria-expanded="false" aria-controls="sidebar"><i data-icon="menu"></i> Workspace</button><span class="crumb">Workspace &nbsp;/&nbsp; <b>${name}</b></span><div class="tools"><span class="mode">${demo ? "Fictional enquiries" : "Private workspace"}</span><button id="theme" type="button" aria-label="Toggle theme" title="Toggle theme"><i data-icon="theme"></i></button>${demo ? "" : '<form action="/admin/logout/" method="post"><button title="Sign out" aria-label="Sign out"><i data-icon="logout"></i></button></form>'}</div></header>
<div class="heading"><div><h1>${name}</h1><p id="count" role="status">Loading enquiries\u2026</p></div><button type="button" id="refresh" class="secondary"><i data-icon="refresh"></i>Refresh</button></div>
<p id="warning" role="status" hidden></p>
<div class="columns" id="columns"><section class="queue panel" aria-label="Enquiry list"><div class="queue-tools"><label class="search"><i data-icon="search"></i><input id="search" type="search" maxlength="100" placeholder="Search ${name.toLowerCase()}" aria-label="Search ${name.toLowerCase()}" autocomplete="off"></label>
<div class="filters" aria-label="Filter enquiries">${filters.map(([key, label], i) => `<button type="button" data-filter="${key}" aria-pressed="${i === 0}">${label}</button>`).join("")}<label class="specific" ${followups ? "hidden" : ""}><span class="sr">Status filter</span><select id="status-filter"><option value="">Status\u2026</option>${["New", "Read", "Contacted", "Qualified", "Won", "Lost", "Spam"].map((s) => `<option value="${s.toLowerCase()}">${s}</option>`).join("")}</select></label></div></div>
<div id="rows" aria-busy="true"><p class="empty">Loading enquiries\u2026</p></div><div id="paging" class="paging" hidden><button id="prev" type="button">Previous</button><span id="page-label"></span><button id="next" type="button">Next</button></div></section>
<section id="detail" class="detail panel" aria-label="Selected enquiry"><p class="empty">Select an enquiry to read its brief.</p></section></div>
<footer><span id="fresh"></span><button id="export" type="button" disabled>Export matching enquiries</button></footer></main></div>
<dialog id="editor" aria-labelledby="editor-title"><form id="edit-form"><h2 id="editor-title">Update enquiry</h2><p id="edit-person"></p><label id="status-field">Status<select id="edit-status">${["New", "Read", "Contacted", "Qualified", "Won", "Lost", "Spam"].map((s) => `<option value="${s.toLowerCase()}">${s}</option>`).join("")}</select></label><label id="note-field">Add a private note<textarea id="notes" maxlength="2000" rows="5"></textarea></label>
<label id="action-field" hidden>Next action<input id="next-action" maxlength="200" autocomplete="off"></label><label id="date-field" hidden>Due date \xB7 Muscat<input id="due-on" type="date"></label>
<label id="channel-field" hidden>Reply channel<select id="reply-channel">${["Email", "WhatsApp", "Phone", "Other"].map((v) => `<option>${v}</option>`).join("")}</select></label>
<label id="sent-field" hidden>Sent at \xB7 Muscat<input id="sent-at" type="datetime-local"><small>Leave blank to record the current time.</small></label><p id="dialog-hint"></p><p id="edit-error" role="alert"></p><div class="actions"><button class="secondary" type="button" id="cancel-edit">Cancel</button><button class="primary" type="submit" id="save-edit">Save changes</button></div></form></dialog>
<div class="toast" id="toast" role="status"></div></body></html>`;
}

// app/insights/inbox.ts
var inboxPageSize = 25;
var statuses = {
  open: "in.(new,read,contacted,qualified)",
  new: "eq.new",
  closed: "in.(won,lost,spam)",
  read: "eq.read",
  contacted: "eq.contacted",
  qualified: "eq.qualified",
  won: "eq.won",
  lost: "eq.lost",
  spam: "eq.spam"
};
var searchFields = [
  "name",
  "email",
  "phone",
  "subject",
  "company",
  "service",
  "message",
  "goal",
  "source_page",
  "source_name",
  "source_id",
  "service_name",
  "service_mix",
  "market",
  "language",
  "website",
  "budget",
  "reply"
];
function quoted(value) {
  return '"' + value.replace(/["\\]/g, "\\$&") + '"';
}
function visibleEnquiries() {
  const tests = [
    ["name", qaName.source],
    ["message", qaMessage.source.replace("\\b", "\\y")]
  ];
  const clauses = tests.map(
    ([key, pattern]) => `or(details->>${key}.is.null,details->>${key}.not.imatch.${quoted(pattern)})`
  );
  return new URLSearchParams({ and: "(" + clauses.join(",") + ")" });
}
function exactCount(response) {
  const count = response.headers.get("content-range")?.match(/\/(\d+)$/);
  if (!count) throw new Error("Inbox count unavailable");
  return Number(count[1]);
}
function inboxFilters(url) {
  const page = Number(url.searchParams.get("page") || "1");
  const filter = url.searchParams.get("filter") || "open";
  const q = (url.searchParams.get("q") || "").trim();
  if (!Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(page * inboxPageSize) || filter !== "all" && filter !== "needs-reply" && !scheduleViews.includes(filter) && !Object.hasOwn(statuses, filter) || q.length > 100)
    throw new Error("Invalid inbox filters");
  return { page, filter, q };
}
async function loadInboxPage({ page, filter, q }) {
  const query = visibleEnquiries();
  const scheduled = scheduleViews.includes(filter);
  const today = muscatDate();
  if (scheduled) {
    query.set("status", statuses.open);
    const dates = {
      due: "lte." + today,
      overdue: "lt." + today,
      today: "eq." + today,
      upcoming: "gt." + today,
      scheduled: "not.is.null"
    };
    query.set("due_on", dates[filter]);
  } else if (filter === "needs-reply") {
    query.set("status", "in.(new,read)");
    query.set("first_replied_at", "is.null");
  } else if (filter !== "all") query.set("status", statuses[filter]);
  if (q) {
    const literal = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const fields = searchFields.map((key) => {
      const pattern = ["source_page", "service"].includes(key) ? literal.replace(/\s+/g, "[- /]+") : literal;
      return `details->>${key}.imatch.${quoted(pattern)}`;
    });
    if (scheduled) fields.push("next_action.imatch." + quoted(literal));
    query.set("or", "(" + fields.join(",") + ")");
  }
  query.set("order", scheduled ? "due_on.asc,created_at.desc,id.desc" : "created_at.desc,id.desc");
  query.set("limit", String(inboxPageSize));
  query.set("offset", String((page - 1) * inboxPageSize));
  const response = await enquiryResponse("?" + query, "GET", void 0, "count=exact");
  if (!response.ok && response.status !== 416) throw new Error("Inbox unavailable");
  const total = exactCount(response);
  return {
    rows: response.ok ? await response.json() : [],
    total,
    page,
    pageSize: inboxPageSize,
    generatedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}

// app/insights/shell.ts
function escape(value) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}
var svg = (path, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
var icons = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  out: '<path d="M7 17 17 7M8 7h9v9"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  device: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'
};
var google = '<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function login(options) {
  return `<main class="login" id="main">
  <section class="login-art" aria-hidden="true">
    <div class="art-glow"></div>
    <a class="login-logo" href="/" tabindex="-1"><span class="mark">h.</span><span>Hisan Ali<small>Portfolio admin</small></span></a>
    <div class="art-copy"><span class="pill">${svg(icons.sparkle)}Private analytics workspace</span><p class="art-title">Your growth,<br><em>in focus.</em></p><p>Traffic, enquiries and search visibility for hisanali.com \u2014 gathered into one calm, private place.</p></div>
    <svg class="art-chart" viewBox="0 0 600 220" preserveAspectRatio="none"><defs><linearGradient id="art-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfff63" stop-opacity=".35"/><stop offset="1" stop-color="#dfff63" stop-opacity="0"/></linearGradient></defs><path d="M0 180 C60 170 90 120 150 130 S250 160 300 110 S400 60 450 80 S540 40 600 20 V220 H0Z" fill="url(#art-fill)"/><path class="art-line" d="M0 180 C60 170 90 120 150 130 S250 160 300 110 S400 60 450 80 S540 40 600 20" fill="none" stroke="#dfff63" stroke-width="3" stroke-linecap="round"/><path d="M0 200 C80 195 120 170 190 175 S300 190 360 160 S470 130 600 110" fill="none" stroke="#9dd4ff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 8"/></svg>
    <ul class="art-tags"><li><i class="dot c-sky"></i>Traffic</li><li><i class="dot c-peach"></i>Leads</li><li><i class="dot c-pink"></i>Search</li><li><i class="dot c-mint"></i>Realtime</li></ul>
  </section>
  <section class="login-panel">
    <div class="login-card">
      <span class="mark mark-lg" aria-hidden="true">h.</span>
      <p class="eyebrow">Welcome back</p>
      <h1>Sign in to your dashboard</h1>
      <p class="lead">Only the verified owner account can open these reports.</p>
      ${options.error ? `<div class="alert" role="alert">${svg('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>')}<span>${escape(options.error)}</span></div>` : ""}
      ${options.ready ? `<a class="btn btn-google" href="/admin/login/">${google}<span>Continue with Google</span>${svg(icons.arrow)}</a>` : `<div class="callout">${svg(icons.lock)}<div><b>Google connection needed</b><p>The dashboard is ready. Add the Google OAuth client and session secret to enable private sign-in.</p></div></div>`}
      ${options.preview ? `<a class="btn btn-ghost" href="/admin/?demo=1">${svg(icons.eye)}<span>Explore the local preview</span>${svg(icons.arrow)}</a><p class="fine">The preview uses clearly labelled sample data.</p>` : ""}
      <ul class="trust"><li>${svg(icons.shield)}Owner-only</li><li>${svg(icons.lock)}Encrypted session</li><li>${svg(icons.eye)}Read-only access</li></ul>
    </div>
    <a class="back-site" href="/">${svg(icons.back)}Back to hisanali.com</a>
  </section>
</main>`;
}
function app(options) {
  const demo = options.mode === "demo";
  return `<div class="app">
<aside class="sidebar" aria-label="Admin navigation">
  <a class="brand" href="/admin/${demo ? "?demo=1" : ""}"><span class="mark">h.</span><span>Hisan Ali<small>Portfolio analytics</small></span></a>
  <a class="workspace" href="https://hisanali.com/" target="_blank" rel="noopener noreferrer"><span class="favicon"><img src="/favicon.png" alt="" width="20" height="20"></span><span>hisanali.com<small>${demo ? "Preview workspace" : "Connected workspace"}</small></span>${svg(icons.out)}</a>
  <p class="nav-label">Reports</p>
  <nav id="nav" aria-label="Analytics views"></nav>
  <div class="side-foot">
    <div class="side-live" id="side-live"><span class="pulse"></span><span><b id="side-live-count">\u2014</b> GA4 \xB7 last 30 min</span></div>
    <p class="shortcut">Press <kbd>1</kbd>\u2013<kbd>9</kbd> to switch views</p>
  </div>
</aside>
<div class="main-wrap">
  <header class="topbar">
    <a class="brand brand-mobile" href="/admin/${demo ? "?demo=1" : ""}" aria-label="Admin home"><span class="mark">h.</span></a>
    <nav class="crumbs" aria-label="Breadcrumb"><span>Workspace</span>${svg('<path d="m9 6 6 6-6 6"/>')}<b id="breadcrumb">Overview</b></nav>
    <div class="top-actions">
      <button class="live-chip" id="live-chip" data-view="live" title="GA4 active users in the last 30 minutes"><span class="pulse"></span><b id="live-chip-count">\u2014</b><span class="live-label">GA4 \xB7 30m</span></button>
      <span class="mode-chip ${demo ? "is-demo" : ""}">${demo ? "Sample data" : `${svg(icons.lock)}Private`}</span>
      <button class="icon-btn" id="theme" aria-label="Toggle dark mode" title="Toggle theme">${svg(icons.moon, "i i-moon")}${svg(icons.sun, "i i-sun")}</button>
      <span class="avatar" title="Hisan Ali \xB7 Administrator">HA</span>
      ${options.mode === "live" ? `<form action="/admin/logout/" method="post"><button class="icon-btn" aria-label="Sign out" title="Sign out">${svg(icons.logout)}</button></form>` : ""}
    </div>
  </header>
  ${demo ? `<div class="demo-banner" role="note">${svg(icons.eye)}<span><b>Preview mode.</b> You're exploring sample data \u2014 these are not your website's results.</span><a href="/admin/">Connect Google ${svg(icons.arrow)}</a></div>` : ""}
  <main id="main">
    <div class="page-head">
      <div><p class="eyebrow" id="view-eyebrow">Portfolio intelligence</p><h1 id="view-title">Overview</h1><p id="view-description" class="lead">Understand what brings people in, and what turns visits into enquiries.</p></div>
      <div class="page-actions"><button id="refresh" class="btn btn-soft">${svg(icons.refresh)}<span>Refresh</span></button><button id="export" class="btn btn-primary">${svg(icons.download)}<span>Export CSV</span></button></div>
    </div>
    <section class="toolbar" id="toolbar" aria-label="Report filters">
      <div class="segmented" role="radiogroup" aria-label="Reporting period" id="period-group">
        <button role="radio" data-days="7" aria-checked="false" title="Last 7 days">7D</button><button role="radio" data-days="28" aria-checked="true" title="Last 28 days">28D</button><button role="radio" data-days="90" aria-checked="false" title="Last 90 days">90D</button><button role="radio" data-days="180" aria-checked="false" title="Last 6 months">6M</button><button role="radio" data-days="365" aria-checked="false" title="Last 12 months">12M</button>
      </div>
      <input type="hidden" id="period" value="28">
      <label class="select">${svg(icons.globe)}<span class="sr">Country</span><select id="country"><option value="">All countries</option><option value="OM">Oman</option><option value="AE">United Arab Emirates</option><option value="SA">Saudi Arabia</option><option value="QA">Qatar</option><option value="KW">Kuwait</option><option value="BH">Bahrain</option><option value="IN">India</option></select></label>
      <label class="select">${svg(icons.device)}<span class="sr">Device</span><select id="device"><option value="">All devices</option><option value="mobile">Mobile</option><option value="desktop">Desktop</option><option value="tablet">Tablet</option></select></label>
      <button class="text-btn" id="reset" hidden>Clear filters</button>
      <label class="switch"><input type="checkbox" id="compare" checked><span class="track"><span class="thumb"></span></span>Compare with previous period</label>
    </section>
    <div id="content" aria-live="polite" aria-busy="true"></div>
    <footer class="footer"><span id="freshness">Google Analytics 4 + Search Console</span><button class="text-btn" data-view="sources">Sources &amp; metric definitions ${svg(icons.arrow)}</button></footer>
  </main>
</div>
<nav class="tabbar" id="tabbar" aria-label="Analytics views"></nav>
<div class="tooltip" id="tooltip" role="presentation" hidden></div>
<div class="toast" id="toast" role="status" aria-live="polite" hidden></div>
</div>`;
}
function shell(options) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><meta name="color-scheme" content="light dark"><title>${options.mode === "login" ? "Sign in" : "Analytics"} \xB7 Hisan Ali admin</title><link rel="icon" href="/favicon.png"><link rel="preload" href="/insights/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/insights/dashboard.css"><script src="/insights/theme.js"></script></head>
<body data-mode="${options.mode}"><a class="skip" href="#main">Skip to content</a>${options.mode === "login" ? login(options) : `${app({ mode: options.mode })}<script src="/insights/dashboard.js" defer></script>`}</body></html>`;
}

// app/admin/[[...path]]/route.ts
var cache = /* @__PURE__ */ new Map();
var pending = /* @__PURE__ */ new Map();
var liveCache;
var livePending = /* @__PURE__ */ new Map();
function json(data, status = 200) {
  return Response.json(data, { status, headers: responseHeaders() });
}
function redirect(path, cookies = []) {
  const headers = new Headers({ ...responseHeaders(), Location: path });
  cookies.forEach((value) => headers.append("Set-Cookie", value));
  return new Response(null, { status: 303, headers });
}
async function GET(request, { params }) {
  const route = (params.path || []).join("/"), url = new URL(request.url), config = configuration();
  const session = getSession(request), preview = localPreview(request), demo = preview && url.searchParams.get("demo") === "1";
  if (!route) {
    const mode = demo ? "demo" : session ? "live" : "login";
    const reports = ["overview", "pages", "sources", "sheet", "journeys"].includes(url.searchParams.get("view") || "");
    const html = mode !== "login" && !reports ? inboxShell(mode, url.searchParams.get("view") === "followups") : shell({ mode, ready: config.ready, preview, error: url.searchParams.get("error")?.slice(0, 200) });
    return new Response(html, { headers: responseHeaders("text/html; charset=utf-8") });
  }
  if (route === "login") {
    if (!config.ready) return redirect("/admin/?error=Google+sign-in+is+not+configured+yet.");
    const auth = authorization();
    return redirect(auth.url, [cookie(STATE_COOKIE, seal({ state: auth.state, verifier: auth.verifier, expires: auth.expires }, STATE_COOKIE), 600)]);
  }
  if (route === "callback") {
    const state = unseal(cookieValue(request, STATE_COOKIE), STATE_COOKIE);
    const clear = cookie(STATE_COOKIE, "", 0);
    if (!state || !equal(state.state, url.searchParams.get("state") || "") || !url.searchParams.get("code")) return redirect("/admin/?error=Sign-in+was+cancelled+or+expired.+Please+try+again.", [clear]);
    try {
      const authenticated = await exchange(url.searchParams.get("code"), state.verifier);
      return redirect("/admin/", [clear, cookie(SESSION_COOKIE, seal(authenticated, SESSION_COOKIE), SESSION_SECONDS)]);
    } catch (error) {
      return redirect("/admin/?error=" + encodeURIComponent(error instanceof Error ? error.message : "Unable to sign in."), [clear]);
    }
  }
  if (route !== "data" && route !== "realtime" && route !== "activity" && route !== "journeys" && route !== "enquiries" && route !== "sheet" && route !== "inbox" && route !== "workflow") return json({ error: "Not found." }, 404);
  if (!session && !demo) return json({ error: "Sign in to view analytics." }, 401);
  if (route === "workflow") {
    if (!session) return json({ error: "Sign in to read enquiry history." }, 401);
    try {
      return json(await enquiryHistory(url));
    } catch (error) {
      return workflowFailure(error);
    }
  }
  if (route === "inbox") {
    let filters2;
    try {
      filters2 = inboxFilters(url);
    } catch {
      return json({ error: "Invalid enquiry filters." }, 400);
    }
    if (!session) return json({ error: "Sign in to read the private inbox." }, 401);
    try {
      return json(await loadInboxPage(filters2));
    } catch {
      return json({ error: "The private inbox could not be read. Try refreshing." }, 503);
    }
  }
  if (route === "journeys" || route === "enquiries") {
    if (demo) return json(route === "journeys" ? demoJourneys(url.searchParams.get("id")) : demoEnquiries());
    try {
      return json(route === "journeys" ? await loadJourneys(url.searchParams.get("id")) : await loadEnquiries());
    } catch {
      return json({ error: "Private website data is temporarily unavailable." }, 503);
    }
  }
  if (route === "sheet") {
    if (demo) return json({ mode: "demo", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), headers: ["Timestamp", "Your Name", "Email Address", "Phone Number", "Service Interested in", "Subject", "Estimated Budget", "Your Message"], rows: [] });
    try {
      const refreshed = await freshSession(session);
      const response = json(await loadSheet(refreshed.accessToken));
      if (refreshed !== session) response.headers.append("Set-Cookie", cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1e3))));
      return response;
    } catch (error) {
      return json({ error: error instanceof Error ? error.message : "Could not read the sheet." }, 503);
    }
  }
  if (route === "activity") {
    if (demo) return json({ mode: "demo", generatedAt: (/* @__PURE__ */ new Date()).toISOString(), rows: [], counts: [] });
    try {
      return json(await loadActivity());
    } catch {
      return json({ error: "Website activity is unavailable. Check storage connectivity; Google reports are separate." }, 503);
    }
  }
  if (route === "realtime") {
    if (demo) return json(demoRealtime());
    try {
      const refreshed = await freshSession(session);
      const key = JSON.stringify([refreshed.email, config.property]);
      if (!liveCache || liveCache.key !== key || liveCache.expires < Date.now()) {
        let work = livePending.get(key);
        if (!work) {
          work = loadRealtime(refreshed.accessToken);
          livePending.set(key, work);
        }
        try {
          liveCache = { key, value: await work, expires: Date.now() + 25e3 };
        } finally {
          livePending.delete(key);
        }
      }
      const response = json(liveCache.value);
      if (refreshed !== session) response.headers.append("Set-Cookie", cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1e3))));
      return response;
    } catch {
      return json({ error: "Your Google session could not be refreshed. Please sign in again." }, 401);
    }
  }
  let filters;
  try {
    filters = filtersFrom(url);
  } catch {
    return json({ error: "Invalid report filters." }, 400);
  }
  if (demo) return json(demoReports(filters));
  try {
    const refreshed = await freshSession(session);
    const key = JSON.stringify([refreshed.email, config.property, filters]);
    let report = cache.get(key);
    if (!report || report.expires < Date.now()) {
      let work = pending.get(key);
      if (!work) {
        work = loadReports(refreshed.accessToken, filters);
        pending.set(key, work);
      }
      let value;
      try {
        value = await work;
      } finally {
        pending.delete(key);
      }
      report = { value, expires: Date.now() + 5 * 60 * 1e3 };
      if (cache.size >= 12) cache.delete(cache.keys().next().value);
      cache.set(key, report);
    }
    const response = json(report.value);
    if (refreshed !== session) response.headers.append("Set-Cookie", cookie(SESSION_COOKIE, seal(refreshed, SESSION_COOKIE), Math.max(0, Math.floor((refreshed.expires - Date.now()) / 1e3))));
    return response;
  } catch {
    return json({ error: "Your Google session could not be refreshed. Please sign in again." }, 401);
  }
}
function workflowFailure(error) {
  return error instanceof WorkflowError ? json({ error: error.message }, error.status) : json({ error: "The enquiry service is unavailable." }, 503);
}
async function POST(request, { params }) {
  if ((params.path || []).join("/") === "workflow") {
    if (!getSession(request)) return json({ error: "Sign in to manage enquiries." }, 401);
    if (request.headers.get("origin") !== configuration().origin) return json({ error: "Invalid request origin." }, 403);
    try {
      const body = await request.text();
      if (body.length > 6e3) return json({ error: "Update too large." }, 413);
      return json(await saveWorkflow(JSON.parse(body)));
    } catch (error) {
      return error instanceof SyntaxError ? json({ error: "Invalid enquiry update." }, 400) : workflowFailure(error);
    }
  }
  if ((params.path || []).join("/") === "enquiries") {
    if (!getSession(request)) return json({ error: "Sign in to manage enquiries." }, 401);
    if (request.headers.get("origin") !== configuration().origin) return json({ error: "Invalid request origin." }, 403);
    try {
      const body = await request.text();
      if (body.length > 6e3) return json({ error: "Update too large." }, 413);
      const rows = await updateEnquiry(JSON.parse(body));
      return rows.length ? json({ rows }) : json({ error: "This enquiry changed. Refresh it before editing again." }, 409);
    } catch {
      return json({ error: "Could not update the enquiry." }, 400);
    }
  }
  if ((params.path || []).join("/") !== "logout") return json({ error: "Not found." }, 404);
  if (request.headers.get("origin") !== configuration().origin) return json({ error: "Invalid request origin." }, 403);
  cache.clear();
  liveCache = void 0;
  return redirect("/admin/", [cookie(SESSION_COOKIE, "", 0), cookie(STATE_COOKIE, "", 0)]);
}

// scripts/portfolio-admin-entry.ts
function context(request) {
  const url = new URL(request.url);
  const route = url.searchParams.get("_admin_path") ?? url.pathname.replace(/^\/admin\/?/, "");
  return { params: { path: route.split("/").filter(Boolean) } };
}
function GET2(request) {
  return GET(request, context(request));
}
function POST2(request) {
  return POST(request, context(request));
}
export {
  GET2 as GET,
  POST2 as POST
};

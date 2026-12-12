# Portfolio analytics admin

Private route: `/admin/`. Local Next.js, the production Cloudflare Worker and the Vercel fallback use the same admin handler. No tracking scripts are loaded in the admin HTML.

## Connect Google

1. In a Google Cloud project you own, enable **Google Analytics Data API**, **Google Search Console API**, **Google Sheets API** and **Gmail API**.
2. Configure the Google OAuth consent application. For a personal/testing application, add `hisanali73@gmail.com` as a test user. Google may expire testing refresh tokens; signing in again restores access.
   On the consent screen's **Data access** page, add the scope `https://www.googleapis.com/auth/gmail.send`. It lets the admin send replies from the owner's Gmail; it cannot read the mailbox. An unverified app shows Google's warning on sign-in, which the owner can accept.
3. Create an OAuth client of type **Web application** with these authorized redirect URIs:
   - Local: `http://localhost:4318/admin/callback/`
   - Production: `https://hisanali.com/admin/callback/`
4. Configure the following server-only environment variables in `.env.local` for local testing and in the hosting environment before deployment. Do not prefix them with `NEXT_PUBLIC_`, commit client downloads, or put credentials in the dashboard.

```text
GOOGLE_CLIENT_ID=<OAuth client ID>
GOOGLE_CLIENT_SECRET=<OAuth client secret>
ADMIN_SESSION_SECRET=<at least 32 random characters>
ADMIN_EMAIL=hisanali73@gmail.com
ADMIN_ORIGIN=http://localhost:4318
GA4_PROPERTY_ID=515896463
```

For production, set `ADMIN_ORIGIN=https://hisanali.com`. Generate the session secret using a secure password manager or `openssl rand -hex 32`; store it privately. Changing the secret invalidates existing sessions.

5. Open `/admin/`, sign in with the allowed account, and approve read-only access to Analytics, Search Console and Sheets. The owner needs access to both reporting properties and the form’s response sheet. Verify live report results before publication. Browser sign-in from a previous task does not itself authorize this new app or provide API credentials.

## Preview and validation

Run `npx next dev --hostname 127.0.0.1 --port 4318`, then open `http://localhost:4318/admin/?demo=1`. The clearly labelled demo is only available in development on a loopback host. `/admin/data/` always requires a validated encrypted session for live data, even locally. Do not use demo figures as business measurements.

- `node --test scripts/test-admin.mjs`
- `npx tsc --noEmit`
- `npm run build`

## Enquiry follow-ups

Apply `supabase/migrations/20261210150000_portfolio_enquiry_followups.sql` to the existing enquiry database before releasing the updated admin. It preserves existing notes as legacy entries with an unknown date. Visit `/admin/?view=followups` to open the due list. Dates use Asia/Muscat. Recording a reply logs its channel and sent time. Marking a brief Won, Lost or Spam clears its scheduled action and records the outcome in its history.

The local sample is at `/admin/?demo=1&view=followups`. Sample edits persist within that browser tab for the current Muscat date. Run `node scripts/test-journeys.mjs` for filter, timezone and access checks. In a local migrated test database, run `psql -v ON_ERROR_STOP=1 -f tests/enquiry-followups.sql` to exercise save retries, stale versions and legacy edits.

## Contact capture and attribution

New receipts keep the selected service, form language and optional target market. The inbox records a supported source item from a contact link or a same-site referring page. Its type and ID are independent of the visitor’s editable message. For example, an Arabic brief can come from the Qatar guide and request work in Oman. The Google Form mirror uses its existing radio choices and includes the precise service and source in the message. Older `content` and `other` values retain their original codes and have legacy labels in the inbox.

Apply `supabase/migrations/20261210160000_portfolio_share_activity.sql` before releasing the updated tracker. WhatsApp, email and copy-link controls on the diagnostic emit `share`. Owner-directed WhatsApp, email and phone clicks carry `contact_scope=owner`. A completed enquiry has its own `lead_form` event. Historical click totals can include shares or other recipients. The first private receipt with the owner marker establishes the start of observed coverage. To forward diagnostic shares to GA4, the GTM container must forward the `share` event with its `method` and `content_type` parameters.

## Content performance

Open Content in the private workspace or use the local preview at `/admin/?demo=1&view=content`. Search the public catalogue by title or path. Each item opens its matching enquiries with the same date range, including won and lost briefs. The inbox filters and CSV export respect that selection. Unassigned opens receipts whose recorded source does not match the catalogue.

Apply `supabase/migrations/20261210170000_portfolio_content_attribution.sql` before release. Both counts and drilldowns use one eligibility rule covering 7, 28 or 90 Muscat calendar days through the selected day. Spam and marked QA receipts are excluded. Each eligible receipt belongs to one item or to Unassigned. An explicit source path takes priority over the original referring page. Template demos count with their template, and language-specific pages retain separate totals.

Page views, landing-page sessions and WhatsApp, email and phone clicks come from GA4 through yesterday at the latest. Search landing clicks use Search Console final web-search data through three days ago at the latest. Both start on the selected start date. GA4 uses its property timezone and Search Console uses Pacific Time. Fragment-only items share a page and have no separate traffic report. Missing, partial and failed reports carry coverage labels. Historical contact-click totals can include shares recorded before the tracker update.

Run `node scripts/test-content.mjs` to check catalogue addresses and report behavior. On a migrated disposable PostgreSQL database, run `psql -v ON_ERROR_STOP=1 -f tests/content-attribution.sql` to verify attribution, reconciliation, date boundaries and permissions.

## Reports overview

Signing in at `/admin/` opens Overview. Enquiries opens at `/admin/?view=enquiries`. Overview shows GA4 sessions and page views, Search Console clicks and impressions, and GA4 active users in the last 30 minutes. Each source displays its reporting window. Select a metric to open its detailed report. Apply `supabase/migrations/20261210180000_portfolio_reporting.sql` after the content and workflow migrations. The overview reads the private receipt store independently of Google. Local preview is available with `&demo=1`.

The mobile home-screen app starts at `/admin/`. Its Overview lists up to three priority enquiries, with due follow-ups first and the oldest unanswered briefs next. Each opens its receipt directly. The top pages are ranked by attributed enquiries for the selected period. The GA4 views alongside them use the available completed reporting days.

Awaiting first reply and due follow-ups show the current queues across all receipt dates. The period picker applies to submitted briefs, reply coverage and recorded outcomes. Submitted briefs use the same Muscat date boundaries and spam/test exclusions as Content. Median first reply uses the earliest explicit sent time for each brief received in that period, including replies logged later. Coverage gives the number of measured briefs and the full eligible receipt count.

Won and lost use each eligible brief’s latest recorded status change within the selected window, regardless of its original receipt date. Reopening a brief in the same window removes its previous outcome from that window. A legacy status without dated history contributes no recorded outcome. The submitted, won and lost links open their exact selection in the private inbox and CSV export.

Nine detailed reports retain the existing provider filters, tables, charts and exports. Open `/admin/?view=report&report=pages` for aggregate content engagement, or use Content to investigate one catalogue item. The detailed Google reports use their own completed reporting windows. A linked consented journey can be opened independently of Google.

On a disposable migrated database, run `psql -v ON_ERROR_STOP=1 -f tests/report-overview.sql` for date boundaries, large receipt counts, replies, outcomes and repeat-click isolation.

## Reporting semantics

- Traffic: GA4 property 515896463, measurement G-DDNBW2YBFL. Date presets are 7, 28 and 90 completed days, ending yesterday. Date boundaries are selected in Asia/Muscat; GA4 applies its configured property timezone.
- SEO: URL-prefix property `https://hisanali.com/`, final web-search data, ending three days ago. Search Console uses Pacific Time. Each source has its own equal-length previous period.
- Country and device filters apply to all historical API requests; realtime deliberately remains all visitors and is labelled accordingly.
- GA4 contact clicks count WhatsApp, email and phone events. Form confirmations, downloads and contact CTA clicks have separate counts. Reports counts submitted briefs by saved receipt ID.
- Full-period distinct visitors and Search Console aggregate CTR/position are queried directly, never summed/averaged from detail rows.
- Data failures remain unavailable, distinct from a successful report with zero activity. Daily charts plot returned dates; search query tables omit privacy-hidden queries. Tables show top 100 GA4 rows (250 for pages) and top 250 Search Console rows, with truncation notices. CSV includes the current view's searched rows, displayed trend series, filter values and source dates.
- `lead_location` is not queried until a GA4 custom dimension is registered. Existing Google settings are not changed by this app.
- No sales revenue, exact-person journeys, session recordings or visitor identities are inferred.

## Connections and receipt reconciliation

Connections checks the private inbox across all dates and the form delivery states for receipts from the last 28 Muscat dates. These operational counts include spam and marked tests. Google Analytics and Search Console each show the dates requested and the latest day with a reported row. The sheet check reads the response header. Each source can be checked again independently.

For a new website enquiry, open **Receipt details** and copy its receipt ID. Search that ID in **Connections → Response sheet** and compare the original message. A successful Google Form request is recorded as accepted. The matching sheet row confirms that the response reached the sheet. Older mirrors can lack an ID. Compare their original fields manually and keep ambiguous rows unresolved.

Search and export the inbox with the appropriate status filter, including **All** for closed receipts. Inbox CSV includes the receipt ID, private notes and contact details across all matching pages. The sheet CSV includes original worksheet row numbers and all matches in A1:H5000, up to 4,999 response rows. Open the original spreadsheet to check responses beyond that range. Sheet-only responses belong to the historical archive.

## Redesign release check

1. In staging, apply the enquiry follow-up, share-activity, content attribution and reporting migrations from 10 December 2026 in filename order. Check the deployed migration history before applying any to production. Phase 6 adds no migration.
2. Open a private admin destination while signed out. Sign in as the allowed owner, verify the return destination, compare a known receipt across inbox, response sheet and both CSVs, save a follow-up and sign out. Verify a signed-out request to the private inbox returns 401. Repeat the navigation and editor checks on a phone.
3. Keep the previous Worker and static asset version available. To restore the previous interface, restore its Worker and assets together and retain the additive database schema. Compare the same receipt and its history before and after the switch. Older interfaces show only the workflow fields they supported.
4. After release approval, follow [the Cloudflare release procedure](./cloudflare-deployment.md) and verify the owner workflow on the production domain.

## Security and operations

OAuth authorization-code flow uses PKCE and an expiring encrypted state cookie. The verified Google account email must match the server-side allowlist. Access/refresh tokens are kept in an authenticated encrypted HttpOnly cookie, with Secure on HTTPS, SameSite=Lax, `/admin` scope and an eight-hour session lifetime. Tokens are never returned as report JSON or placed in localStorage. Sign-out is a same-origin POST. Responses are no-store, noindex and cannot be embedded in frames. A restrictive CSP is applied. Production has no demo or development-login bypass.

Reports are queried with concurrency capped at three per request and overall deadlines and cached in server memory for five minutes, scoped to account/property/filters. Serverless instances do not share this cache. Realtime uses a separate authenticated endpoint, a 25-second server cache, and 30-second browser polling while visible. It includes recent users, pages, events, countries, cities, devices and per-minute activity. Google processing can still delay events by a few minutes. Historical reports refresh every five minutes. Filter switches cancel stale browser requests; partial provider failures do not hide available reports.

The legacy file-serving route now denies dotfiles, internal source/dependency directories, sensitive source/config extensions and paths outside the project root (including symlink escapes). This is required before storing OAuth credentials.

## References

- [Google Analytics Data API reporting](https://developers.google.com/analytics/devguides/reporting/data/v1/basics)
- [Search Console Search Analytics API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- [Google web server OAuth](https://developers.google.com/identity/protocols/oauth2/web-server)

Production uses `vercel.json` rewrites for `/admin` and `/admin/:path*`. Public assets are packed into `.vercel/site-static`; application code, environment files, tests and dependency trees are not static output. The existing public pages and multiplayer function are preserved.

## Lead tracking (Google Tag Manager)

`site-shell.js` pushes `lead_whatsapp`, `lead_email`, `lead_phone`, `lead_form`, `cta_contact` and `file_download` to the dataLayer on click. They only reach GA4 if container `GTM-PNT5FCX5` forwards them:

1. Trigger: **Custom Event**, event name `^(lead_whatsapp|lead_email|lead_phone|lead_form|cta_contact)$`, regex matching on.
2. Tag: **Google Analytics: GA4 Event**, measurement ID `G-DDNBW2YBFL`, event name `{{Event}}`, parameter `lead_location` = Data Layer Variable `lead_location`. Fire on the trigger above.
3. Submit and publish, then click a contact button and watch **Leads → Tracking health → Last 30 min**.

Historical reports end yesterday; today's clicks appear under "Last 30 min" (realtime) and "Today so far" (intraday, may lag a few hours).

## Map and demographics

- `public/insights/world.json` is generated by `scripts/build-admin-map.mjs` (instructions in the file). It is self-hosted because the admin CSP blocks third-party map tiles.
- Age, gender and interests need **Google signals** (GA4 Admin → Data collection). Google withholds small groups, so these panels may stay empty on low traffic. Individual visitor identities are never available.

### Private website activity (8 October 2026)

`site-activity.js` is injected exactly once into every static HTML page by the packaging step, including standalone tools and games. Local routes use the same injection. Admin pages are excluded. The former lead listener in `site-shell.js` is replaced, preserving the six published GTM lead event names. The contact studio emits `lead_form` after its Google Form request resolves; the cross-origin opaque response cannot prove the form was delivered.

The collector at `/api/site-activity/` accepts bounded same-origin batches, strips query strings and personal contact text, stores only approved fields, and deduplicates event UUIDs. It does not store visitor IDs, form values or IP addresses. An IP hash is held briefly in server memory for basic per-instance abuse limiting; this is not a globally distributed rate limiter. Browser blocking, offline navigation and very high event volume can reduce collection.

Supabase project `dpoeokcyykttgcsumahz` was resumed. The separate `portfolio_activity` table and two invoker RPC functions are defined in `supabase/migrations/20261008165013_portfolio_activity.sql`. RLS is enabled, with no anonymous or authenticated role access; only the server service role can read/write. No existing tables were changed. The migration was applied directly with the CLI, without migration history changes. The new table's events older than 30 days are pruned on each receipt.

`/admin/activity/` requires the existing owner session and is not publicly readable. Live activity and Leads & actions poll it every five seconds while visible. The stream displays the newest 300 events from 24 hours; counters query the full current day (Oman time) and last 30 minutes. These are separate from GA4's aggregates and must not be added together. Google realtime refreshes every 30 seconds; history and SEO retain their reporting delays.

Checks: `node --test tests/site-activity.test.mjs`, `npx tsc --noEmit`, `node scripts/build-static-output.mjs`, anonymous read/write denial, Supabase security advisors, browser click to database and private admin. Supabase free projects can pause after inactivity; a pause is shown as an unavailable feed rather than zero activity.

## Email replies from the admin

The Reply sheet sends email through the Gmail API as the signed-in owner (`POST /admin/send-reply/`). The server takes the recipient from the stored enquiry, never from the browser, sends the message, then records a reply with `channel: Email` through `portfolio_apply_enquiry_action`. That sets the first reply time, moves New/Read to Contacted and writes a history event. A retried request with the same request ID is not sent twice by the same server instance. If the mail is sent but the record fails, the sheet says so and offers **Record sent reply**.

The send button appears only when the session holds the `gmail.send` permission. After adding the scope, the owner must sign out and sign in again and allow **Send email on your behalf**. Without it, the sheet falls back to opening the email app.

import { reportHref } from './report-directory';
import { accountMenu } from './account';

export const adminAppHead = `<meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><link rel="manifest" href="/insights/admin.webmanifest"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Hisan Admin"><meta name="theme-color" content="#eceef2" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#0f1115" media="(prefers-color-scheme:dark)"><link rel="apple-touch-icon" href="/insights/admin-180.png?v=2"><script defer src="/insights/admin-format.js"></script><script defer src="/insights/admin-nav.js"></script>`;

// One set of pages for every admin screen: pills on desktop, a five-pill bar on the phone.
export type AdminPage = 'overview' | 'enquiries' | 'traffic' | 'seo' | 'content' | 'live' | 'settings';
const pages: [AdminPage, string][] = [
  ['overview', 'Overview'],
  ['enquiries', 'Enquiries'],
  ['traffic', 'Traffic'],
  ['seo', 'SEO'],
  ['content', 'Content'],
  ['live', 'Live'],
  ['settings', 'Settings'],
];
export function pageHref(id: AdminPage, demo: boolean) {
  if (id === 'overview') return '/admin/' + (demo ? '?demo=1' : '');
  if (id === 'traffic') return reportHref('overview', demo);
  if (id === 'seo' || id === 'live') return reportHref(id, demo);
  return '/admin/?view=' + id + (demo ? '&amp;demo=1' : '');
}
export function pageOf(view?: string | null): AdminPage | null {
  if (!view) return null;
  if (view === 'followups') return 'enquiries';
  if (view === 'connections' || view === 'sheet') return 'settings';
  if (['overview', 'audience', 'traffic'].includes(view)) return view === 'overview' ? 'overview' : 'traffic';
  if (view === 'pages') return 'content';
  return pages.some(([id]) => id === view) ? (view as AdminPage) : null;
}
export function pillNavigation(demo: boolean, current?: AdminPage | null) {
  return `<nav class="pill-nav" aria-label="Admin pages">${pages
    .map(([id, label]) => `<a href="${pageHref(id, demo)}"${current === id ? ' aria-current="page"' : ''}>${label}</a>`)
    .join('')}</nav>`;
}
export function mobileNavigation(demo: boolean, current?: AdminPage | null) {
  const main: AdminPage[] = ['overview', 'enquiries', 'traffic', 'seo'];
  const label = (id: AdminPage) => (id === 'overview' ? 'Home' : pages.find(([key]) => key === id)![1]);
  const more = current && !main.includes(current);
  return `<nav class="mobile-destinations" aria-label="Quick navigation">${main
    .map((id) => `<a href="${pageHref(id, demo)}"${current === id ? ' aria-current="page"' : ''}><span>${label(id)}</span></a>`)
    .join('')}<button type="button" id="more-pages" aria-haspopup="dialog" aria-controls="more-sheet"${more ? ' class="current"' : ''}><span>More</span></button></nav>
<dialog id="more-sheet" class="more-sheet" aria-label="More pages"><nav aria-label="More pages">${pages
    .filter(([id]) => !main.includes(id))
    .map(([id, name]) => `<a href="${pageHref(id, demo)}"${current === id ? ' aria-current="page"' : ''}>${name}</a>`)
    .join('')}<a href="/admin/?view=followups${demo ? '&amp;demo=1' : ''}">Follow-ups</a><a href="/admin/?view=sheet${demo ? '&amp;demo=1' : ''}">Response sheet</a></nav><form method="dialog"><button class="secondary">Close</button></form></dialog>`;
}

// The one top bar every admin page shares: same markup, same place, so only the page below it changes.
const themeIcons = '<svg class="t-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg><svg class="t-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6z"/></svg>';
export function topBar(demo: boolean, current: AdminPage | null, mode = '', className = '') {
  return `<aside id="sidebar"${className ? ` class="${className}"` : ''} aria-label="Admin navigation"><a class="brand" href="/admin/${demo ? '?demo=1' : ''}"><span class="mark">H</span><b>Hisan’s site</b></a>${pillNavigation(demo, current)}<div class="tools"><span class="mode">${mode}</span><button type="button" id="theme-toggle" class="theme-toggle" aria-label="Switch to dark mode" title="Light or dark">${themeIcons}</button>${accountMenu(demo)}</div></aside>`;
}

import { reportHref } from './report-directory';

export const adminAppHead = `<meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><link rel="manifest" href="/insights/admin.webmanifest"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Hisan Admin"><meta name="theme-color" content="#f5f5f0" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#161719" media="(prefers-color-scheme:dark)"><link rel="apple-touch-icon" href="/insights/admin-180.png"><script defer src="/insights/admin-format.js"></script>`;

const destinations = [
  ['overview', 'Overview', '<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>'],
  ['enquiries', 'Enquiries', '<path d="m3 13 3-7h12l3 7v6H3zM3 13h5l2 3h4l2-3h5"/>'],
  ['followups', 'Follow-ups', '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>'],
  ['live', 'Live activity', '<path d="M2 12h5l3-7 4 14 3-7h5"/>'],
  ['settings', 'Settings', '<path d="M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11"/><circle cx="10" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>'],
] as const;

export function mobileNavigation(demo: boolean, current?: string | null) {
  const home = '/admin/' + (demo ? '?demo=1' : '');
  const links = destinations.map(([id, label, shape]) => {
    const href = id === 'overview' ? home : id === 'live' ? reportHref('live', demo) : '/admin/?view=' + id + (demo ? '&amp;demo=1' : '');
    return `<a href="${href}"${current === id ? ' aria-current="page"' : ''}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${shape}</svg><span>${label}</span></a>`;
  });
  return `<nav class="mobile-destinations" aria-label="Quick navigation">${links.join('')}</nav>`;
}

import { reportHref } from './report-directory';

export const adminAppHead = `<meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><link rel="manifest" href="/insights/admin.webmanifest"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Hisan Admin"><meta name="theme-color" content="#e8e1d3" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#0c1612" media="(prefers-color-scheme:dark)"><link rel="apple-touch-icon" href="/insights/admin-180.png"><script defer src="/insights/admin-format.js"></script>`;

const destinations = [
  ['overview', 'Today', '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>'],
  ['enquiries', 'Desk', '<path d="M3.5 6h17v12h-17zM3.5 10h17"/>'],
  ['followups', 'Follow-ups', '<path d="M5 4h14v16H5zM9 9h6M9 13h4"/><path d="m14 16 1.5 1.5L19 14"/>'],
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

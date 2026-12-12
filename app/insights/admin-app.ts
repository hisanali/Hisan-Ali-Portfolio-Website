import { reportHref } from './report-directory';

export const adminAppHead = `<meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><link rel="manifest" href="/insights/admin.webmanifest"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Hisan Admin"><meta name="theme-color" content="#ffffff" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#0b0b0b" media="(prefers-color-scheme:dark)"><link rel="apple-touch-icon" href="/insights/admin-180.png"><script defer src="/insights/admin-format.js"></script>`;

const destinations = [
  ['overview', 'Today', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 4h3v5.4l3.6 2.1-1.5 2.6-5.1-3z'],
  ['enquiries', 'Desk', 'M2 3h20v5H2zM2 10h20v5H2zM2 17h20v4H2z'],
  ['followups', 'Follow-ups', 'M3 4h18v17H3zM5 9h14v10H5zM7 1h3v3H7zM14 1h3v3h-3zM8 13.5l1.5-1.5 2 2 4-4 1.5 1.5-5.5 5.5z'],
  ['live', 'Live activity', 'M1 11h5.2l2.6-6.2 4.3 12.6 2.6-6.4H23v2.6h-6.6l-3.7 9-4.2-12.4-1.6 3.4H1z'],
  ['settings', 'Settings', 'M3 5h4v2H3zM7 3h4v6H7zM11 5h10v2H11zM3 11h11v2H3zM14 9h4v6h-4zM18 11h3v2h-3zM3 17h2v2H3zM5 15h4v6H5zM9 17h12v2H9z'],
] as const;

export function mobileNavigation(demo: boolean, current?: string | null) {
  const home = '/admin/' + (demo ? '?demo=1' : '');
  const links = destinations.map(([id, label, shape]) => {
    const href = id === 'overview' ? home : id === 'live' ? reportHref('live', demo) : '/admin/?view=' + id + (demo ? '&amp;demo=1' : '');
    return `<a href="${href}"${current === id ? ' aria-current="page"' : ''}><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="${shape}"/></svg><span>${label}</span></a>`;
  });
  return `<nav class="mobile-destinations" aria-label="Quick navigation">${links.join('')}</nav>`;
}

import { configuration } from './security';
export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export function accountMenu(demo: boolean) {
  const suffix = demo ? '&amp;demo=1' : '';
  return `<details class="account-control"><summary aria-label="Owner account"><img alt="" src="/desk/img/portrait-sm.webp"><i data-ui-arrow="chevron-down" aria-hidden="true"></i></summary><div class="account-panel"><strong>Hisan Ali</strong><small>${demo ? 'Fictional preview' : escapeHtml(configuration().email)}</small><a href="/admin/?view=sources${suffix}">Connections</a>${demo ? '<a href="/admin/">Exit preview</a>' : '<form action="/admin/logout/" method="post"><button type="submit">Sign out</button></form>'}</div></details>`;
}

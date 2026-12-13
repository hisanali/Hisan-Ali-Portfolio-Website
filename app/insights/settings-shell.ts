import { workspaceStart } from './workspace-shell';
import { configuration } from './security';
import { escapeHtml } from './account';

const chevron = '<svg class="s-chev" viewBox="0 0 20 20" aria-hidden="true"><path d="m8 5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const icon = (path: string, tone: string) =>
  `<span class="s-ico ${tone}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
const icons = {
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0',
  plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
  sheet: 'M5 3h14v18H5zM5 9h14M5 15h14M11 3v18',
  pulse: 'M3 12h4l2-6 4 12 2-6h6',
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  inbox: 'M3 13h5l1 3h6l1-3h5M5 5h14l2 8v6H3v-6z',
  clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
};
const toggle = (pref: string, title: string, hint: string, tone: string, glyph: string) =>
  `<label class="s-row s-switch-row">${icon(glyph, tone)}<span class="s-text"><b>${title}</b><small>${hint}</small></span><input type="checkbox" role="switch" class="s-switch" data-pref="${pref}"></label>`;

export function settingsShell(mode: 'live' | 'demo', mailReady = false) {
  const demo = mode === 'demo';
  const suffix = demo ? '&amp;demo=1' : '';
  const email = demo ? 'Fictional preview' : escapeHtml(configuration().email);
  const account = `<section class="s-card s-account"><img class="s-avatar" src="/desk/img/avatar.webp" alt=""><div class="s-who"><b>Hisan Ali</b><small>${email}</small></div>${
    demo
      ? '<a class="s-pill" href="/admin/">Exit preview</a>'
      : '<form action="/admin/logout/" method="post"><button class="s-pill" type="submit">Sign out</button></form>'
  }</section>`;
  const mail = mailReady
    ? `<section class="s-card s-mail is-ready" aria-labelledby="mail-title"><div class="s-mail-head">${icon(icons.mail, 't-white')}<div><h2 id="mail-title">Email replies</h2><p>Ready. Replies you write in the admin are sent from your Gmail.</p></div><span class="s-badge">On</span></div></section>`
    : `<section class="s-card s-mail" aria-labelledby="mail-title"><div class="s-mail-head">${icon(icons.mail, 't-white')}<div><h2 id="mail-title">Email replies</h2><p>Not set up yet. Until then, Reply opens your email app.</p></div><span class="s-badge">Off</span></div>
<ol class="s-steps"><li><span>Turn on the Gmail API in your Google Cloud project.</span></li><li><span>Add the <b>gmail.send</b> permission on the consent screen.</span></li><li><span>Sign in again and allow “Send email on your behalf”.</span></li></ol>${
        demo ? '' : '<a class="s-pill s-pill-dark" href="/admin/login/?view=settings">Sign in again</a>'
      }</section>`;
  return (
    workspaceStart(mode, 'settings') +
    `
<div class="page-head s-head"><h1>Settings</h1></div>
<div class="s-grid">
<div class="s-col">
${account}
${mail}
<section class="s-card" aria-labelledby="theme-title"><h2 id="theme-title" class="s-title">Appearance</h2>
<div class="s-segment" role="radiogroup" aria-label="Theme on this device">
<label><input type="radio" name="admin-theme" value="system"><span>Auto</span></label><label><input type="radio" name="admin-theme" value="light"><span>Light</span></label><label><input type="radio" name="admin-theme" value="dark"><span>Dark</span></label></div>
<p class="s-note">Auto follows your phone’s setting.</p></section>
</div>
<div class="s-col">
<section class="s-card" id="visit-alerts" aria-labelledby="notification-title"><h2 id="notification-title" class="s-title">Notifications</h2>
<p id="alerts-status" class="s-note" role="status">Checking this device…</p>
<fieldset id="alerts-options" class="s-list" hidden><legend class="sr">Notifications on this device</legend>
${toggle('enquiries', 'New enquiries', 'Opens the brief they sent.', 't-orange', icons.inbox)}
${toggle('followups', 'Follow-ups due', 'From 9:00 AM on the due day.', 't-yellow', icons.clock)}
${toggle('visits', 'Website visits', 'Opens Live activity.', 't-blue', icons.eye)}
${toggle('quiet', 'Quiet hours', '10 PM – 8 AM. Alerts wait until morning.', 't-black', icons.moon)}</fieldset>
<div class="s-actions"><button class="s-pill" id="alerts-test" type="button" hidden>Send test alert</button><button type="button" class="s-pill" id="alerts-retry" hidden>Check again</button></div></section>
<section class="s-card" aria-labelledby="data-title"><h2 id="data-title" class="s-title">Data</h2><nav class="s-list">
<a class="s-row" href="/admin/?view=sources${suffix}">${icon(icons.plug, 't-green')}<span class="s-text"><b>Connections</b><small>Google Analytics, Search Console, enquiry storage</small></span>${chevron}</a>
<a class="s-row" href="/admin/?view=sheet${suffix}">${icon(icons.sheet, 't-purple')}<span class="s-text"><b>Response sheet</b><small>Older Google Forms replies</small></span>${chevron}</a>
<a class="s-row" href="/admin/?view=report&amp;report=sources${suffix}">${icon(icons.pulse, 't-blue')}<span class="s-text"><b>Tracking check</b><small>What is measured and how</small></span>${chevron}</a></nav></section>
<section class="s-card s-app" aria-labelledby="app-title">${icon(icons.phone, 't-black')}<div><h2 id="app-title">Use it like an app</h2><p>In Safari, tap Share, then Add to Home Screen. Notifications work only from the Home Screen app.</p></div></section>
</div>
</div></main></div><script defer src="/insights/visit-alerts.js?v=4"></script></body></html>`
  );
}

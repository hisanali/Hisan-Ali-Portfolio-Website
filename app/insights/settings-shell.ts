import { workspaceStart } from './workspace-shell';

export function settingsShell(mode: 'live' | 'demo') {
  const suffix = mode === 'demo' ? '&amp;demo=1' : '';
  return workspaceStart(mode, 'settings') + `
<div class="heading"><h1>Settings</h1></div>
<div class="settings-list">
<section id="visit-alerts" aria-labelledby="notification-title"><h2 id="notification-title">Mobile notifications</h2>
<p id="alerts-status" role="status">Checking this device…</p>
<fieldset id="alerts-options" hidden><legend class="sr">Notifications on this device</legend>
<label><input type="checkbox" data-pref="enquiries"><span>New enquiries<small>Open the submitted brief.</small></span></label>
<label><input type="checkbox" data-pref="followups"><span>Follow-ups due<small>From 9:00 AM on the due date, Oman time.</small></span></label>
<label><input type="checkbox" data-pref="visits"><span>Website visits<small>Open Live Activity.</small></span></label>
<label><input type="checkbox" data-pref="quiet"><span>Quiet hours<small>10:00 PM–8:00 AM Oman. Enquiry and follow-up alerts wait. Visit alerts are muted.</small></span></label></fieldset>
<button class="secondary" id="alerts-test" type="button" hidden>Send test alert</button>
<button type="button" class="secondary" id="alerts-retry" hidden>Check again</button></section>
<section><h2>Appearance</h2><label for="admin-theme-choice">Theme on this device</label>
<select id="admin-theme-choice"><option value="system">Use device setting</option><option value="light">Light</option><option value="dark">Dark</option></select></section>
<section><h2>Connections</h2><p>Check Google Analytics, Search Console, enquiry storage and the response sheet.</p><a class="settings-link" href="/admin/?view=sources${suffix}">Manage connections <i data-ui-arrow="right" aria-hidden="true"></i></a></section>
</div></main></div><script defer src="/insights/visit-alerts.js?v=3"></script></body></html>`;
}

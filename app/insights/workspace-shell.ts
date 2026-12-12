import { adminAppHead, mobileNavigation } from './admin-app';
import { accountMenu } from './account';
export function workspaceStart(
  mode: 'live' | 'demo',
  view: 'content' | 'enquiries' | 'followups' | 'overview' | 'connections' | 'sheet' | 'settings',
) {
  const demo = mode === 'demo';
  const name = {
    content: 'Content',
    enquiries: 'Desk',
    followups: 'Follow-ups',
    overview: 'Today',
    connections: 'Connections',
    sheet: 'Response sheet',
    settings: 'Settings',
  }[view];
  const link = (view: string) => '/admin/?' + (demo ? 'demo=1&amp;' : '') + 'view=' + view;
  const active = (destination: string) => (destination === view ? 'class="active" aria-current="page"' : '');
  const asset =
    view === 'settings' ? 'settings' : view === 'connections' || view === 'sheet'
      ? 'manage'
      : view === 'overview'
        ? 'overview'
        : view === 'content'
          ? 'content'
          : 'inbox';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">${adminAppHead}<meta name="robots" content="noindex,nofollow"><title>${name} · Hisan Ali admin</title><link rel="icon" href="/desk/icons/icon-192.png"><link rel="stylesheet" href="/insights/inbox.css"><link rel="stylesheet" href="/insights/account.css"><link rel="stylesheet" href="/insights/arrows.css"><script defer src="/insights/account.js"></script><script src="/insights/theme.js"></script><script defer src="/insights/workspace.js"></script>${asset !== 'inbox' ? `<link rel="stylesheet" href="/insights/${asset}.css">` : ''}<script defer src="/insights/${asset}.js"></script><link rel="stylesheet" href="/insights/mobile.css"><link rel="stylesheet" href="/insights/desk.css"><script defer src="/admin/enquiry-code.js"></script></head>
<body data-mode="${mode}" data-view="${view}"><a class="skip" href="#main">Skip to ${name.toLowerCase()}</a><div class="workspace">
<aside id="sidebar" aria-label="Admin navigation"><a class="brand" href="/admin/${demo ? '?demo=1' : ''}"><span class="mark">h.</span><span><b>Hisan&rsquo;s desk</b><small>Private admin</small></span></a>
<nav aria-label="Workspace"><p>Workspace</p><a ${active('overview')} href="/admin/${demo ? '?demo=1' : ''}"><i data-icon="clock"></i>Today</a><a ${active('enquiries')} href="${link('enquiries')}"><i data-icon="desk"></i>Desk</a><a ${active('followups')} href="${link('followups')}"><i data-icon="followup"></i>Follow-ups</a><p>Insights</p><a ${active('content')} href="${link('content')}"><i data-icon="pages"></i>Content</a><a href="${view === 'overview' ? '' : link('overview')}#investigate"><i data-icon="chart"></i>Reports</a><p>Manage</p><a ${view === 'connections' ? 'class="active"' : active('settings')} href="${link('settings')}"><i data-icon="settings"></i>Settings</a><a ${active('sheet')} href="${link('sheet')}"><i data-icon="sheet"></i>Response sheet</a></nav>
<div class="owner"><img src="/desk/img/portrait-sm.webp" alt=""><div><b>Hisan Ali</b><small>Workspace owner</small></div></div></aside>
${mobileNavigation(demo, view === 'connections' ? 'settings' : view)}
<main id="main" tabindex="-1"><header class="top"><button id="menu" type="button" aria-expanded="false" aria-controls="sidebar"><i data-icon="menu"></i> Workspace</button><span class="crumb">Workspace &nbsp;/&nbsp; <b>${name}</b></span><div class="tools"><span class="mode">${demo ? (view === 'content' || view === 'overview' ? 'Fictional metrics' : ['settings','connections','sheet'].includes(view) ? 'Preview' : 'Fictional enquiries') : 'Private workspace'}</span>${accountMenu(demo)}</div></header>
`;
}

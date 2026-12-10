import { workspaceStart } from './workspace-shell';
export function contentShell(mode: 'live' | 'demo') {
  return (
    workspaceStart(mode, 'content') +
    `
<div class="library-heading"><div><nav id="trail" aria-label="Content breadcrumb"></nav><h1 id="library-title" tabindex="-1">Content</h1><p id="period-label"></p></div><div class="library-controls"><label><span class="sr">Reporting period</span><select id="content-period"><option value="7">Last 7 days</option><option value="28" selected>Last 28 days</option><option value="90">Last 90 days</option></select></label><button id="reload-content" class="secondary" aria-label="Refresh content" title="Refresh content"><i data-icon="refresh"></i></button></div></div>
<p id="coverage" role="status" hidden></p><div id="summary"></div><div id="browse-tools" hidden><label class="search"><i data-icon="search"></i><input id="content-search" type="search" maxlength="100" placeholder="Find a page, tool or template" aria-label="Search content"></label></div><div id="library" aria-busy="true"><p class="empty">Loading content…</p></div><p id="announcement" role="status" class="sr"></p>
</main></div></body></html>`
  );
}

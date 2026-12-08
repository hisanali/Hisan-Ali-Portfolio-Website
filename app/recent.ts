/* "Pick up where you left off": tools, games and worlds a visitor opened, remembered on
   their device only (localStorage 'desk-recent', newest first, eight at most).
   Each tool, game and world page records itself with a small inline script added here at
   build time, so full-screen pages without the desk shell are remembered too. Quick games
   record themselves from the game player. A page shows the list where it carries
   <!--desk:recent:Tool,Game--><!--/desk:recent--> (the kinds to show, comma separated). */
import { tools } from './tools-catalog.ts';
import { bigGames, worlds } from './play-catalog.ts';

type Entry = { u: string; t: string; k: string };

const known = new Map<string, Entry>();
for (const tool of tools) known.set(tool.href, { u: tool.href, t: tool.name, k: 'Tool' });
// the Arabic tool pages (scripts/build-arabic-tools.py)
known.set('/ar/tools/whatsapp-link-generator/', { u: '/ar/tools/whatsapp-link-generator/', t: 'مولّد روابط واتساب', k: 'Tool' });
known.set('/ar/tools/qr-code-generator/', { u: '/ar/tools/qr-code-generator/', t: 'مولّد رموز QR', k: 'Tool' });
known.set('/ar/tools/keyword-hashtag-builder/', { u: '/ar/tools/keyword-hashtag-builder/', t: 'منشئ الكلمات المفتاحية والوسوم', k: 'Tool' });
known.set('/ar/tools/image-to-pdf/', { u: '/ar/tools/image-to-pdf/', t: 'تحويل الصور إلى PDF', k: 'Tool' });
for (const game of bigGames) known.set(game.href, { u: game.href, t: game.name, k: 'Game' });
for (const world of worlds) known.set(world.href, { u: world.href, t: world.name, k: 'World' });

/* shared by the inline recorder and the game player: keeps the list unique, newest first */
const remember = (entry: string) => `try{var k='desk-recent',e=${entry},r=JSON.parse(localStorage.getItem(k)||'[]').filter(function(x){return x&&x.u!==e.u});r.unshift(e);localStorage.setItem(k,JSON.stringify(r.slice(0,8)))}catch(_){}`;

export function markRecent(html: string, pathname: string) {
  const entry = known.get(pathname);
  const cleaned = html.replace(/<script id="desk-recent">[\s\S]*?<\/script>/, '');
  if (!entry || !cleaned.includes('</head>')) return cleaned;
  return cleaned.replace('</head>', () => `<script id="desk-recent">${remember(JSON.stringify(entry))}</script></head>`);
}

/* Rendered while the page is read, straight after its container, so it never moves
   content that is already on screen. Only same-site paths are shown. */
const row = (kinds: string, heading: string) => `<div class="d-recent" data-kinds="${kinds}" hidden><p class="d-mono">${heading}</p><ul></ul></div><script>(function(d){var ks=d.dataset.kinds.split(','),r=[];try{r=JSON.parse(localStorage.getItem('desk-recent')||'[]')}catch(_){}r=r.filter(function(x){return x&&typeof x.u==='string'&&/^\\/[^\\/]/.test(x.u)&&ks.indexOf(x.k)>-1}).slice(0,5);if(!r.length)return;var u=d.querySelector('ul');r.forEach(function(x){var l=document.createElement('li'),a=document.createElement('a'),b=document.createElement('b'),s=document.createElement('small');a.href=x.u;b.textContent=x.t;s.textContent=x.k;a.append(b,s);l.append(a);u.append(l)});d.hidden=false})(document.currentScript.previousElementSibling)</script>`;

export function fillRecent(html: string) {
  return html.replace(/<!--desk:recent:([\w,]+)-->[\s\S]*?<!--\/desk:recent-->/g, (_match, kinds: string) => `<!--desk:recent:${kinds}-->${row(kinds, 'Pick up where you left off')}<!--/desk:recent-->`);
}

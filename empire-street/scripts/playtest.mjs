// Automated playthrough: an AI player runs the game at high speed while this script
// records the unlock timeline, income and any console errors.
// Usage: node scripts/playtest.mjs [speed=8] [maxGameMinutes=45] [shotDir]
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [speed = '8', maxMin = '45', shotDir = ''] = process.argv.slice(2);
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
// ES_VIEW=180x320 renders small, which lets software GL keep up with high speeds.
const [vw, vh] = (process.env.ES_VIEW ?? '390x844').split('x').map(Number);
const page = await browser.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message + '\n' + (e.stack ?? '').split('\n').slice(0, 4).join('\n')));
// ES_LOAD=<save.json> resumes from a checkpoint; ES_DUMP=<dir> writes one at every unlock.
if (process.env.ES_LOAD) {
  await page.goto(new URL('?world=street', url).href);
  await page.waitForFunction(() => window.__es);
  await page.evaluate((text) => { window.__es.persist = () => {}; localStorage.setItem('empire-street-save', text); }, readFileSync(process.env.ES_LOAD, 'utf8'));
}
await page.goto(`${url}?world=street&bot=1&speed=${speed}`);

if (process.env.ES_GRANT) await page.evaluate((n) => { window.__es.save.cash += n; }, +process.env.ES_GRANT);
const seen = new Set();
let lastShot = 0;
let lastStatus = 0;
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

for (;;) {
  await page.waitForTimeout(1500);
  const s = await page.evaluate(() => {
    const g = window.__es;
    const out = {
      t: g.save.stats.playTime, cash: Math.floor(g.save.cash), life: Math.floor(g.save.lifetime), level: g.save.level,
      rate: g.incomeRate, unlocked: [], served: g.save.stats.served, rating: {}, x: g.player.x, z: g.player.z,
      carry: g.player.stack.count, goal: g.goal ? g.goal.text : '', bot: window.__botState ?? '', event: g.event?.kind ?? '',
      pads: g.sites.flatMap((x) => x.pads.map((p) => `${x.def.id}:${p.id}=${Math.round(p.def.cost - (x.save.paid[p.id] ?? 0))}`)), sites: g.sites.map((x) => ({ id: x.def.id, served: x.save.stats.served, wasted: x.save.stats.wasted, angry: x.save.stats.angry, est: Math.round(x.estimateProfit() * 60), active: x.active, rev: Math.round(x.save.stats.revenue) })),
    };
    for (const site of g.sites) {
      if (site.owned && site.def.buy) out.unlocked.push(site.def.id + ':@owned');
      for (const k of Object.keys(site.save.unlocked)) out.unlocked.push(site.def.id + ':' + k);
      out.rating[site.def.id] = +site.save.rating.toFixed(2);
    }
    return out;
  });
  if (s.t - lastStatus > 300) {
    lastStatus = s.t;
    console.log(`     STATUS ${fmt(s.t)} cash $${s.cash} at ${s.x.toFixed(1)},${s.z.toFixed(1)} carry ${s.carry} bot "${s.bot}" event "${s.event}" active ${s.sites.find((x) => x.active)?.id} pads ${s.pads.join(' ')}`);
  }
  let fresh = false;
  for (const u of s.unlocked) {
    if (seen.has(u)) continue;
    seen.add(u);
    fresh = true;
    console.log(`${fmt(s.t)}  ${u.padEnd(26)} lifetime $${s.life}  rate $${(s.rate * 60).toFixed(0)}/min  lvl ${s.level}  served ${s.served}  rating ${JSON.stringify(s.rating)}`);
  }
  if (fresh && process.env.ES_DUMP) {
    const text = await page.evaluate(() => { window.__es.persist(); return localStorage.getItem('empire-street-save'); });
    writeFileSync(`${process.env.ES_DUMP}/save-${String(Math.floor(s.t / 60)).padStart(3, '0')}.json`, text);
  }
  if (shotDir && s.t - lastShot > +(process.env.ES_SHOT_EVERY ?? 240)) {
    lastShot = s.t;
    await page.screenshot({ path: `${shotDir}/${process.env.ES_TAG ?? 'play'}-${String(Math.floor(s.t / 60)).padStart(2, '0')}.png` });
  }
  if (s.t > +maxMin * 60 || (!process.env.ES_FULL && seen.has(process.env.ES_UNTIL ?? 'coffee:manager'))) {
    console.log(`END ${fmt(s.t)} cash $${s.cash} lifetime $${s.life} rate $${(s.rate * 60).toFixed(0)}/min pos ${s.x.toFixed(1)},${s.z.toFixed(1)} carry ${s.carry} goal ${s.goal} sites ${JSON.stringify(s.sites)}`);
    break;
  }
}
if (errors.length) console.log('ERRORS (' + errors.length + '):\n' + [...new Set(errors)].slice(0, 10).join('\n'));
else console.log('No console errors.');
await browser.close();

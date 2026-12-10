import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const window = { LawhaInteractions() {} };
const browser = { window, TextEncoder, Blob, fetch: async url => new Response(await readFile(new URL('.' + url, root))) };
for (const file of ['blocks.js', 'templates.js', 'export.js']) {
  runInNewContext(await readFile(new URL('templates/lawha-builder/demo/' + file, root), 'utf8'), browser);
}
const blocks = window.LawhaBlocks;

test('older footer copy survives layout changes and links Arabic phone numbers and email', () => {
  const site = blocks.starter(), footer = site.pages[0].sections.at(-1);
  footer.props.reach = 'Call +٩٦٨ ٢٤٠٠ ٠٠٠٠ · R&amp;D &lt;team&gt; · hello@example.com';
  footer.props.showNav = false;
  footer.props.social = [];
  const props = JSON.stringify(footer.props);
  for (const layout of blocks.defs.footer.variants) {
    footer.variant = layout.id;
    const html = blocks.html(footer, blocks.context(site, 0));
    assert.doesNotMatch(html, /<nav|class="social"/);
    assert.equal(JSON.stringify(footer.props), props);
    if (['bar', 'center', 'line'].includes(layout.id)) assert.doesNotMatch(html, /data-pic=/);
    else {
      assert.match(html, /href="tel:\+96824000000"/);
      assert.match(html, /href="mailto:hello@example.com"/);
      assert.match(html, /R&amp;D &lt;team&gt;/);
      assert.doesNotMatch(html, /&amp;lt;/);
    }
  }
});

test('a shared footer keeps custom artwork across pages, bundles only visible photos and falls back to email when Contact is removed', async () => {
  const site = blocks.template('tannour').build(), footer = site.pages[0].sections.at(-1);
  assert.ok(site.pages.every(p => p.sections.at(-1) === footer));
  for (const page of site.pages) page.sections = [page.sections[0], footer];
  footer.variant = 'gallery';
  footer.props.secondPhoto = { sample: 'swatches', z: 1.4, alt: 'Custom stonework' };
  const html = blocks.html(footer, blocks.context(site, 0));
  assert.match(html, /alt="Custom stonework"/);
  const photos = async () => Array.from((await window.LawhaExport.build(site)).files).filter(path => path.startsWith('images/')).sort();
  assert.deepEqual(await photos(), ['images/sample-courtyard.webp', 'images/sample-fire-kitchen.webp', 'images/sample-swatches.webp']);
  footer.variant = 'booking';
  assert.deepEqual(await photos(), ['images/sample-fire-kitchen.webp']);
  assert.equal(blocks.footerDestination(footer.props, blocks.context(site, 1)), 'mailto:table@tannour.example');
  footer.props.ctaTo = 'page:' + site.pages[1].id;
  assert.match(blocks.html(footer, blocks.context(site, 0)), new RegExp('href="#page=' + site.pages[1].id + '"'));
});

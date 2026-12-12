import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const window = { LawhaInteractions() {} };
const fetchAsset = async url => new Response(await readFile(new URL('.' + url, root)));
const browser = { window, fetch: fetchAsset, TextEncoder, Blob };
for (const file of ['blocks.js', 'templates.js', 'export.js']) {
  runInNewContext(await readFile(new URL('templates/lawha-builder/demo/' + file, root), 'utf8'), browser);
}
const blocks = window.LawhaBlocks;

test('old quotes keep their copy and assigned portraits follow the author when reordered', () => {
  const p = { items: [{ name: 'First', quote: 'First quote' }, { name: 'Second', quote: 'Second quote', portrait: { img: 'existing', alt: 'Custom' } }] };
  blocks.prepareQuotes(p);
  const originalSample = p.items[0].portrait.sample;
  p.items.reverse();
  blocks.prepareQuotes(p);
  assert.equal(p.items[1].portrait.sample, originalSample);
  assert.equal(p.items[1].quote, 'First quote');
  assert.equal(p.items[0].portrait.img, 'existing');
  assert.equal(p.items[0].portrait.alt, 'Custom');
});

test('the downloaded site includes the displayed portraits and guestbook cover once', async () => {
  const site = blocks.starter(), section = site.pages[0].sections.find(s => s.type === 'quotes');
  site.pages[0].sections = [section];
  const imageFiles = async () => Array.from((await window.LawhaExport.build(site)).files).filter(f => f.startsWith('images/')).sort();
  const portraits = Array.from(section.props.items, i => 'images/sample-' + i.portrait.sample + '.webp').sort();
  assert.equal(new Set(portraits).size, 4);
  section.variant = 'guestbook';
  site.pages.push({ id: 'again', name: 'Again', sections: [section] });
  assert.deepEqual(await imageFiles(), portraits.concat('images/sample-studio.webp').sort());
  section.variant = 'portrait-slider';
  assert.deepEqual(await imageFiles(), portraits);
  section.props.items = [section.props.items[0]];
  assert.doesNotMatch(blocks.html(section, blocks.context(site, 0)), /data-reel-step/);
  for (const v of ['cards', 'big']) {
    section.variant = v;
    assert.deepEqual(await imageFiles(), []);
  }
});

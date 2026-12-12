import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

test('Contact export bundles each visible sample once and preserves older form layouts', async () => {
  const root = new URL('../', import.meta.url);
  const fetchAsset = async url => new Response(await readFile(new URL('.' + url, root)));
  const window = { LawhaInteractions() {} };
  const context = { window, fetch: fetchAsset, TextEncoder, Blob };
  for (const file of ['blocks.js', 'export.js']) {
    runInNewContext(await readFile(new URL('templates/lawha-builder/demo/' + file, root), 'utf8'), context);
  }
  const blocks = window.LawhaBlocks;
  const site = blocks.starter();
  const contact = site.pages[0].sections.find(section => section.type === 'contact');
  site.pages[0].sections = [contact];
  const copy = blocks.make('contact', { variant: 'postcard' });
  const hidden = blocks.make('contact', { variant: 'spread', hidden: true });
  site.pages.push({ id: 'visit', name: 'Visit', sections: [copy, hidden] });
  const images = async () => Array.from((await window.LawhaExport.build(site)).files).filter(file => file.startsWith('images/')).sort();

  contact.variant = 'banner';
  assert.deepEqual(await images(), ['images/sample-studio.webp']);
  contact.variant = 'spread';
  assert.deepEqual(await images(), ['images/sample-courtyard.webp', 'images/sample-studio.webp']);
  copy.hidden = true;
  contact.variant = 'form';
  delete contact.props.photo;
  delete contact.props.detailPhoto;
  assert.match(blocks.html(contact, blocks.context(site, 0)), /<form /);
  assert.deepEqual(await images(), []);
});

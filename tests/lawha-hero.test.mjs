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

test('alternative hero layouts reuse custom images and leave original hero fields intact', () => {
  const props = { title: 'Original heading', pic: { art: 7 }, secondPic: { img: 'upload', z: 2 } };
  for (const layout of ['mosaic', 'reveal', 'invitation', 'split']) blocks.prepareHeroPictures(props, layout);
  assert.deepEqual(props.pic, { art: 7 });
  assert.deepEqual(props.secondPic, { img: 'upload', z: 2 });
  assert.equal(props.title, 'Original heading');
  assert.equal(props.thirdPic.sample, 'dining');
  assert.equal(props.beforePic.sample, 'unfinished');
  assert.equal(props.afterPic.sample, 'studio');
});

test('filmstrip links match the slides and export shares one file per sample across thumbnails and slides', async () => {
  const site = blocks.starter(), hero = site.pages[0].sections.find(s => s.type === 'hero');
  site.pages[0].sections = [hero];
  const render = () => blocks.html(hero, blocks.context(site, 0));
  assert.equal(hero.variant, 'filmstrip');
  assert.equal((render().match(/data-reel-jump=/g) || []).length, 3);
  hero.props.interval = 0;
  assert.match(render(), /data-interval="6"/);
  hero.props.interval = '9';
  hero.props.transition = 'fade';
  assert.match(render(), /data-transition="fade" data-interval="9"/);
  const files = Array.from((await window.LawhaExport.build(site)).files).filter(f => f.startsWith('images/'));
  assert.deepEqual(files.sort(), ['images/sample-courtyard.webp', 'images/sample-dining.webp', 'images/sample-salon.webp']);
  hero.variant = 'chapters';
  assert.equal((render().match(/class="hero-chapter-name"/g) || []).length, 3);
  hero.variant = 'slideshow';
  assert.doesNotMatch(render(), /data-reel-jump=/);
});

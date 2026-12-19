import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { templateImages } from '../scripts/template-images.mjs';

test('responsive thumbnails change only when their own bytes change', t => {
  const root = mkdtempSync(join(tmpdir(), 'thumbs-'));
  t.after(() => rmSync(root, {recursive:true, force:true}));
  mkdirSync(join(root, 'desk/img'), {recursive:true});
  const base = '/desk/img/device-tpl-test';
  const save = (suffix, data) => writeFileSync(join(root, base + suffix + '.webp'), data);
  save('', 'original'); save('-480', 'small');
  const html = `<img src="${base}.webp" srcset="${base}-480.webp 480w, ${base}.webp 880w">`;
  const render = s => templateImages(root)(s, '/templates/');
  const before = render(html);
  assert.equal(render(before), before);
  save('-480', 'replacement');
  assert.notEqual(render(html), before);
  assert.equal(render(html).split('srcset')[0], before.split('srcset')[0]);
  assert.equal(render(before), render(html));
});
test('every gallery cover and deferred showcase image has a version', () => {
  const html = templateImages('.')(readFileSync('templates/index.html','utf8'), '/templates/');
  const images = html.match(/<a class="tp-card-img"[^>]*><img[^>]*>|<img data-preview="[^"]+"/g);
  assert.ok(images.length > 49);
  for (const image of images) assert.doesNotMatch(image, /\.(?:webp|png|jpg)(?!\?v=[a-f0-9]{16})/);
});

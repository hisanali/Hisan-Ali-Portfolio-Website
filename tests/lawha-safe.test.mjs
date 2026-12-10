import test from 'node:test';
import assert from 'node:assert/strict';
import '../templates/lawha-builder/demo/safe.js';
const Safe = globalThis.LawhaSafe;
const site = (props, extra = {}) => ({ v: 1, name: 'Shop', logo: { img: null, h: 40 }, theme: { palette: 'olive' }, pages: [{ id: 'home', name: 'Home', sections: [
  { id: 's1', type: 'header', variant: 'bar', tone: 'paper', pad: 'm', props: { logo: 'Shop' } },
  { id: 's2', type: 'hero', variant: 'split', tone: 'tint', pad: 'm', props, ...extra },
  { id: 's3', type: 'footer', variant: 'bar', tone: 'dark', pad: 'm', props: {} }] }] });

test('a saved Lawha design keeps formatting and loses anything that could run', () => {
  const d = Safe.design(site({
    title: 'Rooms that <i>feel</i> <b>right</b><br>here <a href="https://example.org/a?b=1&amp;c=2">link</a>',
    text: '<img src=x onerror=alert(1)>Hello <script>alert(1)</script><a href="javascript:alert(1)">x</a> <svg/onload=alert(1)',
    cta: '<a href="/contact/" onclick="x()">go</a>',
    pic: { art: '2', img: 'mabc12345', x: '50" onload="alert(1)', y: 40, z: 1.2, alt: 'A "nice" <room>' },
    ctaTo: 'javascript:alert(1)', to: 'page:pabc', items: [{ to: 'sec:s9', u: 'https://wa.me/968' }, { to: '//evil.example' }]
  }));
  const p = d.pages[0].sections[1].props;
  assert.equal(p.title, 'Rooms that <i>feel</i> <b>right</b><br>here <a href="https://example.org/a?b=1&amp;c=2">link</a>');
  assert.ok(!/<img|<script|javascript:|onerror|<svg|onclick/i.test(JSON.stringify(d)), JSON.stringify(p));
  assert.equal(p.pic.x, 0); assert.equal(p.pic.art, 2); assert.equal(p.pic.alt, 'A nice room');
  assert.equal(p.ctaTo, '#'); assert.equal(p.to, 'page:pabc');
  assert.deepEqual(p.items, [{ to: 'sec:s9', u: 'https://wa.me/968' }, { to: '#' }]);
  assert.deepEqual(Safe.pictures(d), ['mabc12345']);
});

test('names that become classes or ids must be plain words, and non-designs are refused', () => {
  const d = Safe.design(site({}, { variant: 'split" onmouseover="x', tone: 'tint' }));
  assert.equal(d.pages[0].sections[1].variant, '');
  assert.equal(Safe.design(Object.assign(site({}), { theme: { accent: 'red;}body{display:none', palette: 'a b' } })).theme.accent, null);
  assert.equal(Safe.design({ v: 1, pages: [] }), null);
  assert.equal(Safe.design({ v: 2, pages: [{}] }), null);
  assert.equal(Safe.design(site({}, { id: '' })), null);
  assert.equal(Safe.design(JSON.parse('{"v":1,"pages":[{"id":"a","sections":[{"id":"a","type":"x","props":{"__proto__":{"polluted":1}}},{"id":"b","type":"y","props":{}}]}]}')).pages[0].sections[0].props.polluted, undefined);
  assert.equal(Safe.text('1 < 2 and 3 > 2'), '1 &lt; 2 and 3 &gt; 2');
});

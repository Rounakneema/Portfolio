import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canonicalProjectHost } from '../src/lib/canonical-host.ts';

const slugs = ['axiomos', 'devcontext', 'dizzy', 'metromind', 'osa', 'pipelineforge', 'revealr', 'sortmail'];
for (const slug of slugs) {
  test(`canonical and WWW origins for ${slug}`, () => {
    const host = `${slug}.rounakneema.in`;
    const expected = { slug, origin: `https://${host}` };
    assert.deepEqual(canonicalProjectHost(host), expected);
    assert.deepEqual(canonicalProjectHost(`www.${host}`), expected);
    assert.deepEqual(canonicalProjectHost(`WWW.${host.toUpperCase()}:443`), expected);
  });
}
test('legacy AXIOM aliases resolve directly to the canonical origin', () => {
  for (const host of ['axiom-os.rounakneema.in', 'www.axiom-os.rounakneema.in']) {
    assert.deepEqual(canonicalProjectHost(host), { slug: 'axiomos', origin: 'https://axiomos.rounakneema.in' });
  }
});
test('unknown hosts are not treated as public projects', () => {
  for (const host of ['', 'localhost:3000', 'rounakneema.in', 'unknown.rounakneema.in', 'osa.rounakneema.in.example.com']) {
    assert.equal(canonicalProjectHost(host), null);
  }
});

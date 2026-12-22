import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { productGuides, guidesFor, guidePath, guideUrl, guideCardHref } from '../../shared/product-guides.ts';
import { guideCopy } from '../src/lib/product-guide-copy.ts';

test('only eligible product sites have guides and every preview route has content', () => {
  assert.deepEqual([...new Set(productGuides.map(guide => guide.project))].sort(),
    ['axiomos', 'devcontext', 'dizzy', 'osa', 'revealr', 'sortmail']);
  assert.equal(guidesFor('metromind').length, 0);
  assert.equal(guidesFor('pipelineforge').length, 0);
  const urls = productGuides.map(guideUrl);
  assert.equal(new Set(urls).size, urls.length);
  for (const guide of productGuides) {
    assert.match(guide.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(guideCopy[guide.slug].sections.length >= 4);
    assert.ok(existsSync(new URL('../src/app/' + guide.project + '/blog/[[...article]]/page.tsx', import.meta.url)));
  }
});
test('journal cards use canonical links in production and matching project preview links when enabled', () => {
  for (const guide of productGuides) {
    assert.equal(guideCardHref(guide), guideUrl(guide));
    assert.equal(guideCardHref(guide, 'unrelated.vercel.app'), guideUrl(guide));
    assert.equal(guideCardHref(guide, 'portfolio-git-product-notes-rnks23s-projects.vercel.app'),
      'https://project-sites-git-product-notes-rnks23s-projects.vercel.app/' + guide.project + guidePath(guide));
  }
});

test('Dizzy guides cover distinct intent clusters and remain explicitly pre-launch', () => {
  const guides = guidesFor('dizzy');
  assert.equal(guides.length, 7);
  for (const guide of guides) {
    assert.ok(guide.seo.length <= 60, guide.slug);
    const text = guideCopy[guide.slug].sections.flat().join(' ');
    assert.match(text, /in development|pre-launch|not a confirmed release feature/i);
  }
});

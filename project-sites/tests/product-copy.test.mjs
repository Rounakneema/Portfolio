import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productCopy, engineeringPaths, productForHost, productOrigin } from '../src/lib/product-copy.ts';
import { existsSync, readFileSync } from 'node:fs';
const expected = ['axiomos','devcontext','dizzy','metromind','osa','pipelineforge','revealr','sortmail'];
test('all canonical projects have complete product-first copy and valid engineering routes', () => {
  assert.deepEqual(Object.keys(productCopy).sort(), expected);
  for (const slug of expected) {
    const p = productCopy[slug];
    assert.ok(p.title.startsWith(p.name)); assert.ok(p.desc.length >= 80);
    assert.ok(p.features.length >= 4); assert.ok(p.steps.length === 4); assert.ok(p.outcomes.length >= 3);
    assert.ok(p.audiences.length >= 3); assert.ok(p.status);
    assert.equal(productForHost(new URL(productOrigin(slug)).host), slug);
    for (const [,path] of engineeringPaths[slug]) assert.ok(existsSync(new URL('../src/app/' + slug + '/' + path + '/page.tsx', import.meta.url)));
    const page = readFileSync(new URL('../src/app/' + slug + '/page.tsx', import.meta.url), 'utf8');
    assert.ok(page.includes("productMetadata('" + slug + "')"));
    assert.ok(page.includes('ProductShowcase slug="' + slug + '"'));
    assert.ok(!/zero hallucinations|50,000\+ ports\/minute|38% fewer false positives/i.test(page));
  }
});
test('DevContext is explicitly positioned for project-based technical interview preparation', () => {
  const p = productCopy.devcontext;
  assert.match(p.title, /Interview Preparation/i);
  assert.match(p.desc, /GitHub repository/i);
  assert.match(p.intro, /interview preparation guide/i);
  assert.ok(p.extra.some(([q]) => /own GitHub project/i.test(q)));
  assert.equal(p.source, 'https://github.com/Rounakneema/DevContext.AI');
});

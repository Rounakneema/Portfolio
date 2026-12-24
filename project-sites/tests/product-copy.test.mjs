import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productCopy, engineeringPaths, productForHost, productOrigin } from '../src/lib/product-copy.ts';
import { existsSync, readFileSync } from 'node:fs';
const expected = ['axiomos','devcontext','dizzy','metromind','osa','pipelineforge','revealr','sortmail'];
test('all canonical projects have complete product-first copy and valid engineering routes', () => {
  assert.deepEqual(Object.keys(productCopy).sort(), expected);
  for (const slug of expected) {
    const p = productCopy[slug];
    assert.ok(p.title.startsWith(p.name)); assert.ok(p.title.length <= 60, `${slug} title length`);
    assert.ok(p.desc.length >= 120 && p.desc.length <= 155, `${slug} description length`);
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

test('all showcase heroes describe their search intent', () => {
  const matches = { devcontext: /interview preparation/i, revealr: /network security scanning/i,
    metromind: /AI document search/i, osa: /offline security auditing/i, sortmail: /AI email summaries/i,
    pipelineforge: /automated CI\/CD/i, axiomos: /local-first AI/i, dizzy: /Design anything\.[\s\S]*Control everything\./i };
  for (const slug of expected) {
    const file = slug === 'devcontext' ? '../src/components/devcontext/DevContextHero.tsx' : '../src/app/' + slug + '/page.tsx';
    const src = readFileSync(new URL(file, import.meta.url), 'utf8');
    const heads = [...src.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
    assert.equal(heads.length, 1, slug);
    assert.match(heads[0][1], matches[slug], slug);
  }
});

test('Dizzy shows the intended workflow without suggesting the editor is already live', () => {
  const page = readFileSync(new URL('../src/app/dizzy/page.tsx', import.meta.url), 'utf8');
  assert.match(productCopy.dizzy.desc, /in development.*UI\/UX.*graphics.*presentations.*brands.*element-level/i);
  const preview = readFileSync(new URL('../src/components/dizzy/DizzyDiffPreview.tsx', import.meta.url), 'utf8');
  const showcase = readFileSync(new URL('../src/components/ProductShowcase.tsx', import.meta.url), 'utf8');
  assert.match(preview, /Dashboard concept · not a live editor/);
  assert.match(preview, /Change the chart bars to warm slate\. Keep everything else the same\./);
  assert.match(preview, /<DashboardSnapshot \/>[\s\S]*<DashboardSnapshot proposed \/>/);
  assert.match(preview, /Layout, typography and data unchanged/);
  assert.match(page, /afterWorkflow=\{<DizzyWaitlist \/>\}/);
  assert.ok(showcase.indexOf('{afterWorkflow}') > showcase.indexOf('How you would use it'));
  assert.ok(showcase.indexOf('{afterWorkflow}') < showcase.indexOf('id="intelligence"'));
  assert.match(page, /WAITLIST OPEN · IN DEVELOPMENT/);
  assert.match(page, /Generate the whole design\. Edit one element\./);
  assert.match(page, /id="design-types"/);
  assert.match(page, /href="#edit-example"/);
  assert.match(preview, /id="edit-example"/);
});

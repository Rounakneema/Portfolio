import { test } from 'node:test';
import assert from 'node:assert/strict';
import { person, personId, projectEntities, projectEntity, projectCaseStudy, projectEntityId, projectsItemList } from '../../shared/seo-identity.ts';
import { productGuides, relatedGuide } from '../../shared/product-guides.ts';

test('the portfolio and project homepages use one stable ID per project', () => {
  assert.equal(projectEntities.length, 8);
  assert.equal(new Set(projectEntities.map(node => node['@id'])).size, 8);
  assert.deepEqual(projectsItemList.itemListElement.map(entry => entry.item['@id']), projectEntities.map(node => node['@id']));
  for (const guide of productGuides) {
    const node = projectEntity(guide.project);
    assert.equal(node['@id'], projectEntityId(guide.project));
    assert.equal(node.subjectOf.url, projectCaseStudy(guide.project));
  }
  assert.equal(projectEntity('toString'), undefined);
});

test('creator profiles, collaborator credit, and listings describe the right entity', () => {
  assert.ok(person.sameAs.every(url => !url.includes('/software/')));
  assert.deepEqual(projectEntity('dizzy').sameAs, ['https://devpost.com/software/dizzy-sgq386']);
  assert.deepEqual(projectEntity('dizzy').creator, { '@id': personId });
  assert.match(projectEntity('dizzy').description, /standalone AI design editor in development.*UI\/UX.*graphics.*presentations.*brands.*element-level/i);
  assert.deepEqual(projectEntity('metromind').contributor, { '@id': personId });
  assert.equal(projectEntity('metromind').creator, undefined);
  assert.equal(projectEntity('osa').sameAs, undefined);
  assert.ok(projectEntities.every(node => (node.sameAs ?? []).every(url => url.startsWith('https://devpost.com/software/'))));
});

test('guide pairs are reciprocal, never self-links, and exclude engineering-only projects', () => {
  for (const guide of productGuides) {
    const related = relatedGuide(guide);
    assert.ok(related);
    assert.notEqual(related.project, guide.project);
    if (guide === productGuides.find(candidate => candidate.project === guide.project)) assert.equal(relatedGuide(related), guide);
    assert.ok(!['metromind', 'pipelineforge'].includes(related.project));
  }
});

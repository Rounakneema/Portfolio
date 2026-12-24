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

const { dizzyMetadata, dizzyReferencePaths, dizzyRoutePrefix, dizzyUrl } = await import('../src/lib/dizzy-seo.ts');
const { projectNavigation, projectRoutePrefix, projectHref } = await import('../src/lib/project-navigation.ts');

test('Dizzy uses clean public paths and keeps project-scoped preview links', () => {
  for (const [host, overview] of [['dizzy.rounakneema.in', '/'], ['dizzy.localhost:3000', '/'], ['project-sites-preview.vercel.app', '/dizzy']]) {
    const prefix = dizzyRoutePrefix(host);
    const nav = projectNavigation('dizzy', prefix);
    assert.equal(nav.overview, overview);
    assert.deepEqual(nav.projectLinks.map(item => item.href), [
      overview, overview + '#under-the-hood', ...dizzyReferencePaths.map(path => prefix + '/' + path), prefix + '/compare', prefix + '/use-cases', prefix + '/blog', overview + '#faq',
    ]);
    assert.equal(nav.sections.at(-1).href, overview + '#waitlist');
  }
  assert.equal(projectNavigation('osa').overview, '/osa');
});

test('all four Dizzy pages have a canonical and complete social card metadata', () => {
  for (const path of ['/', ...dizzyReferencePaths.map(path => '/' + path)]) {
    const meta = dizzyMetadata(path, 'Dizzy', 'Pre-launch product concept.');
    assert.equal(meta.alternates.canonical, new URL(path, dizzyUrl).href);
    assert.equal(meta.openGraph.url, meta.alternates.canonical);
    assert.equal(meta.openGraph.images[0].width, 1200);
    assert.equal(meta.openGraph.images[0].height, 630);
    assert.equal(meta.twitter.card, 'summary_large_image');
  }
});

test('all shared navigation uses clean public paths and scoped preview paths', () => {
  for (const slug of slugs) {
    const prefix = projectRoutePrefix(slug, slug + '.rounakneema.in');
    assert.equal(prefix, '');
    assert.equal(projectRoutePrefix(slug, slug + '.localhost:3000'), '');
    assert.equal(projectRoutePrefix(slug, 'project-sites-preview.vercel.app'), '/' + slug);
    assert.equal(projectHref(prefix, '/'), '/');
    assert.equal(projectHref(prefix, '/#faq'), '/#faq');
    assert.equal(projectHref(prefix, '/architecture'), '/architecture');
    assert.equal(projectHref('/' + slug, '/#faq'), '/' + slug + '#faq');
    const links = projectNavigation(slug, prefix).projectLinks;
    assert.ok(links.every(l => !l.href.startsWith('/' + slug + '/')));
    assert.equal(links.some(l => l.href === '/blog'), !['metromind', 'pipelineforge'].includes(slug));
  }
});

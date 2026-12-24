import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { dizzyRoutePrefix, dizzyOrigin } from '@/lib/dizzy-seo';
import { dizzyHub, hubGroups, hubPageFor, hubPagesFor, hubPath, type HubSection } from '@/lib/dizzy-hub';
import { guidesFor, guidePath } from '../../../../shared/product-guides';
import { personId, projectEntityId, projectWebsiteId } from '../../../../shared/seo-identity';
import type { Metadata } from 'next';

type Props = { params: Promise<{ topic: string }> };
const description = 'Dizzy is a standalone AI design editor in development, starting with targeted revisions to existing dashboards by voice or text. The goal is to preserve approved design context, review the change and keep the result editable.';
const linkTitle = (path: string) => dizzyHub.find(item => hubPath(item) === path)?.title
  ?? guidesFor('dizzy').find(guide => guidePath(guide) === path)?.title
  ?? 'Earlier architecture research';
async function pagePrefix() {
  return dizzyRoutePrefix((await headers()).get('host') ?? '');
}
function meta(path: string, title: string, desc: string, preview: boolean): Metadata {
  const url = dizzyOrigin + path;
  return { title, description: desc, alternates: { canonical: url },
    openGraph: { title, description: desc, url, siteName: 'Dizzy', images: [dizzyOrigin + '/images/dizzy-share.jpg'] },
    twitter: { title, description: desc, card: 'summary_large_image' },
    robots: { index: !preview, follow: true },
  };
}
export function createHubMetadata(section: HubSection) {
  return async ({ params }: Props) => {
    const { topic } = await params;
    const page = hubPageFor(section, topic);
    if (!page) notFound();
    return meta(hubPath(page), page.seo, page.description, Boolean(await pagePrefix()));
  };
}
export function createHubPage(section: HubSection) {
  return async function DizzyHubPage({ params }: Props) {
    const { topic } = await params;
    const page = hubPageFor(section, topic);
    if (!page) notFound();
    const prefix = await pagePrefix(), url = dizzyOrigin + hubPath(page);
    const jsonLd = { '@context': 'https://schema.org', '@type': section === 'docs' ? 'TechArticle' : 'WebPage',
      '@id': url + '#page', name: page.title, description: page.description, url,
      about: { '@id': projectEntityId('dizzy') }, isPartOf: { '@id': projectWebsiteId('dizzy') },
      author: { '@id': personId }, datePublished: '2026-12-22', dateModified: '2026-12-24' };
    const breadcrumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Dizzy', item: dizzyOrigin + '/' }, { '@type': 'ListItem', position: 2, name: hubGroups[section], item: dizzyOrigin + '/' + section }, { '@type': 'ListItem', position: 3, name: page.title, item: url }] };
    return <main className="bg-white text-neutral-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbs]).replace(/</g, '\\u003c') }} />
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-sm text-neutral-600">
          <a href={prefix || '/'} className="text-[#a42050] underline">Dizzy</a><span>/</span>
          <a href={prefix + '/' + section} className="underline">{hubGroups[section]}</a>
        </nav>
        <p className="mb-4 text-sm font-semibold text-[#a42050]">Early-access waitlist</p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{page.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-neutral-700">{page.description}</p>
        <div className="mt-6 rounded-xl border border-[#ead2dd] bg-[#fff2f5] p-4 text-sm text-neutral-800">Dizzy starts with targeted edits to existing dashboards by voice or text. The broader standalone editor is in development; the workflow and illustrations are not a released product or independently verified benchmark.</div>
        {page.slug === 'google-stitch-vs-dizzy' && <figure className="mt-8"><img src="/images/dizzy-targeted-edit.svg" width={1200} height={630} alt="Two dashboard designs with identical navigation and layout; only the chart fill changes from pink to slate." className="h-auto w-full rounded-xl border border-[#ead2dd]" /><figcaption className="mt-2 text-sm text-neutral-600">Illustrative design fixture, not a screenshot or measured competitor result.</figcaption></figure>}
        {page.comparison && <section className="mt-10">
          <h2 className="text-2xl font-semibold">Workflow comparison</h2>
          <p className="mt-2 text-sm text-neutral-700">Compare documented {page.comparison.name} capabilities with Dizzy’s intended workflow.</p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#ead2dd]">
            <table className="w-full min-w-[450px] text-left text-sm">
              <thead className="bg-[#fff2f5]"><tr><th scope="col" className="p-3">Criteria</th><th scope="col" className="p-3">{page.comparison.name}</th><th scope="col" className="p-3">Dizzy (pre-launch)</th></tr></thead>
              <tbody>{page.comparison.rows.map(([criterion, competitor, dizzy]) => <tr key={criterion} className="border-t border-[#ead2dd]"><th scope="row" className="p-3 font-semibold">{criterion}</th><td className="p-3">{competitor}</td><td className="p-3">{dizzy}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-3 text-sm"><a className="underline text-[#a42050]" href={page.comparison.source}>Official {page.comparison.name} reference</a>{page.slug === 'google-stitch-vs-dizzy' && <> · <a className="underline text-[#a42050]" href="https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-updates/">Real-time design updates</a> · <a className="underline text-[#a42050]" href="https://blog.google/innovation-and-ai/products/io-2025-tools-to-try-globally/">Original Figma and code handoff announcement</a></>}{page.slug === 'figma-make-alternative' && <> · <a className="underline text-[#a42050]" href="https://help.figma.com/hc/en-us/articles/31304485164695-Create-a-Figma-Make-file">Figma Make file creation guide</a></>}</p>
        </section>}
        {page.sections.map(([heading, body]) => <section key={heading} className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">{heading}</h2><p className="mt-3 leading-relaxed text-neutral-700">{body}</p>
        </section>)}
        <section className="mt-12 border-t border-[#ead2dd] pt-8">
          <h2 className="text-xl font-semibold">Related guides</h2>
          <nav aria-label="Explore Dizzy resources" className="mt-3 flex flex-wrap gap-4 text-sm">{(['features', 'compare', 'use-cases', 'docs'] as HubSection[]).map(group => <a key={group} href={prefix + '/' + group} className="text-[#a42050] underline">{hubGroups[group]}</a>)}</nav>
          <ul className="mt-3 space-y-3">{page.links.map(path => <li key={path}><a href={prefix + path} className="text-[#a42050] underline underline-offset-4">{linkTitle(path)}</a></li>)}</ul>
        </section>
        <section className="mt-10 flex flex-wrap items-center gap-4 rounded-xl border border-[#ead2dd] bg-[#fff2f5] p-5">
          <div className="flex-1 min-w-[180px]"><h2 className="font-semibold">Follow the development of Dizzy</h2><p className="mt-1 text-sm">Free early-access updates. No payment or design file required.</p></div>
          <a href={prefix + '/#waitlist'} className="rounded-lg bg-[#a42050] px-4 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a42050]">Join the waitlist</a>
          <a href={prefix || '/'} className="text-sm font-semibold text-[#a42050] underline">Standalone AI design editor overview</a>
        </section>
      </article>
    </main>;
  };
}
export function createHubIndexMetadata(section: HubSection) {
  return async () => meta('/' + section, hubGroups[section] + ' | Dizzy', description, Boolean(await pagePrefix()));
}
export function createHubIndex(section: HubSection) {
  return async function HubIndex() {
    const prefix = await pagePrefix();
    return <main className="mx-auto max-w-5xl px-6 py-14 md:py-20">
      <a href={prefix || '/'} className="text-sm font-semibold text-[#a42050] underline">Dizzy overview</a>
      <h1 className="mt-6 text-4xl font-bold tracking-tight">{hubGroups[section]}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-neutral-700">{description}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">{hubPagesFor(section).map(page => <a href={prefix + hubPath(page)} key={page.slug} className="rounded-xl border border-[#ead2dd] p-5 hover:bg-[#fff2f5]"><h2 className="text-xl font-semibold">{page.title}</h2><p className="mt-2 text-sm leading-relaxed text-neutral-700">{page.description}</p></a>)}</div>
      <a href={prefix + '/#waitlist'} className="mt-8 inline-block rounded-lg bg-[#a42050] px-4 py-3 text-sm font-semibold text-white">Join the free waitlist</a>
    </main>;
  };
}

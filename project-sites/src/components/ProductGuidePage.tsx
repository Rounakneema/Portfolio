import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { guidesFor, guidePath, guideUrl } from '../../../shared/product-guides';
import { guideCopy } from '@/lib/product-guide-copy';
import { projectHref, projectRoutePrefix } from '@/lib/project-navigation';
import { canonicalProjectHost } from '@/lib/canonical-host';

type RouteProps = { params: Promise<{ article?: string[] }> };

function selection(project: string, article?: string[]) {
  const guides = guidesFor(project);
  if (!guides.length || (article && article.length !== 1)) notFound();
  const current = article ? guides.find(guide => guide.slug === article[0]) : undefined;
  if (article && !current) notFound();
  return { guides, current, name: guides[0].name };
}

export function createGuideMetadata(project: string) {
  return async ({ params }: RouteProps): Promise<Metadata> => {
    const { guides, current, name } = selection(project, (await params).article);
    const title = current?.seo ?? name + ' guides and comparisons';
    const description = current?.excerpt ?? 'See who ' + name + ' is for and how its workflow compares with other approaches.';
    const canonical = current ? guideUrl(current) : 'https://' + guides[0].project + '.rounakneema.in/blog';
    const isCanonicalHost = canonicalProjectHost((await headers()).get('host') ?? '')?.slug === project;
    return {
      title, description, alternates: { canonical },
      ...(isCanonicalHost ? {} : { robots: { index: false, follow: true } }),
      openGraph: { title, description, url: canonical, siteName: name, locale: 'en_IN', type: current ? 'article' : 'website' },
      twitter: { title, description, card: 'summary' },
    };
  };
}

export function createProductGuidePage(project: string) {
  return async function ProductGuidePage({ params }: RouteProps) {
    const { guides, current, name } = selection(project, (await params).article);
    const prefix = projectRoutePrefix(project, (await headers()).get('host') ?? '');
    const copy = current ? guideCopy[current.slug] : undefined;
    const linkStyle = 'font-semibold text-blue-800 underline underline-offset-4 hover:text-blue-600';
    if (!current || !copy) {
      return (
        <main className="bg-neutral-50 text-neutral-950 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <a className={linkStyle} href={projectHref(prefix, '/')}>← {name} overview</a>
            <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">{name} guides and comparisons</h1>
            <p className="mt-4 text-neutral-700">See what {name} is for, how you might use it, and when another approach is a better fit.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {guides.map(guide => (
                <li key={guide.slug}>
                  <a className="block h-full rounded-2xl border border-neutral-200 bg-white p-6 hover:border-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800" href={projectHref(prefix, guidePath(guide))}>
                    <span className="text-sm font-semibold text-blue-800">{guide.kind}</span>
                    <h2 className="mt-2 text-xl font-bold">{guide.title}</h2>
                    <p className="mt-2 text-neutral-700">{guide.excerpt}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </main>
      );
    }
    const canonical = guideUrl(current);
    const jsonLd = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: current.title, description: current.excerpt, mainEntityOfPage: canonical, url: canonical, inLanguage: 'en-IN', author: { '@type': 'Person', name: 'Rounak Neema', url: 'https://rounakneema.in/' } };
    return (
      <main className="bg-neutral-50 text-neutral-950 py-12 sm:py-20">
        <article className="mx-auto max-w-3xl px-6" aria-labelledby="product-guide-title">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
          <nav aria-label="Article navigation"><a className={linkStyle} href={projectHref(prefix, '/blog')}>← {name} guides</a></nav>
          <header className="mt-8 border-b border-neutral-300 pb-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">{name} / {current.kind}</p>
            <h1 id="product-guide-title" className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{current.title}</h1>
            <p className="mt-5 text-xl leading-relaxed text-neutral-700">{current.excerpt}</p>
            <p className="mt-5 text-sm text-neutral-600">By <a className={linkStyle} href="https://rounakneema.in/">Rounak Neema</a></p>
          </header>
          {copy.sections.map(([heading, body]) => (
            <section key={heading} className="mt-9">
              <h2 className="text-2xl font-bold tracking-tight">{heading}</h2>
              <p className="mt-3 text-lg leading-relaxed text-neutral-800">{body}</p>
            </section>
          ))}
          {copy.sources.length > 0 && (
            <section className="mt-10 border-t border-neutral-200 pt-7">
              <h2 className="text-xl font-bold">References</h2>
              <ul className="mt-3 list-disc pl-5">
                {copy.sources.map(([label, url]) => <li key={url}><a className={linkStyle} href={url}>{label}</a></li>)}
              </ul>
            </section>
          )}
          <footer className="mt-10 flex flex-wrap items-center gap-5 rounded-2xl border border-neutral-200 bg-white p-6">
            <a className="rounded-lg bg-blue-800 px-4 py-3 font-semibold text-white hover:bg-blue-700" href={projectHref(prefix, copy.cta)}>{copy.ctaText}</a>
            <a className={linkStyle} href="https://rounakneema.in/blog#product-guides">Engineering Notes</a>
          </footer>
        </article>
      </main>
    );
  };
}

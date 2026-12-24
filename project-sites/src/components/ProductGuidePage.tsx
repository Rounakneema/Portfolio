import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from './ProductGuidePage.module.css';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { guidesFor, guidePath, guideUrl, relatedGuide } from '../../../shared/product-guides';
import { authorProfile, person, personId, projectCaseStudy, projectEntityId, projectWebsiteId } from '../../../shared/seo-identity';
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
    const description = current?.excerpt ?? (project === 'dizzy' ? 'Explore AI design from first brief to final delivery: UI/UX, posters, presentations, branding and precise element-level editing.' : 'See who ' + name + ' is for and how its workflow compares with other approaches.');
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
    const linkStyle = styles.link;
    if (!current || !copy) {
      return (
        <main className={styles.page} data-guide-theme={project}>
          <div className={styles.index}>
            <a className={styles.back} href={projectHref(prefix, '/')}><ArrowLeft size={16} aria-hidden="true" /> {name} overview</a>
            <header className={styles.hero}>
              <p className={styles.kicker}>The {name} guidebook</p>
              <h1 className={styles.title}>{name} guides and comparisons</h1>
              <p className={styles.intro}>{project === 'dizzy' ? 'From first brief to final delivery, explore AI design across UI/UX, posters, presentations and branding, with control of individual elements.' : `See what ${name} is for, how you might use it, and when another approach is a better fit.`}</p>
            </header>
            <ul className={styles.cards}>
              {guides.map(guide => (
                <li key={guide.slug}>
                  <a className={styles.card} href={projectHref(prefix, guidePath(guide))}>
                    <span className={styles.kicker}>{guide.kind}</span>
                    <h2>{guide.title}</h2>
                    <p>{guide.excerpt}</p>
                    <span className={styles.cardAction}>Read guide <ArrowRight size={16} aria-hidden="true" /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </main>
      );
    }
    const canonical = guideUrl(current);
    const related = relatedGuide(current);
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [person, {
        '@type': 'BlogPosting', '@id': canonical + '#article',
        headline: current.title, description: current.excerpt, mainEntityOfPage: canonical,
        url: canonical, inLanguage: 'en-IN', ...('published' in current ? { datePublished: current.published } : {}), author: { '@id': personId },
        ...(project === 'dizzy' ? { dateModified: '2026-12-24' } : {}), about: { '@id': projectEntityId(project) }, isPartOf: { '@id': projectWebsiteId(project) },
      }],
    };
    return (
      <main className={styles.page} data-guide-theme={project}>
        <article className={styles.article} aria-labelledby="product-guide-title">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
          <nav aria-label="Article navigation"><a className={styles.back} href={projectHref(prefix, '/blog')}><ArrowLeft size={16} aria-hidden="true" /> {name} guides</a></nav>
          <header className={styles.hero}>
            <p className={styles.kicker}>{name} / {current.kind}</p>
            <h1 id="product-guide-title" className={styles.title}>{current.title}</h1>
            <p className={styles.intro}>{current.excerpt}</p>
            <p className={styles.byline}>By <a className={linkStyle} href={authorProfile}>Rounak Neema</a></p>
          </header>
          {copy.sections.map(([heading, body]) => (
            <section key={heading} className={styles.copy}>
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
          {copy.sources.length > 0 && (
            <section className={styles.references}>
              <h2>References</h2>
              <ul className="mt-3 list-disc pl-5">
                {copy.sources.map(([label, url]) => <li key={url}><a className={linkStyle} href={url}>{label}</a></li>)}
              </ul>
            </section>
          )}
          <section className={styles.references} aria-labelledby="related-project-reading">
            <h2 id="related-project-reading">Keep exploring</h2>
            <ul className="mt-3 list-disc pl-5">
              <li><a className={linkStyle} href={projectCaseStudy(project)}>{name} engineering case study</a></li>
              {guides.filter(guide => guide.slug !== current.slug).map(guide => <li key={guide.slug}><a className={linkStyle} href={projectHref(prefix, guidePath(guide))}>{guide.title}</a></li>)}
              {related && <li><a className={linkStyle} href={prefix ? '/' + related.project + guidePath(related) : guideUrl(related)}>{related.title}</a></li>}
            </ul>
          </section>
          <footer className={styles.end}>
            <a className={styles.button} href={projectHref(prefix, copy.cta)}>{copy.ctaText} <ArrowRight size={17} aria-hidden="true" /></a>
            <a className={linkStyle} href="https://rounakneema.in/blog#product-guides">Engineering Notes</a>
          </footer>
        </article>
      </main>
    );
  };
}

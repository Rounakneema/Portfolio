import { guideCardHref, productGuides } from '../../../shared/product-guides';
import { ArticleArtwork } from '@/components/ArticleArtwork';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { getAllPosts } from '@/lib/posts';
import { PostList } from '@/components/PostList';
import JsonLd from '@/components/JsonLd';

export const metadata = {
  alternates: { canonical: 'https://rounakneema.in/blog' },
};

export default function Home() {
  const posts = getAllPosts();
  const projectPreview = process.env.VERCEL_ENV === 'preview' ? process.env.VERCEL_BRANCH_URL : undefined;
  const featured = posts.find(post => post.slug === 'ast-code-indexing-vs-naive-rag') ?? posts[0];
  const revealr = ['go-raw-packet-scanner', 'go-packet-scanner-vs-nmap-benchmarks']
    .map(slug => posts.find(post => post.slug === slug))
    .filter(post => post !== undefined);
  const summaries = posts.map(({ slug, title, excerpt, tags, readingTime }) => ({ slug, title, excerpt, tags, readingTime }));

  return (
    <main id="blog-main" tabIndex={-1} className="journal-shell pb-20">
      <JsonLd type="blog" />
      <header className="journal-intro">
        <h1>Engineering Notes<span>.</span></h1>
        <div className="journal-masthead">
          <p>I write about the systems I build, the decisions behind them, and what I learn when I test them.</p>
          <a className="journal-signature" href="/portfolio"><span>Written by</span>Rounak Neema <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      {featured && (
        <section className="journal-feature" aria-labelledby="featured-title">
          <div className="journal-feature-copy">
            <p className="journal-label">Featured research <span aria-hidden="true">·</span> {featured.readingTime}</p>
            <h2 id="featured-title">{featured.title}</h2>
            <p>{featured.excerpt}</p>
            <div className="journal-actions">
              <Link className="journal-button" data-blog-action="featured_article_click" href={`/posts/${featured.slug}`}>Read the article <ArrowRight size={17} aria-hidden="true" /></Link>
              <a className="journal-link" href="#articles">Browse articles <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <ArticleArtwork slug={featured.slug} />
        </section>
      )}
      <section id="articles" className="mt-14" aria-labelledby="articles-title">
        <h2 id="articles-title" className="archive-title">Latest writing</h2>
        <PostList posts={summaries} />
      </section>
      <section id="product-guides" className="mt-14 scroll-mt-8" aria-labelledby="product-guides-title">
        <p className="journal-label">On the project sites</p>
        <h2 id="product-guides-title" className="archive-title">Product guides and comparisons</h2>
        <p className="mb-6">Use cases and comparisons for readers deciding whether a project fits their workflow. Each guide opens on its project site.</p>
        <ul className="editorial-grid">
          {productGuides.map(guide => (
            <li key={guide.project + '/' + guide.slug}>
              <a className="editorial-card" href={guideCardHref(guide, projectPreview)}>
                <p className="journal-label">{guide.name} · {guide.kind}</p>
                <h3>{guide.title}</h3>
                <p>{guide.excerpt}</p>
                <span className="journal-link">Read on {guide.name} <span aria-hidden="true">↗</span></span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      {revealr.length === 2 && (
        <section className="journal-series" aria-labelledby="series-title">
          <div>
            <p className="journal-label">From the project notebook</p>
            <h2 id="series-title">Building Revealr</h2>
            <p>Follow the project from the original Go scanner design to the benchmark write-up.</p>
          </div>
          <ol>
            {revealr.map(post => (
              <li key={post.slug}>
                <Link href={`/posts/${post.slug}`}>
                  <span>{post.title}<small>{post.readingTime}</small></span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </main>
  );
}

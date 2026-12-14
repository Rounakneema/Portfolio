import Image from 'next/image';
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
  const featured = posts.find(post => post.slug === 'distroless-docker-go-apps') ?? posts[0];
  const summaries = posts.map(({ slug, title, excerpt, tags, readingTime }) => ({ slug, title, excerpt, tags, readingTime }));

  return (
    <main id="blog-main" tabIndex={-1} className="journal-shell pb-20">
      <JsonLd type="blog" />
      <header className="journal-intro">
        <h1>Engineering notes</h1>
        <p>Practical write-ups on shipping Go services, running cloud infrastructure, and building software tools.</p>
      </header>
      {featured && (
        <section className="journal-feature" aria-labelledby="featured-title">
          <div className="journal-feature-copy">
            <p className="journal-label">Start here <span aria-hidden="true">·</span> {featured.readingTime}</p>
            <h2 id="featured-title">{featured.title}</h2>
            <p>{featured.excerpt}</p>
            <div className="journal-actions">
              <Link className="journal-button" data-blog-action="featured_article_click" href={`/posts/${featured.slug}`}>Read the guide <ArrowRight size={17} aria-hidden="true" /></Link>
              <a className="journal-link" href="#articles">Browse articles <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
          {featured.cover && (
            <Image className="journal-cover" src={featured.cover.path} alt={featured.cover.alt}
              width={featured.cover.width} height={featured.cover.height} priority />
          )}
        </section>
      )}
      <section id="articles" className="mt-14" aria-labelledby="articles-title">
        <h2 id="articles-title" className="text-3xl font-bold tracking-tight">Browse articles</h2>
        <PostList posts={summaries} />
      </section>
    </main>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ArticleArtwork } from '@/components/ArticleArtwork';
import { editorial, topics } from '@/lib/editorial';
import type { Post } from '@/lib/posts';

type PostSummary = Pick<Post, 'slug' | 'title' | 'excerpt' | 'tags' | 'readingTime'>;

export function PostList({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    function syncTopic() {
      const value = new URLSearchParams(location.search).get('topic');
      setTopic(topics.find(item => item.toLowerCase() === value) ?? '');
    }
    syncTopic();
    window.addEventListener('popstate', syncTopic);
    return () => window.removeEventListener('popstate', syncTopic);
  }, []);

  function chooseTopic(value: string) {
    setTopic(value);
    const url = new URL(location.href);
    if (value) url.searchParams.set('topic', value.toLowerCase());
    else url.searchParams.delete('topic');
    window.history.pushState(null, '', url);
  }

  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = posts.filter(post => {
    const categories: readonly string[] = editorial(post.slug).topics;
    const searchable = [post.title, post.excerpt, ...(post.tags ?? []), ...categories].join(' ').toLowerCase();
    return (!topic || categories.includes(topic)) && terms.every(term => searchable.includes(term));
  });

  return (
    <div>
      <div className="journal-filters">
        <label htmlFor="article-search">Search articles
          <input id="article-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Go or Kubernetes" />
        </label>
      </div>
      <div className="editorial-tools">
        <div role="group" aria-label="Topics" className="editorial-topics">
          {['', ...topics].map(item => <button key={item} type="button" aria-pressed={topic === item} onClick={() => chooseTopic(item)}>{item || 'All writing'}</button>)}
        </div>
        <button className="journal-link" type="button" aria-pressed={compact} onClick={() => setCompact(!compact)}>Compact view</button>
      </div>
      <p role="status" className="text-sm text-slate-600 my-4">{matches.length} {matches.length === 1 ? 'article' : 'articles'}</p>
      {matches.length ? (
        <ul className={`editorial-grid${compact ? ' editorial-compact' : ''}`}>
          {matches.map(post => <li key={post.slug}>
            <Link href={`/posts/${post.slug}`} className="editorial-card">
              {!compact && <ArticleArtwork slug={post.slug} />}
              <p className="journal-label">{[editorial(post.slug).topics[0], post.readingTime].filter(Boolean).join(' · ')}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span className="journal-link" aria-hidden="true">Read article <ArrowUpRight size={16} /></span>
            </Link>
          </li>)}
        </ul>
      ) : <p>No matching articles. <button className="journal-link underline cursor-pointer" type="button" onClick={() => { setQuery(''); chooseTopic(''); }}>Clear filters</button></p>}
    </div>
  );
}

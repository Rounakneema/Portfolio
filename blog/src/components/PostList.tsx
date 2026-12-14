'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Post } from '@/lib/posts';

type PostSummary = Pick<Post, 'slug' | 'title' | 'excerpt' | 'tags' | 'readingTime'>;

export function PostList({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const tags = [...new Set(posts.flatMap(post => post.tags ?? []))].sort();
  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = posts.filter(post => {
    const searchable = [post.title, post.excerpt, ...post.tags ?? []].join(' ').toLowerCase();
    return (!topic || post.tags?.includes(topic)) && terms.every(term => searchable.includes(term));
  });

  return (
    <div>
      <div className="journal-filters">
        <label>Search articles<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Go or Kubernetes" /></label>
        <label>Topic<select value={topic} onChange={event => setTopic(event.target.value)}>
          <option value="">All topics</option>
          {tags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
        </select></label>
      </div>
      <p role="status" className="text-sm text-slate-600 mb-4">{matches.length} {matches.length === 1 ? 'article' : 'articles'}</p>
      {matches.length ? (
        <ul className="journal-grid">
          {matches.map(post => <li key={post.slug}>
            <Link href={`/posts/${post.slug}`} className="journal-card">
              <p className="journal-label">{[post.tags?.[0], post.readingTime].filter(Boolean).join(' · ')}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span className="journal-link" aria-hidden="true">Read article <ArrowUpRight size={16} /></span>
            </Link>
          </li>)}
        </ul>
      ) : <p>No matching articles. <button className="journal-link underline cursor-pointer" type="button" onClick={() => { setQuery(''); setTopic(''); }}>Clear filters</button></p>}
    </div>
  );
}

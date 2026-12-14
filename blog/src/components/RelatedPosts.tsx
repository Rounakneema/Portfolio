import Link from 'next/link';
import { Post } from '@/lib/posts';

interface RelatedPostsProps {
    currentSlug: string;
    currentTags?: string[];
    posts: Post[];
}

export function RelatedPosts({ currentSlug, currentTags = [], posts }: RelatedPostsProps) {
    // Filter out current post
    const otherPosts = posts.filter(post => post.slug !== currentSlug);

    // Score posts based on tag matches
    const scoredPosts = otherPosts.map(post => {
        const sharedTags = post.tags?.filter(tag => currentTags.includes(tag)) || [];
        return {
            post,
            score: sharedTags.length
        };
    });

    // Sort by score (descending) and then by date (newest first)
    scoredPosts.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return new Date(b.post.date).getTime() - new Date(a.post.date).getTime();
    });

    // Take top 3
    const relatedPosts = scoredPosts.slice(0, 3).map(item => item.post);

    if (relatedPosts.length === 0) return null;

    return (
        <section aria-labelledby="related-title">
            <h2 id="related-title" className="text-2xl font-bold tracking-tight mb-4">Read next</h2>
            <ul className="journal-grid">
                {relatedPosts.map(post => (
                    <li key={post.slug}>
                        <Link href={`/posts/${post.slug}`} className="journal-card" data-blog-action="related_article_click">
                            <p className="journal-label">{post.readingTime}</p>
                            <h3>{post.title}</h3>
                            <p>{post.excerpt}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

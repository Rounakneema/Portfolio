import { blogAuthor, type Post } from '@/lib/posts';

interface BlogPostSchemaProps {
    post: Post;
    url: string;
}

export default function BlogPostSchema({ post, url }: BlogPostSchemaProps) {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${url}#blogposting`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedDate,
        dateModified: post.modifiedDate,
        author: {
            '@type': 'Person',
            '@id': blogAuthor.id,
            name: blogAuthor.name,
            url: blogAuthor.url,
        },
        isPartOf: { '@id': 'https://rounakneema.in/blog#blog' },
        image: post.cover ? new URL(post.cover.path, url).href : undefined,
        url,
        keywords: post.tags,
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
    );
}

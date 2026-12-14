import Image from 'next/image';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { blogAuthor, getAllPosts, getPostBySlug, markdownToHtml } from '@/lib/posts';
import { ShareButtons } from '@/components/ShareButtons';
import { ReadingProgress } from '@/components/ReadingProgress';
import { TableOfContents } from '@/components/TableOfContents';
import { CodeBlockEnhancer } from '@/components/CodeBlockEnhancer';
import { RelatedPosts } from '@/components/RelatedPosts';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BlogPostSchema from '@/components/BlogPostSchema';
import type { Metadata } from 'next';

interface PostPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        return {};
    }

    const canonical = `https://rounakneema.in/blog/posts/${post.slug}`;
    const image = post.cover && {
        url: new URL(post.cover.path, canonical).href,
        width: post.cover.width,
        height: post.cover.height,
        alt: post.cover.alt,
    };

    return {
        title: post.title,
        description: post.excerpt,
        authors: [{ name: blogAuthor.name, url: blogAuthor.url }],
        alternates: { canonical },
        robots: { index: true, follow: true, 'max-image-preview': 'large' },
        openGraph: {
            type: 'article',
            url: canonical,
            siteName: 'Rounak Neema',
            title: post.title,
            description: post.excerpt,
            authors: [blogAuthor.url],
            publishedTime: post.publishedDate,
            modifiedTime: post.modifiedDate,
            ...(image ? { images: [image] } : {}),
        },
        twitter: {
            card: image ? 'summary_large_image' : 'summary',
            title: post.title,
            description: post.excerpt,
            ...(image ? { images: [{ url: image.url, alt: image.alt }] } : {}),
        },
    };
}

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const { html, headings } = await markdownToHtml(post.content);
    const postUrl = `https://rounakneema.in/blog/posts/${slug}`;

    return (
        <main id="blog-main" tabIndex={-1} className="journal-shell journal-reading">
            <BlogPostSchema post={post} url={postUrl} />
            <ReadingProgress />
            <CodeBlockEnhancer />
            <Link href="/" className="journal-link">← All articles</Link>
            <article className="journal-article">
                <header>
                    <p className="journal-label">{[post.tags?.[0], post.readingTime].filter(Boolean).join(' · ')}</p>
                    <h1>{post.title}</h1>
                    <p className="journal-deck">{post.excerpt}</p>
                    <div className="journal-byline">
                        <a href={blogAuthor.url} className="journal-link">{blogAuthor.name}</a>
                        {post.publishedDate && (
                            <span>Published <time dateTime={post.publishedDate}>{format(new Date(`${post.publishedDate}T12:00:00`), 'MMM d, yyyy')}</time></span>
                        )}
                        {post.modifiedDate && (
                            <span>Updated <time dateTime={post.modifiedDate}>{format(new Date(`${post.modifiedDate}T12:00:00`), 'MMM d, yyyy')}</time></span>
                        )}
                    </div>
                </header>
                <TableOfContents headings={headings} />
                <div id="article-body" className="prose-custom journal-prose" dangerouslySetInnerHTML={{ __html: html }} />
                {post.cover && (
                    <figure className="journal-figure">
                        <Image src={post.cover.path} alt={post.cover.alt} width={post.cover.width} height={post.cover.height} />
                    </figure>
                )}
            </article>
            <div className="journal-after">
                <RelatedPosts currentSlug={post.slug} currentTags={post.tags} posts={getAllPosts()} />
                <div className="journal-next">
                    <div>
                        <h2>See what I’ve built</h2>
                        <p>Explore the engineering projects behind these notes.</p>
                    </div>
                    <a href="/projects" className="journal-button" data-blog-action="blog_projects_click">Explore projects <ArrowRight size={17} aria-hidden="true" /></a>
                </div>
                <ShareButtons title={post.title} url={postUrl} />
            </div>
        </main>
    );
}

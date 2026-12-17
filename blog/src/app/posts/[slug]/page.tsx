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
import { editorial } from '@/lib/editorial';
import { ReaderControls } from '@/components/ReaderControls';
import { RuntimeExplorer } from '@/components/RuntimeExplorer';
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
        keywords: post.tags,
        authors: [{ name: blogAuthor.name, url: blogAuthor.url }],
        alternates: { canonical },
        robots: { index: true, follow: true, 'max-image-preview': 'large' },
        openGraph: {
            type: 'article',
            locale: 'en_IN',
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

    const entry = editorial(slug);
    const isContainerGuide = slug === 'distroless-docker-go-apps';
    const takeaway = isContainerGuide
        ? 'Choose the runtime by what your service needs at startup and in production. Image size is one trade-off alongside certificates, native libraries, and debugging.'
        : slug === 'ast-code-indexing-vs-naive-rag'
          ? 'Embeddings can help find code by intent. A syntax tree and dependency graph help recover full definitions and follow the references between files.'
          : null;
    const { html, headings } = await markdownToHtml(post.content);
    const postUrl = `https://rounakneema.in/blog/posts/${slug}`;

    return (
        <main id="blog-main" tabIndex={-1} className="journal-shell journal-reading">
            <BlogPostSchema post={post} url={postUrl} />
            <ReadingProgress />
            <CodeBlockEnhancer />
            <div className="reader-navigation">
                <Link href="/" className="journal-link">← All articles</Link>
                <ReaderControls />
            </div>
            <article className="journal-article">
                <header className="reader-title">
                    <p className="journal-label">{[entry.topics[0] ?? post.tags?.[0], post.readingTime].filter(Boolean).join(' · ')}</p>
                    <h1>{post.title}</h1>
                    <p className="journal-deck">{post.excerpt}</p>
                    <div className="journal-byline">
                        <a href={blogAuthor.url} className="journal-link reader-author">
                            <span className="rn-mark" aria-hidden="true">RN</span>
                            {blogAuthor.name}
                        </a>
                        {post.publishedDate && (
                            <span>Published <time dateTime={post.publishedDate}>{format(new Date(`${post.publishedDate}T12:00:00`), 'MMM d, yyyy')}</time></span>
                        )}
                        {post.modifiedDate && (
                            <span>Updated <time dateTime={post.modifiedDate}>{format(new Date(`${post.modifiedDate}T12:00:00`), 'MMM d, yyyy')}</time></span>
                        )}
                    </div>
                </header>
                <div className="reader-layout">
                    <TableOfContents headings={headings} />
                    <div id="article-body" className="reader-story">
                        {takeaway && (
                            <aside className="reader-takeaway">
                                <strong>Key takeaway</strong>
                                <p>{takeaway}</p>
                            </aside>
                        )}
                        {isContainerGuide && <RuntimeExplorer />}
                        <div className="prose-custom journal-prose" dangerouslySetInnerHTML={{ __html: html }} />
                        {post.cover && (
                    <figure className="journal-figure">
                        <Image src={post.cover.path} alt={post.cover.alt} width={post.cover.width} height={post.cover.height} />
                    </figure>
                        )}
                    </div>
                </div>
            </article>
            <div className="journal-after">
                <RelatedPosts currentSlug={post.slug} currentTags={post.tags} posts={getAllPosts()} />
                <div className="journal-next">
                    <div>
                        <h2>{entry.project ? `Explore ${entry.project[0]}` : 'Explore my engineering work'}</h2>
                        <p>Continue from the article to the project or view my engineering profile.</p>
                    </div>
                    <div className="journal-actions">
                        <a href={entry.project ? `/projects/${entry.project[1]}` : '/projects'} className="journal-button" data-blog-action="blog_projects_click">
                            {entry.project ? 'Read the case study' : 'Explore projects'} <ArrowRight size={17} aria-hidden="true" />
                        </a>
                        <a href="/portfolio" className="journal-link">Engineering profile</a>
                    </div>
                </div>
                <ShareButtons title={post.title} url={postUrl} />
                <nav className="article-end-nav" aria-label="Browse writing">
                    <Link href="/" className="journal-link">All writing</Link>
                    <a href="#blog-main" className="journal-link">Back to top ↑</a>
                </nav>
            </div>
        </main>
    );
}

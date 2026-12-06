import Image from 'next/image';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { blogAuthor, getAllPosts, getPostBySlug, markdownToHtml } from '@/lib/posts';
import { ShareButtons } from '@/components/ShareButtons';
import { ReadingProgress } from '@/components/ReadingProgress';
import { TableOfContents } from '@/components/TableOfContents';
import { CodeBlockEnhancer } from '@/components/CodeBlockEnhancer';
import { RelatedPosts } from '@/components/RelatedPosts';
import { ReadingFrame } from '@/components/ReadingFrame';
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

    const contentHtml = await markdownToHtml(post.content);
    const postUrl = `https://rounakneema.in/blog/posts/${slug}`;

    return (
        <div className="min-h-screen">
            <BlogPostSchema post={post} url={postUrl} />
            <ReadingProgress />
            <CodeBlockEnhancer />

            {/* Top Navigation Bar */}
            <a href="/blog" className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full glass-panel hover:bg-white/50 transition-all group border border-gray-200 text-xs font-bold font-mono text-gray-500 hover:text-black">
                ← ARCHIVE
            </a>

            <nav className="glass-header fixed top-0 left-0 right-0 z-40 px-6 py-4 flex justify-between items-center pl-40">
                <div className="font-mono text-xs md:text-sm text-gray-500 flex items-center gap-2">
                    <a href="/" className="hover:text-cyan transition-colors">ROOT</a>
                    <span>/</span>
                    <a href="/blog" className="hover:text-cyan transition-colors">ARCHIVES</a>
                    <span>/</span>
                    <span className="text-cyan uppercase">OP-{post.slug.substring(0, 8)}</span>
                </div>
                <div className="font-mono text-[10px] text-green-500 border border-green-500/30 px-2 py-1 rounded bg-green-500/10">
                    CLEARANCE: PUBLIC
                </div>
            </nav>

            <main className="pt-40 pb-32 px-6 md:px-12 max-w-[90rem] mx-auto flex flex-col md:flex-row gap-16 relative">

                {/* Sidebar TOC */}
                <aside className="hidden md:block w-80 sticky top-40 h-fit shrink-0">
                    <TableOfContents />
                </aside>

                {/* Main Content */}
                <article className="flex-1 max-w-5xl prose-custom relative">
                    <ReadingFrame>
                        <header className="mb-16 border-b border-gray-200 pb-12">
                            <div className="flex flex-wrap gap-4 mb-8">
                                {post.tags?.map(tag => (
                                    <span key={tag} className="px-3 py-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono tracking-wider rounded uppercase">
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            <h1 className="text-5xl md:text-7xl font-bold font-mono text-black mb-8 leading-tight">
                                {post.title}
                            </h1>

                            <p className="mb-5 text-lg leading-relaxed text-gray-700">{post.excerpt}</p>

                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600">
                                <span>
                                    By <a rel="author" href={blogAuthor.url} className="font-semibold text-blue-700 underline underline-offset-4">
                                        {blogAuthor.name}
                                    </a>
                                </span>
                                {post.publishedDate && (
                                    <span>Published <time dateTime={post.publishedDate}>{format(new Date(`${post.publishedDate}T12:00:00`), 'MMM d, yyyy')}</time></span>
                                )}
                                {post.modifiedDate && (
                                    <span>Updated <time dateTime={post.modifiedDate}>{format(new Date(`${post.modifiedDate}T12:00:00`), 'MMM d, yyyy')}</time></span>
                                )}
                                <span>{post.readingTime}</span>
                            </div>

                            {post.cover && (
                                <Image
                                    src={post.cover.path}
                                    alt={post.cover.alt}
                                    width={post.cover.width}
                                    height={post.cover.height}
                                    className="mt-8 h-auto w-full rounded-xl"
                                    priority
                                />
                            )}
                        </header>

                        <div
                            dangerouslySetInnerHTML={{ __html: contentHtml }}
                        />

                        <div id="share" className="mt-16 pt-8 border-t border-gray-200">
                            <ShareButtons title={post.title} url={postUrl} />
                        </div>

                        <div className="mt-8 flex items-center justify-between">
                            <div className="font-mono text-xs text-gray-500">
                                END OF TRANSMISSION<span className="blink">_</span>
                            </div>
                            <a href="/blog" className="text-cyan font-mono text-xs hover:underline uppercase">
                                [ Return to Archive ]
                            </a>
                        </div>
                    </ReadingFrame>

                    <RelatedPosts currentSlug={post.slug} currentTags={post.tags} posts={getAllPosts()} />

                </article>
            </main>
        </div>
    );
}

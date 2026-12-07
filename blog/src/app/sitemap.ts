import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://rounakneema.in/blog';
    const posts = getAllPosts();

    const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${baseUrl}/posts/${post.slug}`,
        ...(post.modifiedDate || post.publishedDate ? { lastModified: post.modifiedDate ?? post.publishedDate } : {}),
        changeFrequency: 'weekly',
        priority: 0.7,
    }));

    return [
        {
            url: `${baseUrl}`,
            changeFrequency: 'weekly',
            priority: 1,
        },
        ...postEntries,
    ];
}

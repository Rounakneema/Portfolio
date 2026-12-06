import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';
import { projects } from '@/lib/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://rounakneema.in';

    const posts = getAllPosts();
    const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${baseUrl}/blog/posts/${post.slug}`,
        changeFrequency: 'weekly',
        priority: 0.7,
    }));

    const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${baseUrl}/projects/${project.slug}`,
        changeFrequency: 'weekly',
        priority: 0.8,
    }));

    const freelanceEntries: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/freelance`,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/freelance/software-development`,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/freelance/cybersecurity`,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/freelance/devsecops`,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/freelance/ai-development`,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/contact`,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
    ];

    return [
        {
            url: `${baseUrl}/`,
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/portfolio`,
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        ...['/hire', '/open-source', '/tools', '/tools/cidr-calculator', '/tools/kubernetes-rbac-viewer', '/tools/log-anomaly-visualizer'].map(path => ({ url: baseUrl + path })),
        ...freelanceEntries,
        {
            url: `${baseUrl}/projects`,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        ...projectEntries,
        {
            url: `${baseUrl}/blog`,
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        ...postEntries,
    ];
}

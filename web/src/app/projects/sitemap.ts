import { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://rounakneema.in';

    const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${baseUrl}/projects/${project.slug}`,
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    return [
        {
            url: `${baseUrl}/projects`,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        ...projectEntries,
    ];
}

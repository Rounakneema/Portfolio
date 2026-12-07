import type { Metadata } from 'next';
import { authorName, authorProfile, siteOrigin } from '../../../shared/seo-identity';

export function pageMetadata(
    path: `/${string}`,
    title: string,
    description: string,
    options: { image?: string; index?: boolean } = {},
): Metadata {
    const url = new URL(path, siteOrigin).toString();
    const index = options.index ?? true;
    return {
        title,
        description,
        alternates: { canonical: url },
        authors: [{ name: authorName, url: authorProfile }],
        robots: { index, follow: true },
        openGraph: {
            type: 'website', locale: 'en_IN', url, title, description, siteName: authorName,
            ...(options.image ? { images: [{ url: options.image, alt: title }] } : {}),
        },
        twitter: {
            card: options.image ? 'summary_large_image' : 'summary',
            title,
            description,
            ...(options.image ? { images: [options.image] } : {}),
        },
    };
}

import type { Metadata } from 'next';

export const dizzyOrigin = 'https://dizzy.rounakneema.in';
export const dizzyUrl = dizzyOrigin + '/';
export const dizzyReferencePaths = ['architecture', 'decisions', 'docs'] as const;
type DizzyPath = '/' | `/${typeof dizzyReferencePaths[number]}`;

export function dizzyRoutePrefix(host: string): '' | '/dizzy' {
    const hostname = host.toLowerCase().replace(/:\d+$/, '');
    return hostname === 'dizzy.rounakneema.in' || hostname === 'dizzy.localhost' ? '' : '/dizzy';
}

export function dizzyMetadata(path: DizzyPath, title: string, description: string): Metadata {
    const url = dizzyOrigin + path;
    const image = dizzyOrigin + '/images/dizzy-share.jpg';
    const alt = 'Dizzy concept preview: a precise element edit, one example of its all-in-one design vision.';
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: { type: 'website', url, siteName: 'Dizzy', title, description,
            images: [{ url: image, width: 1200, height: 630, alt }] },
        twitter: { card: 'summary_large_image', title, description, images: [{ url: image, alt }] },
    };
}

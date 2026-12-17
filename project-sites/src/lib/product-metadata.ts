import type { Metadata } from 'next';
import { dizzyMetadata } from './dizzy-seo';
import { productCopy, productOrigin, type ProductSlug } from './product-copy';
export function productMetadata(slug: ProductSlug): Metadata {
  const p = productCopy[slug];
  const url = productOrigin(slug) + '/';
  if (slug === 'dizzy') return { ...dizzyMetadata('/', p.title, p.desc), robots: { index: true, follow: true, 'max-image-preview': 'large' } };
  return {
    title: p.title,
    description: p.desc,
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: { type: 'website', siteName: p.name, title: p.title, description: p.desc, url },
    twitter: { card: 'summary', title: p.title, description: p.desc },
  };
}

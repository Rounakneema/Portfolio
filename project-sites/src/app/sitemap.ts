import { dizzyHub, hubPath } from '@/lib/dizzy-hub';
import { guidesFor, guidePath } from '../../../shared/product-guides';
import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { projects } from '@/lib/projects';
import { dizzyReferencePaths, dizzyUrl } from '@/lib/dizzy-seo';
import { canonicalProjectHost } from '@/lib/canonical-host';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers();
  const host = headersList.get('host') || '';
  let subdomain = host.replace('.rounakneema.in', '').replace('.localhost:3000', '');

  if (subdomain.startsWith('www.')) {
    subdomain = subdomain.replace('www.', '');
  }

  const canonical = canonicalProjectHost(host);
  if (canonical) subdomain = canonical.slug;
  const project = projects.find(p => p.slug === subdomain);
  const baseUrl = canonical?.origin ?? `https://${host}`;

  if (!project) {
    return [
      {
        url: baseUrl,
        changeFrequency: 'monthly',
        priority: 1,
      },
    ];
  }

  // Define exact valid paths for each project to prevent GSC from indexing 404s
  const projectPaths: Record<string, readonly string[]> = {
    'revealr': ['architecture', 'benchmarks', 'changelog', 'docs', 'security'],
    'metromind': ['architecture'],
    'axiomos': ['architecture', 'decisions', 'docs'],
    'devcontext': ['architecture', 'decisions', 'docs'],
    'dizzy': dizzyReferencePaths,
    'osa': ['architecture', 'decisions', 'docs'],
    'pipelineforge': ['architecture', 'decisions', 'docs'],
    'sortmail': ['architecture', 'decisions', 'docs']
  };

  const validPaths = projectPaths[subdomain] || [];

  const map: MetadataRoute.Sitemap = [
    {
      url: subdomain === 'dizzy' ? dizzyUrl : baseUrl + '/',
      ...(subdomain === 'dizzy' ? { lastModified: '2026-12-24' } : {}),
      changeFrequency: 'weekly',
      priority: 1,
    }
  ];

  validPaths.forEach(path => {
    map.push({
      url: `${baseUrl}/${path}`,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  });

  const guides = guidesFor(subdomain);
  if (guides.length) {
    map.push({ url: baseUrl + '/blog' });
    for (const guide of guides) map.push({ url: baseUrl + guidePath(guide), ...('published' in guide ? { lastModified: guide.published } : guide.slug === 'edit-existing-design-with-ai' ? { lastModified: '2026-12-24' } : {}) });
  }
  if (subdomain === 'dizzy') {
    for (const section of ['features', 'compare', 'use-cases']) map.push({ url: baseUrl + '/' + section, lastModified: '2026-12-24' });
    for (const page of dizzyHub) map.push({ url: baseUrl + hubPath(page), lastModified: '2026-12-24' });
  }
  return map;
}

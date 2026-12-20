import React from 'react';
import { projects } from '@/lib/projects';
import { projectFaqs } from '@/lib/projectFaqs';
import { person, personId, projectEntity, projectEntityId, projectUrl, projectWebsiteId } from '../../../shared/seo-identity';

export function ProjectJsonLd({ slug, pageType, pageTitle, pageDescription }: { slug: string, pageType?: 'Architecture' | 'Docs' | 'Security' | 'Benchmarks' | 'Changelog' | 'Decisions' | 'Forensics', pageTitle?: string, pageDescription?: string }) {
    const project = projects.find(p => p.slug === slug);
    if (!project) return null;

    const baseUrl = projectUrl(slug).slice(0, -1);
    const isDizzy = slug === 'dizzy';
    const softwareApp = projectEntity(slug);
    const jsonLd: Record<string, unknown>[] = [person];

    if (!pageType) {
        // Root Page emits the full WebSite, SoftwareApplication, and complete FAQPage
        if (softwareApp) jsonLd.push(softwareApp);
        jsonLd.push({
            '@type': 'WebSite',
            '@id': projectWebsiteId(slug),
            'name': softwareApp?.name ?? project.title,
            'url': projectUrl(slug),
            'about': { '@id': projectEntityId(slug) },
            'publisher': {
                '@id': personId
            }
        });

        const faqs = projectFaqs[slug] || [];
        const faqEntities = faqs.length > 0
            ? faqs.map(f => ({
                '@type': 'Question',
                'name': f.question,
                'acceptedAnswer': {
                    '@type': 'Answer',
                    'text': f.answer
                }
            }))
            : [
                {
                    '@type': 'Question',
                    'name': `What is ${project.title}?`,
                    'acceptedAnswer': {
                        '@type': 'Answer',
                        'text': project.fullDescription || project.subtitle
                    }
                }
            ];

        jsonLd.push({
            '@type': 'FAQPage',
            ...(isDizzy ? { '@id': `${baseUrl}/#faq`, url: `${baseUrl}/`, about: { '@id': projectEntityId(slug) } } : {}),
            'mainEntity': faqEntities
        });
    } else {
        // Subpage emits a TechArticle or highly scoped WebPage referencing the software
        const currentUrl = `${baseUrl}/${pageType.toLowerCase()}`;
        jsonLd.push({
            '@type': 'TechArticle',
            '@id': `${currentUrl}/#article`,
            'name': pageTitle || `${project.title} | ${pageType}`,
            'headline': pageTitle || `${project.title} ${pageType}`,
            'description': pageDescription || `Technical documentation and ${pageType.toLowerCase()} details for ${project.title}.`,
            'url': currentUrl,
            'about': {
                '@id': projectEntityId(slug)
            },
            'isPartOf': {
                '@id': projectWebsiteId(slug)
            },
            'author': {
                '@id': personId
            }
        });
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLd }).replace(/</g, '\\u003c') }}
        />
    );
}

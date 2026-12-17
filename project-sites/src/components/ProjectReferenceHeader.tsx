import { headers } from 'next/headers';
import { dizzyRoutePrefix } from '@/lib/dizzy-seo';
import type { ReactNode } from 'react';
import { projectNavigation } from '@/lib/project-navigation';

type ReferenceSection = 'architecture' | 'benchmarks' | 'changelog' | 'decisions' | 'docs' | 'security';

type ProjectReferenceHeaderProps = {
    slug: string;
    section: ReferenceSection;
    title: string;
    children: ReactNode;
    wide?: boolean;
};

export async function ProjectReferenceHeader({ slug, section, title, children, wide = false }: ProjectReferenceHeaderProps) {
    const prefix = slug === 'dizzy' ? dizzyRoutePrefix((await headers()).get('host') ?? '') : `/${slug}`;
    const project = projectNavigation(slug, prefix);
    if (!project) return null;

    const current = `${prefix}/${section}`;
    const sectionLinks = project.projectLinks.filter(link => link.href.startsWith(prefix + '/') && link.href !== project.overview);

    return (
        <header className={`project-reference-header${wide ? ' project-reference-header-wide' : ''}`}>
            <div className="project-reference-intro">
                <a href={project.overview} className="project-reference-back">
                    <span aria-hidden="true">←</span> {project.name} overview
                </a>
                <h1>{title}</h1>
                <p>{children}</p>
            </div>
            <nav aria-label={`${project.name} reference pages`} className="project-reference-nav">
                {sectionLinks.map(link => (
                    <a key={link.href} href={link.href} aria-current={link.href === current ? 'page' : undefined}>{link.label}</a>
                ))}
            </nav>
        </header>
    );
}

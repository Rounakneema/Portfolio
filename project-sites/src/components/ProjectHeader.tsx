import { projectNavigation } from '@/lib/project-navigation';

export function ProjectHeader({ slug }: { slug: string }) {
    const nav = projectNavigation(slug);
    if (!nav) return null;

    const links = (
        <>
            {nav.headerLinks.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
            <a href={nav.caseStudy}>Case study</a>
            <a className="project-chrome-action" href={nav.contact}>Contact</a>
        </>
    );

    return (
        <header className="project-chrome project-site-header" data-project={slug}>
            <a className="project-site-skip" href="#project-content">Skip to content</a>
            <div className="project-chrome-inner project-site-header-inner">
                <a className="project-chrome-brand" href={nav.overview} aria-label={`${nav.name} overview`}>
                    <span aria-hidden="true">{nav.mark}</span>
                    {nav.name}
                </a>
                <nav className="project-site-desktop" aria-label="Project navigation">{links}</nav>
                <details className="project-site-mobile">
                    <summary>Menu</summary>
                    <nav aria-label="Project navigation">{links}</nav>
                </details>
            </div>
        </header>
    );
}

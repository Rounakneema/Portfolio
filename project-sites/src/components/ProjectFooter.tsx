import { projectIdentities } from '../../../shared/seo-identity';
import { projects } from '@/lib/projects';
import { projectNavigation } from '@/lib/project-navigation';
import { ProjectEmailIntake } from '@/components/ProjectEmailIntake';

const statusLabels = {
    active: 'Active project',
    wip: 'In progress',
    archived: 'Past project',
    concept: 'Concept',
};

export function ProjectFooter({ slug, routePrefix }: { slug: string; routePrefix?: string }) {
    const project = projects.find(item => item.slug === slug);
    const nav = projectNavigation(slug, routePrefix);
    if (!project || !nav) return null;
    const listing = projectIdentities[slug]?.listing;
    const dark = slug === 'revealr' || slug === 'osa';

    return (
        <footer className="project-chrome project-site-footer" data-project={slug}>
            <div className="project-chrome-inner">
                <div className="project-site-footer-grid">
                    <div className="project-site-footer-about">
                        <a className="project-chrome-brand" href={nav.overview}>
                            <span aria-hidden="true">{nav.mark}</span>{nav.name}
                        </a>
                        <p>Engineering project by <a href="https://rounakneema.in/portfolio">Rounak Neema</a>.</p>
                        <p>{statusLabels[project.status]} · {project.category === 'AI SaaS' ? 'Applied AI' : project.category}</p>
                    </div>

                    <nav aria-label="Explore this project">
                        <p>Explore this project</p>
                        <ul>
                            <li><a href={nav.caseStudy}>Case study</a></li>
                            {nav.projectLinks.map(item => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}
                            {listing && <li><a href={listing}>Project on Devpost</a></li>}
                            {project.github && <li><a href={project.github}>Source on GitHub</a></li>}
                        </ul>
                    </nav>

                    <nav aria-label={nav.sections.length ? 'Project highlights' : 'More from Rounak'}>
                        <p>{nav.sections.length ? 'Project highlights' : 'More from Rounak'}</p>
                        <ul>
                            {nav.sections.map(item => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}
                            <li><a href="https://rounakneema.in/projects">All projects</a></li>
                            <li><a href="https://rounakneema.in/blog">Engineering Notes</a></li>
                        </ul>
                    </nav>

                    <section aria-labelledby="project-footer-contact">
                        <h2 id="project-footer-contact">Interested in this project?</h2>
                        <p>Ask about the work or discuss a similar project.</p>
                        <div className="project-footer-actions">
                            <a className="project-chrome-action" href={nav.contact}>Get in touch</a>
                            <a href={nav.serviceUrl}>Related services</a>
                        </div>
                        {slug !== 'dizzy' && (
                            <details className="project-footer-intake">
                                <summary>Leave your email</summary>
                                <ProjectEmailIntake slug={slug} projectName={nav.name} isLight={!dark}
                                    customClasses={{
                                        container: 'project-intake-panel',
                                        input: 'project-intake-input',
                                        button: 'project-intake-button',
                                        muted: 'project-chrome-muted',
                                    }} />
                            </details>
                        )}
                    </section>
                </div>

                <div className="project-site-footer-bottom">
                    <small>© {new Date().getFullYear()} Rounak Neema</small>
                    <a href="#project-content">Back to content ↑</a>
                </div>
            </div>
        </footer>
    );
}

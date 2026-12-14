import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/projects';
import { projectDocumentation, projectReading, projectStatus } from '@/lib/project-editorial';
import styles from '@/app/projects/projects.module.css';

export function ProjectDetailClient({ project }: { project: Project }) {
    const reading = projectReading[project.slug];
    const documentation = projectDocumentation(project);

    return (
        <>
            <Link href="/projects" className={styles.link}>← All projects</Link>
            <header className={styles.detailHeader}>
                <p className={styles.label}>{project.category} · {projectStatus[project.status]}</p>
                <h1>{project.title}</h1>
                <p className={styles.deck}>{project.subtitle}</p>
                <p>{project.fullDescription}</p>
                <div className={styles.actions}>
                    {project.subdomain && (
                        <a className={styles.primary} href={`https://${project.subdomain}`}>
                            Visit project site <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                    )}
                    {reading && <a href={reading.path} className={styles.link}>{reading.label} <ArrowUpRight size={16} aria-hidden="true" /></a>}
                </div>
            </header>
            <div className={styles.detailGrid}>
                <div className={styles.detailBody}>
                    <section aria-labelledby="challenge-title">
                        <h2 id="challenge-title">The problem</h2>
                        <p>{project.challenge}</p>
                    </section>
                    <section aria-labelledby="approach-title">
                        <h2 id="approach-title">The approach</h2>
                        <p>{project.solution}</p>
                        <ul>
                            {project.bullets.map(bullet => <li key={bullet.label}><strong>{bullet.label}.</strong> {bullet.text}</li>)}
                        </ul>
                    </section>
                </div>
                <aside className={styles.detailAside} aria-label="Project facts and references">
                    <section>
                        <h2>Technology</h2>
                        <ul className={styles.technology}>
                            {project.tech.map(tool => <li key={tool}>{tool}</li>)}
                        </ul>
                    </section>
                    {!!project.metrics?.length && (
                        <section>
                            <h2>At a glance</h2>
                            <dl>{project.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
                        </section>
                    )}
                    {(project.links.length > 0 || documentation.length > 0) && (
                        <section>
                            <h2>Further reading</h2>
                            <ul>
                                {[...project.links, ...documentation].map(link => (
                                    <li key={link.url}><a className={styles.link} href={link.url}>{link.label} <ArrowUpRight size={15} aria-hidden="true" /></a></li>
                                ))}
                            </ul>
                        </section>
                    )}
                </aside>
            </div>
        </>
    );
}

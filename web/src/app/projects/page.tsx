import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import { Footer } from '@/components/portfolio/layout/Footer';
import { projects } from '@/lib/projects';
import { projectStatus } from '@/lib/project-editorial';
import JsonLd from '@/components/JsonLd';
import styles from './projects.module.css';

export const metadata = pageMetadata('/projects', 'Engineering Projects | Rounak Neema', 'Project case studies in DevOps, defensive security, Go and applied AI. See what Rounak built, how he tested it and where to inspect the code.');

export default function ProjectsPage() {
    const featured = projects.find(project => project.slug === 'pipelineforge');

    return (
        <main className="min-h-screen bg-white">
            <JsonLd type="projects" />
            <div className="rn-editorial-shell">
                <header className="rn-editorial-masthead">
                    <h1>Engineering projects<span>.</span></h1>
                    <p>Case studies on software delivery, defensive security, and applied AI. Follow the design decisions and see the evidence behind the work.</p>
                </header>
                {featured && (
                    <section className={styles.feature} aria-labelledby="featured-project">
                        <div>
                            <p className={styles.label}>Featured project · {projectStatus[featured.status]}</p>
                            <h2 id="featured-project">{featured.title}</h2>
                            <p>{featured.subtitle}. {featured.solution}</p>
                            <Link className={styles.primary} href={`/projects/${featured.slug}`}>
                                Read the case study <ArrowRight size={17} aria-hidden="true" />
                            </Link>
                        </div>
                        <div className={styles.flow}>
                            <p>Kubernetes delivery workflow</p>
                            <ol aria-label="PipelineForge delivery stages">
                                {['Build', 'Scan', 'Deploy', 'Verify'].map(stage => <li key={stage}>{stage}</li>)}
                            </ol>
                        </div>
                    </section>
                )}
                <section className={styles.archive} aria-labelledby="all-projects">
                    <div className={styles.archiveHeader}>
                        <h2 id="all-projects">All projects</h2>
                        <a className={styles.link} href="/open-source">Open-source work <ArrowUpRight size={16} aria-hidden="true" /></a>
                    </div>
                    <ul className={styles.grid}>
                        {projects.map(project => (
                            <li key={project.slug} className={styles.card}>
                                <p className={styles.label}>{project.category} · {projectStatus[project.status]}</p>
                                <h3><Link href={`/projects/${project.slug}`}>{project.title} <ArrowUpRight size={17} aria-hidden="true" /></Link></h3>
                                <p>{project.subtitle}</p>
                                <p>{project.challenge}</p>
                                <div className={styles.actions}>
                                    <Link href={`/projects/${project.slug}`} className={styles.link} aria-label={`Read the ${project.title} case study`}>Read case study <ArrowRight size={15} aria-hidden="true" /></Link>
                                    {project.subdomain && <a className={styles.link} href={`https://${project.subdomain}`}>Project site <ArrowUpRight size={15} aria-hidden="true" /></a>}
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
            <div className="mx-auto max-w-[1400px] px-6 md:px-12"><Footer /></div>
        </main>
    );
}

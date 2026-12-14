import { FlagshipCaseStudy } from '@/components/FlagshipCaseStudy';
import { pageMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import styles from '../projects.module.css';
import { Footer } from '@/components/portfolio/layout/Footer';
import { ProjectDetailClient } from '@/components/ProjectDetailClient';
import { projects, getProjectBySlug } from '@/lib/projects';

export async function generateStaticParams() {
    return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) return {};
    
    return pageMetadata(
        `/projects/${project.slug}`,
        `${project.title} | Rounak Neema`,
        project.fullDescription.length > 157 ? project.fullDescription.slice(0, 157).replace(/\s+\S*$/, '') + '…' : project.fullDescription,
    );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) notFound();

    return (
        <main className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">

            <div className="rn-editorial-shell pt-10">
                <ProjectDetailClient project={project} />
                <FlagshipCaseStudy slug={project.slug} />
                <section className={styles.contact}>
                    <div><h2>Interested in this project?</h2><p>Get in touch about commissioning similar engineering work.</p></div>
                    <a className={styles.primary} href="/contact">Discuss a project</a>
                </section>
            </div>

            <div className="px-6 md:px-12 max-w-[1400px] mx-auto mt-12">
                <Footer />
            </div>
        </main>
    );
}

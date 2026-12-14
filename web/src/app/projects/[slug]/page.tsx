import { FlagshipCaseStudy } from '@/components/FlagshipCaseStudy';
import { pageMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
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

            <div className="px-6 md:px-12 max-w-[1400px] mx-auto pt-9">
                <ProjectDetailClient project={project} />
            <FlagshipCaseStudy slug={project.slug} />
            </div>

        </main>
    );
}

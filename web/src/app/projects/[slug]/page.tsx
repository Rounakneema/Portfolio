import { CaseStudyOverview } from '@/components/CaseStudyOverview';
import { getCaseStudyStory } from '@/lib/case-study-stories';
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
    
    const summary = getCaseStudyStory(slug)?.pitch ?? project.fullDescription;
    return pageMetadata(
        `/projects/${project.slug}`,
        `${project.title} | Rounak Neema`,
        summary.length > 157 ? summary.slice(0, 157).replace(/\s+\S*$/, '') + '…' : summary,
    );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) notFound();
    const story = getCaseStudyStory(slug);

    return (
        <main className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">

            <div className="px-6 md:px-12 max-w-[1400px] mx-auto pt-9">
                {story ? <CaseStudyOverview project={project} story={story} /> : (
                    <>
                        <ProjectDetailClient project={project} />
                        <FlagshipCaseStudy slug={project.slug} />
                    </>
                )}
            </div>

        </main>
    );
}

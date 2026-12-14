import { PipelineForgeNav } from '@/components/pipelineforge/PipelineForgeNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
    return (
        <div data-project="pipelineforge" className="project-site-frame w-full min-h-screen bg-white text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white antialiased flex flex-col">
            <PipelineForgeNav />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="pipelineforge" />
        </div>
    );
}

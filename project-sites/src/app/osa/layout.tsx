import { ProjectHeader } from '@/components/ProjectHeader';
import { ProjectFooter } from '@/components/ProjectFooter';

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-[#07090d] min-h-screen text-zinc-200 flex flex-col">
            <ProjectHeader slug="osa" />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="osa" />
        </div>
    );
}

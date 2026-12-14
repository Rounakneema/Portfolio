import { ProjectHeader } from '@/components/ProjectHeader';
import { ProjectFooter } from '@/components/ProjectFooter';

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#faf8f5] text-slate-900 font-sans selection:bg-teal-500/20 selection:text-teal-900 flex flex-col relative overflow-x-hidden">
            <ProjectHeader slug="metromind" />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="metromind" />
        </div>
    );
}

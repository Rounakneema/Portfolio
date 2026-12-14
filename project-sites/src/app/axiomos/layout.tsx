import { ProjectHeader } from '@/components/ProjectHeader';
import { ProjectFooter } from '@/components/ProjectFooter';

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="w-full min-h-screen bg-[#fcfbf7] text-[#1c1917] selection:bg-[#2d5a3f] selection:text-white flex flex-col">
            <ProjectHeader slug="axiomos" />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="axiomos" />
        </div>
    );
}

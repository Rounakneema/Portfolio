import { ProjectHeader } from '@/components/ProjectHeader';
import { ProjectFooter } from '@/components/ProjectFooter';

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col bg-[#faf9f6] text-neutral-900 selection:bg-blue-600 selection:text-white antialiased font-sans">
            <ProjectHeader slug="sortmail" />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="sortmail" />
        </div>
    );
}

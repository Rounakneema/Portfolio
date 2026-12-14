import { SortMailNav } from '@/components/sortmail/SortMailNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
    return (
        <div data-project="sortmail" className="project-site-frame min-h-screen flex flex-col bg-[#faf9f6] text-neutral-900 selection:bg-blue-600 selection:text-white antialiased font-sans">
            <SortMailNav />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="sortmail" />
        </div>
    );
}

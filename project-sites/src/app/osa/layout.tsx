import { OsaNav } from '@/components/osa/OsaNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
    return (
        <div data-project="osa" className="project-site-frame bg-[#07090d] min-h-screen text-zinc-200 flex flex-col">
            <OsaNav />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="osa" />
        </div>
    );
}

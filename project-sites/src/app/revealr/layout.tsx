import { RevealrNav } from '@/components/revealr/RevealrNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
    return (
        <div data-project="revealr" className="project-site-frame min-h-screen bg-[#0a0a0a] text-white font-mono flex flex-col selection:bg-green-950 selection:text-green-300">
            <RevealrNav />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="revealr" />
        </div>
    );
}

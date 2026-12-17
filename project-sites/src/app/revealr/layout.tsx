import { headers } from 'next/headers';
import { projectRoutePrefix } from '@/lib/project-navigation';
import { RevealrNav } from '@/components/revealr/RevealrNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default async function ProjectLayout({ children }: { children: React.ReactNode }) {
    const prefix = projectRoutePrefix('revealr', (await headers()).get('host') ?? '');
    return (
        <div data-project="revealr" className="project-site-frame min-h-screen bg-[#0a0a0a] text-white font-mono flex flex-col selection:bg-green-950 selection:text-green-300">
            <RevealrNav routePrefix={prefix} />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="revealr" routePrefix={prefix} />
        </div>
    );
}

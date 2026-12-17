import { headers } from 'next/headers';
import { projectRoutePrefix } from '@/lib/project-navigation';
import { AxiomNav } from '@/components/axiom/AxiomNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default async function ProjectLayout({ children }: { children: React.ReactNode }) {
    const prefix = projectRoutePrefix('axiomos', (await headers()).get('host') ?? '');
    return (
        <div data-project="axiomos" className="project-site-frame w-full min-h-screen bg-[#fcfbf7] text-[#1c1917] selection:bg-[#2d5a3f] selection:text-white flex flex-col">
            <AxiomNav routePrefix={prefix} />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="axiomos" routePrefix={prefix} />
        </div>
    );
}

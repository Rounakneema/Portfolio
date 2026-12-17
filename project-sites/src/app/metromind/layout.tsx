import { headers } from 'next/headers';
import { projectRoutePrefix } from '@/lib/project-navigation';
import { MetroMindNav } from '@/components/metromind/MetroMindNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default async function ProjectLayout({ children }: { children: React.ReactNode }) {
    const prefix = projectRoutePrefix('metromind', (await headers()).get('host') ?? '');
    return (
        <div data-project="metromind" className="project-site-frame min-h-screen bg-[#faf8f5] text-slate-900 font-sans selection:bg-teal-500/20 selection:text-teal-900 flex flex-col relative overflow-x-hidden">
            <MetroMindNav routePrefix={prefix} />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="metromind" routePrefix={prefix} />
        </div>
    );
}

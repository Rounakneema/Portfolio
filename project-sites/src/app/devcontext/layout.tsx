import { headers } from 'next/headers';
import { projectRoutePrefix } from '@/lib/project-navigation';
import { DevContextNav } from '@/components/devcontext/DevContextNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default async function ProjectLayout({ children }: { children: React.ReactNode }) {
    const prefix = projectRoutePrefix('devcontext', (await headers()).get('host') ?? '');
    return (
        <div data-project="devcontext" className="project-site-frame min-h-screen flex flex-col bg-[#f7f5ee] text-[#18181b] selection:bg-[#1d4ed8] selection:text-white font-sans overflow-x-hidden">
            <DevContextNav routePrefix={prefix} />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="devcontext" routePrefix={prefix} />
        </div>
    );
}

import { headers } from 'next/headers';
import { projectRoutePrefix } from '@/lib/project-navigation';
import { SortMailNav } from '@/components/sortmail/SortMailNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default async function ProjectLayout({ children }: { children: React.ReactNode }) {
    const prefix = projectRoutePrefix('sortmail', (await headers()).get('host') ?? '');
    return (
        <div data-project="sortmail" className="project-site-frame min-h-screen flex flex-col bg-[#faf9f6] text-neutral-900 selection:bg-blue-600 selection:text-white antialiased font-sans">
            <SortMailNav routePrefix={prefix} />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="sortmail" routePrefix={prefix} />
        </div>
    );
}

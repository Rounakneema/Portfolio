import { headers } from 'next/headers';
import { projectRoutePrefix } from '@/lib/project-navigation';
import { OsaNav } from '@/components/osa/OsaNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default async function ProjectLayout({ children }: { children: React.ReactNode }) {
    const prefix = projectRoutePrefix('osa', (await headers()).get('host') ?? '');
    return (
        <div data-project="osa" className="project-site-frame bg-[#07090d] min-h-screen text-zinc-200 flex flex-col">
            <OsaNav routePrefix={prefix} />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="osa" routePrefix={prefix} />
        </div>
    );
}

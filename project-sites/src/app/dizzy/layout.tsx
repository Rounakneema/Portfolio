import { headers } from 'next/headers';
import { dizzyRoutePrefix } from '@/lib/dizzy-seo';
import { DizzyNav } from '@/components/dizzy/DizzyNav';
import { ProjectFooter } from '@/components/ProjectFooter';

export default async function ProjectLayout({ children }: { children: React.ReactNode }) {
    const prefix = dizzyRoutePrefix((await headers()).get('host') ?? '');
    return (
        <div data-project="dizzy" className="project-site-frame w-full min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white antialiased flex flex-col">
            <DizzyNav overview={prefix || '/'} />
            <div id="project-content" tabIndex={-1} className="min-w-0 flex-1">
                {children}
            </div>
            <ProjectFooter slug="dizzy" routePrefix={prefix} />
        </div>
    );
}

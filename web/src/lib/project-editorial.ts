import type { Project } from './projects';

export const projectStatus: Record<Project['status'], string> = {
    active: 'Active', wip: 'In progress', concept: 'Concept', archived: 'Archived',
};

export const projectReading: Partial<Record<string, { label: string; path: string }>> = {
    revealr: { label: 'Read the Revealr build notes', path: '/blog/posts/go-raw-packet-scanner' },
    pipelineforge: { label: 'Compare container runtime images', path: '/blog/posts/distroless-docker-go-apps' },
    devcontext: { label: 'Read the AST indexing research', path: '/blog/posts/ast-code-indexing-vs-naive-rag' },
    dizzy: { label: 'Compare voice-to-design workflows', path: '/blog/posts/dizzy-figma-make-stitch-v0' },
};

export function projectDocumentation(project: Project) {
    if (!project.subdomain) return [];
    const pages = project.slug === 'revealr'
        ? ['architecture', 'benchmarks', 'changelog', 'docs', 'security']
        : project.slug === 'metromind' ? ['architecture'] : ['architecture', 'decisions', 'docs'];
    return pages.map(page => ({
        label: page[0].toUpperCase() + page.slice(1),
        url: `https://${project.subdomain}/${page}`,
    }));
}

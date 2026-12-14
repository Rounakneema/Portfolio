const portfolio = 'https://rounakneema.in';

type NavigationLink = { label: string; href: string };
type ProjectNavigation = {
    name: string;
    mark: string;
    service: string;
    pages: NavigationLink[];
    sections?: NavigationLink[];
};

const architecture = { label: 'Architecture', href: '/architecture' };
const decisions = { label: 'Decisions', href: '/decisions' };
const docs = { label: 'Documentation', href: '/docs' };
const documentation = [architecture, decisions, docs];

const navigation: Record<string, ProjectNavigation> = {
    revealr: {
        name: 'Revealr', mark: 'RV', service: 'software-development',
        pages: [architecture, docs, { label: 'Benchmarks', href: '/benchmarks' }, { label: 'Security', href: '/security' }, { label: 'Changelog', href: '/changelog' }],
    },
    metromind: {
        name: 'MetroMind', mark: 'MM', service: 'ai-development', pages: [architecture],
        sections: [{ label: 'Interactive demo', href: '#demo' }, { label: 'Capabilities', href: '#capabilities' }, { label: 'Stakeholders', href: '#teams' }, { label: 'How it works', href: '#how-it-works' }, { label: 'FAQ', href: '#faq' }],
    },
    osa: { name: 'OSA', mark: 'OS', service: 'cybersecurity', pages: documentation },
    sortmail: {
        name: 'SortMail', mark: 'SM', service: 'ai-development', pages: documentation,
        sections: [{ label: 'How it works', href: '#features' }, { label: 'Email intelligence', href: '#intelligence' }],
    },
    pipelineforge: { name: 'PipelineForge', mark: 'PF', service: 'devsecops', pages: documentation },
    devcontext: {
        name: 'DevContext', mark: 'DC', service: 'ai-development', pages: documentation,
        sections: [{ label: 'Features', href: '#features' }, { label: 'How it works', href: '#how-it-works' }, { label: 'FAQ', href: '#faq' }],
    },
    axiomos: {
        name: 'AXIOM OS', mark: 'AX', service: 'ai-development', pages: documentation,
        sections: [{ label: 'Features', href: '#features' }, { label: 'How it works', href: '#how-it-works' }, { label: 'Screenshots', href: '#companion' }, { label: 'Privacy', href: '#privacy' }, { label: 'FAQ', href: '#faq' }, { label: 'Download', href: '#download' }],
    },
    dizzy: {
        name: 'Dizzy', mark: 'DZ', service: 'ai-development', pages: documentation,
        sections: [{ label: 'Features', href: '#features' }, { label: 'Workflow', href: '#workflow' }, { label: 'Use cases', href: '#built-for' }, { label: 'Early access', href: '#waitlist' }],
    },
};

export function projectNavigation(slug: string) {
    const project = navigation[slug];
    if (!project) return null;

    // Direct preview paths and canonical subdomains share these route segments.
    const overview = `/${slug}`;
    const projectLinks = [{ label: 'Overview', href: overview }, ...project.pages.map(link => ({ ...link, href: overview + link.href }))];
    return {
        ...project,
        overview,
        projectLinks,
        headerLinks: projectLinks.filter(link => ['Overview', 'Architecture', 'Documentation'].includes(link.label)),
        sections: (project.sections ?? []).map(link => ({ ...link, href: overview + link.href })),
        caseStudy: `${portfolio}/projects/${slug}`,
        serviceUrl: `${portfolio}/freelance/${project.service}`,
        contact: `${portfolio}/contact`,
    };
}

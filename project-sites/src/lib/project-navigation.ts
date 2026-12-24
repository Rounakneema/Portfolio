import { guidesFor } from '../../../shared/product-guides.ts';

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
        sections: [{ label: 'Interactive demo', href: '#demo' }, { label: 'Capabilities', href: '#capabilities' }, { label: 'Stakeholders', href: '#teams' }, { label: 'How it works', href: '#how-it-works' }],
    },
    osa: { name: 'OSA', mark: 'OS', service: 'cybersecurity', pages: documentation },
    sortmail: {
        name: 'SortMail', mark: 'SM', service: 'ai-development', pages: documentation,
        sections: [{ label: 'How it works', href: '#features' }, { label: 'Email intelligence', href: '#intelligence' }],
    },
    pipelineforge: { name: 'PipelineForge', mark: 'PF', service: 'devsecops', pages: documentation },
    devcontext: {
        name: 'DevContext', mark: 'DC', service: 'ai-development', pages: documentation,
        sections: [{ label: 'Features', href: '#features' }, { label: 'How it works', href: '#how-it-works' }],
    },
    axiomos: {
        name: 'AXIOM OS', mark: 'AX', service: 'ai-development', pages: documentation,
        sections: [{ label: 'Features', href: '#features' }, { label: 'How it works', href: '#how-it-works' }, { label: 'Screenshots', href: '#companion' }, { label: 'Project status', href: '#project-status' }],
    },
    dizzy: {
        name: 'Dizzy', mark: 'DZ', service: 'ai-development', pages: [...documentation, { label: 'Compare design tools', href: '/compare' }, { label: 'Design use cases', href: '/use-cases' }],
        sections: [{ label: 'Design types', href: '#design-types' }, { label: 'Features', href: '#features' }, { label: 'Workflow', href: '#workflow' }, { label: 'Use cases', href: '#built-for' }, { label: 'Early access', href: '#waitlist' }],
    },
};

// Public project hosts have clean root paths; shared previews retain the slug.
export function projectRoutePrefix(slug: string, host: string) {
    const hostname = host.toLowerCase().replace(/:\d+$/, '').replace(/^www\./, '');
    const canonical = hostname === `${slug}.rounakneema.in` || hostname === `${slug}.localhost`;
    const axiomAlias = slug === 'axiomos' && hostname === 'axiom-os.rounakneema.in';
    return canonical || axiomAlias ? '' : `/${slug}`;
}

export function projectHref(routePrefix: string, path: string) {
    if (path === '/') return routePrefix || '/';
    if (path.startsWith('/#')) return (routePrefix || '/') + path.slice(1);
    return routePrefix + path;
}

export function projectNavigation(slug: string, routePrefix = `/${slug}`) {
    const project = navigation[slug];
    if (!project) return null;

    // Direct preview paths and canonical subdomains share these route segments.
    const overview = routePrefix || '/';
    const projectLinks = [
        { label: 'Overview', href: overview },
        { label: 'Under the Hood', href: overview + '#under-the-hood' },
        ...project.pages.map(link => ({ ...link, href: routePrefix + link.href })),
        ...(guidesFor(slug).length ? [{ label: 'Guides', href: routePrefix + '/blog' }] : []),
        { label: 'FAQ', href: overview + '#faq' },
    ];
    return {
        ...project,
        overview,
        projectLinks,
        sections: (project.sections ?? []).map(link => ({ ...link, href: overview + link.href })),
        caseStudy: `${portfolio}/projects/${slug}`,
        serviceUrl: `${portfolio}/freelance/${project.service}`,
        contact: `${portfolio}/contact`,
    };
}

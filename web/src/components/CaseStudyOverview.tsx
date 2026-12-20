import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { guidesFor, guideUrl } from '../../../shared/product-guides';
import type { Project } from '@/lib/projects';
import type { CaseStudyStory } from '@/lib/case-study-stories';
import { CaseStudyQuestions } from './CaseStudyQuestions';

const statuses: Record<Project['status'], string> = {
    active: 'Active project',
    wip: 'In progress',
    archived: 'Past project',
    concept: 'Concept',
};

function reviewLinks(project: Project, story: CaseStudyStory) {
    const paths = project.slug === 'revealr'
        ? ['architecture', 'benchmarks', 'changelog', 'docs', 'security']
        : project.slug === 'metromind' ? ['architecture'] : ['architecture', 'decisions', 'docs'];
    const links = new Map<string, string>();
    for (const item of story.evidence ?? []) links.set(item.href, item.label);
    for (const link of project.links) {
        if (link.url && link.url !== '#') links.set(link.url, link.label);
    }
    for (const guide of guidesFor(project.slug)) links.set(guideUrl(guide), guide.title);
    if (project.subdomain) {
        for (const path of paths) {
            links.set(`https://${project.subdomain}/${path}`, path[0].toUpperCase() + path.slice(1));
        }
    }
    return links;
}

export function CaseStudyOverview({ project, story }: { project: Project; story: CaseStudyStory }) {
    const questions = [
        { question: `What does ${story.title} do?`, answer: story.steps.map(step => step.text).join(' ') },
        { question: `Who is ${story.title} for?`, answer: story.audience },
        { question: 'What are some other ways to use it?', answer: story.otherUses.map(use => use.text).join(' ') },
        { question: 'What does the project demonstrate?', answer: story.shows },
        { question: 'What is the current status?', answer: story.scope },
    ];
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: questions.map(item => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
    };
    const links = reviewLinks(project, story);

    return (
        <div className="mx-auto max-w-7xl">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
            <Link href="/projects" className="font-semibold text-blue-800 hover:underline">← All projects</Link>
            <header className="mb-6 mt-5 border-b-2 border-black pb-6">
                <p className="text-sm font-semibold text-blue-800">Engineering case study · {statuses[project.status]}</p>
                <h1 className="my-2 break-words text-4xl font-black tracking-tighter md:text-6xl">{story.title}</h1>
                <p className="max-w-3xl text-xl font-semibold leading-snug md:text-2xl">{story.pitch}</p>
                {project.subdomain && (
                    <a href={`https://${project.subdomain}`} className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-black px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
                        Visit project site <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                )}
            </header>

            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12">
                <div className="min-w-0">
                    <section aria-labelledby="problem-title">
                        <h2 id="problem-title" className="text-2xl font-bold tracking-tight">The problem</h2>
                        <p className="mt-2 max-w-prose text-base leading-relaxed text-gray-700">{story.problem}</p>
                    </section>
                    <section aria-labelledby="built-title" className="mt-7">
                        <h2 id="built-title" className="text-2xl font-bold tracking-tight">What the project includes</h2>
                        <p className="mt-2 max-w-prose leading-relaxed text-gray-700">{story.built}</p>
                    </section>
                    <section aria-labelledby="example-title" className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-5">
                        <h2 id="example-title" className="text-lg font-bold">An example</h2>
                        <p className="mt-2 max-w-prose leading-relaxed text-gray-800">{story.example}</p>
                    </section>
                    <section aria-labelledby="workflow-title" className="mt-7">
                        <h2 id="workflow-title" className="text-2xl font-bold tracking-tight">How it works</h2>
                        <ol className="mt-3 list-decimal space-y-3 pl-6 marker:font-bold marker:text-blue-800">
                            {story.steps.map(step => (
                                <li key={step.title} className="max-w-prose pl-1">
                                    <h3 className="font-bold">{step.title}</h3>
                                    <p className="mt-1 leading-relaxed text-gray-700">{step.text}</p>
                                </li>
                            ))}
                        </ol>
                    </section>
                    <section aria-labelledby="other-uses-title" className="mt-7">
                        <h2 id="other-uses-title" className="text-2xl font-bold tracking-tight">{project.status === 'concept' ? 'Other ways it could be used' : 'Other ways to use it'}</h2>
                        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                            {story.otherUses.map(use => (
                                <li key={use.title} className="rounded-lg border border-gray-200 p-4">
                                    <h3 className="font-bold">{use.title}</h3>
                                    <p className="mt-1.5 leading-relaxed text-gray-700">{use.text}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                    <section aria-labelledby="review-title" className="mt-7">
                        <h2 id="review-title" className="text-2xl font-bold tracking-tight">What the project shows</h2>
                        <p className="mt-2 max-w-prose leading-relaxed text-gray-700">{story.shows}</p>
                    </section>
                    <CaseStudyQuestions questions={questions} />
                </div>

                <aside className="min-w-0 rounded-lg border border-gray-200 bg-gray-50 p-5" aria-label="Project facts and resources">
                    <h2 className="text-lg font-bold">At a glance</h2>
                    <dl className="mt-3 space-y-3 text-sm">
                        <div><dt className="font-bold">Who it helps</dt><dd className="mt-1 leading-relaxed text-gray-700">{story.audience}</dd></div>
                        <div><dt className="font-bold">Project scope</dt><dd className="mt-1 leading-relaxed text-gray-700">{story.scope}</dd></div>
                        <div><dt className="font-bold">Tools and tech stack</dt><dd className="mt-2 flex flex-wrap gap-1.5">{(story.tools ?? project.tech).map(tool => (
                            <span key={tool} className="rounded border border-gray-200 bg-white px-2 py-1 leading-tight text-gray-700">{tool}</span>
                        ))}</dd></div>
                    </dl>
                    {links.size > 0 && (
                        <details className="mt-5 border-t border-gray-200 pt-4">
                            <summary className="cursor-pointer font-semibold">Technical details and evidence</summary>
                            <ul className="mt-3 space-y-2 text-sm">
                                {Array.from(links, ([href, label]) => <li key={href}><a href={href} className="break-words font-semibold text-blue-800 hover:underline">{label}</a></li>)}
                            </ul>
                        </details>
                    )}
                </aside>
            </div>

            <section className="mb-12 mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-black bg-gray-50 p-5" aria-labelledby="project-contact">
                <div>
                    <h2 id="project-contact" className="text-xl font-bold">Interested in this project?</h2>
                    <p className="mt-1 text-sm text-gray-700">Get in touch to discuss similar work or ask about the project.</p>
                </div>
                <a href="/contact" className="rounded-md bg-black px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">Get in touch</a>
            </section>
        </div>
    );
}

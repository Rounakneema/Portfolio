import { pageMetadata } from '@/lib/seo';
import { ProjectsHubClient } from '@/components/ProjectsHubClient';
import { projects } from '@/lib/projects';
import JsonLd from '@/components/JsonLd';

export const metadata = pageMetadata("/projects", "Engineering Projects | Rounak Neema", "Project case studies in DevOps, defensive security, Go and applied AI. See what Rounak built, how he tested it and where to inspect the code.");

export default function ProjectsPage() {
    return (
        <main className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
            <JsonLd type="projects" />

            <div className="px-6 md:px-12 max-w-[1400px] mx-auto pt-12">
                {/* Page Header — compact */}
                <header className="mb-8">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3 bg-gray-100 border border-gray-200">
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                                </span>
                                <span className="font-mono text-[10px] tracking-[0.1em] text-gray-500 uppercase">Case Studies & Engineering</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-black leading-none">
                                PROJECTS HUB
                            </h1>
                        </div>
                        <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
                            Systems I've designed and built. Each project links to its own subdomain.
                        </p>
                    </div>
                </header>

                <section className="mb-8 border border-gray-200 rounded-xl p-5" aria-label="Start here">
                    <h2 className="font-bold mb-2">Start with the work</h2>
                    <div className="grid gap-3 md:grid-cols-2">
                        <a href="/projects/pipelineforge" className="underline font-medium">PipelineForge: GitOps CI/CD on Kubernetes</a>
                        <a href="/open-source" className="underline font-medium">Open source: merged SPQR router metrics PR</a>
                    </div>
                </section>
                <section className="mb-10 border border-gray-200 rounded-xl p-5" aria-label="Product showcase websites">
                    <h2 className="text-lg font-bold mb-2">Explore the project websites</h2>
                    <p className="text-sm text-gray-600 mb-4">See what each project does, how it can be used and what it demonstrates. Architecture and engineering evidence are available separately on each site.</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <a href="https://devcontext.rounakneema.in/" className="block rounded-lg border border-gray-200 p-4 hover:bg-gray-50"><span className="font-semibold underline underline-offset-4">DevContext</span><span className="mt-1 block text-sm text-gray-600">Prepare for technical interviews using your own GitHub repository. Understand your project, explore design decisions, generate questions and practice mock interviews.</span></a>
                        <a href="https://revealr.rounakneema.in/" className="block rounded-lg border border-gray-200 p-4 hover:bg-gray-50"><span className="font-semibold underline underline-offset-4">Revealr</span><span className="mt-1 block text-sm text-gray-600">Discover exposed services on authorized networks, compare scan history, and investigate potential vulnerabilities with Revealr, an extensible network security project.</span></a>
                        <a href="https://metromind.rounakneema.in/" className="block rounded-lg border border-gray-200 p-4 hover:bg-gray-50"><span className="font-semibold underline underline-offset-4">MetroMind</span><span className="mt-1 block text-sm text-gray-600">Find information in scanned records, maintenance documents and operational manuals, review source-linked answers, and organize document access with MetroMind.</span></a>
                        <a href="https://osa.rounakneema.in/" className="block rounded-lg border border-gray-200 p-4 hover:bg-gray-50"><span className="font-semibold underline underline-offset-4">OSA</span><span className="mt-1 block text-sm text-gray-600">Explore offline log analysis, unusual activity detection and sensitive-information handling for isolated security environments with the OSA engineering project.</span></a>
                        <a href="https://sortmail.rounakneema.in/" className="block rounded-lg border border-gray-200 p-4 hover:bg-gray-50"><span className="font-semibold underline underline-offset-4">SortMail</span><span className="mt-1 block text-sm text-gray-600">Turn busy professional inboxes into reviewable email summaries, prioritized messages, deadlines and suggested responses with the SortMail project.</span></a>
                        <a href="https://pipelineforge.rounakneema.in/" className="block rounded-lg border border-gray-200 p-4 hover:bg-gray-50"><span className="font-semibold underline underline-offset-4">PipelineForge</span><span className="mt-1 block text-sm text-gray-600">Follow a code change through automated tests, container packaging, security checks and Kubernetes deployment with PipelineForge, a documented DevSecOps reference project.</span></a>
                        <a href="https://axiomos.rounakneema.in/" className="block rounded-lg border border-gray-200 p-4 hover:bg-gray-50"><span className="font-semibold underline underline-offset-4">AXIOM OS</span><span className="mt-1 block text-sm text-gray-600">Explore a local-first desktop companion designed to help people align daily activity with personal goals, build focused routines and review progress.</span></a>
                        <a href="https://dizzy.rounakneema.in/" className="block rounded-lg border border-gray-200 p-4 hover:bg-gray-50"><span className="font-semibold underline underline-offset-4">Dizzy</span><span className="mt-1 block text-sm text-gray-600">Dizzy is an in-development AI-native design editor. Describe design changes by voice or text, review targeted edits, and preserve design intent and brand context.</span></a>
                    </div>
                </section>
                <ProjectsHubClient />
            </div>

        </main>
    );
}


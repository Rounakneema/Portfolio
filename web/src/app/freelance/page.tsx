import Link from 'next/link';
import { ArrowRight, Code2, Cpu, Server, Shield } from 'lucide-react';
import { Navbar } from '@/components/portfolio/layout/Navbar';
import { Footer } from '@/components/portfolio/layout/Footer';
import JsonLd from '@/components/JsonLd';

const title = 'Freelance Web, App, AI & Cloud Development | Rounak Neema';
const description = 'Need a business website, an app prototype, an AI workflow or help deploying software? Discuss a freelance project with Rounak Neema.';
const url = 'https://rounakneema.in/freelance';

export const metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'Rounak Neema', type: 'website' },
};

const offers = [
    {
        title: 'Websites, web apps & app prototypes',
        description: 'Build a business site, customer portal, dashboard or first version of an app. Start with the smallest version people can try, or improve a site you already use.',
        details: 'Business websites, portals, dashboards and prototypes.',
        icon: Code2,
        service: 'website',
        proof: '/projects/devcontext',
        proofLabel: 'See a web app project: DevContext.AI',
    },
    {
        title: 'AI & workflow automation',
        description: 'Make documents easier to find, cut repetitive steps, or try an internal AI assistant. We can start with sample data and agree on what a useful result looks like.',
        details: 'Document search, internal assistants and repetitive workflows.',
        icon: Cpu,
        service: 'ai',
        proof: '/projects/metromind',
        proofLabel: 'See a document project: MetroMind',
    },
    {
        title: 'Backend, integrations & cloud',
        description: 'Connect tools that don’t talk to each other, build an API, or make a deployment easier to repeat. I can work on a new service or improve part of an existing system.',
        details: 'APIs, integrations, databases, deployments and CI/CD.',
        icon: Server,
        service: 'backend',
        proof: '/projects/pipelineforge',
        proofLabel: 'See a deployment project: PipelineForge',
    },
];

export default function FreelancePage() {
    return (
        <main className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
            <JsonLd type="freelance" />
            <Navbar />
            <div className="px-6 md:px-12 max-w-[1200px] mx-auto pt-28">
                <header className="mb-14 pb-8 border-b border-gray-200">
                    <span className="font-mono text-xs font-bold tracking-widest text-emerald-800 uppercase">Freelance engineering</span>
                    <h1 className="mt-4 text-4xl md:text-6xl font-black tracking-tighter leading-tight">Build something useful with Rounak Neema</h1>
                    <p className="mt-5 text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl">
                        I help small businesses and teams build websites, app prototypes and internal tools, and improve software they already have. Tell me what you need it to do, even if you don’t have a technical brief yet.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link href="/contact?service=other#freelance" className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 font-bold text-white hover:bg-zinc-800">
                            Discuss a freelance project <ArrowRight aria-hidden="true" className="w-4 h-4" />
                        </Link>
                        <Link href="/projects" className="inline-flex items-center rounded-full border border-gray-300 px-6 py-3 font-bold hover:bg-gray-100">See projects</Link>
                    </div>
                </header>

                <section aria-labelledby="offers" className="mb-16">
                    <h2 id="offers" className="text-3xl font-black tracking-tight mb-6">What I can help with</h2>
                    <div className="grid gap-5 md:grid-cols-3">
                        {offers.map(({ title: name, description: details, details: examples, icon: Icon, service, proof, proofLabel }) => (
                            <article key={service} className="flex flex-col rounded-xl border border-gray-200 bg-gray-50/50 p-6">
                                <Icon aria-hidden="true" className="w-6 h-6 text-emerald-700 mb-4" />
                                <h3 className="text-xl font-bold mb-3">{name}</h3>
                                <p className="text-sm leading-relaxed text-gray-700 mb-3">{details}</p>
                                <p className="text-sm text-gray-600 mb-5">{examples}</p>
                                <div className="mt-auto flex flex-col gap-3">
                                    <Link href={proof} className="text-sm underline">{proofLabel}</Link>
                                    <Link href={`/contact?service=${service}#freelance`} className="text-sm font-bold underline">Ask about {name.toLowerCase()}</Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="more-services" className="mb-16">
                    <h2 id="more-services" className="text-2xl font-bold mb-3">Need help with something else?</h2>
                    <p className="text-gray-700 max-w-2xl mb-4">
                        I also take on scoped technical work such as defensive security reviews, debugging and deployment cleanup. Tell me what you’re trying to build or fix, and I’ll let you know if it’s a fit.
                    </p>
                    <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
                        <li><Link className="underline" href="/freelance/software-development">Backend development</Link></li>
                        <li><Link className="underline" href="/freelance/ai-development">AI development</Link></li>
                        <li><Link className="underline" href="/freelance/devsecops">Cloud &amp; CI/CD</Link></li>
                        <li><Link className="underline inline-flex items-center gap-1" href="/freelance/cybersecurity"><Shield aria-hidden="true" className="w-4 h-4" /> Security services</Link></li>
                    </ul>
                </section>

                <section aria-labelledby="process" className="mb-16 rounded-xl border border-gray-200 p-6 md:p-8">
                    <h2 id="process" className="text-2xl font-bold mb-3">How we get started</h2>
                    <p className="text-gray-700 max-w-2xl mb-5">
                        Share your goal, deadline and an optional budget range. If it’s a fit, we’ll agree on deliverables and a price before work starts. The examples above are project work, not client results.
                    </p>
                    <Link className="font-bold underline" href="/contact?service=other#freelance">Tell me about your project</Link>
                </section>
            </div>
            <div className="px-6 md:px-12 max-w-[1400px] mx-auto">
                <Footer />
            </div>
        </main>
    );
}

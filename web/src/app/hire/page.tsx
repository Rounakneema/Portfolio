import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';
import { Navbar } from '@/components/portfolio/layout/Navbar';
import { Footer } from '@/components/portfolio/layout/Footer';

const title = 'DevOps, Cloud & SRE Internship | Rounak Neema';
const description = 'Rounak Neema, final-year NMIMS computer science student (June 2027), is seeking a six-month DevOps, cloud or SRE internship in India. View projects, open-source work and résumés.';
const url = 'https://rounakneema.in/hire';

export const metadata: Metadata = {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'Rounak Neema' },
    twitter: { title, description, card: 'summary_large_image' },
};

const evidence = [
    {
        track: 'DevOps & cloud',
        title: 'PipelineForge',
        description: 'I built a CI/CD pipeline for Kubernetes deployments with container scanning and smaller runtime images from multi-stage Docker builds.',
        href: '/projects/pipelineforge',
        label: 'See the deployment project',
    },
    {
        track: 'Site reliability engineering',
        title: 'SPQR router observability',
        description: 'I added request-rate metrics to a distributed PostgreSQL router. The change was reviewed and merged upstream.',
        href: '/open-source#spqr',
        label: 'See the merged contribution',
    },
];

export default function HirePage() {
    return (
        <main className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
            <Navbar />
            <div className="px-6 md:px-12 max-w-[1200px] mx-auto pt-28">
                <header className="mb-12 pb-8 border-b border-gray-200">
                    <span className="font-mono text-xs font-bold tracking-widest uppercase text-emerald-800">Hiring · Six-month internship</span>
                    <h1 className="mt-4 text-4xl md:text-6xl leading-tight font-black tracking-tighter">Rounak Neema: DevOps, cloud &amp; SRE internships</h1>
                    <p className="mt-5 max-w-3xl text-lg md:text-xl leading-relaxed text-gray-600">
                        I&apos;m a final-year B.Tech Computer Science student at NMIMS (expected graduation: June 2027). I&apos;m looking for a six-month DevOps, cloud engineering or site reliability internship and can relocate anywhere in India.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link href="/contact#hiring" className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 font-bold text-white hover:bg-zinc-800">
                            Contact me about an internship <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                        </Link>
                        <a href="/resume-sre.pdf" className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 font-bold hover:bg-gray-100">
                            <FileText aria-hidden="true" className="size-4 shrink-0" /> DevOps / SRE résumé (PDF)
                        </a>
                    </div>
                </header>

                <section aria-labelledby="infra-proof" className="mb-14">
                    <h2 id="infra-proof" className="text-3xl font-black tracking-tight mb-6">Infrastructure &amp; reliability work</h2>
                    <div className="grid gap-5 md:grid-cols-2">
                        {evidence.map((item) => (
                            <article key={item.title} className="flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-6">
                                <span className="font-mono text-xs font-bold uppercase text-emerald-800">{item.track}</span>
                                <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                                <p className="mt-3 mb-4 leading-relaxed text-gray-700">{item.description}</p>
                                <Link className="mt-auto font-bold underline underline-offset-4" href={item.href}>{item.label}</Link>
                            </article>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="other-tracks" className="mb-14">
                    <h2 id="other-tracks" className="text-3xl font-black tracking-tight mb-5">Also open to cybersecurity, AI &amp; backend roles</h2>
                    <ul className="space-y-4 max-w-3xl text-gray-700">
                        <li><strong className="text-black">Defensive cybersecurity:</strong> Container image scanning in <Link className="underline underline-offset-4" href="/projects/pipelineforge">PipelineForge</Link> and role-based access and audit logging in <Link className="underline underline-offset-4" href="/projects/metromind">MetroMind</Link>. <a className="font-bold underline underline-offset-4" href="/resume-cybersec.pdf">Cybersecurity résumé (PDF)</a>.</li>
                        <li><strong className="text-black">AI engineering:</strong> <Link className="underline underline-offset-4" href="/projects/metromind">MetroMind</Link> combines document text extraction (OCR) and vector search for document retrieval.</li>
                        <li><strong className="text-black">Backend engineering:</strong> <Link className="underline underline-offset-4" href="/open-source#spqr">SPQR</Link> shows my work on a Go request path; <Link className="underline underline-offset-4" href="/projects/metromind">MetroMind</Link> shows my work on containerized services behind an API gateway.</li>
                    </ul>
                </section>
            </div>
            <div className="px-6 md:px-12 max-w-[1400px] mx-auto"><Footer /></div>
        </main>
    );
}

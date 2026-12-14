import { ArrowUpRight, FileText, Mail } from 'lucide-react';

export function LookingForSection() {
    return (
        <section id="hiring" aria-labelledby="hiring-title" className="mb-16 grid scroll-mt-24 gap-6 rounded-xl border border-blue-200 bg-blue-50 p-6 md:grid-cols-[1.3fr_1fr] md:items-center md:p-8">
            <div>
                <p className="mb-2 text-sm font-bold text-blue-800">Internship and campus placement</p>
                <h2 id="hiring-title" className="text-3xl font-bold tracking-tight">Hiring for your team?</h2>
                <p className="mt-3 max-w-prose text-gray-700">I’m looking for a six-month internship in DevOps, cloud engineering, or site reliability. I graduate from NMIMS in June 2027 and am open to relocating across India.</p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
                <a href="/hire" className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2.5 font-semibold text-white hover:bg-blue-800">
                    View hiring profile <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <div className="flex flex-wrap gap-x-4 gap-y-3 text-sm font-semibold text-blue-800">
                    <a href="/portfolio/resume-sre.pdf" download className="inline-flex items-center gap-1.5 hover:underline">
                        <FileText size={16} aria-hidden="true" /> DevOps résumé
                    </a>
                    <a href="mailto:rounakneema414@gmail.com" className="inline-flex items-center gap-1.5 hover:underline">
                        <Mail size={16} aria-hidden="true" /> Email me
                    </a>
                </div>
            </div>
        </section>
    );
}

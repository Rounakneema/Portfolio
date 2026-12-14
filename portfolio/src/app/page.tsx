import { Navbar } from '@/components/portfolio/layout/Navbar';
import { Hero } from '@/components/portfolio/sections/Hero';
import { AboutSection } from '@/components/portfolio/sections/AboutSection';
import { SkillsSection } from '@/components/portfolio/sections/SkillsSection';
import { ProjectsSection } from '@/components/portfolio/sections/ProjectsSection';
import { LookingForSection } from '@/components/portfolio/sections/LookingForSection';
import { Footer } from '@/components/portfolio/layout/Footer';

export const metadata = {
    title: 'Rounak Neema | DevOps and Cloud Candidate Profile',
    description: 'Résumé, projects and availability for Rounak Neema, a final-year NMIMS student seeking a six-month DevOps, cloud or SRE internship in India.',
    alternates: {
        canonical: 'https://rounakneema.in/portfolio',
    },
};

export default function PortfolioPage() {
    return (
        <main className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
            <Navbar />
            <div className="pt-20 px-6 md:px-12 max-w-[1400px] mx-auto">
                <Hero />
                <LookingForSection />
                <AboutSection />
                <section aria-labelledby="engineering-proof" className="mb-20 border border-gray-200 rounded-xl p-6 md:p-10">
                    <h2 id="engineering-proof" className="text-2xl font-bold mb-4">Selected engineering work</h2>
                    <ul className="grid gap-5 md:grid-cols-2">
                        <li>
                            <a className="font-bold underline" href="/projects/pipelineforge">PipelineForge: Kubernetes CI/CD demo</a>
                            <p className="mt-2 text-secondary">Built a pipeline using GitHub Actions, Docker, Trivy, Helm and Kubernetes.</p>
                        </li>
                        <li>
                            <a className="font-bold underline" href="https://github.com/pg-sharding/spqr/pull/1992">SPQR: merged open-source PR #1992</a>
                            <p className="mt-2 text-secondary">Added four request-throughput metrics to the PostgreSQL router console and revised the change through maintainer review.</p>
                        </li>
                    </ul>
                </section>
                <section aria-labelledby="portfolio-writing" className="mb-16 flex flex-wrap items-center justify-between gap-5 rounded-xl border border-gray-200 bg-gray-50 p-6 md:p-8">
                    <div>
                        <h2 id="portfolio-writing" className="text-2xl font-bold">Writing</h2>
                        <p className="mt-2 max-w-prose text-gray-600">Engineering Notes covers Go, Kubernetes, and the trade-offs behind my projects.</p>
                    </div>
                    <a href="/blog" className="font-bold text-blue-700 underline underline-offset-4">Read Engineering Notes <span aria-hidden="true">↗</span></a>
                </section>
                <SkillsSection />
                <ProjectsSection />
            </div>
            <div className="px-6 md:px-12 max-w-[1400px] mx-auto">
                <Footer />
            </div>
        </main>
    );
}



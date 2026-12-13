import Room from '@/room/Room';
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
                <Room />
                <div id="profile" className="scroll-mt-20"><Hero /></div>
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
                <div id="skills-list" className="scroll-mt-20"><SkillsSection /></div>
                <ProjectsSection />
                <LookingForSection />
            </div>
            <div className="px-6 md:px-12 max-w-[1400px] mx-auto">
                <Footer />
            </div>
        </main>
    );
}



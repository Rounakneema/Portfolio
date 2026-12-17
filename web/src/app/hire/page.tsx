import type { Metadata } from 'next';
import { ArrowRight, FileText } from 'lucide-react';
import { ProjectEvidence, SkillsEvidence } from '../../../../shared/CareerEvidence';

const title = 'DevOps, Cloud & SRE Internship | Rounak Neema';
const description = 'Review Rounak Neema’s internship availability, technical work, open-source contribution, skills, and résumés. Final-year NMIMS Computer Science student graduating in June 2027.';
const url = 'https://rounakneema.in/hire';

export const metadata: Metadata = {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'Rounak Neema' },
    twitter: { title, description, card: 'summary_large_image' },
};

const questions = [
    {
        title: 'What should we look at first?',
        answer: 'For DevOps, start with the PipelineForge workflow and local Kubernetes evidence. For backend or SRE, review the merged SPQR change and the maintainer discussion. For defensive security, follow how Revealr records and compares inventory observations.',
    },
    {
        title: 'How should we interpret the project results?',
        answer: 'PipelineForge documents a local reference implementation. MetroMind was built for a hackathon. SPQR is a merged upstream contribution. The case studies link to the evidence and identify what each result covers.',
    },
    {
        title: 'How do we discuss internship timing or campus placement?',
        answer: 'Share the role, team, expected start date, location or work setup, and any campus placement requirements. I’m interested in a six-month internship and can discuss timing and relocation with your team.',
    },
];

export default function HirePage() {
    return (
        <main className="rn-editorial-shell pb-14">
            <header className="rn-editorial-masthead">
                <p className="rn-review-label mb-3">Internship and campus placement</p>
                <h1>Hiring profile<span>.</span></h1>
                <p>I’m Rounak Neema, a final-year computer science student seeking a six-month DevOps, cloud engineering, or site reliability internship. Review my work, technical skills, and availability below.</p>
                <dl className="rn-review-facts">
                    <div><dt>Education</dt><dd>B.Tech Computer Science, NMIMS</dd></div>
                    <div><dt>Expected graduation</dt><dd>June 2027</dd></div>
                    <div><dt>Internship length</dt><dd>Six months</dd></div>
                    <div><dt>Location</dt><dd>India · Open to relocation</dd></div>
                </dl>
                <div className="rn-review-actions">
                    <a className="rn-review-button rn-review-button-primary" href="/contact#hiring">Contact me about hiring <ArrowRight size={16} aria-hidden="true" /></a>
                    <a className="rn-review-button" href="/resume-sre.pdf"><FileText size={16} aria-hidden="true" /> DevOps / SRE résumé</a>
                    <a className="rn-review-button" href="/resume-cybersec.pdf"><FileText size={16} aria-hidden="true" /> Cybersecurity résumé</a>
                </div>
                <nav aria-label="Hiring page sections" className="rn-review-jump">
                    <a className="rn-review-link" href="#work-samples">Work samples</a>
                    <a className="rn-review-link" href="#technical-skills">Technical skills</a>
                    <a className="rn-review-link" href="#review-questions">Review questions</a>
                </nav>
            </header>
            <section id="work-samples" aria-labelledby="samples-title" className="rn-review-section">
                <h2 id="samples-title">Work samples for your team</h2>
                <p>Start with the Go contribution that went through upstream review and the Kubernetes workflow I ran in a test environment.</p>
                <div className="rn-review-actions">
                    <a className="rn-review-button" href="https://github.com/pg-sharding/spqr/pull/1992">Read the merged SPQR PR</a>
                    <a className="rn-review-button" href="https://github.com/Rounakneema/PipelineForge/actions/runs/29700813404">Inspect the PipelineForge CI run</a>
                </div>
                <ProjectEvidence />
            </section>
            <section id="technical-skills" aria-labelledby="hire-skills-title" className="rn-review-section">
                <h2 id="hire-skills-title">Technical skills in practice</h2>
                <p>DevOps, cloud, and SRE are my primary interests. I’m also open to backend, defensive security, and applied AI work where these skills fit.</p>
                <SkillsEvidence />
            </section>
            <section id="review-questions" aria-labelledby="questions-title" className="rn-review-section rn-review-questions">
                <h2 id="questions-title">Questions for the first review</h2>
                {questions.map(item => <details key={item.title}><summary>{item.title}</summary><p>{item.answer}</p></details>)}
            </section>
            <section className="rn-review-section" aria-labelledby="discuss-title">
                <h2 id="discuss-title">Talk through the work</h2>
                <p>For an interview or campus placement discussion, I can walk through the release workflow, the SPQR review, or the design and trade-offs behind a project relevant to your team.</p>
                <div className="rn-review-actions">
                    <a className="rn-review-button rn-review-button-primary" href="/contact#hiring">Get in touch <ArrowRight size={16} aria-hidden="true" /></a>
                    <a className="rn-review-button" href="mailto:rounakneema414@gmail.com">Email Rounak</a>
                    <a className="rn-review-button" href="/portfolio">View portfolio</a>
                </div>
            </section>
        </main>
    );
}

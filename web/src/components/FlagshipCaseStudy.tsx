type EvidenceLink = { label: string; href: string };

type CaseStudy = {
    status: string;
    headline: string;
    design: string;
    result: string;
    limits: string;
    evidence?: EvidenceLink[];
};

const caseStudies: Partial<Record<string, CaseStudy>> = {
    pipelineforge: {
        status: 'Reference implementation · local Kubernetes',
        headline: 'Make a Kubernetes release inspectable.',
        design: 'I built a small Go service and packaged it in a multi-stage Docker image. GitHub Actions runs the build and scan steps, while Helm holds the deployment configuration.',
        result: 'The repository includes the build workflow, a separate rollback workflow, and screenshots from a local kind cluster. The local run exercises the deployment and autoscaling setup without needing a managed cloud cluster.',
        limits: 'The screenshots document one local setup, not a production availability or performance guarantee. To evaluate a real rollout, record the environment and compare request errors and latency before, during, and after the release.',
        evidence: [
            { label: 'Build and scan workflow', href: 'https://github.com/Rounakneema/PipelineForge/blob/fd9c103ef200ae7bfebfa292871a17a1f71118cd/.github/workflows/ci.yml' },
            { label: 'Rollback workflow', href: 'https://github.com/Rounakneema/PipelineForge/blob/fd9c103ef200ae7bfebfa292871a17a1f71118cd/.github/workflows/rollback.yml' },
            { label: 'Local run screenshots', href: 'https://github.com/Rounakneema/PipelineForge/blob/fd9c103ef200ae7bfebfa292871a17a1f71118cd/README.md#evidence-of-execution' },
        ],
    },
    revealr: {
        status: 'Defensive network inventory',
        headline: 'Review service changes against a known baseline.',
        design: 'The Go and SQLite design keeps observations from authorized networks so an operator can compare the inventory over time instead of starting over with each report.',
        result: 'In an illustrative review, a service appears in the new inventory but not the baseline. The operator can check with the asset owner and look for planned changes before deciding whether it needs investigation.',
        limits: 'A new or missing service is a review signal, not proof of a vulnerability or incident. Compare observations collected under similar conditions and rule out gaps in visibility before treating them as changes.',
    },
    osa: {
        status: 'Work in progress · offline security analytics',
        headline: 'Keep security log analysis on the systems that hold the logs.',
        design: 'The Go design keeps log ingestion and analysis local. It explores z-scores for unusual event counts and transition models for unusual event sequences.',
        result: 'As an illustrative example, a burst of login failures would be a count outlier. A rare sequence of otherwise ordinary events would be a different kind of signal. Both are leads for review, not incident verdicts.',
        limits: 'No benchmark or false-positive rate is claimed. Evaluate each signal on labeled log samples, report false alerts and missed events by source, and verify the offline boundary in the deployment environment.',
    },
};

export function FlagshipCaseStudy({ slug }: { slug: string }) {
    const study = Object.prototype.hasOwnProperty.call(caseStudies, slug) ? caseStudies[slug] : undefined;
    if (!study) return null;

    return (
        <section aria-labelledby="engineering-case-study" className="mx-auto mt-12 max-w-6xl border-2 border-black bg-zinc-50 p-6 md:p-10">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-600">{study.status}</p>
            <h2 id="engineering-case-study" className="mb-8 text-2xl font-bold md:text-4xl">{study.headline}</h2>
            <div className="grid gap-6 md:grid-cols-3">
                {[
                    ['Design', study.design],
                    ['What the project shows', study.result],
                    ['Limits and validation', study.limits],
                ].map(([label, description]) => (
                    <div key={label}>
                        <h3 className="mb-2 text-lg font-bold">{label}</h3>
                        <p className="leading-relaxed text-zinc-700">{description}</p>
                    </div>
                ))}
            </div>
            {study.evidence && (
                <div className="mt-8 border-t border-zinc-300 pt-5">
                    <h3 className="mb-3 font-bold">Inspect the evidence</h3>
                    <ul className="flex flex-wrap gap-x-6 gap-y-3">
                        {study.evidence.map(({ label, href }) => (
                            <li key={href}><a href={href} className="font-medium text-blue-800 underline">{label}</a></li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    );
}

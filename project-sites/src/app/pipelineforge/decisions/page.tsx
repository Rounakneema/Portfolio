import type { Metadata } from 'next';
import { ProjectReferenceHeader } from '@/components/ProjectReferenceHeader';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';

export const metadata: Metadata = {
  title: 'PipelineForge | Packaging and test trade-offs',
  description: 'Why I chose a two-stage build and what the published CI result can prove.',
  alternates: { canonical: 'https://pipelineforge.rounakneema.in/decisions' },
};

export default function ReferencePage() {
  return (
    <main className="project-reference-surface max-w-[1400px] mx-auto px-6 md:px-10 pt-10 pb-24">
      <ProjectJsonLd slug="pipelineforge" pageType="Decisions" />
      <ProjectReferenceHeader slug="pipelineforge" section="decisions" title="Packaging and test trade-offs">
        Why I chose a two-stage build and what the published CI result can prove.
      </ProjectReferenceHeader>
      <div className="grid gap-5 md:grid-cols-3">
        <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-xl font-bold tracking-tight">Build image vs. runtime image</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">I used a full Go builder and a separate distroless runtime. The earlier size comparison was not an Alpine runtime against an otherwise identical distroless runtime. Without the original image IDs and size output, I don’t quote the reduction as a measured result.</p>
          <a href="https://github.com/Rounakneema/PipelineForge/blob/fd9c103/Dockerfile" className="mt-4 inline-block font-medium underline underline-offset-4">Inspect the build stages</a>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-xl font-bold tracking-tight">What the k6 record shows</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">The recorded GitHub Actions job passed in the test setup. The archived run has no downloadable reports, so it does not support a specific latency, error-rate, or capacity claim.</p>
          <a href="https://github.com/Rounakneema/PipelineForge/actions/runs/29700813404" className="mt-4 inline-block font-medium underline underline-offset-4">Inspect the run</a>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-xl font-bold tracking-tight">Readiness and rollout</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">The Helm chart records probes and rollout settings. These describe the intended deployment behavior; I have not established zero downtime under real traffic.</p>
          <a href="https://github.com/Rounakneema/PipelineForge/tree/fd9c103/helm/pipelineforge" className="mt-4 inline-block font-medium underline underline-offset-4">Helm chart</a>
        </section>
      </div>
    </main>
  );
}

import type { Metadata } from 'next';
import { ProjectReferenceHeader } from '@/components/ProjectReferenceHeader';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';

export const metadata: Metadata = {
  title: 'PipelineForge | Build, scan, deploy',
  description: 'Review how the Go service moves through automated tests, container security checks and deployment to a local Kubernetes test cluster in PipelineForge.',
  alternates: { canonical: 'https://pipelineforge.rounakneema.in/architecture' },
};

export default function ReferencePage() {
  return (
    <main className="project-reference-surface max-w-[1400px] mx-auto px-6 md:px-10 pt-10 pb-24">
      <ProjectJsonLd slug="pipelineforge" pageType="Architecture" />
      <ProjectReferenceHeader slug="pipelineforge" section="architecture" title="Build, scan, deploy">
        How the Go service moves through the recorded test workflow.
      </ProjectReferenceHeader>
      <div className="grid gap-5 md:grid-cols-3">
        <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-xl font-bold tracking-tight">Build</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">The Dockerfile builds the Go service with Go 1.25.7 and copies the binary into a non-root distroless runtime. The final image does not include the compiler or the builder filesystem.</p>
          <a href="https://github.com/Rounakneema/PipelineForge/blob/fd9c103/Dockerfile" className="mt-4 inline-block font-medium underline underline-offset-4">Dockerfile</a>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-xl font-bold tracking-tight">Scan</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">The archived Trivy configuration blocks on Critical findings for which a fix exists and reports High findings separately. A successful workflow does not mean the image contains no known vulnerabilities.</p>
          <a href="https://github.com/Rounakneema/PipelineForge/blob/fd9c103/.github/workflows/ci.yml" className="mt-4 inline-block font-medium underline underline-offset-4">Trivy settings in the workflow</a>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-xl font-bold tracking-tight">Deploy</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">The public CI run shows Go tests, an image scan, a development deployment with k6 and a staging job. These are demonstration environments.</p>
          <a href="https://github.com/Rounakneema/PipelineForge/actions/runs/29700813404" className="mt-4 inline-block font-medium underline underline-offset-4">Successful CI run</a>
        </section>
      </div>
    </main>
  );
}

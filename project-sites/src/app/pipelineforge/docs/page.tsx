import type { Metadata } from 'next';
import { ProjectReferenceHeader } from '@/components/ProjectReferenceHeader';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';

export const metadata: Metadata = {
  title: 'PipelineForge | Source and workflow files',
  description: 'Explore the checked-in PipelineForge Go service, container build files and CI/CD workflows for a documented local Kubernetes deployment.',
  alternates: { canonical: 'https://pipelineforge.rounakneema.in/docs' },
};

export default function ReferencePage() {
  return (
    <main className="project-reference-surface max-w-[1400px] mx-auto px-6 md:px-10 pt-10 pb-24">
      <ProjectJsonLd slug="pipelineforge" pageType="Docs" />
      <ProjectReferenceHeader slug="pipelineforge" section="docs" title="Source and workflow files">
        Read the checked-in files rather than copied configuration examples.
      </ProjectReferenceHeader>
      <div className="grid gap-5 md:grid-cols-3">
        <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-xl font-bold tracking-tight">Build a Go service</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">The source shows the exact builder tag, compiler settings, runtime base, and user.</p>
          <a href="https://github.com/Rounakneema/PipelineForge/blob/fd9c103/Dockerfile" className="mt-4 inline-block font-medium underline underline-offset-4">Read the Dockerfile</a>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-xl font-bold tracking-tight">Check the CI policy</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">The GitHub Actions file contains the test, scan, deployment and load-test steps. Review its scan filters before borrowing the policy.</p>
          <a href="https://github.com/Rounakneema/PipelineForge/blob/fd9c103/.github/workflows/ci.yml" className="mt-4 inline-block font-medium underline underline-offset-4">Read the workflow</a>
        </section>
        <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <h2 className="text-xl font-bold tracking-tight">Inspect the deployment configuration</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">The repository includes the Helm chart and local test configuration. Use them as a reference, not as a production approval.</p>
          <a href="https://github.com/Rounakneema/PipelineForge" className="mt-4 inline-block font-medium underline underline-offset-4">Browse the project repository</a>
        </section>
      </div>
    </main>
  );
}

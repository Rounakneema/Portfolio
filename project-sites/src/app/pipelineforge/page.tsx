import React from 'react';
import Link from 'next/link';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { TerminalTabs } from '@/components/pipelineforge/TerminalTabs';
import { PipelineDiagram } from '@/components/pipelineforge/PipelineDiagram';
import { ProjectEmailIntake } from '@/components/ProjectEmailIntake';
import { SearchableFaq } from '@/components/shared/SearchableFaq';
import { projectFaqs } from '@/lib/projectFaqs';

export const metadata = {
  title: 'PipelineForge | Go CI/CD on a Local Kubernetes Cluster',
  description: 'A local Kubernetes reference project with Go tests, multi-stage Docker builds, Trivy checks, Helm, and a linked GitHub Actions run.',
  alternates: {
    canonical: 'https://pipelineforge.rounakneema.in',
  },
};

export default function PipelineForgePage() {
  return (
    <div className="w-full min-h-screen bg-white text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      <ProjectJsonLd slug="pipelineforge" />

      {/* ========================================================= */}
      {/* HERO SECTION                                              */}
      {/* ========================================================= */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-10 pt-14 lg:pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-500 mb-6 font-mono">
              LOCAL KUBERNETES REFERENCE PROJECT
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-bold tracking-tight text-neutral-900 leading-[1.05] mb-8">
              A local Kubernetes<br />
              CI/CD pipeline<br />
              you can inspect<span className="text-[#f97316]">.</span>
            </h1>

            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-lg mb-10">
              PipelineForge is a DevSecOps project that automates build, security scanning, and Kubernetes deployment using GitHub Actions, Docker, Trivy, Helm and GitOps principles.
            </p>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Link
                href="/pipelineforge/architecture"
                className="px-6 py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-sm rounded-xl transition-all shadow-sm active:scale-95 text-center flex items-center justify-center gap-2 flex-1 sm:flex-none"
              >
                <span>Explore Architecture</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
              <a
                href="https://github.com/Rounakneema/PipelineForge"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 font-medium text-sm rounded-xl transition-all text-center flex items-center justify-center gap-2.5 flex-1 sm:flex-none"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>View Source Code</span>
              </a>
            </div>
          </div>

          {/* Right Column: Terminal Window Mockup */}
          <div className="lg:col-span-6">
            <TerminalTabs />
          </div>

        </div>
      </section>

      <section className="border-t border-neutral-200 py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">From commit to a test cluster</h2>
          <p className="text-neutral-600 max-w-3xl mb-8">The archived CI run shows a Go test job, a Docker build and Trivy scan, a k6 job, and Helm deployments to test environments. It does not establish production capacity or availability.</p>
          <PipelineDiagram />
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            <a href="https://github.com/Rounakneema/PipelineForge/actions/runs/29700813404" className="underline underline-offset-4">Inspect the successful CI run</a>
            <a href="https://github.com/Rounakneema/PipelineForge/blob/fd9c103/.github/workflows/ci.yml" className="underline underline-offset-4">Read the exact workflow</a>
            <a href="https://github.com/Rounakneema/PipelineForge/blob/fd9c103/Dockerfile" className="underline underline-offset-4">Read the Dockerfile</a>
          </div>
        </div>
      </section>
      <section className="bg-neutral-50 border-t border-neutral-200 py-16">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <h2 className="text-3xl font-bold tracking-tight mb-4">What the project demonstrates</h2>
          <p className="text-neutral-600 max-w-3xl mb-5">The multi-stage build keeps the Go toolchain out of the runtime image. The archived workflow blocks on fixable Critical findings; High findings are reported separately. Passing a configured gate does not mean the image is vulnerability-free.</p>
          <p className="text-neutral-600 max-w-3xl mb-5">I built PipelineForge as a personal reference project. The published CI record does not include downloadable benchmark or scan reports, so I don’t present specific latency, image-size, or scanner results as reproduced measurements.</p>
          <nav aria-label="PipelineForge reference pages" className="mb-8 flex flex-wrap gap-5 text-sm font-medium underline underline-offset-4">
            <Link href="/pipelineforge/architecture">Architecture</Link>
            <Link href="/pipelineforge/decisions">Design decisions</Link>
            <Link href="/pipelineforge/docs">Documentation</Link>
          </nav>
          {/* Searchable FAQ Component for SEO */}
          <SearchableFaq items={projectFaqs.pipelineforge} projectName="PipelineForge" />

          {/* Email Intake & Custom Pipeline Engineering */}
          <div className="mt-16">
            <ProjectEmailIntake
              slug="pipelineforge"
              projectName="PipelineForge"
              isLight={true}
            />
          </div>

        </div>
      </section>

    </div>
  );
}

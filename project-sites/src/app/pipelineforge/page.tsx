import Link from 'next/link';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { PipelineDiagram } from '@/components/pipelineforge/PipelineDiagram';
import { productMetadata } from '@/lib/product-metadata';
import { ProductShowcase } from '@/components/ProductShowcase';

export const metadata = productMetadata('pipelineforge');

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
              Automated CI/CD.<br />
              Secure, repeatable<br />
              releases<span className="text-[#f97316]">.</span>
            </h1>

            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-lg mb-10">
              PipelineForge demonstrates a repeatable path from a code change to a tested, scanned container and deployment on a local Kubernetes test cluster. Explore what runs and what can be reviewed before a release.
            </p>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <Link
                href="#under-the-hood"
                className="px-6 py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-sm rounded-xl transition-all shadow-sm active:scale-95 text-center flex items-center justify-center gap-2 flex-1 sm:flex-none"
              >
                <span>Under the Hood</span>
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
            <PipelineDiagram />
          </div>

        </div>
      </section>
      <ProductShowcase slug="pipelineforge" />
    </div>
  );
}

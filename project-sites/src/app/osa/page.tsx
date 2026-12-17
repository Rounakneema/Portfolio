import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { OsaHeroInteractive } from '@/components/osa/OsaHeroInteractive';
import { productMetadata } from '@/lib/product-metadata';
import { ProductShowcase } from '@/components/ProductShowcase';

export const metadata = productMetadata('osa');

export default function OSAPage() {
  return (
    <main className="bg-[#07090d] text-zinc-200 font-sans selection:bg-[#ffb800] selection:text-black overflow-x-hidden">
      <ProjectJsonLd slug="osa" />

      {/* ========================================================= */}
      {/* HERO STAGE: PRODUCT SHOWCASE + INTERACTIVE CONSOLE        */}
      {/* ========================================================= */}
      <section className="relative isolate border-b border-zinc-800/80 bg-[#07090d] py-12 lg:py-20 overflow-hidden">
        {/* Subtle atmospheric glow */}
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[#ffb800]/[0.06] blur-3xl pointer-events-none -z-10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 right-1/6 w-[460px] h-[460px] rounded-full bg-emerald-500/[0.05] blur-3xl pointer-events-none -z-10"
        />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
            {/* Left Column: Value Proposition & CTAs */}
            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal direction="up" delay={0.05}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffb800]/10 border border-[#ffb800]/25 text-[#ffb800] font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ffb800]" />
                  Engineering Showcase · Air-Gapped Security
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold tracking-tight text-white leading-[1.06]">
                  Offline security auditing.{' '}
                  <span className="text-[#ffb800]">For isolated networks.</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.15}>
                <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-lg">
                  OSA explores local security log analysis for isolated environments. Inspect unusual activity, review event patterns and investigate what needs attention without depending on a cloud analytics service. The console is an illustrative example.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="#under-the-hood"
                    className="px-5 py-3 bg-[#ffb800] hover:bg-[#e5a600] text-black font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_0_24px_rgba(255,184,0,0.2)] flex items-center gap-2"
                  >
                    <span>Under the Hood</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href="#capabilities"
                    className="px-5 py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 font-mono font-semibold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center gap-2"
                  >
                    <span>Capabilities</span>
                  </a>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.25}>
                <div className="pt-4 border-t border-zinc-800/90 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />Offline-first design
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#ffb800]" />Log analysis
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />Local processing goal
                  </span>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Interactive Audit Console */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="up" delay={0.25}>
                <OsaHeroInteractive />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
      <ProductShowcase slug="osa" />
    </main>
  );
}

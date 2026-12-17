import Link from 'next/link';
import Image from 'next/image';
import { Clock, ShieldCheck, ArrowRight, Database, FileText, Search, ChevronRight, ExternalLink, CheckCircle2, TrainFront, FileSearch, Users, MessageSquare, FileCheck } from 'lucide-react';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { MetroMindDemo } from '@/components/metromind/MetroMindDemo';
import { productMetadata } from '@/lib/product-metadata';
import { ProductShowcase } from '@/components/ProductShowcase';

export const metadata = productMetadata('metromind');

export default function MetroMindHome() {
  return (
    <div className="relative w-full bg-[#faf8f5] text-slate-900 selection:bg-teal-500/20 selection:text-teal-900 overflow-x-hidden">
      <ProjectJsonLd slug="metromind" />

      {/* Ambient Diffused Lighting Background Layers */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top Left Teal Aura */}
        <div className="absolute -top-32 -left-20 w-[640px] h-[640px] rounded-full bg-teal-500/[0.08] blur-[140px]" />
        {/* Top Right Cyan Aura */}
        <div className="absolute top-1/4 -right-24 w-[600px] h-[600px] rounded-full bg-cyan-500/[0.07] blur-[150px]" />
        {/* Mid-page Soft Amber Civic Glow */}
        <div className="absolute top-2/3 left-1/4 w-[550px] h-[450px] rounded-full bg-amber-500/[0.04] blur-[140px]" />
        {/* Fine Architectural Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:28px_28px] opacity-30" />
      </div>

      <div className="relative z-10">

        {/* ========================================================= */}
        {/* SECTION 01: HERO SECTION (WINDOW-HEIGHT & DIFFUSED TYPE)  */}
        {/* ========================================================= */}
        <section
          id="overview"
          className="relative min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] lg:max-h-[880px] flex items-center justify-center border-b border-slate-200/70 py-10 lg:py-0"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* Left Column: Headline, Value Proposition & CTAs */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <ScrollReveal direction="up" delay={0.05}>
                  
                  {/* Eyebrow Pill */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/5 border border-teal-800/15 text-teal-800 font-mono text-[11px] font-semibold tracking-wider uppercase mb-3 backdrop-blur-xs">
                    <span className="w-2 h-2 rounded-full bg-teal-600 animate-pulse" />
                    <span>SMART INDIA HACKATHON 2025 &middot; TRANSIT INTELLIGENCE</span>
                  </div>

                  {/* Serif Headline */}
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-slate-950 font-normal tracking-tight leading-[1.08] mb-4">
                    AI document search<br className="hidden sm:block" />
                    for transit teams.
                  </h1>

                  {/* Body Copy */}
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                    MetroMind helps transit and operations teams find answers in maintenance records, scanned documents and safety manuals. I built this prototype for a Smart India Hackathon transit-document challenge.
                  </p>

                  {/* CTAs */}
                  <div className="flex flex-wrap items-center gap-3.5 mb-8">
                    <a
                      href="#demo"
                      className="inline-flex items-center gap-2 bg-[#0f172a] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-all shadow-sm hover:shadow"
                    >
                      <span>Explore the demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <Link
                      href="#under-the-hood"
                      className="inline-flex items-center gap-2 bg-white/90 hover:bg-white border border-slate-300 text-slate-800 text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-full transition-all shadow-2xs backdrop-blur-xs"
                    >
                      <span>Under the Hood</span>
                    </Link>
                  </div>

                  {/* 3 Metric Chips */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-slate-200/80">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-teal-50 border border-teal-200/80 flex items-center justify-center shrink-0">
                        <Clock className="w-3.5 h-3.5 text-teal-700" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 font-mono">Semantic lookup</div>
                        <div className="text-[11px] text-slate-500">Retrieval workflow</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-teal-50 border border-teal-200/80 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 font-mono">Source-linked</div>
                        <div className="text-[11px] text-slate-500">Page Attribution</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-teal-50 border border-teal-200/80 flex items-center justify-center shrink-0">
                        <Database className="w-3.5 h-3.5 text-teal-700" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 font-mono">Scanned documents</div>
                        <div className="text-[11px] text-slate-500">Text extraction</div>
                      </div>
                    </div>
                  </div>

                </ScrollReveal>
              </div>

              {/* Right Column: Hero Visual with Desk Photograph & Grounded Intelligence Card */}
              <div className="lg:col-span-6 relative">
                <ScrollReveal direction="up" delay={0.15}>
                  <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.1)] border border-slate-200/80 bg-white/95 backdrop-blur-md">
                    
                    {/* Top Callout Badge */}
                    <div className="absolute top-3.5 right-3.5 z-20 bg-slate-950/75 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-white text-[11px] font-mono flex items-center gap-1.5 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                      <span>Line 2 &middot; Operational Records</span>
                    </div>

                    {/* Main Hero Photograph with Subtle Diffused Gradient */}
                    <div className="relative h-[240px] sm:h-[280px] w-full">
                      <Image
                        src="/images/metromind-hero-desk.jpg"
                        alt="Transit engineering analyst querying MetroMind document intelligence system"
                        fill
                        priority
                        className="object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                    </div>

                    {/* Streamlined Live Grounded Query & Answer Card */}
                    <div className="p-5 sm:p-6 bg-white border-t border-slate-200/80 space-y-4 text-left">
                      
                      {/* Query Input Box */}
                      <div className="flex items-center gap-2.5 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800">
                        <Search className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                        <span className="font-medium truncate flex-1">
                          What is the scheduled ultrasonic bogie inspection cycle?
                        </span>
                        <span className="text-[10px] font-mono font-semibold text-teal-800 bg-teal-100/70 px-2 py-0.5 rounded shrink-0">
                          Semantic lookup
                        </span>
                      </div>

                      {/* Unified Grounded Intelligence Answer & Citation */}
                      <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200/80 space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="font-bold text-teal-950 uppercase tracking-wider flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                            Illustrative reference
                          </span>
                          <span className="text-emerald-700 font-semibold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Sample match</span>
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          Bogie suspension inspections are mandated every{' '}
                          <span className="bg-teal-200/90 text-teal-950 font-semibold px-1 py-0.5 rounded">
                            15,000 km or 30 days
                          </span>
                          . Critical wear thresholds require immediate ultrasonic testing.
                        </p>

                        <div className="pt-2.5 border-t border-teal-200/70 flex items-center justify-between text-[11px] text-slate-600 font-mono">
                          <span className="flex items-center gap-1.5 text-slate-700 truncate">
                            <FileCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                            <span className="truncate">Maintenance_Report_Q2_2024.pdf &middot; &sect;4.2, p. 18</span>
                          </span>
                          <span className="text-teal-800 font-semibold shrink-0">
                            Review source
                          </span>
                        </div>
                      </div>

                    </div>

                  </div>
                </ScrollReveal>
              </div>

            </div>
          </div>
        </section>
        <section id="demo" className="py-20 lg:py-28 border-b border-slate-200/80 bg-[#f7f5ef]/60">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            
            <ScrollReveal direction="up" delay={0.05}>
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-teal-800 font-bold block mb-3">
                  INTERACTIVE DOCUMENT RETRIEVAL
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-slate-950 font-normal tracking-tight leading-tight mb-4">
                  Explore a sample document search.
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Select a sample query to see illustrative source references and how a reviewer could check them.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
              <MetroMindDemo />
            </ScrollReveal>

          </div>
        </section>
        <ProductShowcase slug="metromind" />
      </div>
    </div>
  );
}

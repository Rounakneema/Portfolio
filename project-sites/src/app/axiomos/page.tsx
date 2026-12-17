import Image from 'next/image';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { AxiomFocusTimer } from '@/components/axiom/AxiomFocusTimer';
import { AxiomDashboardWindow } from '@/components/axiom/AxiomDashboardWindow';
import { productMetadata } from '@/lib/product-metadata';
import { ProductShowcase } from '@/components/ProductShowcase';

export const metadata = productMetadata('axiomos');

export default function AxiomPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b from-[#faf7ee] via-[#f7f2e8] to-[#eee7db] text-[#1c1917] selection:bg-[#2d5a3f] selection:text-white font-sans overflow-x-hidden relative">
            <ProjectJsonLd slug="axiomos" />

            {/* FADED ATMOSPHERIC BACKGROUND LAYERS */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                {/* Soft top ambient aura */}
                <div className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-[1100px] h-[550px] rounded-full bg-[#fcfbf7] blur-[110px] opacity-90" />
                {/* Subtle sage-green ambient glow */}
                <div className="absolute top-[20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-[#2d5a3f]/[0.045] blur-[150px]" />
                {/* Soft warm wood tone glow */}
                <div className="absolute top-[45%] left-[-10%] w-[650px] h-[650px] rounded-full bg-[#d7c3a3]/[0.22] blur-[140px]" />
                {/* Subtle warm glow middle */}
                <div className="absolute top-[70%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[#2d5a3f]/[0.035] blur-[130px]" />
                {/* Bottom sage landscape mist */}
                <div className="absolute bottom-0 inset-x-0 h-[600px] bg-gradient-to-t from-[#2d5a3f]/[0.06] via-[#2d5a3f]/[0.02] to-transparent blur-3xl" />
                {/* Very subtle grain */}
                <div className="absolute inset-0 bg-[radial-gradient(#c8bead_1px,transparent_1px)] [background-size:28px_28px] opacity-25 mix-blend-multiply" />
            </div>

            <div className="relative z-10">
                
                {/* ========================================================= */}
                {/* SECTION 1: HERO SECTION                                   */}
                {/* ========================================================= */}
                <section className="max-w-[1340px] mx-auto px-6 md:px-12 pt-10 sm:pt-14 pb-12 sm:pb-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
                        
                        {/* Hero Left: Editorial Copy */}
                        <div className="lg:col-span-5 space-y-6 text-left z-10">
                            <ScrollReveal direction="up" delay={0.05}>
                                <div className="text-[#2d5a3f] text-xs font-mono font-semibold uppercase tracking-[0.22em]">
                                    A personal OS that stays with you
                                </div>
                            </ScrollReveal>

                            <ScrollReveal direction="up" delay={0.1}>
                                <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-normal tracking-tight text-[#1c1917] leading-[1.04]">
                                    Local-first AI<br />
                                    for focused days.
                                </h1>
                            </ScrollReveal>

                            <ScrollReveal direction="up" delay={0.15}>
                                <p className="text-base sm:text-lg text-[#57534e] max-w-md leading-relaxed font-sans">
                                    AXIOM OS explores a local-first desktop focus companion that helps you align your daily activity with your goals. Explore the illustrative dashboard and focus timer.
                                </p>
                            </ScrollReveal>

                            <ScrollReveal direction="up" delay={0.2}>
                                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                                    <a
                                        href="#companion"
                                        className="px-6 py-3 rounded-full bg-[#1c1917] hover:bg-[#2d5a3f] text-white text-xs sm:text-sm font-medium transition-all shadow-sm hover:shadow inline-flex items-center gap-2 group"
                                    >
                                        <span>Explore the dashboard</span>
                                        <span className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true">&rarr;</span>
                                    </a>
                                    <a
                                        href="#how-it-works"
                                        className="px-6 py-3 rounded-full bg-transparent hover:bg-stone-200/50 border border-[#d6cfc4] text-[#1c1917] text-xs sm:text-sm font-medium transition-all"
                                    >
                                        See how it works
                                    </a>
                                </div>
                            </ScrollReveal>
                        </div>

                        {/* Hero Right: Integrated Cozy Desk Scene */}
                        <div className="lg:col-span-7 relative" id="companion-preview">
                            <ScrollReveal direction="up" delay={0.15}>
                                <div className="relative w-full rounded-2xl overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_6%,black_100%)]">
                                    <div className="relative w-full aspect-[600/275]">
                                        <Image
                                            src="/images/axiom/axiom-master-hero-desk-2x.png"
                                            alt="AXIOM OS cozy desk companion scene with sticky note, mascot at laptop, and focus timeline"
                                            fill
                                            className="object-contain object-right"
                                            priority
                                            style={{ imageRendering: 'pixelated' }}
                                        />
                                    </div>
                                </div>
                            </ScrollReveal>
                        </div>

                    </div>
                </section>
                <section id="companion" className="relative w-full py-16 sm:py-24 overflow-hidden">
                    {/* Background Panoramic Landscape Banner with Soft Mist Fade */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/axiom/axiom-landscape-banner-generated.jpg"
                            alt="Scenic mountains and pine forest background"
                            fill
                            className="object-cover object-center opacity-40 brightness-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#faf7ee] via-transparent to-[#faf7ee]" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#faf7ee]/95 via-[#faf7ee]/70 to-[#faf7ee]/95" />
                    </div>

                    <div className="max-w-[1340px] mx-auto px-6 md:px-12 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                            
                            {/* Left Text Column */}
                            <div className="lg:col-span-5 space-y-6 text-left">
                                <ScrollReveal direction="up" delay={0.05}>
                                    <span className="text-xs uppercase font-mono tracking-[0.2em] text-[#2d5a3f] font-semibold block">
                                        Your desktop companion
                                    </span>
                                </ScrollReveal>
                                <ScrollReveal direction="up" delay={0.1}>
                                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1c1917] tracking-tight leading-tight">
                                        A calmer, more focused you.
                                    </h2>
                                </ScrollReveal>
                                <ScrollReveal direction="up" delay={0.15}>
                                    <p className="text-sm sm:text-base text-[#57534e] leading-relaxed">
                                        This sample dashboard illustrates the intended companion experience, including goal reminders and progress review.
                                    </p>
                                </ScrollReveal>

                                <ScrollReveal direction="up" delay={0.2}>
                                    <div className="space-y-3 pt-2">
                                        <div className="flex items-center gap-3">
                                            <span className="w-5 h-5 rounded-full bg-[#2d5a3f] text-white flex items-center justify-center text-xs font-bold shrink-0">
                                                ✓
                                            </span>
                                            <span className="text-sm font-medium text-[#1c1917]">
                                                Local-first design goal
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="w-5 h-5 rounded-full bg-[#2d5a3f] text-white flex items-center justify-center text-xs font-bold shrink-0">
                                                ✓
                                            </span>
                                            <span className="text-sm font-medium text-[#1c1917]">
                                                Desktop concept
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="w-5 h-5 rounded-full bg-[#2d5a3f] text-white flex items-center justify-center text-xs font-bold shrink-0">
                                                ✓
                                            </span>
                                            <span className="text-sm font-medium text-[#1c1917]">
                                                Background companion concept
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="w-5 h-5 rounded-full bg-[#2d5a3f] text-white flex items-center justify-center text-xs font-bold shrink-0">
                                                ✓
                                            </span>
                                            <span className="text-sm font-medium text-[#1c1917]">
                                                Designed for deep work
                                            </span>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            </div>

                            {/* Right Floating Dashboard Window Component */}
                            <div className="lg:col-span-7">
                                <ScrollReveal direction="up" delay={0.2}>
                                    <AxiomDashboardWindow />
                                </ScrollReveal>
                            </div>

                        </div>
                    </div>
                </section>

                {/* ========================================================= */}
                {/* SECTION 6: MODES FOR DIFFERENT MOMENTS (FOCUS TIMER)      */}
                {/* ========================================================= */}
                <section className="max-w-[1340px] mx-auto px-6 md:px-12 py-16 sm:py-24">
                    <ScrollReveal direction="up" delay={0.05}>
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                            <div>
                                <span className="text-xs uppercase font-mono tracking-[0.2em] text-[#2d5a3f] font-semibold block mb-2">
                                    Modes for different moments
                                </span>
                                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1c1917] tracking-tight">
                                    Your goals, your way.
                                </h2>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="up" delay={0.15}>
                        <AxiomFocusTimer />
                    </ScrollReveal>
                </section>
                <ProductShowcase slug="axiomos" />
            </div>
        </main>
    );
}

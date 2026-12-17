import Image from 'next/image';
import Link from 'next/link';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SortMailHeroInteractive } from '@/components/sortmail/SortMailHeroInteractive';
import { productMetadata } from '@/lib/product-metadata';
import { ProductShowcase } from '@/components/ProductShowcase';

export const metadata = productMetadata('sortmail');

export default function SortMailPage() {
  return (
    <div className="w-full min-h-screen bg-[#faf9f6] text-neutral-900 font-sans selection:bg-blue-600 selection:text-white">
      <ProjectJsonLd slug="sortmail" />

      {/* ========================================================= */}
      {/* FULL HERO STAGE: DESKTOP VIEWPORT SIDE-BY-SIDE            */}
      {/* ========================================================= */}
      <section className="relative isolate w-full lg:h-[calc(100vh-4rem)] lg:max-h-[680px] flex items-center overflow-hidden border-b border-neutral-200/80 bg-[#faf9f6] py-6 lg:py-0">
        
        {/* Full-Bleed Atmospheric Background: Sunlit Desk & Wall */}
        <div className="absolute inset-0 -z-10 h-full w-full">
          <Image
            src="/images/sortmail-hero-desk.jpg"
            alt="Warm sunlit workspace desk with soft morning shadows"
            fill
            priority={true}
            className="object-cover object-[center_35%]"
            sizes="100vw"
          />
          {/* Directional scrim: smooth reading contrast on the left, clear natural daylight and desk on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/30 lg:from-white/90 lg:via-white/60 lg:to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#faf9f6] via-[#faf9f6]/60 to-transparent pointer-events-none" />
        </div>

        {/* Content Container */}
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-center">
            
            {/* Left Column: Typography, CTAs, Badges (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col items-start relative z-10 space-y-4">
              
              <ScrollReveal direction="up" delay={0.05}>
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-neutral-600 font-mono inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-neutral-300/70 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  ENGINEERING SHOWCASE · AI EMAIL INTELLIGENCE
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-bold tracking-tight text-neutral-950 leading-[1.08]">
                  From chaotic<br />
                  inbox to <span className="text-blue-600 font-bold">clear</span><br />
                  actions.
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.15}>
                <p className="text-neutral-700 text-xs sm:text-sm lg:text-base leading-relaxed max-w-md">
                  SortMail explores how a busy inbox can become a clear briefing: what matters, what needs a reply, and which commitments require follow-up. Try the illustrative inbox to see the intended workflow.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto pt-0.5">
                  <Link
                    href="#under-the-hood"
                    className="px-5 py-2.5 bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-xs font-mono uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                  >
                    <span>Under the Hood</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <a
                    href="#features"
                    className="px-5 py-2.5 bg-white/90 hover:bg-white text-neutral-800 border border-neutral-300/90 font-medium text-xs font-mono uppercase tracking-wider rounded-xl transition-all shadow-xs backdrop-blur-md flex items-center justify-center gap-2"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <span>Capabilities</span>
                  </a>
                </div>
              </ScrollReveal>

              {/* Engine & Privacy Badges */}
              <ScrollReveal direction="up" delay={0.25}>
                <div className="pt-3 border-t border-neutral-200/90 w-full flex flex-wrap items-center gap-3 text-xs text-neutral-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <span className="flex items-center justify-center w-4 h-4 rounded bg-blue-50 text-blue-600 font-bold text-[9px]">
                      M
                    </span>
                    <span>Gmail &amp; Outlook</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    <span>Action items</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                    <span>Review before sending</span>
                  </div>
                </div>
              </ScrollReveal>

            </div>

            {/* Right Column: Interactive SortMail Intelligence Widget (lg:col-span-7) */}
            <div className="lg:col-span-7 relative z-10 w-full">
              <ScrollReveal direction="up" delay={0.3}>
                <SortMailHeroInteractive />
              </ScrollReveal>
            </div>

          </div>
        </div>

      </section>
      <ProductShowcase slug="sortmail" />
    </div>
  );
}

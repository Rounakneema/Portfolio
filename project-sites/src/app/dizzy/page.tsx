import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { DizzyDiffPreview } from '@/components/dizzy/DizzyDiffPreview';
import { DizzyWaitlist } from '@/components/dizzy/DizzyWaitlist';
import { productMetadata } from '@/lib/product-metadata';
import { ProductShowcase } from '@/components/ProductShowcase';

export const metadata = productMetadata('dizzy');

export default function DizzyPage() {

  return (
    <div className="w-full min-h-screen bg-white text-neutral-900 font-sans selection:bg-[#f7d4e1] selection:text-neutral-900">
      <ProjectJsonLd slug="dizzy" />

      {/* ========================================================= */}
      {/* HERO SECTION                                              */}
      {/* ========================================================= */}
      <section className="border-b border-[#f4e1e9] bg-[linear-gradient(155deg,#fff2f5_0%,#fffafd_44%,#ffffff_76%)]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-12 sm:pt-16 lg:pt-20 pb-12 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9c214d] mb-5 font-mono">
              WAITLIST OPEN · IN DEVELOPMENT
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-[clamp(3.75rem,5vw,4.75rem)] font-bold tracking-tight text-neutral-900 leading-[1.04] mb-5">
              Change one thing.{' '}
              <span className="block text-[#a42050]">Keep the rest.</span>
            </h1>

            <p className="text-neutral-700 text-base sm:text-lg leading-relaxed max-w-md mb-7">
              Already have a dashboard design? Tell Dizzy what to change by voice or text, review the proposal, and keep the approved layout, components and styles intact. Dizzy is a standalone design editor in development.
            </p>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href="#waitlist"
                className="px-6 py-3.5 bg-[#a42050] hover:bg-[#881740] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a42050] text-white font-semibold text-sm rounded-xl transition-all shadow-sm active:scale-95 text-center flex-1 sm:flex-none"
              >
                Join the free waitlist
              </a>
              <a
                href="#edit-example"
                className="px-6 py-3.5 bg-white hover:bg-[#fff2f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a42050] text-neutral-900 border border-[#ead2dd] font-medium text-sm rounded-xl transition-all text-center flex-1 sm:flex-none"
              >
                See an example edit
              </a>
            </div>
            <p className="mt-3 text-sm text-neutral-600">Early access only. Free to join; no payment or design file needed.</p>
          </div>

          <DizzyDiffPreview />
        </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 md:px-10 py-12 border-b border-[#ead2dd]">
        <h2 className="text-3xl font-bold tracking-tight">From the first idea to the approved edit</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div><h3 className="font-semibold">Explore</h3><p className="mt-2 text-neutral-700">Generate directions, compare layouts and prototype flows with a design canvas such as Google Stitch.</p></div>
          <div className="rounded-xl border border-[#ead2dd] bg-[#fff2f5] p-5"><h3 className="font-semibold text-[#a42050]">Revise with Dizzy (pre-launch)</h3><p className="mt-2 text-neutral-700">Start from an existing dashboard. Specify one change and what must stay. Review the proposed delta and check that the result remains editable.</p></div>
          <div><h3 className="font-semibold">Hand off</h3><p className="mt-2 text-neutral-700">Use the approved design as the basis for implementation. Check the actual export format and editable structure before handoff.</p></div>
        </div>
        <a className="mt-6 inline-block font-semibold text-[#a42050] underline" href="https://dizzy.rounakneema.in/compare/google-stitch-vs-dizzy">Compare Google Stitch and Dizzy by workflow stage</a>
      </section>
      <ProductShowcase slug="dizzy" afterWorkflow={<DizzyWaitlist />} />
    </div>
  );
}

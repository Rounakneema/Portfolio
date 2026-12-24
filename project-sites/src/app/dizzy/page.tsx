import { headers } from 'next/headers';
import { dizzyRoutePrefix } from '@/lib/dizzy-seo';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { DizzyDiffPreview } from '@/components/dizzy/DizzyDiffPreview';
import { DizzyWaitlist } from '@/components/dizzy/DizzyWaitlist';
import { productMetadata } from '@/lib/product-metadata';
import { ProductShowcase } from '@/components/ProductShowcase';

export const metadata = productMetadata('dizzy');

export default async function DizzyPage() {
  const prefix = dizzyRoutePrefix((await headers()).get('host') ?? '');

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
              Design anything.{' '}
              <span className="block text-[#a42050]">Control everything.</span>
            </h1>

            <p className="text-neutral-700 text-base sm:text-lg leading-relaxed max-w-md mb-7">
              An all-in-one AI design workspace in development for interfaces, posters, presentations and brands. Create complete designs from an idea, then edit individual elements by voice, text or hand.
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
                See element-level editing
              </a>
            </div>
            <p className="mt-3 text-sm text-neutral-600">Early access only. Free to join; no payment or design file needed.</p>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#ead2dd] bg-white p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3 mb-4">
              <span className="text-sm font-semibold">One design workspace</span>
              <span className="text-xs text-neutral-500">Concept illustration</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-xl bg-[#f3effa] p-3 sm:p-4">
                <div className="rounded-lg bg-white shadow-sm p-3">
                  <div className="h-2 w-1/3 rounded bg-violet-800"/>
                  <div className="mt-3 h-3 w-3/4 rounded bg-neutral-800"/>
                  <div className="mt-2 h-8 rounded bg-violet-100"/>
                  <div className="mt-2 flex gap-1"><div className="h-6 flex-1 rounded bg-violet-200"/><div className="h-6 flex-1 rounded bg-violet-100"/></div>
                </div>
                <p className="mt-2 text-xs font-medium text-neutral-700">Interface</p>
              </div>
              <div className="rounded-xl bg-[#fae9df] p-3 sm:p-4">
                <div className="mx-auto w-3/4 bg-[#df4b30] p-3 shadow-sm text-white min-h-28">
                  <div className="text-[10px] font-medium">FORM &amp; FIELD</div>
                  <div className="mt-3 text-lg sm:text-2xl font-black leading-none ring-2 ring-white ring-offset-2 ring-offset-[#df4b30]">MAKE IT<br/>LOUD.</div>
                </div>
                <p className="mt-2 text-xs font-medium text-neutral-700">Poster</p>
              </div>
              <div className="rounded-xl bg-[#e6f0e9] p-3 sm:p-4">
                <div className="bg-[#21463b] text-white rounded-md p-3 shadow-sm">
                  <p className="text-sm sm:text-lg font-bold leading-tight">The next<br/>chapter.</p>
                  <div className="mt-2 h-1 w-1/2 bg-emerald-300"/>
                </div>
                <p className="mt-2 text-xs font-medium text-neutral-700">Presentation</p>
              </div>
              <div className="rounded-xl bg-[#f4e8ef] p-3 sm:p-4">
                <div className="bg-white rounded-md p-3 shadow-sm"><div className="text-xl sm:text-2xl font-black text-[#a42050]">Forma.</div><div className="mt-2 flex gap-1"><span className="h-5 w-5 rounded-full bg-[#a42050]"/><span className="h-5 w-5 rounded-full bg-[#e6a5c0]"/><span className="h-5 w-5 rounded-full bg-[#34313a]"/></div></div>
                <p className="mt-2 text-xs font-medium text-neutral-700">Brand identity</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-neutral-600">The selected headline illustrates the intended element-level editing model. Not a released editor screenshot.</p>
          </div>
        </div>
        </div>
      </section>

      <section id="design-types" className="mx-auto max-w-[1400px] px-6 md:px-10 py-14 md:py-20 scroll-mt-24">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">One canvas. Every kind of design.</h2>
        <p className="mt-3 max-w-3xl text-neutral-700">From the first concept to the final deliverable, the same element-level design intelligence across these planned workflows.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <a href={prefix + '/use-cases/ui-ux-design'} className="group rounded-2xl border border-[#ead2dd] overflow-hidden hover:border-[#a42050] focus-visible:outline-2 focus-visible:outline-[#a42050]">
            <div aria-hidden="true" className="h-40 p-5 bg-[#eeeaf9] flex gap-2"><div className="w-2/3 rounded-lg bg-white p-3 shadow-sm"><div className="h-2 w-1/2 rounded bg-violet-700"/><div className="mt-3 grid grid-cols-3 gap-1"><div className="h-7 rounded bg-violet-100"/><div className="h-7 rounded bg-violet-200"/><div className="h-7 rounded bg-violet-100"/></div><div className="mt-3 h-8 rounded bg-neutral-100"/></div><div className="w-1/3 rounded-xl bg-white p-2 shadow-sm"><div className="h-3 rounded bg-violet-200"/><div className="mt-2 h-10 rounded bg-violet-100"/><div className="mt-2 h-2 rounded bg-violet-700"/></div></div>
            <div className="p-5"><h3 className="font-semibold">UI/UX design</h3><p className="mt-2 text-sm text-neutral-700">Websites, apps, flows and reusable components.</p></div>
          </a>
          <a href={prefix + '/use-cases/graphic-design'} className="group rounded-2xl border border-[#ead2dd] overflow-hidden hover:border-[#a42050] focus-visible:outline-2 focus-visible:outline-[#a42050]">
            <div aria-hidden="true" className="h-40 p-5 bg-[#f9e8de] flex justify-center"><div className="h-full w-28 bg-[#f14929] text-white p-3 shadow-sm"><div className="text-xl font-black leading-none">MAKE<br/>IT<br/>LOUD.</div><div className="mt-2 h-2 w-12 bg-[#ffc8b8]"/></div></div>
            <div className="p-5"><h3 className="font-semibold">Graphic design</h3><p className="mt-2 text-sm text-neutral-700">Posters, campaigns, banners and social assets.</p></div>
          </a>
          <a href={prefix + '/use-cases/presentation-design'} className="group rounded-2xl border border-[#ead2dd] overflow-hidden hover:border-[#a42050] focus-visible:outline-2 focus-visible:outline-[#a42050]">
            <div aria-hidden="true" className="h-40 p-5 bg-[#e2eee8] flex flex-col justify-center gap-2"><div className="bg-[#183f33] rounded-md p-3 text-white text-sm font-bold">The next chapter<div className="mt-2 h-1 bg-emerald-300 w-1/3"/></div><div className="bg-white rounded-md p-2 flex gap-2 items-end"><div className="h-6 w-5 bg-emerald-200"/><div className="h-10 w-5 bg-emerald-500"/><div className="h-8 w-5 bg-emerald-300"/><div className="ml-2 h-2 w-12 bg-neutral-200"/></div></div>
            <div className="p-5"><h3 className="font-semibold">Presentation design</h3><p className="mt-2 text-sm text-neutral-700">Pitch decks, reports and editable slide compositions.</p></div>
          </a>
          <a href={prefix + '/use-cases/brand-design'} className="group rounded-2xl border border-[#ead2dd] overflow-hidden hover:border-[#a42050] focus-visible:outline-2 focus-visible:outline-[#a42050]">
            <div aria-hidden="true" className="h-40 p-5 bg-[#f3e6ed] flex flex-col justify-center gap-3"><div className="bg-white p-3 rounded-md text-2xl font-black tracking-tight text-[#a42050]">Forma.</div><div className="flex gap-2"><span className="h-7 w-7 rounded-full bg-[#a42050]"/><span className="h-7 w-7 rounded-full bg-[#e6a5c0]"/><span className="h-7 w-7 rounded-full bg-[#34313a]"/><span className="h-7 w-7 rounded-full bg-[#fffaf7]"/></div></div>
            <div className="p-5"><h3 className="font-semibold">Brand design</h3><p className="mt-2 text-sm text-neutral-700">Visual identities, templates, palettes and design systems.</p></div>
          </a>
        </div>
        <p className="mt-3 text-xs text-neutral-600">Illustrative design examples, not released editor screenshots.</p>
        <div className="mt-10 rounded-2xl p-6 md:p-8 bg-[#fff2f5] border border-[#ead2dd]">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Generate the whole design. Edit one element.</h2>
          <p className="mt-3 max-w-3xl text-neutral-700">Dizzy aims to generate a structured design, with separately editable text, shapes, images and layout. Select the object, name the change, and review the proposal without losing the rest of the design.</p>
          <a href={prefix + '/features/element-level-ai-design'} className="mt-4 inline-block font-semibold text-[#a42050] underline">Explore element-level AI design</a>
        </div>
      </section>
      <section aria-label="Element-level editing example" className="mx-auto max-w-[1400px] px-6 md:px-10 pb-12"><div className="grid gap-8 lg:grid-cols-12 items-center"><div className="lg:col-span-5"><h2 className="text-3xl md:text-4xl font-bold tracking-tight">Change one thing. Keep the rest.</h2><p className="mt-4 text-neutral-700 max-w-md">A dashboard chart is one example of the same precision editing goal for interfaces, posters, slides and brands.</p></div><DizzyDiffPreview /></div></section>
      <ProductShowcase slug="dizzy" afterWorkflow={<DizzyWaitlist />} />
    </div>
  );
}

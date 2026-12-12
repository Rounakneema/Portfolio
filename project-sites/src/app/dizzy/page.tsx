import type { Metadata } from 'next';
import { ArrowDown, ArrowRight, Check, Command, Layers3, Mic, ScanLine, Type } from 'lucide-react';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { DizzyWaitlist } from '@/components/dizzy/DizzyWaitlist';
import { DizzyEditPreview } from '@/components/dizzy/DizzyEditPreview';

const baseUrl = 'https://dizzy.rounakneema.in';
const title = 'Dizzy | Figma edits that keep what works';
const description = 'Dizzy is building a way to make small Figma edits by voice without redoing the rest of your design. Explore the concept and join the free waitlist.';
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: baseUrl },
  openGraph: { title, description, url: baseUrl, type: 'website', siteName: 'Dizzy' },
  twitter: { title, description, card: 'summary' },
};

const steps = [
  { label: 'Say what should change', detail: '“Shorten the headline to fit on mobile.” Say it the way you would in a design review.', icon: Mic },
  { label: 'Keep the project context', detail: 'The goal is to work with your fonts, colours, layout, and references instead of designing a fresh screen.', icon: Command },
  { label: 'Keep editing in Figma', detail: 'Review what changed and carry on in the same design, without rebuilding what already worked.', icon: Layers3 },
];

const faqs = [
  { q: 'Can I use Dizzy today?', a: 'Not yet. Dizzy is in development. The example on this page illustrates how a targeted edit should work; it is not a recording of a working Figma integration.' },
  { q: 'Does it create a new design or edit an existing one?', a: 'The first workflow is about small changes to an existing Figma design. The goal is an editable result that preserves the parts you did not ask to change.' },
  { q: 'What do I need to join?', a: 'An email address and permission to send you early-access updates. The waitlist is free and open to everyone. No Figma file, payment, or referral is required.' },
  { q: 'Who is this for?', a: 'Anyone who works in Figma and spends time turning feedback into small revisions: designers, product teams, founders, and design engineers.' },
];

export default function DizzyPage() {
  return (
    <main className="relative isolate bg-[#f8f9f4] text-[#182420] selection:bg-[#d9f68c] selection:text-[#182420]">
      <ProjectJsonLd slug="dizzy" />
      <section aria-labelledby="dizzy-title" className="relative overflow-hidden border-b border-[#e0e5dc]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_3%,#e4efdd,transparent_55%)]" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[.96fr_1.04fr] lg:gap-12 lg:pb-24 lg:pt-24">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#cbd9c8] bg-white/65 px-3 py-1.5 text-xs font-semibold text-[#385345]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#56825d]" /> Voice-to-Figma · In development
            </p>
            <h1 id="dizzy-title" className="mt-6 max-w-[680px] text-[clamp(2.65rem,6.15vw,5.5rem)] font-semibold leading-[.99] tracking-[-.075em]">
              One small edit.<br /><span className="text-[#466952]">Not a redesign.</span>
            </h1>
            <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-[#42564b] sm:text-lg">
              Ask AI to shorten a headline and it can change the font, move the layout, and lose what made the design yours. Dizzy is building a way to say what to change and keep editing the result in Figma.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#waitlist" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#192b23] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2c4939] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#355e4b]">Join the free waitlist <ArrowRight aria-hidden="true" size={17} /></a>
              <a href="#edit-preview" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#bdcfc2] bg-white/70 px-5 py-3 text-sm font-semibold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#355e4b]">See an example <ArrowDown aria-hidden="true" size={16} /></a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#526359]">Free early-access list. No credit card or Figma file needed.</p>
          </div>
          <DizzyEditPreview />
        </div>
      </section>

      <section id="workflow" aria-labelledby="dizzy-how-title" className="scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-[1170px]">
          <p className="text-xs font-semibold uppercase tracking-[.19em] text-[#496854]">How it’s meant to work</p>
          <h2 id="dizzy-how-title" className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-.045em] sm:text-5xl">From a review note to a focused edit.</h2>
          <ol className="mt-8 grid gap-3 sm:grid-cols-3">
            {steps.map(({ label, detail, icon: Icon }, i) => (
              <li key={label} className="rounded-3xl border border-[#dce4da] bg-white p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="rounded-xl bg-[#eaf1e5] p-2.5 text-[#365a43]"><Icon size={19} aria-hidden="true" /></span>
                  <span className="text-xs font-semibold text-[#527060]">0{i + 1}</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight">{label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#46594d]">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="features" aria-labelledby="dizzy-context-title" className="scroll-mt-24 px-5 pb-14 sm:px-8 lg:pb-20">
        <div className="mx-auto grid max-w-[1170px] gap-8 rounded-[1.75rem] bg-[#21352b] p-6 text-[#f6f8f2] sm:p-9 lg:grid-cols-2 lg:gap-16 lg:p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.19em] text-[#cbe4a6]">The part worth keeping</p>
            <h2 id="dizzy-context-title" className="mt-3 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Your brand isn’t a prompt you should have to repeat.</h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#d8e6dc] sm:text-base">A revision should build on decisions you’ve already made. That’s the standard we’re designing for, not a claim that the product already does it.</p>
          </div>
          <ul className="grid content-center gap-3">
            {([[Type, 'The typography, colours, and voice that make it yours'], [ScanLine, 'The references and direction you already agreed on'], [Check, 'The layout and components that are already working']] as const).map(([Icon, label]) => (
              <li key={label} className="flex items-center gap-3 rounded-2xl border border-[#4a5e52] bg-[#2a4034] p-3.5 text-sm font-medium"><Icon aria-hidden="true" size={18} className="shrink-0 text-[#d9f68c]" />{label}</li>
            ))}
          </ul>
        </div>
      </section>

      <div id="built-for"><DizzyWaitlist /></div>

      <section id="faq" aria-labelledby="dizzy-faq-title" className="scroll-mt-24 border-t border-[#e0e5dc] px-5 py-14 sm:px-8">
        <div className="mx-auto grid max-w-[1170px] gap-6 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.19em] text-[#496854]">Before you join</p>
            <h2 id="dizzy-faq-title" className="mt-3 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">A few common questions.</h2>
            <a href="https://dizzy.rounakneema.in/docs" className="mt-4 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-[#315540] underline underline-offset-4">Read the technical notes <ArrowRight aria-hidden="true" size={14} /></a>
          </div>
          <div className="divide-y divide-[#e0e5dc] overflow-hidden rounded-3xl border border-[#e0e5dc] bg-white">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group p-4 sm:p-5">
                <summary className="flex min-h-7 cursor-pointer list-none items-center justify-between gap-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#355e4b] [&::-webkit-details-marker]:hidden">
                  {q}<span aria-hidden="true" className="text-xl leading-none text-[#466952] group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#46594d]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

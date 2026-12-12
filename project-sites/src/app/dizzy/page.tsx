import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { SearchableFaq } from '@/components/shared/SearchableFaq';
import { projectFaqs } from '@/lib/projectFaqs';
import { DizzyWaitlist } from '@/components/dizzy/DizzyWaitlist';

const baseUrl = 'https://dizzy.rounakneema.in';
const headline = 'Move Billing into Settings. Keep the buttons. Don’t touch the sidebar.';
const description = 'Dizzy is a voice-to-Figma concept in development. See the planned edit-and-preserve test, and join the free early-access waitlist.';
const imagePath = '/images/dizzy-edit-test.jpg';
const imageAlt = 'Illustrative before and after: Billing moves from Overview into Settings while the sidebar and existing buttons stay in place.';

export const metadata: Metadata = {
  title: 'Dizzy: Voice edits for Figma | Free early-access waitlist',
  description,
  alternates: { canonical: baseUrl },
  openGraph: {
    type: 'website',
    url: baseUrl,
    siteName: 'Dizzy',
    title: headline,
    description,
    images: [{ url: baseUrl + imagePath, width: 1200, height: 630, alt: imageAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: headline,
    description,
    images: [{ url: baseUrl + imagePath, alt: imageAlt }],
  },
};

const checks = [
  { title: 'Billing moves into Settings.', description: 'Check the resulting frame and layer tree to confirm it moved to the requested place.' },
  { title: 'The existing buttons stay.', description: 'Where the output is an editable Figma file, check that button instances still reference the same components.' },
  { title: 'The sidebar stays unchanged.', description: 'Compare the sidebar’s content, structure, spacing, and styles before and after.' },
];

export default function DizzyPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <ProjectJsonLd slug="dizzy" />
      <section aria-labelledby="dizzy-title" className="mx-auto max-w-[1400px] px-6 pt-14 pb-12 md:px-10 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-5 text-xs font-semibold tracking-widest uppercase text-blue-800">Pre-launch · Voice edits for Figma</p>
            <h1 id="dizzy-title" className="mb-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem]">
              Move Billing into Settings. Keep the buttons. <span className="text-blue-800">Don’t touch the sidebar.</span>
            </h1>
            <p className="mb-7 max-w-md text-base leading-relaxed text-slate-700 sm:text-lg">
              A good edit changes what you ask and leaves the rest alone. Dizzy is in development. This is the first voice-to-Figma edit we want to test.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#waitlist" className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800">Join the free waitlist</a>
              <a href="#workflow" className="rounded-xl border border-slate-400 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50">See the proposed test</a>
            </div>
          </div>
          <figure className="lg:col-span-7">
            <Image src={imagePath} width={1200} height={630} alt={imageAlt} priority
              sizes="(max-width: 1023px) 100vw, 58vw" className="h-auto w-full rounded-2xl border border-slate-200" />
            <figcaption className="mt-3 text-xs text-slate-700">Illustration of the expected result. Not a live demo.</figcaption>
          </figure>
        </div>
      </section>

      <DizzyWaitlist />

      <section id="workflow" aria-labelledby="dizzy-test-title" className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-14 md:py-18">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <p className="mb-3 text-xs font-semibold tracking-widest uppercase text-blue-800">Test 01 · A bounded edit</p>
          <h2 id="dizzy-test-title" className="text-3xl font-bold tracking-tight sm:text-4xl">What counts as a pass?</h2>
          <p className="mt-3 max-w-2xl text-slate-700">Start with one sample Figma dashboard, one shared button component, and a sidebar. Evaluate the file after the edit, not just a screenshot.</p>
          <ul className="mt-7 grid gap-3 md:grid-cols-3">
            {checks.map(({ title, description: detail }) => (
              <li key={title} className="rounded-xl border border-slate-300 bg-white p-5">
                <h3 className="font-semibold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-slate-700"><strong className="text-slate-950">Fail:</strong> Billing moves, but the output flattens the file, replaces the shared buttons, or changes the sidebar. A plausible screenshot doesn’t make that a pass.</p>
        </div>
      </section>

      <section id="features" aria-labelledby="dizzy-followup-title" className="scroll-mt-20 py-14 md:py-18">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <p className="mb-3 text-xs font-semibold tracking-widest uppercase text-blue-800">Test 02 · The next sentence</p>
          <h2 id="dizzy-followup-title" className="text-3xl font-bold tracking-tight sm:text-4xl">“Now add a badge to it.”</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">That follow-up could refer to Billing, Settings, or something else you just selected. We want to test whether Dizzy can identify the intended target from the edit context or ask a short question when it’s ambiguous.</p>
          <p className="mt-4 max-w-2xl text-sm text-slate-700"><strong className="text-slate-950">Pass:</strong> Only the intended target gets the badge, or Dizzy asks without making a change. <strong className="text-slate-950">Fail:</strong> It silently edits the wrong layer. This is a planned test, not a feature claim.</p>
        </div>
      </section>

      <section id="built-for" aria-labelledby="dizzy-example-title" className="scroll-mt-20 border-y border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <h2 id="dizzy-example-title" className="text-2xl font-bold tracking-tight">Have an edit that needs boundaries?</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">If you work in Figma, think of one change you’ve had to explain twice: what should move, and what should stay exactly as it is? A made-up example is enough. We don’t need client files.</p>
          <a href="#waitlist" className="mt-4 inline-block text-sm font-semibold text-blue-800 underline underline-offset-4">Join the free waitlist</a>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="mb-10 rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-2xl font-bold tracking-tight">Explore the proposed architecture</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-700">See the proposed document model, local bridge, and example edit messages. The diagrams show intended behavior, not measured results.</p>
            <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold text-blue-800">
              <a href="/architecture" className="underline underline-offset-4">Architecture spec</a>
              <a href="/docs" className="underline underline-offset-4">System docs</a>
            </div>
          </div>
          <SearchableFaq items={projectFaqs.dizzy} theme="light" accentColor="text-blue-600"
            title="Frequently asked questions" eyebrow="EARLY ACCESS" projectName="Dizzy" />
        </div>
      </section>
    </main>
  );
}

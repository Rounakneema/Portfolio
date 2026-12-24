import { guidesFor, guideUrl } from '../../../shared/product-guides';
import type { ReactNode } from 'react';
import { productCopy, productOrigin, engineeringPaths, type ProductSlug } from '@/lib/product-copy';
import { projectFaqs } from '@/lib/projectFaqs';
import { SearchableFaq } from '@/components/shared/SearchableFaq';
import { ProjectEmailIntake } from '@/components/ProjectEmailIntake';

const color: Record<ProductSlug,string> = {
  revealr: 'text-lime-300', osa: 'text-amber-300', metromind: 'text-teal-800', sortmail: 'text-blue-700',
  pipelineforge: 'text-orange-700', devcontext: 'text-blue-700', axiomos: 'text-green-800', dizzy: 'text-neutral-700',
};
export function ProductShowcase({ slug, afterWorkflow }: { slug: ProductSlug; afterWorkflow?: ReactNode }) {
  const p = productCopy[slug];
  const dark = slug === 'revealr' || slug === 'osa';
  const heading = dark ? 'text-white' : 'text-neutral-950';
  const body = dark ? 'text-zinc-300' : 'text-neutral-700';
  const border = dark ? 'border-white/15' : 'border-black/15';
  const card = dark ? 'bg-white/[0.035]' : 'bg-white/70';
  const accent = color[slug];
  const origin = productOrigin(slug);
  const featureId = ['metromind','osa'].includes(slug) ? 'capabilities' : 'features';
  const flowId = slug === 'dizzy' ? 'workflow' : 'how-it-works';
  const audienceId = slug === 'metromind' ? 'teams' : 'built-for';
  return (
    <div className={`relative ${body}`}>
      {slug !== 'dizzy' && <section className={`border-t ${border} py-16 md:py-24`}>
        <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-8 md:gap-16">
          <div>
            <h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${heading}`}>What is {p.name}?</h2>
            <p className="mt-5 text-base leading-relaxed">{p.intro}</p>
          </div>
          <div>
            <h2 className={`text-xl font-semibold ${heading}`}>The problem it solves</h2>
            <p className="mt-3 text-base leading-relaxed">{p.problem}</p>
          </div>
        </div>
      </section>}
      <section id={featureId} className={`border-t ${border} py-16 md:py-24 scroll-mt-24`}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${heading}`}>{slug === 'dizzy' ? 'Create freely. Refine precisely.' : <>What you can do with {p.name}</>}</h2>
          {slug === 'dizzy' && <p className="mt-4 max-w-3xl text-base leading-relaxed">{p.problem}</p>}
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {p.features.map(([name, detail]) => <article key={name} className={`rounded-2xl border ${border} ${card} p-6`}><h3 className={`text-lg font-semibold ${heading}`}>{name}</h3><p className="mt-3 text-sm leading-relaxed">{detail}</p></article>)}
          </div>
        </div>
      </section>
      <section id={flowId} className={`border-t ${border} py-16 md:py-24 scroll-mt-24`}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${heading}`}>How you would use it</h2>
          <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {p.steps.map(([name, detail], i) => <li key={name} className={`border-t ${border} pt-5`}><span className={`text-sm font-bold ${accent}`}>Step {i + 1}</span><h3 className={`mt-3 text-lg font-semibold ${heading}`}>{name}</h3><p className="mt-2 text-sm leading-relaxed">{detail}</p></li>)}
          </ol>
        </div>
      </section>
      {afterWorkflow}
      <section id="intelligence" className={`border-t ${border} py-16 md:py-24 scroll-mt-24`}>
        <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-8 md:gap-16 items-start">
          <div><h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${heading}`}>What you get</h2><ul className="mt-6 space-y-3">{p.outcomes.map(item => <li key={item} className="flex gap-3 text-base"><span aria-hidden="true" className={accent}>✓</span>{item}</li>)}</ul></div>
          <div id="project-status" className={`rounded-2xl border ${border} ${card} p-6 scroll-mt-24`}><h3 className={`text-lg font-semibold ${heading}`}>Project status</h3><p className="mt-3 text-sm leading-relaxed">{p.status}</p><p className="mt-4 text-sm">Built by <a className="underline underline-offset-4" href="https://rounakneema.in">Rounak Neema</a>.</p></div>
        </div>
      </section>
      <section id={audienceId} className={`border-t ${border} py-16 md:py-24 scroll-mt-24`}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${heading}`}>Who it is for</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">{p.audiences.map(([name, detail]) => <article key={name} className={`border-t ${border} pt-5`}><h3 className={`text-lg font-semibold ${heading}`}>{name}</h3><p className="mt-3 text-sm leading-relaxed">{detail}</p></article>)}</div>
        </div>
      </section>
      {slug === 'dizzy' && <section id="guides" className="border-t border-[#ead2dd] py-14 md:py-20 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-950">Guides for AI design, from idea to delivery</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guidesFor('dizzy').filter(guide => ['edit-existing-design-with-ai', 'ai-ui-design-tools-comparison', 'ai-poster-and-graphic-design', 'ai-presentation-design', 'ai-brand-design-workflow', 'voice-and-text-ui-design'].includes(guide.slug)).map(guide => (
              <a key={guide.slug} href={guideUrl(guide)} className="rounded-xl border border-[#ead2dd] p-5 hover:bg-[#fff2f5] focus-visible:outline-2 focus-visible:outline-[#a42050]">
                <h3 className="font-semibold text-neutral-900">{guide.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">{guide.excerpt}</p>
              </a>
            ))}
          </div>
          <nav aria-label="Dizzy topics" className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-[#a42050] underline underline-offset-4">
            <a href={origin + '/features'}>Explore planned features</a>
            <a href={origin + '/compare'}>Compare AI design tools</a>
            <a href={origin + '/use-cases'}>Explore team workflows</a>
            <a href={origin + '/blog'}>All Dizzy guides</a>
          </nav>
        </div>
      </section>}
      <section id="under-the-hood" className={`border-t ${border} py-16 md:py-20 scroll-mt-24`}>
        <div className={`max-w-6xl mx-auto px-6 md:px-10`}>
          <div className={`rounded-2xl border ${border} ${card} p-6 md:p-10`}>
            <h2 className={`text-3xl font-bold tracking-tight ${heading}`}>Under the Hood</h2>
            <p className="mt-3 max-w-3xl text-base">Curious how it works behind the scenes? Engineers, recruiters and technical founders can explore the design, implementation notes and available evidence separately from this product walkthrough.</p>
            {slug === 'dizzy' && <p className="mt-3 text-sm">Some engineering notes describe the earlier Figma-focused exploration, not the full standalone editor roadmap.</p>}
            <nav aria-label="Engineering references" className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {engineeringPaths[slug].map(([label,path]) => <a key={path} href={origin + '/' + path} className={`font-semibold text-sm underline underline-offset-4 ${accent}`}>{label} →</a>)}
              {p.source && <a href={p.source} className={`font-semibold text-sm underline underline-offset-4 ${accent}`}>Source code →</a>}
              {slug === 'pipelineforge' && <a href="https://github.com/Rounakneema/PipelineForge/actions/runs/29700813404" className={`font-semibold text-sm underline underline-offset-4 ${accent}`}>Archived CI run →</a>}
            </nav>
          </div>
          <div className="mt-16 max-w-5xl mx-auto"><SearchableFaq items={projectFaqs[slug]} projectName={p.name} /></div>
          {slug !== 'dizzy' && <div className="mt-16 max-w-5xl mx-auto"><ProjectEmailIntake slug={slug} projectName={p.name} isLight={!dark} /></div>}
        </div>
      </section>
    </div>
  );
}

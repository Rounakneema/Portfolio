import { Activity, Network, Radar } from 'lucide-react';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { NetworkTopology } from '@/components/revealr/NetworkTopology';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/shared/ScrollReveal';
import { productMetadata } from '@/lib/product-metadata';
import { ProductShowcase } from '@/components/ProductShowcase';

export const metadata = productMetadata('revealr');

export default function RevealrHome() {
  return (
    <div className="relative isolate overflow-hidden bg-[#080b0a]">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden">
        <div className="absolute left-1/2 top-[-330px] h-[730px] w-[730px] -translate-x-1/2 rounded-full border border-lime-300/10 bg-lime-400/[0.035] shadow-[0_0_150px_45px_rgba(132,204,22,0.08)]" />
        <div className="absolute left-1/2 top-[-125px] h-[410px] w-[410px] -translate-x-1/2 rounded-full border border-lime-300/10" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(163,230,53,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(163,230,53,0.025)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />
      </div>

      <ScrollReveal direction="up" delay={0.1}>
        <section className="mx-auto max-w-7xl px-6 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24">
          <ProjectJsonLd slug="revealr" />
          
          {/* Visible Customer & Recruiter Hero */}
          <div className="text-center max-w-4xl mx-auto mb-14">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-lime-400 font-bold border border-lime-400/20 bg-lime-400/10 px-3 py-1 rounded-full inline-block mb-4">
              Authorized Network Inventory &amp; Security Scanning
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-tight mb-6">
              Network security scanning.<br />
              <span className="text-lime-400">See what changed.</span>
            </h1>
            <p className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Revealr helps you discover exposed services on authorized networks, compare scan history and investigate potential security issues. The dashboard below shows an example inventory, not a live scan.
            </p>
          </div>

          <div className="relative mx-auto max-w-6xl p-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl shadow-xl transition-all duration-300">
            <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-b from-lime-300/20 via-transparent to-transparent blur-sm" />
            <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#090c0b]">
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-red-400/80" /><span className="h-2 w-2 rounded-full bg-amber-300/80" /><span className="h-2 w-2 rounded-full bg-lime-300/80" /><span className="ml-2 hidden text-[10px] text-zinc-600 sm:inline">revealr / scan session</span></div>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-lime-300"><Activity className="h-3 w-3" /> Illustrative scan</div>
              </div>
              <div className="grid lg:grid-cols-[1.26fr_0.74fr]">
                <div className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500">Current target</p><div className="mt-1 flex items-center gap-2 text-lg font-bold text-white"><Network className="h-4 w-4 text-lime-300" /> 10.10.11.0/24</div></div><span className="rounded-md border border-lime-300/15 bg-lime-300/[0.08] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-lime-300">Approved scope</span></div>
                  
                  <StaggerContainer className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
                    {[['63,981', 'probes sent'], ['41', 'services found'], ['02', 'new since baseline']].map(([value, label]) => (
                      <StaggerItem key={label}>
                        <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-lg shadow-xl p-3 sm:p-4 hover:-translate-y-1 transition-all duration-300">
                          <p className="text-lg font-black tracking-tight text-white sm:text-xl">{value}</p>
                          <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-zinc-500 sm:text-[10px]">{label}</p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>

                  <div className="mt-5 overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md rounded-lg shadow-xl">
                    <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3"><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500">Open services</span><span className="text-[10px] text-zinc-600">sample observations</span></div>
                    <StaggerContainer className="divide-y divide-white/[0.06]">
                      {[['22', 'ssh', 'OpenSSH 8.9', 'Baseline'], ['80', 'http', 'nginx 1.22.1', 'Baseline'], ['8080', 'http-alt', 'Node.js Express', 'New']].map(([port, service, detail, state]) => (
                        <StaggerItem key={port}>
                          <div className="grid grid-cols-[40px_1fr_auto] items-center gap-3 px-4 py-3 text-xs hover:-translate-y-1 transition-all duration-300">
                            <span className="font-bold text-lime-300">{port}</span><span><b className="font-medium text-zinc-200">{service}</b><span className="hidden text-zinc-600 sm:inline"> · {detail}</span></span><span className={state === 'New' ? 'rounded bg-amber-300/10 px-1.5 py-1 text-[9px] font-bold uppercase text-amber-200' : 'text-[10px] text-zinc-600'}>{state}</span>
                          </div>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </div>
                </div>
                <div className="border-t border-white/[0.07] bg-gradient-to-b from-lime-300/[0.035] to-transparent p-5 lg:border-l lg:border-t-0 sm:p-7">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500"><Radar className="h-3.5 w-3.5 text-lime-300" /> Signal map</div>
                  <div className="relative mx-auto mt-7 aspect-square max-w-[270px] flex items-center justify-center bg-white/5 border border-white/10 backdrop-blur-md rounded-xl shadow-xl overflow-hidden p-3 hover:-translate-y-1 transition-all duration-300">
                      <NetworkTopology />
                  </div>
                  <StaggerContainer className="mt-7 space-y-3">
                    {[['Scan engine', 'Running', 'text-lime-300'], ['State store', 'Synced', 'text-sky-300'], ['Diff detector', '1 alert', 'text-amber-200']].map(([label, value, color]) => (
                      <StaggerItem key={label}>
                        <div className="flex items-center justify-between text-xs hover:-translate-y-1 transition-all duration-300"><span className="text-zinc-500">{label}</span><span className={`flex items-center gap-1.5 font-medium ${color}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{value}</span></div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
      <ProductShowcase slug="revealr" />
    </div>
  );
}

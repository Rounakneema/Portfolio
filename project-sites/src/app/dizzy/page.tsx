import React from 'react';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { dizzyMetadata, dizzyRoutePrefix } from '@/lib/dizzy-seo';
import { projects } from '@/lib/projects';
import { notFound } from 'next/navigation';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/shared/ScrollReveal';
import { ContextFeatureExplorer } from '@/components/dizzy/ContextFeatureExplorer';
import { SearchableFaq } from '@/components/shared/SearchableFaq';
import { projectFaqs } from '@/lib/projectFaqs';
import { DizzyWaitlist } from '@/components/dizzy/DizzyWaitlist';


const dizzyTitle = 'Dizzy | Voice & Text Editing for Figma';
const dizzyDescription = 'Dizzy is an editor in development for existing Figma designs. Speak or type a revision, review the change, and keep working in the same file.';

export const metadata: Metadata = {
  ...dizzyMetadata('/', dizzyTitle, dizzyDescription),
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
};

export default async function DizzyPage() {
  const project = projects.find((p) => p.slug === 'dizzy');
  if (!project) return notFound();
  const prefix = dizzyRoutePrefix((await headers()).get('host') ?? '');

  return (
    <div className="w-full min-h-screen bg-white text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      <ProjectJsonLd slug="dizzy" />

      {/* ========================================================= */}
      {/* HERO SECTION                                              */}
      {/* ========================================================= */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-10 pt-14 lg:pt-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-500 mb-6 font-mono">
              PRE-LAUNCH · VOICE &amp; TEXT FOR FIGMA
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-bold tracking-tight text-neutral-900 leading-[1.04] mb-8">
              Design<br />
              by voice<br />
              <span className="text-neutral-400 font-bold">or by text.</span>
            </h1>

            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-md mb-10">
              Ask AI to shorten a headline and it can come back with a different font, layout, and look. We’re building Dizzy so you can say or type what to change, keep the design choices that already work, and continue editing in Figma.
            </p>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href="#waitlist"
                className="px-6 py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-sm rounded-xl transition-all shadow-sm active:scale-95 text-center flex-1 sm:flex-none"
              >
                Join the free waitlist
              </a>
              <a
                href="#workflow"
                className="px-6 py-3.5 bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 font-medium text-sm rounded-xl transition-all text-center flex-1 sm:flex-none"
              >
                See the planned workflow
              </a>
            </div>
          </div>

          {/* Right Column: Hero Canvas Mockup */}
          <div className="lg:col-span-7">
            <p className="mb-2 text-xs font-semibold text-neutral-700">Concept preview · not a live editor</p>
            <div className="rounded-2xl border border-neutral-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.06)] bg-white overflow-hidden text-neutral-900 text-xs select-none">
              
              {/* App Top Bar */}
              <div className="h-11 border-b border-neutral-200/80 px-3 bg-white flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-neutral-900 text-white flex items-center justify-center font-bold text-[11px]">
                    D
                  </div>
                  <div className="flex items-center gap-1 px-2.5 py-1 bg-neutral-50 border border-neutral-200 rounded text-[11px] font-medium text-neutral-700">
                    <span>Acme Dashboard</span>
                    <span className="text-[9px] text-neutral-400">▼</span>
                  </div>
                  <div className="hidden sm:flex items-center space-x-1.5 text-neutral-400 pl-2">
                    <button className="p-1 hover:text-neutral-700 rounded hover:bg-neutral-100" title="Undo">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a5 5 0 015 5v2m-15-7l4-4m-4 4l4 4" /></svg>
                    </button>
                    <button className="p-1 hover:text-neutral-700 rounded hover:bg-neutral-100" title="Frame">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                    <button className="p-1 hover:text-neutral-700 rounded hover:bg-neutral-100" title="Select">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-neutral-100 text-neutral-600 flex items-center justify-center text-[10px] font-bold">
                    ℹ
                  </span>
                  <span className="px-3 py-1 bg-neutral-900 text-white rounded text-[11px] font-medium">Share</span>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-neutral-700">
                    <span>100%</span>
                    <span className="text-[9px] text-neutral-400">▼</span>
                  </div>
                </div>
              </div>

              {/* Editor 3-Pane Body */}
              <div className="flex min-h-[380px] bg-neutral-50/30">
                
                {/* Left Mini Sidebar */}
                <div className="w-44 bg-neutral-50/70 border-r border-neutral-200/80 p-3 hidden sm:flex flex-col justify-between shrink-0">
                  <div className="space-y-4">
                    {/* Search */}
                    <div className="relative">
                      <svg className="w-3 h-3 text-neutral-400 absolute left-2 top-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input
                        type="text"
                        readOnly
                        placeholder="Search"
                        className="w-full bg-white border border-neutral-200 rounded pl-6 pr-2 py-1 text-[10px] text-neutral-600 placeholder-neutral-400"
                      />
                    </div>

                    {/* Nav Items */}
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 px-2 py-1 rounded-md bg-blue-50 text-blue-600 font-semibold text-[11px]">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
                        <span>Canvas</span>
                      </div>
                      <div className="flex items-center gap-2 px-2 py-1 text-neutral-600 hover:text-neutral-900 text-[11px]">
                        <svg className="w-3.5 h-3.5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                        <span>Layers</span>
                      </div>
                      <div className="flex items-center gap-2 px-2 py-1 text-neutral-600 hover:text-neutral-900 text-[11px]">
                        <svg className="w-3.5 h-3.5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                        <span>Components</span>
                      </div>
                      <div className="flex items-center gap-2 px-2 py-1 text-neutral-600 hover:text-neutral-900 text-[11px]">
                        <svg className="w-3.5 h-3.5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
                        <span>Design System</span>
                      </div>
                      <div className="flex items-center gap-2 px-2 py-1 text-neutral-600 hover:text-neutral-900 text-[11px]">
                        <svg className="w-3.5 h-3.5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <span>Assets</span>
                      </div>
                    </div>

                    {/* Projects Subsection */}
                    <div className="pt-2">
                      <div className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider px-2 mb-1.5">
                        Projects
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium text-neutral-900 bg-neutral-200/50 rounded">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                          <span>Acme Dashboard</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 text-[11px] text-neutral-500 hover:text-neutral-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-neutral-300"></span>
                          <span>Mobile App</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 text-[11px] text-neutral-500 hover:text-neutral-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-neutral-300"></span>
                          <span>Marketing Site</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 text-[10px] text-neutral-400 hover:text-neutral-700 mt-1 cursor-pointer">
                          <span>+ New Project</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center Canvas Workspace */}
                <div className="flex-1 bg-white p-4 sm:p-5 flex flex-col gap-4 overflow-hidden">
                  
                  {/* Canvas Header / Breadcrumb */}
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-sm text-neutral-900">Acme</span>
                      <div className="flex items-center gap-3 text-[11px]">
                        <span className="font-semibold text-neutral-900 border-b-2 border-neutral-900 pb-0.5">Dashboard</span>
                        <span className="text-neutral-400 hover:text-neutral-600 cursor-pointer">Analytics</span>
                        <span className="text-neutral-400 hover:text-neutral-600 cursor-pointer">Customers</span>
                        <span className="text-neutral-400 hover:text-neutral-600 cursor-pointer">Settings</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-4 bg-neutral-100 rounded hidden sm:block"></div>
                      <div className="w-5 h-5 rounded-full bg-neutral-900 text-white text-[9px] font-bold flex items-center justify-center">RN</div>
                    </div>
                  </div>

                  {/* Canvas Greeting */}
                  <div>
                    <p className="text-base sm:text-lg font-bold text-neutral-900 tracking-tight leading-snug">
                      Good morning,<br />
                      Here&apos;s what&apos;s happening.
                    </p>
                  </div>

                  {/* 3 Metrics Cards */}
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    <div className="border border-neutral-100 rounded-xl p-2.5 bg-neutral-50/40">
                      <div className="text-[10px] text-neutral-500">Total Users</div>
                      <div className="text-sm sm:text-base font-bold text-neutral-900 mt-0.5">24,532</div>
                      <div className="text-[10px] font-semibold text-emerald-600 mt-0.5">↑ 12%</div>
                    </div>
                    <div className="border border-neutral-100 rounded-xl p-2.5 bg-neutral-50/40">
                      <div className="text-[10px] text-neutral-500">Revenue</div>
                      <div className="text-sm sm:text-base font-bold text-neutral-900 mt-0.5">₹8,42,000</div>
                      <div className="text-[10px] font-semibold text-emerald-600 mt-0.5">↑ 8%</div>
                    </div>
                    <div className="border border-neutral-100 rounded-xl p-2.5 bg-neutral-50/40">
                      <div className="text-[10px] text-neutral-500">Conversion Rate</div>
                      <div className="text-sm sm:text-base font-bold text-neutral-900 mt-0.5">3.2%</div>
                      <div className="text-[10px] font-semibold text-emerald-600 mt-0.5">↑ 4%</div>
                    </div>
                  </div>

                  {/* Lower Row: Bar Chart & Top Channels */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
                    
                    {/* User Growth Bar Chart */}
                    <div className="sm:col-span-7 border border-neutral-100 rounded-xl p-3 bg-neutral-50/40">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-semibold text-neutral-800">User Growth</span>
                        <span className="text-[9px] text-neutral-400">Monthly</span>
                      </div>
                      <div className="flex items-end gap-2 h-20 pt-2 px-1">
                        <div className="flex flex-col items-center flex-1 gap-1 h-full justify-end">
                          <div className="w-full bg-indigo-200/80 rounded-t" style={{ height: '30%' }}></div>
                          <span className="text-[8px] text-neutral-400">Jan</span>
                        </div>
                        <div className="flex flex-col items-center flex-1 gap-1 h-full justify-end">
                          <div className="w-full bg-indigo-300/80 rounded-t" style={{ height: '48%' }}></div>
                          <span className="text-[8px] text-neutral-400">Feb</span>
                        </div>
                        <div className="flex flex-col items-center flex-1 gap-1 h-full justify-end">
                          <div className="w-full bg-indigo-300/80 rounded-t" style={{ height: '42%' }}></div>
                          <span className="text-[8px] text-neutral-400">Mar</span>
                        </div>
                        <div className="flex flex-col items-center flex-1 gap-1 h-full justify-end">
                          <div className="w-full bg-indigo-400/80 rounded-t" style={{ height: '64%' }}></div>
                          <span className="text-[8px] text-neutral-400">Apr</span>
                        </div>
                        <div className="flex flex-col items-center flex-1 gap-1 h-full justify-end">
                          <div className="w-full bg-indigo-400/80 rounded-t" style={{ height: '76%' }}></div>
                          <span className="text-[8px] text-neutral-400">May</span>
                        </div>
                        <div className="flex flex-col items-center flex-1 gap-1 h-full justify-end">
                          <div className="w-full bg-indigo-500 rounded-t" style={{ height: '94%' }}></div>
                          <span className="text-[8px] text-neutral-400 font-semibold text-neutral-600">Jun</span>
                        </div>
                      </div>
                    </div>

                    {/* Top Channels */}
                    <div className="sm:col-span-5 border border-neutral-100 rounded-xl p-3 bg-neutral-50/40">
                      <div className="text-[11px] font-semibold text-neutral-800 mb-2">Top Channels</div>
                      <div className="space-y-2 text-[10px]">
                        <div>
                          <div className="flex justify-between text-neutral-600 mb-0.5">
                            <span>Direct</span>
                            <span className="font-semibold text-neutral-900">42%</span>
                          </div>
                          <div className="w-full h-1.5 bg-neutral-200/80 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-600 rounded-full" style={{ width: '42%' }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-neutral-600 mb-0.5">
                            <span>Organic Search</span>
                            <span className="font-semibold text-neutral-900">28%</span>
                          </div>
                          <div className="w-full h-1.5 bg-neutral-200/80 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: '28%' }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-neutral-600 mb-0.5">
                            <span>Paid Ads</span>
                            <span className="font-semibold text-neutral-900">18%</span>
                          </div>
                          <div className="w-full h-1.5 bg-neutral-200/80 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-400 rounded-full" style={{ width: '18%' }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-neutral-600 mb-0.5">
                            <span>Referrals</span>
                            <span className="font-semibold text-neutral-900">12%</span>
                          </div>
                          <div className="w-full h-1.5 bg-neutral-200/80 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-300 rounded-full" style={{ width: '12%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>

                {/* Right Inspector Panel */}
                <div className="w-48 bg-neutral-50/70 border-l border-neutral-200/80 p-3 hidden md:flex flex-col gap-3 shrink-0 text-xs">
                  {/* Tabs */}
                  <div className="flex items-center gap-3 border-b border-neutral-200 pb-1.5 text-[11px]">
                    <span className="font-semibold text-neutral-900 border-b-2 border-neutral-900 pb-1 -mb-2">Design</span>
                    <span className="text-neutral-400 hover:text-neutral-700 cursor-pointer">Prototype</span>
                  </div>

                  {/* Frame */}
                  <div className="pt-1">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-700 mb-1.5">
                      <span>Frame</span>
                      <span className="text-neutral-400">+</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                      <div className="bg-white border border-neutral-200 rounded px-1.5 py-0.5 flex justify-between">
                        <span className="text-neutral-400">X</span>
                        <span className="text-neutral-800 font-mono">0</span>
                      </div>
                      <div className="bg-white border border-neutral-200 rounded px-1.5 py-0.5 flex justify-between">
                        <span className="text-neutral-400">Y</span>
                        <span className="text-neutral-800 font-mono">0</span>
                      </div>
                      <div className="bg-white border border-neutral-200 rounded px-1.5 py-0.5 flex justify-between">
                        <span className="text-neutral-400">W</span>
                        <span className="text-neutral-800 font-mono">1440</span>
                      </div>
                      <div className="bg-white border border-neutral-200 rounded px-1.5 py-0.5 flex justify-between">
                        <span className="text-neutral-400">H</span>
                        <span className="text-neutral-800 font-mono">1024</span>
                      </div>
                    </div>
                  </div>

                  {/* Appearance */}
                  <div className="pt-2 border-t border-neutral-200/60">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-700 mb-1.5">
                      <span>Appearance</span>
                      <span className="text-neutral-400">+</span>
                    </div>
                    <div className="flex items-center justify-between bg-white border border-neutral-200 rounded p-1 text-[10px]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-3.5 h-3.5 rounded border border-neutral-300 bg-white shadow-inner"></span>
                        <span className="font-mono text-neutral-800">#FFFFFF</span>
                      </div>
                      <span className="text-neutral-400">100%</span>
                    </div>
                  </div>

                  {/* Text */}
                  <div className="pt-2 border-t border-neutral-200/60">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-700 mb-1.5">
                      <span>Text</span>
                      <span className="text-neutral-400">+</span>
                    </div>
                    <div className="space-y-1.5 text-[10px]">
                      <div className="bg-white border border-neutral-200 rounded px-2 py-1 flex justify-between items-center">
                        <span className="text-neutral-700 font-medium">Inter</span>
                        <span className="text-[9px] text-neutral-400">▼</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="bg-white border border-neutral-200 rounded px-2 py-1 flex justify-between items-center">
                          <span className="text-neutral-700">Semibold</span>
                          <span className="text-[9px] text-neutral-400">▼</span>
                        </div>
                        <div className="bg-white border border-neutral-200 rounded px-2 py-1 text-center font-mono text-neutral-800">
                          32
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      <DizzyWaitlist />

      {/* ========================================================= */}
      {/* SECTION 01: WORKFLOW                                      */}
      {/* ========================================================= */}
      <section id="workflow" className="border-t border-neutral-200/90 py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          
          {/* Section Eyebrow */}
          <div className="flex items-center gap-6 mb-8 text-xs font-semibold text-neutral-500 tracking-wider font-mono">
            <span>01</span>
            <span className="uppercase tracking-[0.2em]">WORKFLOW</span>
          </div>

          {/* Heading and Description */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-7">
              <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-neutral-900 leading-[1.08]">
                Speak or type.<br />
                Review what changed.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-md">
                The goal is simple: change the part you asked for and leave the rest alone. Here’s how a headline edit could work. This is an example, not a live demo.
              </p>
            </div>
          </div>

          {/* 4 Detailed Step Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-neutral-200/60">
            
            {/* Step 01 */}
            <div className="space-y-4 p-5 rounded-2xl bg-neutral-50/70 border border-neutral-200/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-blue-600 block">01 / INPUT</span>
                <span className="text-[10px] font-mono text-neutral-400">Voice or text</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-neutral-900">Describe the change</h3>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                Select the element you want to edit, then say or type what should change and what should stay.
              </p>
              <div className="p-3 bg-white rounded-xl border border-neutral-200/60 text-xs font-mono text-neutral-700">
                <span className="text-[10px] text-neutral-400 block uppercase mb-1">Example prompt</span>
                &quot;Shorten this headline. Keep the type and layout.&quot;
              </div>
            </div>

            {/* Step 02 */}
            <div className="space-y-4 p-5 rounded-2xl bg-neutral-50/70 border border-neutral-200/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-blue-600 block">02 / CONTEXT</span>
                <span className="text-[10px] font-mono text-neutral-400">Existing design</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-neutral-900">Use what’s already there</h3>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                The planned workflow would use the selected text and its existing type style, rather than inventing a new one.
              </p>
              <div className="p-3 bg-white rounded-xl border border-neutral-200/60 text-xs font-mono text-neutral-700">
                <span className="text-[10px] text-neutral-400 block uppercase mb-1">Illustrative Output</span>
                Selected: dashboard headline. Keep: font, size, colour, and layout.
              </div>
            </div>

            {/* Step 03 */}
            <div className="space-y-4 p-5 rounded-2xl bg-neutral-50/70 border border-neutral-200/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-blue-600 block">03 / REFINE</span>
                <span className="text-[10px] font-mono text-neutral-400">Targeted Changes</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-neutral-900">Review the proposed edit</h3>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                Check the suggested wording before anything is applied to the file.
              </p>
              <div className="p-3 bg-white rounded-xl border border-neutral-200/60 text-xs font-mono text-neutral-700">
                <span className="text-[10px] text-neutral-400 block uppercase mb-1">Example change</span>
                &quot;Here’s what’s happening.&quot; becomes &quot;Today’s overview.&quot;
              </div>
            </div>

            {/* Step 04 */}
            <div className="space-y-4 p-5 rounded-2xl bg-neutral-50/70 border border-neutral-200/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-blue-600 block">04 / APPLY</span>
                <span className="text-[10px] font-mono text-neutral-400">Editable in Figma</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-neutral-900">Keep working in Figma</h3>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                The plan is to update the selected text layer so you can continue editing it normally in Figma.
              </p>
              <div className="p-3 bg-white rounded-xl border border-neutral-200/60 text-xs font-mono text-neutral-700">
                <span className="text-[10px] text-neutral-400 block uppercase mb-1">Illustrative Sync</span>
                One headline changes. The font, layout, and other layers stay the same.
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 02: DESIGNED FOR REAL WORK                        */}
      {/* ========================================================= */}
      <section id="features" className="border-t border-neutral-200/90 py-20 lg:py-24 bg-[#fafafa]/50">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          
          {/* Section Eyebrow */}
          <div className="flex items-center gap-6 mb-12 text-xs font-semibold text-neutral-500 tracking-wider font-mono">
            <span>02</span>
            <span className="uppercase tracking-[0.2em]">PLANNED FEATURES</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Realistic 3D Laptop Interface */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto rounded-2xl lg:rounded-3xl overflow-hidden border border-neutral-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-neutral-100 group transition-all duration-300 hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)]">
                <picture>
                  <source type="image/webp" srcSet="/images/dizzy-concept-640.webp 640w, /images/dizzy-concept-1024.webp 1024w" sizes="(max-width: 767px) 100vw, (max-width: 1023px) 90vw, (max-width: 1440px) 55vw, 760px" />
                  {/* Preserve the original as a fallback for clients without WebP. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/dizzy-context-mockup.png" alt="Concept illustration of the proposed Dizzy interface next to a Figma canvas"
                    width={1024} height={580} loading="lazy" decoding="async" className="w-full h-auto object-cover block" />
                </picture>
              </div>
            </div>

            {/* Right Column: Context Synced Copy & Features */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-neutral-900 leading-[1.08] mb-6">
                Your context.<br />
                In the design loop.
              </h2>

              <p className="text-neutral-600 text-base sm:text-lg leading-relaxed mb-10">
                A good edit should still look like your work. We’re testing how Dizzy can use your typography, colours, components, existing copy, and design references so you don’t have to explain your brand from scratch every time.
              </p>

              {/* Interactive Context Feature Explorer */}
              <ContextFeatureExplorer />

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 03: BUILT FOR REAL WORKFLOWS                      */}
      {/* ========================================================= */}
      <section id="built-for" className="border-t border-neutral-200/90 py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          
          {/* Section Eyebrow */}
          <div className="flex items-center gap-6 mb-12 text-xs font-semibold text-neutral-500 tracking-wider font-mono">
            <span>03</span>
            <span className="uppercase tracking-[0.2em]">WORKFLOWS TO EXPLORE</span>
          </div>

          {/* Heading */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-7">
              <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-neutral-900 leading-[1.08]">
                Teams and builders<br />
                we’d like to learn from.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-md">
                We’re looking for people who regularly revise Figma files. These examples show the kinds of instructions we want to test with early users.
              </p>
            </div>
          </div>

          {/* 4 Persona Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Founders & Solo Builders */}
            <div className="p-6 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 hover:bg-neutral-50 transition-colors flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider">01 / VALIDATION</span>
                  <span className="text-[10px] font-mono text-neutral-400">Early mockups</span>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-neutral-900">Founders &amp; Builders</h3>
                <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                  Explore how spoken or typed product ideas could become rough Figma layouts for feedback.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-200/60">
                <div className="p-3 bg-white rounded-xl border border-neutral-200/70 text-xs font-mono text-neutral-800">
                  <span className="text-[10px] text-neutral-400 block uppercase mb-1">Example prompt</span>
                  &quot;Generate a multi-tier SaaS pricing page with annual billing toggle and enterprise feature checklist.&quot;
                </div>
                <div className="text-[11px] text-neutral-500 leading-normal">
                  <strong className="text-neutral-800">Example:</strong> An editable pricing-page layout with cards, toggles, and a clear text hierarchy.
                </div>
              </div>
            </div>

            {/* Product Managers & Teams */}
            <div className="p-6 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 hover:bg-neutral-50 transition-colors flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider">02 / SPRINTS</span>
                  <span className="text-[10px] font-mono text-neutral-400">Sprint planning</span>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-neutral-900">Product Teams</h3>
                <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                  Explore how a spoken note or a written user story could become a draft wireframe.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-200/60">
                <div className="p-3 bg-white rounded-xl border border-neutral-200/70 text-xs font-mono text-neutral-800">
                  <span className="text-[10px] text-neutral-400 block uppercase mb-1">Example prompt</span>
                  &quot;Take user story #42 checkout flow and structure it as a 3-step modal with credit card and UPI tabs.&quot;
                </div>
                <div className="text-[11px] text-neutral-500 leading-normal">
                  <strong className="text-neutral-800">Example:</strong> A draft checkout flow with three steps for your team to review.
                </div>
              </div>
            </div>

            {/* Design Systems Leads */}
            <div className="p-6 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 hover:bg-neutral-50 transition-colors flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider">03 / GOVERNANCE</span>
                  <span className="text-[10px] font-mono text-neutral-400">Token reuse</span>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-neutral-900">Design Systems Leads</h3>
                <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                  Test whether spoken or typed edits could reuse tokens and variants from an existing design system.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-200/60">
                <div className="p-3 bg-white rounded-xl border border-neutral-200/70 text-xs font-mono text-neutral-800">
                  <span className="text-[10px] text-neutral-400 block uppercase mb-1">Example prompt</span>
                  &quot;Switch all button instances to primary-subtle and tighten vertical stack spacing to space-4.&quot;
                </div>
                <div className="text-[11px] text-neutral-500 leading-normal">
                  <strong className="text-neutral-800">Example:</strong> An update to the selected button variants and spacing using existing design tokens.
                </div>
              </div>
            </div>

            {/* Full-Stack Developers */}
            <div className="p-6 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 hover:bg-neutral-50 transition-colors flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider">04 / HANDOFF</span>
                  <span className="text-[10px] font-mono text-neutral-400">Editable layouts</span>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-neutral-900">Full-Stack Developers</h3>
                <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                  Explore how structured Auto-Layout frames could make design handoff easier to read.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-200/60">
                <div className="p-3 bg-white rounded-xl border border-neutral-200/70 text-xs font-mono text-neutral-800">
                  <span className="text-[10px] text-neutral-400 block uppercase mb-1">Example prompt</span>
                  &quot;Wrap this profile header in a responsive banner container with 16px padding and border-neutral-200.&quot;
                </div>
                <div className="text-[11px] text-neutral-500 leading-normal">
                  <strong className="text-neutral-800">Example:</strong> A responsive header frame with explicit spacing and border styles.
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 04: ARCHITECTURE DEEP DIVE & SEARCHABLE FAQ        */}
      {/* ========================================================= */}
      <section className="border-t border-neutral-200/90 py-20 lg:py-24 bg-neutral-50/40">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          
          {/* Architecture Documentation Banner Card */}
          <div className="mb-16 p-8 rounded-2xl bg-white border border-neutral-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-500 font-mono block">
                ENGINEERING SPECIFICATION
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                Explore the proposed architecture
              </h2>
              <p className="text-neutral-600 text-sm leading-relaxed max-w-xl">
                See the proposed document model, local bridge, and example edit messages. The diagrams and traces show intended behavior, not measured benchmarks.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={prefix + '/architecture'}
                className="px-5 py-3 bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-xs font-mono uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-2"
              >
                <span>Architecture Spec</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a
                href={prefix + '/docs'}
                className="px-5 py-3 border border-neutral-300 hover:border-neutral-900 text-neutral-800 font-medium text-xs font-mono uppercase tracking-wider rounded-xl transition-all bg-white flex items-center gap-2"
              >
                <span>System Docs</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a href={prefix + '/decisions'} className="px-3 py-3 text-neutral-700 hover:text-neutral-950 underline underline-offset-4 text-xs font-medium">Design decisions</a>
            </div>
          </div>

          {/* Searchable product FAQ */}
          <div className="scroll-mt-24">
          <SearchableFaq items={projectFaqs.dizzy} projectName="Dizzy" />
          </div>



        </div>
      </section>

    </div>
  );
}

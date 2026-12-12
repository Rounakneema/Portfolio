'use client';

import { useState } from 'react';
import { Activity, AudioLines, BarChart3, Check, CircleCheck, Home, Layers3, Settings2 } from 'lucide-react';

const oldTitle = 'See how your workspace is doing';
const newTitle = 'Workspace overview';

export function DizzyEditPreview() {
  const [after, setAfter] = useState(false);
  return (
    <figure id="edit-preview" className="min-w-0 scroll-mt-24 rounded-[1.65rem] border border-[#cddbcc] bg-white p-2.5 shadow-[0_28px_65px_-34px_#355c46] sm:p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2.5">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.12em] text-[#405e4a]">
          <Layers3 aria-hidden="true" size={15} /> Dashboard edit example
        </div>
        <div role="group" aria-label="Choose which design to show" className="flex rounded-full border border-[#d9e3d7] bg-[#f4f6f1] p-0.5 text-xs font-semibold text-[#334c3e]">
          <button type="button" aria-pressed={!after} aria-controls="dizzy-example-frame" onClick={() => setAfter(false)} className="min-h-10 rounded-full px-3 focus-visible:outline-2 aria-pressed:bg-[#203b2d] aria-pressed:text-white">Before</button>
          <button type="button" aria-pressed={after} aria-controls="dizzy-example-frame" onClick={() => setAfter(true)} className="min-h-10 rounded-full px-3 focus-visible:outline-2 aria-pressed:bg-[#203b2d] aria-pressed:text-white">After</button>
        </div>
      </div>
      <div className="flex items-center gap-2.5 rounded-xl bg-[#edf3e8] px-3 py-2.5 text-xs leading-snug text-[#2d4737] sm:text-sm">
        <span className="shrink-0 rounded-lg bg-[#d9e8d0] p-1.5"><AudioLines aria-hidden="true" size={15} /></span>
        <span>“Shorten the headline to <strong>Workspace overview.</strong> Keep the rest.”</span>
      </div>
      <div id="dizzy-example-frame" className="mt-2.5 overflow-hidden rounded-xl border border-[#d9e2d8] bg-[#f7f9f6]">
        <div className="flex items-center justify-between gap-2 border-b border-[#e3ebe0] bg-white px-3 py-2 text-[10px] font-semibold text-[#465e50]">
          <span className="inline-flex items-center gap-1.5"><Activity aria-hidden="true" size={13} className="text-[#385f48]" /> Northstar Analytics</span>
          <span className="rounded-full bg-[#edf2e9] px-2 py-0.5">Sample workspace</span>
        </div>
        <div className="grid grid-cols-[3.25rem_minmax(0,1fr)] sm:grid-cols-[5.5rem_minmax(0,1fr)]">
          <div className="space-y-2 border-r border-[#e0e9dd] bg-[#edf2ea] px-1.5 py-3 sm:px-2">
            <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#dce9d8] p-1.5 text-[#35513f] sm:justify-start"><Home aria-hidden="true" size={12} /><span className="hidden truncate text-[9px] font-bold sm:inline">Overview</span></div>
            <div className="flex items-center justify-center gap-1.5 p-1.5 text-[#4a6253] sm:justify-start"><BarChart3 aria-hidden="true" size={12} /><span className="hidden truncate text-[9px] sm:inline">Reports</span></div>
            <div className="flex items-center justify-center gap-1.5 p-1.5 text-[#4a6253] sm:justify-start"><Settings2 aria-hidden="true" size={12} /><span className="hidden truncate text-[9px] sm:inline">Settings</span></div>
          </div>
          <div className="min-w-0 p-2.5 sm:p-3.5">
            <p className="text-[9px] font-bold uppercase tracking-[.13em] text-[#466251]">Workspace activity</p>
            <p aria-live="polite" className="mt-1 grid rounded-md border border-dashed border-[#659076] bg-[#edf5e8] px-2 py-1.5 text-[clamp(.9rem,2vw,1.5rem)] font-semibold leading-tight tracking-tight text-[#263e31]">
              <span aria-hidden="true" className="invisible col-start-1 row-start-1">{oldTitle}</span>
              <span className="col-start-1 row-start-1">{after ? newTitle : oldTitle}</span>
            </p>
            <p className="mt-1.5 text-[10px] text-[#4d6255]">Your team’s activity at a glance.</p>
            <div className="mt-2.5 grid min-w-0 grid-cols-2 gap-1.5 sm:gap-2">
              <div className="min-w-0 rounded-lg border border-[#e0e9dd] bg-white p-1.5 sm:p-2">
                <p className="text-[9px] text-[#4d6255]">Active users</p><p className="text-sm font-semibold leading-tight text-[#283f32] sm:text-lg">1,248</p>
              </div>
              <div className="min-w-0 rounded-lg border border-[#e0e9dd] bg-white p-1.5 sm:p-2">
                <p className="text-[9px] text-[#4d6255]">Projects</p><p className="text-sm font-semibold leading-tight text-[#283f32] sm:text-lg">36</p>
              </div>
            </div>
            <div className="mt-1.5 rounded-lg border border-[#e0e9dd] bg-white px-2 pt-1.5 sm:px-2.5">
              <div className="flex items-center justify-between gap-1 text-[9px] font-medium text-[#4d6255]"><span>Activity trend</span><span>Last 7 days</span></div>
              <svg aria-hidden="true" viewBox="0 0 300 39" preserveAspectRatio="none" className="mt-1 block h-8 w-full sm:h-9">
                <path d="M0 33H300M0 21H300M0 9H300" fill="none" stroke="#e7eee4" />
                <path d="M0 32L50 25L100 28L150 17L200 20L250 10L300 5V39H0Z" fill="#e3efe0" />
                <path d="M0 32L50 25L100 28L150 17L200 20L250 10L300 5" fill="none" stroke="#557f62" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 px-1 pt-2.5 text-[10px] text-[#435c4c] sm:text-xs">
        <span className="inline-flex items-center gap-1 font-semibold" aria-live="polite"><CircleCheck aria-hidden="true" size={13} /> {after ? 'One headline changed' : 'Headline selected'}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#edf2ea] px-2 py-0.5"><Check aria-hidden="true" size={12} /> Nav, type and data stay</span>
      </div>
      <figcaption className="px-1 pt-1.5 text-xs leading-snug text-[#56675c]">Interactive concept with sample data. Not a live Figma demo.</figcaption>
    </figure>
  );
}

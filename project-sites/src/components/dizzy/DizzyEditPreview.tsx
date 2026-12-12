'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Mic } from 'lucide-react';

export function DizzyEditPreview() {
  const [after, setAfter] = useState(false);
  return (
    <figure id="edit-preview" className="min-w-0 scroll-mt-24 rounded-[1.75rem] border border-[#cddbcc] bg-[#fff] p-3 shadow-[0_25px_65px_-36px_#355c46] sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-3">
        <span className="text-[11px] font-bold uppercase tracking-[.13em] text-[#405e4a]">Edit example</span>
        <div role="group" aria-label="Choose which design to show" className="flex rounded-full border border-[#d9e3d7] bg-[#f4f6f1] p-0.5 text-xs font-semibold text-[#334c3e]">
          <button type="button" aria-pressed={!after} aria-controls="dizzy-example-frame" onClick={() => setAfter(false)} className="min-h-9 rounded-full px-3 focus-visible:outline-2 aria-pressed:bg-[#203b2d] aria-pressed:text-white">Before</button>
          <button type="button" aria-pressed={after} aria-controls="dizzy-example-frame" onClick={() => setAfter(true)} className="min-h-9 rounded-full px-3 focus-visible:outline-2 aria-pressed:bg-[#203b2d] aria-pressed:text-white">After</button>
        </div>
      </div>
      <div className="flex items-center gap-2.5 rounded-2xl bg-[#eaf1e5] px-3 py-2.5 text-xs leading-snug text-[#2d4737] sm:text-sm">
        <span className="shrink-0 rounded-full bg-[#d8e6d1] p-1.5"><Mic size={15} aria-hidden="true" /></span>
        <span>“Shorten the headline to <strong>Make room to grow.</strong> Keep the rest.”</span>
      </div>
      <div id="dizzy-example-frame" aria-live="polite" className="relative mt-3 overflow-hidden rounded-2xl border border-[#dadfd3] bg-[#f4f1e9] px-4 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#d8dbcd] pb-3 font-semibold text-[#25392c]">
          <span className="font-serif text-base tracking-tight">Fieldnote<span className="text-[#557347]">.</span></span>
          <span className="text-[10px] uppercase tracking-widest sm:text-xs">Plant studio</span>
        </div>
        <div aria-hidden="true" className="absolute bottom-0 right-0 top-[27%] w-[32%] opacity-90">
          <svg viewBox="0 0 128 180" preserveAspectRatio="xMidYMax meet" className="h-full w-full">
            <path d="M63 169C72 104 56 57 82 12" fill="none" stroke="#4f6946" strokeWidth="2" />
            <path d="M63 134C26 131 13 106 5 85c32-4 55 18 58 49Z" fill="#698357" />
            <path d="M65 108c2-35 29-58 59-60-4 30-24 55-59 60Z" fill="#a4ac73" />
            <path d="M68 82C38 71 29 52 30 30c28 3 43 22 38 52Z" fill="#8b9c66" />
            <path d="M77 49C77 24 93 8 114 4c-2 23-14 39-37 45Z" fill="#4e704f" />
            <path d="M50 151h31l-7 29H57z" fill="#956d52" />
          </svg>
        </div>
        <div className="relative z-10 w-[74%] min-w-0 pt-4 sm:pt-5">
          <p className="text-[9px] font-bold uppercase tracking-[.14em] text-[#4e6248] sm:text-[10px]">Indoor plants, simply</p>
          <p className="mt-1.5 grid font-serif text-[clamp(1.28rem,3.6vw,2.35rem)] leading-[1.06] tracking-tight text-[#25392c]">
            <span aria-hidden="true" className="invisible col-start-1 row-start-1">Make a little more room for something green.</span>
            <span className="col-start-1 row-start-1">{after ? 'Make room to grow.' : 'Make a little more room for something green.'}</span>
          </p>
          <p className="mt-2 text-[10px] leading-snug text-[#455a45] sm:text-xs">Find a plant that fits how you live.</p>
          <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#2c4b37] px-2.5 py-1.5 text-[10px] font-semibold text-white">Explore plants <ArrowUpRight aria-hidden="true" size={10} /></div>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 pt-3 text-[10px] font-semibold text-[#355443] sm:text-xs">
        {['Same typography', 'Same colours', 'Same layout'].map((label) => <span key={label} className="inline-flex items-center gap-1 rounded-full bg-[#edf2ea] px-2 py-1"><Check size={12} aria-hidden="true" />{label}</span>)}
      </div>
      <figcaption className="pt-2.5 text-xs leading-snug text-[#56675c]">Interactive illustration, not a live Figma demo.</figcaption>
    </figure>
  );
}

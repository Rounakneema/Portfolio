'use client';

import { usePathname } from 'next/navigation';
import { ArrowUpRight, AudioLines } from 'lucide-react';

export function DizzyNav() {
  const pathname = usePathname();
  const isLanding = pathname === '/' || pathname === '/dizzy';
  const landing = pathname.startsWith('/dizzy') ? '/dizzy' : '/';
  const section = (id: string) => (isLanding ? '' : landing) + '#' + id;
  return (
    <header className="sticky top-0 z-50 border-b border-[#dbe5d9] bg-[#f8f9f4]/95 text-[#192b23] backdrop-blur-md">
      <nav aria-label="Dizzy" className="mx-auto flex min-h-16 max-w-[1280px] items-center justify-between gap-3 px-5 sm:px-8">
        <a href={section('dizzy-title')} aria-label="Dizzy home" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-xl font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4">
          <span className="rounded-xl bg-[#213b2e] p-1.5 text-[#d9f68c]"><AudioLines aria-hidden="true" size={19} /></span>Dizzy
        </a>
        <div className="hidden items-center gap-6 text-sm font-medium text-[#435a4b] sm:flex">
          <a href={section('workflow')} className="hover:text-[#182420] hover:underline">How it works</a>
          <a href={section('features')} className="hover:text-[#182420] hover:underline">What stays</a>
          <a href={section('faq')} className="hover:text-[#182420] hover:underline">FAQ</a>
        </div>
        <a href={section('waitlist')} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#d9f68c] px-3.5 py-2 text-xs font-bold hover:bg-[#ccec78] focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-sm">
          Join free waitlist <ArrowUpRight aria-hidden="true" size={14} />
        </a>
      </nav>
    </header>
  );
}

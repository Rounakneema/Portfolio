'use client';
import Link from 'next/link';
import { projectHref } from '@/lib/project-navigation';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export function OsaNav({ routePrefix }: { routePrefix: string }) {
  const pathname = usePathname();
  
  const links = [
    { label: 'Overview', href: projectHref(routePrefix, "/") },
    { label: 'Architecture', href: projectHref(routePrefix, "/architecture") },
    { label: 'Decisions', href: projectHref(routePrefix, "/decisions") },
    { label: 'Docs', href: projectHref(routePrefix, "/docs") },
  ];

  const isActive = (href: string) => {
    const local = href === projectHref(routePrefix, '/') ? '/' : href.slice(routePrefix.length);
    return pathname === href || pathname === local || pathname === `/osa${local === '/' ? '' : local}`;
  };

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 bg-[#07090d]/90 backdrop-blur-md border-b border-zinc-800/90"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-6 h-14">
        <Link prefetch={false} href={projectHref(routePrefix, "/")} className="flex items-center gap-2.5 shrink-0 group">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#ffb800] shadow-[0_0_10px_rgba(255,184,0,0.6)] group-hover:scale-110 transition-transform" />
          <span className="font-mono text-sm font-bold tracking-widest text-white uppercase">
            OSA
          </span>
          <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-[0.18em] text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full">
            Air-Gapped
          </span>
        </Link>

        <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto whitespace-nowrap h-full">
          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <Link prefetch={false}
                key={l.label}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`relative text-xs sm:text-sm font-mono uppercase tracking-widest transition-colors h-full flex items-center border-b-2 ${
                  active
                    ? 'text-[#ffb800] border-[#ffb800] font-semibold'
                    : 'text-zinc-400 border-transparent hover:text-white'
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function isProductionHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'rounakneema.in' || host === 'www.rounakneema.in';
}

function sendEvent(name: string, params: Record<string, unknown>) {
  if (!isProductionHost() || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

function getElementContext(el: HTMLElement): string {
  const container = el.closest('section[id], nav, header, footer, article, main');
  if (!container) return 'body';
  const id = container.getAttribute('id');
  if (id) return `${container.tagName.toLowerCase()}#${id}`;
  return container.tagName.toLowerCase();
}

function getElementLabel(el: HTMLElement): string {
  const explicit = el.getAttribute('data-track') || el.getAttribute('aria-label') || el.getAttribute('title');
  const raw = explicit || el.textContent || '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, 80) || el.tagName.toLowerCase();
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const exitSentRef = useRef(false);

  useEffect(() => {
    if (!isProductionHost()) return;

    if (pathname === '/tools' || pathname.startsWith('/tools/')) return;
    exitSentRef.current = false;
    if (pathname === '/hire') sendEvent('hire_page_view', { page_path: pathname });
    if (pathname.startsWith('/projects/')) sendEvent('case_study_view', { page_path: pathname });
    let maxScrollPct = 0;
    let totalClicks = 0;
    let activeSeconds = 0;
    let lastSection = 'top';
    let lastTick = Date.now();

    const scrollMilestones = new Set<number>();
    const timeMilestones = new Set<number>();
    const seenSections = new Set<string>();

    const tickActiveTime = () => {
      const now = Date.now();
      if (document.visibilityState === 'visible') {
        activeSeconds += Math.round((now - lastTick) / 1000);
      }
      lastTick = now;

      for (const threshold of [15, 30, 60, 120, 300]) {
        if (activeSeconds >= threshold && !timeMilestones.has(threshold)) {
          timeMilestones.add(threshold);
          sendEvent('read_milestone', {
            seconds: threshold,
            page_path: pathname,
            last_section: lastSection,
          });
        }
      }
    };

    const timer = window.setInterval(tickActiveTime, 5000);

    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
      if (pct > maxScrollPct) maxScrollPct = pct;

      for (const threshold of [25, 50, 75, 90, 100]) {
        if (pct >= threshold && !scrollMilestones.has(threshold)) {
          scrollMilestones.add(threshold);
          sendEvent('scroll_depth', {
            percent_scrolled: threshold,
            page_path: pathname,
            active_seconds: activeSeconds,
          });
        }
      }
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const clickable = target.closest('button, a, [role="button"], [data-track]') as HTMLElement | null;
      if (!clickable) return;

      totalClicks += 1;
      const tag = clickable.tagName.toLowerCase();
      const rawHref = clickable instanceof HTMLAnchorElement ? clickable.getAttribute('href') || '' : '';
      let href = '';
      let isOutbound = false;
      if (rawHref.startsWith('mailto:')) {
        // Mail links may contain a client's project brief and email. Never log the address, subject, or body.
        href = 'mailto:';
        if (clickable.getAttribute('data-conversion') === 'hiring_email_click') {
          sendEvent('hiring_email_click', { page_path: pathname });
        }
      } else if (rawHref && !rawHref.startsWith('#')) {
        try {
          const targetUrl = new URL(rawHref, window.location.origin);
          if (targetUrl.protocol === 'https:' || targetUrl.protocol === 'http:') {
            isOutbound = targetUrl.origin !== window.location.origin;
            href = isOutbound ? targetUrl.hostname : targetUrl.pathname;
            const eventName = /^\/resume(?:-[a-z-]+)?\.pdf$/i.test(targetUrl.pathname) && !isOutbound
              ? 'resume_download'
              : targetUrl.hostname === 'github.com' && /^\/pg-sharding\/spqr\/pull\/1992$/.test(targetUrl.pathname)
                ? 'open_source_pr_click'
                : targetUrl.hostname === 'github.com' ? 'github_click' : null;
            if (eventName) sendEvent(eventName, { page_path: pathname });
          }
        } catch { /* Ignore links that are not valid web URLs. */ }
      }

      sendEvent('ui_click', {
        element_type: tag === 'a' ? 'link' : 'button',
        element_label: rawHref.startsWith('mailto:') ? 'email link' : getElementLabel(clickable),
        element_id: clickable.id || undefined,
        href: href ? href.slice(0, 120) : undefined,
        is_outbound: isOutbound || undefined,
        section: getElementContext(clickable),
        page_path: pathname,
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const key =
            el.id ||
            (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
          if (!key) continue;
          lastSection = key;
          if (!seenSections.has(key)) {
            seenSections.add(key);
            sendEvent('section_view', {
              section_name: key,
              page_path: pathname,
              active_seconds: activeSeconds,
            });
          }
        }
      },
      { threshold: 0.35 }
    );

    const targets = document.querySelectorAll('section[id], article h2, main h2');
    targets.forEach((el) => observer.observe(el));

    const sendExit = (reason: string) => {
      if (exitSentRef.current) return;
      exitSentRef.current = true;
      tickActiveTime();
      sendEvent('page_exit', {
        page_path: pathname,
        max_scroll_pct: maxScrollPct,
        active_read_seconds: activeSeconds,
        last_section_viewed: lastSection,
        total_clicks: totalClicks,
        exit_reason: reason,
        transport_type: 'beacon',
      });
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        sendExit('tab_hidden');
      } else {
        lastTick = Date.now();
      }
    };

    const handlePageHide = () => sendExit('pagehide');

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('click', handleClick, { capture: true });
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      sendExit('route_change');
      window.clearInterval(timer);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClick, { capture: true });
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [pathname]);

  return null;
}

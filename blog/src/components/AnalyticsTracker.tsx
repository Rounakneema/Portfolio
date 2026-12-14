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
  return host === 'rounakneema.in' || host.endsWith('.rounakneema.in');
}

function sendEvent(name: string, params: Record<string, unknown>) {
  if (!isProductionHost() || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const exitSentRef = useRef(false);

  useEffect(() => {
    if (!isProductionHost()) return;

    exitSentRef.current = false;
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
      if (!(e.target instanceof Element)) return;
      const clickable = e.target.closest('button, a, [role="button"], [data-track]');
      if (!clickable) return;
      totalClicks += 1;
      const rawHref = clickable instanceof HTMLAnchorElement ? clickable.getAttribute('href') || '' : '';
      const params = { page_path: pathname, transport_type: 'beacon' };
      let url: URL | undefined;
      try { if (rawHref) url = new URL(rawHref, window.location.href); } catch { /* malformed link */ }
      const host = url?.hostname || '';
      if (url?.protocol === 'mailto:') {
        const kind = clickable.getAttribute('data-conversion');
        if (kind === 'hiring_email_click') sendEvent(kind, { ...params, lead_type: 'recruitment', contact_method: 'email' });
        else if (kind === 'freelance_contact_click') sendEvent(kind, { ...params, lead_type: 'freelance', contact_method: 'email' });
        else sendEvent('contact_click', { ...params, contact_method: 'email' });
        return;
      }
      if (url?.protocol === 'tel:') { sendEvent('contact_click', { ...params, contact_method: 'phone' }); return; }
      if (url?.protocol === 'whatsapp:' || ['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(host)) {
        sendEvent('whatsapp_click', params); return;
      }
      if (clickable.closest('form')) return;
      if (url?.protocol === 'https:' || url?.protocol === 'http:') {
        const firstParty = host === 'rounakneema.in' || host.endsWith('.rounakneema.in');
        const journey = clickable.getAttribute('data-blog-action');
        if (firstParty && (journey === 'featured_article_click' || journey === 'related_article_click' || journey === 'blog_projects_click')) {
          sendEvent(journey, params);
          return;
        }
        const eventName = firstParty && /\/resume(?:-[a-z-]+)?\.pdf$/i.test(url.pathname) ? 'resume_download'
          : host === 'github.com' ? (/^\/pg-sharding\/spqr\/pull\/1992\/?$/.test(url.pathname) ? 'open_source_pr_click' : 'github_click')
          : ['linkedin.com', 'www.linkedin.com'].includes(host) ? 'linkedin_click'
          : ['calendly.com', 'cal.com'].includes(host) ? 'consultation_click' : null;
        if (eventName) { sendEvent(eventName, params); return; }
      }
      // Do not serialize DOM text, IDs, input values, or destination URLs.
      sendEvent('ui_click', { ...params, element_type: clickable instanceof HTMLAnchorElement ? 'link' : 'button' });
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

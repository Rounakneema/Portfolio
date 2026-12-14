'use client';

import { useEffect, useState } from 'react';

export function TableOfContents({ headings }: { headings: { title: string; id: string }[] }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    function update() {
      let current = '';
      for (const heading of headings) {
        if ((document.getElementById(heading.id)?.getBoundingClientRect().top ?? Infinity) > 145) break;
        current = heading.id;
      }
      setActive(current);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [headings]);

  if (!headings.length) return null;

  const links = <ul>{headings.map(({ id, title }) => (
    <li key={id}><a href={`#${encodeURIComponent(id)}`} aria-current={active === id ? 'location' : undefined}>{title}</a></li>
  ))}</ul>;

  return (
    <aside className="reader-toc" aria-label="Article contents">
      <nav className="reader-toc-desktop" aria-label="Article sections">
        <p>On this page</p>
        {links}
      </nav>
      <details className="journal-contents">
        <summary>On this page</summary>
        <nav aria-label="Article sections">{links}</nav>
      </details>
    </aside>
  );
}

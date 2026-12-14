'use client';

import { lazy, Suspense, useState } from 'react';

const RuntimeLab = lazy(() => import('./RuntimeLab'));

export function RuntimeExplorer() {
  const [open, setOpen] = useState(false);
  return (
    <details className="runtime-lab" onToggle={event => setOpen(event.currentTarget.open)}>
      <summary>Try the Go runtime selector</summary>
      {open && <Suspense fallback={<p role="status">Loading the selector…</p>}><RuntimeLab /></Suspense>}
    </details>
  );
}

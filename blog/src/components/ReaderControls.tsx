'use client';

import { useEffect, useState } from 'react';

export function ReaderControls() {
  const [size, setSize] = useState('standard');
  const [typeface, setTypeface] = useState('serif');
  const [focus, setFocus] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('rn-reading-preferences') ?? '{}');
      if (saved.size === 'large') setSize('large');
      if (saved.typeface === 'sans') setTypeface('sans');
      if (saved.focus === true) setFocus(true);
    } catch {
      // The default reading view remains available without local storage.
    }
  }, []);

  useEffect(() => {
    const reader = document.querySelector<HTMLElement>('.journal-reading');
    if (!reader) return;
    reader.dataset.readerSize = size;
    reader.dataset.readerTypeface = typeface;
    reader.dataset.focusMode = String(focus);
  }, [size, typeface, focus]);

  function remember(next: { size: string; typeface: string; focus: boolean }) {
    try {
      localStorage.setItem('rn-reading-preferences', JSON.stringify(next));
    } catch {
      // Preferences still apply to the current article.
    }
  }

  return (
    <details className="reader-settings">
      <summary>Reading settings</summary>
      <div>
        <label>Text size
          <select value={size} onChange={event => {
            setSize(event.target.value);
            remember({ size: event.target.value, typeface, focus });
          }}>
            <option value="standard">Standard</option>
            <option value="large">Large</option>
          </select>
        </label>
        <label>Typeface
          <select value={typeface} onChange={event => {
            setTypeface(event.target.value);
            remember({ size, typeface: event.target.value, focus });
          }}>
            <option value="serif">Serif</option>
            <option value="sans">Sans-serif</option>
          </select>
        </label>
        <label className="reader-focus">
          <input type="checkbox" checked={focus} onChange={event => {
            setFocus(event.target.checked);
            remember({ size, typeface, focus: event.target.checked });
          }} /> Focus mode
        </label>
      </div>
    </details>
  );
}

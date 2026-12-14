'use client';

import { useState } from 'react';

export default function RuntimeLab() {
  const [workload, setWorkload] = useState('https');
  const [shell, setShell] = useState(false);
  const recommendation = shell
    ? ['A compatible runtime with a shell', workload === 'native'
      ? 'Match the native library and libc first. A compatible Debian runtime is one option for glibc workloads.'
      : 'Alpine can work if the workload is musl-compatible. Check that the shell is an actual runtime requirement.']
    : workload === 'native'
      ? ['A compatible Debian or Distroless base', 'Identify the native libraries and libc your binary expects. Test those dependencies in the final image.']
      : workload === 'minimal'
        ? ['Scratch is a candidate', 'Use it only when you can supply the runtime inputs yourself, including any trust roots or timezone data your service needs.']
        : ['Start with Distroless Static', 'For a static Go HTTP service making outbound HTTPS requests, the system CA bundle is useful without shipping a shell.'];

  return (
    <div className="runtime-controls">
      <label>Workload
        <select value={workload} onChange={event => setWorkload(event.target.value)}>
          <option value="https">Static Go service with outbound HTTPS</option>
          <option value="native">CGO or native libraries</option>
          <option value="minimal">Static binary with controlled runtime inputs</option>
        </select>
      </label>
      <label className="reader-focus"><input type="checkbox" checked={shell} onChange={event => setShell(event.target.checked)} /> Needs a shell in the runtime image</label>
      <div role="status" className="runtime-result"><strong>{recommendation[0]}</strong><p>{recommendation[1]}</p></div>
    </div>
  );
}

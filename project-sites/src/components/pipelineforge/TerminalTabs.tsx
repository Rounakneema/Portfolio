'use client';

import React, { useState } from 'react';

export function TerminalTabs() {
  const [activeTab, setActiveTab] = useState<'build' | 'scan' | 'deploy'>('build');

  return (
    <div className="rounded-2xl bg-[#0f1115] border border-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.25)] overflow-hidden font-mono text-xs text-neutral-300">
      {/* Top Header Bar */}
      <div className="h-11 bg-[#16181f] border-b border-neutral-800 px-4 flex items-center justify-between">
        {/* Window Dots */}
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block"></span>
        </div>

        {/* Interactive Tabs */}
        <div className="flex items-center space-x-1 bg-[#0f1115] p-1 rounded-lg border border-neutral-800/80">
          <button
            onClick={() => setActiveTab('build')}
            className={`px-3 py-1 rounded text-[11px] font-medium transition-all ${
              activeTab === 'build'
                ? 'bg-neutral-800 text-white shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Build
          </button>
          <button
            onClick={() => setActiveTab('scan')}
            className={`px-3 py-1 rounded text-[11px] font-medium transition-all ${
              activeTab === 'scan'
                ? 'bg-neutral-800 text-white shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Scan
          </button>
          <button
            onClick={() => setActiveTab('deploy')}
            className={`px-3 py-1 rounded text-[11px] font-medium transition-all ${
              activeTab === 'deploy'
                ? 'bg-neutral-800 text-white shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Deploy
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4 min-h-[225px] leading-relaxed" aria-live="polite">
        <p className="text-xs uppercase tracking-wide text-neutral-400">Workflow outline · not terminal output</p>
        {activeTab === 'build' && <p>Compile the Go service in the builder stage and copy the binary into a distroless runtime image.</p>}
        {activeTab === 'scan' && <p>Trivy checks the image. The archived workflow blocks fixable Critical findings and reports High findings separately.</p>}
        {activeTab === 'deploy' && <p>Install the Helm chart into a test cluster and run the k6 workflow job. This is not a customer deployment.</p>}
        <a href="https://github.com/Rounakneema/PipelineForge/actions/runs/29700813404" className="text-white underline underline-offset-4">View the GitHub Actions record</a>
      </div>
    </div>
  );
}

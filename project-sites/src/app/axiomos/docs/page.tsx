import { ProjectReferenceHeader } from '@/components/ProjectReferenceHeader';
import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/shared/ScrollReveal';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';

export const metadata: Metadata = {
    title: 'AXIOM OS · Documentation & Schemas',
    description: 'System documentation, Specter daemon CLI flags, SQLite memory schemas, and Ollama configuration for AXIOM OS.',
    alternates: { canonical: 'https://axiomos.rounakneema.in/docs' },
};

export default function AxiomOsDocsPage() {
    return (
        <main className="project-reference-surface min-h-screen bg-[#faf7ee] text-[#1c1917] selection:bg-[#2d5a3f] selection:text-white pb-32 font-sans">
            <ProjectJsonLd slug="axiomos" pageType="Docs" />

            {/* Top Subpage Navigation Bar */}

            <div className="max-w-6xl mx-auto px-6 md:px-10 pt-10 space-y-16">
                
                {/* Header */}
                <ProjectReferenceHeader slug="axiomos" section="docs" title={"System Manual & CLI Specification"}>
                  Configuration specifications for the Specter Go daemon, SQLite memory schema definitions, and local Ollama initialization protocols.
                </ProjectReferenceHeader>

                {/* Section 1: Specter Daemon Configuration */}
                <ScrollReveal direction="up" delay={0.1}>
                    <section className="rounded-2xl border border-[#e5ded2] bg-[#f4efe4] overflow-hidden shadow-xs">
                        <div className="bg-[#ede6d8] border-b border-[#e5ded2] px-6 py-3 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#d6caba]"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-[#d6caba]"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-[#d6caba]"></span>
                                <h2 className="ml-2 font-mono text-xs font-bold uppercase tracking-wider text-[#2d5a3f]">
                                    1. Specter Daemon Configuration
                                </h2>
                            </div>
                            <span className="font-mono text-[10px] text-[#78716c] uppercase">CLI Reference</span>
                        </div>

                        <div className="p-6 sm:p-8 space-y-6">
                            <p className="text-sm text-[#44403c] leading-relaxed">
                                The Specter daemon (compiled static Go binary) collects local deterministic telemetry. It is strictly configured via CLI flags or a <code>config.yaml</code> manifest.
                            </p>

                            <div className="rounded-xl border border-[#2d5a3f]/30 bg-[#202722] text-[#d4e2d4] p-5 font-mono text-xs overflow-x-auto shadow-inner">
                                <pre><code>{`$ specterd --help
Usage of specterd:
  -config string
        Path to config.yaml (default "/etc/axiom/specter.yaml")
  -db string
        SQLite database path (default "~/.axiomos/telemetry.db")
  -poll-interval duration
        Telemetry polling interval (default 1s)
  -module-browser bool
        Enable browser history tracking (default true)
  -module-shell bool
        Enable bash/zsh command parsing (default true)
  -module-screen bool
        Enable periodic screen OCR [HEAVY] (default false)
  -log-level string
        Log level: debug, info, warn, error (default "info")`}</code></pre>
                            </div>

                            <div className="p-4 rounded-xl bg-[#fdf3e7] border border-[#f5c699] text-[#8a3800] text-xs leading-relaxed flex items-start gap-3">
                                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#b45309]" />
                                <div>
                                    <strong className="font-bold uppercase tracking-wider text-[11px] block mb-0.5">Performance Notice</strong>
                                    Enabling <code>-module-screen</code> invokes the local Tesseract binary and consumes noticeable CPU cycles. Use with caution during battery-operated laptop sessions.
                                </div>
                            </div>
                        </div>
                    </section>
                </ScrollReveal>

                {/* Section 2: Memory Layer (SQLite Schema) */}
                <ScrollReveal direction="up" delay={0.1}>
                    <section className="rounded-2xl border border-[#e5ded2] bg-[#f4efe4] overflow-hidden shadow-xs">
                        <div className="bg-[#ede6d8] border-b border-[#e5ded2] px-6 py-3 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#d6caba]"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-[#d6caba]"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-[#d6caba]"></span>
                                <h2 className="ml-2 font-mono text-xs font-bold uppercase tracking-wider text-[#2d5a3f]">
                                    2. Memory Layer (SQLite Schema)
                                </h2>
                            </div>
                            <span className="font-mono text-[10px] text-[#78716c] uppercase">SQL Spec</span>
                        </div>

                        <div className="p-6 sm:p-8 space-y-6">
                            <p className="text-sm text-[#44403c] leading-relaxed">
                                AXIOM relies on a deterministic memory layer to store context before AI evaluation. The schema ensures strict typing for telemetry events and audit trails.
                            </p>

                            <div className="rounded-xl border border-[#2d5a3f]/30 bg-[#202722] text-[#d4e2d4] p-5 font-mono text-xs overflow-x-auto shadow-inner">
                                <div className="text-[#7ba88a] text-[10px] mb-2">// memory.sql</div>
                                <pre><code>{`CREATE TABLE telemetry_events (
    id TEXT PRIMARY KEY,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    source TEXT NOT NULL, -- e.g., 'browser', 'shell', 'window_manager'
    payload JSON NOT NULL,
    processed BOOLEAN DEFAULT 0
);

CREATE TABLE behavior_evaluations (
    id TEXT PRIMARY KEY,
    event_id TEXT,
    axis_1_score REAL, -- Current Role Duties
    axis_2_score REAL, -- Personal Goal Alignment
    axis_3_score REAL, -- General Wellbeing
    intent_label TEXT,
    roast_generated BOOLEAN DEFAULT 0,
    FOREIGN KEY(event_id) REFERENCES telemetry_events(id)
);

CREATE INDEX idx_unprocessed_events ON telemetry_events(timestamp) WHERE processed = 0;`}</code></pre>
                            </div>
                        </div>
                    </section>
                </ScrollReveal>

                {/* Section 3: Local Ollama Initialization */}
                <ScrollReveal direction="up" delay={0.1}>
                    <section className="rounded-2xl border border-[#e5ded2] bg-[#f4efe4] overflow-hidden shadow-xs">
                        <div className="bg-[#ede6d8] border-b border-[#e5ded2] px-6 py-3 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#d6caba]"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-[#d6caba]"></span>
                                <span className="w-2.5 h-2.5 rounded-full bg-[#d6caba]"></span>
                                <h2 className="ml-2 font-mono text-xs font-bold uppercase tracking-wider text-[#2d5a3f]">
                                    3. Local Ollama Initialization &amp; Model Pull
                                </h2>
                            </div>
                            <span className="font-mono text-[10px] text-[#78716c] uppercase">Ollama Setup</span>
                        </div>

                        <div className="p-6 sm:p-8 space-y-6">
                            <p className="text-sm text-[#44403c] leading-relaxed">
                                AXIOM is powered by local quantized models via Ollama. We use a 3-billion parameter Qwen 2.5 model for rapid, low-thermal background evaluation.
                            </p>

                            <div className="space-y-3">
                                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#2d5a3f]">
                                    Pulling the Model
                                </h3>
                                <div className="rounded-xl border border-[#2d5a3f]/30 bg-[#202722] text-[#d4e2d4] p-5 font-mono text-xs overflow-x-auto shadow-inner">
                                    <pre><code>{`$ ollama pull qwen2.5:3b
pulling manifest
pulling 8a3423... 100% ▕████████████████████████████████████████▏ 1.7 GB
pulling 4a1323... 100% ▕████████████████████████████████████████▏ 12 KB
verifying sha256 digest
writing manifest
removing any unused layers
success`}</code></pre>
                                </div>
                            </div>

                            <div className="space-y-3 pt-2">
                                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#2d5a3f]">
                                    Starting the Local Inference Server
                                </h3>
                                <div className="rounded-xl border border-[#2d5a3f]/30 bg-[#202722] text-[#d4e2d4] p-5 font-mono text-xs overflow-x-auto shadow-inner">
                                    <div className="text-[#7ba88a] text-[10px] mb-2"># start-inference.sh</div>
                                    <pre><code>{`#!/bin/bash
export OLLAMA_HOST="127.0.0.1:11434"
export OLLAMA_MAX_VRAM="4G"

echo "[*] Starting Ollama server daemon..."
systemctl start ollama

echo "[*] Pre-loading Qwen 2.5 context..."
curl -X POST http://$OLLAMA_HOST/api/generate -d '{
  "model": "qwen2.5:3b",
  "prompt": "SYSTEM: Initialize AXIOM evaluation protocol.",
  "stream": false
}'

echo "[+] Inference layer online."`}</code></pre>
                                </div>
                            </div>
                        </div>
                    </section>
                </ScrollReveal>

                {/* Bottom Navigation */}
                <div className="pt-8 border-t border-[#e5ded2] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <Link
                        href="https://axiomos.rounakneema.in/"
                        className="text-xs font-semibold text-[#2d5a3f] hover:text-[#1c1917] transition-colors flex items-center gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Return to AXIOM OS Overview</span>
                    </Link>
                    <div className="flex items-center gap-4 text-xs font-mono text-[#57534e]">
                        <Link href="https://axiomos.rounakneema.in/architecture" className="hover:text-[#2d5a3f] transition-colors">
                            System Architecture &rarr;
                        </Link>
                        <Link href="https://axiomos.rounakneema.in/decisions" className="hover:text-[#2d5a3f] transition-colors">
                            Engineering Decisions &rarr;
                        </Link>
                    </div>
                </div>

            </div>
        </main>
    );
}

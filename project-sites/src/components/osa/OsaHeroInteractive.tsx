'use client';

import React, { useState, useRef } from 'react';
import {
  ShieldCheck,
  Activity,
  Lock,
  AlertTriangle,
  EyeOff,
  Server,
  WifiOff,
  CheckCircle2,
  Cpu,
  KeyRound,
  Layers,
} from 'lucide-react';

type TabId = 'anomaly' | 'secrets' | 'perimeter';

interface SecretSample {
  id: string;
  label: string;
  source: string;
  rawPrefix: string;
  rawRedactedTail: string;
  maskedToken: string;
  scs: number;
  entropy: string;
  hmac: string;
  contextSignal: string;
}

const SECRET_SAMPLES: SecretSample[] = [
  {
    id: 'aws',
    label: 'AWS Access Key',
    source: 'checkout-api / stdout',
    rawPrefix: 'aws_access_key_id=',
    rawRedactedTail: 'AKIAIOSFODNN7EXAMPLE',
    maskedToken: '[REDACTED:SEC-4821:SCS=96]',
    scs: 96,
    entropy: '4.62 bits/char',
    hmac: 'hmac:8f3c...91a2',
    contextSignal: 'Key assignment + AKIA prefix match',
  },
  {
    id: 'jwt',
    label: 'Bearer JWT',
    source: 'auth-gateway / access.log',
    rawPrefix: 'Authorization: Bearer ',
    rawRedactedTail: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    maskedToken: '[REDACTED:SEC-7104:SCS=93]',
    scs: 93,
    entropy: '5.14 bits/char',
    hmac: 'hmac:2a19...c40e',
    contextSignal: 'Bearer header + 3-segment Base64 structure',
  },
  {
    id: 'db',
    label: 'PostgreSQL URI',
    source: 'worker-sync / app.log',
    rawPrefix: 'DATABASE_URL=postgres://admin:',
    rawRedactedTail: 's3cr3tP@ss99@10.0.4.12:5432/prod',
    maskedToken: 'postgres://admin:[REDACTED:SEC-9012:SCS=98]@10.0.4.12:5432/prod',
    scs: 98,
    entropy: '4.89 bits/char',
    hmac: 'hmac:d77b...33f1',
    contextSignal: 'URI credential slot + high password entropy',
  },
];

const BASELINE_BARS = [
  { label: '09:00', value: 18, z: 0.4, alert: false },
  { label: '10:00', value: 24, z: 0.8, alert: false },
  { label: '11:00', value: 21, z: 0.6, alert: false },
  { label: '12:00', value: 29, z: 1.1, alert: false },
  { label: '13:00', value: 22, z: 0.7, alert: false },
  { label: '14:00', value: 94, z: 4.2, alert: true },
  { label: '14:15', value: 48, z: 2.3, alert: false },
];

const INGEST_SOURCES = [
  { name: 'auth.log', rate: '24.8k/s', status: 'Synced' },
  { name: 'k8s-audit', rate: '31.4k/s', status: 'Synced' },
  { name: 'nginx-ingress', rate: '28.1k/s', status: 'Synced' },
  { name: 'docker-daemon', rate: '12.6k/s', status: 'Synced' },
  { name: 'windows-event', rate: '7.3k/s', status: 'Synced' },
];

export function OsaHeroInteractive() {
  const [activeTab, setActiveTab] = useState<TabId>('anomaly');
  const [zThreshold, setZThreshold] = useState<number>(3.5);
  const [selectedSecretId, setSelectedSecretId] = useState<string>('aws');
  const [showRaw, setShowRaw] = useState<boolean>(false);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'anomaly', label: 'Behavioral Engine', icon: <Activity className="w-3.5 h-3.5" /> },
    { id: 'secrets', label: 'Secret Shield', icon: <EyeOff className="w-3.5 h-3.5" /> },
    { id: 'perimeter', label: 'Air-Gap Telemetry', icon: <WifiOff className="w-3.5 h-3.5" /> },
  ];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % tabs.length;
      setActiveTab(tabs[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + tabs.length) % tabs.length;
      setActiveTab(tabs[prev].id);
      tabRefs.current[prev]?.focus();
    }
  };

  const activeSecret = SECRET_SAMPLES.find((s) => s.id === selectedSecretId) ?? SECRET_SAMPLES[0];

  return (
    <div className="w-full rounded-2xl border border-zinc-800 bg-[#0d1017]/95 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden">
      {/* Window Chrome & Air-Gap Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#121620] border-b border-zinc-800/90">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffb800]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="font-mono text-[11px] font-semibold tracking-wider text-zinc-300 uppercase">
            OSA Local Audit Console
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-mono text-[10px] font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            0 B/s Outbound
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-800/80 border border-zinc-700/70 text-zinc-300 font-mono text-[10px]">
            v1.4.2-go
          </span>
        </div>
      </div>

      {/* Accessible Tab Bar */}
      <div
        role="tablist"
        aria-label="OSA capability views"
        className="flex border-b border-zinc-800/90 bg-[#0a0d13] px-2 overflow-x-auto"
      >
        {tabs.map((tab, idx) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`osa-tab-${tab.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`relative flex items-center gap-2 px-4 py-3 text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb800] ${
                selected ? 'text-[#ffb800] font-semibold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {selected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2 bottom-0 border-b-2 border-[#ffb800]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Panel 1: Behavioral Engine (Z-Score + Markov) */}
      <div
        role="tabpanel"
        aria-labelledby="osa-tab-anomaly"
        hidden={activeTab !== 'anomaly'}
        className="p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
              Rolling Window Baseline
            </div>
            <div className="text-sm font-semibold text-white">
              Privilege Escalation &amp; Auth Spike Detection
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-[#121620] p-1 rounded-lg border border-zinc-800">
            <span className="text-[10px] font-mono text-zinc-400 px-2">Z-Threshold:</span>
            {[2.0, 3.5, 4.0].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setZThreshold(val)}
                className={`px-2 py-1 rounded text-[11px] font-mono transition-colors ${
                  zThreshold === val
                    ? 'bg-[#ffb800] text-black font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {val.toFixed(1)}σ
              </button>
            ))}
          </div>
        </div>

        {/* Visual Z-Score Bar Chart */}
        <div className="rounded-xl bg-[#080a0f] border border-zinc-800/80 p-4">
          <div className="flex items-end justify-between gap-2 h-32 pt-4">
            {BASELINE_BARS.map((bar) => {
              const triggered = bar.z >= zThreshold;
              return (
                <div key={bar.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div className="text-[10px] font-mono text-zinc-500">
                    {triggered ? (
                      <span className="text-red-400 font-bold">{bar.z}σ</span>
                    ) : (
                      <span>{bar.z}σ</span>
                    )}
                  </div>
                  <div
                    className={`w-full max-w-[34px] rounded-t-md transition-all duration-300 ${
                      triggered
                        ? 'bg-gradient-to-t from-red-600 to-[#ffb800] shadow-[0_0_16px_rgba(239,68,68,0.4)]'
                        : 'bg-zinc-700/70 hover:bg-zinc-600/80'
                    }`}
                    style={{ height: `${bar.value}%` }}
                  />
                  <span className="text-[10px] font-mono text-zinc-500">{bar.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detected Anomaly Summary Card */}
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-red-500/15 text-red-400 shrink-0 mt-0.5">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-white">Anomalous Sequence Flagged</span>
                <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-mono text-[10px] font-semibold">
                  Z-Score 4.2σ
                </span>
                <span className="px-2 py-0.5 rounded bg-[#ffb800]/15 text-[#ffb800] font-mono text-[10px] font-semibold">
                  Markov p=0.03
                </span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Unusual transition from <code className="text-zinc-200">nginx-worker</code> to{' '}
                <code className="text-zinc-200">sudo /bin/sh</code> on host{' '}
                <code className="text-zinc-200">10.0.4.18</code>.
              </p>
            </div>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <div className="text-[10px] font-mono uppercase text-zinc-500">Inference</div>
            <div className="text-sm font-mono font-bold text-emerald-400">142 ms</div>
          </div>
        </div>
      </div>

      {/* Panel 2: Secret Shield (SCS) */}
      <div
        role="tabpanel"
        aria-labelledby="osa-tab-secrets"
        hidden={activeTab !== 'secrets'}
        className="p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
              In-Flight Log Sanitization
            </div>
            <div className="text-sm font-semibold text-white">
              Secret Confidence Score (SCS) Pipeline
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {SECRET_SAMPLES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => setSelectedSecretId(sample.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-colors ${
                  selectedSecretId === sample.id
                    ? 'bg-[#ffb800]/15 border-[#ffb800] text-[#ffb800] font-semibold'
                    : 'bg-[#121620] border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        {/* Before / After Redaction Card */}
        <div className="rounded-xl bg-[#080a0f] border border-zinc-800/90 p-4 space-y-4">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-mono text-zinc-400">
              Source: <span className="text-zinc-200">{activeSecret.source}</span>
            </span>
            <button
              type="button"
              onClick={() => setShowRaw((prev) => !prev)}
              className="text-[11px] font-mono text-[#ffb800] hover:underline"
            >
              {showRaw ? 'Show Masked Output' : 'Preview Unmasked Input'}
            </button>
          </div>

          <div className="p-3.5 rounded-lg bg-[#11151f] border border-zinc-800 font-mono text-xs break-all leading-relaxed">
            {showRaw ? (
              <span className="text-red-300">
                <span className="text-zinc-400">{activeSecret.rawPrefix}</span>
                {activeSecret.rawRedactedTail}
              </span>
            ) : (
              <span className="text-emerald-300">
                {activeSecret.id === 'db' ? (
                  activeSecret.maskedToken
                ) : (
                  <>
                    <span className="text-zinc-400">{activeSecret.rawPrefix}</span>
                    {activeSecret.maskedToken}
                  </>
                )}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="p-2.5 rounded-lg bg-[#121620] border border-zinc-800/80">
              <div className="text-[10px] font-mono uppercase text-zinc-500">SCS Score</div>
              <div className="text-sm font-mono font-bold text-[#ffb800]">{activeSecret.scs} / 100</div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#121620] border border-zinc-800/80">
              <div className="text-[10px] font-mono uppercase text-zinc-500">Entropy</div>
              <div className="text-sm font-mono font-bold text-white">{activeSecret.entropy}</div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#121620] border border-zinc-800/80">
              <div className="text-[10px] font-mono uppercase text-zinc-500">Lineage ID</div>
              <div className="text-xs font-mono font-semibold text-emerald-400 truncate">
                {activeSecret.hmac}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#121620] border border-zinc-800/80">
              <div className="text-[10px] font-mono uppercase text-zinc-500">Action</div>
              <div className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
                <Lock className="w-3 h-3" /> Sealed
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <KeyRound className="w-3.5 h-3.5 text-[#ffb800] shrink-0" />
          <span>
            Signal: <span className="text-zinc-200">{activeSecret.contextSignal}</span>. Plaintext stored only in local encrypted SQLite vault.
          </span>
        </div>
      </div>

      {/* Panel 3: Air-Gap Telemetry */}
      <div
        role="tabpanel"
        aria-labelledby="osa-tab-perimeter"
        hidden={activeTab !== 'perimeter'}
        className="p-5 sm:p-6 space-y-5"
      >
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-[#080a0f] border border-zinc-800">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-zinc-500 mb-1">
              <Cpu className="w-3 h-3 text-[#ffb800]" /> Memory
            </div>
            <div className="text-lg font-mono font-bold text-white">38.4 MB</div>
            <div className="text-[10px] text-emerald-400 font-mono">Under 45 MB cap</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080a0f] border border-zinc-800">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-zinc-500 mb-1">
              <Layers className="w-3 h-3 text-[#ffb800]" /> Throughput
            </div>
            <div className="text-lg font-mono font-bold text-white">104.2k/s</div>
            <div className="text-[10px] text-zinc-400 font-mono">Aho-Corasick O(N)</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080a0f] border border-zinc-800">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-zinc-500 mb-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" /> Network
            </div>
            <div className="text-lg font-mono font-bold text-emerald-400">0 B/s</div>
            <div className="text-[10px] text-zinc-400 font-mono">Air-gap enforced</div>
          </div>
        </div>

        <div className="rounded-xl bg-[#080a0f] border border-zinc-800 divide-y divide-zinc-800/70">
          {INGEST_SOURCES.map((src) => (
            <div key={src.name} className="px-4 py-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <Server className="w-3.5 h-3.5 text-zinc-500" />
                <span className="font-mono text-zinc-200">{src.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-zinc-400">{src.rate}</span>
                <span className="inline-flex items-center gap-1 text-emerald-400 font-mono text-[11px]">
                  <CheckCircle2 className="w-3 h-3" /> {src.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

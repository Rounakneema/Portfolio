import { Metadata } from 'next';
import Link from 'next/link';
import { getProjectBySlug } from '@/lib/projects';
import { ProjectJsonLd } from '@/components/ProjectJsonLd';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/shared/ScrollReveal';
import { SearchableFaq } from '@/components/shared/SearchableFaq';
import { projectFaqs } from '@/lib/projectFaqs';
import { ProjectEmailIntake } from '@/components/ProjectEmailIntake';
import { OsaHeroInteractive } from '@/components/osa/OsaHeroInteractive';
import {
  ShieldCheck,
  Activity,
  GitBranch,
  Lock,
  Cpu,
  Layers,
  ArrowRight,
  CheckCircle2,
  FileCode2,
  Compass,
  BookOpen,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'OSA | Offline Security Auditor for Air-Gapped Environments',
  description:
    'Single-binary Go security auditor and Kubernetes sidecar for air-gapped environments. Detects behavioral anomalies via Z-Score and Markov Chains and masks leaked secrets in under 200ms with zero outbound telemetry.',
  keywords: [
    'air-gapped security auditing',
    'offline security auditor',
    'Go security tool',
    'Z-Score log analytics',
    'Markov chain anomaly detection',
    'Kubernetes secret masking sidecar',
  ],
  alternates: { canonical: 'https://osa.rounakneema.in' },
};

const CAPABILITIES = [
  {
    code: '01 / RUNTIME',
    badge: 'Single Go Binary',
    title: 'Zero-Dependency Execution',
    description:
      'Compiles into a self-contained static binary with no JVM, Python runtime, or external Elastic cluster. Runs under 45 MB of RAM on commodity or hardened hosts.',
    metricLabel: 'Footprint',
    metricValue: '0 external deps · <45 MB RAM',
    icon: Cpu,
  },
  {
    code: '02 / STATISTICS',
    badge: 'Rolling Windows',
    title: 'Z-Score Outlier Detection',
    description:
      'Computes rolling statistical baselines from local log history to flag authentication bursts, 401 spikes, and off-hour access deviations without cloud rules.',
    metricLabel: 'Pipeline Latency',
    metricValue: '<200ms end-to-end analysis',
    icon: Activity,
  },
  {
    code: '03 / SEQUENCES',
    badge: 'Transition Matrices',
    title: 'Markov Behavioral Modeling',
    description:
      'Models first-order state transitions across login events and process calls. Flags unlikely jumps such as a web worker spawning a privilege escalation shell.',
    metricLabel: 'Signal Quality',
    metricValue: '38% fewer false positives',
    icon: GitBranch,
  },
  {
    code: '04 / REDACTION',
    badge: 'Aho-Corasick + ML',
    title: 'Secret Confidence Score (SCS)',
    description:
      'Filters non-sensitive lines in O(N) linear time, then scores candidate tokens using Shannon entropy, contextual proximity, and 600+ regex patterns before disk write.',
    metricLabel: 'Throughput',
    metricValue: '100,000+ lines/sec per node',
    icon: Lock,
  },
  {
    code: '05 / FORENSICS',
    badge: 'HMAC Fingerprints',
    title: 'Keyed Secret Lineage',
    description:
      'Replaces leaked credentials with deterministic references while storing encrypted originals in a local SQLite vault, letting teams trace secret sprawl without plaintext exposure.',
    metricLabel: 'Audit Safety',
    metricValue: 'Zero plaintext in log sinks',
    icon: ShieldCheck,
  },
  {
    code: '06 / KUBERNETES',
    badge: 'Admission Webhook',
    title: 'Zero-Config Sidecar Injection',
    description:
      'A Mutating Admission Webhook attaches the LogShield sidecar automatically to Pods in labeled namespaces, sanitizing stdout and shared log volumes with zero app changes.',
    metricLabel: 'Integration',
    metricValue: 'Namespace label activation',
    icon: Layers,
  },
];

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Multi-Source Ingest',
    detail: 'Streams auth.log, syslog, Nginx, Docker, Kubernetes audit, and Windows Event logs in real time or historical batch mode.',
    tag: '5+ Native Sources',
  },
  {
    step: '02',
    title: 'Linear Pre-Filter',
    detail: 'Decodes nested JSON, URLs, and Base64, then runs an Aho-Corasick automaton to skip safe lines in O(N) time.',
    tag: '92% CPU Saved',
  },
  {
    step: '03',
    title: 'Score & Baseline',
    detail: 'Evaluates Z-Score variance, Markov transition probability, and Secret Confidence Score (0-100) locally in memory.',
    tag: '<200ms Window',
  },
  {
    step: '04',
    title: 'Mask & Seal Locally',
    detail: 'Redacts high-confidence secrets, writes HMAC lineage tags, and commits forensic reports to local encrypted storage.',
    tag: '0 Bytes Outbound',
  },
];

const ROADMAP = [
  {
    version: 'v0',
    title: 'Offline Log Auditor',
    detail: 'Static Go binary with dual-mode batch and streaming log ingestion.',
    status: 'STABLE',
    tone: 'emerald',
  },
  {
    version: 'v1',
    title: 'Behavioral Detection Engines',
    detail: 'Rolling Z-Score outlier detection and first-order Markov transition matrices.',
    status: 'IMPLEMENTED',
    tone: 'emerald',
  },
  {
    version: 'v2',
    title: 'Secret Confidence Score (SCS)',
    detail: 'Aho-Corasick pre-filter, proximity context engine, and HMAC lineage vault.',
    status: 'ACTIVE',
    tone: 'amber',
  },
  {
    version: 'v3',
    title: 'Kubernetes Native Sidecar',
    detail: 'Mutating Admission Webhook with ephemeral self-signed TLS and Fluent Bit sink.',
    status: 'IN PROGRESS',
    tone: 'zinc',
  },
];

export default function OSAPage() {
  const project = getProjectBySlug('osa');
  if (!project) return <div>Project not found</div>;

  return (
    <main className="bg-[#07090d] text-zinc-200 font-sans selection:bg-[#ffb800] selection:text-black overflow-x-hidden">
      <ProjectJsonLd slug="osa" />

      {/* ========================================================= */}
      {/* HERO STAGE: PRODUCT SHOWCASE + INTERACTIVE CONSOLE        */}
      {/* ========================================================= */}
      <section className="relative isolate border-b border-zinc-800/80 bg-[#07090d] py-12 lg:py-20 overflow-hidden">
        {/* Subtle atmospheric glow */}
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[#ffb800]/[0.06] blur-3xl pointer-events-none -z-10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 right-1/6 w-[460px] h-[460px] rounded-full bg-emerald-500/[0.05] blur-3xl pointer-events-none -z-10"
        />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
            {/* Left Column: Value Proposition & CTAs */}
            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal direction="up" delay={0.05}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffb800]/10 border border-[#ffb800]/25 text-[#ffb800] font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ffb800]" />
                  Engineering Showcase · Air-Gapped Security
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold tracking-tight text-white leading-[1.06]">
                  Security Analytics.{' '}
                  <span className="text-[#ffb800]">Zero Network.</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.15}>
                <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-lg">
                  Built by Rounak Neema for isolated perimeters where cloud SIEMs cannot reach. OSA ingests multi-source logs, masks leaked credentials in-flight, and flags behavioral anomalies in under 200ms from a single Go binary.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/architecture"
                    className="px-5 py-3 bg-[#ffb800] hover:bg-[#e5a600] text-black font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_0_24px_rgba(255,184,0,0.2)] flex items-center gap-2"
                  >
                    <span>Explore Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href="#capabilities"
                    className="px-5 py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 font-mono font-semibold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center gap-2"
                  >
                    <span>Capabilities</span>
                  </a>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.25}>
                <div className="pt-4 border-t border-zinc-800/90 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />0 External Deps
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#ffb800]" />&lt;200ms Pipeline
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />0 Bytes Outbound
                  </span>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Interactive Audit Console */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="up" delay={0.25}>
                <OsaHeroInteractive />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 01: CORE CAPABILITIES                             */}
      {/* ========================================================= */}
      <section id="capabilities" className="py-20 lg:py-24 border-b border-zinc-800/80 bg-[#080b10]">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal direction="up" delay={0.05}>
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#ffb800] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#ffb800]" />
              <span>01 / Core Capabilities</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
              <div className="lg:col-span-7">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                  Forensic depth and secret hygiene inside one static binary.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                  Replace heavy JVM-based log stacks in restricted environments with deterministic statistical detection and in-flight secret redaction.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <StaggerItem key={cap.code}>
                  <div className="h-full p-6 rounded-2xl border border-zinc-800/90 bg-[#0d1017] hover:border-[#ffb800]/60 transition-all duration-300 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-semibold text-[#ffb800] bg-[#ffb800]/10 px-2.5 py-0.5 rounded-md border border-[#ffb800]/20">
                          {cap.code}
                        </span>
                        <span className="text-[11px] font-mono text-zinc-500">{cap.badge}</span>
                      </div>
                      <div className="flex items-center gap-2.5 pt-1">
                        <Icon className="w-4 h-4 text-[#ffb800] shrink-0" />
                        <h3 className="text-lg font-bold tracking-tight text-white">{cap.title}</h3>
                      </div>
                      <p className="text-zinc-400 text-sm leading-relaxed">{cap.description}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#07090d] border border-zinc-800/90 text-xs font-mono">
                      <span className="block text-[10px] uppercase tracking-wider text-zinc-500 mb-0.5">
                        {cap.metricLabel}
                      </span>
                      <span className="text-emerald-400 font-semibold">{cap.metricValue}</span>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 02: CHALLENGE, SOLUTION & PIPELINE WORKFLOW       */}
      {/* ========================================================= */}
      <section className="py-20 lg:py-24 border-b border-zinc-800/80 bg-[#07090d]">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <ScrollReveal direction="up" delay={0.05}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-8 rounded-2xl border border-zinc-800 bg-[#0d1017] space-y-4">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-red-400">
                  The Engineering Challenge
                </span>
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  Why standard SIEMs fail in air-gapped zones
                </h2>
                <p className="text-zinc-400 leading-relaxed">
                  {project.challenge} Cloud-hosted anomaly detectors cannot receive telemetry from classified networks, and deploying full Elasticsearch or Spark clusters on edge nodes consumes gigabytes of RAM.
                </p>
              </div>

              <div className="p-8 rounded-2xl border border-zinc-800 bg-[#0d1017] space-y-4">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-emerald-400">
                  The Engineering Solution
                </span>
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  Deterministic local-first auditing &amp; secret masking
                </h2>
                <p className="text-zinc-300 leading-relaxed">
                  {project.solution} By pairing an Aho-Corasick linear pre-filter with Z-Score variance and Markov transition matrices, OSA catches real threats and redacts leaked secrets before logs ever reach disk.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* 4-Stage Pipeline */}
          <ScrollReveal direction="up" delay={0.1}>
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#ffb800] block mb-2">
                    02 / Execution Pipeline
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    From raw log stream to sealed forensic audit
                  </h2>
                </div>
                <span className="text-xs font-mono text-zinc-400">
                  Deterministic inference · No LLM latency
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PIPELINE_STAGES.map((stage) => (
                  <div
                    key={stage.step}
                    className="p-6 rounded-2xl border border-zinc-800 bg-[#0d1017] flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#ffb800]">
                          STEP {stage.step}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                          {stage.tag}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white">{stage.title}</h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 03: ROADMAP & TECHNICAL DEEP-DIVES                */}
      {/* ========================================================= */}
      <section className="py-20 lg:py-24 border-b border-zinc-800/80 bg-[#080b10]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Roadmap */}
          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal direction="up" delay={0.05}>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#ffb800] block mb-2">
                03 / Engineering Roadmap
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Milestone progression
              </h2>
            </ScrollReveal>

            <div className="space-y-3">
              {ROADMAP.map((item) => {
                const borderColor =
                  item.tone === 'emerald'
                    ? 'border-l-emerald-500'
                    : item.tone === 'amber'
                    ? 'border-l-[#ffb800]'
                    : 'border-l-zinc-600';
                const badgeColor =
                  item.tone === 'emerald'
                    ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                    : item.tone === 'amber'
                    ? 'text-[#ffb800] bg-[#ffb800]/10 border-[#ffb800]/20'
                    : 'text-zinc-400 bg-zinc-800/80 border-zinc-700';

                return (
                  <div
                    key={item.version}
                    className={`p-4 rounded-xl border border-zinc-800 border-l-4 ${borderColor} bg-[#0d1017] flex items-start justify-between gap-4`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-zinc-500">{item.version}</span>
                        <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      </div>
                      <p className="text-xs text-zinc-400">{item.detail}</p>
                    </div>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded border font-mono text-[10px] font-semibold uppercase ${badgeColor}`}
                    >
                      {item.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dedicated Subpage Links */}
          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal direction="up" delay={0.05}>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#ffb800] block mb-2">
                04 / Technical Specifications
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Inspect the internals
              </h2>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                Low-level diagrams, benchmark traces, Kubernetes admission manifests, and algorithmic trade-offs live on dedicated engineering subpages.
              </p>
            </ScrollReveal>

            <div className="space-y-3">
              <Link
                href="/architecture"
                className="group p-5 rounded-xl border border-zinc-800 bg-[#0d1017] hover:border-[#ffb800]/60 transition-all flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-[#ffb800]/10 text-[#ffb800] shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-[#ffb800] transition-colors">
                      Architecture &amp; SCS Topology
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Mutating Admission Webhook, Aho-Corasick fast-path, SecretLineage HMAC, and session trace evidence.
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#ffb800] group-hover:translate-x-1 transition-all shrink-0" />
              </Link>

              <Link
                href="/decisions"
                className="group p-5 rounded-xl border border-zinc-800 bg-[#0d1017] hover:border-[#ffb800]/60 transition-all flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                    <FileCode2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-[#ffb800] transition-colors">
                      Engineering Decisions &amp; Trade-Offs
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Why we chose Aho-Corasick over raw regex, deterministic ML over LLMs, and ephemeral self-signed TLS.
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#ffb800] group-hover:translate-x-1 transition-all shrink-0" />
              </Link>

              <Link
                href="/docs"
                className="group p-5 rounded-xl border border-zinc-800 bg-[#0d1017] hover:border-[#ffb800]/60 transition-all flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-zinc-800 text-zinc-200 shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-[#ffb800] transition-colors">
                      Docs, CRDs &amp; Daemon Traces
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      OSAPolicy CRD schema, sidecar injection webhook YAML, and offline daemon boot logs.
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#ffb800] group-hover:translate-x-1 transition-all shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 04: SEARCHABLE SEO FAQS & EMAIL INTAKE            */}
      {/* ========================================================= */}
      <section className="py-20 lg:py-24 bg-[#07090d]">
        <div className="max-w-5xl mx-auto px-6 md:px-10 space-y-16">
          <SearchableFaq
            items={projectFaqs.osa}
            theme="dark"
            accentColor="#ffb800"
            title="Frequently Asked Questions"
            eyebrow="SECURITY KNOWLEDGE BASE · SEARCHABLE FAQ"
            projectName="OSA"
          />

          <ProjectEmailIntake slug="osa" projectName="OSA" isLight={false} />
        </div>
      </section>
    </main>
  );
}

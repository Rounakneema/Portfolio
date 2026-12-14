"use client";
import { Navbar } from "./portfolio/layout/Navbar";
import { Footer } from "./portfolio/layout/Footer";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Cloud,
  Network,
  FileSearch,
  GitPullRequest,
} from "lucide-react";
import { useState } from "react";
import { track } from "@vercel/analytics";

const work = [
  {
    title: "PipelineForge",
    slug: "pipelineforge",
    icon: Cloud,
    color: "#2563eb",
    copy: "Follow a code change from GitHub Actions to a Kubernetes deployment with GitOps.",
  },
  {
    title: "MetroMind",
    slug: "metromind",
    icon: FileSearch,
    color: "#0369a1",
    copy: "Explore how a hackathon team turned scattered metro documents into searchable answers.",
  },
  {
    title: "Revealr",
    slug: "revealr",
    icon: Network,
    color: "#047857",
    copy: "See how I used Go to build an inventory of devices and services on a network.",
  },
];

function Stack({ index }: { index: number }) {
  const { icon: Icon, color } = work[index];
  return (
    <svg
      viewBox="0 0 540 396"
      aria-hidden="true"
      className="w-full"
      style={{ color }}
    >
      <defs>
        <radialGradient id="halo">
          <stop stopColor="currentColor" stopOpacity=".16" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="edge">
          <stop stopColor="currentColor" />
          <stop offset=".04" stopColor="#18181b" />
          <stop offset=".46" stopColor="#52525b" />
          <stop offset=".5" stopColor="currentColor" />
          <stop offset=".54" stopColor="#27272a" />
          <stop offset=".96" stopColor="#09090b" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
        <linearGradient id="glass" x2=".75" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".28" stopColor="currentColor" />
          <stop offset=".75" stopColor="#1e293b" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
        <pattern id="mesh" width="64" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M0 16 32 0 64 16 32 32Z"
            fill="none"
            stroke="currentColor"
            opacity=".17"
          />
        </pattern>
        <path
          id="tile"
          d="M114 0Q98 -8 114 -16L254 -86Q270 -94 286 -86L426 -16Q442 -8 426 0L286 70Q270 78 254 70Z"
        />
      </defs>
      <ellipse cx="270" cy="210" rx="269" ry="202" fill="url(#halo)" />
      <rect
        y="105"
        width="540"
        height="290"
        fill="url(#mesh)"
        style={{
          maskImage: "radial-gradient(ellipse, black 34%,transparent 72%)",
        }}
      />
      {[1, -1].map((d) => (
        <g
          key={d}
          transform={d === 1 ? "" : "translate(540 0) scale(-1 1)"}
          fill="currentColor"
        >
          {["M153 213 57 165V99", "M196 270 88 324H30", "M128 220 28 270"].map(
            (p, i) => (
              <path
                key={p}
                d={p}
                stroke="currentColor"
                opacity=".7"
                strokeDasharray={i === 2 ? "4 5" : undefined}
                fill="none"
              />
            ),
          )}
          {[
            [57, 99],
            [30, 324],
            [28, 270],
          ].map(([x, y]) => (
            <g key={x}>
              <circle cx={x} cy={y} r="14" fill="url(#halo)" />
              <circle cx={x} cy={y} r="4" stroke="white" />
            </g>
          ))}
        </g>
      ))}
      {[282, 210, 138].map((y, i) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <use
            href="#tile"
            y="26"
            fill="currentColor"
            style={{ filter: "blur(12px)" }}
          />
          <path
            d="M106 -8V16Q106 21 114 25L254 95Q270 103 286 95L426 25Q434 21 434 16V-8Z"
            fill="url(#edge)"
            stroke="currentColor"
          />
          <use
            href="#tile"
            fill={i === 2 ? "url(#glass)" : "#f4f4f5"}
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <use
            href="#tile"
            transform="translate(27 0) scale(.9)"
            fill="url(#halo)"
            stroke="currentColor"
          />
          {[0, 1, 2].map((n) => (
            <circle
              key={n}
              cx={128 + n * 12}
              cy={17 + n * 6}
              r="3"
              fill={n ? "white" : "#4ade80"}
            />
          ))}
          <path
            d="M315 61 412 13"
            stroke="currentColor"
            strokeWidth="4"
            strokeDasharray="2 4"
          />
        </g>
      ))}
      <g
        key={index}
        transform="translate(270 128) scale(1 .66) rotate(-27)"
        className="motion-safe:animate-[pulse_4s_ease-in-out_infinite]"
      >
        <Icon x="-63" y="-63" size={126} strokeWidth="1.65" color="white" />
      </g>
    </svg>
  );
}

const action =
  "inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 px-3 sm:px-5 py-3.5 font-bold transition hover:border-black hover:-translate-y-0.5";
type Question = { name: string; acceptedAnswer: { text: string } };
export function HubClient({ questions }: { questions: Question[] }) {
  const [index, setIndex] = useState(0);
  const [query, setQuery] = useState("");
  const project = work[index];
  const results = questions.filter((q) =>
    (q.name + " " + q.acceptedAnswer.text)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  function change(step: number) {
    const next = (index + step + work.length) % work.length;
    setIndex(next);
    track("Homepage preview", { project: work[next].slug });
  }
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      <Navbar />
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 pt-16">
        <main>
          <section className="grid items-center gap-9 py-14 lg:grid-cols-[1.08fr_1fr] lg:py-12">
            <div>
              <Link
                href="#hiring"
                className="inline-flex items-center gap-2 rounded-full bg-green-50 border border-green-200 px-3 py-1 text-xs font-mono uppercase tracking-wide text-green-700 hover:underline"
              >
                <span className="size-2 rounded-full bg-green-500" />
                Open to six-month internships
              </Link>
              <h1 className="my-6 text-[clamp(3.6rem,8.2vw,7rem)] leading-[.94] font-black tracking-tighter">
                ROUNAK
                <br />
                NEEMA
              </h1>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                DevOps &amp; Cloud Engineering
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-gray-600">
                I build secure deployment pipelines, cloud infrastructure and
                backend tools in Go.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm sm:text-base">
                <Link
                  onClick={() =>
                    track("Homepage CTA", { destination: "projects" })
                  }
                  href="/projects"
                  className={action + " bg-black text-white hover:bg-blue-600"}
                >
                  Explore projects <ArrowRight size={18} />
                </Link>
                <a
                  onClick={() =>
                    track("Homepage CTA", { destination: "portfolio" })
                  }
                  href="/portfolio"
                  className={action}
                >
                  View portfolio <ArrowUpRight size={18} />
                </a>
              </div>
              <Link
                href="/open-source"
                className="mt-7 inline-flex items-center gap-2 text-sm text-gray-700 hover:underline"
              >
                <GitPullRequest size={17} className="text-blue-600" /> Merged
                contribution · SPQR #1992 <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="relative mx-auto w-full max-w-xl @container">
              <Link
                href={"/projects/" + project.slug}
                onClick={() =>
                  track("Homepage case study", { project: project.slug })
                }
                className="group block"
              >
                <div className="transition-transform duration-500 motion-safe:group-hover:-translate-y-2">
                  <Stack index={index} />
                </div>
                <div
                  className="relative rounded-2xl border border-gray-200 bg-gray-50 group-hover:border-blue-500 p-5 sm:p-6"
                  aria-live="polite"
                >
                  <p
                    className="font-mono text-[10px] uppercase tracking-widest sm:text-xs"
                    style={{ color: project.color }}
                  >
                    Featured project &nbsp; 0{index + 1} / 03
                  </p>
                  <h3 className="mt-3 flex items-center gap-2 text-2xl font-bold tracking-tight group-hover:underline">
                    {project.title}
                    <ArrowUpRight size={22} />
                  </h3>
                  <p className="mt-2 min-h-12 text-base leading-6 text-gray-600">
                    {project.copy}
                  </p>
                </div>
              </Link>
              <div className="absolute right-4 top-[calc(73.333cqw+14px)] flex gap-2">
                {[-1, 1].map((step) => (
                  <button
                    key={step}
                    aria-label={step < 0 ? "Previous project" : "Next project"}
                    onClick={() => change(step)}
                    className="cursor-pointer rounded-full border border-gray-300 p-2 hover:bg-white"
                  >
                    {step < 0 ? (
                      <ArrowLeft size={18} />
                    ) : (
                      <ArrowRight size={18} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </section>
          <section id="hiring" aria-labelledby="homepage-hiring" className="mb-4 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-blue-200 bg-blue-50 px-6 py-8 scroll-mt-24 sm:px-9">
            <div>
              <p className="mb-2 text-sm font-bold text-blue-800">Internship and campus placement</p>
              <h2 id="homepage-hiring" className="mb-2 text-3xl font-black tracking-tight">
                Hiring for your team?
              </h2>
              <p className="text-gray-600">
                Six-month DevOps, cloud, or SRE internship · NMIMS, June 2027 · Open to relocation across India
              </p>
            </div>
            <Link className={action + " bg-black text-white hover:bg-blue-600"} href="/hire">
              View hiring profile <ArrowUpRight size={18} />
            </Link>
            <div className="flex w-full flex-wrap gap-5 text-sm text-blue-600">
              <a download href="/resume-sre.pdf">
                ↓ DevOps résumé
              </a>
              <a download href="/resume-cybersec.pdf">
                ↓ Cybersecurity résumé
              </a>
              <Link className="font-semibold hover:underline" href="/contact">
                Contact about hiring ↗
              </Link>
              <Link className="font-semibold hover:underline" href="/freelance">
                Freelance services ↗
              </Link>
            </div>
          </section>
          <section
            id="faq"
            className="grid items-start gap-8 py-16 md:grid-cols-[1fr_2fr]"
          >
            <div>
              <h2 className="text-3xl font-black tracking-tighter">
                COMMON QUESTIONS
              </h2>
              <input
                type="search"
                aria-label="Search questions"
                placeholder="Search questions"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="mt-5 w-full rounded-lg border border-gray-300 p-3"
              />
            </div>
            <div>
              {results.map((q) => (
                <details className="border-b border-gray-200 py-4" key={q.name}>
                  <summary className="cursor-pointer">{q.name}</summary>
                  <p className="mt-3 leading-relaxed text-gray-600">
                    {q.acceptedAnswer.text}
                  </p>
                </details>
              ))}
              {!results.length && (
                <p>No matches. Try “cloud” or “internship”.</p>
              )}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}

"use client";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Cloud,
  Network,
  FileSearch,
  GitPullRequest,
  Github,
  Linkedin,
  Menu,
  X,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import { track } from "@vercel/analytics";

const work = [
  {
    title: "PipelineForge",
    slug: "pipelineforge",
    icon: Cloud,
    color: "#a78bfa",
    copy: "Follow a code change from GitHub Actions to a Kubernetes deployment with GitOps.",
  },
  {
    title: "MetroMind",
    slug: "metromind",
    icon: FileSearch,
    color: "#51d9fa",
    copy: "Explore how a hackathon team turned scattered metro documents into searchable answers.",
  },
  {
    title: "Revealr",
    slug: "revealr",
    icon: Network,
    color: "#50e2ba",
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
          <stop stopColor="currentColor" stopOpacity=".48" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="edge">
          <stop stopColor="currentColor" />
          <stop offset=".04" stopColor="#262242" />
          <stop offset=".46" stopColor="#554c91" />
          <stop offset=".5" stopColor="currentColor" />
          <stop offset=".54" stopColor="#271e50" />
          <stop offset=".96" stopColor="#13132f" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
        <linearGradient id="glass" x2=".75" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".28" stopColor="currentColor" />
          <stop offset=".75" stopColor="#312773" />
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
            fill={i === 2 ? "url(#glass)" : "#191636"}
            stroke="#e0dbff"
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
              fill={n ? "white" : "#64ffce"}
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

const nav = [
  ["Portfolio", "/portfolio"],
  ["Projects", "/projects"],
  ["Writing", "/blog"],
  ["Freelance", "/freelance"],
];
const action =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-3 sm:px-5 py-3.5 font-semibold transition hover:border-violet-300 hover:-translate-y-0.5";
type Question = { name: string; acceptedAnswer: { text: string } };
export function HubClient({ questions }: { questions: Question[] }) {
  const [menu, setMenu] = useState(false);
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
    <div
      className="min-h-screen bg-[#090910] text-zinc-50 selection:bg-violet-700"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 76% 18%,#20193788,transparent 43%)",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 lg:px-16">
        <header className="relative flex items-center justify-between border-b border-white/10 py-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold tracking-tight"
          >
            <Terminal className="text-violet-400" strokeWidth={3} /> Rounak
            Neema
          </Link>
          <nav
            className={`${menu ? "flex" : "hidden"} absolute top-full left-0 z-10 w-full flex-col gap-6 rounded-xl bg-zinc-900 p-6 text-sm text-zinc-300 md:static md:flex md:w-auto md:flex-row md:bg-transparent md:p-0 lg:gap-9`}
          >
            {nav.map(([label, url]) => (
              <Link className="hover:text-white" key={url} href={url}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-violet-200"
            >
              Contact <ArrowUpRight size={16} />
            </Link>
            <button
              aria-label="Navigation"
              aria-expanded={menu}
              className="md:hidden"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </header>
        <main>
          <section className="grid items-center gap-9 py-14 lg:grid-cols-[1.08fr_1fr] lg:py-20">
            <div>
              <Link
                href="/hire"
                className="inline-flex items-center gap-3 text-sm text-emerald-300 hover:underline"
              >
                <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_12px_#63ffbe]" />
                Open to six-month internships
              </Link>
              <h1 className="my-7 text-[clamp(4.4rem,8.4vw,7.3rem)] leading-[.94] font-bold tracking-[-.075em]">
                Rounak
                <br />
                <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
                  Neema.
                </span>
              </h1>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                DevOps &amp; Cloud Engineering
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-zinc-400">
                I build secure deployment pipelines, cloud infrastructure and
                backend tools in Go.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm sm:text-base">
                <Link
                  onClick={() =>
                    track("Homepage CTA", { destination: "projects" })
                  }
                  href="/projects"
                  className={action + " bg-violet-600 hover:bg-violet-500"}
                >
                  Explore projects <ArrowRight size={18} />
                </Link>
                <Link
                  onClick={() =>
                    track("Homepage CTA", { destination: "portfolio" })
                  }
                  href="/portfolio"
                  className={action}
                >
                  View portfolio <ArrowUpRight size={18} />
                </Link>
              </div>
              <Link
                href="/open-source"
                className="mt-7 inline-flex items-center gap-2 text-sm text-zinc-300 hover:underline"
              >
                <GitPullRequest size={17} className="text-violet-300" /> Merged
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
                  className="relative rounded-2xl border border-white/15 bg-[#161521] p-5 sm:p-6"
                  aria-live="polite"
                >
                  <p
                    className="font-mono text-[10px] uppercase tracking-widest sm:text-xs"
                    style={{ color: project.color }}
                  >
                    Featured project &nbsp; 0{index + 1} / 03
                  </p>
                  <h3 className="mt-3 flex items-center gap-2 text-2xl font-semibold tracking-tight group-hover:underline">
                    {project.title}
                    <ArrowUpRight size={22} />
                  </h3>
                  <p className="mt-2 min-h-12 text-base leading-6 text-zinc-400">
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
                    className="cursor-pointer rounded-full border border-white/20 p-2 hover:bg-white/15"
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
          <section className="flex flex-wrap items-center justify-between gap-6 border-y border-white/10 py-10">
            <div>
              <h2 className="mb-2 text-2xl font-semibold">
                Hiring for your team?
              </h2>
              <p className="text-zinc-400">
                B.Tech Computer Science, NMIMS · June 2027 · Open to relocation
                across India
              </p>
            </div>
            <Link className={action} href="/hire">
              Hiring profile <ArrowUpRight size={18} />
            </Link>
            <div className="flex w-full flex-wrap gap-5 text-sm text-violet-300">
              <a download href="/resume-sre.pdf">
                ↓ DevOps résumé
              </a>
              <a download href="/resume-cybersec.pdf">
                ↓ Cybersecurity résumé
              </a>
            </div>
          </section>
          <section
            id="faq"
            className="grid items-start gap-8 py-16 md:grid-cols-[1fr_2fr]"
          >
            <div>
              <h2 className="text-3xl font-semibold">Common questions</h2>
              <input
                type="search"
                aria-label="Search questions"
                placeholder="Search questions"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="mt-5 w-full rounded-lg border border-white/20 p-3"
              />
            </div>
            <div>
              {results.map((q) => (
                <details className="border-b border-white/10 py-4" key={q.name}>
                  <summary className="cursor-pointer">{q.name}</summary>
                  <p className="mt-3 leading-relaxed text-zinc-400">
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
        <footer className="flex flex-wrap gap-5 border-t border-white/10 py-9 text-sm text-zinc-300">
          <Link href="/contact" className="mr-auto">
            Interested in a project? Get in touch ↗
          </Link>
          <a href="https://github.com/rounakneema" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/Rnks23" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
        </footer>
      </div>
    </div>
  );
}

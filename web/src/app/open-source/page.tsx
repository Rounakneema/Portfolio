import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, GitMerge } from 'lucide-react';
import spqr from './verified-pr.json';

const title = 'Open-Source Contributions | Rounak Neema';
const description = 'See Rounak Neema’s merged contribution to SPQR, a distributed PostgreSQL router: four throughput metrics, the design trade-off and the upstream review.';
const url = 'https://rounakneema.in/open-source';

export const metadata: Metadata = {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'Rounak Neema' },
    twitter: { title, description, card: 'summary_large_image' },
};

const metrics = [
    ['total_requests', 'Number of requests counted since the router started.'],
    ['current_rps', 'Requests per second measured over a one-second sliding window.'],
    ['avg_rps', 'Total requests divided by elapsed time since startup.'],
    ['peak_rps', 'Highest current request rate observed.'],
];

const mergeDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(spqr.mergedAt));

export default function OpenSourcePage() {
    return (
        <main className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
            <div className="px-6 md:px-12 max-w-[1200px] mx-auto pt-12">
                <header className="mb-12 pb-8 border-b border-gray-200">
                    <span className="font-mono text-xs font-bold tracking-widest uppercase text-emerald-800">Open source</span>
                    <h1 className="mt-4 text-4xl md:text-6xl leading-tight font-black tracking-tighter">Rounak Neema’s open-source contributions</h1>
                    <p className="mt-5 max-w-3xl text-lg md:text-xl leading-relaxed text-gray-600">
                        Selected upstream work with links to the code, review and merge record.
                    </p>
                </header>

                <article id="spqr" aria-labelledby="spqr-title" className="scroll-mt-28 mb-12 rounded-xl border border-gray-200 p-5 sm:p-7 md:p-9">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-800">
                            <GitMerge aria-hidden="true" className="size-4" /> Merged
                        </span>
                        <span className="font-mono text-xs text-gray-600">{spqr.repository} #{spqr.number}</span>
                        <time className="text-sm text-gray-600" dateTime={spqr.mergedAt.slice(0, 10)}>{mergeDate}</time>
                    </div>
                    <h2 id="spqr-title" className="mt-4 text-3xl font-black tracking-tight">Throughput metrics for the SPQR router</h2>
                    <p className="mt-3 max-w-3xl leading-relaxed text-gray-700">
                        SPQR routes requests to PostgreSQL shards. Operators needed to see how many requests the router was handling, so I extended the admin console&apos;s existing <code className="font-mono text-sm">SHOW instance</code> command with four throughput metrics at the time it merged:
                    </p>
                    <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                        {metrics.map(([name, meaning]) => (
                            <div key={name} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                                <dt className="break-words font-mono text-sm font-bold text-emerald-800">{name}</dt>
                                <dd className="mt-2 text-sm leading-relaxed text-gray-700">{meaning}</dd>
                            </div>
                        ))}
                    </dl>
                    <h3 className="mt-7 text-xl font-bold">Design &amp; review</h3>
                    <p className="mt-2 max-w-3xl leading-relaxed text-gray-700">
                        In the merged version, request counting stayed on. Operators could enable the three rate metrics with <code className="break-words font-mono text-sm">router_rps_aggregation</code>. It defaulted to off so the router could skip the extra sliding-window work. After the initial review I reused <code className="font-mono text-sm">SHOW instance</code> rather than adding new parser tokens, and moved the counting code into <code>pkg/rps</code>. {spqr.approvedBy} approved the pull request and maintainer {spqr.mergedBy} merged it.
                    </p>
                    <p className="mt-3 text-sm text-gray-600">Maintainers later moved request counting into the statistics package. The metrics above describe PR #1992 at merge, not the current release.</p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <a className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 font-bold text-white hover:bg-zinc-800" href={spqr.url}>
                            Read the GitHub pull request <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                        </a>
                        <a className="font-bold underline underline-offset-4" href="https://github.com/pg-sharding/spqr/pull/2475">Read the later statistics refactor</a>
                        <a className="font-bold underline underline-offset-4" href="https://github.com/pg-sharding/spqr/issues/1913">Read the original issue</a>
                    </div>
                </article>
                <div className="mb-14 flex flex-wrap gap-x-5 gap-y-3">
                    <a className="font-bold underline underline-offset-4" href="https://github.com/Rounakneema?tab=overview">See more activity on GitHub</a>
                    <Link className="font-bold underline underline-offset-4" href="/hire">Internship availability &amp; résumés</Link>
                </div>
            </div>
        </main>
    );
}

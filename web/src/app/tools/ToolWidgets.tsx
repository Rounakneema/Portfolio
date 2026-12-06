'use client';

import { useState, type ReactNode } from 'react';
import { analyzeCounts, ipv4Subnet } from './calculations';
import { inventory } from './inventory';
import { rbacSample } from './sample';

const panel = 'rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-6';
const labelClass = 'block font-semibold';
const controlClass = 'mt-2 w-full rounded-lg border border-gray-400 bg-white p-3 font-mono text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-800';
const actionClass = 'rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800';
const resetClass = 'rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold hover:bg-gray-100';
const number = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });

function InputPanel<T>({ label, helper, action, sample, maxLength, parse, children, rows }: {
    label: string; helper: string; action: string; sample: string; maxLength: number;
    parse: (input: string) => T; children: (result: T) => ReactNode; rows?: number;
}) {
    const [input, setInput] = useState(sample);
    const [result, setResult] = useState<T | null>(() => parse(sample));
    const [error, setError] = useState('');
    const [edited, setEdited] = useState(false);
    const [revision, setRevision] = useState(0);
    function replace(value: string) {
        setInput(value);
        setError('');
        setEdited(true);
    }
    function run() {
        try {
            setResult(parse(input));
            setRevision((value) => value + 1);
        } catch (error: unknown) {
            setError(error instanceof Error ? error.message : 'Check your input.');
            setResult(null);
        }
        setEdited(false);
    }
    const instruction = {
        id: 'tool-input', value: input, maxLength, autoComplete: 'off', spellCheck: false,
        'aria-describedby': error ? 'tool-help tool-error' : 'tool-help', 'aria-invalid': !!error,
        onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => replace(event.target.value),
    };
    return (
        <div className="space-y-6">
            <form className={panel} onSubmit={(event) => { event.preventDefault(); run(); }}>
                <label htmlFor="tool-input" className={labelClass}>{label}</label>
                <p id="tool-help" className="mt-1 text-sm text-gray-700">{helper}</p>
                {rows ? <textarea rows={rows} {...instruction} className={controlClass} /> :
                    <input type="text" {...instruction} className={controlClass} />}
                <div className="mt-3 flex flex-wrap gap-2">
                    <button className={actionClass} type="submit">{action}</button>
                    <button className={resetClass} type="button" onClick={() => {
                        setInput(sample); setResult(parse(sample)); setEdited(false); setError('');
                        setRevision((value) => value + 1);
                    }}>Reset example</button>
                </div>
                {error && <p id="tool-error" role="alert" className="mt-3 text-sm font-semibold text-red-800">{error}</p>}
            </form>
            <p role="status" className="sr-only">{edited ? 'Input changed. Submit to update results.' :
                result && revision > 0 ? `Results updated (${revision}).` : ''}</p>
            {!edited && result && children(result)}
        </div>
    );
}

export function CidrCalculator() {
    return <InputPanel label="IPv4 CIDR block" helper="Use dotted-decimal IPv4 followed by a slash and prefix length."
        action="Calculate subnet" sample="192.0.2.37/27" maxLength={32} parse={ipv4Subnet}>
        {(result) => {
            const metrics = [
                ['Network block', result.block], ['Subnet mask', result.mask], ['Broadcast', result.broadcast],
                ['First usable address', result.first], ['Last usable address', result.last],
                ['Total addresses', number.format(result.total)], ['Conventionally usable', number.format(result.usable)],
            ];
            return <section aria-labelledby="cidr-results" className={panel}>
                <h2 id="cidr-results" className="text-xl font-bold">Subnet results</h2>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    {metrics.map(([key, value]) => <div key={key} className="rounded-lg border border-gray-200 bg-white p-3">
                        <dt className="text-sm text-gray-700">{key}</dt>
                        <dd className="font-mono text-base font-bold">{value}</dd>
                    </div>)}
                </dl>
                <p className="mt-4 text-sm text-gray-700">{result.convention}</p>
            </section>;
        }}
    </InputPanel>;
}

export function RbacViewer() {
    return <InputPanel label="Kubernetes RBAC JSON" helper="Paste sanitized RBAC JSON only: one object, an array, or a List. Do not enter credentials or kubeconfig files."
        action="Read RBAC inventory" sample={rbacSample} rows={12} maxLength={60_001} parse={inventory}>
        {({ roles, bindings }) => <section aria-labelledby="rbac-results" className={panel}>
            <h2 id="rbac-results" className="text-xl font-bold">RBAC inventory</h2>
            <p className="mt-2 text-sm text-gray-700">{roles.length} role definitions · {bindings.length} bindings · {bindings.filter((b) => !b.resolved).length} references not found in input</p>
            <p className="mt-2 text-sm text-gray-700">This is not an effective permissions check. Live objects, group membership, aggregated roles, and other policies can change access.</p>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="min-w-0 space-y-3">
                    <h3 className="font-bold">Role definitions</h3>
                    {!roles.length && <p className="text-sm">No role definitions in input.</p>}
                    {roles.map((role) => <div key={JSON.stringify([role.kind, role.namespace, role.name])}
                        className="rounded-lg border border-gray-200 bg-white p-3 text-sm break-words">
                        <h4 className="font-mono font-bold">{role.name}</h4>
                        <p>{role.kind}{role.namespace && ` in ${role.namespace}`}</p>
                        {role.aggregated && <p className="mt-2 text-amber-900">Aggregated role: rules shown as supplied; selectors aren’t evaluated.</p>}
                        {!role.rules.length && <p className="mt-2">No rules listed.</p>}
                        <ul className="mt-2 space-y-2">
                            {role.rules.map((rule, index) => <li key={index} className="border-t border-gray-200 pt-2">
                                <p>Verbs: {rule.verbs.join(', ')}</p>
                                {rule.nonResourceURLs.length ? <p>Non-resource URLs: {rule.nonResourceURLs.join(', ')}</p> : <>
                                    <p>Resources: {rule.resources.join(', ')}</p>
                                    <p>API groups: {rule.apiGroups.map((group) => group || '(core)').join(', ')}</p>
                                    {rule.resourceNames.length > 0 && <p>Resource names: {rule.resourceNames.join(', ')}</p>}
                                </>}
                                {rule.wildcard && <p className="font-semibold text-amber-900">Contains a wildcard. Review whether explicit values are enough.</p>}
                            </li>)}
                        </ul>
                    </div>)}
                </div>
                <div className="min-w-0 space-y-3">
                    <h3 className="font-bold">Bindings &amp; subjects</h3>
                    {!bindings.length && <p className="text-sm">No bindings in input.</p>}
                    {bindings.map((binding) => <div key={JSON.stringify([binding.kind, binding.namespace, binding.name])}
                        className="rounded-lg border border-gray-200 bg-white p-3 text-sm break-words">
                        <h4 className="font-mono font-bold">{binding.name}</h4>
                        <p>{binding.kind} · {binding.namespace || 'Cluster-wide scope'}</p>
                        <p>References {binding.roleKind}: {binding.roleName}{!binding.resolved && ' (not in input)'}</p>
                        {!binding.namespace && <p className="mt-2 font-semibold text-amber-900">Review whether namespace-scoped access would suffice.</p>}
                        <p className="mt-2 font-semibold">Subjects</p>
                        {binding.subjects.length ? <ul className="list-disc pl-5">
                            {binding.subjects.map((subject, index) => <li key={index}>{subject}</li>)}
                        </ul> : <p>No subjects listed.</p>}
                    </div>)}
                </div>
            </div>
        </section>}
    </InputPanel>;
}

export function LogVisualizer() {
    return <InputPanel label="Synthetic event counts" helper="Enter 6 to 120 whole counts for equally spaced buckets, separated by commas or whitespace."
        action="Visualize counts" sample="7, 8, 6, 7, 8, 7, 23, 8, 7, 8, 6, 7, 8, 19" rows={3}
        maxLength={1400} parse={analyzeCounts}>
        {(rows) => {
            const max = Math.max(1, ...rows.map((row) => Math.max(row.value, row.threshold ?? 0)));
            const width = 560;
            const height = 168;
            const step = width / rows.length;
            const hot = rows.filter((row) => row.flagged).length;
            const line = rows.flatMap((row, index) =>
                row.threshold === null ? [] : [`${index * step + step / 2},${height - row.threshold / max * height}`],
            ).join(' ');
            return <section aria-labelledby="count-results" className={panel}>
                <h2 id="count-results" className="text-xl font-bold">Count series</h2>
                <p className="mt-2 text-sm text-gray-700">{hot} of {rows.length - 5} scored buckets above the rolling threshold. The first five establish a baseline.</p>
                <figure className="my-4">
                    <svg aria-hidden="true" viewBox={`0 -4 ${width} ${height + 8}`} className="w-full rounded-lg border border-gray-200 bg-white p-3">
                        {rows.map((row, index) => <rect key={index} x={index * step + step * 0.1}
                            y={height - row.value / max * height} width={step * 0.8} height={row.value / max * height}
                            fill={row.flagged ? '#9a3412' : '#334155'} />)}
                        <polyline points={line} fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="4 3" />
                    </svg>
                    <figcaption className="mt-2 text-sm text-gray-700">Bars show counts in entry order. Orange marks a flagged bucket; the dashed blue line is its threshold. Exact values and flags are in the table below.</figcaption>
                </figure>
                <details>
                    <summary className="cursor-pointer font-semibold">Show exact counts and thresholds</summary>
                    <div className="mt-3 overflow-x-auto">
                        <table className="w-full min-w-72 text-left text-sm">
                            <caption className="sr-only">Per-bucket counts, rolling thresholds, and flags</caption>
                            <thead className="bg-gray-100">
                                <tr>{['Bucket', 'Count', 'Threshold', 'Flag'].map((column) => <th key={column} scope="col" className="p-2">{column}</th>)}</tr>
                            </thead>
                            <tbody>
                                {rows.map((row, index) => <tr key={index} className="border-t border-gray-200">
                                    <th scope="row" className="p-2">{index + 1}</th>
                                    <td className="p-2">{number.format(row.value)}</td>
                                    <td className="p-2">{row.threshold === null ? 'Not scored' : number.format(row.threshold)}</td>
                                    <td className="p-2">{row.flagged ? 'High' : 'None'}</td>
                                </tr>)}
                            </tbody>
                        </table>
                    </div>
                </details>
            </section>;
        }}
    </InputPanel>;
}

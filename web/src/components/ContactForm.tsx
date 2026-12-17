'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

const services = {
    website: 'Website, web app or app prototype',
    ai: 'AI or workflow automation',
    backend: 'Backend, APIs or integrations',
    devsecops: 'Cloud, CI/CD or deployment',
    security: 'Defensive security review',
    other: 'Other technical work / not sure',
} as const;

type Service = keyof typeof services;
const initialForm = { name: '', email: '', service: 'other' as Service, timeline: '', budget: '', message: '' };
const fieldClass = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-black';
const labelClass = 'block text-sm font-semibold mb-1';

export function ContactForm() {
    const [form, setForm] = useState(initialForm);
    const inFlight = useRef(false);
    const [submitting, setSubmitting] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const value = new URLSearchParams(window.location.search).get('service');
        const requested = value === 'devops' ? 'devsecops' : value === 'cybersecurity' ? 'security' : value;
        if (requested && Object.prototype.hasOwnProperty.call(services, requested)) {
            setForm(current => ({ ...current, service: requested as Service }));
        }
    }, []);

    const subject = `Freelance inquiry: ${services[form.service]}`;
    const brief = [
        `Name or business: ${form.name}`,
        `Reply email: ${form.email}`,
        `Project type: ${services[form.service]}`,
        `Deadline: ${form.timeline || 'Not set'}`,
        `Budget: ${form.budget || 'Not set'}`,
        '',
        form.message,
    ].join('\n');
    const mailto = `mailto:rounakneema414@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (inFlight.current) return;
        inFlight.current = true;
        setSubmitting(true);
        setError('');
        try {
            const response = await fetch('https://formsubmit.co/ajax/rounakneema414@gmail.com', {
                method: 'POST',
                credentials: 'omit',
                // Allow for delayed FormSubmit acknowledgements without waiting indefinitely.
                signal: AbortSignal.timeout(75000),
                headers: { Accept: 'application/json' },
                body: new URLSearchParams({
                    ...form,
                    service: services[form.service],
                    _subject: subject,
                    _url: 'https://rounakneema.in/contact',
                    _template: 'table',
                    _captcha: 'false',
                }),
            });
            const result = await response.json().catch(() => null);
            if (!response.ok || (result?.success !== true && result?.success !== 'true') ||
                (typeof result.message === 'string' && /activat|confirm your (email|form)/i.test(result.message))) {
                throw new Error('Submission not confirmed');
            }
            setSent(true);
            const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
            if (window.location.hostname === 'rounakneema.in') {
                try { analytics.gtag?.('event', 'generate_lead', { service: form.service, lead_type: 'freelance', contact_method: 'contact_form' }); } catch { /* Analytics must not invalidate a confirmed submission. */ }
            }
        } catch {
            setError('The form didn’t confirm your submission. Your brief is still here. Open it in your email app and press Send, or copy it below.');
        } finally {
            inFlight.current = false;
            setSubmitting(false);
        }
    }

    if (sent) {
        return (
            <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                <h3 className="font-bold text-lg">Project inquiry submitted</h3>
                <p className="mt-2 text-sm text-gray-700">Thanks for sharing the details. I’ll use the email you provided to follow up.</p>
                <button type="button" className="mt-4 text-sm underline" onClick={() => { setForm(initialForm); setCopied(false); setSent(false); }}>
                    Submit another project
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={submit} method="post" aria-busy={submitting} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <div><label htmlFor="project-name" className={labelClass}>Name or business</label><input id="project-name" name="name" className={fieldClass} required autoComplete="name" maxLength={160} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                <div><label htmlFor="project-email" className={labelClass}>Reply email</label><input id="project-email" name="email" className={fieldClass} required type="email" autoComplete="email" maxLength={254} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
            </div>
            <div>
                <label htmlFor="project-service" className={labelClass}>What kind of project?</label>
                <select id="project-service" name="service" className={fieldClass} value={form.service} onChange={e => setForm({ ...form, service: e.target.value as Service })}>
                    {Object.entries(services).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                </select>
            </div>
            <div><label htmlFor="project-goal" className={labelClass}>What do you want to build or fix?</label><textarea id="project-goal" name="message" className={fieldClass} required rows={4} maxLength={2000} placeholder="Tell me the outcome you’re looking for." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
                <div><label htmlFor="project-deadline" className={labelClass}>Deadline (optional)</label><input id="project-deadline" name="timeline" className={fieldClass} maxLength={100} placeholder="A date or rough timeframe" value={form.timeline} onChange={e => setForm({ ...form, timeline: e.target.value })} /></div>
                <div><label htmlFor="project-budget" className={labelClass}>Budget range (optional)</label><input id="project-budget" name="budget" className={fieldClass} maxLength={100} placeholder="Include currency, if known" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} /></div>
            </div>
            {submitting && <p role="status" className="text-sm text-gray-700">Waiting for confirmation. This can take about a minute; you don’t need to submit again.</p>}
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <div className="flex flex-wrap items-center gap-4">
                <button type="submit" disabled={submitting} className="rounded-lg bg-black px-5 py-3 text-sm font-bold text-white disabled:opacity-50">{submitting ? 'Sending…' : 'Send project inquiry'}</button>
                <a href={mailto} data-conversion="freelance_contact_click" className="text-sm underline">Email this brief instead</a>
                {error && <button type="button" className="text-sm underline" onClick={async () => {
                    try { await navigator.clipboard.writeText(brief); setCopied(true); }
                    catch { setError('Couldn’t copy the brief. You can still open it in your email app.'); }
                }}>{copied ? 'Copied' : 'Copy brief'}</button>}
            </div>
        </form>
    );
}

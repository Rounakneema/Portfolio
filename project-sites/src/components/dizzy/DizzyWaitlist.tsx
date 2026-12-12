'use client';

import { useRef, useState, type FormEvent } from 'react';

const formUrl = 'https://formsubmit.co/ajax/rounakneema414@gmail.com';
const useCases = {
  prototype: 'Prototyping a new product',
  design_system: 'Working with a design system',
  client_work: 'Designing for clients',
  exploring: 'Exploring voice design',
} as const;

export function buildDizzyWaitlistPayload(form: FormData) {
  const enteredEmail = form.get('email');
  const email = typeof enteredEmail === 'string' ? enteredEmail.trim() : '';
  const reason = form.get('use_case');
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      form.get('consent') !== 'yes' || form.get('_honey')) {
    return null;
  }
  const useCase = typeof reason === 'string' && Object.hasOwn(useCases, reason)
    ? useCases[reason as keyof typeof useCases] : undefined;
  return {
    email,
    consent: 'Dizzy early-access invitation and related launch updates',
    consent_version: 'dizzy-waitlist-v1',
    ...(useCase ? { use_case: useCase } : {}),
    _subject: 'Dizzy waitlist signup',
    _url: 'https://dizzy.rounakneema.in/#waitlist',
    _template: 'table',
    _captcha: 'false',
  };
}

export async function submitDizzyWaitlist(
  payload: NonNullable<ReturnType<typeof buildDizzyWaitlistPayload>>,
  send = fetch,
) {
  const response = await send(formUrl, {
    method: 'POST',
    credentials: 'omit',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(12000),
  });
  const result: { success?: boolean | string; message?: string } | null = await response.json().catch(() => null);
  return response.ok &&
    (result?.success === true || result?.success === 'true') &&
    !(typeof result.message === 'string' && /activat|confirm your (email|form)/i.test(result.message));
}

export function DizzyWaitlist() {
  const submitting = useRef(false);
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'preview' | 'error'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || state === 'success') return;
    const form = event.currentTarget;
    const payload = buildDizzyWaitlistPayload(new FormData(form));
    if (!payload) {
      setError('Enter a valid email address and confirm you want Dizzy updates.');
      setState('error');
      return;
    }
    if (window.location.hostname !== 'dizzy.rounakneema.in') {
      form.reset();
      setError('');
      setState('preview');
      return;
    }
    submitting.current = true;
    setState('sending');
    setError('');
    try {
      if (!await submitDizzyWaitlist(payload)) throw new Error('Unconfirmed submission');
      form.reset();
      setState('success');
      if (window.location.hostname === 'dizzy.rounakneema.in' && typeof window.gtag === 'function') {
        try {
          window.gtag('event', 'project_interest_submit', { project_slug: 'dizzy', contact_method: 'waitlist' });
        } catch { /* Analytics must not invalidate an accepted signup. */ }
      }
    } catch {
      setError('We couldn’t confirm your signup. Please try again.');
      setState('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <section id="waitlist" aria-labelledby="dizzy-waitlist-title" className="scroll-mt-24 mx-auto max-w-[1234px] px-5 pb-14 sm:px-8 lg:pb-20">
      <div className="grid items-center gap-7 rounded-[1.75rem] border border-[#dce4da] bg-[#edf3e8] p-5 sm:p-9 lg:grid-cols-[.9fr_1.1fr] lg:gap-12 lg:p-11">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.19em] text-[#496854]">Early access</p>
          <h2 id="dizzy-waitlist-title" className="text-3xl font-semibold tracking-[-.045em] text-[#182420] sm:text-4xl">
            Get an invite when Dizzy opens.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-700">
            Dizzy is still in development. Leave your email if you’d like to try it when early access opens. The waitlist is free and open to everyone.
          </p>
        </div>
        <div className="min-w-0 rounded-2xl border border-[#dce4da] bg-white p-4 sm:p-6">
          <form onSubmit={handleSubmit} method="post" aria-busy={state === 'sending'} hidden={state === 'success' || state === 'preview'} className="space-y-4">
            <div>
              <label htmlFor="dizzy-email" className="block text-sm font-semibold text-neutral-950 mb-1.5">Email address</label>
              <input id="dizzy-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254}
                className="w-full rounded-lg border border-[#a4b5a7] bg-white px-3 py-2.5 text-neutral-950 focus-visible:outline-2 focus-visible:outline-[#355e4b]" />
            </div>
            <div>
              <label htmlFor="dizzy-use-case" className="block text-sm font-semibold text-neutral-950 mb-1.5">
                What would you try first? <span className="font-normal text-neutral-600">(optional)</span>
              </label>
              <select id="dizzy-use-case" name="use_case" defaultValue=""
                className="w-full rounded-lg border border-[#a4b5a7] bg-white px-3 py-2.5 text-neutral-950 focus-visible:outline-2 focus-visible:outline-[#355e4b]">
                <option value="">Select a use case</option>
                {Object.entries(useCases).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
              </select>
            </div>
            <div hidden aria-hidden="true">
              <label htmlFor="dizzy-company-url">Leave this blank</label>
              <input id="dizzy-company-url" name="_honey" tabIndex={-1} autoComplete="off" maxLength={80} />
            </div>
            <label className="flex items-start gap-2.5 text-sm text-neutral-900">
              <input name="consent" value="yes" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#355e4b]" />
              <span>Email me a Dizzy early-access invitation and related launch updates.</span>
            </label>
            <p className="text-xs leading-relaxed text-neutral-700">
              FormSubmit processes your signup. To remove your email from the list, use the <a href="https://rounakneema.in/contact" className="underline">contact page</a>.
            </p>
            <button type="submit" disabled={state === 'sending'} className="w-full rounded-full bg-[#192b23] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2c4939] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355e4b]">
              {state === 'sending' ? 'Submitting…' : 'Join the free waitlist'}
            </button>
          </form>
          <p role="status" aria-live="polite" className="text-sm font-medium text-emerald-800">
            {state === 'preview' && 'Preview complete. No email was sent or saved.'}
            {state === 'success' ? 'We received your waitlist request. Watch your inbox for early-access updates when they’re available.' : ''}
          </p>
          {state === 'error' && <p role="alert" className="mt-3 text-sm font-medium text-red-800">{error}</p>}
          <noscript><p className="mt-3 text-sm text-neutral-700">This form needs JavaScript. Use the <a href="https://rounakneema.in/contact" className="underline">contact page</a> to ask about early access instead.</p></noscript>
        </div>
      </div>
    </section>
  );
}

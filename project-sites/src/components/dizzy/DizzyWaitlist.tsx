'use client';

import { useRef, useState, type FormEvent } from 'react';

const fallbackEmail = 'mailto:rounakneema414@gmail.com?subject=Dizzy%20waitlist%20request&body=I%20would%20like%20to%20receive%20a%20Dizzy%20early-access%20invitation%20and%20related%20launch%20updates%20at%20this%20email%20address.';
const formUrl = 'https://formsubmit.co/ajax/rounakneema414@gmail.com';
const useCases = {
  ui_ux: 'Designing websites and apps',
  graphics: 'Creating posters and graphics',
  presentations: 'Creating presentations and pitch decks',
  brand: 'Building a brand identity',
  prototype: 'Prototyping a new product',
  design_system: 'Working with a design system',
  client_work: 'Designing for clients',
  exploring: 'Exploring voice or text editing',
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
    headers: { Accept: 'application/json' },
    body: new URLSearchParams(payload),
    // FormSubmit can deliver quickly but take over a minute to acknowledge.
    signal: AbortSignal.timeout(75000),
  });
  const result: { success?: boolean | string; message?: string } | null = await response.json().catch(() => null);
  return response.ok &&
    (result?.success === true || result?.success === 'true') &&
    !(typeof result.message === 'string' && /activat|confirm your (email|form)/i.test(result.message));
}

export function DizzyWaitlist() {
  const submitting = useRef(false);
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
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
    submitting.current = true;
    setState('sending');
    setError('');
    try {
      if (!await submitDizzyWaitlist(payload)) throw new Error('Unconfirmed submission');
      form.reset();
      setState('success');
      if (window.location.hostname === 'dizzy.rounakneema.in' && typeof window.gtag === 'function') {
        try {
          window.gtag('event', 'dizzy_waitlist_signup', { project_slug: 'dizzy', contact_method: 'waitlist' });
        } catch { /* Analytics must not invalidate an accepted signup. */ }
      }
    } catch {
      setError('We couldn’t confirm your signup. To join by email instead, open the draft below and press Send.');
      setState('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <section id="waitlist" aria-labelledby="dizzy-waitlist-title" className="scroll-mt-20 max-w-[1400px] mx-auto px-6 md:px-10 pt-10 md:pt-12 pb-16">
      <div className="rounded-2xl border border-[#ead2dd] bg-[#fff2f5] p-6 sm:p-9 grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9c214d] mb-3">Early access</p>
          <h2 id="dizzy-waitlist-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
            Join the Dizzy waitlist
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-700">
            Leave your email for early-access updates. The waitlist is free and open to everyone. No payment or invite code required.
          </p>
        </div>
        <div>
          <form onSubmit={handleSubmit} method="post" aria-busy={state === 'sending'} hidden={state === 'success'} className="space-y-4">
            <div>
              <label htmlFor="dizzy-email" className="block text-sm font-semibold text-neutral-950 mb-1.5">Email address</label>
              <input id="dizzy-email" name="email" type="email" autoComplete="email" required maxLength={254}
                className="w-full rounded-lg border border-neutral-400 bg-white px-3 py-2.5 text-neutral-950 focus-visible:outline-2 focus-visible:outline-[#a42050]" />
            </div>
            <div>
              <label htmlFor="dizzy-use-case" className="block text-sm font-semibold text-neutral-950 mb-1.5">
                What would you try first? <span className="font-normal text-neutral-600">(optional)</span>
              </label>
              <select id="dizzy-use-case" name="use_case" defaultValue=""
                className="w-full rounded-lg border border-neutral-400 bg-white px-3 py-2.5 text-neutral-950 focus-visible:outline-2 focus-visible:outline-[#a42050]">
                <option value="">Select a use case</option>
                {Object.entries(useCases).map(([value, label]) => <option value={value} key={value}>{label}</option>)}
              </select>
            </div>
            <div hidden aria-hidden="true">
              <label htmlFor="dizzy-company-url">Leave this blank</label>
              <input id="dizzy-company-url" name="_honey" tabIndex={-1} autoComplete="off" maxLength={80} />
            </div>
            <label className="flex items-start gap-2.5 text-sm text-neutral-900">
              <input name="consent" value="yes" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#a42050]" />
              <span>Email me a Dizzy early-access invitation and related launch updates.</span>
            </label>
            <p className="text-xs leading-relaxed text-neutral-700">
              FormSubmit processes your signup. To remove your email from the list, use the <a href="https://rounakneema.in/contact" className="underline">contact page</a>.
            </p>
            <button type="submit" disabled={state === 'sending'} className="w-full sm:w-auto rounded-lg bg-[#a42050] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#881740] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a42050]">
              {state === 'sending' ? 'Submitting…' : 'Join the waitlist'}
            </button>
          </form>
          <p role="status" aria-live="polite" className="text-sm font-medium text-emerald-800">
            {state === 'success' ? 'We received your waitlist request. Watch your inbox for early-access updates when they’re available.' : ''}
          </p>
          {state === 'sending' && <p role="status" className="mt-3 text-sm text-neutral-700">Waiting for confirmation. This can take about a minute; you don’t need to submit again.</p>}
          {state === 'error' && <p role="alert" className="mt-3 text-sm font-medium text-red-800">{error}</p>}
          {state !== 'success' && (
            <p className="mt-3 text-sm text-neutral-700">
              <a href={fallbackEmail} className="font-medium underline">Join by email instead</a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

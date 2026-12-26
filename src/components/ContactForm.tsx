import { useState, type FormEvent } from 'react';

type State = 'idle' | 'sending' | 'sent' | 'error';

/**
 * Contact form that posts to Web3Forms (https://web3forms.com).
 * The access key only lets people send mail TO the owner's inbox, so it is safe in frontend code.
 * `botcheck` is a hidden honeypot: bots fill it, people don't, and Web3Forms drops those.
 */
export default function ContactForm({ accessKey }: { accessKey: string }) {
  const [state, setState] = useState<State>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('access_key', accessKey);
    data.append('subject', 'New message from your portfolio');
    data.append('from_name', 'Portfolio contact form');
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error('send failed');
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  const field =
    'mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[1rem] text-ink placeholder:text-[#8a8b90] outline-none transition-[border-color,box-shadow] focus:border-ink/50 focus:ring-2 focus:ring-accent';

  if (state === 'sent') {
    return (
      <div role="status" className="on-paper flex h-full flex-col justify-center rounded-2xl bg-snow p-7 text-ink md:p-8">
        <p className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-medium leading-tight tracking-[-0.02em]">Message sent.</p>
        <p className="mt-3 text-[1rem] text-[#55565b]">Thanks for writing. I'll reply to the email you gave, usually within a day.</p>
        <button type="button" onClick={() => setState('idle')} className="mt-6 self-start text-[0.9375rem] font-semibold underline underline-offset-4">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="on-paper rounded-2xl bg-snow p-7 text-ink md:p-8" aria-label="Contact form">
      <p className="text-[clamp(1.5rem,2.2vw,1.875rem)] font-medium leading-tight tracking-[-0.02em]">Send me a message</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-[0.9375rem] font-semibold">
          Name
          <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block text-[0.9375rem] font-semibold">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@company.com" />
        </label>
      </div>
      <label className="mt-4 block text-[0.9375rem] font-semibold">
        Message
        <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="The role, the team, or just hello." />
      </label>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === 'sending'}
          className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-base font-semibold text-snow transition-[background-color,transform] hover:bg-[#1d1e22] active:scale-[0.97] disabled:opacity-60"
        >
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {state === 'error' && (
          <p role="alert" className="text-[0.9375rem] text-[#a3260f]">
            Couldn't send right now. Please try again, or reach me on LinkedIn.
          </p>
        )}
      </div>
    </form>
  );
}

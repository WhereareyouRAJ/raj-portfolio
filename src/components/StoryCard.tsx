import RichText from './RichText';

/** One story: problem, what I did, the gotcha, and (optionally) a result at the bottom. */
export type Story = {
  tone: string;
  title: string;
  problem: string;
  did: readonly string[];
  gotcha?: string;
  metric?: string;
  metricLabel?: string;
  metricNote?: string;
};

type Look = { card: string; title: string; body: string; label: string; rule: string; dot: string; wrap: string; bar: string };
const LOOK: Record<string, Look> = {
  paper: { card: 'bg-snow text-ink', title: 'text-ink', body: 'text-[#55565b]', label: 'text-[#76767a]', rule: 'border-ink/10', dot: 'bg-ink', wrap: 'on-paper', bar: 'border-ink/40' },
  lime: { card: 'bg-accent text-ink', title: 'text-ink', body: 'text-[#3d4108]', label: 'text-[#5c620f]', rule: 'border-ink/15', dot: 'bg-ink', wrap: 'on-paper', bar: 'border-ink/40' },
  dark: { card: 'bg-surface text-snow border border-line', title: 'text-snow', body: 'text-fog', label: 'text-fog', rule: 'border-line', dot: 'bg-accent', wrap: '', bar: 'border-accent' },
};

/** Linear-style quote card used by Case studies and Beyond the code. */
export default function StoryCard({ s, className = '' }: { s: Story; className?: string }) {
  const L = LOOK[s.tone] ?? LOOK.paper;
  return (
    <article className={`flex h-full flex-col justify-between gap-7 rounded-2xl p-7 md:p-8 ${L.card} ${L.wrap} ${className}`}>
      <div>
        <h3 className={`max-w-[20ch] text-[clamp(1.6rem,2.1vw,2rem)] font-medium leading-[1.08] tracking-[-0.025em] ${L.title}`}>
          “{s.title}”
        </h3>
        <p className={`mt-5 max-w-[58ch] text-[1rem] leading-[1.55] ${L.body}`}>{s.problem}</p>
        <ul className={`mt-4 max-w-[62ch] space-y-2 text-[0.9375rem] leading-[1.55] ${L.body}`}>
          {s.did.map((d) => (
            <li key={d} className="flex gap-3">
              <span aria-hidden="true" className={`mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full ${L.dot}`} />
              <span><RichText text={d} /></span>
            </li>
          ))}
        </ul>
        {s.gotcha && (
          <p className={`mt-5 max-w-[62ch] border-l-2 pl-4 text-[0.9375rem] leading-[1.55] ${L.body} ${L.bar}`}>
            <span className={`font-semibold ${L.title}`}>Gotcha. </span>
            <RichText text={s.gotcha} />
          </p>
        )}
      </div>
      {s.metric && (
        /* Label reserves two lines so numbers line up across cards in a row. */
        <footer className={`flex flex-col gap-2 border-t pt-5 ${L.rule}`}>
          <p className="display whitespace-nowrap text-[clamp(2rem,2.8vw,2.5rem)] tabular-nums">{s.metric}</p>
          <p className={`${s.metricNote ? '' : 'min-h-[2.75em]'} max-w-[30ch] text-[0.9375rem] leading-snug ${L.label}`}>{s.metricLabel}</p>
          {s.metricNote && <p className={`max-w-[52ch] text-[0.9375rem] leading-snug ${L.label}`}>{s.metricNote}</p>}
        </footer>
      )}
    </article>
  );
}

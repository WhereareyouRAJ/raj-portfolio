import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

const COMMAND = 'terraform plan';
const OUTPUT: { text: string; tone?: 'fog' | 'ok' | 'snow' }[] = [
  { text: 'Acquiring state lock. This may take a few moments...', tone: 'fog' },
  { text: 'Refreshing state... [modules: network, ecs, edge, data, observability]', tone: 'fog' },
  { text: '' },
  { text: 'No changes. Your infrastructure matches the configuration.', tone: 'ok' },
  { text: '' },
  { text: 'Terraform has compared your real infrastructure against your configuration', tone: 'snow' },
  { text: 'and found no differences, so no changes are needed.', tone: 'snow' },
];

/** Types a command, then prints a clean plan. */
export default function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(reduce ? COMMAND.length : 0);
  const [lines, setLines] = useState(reduce ? OUTPUT.length : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    let i = 0;
    let print: number | undefined;
    const type = window.setInterval(() => {
      i += 1;
      setTyped(i);
      if (i >= COMMAND.length) {
        clearInterval(type);
        let l = 0;
        print = window.setInterval(() => {
          l += 1;
          setLines(l);
          if (l >= OUTPUT.length) clearInterval(print);
        }, 220);
      }
    }, 60);
    return () => {
      clearInterval(type);
      clearInterval(print);
    };
  }, [inView, reduce]);

  return (
    <div ref={ref} className="overflow-hidden rounded-xl border border-line bg-black/50">
      <div className="flex h-10 items-center justify-between border-b border-line px-4">
        <span className="text-[0.8125rem] text-mute">infra/envs/prod</span>
        <span className="text-[0.8125rem] text-mute">zsh</span>
      </div>
      <pre
        className="min-h-[15.5rem] overflow-x-auto p-5 font-mono text-sm leading-relaxed md:text-[0.9375rem]"
        aria-label={`$ ${COMMAND}. ${OUTPUT.map((o) => o.text).join(' ')}`}
      >
        <code aria-hidden="true">
          <span className="text-accent">$ </span>
          <span className="text-snow">{COMMAND.slice(0, typed)}</span>
          {typed < COMMAND.length && <span className="caret ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.2em] bg-snow/80" />}
          {'\n'}
          {OUTPUT.slice(0, lines).map((o, i) => (
            <span key={i} className={`block ${o.tone === 'ok' ? 'font-medium text-accent' : o.tone === 'fog' ? 'text-mute' : 'text-fog'}`}>
              {o.text || '\u00a0'}
            </span>
          ))}
          {lines >= OUTPUT.length && (
            <span className="block">
              <span className="text-accent">$ </span>
              <span className="caret inline-block h-[1.05em] w-[0.55em] translate-y-[0.2em] bg-snow/80" />
            </span>
          )}
        </code>
      </pre>
    </div>
  );
}

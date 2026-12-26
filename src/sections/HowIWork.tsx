import { content } from '../content';
import Reveal from '../components/Reveal';

/** "How I work": a quiet strip of five principles right after the big statement. Not cards. */
export default function HowIWork() {
  return (
    <section id="how-i-work" data-scene="#0f1012" aria-labelledby="how-title" className="relative scroll-mt-20 pb-24 pt-8 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <h2 id="how-title" className="text-[1.0625rem] font-semibold text-snow">How I work</h2>
          <ol className="mt-6 grid gap-x-8 gap-y-7 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-5">
            {content.principles.map((p, i) => (
              <li key={p.title}>
                <span aria-hidden="true" className="text-sm tabular-nums text-mute">{i + 1}</span>
                <p className="mt-2 text-[1.0625rem] font-semibold leading-snug text-snow">{p.title}</p>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-fog">{p.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

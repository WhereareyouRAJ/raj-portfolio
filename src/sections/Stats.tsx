import { content } from '../content';
import CountUp from '../components/reactbits/CountUp';

/** Highlights: big numbers in a row, separated by hairlines (not boxed cards). */
export default function Stats() {
  return (
    <section aria-label="Highlights" data-scene="#08090a" className="relative pb-16 md:pb-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-6 lg:grid-cols-5">
          {content.stats.map((s, i) => (
            <li
              key={s.label}
              className={`bg-[var(--scene,#08090a)] px-6 py-8 transition-colors duration-[900ms] ${
                i === 4 ? 'col-span-2 md:col-span-3 lg:col-span-1' : i === 3 ? 'md:col-span-3 lg:col-span-1' : 'md:col-span-2 lg:col-span-1'
              }`}
            >
              <p className="display text-[clamp(2.5rem,4.4vw,3.75rem)] tabular-nums text-snow">
                {s.text ? (
                  s.text
                ) : (
                  <>
                    {s.prefix}
                    <CountUp to={s.value} duration={1.4} />
                    {s.suffix}
                  </>
                )}
              </p>
              <p className="mt-3 max-w-[18ch] text-[0.96875rem] leading-snug text-fog">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

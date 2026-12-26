import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { content } from '../content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import RichText from '../components/RichText';

/** Incident write-up as a timeline; the lime line fills as you read down. Plus a short second RCA card. */
export default function Incident() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.7', 'end 0.6'] });
  const { incident, incident2 } = content;

  return (
    <section id="incidents" data-scene="#0f1012" aria-labelledby="incident-title" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading id="incident-title" title="Incident write-ups">
            How I debug: follow the evidence down to the kernel, write it up, and leave a lesson behind.
          </SectionHeading>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-tight tracking-[-0.02em] text-snow">{incident.title}</h3>
            <ol ref={listRef} className="relative mt-10">
              <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-line-strong" />
              <motion.span
                aria-hidden="true"
                className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-accent"
                style={reduce ? undefined : { scaleY: scrollYProgress }}
              />
              {incident.steps.map((s) => (
                <li key={s.label} className="relative pb-9 pl-10 last:pb-0">
                  <span aria-hidden="true" className="absolute left-0 top-[0.4rem] h-[11px] w-[11px] rounded-full border border-accent bg-ink" />
                  <p className="text-[1.0625rem] font-semibold text-snow">{s.label}</p>
                  <p className="mt-1.5 max-w-[62ch] text-fog"><RichText text={s.text} /></p>
                </li>
              ))}
            </ol>
          </div>

          <Reveal className="lg:col-span-5 lg:pt-16">
            <article className="on-paper rounded-2xl bg-snow p-7 text-ink md:p-9 lg:sticky lg:top-28">
              <p className="text-sm text-[#858586]">Second write-up</p>
              <h3 className="mt-3 text-[clamp(1.6rem,2.6vw,2.125rem)] font-medium leading-[1.1] tracking-[-0.025em]">{incident2.title}</h3>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-[#55565b]"><RichText text={incident2.text} /></p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

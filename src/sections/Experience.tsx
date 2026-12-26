import { content } from '../content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import RichText from '../components/RichText';

export default function Experience() {
  return (
    <section id="experience" data-scene="#08090a" aria-labelledby="experience-title" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading id="experience-title" title="Experience" />
        </Reveal>
        {content.experience.map((job) => (
          <article key={job.company} className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <p className="inline-flex items-center gap-2 text-sm text-fog">
                <span className="live-dot h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                {job.period}
              </p>
              <h3 className="mt-4 text-[1.75rem] leading-tight text-snow md:text-[2rem]">{job.role}</h3>
              <p className="mt-1.5 text-fog">{job.company}</p>
              <p className="mt-6 max-w-sm border-t border-line pt-6 text-base text-fog"><RichText text={content.summary.split('. ').slice(1).join('. ')} /></p>
            </Reveal>
            <ol className="relative lg:col-span-8 lg:col-start-5">
              <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-line" />
              {job.points.map((p, i) => (
                <li key={p.title} className="relative pb-10 pl-9 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-[0.45rem] h-[11px] w-[11px] rounded-full border ${
                      i === 0 ? 'border-accent bg-accent' : 'border-line-strong bg-ink'
                    }`}
                  />
                  <Reveal delay={0.03 * i}>
                    <h4 className="text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-snow">{p.title}</h4>
                    <p className="mt-2 max-w-[64ch] text-fog"><RichText text={p.text} /></p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}

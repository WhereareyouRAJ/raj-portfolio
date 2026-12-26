import { content } from '../content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { GitHubIcon } from '../components/Icons';
import RichText from '../components/RichText';

export default function Projects() {
  return (
    <section id="projects" data-scene="#0f1012" aria-labelledby="projects-title" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading id="projects-title" title="Projects" />
        </Reveal>
        {content.projects.map((p) => (
          <Reveal key={p.name}>
            <article className="grid gap-10 rounded-2xl border border-line bg-surface p-7 md:p-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.025em] text-snow">{p.name}</h3>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {p.stack.map((s) => (
                    <li key={s} className="keycap">{s}</li>
                  ))}
                </ul>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-snow underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
                    <GitHubIcon className="h-4 w-4" /> View the code
                  </a>
                )}
              </div>
              <ul className="divide-y divide-line border-y border-line lg:col-span-7">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 py-3.5 text-fog">
                    <span aria-hidden="true" className="mt-[0.35em] text-accent">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m3.5 8.5 3 3 6-7" />
                      </svg>
                    </span>
                    <span><RichText text={pt} /></span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

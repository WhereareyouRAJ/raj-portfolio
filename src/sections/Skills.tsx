import { content } from '../content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function Skills() {
  return (
    <section id="skills" data-scene="#08090a" aria-labelledby="skills-title" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading id="skills-title" title="Skills" />
        </Reveal>
        <dl className="divide-y divide-line border-y border-line">
          {content.skills.map((g) => (
            <div key={g.group} className="grid gap-4 py-7 md:grid-cols-12 md:gap-10">
              <dt className="text-[1.0625rem] font-semibold text-snow md:col-span-3 md:pt-1">{g.group}</dt>
              <dd className="md:col-span-9">
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="keycap">{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        {/* Certifications: one compact block under the skills table. */}
        <div className="grid gap-4 border-b border-line py-7 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3 md:pt-1">
            <h3 className="text-[1.0625rem] font-semibold text-snow">Certifications</h3>
            <p className="mt-1 text-sm text-mute">{content.certifications.issuer}</p>
          </div>
          <ul className="flex flex-wrap gap-2 md:col-span-9">
            {content.certifications.items.map((c) => (
              <li key={c.name} className="keycap gap-2" title={`${c.name}, ${c.date}`}>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noreferrer" className="hover:text-snow">{c.name}</a>
                ) : (
                  c.name
                )}
                <span className="text-xs text-mute">{c.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

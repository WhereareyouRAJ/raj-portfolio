import { content } from '../content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import StoryCard from '../components/StoryCard';

/** Linear-style quote cards in one row: off-white, lime, off-white. Problem, what I did, the gotcha, and the result. */
export default function CaseStudies() {
  const [a, b, c] = content.caseStudies;
  return (
    <section id="case-studies" data-scene="#08090a" aria-labelledby="cases-title" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading id="cases-title" title="Case studies">
            Three problems from production work: what was wrong, what I changed, and how I checked it worked.
          </SectionHeading>
        </Reveal>
        {/* White | lime | white: the lime card sits in the middle so the row is symmetric. */}
        <div className="grid gap-3 lg:grid-cols-3">
          <Reveal><StoryCard s={a} /></Reveal>
          <Reveal delay={0.08}><StoryCard s={b} /></Reveal>
          <Reveal delay={0.16}><StoryCard s={c} /></Reveal>
        </div>
      </div>
    </section>
  );
}

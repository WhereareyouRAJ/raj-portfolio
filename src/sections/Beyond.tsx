import { content } from '../content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import StoryCard from '../components/StoryCard';
import RichText from '../components/RichText';

/**
 * Beyond the code: a small bento. Row 1 = load testing (lime, wide) + launch readiness.
 * Row 2 = onboarding, full width and short. Only the load-testing card shows numbers.
 */
export default function Beyond() {
  const { intro, loadTest, launch, onboarding } = content.beyond;
  return (
    <section id="beyond" data-scene="#08090a" aria-labelledby="beyond-title" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading id="beyond-title" title="Beyond the code">
            {intro}
          </SectionHeading>
        </Reveal>
        {/* Lime card spans both rows on the left; launch and onboarding stack on the right, so no card is left half empty. */}
        <div className="grid gap-3 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 lg:row-span-2"><StoryCard s={loadTest} /></Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}><StoryCard s={launch} /></Reveal>
          <Reveal className="lg:col-span-5" delay={0.12}>
            <article className="on-paper h-full rounded-2xl bg-snow p-7 text-ink md:p-8">
              <h3 className="max-w-[20ch] text-[clamp(1.6rem,2.1vw,2rem)] font-medium leading-[1.08] tracking-[-0.025em]">
                “{onboarding.title}”
              </h3>
              <p className="mt-5 max-w-[62ch] text-[1rem] leading-[1.55] text-[#55565b]">
                <RichText text={onboarding.text} />
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

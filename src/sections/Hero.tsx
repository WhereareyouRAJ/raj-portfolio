import { motion, useReducedMotion } from 'motion/react';
import { content } from '../content';
import Button from '../components/Button';
import Contours from '../components/Contours';
import LivePlatform from '../components/LivePlatform';
import { FileIcon, PinIcon } from '../components/Icons';
import { withBase } from '../lib/device';
import RichText from '../components/RichText';

const EASE = [0.22, 1, 0.36, 1] as const;

/** One orchestrated load moment: the name rises line by line, then the live platform starts building. */
export default function Hero() {
  const reduce = useReducedMotion();
  const [first, ...rest] = content.name.split(' ');
  const lines = [first, rest.join(' ')];

  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } };

  return (
    <section id="top" data-scene="#08090a" aria-labelledby="hero-title" className="relative isolate overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <Contours preset="hero" />

      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        <motion.div {...rise(0)} className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-accent px-4 py-1.5 text-[0.96875rem] font-semibold text-ink">
            <span className="live-dot h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
            open to new roles
          </span>
          <span className="inline-flex items-center gap-1.5 text-[1rem] text-fog">
            <PinIcon className="h-4 w-4 text-mute" />
            {content.location}
          </span>
        </motion.div>

        <h1 id="hero-title" className="display mt-8 text-[clamp(3.25rem,11.5vw,10.5rem)] text-snow" aria-label={content.name}>
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.04em]" aria-hidden="true">
              {reduce ? (
                <span className="block">{l}</span>
              ) : (
                <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.1 + i * 0.12 }}>
                  {l}
                </motion.span>
              )}
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <motion.p {...rise(0.35)} className="max-w-[40ch] text-[1.1875rem] leading-relaxed text-fog md:text-[1.3125rem]">
            <RichText text={content.lead} />
          </motion.p>
          <motion.nav {...rise(0.45)} aria-label="Primary actions" className="flex flex-wrap gap-3">
            <Button href="#case-studies" variant="solid">See my work</Button>
            <Button href={withBase(content.resumeFile)} download icon={<FileIcon className="h-4 w-4 text-fog" />}>
              Download resume
            </Button>
          </motion.nav>
        </div>

        <motion.div {...rise(0.55)} className="mt-14 md:mt-16">
          <LivePlatform />
        </motion.div>
      </div>
    </section>
  );
}

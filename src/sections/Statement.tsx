import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { content } from '../content';
import Contours from '../components/Contours';

type Word = { text: string; serif: boolean };

const WORDS: Word[] = content.statement.split(' ').map((w) => {
  const serif = w.startsWith('*');
  return { text: w.replace(/\*/g, ''), serif };
});

function FillWord({ w, i, total, progress }: { w: Word; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const opacity = useTransform(progress, [start * 0.85, start * 0.85 + 0.12], [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={`mr-[0.22em] inline-block ${w.serif ? 'serif-accent normal-case' : ''}`}>
      {w.text}
    </motion.span>
  );
}

/**
 * The Lando-style moment: a huge statement that fills in word by word as you scroll.
 * Sticky inside a tall section; with reduced motion it is simply shown.
 */
export default function Statement() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end end'] });

  const words = (
    <p className="display text-[clamp(2.4rem,7vw,6.75rem)] leading-[0.95] text-snow" aria-label={content.statement.replace(/\*/g, '')}>
      {WORDS.map((w, i) =>
        reduce ? (
          <span key={i} aria-hidden="true" className={`mr-[0.22em] inline-block ${w.serif ? 'serif-accent normal-case' : ''}`}>
            {w.text}
          </span>
        ) : (
          <span key={i} aria-hidden="true">
            <FillWord w={w} i={i} total={WORDS.length} progress={scrollYProgress} />
          </span>
        ),
      )}
    </p>
  );

  return (
    <section ref={ref} id="statement" data-scene="#0f1012" aria-label="What I do" className={`relative isolate ${reduce ? 'py-32' : 'h-[230vh]'}`}>
      <div className={reduce ? '' : 'sticky top-0 flex h-screen items-center overflow-hidden'}>
        <Contours preset="section" />
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">{words}</div>
      </div>
    </section>
  );
}

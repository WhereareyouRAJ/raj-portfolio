import { useEffect } from 'react';
import Lenis from 'lenis';
import Nav from './components/Nav';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Tools from './sections/Tools';
import Statement from './sections/Statement';
import CaseStudies from './sections/CaseStudies';
import HowIWork from './sections/HowIWork';
import Incident from './sections/Incident';
import Beyond from './sections/Beyond';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import { content } from './content';

const YEAR = new Date().getFullYear();

/** Smooth inertia scrolling (Lenis) and scene colours: the page background follows the section in view. */
function useScrollFeel() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = reduce ? null : new Lenis({ autoRaf: true, anchors: { offset: -72 }, lerp: 0.1 });

    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) document.body.style.setProperty('--scene', e.target.getAttribute('data-scene') ?? '#08090a');
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      lenis?.destroy();
    };
  }, []);
}

export default function App() {
  useScrollFeel();
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <Tools />
        <Statement />
        <HowIWork />
        <CaseStudies />
        <Incident />
        <Beyond />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-mute md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {YEAR} {content.name}, {content.location}
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Built {__BUILD_DATE__}
            </span>
            <span>Logos from devicon (MIT)</span>
          </p>
        </div>
      </footer>
    </>
  );
}

import { useEffect, useState } from 'react';
import { content } from '../content';

const LINKS = [
  { href: '#platform', label: 'Platform' },
  { href: '#case-studies', label: 'Case studies' },
  { href: '#incidents', label: 'Incidents' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        scrolled ? 'border-line bg-ink/80' : 'border-transparent bg-transparent'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-snow focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#top" className="display text-[1.0625rem] leading-none text-snow">
          {content.name}
        </a>
        <ul className="hidden items-center gap-1 text-[0.96875rem] text-fog lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-white/[0.06] hover:text-snow">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="inline-flex h-9 items-center rounded-full bg-accent px-4 text-[0.9375rem] font-semibold text-ink transition-[background-color,transform] hover:bg-[#f4ff6a] active:scale-[0.97]"
        >
          Get in touch
        </a>
      </nav>
    </header>
  );
}

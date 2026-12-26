import type { ReactNode } from 'react';

type Props = { id: string; title: string; meta?: ReactNode; children?: ReactNode };

/** Section header: big wide uppercase title, optional status on the right, optional intro. */
export default function SectionHeading({ id, title, meta, children }: Props) {
  return (
    <header className="mb-12 md:mb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id={id} className="display max-w-5xl text-[clamp(2.25rem,5vw,4.25rem)] text-snow">
          {title}
        </h2>
        {meta && <div className="pb-2">{meta}</div>}
      </div>
      {children && <p className="mt-6 max-w-[60ch] text-[1.0625rem] text-fog md:text-lg">{children}</p>}
    </header>
  );
}

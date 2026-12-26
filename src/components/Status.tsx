import type { ReactNode } from 'react';

/** Small status pill. `live` = lime dot; `wait` = hollow dot (in progress / approval). `pulse` adds a ring. */
export default function Status({ tone = 'live', pulse = false, children }: { tone?: 'live' | 'wait'; pulse?: boolean; children: ReactNode }) {
  const dot = tone === 'live' ? 'bg-accent' : 'border border-accent bg-transparent';
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1 text-sm text-snow">
      <span className={`h-2 w-2 shrink-0 rounded-full ${dot} ${pulse ? 'live-dot' : ''}`} aria-hidden="true" />
      {children}
    </span>
  );
}

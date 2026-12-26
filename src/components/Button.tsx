import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: 'solid' | 'ghost'; icon?: ReactNode };

/** Link styled as a button. Solid = lime, the one primary action; ghost = everything else. */
export default function Button({ variant = 'ghost', icon, children, className = '', ...rest }: Props) {
  const base =
    'inline-flex h-12 items-center gap-2 rounded-full px-6 text-base font-semibold whitespace-nowrap transition-[background-color,border-color,transform] duration-150 active:scale-[0.97]';
  const look =
    variant === 'solid'
      ? 'bg-accent text-ink hover:bg-[#f4ff6a]'
      : 'border border-line-strong text-snow hover:border-snow/40 hover:bg-white/[0.04]';
  return (
    <a className={`${base} ${look} ${className}`} {...rest}>
      {icon}
      {children}
    </a>
  );
}

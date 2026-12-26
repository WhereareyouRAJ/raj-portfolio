import { Fragment } from 'react';

/**
 * Tiny, safe inline markup for content.ts strings (no HTML injection):
 *   **phrase**   -> key phrase, bright white, semi-bold
 *   {{metric}}   -> number / result, lime on dark (ink on light cards), semi-bold
 *   `Tool`       -> tool name chip (mono, subtle box)
 * Everything else renders as plain text in the parent's (muted) colour.
 */
const TOKEN = /(\*\*[^*]+\*\*|\{\{[^}]+\}\}|`[^`]+`)/g;

export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) return <strong key={i} className="rt-strong">{part.slice(2, -2)}</strong>;
        if (part.startsWith('{{') && part.endsWith('}}')) return <strong key={i} className="rt-metric">{part.slice(2, -2)}</strong>;
        if (part.startsWith('`') && part.endsWith('`')) return <code key={i} className="rt-chip">{part.slice(1, -1)}</code>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

import { useReducedMotion } from 'motion/react';
import { content } from '../content';

// Logos are bundled locally (devicon, MIT licence) — no CDN at runtime.
const LOGOS = import.meta.glob('../assets/logos/*.svg', { eager: true, import: 'default' }) as Record<string, string>;
const logo = (key: string) => LOGOS[`../assets/logos/${key}.svg`];

function Item({ k, name }: { k: string; name: string }) {
  return (
    <li className="flex shrink-0 items-center gap-3">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-snow">
        <img src={logo(k)} alt="" className="h-7 w-7 object-contain" loading="lazy" />
      </span>
      <span className="text-[1.0625rem] font-medium text-snow">{name}</span>
    </li>
  );
}

/** "Tools I use" strip. Infinite marquee that pauses on hover; a static wrap with reduced motion. */
export default function Tools() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="tools-title" data-scene="#08090a" className="border-y border-line py-10">
      <div className="mx-auto mb-6 max-w-7xl px-5 md:px-8">
        <h2 id="tools-title" className="text-[1rem] font-medium text-fog">Tools I use every day</h2>
      </div>
      {reduce ? (
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-x-10 gap-y-6 px-5 md:px-8">
          {content.tools.map((t) => <Item key={t.key} k={t.key} name={t.name} />)}
        </ul>
      ) : (
        <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <ul className="marquee-track flex w-max gap-12 pr-12">
            {[...content.tools, ...content.tools].map((t, i) => (
              <Item key={`${t.key}-${i}`} k={t.key} name={t.name} />
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

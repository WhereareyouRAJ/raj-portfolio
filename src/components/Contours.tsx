import { useMemo } from 'react';

/**
 * Topographic contour lines, like the racetrack lines on landonorris.com — here they read as network routes.
 * Each cluster is a set of wobbly concentric rings that rotates very slowly (CSS only, no JS per frame).
 * A few rings carry a small lime "packet" that runs along the route.
 */
type Cluster = { cx: number; cy: number; rings: number; gap: number; seed: number; dur: number; dir: 'normal' | 'reverse' };

function ring(cx: number, cy: number, r: number, seed: number) {
  const n = 28;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + 0.16 * Math.sin(3 * a + seed) + 0.09 * Math.sin(5 * a + seed * 1.7) + 0.05 * Math.sin(2 * a - seed * 0.6);
    pts.push([cx + Math.cos(a) * r * k * 1.25, cy + Math.sin(a) * r * k]);
  }
  // Closed Catmull-Rom spline -> cubic Bézier.
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
}

const PRESETS: Record<'hero' | 'section', Cluster[]> = {
  hero: [
    { cx: 1180, cy: 180, rings: 9, gap: 46, seed: 0.4, dur: 220, dir: 'normal' },
    { cx: 140, cy: 760, rings: 8, gap: 50, seed: 2.1, dur: 260, dir: 'reverse' },
    { cx: 760, cy: 980, rings: 6, gap: 58, seed: 4.2, dur: 300, dir: 'normal' },
  ],
  section: [
    { cx: 1260, cy: 520, rings: 8, gap: 52, seed: 1.3, dur: 260, dir: 'reverse' },
    { cx: 120, cy: 120, rings: 7, gap: 48, seed: 3.3, dur: 240, dir: 'normal' },
  ],
};

export default function Contours({ preset = 'hero', className = '' }: { preset?: 'hero' | 'section'; className?: string }) {
  const clusters = useMemo(
    () =>
      PRESETS[preset].map((c) => ({
        ...c,
        paths: Array.from({ length: c.rings }, (_, i) => ring(c.cx, c.cy, 40 + i * c.gap, c.seed + i * 0.22)),
      })),
    [preset],
  );
  return (
    <svg
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full ${className}`}
      viewBox="0 0 1440 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {clusters.map((c, ci) => (
        <g key={ci} className="contour-group" style={{ '--dur': `${c.dur}s`, '--dir': c.dir } as React.CSSProperties}>
          {c.paths.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="rgba(247,248,248,0.07)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
          {[2, 5].map((i) =>
            c.paths[i] ? (
              <path
                key={`r${i}`}
                d={c.paths[i]}
                pathLength={1000}
                fill="none"
                stroke="#ebf923"
                strokeOpacity="0.75"
                strokeWidth="1.6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="contour-route"
                style={{ '--dur': `${11 + i * 3 + ci * 2}s` } as React.CSSProperties}
              />
            ) : null,
          )}
        </g>
      ))}
    </svg>
  );
}

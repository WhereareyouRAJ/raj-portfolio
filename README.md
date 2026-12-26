# Raj Kumar Singh — portfolio

Personal site for a DevOps engineer. Vite + React + TypeScript + Tailwind CSS v4 + Motion, with animated components from [React Bits](https://reactbits.dev).

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/ at http://localhost:4173
npm run lint      # oxlint
```

## Edit the content

Everything the site says lives in **`src/content.ts`** — name, roles, summary, stats, pipeline stages,
experience, projects, skills and contact links. Change the text there; no other file needs to change.

- **Email:** `contact.email` is empty on purpose. Put an address there to show an "Email me" button; leave it `''` to hide it.
- **Project link:** `projects[].link` — add a GitHub URL to show a "View the code" link.
- **Colours:** the tokens at the top of `src/index.css`. Neutral greys (`--color-ink`, `--color-surface`, `--color-line`, ...),
  one accent `--color-ok` (CI-pass green) and `--color-warn` (amber, only for the approval gate / "in progress").

## Add your resume

Copy your PDF to **`public/resume.pdf`** (exact name). The "Resume" / "Download resume" buttons point to it.
Until the file exists those buttons lead to a 404.

## Deploy later (not done yet)

**Vercel** — import the GitHub repo in Vercel. Framework preset: Vite. Build `npm run build`, output `dist`. Nothing else needed.

**GitHub Pages** — the site must be built with the repo name as its base path:

```bash
BASE_PATH=/<repo-name>/ npm run build      # PowerShell: $env:BASE_PATH="/<repo-name>/"; npm run build
```

Then publish `dist/` with the official `actions/upload-pages-artifact` + `actions/deploy-pages` workflow
(set `BASE_PATH` in the build step), and choose "GitHub Actions" as the Pages source in repo settings.
For a user site (`<user>.github.io`) or a custom domain, leave `BASE_PATH` unset.

## Structure

```
src/
  content.ts               all text (edit me)
  index.css                design tokens + global styles
  App.tsx                  page order
  sections/                Hero, Stats, Platform, Pipeline, Experience, Projects, Skills, Contact
  components/              Nav, Button, Status (CI pill), Flow (SVG connector), HeroTerminal, Terminal,
                           Reveal, SectionHeading, Icons
  components/reactbits/    vendored React Bits components (unmodified)
  lib/device.ts            withBase() helper for public/ asset paths
```

## Performance and accessibility notes

- No WebGL. The hero background is a CSS line grid with a radial fade; a brighter copy of the grid follows the
  cursor (desktop pointers only, off for reduced motion), updated with one CSS variable per animation frame.
- `prefers-reduced-motion` turns off the cursor spotlight, packet animations, typing, counters and reveals.
- Semantic landmarks, a skip link, visible focus rings, an accessible description for the architecture diagram.

## Credits and licenses

Animated components from **React Bits** by David Haz — <https://reactbits.dev> · <https://github.com/DavidHDev/react-bits>.
React Bits is licensed **MIT + Commons Clause**: free for personal and commercial use in your own projects;
the components themselves may not be sold or redistributed as a component library. Keep this notice.

Components used (in `src/components/reactbits/`, fetched from the official `-TS-TW` registry):

| Component | Where |
| --- | --- |
| RotatingText | Hero role words |
| CountUp | Stat badges |
| SpotlightCard | Project card |

Fonts: Geist and Geist Mono by Vercel (SIL Open Font License), self-hosted via Fontsource.
Design references: reactbits.dev, motionsites.ai, and the unslothai/unsloth README (stat-badge idea only; no branding copied).

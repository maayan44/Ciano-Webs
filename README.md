# ciano.webs

Portfolio of Maayan Marciano (full-stack engineer) and the ciano.webs studio.
Five full-screen scenes inside an inset frame: Opening, Work, The developer,
Studio, Contact. The Work scene shows each project's **live site** in an
angled browser screen.

Live site: https://ciano-webs.vercel.app

## Stack

React 19 · Vite 8 · TypeScript · Tailwind CSS v4 · self-hosted fonts (`@fontsource`) · EmailJS for the contact form. No router: the scenes use URL hashes and `/privacy` is a path check in `App.tsx`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Typecheck, then build into `dist` |
| `npm run preview` | Serve the build locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc` only |

Requires Node 20.19+ or 22.13+.

## Where things live

| What | Where |
|---|---|
| All copy (projects, skills, services, privacy text, EmailJS ids) | `src/content/site.ts` |
| Design tokens, glass, motion, reduced-motion rules | `src/styles/globals.css` (and `UI.md`) |
| Scene engine: hash routes, wheel / keys / swipe; the opening cycle (`useOpeningCycle.ts`) | `src/hooks/useRoute.ts`, `src/components/Stage.tsx` |
| Desktop vs. mobile switch (900px wide and 600px tall) | `src/hooks/useMediaQuery.ts`, `src/App.tsx` |
| Corner chrome (logo, key capsule, tagline, scene capsule ◂ 01/05 ▸) | `src/components/Chrome.tsx` |
| Live project screen (scaled iframe and poster) | `src/components/LiveScreen.tsx` |
| Scenes | `src/components/scenes/*.tsx` |
| Mobile page (vertical scroll, screenshots, no iframes) | `src/components/Flow.tsx` |
| Privacy page | `src/pages/Privacy.tsx` |
| Project screenshots (posters and mobile images, 1568×751) and the Le True preview video | `public/shots/` |
| Security headers, CSP (`frame-src` lists the framed sites) | `vercel.json` |

## URLs

`#/opening` · `#/work` · `#/work/<slug>` (`norish`, `zaid-peled`, `planet-b`, `le-true`) · `#/developer` · `#/studio` · `#/contact` · `/privacy`

## Adding a project

1. Add an entry to `projects` in `src/content/site.ts` and a 1568×751 screenshot in `public/shots/`.
2. Add its origin to `frame-src` in `vercel.json`.
3. Make sure the site allows being framed: no `X-Frame-Options: DENY`, and if it sends `frame-ancestors`, include `https://ciano-webs.vercel.app`.
   Check with `curl -sI <url> | grep -i -E "frame|content-security"`.

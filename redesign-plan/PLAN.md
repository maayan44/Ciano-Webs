# ciano.webs redesign: build plan for direction C

> Temporary handoff file (written 2026-12-07). Open a new conversation and say:
> **"Read `redesign-plan/PLAN.md` and build C."** Everything decided so far is below.
> Delete the `redesign-plan/` folder once the site is built.

## 0. Where we are

- Branch: `redesign` (same commit as `main` when this was written). Nothing has been built yet.
- The user chose **direction C**: a combination of B ("Story Mode", after garcy.studio) and A's project slides ("CRT Channel", after arcmarumo.com).
- Visual mockups (interactive) live on this canvas:
  https://claude.ai/artifact/6kA5v4Wq5UJMZdpEtMKqfo (frame "C — Combo"). Press Play on it.
- Mockup source copies are in `redesign-plan/mockup/` (`C-combo.dc.html` is the one to build; A and B are for reference).
  They use a canvas-specific format (`<x-dc>`, `{{holes}}`, `sc-for`, `DCLogic`). Translate them into real components; don't copy that format.
- Screenshots used in the mockup: `redesign-plan/screenshots/` (hibo.jpg, norish.jpg, zaid.jpg, 1568×751). Use them as fallbacks and posters only. The real slides show the live sites (see §5).

## 1. Rules from the user (don't break these)

1. **A new project.** None of the current code is reused. Only the text and context carry over (from `src/`: About, Services, Footer, `projects.js`).
2. **The site serves two audiences:** a portfolio for job applications (engineer first) and the ciano.webs studio for clients. **No CV on the site.**
3. **It must not look like another Claude-made site.** It should feel like the awwwards references. The user rejected designs that only borrowed a reference's "feel". Match the look and the functionality.
4. **Logo stays:** `ciano.webs` in JetBrains Mono Bold. On this dark design, the whole logo is off-white (the user allowed `.webs` to drop the green).
5. **Projects:** one horizontal slide section on desktop, in the order Hibo, Norish, Zaid & Peled, then Planet B (Lab). Le True is added later, when it's ready. **Interproduct and WeatherHub are not in the slides.** WeatherHub may appear in skills or the AI line only.
6. **Planet B** is shown only as a project. **Never use it as this site's own background.**
7. **Every project screen is the real live site, and it reacts to the cursor.** That includes Planet B: the whole real site, not a copy of its shader. Hibo, Norish, Zaid & Peled and Planet B all render as live, interactive iframes (§5). Screenshots are only loading posters and the mobile fallback.
   - In the canvas mockup only Planet B reacts, because the mockup tool can't embed iframes: there, Planet B was a copy of its shader and the others were screenshots. **Don't treat that as the design.**
8. **Developer info and skills must be on the site.** The old site had them in About; see §4.5.
9. **Don't invent stats, reviews or activity.** The notifications must be real or clearly labelled examples (§6).

## 2. References (studied in the browser on 2026-12-07)

| Ref | URL | What C takes from it |
|---|---|---|
| Garcy Studio (SOTD Dec 4 2026) | https://www.garcy.studio/ | The overall structure: the page inside an inset rounded frame (4px black margin, 18px radius, 1px hairline). Full-screen **scenes** you move through with scroll, keys or buttons. Glass notification cards stacked over a dimmed full-bleed "video". The corner chrome: wordmark top-left, a small icon cluster top-right, a mono tagline bottom-left, a media capsule bottom-right (prev / pause / counter / next). Glass Back / Continue pills. Draggable scattered cards ("drag to explore · scroll to continue"). |
| Arc's Portfolio (SOTD Nov 29 2026) | https://www.arcmarumo.com/ | **The project slide only:** text on the left (meta, headline, story, link) and the site on the right as an angled 3D screen. Horizontal slide movement and the tick progress bar (`||||||` then a dashed line, then `01 / 04`). |

Don't copy their brand assets: no Garcy smiley, sound gate, cookie gate or yellow; no Arc rainbow logo or VHS "Home Video" branding.

## 3. Tech stack (recommendation; confirm with the user in one line, then go)

Match the stack of the Zaid project the user just shipped (`../Zaid`, see its `UI.md` and `README.md`):
- **Next.js (App Router)** with a static export of `/`, **Tailwind CSS v4**, shadcn/ui (Base UI) only where a primitive helps.
- **Read `node_modules/next/dist/docs/` before writing code.** The Zaid `AGENTS.md` warns that this Next.js version has breaking changes.
- Fonts via `next/font`: **Figtree** 400/500/600/800 (UI and headlines), **DM Mono** 400/500 (labels and meta), **Instrument Serif** italic (accent words), **JetBrains Mono** 700 (logo only).
- Deploy on Vercel. Port the existing `vercel.json` security headers (HSTS, CSP), then update the CSP for §5's iframes and the endpoints.
- Write a `UI.md` (tokens, components, motion, don'ts) like the Zaid one, and a README "where things live" table.
- Move the content into one file (`src/content/site.ts`), like Zaid.

The old Vite app in `src/` can be deleted once the new app is in place. Keep `public/og-image.PNG`, then redo it to match the new look.

## 4. The design, scene by scene (desktop)

### 4.1 Tokens
- Page `#000`. Frame surface `#070707`. Text `#F4F4F2`. Muted text `rgba(255,255,255,.62–.78)`. Never go below `.55` for text people need to read.
- Glass: `rgba(58,58,62,.55)` with `backdrop-filter: blur(18px)` and `inset 0 0 0 1px rgba(255,255,255,.12–.14)`. Add the `-webkit-` prefix (Safari; see the commit "fix Safari-only navbar rendering").
- Accent `#4053FF` (cobalt): the home key and a few service cards only. Secondary light card `#F1EEE6`.
- LIVE badge green `#8CF0B4` (small, mono).
- Radii: frame 18, cards 16–22, pills 999, browser screen 14.
- Motion: scene crossfade `opacity .9s`; slide track `transform 1s cubic-bezier(.7,0,.2,1)`; notification pop `.6s cubic-bezier(.2,.9,.3,1.3)`. **Everything needs a `prefers-reduced-motion` fallback.**

### 4.2 Chrome (fixed over every scene)
- Top-left: the `ciano.webs` logo, 16px, which goes home (scene 1).
- Top-right capsule `rgba(40,40,42,.85)`, radius 12, padding 4: [cobalt square "c." → home] [black "work" → scene 2] [black mail icon → contact scene].
- Bottom-left: DM Mono 10px, `✳ FULL-STACK ENGINEER · TEL AVIV`. (**The user rejected "ENGINEERING WITH JOY". Don't use it or anything like it.**)
- Bottom-right media capsule: [◂◂ previous scene] [light ❚❚ / ▶ pause, which stops the notification cycle, the crossfade and the shader] [`01/05` scene counter] [▸ next scene].
- Input: wheel (throttled to about 1 step per second) moves scenes. Inside the work scene it moves slides first, then leaves the scene at either end. ← / → keys do the same. Touch swipe on mobile.
- Each scene gets a URL hash (`#/opening`, `#/work`, `#/developer`, `#/studio`, `#/contact`), like Garcy, so the back button and shared links work.

### 4.3 Scene 1: Opening
- Full-bleed screenshots of Hibo, Norish and Zaid & Peled crossfade (1.2s), each with a slow scale-in. Dimmed with `linear-gradient(180deg, rgba(0,0,0,.62), rgba(0,0,0,.55) 45%, rgba(0,0,0,.85))` and `grayscale(.35)`. *Option for later:* short screen recordings of each site instead of stills.
- Small mono line at about 22% height: `MAAYAN MARCIANO — FULL-STACK ENGINEER & STUDIO`.
- At about 32% height: a **glass notification card** (84px thumbnail, mono "FROM" label + "NOW", a 19px message), with two thinner glass "stack" plates under it. It cycles every 2.8s in sync with the background image. See §6 for what the messages are.
- At the bottom, bleeding off the edge: a huge `ciano.webs` in JetBrains Mono 700, about 15.4vw, letter-spacing -0.06em.

### 4.4 Scene 2: Work (the A-style slides) ← the heart of the site
- A horizontal track of 4 full-width slides. Each slide is a 12-column grid:
  - **Left (5 columns):** mono `01 / 04 — MY PRODUCT`; name in Figtree 600, about 4.6vw; an italic Instrument Serif one-liner; a glass ROLE / STACK box (DM Mono); a story paragraph of 16px at `.72`; a light "Visit live site ↗" pill.
  - **Right (columns 7–12):** an angled screen (`perspective: 1600px; transform: rotateY(-17deg) rotateX(5deg) rotateZ(.6deg)`, big soft shadow). It has a browser bar (3 dots, a domain pill, `● LIVE`), and below it the **live site** (§5) at a 1568/751 ratio.
- Bottom bar (above the chrome): glass "← Back" · tick string `|||…` that grows per slide · dashed rule · `0N / 04` · glass "Continue →".
- Slide content:

| # | Kind | Name | One-liner | Role | Stack | Story | URL |
|---|---|---|---|---|---|---|---|
| 01 | MY PRODUCT · LIVE IN PRODUCTION | Hibo | A reservation platform with a live, visual table map. | Solo developer (founder) | TypeScript monorepo · 3× Next.js · NestJS · Prisma · PostgreSQL · Redis · Socket.IO | A multi-tenant reservation platform for restaurants and bars, with a visual seat-map editor. When a guest picks a table, a Redis lock prevents double bookings and Socket.IO pushes the change live to every guest's screen. Businesses also get per-business customer lists for SMS marketing, with guest permission, one-click unsubscribe and message limits. Three apps (guest site, business dashboard, admin) on one API. | https://hibo.co.il |
| 02 | CLIENT · CULTURAL VENUE | Norish | A cafe, gallery and live-music venue the owner runs with no developer. | Full-stack rebuild | React · Vite · Node · Express · MongoDB · JWT | A full-stack rebuild for a Tel Aviv cultural venue (cafe, gallery, live music). A JWT-secured admin panel for events, orders, inventory and members lets the owner run the business with no developer. Also built an online shop and designed an NFC digital membership card for prepaid purchases. | https://www.norish.co.il |
| 03 | CLIENT | Zaid & Peled | Quiet, institutional, and a globe that never stops turning. | Design & build | Next.js · Tailwind · Canvas · shadcn/ui | A one-page site for a strategic partnerships firm: a hand-built canvas globe with travelling arcs, glass panels over deep navy, and calm motion. | https://www.zaidpeled.com |
| 04 | LAB | Planet B | A liquid that leans toward your cursor. | Concept, design & build | WebGL · GLSL · React · Framer Motion | The generative background I wrote for an electronic music community. The real site runs live in the screen on the right: move your cursor over it. | https://planetbcom.vercel.app/home |

**Highlights:** each slide also shows 2–3 short highlight lines under the one-liner (glass chips or a small list), so the key features are seen without reading the story. The user specifically missed these:
- Hibo: **Live table map** (guests pick a seat on a visual map, updated live for everyone) · **No double bookings** (Redis lock) · **SMS marketing for businesses** (opt-in lists, one-click unsubscribe, message limits).
- Norish: **Owner-run admin** (events, orders, inventory, members) · **Online shop** · **NFC membership card** for prepaid purchases.
- Zaid & Peled: **Hand-built canvas globe** · **Glass UI over deep navy**.
- Planet B: **Live WebGL shader** · **Reacts to your cursor**.
- Leave out test counts (Playwright/CI numbers); the user said tests aren't relevant here.

Facts to check against the repos before shipping: Hibo is in `../goodies` (README: 3 Next.js apps, a NestJS API, Postgres via Prisma, Redis for locks/OTP). Norish is in `../norish-new`. Zaid & Peled is in `../Zaid`. Planet B is in `../PlanetB/app` (the shader is `src/components/layout/ReactiveBackground.jsx`).

### 4.5 Scene 3: The developer (skills, replaces the old About)
- Left: mono `THE DEVELOPER`; headline "Hi, I'm Maayan. I *sweat* the details." (italic serif on *sweat*); paragraph "Full-stack engineer in Tel Aviv. I design and ship products end to end: interfaces, APIs, databases and the AI layer on top. Hibo is my own product; ciano.webs is where I build for clients."
- Three glass stat cards: **10+** projects delivered · **2+** years building · **100%** custom built. These come from the old site's About; **confirm the numbers with the user.**
- Right: five glass rows (mono label, 17px list):
  - LANGUAGES: JavaScript · TypeScript (also familiar with Java, C, Python)
  - FRONT-END: React (Hooks, Context API) · Next.js · Vite · Tailwind CSS · Shopify Liquid
  - BACK-END: Node.js · Express · NestJS · REST APIs · Socket.IO · JWT auth · Claude API
  - DATABASES: PostgreSQL (Prisma) · MongoDB · Redis · SQLite
  - DEVOPS: GitHub Actions (CI) · Vercel · Railway · Supabase · Cloudflare
  - **This list comes from the user's CV (given 2026-12-07). Use it as is.** Leave testing out of the headline lists; the user said tests aren't relevant to show.
- Optional: a GitHub and LinkedIn link row.

### 4.6 Scene 4: Studio (services, draggable)
- Centred headline: "Same engineering, *built for* your business."
- Six scattered, rotated cards you can drag with the pointer (pointer events, touch too). On drop, stop the movement; keep the position in state.
  - SERVICE 01 Full-stack platforms (cobalt)
  - SERVICE 02 Custom websites (`#F1EEE6`)
  - SERVICE 03 Landing pages (glass)
  - SERVICE 04 Shopify & e-commerce (`#F1EEE6`)
  - STACK: Next.js · NestJS · PostgreSQL · Redis · Socket.IO (`#161618`)
  - ALSO: AI agents on the Claude API (cobalt)
- Service descriptions, from the old `Services.jsx`, for hover or expand if wanted: "Fully custom-built sites from scratch. No templates, no shortcuts." / "High-converting single pages… Fast, focused, effective." / "Custom backends, databases and admin panels… Secure, scalable, yours to control." / "Full e-commerce builds, from Shopify boutique stores to custom React platforms."
- Bottom mono line: `DRAG TO EXPLORE · SCROLL TO CONTINUE`.

### 4.7 Scene 5: Contact
- "Got a project?" with "*Say hi.*" in italic serif, at about 7vw.
- A glass "draft message" card: "YOU → CIANO.WEBS · DRAFT / Hi! I have something I want to build…".
- Buttons: **Send on WhatsApp →** (`https://wa.me/972509127255`) and **LinkedIn ↗** (`https://www.linkedin.com/in/maayan-marciano/`).
- Footer info somewhere in this scene: © year, a **Privacy policy** link (the old site has a `/privacy` route; port its text to the new app).
- The old site used an EmailJS form (`src/components/Contact.jsx`, IDs in that file). **Ask** whether to keep a form or go WhatsApp/LinkedIn only, as in the mockup.

### 4.8 Mobile and accessibility
- Under about 900px, drop the scene takeover. Use a normal vertical scroll of the same sections. Work becomes swipeable cards: the screen sits on top with no tilt, the text below it.
- The live iframes are desktop only. Mobile shows the screenshots plus a "Visit live site" link.
- All controls are real `<button>` or `<a>` elements with `aria-label` on icon buttons. Hidden scenes get `aria-hidden` and `inert`. Keep contrast at 4.5:1 or better. Touch targets are at least 44px. Focus styles are visible.

## 5. Live sites inside the slides (user's request)

- The right-hand screen renders the **real site in an `<iframe>`** for **all four projects**, so visitors can move the cursor, hover, scroll and click inside it. Zaid & Peled's globe, Norish's site and Hibo's search react, and Planet B's real site (its whole page, not only its background) reacts to the cursor by itself. **Don't copy Planet B's shader into this site.**
- Planet B: frame `https://planetbcom.vercel.app/home`. In `../PlanetB/app/src/App.jsx`, `/home` renders the Home page directly; the quote gate is only on `/`. The site has music (`public/aera.mp3`, `src/hooks/useAudio.jsx`). Make sure it can't autoplay inside the frame; browsers normally block it until the visitor clicks. Check the mute button still works inside the frame.
- While a slide's iframe is live, the page-level wheel and keyboard slide navigation must not hijack scrolling inside the iframe. Wheel events over an iframe go to the framed site anyway, so slide changes happen from the Back/Continue pills, from the wheel outside the screen, or from ← / →.
- Performance: mount the iframe **only for the active slide**, plus maybe a preload of the next one. Show the screenshot as a poster until the iframe's `load` fires. Use `loading="lazy"` and a `title` on every iframe.
- Sizing: render the iframe at a desktop size (for example 1440×690) and `transform: scale()` it down to fit the screen, so the sites show their desktop layout.
- **Framing permissions (must be done on the other sites):** each site must allow being framed by ciano.webs. That means a `Content-Security-Policy: frame-ancestors 'self' https://ciano-webs.vercel.app <final domain>` header and no `X-Frame-Options: DENY`. Check and update each:
  - `../goodies` (hibo.co.il): its Next.js headers config.
  - `../norish-new`: its Vercel/server headers.
  - `../Zaid` (zaidpeled.com): `next.config.ts` headers.
  - `../PlanetB` (`vercel.json`).
  - Check with `curl -sI <url> | grep -i -E "frame|content-security"`.
- On this site's CSP: `frame-src https://hibo.co.il https://www.norish.co.il https://www.zaidpeled.com https://planetbcom.vercel.app`.
- If a site can't be framed, fall back to its screenshot with the LIVE badge removed.
- The 3D tilt on an iframe works in modern browsers. Test clicks and scroll inside the tilted iframe in Chrome, Safari and Firefox.

## 6. Opening notifications: real or labelled

Right now they're illustrative ("Table for 2 at 19:00, confirmed." / "New event published to the site." / "Deployed to production."). **Ask the user which path to take:**
1. **Real (recommended where cheap):**
   - **Deploys and commits:** a Vercel serverless route (`/api/activity`) reads the public GitHub events API, or Vercel deployment webhooks stored in a small KV store, for the user's repos. It returns the last N events as `{source, message, timeAgo}`. Cache it for about 60s.
   - **Hibo:** add a public, anonymised endpoint to Hibo's NestJS API, e.g. `GET /public/activity` returning counts or recent events with no names or venues ("A table for 2 was just booked"). This needs a change in `../goodies`.
   - **Norish:** an optional endpoint in its Express API for "new event published".
   - Show the real time ("2h ago") instead of "NOW" when the event isn't recent.
2. **Labelled examples:** keep fixed messages, but change the label to something like `EXAMPLE · HIBO BOOKINGS`.

Never present invented activity as live.

## 7. Build order (checklist)

1. [ ] Confirm the stack (§3) and the three open questions in one message: the stats numbers, the skills list, contact form or not, and the notification path (§6).
2. [ ] Scaffold the Next.js + Tailwind v4 app on `redesign` (remove the old Vite app). Fonts. Tokens in `globals.css`. `src/content/site.ts` with all copy from §4.
3. [ ] Frame + chrome + the scene engine (state, hash routes, wheel/keys/swipe with throttle, reduced motion, `inert` on hidden scenes).
4. [ ] Scene 1 Opening (crossfade, notification stack, huge wordmark).
5. [ ] Scene 2 Work: slide track, angled screen, browser bar, tick bar, screenshot posters.
6. [ ] Live iframes (§5): active-slide only, scaled, poster fallback. Update the CSP. Then update the framing headers in the four other repos (ask before touching other repos).
7. [ ] Scene 3 Developer, scene 4 Studio (drag), scene 5 Contact plus the Privacy page.
8. [ ] Mobile layout (§4.8).
9. [ ] Notifications (§6), real or labelled.
10. [ ] SEO/OG: title "ciano.webs — Full-stack engineer & studio", description, a new og-image, favicon (keep the "c" idea, new colours). `vercel.json` headers.
11. [ ] `UI.md` + README. Run lint and build. Test in the browser (Chrome + Safari): every scene, keys, wheel, drag, the iframes, reduced motion, mobile.
12. [ ] Commit on `redesign` (only when the user asks), then open a PR to `main` if asked.

## 8. Later
- Add **Le True** (le-true.com, Shopify, "capsule collections"; the old copy is in `src/data/projects.js`) as slide 05 when the user says it's ready.
- Possibly short screen recordings for the opening instead of stills.

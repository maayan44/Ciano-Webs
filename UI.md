# UI rules

Direction "C": Garcy-style story scenes plus Arc-style project slides. Dark, glass, mono labels, one cobalt accent.

## Tokens (`src/styles/globals.css`, `@theme`)

| Token | Value | Use |
|---|---|---|
| `page` | `#000` | Outside the frame (4px margin) |
| `surface` | `#070707` | Frame surface |
| `ink` | `#F4F4F2` | Text, light pills |
| muted text | `white/62-78` | Never below `.55` for text people need to read |
| `cobalt` | `#4053FF` | Home key, a few service cards, the form avatar. Nothing else. |
| `paper` | `#F1EEE6` | Light service cards |
| `live` | `#8CF0B4` | `● LIVE` badge, highlight bullets, success line |
| `capsule` | `rgba(40,40,42,.85)` | Corner capsules |
| glass | `rgba(58,58,62,.55)`, `blur(18px)`, inset 1px `white/13` | `glass` utility. Always ships with the `-webkit-` prefix. |

Radii: frame 18 · cards 16-22 · pills full · browser screen 14 · capsule keys 9.

## Type

- **Figtree** 400/500/600: UI and headlines (`tracking -0.04 to -0.05em` on big type).
- **DM Mono** 400: labels, meta, numbers in chrome (`.mono-label`: 11px, `.12em`).
- **Instrument Serif** italic: one accent phrase per headline (`.accent`).
- **JetBrains Mono** 700: the `ciano.webs` logo only (`.logo`). The whole logo is off-white.

## Components

`glass-pill` (secondary actions, min 44px) · `light-pill` (primary action) · `LiveScreen` (browser bar, live iframe, poster) · corner chrome (`Chrome.tsx`).

## Motion

| What | Spec |
|---|---|
| Scene change | opacity `.9s ease` (`.scene`) |
| Slide track | transform `1s cubic-bezier(.7,0,.2,1)` (`.track`) |
| Opening cover flow | transform `.9s cubic-bezier(.2,.7,.2,1)`, steps every 2.8s (`.cover`) |
| Wheel | one step per gesture, locked for 1s |

Every animation has a `prefers-reduced-motion` fallback. The opening cover flow turns through two rounds (about 28s) and then rests on Hibo; a click takes over, so nothing loops forever (WCAG 2.2.2). With reduced motion it does not cycle at all. The Le True preview video plays three times per visit to its slide, then stops. There is no pause button, because nothing moves on its own indefinitely.

## Accessibility

Hidden scenes and off-screen slides get `inert` and `aria-hidden`. Icon buttons have `aria-label`. A polite live region announces scene changes. Touch targets are 44px or more. Focus ring: 2px ink.

## Don'ts

- No "ENGINEERING WITH JOY" or anything like it in the tagline.
- Never use Planet B (or its shader) as this site's background. It appears only as a project, through its real site.
- Never show invented activity (fake notifications, stats or reviews) as if it were live.
- No em or en dashes in site copy: use a plain hyphen (-).
- No CV, no test counts, no invented stats.
- No Garcy smiley, sound gate or yellow. No Arc rainbow or VHS branding.
- Interproduct and WeatherHub are not in the slides.

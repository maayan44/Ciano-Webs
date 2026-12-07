/**
 * All copy for the site lives here. Components only lay it out.
 * Facts were checked against the project repos (../goodies, ../norish-new,
 * ../Zaid, ../PlanetB) on 2026-12-07.
 */

export const person = {
  whatsapp: 'https://wa.me/972509127255',
  linkedin: 'https://www.linkedin.com/in/maayan-marciano/',
  github: 'https://github.com/maayan44',
  email: 'cixno44@gmail.com',
}

export const chrome = {
  tagline: '✳ FULL-STACK ENGINEER · TEL AVIV',
}

/* ── Scenes ──────────────────────────────────────────────────────────── */

export const scenes = [
  { id: 'opening', label: 'Opening' },
  { id: 'work', label: 'Work' },
  { id: 'developer', label: 'The developer' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const

export type SceneId = (typeof scenes)[number]['id']

/* ── Opening ─────────────────────────────────────────────────────────── */

export const opening = {
  kicker: 'MAAYAN MARCIANO - FULL-STACK ENGINEER',
  hint: 'CLICK A COVER TO OPEN IT',
}

/* ── Work ────────────────────────────────────────────────────────────── */

/** Card colours, shared by the opening covers and the service cards. */
export type Tone = 'cobalt' | 'paper' | 'glass' | 'ink'

export type Project = {
  slug: string
  kind: string
  name: string
  /** A few words on what it is, shown under the opening covers. */
  tagline: string
  oneLiner: string
  highlights: { title: string; detail: string }[]
  role: string
  stack: string
  story: string
  /** Used on small screens, where the live site isn't embedded. */
  storyMobile?: string
  url: string
  domain: string
  /** Screenshot (1568×751) shown until the iframe loads, and on mobile. */
  poster?: string
  posterAlt: string
  /** Not launched yet: no live site link, and the screen plays `video` instead of an iframe. */
  comingSoon?: boolean
  video?: string
  /** Its cover in the opening cover flow: colour, and which part of the screenshot shows. */
  cover: { tone: Tone; pos?: string }
}

export const projects: Project[] = [
  {
    slug: 'hibo',
    cover: { tone: 'cobalt', pos: '50% 40%' },
    kind: 'MY PRODUCT · LIVE IN PRODUCTION',
    name: 'Hibo',
    tagline: 'Reservation platform with a live table map',
    oneLiner: 'A reservation platform with a live, visual table map.',
    highlights: [
      { title: 'Live table map', detail: 'guests pick a seat, updated live for everyone' },
      { title: 'No double bookings', detail: 'a Redis lock holds the table' },
      { title: 'SMS marketing', detail: 'opt-in lists, one-click unsubscribe, message limits' },
    ],
    role: 'Solo developer (founder)',
    stack: 'TypeScript monorepo · 3× Next.js · NestJS · Prisma · PostgreSQL · Redis · Socket.IO',
    story:
      "A multi-tenant reservation platform for restaurants and bars, with a visual seat-map editor. When a guest picks a table, a Redis lock prevents double bookings and Socket.IO pushes the change live to every guest's screen. Businesses also get per-business customer lists for SMS marketing, with guest permission, one-click unsubscribe and message limits. Three apps (guest site, business dashboard, admin) on one API.",
    url: 'https://hibo.co.il',
    domain: 'hibo.co.il',
    poster: '/shots/hibo.jpg',
    posterAlt: 'Hibo home page with a table search',
  },
  {
    slug: 'norish',
    cover: { tone: 'paper', pos: '50% 50%' },
    kind: 'CLIENT · CULTURAL VENUE',
    name: 'Norish',
    tagline: 'Cafe, gallery and live music venue',
    oneLiner: 'A cafe, gallery and live-music venue the owner runs with no developer.',
    highlights: [
      { title: 'Owner-run admin', detail: 'events, orders, inventory, members' },
      { title: 'Online shop', detail: 'products and orders in one place' },
      { title: 'NFC membership card', detail: 'for prepaid purchases' },
    ],
    role: 'Full-stack rebuild',
    stack: 'React · Vite · Node · Express · MongoDB · JWT',
    story:
      'A full-stack rebuild for a Tel Aviv cultural venue (cafe, gallery, live music). A JWT-secured admin panel for events, orders, inventory and members lets the owner run the business with no developer. Also built an online shop and designed an NFC digital membership card for prepaid purchases.',
    url: 'https://www.norish.co.il',
    domain: 'norish.co.il',
    poster: '/shots/norish.jpg',
    posterAlt: 'Norish home page with a cream wordmark on a dark wall',
  },
  {
    slug: 'zaid-peled',
    cover: { tone: 'ink', pos: '30% 50%' },
    kind: 'CLIENT',
    name: 'Zaid & Peled',
    tagline: 'Strategic partnerships firm',
    oneLiner: 'A calm, confident site for a firm that connects businesses and governments across borders.',
    highlights: [
      { title: 'Frosted glass on deep navy', detail: 'slow, deliberate motion' },
    ],
    role: 'Design & build',
    stack: 'Next.js · Tailwind · shadcn/ui',
    story:
      "A one-page site for an international partnerships and business diplomacy firm. It needed to feel discreet, trusted and global, like the firm's work, so the content sits on frosted glass over deep navy and every animation stays slow and quiet.",
    url: 'https://www.zaidpeled.com',
    domain: 'zaidpeled.com',
    poster: '/shots/zaid.jpg',
    posterAlt: 'Zaid & Peled hero over a navy globe',
  },
  {
    slug: 'planet-b',
    cover: { tone: 'paper', pos: '50% 45%' },
    kind: 'CLIENT',
    name: 'Planet B',
    tagline: 'Electronic music community',
    oneLiner: 'A website for an electronic music community, built to feel like entering another world.',
    highlights: [
      { title: 'Live WebGL shader', detail: 'rendered in real time in the browser' },
      { title: 'Reacts to your cursor', detail: 'try it on the screen' },
    ],
    role: 'Concept, design & build',
    stack: 'WebGL · GLSL · React · Framer Motion',
    story:
      'A website for an electronic music community. Visitors enter through a gate page into a world of moving visuals and sound, then explore events, meet the community and ask to join. The real site runs live in the screen on the right: move your cursor over it.',
    storyMobile:
      'A website for an electronic music community. Visitors enter through a gate page into a world of moving visuals and sound, then explore events, meet the community and ask to join. Open the live site and move your cursor or finger over it.',
    url: 'https://planetbcom.vercel.app/home',
    domain: 'planetbcom.vercel.app',
    poster: '/shots/planetb.jpg',
    posterAlt: 'Planet B home page over its blue liquid background',
  },
  {
    slug: 'le-true',
    cover: { tone: 'ink' },
    kind: 'CLIENT · COMING SOON',
    name: 'Le True',
    tagline: 'Designer clothing brand',
    oneLiner: 'Elegant e-commerce via Shopify.',
    highlights: [
      { title: 'Capsule collections', detail: 'limited-edition drops, brought to life' },
      { title: 'A highly designed product page', detail: 'with unique features' },
      { title: 'Sharp visuals', detail: 'and refined typography' },
    ],
    role: 'Design & Shopify build',
    stack: 'Shopify · Liquid · custom theme sections',
    story:
      "We set out to build a unique e-commerce experience that brings the brand's limited-edition capsule collections to life. Versatile pieces that transition seamlessly from effortless daywear to evening statements, balancing the classic with the bold. Each garment is thoughtfully crafted with a focus on silhouette, quality, comfort, and texture.",
    url: 'https://le-true.com',
    domain: 'le-true.com',
    posterAlt: 'Le True store preview video',
    comingSoon: true,
    video: '/shots/letrue.mp4',
  },
]

/* ── Developer ───────────────────────────────────────────────────────── */

export const developer = {
  kicker: 'THE DEVELOPER',
  intro:
    'Full-stack engineer in Tel Aviv. I design and ship products end to end: interfaces, APIs, databases and the AI layer on top. Hibo is my own product; ciano.webs is where I build for clients.',
  stats: [
    { value: '10+', label: 'PROJECTS DELIVERED' },
    { value: '2+', label: 'YEARS BUILDING' },
    { value: '100%', label: 'CUSTOM BUILT' },
  ],
  /** From the user's CV (2026-12-07). Use as is. */
  skills: [
    { label: 'LANGUAGES', items: 'JavaScript · TypeScript', also: 'ALSO USED · JAVA · C · PYTHON' },
    { label: 'FRONT-END', items: 'React (Hooks, Context API) · Next.js · Vite · Tailwind CSS · Shopify Liquid' },
    { label: 'BACK-END', items: 'Node.js · Express · NestJS · REST APIs · Socket.IO · JWT auth · Claude API' },
    { label: 'DATABASES', items: 'PostgreSQL (Prisma) · MongoDB · Redis · SQLite' },
    { label: 'DEVOPS', items: 'GitHub Actions (CI) · Vercel · Railway · Supabase · Cloudflare' },
  ],
}

/* ── Services ────────────────────────────────────────────────────────── */

export type ServiceCard = {
  kicker: string
  title: string
  body?: string
  tone: Tone
  /** Starting position in % of the scene, and rotation in degrees. */
  x: number
  y: number
  rot: number
}

export const services = {
  hint: 'DRAG TO EXPLORE · SCROLL TO CONTINUE',
  cards: [
    { kicker: 'SERVICE 01', title: 'Full-stack platforms', body: 'Custom backends, databases and admin panels. Secure, scalable, yours to control.', tone: 'cobalt', x: 6, y: 12, rot: -8 },
    { kicker: 'SERVICE 02', title: 'Custom websites', body: 'Built from scratch. No templates, no shortcuts.', tone: 'paper', x: 73, y: 9, rot: 6 },
    { kicker: 'SERVICE 03', title: 'Landing pages', body: 'Single pages that turn visitors into leads. Fast, focused, effective.', tone: 'glass', x: 4, y: 57, rot: 4 },
    { kicker: 'SERVICE 04', title: 'Shopify & e-commerce', body: 'From Shopify boutique stores to custom React shops.', tone: 'paper', x: 76, y: 54, rot: -5 },
    { kicker: 'STACK', title: 'Next.js · NestJS · PostgreSQL · Redis · Socket.IO', tone: 'ink', x: 25, y: 68, rot: 9 },
    { kicker: 'ALSO', title: 'AI agents on the Claude API', tone: 'cobalt', x: 58, y: 70, rot: -3 },
  ] satisfies ServiceCard[],
}

/* ── Contact ─────────────────────────────────────────────────────────── */

export const contact = {
  draftLabel: 'YOU → CIANO.WEBS · DRAFT',
  placeholder: 'Hi! I have something I want to build…',
  topics: ['Platform', 'Website', 'Landing page', 'Shopify', 'Job opportunity', 'Something else'],
  /** EmailJS (public keys by design; the template expects these field names). */
  emailjs: {
    serviceId: 'service_u5qvnuq',
    templateId: 'template_jn5fk9y',
    publicKey: '5vInr2hH0Gld7dBPo',
  },
}

/* ── Privacy (ported from the old site) ──────────────────────────────── */

export const privacy = [
  {
    title: 'What we collect',
    body: 'When you submit the contact form, we collect your name, email address, and message. No other personal data is collected. We do not use cookies, analytics trackers, or any third-party tracking scripts.',
  },
  {
    title: 'Why we collect it',
    body: 'Your contact details are used solely to respond to your inquiry. We do not use them for marketing, and we do not add you to any mailing list without your explicit consent.',
  },
  {
    title: 'How it is processed',
    body: 'Contact form submissions are delivered via EmailJS, a third-party email delivery service. Your message is transmitted through their infrastructure to reach us. EmailJS acts as a data processor on our behalf. You can review their privacy policy at emailjs.com.',
  },
  {
    title: 'Embedded sites',
    body: 'The project screens show the live project sites in embedded frames. Those sites are loaded from their own domains and are covered by their own policies.',
  },
  {
    title: 'Who we share it with',
    body: 'We do not sell, rent, or share your personal data with any third parties beyond EmailJS as described above.',
  },
  {
    title: 'How long we keep it',
    body: 'Messages received via the contact form are kept only as long as needed to respond to your inquiry, and are deleted from our inbox thereafter.',
  },
  {
    title: 'Your rights',
    body: `You have the right to request access to, correction of, or deletion of any personal data we hold about you. To exercise these rights, contact us directly at ${person.email} and we will respond within 30 days.`,
  },
  {
    title: 'Legal basis',
    body: 'Data is processed on the basis of legitimate interest (responding to a direct inquiry you initiated). This policy complies with the Israeli Privacy Protection Law and, where applicable, the EU General Data Protection Regulation (GDPR).',
  },
]

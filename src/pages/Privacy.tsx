import { privacy } from '../content/site'

/** Change this when the policy text changes, not every year. */
const PRIVACY_UPDATED = 'DECEMBER 2026'

/** /privacy, in the site's frame and type. Text ported from the old site. */
export function Privacy() {
  const year = new Date().getFullYear()
  return (
    <div className="min-h-svh bg-page p-1">
      <div className="relative min-h-[calc(100svh-8px)] rounded-[18px] bg-surface px-5 pt-28 pb-20 shadow-[inset_0_0_0_1px_rgba(255,255,255,.1)]">
        <a href="/" className="logo absolute top-4 left-[18px] text-[16px]">
          ciano.webs
        </a>
        <a href="/" className="glass-pill absolute top-3 right-3">
          ← Back
        </a>
        <main className="mx-auto max-w-[680px]">
          <p className="mono-label m-0">LAST UPDATED · {PRIVACY_UPDATED}</p>
          <h1 className="mt-4 mb-12 text-[clamp(44px,6vw,80px)] leading-[.95] font-semibold tracking-[-0.045em]">
            Privacy <span className="accent">policy</span>
          </h1>
          {privacy.map((s) => (
            <section key={s.title} className="mb-9">
              <h2 className="mb-2 text-[17px] font-semibold">{s.title}</h2>
              <p className="m-0 text-[16px] leading-[1.7] text-ink/72">{s.body}</p>
            </section>
          ))}
        </main>
        <p className="m-0 mt-16 text-center font-mono text-[10px] tracking-[.1em] text-white/62">© {year} CIANO.WEBS</p>
      </div>
    </div>
  )
}

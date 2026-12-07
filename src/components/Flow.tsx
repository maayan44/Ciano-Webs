import { useEffect, type ReactNode } from 'react'
import { chrome, projects, scenes } from '../content/site'
import { parseHash } from '../hooks/useRoute'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { useOpeningCycle } from '../hooks/useOpeningCycle'
import { TopChrome } from './Chrome'
import { LiveScreen } from './LiveScreen'
import { ProjectLink } from './ProjectLink'
import { ProjectFacts } from './ProjectFacts'
import { pad } from '../lib/format'
import { Opening } from './scenes/Opening'
import { Developer } from './scenes/Developer'
import { StudioList } from './scenes/Studio'
import { Contact, ContactFooter } from './scenes/Contact'

/**
 * The small-screen layout: the same scenes as a normal vertical page.
 * No live iframes here; each project shows its screenshot and a link.
 */
export function Flow() {
  const reduced = useReducedMotion()
  const tick = useOpeningCycle(true)

  // Scene links (#/work…) scroll to their section here instead of switching scenes.
  useEffect(() => {
    const toScene = (hash: string, smooth: boolean) => {
      const { scene } = parseHash(hash)
      document.getElementById(scenes[scene].id)?.scrollIntoView({ behavior: smooth && !reduced ? 'smooth' : 'auto' })
    }
    if (location.hash) toScene(location.hash, false)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#/"]')
      if (!a) return
      e.preventDefault()
      const hash = a.getAttribute('href')!
      history.replaceState(null, '', hash)
      toScene(hash, true)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [reduced])

  return (
    <div className="bg-page p-1">
      <div className="relative overflow-clip rounded-[18px] bg-surface shadow-[inset_0_0_0_1px_rgba(255,255,255,.1)]">
        <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-10 h-20 bg-linear-to-b from-black/85 to-transparent" />
        <TopChrome fixed />
        <main>
          <section id="opening" aria-label="Opening" className="relative h-svh min-h-[560px]">
            <Opening tick={tick} />
          </section>

          <Block id="work" label="Work">
            <h2 className="mono-label m-0 px-5">SELECTED WORK</h2>
            <ul className="m-0 mt-5 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none]">
              {projects.map((p, i) => (
                <li key={p.slug} className="flex w-[86vw] max-w-[440px] shrink-0 snap-start flex-col gap-4">
                  <LiveScreen project={p} live={!!p.video} />
                  <span className="mono-label">
                    {pad(i + 1)} / {pad(projects.length)} — {p.kind}
                  </span>
                  <h3 className="m-0 text-[44px] leading-[.92] font-semibold tracking-[-0.045em]">{p.name}</h3>
                  <p className="accent m-0 text-[22px] leading-[1.1] text-ink/90">{p.oneLiner}</p>
                  <ProjectFacts project={p} />
                  <p className="m-0 text-[15px] leading-normal text-ink/72">{p.storyMobile ?? p.story}</p>
                  <ProjectLink project={p} />
                </li>
              ))}
            </ul>
            <p className="mono-label m-0 mt-2 px-5 text-white/60!">SWIPE FOR MORE →</p>
          </Block>

          <Block id="developer" label="The developer">
            <Developer />
          </Block>

          <Block id="studio" label="Studio">
            <StudioList />
          </Block>

          <Block id="contact" label="Contact">
            <Contact />
          </Block>
        </main>

        <footer className="flex flex-col items-center gap-1 px-5 pt-6 pb-8 text-center">
          <ContactFooter />
          <p className="m-0 font-mono text-[10px] tracking-[.1em] text-white/62">{chrome.tagline}</p>
        </footer>
      </div>
    </div>
  )
}

function Block({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={label} className="scroll-mt-16 py-20">
      {children}
    </section>
  )
}

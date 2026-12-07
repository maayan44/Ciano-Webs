import { chrome, scenes } from '../content/site'
import { sceneHref } from '../hooks/useRoute'
import { pad } from '../lib/format'

const key = 'flex size-[38px] items-center justify-center rounded-[9px]'

const MailIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)

/** Top-left wordmark and the top-right key capsule. Shared by both layouts. */
export function TopChrome({ fixed = false }: { fixed?: boolean }) {
  const pos = fixed ? 'fixed' : 'absolute'
  return (
    <>
      <a href={sceneHref('opening')} className={`logo ${pos} top-4 left-[18px] z-20 text-[16px]`} aria-label="ciano.webs, home">
        ciano.webs
      </a>
      <nav aria-label="Site" className={`${pos} top-3 right-3 z-20 flex gap-1 rounded-xl bg-capsule p-1`}>
        <a href={sceneHref('opening')} aria-label="Home" className={`${key} logo bg-cobalt text-[15px]`}>
          c.
        </a>
        <a href={sceneHref('work')} className="flex h-[38px] items-center rounded-[9px] bg-black px-3 text-[13px] font-medium">
          work
        </a>
        <a href={sceneHref('contact')} aria-label="Contact" className={`${key} bg-black`}>
          <MailIcon />
        </a>
      </nav>
    </>
  )
}

type SceneNavProps = {
  scene: number
  onPrev: () => void
  onNext: () => void
}

/** Bottom chrome on the desktop stage: tagline, and the scene capsule (◂ 01/05 ▸). */
export function BottomChrome({ scene, onPrev, onNext }: SceneNavProps) {
  return (
    <>
      <p className="absolute bottom-3 left-3 z-20 m-0 font-mono text-[10px] tracking-[.1em] rounded-md bg-black/60 px-2 py-1 text-white/80">{chrome.tagline}</p>
      <div className="absolute right-3 bottom-3 z-20 flex gap-1 rounded-xl bg-capsule p-1">
        <button type="button" onClick={onPrev} disabled={scene === 0} aria-label="Previous scene" className={`${key} bg-black disabled:opacity-35`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d="M9 1.2v9.6L1.5 6 9 1.2Z" />
          </svg>
        </button>
        <span className="flex h-[38px] items-center px-2.5 font-mono text-[11px] text-white/70">
          <span className="sr-only">Scene </span>
          {pad(scene + 1)}
          <span aria-hidden="true">/</span>
          <span className="sr-only"> of </span>
          {pad(scenes.length)}
        </span>
        <button type="button" onClick={onNext} disabled={scene === scenes.length - 1} aria-label="Next scene" className={`${key} bg-ink text-surface disabled:bg-black disabled:text-ink disabled:opacity-35`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d="M3 1.2v9.6L10.5 6 3 1.2Z" />
          </svg>
        </button>
      </div>
    </>
  )
}

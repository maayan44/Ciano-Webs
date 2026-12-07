import { useEffect, useState } from 'react'
import { projects, type Project } from '../../content/site'
import { LiveScreen } from '../LiveScreen'
import { ProjectLink } from '../ProjectLink'
import { ProjectFacts } from '../ProjectFacts'
import { pad } from '../../lib/format'

const total = pad(projects.length)

type Props = {
  slide: number
  /** The scene is on screen. Live sites only mount while it is. */
  active: boolean
  onBack: () => void
  onContinue: () => void
}

/** Scene 2: a horizontal track of project slides, each with the live site on an angled screen. */
export function Work({ slide, active, onBack, onContinue }: Props) {
  // Keep the slide we just left mounted through the 1s slide transition.
  const [lingering, setLingering] = useState<number | null>(null)
  const [prevSlide, setPrevSlide] = useState(slide)
  if (prevSlide !== slide) {
    setLingering(prevSlide)
    setPrevSlide(slide)
  }
  useEffect(() => {
    if (lingering === null) return
    const t = setTimeout(() => setLingering(null), 1100)
    return () => clearTimeout(t)
  }, [lingering])

  return (
    <div className="absolute inset-0">
      <h2 className="sr-only">Work</h2>
      <div className="absolute inset-x-0 top-[70px] bottom-[140px] overflow-hidden [@media(max-height:780px)]:top-[62px] [@media(max-height:780px)]:bottom-[118px]">
        <div className="track flex h-full" style={{ transform: `translateX(${-slide * 100}%)` }}>
          {projects.map((p, i) => (
            <Slide
              key={p.slug}
              project={p}
              index={i}
              current={i === slide}
              live={active && (i === slide || i === lingering)}
            />
          ))}
        </div>
      </div>

      <div className="absolute right-[4vw] bottom-[76px] left-[4vw] flex [@media(max-height:780px)]:bottom-[64px] items-center gap-4 font-mono text-[11px] text-white/70">
        <button type="button" onClick={onBack} className="glass-pill">
          ← Back
        </button>
        <span aria-hidden="true" className="tracking-[2px]">
          {'|'.repeat(6 + slide * 9)}
        </span>
        <span aria-hidden="true" className="flex-1 border-t border-dashed border-white/35" />
        <span aria-live="polite">
          <span className="sr-only">Project </span>
          {pad(slide + 1)} / {total}
        </span>
        <button type="button" onClick={onContinue} className="glass-pill">
          Continue →
        </button>
      </div>
    </div>
  )
}

function Slide({ project: p, index, current, live }: { project: Project; index: number; current: boolean; live: boolean }) {
  return (
    <article
      aria-label={`${p.name}, project ${index + 1} of ${projects.length}`}
      aria-hidden={!current}
      inert={!current}
      className="grid h-full flex-[0_0_100%] grid-cols-12 items-center gap-6 px-[4vw]"
    >
      <div
        data-active={current}
        data-scroll
        className="slide-copy col-span-5 flex max-h-full flex-col gap-[clamp(10px,1.9vh,20px)] overflow-y-auto py-2 [scrollbar-width:none]"
      >
        <span className="mono-label">
          {pad(index + 1)} / {total} - {p.kind}
        </span>
        <h3 className="m-0 text-[clamp(40px,min(4.6vw,8.5vh),76px)] leading-[.92] font-semibold tracking-[-0.045em]">{p.name}</h3>
        <p className="accent m-0 text-[clamp(22px,2vw,30px)] leading-[1.1] text-ink/90">{p.oneLiner}</p>

        <ProjectFacts project={p} />

        <p className="m-0 max-w-[480px] text-[clamp(14px,1.75vh,16px)] leading-normal text-ink/72 [@media(max-height:800px)]:line-clamp-4">{p.story}</p>

        <ProjectLink project={p} />
      </div>

      <div className="col-span-6 col-start-7">
        <LiveScreen project={p} live={live} tilted />
      </div>
    </article>
  )
}

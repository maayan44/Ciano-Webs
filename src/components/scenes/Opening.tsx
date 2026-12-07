import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { opening, projects, type Project } from '../../content/site'
import { pad } from '../../lib/format'
import { tones } from '../../lib/tones'
import { useReducedMotion } from '../../hooks/useMediaQuery'

type Props = {
  /** Auto-advance counter from useOpeningCycle. */
  tick: number
  /** Open a project (its Work slide on desktop, its card on mobile). */
  onOpen: (index: number) => void
  /** Fill the desktop scene (full screen). Off on the mobile page. */
  fill?: boolean
}

/** Covers further than this from the centre are hidden. */
const VISIBLE = 2

/**
 * Scene 1: the projects as a 3D cover flow (after option A's opening), restyled
 * in C's look. It turns by itself, then stops; click a side cover to bring it to
 * the centre, and the centre cover to open the project.
 */
export function Opening({ tick, onOpen, fill = false }: Props) {
  // A visitor's pick takes over from the auto-advance.
  const [picked, setPicked] = useState<number | null>(null)
  const active = picked ?? tick % projects.length
  const current = projects[active]

  return (
    <div
      // fill: the desktop scene, full screen with the wordmark pinned to the bottom.
      // Otherwise (mobile page) it is as tall as its content, so no empty gap.
      className={`flex flex-col items-center overflow-hidden ${fill ? 'absolute inset-0 pt-[13vh]' : 'relative pt-32'}`}
      style={
        {
          background: 'radial-gradient(ellipse at 50% 42%, #1c1c1f 0%, #0d0d0e 55%, #070707 100%)',
          '--cw': fill ? 'min(290px, 44vw, 32vh)' : 'min(290px, 56vw, 40svh)',
          '--ch': 'calc(var(--cw) * 1.4)',
        } as CSSProperties
      }
    >
      <h1 className="m-0 w-[90%] text-center font-mono text-[11px] font-normal tracking-[.12em] text-white/80">{opening.kicker}</h1>

      <ul
        aria-label="Projects"
        className={`relative m-0 w-full shrink-0 list-none p-0 [perspective:1400px] ${fill ? 'mt-[7vh]' : 'mt-10'}`}
        style={{ height: 'var(--ch)' }}
      >
        {projects.map((p, i) => (
          <Cover key={p.slug} project={p} index={i} offset={i - active} onSelect={() => (i === active ? onOpen(i) : setPicked(i))} />
        ))}
      </ul>

      <div className="relative z-10 mt-[18px] flex w-[min(560px,90%)] flex-col items-center gap-1.5 text-center">
        <p key={current.slug} className="glass m-0 rounded-full px-4 py-2 text-[13px] leading-snug" aria-live="polite">
          <span className="font-semibold">{current.name}</span>
          <span className="text-white/70"> · {current.tagline}</span>
        </p>
        <span className="rounded-md bg-black/60 px-2 py-0.5 font-mono text-[10px] tracking-[.12em] text-white/66">{opening.hint}</span>
      </div>

      {/* On desktop this spacer pushes the wordmark to the bottom edge; on mobile it's just a gap. */}
      <div aria-hidden="true" className={fill ? 'min-h-6 flex-1' : 'h-12'} />

      <p
        aria-hidden="true"
        className={`logo m-0 -mb-[2.2vw] w-full shrink-0 text-center leading-none tracking-[-0.06em]! whitespace-nowrap text-ink ${fill ? 'text-[15.4vw]' : 'text-[17vw]'}`}
      >
        ciano.webs
      </p>
    </div>
  )
}

function Cover({ project: p, index, offset, onSelect }: { project: Project; index: number; offset: number; onSelect: () => void }) {
  const d = Math.abs(offset)
  const side = Math.sign(offset)
  const hidden = d > VISIBLE
  // Centre cover flat; side covers step out and turn toward the centre.
  const x = d === 0 ? 0 : side * (0.74 + (d - 1) * 0.5)
  const transform = `translateX(calc(var(--cw) * ${x})) translateZ(${-d * 150}px) rotateY(${-side * Math.min(d, 1) * 42}deg)`
  const label = (p.comingSoon ? 'COMING SOON' : p.kind.split(' · ')[0]) as string

  return (
    <li
      className="cover absolute top-0 left-1/2"
      style={{
        width: 'var(--cw)',
        height: 'var(--ch)',
        marginLeft: 'calc(var(--cw) / -2)',
        transform,
        zIndex: 10 - d,
        opacity: hidden ? 0 : 1,
        filter: `brightness(${1 - d * 0.22})`,
        pointerEvents: hidden ? 'none' : undefined,
      }}
      aria-hidden={hidden}
    >
      <button
        type="button"
        onClick={onSelect}
        tabIndex={hidden ? -1 : 0}
        aria-label={offset === 0 ? `Open ${p.name}` : `Show ${p.name}`}
        className={`group flex size-full flex-col gap-2.5 rounded-[18px] p-3 text-left shadow-[0_30px_60px_rgba(0,0,0,.6)] transition-transform duration-300 ${offset === 0 ? 'hover:-translate-y-1.5' : ''} ${tones[p.cover.tone]}`}
      >
        <span className="flex justify-between border-b border-current/25 pb-1.5 font-mono text-[9.5px] tracking-[.1em] opacity-80">
          <span>{pad(index + 1)}</span>
          <span>{label}</span>
        </span>
        <span className="relative block min-h-0 flex-1 overflow-hidden rounded-[10px] bg-black">
          {p.video ? (
            <CoverVideo src={p.video} playing={offset === 0} />
          ) : (
            <img src={p.poster} alt="" draggable={false} className="absolute inset-0 size-full object-cover" style={{ objectPosition: p.cover.pos }} />
          )}
        </span>
        <span className="text-[clamp(26px,calc(var(--cw)*0.15),38px)] leading-[.95] font-semibold tracking-[-0.04em]">{p.name}</span>
        <span className="flex justify-between font-mono text-[9.5px] tracking-[.1em] opacity-75">
          <span>{p.domain.toUpperCase()}</span>
          <span aria-hidden="true">{offset === 0 ? 'OPEN →' : ''}</span>
        </span>
      </button>
    </li>
  )
}

/** The Le True cover shows its preview video, playing only while centred (and never with reduced motion). */
function CoverVideo({ src, playing }: { src: string; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const play = playing && !reduced

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (play) {
      v.currentTime = 0
      v.play().catch(() => {})
    } else v.pause()
  }, [play])

  return (
    <video
      ref={ref}
      src={`${src}#t=0.1`}
      muted
      playsInline
      className="absolute inset-0 size-full object-cover"
    />
  )
}

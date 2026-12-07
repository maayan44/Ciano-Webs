import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { studio, type StudioCard } from '../../content/site'

const tones: Record<StudioCard['tone'], string> = {
  cobalt: 'bg-cobalt text-ink',
  paper: 'bg-paper text-surface',
  glass: 'bg-[rgba(58,58,62,.92)] text-ink shadow-[inset_0_0_0_1px_rgba(255,255,255,.14)]',
  ink: 'bg-coal text-ink shadow-[inset_0_0_0_1px_rgba(255,255,255,.1)]',
}

const Headline = ({ className = '' }: { className?: string }) => (
  <h2 className={`m-0 text-[clamp(40px,4.6vw,72px)] leading-none font-semibold tracking-[-0.04em] text-ink/92 ${className}`}>
    Same engineering, <span className="accent">built for</span> your business.
  </h2>
)

function CardBody({ card }: { card: StudioCard }) {
  return (
    <>
      <span className="font-mono text-[10px] tracking-[.1em] opacity-75">{card.kicker}</span>
      <span>
        <span className="block text-[24px] leading-[1.05] font-semibold tracking-[-0.03em]">{card.title}</span>
        {card.body && <span className="mt-2 block text-[13.5px] leading-snug opacity-80">{card.body}</span>}
      </span>
    </>
  )
}

/** Scene 4 on desktop: scattered service cards you can drag around. */
export function Studio() {
  const field = useRef<HTMLUListElement>(null)
  const [pos, setPos] = useState(() => studio.cards.map((c) => ({ x: c.x, y: c.y })))
  const [order, setOrder] = useState(() => studio.cards.map((_, i) => i))
  const drag = useRef<{ i: number; id: number; ox: number; oy: number; sx: number; sy: number } | null>(null)

  const down = (i: number) => (e: ReactPointerEvent<HTMLLIElement>) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { i, id: e.pointerId, ox: e.clientX, oy: e.clientY, sx: pos[i].x, sy: pos[i].y }
    setOrder((o) => [...o.filter((k) => k !== i), i])
  }
  const move = (e: ReactPointerEvent<HTMLLIElement>) => {
    const d = drag.current
    const rect = field.current?.getBoundingClientRect()
    if (!d || d.id !== e.pointerId || !rect) return
    const x = Math.min(90, Math.max(-6, d.sx + ((e.clientX - d.ox) / rect.width) * 100))
    const y = Math.min(88, Math.max(-6, d.sy + ((e.clientY - d.oy) / rect.height) * 100))
    setPos((p) => p.map((v, k) => (k === d.i ? { x, y } : v)))
  }
  const up = (e: ReactPointerEvent<HTMLLIElement>) => {
    if (drag.current?.id === e.pointerId) drag.current = null
  }

  return (
    <div className="absolute inset-0">
      <Headline className="absolute top-1/2 left-1/2 w-[720px] max-w-[80%] -translate-x-1/2 -translate-y-1/2 text-center" />
      <ul ref={field} className="absolute inset-x-0 top-[60px] bottom-[70px] m-0 list-none p-0">
        {studio.cards.map((c, i) => (
          <li
            key={c.kicker}
            data-drag
            onPointerDown={down(i)}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            className={`absolute flex min-h-[176px] w-[250px] cursor-grab touch-none flex-col justify-between gap-4 rounded-[18px] p-5 shadow-[0_24px_60px_rgba(0,0,0,.55)] select-none active:cursor-grabbing ${tones[c.tone]}`}
            style={{
              left: `${pos[i].x}%`,
              top: `${pos[i].y}%`,
              transform: `rotate(${c.rot}deg)`,
              zIndex: 2 + order.indexOf(i),
            }}
          >
            <CardBody card={c} />
          </li>
        ))}
      </ul>
      <p className="mono-label absolute inset-x-0 bottom-[30px] m-0 text-center text-white/60!">{studio.hint}</p>
    </div>
  )
}

/** Scene 4 on mobile: the same cards in a loose, tilted grid. */
export function StudioList() {
  return (
    <div className="flex flex-col gap-10 px-5">
      <Headline />
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[520px]:grid-cols-2">
        {studio.cards.map((c) => (
          <li
            key={c.kicker}
            className={`flex min-h-[160px] flex-col justify-between gap-4 rounded-[18px] p-5 shadow-[0_24px_60px_rgba(0,0,0,.55)] ${tones[c.tone]}`}
            style={{ transform: `rotate(${c.rot / 3}deg)` }}
          >
            <CardBody card={c} />
          </li>
        ))}
      </ul>
    </div>
  )
}

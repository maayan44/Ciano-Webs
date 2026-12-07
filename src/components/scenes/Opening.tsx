import { opening } from '../../content/site'

/**
 * Scene 1. Full-bleed project screenshots crossfade behind a glass notification
 * stack. The notifications are examples and say so on every card.
 */
export function Opening({ tick }: { tick: number }) {
  const i = tick % opening.notes.length
  const note = opening.notes[i]

  return (
    <div className="absolute inset-0 overflow-hidden">
      {opening.notes.map((n, k) => (
        <img
          key={n.img}
          src={n.img}
          alt=""
          draggable={false}
          className="bg-tile absolute inset-0 size-full object-cover grayscale-[.35]"
          style={{ objectPosition: n.pos, opacity: k === i ? 1 : 0, transform: `scale(${k === i ? 1.04 : 1.12})` }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.62), rgba(0,0,0,.55) 45%, rgba(0,0,0,.85))' }}
      />

      <h1 className="absolute top-[22%] left-1/2 m-0 w-[90%] -translate-x-1/2 text-center font-mono text-[11px] font-normal tracking-[.12em] text-white/80">
        {opening.kicker}
      </h1>

      <div className="absolute top-[32%] left-1/2 w-[440px] max-w-[86%] -translate-x-1/2">
        <div
          key={tick}
          className="glass pop relative z-[2] flex items-center gap-[18px] rounded-[22px] py-2.5 pr-[22px] pl-2.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,.14),0_20px_50px_rgba(0,0,0,.45)]"
        >
          <img
            src={note.img}
            alt=""
            className="size-[72px] shrink-0 rounded-[14px] object-cover desk:size-[84px]"
            style={{ objectPosition: note.pos }}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[.08em] text-white/66">
              <span className="truncate">{note.from}</span>
              <span className="shrink-0 rounded-full px-2 py-0.5 ring-1 ring-white/25">EXAMPLE</span>
            </div>
            <p className="mt-2 text-[17px] leading-[1.2] font-medium tracking-[-0.01em] desk:text-[19px]">{note.msg}</p>
          </div>
        </div>
        <div className="glass mx-3.5 -mt-1 h-3 rounded-b-2xl opacity-70" />
        <div className="glass mx-7 -mt-0.5 h-2.5 rounded-b-[14px] opacity-45" />
      </div>

      <p
        aria-hidden="true"
        className="logo absolute inset-x-0 bottom-[-2.2vw] m-0 text-center text-[17vw] leading-none tracking-[-0.06em]! whitespace-nowrap text-ink desk:text-[15.4vw]"
      >
        ciano.webs
      </p>
    </div>
  )
}

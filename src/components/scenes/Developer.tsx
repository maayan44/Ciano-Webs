import { developer, person } from '../../content/site'

/** Scene 3: who builds it, and with what. Replaces the old About. */
export function Developer() {
  return (
    <div className="grid grid-cols-1 items-center gap-10 px-5 desk:min-h-full desk:grid-cols-12 desk:py-2 desk:gap-6 desk:px-[4vw]">
      <div className="flex flex-col gap-6 desk:col-span-6 desk:gap-[26px]">
        <span className="mono-label">{developer.kicker}</span>
        <h2 className="m-0 text-[clamp(42px,5vw,84px)] leading-[.95] font-semibold tracking-[-0.045em]">
          Hi, I'm Maayan. I <span className="accent">sweat</span> the details.
        </h2>
        <p className="m-0 max-w-[500px] text-[17px] leading-[1.45] text-ink/78 desk:text-[18px]">{developer.intro}</p>
        <dl className="m-0 flex flex-wrap gap-3">
          {developer.stats.map((s) => (
            <div key={s.label} className="glass flex flex-col-reverse rounded-2xl px-[18px] py-3.5">
              <dt className="mt-0.5 font-mono text-[10px] tracking-[.08em] text-white/66">{s.label}</dt>
              <dd className="m-0 text-[34px] font-semibold tracking-[-0.03em]">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="m-0 flex gap-5 font-mono text-[12px] tracking-[.08em]">
          <a href={person.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-white/78 underline-offset-4 hover:text-ink hover:underline">
            GITHUB ↗
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-white/78 underline-offset-4 hover:text-ink hover:underline">
            LINKEDIN ↗
          </a>
        </p>
      </div>

      <ul className="m-0 flex list-none flex-col gap-2.5 p-0 desk:col-span-5 desk:col-start-8">
        {developer.skills.map((s) => (
          <li key={s.label} className="glass rounded-[18px] px-[18px] py-4">
            <span className="font-mono text-[10px] tracking-[.1em] text-white/66">{s.label}</span>
            <p className="m-0 mt-1.5 text-[16px] leading-snug font-medium desk:text-[17px]">
              {s.items}
            </p>
            {s.also && <p className="m-0 mt-1.5 font-mono text-[10px] tracking-[.1em] text-white/62">{s.also}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}

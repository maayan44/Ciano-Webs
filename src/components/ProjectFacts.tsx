import type { Project } from '../content/site'

/** Highlights and the ROLE / STACK box. Shared by the desktop slides and the mobile cards. */
export function ProjectFacts({ project: p }: { project: Project }) {
  return (
    <>
      <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
        {p.highlights.map((h) => (
          <li key={h.title} className="flex items-baseline gap-2.5 text-[14px] leading-snug">
            <span aria-hidden="true" className="font-mono text-[11px] text-live">
              +
            </span>
            <span>
              <span className="font-semibold">{h.title}</span>
              <span className="text-white/62"> · {h.detail}</span>
            </span>
          </li>
        ))}
      </ul>
      <dl className="glass m-0 grid grid-cols-[56px_1fr] gap-x-3 gap-y-2 rounded-2xl px-4 py-3.5 font-mono text-[11px] leading-normal tracking-[.04em] desk:grid-cols-[64px_1fr] desk:gap-x-3.5 desk:text-[11.5px]">
        <dt className="text-white/60">ROLE</dt>
        <dd className="m-0">{p.role}</dd>
        <dt className="text-white/60">STACK</dt>
        <dd className="m-0">{p.stack}</dd>
      </dl>
    </>
  )
}

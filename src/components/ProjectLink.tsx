import type { Project } from '../content/site'

/** "Visit live site" for live projects; a quiet label for ones that haven't launched. */
export function ProjectLink({ project: p }: { project: Project }) {
  if (p.comingSoon) {
    return (
      <span className="inline-flex min-h-11 items-center gap-2 self-start rounded-full px-5 font-mono text-[12px] tracking-[.1em] text-white/78 ring-1 ring-white/25">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-paper" />
        COMING SOON
      </span>
    )
  }
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className="light-pill self-start">
      Visit live site ↗<span className="sr-only"> (opens {p.domain} in a new tab)</span>
    </a>
  )
}

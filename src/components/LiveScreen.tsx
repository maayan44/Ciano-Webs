import { useEffect, useRef, useState } from 'react'
import type { Project } from '../content/site'
import { useReducedMotion } from '../hooks/useMediaQuery'

/** The real sites render at this desktop width, then scale down to fit the screen. */
const SITE_W = 1440
const RATIO = 751 / 1568
const SITE_H = Math.round(SITE_W * RATIO)

type Props = {
  project: Project
  /**
   * Live sites: mount the iframe (off for inactive slides and on mobile, where the poster shows).
   * Coming-soon projects: play the preview video.
   */
  live: boolean
  tilted?: boolean
}

/**
 * A browser window showing a project: the live site in an iframe, with its
 * screenshot as a poster, or a preview video for projects that aren't live yet.
 */
export function LiveScreen({ project, live, tilted = false }: Props) {
  const [loaded, setLoaded] = useState(false)

  // When the iframe unmounts, the next mount shows the poster again until it loads.
  const [prevLive, setPrevLive] = useState(live)
  if (prevLive !== live) {
    setPrevLive(live)
    if (!live) setLoaded(false)
  }

  const showLive = live && loaded && !project.video

  return (
    <div className={tilted ? '[perspective:1600px]' : undefined}>
      <div
        className="overflow-hidden rounded-[14px] bg-screen shadow-[0_60px_110px_rgba(0,0,0,.75),inset_0_0_0_1px_rgba(255,255,255,.12)]"
        style={tilted ? { transform: 'rotateY(-17deg) rotateX(5deg) rotateZ(.6deg)' } : undefined}
      >
        <div className="flex items-center gap-3 border-b border-white/8 px-3.5 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-[9px] rounded-full bg-white/22" />
            ))}
          </span>
          <span className="flex-1 truncate rounded-[7px] bg-white/6 py-[5px] text-center font-mono text-[11px] text-white/66">
            {project.domain}
          </span>
          {project.comingSoon ? (
            <span className="font-mono text-[10px] tracking-[.1em] text-white/66">○ SOON</span>
          ) : (
            <span
              className={`font-mono text-[10px] tracking-[.1em] text-live transition-opacity duration-500 ${showLive ? 'opacity-100' : 'opacity-0'}`}
              aria-hidden={!showLive}
            >
              ● LIVE
            </span>
          )}
        </div>

        <div className="relative overflow-hidden" style={{ aspectRatio: '1568 / 751' }}>
          {project.video ? (
            <PreviewVideo src={project.video} label={project.posterAlt} playing={live} />
          ) : (
            <LiveFrame project={project} live={live} showLive={showLive} onLoad={() => setLoaded(true)} />
          )}
        </div>
      </div>
    </div>
  )
}

function LiveFrame({ project, live, showLive, onLoad }: { project: Project; live: boolean; showLive: boolean; onLoad: () => void }) {
  const viewport = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    const el = viewport.current
    if (!el || !live) return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / SITE_W))
    ro.observe(el)
    return () => ro.disconnect()
  }, [live])

  return (
    <div ref={viewport} className="absolute inset-0">
      {live && scale > 0 && (
        <iframe
          src={project.url}
          title={`${project.name}, live site`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          onLoad={onLoad}
          className="absolute top-0 left-0 origin-top-left border-0 bg-white"
          style={{ width: SITE_W, height: SITE_H, transform: `scale(${scale})` }}
        />
      )}
      {project.poster && (
        <img
          src={project.poster}
          alt={live ? '' : project.posterAlt}
          draggable={false}
          className={`pointer-events-none absolute inset-0 size-full object-cover object-top transition-opacity duration-700 ${showLive ? 'opacity-0' : 'opacity-100'}`}
        />
      )}
    </div>
  )
}

/** Plays this many times, then rests (about 16s), so nothing loops forever (WCAG 2.2.2). */
const VIDEO_PLAYS = 3

/** Muted preview. Plays only while `playing`, never on its own with reduced motion, and stops after VIDEO_PLAYS. */
function PreviewVideo({ src, label, playing }: { src: string; label: string; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const autoplay = playing && !reduced
  const plays = useRef(0)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (autoplay) {
      // Each visit to the slide gets a fresh set of plays.
      plays.current = 0
      v.currentTime = 0
      v.play().catch(() => {})
    } else v.pause()
  }, [autoplay])

  const onEnded = () => {
    plays.current += 1
    const v = ref.current
    if (v && autoplay && plays.current < VIDEO_PLAYS) {
      v.currentTime = 0
      v.play().catch(() => {})
    }
  }

  return (
    <video
      ref={ref}
      // #t=0.1 makes iOS Safari draw a first frame before playback.
      src={`${src}#t=0.1`}
      aria-label={label}
      muted
      playsInline
      onEnded={onEnded}
      preload={playing ? 'auto' : 'metadata'}
      controls={reduced}
      className="absolute inset-0 size-full bg-black object-cover"
    />
  )
}

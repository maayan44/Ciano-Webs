import { useEffect, useRef, type ReactNode } from 'react'
import { projects, scenes } from '../content/site'
import { navigate, step, useRoute } from '../hooks/useRoute'
import { useOpeningCycle } from '../hooks/useOpeningCycle'
import { BottomChrome, TopChrome } from './Chrome'
import { Opening } from './scenes/Opening'
import { Work } from './scenes/Work'
import { Developer } from './scenes/Developer'
import { Services } from './scenes/Services'
import { Contact, ContactFooter } from './scenes/Contact'

const WHEEL_LOCK_MS = 1000
const SWIPE_PX = 50

/** Elements that keep their own keys and wheel. */
const OWN_INPUT = 'input, textarea, select, [contenteditable="true"]'
/** Touch on these drags a card instead of swiping scenes. */
const OWN_TOUCH = `${OWN_INPUT}, [data-drag]`

/**
 * True when the wheel should scroll a [data-scroll] area under the pointer instead of
 * changing scenes: that area overflows (short windows) and isn't at its end yet.
 */
function scrollsInside(target: EventTarget | null, dy: number) {
  const el = (target as Element | null)?.closest?.('[data-scroll]')
  if (!el || el.scrollHeight <= el.clientHeight + 1) return false
  return dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0
}

/**
 * The desktop layout: five full-screen scenes inside an inset rounded frame.
 * Wheel, arrow keys, swipes and the scene capsule step through them.
 */
export function Stage() {
  const route = useRoute()
  const routeRef = useRef(route)
  useEffect(() => {
    routeRef.current = route
  }, [route])

  const tick = useOpeningCycle(route.scene === 0)

  // Wheel, keys and touch.
  useEffect(() => {
    let lockedUntil = 0
    let lastEvent = 0
    let lastAbs = 0

    const onWheel = (e: WheelEvent) => {
      if ((e.target as Element).closest?.(OWN_INPUT)) return
      const now = performance.now()
      const v = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      const abs = Math.abs(v)
      if (scrollsInside(e.target, e.deltaY)) {
        // Scrolling an overflowing area; it must reach its end before the next gesture changes scenes.
        lastEvent = now
        lastAbs = abs
        return
      }
      // A trackpad keeps firing smaller and smaller deltas after a flick. Only a pause
      // or a stronger push counts as a new gesture.
      const fresh = now - lastEvent > 180 || abs > lastAbs * 1.6 + 4
      lastEvent = now
      lastAbs = abs
      if (abs < 8 || now < lockedUntil || !fresh) return
      lockedUntil = now + WHEEL_LOCK_MS
      step(routeRef.current, v > 0 ? 1 : -1)
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target as Element).closest?.(OWN_INPUT)) return
      const next = ['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)
      const prev = ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)
      if (!next && !prev) return
      e.preventDefault()
      step(routeRef.current, next ? 1 : -1)
    }

    let touch: { x: number; y: number } | null = null
    const onTouchStart = (e: TouchEvent) => {
      touch = (e.target as Element).closest?.(OWN_TOUCH) ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY }
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (!touch) return
      const dx = e.changedTouches[0].clientX - touch.x
      const dy = e.changedTouches[0].clientY - touch.y
      touch = null
      const d = Math.abs(dx) > Math.abs(dy) ? dx : dy
      if (Math.abs(d) > SWIPE_PX) step(routeRef.current, d < 0 ? 1 : -1)
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [])

  const { scene, slide } = route
  const last = projects.length - 1

  return (
    <div className="h-svh overflow-hidden bg-page p-1">
      <div className="relative h-full overflow-hidden rounded-[18px] bg-surface shadow-[inset_0_0_0_1px_rgba(255,255,255,.1)]">
        <main>
          <Scene index={0} current={scene}>
            <Opening fill tick={tick} onOpen={(i) => navigate({ scene: 1, slide: i })} />
          </Scene>
          <Scene index={1} current={scene}>
            <Work
              slide={slide}
              active={scene === 1}
              onBack={() => (slide === 0 ? navigate({ scene: 0, slide: 0 }) : navigate({ scene: 1, slide: slide - 1 }))}
              onContinue={() => (slide === last ? navigate({ scene: 2, slide: 0 }) : navigate({ scene: 1, slide: slide + 1 }))}
            />
          </Scene>
          <Scene index={2} current={scene}>
            <div data-scroll className="absolute inset-x-0 top-[70px] bottom-[60px] overflow-y-auto [scrollbar-width:thin]">
              <Developer />
            </div>
          </Scene>
          <Scene index={3} current={scene}>
            <Services />
          </Scene>
          <Scene index={4} current={scene}>
            <div data-scroll className="absolute inset-x-0 top-[64px] bottom-[52px] flex flex-col overflow-y-auto [scrollbar-width:thin]">
              {/* my-auto (not justify-center) keeps the top reachable when the form overflows. */}
              <div className="my-auto py-2">
                <Contact />
              </div>
            </div>
            <ContactFooter className="absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap" />
          </Scene>
        </main>

        <TopChrome />
        <BottomChrome
          scene={scene}
          onPrev={() => navigate({ scene: scene - 1, slide: 0 })}
          onNext={() => navigate({ scene: scene + 1, slide: 0 })}
        />

        <p className="sr-only" aria-live="polite">
          {scenes[scene].label}, scene {scene + 1} of {scenes.length}
        </p>
      </div>
    </div>
  )
}

function Scene({ index, current, children }: { index: number; current: number; children: ReactNode }) {
  const active = index === current
  return (
    <section
      id={scenes[index].id}
      aria-label={scenes[index].label}
      aria-hidden={!active}
      inert={!active}
      data-active={active}
      className="scene absolute inset-0"
      style={{ opacity: active ? 1 : 0, visibility: active ? 'visible' : 'hidden' }}
    >
      {children}
    </section>
  )
}

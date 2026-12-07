import { useEffect, useState } from 'react'
import { projects } from '../content/site'
import { useReducedMotion } from './useMediaQuery'

const STEP_MS = 2800
/** Two full rounds, then it rests on the first cover (Hibo). About 28s, so nothing loops forever (WCAG 2.2.2). */
const LAST_TICK = projects.length * 2

/** Drives the opening cover flow. Doesn't run with reduced motion. */
export function useOpeningCycle(visible: boolean) {
  const reduced = useReducedMotion()
  const [tick, setTick] = useState(0)
  const running = visible && !reduced && tick < LAST_TICK

  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => setTick((n) => n + 1), STEP_MS)
    return () => clearTimeout(t)
  }, [running, tick])

  return tick
}

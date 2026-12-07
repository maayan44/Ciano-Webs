import { useCallback, useSyncExternalStore } from 'react'

/** Subscribes to a CSS media query. */
export function useMediaQuery(query: string) {
  // Stable per query, so React doesn't resubscribe on every render.
  const subscribe = useCallback(
    (notify: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', notify)
      return () => mql.removeEventListener('change', notify)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')

/** The full-screen scene layout needs a desktop-sized window; smaller ones get the vertical page. */
export const useStageLayout = () => useMediaQuery('(min-width: 900px) and (min-height: 600px)')

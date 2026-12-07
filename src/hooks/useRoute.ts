import { useSyncExternalStore } from 'react'
import { projects, scenes, type SceneId } from '../content/site'

/**
 * The URL hash is the single source of truth for where the visitor is:
 *   #/opening  #/work  #/work/<project-slug>  #/developer  #/services  #/contact
 * Scene changes push a history entry (so Back works); slide changes replace it.
 */

export type Route = { scene: number; slide: number }

const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

let cachedHash: string | null = null
let cachedRoute: Route = { scene: 0, slide: 0 }

export function parseHash(hash: string): Route {
  const [id, slug] = hash.replace(/^#\/?/, '').split('/')
  const scene = Math.max(0, scenes.findIndex((s) => s.id === id))
  const slide = scene === 1 && slug ? Math.max(0, projects.findIndex((p) => p.slug === slug)) : 0
  return { scene, slide }
}

function routeToHash({ scene, slide }: Route) {
  const id: SceneId = scenes[scene].id
  return id === 'work' && slide > 0 ? `#/work/${projects[slide].slug}` : `#/${id}`
}

function read(): Route {
  const hash = window.location.hash
  if (hash !== cachedHash) {
    cachedHash = hash
    cachedRoute = parseHash(hash)
  }
  return cachedRoute
}

export function navigate(next: Route) {
  const scene = Math.min(scenes.length - 1, Math.max(0, next.scene))
  const slide = Math.min(projects.length - 1, Math.max(0, next.slide))
  const current = read()
  if (current.scene === scene && current.slide === slide) return
  const hash = routeToHash({ scene, slide })
  if (scene === current.scene) history.replaceState(null, '', hash)
  else history.pushState(null, '', hash)
  emit()
}

export function useRoute(): Route {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify)
      window.addEventListener('popstate', notify)
      return () => {
        listeners.delete(notify)
        window.removeEventListener('popstate', notify)
      }
    },
    read,
    () => cachedRoute,
  )
}

/** One step through the story: inside Work it moves slides first, then leaves the scene. */
export function step(route: Route, dir: 1 | -1) {
  const lastSlide = projects.length - 1
  if (route.scene === 1) {
    const slide = route.slide + dir
    if (slide >= 0 && slide <= lastSlide) return navigate({ scene: 1, slide })
  }
  const scene = route.scene + dir
  // Entering Work backwards lands on its last slide.
  navigate({ scene, slide: scene === 1 && dir === -1 ? lastSlide : 0 })
}

export const sceneHref = (id: SceneId) => `#/${id}`

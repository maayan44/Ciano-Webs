import type { Tone } from '../content/site'

/** Background and text colour for each card tone (service cards, opening covers). */
export const tones: Record<Tone, string> = {
  cobalt: 'bg-cobalt text-ink',
  paper: 'bg-paper text-surface',
  glass: 'bg-[rgba(58,58,62,.92)] text-ink shadow-[inset_0_0_0_1px_rgba(255,255,255,.14)]',
  ink: 'bg-coal text-ink shadow-[inset_0_0_0_1px_rgba(255,255,255,.1)]',
}

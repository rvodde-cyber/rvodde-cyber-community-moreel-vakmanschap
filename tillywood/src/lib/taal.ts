import { useSyncExternalStore } from 'react'

export type Taal = 'nl' | 'en'

const SLEUTEL = 'tillywood-taal'

function leesStartTaal(): Taal {
  try {
    const param = new URLSearchParams(window.location.search).get('taal')
    if (param === 'en' || param === 'nl') return param
  } catch {
    /* geen window (tests/SSR) */
  }
  try {
    const opgeslagen = window.localStorage.getItem(SLEUTEL)
    if (opgeslagen === 'en' || opgeslagen === 'nl') return opgeslagen
  } catch {
    /* privémodus: standaard Nederlands */
  }
  return 'nl'
}

let huidige: Taal = leesStartTaal()
const luisteraars = new Set<() => void>()

if (typeof document !== 'undefined') document.documentElement.lang = huidige

export function getTaal(): Taal {
  return huidige
}

export function setTaal(taal: Taal): void {
  if (taal === huidige) return
  huidige = taal
  try {
    window.localStorage.setItem(SLEUTEL, taal)
  } catch {
    /* niet opslaan is geen ramp */
  }
  if (typeof document !== 'undefined') document.documentElement.lang = taal
  luisteraars.forEach((l) => l())
}

export function subscribeTaal(l: () => void): () => void {
  luisteraars.add(l)
  return () => luisteraars.delete(l)
}

/** Kies de tekst in de huidige taal: tx('Nederlands', 'English'). */
export function tx(nl: string, en: string): string {
  return huidige === 'en' ? en : nl
}

export function useTaal() {
  const taal = useSyncExternalStore(subscribeTaal, getTaal, getTaal)
  return { taal, setTaal, t: tx }
}

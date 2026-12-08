import type { SyntheticEvent } from 'react'
import type { BeeldMeta, Variant } from '../types/casus'
import { casus, getEindejaarDeel } from './content'
import { tx } from './taal'

const BASE = import.meta.env.BASE_URL
const STANDARD_PREFIX = `${BASE}images/tillywood`
const EINDEJAAR_PREFIX = `${BASE}images/tillywood-eindejaar`

/** Enige plek om beeld-URL's af te leiden; eindejaar valt terug op standaard. */
export function resolveBeeldUrl(
  sleutel: string,
  variant: Variant,
  preferEindejaar: boolean,
): string {
  const standaard = `${STANDARD_PREFIX}-${sleutel}.webp`
  if (variant !== 'eindejaar' || !preferEindejaar) {
    return standaard
  }
  return `${EINDEJAAR_PREFIX}-${sleutel}.webp`
}

export function beeldForDeel(
  sleutel: string,
  variant: Variant,
  standaardBeeld: BeeldMeta,
  eindejaarBeeld?: BeeldMeta,
): { src: string; alt: string; firefly_prompt?: string; usesEindejaar: boolean } {
  const alt = eindejaarBeeld?.alt ?? standaardBeeld.alt
  const firefly_prompt = eindejaarBeeld?.firefly_prompt ?? standaardBeeld.firefly_prompt
  const usesEindejaar = variant === 'eindejaar' && Boolean(eindejaarBeeld)
  const src = resolveBeeldUrl(sleutel, variant, usesEindejaar)
  return { src, alt, firefly_prompt, usesEindejaar }
}

/** Hero op landingspagina: eindejaarsproloog bij december of wanneer expliciet gevraagd. */
export function landingHeroBeeld(useEindejaarBeeld: boolean): {
  src: string
  alt: string
  firefly_prompt?: string
  usesEindejaar: boolean
} {
  const proloog = casus.delen.find((d) => d.is_proloog)
  const standaardBeeld = proloog?.beeld ?? { alt: tx('Tillywood receptie', 'Tillywood reception') }
  const ej = getEindejaarDeel('proloog')
  const ejBeeld = ej?.eindejaar?.beeld
  const usesEindejaar = useEindejaarBeeld && Boolean(ejBeeld)
  const src = resolveBeeldUrl('proloog', usesEindejaar ? 'eindejaar' : 'standaard', usesEindejaar)
  const alt = usesEindejaar && ejBeeld?.alt ? ejBeeld.alt : standaardBeeld.alt
  const firefly_prompt =
    usesEindejaar && ejBeeld?.firefly_prompt
      ? ejBeeld.firefly_prompt
      : standaardBeeld.firefly_prompt
  return { src, alt, firefly_prompt, usesEindejaar }
}

export function onBeeldError(
  event: SyntheticEvent<HTMLImageElement>,
  sleutel: string,
  usesEindejaar: boolean,
): void {
  const img = event.currentTarget
  if (usesEindejaar && !img.dataset.fallback) {
    img.dataset.fallback = '1'
    img.src = resolveBeeldUrl(sleutel, 'standaard', false)
  } else {
    img.style.display = 'none'
  }
}
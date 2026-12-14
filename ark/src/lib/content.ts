import arkRaw from '../content/ark.json'
import { deepReplaceTokens } from './tokens'
import type { ArkRaw, Fase, VariantKey } from '../types/ark'

export const content = deepReplaceTokens(arkRaw) as ArkRaw

export function getFase(nummer: number): Fase | undefined {
  return content.fases.find((f) => f.nummer === nummer)
}

export function getVariant(key: VariantKey) {
  return content.varianten[key]
}

export const TIMER_PRESETS = content.fases.find((f) => f.nummer === 2)?.timer?.presets ?? [5, 10, 15]

export function imageUrl(beeld: string): string {
  const base = import.meta.env.BASE_URL
  return `${base}${beeld.startsWith('/') ? beeld.slice(1) : `images/${beeld}`}`
}
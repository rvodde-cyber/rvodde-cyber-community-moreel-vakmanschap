import { STATION_NAAM, SYSTEEM_NAAM, WERKVORM_NAAM } from '../config'

export function replaceTokens(input: string): string {
  return input
    .replaceAll('{{SYSTEEM}}', SYSTEEM_NAAM)
    .replaceAll('{{WERKVORM}}', WERKVORM_NAAM)
    .replaceAll('{{STATION}}', STATION_NAAM)
}

export function deepReplaceTokens<T>(value: T): T {
  if (typeof value === 'string') {
    return replaceTokens(value) as T
  }
  if (Array.isArray(value)) {
    return value.map((v) => deepReplaceTokens(v)) as T
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) {
      out[k] = deepReplaceTokens(v)
    }
    return out as T
  }
  return value
}
import type { SessiePersist } from '../../types/ark'

export function formatMs(ms: number): string {
  const neg = ms < 0
  const abs = Math.abs(ms)
  const totalSec = Math.floor(abs / 1000)
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${neg ? '-' : ''}${m}:${s.toString().padStart(2, '0')}`
}

export function timerRemaining(sessie: SessiePersist, now: number): number {
  const t = sessie.timer
  if (t.pausedRemainingMs != null) return t.pausedRemainingMs
  if (t.endsAt != null) return t.endsAt - now
  return t.durationMs
}
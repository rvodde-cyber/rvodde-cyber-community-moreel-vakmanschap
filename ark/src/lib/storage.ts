import type { SessiePersist, TeamConfig } from '../types/ark'

export type { SessiePersist, TeamConfig } from '../types/ark'

const KEY = 'ark-sessie-v2'

export function emptyTeamConfig(): TeamConfig {
  return {
    waarden: [
      { tekst: '', waarom: '' },
      { tekst: '', waarom: '' },
      { tekst: '', waarom: '' },
    ],
  }
}

export function defaultSessie(): SessiePersist {
  return {
    variant: 'middag',
    teamCount: 4,
    teamNames: ['Team 1', 'Team 2', 'Team 3', 'Team 4'],
    defaultTimerMin: 10,
    stepIndex: 0,
    terugleesTeamIndex: 0,
    teamConfigs: {},
    escalatieGetrokken: [],
    epiloogGetoond: false,
    pauzeEndsAt: null,
    timer: {
      running: false,
      endsAt: null,
      pausedRemainingMs: null,
      durationMs: 10 * 60 * 1000,
    },
  }
}

export function loadSessie(): SessiePersist | null {
  try {
    const raw = localStorage.getItem(KEY) ?? localStorage.getItem('ark-sessie-v1')
    if (!raw) return null
    const parsed = JSON.parse(raw) as SessiePersist
    if (parsed.pauzeEndsAt === undefined) parsed.pauzeEndsAt = null
    return parsed
  } catch {
    return null
  }
}

export function saveSessie(data: SessiePersist): void {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function clearSessie(): void {
  localStorage.removeItem(KEY)
  localStorage.removeItem('ark-sessie-v1')
}

/** Teamnamen en variant behouden; voortgang en configuraties wissen. */
export function resetVoortgang(sessie: SessiePersist): SessiePersist {
  return {
    ...sessie,
    stepIndex: 1,
    terugleesTeamIndex: 0,
    teamConfigs: {},
    escalatieGetrokken: [],
    epiloogGetoond: false,
    pauzeEndsAt: null,
    timer: {
      running: false,
      endsAt: null,
      pausedRemainingMs: null,
      durationMs: sessie.defaultTimerMin * 60_000,
    },
  }
}
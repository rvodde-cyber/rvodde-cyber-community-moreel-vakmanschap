import type { SessiePersist, TeamConfig } from '../types/ark'

const KEY = 'ark-sessie-v1'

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
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw) as SessiePersist
  } catch {
    return null
  }
}

export function saveSessie(data: SessiePersist): void {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function clearSessie(): void {
  localStorage.removeItem(KEY)
}
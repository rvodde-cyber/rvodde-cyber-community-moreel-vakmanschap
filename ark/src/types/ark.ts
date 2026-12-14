import type arkRaw from '../content/ark.json'

export type ArkRaw = typeof arkRaw
export type VariantKey = keyof ArkRaw['varianten']
export type Fase = ArkRaw['fases'][number]

export interface TeamWaarde {
  tekst: string
  waarom: string
}

export interface TeamConfig {
  waarden: [TeamWaarde, TeamWaarde, TeamWaarde]
}

export interface SessiePersist {
  variant: VariantKey
  teamCount: number
  teamNames: string[]
  defaultTimerMin: number
  stepIndex: number
  terugleesTeamIndex: number
  teamConfigs: Record<number, TeamConfig>
  escalatieGetrokken: number[]
  epiloogGetoond: boolean
  pauzeEndsAt: number | null
  timer: {
    running: boolean
    endsAt: number | null
    pausedRemainingMs: number | null
    durationMs: number
  }
}

export type Step =
  | { kind: 'setup' }
  | { kind: 'warning' }
  | { kind: 'veiligheid' }
  | { kind: 'fase'; faseNummer: number; panel: FasePanel }
  | { kind: 'pauze' }
  | { kind: 'eindeLes1' }
  | { kind: 'debrief' }

export type FasePanel =
  | 'verhaalBeeld'
  | 'verhaalStem'
  | 'verhaalSlot'
  | 'kandidaten'
  | 'configuratie'
  | 'teruglees'
  | 'opdracht'
  | 'stilte'
  | 'ethischeKern'
  | 'reflectie'
  | 'epiloog'
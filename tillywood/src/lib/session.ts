import type {
  DeelVoortgang,
  Fase,
  SessieState,
  StapAntwoord,
  StapSleutel,
  Variant,
} from '../types/casus'
import { casus, getDeel, stapVolgorde } from './content'
import { loadSessieOrNull, saveSessie } from './storage'

function emptyDeelVoortgang(fase: Fase = 'intro'): DeelVoortgang {
  return {
    fase,
    huidigeStap: null,
    stapAntwoorden: {},
    gecommit: false,
  }
}

export function createSessie(teamnaam: string, variant: Variant): SessieState {
  const now = new Date().toISOString()
  return {
    versie: 1,
    casusId: casus.id,
    variant,
    teamnaam: teamnaam.trim(),
    gestartOp: now,
    bijgewerktOp: now,
    huidigDeelVolgnr: 0,
    delen: { 0: emptyDeelVoortgang('intro') },
    afgerond: false,
  }
}

export function getSessieOrNull(): SessieState | null {
  return loadSessieOrNull()
}

export function persistSessie(state: SessieState): void {
  saveSessie(state)
}

export function ensureDeel(state: SessieState, volgnr: number): SessieState {
  if (!state.delen[volgnr]) {
    return {
      ...state,
      delen: {
        ...state.delen,
        [volgnr]: emptyDeelVoortgang('intro'),
      },
    }
  }
  return state
}

export function setDeelFase(
  state: SessieState,
  volgnr: number,
  fase: Fase,
): SessieState {
  const deel = state.delen[volgnr] ?? emptyDeelVoortgang()
  return {
    ...state,
    huidigDeelVolgnr: volgnr,
    delen: {
      ...state.delen,
      [volgnr]: { ...deel, fase },
    },
  }
}

export function setHuidigeStap(
  state: SessieState,
  volgnr: number,
  stap: StapSleutel,
): SessieState {
  const deel = state.delen[volgnr] ?? emptyDeelVoortgang('werkkaart')
  return {
    ...state,
    huidigDeelVolgnr: volgnr,
    delen: {
      ...state.delen,
      [volgnr]: {
        ...deel,
        fase: 'werkkaart',
        huidigeStap: stap,
      },
    },
  }
}

export function updateStapAntwoord(
  state: SessieState,
  volgnr: number,
  stap: StapSleutel,
  partial: Partial<StapAntwoord>,
): SessieState {
  const deel = state.delen[volgnr] ?? emptyDeelVoortgang('werkkaart')
  const bestaand = deel.stapAntwoorden[stap]
  if (bestaand?.vergrendeld) {
    return state
  }
  const merged: StapAntwoord = {
    waarde: '',
    vergrendeld: false,
    ...bestaand,
    ...partial,
  }
  return {
    ...state,
    delen: {
      ...state.delen,
      [volgnr]: {
        ...deel,
        stapAntwoorden: {
          ...deel.stapAntwoorden,
          [stap]: merged,
        },
      },
    },
  }
}

export function isStapComplete(
  volgnr: number,
  stap: StapSleutel,
  antwoord?: StapAntwoord,
): boolean {
  if (!antwoord) return false
  const deel = getDeel(volgnr)
  const config = deel?.werkkaart.find((s) => s.sleutel === stap)
  if (!config) return false
  if (config.invoertype === 'tekst') {
    return antwoord.waarde.trim().length > 0
  }
  if (config.invoertype === 'labels') {
    return (antwoord.labels?.length ?? 0) >= 1 && antwoord.waarde.trim().length > 0
  }
  if (config.invoertype === 'keuze') {
    return Boolean(antwoord.keuze) && (antwoord.motivatie?.trim().length ?? 0) > 0
  }
  return false
}

export function allWerkkaartStappenCompleet(
  volgnr: number,
  deelVoortgang: DeelVoortgang,
): boolean {
  return stapVolgorde().every((stap) =>
    isStapComplete(volgnr, stap, deelVoortgang.stapAntwoorden[stap]),
  )
}

export function commitDeel(state: SessieState, volgnr: number): SessieState {
  const deel = state.delen[volgnr]
  if (!deel || !allWerkkaartStappenCompleet(volgnr, deel)) {
    return state
  }
  const handelen = deel.stapAntwoorden.handelen
  if (!handelen) return state
  return {
    ...state,
    huidigDeelVolgnr: volgnr,
    delen: {
      ...state.delen,
      [volgnr]: {
        ...deel,
        gecommit: true,
        stapAntwoorden: {
          ...deel.stapAntwoorden,
          handelen: { ...handelen, vergrendeld: true },
        },
        fase:
          volgnr !== 0 ? 'tafel' : 'reveal',
      },
    },
  }
}

export function setTafelnotitie(
  state: SessieState,
  volgnr: number,
  notitie: string,
): SessieState {
  const deel = state.delen[volgnr]
  if (!deel) return state
  return {
    ...state,
    delen: {
      ...state.delen,
      [volgnr]: { ...deel, tafelnotitie: notitie },
    },
  }
}

export function finishTafelNaarReveal(
  state: SessieState,
  volgnr: number,
): SessieState {
  const deel = state.delen[volgnr]
  if (!deel?.gecommit) return state
  return setDeelFase(state, volgnr, 'reveal')
}

export function skipTafelNaarReveal(
  state: SessieState,
  volgnr: number,
): SessieState {
  return finishTafelNaarReveal(state, volgnr)
}

export function finishReveal(
  state: SessieState,
  volgnr: number,
  nextVolgnr: number | 'epiloog',
): SessieState {
  let next = { ...state }
  next = setDeelFase(next, volgnr, 'klaar')
  if (nextVolgnr === 'epiloog') {
    return { ...next, afgerond: true, huidigDeelVolgnr: -1 }
  }
  next = ensureDeel(next, nextVolgnr)
  return { ...next, huidigDeelVolgnr: nextVolgnr }
}

/** Voorkomt overslaan naar latere delen via de URL; eerdere delen blijven bezoekbaar. */
export function canNavigateToDeel(state: SessieState, volgnr: number): boolean {
  if (!Number.isFinite(volgnr) || volgnr < 0 || volgnr > 5) return false
  if (volgnr === 0) return true
  if (state.delen[0]?.fase !== 'klaar') return false
  if (state.delen[volgnr]?.fase === 'klaar') return true
  if (volgnr <= state.huidigDeelVolgnr) return true
  const prev = state.delen[volgnr - 1]
  if (prev?.fase === 'klaar' && volgnr === state.huidigDeelVolgnr + 1) {
    return true
  }
  return false
}

export function canAccessReveal(state: SessieState, volgnr: number): boolean {
  const deel = state.delen[volgnr]
  if (!deel?.gecommit) return false
  if (volgnr !== 0 && deel.fase === 'tafel') {
    return false
  }
  return true
}

export function isHandelenLocked(state: SessieState, volgnr: number): boolean {
  return Boolean(state.delen[volgnr]?.stapAntwoorden.handelen?.vergrendeld)
}
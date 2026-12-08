import { describe, expect, it, beforeEach } from 'vitest'
import { clearSessie, loadSessie, saveSessie } from '../lib/storage'
import { createSessie } from '../lib/session'
import { parseSessieState, SESSIE_STORAGE_VERSIE } from '../lib/sessieStorage'
import { getResumePath } from '../lib/resume'
import {
  commitDeel,
  setDeelFase,
  updateStapAntwoord,
} from '../lib/session'
import { stapVolgorde } from '../lib/content'

describe('wissen gegevens', () => {
  beforeEach(() => clearSessie())

  it('clearSessie verwijdert opgeslagen sessie', () => {
    saveSessie(createSessie('Team', 'standaard'))
    expect(loadSessie().sessie).not.toBeNull()
    clearSessie()
    expect(loadSessie().sessie).toBeNull()
  })
})

describe('parseSessieState', () => {
  it('wijst beschadigde data af', () => {
    expect(parseSessieState({ versie: 99 }).ok).toBe(false)
    expect(parseSessieState('geen object').ok).toBe(false)
    const s = createSessie('Team', 'standaard')
    expect(
      parseSessieState({
        ...s,
        delen: { 0: { fase: 'ongeldig', gecommit: false, stapAntwoorden: {} } },
      }).ok,
    ).toBe(false)
  })

  it('accepteert geldige sessie', () => {
    const s = createSessie('Team', 'eindejaar')
    const r = parseSessieState(s)
    expect(r.ok).toBe(true)
    if (r.ok) expect(r.sessie.versie).toBe(SESSIE_STORAGE_VERSIE)
  })
})

describe('hervatten', () => {
  it('getResumePath volgt fase werkkaart, tafel en reveal', () => {
    let s = createSessie('T', 'eindejaar')
    s = setDeelFase(s, 3, 'werkkaart')
    expect(getResumePath(s)).toBe('/deel/3/werkkaart')

    let w = setDeelFase(s, 2, 'werkkaart')
    for (const stap of stapVolgorde()) {
      if (stap === 'wegen') {
        w = updateStapAntwoord(w, 2, stap, { labels: ['x'], waarde: 'y' })
      } else if (stap === 'handelen') {
        w = updateStapAntwoord(w, 2, stap, {
          keuze: 'Rechtstreeks escaleren naar de directie, buiten HR om',
          motivatie: 'm',
        })
      } else {
        w = updateStapAntwoord(w, 2, stap, { waarde: 'a' })
      }
    }
    s = commitDeel(w, 2)
    expect(getResumePath(s)).toBe('/deel/2/tafel')

    s = setDeelFase(s, 2, 'reveal')
    expect(getResumePath(s)).toBe('/deel/2/reveal')

    s = { ...s, afgerond: true, huidigDeelVolgnr: -1 }
    expect(getResumePath(s)).toBe('/epiloog')
  })
})
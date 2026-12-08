import { describe, expect, it, beforeEach } from 'vitest'
import {
  allWerkkaartStappenCompleet,
  canAccessReveal,
  canNavigateToDeel,
  setDeelFase,
  commitDeel,
  createSessie,
  isHandelenLocked,
  updateStapAntwoord,
} from '../lib/session'
import { _resetSessieStoreForTests } from '../context/SessieContext'
import { clearSessie } from '../lib/storage'
import { stapVolgorde } from '../lib/content'

describe('commit en reveal', () => {
  beforeEach(() => {
    clearSessie()
    _resetSessieStoreForTests()
  })

  function vulWerkkaart(state: ReturnType<typeof createSessie>, volgnr: number) {
    let s = state
    for (const stap of stapVolgorde()) {
      if (stap === 'wegen') {
        s = updateStapAntwoord(s, volgnr, stap, {
          labels: ['Juridisch risico'],
          waarde: 'Jullie toelichting',
        })
      } else if (stap === 'handelen') {
        s = updateStapAntwoord(s, volgnr, stap, {
          keuze:
            'Eerst het volledige risicokader afronden en daarna pas besluiten',
          motivatie: 'Waarom kiezen jullie dit? tekst',
        })
      } else {
        s = updateStapAntwoord(s, volgnr, stap, { waarde: 'Antwoord' })
      }
    }
    return s
  }

  it('commit vergrendelt handelen en blokkeert wijzigen', () => {
    const base = vulWerkkaart(createSessie('Team A', 'standaard'), 1)
    expect(allWerkkaartStappenCompleet(1, base.delen[1]!)).toBe(true)
    const committed = commitDeel(base, 1)
    expect(committed.delen[1]?.gecommit).toBe(true)
    expect(isHandelenLocked(committed, 1)).toBe(true)
    const locked = updateStapAntwoord(committed, 1, 'handelen', {
      motivatie: 'Nieuwe motivatie',
    })
    expect(locked.delen[1]?.stapAntwoorden.handelen?.motivatie).toBe(
      'Waarom kiezen jullie dit? tekst',
    )
  })

  it('reveal-route onbereikbaar zonder commit', () => {
    let s = createSessie('Team B', 'standaard')
    expect(canAccessReveal(s, 1)).toBe(false)
    s = vulWerkkaart(s, 1)
    expect(canAccessReveal(s, 1)).toBe(false)
    s = commitDeel(s, 1)
    expect(s.delen[1]?.fase).toBe('tafel')
    expect(canAccessReveal(s, 1)).toBe(false)
    s = setDeelFase(s, 1, 'reveal')
    expect(canAccessReveal(s, 1)).toBe(true)
  })

  it('eindejaar: reveal geblokkeerd tijdens tafelfase', () => {
    let s = vulWerkkaart(createSessie('Team C', 'eindejaar'), 1)
    s = commitDeel(s, 1)
    expect(s.delen[1]?.fase).toBe('tafel')
    expect(canAccessReveal(s, 1)).toBe(false)
  })
})

describe('canNavigateToDeel', () => {
  it('blokkeert overslaan naar latere delen via URL', () => {
    let s = createSessie('Team', 'standaard')
    expect(canNavigateToDeel(s, 1)).toBe(false)
    s = setDeelFase(s, 0, 'klaar')
    s = { ...s, huidigDeelVolgnr: 1 }
    expect(canNavigateToDeel(s, 1)).toBe(true)
    expect(canNavigateToDeel(s, 3)).toBe(false)
  })
})

describe('hervatten', () => {
  it('createSessie bewaart teamnaam en variant', () => {
    const s = createSessie('  Groep X  ', 'eindejaar')
    expect(s.teamnaam).toBe('Groep X')
    expect(s.variant).toBe('eindejaar')
    expect(s.huidigDeelVolgnr).toBe(0)
  })
})